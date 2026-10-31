/**
 * Number puzzles of Class 6 Maths chapter 3 (Number Play), as pure functions. The chapter's pictures and
 * its test both use them, so every number a learner sees is computed, never typed.
 */

/** How many of each child's neighbours (left and right) are taller. */
export function tallerNeighbours(heights: readonly number[]): number[] {
  return heights.map((h, i) => {
    let n = 0;
    if (i > 0 && (heights[i - 1] ?? 0) > h) {
      n++;
    }
    if (i < heights.length - 1 && (heights[i + 1] ?? 0) > h) {
      n++;
    }
    return n;
  });
}

/** Every order of the numbers 1..n (n small), in lexicographic order. */
export function permutations(n: number): number[][] {
  const out: number[][] = [];
  const walk = (prefix: number[], rest: number[]) => {
    if (rest.length === 0) {
      out.push(prefix);
      return;
    }
    rest.forEach((v, i) => walk([...prefix, v], [...rest.slice(0, i), ...rest.slice(i + 1)]));
  };
  walk([], Array.from({ length: n }, (_, i) => i + 1));
  return out;
}

/** The first line-up of `n` children of different heights (1..n) whose calls are `calls`, or null. */
export function lineUpFor(calls: readonly number[]): number[] | null {
  return permutations(calls.length).find(p => tallerNeighbours(p).every((c, i) => c === calls[i])) ?? null;
}

/** The most children of `n` who can say 2 at once, and a line-up that does it. */
export function mostTwos(n: number): { count: number; heights: number[] } {
  let best = { count: -1, heights: [] as number[] };
  permutations(n).forEach(p => {
    const count = tallerNeighbours(p).filter(c => c === 2).length;
    if (count > best.count) {
      best = { count, heights: p };
    }
  });
  return best;
}

/** Indexes of the supercells of a row: bigger than every adjacent cell. */
export function rowSupercells(row: readonly number[]): number[] {
  return row.flatMap((v, i) => ((i === 0 || v > (row[i - 1] ?? 0)) && (i === row.length - 1 || v > (row[i + 1] ?? 0)) ? [i] : []));
}

/** The cells left, right, above and below (r, c) in a grid. */
export function gridNeighbours(grid: ReadonlyArray<readonly number[]>, r: number, c: number): number[] {
  const out: number[] = [];
  [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(([rr = 0, cc = 0]) => {
    const v = grid[rr]?.[cc];
    if (v !== undefined) {
      out.push(v);
    }
  });
  return out;
}

/** [row, col] of every supercell of a grid. */
export function gridSupercells(grid: ReadonlyArray<readonly number[]>): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (gridNeighbours(grid, r, c).every(n => v > n)) {
        out.push([r, c]);
      }
    }),
  );
  return out;
}

/** All ways to swap two digits of one number in the grid (no leading zero) that leave exactly `target` supercells. */
export function digitSwapsGiving(grid: ReadonlyArray<readonly number[]>, target: number): Array<{ r: number; c: number; from: number; to: number }> {
  const out: Array<{ r: number; c: number; from: number; to: number }> = [];
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      const s = String(v);
      const seen = new Set<number>();
      for (let i = 0; i < s.length; i++) {
        for (let j = i + 1; j < s.length; j++) {
          const ch = s.split('');
          [ch[i], ch[j]] = [ch[j] ?? '', ch[i] ?? ''];
          if (ch[0] === '0') {
            continue;
          }
          const to = Number(ch.join(''));
          if (to === v || seen.has(to)) {
            continue;
          }
          seen.add(to);
          const next = grid.map((rw, rr) => rw.map((x, cc) => (rr === r && cc === c ? to : x)));
          if (gridSupercells(next).length === target) {
            out.push({ r, c, from: v, to });
          }
        }
      }
    }),
  );
  return out;
}

export const digitsOf = (n: number): number[] => String(n).split('').map(Number);
export const digitSum = (n: number): number => digitsOf(n).reduce((a, b) => a + b, 0);

/** How many numbers have exactly `k` digits (1-digit: 1 to 9). */
export const countWithDigits = (k: number): number => 10 ** k - 10 ** (k - 1);

/** The smallest number whose digits add up to `s`. */
export function smallestWithDigitSum(s: number): number {
  for (let n = 1; ; n++) {
    if (digitSum(n) === s) {
      return n;
    }
  }
}

/** The largest number with `k` digits whose digits add up to `s` (greedy: big digits first). */
export function largestWithDigitSum(s: number, k: number): number {
  let left = s;
  const ds: number[] = [];
  for (let i = 0; i < k; i++) {
    const d = Math.min(9, left);
    ds.push(d);
    left -= d;
  }
  return Number(ds.join(''));
}

/** How many times digit `digit` is written when writing 1, 2, ..., n. */
export function timesDigitWritten(digit: number, n: number): number {
  let count = 0;
  for (let i = 1; i <= n; i++) {
    count += digitsOf(i).filter(x => x === digit).length;
  }
  return count;
}

