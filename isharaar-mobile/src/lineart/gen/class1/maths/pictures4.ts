/**
 * Pictures for Class 1 Maths chapter 4, Making 10: dots seen at a glance, zero (Gola monkey's buttons, birds that
 * fly away, no sun at night), 9 and 1 more is 10, ten frames and bead strings, number pairs of 5 and 10, and
 * numbers 11 to 20 as "10 and some more". Every count is a constant or an argument here, so the picture and the
 * caption agree. Our own drawings, after the book's situations.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, thing } from '@/lineart/gen/figures';
import { BANANA, BEAD, BIRD, button, dots, hand, ladybird, ORANGE, ringAround, spotAt, STICK, STONE, type Box } from '@/lineart/gen/class1/maths/kit';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Dots at a glance.

/** A ladybird with `n` dots, big, in the middle. */
export function ladybirdPicture(d: Draw, n: number): void {
  glyph(d, ladybird(n), { at: [170, 112], size: 66, dur: 0.6 });
  d.after(0.9);
}

/** A plain dot card with `n` dots (for quiz pictures, where the number must not be shown). */
export function dotCardPicture(d: Draw, n: number): void {
  glyph(d, dots(n), { at: [160, 110], size: 70, dur: 0.4 });
  d.after(0.8);
}

/** A dot card that shows for a short time and then hides; its number comes after. */
export function flashPicture(d: Draw, n: number): void {
  const t = d.t + 0.3;
  glyph(d, dots(n), { at: [160, 110], size: 70, start: t, dur: 0.2, hideAt: t + 1.6 });
  d.at(t + 1.6);
  d.rect([90, 40], [230, 180], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6 });
  d.text([160, 124], '?', { size: 40, role: 'accent', at: t + 1.7, hideAt: t + 3.2 });
  d.text([160, 126], String(n), { size: 44, role: 'primary', at: t + 3.2 });
  d.at(t + 3.8);
}

/** The same number in two designs: a dot card and a row of bindis. */
export function twoDesignsPicture(d: Draw, n: number): void {
  glyph(d, dots(n), { at: [80, 100], size: 46 });
  d.after(0.6);
  for (let i = 0; i < n; i += 1) {
    d.circle([180 + 26 * (i % 5), 84 + 32 * Math.floor(i / 5)], 9, { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.6, at: d.t + 0.15 * i, dur: 0.2 });
  }
  d.after(0.15 * n + 0.4);
  d.text([80, 190], String(n), { size: 26, role: 'primary' });
  d.text([232, 190], String(n), { size: 26, role: 'primary' });
  d.after(0.6);
}

// ---------------------------------------------------------------------------------------------------
// Zero: Gola monkey's vanishing buttons.

/** Gola starts with 4 buttons on his shirt. */
export const GOLA_BUTTONS = 4;
const MONKEY_X = 130;
const buttonAt = (i: number): Pt => [MONKEY_X, 112 + 18 * i];

function monkey(d: Draw): void {
  const x = MONKEY_X;
  d.circle([x - 26, 56], 10, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.5 });
  d.circle([x + 26, 56], 10, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.5 });
  d.circle([x, 60], 24, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.5 });
  d.circle([x, 68], 13, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.9 });
  d.circle([x - 7, 54], 2.5, { role: 'ink', fill: 'ink', fillOpacity: 1 });
  d.circle([x + 7, 54], 2.5, { role: 'ink', fill: 'ink', fillOpacity: 1 });
  d.path(
    Array.from({ length: 7 }, (_, i) => [x - 6 + 2 * i, 72 + 3 * Math.sin((Math.PI * i) / 6)] as Pt),
    { role: 'ink', stroke: 2 },
  );
  d.poly(
    [
      [x - 32, 96],
      [x + 32, 96],
      [x + 40, 186],
      [x - 40, 186],
    ],
    { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.8 },
  );
  d.line([x, 96], [x, 186], { role: 'grid', stroke: 1.5 });
  d.line([x - 32, 100], [x - 56, 150], { role: 'ink', stroke: 3 });
  d.line([x + 32, 100], [x + 56, 150], { role: 'ink', stroke: 3 });
  d.line([x - 20, 186], [x - 24, 214], { role: 'ink', stroke: 3 });
  d.line([x + 20, 186], [x + 24, 214], { role: 'ink', stroke: 3 });
  d.path(
    Array.from({ length: 10 }, (_, i) => [x + 40 + 6 * i, 190 - 30 * Math.sin((Math.PI * i) / 9)] as Pt),
    { role: 'ink', stroke: 2.5 },
  );
}

