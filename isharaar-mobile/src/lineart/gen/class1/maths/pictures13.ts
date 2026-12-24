/**
 * Pictures for Class 1 Maths chapter 13, So Many Toys (data) and the puzzles after it: a toy cupboard, picture rows
 * (one row per kind, so counting and comparing is easy), two rows matched one to one, flowers by colour, and puzzle
 * boards (hidden number cards, stacked glasses, number balls, a shape grid, matchstick digits, jumps back on a line,
 * a number chart, a number cross, fruit sums and turned balls).
 *
 * The kit has no red, blue or purple, so each flower colour gets its own flower shape and the colour word as a label.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, type Glyph } from '@/lineart/gen/figures';
import { CAR, ORANGE, SQUIRREL, WATERMELON, arrow, bi, ellipse, put } from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------- comparing and sums

export type Relation = 'more' | 'less' | 'equal';
/** The book's comparison words (Hindi: अधिक / कम / बराबर). */
export const RELATION_WORDS: Record<Relation, Bi> = {
  more: bi('more than', 'अधिक'),
  less: bi('less than', 'कम'),
  equal: bi('equal to', 'बराबर'),
};
export const relation = (a: number, b: number): Relation => (a > b ? 'more' : a < b ? 'less' : 'equal');

/** Works out "4 + 4" or "9 − 2". */
export function evalSum(s: string): number {
  const [a = '0', op = '+', b = '0'] = s.split(' ');
  return op === '+' ? Number(a) + Number(b) : Number(a) - Number(b);
}

// ---------------------------------------------------------------- toys

export type Toy = 'elephant' | 'teddy' | 'car' | 'doll';
/** Toy words; `obl` is the Hindi plural before से / को / और (हाथियों, गाड़ियों ...). */
export const TOY_WORDS: Record<Toy, { one: Bi; many: Bi; obl: string }> = {
  elephant: { one: bi('elephant', 'हाथी'), many: bi('elephants', 'हाथी'), obl: 'हाथियों' },
  teddy: { one: bi('teddy bear', 'भालू'), many: bi('teddy bears', 'भालू'), obl: 'भालुओं' },
  car: { one: bi('car', 'गाड़ी'), many: bi('cars', 'गाड़ियाँ'), obl: 'गाड़ियों' },
  doll: { one: bi('doll', 'गुड़िया'), many: bi('dolls', 'गुड़ियाँ'), obl: 'गुड़ियों' },
};

export const TEDDY: Glyph = p => {
  p.line(ellipse([0, 0.4], 0.5, 0.55, 18), 'ink', 2.5, true, 'accent');
  p.ring([-0.32, -0.78], 0.15, 'ink', 2.5, true);
  p.ring([0.32, -0.78], 0.15, 'ink', 2.5, true);
  p.line(ellipse([0, -0.45], 0.4, 0.36, 18), 'ink', 2.5, true, 'accent');
  p.line(ellipse([0, -0.35], 0.16, 0.12, 10), 'ink', 1.5, true, 'tint');
  p.ring([-0.15, -0.55], 0.04, 'ink', 1.5, true);
  p.ring([0.15, -0.55], 0.04, 'ink', 1.5, true);
  p.line(ellipse([0, 0.45], 0.25, 0.3, 12), 'ink', 1.2, true, 'tint');
};

export const DOLL: Glyph = p => {
  p.line([[0, -0.4], [0.55, 0.75], [-0.55, 0.75]], 'ink', 2.5, true, 'accent');
  p.line([[-0.15, 0.75], [-0.15, 1]], 'ink', 2.5);
  p.line([[0.15, 0.75], [0.15, 1]], 'ink', 2.5);
  p.ring([-0.34, -0.66], 0.12, 'ink', 2, true);
  p.ring([0.34, -0.66], 0.12, 'ink', 2, true);
  p.line(ellipse([0, -0.64], 0.26, 0.26, 14), 'ink', 2.5, true, 'tint');
  p.ring([-0.09, -0.66], 0.03, 'ink', 1.5, true);
  p.ring([0.09, -0.66], 0.03, 'ink', 1.5, true);
};

/** A toy standing on `foot`, about `2 * size` tall. */
export function drawToy(d: Draw, toy: Toy, foot: Pt, size: number, at = d.t): void {
  const [x, y] = foot;
  if (toy === 'elephant') animal(d, 'elephant', { at: foot, scale: size / 30, start: at });
  else if (toy === 'car') put(d, CAR, [x, y - size * 0.5], size * 0.9, { start: at });
  else put(d, toy === 'teddy' ? TEDDY : DOLL, [x, y - size], size, { start: at });
}

