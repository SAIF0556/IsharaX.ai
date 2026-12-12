import type { Draw } from '@/lineart/draw';
import {
  BOX,
  boxDigits,
  chest,
  commonFactors,
  containsAll,
  coprime,
  digitsAt,
  dotArray,
  factorTree,
  factorsOf,
  firstCommonMultiple,
  gcd,
  gridNumbers,
  hop,
  isComposite,
  isPrime,
  leaves,
  markBox,
  mid,
  multiplesUpTo,
  numberGrid,
  primeFactors,
  primeRow,
  ring,
  shade,
  sieve,
  splitTree,
  stringArt,
  strike,
  times,
  type NumberGrid,
} from '@/lineart/gen/primetime';
import { equation } from '@/lineart/gen/shapes';
import { numberLine } from '@/lineart/gen/numberline';
import { factorPairs } from '@/lineart/geometry';
import { step, type Check, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/**
 * Class 6 Maths chapter 5: Prime Time (Hindi book `fhgp105`). Picture lessons are written here:
 * add sections, then lessons whose `section` is one of their ids (see docs/line-art-lessons.md, section 3.4).
 */

const cap = (en: string, hi: string): Bi => ({ en, hi });
const YES = cap('Yes', 'हाँ');
const NO = cap('No', 'नहीं');
const yesNo = (truth: boolean, question: Bi, why: Bi): Check => ({ question, options: [YES, NO], answer: truth ? 0 : 1, why });
/** A check whose options are numbers; the right one is the first that passes `ok`. */
function pick(question: Bi, values: readonly number[], ok: (n: number) => boolean, why: Bi): Check {
  return { question, options: values.map(v => cap(String(v), String(v))), answer: values.findIndex(ok), why };
}

/** The textbook's numbers, used by the pictures and asserted in the chapter test. */
export const CH5 = {
  idli: 3,
  vada: 5,
  gameTo: 90,
  treasure: 24,
  jumpy: 4,
  twoTreasures: [14, 36] as const,
  jump7: 7,
  bothReach: [15, 30] as const,
  table: { from: 31, to: 70, a: 3, b: 4 },
  perfect: 28,
  figs: [12, 7] as const,
  safe: { notSafe: [12, 26] as const, safe: [4, 9] as const, check: [15, 39] as const },
  anshu: { a: 56, b: 63, wrong: [[14, 4], [21, 3]] as const, right: [[7, 8], [9, 7]] as const },
  tree56: [4, 14] as const,
  pairs36: [[2, 18], [3, 12], [4, 9], [6, 6]] as const,
  product72: [12, 6] as const,
  coprimePairs: [[56, 63], [80, 63], [40, 231], [242, 195]] as const,
  divides: [[168, 12], [75, 21], [42, 12]] as const,
  big: 8560,
  four: 8536,
  special: [9, 16, 25, 43] as const,
  puzzle: { rows: [75, 42, 102], cols: [170, 30, 63] },
};

/** Perfect numbers up to n: the sum of all factors is twice the number. */
export const perfectUpTo = (n: number): number[] =>
  Array.from({ length: n }, (_, i) => i + 1).filter(k => factorsOf(k).reduce((a, b) => a + b, 0) === 2 * k);

/** First run of `len` consecutive composite numbers at or below `limit`. */
export function compositeRun(len: number, limit: number): number[] {
  for (let s = 2; s + len - 1 <= limit; s++) {
    const run = Array.from({ length: len }, (_, i) => s + i);
    if (run.every(isComposite)) {
      return run;
    }
  }
  return [];
}

/** Twin primes (two primes 2 apart) below n. */
export const twinPrimes = (n: number): Array<[number, number]> =>
  Array.from({ length: n - 2 }, (_, i) => i + 1)
    .filter(p => p + 2 < n && isPrime(p) && isPrime(p + 2))
    .map(p => [p, p + 2]);

/** How many pegs a thread tied to every gap-th of n pegs reaches. */
export const pegsTouched = (n: number, gap: number): number => n / gcd(n, gap);

/**
 * Every way to fill a rows x cols grid with primes so that each row multiplies to its row number and each
 * column to its column number (the textbook's prime puzzle).
 */
export function solvePrimePuzzle(rows: readonly number[], cols: readonly number[]): number[][][] {
  const n = rows.length;
  const m = cols.length;
  const grid: number[][] = rows.map(() => cols.map(() => 0));
  const out: number[][][] = [];
  const r = [...rows];
  const c = [...cols];
  const go = (k: number): void => {
    if (k === n * m) {
      if (r.every(v => v === 1) && c.every(v => v === 1)) {
        out.push(grid.map(row => [...row]));
      }
      return;
    }
    const i = Math.floor(k / m);
    const j = k % m;
    const cands = [...new Set(primeFactors(r[i] ?? 1))].filter(p => (c[j] ?? 1) % p === 0);
    for (const p of cands) {
      const row = grid[i];
      if (!row) {
        return;
      }
      row[j] = p;
      r[i] = (r[i] ?? 1) / p;
      c[j] = (c[j] ?? 1) / p;
      // A row's last cell must use up the rest of the row's product.
      const rowDone = j < m - 1 || r[i] === 1;
      const colDone = i < n - 1 || c[j] === 1;
      if (rowDone && colDone) {
        go(k + 1);
      }
      r[i] = (r[i] ?? 1) * p;
      c[j] = (c[j] ?? 1) * p;
    }
  };
  go(0);
  return out;
}

// ------------------------------------------------------------------ shared drawings

/** The 1-30 (or 1-90) game table: multiples of 3 ringed, multiples of 5 shaded, both boxed. */
function idliTable(d: Draw, upto: number, show: { three: number; five: number; both: number }, small = false): NumberGrid {
  const rows = upto / 10;
  const g = numberGrid(d, small ? { x: 28, y: 18, w: 264, h: 180, cols: 10, rows, start: 1, numbers: false, at: 0 } : { x: 28, y: 26, w: 264, h: 120, cols: 10, rows, start: 1, numbers: false, at: 0 });
  const size = small ? 11 : 15;
  const all = Array.from({ length: upto }, (_, i) => i + 1);
  const fives = all.filter(n => n % CH5.vada === 0);
  const threes = all.filter(n => n % CH5.idli === 0);
  const both = all.filter(n => n % CH5.idli === 0 && n % CH5.vada === 0);
  if (show.five >= 0) {
    fives.forEach((n, i) => shade(d, g, n, { at: show.five + (show.five > 0 ? i * 0.15 : 0) }));
  }
  gridNumbers(d, g, 1, upto, size, 0.1);
  if (show.three >= 0) {
    threes.forEach((n, i) => ring(d, g.c(n), small ? 8.5 : 12, { at: show.three + (show.three > 0 ? i * (small ? 0.06 : 0.15) : 0) }));
  }
  if (show.both >= 0) {
    both.forEach((n, i) => {
      const [x, y] = g.c(n);
      d.rect([x - g.cw / 2 + 1, y - g.ch / 2 + 1], [x + g.cw / 2 - 1, y + g.ch / 2 - 1], { role: 'accent', stroke: 3.5, at: show.both + i * 0.3, dur: 0.25 });
    });
  }
  return g;
}

/** Legend row: ring = idli, shade = vada. */
function idliLegend(d: Draw, y: number, at: number, five: boolean): void {
  ring(d, [44, y], 9, { at });
  d.text(mid([58, y], 15), cap('idli (3, 6, 9...)', 'इडली (3, 6, 9...)'), { size: 15, anchor: 'start', at });
  if (five) {
    d.rect([178, y - 9], [196, y + 9], { role: 'grid', fill: 'glow', fillOpacity: 0.45, stroke: 1, at, dur: 0.2 });
    d.text(mid([204, y], 15), cap('vada (5, 10...)', 'वड़ा (5, 10...)'), { size: 15, anchor: 'start', at });
  }
}

/** A plain number line from a to b with ticks at every whole number; returns value -> point. */
function line(d: Draw, x0: number, x1: number, y: number, max: number, at = 0): (v: number) => Pt {
  d.line([x0, y], [x1, y], { stroke: 2, at, dur: 0.4 });
  const pos = (v: number): Pt => [x0 + ((x1 - x0) * v) / max, y];
  for (let v = 0; v <= max; v++) {
    d.line([pos(v)[0], y - 3], [pos(v)[0], y + 3], { stroke: 1.5, at: at + 0.2, dur: 0.1 });
  }
  d.text(mid([pos(0)[0], y + 16], 12), '0', { size: 12, at: at + 0.2 });
  return pos;
}

/** Hops of size k from 0 while they stay at or below `until`. Returns where they landed. */
function hops(d: Draw, pos: (v: number) => Pt, k: number, until: number, at: number, o: { below?: boolean; every?: number; role?: 'primary' | 'accent' } = {}): number[] {
  const landed: number[] = [];
  for (let v = 0, i = 0; v + k <= until; v += k, i++) {
    hop(d, pos(v), pos(v + k), { at: at + i * (o.every ?? 0.35), below: o.below, role: o.role });
    landed.push(v + k);
  }
  return landed;
}

/** Factors of two numbers in two rows, one column per value, so common factors line up; common ones get a box. */
function factorRows(d: Draw, a: number, b: number, at: number, markAt: number): number[] {
  const fa = factorsOf(a);
  const fb = factorsOf(b);
  const all = [...new Set([...fa, ...fb])].sort((x, y) => x - y);
  const x0 = 72;
  const dx = Math.min(30, (300 - x0) / all.length);
  const xOf = (v: number) => x0 + dx * (all.indexOf(v) + 0.5);
  const rowsY = [80, 140];
  [a, b].forEach((n, r) => {
    const y = rowsY[r] ?? 0;
    d.text(mid([60, y], 16), `${n}:`, { size: 16, anchor: 'end', at: at + r * 0.6, role: 'primary' });
    factorsOf(n).forEach((f, i) => {
      // Rings only when the columns are wide enough to keep them apart.
      if (dx >= 26) {
        ring(d, [xOf(f), y], 11, { at: at + r * 0.6 + i * 0.08, role: 'grid', stroke: 1.5 });
      }
      d.text(mid([xOf(f), y], 14), String(f), { size: 14, at: at + r * 0.6 + i * 0.08 });
    });
  });
  const common = commonFactors(a, b);
  common.forEach((f, i) => {
    const x = xOf(f);
    d.rect([x - dx / 2 + 2, 62], [x + dx / 2 - 2, 158], { role: 'accent', stroke: 3, at: markAt + i * 0.3, dur: 0.3 });
  });
  return common;
}

/** Bars: a whole of `total` split into `parts` (left to right), each part labelled when it is wide enough. */
function partsBar(d: Draw, y: number, total: number, parts: readonly number[], at: number, label: (v: number) => string = String): void {
  const x0 = 28;
  const w = 264;
  let x = x0;
  parts.forEach((p, i) => {
    const pw = (p / total) * w;
    d.rect([x, y - 10], [x + pw, y + 10], { role: 'ink', stroke: 1.5, fill: i % 2 ? 'accent' : 'primary', fillOpacity: 0.35, at: at + i * 0.3, dur: 0.25 });
    if (pw >= 18) {
      d.text(mid([x + pw / 2, y - 22], 14), label(p), { size: 14, at: at + i * 0.3 + 0.1 });
    }
    x += pw;
  });
  const small = parts.filter(p => (p / total) * w < 18);
  if (small.length > 0) {
    const sw = (small.reduce((s, p) => s + p, 0) / total) * w;
    d.text(mid([x0 + sw / 2 + 6, y + 24], 13), small.join(' + '), { size: 13, at: at + 0.2 });
  }
}

/** Two prime factorisations in rows; equal primes linked. Returns the common primes. */
function compareRows(d: Draw, a: number, b: number, at: number): number[] {
  const pa = primeFactors(a);
  const pb = primeFactors(b);
  const ca = primeRow(d, 40, 60, a, pa, { at, labelW: 62 });
  const cb = primeRow(d, 40, 120, b, pb, { at: at + 0.8, labelW: 62 });
  const common = [...new Set(pa)].filter(p => pb.includes(p));
  common.forEach((p, k) => {
    const ia = pa.indexOf(p);
    const ib = pb.indexOf(p);
    const A = ca[ia];
    const B = cb[ib];
    if (A && B) {
      markBox(d, A, { at: at + 2 + k * 0.3 });
      markBox(d, B, { at: at + 2 + k * 0.3 });
      d.line([A[0], A[1] + 15], [B[0], B[1] - 15], { role: 'accent', stroke: 2.5, dash: true, at: at + 2.2 + k * 0.3 });
    }
  });
  return common;
}

/** Match each prime of `small` with an unused equal prime of `big`. Returns big's unused primes and small's unmatched indexes. */
function divideRows(d: Draw, big: number, small: number, at: number): { rest: number[]; missing: number[] } {
  const pb = primeFactors(big);
  const ps = primeFactors(small);
  const cb = primeRow(d, 40, 60, big, pb, { at, labelW: 62 });
  const cs = primeRow(d, 40, 140, small, ps, { at: at + 0.8, labelW: 62 });
  const used = new Set<number>();
  const missing: number[] = [];
  ps.forEach((p, i) => {
    const j = pb.findIndex((q, k) => q === p && !used.has(k));
    const S = cs[i];
    if (!S) {
      return;
    }
    const when = at + 2 + i * 0.5;
    if (j >= 0) {
      used.add(j);
      const B = cb[j];
      if (B) {
        d.line([S[0], S[1] - 13], [B[0], B[1] + 13], { role: 'primary', stroke: 2.5, at: when, dur: 0.3 });
      }
    } else {
      missing.push(i);
      d.rect([S[0] - BOX / 2 - 1, S[1] - 14], [S[0] + BOX / 2 + 1, S[1] + 14], { role: 'accent', stroke: 3.5, dash: true, at: when, dur: 0.3 });
      d.text(mid([S[0], S[1] - 30], 18), '?', { size: 18, role: 'accent', at: when + 0.2 });
    }
  });
  const rest = pb.filter((_, k) => !used.has(k));
  if (missing.length === 0) {
    pb.forEach((_, k) => {
      const B = cb[k];
      if (!used.has(k) && B) {
        markBox(d, B, { at: at + 2.4 + ps.length * 0.5 });
      }
    });
  }
  return { rest, missing };
}

// ------------------------------------------------------------------ 5.1 common multiples and common factors

const idliVada: Lesson = {
  id: 'ch5-idli-vada',
  section: 'common',
  title: cap('The idli-vada game', 'इडली-वड़ा खेल'),
  steps: [
    step(
      'idli',
      cap(
        'Children count 1, 2, 3... in turn. On a multiple of 3 they say "idli" instead of the number. Look at the ringed numbers.',
        'बच्चे बारी-बारी से 1, 2, 3... बोलते हैं। 3 के गुणज पर संख्या की जगह "इडली" कहते हैं। घेरे वाली संख्याएँ देखिए।',
      ),
      d => {
        idliTable(d, 30, { three: 0.6, five: -1, both: -1 });
        idliLegend(d, 175, 0.4, false);
        equation(d, `3, 6, 9, 12, 15, 18, ...`, 2.4);
      },
      ['multiple', 'game'],
    ),
    step(
      'vada',
      cap(
        'On a multiple of 5 they say "vada". Look at the shaded boxes: 5, 10, 15, 20...',
        '5 के गुणज पर वे "वड़ा" कहते हैं। छायांकित बॉक्स देखिए: 5, 10, 15, 20...',
      ),
      d => {
        idliTable(d, 30, { three: 0, five: 0.6, both: -1 });
        idliLegend(d, 175, 0, true);
        equation(d, `5, 10, 15, 20, 25, 30, ...`, 1.8);
      },
      ['multiple', 'game'],
    ),
    step(
      'both',
      (() => {
        const first = firstCommonMultiple(CH5.idli, CH5.vada);
        return cap(
          `${first} is ringed and shaded: it is a multiple of both 3 and 5. There they say "idli-vada". ${first} and ${2 * first} are common multiples of 3 and 5.`,
          `${first} पर घेरा भी है और छाया भी: यह 3 और 5 दोनों का गुणज है। यहाँ "इडली-वड़ा" कहते हैं। ${first} और ${2 * first}, 3 और 5 के सार्व गुणज हैं।`,
        );
      })(),
      d => {
        idliTable(d, 30, { three: 0, five: 0, both: 0.6 });
        idliLegend(d, 175, 0, true);
        const both = multiplesUpTo(firstCommonMultiple(CH5.idli, CH5.vada), 30);
        equation(d, cap(`idli-vada: ${both.join(', ')}, ...`, `इडली-वड़ा: ${both.join(', ')}, ...`), 1.4);
      },
      ['common multiple', 'multiple'],
      (() => {
        const l = firstCommonMultiple(CH5.idli, CH5.vada);
        return pick(cap('On which number is "idli-vada" said for the 10th time?', 'दसवीं बार "इडली-वड़ा" किस संख्या पर कहा जाएगा?'), [10 * CH5.idli, 10 * CH5.vada, 10 * l, l + 10], v => v === 10 * l, cap(`Every ${l}th number: 10 × ${l} = ${10 * l}.`, `हर ${l}वीं संख्या पर: 10 × ${l} = ${10 * l}।`));
      })(),
    ),
    step(
      'venn',
      cap(
        'Up to 30: multiples of 3 in one circle, multiples of 5 in the other. The common multiples 15 and 30 sit where the circles overlap.',
        '30 तक: एक वृत्त में 3 के गुणज, दूसरे में 5 के गुणज। सार्व गुणज 15 और 30 वहाँ हैं जहाँ दोनों वृत्त मिलते हैं।',
      ),
      d => {
        const all = Array.from({ length: 30 }, (_, i) => i + 1);
        const only3 = all.filter(n => n % 3 === 0 && n % 5 !== 0);
        const only5 = all.filter(n => n % 5 === 0 && n % 3 !== 0);
        const both = all.filter(n => n % 15 === 0);
        d.circle([118, 118], 74, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.08, dur: 0.5 });
        d.circle([202, 118], 74, { role: 'accent', stroke: 2.5, dash: true, fill: 'accent', fillOpacity: 0.08, at: 0.3, dur: 0.5 });
        d.text([84, 34], cap('multiples of 3', '3 के गुणज'), { size: 14, role: 'primary', at: 0.3 });
        d.text([236, 34], cap('multiples of 5', '5 के गुणज'), { size: 14, role: 'accent', at: 0.6 });
        only3.forEach((n, i) => d.text(mid([70 + (i % 2) * 34, 84 + Math.floor(i / 2) * 24], 15), String(n), { size: 15, at: 1 + i * 0.15 }));
        only5.forEach((n, i) => d.text(mid([228 + (i % 2) * 30, 100 + Math.floor(i / 2) * 34], 15), String(n), { size: 15, at: 2.4 + i * 0.15 }));
        both.forEach((n, i) => d.text(mid([160, 104 + i * 30], 17), String(n), { size: 17, role: 'accent', at: 3.2 + i * 0.3 }));
        equation(d, cap('common multiples: 15, 30', 'सार्व गुणज: 15, 30'), 3.8);
      },
      ['common multiple', 'circle'],
    ),
    step(
      'to-90',
      (() => {
        const n3 = Math.floor(CH5.gameTo / CH5.idli);
        const n5 = Math.floor(CH5.gameTo / CH5.vada);
        return cap(
          `Play up to 90. "Idli" is said ${n3} times and "vada" ${n5} times (counting idli-vada turns too). How many idli-vada turns are there?`,
          `खेल 90 तक खेलिए। "इडली" ${n3} बार और "वड़ा" ${n5} बार कहा जाता है ("इडली-वड़ा" वाली बारी भी गिनकर)। "इडली-वड़ा" कितनी बार?`,
        );
      })(),
      d => {
        idliTable(d, CH5.gameTo, { three: 0.4, five: 0.2, both: 3.4 }, true);
        const n15 = Math.floor(CH5.gameTo / firstCommonMultiple(CH5.idli, CH5.vada));
        equation(d, cap(`idli ${CH5.gameTo / 3} · vada ${CH5.gameTo / 5} · idli-vada ${n15}`, `इडली ${CH5.gameTo / 3} · वड़ा ${CH5.gameTo / 5} · इडली-वड़ा ${n15}`), 5.2, { size: 16 });
      },
      ['common multiple', 'game'],
      (() => {
        const n = Math.floor(CH5.gameTo / firstCommonMultiple(CH5.idli, CH5.vada));
        return pick(cap('How many times is "idli-vada" said from 1 to 90?', '1 से 90 तक "इडली-वड़ा" कितनी बार कहा जाता है?'), [n, 18, 30, 5], v => v === n, cap(`15, 30, 45, 60, 75, 90: that is ${n} times.`, `15, 30, 45, 60, 75, 90: यानी ${n} बार।`));
      })(),
    ),
  ],
};

