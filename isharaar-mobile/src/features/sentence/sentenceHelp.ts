/**
 * Sentence Mode (Frontend Tech Doc FE-3.5): "word help" for one sentence.
 *
 * Content words are kept in their original order, stop words are dropped, each word is
 * looked up, and a time marker (PAST or FUTURE) is prepended only when the tense demands it.
 * The result is a list of signs to watch one after another. It is NOT a translation and not
 * grammatical ISL, and the UI must say so ("word help"). No model or avatar is involved.
 */
import { normaliseToken, type Lang } from '@/data/content/pack-format';
import {
  lemmatiseHindiAt,
  normaliseHindi,
  type HindiLemmatiser,
} from '@/lib/lemmatiser/hindiTrie';
import { DEFAULT_ENGLISH_STOPWORDS, DEFAULT_HINDI_STOPWORDS, type Tense } from '@/lib/lemmatiser/hindiRules';
import { lemmatise, type LemmaLookup } from '@/lib/lemmatiser/lemmatise';

export type TimeMarker = 'PAST' | 'FUTURE';

export interface SentenceItem {
  /** The word as written in the sentence. */
  surface: string;
  /** null when no approved sign exists: the UI fingerspells it, it never guesses. */
  wordId: string | null;
}

export interface SentenceHelp {
  lang: Lang;
  marker: TimeMarker | null;
  items: SentenceItem[];
}

export interface SentenceDeps {
  lookup: LemmaLookup;
  /** Pack-supplied stop list; the defaults cover function words in textbook English of any class. */
  stopwords?: { en?: ReadonlySet<string>; hi?: ReadonlySet<string> };
  hindi: HindiLemmatiser;
}

const DEFAULT_STOP = {
  en: new Set(DEFAULT_ENGLISH_STOPWORDS),
  hi: new Set(DEFAULT_HINDI_STOPWORDS.map(w => w.normalize('NFC'))),
};

const EN_WORD = /[A-Za-z0-9][A-Za-z0-9'’-]*/g;

// --- English tense -----------------------------------------------------------

const EN_PAST_AUX = new Set(['was', 'were', 'did', 'had']);
const EN_PERFECT_OR_PASSIVE = new Set(['is', 'are', 'am', 'be', 'been', 'being', 'has', 'have']);
// Nouns/determiners/adverbs after "going to" point to destination/thing, not future tense.
const EN_NON_FUTURE_AFTER_GOING_TO = new Set([
  'the', 'a', 'an', 'my', 'his', 'her', 'our', 'their', 'your', 'this', 'that', 'these', 'those',
  'school', 'home', 'bed', 'market', 'work', 'class', 'town', 'city', 'church', 'temple',
  'hospital', 'college', 'office', 'shop', 'store', 'park',
]);
// Present/adjective/noun words ending in -ed that must not trigger PAST.
const EN_NON_PAST_ED = new Set([
  'need', 'seed', 'feed', 'weed', 'speed', 'bleed', 'breed', 'deed', 'indeed', 'exceed', 'proceed',
  'succeed', 'hundred', 'bed', 'shed', 'red', 'sacred', 'naked', 'wicked', 'kindred',
]);
const EN_IRREGULAR_PAST = new Set([
  'went', 'saw', 'ate', 'ran', 'came', 'took', 'gave', 'made', 'knew', 'wrote', 'drew', 'grew', 'flew', 'swam',
  'sang', 'spoke', 'broke', 'chose', 'fell', 'found', 'bought', 'brought', 'caught', 'taught', 'thought', 'sold',
  'told', 'said', 'paid', 'met', 'held', 'kept', 'left', 'felt', 'slept', 'stood', 'built', 'sent', 'spent',
  'lost', 'won', 'began', 'drank', 'rode', 'rose', 'threw', 'wore', 'woke',
]);

export function detectEnglishTense(tokens: readonly string[]): Tense {
  if (tokens.some(t => t === 'will' || t === 'shall' || t.endsWith("'ll") || t === 'll')) {
    return 'future';
  }
  for (let i = 0; i < tokens.length; i += 1) {
    if (tokens[i] === 'going' && tokens[i + 1] === 'to') {
      const next = tokens[i + 2];
      if (next && !EN_NON_FUTURE_AFTER_GOING_TO.has(next)) {
        return 'future';
      }
    }
  }
  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i] as string;
    if (EN_PAST_AUX.has(t) || EN_IRREGULAR_PAST.has(t)) {
      return 'past';
    }
    const previous = tokens[i - 1];
    const nonPastEd = EN_NON_PAST_ED.has(t) || (t.length <= 4 && t.endsWith('eed'));
    if (t.length > 3 && t.endsWith('ed') && !nonPastEd && !(previous && EN_PERFECT_OR_PASSIVE.has(previous))) {
      return 'past';
    }
  }
  return 'present';
}

