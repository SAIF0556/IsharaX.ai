/**
 * Pictures for Class 1 Maths chapter 3, Mango Treat (numbers 1 to 9): one more joins, fingers and dots, more,
 * less and the same, numerals, order and missing numbers. Shared by the lessons and the quiz pictures; every count
 * is a constant here, so the picture and the words agree. Our own drawings, after the book's situations.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, animal, thing } from '@/lineart/gen/figures';
import {
  APPLE,
  BANANA,
  bi,
  BIRD,
  CHILD_FACE,
  CRAYON,
  CUP,
  dots,
  hand,
  LOTUS,
  MANGO,
  PAPER,
  PENCIL,
  ringAround,
  spotAt,
  SPOON,
  SQUIRREL,
  STAR,
  type Box,
  type Glyph,
} from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

/** The squirrel and the 8 birds that join it, one at a time: 9 eat the mango in the end. */
export const MANGO_EATERS = 9;

const MANGO_AT: Pt = [160, 110];
/** Where eater `i` sits (0 = the squirrel, on the left; then birds round the mango). */
export function eaterAt(i: number): Pt {
  if (i === 0) {
    return [60, 112];
  }
  const a = ((-140 + 40 * (i - 1)) * Math.PI) / 180;
  return [MANGO_AT[0] + 104 * Math.cos(a), MANGO_AT[1] + 72 * Math.sin(a)];
}

/**
 * The mango and its eaters. The first `before` eaters are there at once; the rest join one at a time, each with
 * its number.
 */
export function mangoPicture(d: Draw, eaters: number, o: { before?: number; numbers?: boolean } = {}): void {
  glyph(d, MANGO, { at: MANGO_AT, size: 26 });
  const before = Math.min(o.before ?? eaters - 1, eaters);
  const t0 = d.t + 0.4;
  for (let i = 0; i < eaters; i += 1) {
    const at = eaterAt(i);
    const t = i < before ? t0 : t0 + 0.5 + 0.7 * (i - before);
    if (i === 0) {
      glyph(d, SQUIRREL, { at, size: 24, start: t, dur: 0.3 });
    } else {
      glyph(d, BIRD, { at, size: 17, start: t, dur: 0.3, facing: at[0] > MANGO_AT[0] ? 'left' : 'right' });
    }
    if (o.numbers) {
      const lx = MANGO_AT[0] + 0.58 * (at[0] - MANGO_AT[0]);
      const ly = MANGO_AT[1] + 0.58 * (at[1] - MANGO_AT[1]) + 6;
      d.text([lx, ly], String(i + 1), { size: 16, role: 'primary', at: t + 0.3 });
    }
  }
  d.at(t0 + 0.5 + 0.7 * Math.max(0, eaters - before) + 0.4);
}

/** Numbers 1 to 9 in a row with "+1" hops between them; `ring` circles one number. */
export function oneMoreStrip(d: Draw, o: { from?: number; ring?: number } = {}): void {
  const x = (n: number) => 32 + 32 * (n - 1);
  for (let n = 1; n <= 9; n += 1) {
    d.circle([x(n), 130], 13, { role: 'ink', stroke: 2, at: d.t + 0.1 * n, dur: 0.2 });
    d.text([x(n), 136], String(n), { size: 16, at: d.t + 0.1 * n });
  }
  d.after(1.1);
  for (let n = 1; n < 9; n += 1) {
    const a = x(n);
    const b = x(n + 1);
    d.path(
      Array.from({ length: 9 }, (_, i) => [a + ((b - a) * i) / 8, 112 - 14 * Math.sin((Math.PI * i) / 8)] as Pt),
      { role: 'accent', stroke: 2, at: d.t + 0.25 * (n - 1), dur: 0.25 },
    );
  }
  d.text([x(1) + 16, 88], '+1', { size: 13, role: 'accent', at: d.t });
  d.after(2.2);
  if (o.ring !== undefined) {
    ringAround(d, [x(o.ring), 130], 18);
    d.after(0.4);
    ringAround(d, [x(o.ring + 1), 130], 18, { role: 'primary' });
    d.after(0.6);
  }
}