const jumpy: Lesson = {
  id: 'ch5-jumpy-factors',
  section: 'common',
  title: cap('Jumpy and the treasure: factors', 'जम्पी और खजाना: गुणनखंड'),
  steps: [
    step(
      'jump-4',
      cap(
        'Grumpy puts a treasure on 24. Jumpy starts at 0 and picks a jump size: 4. Every jump lands on a multiple of 4, and one lands on 24.',
        'ग्रम्पी ने खजाना 24 पर रखा। जम्पी 0 से शुरू करता है और छलाँग का आकार 4 चुनता है। हर छलाँग 4 के गुणज पर गिरती है, एक 24 पर।',
      ),
      d => {
        const nl = numberLine(d, { min: 0, max: CH5.treasure, y: 150, labelEvery: 2, size: 12, at: 0 });
        chest(d, [nl.at(CH5.treasure)[0], 118], { at: 0.4 });
        const landed: number[] = [];
        for (let v = 0, i = 0; v < CH5.treasure; v += CH5.jumpy, i++) {
          hop(d, nl.at(v), nl.at(v + CH5.jumpy), { at: 1 + i * 0.5, dur: 0.4 });
          landed.push(v + CH5.jumpy);
        }
        equation(d, landed.join(' → '), 4.2);
      },
      ['jump', 'multiple'],
    ),
    step(
      'other-sizes',
      cap(
        'A jump of 3 or 8 also lands on 24. A jump of 5 goes 20, then 25: it jumps over the treasure.',
        '3 या 8 की छलाँग भी 24 पर पहुँचती है। 5 की छलाँग 20, फिर 25 पर गिरती है: वह खजाने के ऊपर से निकल जाती है।',
      ),
      d => {
        [3, 8, 5].forEach((k, r) => {
          const y = 60 + r * 58;
          const at = r * 1.6;
          d.text(mid([34, y], 18), String(k), { size: 18, role: 'primary', at });
          const pos = line(d, 56, 262, y, 25, at);
          d.text(mid([pos(24)[0], y + 16], 12), '24', { size: 12, at });
          chest(d, [282, y + 4], { at });
          for (let v = 0, i = 0; v < 24; v += k, i++) {
            const miss = v + k > 24;
            hop(d, pos(v), pos(v + k), { at: at + 0.3 + i * 0.15, dur: 0.2, role: miss ? 'accent' : 'primary', dash: miss, height: Math.min(26, k * 3.6) });
          }
        });
        strike(d, [282, 168], 12, { at: 4.8, stroke: 3 });
      },
      ['jump', 'factor'],
      yesNo(CH5.treasure % 5 === 0, cap('Can a jump of 5 reach 24?', 'क्या 5 की छलाँग 24 तक पहुँच सकती है?'), cap('5 does not divide 24: 24 is not a multiple of 5.', '5 से 24 पूर्णतया विभाजित नहीं होता: 24, 5 का गुणज नहीं है।')),
    ),
    step(
      'factors',
      (() => {
        const f = factorsOf(CH5.treasure);
        return cap(
          `The jump sizes that reach 24 are ${f.join(', ')}. They divide 24 exactly: they are the factors of 24. They come in pairs.`,
          `24 तक पहुँचने वाली छलाँगें ${f.join(', ')} हैं। ये 24 को पूर्णतया विभाजित करती हैं: ये 24 के गुणनखंड हैं। ये जोड़ों में आती हैं।`,
        );
      })(),
      d => {
        const f = factorsOf(CH5.treasure);
        const x = (i: number) => 46 + i * 33;
        f.forEach((v, i) => {
          ring(d, [x(i), 80], 13, { at: 0.2 + i * 0.2, role: 'primary', fill: 'primary', fillOpacity: 0.12 });
          d.text(mid([x(i), 80], 15), String(v), { size: 15, at: 0.2 + i * 0.2 });
        });
        factorPairs(CH5.treasure).forEach(([big, small], k) => {
          const a = f.indexOf(small);
          const b = f.indexOf(big);
          const depth = 30 + (f.length / 2 - 1 - k) * 18;
          const pts: Pt[] = Array.from({ length: 13 }, (_, i) => {
            const t = i / 12;
            return [x(a) + (x(b) - x(a)) * t, 96 + depth * Math.sin(Math.PI * t)] as Pt;
          });
          d.path(pts, { role: k % 2 ? 'accent' : 'primary', stroke: 2, dash: k % 2 === 1, at: 2 + k * 0.5, dur: 0.4 });
        });
        equation(d, factorPairs(CH5.treasure).map(([a, b]) => `${b} × ${a}`).join(' = ') + ` = ${CH5.treasure}`, 4.2, { size: 16 });
      },
      ['factor', 'pair'],
      pick(cap('Which of these is a factor of 24?', 'इनमें से कौन-सी संख्या 24 का गुणनखंड है?'), [5, 6, 9, 10], v => CH5.treasure % v === 0, cap('24 = 6 × 4, so 6 divides 24 exactly.', '24 = 6 × 4, इसलिए 6 से 24 पूर्णतया विभाजित होता है।')),
    ),
  ],
};