/** A two-shelf cupboard with the toys mixed up, in the order given (top shelf first). */
export function cupboardPicture(d: Draw, top: readonly Toy[], bottom: readonly Toy[]): void {
  d.rect([14, 14], [306, 226], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1 });
  d.line([14, 120], [306, 120], { role: 'ink', stroke: 3 });
  d.after(0.3);
  ([top, bottom] as const).forEach((row, r) => {
    const floorY = r === 0 ? 118 : 224;
    const step = 284 / row.length;
    row.forEach((toy, k) => drawToy(d, toy, [18 + step * (k + 0.5), floorY], 17, d.t + 0.15 * k));
    d.after(0.15 * row.length + 0.2);
  });
}

/** One row of a picture graph. */
export interface PictoRow {
  label: Bi;
  n: number;
  draw: (d: Draw, c: Pt, at: number) => void;
}

/** Picture rows: a label on the left, one picture per thing, and with `counts` the number at the end. */
export function pictograph(d: Draw, rows: readonly PictoRow[], o: { counts?: boolean } = {}): void {
  const gap = Math.min(54, 212 / rows.length);
  rows.forEach((row, r) => {
    const y = 14 + gap * (r + 0.5);
    d.text([44, y + 5], row.label, { size: 13, role: 'ink' });
    for (let k = 0; k < row.n; k += 1) row.draw(d, [96 + 30 * k, y], d.t + 0.12 * k);
    d.after(0.12 * row.n + 0.2);
    if (o.counts) {
      d.text([304, y + 6], String(row.n), { size: 18, role: 'primary' });
      d.after(0.2);
    }
    if (r < rows.length - 1) d.line([10, y + gap / 2], [310, y + gap / 2], { role: 'grid', stroke: 1 });
  });
}

export const toyRow = (toy: Toy, n: number): PictoRow => ({
  label: TOY_WORDS[toy].many,
  n,
  draw: (d, [x, y], at) => drawToy(d, toy, [x, y + 14], 12, at),
});

/** Two rows of toys lined up one to one; the ones left without a partner get a dashed ring. */
export function comparePicture(d: Draw, a: readonly [Toy, number], b: readonly [Toy, number]): void {
  const rows = [a, b] as const;
  rows.forEach(([toy, n], r) => {
    const y = r === 0 ? 70 : 160;
    d.text([40, y - 2], TOY_WORDS[toy].many, { size: 12, role: 'ink' });
    for (let k = 0; k < n; k += 1) drawToy(d, toy, [100 + 34 * k, y + 16], 12.5, d.t + 0.12 * k);
    d.after(0.12 * n + 0.2);
  });
  const both = Math.min(a[1], b[1]);
  for (let k = 0; k < both; k += 1) d.line([100 + 34 * k, 92], [100 + 34 * k, 136], { role: 'grid', stroke: 1.5, dash: true, at: d.t + 0.1 * k });
  d.after(0.1 * both + 0.2);
  rows.forEach(([, n], r) => {
    for (let k = both; k < n; k += 1) d.circle([100 + 34 * k, r === 0 ? 72 : 162], 18, { role: 'accent', stroke: 2, dash: true });
  });
  d.after(0.4);
}

// ---------------------------------------------------------------- flowers

export type FlowerColour = 'blue' | 'orange' | 'red' | 'purple';
export const COLOUR_WORDS: Record<FlowerColour, Bi> = {
  blue: bi('Blue', 'नीले'),
  orange: bi('Orange', 'नारंगी'),
  red: bi('Red', 'लाल'),
  purple: bi('Purple', 'बैंगनी'),
};

