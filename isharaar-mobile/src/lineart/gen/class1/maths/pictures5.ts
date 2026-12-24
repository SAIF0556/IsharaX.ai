/**
 * Pictures for Class 1 Maths chapter 5, How Many?: adding two groups (altogether), fingers and dice, beads and hops
 * on a number strip, number pairs, stories, the bus where one child steps out at each stop, taking away, hidden
 * dots and hopping back. Every count is an argument, so the picture and the caption agree. Our own drawings, after
 * the book's situations.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph } from '@/lineart/gen/figures';
import { BEAD, bi, CHILD_FACE, dots, hand, ringAround, spotAt, type Box, type Glyph } from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

/** Something to count: a glyph, or one of the kit's small animals (drawn standing on `at`). */
export type Item = Glyph | 'frog' | 'ant' | 'butterfly';

function put(d: Draw, item: Item, at: Pt, size: number, start: number, move?: { at: number; dur: number; translate: Pt }): void {
  if (typeof item === 'string') {
    animal(d, item, { at: [at[0], at[1] + size * 0.8], scale: size / (item === 'ant' ? 26 : 18), start, move });
  } else {
    glyph(d, item, { at, size, start, dur: 0.3, move });
  }
}

const sizeFor = (n: number): number => (n <= 4 ? 17 : n <= 6 ? 15 : 13);

// ---------------------------------------------------------------------------------------------------
// Adding.

/**
 * Two groups in two frames with "+" between. With `join`, the second group arrives one by one. With `total`, the
 * sum is written under them.
 */
export function addPicture(d: Draw, item: Item, a: number, b: number, o: { join?: boolean; total?: boolean; words?: [Bi, Bi] } = {}): void {
  const boxes: Box[] = [
    { x: 14, y: 36, w: 128, h: 132 },
    { x: 178, y: 36, w: 128, h: 132 },
  ];
  const size = sizeFor(Math.max(a, b));
  boxes.forEach(bx => d.rect([bx.x, bx.y], [bx.x + bx.w, bx.y + bx.h], { role: 'grid', stroke: 2 }));
  d.text([160, 112], '+', { size: 30, role: 'accent' });
  for (let i = 0; i < a; i += 1) {
    put(d, item, spotAt(i, a, inset(boxes[0]), 3), size, d.t + 0.1 * i);
  }
  d.after(0.1 * a + 0.4);
  const step = o.join ? 0.5 : 0.1;
  for (let i = 0; i < b; i += 1) {
    put(d, item, spotAt(i, b, inset(boxes[1]), 3), size, d.t + step * i);
  }
  d.after(step * b + 0.4);
  if (o.words) {
    d.text([78, 190], o.words[0], { size: 15 });
    d.text([242, 190], o.words[1], { size: 15 });
  } else {
    d.text([78, 190], String(a), { size: 20, role: 'primary' });
    d.text([242, 190], String(b), { size: 20, role: 'primary' });
  }
  d.after(0.3);
  if (o.total) {
    d.text([160, 226], `${a} + ${b} = ${a + b}`, { size: 22, role: 'primary' });
    d.after(0.6);
  }
}

function inset(b: Box | undefined): Box {
  const x = b ?? { x: 0, y: 0, w: 0, h: 0 };
  return { x: x.x + 8, y: x.y + 10, w: x.w - 16, h: x.h - 20 };
}

/** Two cards side by side (a hand, a die face) with "+" between, and the total if asked. */
export function twoCardsPicture(d: Draw, ga: Glyph, gb: Glyph, a: number, b: number, o: { total?: boolean; size?: number } = {}): void {
  const size = o.size ?? 44;
  glyph(d, ga, { at: [86, 100], size });
  d.after(0.5);
  d.text([160, 112], '+', { size: 30, role: 'accent' });
  glyph(d, gb, { at: [234, 100], size });
  d.after(0.6);
  d.text([86, 176], String(a), { size: 20, role: 'primary' });
  d.text([234, 176], String(b), { size: 20, role: 'primary' });
  d.after(0.3);
  if (o.total) {
    d.text([160, 222], `${a} + ${b} = ${a + b}`, { size: 22, role: 'primary' });
    d.after(0.6);
  }
}

/** `a` fingers and `b` fingers (each 0 to 5). */
export const fingersPicture = (d: Draw, a: number, b: number, total = true): void => twoCardsPicture(d, hand(a), hand(b), a, b, { total, size: 50 });

/** Two dice showing `a` and `b`. */
export const dicePicture = (d: Draw, a: number, b: number, total = true): void => twoCardsPicture(d, dots(a), dots(b), a, b, { total, size: 40 });