const commonFactorLesson: Lesson = {
  id: 'ch5-common-factors',
  section: 'common',
  title: cap('Two treasures: common factors', 'दो खजाने: उभयनिष्ठ गुणनखंड'),
  steps: [
    step(
      'jump-7',
      cap(
        'Now there are treasures on 14 and 36. Jumpy picks 7: he lands on 14, but 7, 14, 21, 28, 35, 42 never lands on 36.',
        'अब खजाने 14 और 36 पर हैं। जम्पी 7 चुनता है: वह 14 पर पहुँचता है, पर 7, 14, 21, 28, 35, 42 में 36 कभी नहीं आता।',
      ),
      d => {
        const [a, b] = CH5.twoTreasures;
        const nl = numberLine(d, { min: 0, max: 40, y: 150, labelEvery: 100, size: 12, at: 0 });
        [a, b].forEach((v, i) => {
          chest(d, [nl.at(v)[0], 112], { at: 0.3 + i * 0.3 });
          d.text([nl.at(v)[0], 90], String(v), { size: 16, role: 'accent', at: 0.3 + i * 0.3 });
        });
        const landed = hops(d, nl.at, CH5.jump7, 40, 1, { every: 0.45 });
        landed.forEach((v, i) => d.text(mid([nl.at(v)[0], 170], 13), String(v), { size: 13, role: 'primary', at: 1.4 + i * 0.45 }));
        strike(d, [nl.at(b)[0], 104], 12, { at: 3.8, stroke: 3 });
        equation(d, cap(`${a} ✓   ${b} ✗`, `${a} ✓   ${b} ✗`), 4);
      },
      ['jump', 'multiple'],
    ),
    step(
      'lists',
      (() => {
        const [a, b] = CH5.twoTreasures;
        const c = commonFactors(a, b);
        return cap(
          `Jumps that reach 14 are its factors; the same for 36. Look at the boxed columns: ${c.join(' and ')} are factors of both, the common factors.`,
          `14 तक पहुँचने वाली छलाँगें उसके गुणनखंड हैं; 36 के लिए भी ऐसा ही। बॉक्स वाले स्तंभ देखिए: ${c.join(' और ')} दोनों के उभयनिष्ठ गुणनखंड हैं।`,
        );
      })(),
      d => {
        const [a, b] = CH5.twoTreasures;
        const c = factorRows(d, a, b, 0.2, 2.4);
        equation(d, cap(`common factors: ${c.join(', ')}`, `उभयनिष्ठ गुणनखंड: ${c.join(', ')}`), 3.2);
      },
      ['common factor', 'factor'],
      (() => {
        const [a, b] = CH5.twoTreasures;
        const right = commonFactors(a, b).join(' and ');
        const opts = [right, '7', '1, 2 and 7', '2 and 4'];
        return {
          question: cap('Which jump sizes reach both 14 and 36?', 'कौन-सी छलाँगें 14 और 36 दोनों तक पहुँचती हैं?'),
          options: opts.map(o => cap(o, o.replace(/ and /g, ' और '))),
          answer: 0,
          why: cap('Only 1 and 2 divide both 14 and 36.', 'केवल 1 और 2 से 14 और 36 दोनों विभाजित होते हैं।'),
        };
      })(),
    ),
    step(
      '15-30',
      (() => {
        const c = commonFactors(...CH5.bothReach);
        return cap(
          `Treasures on 15 and 30: many jump sizes work. The common factors of 15 and 30 are ${c.join(', ')}.`,
          `खजाने 15 और 30 पर: कई छलाँगें काम करती हैं। 15 और 30 के उभयनिष्ठ गुणनखंड ${c.join(', ')} हैं।`,
        );
      })(),
      d => {
        const c = factorRows(d, CH5.bothReach[0], CH5.bothReach[1], 0.2, 2.4);
        equation(d, cap(`common factors: ${c.join(', ')}`, `उभयनिष्ठ गुणनखंड: ${c.join(', ')}`), 3.4);
      },
      ['common factor', 'jump'],
      (() => {
        const n = commonFactors(...CH5.bothReach).length;
        return pick(cap('How many jump sizes reach both 15 and 30?', 'कितनी छलाँगें 15 और 30 दोनों तक पहुँचती हैं?'), [2, n, 8, 3], v => v === n, cap('1, 3, 5 and 15 divide both numbers.', '1, 3, 5 और 15 दोनों संख्याओं को विभाजित करते हैं।'));
      })(),
    ),
  ],
};

const tableLesson: Lesson = {
  id: 'ch5-common-multiples',
  section: 'common',
  title: cap('Shaded and circled: common multiples', 'छायांकित और घेरे: सार्व गुणज'),
  steps: (() => {
    const { from, to, a, b } = CH5.table;
    const nums = Array.from({ length: to - from + 1 }, (_, i) => from + i);
    const draw = (stage: number) => (d: Draw) => {
      const g = numberGrid(d, { x: 28, y: 26, w: 264, h: 136, cols: 10, rows: 4, start: from, numbers: false, at: 0 });
      nums.filter(n => n % a === 0).forEach((n, i) => shade(d, g, n, { at: stage === 0 ? 0.6 + i * 0.12 : 0 }));
      gridNumbers(d, g, from, nums.length, 15, 0.1);
      if (stage >= 1) {
        nums.filter(n => n % b === 0).forEach((n, i) => ring(d, g.c(n), 13, { at: stage === 1 ? 0.6 + i * 0.15 : 0 }));
      }
      if (stage >= 2) {
        nums.filter(n => n % a === 0 && n % b === 0).forEach((n, i) => {
          const [x, y] = g.c(n);
          d.rect([x - g.cw / 2 + 1, y - g.ch / 2 + 1], [x + g.cw / 2 - 1, y + g.ch / 2 - 1], { role: 'accent', stroke: 3.5, at: 0.6 + i * 0.4, dur: 0.25 });
        });
      }
      d.rect([36, 176], [52, 192], { role: 'grid', fill: 'glow', fillOpacity: 0.45, stroke: 1, at: 0.4, dur: 0.2 });
      d.text(mid([60, 184], 14), cap(`multiples of ${a}`, `${a} के गुणज`), { size: 14, anchor: 'start', at: 0.4 });
      if (stage >= 1) {
        ring(d, [184, 184], 9, { at: 0.4 });
        d.text(mid([198, 184], 14), cap(`multiples of ${b}`, `${b} के गुणज`), { size: 14, anchor: 'start', at: 0.4 });
      }
    };
    const both = nums.filter(n => n % a === 0 && n % b === 0);
    return [
      step(
        'shaded',
        cap('Look at the table from 31 to 70. The shaded boxes are 33, 36, 39...: every one is a multiple of 3.', '31 से 70 तक की तालिका देखिए। छायांकित बॉक्स 33, 36, 39... हैं: हर एक 3 का गुणज है।'),
        draw(0),
        ['multiple', 'grid'],
      ),
      step(
        'circled',
        cap('The circled numbers are 32, 36, 40...: every one is a multiple of 4.', 'वृत्त वाली संख्याएँ 32, 36, 40... हैं: हर एक 4 का गुणज है।'),
        draw(1),
        ['multiple', 'circle'],
      ),
      step(
        'both',
        cap(
          `${both.join(', ')} are shaded and circled. They are multiples of both 3 and 4: common multiples of 3 and 4.`,
          `${both.join(', ')} छायांकित भी हैं और वृत्त में भी। ये 3 और 4 दोनों के गुणज हैं: 3 और 4 के सार्व गुणज।`,
        ),
        d => {
          draw(2)(d);
          equation(d, cap(`common multiples: ${both.join(', ')}`, `सार्व गुणज: ${both.join(', ')}`), 2);
        },
        ['common multiple'],
        pick(cap('Which is a common multiple of 3 and 4?', '3 और 4 का सार्व गुणज कौन-सा है?'), [44, 45, 48, 50], v => v % a === 0 && v % b === 0, cap('48 = 3 × 16 and 48 = 4 × 12.', '48 = 3 × 16 और 48 = 4 × 12।')),
      ),
    ];
  })(),
};

const perfect: Lesson = {
  id: 'ch5-perfect-number',
  section: 'common',
  title: cap('A perfect number', 'संपूर्ण संख्या'),
  steps: [
    step(
      '28',
      (() => {
        const f = factorsOf(CH5.perfect);
        const s = f.reduce((x, y) => x + y, 0);
        return cap(
          `The factors of 28 are ${f.join(', ')}. Put them end to end: they make ${s}, twice 28. Such a number is a perfect number.`,
          `28 के गुणनखंड ${f.join(', ')} हैं। इन्हें जोड़िए: योग ${s} है, यानी 28 का दुगना। ऐसी संख्या संपूर्ण संख्या कहलाती है।`,
        );
      })(),
      d => {
        const f = factorsOf(CH5.perfect);
        const s = f.reduce((x, y) => x + y, 0);
        partsBar(d, 70, s, [CH5.perfect, CH5.perfect], 0.2);
        partsBar(d, 150, s, f, 1.2);
        equation(d, `${f.join(' + ')} = ${s} = 2 × ${CH5.perfect}`, 3.4, { size: 16 });
      },
      ['factor', 'sum'],
    ),
    step(
      'six',
      (() => {
        const p = perfectUpTo(10)[0] ?? 0;
        const f = factorsOf(p);
        return cap(
          `Is there a perfect number from 1 to 10? Try ${p}: ${f.join(' + ')} = ${2 * p}, twice ${p}.`,
          `क्या 1 से 10 के बीच कोई संपूर्ण संख्या है? ${p} लीजिए: ${f.join(' + ')} = ${2 * p}, यानी ${p} का दुगना।`,
        );
      })(),
      d => {
        const p = perfectUpTo(10)[0] ?? 0;
        const f = factorsOf(p);
        partsBar(d, 70, 2 * p, [p, p], 0.2);
        partsBar(d, 150, 2 * p, f, 1.2);
        equation(d, `${f.join(' + ')} = ${2 * p} = 2 × ${p}`, 2.8);
      },
      ['factor', 'sum'],
      (() => {
        const p = perfectUpTo(10);
        return pick(cap('Which number from 1 to 10 is perfect?', '1 से 10 तक कौन-सी संख्या संपूर्ण है?'), [4, 6, 8, 10], v => p.includes(v), cap('1 + 2 + 3 + 6 = 12, twice 6.', '1 + 2 + 3 + 6 = 12, यानी 6 का दुगना।'));
      })(),
    ),
  ],
};

// ------------------------------------------------------------------ 5.2 prime numbers