/**
 * Gola with `left` buttons still on his shirt and a pile of bananas. With `lose`, that many more buttons pop off,
 * one by one, and roll away.
 */
export function golaPicture(d: Draw, left: number, o: { lose?: number } = {}): void {
  monkey(d);
  for (let i = 0; i < 5; i += 1) {
    glyph(d, BANANA, { at: [236 + 22 * (i % 3), 182 - 16 * Math.floor(i / 3)], size: 15 });
  }
  d.after(0.6);
  const lose = Math.min(o.lose ?? 0, left);
  for (let i = 0; i < left; i += 1) {
    const lost = i >= left - lose;
    const k = left - 1 - i;
    const tPop = d.t + 0.5 + 1.2 * k;
    const from = buttonAt(i);
    const to: Pt = [30 + 20 * k, 206];
    glyph(d, button('round', 2), {
      at: from,
      size: 7,
      move: lost ? { at: tPop, dur: 0.9, translate: [to[0] - from[0], to[1] - from[1]] } : undefined,
    });
  }
  d.after(lose > 0 ? 0.5 + 1.2 * lose : 0.3);
  const now = left - lose;
  d.text([MONKEY_X, 232], now === 1 ? { en: '1 button', hi: '1 बटन' } : { en: `${now} buttons`, hi: `${now} बटन` }, { size: 17, role: 'primary' });
  d.after(0.6);
}

// ---------------------------------------------------------------------------------------------------
// Zero around us.

/** Birds on a branch fly away one at a time, leaving `0`. */
export const BRANCH_BIRDS = 3;

export function birdsAwayPicture(d: Draw): void {
  d.path(
    [
      [20, 150],
      [120, 140],
      [220, 146],
      [300, 132],
    ],
    { role: 'ink', stroke: 4 },
  );
  d.path(
    [
      [220, 146],
      [250, 166],
      [270, 168],
    ],
    { role: 'ink', stroke: 3 },
  );
  for (let i = 0; i < 3; i += 1) {
    thing(d, 'leaf', { at: [60 + 90 * i, 158], size: 10 });
  }
  d.after(0.4);
  const xs = [90, 150, 210];
  for (let i = 0; i < BRANCH_BIRDS; i += 1) {
    const x = xs[i] ?? 0;
    glyph(d, BIRD, { at: [x, 126], size: 18, move: { at: d.t + 0.8 + 1.1 * i, dur: 0.9, translate: [180 + 50 * i - x, -100] } });
  }
  for (let k = 0; k <= BRANCH_BIRDS; k += 1) {
    const t = d.t + 0.3 + 1.1 * k;
    d.text([160, 214], String(BRANCH_BIRDS - k), { size: 30, role: k === BRANCH_BIRDS ? 'accent' : 'primary', at: t, hideAt: k < BRANCH_BIRDS ? t + 1.1 : undefined });
  }
  d.after(0.6 + 1.1 * BRANCH_BIRDS + 0.6);
}

/** The night sky: the moon and stars, and no sun. */
export function nightPicture(d: Draw): void {
  d.rect([20, 20], [300, 200], { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.12 });
  thing(d, 'moon', { at: [240, 70], size: 26 });
  const stars: Pt[] = [
    [60, 50],
    [120, 80],
    [90, 140],
    [170, 50],
    [190, 150],
    [270, 160],
  ];
  stars.forEach((p, i) => thing(d, 'star', { at: p, size: 8, start: d.t + 0.15 * i }));
  d.after(1.2);
  d.text([160, 226], { en: '0 suns', hi: '0 सूरज' }, { size: 20, role: 'accent' });
  d.after(0.6);
}

/** Count back on a row of numbers from `from` down to 0, one hop at a time. */
export function countBackPicture(d: Draw, from: number): void {
  const gap = 280 / from;
  const x = (n: number) => 20 + gap * n;
  for (let n = from; n >= 0; n -= 1) {
    d.circle([x(n), 120], 14, { role: n === 0 ? 'accent' : 'ink', stroke: 2.5, at: d.t, dur: 0.2 });
    d.text([x(n), 127], String(n), { size: 17, role: n === 0 ? 'accent' : 'ink', at: d.t });
  }
  d.after(0.6);
  for (let n = from; n > 0; n -= 1) {
    const a = x(n);
    const b = x(n - 1);
    d.path(
      Array.from({ length: 9 }, (_, i) => [a + ((b - a) * i) / 8, 102 - 14 * Math.sin((Math.PI * i) / 8)] as Pt),
      { role: 'primary', stroke: 2, at: d.t + 0.45 * (from - n), dur: 0.35 },
    );
  }
  d.after(0.45 * from + 0.4);
}

