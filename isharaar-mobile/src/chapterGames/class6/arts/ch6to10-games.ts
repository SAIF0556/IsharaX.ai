/**
 * Short builders for the Class 6 Arts music chapters 6 to 10 games (tuples of [English, Hindi]).
 * Pure data helpers; no randomness.
 */
import { bi } from '@/chapterGames/build';
import type { Bi, FillBlankRound, MatchRound, OrderRound, QuizRound, SortRound, TrueFalseRound } from '@/chapterGames/types';
import type { Scene } from '@/lineart/scene';

export type T = [string, string];
const b = (t: T): Bi => bi(t[0], t[1]);

export const quiz = (q: T, opts: T[], answer: number, why: T, scene?: Scene): QuizRound => ({
  question: b(q),
  options: opts.map(b),
  answer,
  why: b(why),
  ...(scene ? { scene } : null),
});

export const tf = (s: T, isTrue: boolean, why: T): TrueFalseRound => ({ statement: b(s), isTrue, why: b(why) });

export const fill = (s: T, opts: T[], answer: number, why: T): FillBlankRound => ({ sentence: b(s), options: opts.map(b), answer, why: b(why) });

/** `count` match rounds, each taking `size` neighbouring pairs of the pool (wrapping round). */
export function matchRounds(prompt: T, pool: Array<[T, T]>, why: T, count = 5, size = 3): MatchRound[] {
  return Array.from({ length: count }, (_, k) => ({
    prompt: b(prompt),
    pairs: Array.from({ length: size + (k % 2) }, (__, j) => {
      const [l, r] = pool[(k + j) % pool.length] as [T, T];
      return { left: b(l), right: b(r) };
    }),
    why: b(why),
  }));
}

export const orderRound = (prompt: T, items: T[], why?: T): OrderRound => ({ prompt: b(prompt), items: items.map(b), ...(why ? { why: b(why) } : null) });

export const sortRound = (prompt: T, bins: T[], items: Array<[T, number]>): SortRound => ({
  prompt: b(prompt),
  bins: bins.map(b),
  items: items.map(([t, bin]) => ({ text: b(t), bin })),
});

/** `count` sort rounds from a pool, each a window of `size` items starting at a different place. */
export function sortRounds(prompt: T, bins: T[], pool: Array<[T, number]>, count = 5, size = 5): SortRound[] {
  return Array.from({ length: count }, (_, k) => sortRound(prompt, bins, Array.from({ length: size }, (__, j) => pool[(k * 2 + j) % pool.length] as [T, number])));
}
