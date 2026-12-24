/**
 * Pictures for Class 1 Maths chapter 9, Utsav (patterns): repeating rows of things and shapes, growing and shrinking
 * patterns, number patterns on flags, a caterpillar, a train, beads, lily pads and flowers, and clap-and-stamp
 * patterns shown as pictures. Every item comes from the pattern rule, so the picture and the answer agree.
 */
import type { Draw } from '@/lineart/draw';
import { arc } from '@/lineart/gen/figures';
import { bi, ellipse } from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Pattern items.

export type Item =
  | 'stone'
  | 'stick'
  | 'leaf'
  | 'flower'
  | 'diya'
  | 'candle'
  | 'star'
  | 'bead'
  | 'dark'
  | 'light'
  | 'triangle'
  | 'square'
  | 'hexagon'
  | 'up'
  | 'right'
  | 'down'
  | 'clap'
  | 'stamp';

export const ITEM_WORDS: Record<Item, Bi> = {
  stone: bi('Stone', 'कंकड़'),
  stick: bi('Stick', 'तीली'),
  leaf: bi('Leaf', 'पत्ती'),
  flower: bi('Flower', 'फूल'),
  diya: bi('Diya', 'दीया'),
  candle: bi('Candle', 'मोमबत्ती'),
  star: bi('Star', 'तारा'),
  bead: bi('Bead', 'मनका'),
  dark: bi('Dark circle', 'गहरा गोला'),
  light: bi('Light circle', 'हल्का गोला'),
  triangle: bi('Triangle', 'त्रिभुज'),
  square: bi('Square', 'वर्ग'),
  hexagon: bi('Hexagon', 'षट्भुज'),
  up: bi('Arrow up', 'ऊपर तीर'),
  right: bi('Arrow right', 'दाएँ तीर'),
  down: bi('Arrow down', 'नीचे तीर'),
  clap: bi('Clap', 'ताली'),
  stamp: bi('Stamp', 'पैर पटकना'),
};

const regular = (c: Pt, r: number, n: number, turn = -90): Pt[] =>
  Array.from({ length: n }, (_, k) => {
    const a = ((turn + (360 * k) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
  });

/** A footprint with a ground line and two bump marks (for "stamp"). */
function foot(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  d.poly(ellipse([x, y + 0.2 * s], 0.42 * s, 0.72 * s, 16), { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.7, at });
  [-0.36, -0.14, 0.08, 0.26, 0.4].forEach((dx, k) => d.circle([x + dx * s, y - (0.72 - (k === 0 ? 0.08 : k === 4 ? 0.1 : 0)) * s], (k === 0 ? 0.15 : 0.11) * s, { role: 'ink', fill: 'ink', fillOpacity: 0.7, stroke: 1, at }));
  d.line([x - 0.9 * s, y + 1.05 * s], [x + 0.9 * s, y + 1.05 * s], { role: 'accent', stroke: 2.5, at });
  d.line([x - 0.65 * s, y + 0.75 * s], [x - 0.9 * s, y + 0.55 * s], { role: 'accent', stroke: 2, at });
  d.line([x + 0.65 * s, y + 0.75 * s], [x + 0.9 * s, y + 0.55 * s], { role: 'accent', stroke: 2, at });
}

/** Two open palms meeting at the top, with burst marks (for "clap"). */
function clap(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  [-1, 1].forEach(side => {
    d.poly(ellipse([x + side * 0.3 * s, y + 0.1 * s], 0.3 * s, 0.75 * s, 16, side * 0.3), { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at });
    d.poly(ellipse([x + side * 0.62 * s, y + 0.3 * s], 0.11 * s, 0.32 * s, 10, side * 0.9), { role: 'ink', stroke: 1.8, fill: 'tint', fillOpacity: 1, at });
  });
  d.line([x, y - 0.95 * s], [x, y - 1.3 * s], { role: 'accent', stroke: 2, at });
  d.line([x - 0.35 * s, y - 0.85 * s], [x - 0.6 * s, y - 1.15 * s], { role: 'accent', stroke: 2, at });
  d.line([x + 0.35 * s, y - 0.85 * s], [x + 0.6 * s, y - 1.15 * s], { role: 'accent', stroke: 2, at });
}

/** One pattern item centred on `c`, about 2·s wide. */
export function drawItem(d: Draw, item: Item, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  const o = { at };
  switch (item) {
    case 'stone':
      d.poly(regular(c, s * 0.8, 9).map(([px, py]) => [px, y + (py - y) * 0.6] as Pt), { role: 'ink', stroke: 2, fill: 'grid', fillOpacity: 0.9, ...o });
      break;
    case 'stick':
      d.line([x - s * 0.15, y + s], [x + s * 0.15, y - s], { role: 'ink', stroke: 3.5, ...o });
      break;
    case 'leaf':
      d.poly([...arc([x - s * 0.55, y], s * 1.0, -55, 55, 8), ...arc([x + s * 0.55, y], s * 1.0, 125, 235, 8)], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.5, ...o });
      d.line([x, y - s * 0.8], [x, y + s * 0.8], { role: 'primary', stroke: 1.2, ...o });
      break;
    case 'flower':
      regular(c, s * 0.5, 5).forEach(p => d.circle(p, s * 0.38, { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.5, ...o }));
      d.circle(c, s * 0.25, { role: 'ink', fill: 'ink', fillOpacity: 1, ...o });
      break;
    case 'diya':
      d.poly([...arc([x, y + s * 0.2], s * 0.85, 0, 180, 10, s * 0.55)], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.45, ...o });
      d.poly([[x, y - s * 0.75], [x + s * 0.22, y - s * 0.2], [x - s * 0.22, y - s * 0.2]], { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.9, ...o });
      break;
    case 'candle':
      d.rect([x - s * 0.25, y - s * 0.4], [x + s * 0.25, y + s], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.9, ...o });
      d.poly([[x, y - s], [x + s * 0.18, y - s * 0.6], [x - s * 0.18, y - s * 0.6]], { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.9, ...o });
      break;
    case 'star':
      d.poly(
        Array.from({ length: 10 }, (_, k) => regular(c, k % 2 ? s * 0.4 : s, 10)[k] as Pt),
        { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.55, ...o },
      );
      break;
    case 'bead':
      d.circle(c, s * 0.45, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.55, ...o });
      break;
    case 'dark':
      d.circle(c, s * 0.8, { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.85, ...o });
      break;
    case 'light':
      d.circle(c, s * 0.8, { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.3, ...o });
      break;
    case 'triangle':
      d.poly(regular([x, y + s * 0.15], s * 0.95, 3), { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.55, ...o });
      break;
    case 'square':
      d.rect([x - s * 0.7, y - s * 0.7], [x + s * 0.7, y + s * 0.7], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.5, ...o });
      break;
    case 'hexagon':
      d.poly(regular(c, s * 0.85, 6, 0), { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.55, ...o });
      break;
    case 'up':
    case 'right':
    case 'down': {
      const turn = item === 'up' ? 0 : item === 'right' ? 90 : 180;
      const rot = (p: Pt): Pt => {
        const a = (turn * Math.PI) / 180;
        return [x + p[0] * Math.cos(a) - p[1] * Math.sin(a), y + p[0] * Math.sin(a) + p[1] * Math.cos(a)];
      };
      const shape: Pt[] = [
        [0, -s],
        [s * 0.6, -s * 0.3],
        [s * 0.22, -s * 0.3],
        [s * 0.22, s],
        [-s * 0.22, s],
        [-s * 0.22, -s * 0.3],
        [-s * 0.6, -s * 0.3],
      ];
      d.poly(shape.map(rot), { role: 'ink', stroke: 2, fill: item === 'right' ? 'primary' : 'accent', fillOpacity: 0.5, ...o });
      break;
    }
    case 'clap':
      clap(d, c, s, at);
      break;
    case 'stamp':
      foot(d, c, s, at);
      break;
  }
}