// ---------------------------------------------------------------------------------------------------
// Ten.

/** Aastha's diyas on her tenth birthday. */
export const DIYAS = 10;

/** A row of diyas; the last `late` of them light up a moment later. */
export function diyasPicture(d: Draw, n: number, o: { late?: number; numbers?: boolean } = {}): void {
  const late = o.late ?? 0;
  const gap = Math.min(30, 280 / n);
  const x0 = 160 - (gap * (n - 1)) / 2;
  for (let i = 0; i < n; i += 1) {
    const t = i < n - late ? d.t + 0.1 * i : d.t + 1.6 + 0.6 * (i - (n - late));
    thing(d, 'diya', { at: [x0 + gap * i, 120], size: 13, start: t });
    if (o.numbers) {
      d.text([x0 + gap * i, 158], String(i + 1), { size: 13, role: 'primary', at: t + 0.2 });
    }
  }
  d.after(late > 0 ? 1.6 + 0.6 * late + 0.4 : 0.1 * n + 0.6);
}

/** "9 and 1 more is 10": nine diyas, then one more, then the sum. */
export function nineAndOnePicture(d: Draw): void {
  diyasPicture(d, 10, { late: 1, numbers: true });
  d.text([160, 210], '9 + 1 = 10', { size: 24, role: 'primary' });
  d.after(0.6);
}

/** Two hands with all 10 fingers up. */
export function tenFingersPicture(d: Draw): void {
  glyph(d, hand(5), { at: [110, 100], size: 48, facing: 'left' });
  glyph(d, hand(5), { at: [210, 100], size: 48, start: d.t + 0.5 });
  d.after(1);
  d.text([160, 214], '5 + 5 = 10', { size: 24, role: 'primary' });
  d.after(0.6);
}

/** A string of 10 places: `have` beads are on; the rest drop on one by one, each counted. */
export function beadStringPicture(d: Draw, have: number, total = 10): void {
  d.line([16, 110], [304, 110], { role: 'ink', stroke: 2 });
  const x = (i: number) => 40 + 27 * i;
  for (let i = 0; i < have; i += 1) {
    glyph(d, BEAD, { at: [x(i), 110], size: 11, start: d.t + 0.1 * i });
  }
  d.after(0.1 * have + 0.4);
  for (let i = have; i < total; i += 1) {
    const t = d.t + 0.6 * (i - have);
    d.circle([x(i), 110], 10, { role: 'grid', stroke: 1.5, dash: true });
    glyph(d, BEAD, { at: [x(i), 110], size: 11, start: t + 0.6 });
    d.text([x(i), 148], String(i - have + 1), { size: 14, role: 'primary', at: t + 0.7 });
  }
  d.after(0.6 * (total - have) + 0.8);
  d.text([160, 200], `${have} + ${total - have} = ${total}`, { size: 22, role: 'primary' });
  d.after(0.5);
}

/** One ten frame (2 rows of 5) at `x0, y0` with `filled` counters; the cells after them can fill later. */
export function tenFrame(d: Draw, x0: number, y0: number, filled: number, o: { cell?: number; more?: number; role?: 'accent' | 'primary' } = {}): void {
  const c = o.cell ?? 26;
  for (let r = 0; r < 2; r += 1) {
    for (let k = 0; k < 5; k += 1) {
      d.rect([x0 + c * k, y0 + c * r], [x0 + c * (k + 1), y0 + c * (r + 1)], { role: 'ink', stroke: 2 });
    }
  }
  const more = o.more ?? 0;
  for (let i = 0; i < filled + more; i += 1) {
    const cx = x0 + c * ((i % 5) + 0.5);
    const cy = y0 + c * (Math.floor(i / 5) + 0.5);
    const late = i >= filled;
    d.circle([cx, cy], c * 0.36, {
      role: 'ink',
      stroke: 2,
      fill: late ? 'primary' : (o.role ?? 'accent'),
      fillOpacity: 0.55,
      at: late ? d.t + 0.8 + 0.4 * (i - filled) : d.t + 0.05 * i,
      dur: 0.2,
    });
  }
  d.after(more > 0 ? 0.8 + 0.4 * more + 0.3 : 0.05 * filled + 0.3);
}

