/**
 * Picture lessons for Class 2 Maths, chapter 6: Decoration for Festival (adding and taking away). Book: Joyful
 * Mathematics, bejm106.pdf / bhjm106.pdf. Lesson ids start with `c2-maths-ch6-`.
 * Every sum and difference is worked out by `addColumns` / `subColumns` / `tensThenOnes` from the same numbers
 * the pictures draw; __tests__/lineart/class2/maths/chapter6.test.ts checks them against the book's answers.
 */
import type { Draw } from '@/lineart/draw';
import { thing } from '@/lineart/gen/figures';
import { hop, numPick, tensOnes } from '@/lineart/gen/class2/maths/kit';
import { numberLine } from '@/lineart/lessons/class2/maths/ch3';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

const cap = (en: string, hi: string): Bi => ({ en, hi });

// ---------------------------------------------------------------------------------------------------
// The sums.

/** Flowers in one garland. */
export const GARLAND = 10;

export interface Flowers {
  garlands: number;
  loose: number;
}
export const total = (f: Flowers): number => f.garlands * GARLAND + f.loose;
export const asFlowers = (n: number): Flowers => ({ garlands: Math.floor(n / GARLAND), loose: n % GARLAND });

/** Decoration for Celebration: each friend's garlands and loose flowers. */
export const FRIENDS = {
  Rohan: { garlands: 1, loose: 2 },
  Simran: { garlands: 3, loose: 7 },
  Akash: { garlands: 4, loose: 8 },
  Suwali: { garlands: 5, loose: 3 },
  Javed: { garlands: 4, loose: 3 },
  Zoha: { garlands: 2, loose: 0 },
} as const satisfies Record<string, Flowers>;
export type Friend = keyof typeof FRIENDS;
export const FRIEND_HI: Record<Friend, string> = { Rohan: 'रोहन', Simran: 'सिमरन', Akash: 'आकाश', Suwali: 'सुआली', Javed: 'जावेद', Zoha: 'जोहा' };

/** Column addition: add the ones; a full ten of ones moves over to the tens; then add the tens. */
export function addColumns(a: number, b: number): { ones: number; carry: number; tens: number; sum: number } {
  const allOnes = (a % 10) + (b % 10);
  const carry = Math.floor(allOnes / 10);
  const tens = Math.floor(a / 10) + Math.floor(b / 10) + carry;
  return { ones: allOnes % 10, carry, tens, sum: tens * 10 + (allOnes % 10) };
}

/** Column subtraction: if there are too few ones, open one ten (a garland) into ten ones first. */
export function subColumns(a: number, b: number): { opened: boolean; topTens: number; topOnes: number; tens: number; ones: number; diff: number } {
  const opened = a % 10 < b % 10;
  const topTens = Math.floor(a / 10) - (opened ? 1 : 0);
  const topOnes = (a % 10) + (opened ? 10 : 0);
  const tens = topTens - Math.floor(b / 10);
  const ones = topOnes - (b % 10);
  return { opened, topTens, topOnes, tens, ones, diff: tens * 10 + ones };
}

/** Stops on a number line when you jump the tens first, then the ones (23 + 14: 23, 33, 37). Negative b jumps back. */
export function tensThenOnes(a: number, b: number): number[] {
  const sign = b < 0 ? -1 : 1;
  const m = Math.abs(b);
  const stops = [a];
  for (let i = 1; i <= Math.floor(m / 10); i++) {
    stops.push(a + sign * 10 * i);
  }
  if (m % 10 !== 0) {
    stops.push(a + b);
  }
  return stops;
}

export const BEADS_AHEAD = { start: 25, ahead: 12 };
export const JUMP_ADD = { tens: [57, 34] as const, check: [24, 43] as const };
export const LINE_ADD = { first: [23, 14] as const, missing: { start: 22, end: 38 } };
export const BLOCKS = { Mahi: 23, Isha: 38, carry: [36, 47] as const };
export const ADD_STORIES = { Rahim: [43, 58] as const, Simarpreet: [12, 36] as const, fair: { Sarika: 56, Manish: 35 } };
export const DIYAS = { made: 75, sold: 35, morning: 32, soldByEvening: 12 };
export const LINE_SUB = { first: [19, 15] as const, check: [39, 28] as const, all: 22, none: 14 };
export const BLOCKS_SUB = { give: [45, 12] as const, check: [37, 24] as const };
export const JYOTI = { has: 46, gives: 18, then: [54, 28] as const };
export const SKIPS = { goal: 20, Aman: 14, Avni: 12 };
export const FACT_FAMILIES: ReadonlyArray<readonly [number, number, number]> = [
  [20, 30, 50],
  [10, 20, 30],
  [20, 80, 100],
];
export const GIFT = { purse: 78, wrapper: 24, ribbons: 37 };
/** Daljeet's answers (Project Work), checked against the real ones. */
export const DALJEET = [
  { a: 25, op: '+', b: 36, wrote: 511 },
  { a: 37, op: '+', b: 58, wrote: 131 },
  { a: 35, op: '−', b: 17, wrote: 22 },
  { a: 30, op: '−', b: 17, wrote: 27 },
] as const;
export const work = (a: number, op: '+' | '−', b: number): number => (op === '+' ? addColumns(a, b).sum : subColumns(a, b).diff);

/** The four sentences of a fact family: two sums and two take-aways. */
export function factFamily(a: number, b: number): Array<[number, '+' | '−', number, number]> {
  const c = a + b;
  return [
    [a, '+', b, c],
    [b, '+', a, c],
    [c, '−', b, a],
    [c, '−', a, b],
  ];
}

const SECTION = { add: 'adding', sub: 'taking-away', facts: 'facts' } as const;

// ---------------------------------------------------------------------------------------------------
// Drawing pieces.

/** A flower head: a filled bloom with a dark centre (two strokes, so garlands stay light). */
function bloom(d: Draw, c: Pt, r: number, at: number, o: { role?: Role; hideAt?: number } = {}): void {
  const role = o.role ?? 'accent';
  d.circle(c, r, { role, stroke: 1.2, fill: role, fillOpacity: 0.45, at, dur: 0.1, hideAt: o.hideAt });
  d.circle(c, r * 0.35, { role: 'ink', fill: 'ink', fillOpacity: 1, noStroke: true, at, dur: 0.1, hideAt: o.hideAt });
}