const primeTable = (d: Draw, stage: number): void => {
  const g = numberGrid(d, { x: 28, y: 22, w: 264, h: 120, cols: 10, rows: 3, start: 1, numbers: false, at: 0 });
  const nums = Array.from({ length: 30 }, (_, i) => i + 1);
  if (stage >= 1) {
    nums.filter(isComposite).forEach((n, i) => shade(d, g, n, { at: stage === 1 ? 0.6 + i * 0.1 : 0 }));
  }
  gridNumbers(d, g, 1, 30, 15, 0.1);
  nums.filter(isPrime).forEach((n, i) => ring(d, g.c(n), 12, { at: stage === 0 ? 0.6 + i * 0.25 : 0 }));
  if (stage >= 2) {
    const [x, y] = g.c(1);
    d.rect([x - g.cw / 2 + 2, y - g.ch / 2 + 2], [x + g.cw / 2 - 2, y + g.ch / 2 - 2], { role: 'accent', stroke: 3, dash: true, at: 0.6, dur: 0.3 });
  }
  ring(d, [40, 166], 9, { at: 0.3 });
  d.text(mid([54, 166], 14), cap('prime', 'अभाज्य'), { size: 14, anchor: 'start', at: 0.3 });
  if (stage >= 1) {
    d.rect([112, 158], [128, 174], { role: 'grid', fill: 'glow', fillOpacity: 0.45, stroke: 1, at: 0.3, dur: 0.2 });
    d.text(mid([134, 166], 14), cap('composite', 'भाज्य'), { size: 14, anchor: 'start', at: 0.3 });
  }
  if (stage >= 2) {
    d.rect([234, 158], [250, 174], { role: 'accent', stroke: 2.5, dash: true, at: 0.6, dur: 0.2 });
    d.text(mid([256, 166], 14), cap('neither', 'कोई नहीं'), { size: 14, anchor: 'start', at: 0.6 });
  }
};

const primes: Lesson = {
  id: 'ch5-prime-composite',
  section: 'primes',
  title: cap('Prime and composite numbers', 'अभाज्य और भाज्य संख्याएँ'),
  steps: [
    step(
      '12-figs',
      cap(
        'Guna packs 12 figs in rectangles: 1 row of 12, 2 rows of 6, 3 rows of 4. Rows × columns = 12 each time, so they are factors of 12.',
        'गुणा 12 अंजीर आयताकार रूप में रखता है: 12 की 1 पंक्ति, 6 की 2, 4 की 3। हर बार पंक्तियाँ × स्तंभ = 12, ये 12 के गुणनखंड हैं।',
      ),
      d => {
        const [one, two, three] = factorPairs(CH5.figs[0]);
        const label = (p: Pt, rows: number, cols: number, at: number) => d.text(p, `${rows} × ${cols}`, { size: 15, role: 'primary', at });
        if (one && two && three) {
          dotArray(d, 61, 40, one[0], one[1], 18, { at: 0.2 });
          label([160, 72], one[1], one[0], 0.6);
          dotArray(d, 50, 100, two[0], two[1], 18, { at: 1.2 });
          label([95, 150], two[1], two[0], 1.6);
          dotArray(d, 196, 100, three[0], three[1], 18, { at: 2.2 });
          label([223, 168], three[1], three[0], 2.6);
        }
        equation(d, factorPairs(CH5.figs[0]).map(([c, r]) => `${r} × ${c}`).join(' = ') + ` = ${CH5.figs[0]}`, 3);
      },
      ['factor', 'rectangle'],
    ),
    step(
      '7-figs',
      cap(
        'Anshu has 7 figs. Only one rectangle works: 1 row of 7. In 2 rows, one fig is left over. 7 has just two factors: 1 and 7.',
        'अंशु के पास 7 अंजीर हैं। केवल एक आयताकार व्यवस्था बनती है: 7 की 1 पंक्ति। 2 पंक्तियों में एक अंजीर बच जाता है। 7 के केवल दो गुणनखंड हैं: 1 और 7।',
      ),
      d => {
        dotArray(d, 106, 50, CH5.figs[1], 1, 18, { at: 0.2 });
        d.text([160, 82], '1 × 7', { size: 15, role: 'primary', at: 0.6 });
        dotArray(d, 133, 120, 3, 2, 18, { at: 1.4, role: 'grid', fill: 'grid' });
        d.circle([187, 120], 5.8, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 1.5, at: 2.2, dur: 0.2 });
        d.circle([187, 138], 5.8, { role: 'accent', stroke: 1.5, dash: true, at: 2.4, dur: 0.2 });
        d.text([160, 170], cap('2 rows: 1 left over', '2 पंक्तियाँ: 1 बचा'), { size: 14, role: 'accent', at: 2.6 });
        equation(d, cap(`factors of 7: ${factorsOf(7).join(', ')}`, `7 के गुणनखंड: ${factorsOf(7).join(', ')}`), 3);
      },
      ['factor', 'rectangle'],
    ),
    step(
      'primes',
      cap(
        'Numbers with exactly two factors, 1 and the number itself, are prime numbers. Look at the rings: 2, 3, 5, 7, 11, 13...',
        'जिन संख्याओं के केवल दो गुणनखंड होते हैं, 1 और वह संख्या स्वयं, वे अभाज्य संख्याएँ हैं। घेरे देखिए: 2, 3, 5, 7, 11, 13...',
      ),
      d => {
        primeTable(d, 0);
        equation(d, cap('only two factors: 1 and itself', 'केवल दो गुणनखंड: 1 और स्वयं'), 3.2, { size: 16 });
      },
      ['prime number', 'factor'],
      (() => {
        const n = Array.from({ length: 10 }, (_, i) => 21 + i).filter(isPrime).length;
        return pick(cap('How many prime numbers are there from 21 to 30?', '21 से 30 के बीच कितनी अभाज्य संख्याएँ हैं?'), [1, n, 3, 5], v => v === n, cap('Only 23 and 29 are ringed in that row.', 'उस पंक्ति में केवल 23 और 29 पर घेरा है।'));
      })(),
    ),
    step(
      'composites',
      cap(
        'Numbers with more than two factors are composite numbers: 4, 6, 8, 9, 10... Look at the shaded boxes.',
        'जिन संख्याओं के दो से अधिक गुणनखंड होते हैं, वे भाज्य संख्याएँ हैं: 4, 6, 8, 9, 10... छायांकित बॉक्स देखिए।',
      ),
      d => {
        primeTable(d, 1);
        equation(d, cap(`9 = 3 × 3: factors ${factorsOf(9).join(', ')}`, `9 = 3 × 3: गुणनखंड ${factorsOf(9).join(', ')}`), 3.6, { size: 16 });
      },
      ['composite number', 'factor'],
      {
        question: cap('Is 9 prime or composite?', '9 अभाज्य है या भाज्य?'),
        options: [cap('prime', 'अभाज्य'), cap('composite', 'भाज्य')],
        answer: isPrime(9) ? 0 : 1,
        why: cap('9 has three factors: 1, 3 and 9.', '9 के तीन गुणनखंड हैं: 1, 3 और 9।'),
      },
    ),
    step(
      'one',
      cap(
        '1 has only one factor: 1 itself. So 1 is neither prime nor composite.',
        '1 का केवल एक गुणनखंड है: 1 स्वयं। इसलिए 1 न अभाज्य है, न भाज्य।',
      ),
      d => {
        primeTable(d, 2);
        equation(d, cap(`factors of 1: ${factorsOf(1).join(', ')}`, `1 के गुणनखंड: ${factorsOf(1).join(', ')}`), 1.2);
      },
      ['prime number', 'composite number'],
    ),
  ],
};

const SIEVE = sieve(100);

const sieveLesson: Lesson = {
  id: 'ch5-sieve',
  section: 'primes',
  title: cap('The Sieve of Eratosthenes', 'इराटोस्थेनीस की छलनी'),
  steps: (() => {
    /** Draws the 1-100 table after `done` rounds, then animates rounds `done`..`upto`-1. */
    const draw = (done: number, upto: number, ringRest = false) => (d: Draw) => {
      const g = numberGrid(d, { x: 28, y: 16, w: 264, h: 186, cols: 10, rows: 10, start: 1, size: 11, at: 0 });
      const half = 8;
      strike(d, g.c(1), half, { at: done === 0 ? 0.6 : 0 });
      let t = 1;
      SIEVE.rounds.forEach((r, k) => {
        if (k >= upto) {
          return;
        }
        const now = k >= done;
        ring(d, g.c(r.p), 8.5, { at: now ? t : 0, stroke: 2.5 });
        r.crossed.forEach((m, i) => strike(d, g.c(m), half, { at: now ? t + 0.4 + i * 0.07 : 0 }));
        if (now) {
          t += 0.8 + r.crossed.length * 0.07;
        }
      });
      if (ringRest) {
        SIEVE.rounds.slice(upto).forEach((r, i) => ring(d, g.c(r.p), 8.5, { at: 0.4 + i * 0.15, stroke: 2.5 }));
      }
    };
    const four = SIEVE.rounds.findIndex(r => r.p > 7);
    return [
      step(
        'two',
        cap(
          'The numbers 1 to 100. Cross out 1. Ring 2, then cross out every other multiple of 2: 4, 6, 8...',
          '1 से 100 तक की संख्याएँ। 1 को काट दीजिए। 2 पर घेरा बनाइए, फिर 2 के अन्य सभी गुणज काटिए: 4, 6, 8...',
        ),
        draw(0, 1),
        ['prime number', 'multiple'],
      ),
      step(
        'three',
        cap(
          'The next number not crossed out is 3. Ring it and cross out its other multiples: 9, 15, 21...',
          'अगली बिना कटी संख्या 3 है। उस पर घेरा बनाइए और उसके अन्य गुणज काटिए: 9, 15, 21...',
        ),
        draw(1, 2),
        ['prime number', 'multiple'],
      ),
      step(
        'five-seven',
        cap(
          'Next comes 5: ring it, cross out its multiples. Then 7. Each round removes the multiples of one prime.',
          'अब 5: घेरा बनाइए, उसके गुणज काटिए। फिर 7। हर चरण में एक अभाज्य संख्या के गुणज कट जाते हैं।',
        ),
        draw(2, 4),
        ['prime number', 'multiple'],
      ),
      step(
        'primes',
        cap(
          `Every number left is prime: ring them all. The ringed numbers are the ${SIEVE.primes.length} primes up to 100. This is the Sieve of Eratosthenes.`,
          `बची हुई हर संख्या अभाज्य है: सब पर घेरा बनाइए। घेरे वाली ${SIEVE.primes.length} संख्याएँ 100 तक की अभाज्य संख्याएँ हैं। यह इराटोस्थेनीस की छलनी है।`,
        ),
        d => {
          draw(four, four, true)(d);
          equation(d, cap(`${SIEVE.primes.length} primes up to 100`, `100 तक ${SIEVE.primes.length} अभाज्य संख्याएँ`), 4.2);
        },
        ['prime number', 'composite number'],
        pick(cap('How many prime numbers are there up to 100?', '100 तक कितनी अभाज्य संख्याएँ हैं?'), [20, 25, 30, 50], v => v === SIEVE.primes.length, cap('Count the rings: 25 numbers are never crossed out.', 'घेरे गिनिए: 25 संख्याएँ कभी नहीं कटतीं।')),
      ),
    ];
  })(),
};