/** The `i`th item of a repeating `unit`. */
export const itemAt = (unit: readonly Item[], i: number): Item => unit[i % unit.length] as Item;

/**
 * A row of `total` slots following the repeating `unit`; the first `shown` are drawn and the rest are empty slots,
 * the first of them with "?". With `string`, the items hang on a string like a festival garland.
 */
export function patternRow(d: Draw, unit: readonly Item[], shown: number, total: number, o: { string?: boolean; y?: number; reveal?: boolean } = {}): void {
  const y = o.y ?? 120;
  const w = 300 / total;
  const s = Math.min(16, w * 0.38);
  if (o.string) {
    d.path(
      Array.from({ length: 13 }, (_, k) => [10 + 25 * k, y - s * 1.6 + 6 * Math.sin((Math.PI * k) / 12)] as Pt),
      { role: 'ink', stroke: 1.2 },
    );
  }
  for (let i = 0; i < total; i += 1) {
    const c: Pt = [10 + w * (i + 0.5), y];
    if (i < shown) {
      drawItem(d, itemAt(unit, i), c, s, d.t + 0.25 * i);
    } else {
      d.rect([c[0] - w * 0.42, y - s * 1.3], [c[0] + w * 0.42, y + s * 1.3], { role: 'grid', stroke: 1.5, dash: true });
      if (i === shown) {
        d.text([c[0], y + 7], '?', { size: 20, role: 'accent', at: d.t + 0.25 * shown, ...(o.reveal ? { hideAt: d.t + 0.25 * shown + 1 } : null) });
        if (o.reveal) {
          drawItem(d, itemAt(unit, i), c, s, d.t + 0.25 * shown + 1);
        }
      }
    }
  }
  d.after(0.25 * shown + (o.reveal ? 1.6 : 0.5));
}

// ---------------------------------------------------------------------------------------------------
// Growing and shrinking.

