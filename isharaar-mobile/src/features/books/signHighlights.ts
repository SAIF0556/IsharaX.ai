/**
 * Which words on a book page have a sign in the library, so they can be highlighted and tapped.
 *
 * Library titles are words or short phrases ("Plant", "Air Pressure", "Rain Gauge"), so the page's
 * words are matched as runs of one to three words, longest run first, left to right. English
 * runs also try the singular/plural forms of their last word ("plants" finds "Plant"), and Hindi
 * runs try the word's own spelling first and then its dictionary forms ("खेलती" finds "खेलना").
 */
import { DEFAULT_HINDI_RULES } from '@/lib/lemmatiser/hindiRules';
import { buildHindiLemmatiser } from '@/lib/lemmatiser/hindiTrie';
import { tokenForms } from '@/lib/lemmatiser/tokenForms';

const hindi = buildHindiLemmatiser(DEFAULT_HINDI_RULES);
/** Dictionary forms tried for one Hindi word after its own spelling, so a page stays one query. */
const MAX_HINDI_FORMS = 6;

export const MAX_PHRASE_WORDS = 3;

export interface Highlight {
  /** Index of the first and last word of the run on the page, inclusive. */
  start: number;
  end: number;
  /** The library title (lower-case) that matched. */
  key: string;
}

const HAS_DEVANAGARI = /[ऀ-ॿ]/;

/** A word as it is compared with library titles: no edge punctuation, lower-case, NFC. */
export function normaliseKey(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, '')
    .replace(/['’]s$/u, '');
}

/**
 * A Hindi word's own spelling first (an exact title wins), then its dictionary forms, so an
 * inflected word finds the sign for its lemma: खेलती → खेलना, किताबों → किताब. A bare verb stem
 * (दौड़ before रहा था) also tries stem + ना.
 */
export function hindiForms(word: string): string[] {
  const forms = [word, word + hindi.infinitive, ...hindi.candidates(word)];
  return [...new Set(forms)].slice(0, MAX_HINDI_FORMS + 1);
}

/** The keys a run of words could be known by: the run itself, plus lemma or plural/singular variants. */
function keysFor(run: readonly string[]): string[] {
  const head = run.slice(0, -1);
  const last = run[run.length - 1] as string;
  const lasts = HAS_DEVANAGARI.test(last) ? hindiForms(last) : tokenForms(last);
  return lasts.map(l => [...head, l].join(' '));
}

/** Every key worth looking up for this page, so one query can answer for the whole page. */
export function candidateKeys(tokens: readonly string[], stop: ReadonlySet<string>): string[] {
  const out = new Set<string>();
  for (let i = 0; i < tokens.length; i += 1) {
    for (let n = 1; n <= MAX_PHRASE_WORDS && i + n <= tokens.length; n += 1) {
      const run = tokens.slice(i, i + n);
      if (run.some(t => t.length === 0) || (n === 1 && isSkippedWord(run[0] as string, stop))) {
        continue;
      }
      for (const key of keysFor(run)) {
        out.add(key);
      }
    }
  }
  return [...out];
}

function isSkippedWord(token: string, stop: ReadonlySet<string>): boolean {
  const minLength = HAS_DEVANAGARI.test(token) ? 2 : 3;
  return token.length < minLength || stop.has(token) || /^\d+$/.test(token);
}

/** Longest-first, non-overlapping runs of words that match a known library title. */
export function findHighlights(tokens: readonly string[], known: ReadonlySet<string>, stop: ReadonlySet<string>): Highlight[] {
  const found: Highlight[] = [];
  let i = 0;
  while (i < tokens.length) {
    let matched: Highlight | null = null;
    for (let n = Math.min(MAX_PHRASE_WORDS, tokens.length - i); n >= 1 && !matched; n -= 1) {
      const run = tokens.slice(i, i + n);
      if (run.some(t => t.length === 0) || (n === 1 && isSkippedWord(run[0] as string, stop))) {
        continue;
      }
      const key = keysFor(run).find(k => known.has(k));
      if (key !== undefined) {
        matched = { start: i, end: i + n - 1, key };
      }
    }
    if (matched) {
      found.push(matched);
      i = matched.end + 1;
    } else {
      i += 1;
    }
  }
  return found;
}

/**
 * Everyday English words that almost every sentence contains. The library has signs for them, but
 * marking them would colour half of every page and bury the words worth studying, so a common
 * word is highlighted only when the chapter material uses it (it is marked as a textbook sign).
 */
export const COMMON_WORDS: ReadonlySet<string> = new Set(
  (
    'the be to of and a in that have i it for not on with he as you do at this but his by from they we say her she or an will my one ' +
    'all would there their what so up out if about who get which go me when make can like time no just him know take people into year ' +
    'your good some could them see other than then now look only come its over think also back after use two how our work first well ' +
    'way even new want because any these give day most us is was are were been am has had did does very much many more such here where ' +
    'why while again still every never always often yes thing things something name called may might must should shall let put say said ' +
    'tell ask need feel try leave call keep begin seem help show hear play run move live believe bring happen write provide sit stand ' +
    'lose pay meet include continue set learn change lead understand watch follow stop create speak read allow add spend grow open walk ' +
    'win offer remember love consider appear buy wait serve die send expect build stay fall cut reach kill remain born old big small ' +
    'little long great high same own right left next last late early young able sure best better soon too off down away through ' +
    'under between both each few another own those whose whom whether until since during before without within against among'
  ).split(' '),
);

/** A highlight to show, given the signs found for it: common words need a textbook sign. */
export function worthHighlighting(key: string, hasTextbookSign: boolean): boolean {
  return key.includes(' ') || hasTextbookSign || !COMMON_WORDS.has(key);
}
