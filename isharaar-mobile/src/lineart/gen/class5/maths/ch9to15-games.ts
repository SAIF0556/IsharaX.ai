/**
 * Short ways to write chapter-game rounds for Class 5 Maths (Maths Mela), chapters 9 to 15. The right option is
 * placed at a given position, so no answer index is typed by hand, and number options are built from the computed
 * answer. (The same idea as the helpers for chapters 1 to 8, written again here so the two parts never depend on
 * each other.)
 */
import type { Bi, FillBlankRound, MatchRound, OrderRound, QuizRound, Scene, SortRound, TrueFalseRound } from '@/chapterGames/types';
import { group } from '@/lineart/geometry';

/** A number as a card, with the book's commas (9,913). */
export const card = (x: number | string): Bi => {
  const s = typeof x === 'number' ? group(x) : x;
  return { en: s, hi: s };
};

/** The options with the right one put at `pos` (taken modulo the option count). */
export function placeAt(correct: Bi, wrongs: readonly Bi[], pos: number): { options: Bi[]; answer: number } {
  const options = [...wrongs];
  const at = pos % (options.length + 1);
  options.splice(at, 0, correct);
  return { options, answer: at };
}

/** Up to `k` different wrong numbers from `cands` (never the right one, never below 0), padded with near misses. */
export function wrongNums(correct: number, cands: readonly number[], k = 2): number[] {
  const out: number[] = [];
  const push = (x: number) => {
    if (x !== correct && x >= 0 && Number.isInteger(x) && !out.includes(x) && out.length < k) {
      out.push(x);
    }
  };
  cands.forEach(push);
  for (let dd = 1; out.length < k; dd++) {
    push(correct + dd);
    push(correct - dd);
  }
  return out;
}

export function quizNum(question: Bi, correct: number, cands: readonly number[], why: Bi, pos: number, scene?: Scene, k = 2): QuizRound {
  return { question, ...placeAt(card(correct), wrongNums(correct, cands, k).map(card), pos), why, ...(scene ? { scene } : {}) };
}

export function quizText(question: Bi, correct: Bi, wrongs: readonly Bi[], why: Bi, pos: number, scene?: Scene): QuizRound {
  return { question, ...placeAt(correct, wrongs, pos), why, ...(scene ? { scene } : {}) };
}

export function fillNum(sentence: Bi, correct: number, cands: readonly number[], why: Bi, pos: number, k = 2): FillBlankRound {
  return { sentence, ...placeAt(card(correct), wrongNums(correct, cands, k).map(card), pos), why };
}

export function fillText(sentence: Bi, correct: Bi, wrongs: readonly Bi[], why: Bi, pos: number): FillBlankRound {
  return { sentence, ...placeAt(correct, wrongs, pos), why };
}

export const trueFalse = (statement: Bi, isTrue: boolean, why: Bi): TrueFalseRound => ({ statement, isTrue, why });

export const matchRound = (prompt: Bi, list: ReadonlyArray<readonly [Bi, Bi]>, why?: Bi): MatchRound => ({
  prompt,
  pairs: list.map(([left, right]) => ({ left, right })),
  ...(why ? { why } : {}),
});

export const orderRound = (prompt: Bi, items: readonly Bi[], why?: Bi): OrderRound => ({ prompt, items: [...items], ...(why ? { why } : {}) });

/** A sort round from one list of cards per bin. */
export const sortRound = (prompt: Bi, bins: readonly Bi[], cards: ReadonlyArray<readonly Bi[]>, why?: Bi): SortRound => ({
  prompt,
  bins: [...bins],
  items: cards.flatMap((list, bin) => list.map(text => ({ text, bin }))),
  ...(why ? { why } : {}),
});