// ---------------------------------------------------------------------------------------------------
// Fingers and dots.

/** `n` birds on the left and a hand with `n` fingers up on the right, joined by a line. */
export function birdsFingersPicture(d: Draw, n: number): void {
  const box: Box = { x: 24, y: 40, w: 120, h: 130 };
  for (let i = 0; i < n; i += 1) {
    glyph(d, BIRD, { at: spotAt(i, n, box, 2), size: 15, start: d.t + 0.2 * i, dur: 0.3 });
  }
  d.after(0.2 * n + 0.4);
  glyph(d, hand(n), { at: [240, 104], size: 56 });
  d.after(0.6);
  d.line([150, 104], [180, 104], { role: 'accent', stroke: 2.5, dash: true });
  d.text([160, 214], String(n), { size: 26, role: 'primary', at: d.t + 0.3 });
  d.after(0.8);
}

/** A hand with `n` fingers up and a card with `n` dots. */
export function fingersDotsPicture(d: Draw, n: number): void {
  glyph(d, hand(n), { at: [96, 104], size: 56 });
  d.after(0.5);
  glyph(d, dots(n), { at: [234, 104], size: 46 });
  d.after(0.5);
  d.line([150, 104], [182, 104], { role: 'accent', stroke: 2.5, dash: true });
  d.text([160, 214], String(n), { size: 26, role: 'primary', at: d.t + 0.3 });
  d.after(0.8);
}

/** The same number two ways: one hand with `n` fingers, and two hands with `a` and `n - a`. */
export function twoWaysPicture(d: Draw, n: number, a: number): void {
  glyph(d, hand(n), { at: [70, 100], size: 46 });
  d.text([70, 196], String(n), { size: 20, role: 'primary', at: d.t + 0.3 });
  d.after(0.7);
  d.line([132, 40], [132, 200], { role: 'grid', stroke: 2 });
  glyph(d, hand(a), { at: [190, 100], size: 40, start: d.t });
  glyph(d, hand(n - a), { at: [270, 100], size: 40, start: d.t + 0.4 });
  d.after(0.8);
  d.text([230, 196], `${a} + ${n - a} = ${n}`, { size: 20, role: 'primary' });
  d.after(0.6);
}

// ---------------------------------------------------------------------------------------------------
// More, less, the same: the drawing day (Ekta Diwas). Our own numbers.

export const DRAWING_DAY = { children: 4, papers: 5, crayons: 3, pencils: 4 } as const;

const ITEM_GLYPH: Record<'papers' | 'crayons' | 'pencils', Glyph> = { papers: PAPER, crayons: CRAYON, pencils: PENCIL };

/** Children in a row on top, things in a row below, one line from each child to one thing. Leftovers are ringed. */
export function sharePicture(d: Draw, kind: 'papers' | 'crayons' | 'pencils'): void {
  const kids = DRAWING_DAY.children;
  const items = DRAWING_DAY[kind];
  const xs = (n: number, i: number) => 160 + 56 * (i - (n - 1) / 2);
  for (let i = 0; i < kids; i += 1) {
    glyph(d, CHILD_FACE, { at: [xs(kids, i), 56], size: 20, start: d.t + 0.15 * i, dur: 0.3 });
  }
  d.after(0.15 * kids + 0.3);
  for (let i = 0; i < items; i += 1) {
    glyph(d, ITEM_GLYPH[kind], { at: [xs(items, i), 156], size: kind === 'papers' ? 20 : 22, rotate: kind === 'papers' ? 0 : -60, start: d.t + 0.15 * i, dur: 0.3 });
  }
  d.after(0.15 * items + 0.4);
  const pairs = Math.min(kids, items);
  for (let i = 0; i < pairs; i += 1) {
    d.line([xs(kids, i), 80], [xs(items, i), 130], { role: 'primary', stroke: 2, at: d.t + 0.3 * i, dur: 0.3 });
  }
  d.after(0.3 * pairs + 0.4);
  if (items > kids) {
    ringAround(d, [xs(items, items - 1), 156], 26);
  } else if (kids > items) {
    ringAround(d, [xs(kids, kids - 1), 56], 26);
  }
  const word = items > kids ? bi('more', 'अधिक') : items < kids ? bi('less', 'कम') : bi('same', 'बराबर');
  d.text([160, 214], word, { size: 22, role: 'accent', at: d.t + 0.4 });
  d.after(0.9);
}