/** A string of beads: `a` gold ones, then `b` green ones, then the total. */
export function beadsAddPicture(d: Draw, a: number, b: number): void {
  d.line([14, 110], [306, 110], { role: 'ink', stroke: 2 });
  const n = a + b;
  const gap = Math.min(28, 270 / n);
  const x0 = 160 - (gap * (n - 1)) / 2;
  for (let i = 0; i < n; i += 1) {
    const second = i >= a;
    if (second) {
      d.circle([x0 + gap * i, 110], 10, { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.55, at: d.t + 0.8 + 0.12 * i, dur: 0.2 });
    } else {
      glyph(d, BEAD, { at: [x0 + gap * i, 110], size: 11, start: d.t + 0.12 * i });
    }
  }
  d.after(0.8 + 0.12 * n + 0.3);
  d.text([x0 + (gap * (a - 1)) / 2, 150], String(a), { size: 20, role: 'accent' });
  d.text([x0 + gap * a + (gap * (b - 1)) / 2, 150], String(b), { size: 20, role: 'primary' });
  d.after(0.4);
  d.text([160, 206], `${a} + ${b} = ${n}`, { size: 22, role: 'primary' });
  d.after(0.6);
}

/** A number strip 0 to 10 with hops: from `from`, `steps` hops forward (or back, if `back`). The landing is ringed. */
export function hopPicture(d: Draw, from: number, steps: number, o: { back?: boolean } = {}): void {
  const x = (n: number) => 20 + 28 * n;
  for (let n = 0; n <= 10; n += 1) {
    d.rect([x(n) - 13, 116], [x(n) + 13, 142], { role: 'ink', stroke: 2, fill: n === from ? 'accent' : undefined, fillOpacity: 0.4 });
    d.text([x(n), 135], String(n), { size: 14 });
  }
  d.after(0.6);
  const dir = o.back ? -1 : 1;
  for (let k = 0; k < steps; k += 1) {
    const a = x(from + dir * k);
    const b = x(from + dir * (k + 1));
    d.path(
      Array.from({ length: 9 }, (_, i) => [a + ((b - a) * i) / 8, 110 - 18 * Math.sin((Math.PI * i) / 8)] as Pt),
      { role: o.back ? 'accent' : 'primary', stroke: 2.5, at: d.t + 0.55 * k, dur: 0.45 },
    );
    d.text([(a + b) / 2, 82], String(k + 1), { size: 12, role: 'ink', at: d.t + 0.55 * k + 0.3 });
  }
  d.after(0.55 * steps + 0.3);
  const land = from + dir * steps;
  ringAround(d, [x(land), 129], 17);
  d.after(0.4);
  d.text([160, 196], `${from} ${o.back ? '−' : '+'} ${steps} = ${land}`, { size: 24, role: 'primary' });
  d.after(0.6);
}

/** The same sum two ways: across (2 + 3 = 5) and down, in a column. */
export function twoWaysAddPicture(d: Draw, a: number, b: number): void {
  d.text([84, 112], `${a} + ${b} = ${a + b}`, { size: 26, role: 'primary' });
  d.after(0.8);
  d.line([160, 40], [160, 190], { role: 'grid', stroke: 2 });
  d.text([250, 72], String(a), { size: 26, anchor: 'end' });
  d.text([250, 110], `+ ${b}`, { size: 26, anchor: 'end' });
  d.line([206, 122], [256, 122], { role: 'ink', stroke: 2.5 });
  d.text([250, 156], String(a + b), { size: 26, role: 'primary', anchor: 'end', at: d.t + 0.6 });
  d.after(1.2);
}

/** A wheel with `n` in the middle and the number pairs that make it on its spokes. */
export function pairsWheelPicture(d: Draw, n: number, pairs: readonly (readonly [number, number])[]): void {
  const c: Pt = [160, 116];
  d.circle(c, 22, { role: 'accent', stroke: 3 });
  d.text([c[0], c[1] + 9], String(n), { size: 26, role: 'accent' });
  d.circle(c, 96, { role: 'ink', stroke: 2.5 });
  d.after(0.6);
  pairs.forEach(([a, b], i) => {
    const ang = -Math.PI / 2 + (2 * Math.PI * i) / pairs.length;
    const mid = ang + Math.PI / pairs.length;
    const p: Pt = [c[0] + 62 * Math.cos(mid), c[1] + 62 * Math.sin(mid) + 5];
    d.line([c[0] + 22 * Math.cos(ang), c[1] + 22 * Math.sin(ang)], [c[0] + 96 * Math.cos(ang), c[1] + 96 * Math.sin(ang)], { role: 'grid', stroke: 1.5, at: d.t + 0.4 * i });
    d.text(p, `${a}+${b}`, { size: 15, role: 'primary', at: d.t + 0.4 * i + 0.2 });
  });
  d.after(0.4 * pairs.length + 0.5);
}

// ---------------------------------------------------------------------------------------------------
// The bus song: five children, one steps out at each stop.

export const BUS_CHILDREN = 5;
const seatAt = (i: number): Pt => [56 + 38 * i, 104];

