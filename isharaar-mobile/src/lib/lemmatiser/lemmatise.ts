/**
 * Lemmatisation lite (Frontend Tech Doc FE-1.12).
 *
 * 1. Normalise. 2. Exact lemma_map lookup. 3. Suffix-rule fallback, each candidate looked up.
 * 4. Miss → the caller shows the Not Found card (runtime fingerspelling + "Ask my teacher").
 *
 * We never guess a "nearest" sign: a wrong sign is worse than fingerspelling.
 * Phase 3 adds compromise (lazy) for English and the Hindi suffix Trie on the fallback path.
 */
import { normaliseToken } from '@/data/content/pack-format';
import { IRREGULAR_EN } from '@/lib/lemmatiser/englishIrregular';
import { englishSuffixCandidates } from '@/lib/lemmatiser/suffixRules';

export type Lang = 'en' | 'hi';

/** Looks a surface form up in lemma_map and returns matching word IDs (lowest first). */
export type LemmaLookup = (lang: Lang, surfaceForm: string) => Promise<readonly string[]>;

export type LemmaResult =
  | { kind: 'hit'; wordId: string; normalised: string; matchedForm: string; via: 'exact' | 'suffix' }
  | { kind: 'miss'; normalised: string }
  | { kind: 'empty' };

export async function lemmatise(raw: string, lang: Lang, lookup: LemmaLookup): Promise<LemmaResult> {
  const normalised = normaliseToken(raw, lang) ?? '';
  if (normalised.length === 0) {
    return { kind: 'empty' };
  }

  const exact = await lookup(lang, normalised);
  if (exact[0] !== undefined) {
    return { kind: 'hit', wordId: exact[0], normalised, matchedForm: normalised, via: 'exact' };
  }

  if (lang === 'en') {
    const irregular = IRREGULAR_EN[normalised];
    const candidates = irregular ? [irregular, ...englishSuffixCandidates(normalised)] : englishSuffixCandidates(normalised);
    for (const candidate of candidates) {
      const ids = await lookup(lang, candidate);
      if (ids[0] !== undefined) {
        return { kind: 'hit', wordId: ids[0], normalised, matchedForm: candidate, via: 'suffix' };
      }
    }
  }

  return { kind: 'miss', normalised };
}