/** A garland of ten flowers on a string, from a to b. */
function garland10(d: Draw, a: Pt, b: Pt, at: number, o: { hideAt?: number; role?: Role } = {}): void {
  const p = (t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + 5 * Math.sin(Math.PI * t)];
  d.path(
    Array.from({ length: 9 }, (_, i) => p(i / 8)),
    { role: 'ink', stroke: 1.3, at, dur: 0.2, hideAt: o.hideAt },
  );
  for (let i = 0; i < GARLAND; i++) {
    bloom(d, p((i + 0.5) / GARLAND), 3.6, at + 0.1 + i * 0.02, o);
  }
}

interface Bunch {
  garland: (i: number) => [Pt, Pt];
  loose: (j: number) => Pt;
}

/** Where garlands (stacked) and loose flowers (rows of 4 beside them) go, top-left (x, y). */
function bunch(x: number, y: number, gw = 84): Bunch {
  return {
    garland: i => [
      [x, y + i * 17],
      [x + gw, y + i * 17],
    ],
    loose: j => [x + gw + 14 + (j % 4) * 11, y + Math.floor(j / 4) * 11],
  };
}

function drawBunch(d: Draw, f: Flowers, b: Bunch, at: number): void {
  for (let i = 0; i < f.garlands; i++) {
    const [p, q] = b.garland(i);
    garland10(d, p, q, at + i * 0.2);
  }
  for (let j = 0; j < f.loose; j++) {
    bloom(d, b.loose(j), 4, at + f.garlands * 0.2 + j * 0.05);
  }
}

const S = 26;

/**
 * A written sum in a tens-ones column, top-left (x, y), about 3 cells wide and 125 tall. `answer` writes the result,
 * `marks` writes the carried ten (adding) or the opened ten (taking away) above the top row.
 */
export function column(d: Draw, a: number, op: '+' | '−', b: number, x: number, y: number, o: { at?: number; answer?: boolean; marks?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const cols = [x + S / 2, x + 1.5 * S, x + 2.5 * S];
  const write = (n: number, base: number, t: number, role: Role = 'ink'): void =>
    String(n)
      .split('')
      .reverse()
      .forEach((ch, k) => d.text([cols[2 - k] ?? x, base], ch, { size: 20, role, at: t, dur: 0.2 }));
  d.text([cols[1] ?? x, y + 12], { en: 'T', hi: 'द' }, { size: 12, at, dur: 0.2 });
  d.text([cols[2] ?? x, y + 12], { en: 'O', hi: 'इ' }, { size: 12, at, dur: 0.2 });
  write(a, y + 56, at + 0.1);
  d.text([cols[0] ?? x, y + 84], op, { size: 20, at: at + 0.4, dur: 0.2 });
  write(b, y + 84, at + 0.4);
  d.line([x, y + 94], [x + 3 * S, y + 94], { role: 'ink', stroke: 2, at: at + 0.6, dur: 0.2 });
  if (o.marks) {
    if (op === '+' && addColumns(a, b).carry > 0) {
      d.text([cols[1] ?? x, y + 32], String(addColumns(a, b).carry), { size: 14, role: 'accent', at: at + 0.9, dur: 0.2 });
    }
    const s = subColumns(a, b);
    if (op === '−' && s.opened) {
      [cols[1] ?? x, cols[2] ?? x].forEach((cx, k) => d.line([cx - 7, y + 58], [cx + 7, y + 40], { role: 'accent', stroke: 1.8, at: at + 0.8 + k * 0.1, dur: 0.15 }));
      d.text([cols[1] ?? x, y + 32], String(s.topTens), { size: 14, role: 'accent', at: at + 0.9, dur: 0.2 });
      d.text([cols[2] ?? x, y + 32], String(s.topOnes), { size: 14, role: 'accent', at: at + 1, dur: 0.2 });
    }
  }
  if (o.answer) {
    write(work(a, op, b), y + 120, at + 1.3, 'primary');
  }
}

/** A sentence such as "23 + 14 = 37", worked out. */
export const sum = (a: number, op: '+' | '−', b: number): string => `${a} ${op} ${b} = ${work(a, op, b)}`;

/** Jumps on a number line from a, tens first, then ones; start and end marked under the line. */
function jumpLine(d: Draw, from: number, to: number, a: number, b: number, at: number, y = 130): void {
  const pos = numberLine(d, from, to, 24, 296, y, { every: 1, labelEvery: 10, at, size: 12 });
  const stops = tensThenOnes(a, b);
  stops.slice(1).forEach((s, i) => {
    const p = stops[i] ?? a;
    hop(d, [pos(p)[0], y - 8], [pos(s)[0], y - 8], { label: `${s > p ? '+' : '−'}${Math.abs(s - p)}`, height: 24, at: at + 0.8 + i * 0.5, size: 13 });
  });
  d.circle(pos(a), 4, { role: 'primary', fill: 'primary', fillOpacity: 1, at: at + 0.6 });
  d.text([pos(a)[0], y + 42], String(a), { size: 14, role: 'primary', at: at + 0.6 });
  const end = stops[stops.length - 1] ?? a;
  d.circle(pos(end), 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: at + 0.8 + stops.length * 0.5 });
  d.text([pos(end)[0], y + 42], String(end), { size: 14, role: 'accent', at: at + 0.8 + stops.length * 0.5 });
}

/** A small clay lamp: a bowl and a flame (two strokes). */
function diya(d: Draw, c: Pt, at: number, hideAt?: number): void {
  d.path(
    [
      [c[0] - 8, c[1]],
      [c[0] - 4, c[1] + 5],
      [c[0] + 4, c[1] + 5],
      [c[0] + 8, c[1]],
      [c[0] - 8, c[1]],
    ],
    { role: 'ink', stroke: 1.5, fill: 'accent', fillOpacity: 0.4, at, dur: 0.1, hideAt },
  );
  d.poly(
    [
      [c[0], c[1] - 8],
      [c[0] - 2.5, c[1] - 2],
      [c[0] + 2.5, c[1] - 2],
    ],
    { role: 'accent', noStroke: true, fill: 'accent', fillOpacity: 1, at, dur: 0.1, hideAt },
  );
}

/** n diyas in rows of ten; those from index `keep` on are sold (taken away) at `soldAt`. */
function diyaRows(d: Draw, n: number, keep: number, x0: number, y0: number, at: number, soldAt: number): void {
  for (let i = 0; i < n; i++) {
    diya(d, [x0 + (i % 10) * 22, y0 + Math.floor(i / 10) * 22], at + Math.floor(i / 10) * 0.15, i >= keep ? soldAt + (i - keep) * 0.02 : undefined);
  }
}