/** The bus with `inBus` children; with `getOff`, that many step out at the stop, one at a time. */
export function busPicture(d: Draw, inBus: number, o: { getOff?: number } = {}): void {
  d.rect([24, 70], [250, 150], { role: 'ink', stroke: 3, fill: 'accent', fillOpacity: 0.3 });
  d.rect([250, 96], [272, 150], { role: 'ink', stroke: 3, fill: 'accent', fillOpacity: 0.3 });
  for (let i = 0; i < BUS_CHILDREN; i += 1) {
    const [sx, sy] = seatAt(i);
    d.rect([sx - 16, sy - 22], [sx + 16, sy + 14], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.9 });
  }
  d.circle([70, 156], 13, { role: 'ink', stroke: 3, fill: 'ink', fillOpacity: 0.5 });
  d.circle([214, 156], 13, { role: 'ink', stroke: 3, fill: 'ink', fillOpacity: 0.5 });
  d.line([300, 186], [300, 112], { role: 'ink', stroke: 3 });
  d.rect([280, 90], [318, 114], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.5 });
  d.text([299, 107], { en: 'Stop', hi: 'स्टॉप' }, { size: 12 });
  d.line([10, 172], [316, 172], { role: 'grid', stroke: 2 });
  d.after(0.6);
  const off = Math.min(o.getOff ?? 0, inBus);
  for (let i = 0; i < inBus; i += 1) {
    const leaving = i >= inBus - off;
    const k = inBus - 1 - i;
    const from = seatAt(i);
    const to: Pt = [274 - 26 * k, 198];
    glyph(d, CHILD_FACE, {
      at: from,
      size: 12,
      move: leaving ? { at: d.t + 0.4 + 0.9 * k, dur: 0.7, translate: [to[0] - from[0], to[1] - from[1]] } : undefined,
    });
  }
  d.after(off > 0 ? 0.4 + 0.9 * off + 0.3 : 0.3);
  const left = inBus - off;
  d.text([136, 40], bi(`${left} in the bus`, `बस में ${left}`), { size: 18, role: 'primary' });
  d.after(0.6);
}

// ---------------------------------------------------------------------------------------------------
// Taking away.

/**
 * `total` things; `gone` of them move across a dashed line to the right. With `result`, the subtraction is written.
 * The left side is labelled "left" and the right side "gone".
 */
export function takeAwayPicture(d: Draw, item: Item, total: number, gone: number, o: { result?: boolean } = {}): void {
  const left: Box = { x: 14, y: 40, w: 190, h: 120 };
  const away: Box = { x: 230, y: 40, w: 80, h: 120 };
  const size = sizeFor(total) - 1;
  d.line([216, 30], [216, 176], { role: 'grid', stroke: 2, dash: true });
  const stay = total - gone;
  const t0 = d.t;
  for (let i = 0; i < total; i += 1) {
    const from = spotAt(i, total, left, total <= 6 ? 3 : 4);
    const k = i - stay;
    if (k >= 0) {
      const to = spotAt(k, gone, away, 2);
      put(d, item, from, size, t0 + 0.08 * i, { at: t0 + 1.2 + 0.5 * k, dur: 0.6, translate: [to[0] - from[0], to[1] - from[1]] });
    } else {
      put(d, item, from, size, t0 + 0.08 * i);
    }
  }
  d.at(t0 + 1.2 + 0.5 * gone + 0.4);
  d.text([108, 192], bi('left', 'बचे'), { size: 16, role: 'primary' });
  d.text([268, 192], bi('gone', 'गए'), { size: 16, role: 'accent' });
  d.after(0.3);
  if (o.result) {
    d.text([160, 228], `${total} − ${gone} = ${stay}`, { size: 22, role: 'primary' });
    d.after(0.6);
  }
}

/** A card of 10 dots; a cloth slides over the last `hidden` of them. */
export function hiddenDotsPicture(d: Draw, hidden: number, o: { result?: boolean } = {}): void {
  const at = (i: number): Pt => [70 + 45 * (i % 5), 80 + 50 * Math.floor(i / 5)];
  d.rect([40, 50], [280, 160], { role: 'ink', stroke: 2.5 });
  for (let i = 0; i < 10; i += 1) {
    d.circle(at(i), 12, { role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 0.85, at: d.t + 0.05 * i, dur: 0.2 });
  }
  d.after(0.9);
  if (hidden > 0) {
    const first = 10 - hidden;
    const rows = [0, 1].map(r => {
      const cells = Array.from({ length: 10 }, (_, i) => i).filter(i => i >= first && Math.floor(i / 5) === r);
      return cells;
    });
    rows.forEach(cells => {
      if (cells.length === 0) {
        return;
      }
      const a = at(cells[0] ?? 0);
      const b = at(cells[cells.length - 1] ?? 0);
      d.rect([a[0] - 21, a[1] - 22], [b[0] + 21, b[1] + 22], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.95, dur: 0.4 });
    });
    d.after(0.7);
  }
  if (o.result) {
    d.text([160, 202], bi(`${10 - hidden} seen, ${hidden} hidden`, `${10 - hidden} दिखे, ${hidden} छिपे`), { size: 18, role: 'primary' });
    d.after(0.3);
    d.text([160, 230], `10 − ${hidden} = ${10 - hidden}`, { size: 20, role: 'primary' });
    d.after(0.6);
  }
}