/** One flower shape per colour (the colour word on the row says which colour it is). */
const FLOWER: Record<FlowerColour, Glyph> = {
  blue: p => {
    for (let k = 0; k < 5; k += 1) {
      const a = -Math.PI / 2 + (2 * Math.PI * k) / 5;
      p.ring([0.5 * Math.cos(a), 0.5 * Math.sin(a)], 0.36, 'ink', 2);
    }
    p.ring([0, 0], 0.2, 'ink', 2, true);
  },
  orange: p => {
    const pts: Pt[] = Array.from({ length: 25 }, (_, i) => {
      const a = (2 * Math.PI * i) / 24;
      const r = i % 2 ? 0.95 : 0.78;
      return [r * Math.cos(a), r * Math.sin(a)];
    });
    p.line(pts, 'ink', 2, true, 'accent');
    p.ring([0, 0], 0.25, 'ink', 2);
  },
  red: p => {
    p.line([[-0.6, -0.6], [-0.3, -0.25], [0, -0.7], [0.3, -0.25], [0.6, -0.6], [0.55, 0.15], [0.3, 0.4], [-0.3, 0.4], [-0.55, 0.15]], 'ink', 2.5, true, 'tint');
    p.line([[0, 0.4], [0, 1]], 'primary', 2.5);
  },
  purple: p => {
    [0, 90, 180, 270].forEach(deg => {
      const a = (deg * Math.PI) / 180;
      const tip: Pt = [0.95 * Math.cos(a), 0.95 * Math.sin(a)];
      const l: Pt = [0.35 * Math.cos(a - 0.7), 0.35 * Math.sin(a - 0.7)];
      const r: Pt = [0.35 * Math.cos(a + 0.7), 0.35 * Math.sin(a + 0.7)];
      p.line([l, tip, r, [0, 0]], 'ink', 2, true);
    });
    p.ring([0, 0], 0.16, 'ink', 2, true);
  },
};

export const flowerRow = (colour: FlowerColour, n: number): PictoRow => ({
  label: COLOUR_WORDS[colour],
  n,
  draw: (d, at, start) => glyph(d, FLOWER[colour], { at, size: 11, start }),
});

// ---------------------------------------------------------------- puzzles

/** Number cards half hidden under bowls: `cover` says which half each bowl hides. Bowls lift on `reveal`. */
export function hiddenCardsPicture(d: Draw, cards: readonly (readonly [number, 'top' | 'bottom'])[], o: { reveal?: boolean } = {}): void {
  const step = Math.min(80, 280 / cards.length);
  const x0 = 160 - (step * (cards.length - 1)) / 2;
  cards.forEach(([n], k) => {
    const x = x0 + step * k;
    d.rect([x - 26, 60], [x + 26, 150], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1 });
    d.text([x, 129], String(n), { size: 64, role: 'ink' });
  });
  d.after(0.5);
  const hideAt = o.reveal ? d.t + 1.6 : undefined;
  cards.forEach(([, cover], k) => {
    const x = x0 + step * k;
    const [y0, y1] = cover === 'top' ? [44, 104] : [104, 164];
    d.poly(
      cover === 'top'
        ? [[x - 22, y0], [x + 22, y0], [x + 32, y1], [x - 32, y1]]
        : [[x - 32, y0], [x + 32, y0], [x + 22, y1], [x - 22, y1]],
      { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 1, at: d.t + 0.2 * k, hideAt },
    );
  });
  d.after(0.2 * cards.length + (o.reveal ? 1.6 : 0.3));
}

/** Glasses stacked in growing triangles (1, 3, 6 ...); the last stack is dashed and counted only on `reveal`. */
export function glassesPicture(d: Draw, rowsPerStack: readonly number[], o: { reveal?: boolean } = {}): void {
  const W = 14;
  const H = 18;
  const widths = rowsPerStack.map(r => r * W);
  const total = widths.reduce((s, w) => s + w, 0) + 22 * (rowsPerStack.length - 1);
  let x = 160 - total / 2;
  rowsPerStack.forEach((rows, k) => {
    const last = k === rowsPerStack.length - 1;
    const at = d.t + 0.5 * k;
    for (let r = 0; r < rows; r += 1) {
      const inRow = rows - r;
      const left = x + (r * W) / 2;
      for (let j = 0; j < inRow; j += 1) {
        const gx = left + W * j;
        const gy = 160 - H * r;
        d.poly([[gx + 1, gy - H], [gx + W - 1, gy - H], [gx + W - 3, gy], [gx + 3, gy]], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1, dash: last && !o.reveal, at });
      }
    }
    const count = (rows * (rows + 1)) / 2;
    d.text([x + (rows * W) / 2, 190], last && !o.reveal ? '?' : String(count), { size: 16, role: last ? 'accent' : 'primary', at: at + 0.2 });
    x += rows * W + 22;
  });
  d.after(0.5 * rowsPerStack.length + 0.4);
}

