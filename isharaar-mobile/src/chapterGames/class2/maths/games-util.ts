/**
 * Small helpers for the Class 2 Maths chapter games: shorter ways to write rounds with at most three options
 * (the Class 1 and 2 limit), the right one placed at a chosen position so answers do not always sit first.
 */
import { bi, same } from '@/chapterGames/build';
import type { Bi, FillBlankRound, QuizRound, Scene, TrueFalseRound } from '@/chapterGames/types';

export { bi, same };

/** A number (or any text that reads the same in both languages) as an option or card. */
export const num = (x: number | string): Bi => same(String(x));

/** The options with the right one inserted at position `pos` (taken modulo the option count). */
export function placed(correct: Bi, wrongs: readonly Bi[], pos: number): { options: Bi[]; answer: number } {
  const options = [...wrongs];
  const at = pos % (options.length + 1);
  options.splice(at, 0, correct);
  return { options, answer: at };
}

/** Two distinct wrong numbers from `cands` (never the right one, never below zero), padded with near misses. */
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

/** A quiz round whose three options are numbers (or number words such as "₹5"), `fmt` writes each one. */
export function numQuiz(question: Bi, correct: number, cands: readonly number[], why: Bi, pos: number, scene?: Scene, fmt: (n: number) => string = String): QuizRound {
  const p = placed(num(fmt(correct)), distract(correct, cands).map(n => num(fmt(n))), pos);
  return { question, ...p, why, ...(scene ? { scene } : {}) };
}

/** A quiz round with text options. */
export function textQuiz(question: Bi, correct: Bi, wrongs: readonly Bi[], why: Bi, pos: number, scene?: Scene): QuizRound {
  return { question, ...placed(correct, wrongs, pos), why, ...(scene ? { scene } : {}) };
}

/** A fill-in-the-blank round with number options. */
export function numFill(sentence: Bi, correct: number, cands: readonly number[], why: Bi, pos: number, fmt: (n: number) => string = String): FillBlankRound {
  const p = placed(num(fmt(correct)), distract(correct, cands).map(n => num(fmt(n))), pos);
  return { sentence, ...p, why };
}

/** A fill-in-the-blank round with text options. */
export function textFill(sentence: Bi, correct: Bi, wrongs: readonly Bi[], why: Bi, pos: number): FillBlankRound {
  return { sentence, ...placed(correct, wrongs, pos), why };
}

export const tf = (statement: Bi, isTrue: boolean, why: Bi): TrueFalseRound => ({ statement, isTrue, why });