// ---------------------------------------------------------------------------------------------------
// Adding.

const fl = (f: Friend): Bi => cap(f, FRIEND_HI[f]);

const garlands: Lesson = {
  id: 'c2-maths-ch6-garlands',
  section: SECTION.add,
  title: cap('Garlands of ten flowers', 'दस फूलों की माला'),
  steps: [
    step(
      'rohan',
      cap(`A garland has ${GARLAND} flowers. Rohan has 1 garland and 2 flowers: ${GARLAND} + 2 = ${total(FRIENDS.Rohan)}.`, `एक माला में ${GARLAND} फूल हैं। रोहन के पास 1 माला और 2 फूल: ${GARLAND} + 2 = ${total(FRIENDS.Rohan)}।`),
      d => {
        garland10(d, [40, 90], [230, 90], 0.1);
        d.text([135, 130], `${GARLAND}`, { size: 22, role: 'primary', at: 0.6 });
        bloom(d, [258, 92], 6, 1);
        bloom(d, [282, 92], 6, 1.1);
        d.text([270, 130], String(FRIENDS.Rohan.loose), { size: 22, role: 'accent', at: 1.2 });
        d.text([160, 190], `${GARLAND} + ${FRIENDS.Rohan.loose} = ${total(FRIENDS.Rohan)}`, { size: 22, at: 1.6 });
      },
      ['garland', 'flower', 'number'],
    ),
    step(
      'together',
      cap('Rohan and Suwali put their flowers together: 6 garlands and 5 flowers.', 'रोहन और सुआली ने फूल मिलाए: 6 मालाएँ और 5 फूल।'),
      d => {
        const r = FRIENDS.Rohan;
        const s = FRIENDS.Suwali;
        d.text([70, 22], fl('Rohan'), { size: 14, at: 0.1 });
        drawBunch(d, r, bunch(20, 46), 0.1);
        d.text([230, 22], fl('Suwali'), { size: 14, at: 0.6 });
        drawBunch(d, s, bunch(180, 46, 80), 0.6);
        const both = addColumns(total(r), total(s));
        d.text([160, 196], cap(`${both.tens} garlands, ${both.ones} flowers`, `${both.tens} मालाएँ, ${both.ones} फूल`), { size: 15, at: 2.4 });
        d.text([160, 224], sum(total(r), '+', total(s)), { size: 20, role: 'primary', at: 2.8 });
      },
      ['garland', 'add'],
      numPick(cap('Rohan has 12 flowers and Suwali 53. How many together?', 'रोहन के 12 फूल, सुआली के 53। कुल कितने?'), work(12, '+', 53), [55, 75], cap('1 + 5 = 6 garlands and 2 + 3 = 5 flowers: 65.', '1 + 5 = 6 मालाएँ और 2 + 3 = 5 फूल: 65।'), 1),
    ),
    step(
      'columns',
      cap('Write tens under tens, ones under ones. Add the ones, then the tens.', 'दहाई के नीचे दहाई, इकाई के नीचे इकाई लिखो। पहले इकाई जोड़ो, फिर दहाई।'),
      d => {
        const [a, b] = [total(FRIENDS.Javed), total(FRIENDS.Zoha)];
        d.text([80, 60], fl('Javed'), { size: 14, at: 0.1 });
        d.text([80, 88], String(a), { size: 20, at: 0.1 });
        d.text([80, 130], fl('Zoha'), { size: 14, at: 0.3 });
        d.text([80, 158], String(b), { size: 20, at: 0.3 });
        column(d, a, '+', b, 190, 50, { at: 0.6, answer: true });
      },
      ['add', 'number'],
      numPick(cap('Zoha has 20 flowers and Akash 48. How many together?', 'जोहा के 20 फूल, आकाश के 48। कुल कितने?'), work(total(FRIENDS.Zoha), '+', total(FRIENDS.Akash)), [58, 28], cap('0 + 8 = 8 ones, 2 + 4 = 6 tens: 68.', '0 + 8 = 8 इकाई, 2 + 4 = 6 दहाई: 68।'), 2),
    ),
  ],
};

/** A ginladi row of 40 beads in groups of ten; returns each bead's centre (1-based). */
function beads(d: Draw, at: number): (i: number) => Pt {
  const pos = (i: number): Pt => [22 + (i - 1) * 6.6 + Math.floor((i - 1) / 10) * 4, 120];
  d.line([16, 120], [304, 120], { role: 'ink', stroke: 1.2, at, dur: 0.3 });
  for (let i = 1; i <= 40; i++) {
    d.circle(pos(i), 3, { role: 'ink', stroke: 1, fill: 'tint', fillOpacity: 1, at: at + 0.2, dur: 0.1 });
  }
  return pos;
}

const ginladiAdd: Lesson = {
  id: 'c2-maths-ch6-ginladi-add',
  section: SECTION.add,
  title: cap('Count ahead on the ginladi', 'गिनलड़ी पर आगे गिनो'),
  steps: [
    step(
      'count-ahead',
      cap(`Start at ${BEADS_AHEAD.start} and count ${BEADS_AHEAD.ahead} beads ahead. You reach ${work(BEADS_AHEAD.start, '+', BEADS_AHEAD.ahead)}.`, `${BEADS_AHEAD.start} से ${BEADS_AHEAD.ahead} मोती आगे गिनो। तुम ${work(BEADS_AHEAD.start, '+', BEADS_AHEAD.ahead)} पर पहुँचते हो।`),
      d => {
        const pos = beads(d, 0.1);
        const { start, ahead } = BEADS_AHEAD;
        const end = start + ahead;
        for (let i = 1; i <= start; i++) {
          d.circle(pos(i), 3, { role: 'primary', fill: 'primary', fillOpacity: 1, at: 0.6 + i * 0.02, dur: 0.05 });
        }
        for (let i = start + 1; i <= end; i++) {
          d.circle(pos(i), 3, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1.4 + (i - start) * 0.12, dur: 0.05 });
        }
        d.path([[pos(1)[0], 108], [pos(1)[0], 102], [pos(start)[0], 102], [pos(start)[0], 108]], { role: 'primary', stroke: 1.5, at: 1.2 });
        d.text([(pos(1)[0] + pos(start)[0]) / 2, 94], String(start), { size: 16, role: 'primary', at: 1.2 });
        d.path([[pos(start + 1)[0], 132], [pos(start + 1)[0], 138], [pos(end)[0], 138], [pos(end)[0], 132]], { role: 'accent', stroke: 1.5, at: 3 });
        d.text([(pos(start + 1)[0] + pos(end)[0]) / 2, 156], cap(`${ahead} more`, `${ahead} और`), { size: 14, role: 'accent', at: 3 });
        d.text([160, 206], sum(start, '+', ahead), { size: 22, at: 3.4 });
      },
      ['add', 'more'],
    ),
    step(
      'jump-tens',
      cap(`${JUMP_ADD.tens[0]} + ${JUMP_ADD.tens[1]}: jump ten, ten, ten, then ${JUMP_ADD.tens[1] % 10} more.`, `${JUMP_ADD.tens[0]} + ${JUMP_ADD.tens[1]}: दस, दस, दस की कूद, फिर ${JUMP_ADD.tens[1] % 10} और।`),
      d => {
        jumpLine(d, 50, 100, JUMP_ADD.tens[0], JUMP_ADD.tens[1], 0.1);
        d.text([160, 214], sum(JUMP_ADD.tens[0], '+', JUMP_ADD.tens[1]), { size: 20, at: 3.2 });
      },
      ['add', 'line'],
      numPick(cap('24 + 43 = ?', '24 + 43 = ?'), work(JUMP_ADD.check[0], '+', JUMP_ADD.check[1]), [57, 77], cap('24 → 34 → 44 → 54 → 64, then 3 more: 67.', '24 → 34 → 44 → 54 → 64, फिर 3 और: 67।'), 0),
    ),
  ],
};