const V_SPOTS: readonly Pt[] = [
  [70, 160],
  [115, 105],
  [160, 50],
  [205, 105],
  [250, 160],
];

/** Five balls on a "Λ": the top ball belongs to both sides. `values` go left-bottom to right-bottom; `hide` shows "?". */
export function vBallsPicture(d: Draw, values: readonly number[], hide: number): void {
  d.path([...V_SPOTS], { role: 'grid', stroke: 2 });
  V_SPOTS.forEach((c, k) => {
    d.circle(c, 17, { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.35, at: d.t + 0.2 * k });
    d.text([c[0], c[1] + 6], k === hide ? '?' : String(values[k] ?? ''), { size: 18, role: 'ink', at: d.t + 0.2 * k });
  });
  d.after(1.2);
  const [a = 0, b = 0, top = 0, c = 0, e = 0] = values;
  const show = (v: number, k: number) => (k === hide ? '?' : String(v));
  d.text([90, 214], `${show(a, 0)} + ${show(b, 1)} + ${show(top, 2)} = ${a + b + top}`, { size: 14, role: 'primary' });
  d.text([230, 214], `${show(top, 2)} + ${show(c, 3)} + ${show(e, 4)} = ${top + c + e}`, { size: 14, role: 'primary' });
  d.after(0.5);
}

/** Gillu the squirrel thinking of 8, with sums to try. */
export function gilluPicture(d: Draw, sums: readonly string[]): void {
  put(d, SQUIRREL, [70, 150], 34);
  d.circle([118, 56], 30, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1 });
  d.circle([96, 96], 5, { role: 'ink', stroke: 1.5 });
  d.text([118, 70], '8', { size: 40, role: 'accent' });
  d.after(0.6);
  sums.forEach((s, k) => {
    const y = 60 + 56 * k;
    d.rect([196, y - 20], [296, y + 16], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at: d.t + 0.3 * k });
    d.text([246, y + 5], s, { size: 18, role: 'ink', at: d.t + 0.3 * k });
  });
  d.after(0.3 * sums.length + 0.4);
}

export type Shape = 'triangle' | 'square' | 'circle';
export const SHAPE_WORDS: Record<Shape, Bi> = {
  triangle: bi('Triangle', 'त्रिभुज'),
  square: bi('Square', 'वर्ग'),
  circle: bi('Circle', 'वृत्त'),
};

/** A 3 by 3 shape grid; `hole` (row, column) shows "?". */
export function shapeGridPicture(d: Draw, grid: readonly (readonly Shape[])[], hole: readonly [number, number]): void {
  const S = 50;
  const x0 = 85;
  const y0 = 30;
  grid.forEach((row, r) =>
    row.forEach((shape, c) => {
      const cx = x0 + S * (c + 0.5);
      const cy = y0 + S * (r + 0.5);
      const at = d.t + 0.1 * (r * 3 + c);
      d.rect([cx - S / 2, cy - S / 2], [cx + S / 2, cy + S / 2], { role: 'ink', stroke: 2, at });
      if (r === hole[0] && c === hole[1]) {
        d.text([cx, cy + 9], '?', { size: 26, role: 'accent', at });
      } else if (shape === 'triangle') {
        d.poly([[cx, cy - 15], [cx + 15, cy + 12], [cx - 15, cy + 12]], { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.3, at });
      } else if (shape === 'square') {
        d.rect([cx - 13, cy - 13], [cx + 13, cy + 13], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.35, at });
      } else {
        d.circle([cx, cy], 14, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 1, at });
      }
    }),
  );
  d.after(1.2);
  d.text([x0 + 1.5 * S, y0 + 3 * S + 24], bi('Each shape once in every row and column', 'हर पंक्ति और स्तंभ में हर आकृति एक बार'), { size: 12, role: 'ink' });
  d.after(0.4);
}

/** The seven stick places of a digit: top, top-right, bottom-right, bottom, bottom-left, top-left, middle. */
export type Seg = 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g';
export const DIGIT_SEGS: Record<number, readonly Seg[]> = {
  0: ['a', 'b', 'c', 'd', 'e', 'f'],
  6: ['a', 'c', 'd', 'e', 'f', 'g'],
  9: ['a', 'b', 'c', 'd', 'f', 'g'],
};

