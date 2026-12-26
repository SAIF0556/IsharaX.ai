/**
 * Pictures for Class 1 Maths chapter 7, Lina's Family (measurement): tall and short in a family line, near and far
 * on a hill road, long, short, thick and thin, handspans and fingers, heavier and lighter on a pan balance, and
 * which pot holds more water. Every size is a constant here, so the picture and the words agree. Our own drawings,
 * after the book's situations.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, thing } from '@/lineart/gen/figures';
import { bi, hand, ringAround, type Glyph } from '@/lineart/gen/class1/maths/kit';
import type { Bi, Pt } from '@/lineart/scene';

const GROUND = 196;

// ---------------------------------------------------------------------------------------------------
// Lina's family.

export interface Member {
  key: string;
  name: Bi;
  look: 'boy' | 'girl' | 'adult' | 'woman';
  height: number;
}

/** Lina's family in a line (heights are ours; the book only shows them). */
export const FAMILY: readonly Member[] = [
  { key: 'dada', name: bi('Dada', 'दादा'), look: 'adult', height: 140 },
  { key: 'dadi', name: bi('Dadi', 'दादी'), look: 'woman', height: 120 },
  { key: 'father', name: bi('Father', 'पिता'), look: 'adult', height: 152 },
  { key: 'mother', name: bi('Mother', 'माँ'), look: 'woman', height: 130 },
  { key: 'shanbor', name: bi('Shanbor', 'शानबोर'), look: 'boy', height: 96 },
  { key: 'lina', name: bi('Lina', 'लीना'), look: 'girl', height: 84 },
];
export const STOOL = 22;

const memberX = (i: number): number => 34 + 51 * i;

export const memberBy = (key: string): Member => FAMILY.find(m => m.key === key) ?? (FAMILY[0] as Member);
export const tallest = (): Member => FAMILY.reduce((a, b) => (b.height > a.height ? b : a));
export const shortest = (): Member => FAMILY.reduce((a, b) => (b.height < a.height ? b : a));

/**
 * The family in a line, names under them. `stool` puts Lina on a stool. `mark` draws a dashed line over that
 * member's head and rings their name.
 */
export function familyPicture(d: Draw, o: { stool?: boolean; mark?: readonly string[] } = {}): void {
  d.line([10, GROUND], [310, GROUND], { role: 'grid', stroke: 2 });
  FAMILY.forEach((m, i) => {
    const x = memberX(i);
    const lift = o.stool && m.key === 'lina' ? STOOL : 0;
    if (lift) {
      d.rect([x - 18, GROUND - lift], [x + 18, GROUND], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.4 });
    }
    front(d, { at: [x, GROUND - lift], height: m.height, look: m.look, start: d.t + 0.15 * i });
    d.text([x, GROUND + 18], m.name, { size: 12, at: d.t + 0.15 * i });
  });
  d.after(1.4);
  (o.mark ?? []).forEach((key, j) => {
    const i = FAMILY.findIndex(m => m.key === key);
    const m = FAMILY[i];
    if (!m) {
      return;
    }
    const lift = o.stool && m.key === 'lina' ? STOOL : 0;
    const top = GROUND - lift - m.height;
    d.line([10, top], [310, top], { role: j === 0 ? 'accent' : 'primary', stroke: 1.5, dash: true });
    const x = memberX(i);
    d.line([x - 20, GROUND + 25], [x + 20, GROUND + 25], { role: j === 0 ? 'accent' : 'primary', stroke: 3 });
    d.after(0.6);
  });
}

// ---------------------------------------------------------------------------------------------------
// Near and far.

/** A small shop: a box with a striped awning and an open counter. */
function shop(d: Draw, foot: Pt): void {
  const [x, y] = foot;
  d.rect([x - 20, y - 30], [x + 20, y], { role: 'ink', stroke: 2.5 });
  d.poly(
    [
      [x - 24, y - 30],
      [x - 20, y - 42],
      [x + 20, y - 42],
      [x + 24, y - 30],
    ],
    { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.6 },
  );
  [-10, 0, 10].forEach(k => d.line([x + k, y - 42], [x + k * 1.2, y - 30], { role: 'ink', stroke: 1.5 }));
  d.rect([x - 14, y - 22], [x + 14, y - 10], { role: 'ink', stroke: 2 });
}

