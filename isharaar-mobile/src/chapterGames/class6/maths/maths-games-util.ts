/**
 * Small helpers shared by the Class 6 Maths chapter games (chapters 1 to 5): shorter ways to write rounds,
 * and the number facts (primes, factors, gcd) the answers are computed from.
 */
import { bi, same } from '@/chapterGames/build';
import type { Bi, FillBlankRound, QuizRound, Scene, TrueFalseRound } from '@/chapterGames/types';

export { bi, same };

/** A number (or any text that reads the same in both languages) as an option or card. */
export const num = (x: number | string): Bi => same(String(x));

/** The options with the right one inserted at position `pos` (taken modulo the option count). */
export function placed(correct: Bi, wrongs: Bi[], pos: number): { options: Bi[]; answer: number } {
  const options = [...wrongs];
  const at = pos % (options.length + 1);
  options.splice(at, 0, correct);
  return { options, answer: at };
}

/** Up to `k` distinct wrong numbers from `cands` (never the right one), padded with near misses. */
export function distract(correct: number, cands: readonly number[], k = 3): number[] {
  const out: number[] = [];
  const push = (x: number) => {
    if (x !== correct && x > 0 && !out.includes(x) && out.length < k) {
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

/** A quiz round whose options are numbers. */
export function numQuiz(question: Bi, correct: number, cands: readonly number[], why: Bi, pos: number, scene?: Scene): QuizRound {
  const p = placed(num(correct), distract(correct, cands).map(num), pos);
  return { question, ...p, why, ...(scene ? { scene } : {}) };
}

/** A quiz round with text options. */
export function textQuiz(question: Bi, correct: Bi, wrongs: Bi[], why: Bi, pos: number, scene?: Scene): QuizRound {
  return { question, ...placed(correct, wrongs, pos), why, ...(scene ? { scene } : {}) };
}

/** A fill-in-the-blank round with number options. */
export function numFill(sentence: Bi, correct: number, cands: readonly number[], why: Bi, pos: number): FillBlankRound {
  const p = placed(num(correct), distract(correct, cands).map(num), pos);
  return { sentence, ...p, why };
}

/** A fill-in-the-blank round with text options. */
export function textFill(sentence: Bi, correct: Bi, wrongs: Bi[], why: Bi, pos: number): FillBlankRound {
  return { sentence, ...placed(correct, wrongs, pos), why };
}

export const tf = (statement: Bi, isTrue: boolean, why: Bi): TrueFalseRound => ({ statement, isTrue, why });

export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export const isPrime = (n: number): boolean => {
  if (n < 2) {
    return false;
  }
  for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) {
      return false;
    }
  }
  return true;
};

export const factorsOf = (n: number): number[] => Array.from({ length: n }, (_, i) => i + 1).filter(d => n % d === 0);

/** Prime factors in ascending order, with repeats: 12 -> [2, 2, 3]. */
export function primeFactors(n: number): number[] {
  const out: number[] = [];
  let m = n;
  for (let p = 2; m > 1; p++) {
    while (m % p === 0) {
      out.push(p);
      m /= p;
    }
  }
  return out;
}

export const times = (xs: readonly number[]): string => xs.join(' × ');