function segEnds(seg: Seg, x: number, y: number, w: number, h: number): [Pt, Pt] {
  const m = y + h / 2;
  switch (seg) {
    case 'a':
      return [[x, y], [x + w, y]];
    case 'b':
      return [[x + w, y], [x + w, m]];
    case 'c':
      return [[x + w, m], [x + w, y + h]];
    case 'd':
      return [[x, y + h], [x + w, y + h]];
    case 'e':
      return [[x, m], [x, y + h]];
    case 'f':
      return [[x, y], [x, m]];
    case 'g':
      return [[x, m], [x + w, m]];
  }
}

function stick(d: Draw, [p, q]: [Pt, Pt], o: { dash?: boolean; at?: number; role?: 'accent' | 'primary' } = {}): void {
  const s: Pt = [p[0] + (q[0] - p[0]) * 0.08, p[1] + (q[1] - p[1]) * 0.08];
  const e: Pt = [p[0] + (q[0] - p[0]) * 0.92, p[1] + (q[1] - p[1]) * 0.92];
  d.line(s, e, { role: o.dash ? 'grid' : (o.role ?? 'accent'), stroke: 5, dash: o.dash, at: o.at });
  if (!o.dash) d.circle(e, 3.5, { role: 'ink', stroke: 1, fill: 'ink', fillOpacity: 1, at: o.at });
}

/** A matchstick 0, and the same sticks after one stick moves (`from` place to `to` place); the new digit shows on `reveal`. */
export function matchstickPicture(d: Draw, from: Seg, to: Seg, o: { reveal?: boolean } = {}): void {
  const W = 46;
  const H = 92;
  DIGIT_SEGS[0]?.forEach((s, k) => stick(d, segEnds(s, 50, 50, W, H), { at: d.t + 0.15 * k }));
  d.after(1.1);
  arrow(d, [128, 96], [182, 96]);
  d.after(0.6);
  const after = (DIGIT_SEGS[0] ?? []).filter(s => s !== from);
  after.forEach((s, k) => stick(d, segEnds(s, 220, 50, W, H), { at: d.t + 0.1 * k }));
  d.after(0.7);
  stick(d, segEnds(from, 220, 50, W, H), { dash: true });
  d.after(0.3);
  stick(d, segEnds(to, 220, 50, W, H), { role: 'primary' });
  d.after(0.5);
  const made = [6, 9].find(n => [...(DIGIT_SEGS[n] ?? [])].sort().join() === [...after, to].sort().join());
  d.text([73, 182], '0', { size: 20, role: 'ink' });
  d.text([243, 182], o.reveal && made !== undefined ? String(made) : '?', { size: 20, role: 'accent' });
  d.after(0.4);
}

/** A number line from 0 to `start`, with jumps back of `size`; jumps are counted aloud as dots on each arc. */
export function jumpsBackPicture(d: Draw, start: number, size: number): void {
  const x = (n: number) => 30 + (260 * n) / start;
  d.line([x(0) - 8, 150], [x(start) + 8, 150], { role: 'ink', stroke: 2.5 });
  for (let n = 0; n <= start; n += size) {
    d.line([x(n), 144], [x(n), 156], { role: 'ink', stroke: 2 });
    d.text([x(n), 176], String(n), { size: 14, role: 'ink' });
  }
  d.after(0.5);
  for (let n = start; n > 0; n -= size) {
    const a = x(n);
    const b = x(n - size);
    const pts: Pt[] = Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      return [a + (b - a) * t, 146 - 40 * Math.sin(Math.PI * t)];
    });
    d.path(pts, { role: 'accent', stroke: 2.5 });
    d.text([(a + b) / 2, 96], `−${size}`, { size: 13, role: 'accent' });
    d.after(0.5);
  }
}

/** A number chart with seeds on some numbers and their sum below. */
export function seedChartPicture(d: Draw, chart: readonly (readonly number[])[], seeds: readonly number[]): void {
  const cw = 46;
  const ch = 38;
  const x0 = 160 - (cw * (chart[0]?.length ?? 4)) / 2;
  const y0 = 18;
  const spots: Pt[] = [];
  chart.forEach((row, r) =>
    row.forEach((n, c) => {
      const cx = x0 + cw * (c + 0.5);
      const cy = y0 + ch * (r + 0.5);
      d.rect([cx - cw / 2 + 2, cy - ch / 2 + 2], [cx + cw / 2 - 2, cy + ch / 2 - 2], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1 });
      d.text([cx, cy + 6], String(n), { size: 16, role: 'ink' });
      if (seeds.includes(n)) spots.push([cx, cy]);
    }),
  );
  d.after(0.6);
  spots.forEach((c, k) => {
    d.circle(c, 16, { role: 'primary', stroke: 2.5, at: d.t + 0.3 * k });
    d.circle([c[0] + 14, c[1] - 12], 4, { role: 'ink', stroke: 1, fill: 'primary', fillOpacity: 1, at: d.t + 0.3 * k });
  });
  d.after(0.3 * spots.length + 0.3);
  d.text([160, 196], `${seeds.join(' + ')} = ${seeds.reduce((s, n) => s + n, 0)}`, { size: 16, role: 'primary' });
  d.after(0.5);
}