const lineAdd: Lesson = {
  id: 'c2-maths-ch6-number-line-add',
  section: SECTION.add,
  title: cap('Add on the number line', 'संख्या रेखा पर जोड़ो'),
  steps: [
    step(
      'ten-then-ones',
      cap(`${LINE_ADD.first[0]} + ${LINE_ADD.first[1]}: jump 10, then ${LINE_ADD.first[1] % 10}. You land on ${work(LINE_ADD.first[0], '+', LINE_ADD.first[1])}.`, `${LINE_ADD.first[0]} + ${LINE_ADD.first[1]}: 10 की कूद, फिर ${LINE_ADD.first[1] % 10}। तुम ${work(LINE_ADD.first[0], '+', LINE_ADD.first[1])} पर पहुँचते हो।`),
      d => {
        jumpLine(d, 20, 40, LINE_ADD.first[0], LINE_ADD.first[1], 0.1);
        d.text([160, 214], sum(LINE_ADD.first[0], '+', LINE_ADD.first[1]), { size: 20, at: 2.4 });
      },
      ['add', 'line'],
    ),
    step(
      'missing',
      cap(`From ${LINE_ADD.missing.start} to ${LINE_ADD.missing.end}: jump 10 and ${(LINE_ADD.missing.end - LINE_ADD.missing.start) % 10}. So ${LINE_ADD.missing.start} + ${LINE_ADD.missing.end - LINE_ADD.missing.start} = ${LINE_ADD.missing.end}.`, `${LINE_ADD.missing.start} से ${LINE_ADD.missing.end} तक: 10 और ${(LINE_ADD.missing.end - LINE_ADD.missing.start) % 10} की कूद। ${LINE_ADD.missing.start} + ${LINE_ADD.missing.end - LINE_ADD.missing.start} = ${LINE_ADD.missing.end}।`),
      d => {
        const { start, end } = LINE_ADD.missing;
        jumpLine(d, 20, 40, start, end - start, 0.1);
        d.text([160, 214], `${start} + ? = ${end}`, { size: 20, at: 2.4 });
      },
      ['add', 'line'],
      numPick(cap('22 + ? = 38', '22 + ? = 38'), LINE_ADD.missing.end - LINE_ADD.missing.start, [6, 10], cap('10 and 6 more make 16.', '10 और 6 मिलकर 16।'), 2),
    ),
  ],
};

const blocksAdd: Lesson = {
  id: 'c2-maths-ch6-blocks-add',
  section: SECTION.add,
  title: cap('Add with blocks', 'ब्लॉक्स से जोड़ो'),
  steps: [
    step(
      'mahi-isha',
      cap(`Mahi has 2 tens 3 ones. Isha has 3 tens 8 ones. Together: 5 tens and 11 ones.`, 'माही के पास 2 दहाई 3 इकाई, ईशा के पास 3 दहाई 8 इकाई। मिलकर: 5 दहाई और 11 इकाई।'),
      d => {
        const m = asFlowers(BLOCKS.Mahi);
        const i = asFlowers(BLOCKS.Isha);
        d.text([60, 24], cap('Mahi', 'माही'), { size: 14, at: 0.1 });
        tensOnes(d, m.garlands, m.loose, 30, 150, 8, { at: 0.1 });
        d.text([150, 100], '+', { size: 24, at: 1 });
        d.text([240, 24], cap('Isha', 'ईशा'), { size: 14, at: 1 });
        tensOnes(d, i.garlands, i.loose, 190, 150, 8, { at: 1.1 });
        const s = addColumns(BLOCKS.Mahi, BLOCKS.Isha);
        d.text([160, 196], cap(`${m.garlands + i.garlands} tens, ${m.loose + i.loose} ones`, `${m.garlands + i.garlands} दहाई, ${m.loose + i.loose} इकाई`), { size: 16, at: 2.8 });
        d.text([160, 224], cap(`10 ones = 1 ten, so ${s.tens} tens ${s.ones} one = ${s.sum}`, `10 इकाई = 1 दहाई, तो ${s.tens} दहाई ${s.ones} इकाई = ${s.sum}`), { size: 14, role: 'primary', at: 3.4 });
      },
      ['add', 'group'],
    ),
    step(
      'carry',
      cap(`${BLOCKS.carry[0]} + ${BLOCKS.carry[1]}: 6 + 7 = 13 ones. Write 3, move 1 ten over. 3 + 4 + 1 = 8 tens.`, `${BLOCKS.carry[0]} + ${BLOCKS.carry[1]}: 6 + 7 = 13 इकाई। 3 लिखो, 1 दहाई आगे ले जाओ। 3 + 4 + 1 = 8 दहाई।`),
      d => {
        const [a, b] = BLOCKS.carry;
        const s = addColumns(a, b);
        const ones = (a % 10) + (b % 10);
        const r = tensOnes(d, Math.floor(a / 10) + Math.floor(b / 10), ones, 16, 200, 8, { at: 0.1, every: 0.12 });
        const x1 = r.right - 2 * 8 - 3;
        d.rect([x1 - 3, 200 - 5 * 8 - 4 * 2 - 3], [r.right + 3, 203], { role: 'accent', stroke: 2, dash: true, at: r.end + 0.2 });
        d.text([x1 + 9, 224], cap(`${s.carry * 10} ones = 1 ten`, `${s.carry * 10} इकाई = 1 दहाई`), { size: 12, role: 'accent', at: r.end + 0.2 });
        column(d, a, '+', b, 210, 40, { at: r.end + 0.5, answer: true, marks: true });
      },
      ['add', 'addition'],
      numPick(cap('36 + 47 = ?', '36 + 47 = ?'), work(BLOCKS.carry[0], '+', BLOCKS.carry[1]), [73, 713], cap('13 ones = 1 ten 3 ones. 3 + 4 + 1 = 8 tens: 83.', '13 इकाई = 1 दहाई 3 इकाई। 3 + 4 + 1 = 8 दहाई: 83।'), 1),
    ),
  ],
};

