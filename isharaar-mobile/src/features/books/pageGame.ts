/**
 * Page words for a chapter quest: the printed words on the page the learner is reading, found
 * in the sign pack, so they can be played as a short game. Words with no sign are simply left
 * out; the game only asks about signs the learner can actually see.
 */
import type { PageWord } from '@/data/repositories/booksRepo';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';

export const QUEST_MIN_WORDS = 3;
export const QUEST_MAX_WORDS = 12;

/** Distinct printed tokens, in reading order, ignoring one-letter fragments and bare numbers. */
export function distinctTokens(words: readonly PageWord[]): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const { text } of words) {
    const key = text.normalize('NFC').toLowerCase().replace(/^[^\p{L}\p{M}]+|[^\p{L}\p{M}]+$/gu, '');
    if (key.length < 2 || seen.has(key)) {
      continue;
    }
    seen.add(key);
    out.push(text);
  }
  return out;
}

/** Sign ids for the words on a page, first occurrence first, at most `max`. */
export async function pageWordIds(
  words: readonly PageWord[],
  resolve: (text: string) => Promise<ChainTarget>,
  max: number = QUEST_MAX_WORDS,
): Promise<string[]> {
  const ids: string[] = [];
  for (const token of distinctTokens(words)) {
    const target = await resolve(token);
    if (target.kind === 'word' && !ids.includes(target.wordId)) {
      ids.push(target.wordId);
      if (ids.length >= max) {
        break;
      }
    }
  }
  return ids;
}