export const reverse = (n: number): number => Number(String(n).split('').reverse().join(''));
export const isPalindrome = (n: number | string): boolean => {
  const s = String(n);
  return s === s.split('').reverse().join('');
};

/** Reverse-and-add until a palindrome: the list of sums (the last one is the palindrome). */
export function reverseAddChain(start: number, maxSteps = 30): number[] {
  const out: number[] = [];
  let n = start;
  for (let i = 0; i < maxSteps; i++) {
    n = n + reverse(n);
    out.push(n);
    if (isPalindrome(n)) {
      break;
    }
  }
  return out;
}

/** All 3-digit palindromes made only from the given digits. */
export const palindromesFrom = (digits: readonly number[]): number[] =>
  digits.flatMap(a => digits.map(b => a * 101 + b * 10)).sort((x, y) => x - y);

/** The 5-digit puzzle: odd palindrome, tens = 2 × units, hundreds = 2 × tens. */
export function palindromePuzzle(): number[] {
  const out: number[] = [];
  for (let n = 10001; n <= 99999; n += 2) {
    const [, , h = 0, t = 0, u = 0] = digitsOf(n);
    if (isPalindrome(n) && t === 2 * u && h === 2 * t) {
      out.push(n);
    }
  }
  return out;
}

/** One Kaprekar step with `width` digits (a number with fewer digits is padded with zeros). */
export function kaprekarStep(n: number, width = 4): { a: number; b: number; c: number } {
  const ds = String(n).padStart(width, '0').split('').sort();
  const b = Number(ds.join(''));
  const a = Number([...ds].reverse().join(''));
  return { a, b, c: a - b };
}

/** The Kaprekar steps from `n` until the result repeats (the last step's c equals its input). */
export function kaprekarChain(n: number, width = 4): Array<{ a: number; b: number; c: number }> {
  const out: Array<{ a: number; b: number; c: number }> = [];
  let x = n;
  for (let i = 0; i < 20; i++) {
    const s = kaprekarStep(x, width);
    out.push(s);
    if (s.c === x) {
      break;
    }
    x = s.c;
  }
  return out;
}

/** Steps until the Kaprekar constant first appears. */
export const kaprekarSteps = (n: number, width = 4): number => {
  const chain = kaprekarChain(n, width);
  const last = chain[chain.length - 1]?.c ?? 0;
  return chain.findIndex(s => s.c === last) + 1;
};

/** Every time on a 12-hour clock as [hour, minute], from 1:00 to 12:59. */
const clockTimes = (): Array<[number, number]> =>
  Array.from({ length: 12 * 60 }, (_, i) => [Math.floor(i / 60) + 1, i % 60] as [number, number]);

export const clockText = ([h, m]: readonly [number, number]): string => `${h}:${String(m).padStart(2, '0')}`;
export const isPalindromeTime = (t: readonly [number, number]): boolean => isPalindrome(clockText(t).replace(':', ''));

/** Minutes from `from` to the next time whose digits read the same both ways, and that time. */
export function nextPalindromeTime(from: readonly [number, number]): { minutes: number; time: [number, number] } {
  const all = clockTimes();
  const start = all.findIndex(([h, m]) => h === from[0] && m === from[1]);
  for (let k = 1; k <= all.length; k++) {
    const t = all[(start + k) % all.length] ?? [12, 0];
    if (isPalindromeTime(t)) {
      return { minutes: k, time: t };
    }
  }
  return { minutes: 0, time: [from[0], from[1]] };
}

/** The largest and smallest numbers made from the digits (each used once, no leading zero). */
export function largestSmallest(digits: readonly number[]): { largest: number; smallest: number } {
  const up = [...digits].sort((a, b) => a - b);
  const largest = Number([...up].reverse().join(''));
  const firstNonZero = up.findIndex(d => d > 0);
  const lead = up[firstNonZero] ?? 0;
  const rest = [...up.slice(0, firstNonZero), ...up.slice(firstNonZero + 1)];
  return { largest, smallest: Number([lead, ...rest].join('')) };
}

/** Which totals (multiples of `step`, up to `max`) can be made by adding the parts, each used any number of times. */
export function reachable(parts: readonly number[], max: number): Set<number> {
  const ok = new Set<number>([0]);
  for (let v = 1; v <= max; v++) {
    if (parts.some(p => p <= v && ok.has(v - p))) {
      ok.add(v);
    }
  }
  return ok;
}

export const collatzNext = (n: number): number => (n % 2 === 0 ? n / 2 : 3 * n + 1);
export function collatz(start: number): number[] {
  const out = [start];
  let n = start;
  while (n !== 1 && out.length < 200) {
    n = collatzNext(n);
    out.push(n);
  }
  return out;
}

/** In "add 1 to `most`, first to `target` wins", the numbers the winner says (target, target − (most+1), ...). */
export function winningNumbers(target: number, most: number): number[] {
  const out: number[] = [];
  for (let v = target; v > 0; v -= most + 1) {
    out.unshift(v);
  }
  return out;
}

/** Number of digits. */
export const digitCount = (n: number): number => String(Math.abs(n)).length;