// ---------------------------------------------------------------------------------------------------
// Numerals.

/** Numerals 1 to 9, each over its dot card. */
export function numeralsPicture(d: Draw): void {
  for (let n = 1; n <= 9; n += 1) {
    const row = n <= 5 ? 0 : 1;
    const col = row === 0 ? n - 1 : n - 6;
    const x = row === 0 ? 40 + 60 * col : 70 + 60 * col;
    const y = row === 0 ? 34 : 128;
    d.text([x, y + 16], String(n), { size: 22, role: 'primary', at: d.t + 0.3 * (n - 1) });
    glyph(d, dots(n), { at: [x, y + 46], size: 18, start: d.t + 0.3 * (n - 1) + 0.1, dur: 0.3 });
  }
  d.after(3.2);
}

/** The Saptarshi (Big Dipper): its 7 stars, counted one by one. */
export const SAPTARSHI: readonly Pt[] = [
  [40, 70],
  [92, 62],
  [138, 82],
  [180, 108],
  [190, 160],
  [264, 170],
  [272, 112],
];

export function saptarshiPicture(d: Draw, o: { numbers?: boolean } = {}): void {
  d.path([...SAPTARSHI, [180, 108]], { role: 'grid', stroke: 1.5, dash: true, dur: 1 });
  SAPTARSHI.forEach((p, i) => {
    glyph(d, STAR, { at: p, size: 11, start: d.t + 0.2 * i, dur: 0.3 });
    if (o.numbers) {
      d.text([p[0], p[1] - 16], String(i + 1), { size: 14, role: 'primary', at: d.t + 1.6 + 0.4 * i });
    }
  });
  d.after(o.numbers ? 4.6 : 1.8);
}

/** The book's count-and-match rows: lotus flowers, elephants and houses, each with its number. */
export const COUNT_MATCH = { lotus: 7, elephant: 5, house: 3 } as const;

export function countMatchPicture(d: Draw, o: { numbers?: boolean } = {}): void {
  const rows: { n: number; draw: (at: Pt, t: number) => void }[] = [
    { n: COUNT_MATCH.lotus, draw: (at, t) => glyph(d, LOTUS, { at, size: 13, start: t, dur: 0.3 }) },
    { n: COUNT_MATCH.elephant, draw: (at, t) => animal(d, 'elephant', { at: [at[0], at[1] + 15], scale: 0.6, start: t, dur: 0.3 }) },
    { n: COUNT_MATCH.house, draw: (at, t) => thing(d, 'house', { at, size: 15, start: t, dur: 0.3 }) },
  ];
  rows.forEach((r, j) => {
    const y = 50 + 62 * j;
    d.rect([22, y - 26], [250, y + 26], { role: 'grid', stroke: 1.5, at: d.t });
    const gap = Math.min(44, 210 / Math.max(1, r.n - 1));
    for (let i = 0; i < r.n; i += 1) {
      r.draw([136 + gap * (i - (r.n - 1) / 2), y], d.t + 0.12 * i);
    }
    d.after(0.12 * r.n + 0.3);
    if (o.numbers) {
      d.rect([258, y - 22], [298, y + 22], { role: 'primary', stroke: 2 });
      d.text([278, y + 9], String(r.n), { size: 24, role: 'primary', at: d.t + 0.2 });
      d.after(0.5);
    }
  });
}

// ---------------------------------------------------------------------------------------------------
// Order and missing numbers.

