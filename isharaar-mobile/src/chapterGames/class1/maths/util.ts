/**
 * Helpers for the Class 1 Maths chapter games: numbers as options, and rounds whose answer index is found from the
 * right value (never typed by hand). Class 1 rounds have 2 or 3 options.
 */
import type { FillBlankRound, QuizRound } from '@/chapterGames/types';
import type { Bi, Scene } from '@/lineart/scene';

export const num = (n: number): Bi => ({ en: String(n), hi: String(n) });

/**
 * Three numbers in a row that include `answer`, in counting order. `variant` (0, 1, 2) moves where the answer sits
 * (middle, first, last), so the right option is not always in the same place. Never below `min` or above `max`.
 */
export function nearNumbers(answer: number, variant = 0, min = 0, max = Number.POSITIVE_INFINITY): number[] {
  const lo = Math.min(max - 2, Math.max(min, answer - ([1, 0, 2][variant % 3] ?? 1)));
  return [lo, lo + 1, lo + 2];
}

/** A quiz round with number options; the answer index comes from the value. */
export function numberQuiz(question: Bi, answer: number, options: number[], why: Bi, scene?: Scene): QuizRound {
  return { question, options: options.map(num), answer: options.indexOf(answer), why, ...(scene ? { scene } : null) };
}

/** A quiz round with word options; `right` is the right option (matched by its English). */
export function wordQuiz(question: Bi, options: Bi[], right: Bi, why: Bi, scene?: Scene): QuizRound {
  return { question, options, answer: options.findIndex(o => o.en === right.en), why, ...(scene ? { scene } : null) };
}

/** A fill-in-the-blank round; `right` is the right option (matched by its English). */
export function fillWord(sentence: Bi, options: Bi[], right: Bi, why: Bi): FillBlankRound {
  return { sentence, options, answer: options.findIndex(o => o.en === right.en), why };
}

/** A fill-in-the-blank round with number options. */
export function fillNumber(sentence: Bi, answer: number, options: number[], why: Bi): FillBlankRound {
  return { sentence, options: options.map(num), answer: options.indexOf(answer), why };
}