/** Lina's house, the shop near it and the school far away on one road; arrows show near and far. */
export function nearFarPicture(d: Draw, o: { show?: 'near' | 'far' } = {}): void {
  d.path(
    [
      [14, 150],
      [120, 150],
      [200, 146],
      [306, 150],
    ],
    { role: 'grid', stroke: 6 },
  );
  thing(d, 'hut', { at: [40, 140], size: 26 });
  d.text([40, 176], bi('Lina', 'लीना'), { size: 13 });
  shop(d, [104, 140]);
  d.text([104, 176], bi('shop', 'दुकान'), { size: 13 });
  thing(d, 'school', { at: [276, 140], size: 30 });
  d.text([276, 176], bi('school', 'स्कूल'), { size: 13 });
  d.after(1);
  if (o.show === 'near') {
    d.line([56, 72], [92, 72], { role: 'primary', stroke: 3 });
    d.text([74, 60], bi('near', 'पास'), { size: 17, role: 'primary' });
  }
  if (o.show === 'far') {
    d.line([56, 50], [256, 50], { role: 'accent', stroke: 3, dash: true });
    d.text([156, 40], bi('far', 'दूर'), { size: 17, role: 'accent' });
  }
  d.after(0.8);
}

// ---------------------------------------------------------------------------------------------------
// Long, short, thick, thin.

const LETTERS = ['A', 'B', 'C', 'D'];

/** Pencils (lying, left ends lined up) of the given lengths; `ring` rings one of them. */
export function pencilsPicture(d: Draw, lengths: readonly number[], o: { ring?: number } = {}): void {
  d.line([40, 40], [40, 200], { role: 'grid', stroke: 1.5, dash: true });
  lengths.forEach((len, i) => {
    const y = 64 + 52 * i;
    const end = 40 + len;
    d.poly(
      [
        [40, y - 9],
        [end - 18, y - 9],
        [end, y],
        [end - 18, y + 9],
        [40, y + 9],
      ],
      { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.45, at: d.t + 0.3 * i, dur: 0.4 },
    );
    d.text([24, y + 6], LETTERS[i] ?? '', { size: 16, at: d.t + 0.3 * i });
  });
  d.after(0.3 * lengths.length + 0.5);
  if (o.ring !== undefined) {
    const len = lengths[o.ring] ?? 0;
    ringAround(d, [40 + len + 18, 64 + 52 * o.ring], 16);
    d.after(0.5);
  }
}

/** Books standing side by side, of the given thicknesses; `ring` rings one of them. */
export function booksPicture(d: Draw, widths: readonly number[], o: { ring?: number } = {}): void {
  d.line([20, 170], [300, 170], { role: 'grid', stroke: 2 });
  let x = 160 - (widths.reduce((s, w) => s + w, 0) + 40 * (widths.length - 1)) / 2;
  const centres: number[] = [];
  widths.forEach((w, i) => {
    d.rect([x, 70], [x + w, 170], { role: 'ink', stroke: 2.5, fill: i % 2 ? 'primary' : 'accent', fillOpacity: 0.4, at: d.t + 0.3 * i, dur: 0.3 });
    centres.push(x + w / 2);
    d.text([x + w / 2, 196], LETTERS[i] ?? '', { size: 16, at: d.t + 0.3 * i });
    x += w + 40;
  });
  d.after(0.3 * widths.length + 0.5);
  if (o.ring !== undefined) {
    ringAround(d, [centres[o.ring] ?? 160, 190], 16);
    d.after(0.5);
  }
}

/** Candles of the same height and the given widths; `ring` rings one of them. */
export function candlesPicture(d: Draw, widths: readonly number[], o: { ring?: number } = {}): void {
  const xs = widths.map((_, i) => 160 + 90 * (i - (widths.length - 1) / 2));
  widths.forEach((w, i) => {
    const x = xs[i] ?? 160;
    d.rect([x - w / 2, 80], [x + w / 2, 170], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.9, at: d.t + 0.3 * i, dur: 0.3 });
    d.line([x, 80], [x, 70], { role: 'ink', stroke: 2 });
    d.poly(
      [
        [x, 48],
        [x + 6, 62],
        [x, 70],
        [x - 6, 62],
      ],
      { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.8, at: d.t + 0.3 * i + 0.2 },
    );
    d.text([x, 196], LETTERS[i] ?? '', { size: 16, at: d.t + 0.3 * i });
  });
  d.after(0.3 * widths.length + 0.5);
  if (o.ring !== undefined) {
    ringAround(d, [xs[o.ring] ?? 160, 190], 16);
    d.after(0.5);
  }
}