const addStories: Lesson = {
  id: 'c2-maths-ch6-add-stories',
  section: SECTION.add,
  title: cap('Adding stories', 'जोड़ की कहानियाँ'),
  steps: [
    step(
      'rahim',
      cap(`Rahim made ${ADD_STORIES.Rahim[0]} runs in one match and ${ADD_STORIES.Rahim[1]} in another: ${work(ADD_STORIES.Rahim[0], '+', ADD_STORIES.Rahim[1])} runs.`, `रहीम ने एक मैच में ${ADD_STORIES.Rahim[0]} रन और दूसरे में ${ADD_STORIES.Rahim[1]} रन बनाए: ${work(ADD_STORIES.Rahim[0], '+', ADD_STORIES.Rahim[1])} रन।`),
      d => {
        thing(d, 'ball', { at: [110, 70], size: 16, start: 0.1 });
        d.line([30, 170], [80, 110], { role: 'ink', stroke: 8, at: 0.3 });
        d.line([30, 170], [20, 182], { role: 'ink', stroke: 4, at: 0.3 });
        d.text([70, 210], cap(`${ADD_STORIES.Rahim[0]} runs + ${ADD_STORIES.Rahim[1]} runs`, `${ADD_STORIES.Rahim[0]} रन + ${ADD_STORIES.Rahim[1]} रन`), { size: 13, at: 0.4 });
        column(d, ADD_STORIES.Rahim[0], '+', ADD_STORIES.Rahim[1], 190, 40, { at: 0.6, answer: true, marks: true });
      },
      ['cricket', 'add'],
    ),
    step(
      'pencils',
      cap(`Simarpreet had ${ADD_STORIES.Simarpreet[0]} colour pencils. Her mother gave her ${ADD_STORIES.Simarpreet[1]} more.`, `सिमरप्रीत के पास ${ADD_STORIES.Simarpreet[0]} रंगीन पेंसिल थीं। माँ ने ${ADD_STORIES.Simarpreet[1]} और दीं।`),
      d => {
        [0, 1, 2].forEach(i => thing(d, 'pencil', { at: [80, 60 + i * 40], size: 30, start: 0.1 + i * 0.1 }));
        column(d, ADD_STORIES.Simarpreet[0], '+', ADD_STORIES.Simarpreet[1], 190, 40, { at: 0.6 });
      },
      ['colour', 'add', 'more'],
      numPick(cap('12 + 36 = ? pencils', '12 + 36 = ? पेंसिल'), work(ADD_STORIES.Simarpreet[0], '+', ADD_STORIES.Simarpreet[1]), [38, 46], cap('2 + 6 = 8 ones, 1 + 3 = 4 tens: 48.', '2 + 6 = 8 इकाई, 1 + 3 = 4 दहाई: 48।'), 2),
    ),
    step(
      'fair',
      cap(`Sarika spent ₹${ADD_STORIES.fair.Sarika} at the fair and Manish ₹${ADD_STORIES.fair.Manish}. Together: ₹${work(ADD_STORIES.fair.Sarika, '+', ADD_STORIES.fair.Manish)}.`, `सारिका ने मेले में ₹${ADD_STORIES.fair.Sarika} और मनीष ने ₹${ADD_STORIES.fair.Manish} खर्च किए। कुल: ₹${work(ADD_STORIES.fair.Sarika, '+', ADD_STORIES.fair.Manish)}।`),
      d => {
        d.text([70, 70], cap(`Sarika ₹${ADD_STORIES.fair.Sarika}`, `सारिका ₹${ADD_STORIES.fair.Sarika}`), { size: 16, at: 0.1 });
        d.text([70, 120], cap(`Manish ₹${ADD_STORIES.fair.Manish}`, `मनीष ₹${ADD_STORIES.fair.Manish}`), { size: 16, at: 0.3 });
        column(d, ADD_STORIES.fair.Sarika, '+', ADD_STORIES.fair.Manish, 190, 40, { at: 0.6, answer: true, marks: true });
      },
      ['fair', 'add'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Taking away.

const diyas: Lesson = {
  id: 'c2-maths-ch6-diyas',
  section: SECTION.sub,
  title: cap('Counting diyas', 'दीये गिनो'),
  steps: [
    step(
      'made-sold',
      cap(`${DIYAS.made} diyas were made and ${DIYAS.sold} sold. Take away ${DIYAS.sold} from ${DIYAS.made}: ${work(DIYAS.made, '−', DIYAS.sold)} are left.`, `${DIYAS.made} दीये बने, ${DIYAS.sold} बिक गए। ${DIYAS.made} में से ${DIYAS.sold} घटाओ: ${work(DIYAS.made, '−', DIYAS.sold)} बचे।`),
      d => {
        const left = work(DIYAS.made, '−', DIYAS.sold);
        diyaRows(d, DIYAS.made, left, 40, 30, 0.1, 2.2);
        d.text([280, 90], String(DIYAS.made), { size: 20, at: 1.4, hideAt: 2.2 });
        d.text([160, 214], sum(DIYAS.made, '−', DIYAS.sold), { size: 22, role: 'primary', at: 3.2 });
      },
      ['festival', 'subtract'],
    ),
    step(
      'morning-evening',
      cap(`${DIYAS.morning} diyas in the morning. ${DIYAS.soldByEvening} are sold by evening.`, `सुबह ${DIYAS.morning} दीये थे। शाम तक ${DIYAS.soldByEvening} बिक गए।`),
      d => {
        diyaRows(d, DIYAS.morning, work(DIYAS.morning, '−', DIYAS.soldByEvening), 40, 50, 0.1, 1.6);
        d.text([160, 160], `${DIYAS.morning} − ${DIYAS.soldByEvening} = ?`, { size: 22, at: 2.4 });
      },
      ['festival', 'subtract', 'evening'],
      numPick(cap('How many diyas are left?', 'कितने दीये बचे?'), work(DIYAS.morning, '−', DIYAS.soldByEvening), [44, 22], cap('3 tens 2 ones take away 1 ten 2 ones: 2 tens.', '3 दहाई 2 इकाई में से 1 दहाई 2 इकाई: 2 दहाई।'), 0),
    ),
  ],
};

/** A row of dots; those from index `keep` on are taken away at `goneAt`. */
function dots(d: Draw, n: number, keep: number, x0: number, y: number, at: number, goneAt: number): void {
  for (let i = 0; i < n; i++) {
    d.circle([x0 + (i % 11) * 11, y + Math.floor(i / 11) * 11], 4, { role: 'primary', fill: 'primary', fillOpacity: 0.7, at: at + i * 0.02, dur: 0.05, hideAt: i >= keep ? goneAt + (i - keep) * 0.02 : undefined });
  }
}

const lineSub: Lesson = {
  id: 'c2-maths-ch6-number-line-sub',
  section: SECTION.sub,
  title: cap('Take away on the number line', 'संख्या रेखा पर घटाओ'),
  steps: [
    step(
      'back',
      cap(`${LINE_SUB.first[0]} − ${LINE_SUB.first[1]}: jump back 10, then ${LINE_SUB.first[1] % 10} more. You land on ${work(LINE_SUB.first[0], '−', LINE_SUB.first[1])}.`, `${LINE_SUB.first[0]} − ${LINE_SUB.first[1]}: 10 पीछे, फिर ${LINE_SUB.first[1] % 10} और पीछे। तुम ${work(LINE_SUB.first[0], '−', LINE_SUB.first[1])} पर पहुँचते हो।`),
      d => {
        jumpLine(d, 0, 20, LINE_SUB.first[0], -LINE_SUB.first[1], 0.1);
        d.text([160, 214], sum(LINE_SUB.first[0], '−', LINE_SUB.first[1]), { size: 20, at: 2.4 });
      },
      ['subtract', 'line'],
      numPick(cap('39 − 28 = ?', '39 − 28 = ?'), work(LINE_SUB.check[0], '−', LINE_SUB.check[1]), [21, 17], cap('Back 10 to 29, back 10 to 19, back 8 to 11.', '10 पीछे 29, 10 पीछे 19, 8 पीछे 11।'), 1),
    ),
    step(
      'all-none',
      cap(`Take away all ${LINE_SUB.all}: 0 left. Take away 0 from ${LINE_SUB.none}: still ${LINE_SUB.none}.`, `सारे ${LINE_SUB.all} घटाओ: 0 बचा। ${LINE_SUB.none} में से 0 घटाओ: ${LINE_SUB.none} ही।`),
      d => {
        dots(d, LINE_SUB.all, work(LINE_SUB.all, '−', LINE_SUB.all), 30, 60, 0.1, 1.2);
        d.text([85, 160], sum(LINE_SUB.all, '−', LINE_SUB.all), { size: 18, role: 'primary', at: 2 });
        dots(d, LINE_SUB.none, work(LINE_SUB.none, '−', 0), 190, 60, 0.5, 9);
        d.text([245, 160], sum(LINE_SUB.none, '−', 0), { size: 18, role: 'primary', at: 2.3 });
      },
      ['subtract', 'number'],
    ),
  ],
};

const blocksSub: Lesson = {
  id: 'c2-maths-ch6-blocks-sub',
  section: SECTION.sub,
  title: cap('Take away with blocks', 'ब्लॉक्स से घटाओ'),
  steps: [
    step(
      'give',
      cap(`I have ${BLOCKS_SUB.give[0]} blocks and give away ${BLOCKS_SUB.give[1]}: 1 ten and 2 ones go. ${work(BLOCKS_SUB.give[0], '−', BLOCKS_SUB.give[1])} are left.`, `मेरे पास ${BLOCKS_SUB.give[0]} ब्लॉक्स हैं, ${BLOCKS_SUB.give[1]} दे दिए: 1 दहाई और 2 इकाई गए। ${work(BLOCKS_SUB.give[0], '−', BLOCKS_SUB.give[1])} बचे।`),
      d => {
        const [a, b] = BLOCKS_SUB.give;
        const s = subColumns(a, b);
        tensOnes(d, s.tens, s.ones, 30, 170, 9, { at: 0.1 });
        const gone = asFlowers(b);
        for (let i = 0; i < gone.garlands; i++) {
          d.rect([130 + i * 13, 80], [139 + i * 13, 170], { role: 'accent', stroke: 2, dash: true, at: 0.1, hideAt: 1.6 });
        }
        for (let j = 0; j < gone.loose; j++) {
          d.rect([150, 161 - j * 11], [159, 170 - j * 11], { role: 'accent', stroke: 2, dash: true, at: 0.1, hideAt: 1.7 });
        }
        column(d, a, '−', b, 200, 40, { at: 1.8, answer: true });
      },
      ['subtract', 'group'],
    ),
    step(
      'columns',
      cap('Take ones from ones, then tens from tens.', 'इकाई में से इकाई घटाओ, फिर दहाई में से दहाई।'),
      d => column(d, BLOCKS_SUB.check[0], '−', BLOCKS_SUB.check[1], 120, 40, { at: 0.1 }),
      ['subtract', 'subtraction'],
      numPick(cap('37 − 24 = ?', '37 − 24 = ?'), work(BLOCKS_SUB.check[0], '−', BLOCKS_SUB.check[1]), [11, 23], cap('7 − 4 = 3 ones, 3 − 2 = 1 ten: 13.', '7 − 4 = 3 इकाई, 3 − 2 = 1 दहाई: 13।'), 2),
    ),
  ],
};

const openGarland: Lesson = {
  id: 'c2-maths-ch6-open-garland',
  section: SECTION.sub,
  title: cap('Open a garland', 'एक माला खोलो'),
  steps: [
    step(
      'too-few',
      cap(`Jyoti has ${JYOTI.has}: 4 garlands, 6 flowers. She must give ${JYOTI.gives}, but 6 flowers are too few to give 8.`, `ज्योति के पास ${JYOTI.has} हैं: 4 मालाएँ, 6 फूल। उसे ${JYOTI.gives} देने हैं, पर 8 देने के लिए 6 फूल कम हैं।`),
      d => {
        drawBunch(d, asFlowers(JYOTI.has), bunch(30, 50, 110), 0.1);
        d.text([110, 150], cap('6 < 8', '6 < 8'), { size: 20, role: 'accent', at: 1.8 });
        column(d, JYOTI.has, '−', JYOTI.gives, 210, 40, { at: 1.2 });
      },
      ['garland', 'subtract'],
    ),
    step(
      'open',
      cap('Open one garland: 3 garlands and 16 flowers. 16 − 8 = 8 and 3 − 1 = 2: 28 are left.', 'एक माला खोलो: 3 मालाएँ और 16 फूल। 16 − 8 = 8 और 3 − 1 = 2: 28 बचे।'),
      d => {
        const s = subColumns(JYOTI.has, JYOTI.gives);
        const b = bunch(20, 40, 90);
        for (let i = 0; i < s.topTens; i++) {
          const [p, q] = b.garland(i);
          garland10(d, p, q, 0.1);
        }
        const [p, q] = b.garland(s.topTens);
        garland10(d, p, q, 0.1, { hideAt: 0.9, role: 'accent' });
        for (let j = 0; j < s.topOnes; j++) {
          bloom(d, b.loose(j), 4, j < JYOTI.has % GARLAND ? 0.2 : 0.9 + j * 0.04);
        }
        d.text([90, 180], cap(`${s.topTens} garlands, ${s.topOnes} flowers`, `${s.topTens} मालाएँ, ${s.topOnes} फूल`), { size: 14, role: 'accent', at: 1.6 });
        column(d, JYOTI.has, '−', JYOTI.gives, 210, 40, { at: 1.8, answer: true, marks: true });
      },
      ['garland', 'subtract'],
    ),
    step(
      'again',
      cap(`Jyoti has ${JYOTI.then[0]} and gives ${JYOTI.then[1]}. 4 is less than 8, so open a garland again.`, `ज्योति के पास ${JYOTI.then[0]} हैं, वह ${JYOTI.then[1]} देती है। 4 तो 8 से कम है, फिर एक माला खोलो।`),
      d => column(d, JYOTI.then[0], '−', JYOTI.then[1], 120, 40, { at: 0.1, marks: true }),
      ['garland', 'subtraction'],
      numPick(cap('54 − 28 = ?', '54 − 28 = ?'), work(JYOTI.then[0], '−', JYOTI.then[1]), [34, 36], cap('14 − 8 = 6 ones, 4 − 2 = 2 tens: 26.', '14 − 8 = 6 इकाई, 4 − 2 = 2 दहाई: 26।'), 1),
    ),
  ],
};

function skipCells(d: Draw, done: number): void {
  for (let i = 0; i < SKIPS.goal; i++) {
    const x = 40 + (i % 10) * 24;
    const y = 50 + Math.floor(i / 10) * 30;
    const isDone = i < done;
    d.rect([x, y], [x + 20, y + 24], { role: isDone ? 'primary' : 'accent', stroke: 1.8, dash: !isDone, fill: isDone ? 'primary' : undefined, fillOpacity: isDone ? 0.25 : undefined, at: isDone ? 0.1 + i * 0.04 : 1.2 + (i - done) * 0.25 });
    if (!isDone) {
      d.text([x + 10, y + 17], String(i - done + 1), { size: 12, role: 'accent', at: 1.3 + (i - done) * 0.25 });
    }
  }
}

const skipRope: Lesson = {
  id: 'c2-maths-ch6-skip-rope',
  section: SECTION.sub,
  title: cap('Skip the rope', 'रस्सी कूद'),
  steps: [
    step(
      'aman',
      cap(`Aman must skip ${SKIPS.goal} times. He skipped ${SKIPS.Aman}. ${SKIPS.goal} − ${SKIPS.Aman} = ${SKIPS.goal - SKIPS.Aman} more, because ${SKIPS.Aman} + ${SKIPS.goal - SKIPS.Aman} = ${SKIPS.goal}.`, `अमन को ${SKIPS.goal} बार कूदना है। वह ${SKIPS.Aman} बार कूदा। ${SKIPS.goal} − ${SKIPS.Aman} = ${SKIPS.goal - SKIPS.Aman} और, क्योंकि ${SKIPS.Aman} + ${SKIPS.goal - SKIPS.Aman} = ${SKIPS.goal}।`),
      d => {
        skipCells(d, SKIPS.Aman);
        d.text([160, 160], sum(SKIPS.goal, '−', SKIPS.Aman), { size: 20, at: 3 });
        d.text([160, 196], `${SKIPS.Aman} + ${SKIPS.goal - SKIPS.Aman} = ${SKIPS.goal}`, { size: 20, role: 'primary', at: 3.3 });
      },
      ['game', 'subtract'],
    ),
    step(
      'avni',
      cap(`Avni skipped ${SKIPS.Avni} times. How many more to reach ${SKIPS.goal}?`, `अवनि ${SKIPS.Avni} बार कूदी। ${SKIPS.goal} पूरे करने के लिए कितनी और?`),
      d => {
        skipCells(d, SKIPS.Avni);
        d.text([160, 170], `${SKIPS.Avni} + ? = ${SKIPS.goal}`, { size: 20, at: 3.4 });
      },
      ['game', 'subtract'],
      numPick(cap('20 − 12 = ?', '20 − 12 = ?'), SKIPS.goal - SKIPS.Avni, [12, 6], cap('12 and 8 more make 20.', '12 और 8 मिलकर 20।'), 0),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Facts and checking.

function familyTriangle(d: Draw, a: number, b: number, at: number): void {
  const c = a + b;
  const top: Pt = [70, 60];
  const l: Pt = [30, 160];
  const r: Pt = [110, 160];
  d.poly([top, l, r], { role: 'grid', stroke: 2, at, dur: 0.3 });
  [
    [top, c],
    [l, a],
    [r, b],
  ].forEach(([p, n], i) => {
    d.circle(p as Pt, 20, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at: at + 0.2 + i * 0.1 });
    d.text([(p as Pt)[0], (p as Pt)[1] + 6], String(n), { size: 16, role: i === 0 ? 'primary' : 'ink', at: at + 0.3 + i * 0.1 });
  });
  factFamily(a, b).forEach(([x, op, y, z], i) => d.text([230, 60 + i * 34], `${x} ${op} ${y} = ${z}`, { size: 18, role: op === '+' ? 'primary' : 'accent', at: at + 0.8 + i * 0.4 }));
}

const facts: Lesson = {
  id: 'c2-maths-ch6-fact-family',
  section: SECTION.facts,
  title: cap('A fact family', 'तथ्य परिवार'),
  steps: [
    step(
      'twenty-thirty',
      cap('20, 30 and 50 make a family: two adding facts and two taking-away facts.', '20, 30 और 50 एक परिवार हैं: जोड़ के दो तथ्य और घटाने के दो तथ्य।'),
      d => familyTriangle(d, FACT_FAMILIES[0]?.[0] ?? 20, FACT_FAMILIES[0]?.[1] ?? 30, 0.1),
      ['add', 'subtract', 'equal'],
    ),
    step(
      'ten-twenty',
      cap('10, 20 and 30 make another family.', '10, 20 और 30 भी एक परिवार है।'),
      d => familyTriangle(d, FACT_FAMILIES[1]?.[0] ?? 10, FACT_FAMILIES[1]?.[1] ?? 20, 0.1),
      ['add', 'subtract'],
      numPick(cap('30 − 20 = ?', '30 − 20 = ?'), work(30, '−', 20), [20, 50], cap('10 + 20 = 30, so 30 − 20 = 10.', '10 + 20 = 30, तो 30 − 20 = 10।'), 2),
    ),
  ],
};

/** A purse with its money written on it. */
function purse(d: Draw, c: Pt, amount: number, at: number): void {
  d.rect([c[0] - 40, c[1] - 24], [c[0] + 40, c[1] + 28], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at, dur: 0.3 });
  d.path(
    Array.from({ length: 9 }, (_, i) => [c[0] - 16 + i * 4, c[1] - 24 - 10 * Math.sin((Math.PI * i) / 8)] as Pt),
    { role: 'ink', stroke: 2, at, dur: 0.2 },
  );
  d.text([c[0], c[1] + 10], `₹${amount}`, { size: 20, at: at + 0.2 });
}

function wrongAnswer(d: Draw, x: number, y: number, wrote: number, right: number, at: number): void {
  d.text([x, y], String(wrote), { size: 20, at });
  d.line([x - 22, y - 4], [x + 22, y - 12], { role: 'accent', stroke: 2.5, at: at + 0.4 });
  d.text([x, y + 32], String(right), { size: 22, role: 'primary', at: at + 0.8 });
}

const check: Lesson = {
  id: 'c2-maths-ch6-check-answers',
  section: SECTION.facts,
  title: cap('Spend and check', 'खर्च करो और जाँचो'),
  steps: [
    step(
      'gift',
      cap(`Hania and Mansi have ₹${GIFT.purse}. Wrapper ₹${GIFT.wrapper}, ribbons ₹${GIFT.ribbons}: they spend ₹${work(GIFT.wrapper, '+', GIFT.ribbons)}.`, `हनिया और मानसी के पास ₹${GIFT.purse} हैं। रैपर ₹${GIFT.wrapper}, रिबन ₹${GIFT.ribbons}: वे ₹${work(GIFT.wrapper, '+', GIFT.ribbons)} खर्च करती हैं।`),
      d => {
        purse(d, [60, 70], GIFT.purse, 0.1);
        d.rect([24, 140], [96, 196], { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at: 0.5 });
        d.line([60, 140], [60, 196], { role: 'accent', stroke: 4, at: 0.7 });
        d.line([24, 168], [96, 168], { role: 'accent', stroke: 4, at: 0.7 });
        d.text([60, 222], `₹${GIFT.wrapper} + ₹${GIFT.ribbons}`, { size: 14, at: 0.9 });
        column(d, GIFT.wrapper, '+', GIFT.ribbons, 130, 40, { at: 1.2, answer: true, marks: true });
        column(d, GIFT.purse, '−', work(GIFT.wrapper, '+', GIFT.ribbons), 226, 40, { at: 3 });
      },
      ['price', 'add', 'subtract'],
      numPick(cap('₹78 − ₹61: how much money is left?', '₹78 − ₹61: कितने पैसे बचे?'), work(GIFT.purse, '−', work(GIFT.wrapper, '+', GIFT.ribbons)), [27, 61], cap('8 − 1 = 7 ones, 7 − 6 = 1 ten: ₹17.', '8 − 1 = 7 इकाई, 7 − 6 = 1 दहाई: ₹17।'), 0, n => `₹${n}`),
    ),
    step(
      'daljeet-add',
      cap('Daljeet wrote 25 + 36 = 511. But 11 ones is 1 ten and 1 one: move the ten over. 61.', 'दलजीत ने 25 + 36 = 511 लिखा। पर 11 इकाई = 1 दहाई 1 इकाई: दहाई आगे ले जाओ। 61।'),
      d => {
        const q = DALJEET[0];
        column(d, q.a, q.op, q.b, 60, 40, { at: 0.1, marks: true });
        wrongAnswer(d, 230, 110, q.wrote, work(q.a, q.op, q.b), 1);
      },
      ['add', 'addition'],
    ),
    step(
      'daljeet-sub',
      cap('Daljeet wrote 35 − 17 = 22. But 5 ones cannot give 7: open a ten. 15 − 7 = 8, 2 − 1 = 1.', 'दलजीत ने 35 − 17 = 22 लिखा। पर 5 इकाई में से 7 नहीं घटते: एक दहाई खोलो। 15 − 7 = 8, 2 − 1 = 1।'),
      d => {
        const q = DALJEET[2];
        column(d, q.a, q.op, q.b, 60, 40, { at: 0.1, marks: true });
        wrongAnswer(d, 230, 110, q.wrote, work(q.a, q.op, q.b), 1.2);
      },
      ['subtract', 'subtraction'],
      numPick(cap('35 − 17 = ?', '35 − 17 = ?'), work(35, '−', 17), [22, 28], cap('Open a ten: 15 − 7 = 8 ones, 2 − 1 = 1 ten: 18.', 'एक दहाई खोलो: 15 − 7 = 8 इकाई, 2 − 1 = 1 दहाई: 18।'), 1),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 2,
  subject: 'maths',
  number: 6,
  topicId: 'class2.maths.6',
  title: chapterTitle(2, 'maths', 6),
  sections: [
    { id: SECTION.add, title: cap('Adding', 'जोड़ना'), ref: '6' },
    { id: SECTION.sub, title: cap('Taking away', 'घटाना'), ref: '6' },
    { id: SECTION.facts, title: cap('Facts and checking', 'तथ्य और जाँच'), ref: '6' },
  ],
  lessons: [garlands, ginladiAdd, lineAdd, blocksAdd, addStories, diyas, lineSub, blocksSub, openGarland, skipRope, facts, check],
};