/** A ten frame with `have` buttons; with `fill`, the empty cells fill one by one. */
export function tenFramePicture(d: Draw, have: number, o: { fill?: boolean } = {}): void {
  tenFrame(d, 95, 60, have, { cell: 26, more: o.fill ? 10 - have : 0 });
  if (o.fill) {
    d.text([160, 170], `${have} + ${10 - have} = 10`, { size: 22, role: 'primary' });
  } else {
    d.text([160, 170], `${have}`, { size: 22, role: 'primary' });
  }
  d.after(0.5);
}

// ---------------------------------------------------------------------------------------------------
// Number pairs.

/** 5 stones; a stick stands after the first `left` of them. */
export function stickPairPicture(d: Draw, left: number, total = 5): void {
  const gap = 40;
  const x0 = 160 - (gap * total) / 2;
  const x = (i: number) => x0 + gap * (i + 0.5) + (i >= left ? 8 : -8);
  for (let i = 0; i < total; i += 1) {
    glyph(d, STONE, { at: [x(i), 100], size: 15, start: d.t + 0.1 * i });
  }
  d.after(0.1 * total + 0.3);
  const sx = x0 + gap * left;
  glyph(d, STICK, { at: [sx, 98], size: 40 });
  d.after(0.5);
  d.text([(x0 - 8 + sx) / 2, 168], String(left), { size: 24, role: 'primary' });
  d.text([(sx + x0 + gap * total + 8) / 2, 168], String(total - left), { size: 24, role: 'primary' });
  d.after(0.4);
  d.text([160, 214], { en: `${left} and ${total - left} make ${total}`, hi: `${left} और ${total - left} मिलकर ${total}` }, { size: 18 });
  d.after(0.6);
}

/** Both hands of one child: `n` fingers up in all (up to 10), left hand first. */
function twoHands(d: Draw, cx: number, n: number, start: number): void {
  glyph(d, hand(Math.min(5, n)), { at: [cx - 30, 100], size: 28, facing: 'left', start });
  glyph(d, hand(Math.max(0, n - 5)), { at: [cx + 30, 100], size: 28, start });
}

/** One child shows `n` fingers; a friend shows the other `10 - n`. Together they make 10. */
export function pairOfTenPicture(d: Draw, n: number): void {
  twoHands(d, 82, n, d.t);
  d.text([82, 170], String(n), { size: 26, role: 'primary', at: d.t + 0.4 });
  d.after(1);
  d.text([160, 108], '+', { size: 26, at: d.t });
  twoHands(d, 238, 10 - n, d.t + 0.3);
  d.text([238, 170], String(10 - n), { size: 26, role: 'primary', at: d.t + 0.7 });
  d.after(1.2);
  d.text([160, 218], `${n} + ${10 - n} = 10`, { size: 22, role: 'accent' });
  d.after(0.6);
}

/** A ten frame with `n` counters of one colour and `10 - n` of the other. */
export function splitTenPicture(d: Draw, n: number): void {
  tenFrame(d, 95, 60, n, { cell: 26, more: 10 - n });
  d.text([160, 170], `${n} + ${10 - n} = 10`, { size: 22, role: 'primary' });
  d.after(0.5);
}

// ---------------------------------------------------------------------------------------------------
// 11 to 20: ten and some more.

/** Simran's box holds 10 oranges. */
export const BOX_HOLDS = 10;

function orangeBox(d: Draw, x0: number, y0: number, start: number): void {
  d.rect([x0, y0], [x0 + 130, y0 + 64], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: start });
  for (let i = 0; i < BOX_HOLDS; i += 1) {
    glyph(d, ORANGE, { at: [x0 + 15 + 25 * (i % 5), y0 + 17 + 30 * Math.floor(i / 5)], size: 11, start: start + 0.06 * i });
  }
  d.text([x0 + 65, y0 + 84], '10', { size: 16, role: 'primary', at: start + 0.7 });
}

/** `boxes` full boxes of 10 and `loose` more oranges, then the number. */
export function orangesPicture(d: Draw, boxes: number, loose: number): void {
  for (let b = 0; b < boxes; b += 1) {
    orangeBox(d, 20, 30 + 100 * b, d.t + 0.8 * b);
  }
  d.after(0.8 * boxes + 0.2);
  const box: Box = { x: 170, y: 30, w: 140, h: 90 };
  for (let i = 0; i < loose; i += 1) {
    glyph(d, ORANGE, { at: spotAt(i, loose, box, 5), size: 12, start: d.t + 0.3 * i });
  }
  d.after(0.3 * loose + 0.4);
  const total = BOX_HOLDS * boxes + loose;
  if (boxes === 1 && loose > 0) {
    d.text([240, 160], `10 + ${loose} = ${total}`, { size: 22, role: 'primary' });
  } else if (boxes === 2) {
    d.text([240, 136], '10 + 10 = 20', { size: 22, role: 'primary' });
  }
  d.after(0.6);
}