/** Children of the given heights, lettered; `ring` rings one of them. */
export function childrenPicture(d: Draw, heights: readonly number[], o: { ring?: number } = {}): void {
  d.line([20, GROUND], [300, GROUND], { role: 'grid', stroke: 2 });
  heights.forEach((h, i) => {
    const x = 160 + 80 * (i - (heights.length - 1) / 2);
    front(d, { at: [x, GROUND], height: h, look: i % 2 ? 'girl' : 'boy', start: d.t + 0.3 * i });
    d.text([x, GROUND + 20], LETTERS[i] ?? '', { size: 16, at: d.t + 0.3 * i });
  });
  d.after(0.3 * heights.length + 0.6);
  if (o.ring !== undefined) {
    ringAround(d, [160 + 80 * (o.ring - (heights.length - 1) / 2), GROUND + 14], 15);
    d.after(0.5);
  }
}

// ---------------------------------------------------------------------------------------------------
// Handspans and fingers.

/** A bar `spans` handspans long, measured one span at a time, with a spread hand drawn at the first span. */
export function handspanPicture(d: Draw, spans: number, label: Bi, o: { unit?: 'hand' | 'finger' } = {}): void {
  const unit = o.unit ?? 'hand';
  const step = Math.min(unit === 'hand' ? 52 : 34, 270 / spans);
  const x0 = 160 - (step * spans) / 2;
  d.rect([x0, 130], [x0 + step * spans, 160], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.35 });
  d.text([160, 186], label, { size: 15 });
  d.after(0.5);
  glyph(d, hand(unit === 'hand' ? 5 : 1), { at: [x0 + step / 2, 82], size: unit === 'hand' ? 26 : 22 });
  d.after(0.4);
  for (let k = 0; k < spans; k += 1) {
    const a = x0 + step * k;
    const b = a + step;
    const t = d.t + 0.5 * k;
    d.path(
      Array.from({ length: 9 }, (_, i) => [a + ((b - a) * i) / 8, 124 - 14 * Math.sin((Math.PI * i) / 8)] as Pt),
      { role: 'primary', stroke: 2.5, at: t, dur: 0.4 },
    );
    d.text([(a + b) / 2, 214], String(k + 1), { size: 14, role: 'primary', at: t + 0.2 });
  }
  d.after(0.5 * spans + 0.3);
  const word = unit === 'hand' ? bi(spans === 1 ? '1 handspan' : `${spans} handspans`, `${spans} बालिश्त`) : bi(spans === 1 ? '1 finger' : `${spans} fingers`, `${spans} उँगली`);
  d.text([160, 236], word, { size: 16, role: 'primary' });
  d.after(0.5);
}

// ---------------------------------------------------------------------------------------------------
// Heavier and lighter.

/** Something on a balance pan: a glyph and its size. */
export interface Load {
  g: Glyph;
  size: number;
  word: Bi;
}

/**
 * A pan balance with `left` and `right` sitting on plates at the ends of the beam; the heavier side goes down. With
 * `ring`, the heavier (or lighter) thing is ringed.
 */
export function balancePicture(d: Draw, left: Load, right: Load, heavier: 'left' | 'right', o: { ring?: 'heavier' | 'lighter'; words?: boolean } = {}): void {
  const c: Pt = [160, 138];
  const dy = heavier === 'left' ? 18 : -18;
  const lEnd: Pt = [c[0] - 100, c[1] + dy];
  const rEnd: Pt = [c[0] + 100, c[1] - dy];
  d.poly(
    [
      [c[0], c[1]],
      [c[0] - 20, 196],
      [c[0] + 20, 196],
    ],
    { role: 'ink', stroke: 2.5, fill: 'grid', fillOpacity: 0.3 },
  );
  d.line([115, 196], [205, 196], { role: 'ink', stroke: 3 });
  d.line(lEnd, rEnd, { role: 'ink', stroke: 4 });
  d.circle(c, 5, { role: 'ink', fill: 'ink', fillOpacity: 1 });
  const plate = (e: Pt): number => e[1] - 12;
  [lEnd, rEnd].forEach(e => {
    d.line(e, [e[0], plate(e)], { role: 'ink', stroke: 3 });
    d.line([e[0] - 40, plate(e)], [e[0] + 40, plate(e)], { role: 'ink', stroke: 4 });
  });
  d.after(0.6);
  glyph(d, left.g, { at: [lEnd[0], plate(lEnd) - 2 - left.size], size: left.size });
  glyph(d, right.g, { at: [rEnd[0], plate(rEnd) - 2 - right.size], size: right.size, start: d.t + 0.3 });
  d.after(0.8);
  if (o.words !== false) {
    d.text([lEnd[0], 224], left.word, { size: 15 });
    d.text([rEnd[0], 224], right.word, { size: 15 });
    d.after(0.3);
  }
  if (o.ring) {
    const pickLeft = (o.ring === 'heavier') === (heavier === 'left');
    const e = pickLeft ? lEnd : rEnd;
    const load = pickLeft ? left : right;
    ringAround(d, [e[0], plate(e) - 2 - load.size], load.size + 10);
    d.after(0.5);
  }
}