/** A number cross: `row` and `col` share the centre; `hide` (a value) shows "?". Totals at the ends. */
export function numberCrossPicture(d: Draw, centre: number, row: readonly [number, number], col: readonly [number, number], hide: number): void {
  const box = (c: Pt, n: number, at: number) => {
    d.rect([c[0] - 20, c[1] - 20], [c[0] + 20, c[1] + 20], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at });
    d.text([c[0], c[1] + 7], n === hide ? '?' : String(n), { size: 18, role: n === hide ? 'accent' : 'ink', at });
  };
  const cells: (readonly [Pt, number])[] = [
    [[116, 110], row[0]],
    [[160, 110], centre],
    [[204, 110], row[1]],
    [[160, 66], col[0]],
    [[160, 154], col[1]],
  ];
  cells.forEach(([c, n], k) => box(c, n, d.t + 0.2 * k));
  d.after(1.2);
  d.text([262, 116], `= ${row[0] + centre + row[1]}`, { size: 16, role: 'primary' });
  d.text([160, 200], `= ${col[0] + centre + col[1]}`, { size: 16, role: 'primary' });
  d.after(0.5);
}

/** Fruit sums: two watermelons make `2w`, an orange and a watermelon make `o + w`, then the orange alone. */
export function fruitPicture(d: Draw, w: number, o: number, opt: { reveal?: boolean } = {}): void {
  const row = (y: number, left: Glyph, right: Glyph | null, value: string) => {
    put(d, left, [70, y], 15);
    if (right) {
      d.text([110, y + 6], '+', { size: 20, role: 'ink' });
      put(d, right, [150, y], 15);
    }
    d.text([196, y + 6], '=', { size: 20, role: 'ink' });
    d.text([236, y + 7], value, { size: 22, role: value === '?' ? 'accent' : 'primary' });
    d.after(0.6);
  };
  row(46, WATERMELON, WATERMELON, String(2 * w));
  row(110, ORANGE, WATERMELON, String(o + w));
  row(174, ORANGE, null, opt.reveal ? String(o) : '?');
}

/** Number balls; the ball at `turn` is turned upside down (its 6 reads 9). `pick` rings balls and adds them up. */
export function ballGamePicture(d: Draw, values: readonly number[], o: { turn?: number; pick?: readonly number[] } = {}): void {
  const shown = values.map((v, k) => (k === o.turn && v === 6 ? 9 : v));
  const X = (k: number) => 160 + 66 * (k - (values.length - 1) / 2);
  values.forEach((v, k) => {
    const c: Pt = [X(k), 100];
    d.circle(c, 22, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at: d.t + 0.2 * k });
    d.text([c[0], c[1] + 7], String(v), { size: 20, role: 'ink', at: d.t + 0.2 * k, hideAt: k === o.turn ? d.t + 1.4 : undefined });
  });
  d.after(1);
  if (o.turn !== undefined) {
    const c: Pt = [X(o.turn), 100];
    d.text([c[0], 52], `${values[o.turn] ?? ''} → ${shown[o.turn] ?? ''}`, { size: 14, role: 'primary' });
    d.after(0.4);
    d.text([c[0], c[1] + 7], String(shown[o.turn] ?? ''), { size: 20, role: 'primary' });
    d.after(0.4);
  }
  if (o.pick?.length) {
    o.pick.forEach(k => d.circle([X(k), 100], 28, { role: 'primary', stroke: 2.5, dash: true }));
    d.after(0.4);
    const picked = o.pick.map(k => shown[k] ?? 0);
    d.text([160, 190], `${picked.join(' + ')} = ${picked.reduce((s, v) => s + v, 0)}`, { size: 18, role: 'primary' });
    d.after(0.5);
  }
}