/** Number stones in a row; a gap (null) shows "?" and, with `reveal`, its number appears later. */
export function stonesPicture(d: Draw, row: readonly (number | null)[], answers: readonly number[], o: { reveal?: boolean } = {}): void {
  const gap = Math.min(56, 260 / row.length);
  const x0 = 160 - (gap * (row.length - 1)) / 2;
  let k = 0;
  row.forEach((v, i) => {
    const c: Pt = [x0 + gap * i, 112];
    d.poly(
      Array.from({ length: 16 }, (_, j) => [c[0] + 23 * Math.cos((Math.PI * 2 * j) / 16), c[1] + 15 * Math.sin((Math.PI * 2 * j) / 16)] as Pt),
      { role: 'ink', stroke: 2.5, fill: v === null ? 'accent' : 'tint', fillOpacity: v === null ? 0.3 : 0.6, at: d.t + 0.15 * i, dur: 0.3 },
    );
    if (v !== null) {
      d.text([c[0], c[1] + 7], String(v), { size: 20, at: d.t + 0.15 * i + 0.2 });
    } else {
      const answer = answers[k];
      k += 1;
      d.text([c[0], c[1] + 7], '?', { size: 20, role: 'accent', at: d.t + 0.15 * i + 0.2, hideAt: o.reveal ? d.t + 1.6 + 0.6 * k : undefined });
      if (o.reveal && answer !== undefined) {
        d.text([c[0], c[1] + 7], String(answer), { size: 20, role: 'primary', at: d.t + 1.6 + 0.6 * k });
      }
    }
  });
  d.after(o.reveal ? 1.8 + 0.6 * k : 1.2);
}

/** The book's missing-number rows (from the cat that walked over the cards) and their answers. */
export const MISSING_ROWS: readonly { row: readonly (number | null)[]; answers: readonly number[] }[] = [
  { row: [null, 5, 6, null, 8], answers: [4, 7] },
  { row: [null, 2, null, 4, 5], answers: [1, 3] },
  { row: [5, null, null, null, 9], answers: [6, 7, 8] },
  { row: [3, null, null, 6, null], answers: [4, 5, 7] },
];

/** The book's "colour the biggest number" numbers, shown as towers of blocks. */
export const BIGGEST_OF: readonly number[] = [3, 9, 8, 4];

export function towersPicture(d: Draw, values: readonly number[], o: { ringBiggest?: boolean } = {}): void {
  const block = 17;
  const gap = 260 / values.length;
  values.forEach((v, i) => {
    const x = 30 + gap * (i + 0.5);
    for (let k = 0; k < v; k += 1) {
      const y = 186 - block * (k + 1);
      d.rect([x - 14, y], [x + 14, y + block], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.35, at: d.t + 0.06 * k, dur: 0.15 });
    }
    d.text([x, 210], String(v), { size: 20, at: d.t + 0.06 * v });
    d.after(0.06 * v + 0.3);
  });
  if (o.ringBiggest) {
    const max = Math.max(...values);
    const i = values.indexOf(max);
    ringAround(d, [30 + gap * (i + 0.5), 204], 16);
    d.after(0.5);
  }
}

// ---------------------------------------------------------------------------------------------------
// Count and compare.

/** The book's jamuns: 8. */
export const JAMUNS = 8;

/** `n` things in rows, each numbered as it is counted. */
export function countPicture(d: Draw, g: Glyph, n: number, o: { numbers?: boolean; cols?: number; size?: number } = {}): void {
  const cols = o.cols ?? Math.min(5, n);
  const box: Box = { x: 30, y: 30, w: 260, h: 150 };
  for (let i = 0; i < n; i += 1) {
    const at = spotAt(i, n, box, cols);
    glyph(d, g, { at, size: o.size ?? 20, start: d.t + 0.12 * i, dur: 0.3 });
    if (o.numbers) {
      d.text([at[0], at[1] - (o.size ?? 20) - 4], String(i + 1), { size: 14, role: 'primary', at: d.t + 1 + 0.35 * i });
    }
  }
  d.after(o.numbers ? 1.4 + 0.35 * n : 0.12 * n + 0.4);
}