const primeFacts: Lesson = {
  id: 'ch5-prime-facts',
  section: 'primes',
  title: cap('More about primes', 'अभाज्य संख्याओं के बारे में और'),
  steps: [
    step(
      'even',
      cap(
        'Every even number has 2 as a factor. So after 2, no even number is prime: 2 is the only even prime.',
        'हर सम संख्या का एक गुणनखंड 2 है। इसलिए 2 के बाद कोई सम संख्या अभाज्य नहीं है: 2 ही एकमात्र सम अभाज्य संख्या है।',
      ),
      d => {
        const g = numberGrid(d, { x: 28, y: 50, w: 264, h: 80, cols: 10, rows: 2, start: 1, numbers: false, at: 0 });
        const nums = Array.from({ length: 20 }, (_, i) => i + 1);
        nums.filter(n => n % 2 === 0).forEach((n, i) => shade(d, g, n, { at: 0.5 + i * 0.12 }));
        gridNumbers(d, g, 1, 20, 15, 0.1);
        ring(d, g.c(2), 13, { at: 2, stroke: 3 });
        d.text([160, 34], cap('even numbers shaded', 'सम संख्याएँ छायांकित'), { size: 14, at: 0.4 });
        equation(d, '4 = 2 × 2 · 6 = 2 × 3 · 8 = 2 × 4', 2.4, { size: 16 });
      },
      ['even number', 'prime number'],
      yesNo(Array.from({ length: 98 }, (_, i) => i + 3).some(n => n % 2 === 0 && isPrime(n)), cap('Is there an even prime other than 2?', 'क्या 2 के अलावा कोई सम अभाज्य संख्या है?'), cap('Any other even number has at least three factors: 1, 2 and itself.', 'किसी भी अन्य सम संख्या के कम से कम तीन गुणनखंड हैं: 1, 2 और वह स्वयं।')),
    ),
    step(
      'twins',
      (() => {
        const t = twinPrimes(100);
        return cap(
          `Two primes with a difference of 2 are twin primes, like 3 and 5, or 17 and 19. Below 100 there are ${t.length} such pairs.`,
          `जिन दो अभाज्य संख्याओं का अंतर 2 हो, वे जुड़वाँ अभाज्य हैं, जैसे 3 और 5, या 17 और 19। 100 तक ऐसे ${t.length} युग्म हैं।`,
        );
      })(),
      d => {
        const nl = numberLine(d, { min: 0, max: 20, y: 130, labelEvery: 100, size: 12, at: 0 });
        const ps = Array.from({ length: 20 }, (_, i) => i + 1).filter(isPrime);
        ps.forEach((p, i) => {
          d.circle(nl.at(p), 4.5, { role: 'primary', fill: 'primary', fillOpacity: 1, stroke: 1, at: 0.4 + i * 0.15, dur: 0.2 });
          d.text(mid([nl.at(p)[0], 152], 13), String(p), { size: 13, at: 0.4 + i * 0.15 });
        });
        twinPrimes(21).forEach(([a, b], i) => {
          const pa = nl.at(a);
          const pb = nl.at(b);
          const pts: Pt[] = Array.from({ length: 13 }, (_, k) => [pa[0] + ((pb[0] - pa[0]) * k) / 12, 126 - (14 + (i % 2) * 14) * Math.sin((Math.PI * k) / 12)] as Pt);
          d.path(pts, { role: 'accent', stroke: 2.5, at: 2 + i * 0.5, dur: 0.35 });
          d.text([(pa[0] + pb[0]) / 2, 126 - (14 + (i % 2) * 14) - 6], '2', { size: 13, role: 'accent', at: 2.3 + i * 0.5 });
        });
        equation(d, twinPrimes(21).map(([a, b]) => `(${a}, ${b})`).join(' '), 4.2, { size: 16 });
      },
      ['twin', 'prime number'],
    ),
    step(
      'seven-composites',
      (() => {
        const run = compositeRun(7, 100);
        return cap(
          `${run[0]} to ${run[run.length - 1]}: seven numbers in a row, all composite. Each has a factor other than 1 and itself, written below it.`,
          `${run[0]} से ${run[run.length - 1]}: लगातार सात संख्याएँ, सभी भाज्य। हर एक का 1 और स्वयं के अलावा एक गुणनखंड नीचे लिखा है।`,
        );
      })(),
      d => {
        const run = compositeRun(7, 100);
        const w = 37;
        run.forEach((n, i) => {
          const x = 30 + i * w;
          const at = 0.3 + i * 0.35;
          d.rect([x + 2, 60], [x + w - 2, 96], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.9, at, dur: 0.2 });
          d.text(mid([x + w / 2, 78], 15), String(n), { size: 15, at });
          const p = primeFactors(n)[0] ?? n;
          d.text(mid([x + w / 2, 120], 13), `${p} ×`, { size: 13, role: 'primary', at: at + 0.2 });
          d.text(mid([x + w / 2, 140], 13), String(n / p), { size: 13, role: 'primary', at: at + 0.2 });
        });
        equation(d, cap('7 composite numbers in a row', 'लगातार 7 भाज्य संख्याएँ'), 3);
      },
      ['composite number', 'factor'],
    ),
    step(
      '51',
      cap(
        '51 looks prime, but 51 figs fit in 3 rows of 17. 51 = 3 × 17, so 51 is composite.',
        '51 अभाज्य लगती है, पर 51 अंजीर 17-17 की 3 पंक्तियों में आ जाते हैं। 51 = 3 × 17, इसलिए 51 भाज्य है।',
      ),
      d => {
        const [p] = primeFactors(51);
        const rows = p ?? 1;
        dotArray(d, 48, 70, 51 / rows, rows, 14, { at: 0.2, every: 0.02 });
        d.text([160, 140], `${rows} × ${51 / rows} = 51`, { size: 16, role: 'primary', at: 1.6 });
        equation(d, cap('51 is composite', '51 भाज्य है'), 2);
      },
      ['composite number', 'prime number'],
      yesNo(isPrime(51), cap('Is 51 a prime number?', 'क्या 51 एक अभाज्य संख्या है?'), cap('51 = 3 × 17: it has more than two factors.', '51 = 3 × 17: इसके दो से अधिक गुणनखंड हैं।')),
    ),
  ],
};

// ------------------------------------------------------------------ 5.3 co-prime numbers

const safePairs: Lesson = {
  id: 'ch5-safe-pairs',
  section: 'coprime',
  title: cap('Safe pairs: co-prime numbers', 'सुरक्षित युग्म: सह-अभाज्य संख्याएँ'),
  steps: [
    step(
      '12-26',
      cap(
        'New rule: a jump of 1 is not allowed. Treasures on 12 and 26 are not safe: a jump of 2 reaches both.',
        'नया नियम: 1 की छलाँग की अनुमति नहीं है। 12 और 26 पर रखे खजाने सुरक्षित नहीं: 2 की छलाँग दोनों तक पहुँचती है।',
      ),
      d => {
        const [a, b] = CH5.safe.notSafe;
        const nl = numberLine(d, { min: 0, max: b, x0: 28, x1: 280, y: 150, labelEvery: 100, size: 12, at: 0 });
        [a, b].forEach((v, i) => {
          chest(d, [nl.at(v)[0], 124], { at: 0.3 + i * 0.3 });
          d.text([nl.at(v)[0], 100], String(v), { size: 16, role: 'accent', at: 0.3 + i * 0.3 });
        });
        const k = gcd(a, b);
        hops(d, nl.at, k, b, 1, { every: 0.2 });
        equation(d, cap(`jump ${k}: ${a} ✓  ${b} ✓`, `छलाँग ${k}: ${a} ✓  ${b} ✓`), 4);
      },
      ['jump', 'common factor'],
    ),
    step(
      '4-9',
      cap(
        'Treasures on 4 and 9. Jumps of 2 reach 4 but miss 9. Jumps of 3 reach 9 but miss 4. Only 1 reaches both, so this pair is safe.',
        'खजाने 4 और 9 पर। 2 की छलाँग 4 पर पहुँचती है पर 9 छूट जाता है। 3 की छलाँग 9 पर पहुँचती है पर 4 छूट जाता है। केवल 1 से दोनों तक, इसलिए यह युग्म सुरक्षित है।',
      ),
      d => {
        const [a, b] = CH5.safe.safe;
        [2, 3].forEach((k, r) => {
          const y = 80 + r * 80;
          const at = r * 2;
          d.text(mid([30, y], 18), String(k), { size: 18, role: 'primary', at });
          const pos = line(d, 50, 286, y, 10, at);
          [a, b].forEach(v => d.text(mid([pos(v)[0], y + 16], 13), String(v), { size: 13, role: 'accent', at }));
          const landed = hops(d, pos, k, 10, at + 0.3, { every: 0.3 });
          [a, b].forEach(v => {
            if (landed.includes(v)) {
              ring(d, pos(v), 9, { at: at + 1.6, stroke: 3 });
            } else {
              strike(d, [pos(v)[0], y - 14], 9, { at: at + 1.6, stroke: 3 });
            }
          });
        });
      },
      ['jump', 'safe'],
    ),
    step(
      'coprime',
      cap(
        'The factors of 4 and of 9 share only 1. Two numbers whose only common factor is 1 are co-prime.',
        '4 और 9 के गुणनखंडों में केवल 1 उभयनिष्ठ है। जिन दो संख्याओं का 1 के अतिरिक्त कोई सार्व गुणनखंड न हो, वे सह-अभाज्य संख्याएँ हैं।',
      ),
      d => {
        const [a, b] = CH5.safe.safe;
        factorRows(d, a, b, 0.2, 1.8);
        equation(d, cap(`${a} and ${b} are co-prime`, `${a} और ${b} सह-अभाज्य हैं`), 2.6);
      },
      ['co-prime number', 'common factor'],
      (() => {
        const [a, b] = CH5.safe.check;
        return yesNo(coprime(a, b), cap(`Are ${a} and ${b} a safe (co-prime) pair?`, `क्या ${a} और ${b} सुरक्षित (सह-अभाज्य) युग्म है?`), cap(`${gcd(a, b)} is a common factor: a jump of ${gcd(a, b)} reaches both.`, `${gcd(a, b)} एक सार्व गुणनखंड है: ${gcd(a, b)} की छलाँग दोनों तक पहुँचती है।`));
      })(),
    ),
    step(
      'first-common-multiple',
      cap(
        'Jumps of 4 and of 9 first meet at 36 = 4 × 9 (co-prime). Jumps of 4 and of 6 meet sooner, at 12, less than 4 × 6 = 24.',
        '4 और 9 की छलाँगें पहली बार 36 = 4 × 9 पर मिलती हैं (सह-अभाज्य)। 4 और 6 की छलाँगें पहले ही 12 पर मिलती हैं, जो 4 × 6 = 24 से छोटा है।',
      ),
      d => {
        const pairs: Array<[number, number]> = [[4, 9], [4, 6]];
        pairs.forEach(([a, b], r) => {
          const y = r === 0 ? 64 : 154;
          const at = r * 2.4;
          const meet = firstCommonMultiple(a, b);
          d.text(mid([14, y], 15), cap(`${a} and ${b}`, `${a} और ${b}`), { size: 15, anchor: 'start', role: 'primary', at });
          d.line([84, y], [266, y], { stroke: 2, at, dur: 0.3 });
          const pos = (v: number): Pt => [84 + (182 * v) / meet, y];
          hops(d, pos, a, meet, at + 0.3, { every: 0.2 });
          hops(d, pos, b, meet, at + 0.3, { every: 0.3, below: true, role: 'accent' });
          ring(d, pos(meet), 9, { at: at + 1.8, stroke: 3 });
          d.text(mid([292, y], 16), String(meet), { size: 16, role: 'accent', at: at + 1.9 });
        });
        equation(d, '36 = 4 × 9 · 12 < 4 × 6 = 24', 5);
      },
      ['common multiple', 'co-prime number'],
      (() => {
        const m = firstCommonMultiple(3, 5);
        return pick(cap('3 and 5 are co-prime. What is their first common multiple?', '3 और 5 सह-अभाज्य हैं। उनका पहला सार्व गुणज क्या है?'), [8, m, 30, 45], v => v === m, cap('For co-prime numbers it is their product: 3 × 5 = 15.', 'सह-अभाज्य संख्याओं में यह उनका गुणनफल होता है: 3 × 5 = 15।'));
      })(),
    ),
  ],
};

