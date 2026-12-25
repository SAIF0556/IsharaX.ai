/**
 * Short ways to write chapter-game rounds for Class 4 Maths (Maths Mela), chapters 1 to 7 (copied from the Class 3
 * helpers under a new name, so the two books never share a file). The right option is placed at a given
 * position, so no answer index is typed by hand, and number options are built from the computed answer.
 */
import type { Bi, FillBlankRound, MatchRound, OrderRound, QuizRound, Scene, SortRound, TrueFalseRound } from '@/chapterGames/types';

export const num = (x: number | string): Bi => ({ en: String(x), hi: String(x) });

/** The options with the right one put at `pos` (taken modulo the option count). */
export function placed(correct: Bi, wrongs: readonly Bi[], pos: number): { options: Bi[]; answer: number } {
  const options = [...wrongs];
  const at = pos % (options.length + 1);
  options.splice(at, 0, correct);
  return { options, answer: at };
}

/** Up to `k` different wrong numbers from `cands` (never the right one, never below 0), padded with near misses. */
export function distract(correct: number, cands: readonly number[], k = 2): number[] {
  const out: number[] = [];
  const push = (x: number) => {
    if (x !== correct && x >= 0 && !out.includes(x) && out.length < k) {
      out.push(x);
    }
  };
  cands.forEach(push);
  for (let d = 1; out.length < k; d++) {
    push(correct + d);
    push(correct - d);
  }
  return out;
}

export function numQuiz(question: Bi, correct: number, cands: readonly number[], why: Bi, pos: number, scene?: Scene): QuizRound {
  return { question, ...placed(num(correct), distract(correct, cands).map(num), pos), why, ...(scene ? { scene } : {}) };
}

export function textQuiz(question: Bi, correct: Bi, wrongs: readonly Bi[], why: Bi, pos: number, scene?: Scene): QuizRound {
  return { question, ...placed(correct, wrongs, pos), why, ...(scene ? { scene } : {}) };
}

export function numFill(sentence: Bi, correct: number, cands: readonly number[], why: Bi, pos: number): FillBlankRound {
  return { sentence, ...placed(num(correct), distract(correct, cands).map(num), pos), why };
}

export function textFill(sentence: Bi, correct: Bi, wrongs: readonly Bi[], why: Bi, pos: number): FillBlankRound {
  return { sentence, ...placed(correct, wrongs, pos), why };
}

export const tf = (statement: Bi, isTrue: boolean, why: Bi): TrueFalseRound => ({ statement, isTrue, why });

export const pairs = (prompt: Bi, list: ReadonlyArray<readonly [Bi, Bi]>, why?: Bi): MatchRound => ({
  prompt,
  pairs: list.map(([left, right]) => ({ left, right })),
  ...(why ? { why } : {}),
});

export const ordered = (prompt: Bi, items: readonly Bi[], why?: Bi): OrderRound => ({ prompt, items: [...items], ...(why ? { why } : {}) });

/** A sort round from one list of cards per bin. */
export const sorted = (prompt: Bi, bins: readonly Bi[], cards: ReadonlyArray<readonly Bi[]>, why?: Bi): SortRound => ({
  prompt,
  bins: [...bins],
  items: cards.flatMap((list, bin) => list.map(text => ({ text, bin }))),
  ...(why ? { why } : {}),
});

/** Zips an English list and a Hindi list of the same length into cards (each book has its own examples). */
export function zipBi(en: readonly string[], hi: readonly string[]): Bi[] {
  if (en.length !== hi.length) {
    throw new Error(`zipBi: ${en.length} English and ${hi.length} Hindi entries`);
  }
  return en.map((e, i) => ({ en: e, hi: hi[i] ?? '' }));
}