/** Three fruit groups (our own numbers): which two make 8? */
export const FRUIT_GROUPS = [
  { g: APPLE, n: 3, word: bi('apples', 'सेब') },
  { g: BANANA, n: 5, word: bi('bananas', 'केले') },
  { g: MANGO, n: 4, word: bi('mangoes', 'आम') },
] as const;

export function fruitGroupsPicture(d: Draw, o: { ring?: readonly [number, number] } = {}): void {
  FRUIT_GROUPS.forEach((f, j) => {
    const box: Box = { x: 22 + 94 * j, y: 40, w: 86, h: 120 };
    d.rect([box.x, box.y], [box.x + box.w, box.y + box.h], { role: 'grid', stroke: 2, at: d.t });
    for (let i = 0; i < f.n; i += 1) {
      glyph(d, f.g, { at: spotAt(i, f.n, { x: box.x + 4, y: box.y + 6, w: box.w - 8, h: box.h - 12 }, 2), size: 14, start: d.t + 0.1 * i, dur: 0.3 });
    }
    d.text([box.x + box.w / 2, 184], bi(`${f.n} ${f.word.en}`, `${f.n} ${f.word.hi}`), { size: 15, at: d.t + 0.5 });
    d.after(0.1 * f.n + 0.5);
  });
  if (o.ring) {
    o.ring.forEach(j => d.rect([22 + 94 * j - 4, 36], [22 + 94 * j + 90, 164], { role: 'accent', stroke: 3, dash: true }));
    d.after(0.6);
    const sum = o.ring.reduce((s, j) => s + (FRUIT_GROUPS[j]?.n ?? 0), 0);
    d.text([160, 218], `${o.ring.map(j => FRUIT_GROUPS[j]?.n ?? 0).join(' + ')} = ${sum}`, { size: 20, role: 'primary' });
    d.after(0.5);
  }
}

/** Cups and spoons (our own numbers, as the book's picture): one spoon for each cup, until the spoons run out. */
export const CUPS = 7;
export const SPOONS = 6;

export function cupsSpoonsPicture(d: Draw): void {
  const x = (i: number) => 160 + 38 * (i - (CUPS - 1) / 2);
  for (let i = 0; i < CUPS; i += 1) {
    glyph(d, CUP, { at: [x(i), 80], size: 15, start: d.t + 0.1 * i, dur: 0.3 });
  }
  d.after(0.1 * CUPS + 0.3);
  for (let i = 0; i < SPOONS; i += 1) {
    glyph(d, SPOON, { at: [x(i), 132], size: 15, rotate: -60, start: d.t + 0.3 * i, dur: 0.3 });
  }
  d.after(0.3 * SPOONS + 0.4);
  ringAround(d, [x(CUPS - 1), 120], 24);
  d.text([x(CUPS - 1), 168], bi('no spoon', 'चम्मच नहीं'), { size: 13, role: 'accent', at: d.t + 0.3 });
  d.text([160, 214], bi(`${CUPS} cups, ${SPOONS} spoons`, `${CUPS} कप, ${SPOONS} चम्मच`), { size: 17, at: d.t + 0.6 });
  d.after(1);
}


/** Two groups side by side, each in a frame with its name under it, to compare which has more. */
export function twoGroupsPicture(d: Draw, a: { g: Glyph; n: number; word: Bi }, b: { g: Glyph; n: number; word: Bi }): void {
  [a, b].forEach((grp, j) => {
    const box: Box = { x: 22 + 142 * j, y: 34, w: 134, h: 140 };
    d.rect([box.x, box.y], [box.x + box.w, box.y + box.h], { role: 'grid', stroke: 2, at: d.t });
    for (let i = 0; i < grp.n; i += 1) {
      glyph(d, grp.g, { at: spotAt(i, grp.n, { x: box.x + 6, y: box.y + 6, w: box.w - 12, h: box.h - 12 }, 3), size: 15, start: d.t + 0.1 * i, dur: 0.3 });
    }
    d.text([box.x + box.w / 2, 200], grp.word, { size: 17, at: d.t + 0.4 });
    d.after(0.1 * grp.n + 0.5);
  });
}