const stringArtLesson: Lesson = {
  id: 'ch5-string-art',
  section: 'coprime',
  title: cap('Co-prime string art', 'सह-अभाज्य कला'),
  steps: [
    step(
      '12-4',
      cap(
        '12 pegs on a circle. The thread is tied to every 4th peg. It comes back to the start after touching only 3 pegs.',
        'वृत्त पर 12 खूँटियाँ हैं। धागा हर चौथी खूँटी से बँधा है। केवल 3 खूँटियों को छूकर धागा शुरू पर लौट आता है।',
      ),
      d => {
        const n = stringArt(d, [160, 106], 70, 12, 4, { at: 0, every: 0.6 });
        equation(d, cap(`touches ${n} of 12 pegs`, `12 में से ${n} खूँटियाँ`), 2.8);
      },
      ['thread', 'nail'],
    ),
    step(
      '13-3',
      cap(
        '13 pegs, thread on every 3rd peg. Now the thread touches all 13 pegs before it comes back. 13 and 3 are co-prime.',
        '13 खूँटियाँ, धागा हर तीसरी खूँटी पर। अब लौटने से पहले धागा सभी 13 खूँटियों को छूता है। 13 और 3 सह-अभाज्य हैं।',
      ),
      d => {
        const n = stringArt(d, [160, 106], 70, 13, 3, { at: 0, every: 0.35 });
        equation(d, cap(`touches ${n} of 13 pegs`, `13 में से ${n} खूँटियाँ`), 5.6);
      },
      ['thread', 'co-prime number'],
    ),
    step(
      'rule',
      cap(
        'The thread touches every peg only when the number of pegs and the gap are co-prime. 10 and 7 are; 14 and 6 share the factor 2.',
        'धागा हर खूँटी को तभी छूता है जब खूँटियों की संख्या और अंतर सह-अभाज्य हों। 10 और 7 हैं; 14 और 6 में 2 सार्व गुणनखंड है।',
      ),
      d => {
        const a = stringArt(d, [86, 98], 50, 10, 7, { at: 0, every: 0.3 });
        const b = stringArt(d, [234, 98], 50, 14, 6, { at: 0.2, every: 0.3 });
        d.text([86, 182], cap(`10, gap 7: ${a} pegs`, `10, अंतर 7: ${a} खूँटी`), { size: 14, at: 3.6 });
        d.text([234, 182], cap(`14, gap 6: ${b} pegs`, `14, अंतर 6: ${b} खूँटी`), { size: 14, at: 3.6 });
      },
      ['co-prime number', 'thread'],
      yesNo(pegsTouched(8, 7) === 8, cap('8 pegs, gap 7: does the thread touch every peg?', '8 खूँटियाँ, अंतर 7: क्या धागा हर खूँटी को छूएगा?'), cap('8 and 7 are co-prime, so the thread reaches all 8 pegs.', '8 और 7 सह-अभाज्य हैं, इसलिए धागा सभी 8 खूँटियों तक पहुँचता है।')),
    ),
  ],
};

// ------------------------------------------------------------------ 5.4 prime factorisation

const anshu: Lesson = {
  id: 'ch5-anshu-mistake',
  section: 'factorisation',
  title: cap('Are 56 and 63 co-prime?', 'क्या 56 और 63 सह-अभाज्य हैं?'),
  steps: [
    step(
      'anshu',
      cap(
        'Anshu writes 56 = 14 × 4 and 63 = 21 × 3. He sees no common factor and says they are co-prime.',
        'अंशु लिखता है 56 = 14 × 4 और 63 = 21 × 3। उसे कोई उभयनिष्ठ गुणनखंड नहीं दिखता, तो वह कहता है ये सह-अभाज्य हैं।',
      ),
      d => {
        const [[a1, a2], [b1, b2]] = CH5.anshu.wrong;
        factorTree(d, { v: CH5.anshu.a, kids: [{ v: a1 }, { v: a2 }] }, { x: 34, y: 50, w: 116, h: 70 }, { at: 0.2 });
        factorTree(d, { v: CH5.anshu.b, kids: [{ v: b1 }, { v: b2 }] }, { x: 170, y: 50, w: 116, h: 70 }, { at: 1 });
        d.text([160, 170], cap('no common factor?', 'कोई उभयनिष्ठ गुणनखंड नहीं?'), { size: 16, role: 'accent', at: 2 });
      },
      ['factor', 'co-prime number'],
    ),
    step(
      'guna',
      cap(
        'Guna writes 56 = 7 × 8 and 63 = 9 × 7. 7 is a factor of both, so they are not co-prime. One way of splitting does not show all factors.',
        'गुणा लिखता है 56 = 7 × 8 और 63 = 9 × 7। 7 दोनों का गुणनखंड है, इसलिए ये सह-अभाज्य नहीं हैं। एक तरीके से सभी गुणनखंड नहीं दिखते।',
      ),
      d => {
        const [[a1, a2], [b1, b2]] = CH5.anshu.right;
        const l = factorTree(d, { v: CH5.anshu.a, kids: [{ v: a1 }, { v: a2 }] }, { x: 34, y: 50, w: 116, h: 70 }, { at: 0.2 });
        const r = factorTree(d, { v: CH5.anshu.b, kids: [{ v: b1 }, { v: b2 }] }, { x: 170, y: 50, w: 116, h: 70 }, { at: 1 });
        const A = l[0];
        const B = r[1];
        if (A && B) {
          d.path([[A[0], A[1] + 16], [A[0], 160], [B[0], 160], [B[0], B[1] + 16]], { role: 'accent', stroke: 3, dash: true, at: 2, dur: 0.8 });
          d.text([160, 182], cap('7 is common', '7 उभयनिष्ठ है'), { size: 16, role: 'accent', at: 2.6 });
        }
      },
      ['common factor', 'co-prime number'],
      yesNo(coprime(CH5.anshu.a, CH5.anshu.b), cap('Are 56 and 63 co-prime?', 'क्या 56 और 63 सह-अभाज्य हैं?'), cap('7 divides both 56 and 63.', '7 से 56 और 63 दोनों विभाजित होते हैं।')),
    ),
  ],
};

const tree: Lesson = {
  id: 'ch5-factor-tree',
  section: 'factorisation',
  title: cap('Prime factorisation', 'अभाज्य गुणनखंडन'),
  steps: [
    step(
      '56',
      (() => {
        const t = leaves(splitTree(56, CH5.tree56));
        return cap(
          `56 = 4 × 14. Split 14 = 2 × 7 and 4 = 2 × 2. Stop when only primes are left: 56 = ${times([...t].sort((x, y) => x - y))}. This is its prime factorisation.`,
          `56 = 4 × 14। 14 = 2 × 7 और 4 = 2 × 2 लिखिए। केवल अभाज्य बचने पर रुकिए: 56 = ${times([...t].sort((x, y) => x - y))}। यह 56 का अभाज्य गुणनखंडन है।`,
        );
      })(),
      d => {
        factorTree(d, splitTree(56, CH5.tree56), { x: 60, y: 34, w: 200, h: 120 }, { at: 0.2, every: 0.9 });
        equation(d, `56 = ${times(primeFactors(56))}`, 2.8);
      },
      ['prime factorization', 'prime number'],
      (() => {
        const ps = [...new Set(primeFactors(56))].join(' and ');
        const opts = [ps, '4 and 14', '2, 4 and 7'];
        return {
          question: cap('What are the prime factors of 56?', '56 के अभाज्य गुणनखंड कौन-से हैं?'),
          options: opts.map(o => cap(o, o.replace(/ and /g, ' और '))),
          answer: 0,
          why: cap('4 and 14 are composite; only 2 and 7 are primes.', '4 और 14 भाज्य हैं; केवल 2 और 7 अभाज्य हैं।'),
        };
      })(),
    ),
    step(
      'prime-and-one',
      cap(
        'A prime like 7 cannot be split: its prime factorisation is just 7. The number 1 has no prime factorisation.',
        '7 जैसी अभाज्य संख्या को और विभाजित नहीं कर सकते: इसका अभाज्य गुणनखंडन केवल 7 है। संख्या 1 का कोई अभाज्य गुणनखंडन नहीं है।',
      ),
      d => {
        ring(d, [100, 90], 26, { role: 'primary', fill: 'primary', fillOpacity: 0.15, stroke: 2.5, at: 0.2 });
        d.text(mid([100, 90], 26), '7', { size: 26, at: 0.2 });
        d.text([100, 150], `7 = ${times(primeFactors(7))}`, { size: 17, role: 'primary', at: 0.8 });
        d.rect([196, 66], [244, 114], { role: 'accent', stroke: 2.5, dash: true, at: 1.4, dur: 0.3 });
        d.text(mid([220, 90], 26), '1', { size: 26, at: 1.4 });
        d.text([220, 150], cap('no prime factor', 'कोई अभाज्य गुणनखंड नहीं'), { size: 14, role: 'accent', at: 2 });
      },
      ['prime factorization', 'prime number'],
    ),
    step(
      '84',
      cap(
        'Another tree: 84 = 4 × 21, 4 = 2 × 2 and 21 = 3 × 7. Every number bigger than 1 has a prime factorisation.',
        'एक और उदाहरण: 84 = 4 × 21, 4 = 2 × 2 और 21 = 3 × 7। 1 से बड़ी प्रत्येक संख्या का अभाज्य गुणनखंडन होता है।',
      ),
      d => {
        factorTree(d, splitTree(84, [4, 21]), { x: 60, y: 34, w: 200, h: 120 }, { at: 0.2, every: 0.9 });
        equation(d, `84 = ${times(primeFactors(84))}`, 2.8);
      },
      ['prime factorization', 'tree'],
      (() => {
        const last = primeFactors(84).slice(-1)[0] ?? 0;
        return pick(cap('84 = 2 × 2 × 3 × ?', '84 = 2 × 2 × 3 × ?'), [4, 6, last, 14], v => v === last, cap('2 × 2 × 3 = 12 and 84 ÷ 12 = 7.', '2 × 2 × 3 = 12 और 84 ÷ 12 = 7।'));
      })(),
    ),
  ],
};

const order: Lesson = {
  id: 'ch5-order',
  section: 'factorisation',
  title: cap('Does the order matter?', 'क्या क्रम महत्वपूर्ण है?'),
  steps: [
    step(
      '63',
      (() => {
        const l = leaves(splitTree(63, [9, 7]));
        const r = leaves(splitTree(63, [21, 3]));
        return cap(
          `Split 63 two ways: ${times(l)} and ${times(r)}. The same primes appear: 3 twice and 7 once.`,
          `63 को दो तरीकों से तोड़िए: ${times(l)} और ${times(r)}। वही अभाज्य संख्याएँ आती हैं: 3 दो बार और 7 एक बार।`,
        );
      })(),
      d => {
        factorTree(d, splitTree(63, [9, 7]), { x: 30, y: 36, w: 120, h: 110 }, { at: 0.2, every: 0.8 });
        factorTree(d, splitTree(63, [21, 3]), { x: 170, y: 36, w: 120, h: 110 }, { at: 1.8, every: 0.8 });
        equation(d, `${times(leaves(splitTree(63, [9, 7])))} = ${times(leaves(splitTree(63, [21, 3])))} = 63`, 3.6);
      },
      ['prime factorization'],
    ),
    step(
      '36',
      cap(
        '36 can start as 2 × 18, 3 × 12, 4 × 9 or 6 × 6. Every way ends with two 2s and two 3s.',
        '36 को 2 × 18, 3 × 12, 4 × 9 या 6 × 6 से शुरू कर सकते हैं। हर तरीके में अंत में दो बार 2 और दो बार 3 आते हैं।',
      ),
      d => {
        CH5.pairs36.forEach(([a, b], i) => {
          const y = 40 + i * 40;
          const at = 0.3 + i * 0.8;
          d.text(mid([40, y], 16), `36 = ${a} × ${b}`, { size: 16, anchor: 'start', at });
          d.path([[136, y], [162, y]], { role: 'ink', stroke: 2, at: at + 0.3, dur: 0.2 });
          d.path([[156, y - 5], [162, y], [156, y + 5]], { role: 'ink', stroke: 2, at: at + 0.4, dur: 0.1 });
          d.text(mid([174, y], 16), times(leaves(splitTree(36, [a, b]))), { size: 16, anchor: 'start', role: 'primary', at: at + 0.4 });
        });
        equation(d, `${times(primeFactors(36))} = 36`, 3.8);
      },
      ['prime factorization'],
    ),
    step(
      '30',
      cap(
        '30 dots: 2 blocks of 3 rows of 5. Multiply 2, 3 and 5 in any order: you always get 30. We write primes in increasing order.',
        '30 बिंदु: 5-5 की 3 पंक्तियों वाले 2 खंड। 2, 3 और 5 को किसी भी क्रम में गुणा कीजिए: हमेशा 30 मिलता है। अभाज्य संख्याएँ बढ़ते क्रम में लिखते हैं।',
      ),
      d => {
        dotArray(d, 48, 64, 5, 3, 16, { at: 0.2 });
        dotArray(d, 208, 64, 5, 3, 16, { at: 0.8, role: 'accent', fill: 'accent' });
        d.text([80, 130], '3 × 5', { size: 15, role: 'primary', at: 1.4 });
        d.text([240, 130], '3 × 5', { size: 15, role: 'accent', at: 1.4 });
        d.text([160, 168], '2 × (3 × 5) = 30', { size: 16, at: 1.8 });
        equation(d, '2 × 3 × 5 = 5 × 3 × 2 = 30', 2.4);
      },
      ['prime factorization', 'ascending order'],
      (() => {
        const right = times(primeFactors(225));
        const opts = ['15 × 15', right, '3 × 5 × 15', '5 × 45'];
        return { question: cap('Which is the prime factorisation of 225?', '225 का अभाज्य गुणनखंडन कौन-सा है?'), options: opts.map(o => cap(o, o)), answer: 1, why: cap('Only 3 × 3 × 5 × 5 uses primes alone.', 'केवल 3 × 3 × 5 × 5 में सभी अभाज्य संख्याएँ हैं।') };
      })(),
    ),
  ],
};