// --- Hindi tense -------------------------------------------------------------

const HI_FUTURE_ENDINGS = ['ेगा', 'ेगी', 'ेंगे', 'ेंगी', 'एगा', 'एगी', 'ूँगा', 'ूँगी', 'ूंगा', 'ूंगी'].map(e => e.normalize('NFC'));

function detectHindiTense(tokens: readonly string[], hindi: HindiLemmatiser): Tense {
  if (tokens.some(t => HI_FUTURE_ENDINGS.some(e => t.endsWith(e)))) {
    return 'future';
  }
  for (let i = 0; i < tokens.length; i += 1) {
    if (hindi.matchAux(tokens, i)?.tense === 'past') {
      return 'past';
    }
  }
  return 'present';
}

function markerFor(tense: Tense): TimeMarker | null {
  return tense === 'past' ? 'PAST' : tense === 'future' ? 'FUTURE' : null;
}

// --- Public ------------------------------------------------------------------

export function tokenise(sentence: string, lang: Lang): string[] {
  if (lang === 'en') {
    return sentence.match(EN_WORD) ?? [];
  }
  return sentence.split(/[\s,;:!?"'()[\]{}|।॥–—.]+/u).filter(Boolean);
}

export async function buildSentenceHelp(sentence: string, lang: Lang, deps: SentenceDeps): Promise<SentenceHelp> {
  const items: SentenceItem[] = [];
  const push = (item: SentenceItem) => {
    const last = items[items.length - 1];
    if (!(last && item.wordId !== null && last.wordId === item.wordId)) {
      items.push(item);
    }
  };

  if (lang === 'en') {
    const stop = deps.stopwords?.en ?? DEFAULT_STOP.en;
    const tokens = tokenise(sentence, 'en')
      .map(raw => ({ raw, norm: normaliseToken(raw, 'en') ?? '' }))
      .filter(t => t.norm.length > 0);
    const tense = detectEnglishTense(tokens.map(t => t.norm));
    for (const { raw, norm } of tokens) {
      if (stop.has(norm)) {
        continue;
      }
      const result = await lemmatise(raw, 'en', deps.lookup);
      push({ surface: raw, wordId: result.kind === 'hit' ? result.wordId : null });
    }
    return { lang, marker: markerFor(tense), items };
  }

  const stop = deps.stopwords?.hi ?? DEFAULT_STOP.hi;
  const raws = tokenise(sentence, 'hi');
  const tokens = raws.map(raw => normaliseHindi(raw)).filter((t): t is string => t !== null);
  const tense = detectHindiTense(tokens, deps.hindi);
  const lookup = (form: string) => deps.lookup('hi', form);
  for (let i = 0; i < tokens.length; ) {
    const token = tokens[i] as string;
    if (stop.has(token)) {
      i += 1;
      continue;
    }
    const result = await lemmatiseHindiAt(tokens, i, deps.hindi, lookup);
    push({ surface: token, wordId: result.kind === 'hit' ? result.wordId : null });
    i += result.consumed;
  }
  return { lang, marker: markerFor(tense), items };
}