/** Two ten frames showing `n` (11 to 20): the first full, the second with the rest. */
export function twoFramesPicture(d: Draw, n: number, o: { label?: boolean } = {}): void {
  tenFrame(d, 24, 70, 10, { cell: 26 });
  tenFrame(d, 166, 70, n - 10, { cell: 26, role: 'primary' });
  if (o.label !== false) {
    d.text([89, 152], '10', { size: 18, role: 'accent' });
    d.text([231, 152], String(n - 10), { size: 18, role: 'primary' });
    d.after(0.4);
    d.text([160, 206], `10 + ${n - 10} = ${n}`, { size: 22, role: 'primary' });
  }
  d.after(0.5);
}

/** A bundle of 10 sticks tied together and `loose` sticks beside it. */
export function bundlePicture(d: Draw, loose: number): void {
  for (let i = 0; i < 10; i += 1) {
    glyph(d, STICK, { at: [44 + 7 * i, 110], size: 50 });
  }
  d.rect([38, 104], [114, 116], { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.5 });
  d.text([78, 186], '10', { size: 20, role: 'accent', at: d.t + 0.5 });
  d.after(0.8);
  for (let i = 0; i < loose; i += 1) {
    glyph(d, STICK, { at: [150 + 20 * i, 110], size: 50, start: d.t + 0.3 * i });
    d.text([150 + 20 * i, 176], String(i + 1), { size: 12, role: 'primary', at: d.t + 0.3 * i + 0.2 });
  }
  d.after(0.3 * loose + 0.4);
  d.text([160, 222], `10 + ${loose} = ${10 + loose}`, { size: 22, role: 'primary' });
  d.after(0.6);
}

// ---------------------------------------------------------------------------------------------------
// Bigger and smaller, up to 20.

/** A number line 0 to 20 with the given numbers marked; with `ring`, one of them is ringed at the end. */
export function lineMarksPicture(d: Draw, marks: readonly number[], o: { ring?: number; order?: 'up' | 'down' } = {}): void {
  const x = (n: number) => 20 + 14 * n;
  d.line([x(0), 120], [x(20), 120], { role: 'ink', stroke: 2.5 });
  for (let n = 0; n <= 20; n += 1) {
    d.line([x(n), 114], [x(n), 126], { role: 'ink', stroke: n % 5 === 0 ? 2.5 : 1.5 });
    if (n % 5 === 0) {
      d.text([x(n), 146], String(n), { size: 12, role: 'ink' });
    }
  }
  d.after(0.5);
  const shown = o.order === 'up' ? [...marks].sort((a, b) => a - b) : o.order === 'down' ? [...marks].sort((a, b) => b - a) : marks;
  shown.forEach((n, i) => {
    d.circle([x(n), 120], 6, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.8, at: d.t + 0.5 * i, dur: 0.2 });
    d.text([x(n), 100], String(n), { size: 17, role: 'primary', at: d.t + 0.5 * i + 0.1 });
  });
  d.after(0.5 * marks.length + 0.4);
  if (o.ring !== undefined) {
    ringAround(d, [x(o.ring), 94], 15);
    d.after(0.5);
  }
}

/** The book's numbers for this chapter's comparing and ordering tasks. */
export const SMALLEST_ROWS: readonly (readonly number[])[] = [
  [8, 12, 6],
  [14, 11, 19],
];
export const BIGGEST_ROWS: readonly (readonly number[])[] = [
  [16, 19, 11],
  [11, 17, 9],
];
/** "Numbers hidden under the paw": the rows and what is hidden. */
export const PAW_ROWS: readonly { row: readonly (number | null)[]; answers: readonly number[] }[] = [
  { row: [null, 15, 16, null, 18], answers: [14, 17] },
  { row: [null, 12, null, 14, 15], answers: [11, 13] },
  { row: [15, null, null, null, 19], answers: [16, 17, 18] },
  { row: [13, null, 15, null, null], answers: [14, 16, 17] },
];
export const BIG_TO_SMALL: readonly number[] = [11, 3, 16, 20, 13, 9];
/** The book's "colour the tens frames" numbers. */
export const FRAME_NUMBERS: readonly number[] = [14, 19, 16];
/** Ten-frame tasks from the book: buttons already in each frame. */
export const FRAME_BUTTONS: readonly number[] = [3, 6, 2, 1];