const product72: Lesson = {
  id: 'ch5-product-72',
  section: 'factorisation',
  title: cap('Prime factorisation of a product', 'गुणनफल का अभाज्य गुणनखंडन'),
  steps: [
    step(
      'tree',
      cap(
        '72 = 12 × 6. Find the prime factorisation of each part: 12 = 2 × 2 × 3 and 6 = 2 × 3.',
        '72 = 12 × 6। हर भाग का अभाज्य गुणनखंडन ज्ञात कीजिए: 12 = 2 × 2 × 3 और 6 = 2 × 3।',
      ),
      d => {
        factorTree(d, splitTree(72, CH5.product72), { x: 50, y: 30, w: 220, h: 130 }, { at: 0.2, every: 0.8 });
        equation(d, `72 = ${times(leaves(splitTree(72, CH5.product72)))}`, 3.2);
      },
      ['prime factorization', 'product'],
    ),
    step(
      'gather',
      (() => {
        const twos = primeFactors(72).filter(p => p === 2).length;
        return cap(
          `Put both lists together: 72 = 2 × 2 × 2 × 3 × 3. 2 comes twice from 12 and once from 6: ${twos} times in 72.`,
          `दोनों सूचियाँ साथ लिखिए: 72 = 2 × 2 × 2 × 3 × 3। 2 दो बार 12 से और एक बार 6 से आता है: 72 में ${twos} बार।`,
        );
      })(),
      d => {
        const [a, b] = CH5.product72;
        const ca = primeRow(d, 20, 36, a, primeFactors(a), { at: 0.2 });
        const cb = primeRow(d, 20, 84, b, primeFactors(b), { at: 0.6 });
        const all = primeFactors(a * b);
        const target = primeRow(d, 20, 160, a * b, all, { at: 2.6 });
        // Each prime of 12 and 6 slides down into the 72 row (sorted), so the learner sees where each comes from.
        const used = new Set<number>();
        [...primeFactors(a).map((p, i) => ({ p, from: ca[i] })), ...primeFactors(b).map((p, i) => ({ p, from: cb[i] }))].forEach(({ p, from }, k) => {
          const j = all.findIndex((q, idx) => q === p && !used.has(idx));
          used.add(j);
          const to = target[j];
          if (from && to) {
            d.text(mid(from, 15), String(p), { size: 15, role: 'accent', at: 1, hideAt: 2.8, move: { at: 1.2 + k * 0.2, dur: 0.8, translate: [to[0] - from[0], to[1] - from[1]] } });
          }
        });
        equation(d, `72 = ${times(all)}`, 3.4);
      },
      ['prime factorization', 'product'],
      (() => {
        const twos = primeFactors(72).filter(p => p === 2).length;
        return pick(cap('How many times does 2 appear in the prime factorisation of 72?', '72 के अभाज्य गुणनखंडन में 2 कितनी बार आता है?'), [1, 2, twos, 5], v => v === twos, cap('Twice from 12 and once from 6.', 'दो बार 12 से और एक बार 6 से।'));
      })(),
    ),
  ],
};

const coprimeCheck: Lesson = {
  id: 'ch5-coprime-check',
  section: 'factorisation',
  title: cap('Checking co-primes with prime factors', 'अभाज्य गुणनखंडन से सह-अभाज्यता की जाँच'),
  steps: CH5.coprimePairs.map(([a, b], i) => {
    const common = [...new Set(primeFactors(a))].filter(p => primeFactors(b).includes(p));
    const co = common.length === 0;
    const verdict = co ? cap(`${a} and ${b} are co-prime`, `${a} और ${b} सह-अभाज्य हैं`) : cap(`common prime ${common.join(', ')}: not co-prime`, `सार्व अभाज्य ${common.join(', ')}: सह-अभाज्य नहीं`);
    const captions: Bi[] = [
      cap(`Write the prime factorisations: 56 = ${times(primeFactors(56))} and 63 = ${times(primeFactors(63))}. 7 is in both, so they are not co-prime.`, `अभाज्य गुणनखंडन लिखिए: 56 = ${times(primeFactors(56))} और 63 = ${times(primeFactors(63))}। 7 दोनों में है, इसलिए ये सह-अभाज्य नहीं हैं।`),
      cap('80 and 63 share no prime factor. Any common factor would be made of common primes, so 80 and 63 are co-prime.', '80 और 63 में कोई सार्व अभाज्य गुणनखंड नहीं है। कोई भी सार्व गुणनखंड सार्व अभाज्यों से बनता, इसलिए 80 और 63 सह-अभाज्य हैं।'),
      cap('40 has prime factors 2 and 5; 231 has 3, 7 and 11. No prime is shared: 40 and 231 are co-prime.', '40 के अभाज्य गुणनखंड 2 और 5 हैं; 231 के 3, 7 और 11। कोई अभाज्य उभयनिष्ठ नहीं: 40 और 231 सह-अभाज्य हैं।'),
      cap('242 = 2 × 11 × 11 and 195 = 3 × 5 × 13. Look for a prime that appears in both rows.', '242 = 2 × 11 × 11 और 195 = 3 × 5 × 13। कोई ऐसी अभाज्य संख्या खोजिए जो दोनों पंक्तियों में हो।'),
    ];
    return step(
      `${a}-${b}`,
      captions[i] ?? cap(`${a}, ${b}`, `${a}, ${b}`),
      d => {
        compareRows(d, a, b, 0.2);
        d.text([160, 182], verdict, { size: 16, role: co ? 'primary' : 'accent', at: 2.8 });
      },
      ['co-prime number', 'prime factorization'],
      i === 3 ? yesNo(coprime(a, b), cap(`Are ${a} and ${b} co-prime?`, `क्या ${a} और ${b} सह-अभाज्य हैं?`), cap('No prime appears in both factorisations.', 'कोई भी अभाज्य दोनों गुणनखंडनों में नहीं है।')) : undefined,
    );
  }),
};

const dividesCheck: Lesson = {
  id: 'ch5-divides-check',
  section: 'factorisation',
  title: cap('Does one number divide another?', 'क्या एक संख्या दूसरी को विभाजित करती है?'),
  steps: CH5.divides.map(([big, small], i) => {
    const ok = containsAll(primeFactors(big), primeFactors(small));
    const captions: Bi[] = [
      cap('Every prime of 12 (2, 2, 3) is found in 168. The primes left over, 2 × 7, make 14: 168 = 12 × 14.', '12 के सभी अभाज्य (2, 2, 3) 168 में मिलते हैं। बचे अभाज्य 2 × 7 से 14 बनता है: 168 = 12 × 14।'),
      cap('21 = 3 × 7, but 75 = 3 × 5 × 5 has no 7. So 75 is not divisible by 21.', '21 = 3 × 7, पर 75 = 3 × 5 × 5 में 7 नहीं है। इसलिए 75, संख्या 21 से विभाजित नहीं होती।'),
      cap('12 needs 2 twice, but 42 = 2 × 3 × 7 has 2 only once. So 42 is not divisible by 12.', '12 में 2 दो बार है, पर 42 = 2 × 3 × 7 में 2 केवल एक बार। इसलिए 42, संख्या 12 से विभाजित नहीं होता।'),
    ];
    return step(
      `${big}-${small}`,
      captions[i] ?? cap(`${big}, ${small}`, `${big}, ${small}`),
      d => {
        const { rest } = divideRows(d, big, small, 0.2);
        const text = ok
          ? `${big} = ${small} × ${rest.reduce((x, y) => x * y, 1)}`
          : `${big} ÷ ${small}: ${big % small}`;
        equation(d, ok ? text : cap(`${big} ÷ ${small} leaves ${big % small}`, `${big} ÷ ${small} का शेषफल ${big % small}`), 4);
      },
      ['divisible', 'prime factorization'],
      i === 2 ? yesNo(ok, cap('Is 42 divisible by 12?', 'क्या 42, संख्या 12 से विभाजित होता है?'), cap('42 has only one 2, but 12 = 2 × 2 × 3 needs two.', '42 में केवल एक 2 है, पर 12 = 2 × 2 × 3 में दो चाहिए।')) : undefined,
    );
  }),
};

// ------------------------------------------------------------------ 5.5 divisibility tests

/** A table of the first multiples of k with each last digit boxed, plus one example number. */
function lastDigitTable(d: Draw, k: number, example: number, verdict: Bi): void {
  const ms = multiplesUpTo(k, k * 12);
  ms.forEach((m, i) => {
    const x = 64 + (i % 4) * 64;
    const y = 36 + Math.floor(i / 4) * 34;
    const at = 0.2 + i * 0.15;
    const cs = digitsAt(d, x, y, String(m), { size: 18, at, anchor: 'middle' });
    boxDigits(d, cs, cs.length - 1, cs.length - 1, 18, { at: at + 0.1 });
  });
  const cs = digitsAt(d, 120, 160, String(example), { size: 22, at: 2.6, anchor: 'middle' });
  boxDigits(d, cs, cs.length - 1, cs.length - 1, 22, { at: 2.8, role: 'primary' });
  d.text(mid([164, 160], 16), verdict, { size: 16, anchor: 'start', role: 'primary', at: 3 });
}

const div1052: Lesson = {
  id: 'ch5-div-10-5-2',
  section: 'divisibility',
  title: cap('Divisibility by 10, 5 and 2', '10, 5 और 2 से विभाज्यता'),
  steps: [
    step(
      'ten',
      cap(
        'Multiples of 10 all end in 0. So 8560 is divisible by 10, and 125 is not.',
        '10 के सभी गुणज 0 पर समाप्त होते हैं। इसलिए 8560, 10 से विभाजित होती है, और 125 नहीं।',
      ),
      d => {
        lastDigitTable(d, 10, CH5.big, CH5.big % 10 === 0 ? cap('÷ 10: yes', '÷ 10: हाँ') : cap('÷ 10: no', '÷ 10: नहीं'));
        equation(d, cap('last digit 0', 'अंतिम अंक 0'), 3.4);
      },
      ['divisibility', 'digit'],
    ),
    step(
      'five',
      cap(
        'Multiples of 5 end in 0 or 5. The largest number below 399 that is divisible by 5 ends in 5 or 0.',
        '5 के गुणज 0 या 5 पर समाप्त होते हैं। 399 से छोटी सबसे बड़ी संख्या जो 5 से विभाजित हो, 5 या 0 पर समाप्त होगी।',
      ),
      d => {
        lastDigitTable(d, 5, CH5.big, cap('÷ 5: yes', '÷ 5: हाँ'));
        equation(d, cap('last digit 0 or 5', 'अंतिम अंक 0 या 5'), 3.4);
      },
      ['divisibility', 'digit'],
      pick(cap('Largest number below 399 divisible by 5?', '399 से छोटी सबसे बड़ी संख्या जो 5 से विभाजित हो?'), [390, 394, 395, 398], v => v === Math.floor(398 / 5) * 5, cap('395 ends in 5, and 396 to 398 do not end in 0 or 5.', '395 का अंतिम अंक 5 है; 396 से 398 का अंतिम अंक 0 या 5 नहीं है।')),
    ),
    step(
      'two',
      cap(
        'Multiples of 2 end in 0, 2, 4, 6 or 8. 682 ends in 2, so 682 is divisible by 2, with no long division.',
        '2 के गुणज 0, 2, 4, 6 या 8 पर समाप्त होते हैं। 682 का अंतिम अंक 2 है, इसलिए 682, 2 से विभाजित है, बिना लंबी विभाजन विधि के।',
      ),
      d => {
        lastDigitTable(d, 2, 682, cap('÷ 2: yes', '÷ 2: हाँ'));
        equation(d, cap('last digit 0, 2, 4, 6, 8', 'अंतिम अंक 0, 2, 4, 6, 8'), 3.4);
      },
      ['divisibility', 'even number'],
      yesNo(CH5.big % 2 === 0, cap('Is 8560 divisible by 2?', 'क्या 8560, 2 से विभाजित होती है?'), cap('8560 ends in 0, one of 0, 2, 4, 6, 8.', '8560 का अंतिम अंक 0 है, जो 0, 2, 4, 6, 8 में से एक है।')),
    ),
  ],
};