/** Boxes holding 1, 2, 3 ... triangles (the counts given); the box at `gap` shows "?". */
export function growingPicture(d: Draw, counts: readonly number[], gap: number, item: Item = 'triangle'): void {
  const n = counts.length;
  const w = 300 / n;
  counts.forEach((count, i) => {
    const x0 = 10 + w * i;
    const at = d.t + 0.35 * i;
    d.rect([x0 + 3, 70], [x0 + w - 3, 170], { role: 'ink', stroke: 1.5, at });
    if (i === gap) {
      d.text([x0 + w / 2, 128], '?', { size: 24, role: 'accent', at });
      return;
    }
    const s = Math.min(9, (w - 10) / (2.2 * Math.min(count, 3)));
    for (let k = 0; k < count; k += 1) {
      const col = k % 3;
      const row = Math.floor(k / 3);
      const inRow = Math.min(3, count - row * 3);
      drawItem(d, item, [x0 + w / 2 + (col - (inRow - 1) / 2) * s * 2.3, 150 - row * s * 2.4], s, at);
    }
  });
  d.after(0.35 * n + 0.4);
  counts.forEach((count, i) => d.text([10 + w * (i + 0.5), 192], i === gap ? '?' : String(count), { size: 15, role: i === gap ? 'accent' : 'primary' }));
  d.after(0.5);
}

// ---------------------------------------------------------------------------------------------------
// Number patterns.

export type Holder = 'flags' | 'caterpillar' | 'train' | 'beads' | 'pads' | 'flowers';

/** A number pattern: start, jump (negative counts back), how many, and which places are hidden. */
export interface NumberPattern {
  holder: Holder;
  start: number;
  jump: number;
  length: number;
  hidden: readonly number[];
}
export const patternValues = (p: NumberPattern): number[] => Array.from({ length: p.length }, (_, i) => p.start + p.jump * i);

/** Numbers on flags, a caterpillar, a train, beads, lily pads or flowers; `null` shows "?" (or the number with `reveal`). */
export function numberPatternPicture(d: Draw, holder: Holder, values: readonly (number | null)[], truth: readonly number[], o: { reveal?: boolean } = {}): void {
  const n = values.length;
  const w = 300 / n;
  const y = 120;
  if (holder === 'flags' || holder === 'beads') {
    d.path(
      [
        [6, y - 28],
        [160, y - 20],
        [314, y - 28],
      ],
      { role: 'ink', stroke: 1.5 },
    );
  }
  if (holder === 'pads') {
    d.poly(arc([160, y + 4], 156, 0, 360, 32, 44), { role: 'grid', stroke: 1.5, fill: 'grid', fillOpacity: 0.35 });
  }
  if (holder === 'train') {
    d.line([6, y + 26], [314, y + 26], { role: 'ink', stroke: 2 });
  }
  values.forEach((v, i) => {
    const x = 10 + w * (i + 0.5);
    const at = d.t + 0.25 * i;
    const r = Math.min(20, w * 0.46);
    switch (holder) {
      case 'flags':
        d.poly(
          [
            [x - r, y - 26],
            [x + r, y - 26],
            [x, y + 18],
          ],
          { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.45, at },
        );
        break;
      case 'caterpillar':
        d.circle([x, y], r, { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.45, at });
        if (i === 0) {
          d.line([x - 6, y - r], [x - 12, y - r - 14], { role: 'ink', stroke: 1.5, at });
          d.line([x + 6, y - r], [x + 12, y - r - 14], { role: 'ink', stroke: 1.5, at });
        }
        break;
      case 'train':
        d.rect([x - r, y - 16], [x + r, y + 18], { role: 'ink', stroke: 2, fill: i === 0 ? 'accent' : 'primary', fillOpacity: 0.4, at });
        d.circle([x - r * 0.5, y + 22], 4, { role: 'ink', stroke: 1.5, at });
        d.circle([x + r * 0.5, y + 22], 4, { role: 'ink', stroke: 1.5, at });
        if (i === 0) {
          d.rect([x - r * 0.5, y - 30], [x - r * 0.1, y - 16], { role: 'ink', stroke: 2, at });
        }
        break;
      case 'beads':
        d.circle([x, y - 6], r, { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.35, at });
        break;
      case 'pads':
        d.poly(arc([x, y + 2], r, 0, 360, 20, r * 0.6), { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.35, at });
        d.line([x + r, y + 2], [x + r * 0.72, y + 2], { role: 'primary', stroke: 2, at });
        break;
      case 'flowers':
        regular([x, y], r * 0.62, 6).forEach(p => d.circle(p, r * 0.42, { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.45, at }));
        d.circle([x, y], r * 0.55, { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1, at });
        break;
    }
    const ty = holder === 'flags' ? y - 6 : holder === 'beads' ? y : y + 6;
    if (v === null) {
      const real = truth[i] ?? 0;
      d.text([x, ty], '?', { size: 15, role: 'accent', at, ...(o.reveal ? { hideAt: d.t + 0.25 * n + 0.6 } : null) });
      if (o.reveal) {
        d.text([x, ty], String(real), { size: 14, role: 'primary', at: d.t + 0.25 * n + 0.6 });
      }
    } else {
      d.text([x, ty], String(v), { size: 14, at });
    }
  });
  d.after(0.25 * n + (o.reveal ? 1.2 : 0.4));
}