// ---------------------------------------------------------------------------------------------------
// Holds more water.

/** A bucket filled by `count` pourings of a smaller pot; the water rises with each. */
export function fillBucketPicture(d: Draw, pot: Glyph, count: number, potWord: Bi): void {
  const bx = 240;
  d.poly(
    [
      [bx - 46, 70],
      [bx - 36, 190],
      [bx + 36, 190],
      [bx + 46, 70],
    ],
    { role: 'ink', stroke: 3 },
  );
  d.after(0.4);
  const cols = Math.min(count, 5);
  for (let k = 0; k < count; k += 1) {
    const t = d.t + 0.45 * k;
    const p: Pt = [30 + 34 * (k % cols), 78 + 46 * Math.floor(k / cols)];
    glyph(d, pot, { at: p, size: 13, start: t, dur: 0.2 });
    d.text([p[0], p[1] + 28], String(k + 1), { size: 12, role: 'primary', at: t + 0.1 });
    const level = 190 - (120 * (k + 1)) / count;
    d.line([bx - 36 - (10 * (190 - level)) / 120 + 2, level], [bx + 36 + (10 * (190 - level)) / 120 - 2, level], { role: 'primary', stroke: 2, at: t + 0.2, dur: 0.2, hideAt: k < count - 1 ? t + 0.45 + 0.2 : undefined });
  }
  d.after(0.45 * count + 0.4);
  d.text([160, 226], bi(`${count} ${potWord.en} fill the bucket`, `${count} ${potWord.hi} से बाल्टी भरी`), { size: 16, role: 'primary' });
  d.after(0.6);
}

/** Two bottles filled with the same cup: `a` cups and `b` cups. */
export function twoBottlesPicture(d: Draw, a: number, b: number, names: [Bi, Bi]): void {
  const bottles: { x: number; cups: number; h: number; name: Bi }[] = [
    { x: 90, cups: a, h: 40 + 14 * a, name: names[0] },
    { x: 230, cups: b, h: 40 + 14 * b, name: names[1] },
  ];
  bottles.forEach((bt, j) => {
    const top = 180 - bt.h;
    d.poly(
      [
        [bt.x - 8, top - 14],
        [bt.x + 8, top - 14],
        [bt.x + 8, top],
        [bt.x + 24, top + 14],
        [bt.x + 24, 180],
        [bt.x - 24, 180],
        [bt.x - 24, top + 14],
        [bt.x - 8, top],
      ],
      { role: 'ink', stroke: 2.5, at: d.t + 0.3 * j },
    );
    for (let k = 0; k < bt.cups; k += 1) {
      const y = 180 - ((k + 1) * (bt.h - 6)) / bt.cups;
      d.line([bt.x - 22, y], [bt.x + 22, y], { role: 'primary', stroke: 1.5, dash: true, at: d.t + 0.6 + 0.3 * k });
    }
    d.text([bt.x, 200], bt.name, { size: 14, at: d.t + 0.3 * j });
    d.text([bt.x, 222], bi(`${bt.cups} cups`, `${bt.cups} कप`), { size: 15, role: 'primary', at: d.t + 0.6 + 0.3 * bt.cups });
  });
  d.after(0.6 + 0.3 * Math.max(a, b) + 0.5);
}

/** Two things side by side with their names; `tick` puts a tick on one. */
export function pairPicture(d: Draw, left: Load, right: Load, o: { tick?: 'left' | 'right' } = {}): void {
  glyph(d, left.g, { at: [90, 110], size: left.size });
  glyph(d, right.g, { at: [230, 110], size: right.size, start: d.t + 0.3 });
  d.after(0.8);
  d.text([90, 200], left.word, { size: 15 });
  d.text([230, 200], right.word, { size: 15 });
  d.after(0.3);
  if (o.tick) {
    const x = o.tick === 'left' ? 90 : 230;
    const s = o.tick === 'left' ? left.size : right.size;
    ringAround(d, [x, 110], s + 12);
    d.after(0.5);
  }
}
