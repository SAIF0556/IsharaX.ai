/**
 * Hindi lemmatiser (Frontend Tech Doc FE-3.4): multi-word verb phrases and single-word
 * suffixes reduced to a dictionary form with two Tries, then looked up in lemma_map.
 *
 *   दौड़ रहा था  ->  [दौड़, रहा, था] -> stem दौड़ + ना -> दौड़ना  (tense: past)
 *   खेलती है      ->  खेलती -> strip ती -> खेल + ना -> खेलना
 *   किताबों       ->  strip ों -> किताब
 *
 * Input is normalised first (NFC, nukta canonical, zero-width removed) using the same
 * `normaliseToken` the server used to build lemma_map. A miss is a miss: we never guess a
 * nearest sign.
 */
import { normaliseToken } from '@/data/content/pack-format';
import type { AuxPhrase, HindiRules, SuffixRule, Tense } from '@/lib/lemmatiser/hindiRules';

interface AuxNode {
  next: Map<string, AuxNode>;
  tense?: Tense;
}

interface SuffixNode {
  next: Map<string, SuffixNode>;
  rules: SuffixRule[];
}

export interface HindiLemmatiser {
  /** Longest matching auxiliary phrase starting at tokens[index], if any. */
  matchAux(tokens: readonly string[], index: number): { length: number; tense: Tense } | null;
  /** Candidate dictionary forms for one normalised word, most specific first. */
  candidates(word: string): string[];
  infinitive: string;
}

export function buildHindiLemmatiser(rules: HindiRules): HindiLemmatiser {
  const auxRoot: AuxNode = { next: new Map() };
  const insertAux = (phrase: AuxPhrase) => {
    let node = auxRoot;
    for (const token of phrase.tokens) {
      let child = node.next.get(token);
      if (!child) {
        child = { next: new Map() };
        node.next.set(token, child);
      }
      node = child;
    }
    node.tense = phrase.tense;
  };
  rules.aux.forEach(phrase => insertAux({ ...phrase, tokens: phrase.tokens.map(t => t.normalize('NFC')) }));

  // Suffix Trie keyed by the word's LAST characters, so longest suffix matches come first.
  const suffixRoot: SuffixNode = { next: new Map(), rules: [] };
  for (const rule of rules.suffixes) {
    let node = suffixRoot;
    for (const ch of [...rule.suffix.normalize('NFC')].reverse()) {
      let child = node.next.get(ch);
      if (!child) {
        child = { next: new Map(), rules: [] };
        node.next.set(ch, child);
      }
      node = child;
    }
    node.rules.push(rule);
  }

  return {
    infinitive: rules.infinitive,

    matchAux(tokens, index) {
      let node = auxRoot;
      let best: { length: number; tense: Tense } | null = null;
      for (let i = index; i < tokens.length; i += 1) {
        const child = node.next.get(tokens[i] as string);
        if (!child) {
          break;
        }
        node = child;
        if (node.tense) {
          best = { length: i - index + 1, tense: node.tense };
        }
      }
      return best;
    },

    candidates(word) {
      const chars = [...word];
      const matches: SuffixRule[] = [];
      let node = suffixRoot;
      for (let i = chars.length - 1; i >= 1; i -= 1) {
        const child = node.next.get(chars[i] as string);
        if (!child) {
          break;
        }
        node = child;
        matches.unshift(...child.rules);
      }
      // matches were collected shortest-suffix first; most specific (longest) goes first.
      const ordered = [...matches].sort((a, b) => [...b.suffix].length - [...a.suffix].length);
      const out: string[] = [];
      const push = (c: string) => {
        if ([...c].length >= 2 && c !== word && !out.includes(c)) {
          out.push(c);
        }
      };
      for (const rule of ordered) {
        const stem = chars.slice(0, chars.length - [...rule.suffix].length).join('') + rule.replace;
        push(rule.pos === 'verb' ? stem + rules.infinitive : stem);
        if (rule.pos === 'verb') {
          // Some verbs are listed by stem in the dictionary, so try the bare stem too.
          push(stem);
        }
      }
      return out;
    },
  };
}

export type HindiLemmaResult =
  | { kind: 'hit'; wordId: string; matchedForm: string; tense: Tense | null }
  | { kind: 'miss'; tense: Tense | null }
  | { kind: 'empty' };

export type HindiLookup = (surfaceForm: string) => Promise<readonly string[]>;

/**
 * Lemmatises the token at `index` in a sentence, using following auxiliaries (रहा था) to
 * find the verb stem and the tense. `tokens` must already be normalised.
 */
export async function lemmatiseHindiAt(
  tokens: readonly string[],
  index: number,
  lemmatiser: HindiLemmatiser,
  lookup: HindiLookup,
): Promise<HindiLemmaResult & { consumed: number }> {
  const token = tokens[index];
  if (!token) {
    return { kind: 'empty', consumed: 1 };
  }
  const aux = lemmatiser.matchAux(tokens, index + 1);
  const tense = aux?.tense ?? null;
  const consumed = 1 + (aux?.length ?? 0);

  const exact = await lookup(token);
  if (exact[0] !== undefined) {
    return { kind: 'hit', wordId: exact[0], matchedForm: token, tense, consumed };
  }
  const forms = aux ? [token + lemmatiser.infinitive, token, ...lemmatiser.candidates(token)] : lemmatiser.candidates(token);
  for (const form of forms) {
    const ids = await lookup(form);
    if (ids[0] !== undefined) {
      return { kind: 'hit', wordId: ids[0], matchedForm: form, tense, consumed };
    }
  }
  return { kind: 'miss', tense, consumed };
}

/** Normalises a raw Hindi token with the server's function; null if nothing is lookup-able. */
export function normaliseHindi(raw: string): string | null {
  return normaliseToken(raw, 'hi');
}