const div48: Lesson = {
  id: 'ch5-div-4-8',
  section: 'divisibility',
  title: cap('Divisibility by 4 and 8', '4 और 8 से विभाज्यता'),
  steps: [
    step(
      'last-digit',
      cap(
        '12 and 22 end in the same digit, but only 12 is a multiple of 4. The last digit alone cannot tell us about 4.',
        '12 और 22 का अंतिम अंक समान है, पर केवल 12, 4 का गुणज है। केवल अंतिम अंक से 4 के बारे में पता नहीं चलता।',
      ),
      d => {
        [[12, 22], [14, 24], [16, 26], [18, 28]].forEach((pair, r) => {
          const y = 40 + r * 38;
          pair.forEach((n, c) => {
            const p: Pt = [110 + c * 100, y];
            const at = 0.3 + r * 0.5 + c * 0.2;
            d.text(mid(p, 18), String(n), { size: 18, at });
            if (n % 4 === 0) {
              ring(d, p, 17, { at: at + 0.2, stroke: 2.5 });
            } else {
              strike(d, p, 14, { at: at + 0.2, stroke: 2.5 });
            }
          });
        });
        equation(d, cap('ringed: multiples of 4', 'घेरे में: 4 के गुणज'), 2.6);
      },
      ['multiple', 'digit'],
    ),
    step(
      'last-two',
      cap(
        '100 = 4 × 25, so every whole hundred is a multiple of 4. Only the last two digits matter: 36 = 4 × 9, so 8536 is divisible by 4.',
        '100 = 4 × 25, इसलिए हर पूरा सैकड़ा 4 का गुणज है। केवल अंतिम दो अंक महत्व रखते हैं: 36 = 4 × 9, इसलिए 8536, 4 से विभाज्य है।',
      ),
      d => {
        const s = String(CH5.four);
        const cs = digitsAt(d, 160, 56, s, { size: 30, at: 0.2, anchor: 'middle' });
        boxDigits(d, cs, s.length - 2, s.length - 1, 30, { at: 0.8 });
        const head = Math.floor(CH5.four / 100) * 100;
        const tail = CH5.four % 100;
        d.text([160, 120], `${CH5.four} = ${head} + ${tail}`, { size: 17, at: 1.2 });
        d.text([160, 150], `${head} = ${head / 100} × 4 × 25`, { size: 16, role: 'primary', at: 1.8 });
        d.text([160, 180], `${tail} = 4 × ${tail / 4}`, { size: 16, role: 'accent', at: 2.4 });
      },
      ['divisibility', 'digit'],
      yesNo(1734 % 4 === 0, cap('Is 1734 divisible by 4?', 'क्या 1734, 4 से विभाज्य है?'), cap('Its last two digits make 34, and 34 is not a multiple of 4.', 'अंतिम दो अंकों से 34 बनता है, और 34, 4 का गुणज नहीं है।')),
    ),
    step(
      'eight',
      cap(
        'For 8, look at the last three digits, since 1000 = 8 × 125. In 8560 they make 560 = 8 × 70, so 8560 is divisible by 8.',
        '8 के लिए अंतिम तीन अंक देखिए, क्योंकि 1000 = 8 × 125। 8560 में इनसे 560 = 8 × 70 बनता है, इसलिए 8560, 8 से विभाज्य है।',
      ),
      d => {
        const s = String(CH5.big);
        const cs = digitsAt(d, 160, 56, s, { size: 30, at: 0.2, anchor: 'middle' });
        boxDigits(d, cs, s.length - 3, s.length - 1, 30, { at: 0.8 });
        const head = Math.floor(CH5.big / 1000) * 1000;
        const tail = CH5.big % 1000;
        d.text([160, 120], `${CH5.big} = ${head} + ${tail}`, { size: 17, at: 1.2 });
        d.text([160, 150], `${head} = ${head / 1000} × 8 × 125`, { size: 16, role: 'primary', at: 1.8 });
        d.text([160, 180], `${tail} = 8 × ${tail / 8}`, { size: 16, role: 'accent', at: 2.4 });
      },
      ['divisibility', 'digit'],
      pick(cap('Which of these is divisible by 8?', 'इनमें से कौन-सी संख्या 8 से विभाज्य है?'), [1124, 1128, 1130, 1132], v => v % 8 === 0, cap('128 = 8 × 16, so 1128 is divisible by 8.', '128 = 8 × 16, इसलिए 1128, 8 से विभाज्य है।')),
    ),
  ],
};

// ------------------------------------------------------------------ 5.6 fun with numbers

const PUZZLE_SOLUTION = solvePrimePuzzle(CH5.puzzle.rows, CH5.puzzle.cols)[0] ?? [];

/** The 3 x 3 prime puzzle grid with its row and column products; `fill` writes the solution. */
function puzzleGrid(d: Draw, fill: boolean): void {
  const x0 = 70;
  const y0 = 22;
  const s = 48;
  const { rows, cols } = CH5.puzzle;
  for (let i = 0; i <= 3; i++) {
    d.line([x0 + i * s, y0], [x0 + i * s, y0 + 3 * s], { stroke: 2, at: 0.1, dur: 0.3 });
    d.line([x0, y0 + i * s], [x0 + 3 * s, y0 + i * s], { stroke: 2, at: 0.1, dur: 0.3 });
  }
  rows.forEach((r, i) => d.text(mid([x0 + 3 * s + 30, y0 + i * s + s / 2], 17), String(r), { size: 17, role: 'accent', at: 0.5 + i * 0.2 }));
  cols.forEach((c, j) => d.text(mid([x0 + j * s + s / 2, y0 + 3 * s + 20], 17), String(c), { size: 17, role: 'accent', at: 1.1 + j * 0.2 }));
  if (fill) {
    PUZZLE_SOLUTION.forEach((row, i) =>
      row.forEach((p, j) => d.text(mid([x0 + j * s + s / 2, y0 + i * s + s / 2], 18), String(p), { size: 18, role: 'primary', at: 1.6 + (i * 3 + j) * 0.25 })),
    );
    d.rect([x0 + 5, y0 + 5], [x0 + s - 5, y0 + 3 * s - 5], { role: 'accent', stroke: 3, dash: true, at: 4.2, dur: 0.4 });
  }
}

const fun: Lesson = {
  id: 'ch5-prime-puzzle',
  section: 'fun',
  title: cap('Special numbers and a prime puzzle', 'विशेष संख्याएँ और अभाज्य पहेली'),
  steps: [
    step(
      'special',
      cap(
        'Each number in the box is special in its own way: 9 has one digit, 16 is the only even one, 25 the only multiple of 5, 43 the only prime.',
        'बॉक्स की हर संख्या अपने ढंग से विशेष है: 9 एक अंक की है, 16 अकेली सम है, 25 अकेली 5 की गुणज है, 43 अकेली अभाज्य है।',
      ),
      d => {
        const tags: Bi[] = [cap('one digit', 'एक अंक'), cap('even', 'सम'), cap('5 × 5', '5 × 5'), cap('prime', 'अभाज्य')];
        CH5.special.forEach((n, i) => {
          const x = 40 + (i % 2) * 120;
          const y = 26 + Math.floor(i / 2) * 80;
          const at = 0.2 + i * 0.6;
          d.rect([x, y], [x + 120, y + 80], { stroke: 2, at: 0.1, dur: 0.3 });
          d.text(mid([x + 60, y + 32], 26), String(n), { size: 26, at });
          d.text(mid([x + 60, y + 62], 14), tags[i] ?? cap('', ''), { size: 14, role: isPrime(n) ? 'primary' : 'accent', at: at + 0.3 });
        });
        CH5.special.filter(isPrime).forEach(n => {
          const i = CH5.special.indexOf(n as (typeof CH5.special)[number]);
          ring(d, [40 + (i % 2) * 120 + 60, 26 + Math.floor(i / 2) * 80 + 32], 22, { at: 3, stroke: 3 });
        });
      },
      ['prime number', 'even number'],
      pick(cap('Which is the only prime in the box?', 'बॉक्स में अकेली अभाज्य संख्या कौन-सी है?'), [...CH5.special], isPrime, cap('43 has only two factors, 1 and 43.', '43 के केवल दो गुणनखंड हैं, 1 और 43।')),
    ),
    step(
      'rule',
      cap(
        'Fill the grid with primes only. Each row must multiply to the number on its right, each column to the number below it.',
        'ग्रिड को केवल अभाज्य संख्याओं से भरिए। हर पंक्ति का गुणनफल दाईं ओर की संख्या हो, हर स्तंभ का गुणनफल नीचे की संख्या हो।',
      ),
      d => puzzleGrid(d, false),
      ['puzzle', 'prime number'],
      pick(cap('Which prime must be in the row of 102?', '102 वाली पंक्ति में कौन-सी अभाज्य संख्या ज़रूर होगी?'), [5, 7, 11, 17], v => CH5.puzzle.rows[2] !== undefined && CH5.puzzle.rows[2] % v === 0, cap('102 = 2 × 3 × 17.', '102 = 2 × 3 × 17।')),
    ),
    step(
      'solved',
      (() => {
        const col = PUZZLE_SOLUTION.map(r => r[0] ?? 0);
        return cap(
          `The solution. Check the first column: ${times(col)} = ${col.reduce((a, b) => a * b, 1)}. Every row and column works.`,
          `हल। पहला स्तंभ जाँचिए: ${times(col)} = ${col.reduce((a, b) => a * b, 1)}। हर पंक्ति और स्तंभ सही है।`,
        );
      })(),
      d => {
        puzzleGrid(d, true);
        const col = PUZZLE_SOLUTION.map(r => r[0] ?? 0);
        equation(d, `${times(col)} = ${col.reduce((a, b) => a * b, 1)}`, 4.6);
      },
      ['puzzle', 'product'],
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  number: 5,
  subject: 'maths',
  topicId: 'class6.maths.5',
  title: { en: 'Prime Time', hi: 'अभाज्य समय' },
  sections: [
    { id: 'common', title: cap('Common multiples and common factors', 'सार्व गुणज और सार्व गुणनखंड'), ref: '5.1' },
    { id: 'primes', title: cap('Prime numbers', 'अभाज्य संख्याएँ'), ref: '5.2' },
    { id: 'coprime', title: cap('Co-prime numbers', 'सह-अभाज्य संख्याएँ'), ref: '5.3' },
    { id: 'factorisation', title: cap('Prime factorisation', 'अभाज्य गुणनखंडन'), ref: '5.4' },
    { id: 'divisibility', title: cap('Divisibility tests', 'संख्याओं की विभाज्यता की जाँच'), ref: '5.5' },
    { id: 'fun', title: cap('Fun with numbers', 'संख्याओं के साथ मनोरंजन'), ref: '5.6' },
  ],
  lessons: [idliVada, jumpy, commonFactorLesson, tableLesson, perfect, primes, sieveLesson, primeFacts, safePairs, stringArtLesson, anshu, tree, order, product72, coprimeCheck, dividesCheck, div1052, div48, fun],
};
