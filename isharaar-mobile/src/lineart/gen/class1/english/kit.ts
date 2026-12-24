/**
 * Drawing helpers for the Class 1 English (Mridang) picture lessons and quiz pictures: word cards, letter cards,
 * pointer labels, a big front-view child with named body parts, a big face, and glyphs for the book's words
 * (egg, cap, monkey, rat, lion, mango, umbrella, van...). Pure geometry on top of `Draw` and `lineart/gen/figures.ts`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animal, arc, front, glyph, thing, THING_NAMES, type AnimalKind, type Glyph, type ThingName, type ThingOptions } from '@/lineart/gen/figures';
import { FOOD } from '@/lineart/gen/class1/english/food';
import { SEASONS } from '@/lineart/gen/class1/english/seasons';
import { COLOURS } from '@/lineart/gen/class1/english/colours';
import type { Bi, Pt, Role } from '@/lineart/scene';

/** English and Hindi text. */
export const bi = (en: string, hi: string): Bi => ({ en, hi });

const txt = (t: string | Bi): string => (typeof t === 'string' ? t : t.en.length >= t.hi.length ? t.en : t.hi);

/** A card with a centred word; the width follows the text. Returns the width. */
export function card(d: Draw, c: Pt, text: string | Bi, o: Opts & { w?: number; h?: number } = {}): number {
  const size = o.size ?? 18;
  const w = o.w ?? Math.max(40, txt(text).length * size * 0.58 + 18);
  const h = o.h ?? size + 16;
  const at = o.at ?? d.t;
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at, dur: 0.3, dash: o.dash, hideAt: o.hideAt, move: o.move });
  d.text([c[0], c[1] + size * 0.36], text, { size, at: at + 0.15, role: 'ink', hideAt: o.hideAt, move: o.move });
  return w;
}

/**
 * A word with its first letter drawn apart in the accent colour and underlined (the join is exact: the first
 * letter ends where the rest begins; the centring is approximate).
 */
export function firstLetterWord(d: Draw, c: Pt, word: string, o: Opts = {}): void {
  const size = o.size ?? 20;
  const at = o.at ?? d.t;
  const w = word.length * size * 0.5;
  const x0 = c[0] - w / 2 + size * 0.55;
  d.text([x0, c[1]], word.slice(0, 1), { size, at, role: 'accent', anchor: 'end' });
  d.text([x0, c[1]], word.slice(1), { size, at, anchor: 'start' });
  d.line([x0 - size * 0.55, c[1] + 6], [x0, c[1] + 6], { role: 'accent', stroke: 3, at: at + 0.2, dur: 0.2 });
}

/** An arrow from a to b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 9;
  const at = o.at ?? d.t;
  d.line(a, b, { role: o.role ?? 'accent', stroke: o.stroke ?? 3, at, dur: 0.4, hideAt: o.hideAt, dash: o.dash });
  d.path([[b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)], b, [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)]], { role: o.role ?? 'accent', stroke: o.stroke ?? 3, at: at + 0.3, dur: 0.2, hideAt: o.hideAt });
}

/** A label joined to a point of the picture by a thin line (the word sits at `to`). */
export function pointTo(d: Draw, part: Pt, to: Pt, text: string | Bi, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const size = o.size ?? 16;
  const left = to[0] < part[0];
  const end: Pt = [to[0] + (left ? 4 : -4), to[1] - size * 0.3];
  d.line(part, end, { role: 'grid', stroke: 1.5, at, dur: 0.3 });
  d.circle(part, 3, { role: o.role ?? 'accent', fill: o.role ?? 'accent', fillOpacity: 1, stroke: 1, at, dur: 0.2 });
  d.text([to[0] + (left ? -2 : 2), to[1]], text, { size, at: at + 0.25, role: o.role === 'accent' ? 'ink' : 'ink', anchor: left ? 'end' : 'start' });
}

/** A tick and a cross (shapes differ, so colour is never the only signal). */
export function tick(d: Draw, c: Pt, at: number, s = 10): void {
  d.path([[c[0] - s, c[1]], [c[0] - s / 3, c[1] + s * 0.7], [c[0] + s, c[1] - s * 0.8]], { role: 'primary', stroke: 4, at, dur: 0.3 });
}
export function cross(d: Draw, c: Pt, at: number, s = 9): void {
  d.line([c[0] - s, c[1] - s], [c[0] + s, c[1] + s], { role: 'accent', stroke: 4, at, dur: 0.2 });
  d.line([c[0] - s, c[1] + s], [c[0] + s, c[1] - s], { role: 'accent', stroke: 4, at: at + 0.15, dur: 0.2 });
}

/** A speech bubble centred at `c` whose tail points to `tail`. */
export function say(d: Draw, c: Pt, text: string | Bi, tail: Pt, o: Opts & { w?: number } = {}): void {
  const size = o.size ?? 16;
  const w = o.w ?? Math.max(54, txt(text).length * size * 0.56 + 20);
  const h = size + 18;
  const at = o.at ?? d.t;
  const x0 = c[0] - w / 2;
  const x1 = c[0] + w / 2;
  const y0 = c[1] - h / 2;
  const y1 = c[1] + h / 2;
  const below = tail[1] > y1;
  const bx = Math.min(x1 - 22, Math.max(x0 + 10, tail[0] - 6));
  const pts: Pt[] = below
    ? [[x0, y0], [x1, y0], [x1, y1], [bx + 14, y1], tail, [bx, y1], [x0, y1]]
    : [[x0, y0], [bx, y0], tail, [bx + 14, y0], [x1, y0], [x1, y1], [x0, y1]];
  d.poly(pts, { stroke: 2.5, at, dur: 0.4, hideAt: o.hideAt });
  d.text([c[0], c[1] + size * 0.36], text, { size, at: at + 0.3, hideAt: o.hideAt });
}

/**
 * A word as letter tiles centred at `c`. The tile at `gap` starts empty and its letter appears (accent) at
 * `fillAt` (omit it to leave the gap empty). Returns the tile centres.
 */
export function tiles(d: Draw, c: Pt, word: string, o: Opts & { gap?: number; fillAt?: number; tile?: number } = {}): Pt[] {
  const s = o.tile ?? 28;
  const at = o.at ?? d.t;
  const n = word.length;
  const centres: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const x = c[0] + (i - (n - 1) / 2) * (s + 4);
    centres.push([x, c[1]]);
    const isGap = i === o.gap;
    d.rect([x - s / 2, c[1] - s / 2], [x + s / 2, c[1] + s / 2], { role: isGap ? 'accent' : 'ink', stroke: isGap ? 3 : 2, dash: isGap, at: at + i * 0.1, dur: 0.2 });
    if (!isGap) {
      d.text([x, c[1] + s * 0.3], word[i] ?? '', { size: s * 0.75, at: at + i * 0.1 + 0.1 });
    } else if (o.fillAt !== undefined) {
      d.text([x, c[1] + s * 0.3], word[i] ?? '', { size: s * 0.75, at: o.fillAt, role: 'accent' });
    }
  }
  return centres;
}

/** x positions of `n` things spread evenly around the middle, `step` apart. */
export const spread = (n: number, step = 100, mid = 160): number[] => Array.from({ length: n }, (_, i) => mid + (i - (n - 1) / 2) * step);

/**
 * A row of pictures with their words under them. With `letter`, a letter card sits on top and each word's first
 * letter is marked. `mark` rings one picture (the answer). Returns the x positions.
 */
export function picRow(d: Draw, words: readonly string[], o: { letter?: string; y?: number; size?: number; at?: number; every?: number; first?: boolean; mark?: number; step?: number; gap?: number; text?: number } = {}): number[] {
  const at = o.at ?? d.t;
  const every = o.every ?? 0.5;
  const size = o.size ?? (words.length > 3 ? 24 : 28);
  const y = o.y ?? (o.letter ? 108 : 95);
  const xs = spread(words.length, o.step ?? (words.length > 3 ? 76 : 100));
  const gap = o.gap ?? 44;
  const ts = o.text ?? (words.length > 3 ? 16 : 18);
  if (o.letter) {
    card(d, [160, 34], o.letter, { size: 30, w: 52, h: 46, at });
  }
  words.forEach((word, i) => {
    const t = at + 0.3 + i * every;
    pic(d, word, [xs[i] ?? 0, y], size, t);
    if (o.letter || o.first) {
      firstLetterWord(d, [xs[i] ?? 0, y + size + gap], word, { size: ts, at: t + 0.2 });
    } else {
      d.text([xs[i] ?? 0, y + size + gap], word, { size: ts, at: t + 0.2 });
    }
  });
  if (o.mark !== undefined) {
    const x = xs[o.mark] ?? 0;
    const t = at + 0.5 + words.length * every;
    d.rect([x - size - 8, y - size - 8], [x + size + 8, y + size + gap + 10], { role: 'accent', dash: true, stroke: 3, at: t });
  }
  return xs;
}

/** Stroke letters (for mirror pictures): unit-box polylines of H, A, B and C. */
export const STROKE_LETTERS: Record<'H' | 'A' | 'B' | 'C', Pt[][]> = {
  H: [[[-0.5, -0.8], [-0.5, 0.8]], [[0.5, -0.8], [0.5, 0.8]], [[-0.5, 0], [0.5, 0]]],
  A: [[[-0.55, 0.8], [0, -0.8], [0.55, 0.8]], [[-0.32, 0.18], [0.32, 0.18]]],
  B: [[[-0.45, -0.8], [-0.45, 0.8]], [[-0.45, -0.8], [0.1, -0.8], ...arc([0.1, -0.4], 0.4, 270, 450, 8), [-0.45, 0]], [[-0.45, 0], [0.15, 0], ...arc([0.15, 0.4], 0.4, 270, 450, 8), [-0.45, 0.8]]],
  C: [arc([0.05, 0], 0.65, 45, 315, 16, 0.8)],
};

/** Draws a stroke letter centred at `c`, `size` tall halves; `mirror` flips it left to right. */
export function strokeLetter(d: Draw, letter: keyof typeof STROKE_LETTERS, c: Pt, size: number, o: Opts & { mirror?: boolean } = {}): void {
  const f = o.mirror ? -1 : 1;
  STROKE_LETTERS[letter].forEach((pts, i) =>
    d.path(pts.map(([x, y]) => [c[0] + f * x * size, c[1] + y * size] as Pt), { stroke: o.stroke ?? 6, role: o.role ?? 'ink', at: (o.at ?? d.t) + i * 0.15, dur: 0.3, move: o.move, dash: o.dash }),
  );
}

/** Points of the big child, for labels. */
export interface BodyPoints {
  head: Pt;
  eyes: [Pt, Pt];
  ears: [Pt, Pt];
  nose: Pt;
  mouth: Pt;
  shoulders: [Pt, Pt];
  arms: [Pt, Pt];
  hands: [Pt, Pt];
  knees: [Pt, Pt];
  legs: [Pt, Pt];
  feet: [Pt, Pt];
  toes: [Pt, Pt];
}

/**
 * A big front-view child standing with feet at (cx, footY), `h` tall (head top to feet), with a face, ears,
 * shoulders, hands, knees and feet a learner can point at. Returns the points of each part.
 */
export function bigChild(d: Draw, cx: number, footY: number, h: number, o: Opts & { arms?: 'down' | 'up' | 'clap'; girl?: boolean } = {}): BodyPoints {
  const s = h / 180;
  const P = (x: number, y: number): Pt => [cx + x * s, footY - 180 * s + y * s];
  const at = o.at ?? d.t;
  const st = 3;
  const headC = P(0, 30);
  const r = 26 * s;
  d.circle(headC, r, { stroke: st, at, dur: 0.4 });
  // Ears.
  d.path(arc(P(-26, 31), 6 * s, 90, 270, 6), { stroke: 2.5, at, dur: 0.3 });
  d.path(arc(P(26, 31), 6 * s, -90, 90, 6), { stroke: 2.5, at, dur: 0.3 });
  // Eyes, nose, mouth.
  d.circle(P(-9, 26), 3.5 * s, { stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.2, dur: 0.2 });
  d.circle(P(9, 26), 3.5 * s, { stroke: 2, fill: 'ink', fillOpacity: 1, at: at + 0.2, dur: 0.2 });
  d.path([P(0, 29), P(-3, 37), P(3, 37)], { stroke: 2, at: at + 0.25, dur: 0.2 });
  d.path(arc(P(0, 40), 8 * s, 20, 160, 8, 5 * s), { stroke: 2.5, at: at + 0.3, dur: 0.2 });
  if (o.girl) {
    d.path([P(-24, 18), P(-30, 44), P(-26, 56)], { stroke: 3, at, dur: 0.3 });
    d.path([P(24, 18), P(30, 44), P(26, 56)], { stroke: 3, at, dur: 0.3 });
  }
  // Neck, body.
  d.line(P(0, 56), P(0, 64), { stroke: st, at: at + 0.3, dur: 0.2 });
  d.poly([P(-26, 66), P(26, 66), P(22, 118), P(-22, 118)], { stroke: st, at: at + 0.35, dur: 0.4 });
  // Arms.
  const arms = o.arms ?? 'down';
  const handL = arms === 'up' ? P(-48, 6) : arms === 'clap' ? P(-4, 74) : P(-40, 120);
  const handR = arms === 'up' ? P(48, 6) : arms === 'clap' ? P(4, 74) : P(40, 120);
  const elbowL = arms === 'up' ? P(-44, 44) : arms === 'clap' ? P(-40, 98) : P(-36, 94);
  const elbowR = arms === 'up' ? P(44, 44) : arms === 'clap' ? P(40, 98) : P(36, 94);
  d.path([P(-26, 68), elbowL, handL], { stroke: st, at: at + 0.45, dur: 0.3 });
  d.path([P(26, 68), elbowR, handR], { stroke: st, at: at + 0.45, dur: 0.3 });
  d.circle(handL, 6 * s, { stroke: 2.5, at: at + 0.6, dur: 0.2 });
  d.circle(handR, 6 * s, { stroke: 2.5, at: at + 0.6, dur: 0.2 });
  // Legs.
  d.path([P(-12, 118), P(-14, 148), P(-14, 176)], { stroke: st, at: at + 0.6, dur: 0.3 });
  d.path([P(12, 118), P(14, 148), P(14, 176)], { stroke: st, at: at + 0.6, dur: 0.3 });
  d.path([P(-14, 176), P(-30, 180), P(-12, 180)], { stroke: st, at: at + 0.75, dur: 0.2 });
  d.path([P(14, 176), P(30, 180), P(12, 180)], { stroke: st, at: at + 0.75, dur: 0.2 });
  d.t = Math.max(d.t, at + 0.9);
  return {
    head: P(0, 6),
    eyes: [P(-9, 26), P(9, 26)],
    ears: [P(-30, 31), P(30, 31)],
    nose: P(0, 34),
    mouth: P(0, 43),
    shoulders: [P(-24, 68), P(24, 68)],
    arms: [arms === 'down' ? P(-33, 84) : P(-38, 60), arms === 'down' ? P(33, 84) : P(38, 60)],
    hands: [handL, handR],
    knees: [P(-14, 148), P(14, 148)],
    legs: [P(-13, 132), P(13, 132)],
    feet: [P(-22, 179), P(22, 179)],
    toes: [P(-29, 179), P(29, 179)],
  };
}

/** Points of the big face. */
export interface FacePoints {
  eyes: [Pt, Pt];
  ears: [Pt, Pt];
  nose: Pt;
  mouth: Pt;
  cheeks: [Pt, Pt];
  tongue: Pt;
  head: Pt;
}

/** A big face centred at `c` with radius `r` (eyes, ears, nose, cheeks, an open mouth and a tongue). */
export function bigFace(d: Draw, c: Pt, r: number, o: Opts & { tongue?: boolean } = {}): FacePoints {
  const at = o.at ?? d.t;
  const P = (x: number, y: number): Pt => [c[0] + x * r, c[1] + y * r];
  d.circle(c, r, { stroke: 3, at, dur: 0.4 });
  d.path(arc(P(-1, 0.05), 0.2 * r, 90, 270, 8), { stroke: 3, at: at + 0.2, dur: 0.3 });
  d.path(arc(P(1, 0.05), 0.2 * r, -90, 90, 8), { stroke: 3, at: at + 0.2, dur: 0.3 });
  ([-0.38, 0.38] as const).forEach(x => {
    d.path(arc(P(x, -0.18), 0.17 * r, 0, 360, 12, 0.11 * r), { stroke: 2.5, at: at + 0.3, dur: 0.3 });
    d.circle(P(x, -0.18), 0.06 * r, { stroke: 1.5, fill: 'ink', fillOpacity: 1, at: at + 0.35, dur: 0.2 });
    d.path([P(x - 0.18, -0.4), P(x + 0.15, -0.43)], { stroke: 2.5, at: at + 0.35, dur: 0.2 });
  });
  d.path([P(0, -0.12), P(-0.1, 0.18), P(0.08, 0.2)], { stroke: 2.5, at: at + 0.45, dur: 0.3 });
  ([-0.55, 0.55] as const).forEach(x => d.circle(P(x, 0.25), 0.13 * r, { role: 'accent', dash: true, stroke: 2, at: at + 0.5, dur: 0.2 }));
  d.poly(arc(P(0, 0.4), 0.3 * r, 0, 180, 10, 0.2 * r).concat([P(-0.3, 0.4)]), { stroke: 2.5, at: at + 0.55, dur: 0.3 });
  if (o.tongue !== false) {
    d.path(arc(P(0, 0.52), 0.12 * r, 0, 180, 8, 0.07 * r), { role: 'accent', stroke: 2.5, at: at + 0.7, dur: 0.2 });
  }
  d.t = Math.max(d.t, at + 0.9);
  return { eyes: [P(-0.38, -0.18), P(0.38, -0.18)], ears: [P(-1.1, 0.05), P(1.1, 0.05)], nose: P(0, 0.1), mouth: P(0.2, 0.47), cheeks: [P(-0.55, 0.25), P(0.55, 0.25)], tongue: P(0, 0.56), head: P(0, -1) };
}

// ---------------------------------------------------------------------------------------------------
// Glyphs (unit box -1..1, y down). Draw with `glyph(d, egg, { at, size })` or `thingOf(d, 'egg', ...)`.

const egg: Glyph = p => p.line(arc([0, 0.15], 0.62, 180, 360, 10, 0.95).concat(arc([0, 0.15], 0.62, 0, 180, 10, 0.75)), 'ink', 3, true);
const capHat: Glyph = p => {
  p.line(arc([0, 0.25], 0.62, 180, 360, 12, 0.6), 'accent', 3, true, 'accent');
  p.line([[0.5, 0.25], [1, 0.35], [0.95, 0.45], [0.4, 0.38]], 'accent', 3, true);
  p.ring([0, -0.36], 0.07, 'ink', 2);
};
const balloon: Glyph = p => {
  p.line(arc([0, -0.3], 0.5, 0, 360, 16, 0.62), 'accent', 3, true, 'accent');
  p.line([[-0.08, 0.38], [0.08, 0.38], [0, 0.3]], 'accent', 2, true);
  p.line([[0, 0.38], [0.12, 0.6], [-0.08, 0.8], [0.05, 1]], 'ink', 2);
};
const clock: Glyph = p => {
  p.ring([0, 0], 0.85, 'ink', 3);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    p.line([[0.68 * Math.cos(a), 0.68 * Math.sin(a)], [0.8 * Math.cos(a), 0.8 * Math.sin(a)]], 'ink', 2);
  }
  p.line([[0, 0], [0, -0.55]], 'ink', 3);
  p.line([[0, 0], [0.38, 0.1]], 'accent', 3);
};
const axe: Glyph = p => {
  p.line([[-0.45, 0.95], [0.35, -0.6]], 'ink', 4);
  p.line([[0.15, -0.75], [0.75, -0.45], [0.55, -0.05], [0.35, -0.3]], 'ink', 3, true);
};
const hand: Glyph = p =>
  p.line(
    [
      [-0.36, 0.95], [-0.46, 0.35], [-0.82, 0.02], [-0.72, -0.12], [-0.42, 0.08],
      [-0.42, -0.52], [-0.32, -0.64], [-0.22, -0.52], [-0.21, -0.02],
      [-0.21, -0.78], [-0.1, -0.9], [0.01, -0.78], [0.01, -0.02],
      [0.02, -0.72], [0.12, -0.84], [0.22, -0.72], [0.22, 0.0],
      [0.23, -0.46], [0.32, -0.58], [0.42, -0.46], [0.44, 0.3], [0.36, 0.95],
    ],
    'ink', 3, true,
  );
const tap: Glyph = p => {
  p.line([[-1, -0.45], [0.3, -0.45], [0.3, 0.05], [0.1, 0.05], [0.1, -0.2], [-1, -0.2]], 'ink', 3, true);
  p.line([[-0.25, -0.45], [-0.25, -0.75]], 'ink', 3);
  p.line([[-0.5, -0.75], [0, -0.75]], 'ink', 4);
};
const soap: Glyph = p => {
  p.line([[-0.75, 0.1], [0.75, 0.1], [0.75, 0.6], [-0.75, 0.6]], 'ink', 3, true, 'tint');
  p.ring([-0.3, -0.25], 0.16, 'primary', 2);
  p.ring([0.1, -0.45], 0.12, 'primary', 2);
  p.ring([0.4, -0.2], 0.18, 'primary', 2);
};
const goat: Glyph = p => {
  p.line(arc([-0.1, 0.15], 0.55, 0, 360, 14, 0.3), 'ink', 3, true);
  [-0.5, -0.3, 0.15, 0.35].forEach(x => p.line([[x, 0.4], [x, 1]], 'ink', 3));
  p.line([[0.38, 0.0], [0.6, -0.35]], 'ink', 3);
  p.line([[0.5, -0.5], [0.92, -0.32], [0.88, -0.22], [0.55, -0.28]], 'ink', 3, true);
  p.line([[0.58, -0.5], [0.48, -0.82], [0.32, -0.88]], 'ink', 2.5);
  p.line([[0.82, -0.22], [0.8, -0.05]], 'ink', 2);
  p.line([[-0.65, 0.05], [-0.82, -0.12]], 'ink', 2.5);
};
const iceCube: Glyph = p => {
  p.line([[-0.6, -0.2], [0.3, -0.2], [0.3, 0.7], [-0.6, 0.7]], 'ink', 3, true);
  p.line([[-0.6, -0.2], [-0.25, -0.55], [0.65, -0.55], [0.3, -0.2]], 'ink', 3);
  p.line([[0.65, -0.55], [0.65, 0.35], [0.3, 0.7]], 'ink', 3);
  p.line([[-0.4, 0.0], [-0.2, 0.0]], 'primary', 2);
};
const jug: Glyph = p => {
  p.line([[-0.42, -0.6], [-0.55, 0.85], [0.5, 0.85], [0.4, -0.6]], 'ink', 3, true);
  p.line([[-0.42, -0.6], [-0.7, -0.8]], 'ink', 3);
  p.line(arc([0.48, 0.05], 0.35, -80, 80, 8), 'ink', 3);
};
const lion: Glyph = p => {
  const mane: Array<[number, number]> = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i * Math.PI) / 12;
    const rr = i % 2 === 0 ? 0.95 : 0.75;
    mane.push([rr * Math.cos(a), rr * Math.sin(a)]);
  }
  p.line(mane, 'accent', 3, true);
  p.ring([0, 0], 0.55, 'ink', 3);
  p.ring([-0.2, -0.12], 0.06, 'ink', 2, true);
  p.ring([0.2, -0.12], 0.06, 'ink', 2, true);
  p.line([[-0.1, 0.08], [0.1, 0.08], [0, 0.2]], 'ink', 2.5, true, 'ink');
  p.line([[0, 0.2], [0, 0.3], [-0.15, 0.36]], 'ink', 2);
  p.line([[0, 0.3], [0.15, 0.36]], 'ink', 2);
};
const mango: Glyph = p => {
  p.line([[-0.2, -0.6], [0.35, -0.55], [0.7, -0.1], [0.6, 0.45], [0.1, 0.72], [-0.45, 0.5], [-0.62, 0.0], [-0.5, -0.42]], 'accent', 3, true, 'accent');
  p.line([[-0.15, -0.6], [-0.1, -0.82]], 'ink', 2.5);
  p.line([[-0.1, -0.82], [0.3, -0.98], [0.52, -0.82], [0.15, -0.7]], 'primary', 2.5, true);
};
const orange: Glyph = p => {
  p.ring([0, 0.1], 0.72, 'accent', 3, false);
  p.line([[0, -0.62], [0.05, -0.82]], 'ink', 2.5);
  p.line([[0.05, -0.8], [0.4, -0.95], [0.55, -0.78], [0.2, -0.68]], 'primary', 2.5, true);
  ([[-0.3, 0.0], [0.25, 0.25], [-0.1, 0.45], [0.3, -0.2]] as Pt[]).forEach(c => p.ring(c, 0.04, 'accent', 1.5, true));
};
const nose: Glyph = p => {
  p.ring([0, 0], 0.85, 'ink', 3);
  p.ring([-0.3, -0.25], 0.08, 'ink', 2, true);
  p.ring([0.3, -0.25], 0.08, 'ink', 2, true);
  p.line([[0, -0.15], [-0.18, 0.25], [0.15, 0.28]], 'accent', 4);
  p.line(arc([0, 0.4], 0.25, 20, 160, 8, 0.12), 'ink', 2.5);
};
const parrot: Glyph = p => {
  p.line([[0.2, -0.55], [0.45, -0.2], [0.35, 0.3], [0.0, 0.55], [-0.2, 0.3], [-0.1, -0.3]], 'primary', 3, true);
  p.ring([0.25, -0.62], 0.22, 'primary', 3);
  p.line([[0.45, -0.7], [0.62, -0.6], [0.55, -0.42], [0.45, -0.5]], 'accent', 3, true, 'accent');
  p.ring([0.3, -0.68], 0.04, 'ink', 1.5, true);
  p.line([[0.0, 0.55], [-0.35, 1.0]], 'primary', 3);
  p.line([[0.08, 0.5], [-0.2, 1.0]], 'primary', 3);
  p.line([[-0.1, -0.1], [0.1, 0.3]], 'primary', 2);
};
const quilt: Glyph = p => {
  p.line([[-0.85, -0.6], [0.85, -0.6], [0.85, 0.6], [-0.85, 0.6]], 'ink', 3, true);
  [-0.28, 0.28].forEach(x => p.line([[x, -0.6], [x, 0.6]], 'grid', 2));
  p.line([[-0.85, 0], [0.85, 0]], 'grid', 2);
  p.line([[-0.85, -0.6], [-0.28, 0]], 'accent', 2);
  p.line([[0.28, 0], [0.85, 0.6]], 'accent', 2);
  p.line([[-0.28, 0.6], [0.28, 0]], 'primary', 2);
};
const rat: Glyph = p => {
  p.line(arc([-0.1, 0.55], 0.5, 0, 360, 14, 0.3), 'ink', 3, true);
  p.line([[0.3, 0.38], [0.85, 0.66], [0.32, 0.78]], 'ink', 3, true);
  p.ring([0.32, 0.3], 0.13, 'ink', 2.5);
  p.ring([0.55, 0.56], 0.04, 'ink', 1.5, true);
  p.line([[-0.6, 0.6], [-0.82, 0.45], [-0.95, 0.2], [-0.82, 0.02]], 'ink', 2.5);
  p.line([[-0.3, 0.82], [-0.3, 1]], 'ink', 2.5);
  p.line([[0.15, 0.82], [0.15, 1]], 'ink', 2.5);
};
const umbrella: Glyph = p => {
  const top = arc([0, 0], 0.9, 180, 360, 16, 0.65);
  const edge: Array<[number, number]> = [];
  for (let k = 0; k < 4; k++) {
    const x = 0.9 - 0.225 - k * 0.45;
    arc([x, 0], 0.225, 0, -180, 6, 0.12).forEach(q => edge.push([q[0], q[1]]));
  }
  p.line([...top, ...edge], 'accent', 3, true);
  p.line([[0, -0.65], [0, 0.8]], 'ink', 3);
  p.line(arc([-0.15, 0.8], 0.15, 0, 180, 6), 'ink', 3);
};
const van: Glyph = p => {
  p.line([[-0.95, 0.5], [-0.95, -0.45], [0.35, -0.45], [0.62, -0.08], [0.95, 0.0], [0.95, 0.5]], 'ink', 3, true);
  p.line([[-0.82, -0.32], [-0.4, -0.32], [-0.4, -0.05], [-0.82, -0.05]], 'ink', 2.5, true);
  p.line([[-0.28, -0.32], [0.14, -0.32], [0.14, -0.05], [-0.28, -0.05]], 'ink', 2.5, true);
  p.line([[0.26, -0.32], [0.48, -0.06], [0.26, -0.06]], 'ink', 2.5, true);
  p.ring([-0.55, 0.55], 0.2, 'ink', 3);
  p.ring([0.55, 0.55], 0.2, 'ink', 3);
};
const well: Glyph = p => {
  p.line(arc([0, 0.15], 0.7, 0, 360, 16, 0.18), 'ink', 3, true);
  p.line([[-0.7, 0.15], [-0.7, 0.85]], 'ink', 3);
  p.line([[0.7, 0.15], [0.7, 0.85]], 'ink', 3);
  p.line(arc([0, 0.85], 0.7, 0, 180, 10, 0.15), 'ink', 3);
  [0.4, 0.65].forEach(y => p.line([[-0.7, y], [0.7, y]], 'grid', 2));
  p.line([[-0.55, 0.1], [-0.55, -0.8]], 'ink', 3);
  p.line([[0.55, 0.1], [0.55, -0.8]], 'ink', 3);
  p.line([[-0.7, -0.8], [0.7, -0.8]], 'ink', 3);
  p.line([[0, -0.8], [0, -0.3]], 'ink', 1.5);
  p.line([[-0.12, -0.3], [0.12, -0.3], [0.09, -0.1], [-0.09, -0.1]], 'ink', 2, true);
};
const xray: Glyph = p => {
  p.line([[-0.8, -0.9], [0.8, -0.9], [0.8, 0.9], [-0.8, 0.9]], 'ink', 3, true, 'tint');
  p.line([[-0.25, 0.45], [0.25, -0.45]], 'ink', 5);
  ([[-0.32, 0.55], [-0.18, 0.6], [0.18, -0.6], [0.32, -0.55]] as Pt[]).forEach(c => p.ring(c, 0.1, 'ink', 2.5));
};
const yarn: Glyph = p => {
  p.ring([0, 0], 0.7, 'accent', 3);
  p.line(arc([-0.35, 0.1], 0.55, -60, 60, 8), 'accent', 2);
  p.line(arc([0.0, 0.2], 0.55, -80, 30, 8), 'accent', 2);
  p.line(arc([0.3, -0.3], 0.5, 100, 200, 8), 'accent', 2);
  p.line([[0.6, 0.4], [0.85, 0.75], [0.7, 0.95]], 'accent', 2);
};
const zebra: Glyph = p => {
  p.line(arc([-0.1, 0.1], 0.6, 0, 360, 14, 0.3), 'ink', 3, true);
  [-0.55, -0.35, 0.15, 0.35].forEach(x => p.line([[x, 0.35], [x, 1]], 'ink', 3));
  p.line([[0.4, -0.05], [0.62, -0.6], [0.95, -0.4], [0.88, -0.3], [0.58, -0.38], [0.48, 0.1]], 'ink', 3, true);
  [-0.45, -0.25, -0.05, 0.15].forEach(x => p.line([[x, -0.15], [x + 0.06, 0.32]], 'ink', 3));
  p.line([[0.55, -0.45], [0.6, -0.2]], 'ink', 2.5);
  p.line([[-0.7, 0.05], [-0.88, 0.35]], 'ink', 2.5);
};

const foot: Glyph = p => {
  p.line([[-0.45, -0.95], [-0.45, 0.35], [-0.62, 0.55], [-0.55, 0.8], [0.85, 0.8], [0.95, 0.62], [0.75, 0.45], [0.05, 0.25], [-0.05, -0.95]], 'ink', 3, true);
};
const bee: Glyph = p => {
  p.ring([-0.15, -0.35], 0.25, 'grid', 2.5);
  p.ring([0.2, -0.35], 0.25, 'grid', 2.5);
  p.line(arc([0, 0.15], 0.6, 0, 360, 14, 0.38), 'ink', 3, true, 'accent');
  [-0.2, 0.1].forEach(x => p.line([[x, -0.2], [x, 0.5]], 'ink', 3));
  p.ring([0.72, 0.1], 0.17, 'ink', 2.5);
  p.line([[-0.6, 0.15], [-0.85, 0.15]], 'ink', 2.5);
};
const cart: Glyph = p => {
  p.line([[-0.8, -0.35], [0.5, -0.35], [0.5, 0.3], [-0.8, 0.3]], 'ink', 3, true);
  p.ring([-0.45, 0.52], 0.22, 'ink', 3);
  p.ring([0.2, 0.52], 0.22, 'ink', 3);
  p.line([[0.5, -0.2], [0.95, -0.55]], 'ink', 3);
};
const door: Glyph = p => {
  p.line([[-0.5, -0.95], [0.5, -0.95], [0.5, 0.95], [-0.5, 0.95]], 'ink', 3, true);
  p.line([[-0.32, -0.75], [0.32, -0.75], [0.32, -0.1], [-0.32, -0.1]], 'grid', 2, true);
  p.ring([0.32, 0.15], 0.07, 'accent', 2.5, true);
};
const den: Glyph = p => {
  p.line(arc([0, 0.9], 0.95, 180, 360, 14, 1.5), 'ink', 3);
  p.line(arc([0, 0.9], 0.42, 180, 360, 10, 0.7), 'ink', 3, true, 'ink');
  p.line([[-1, 0.9], [1, 0.9]], 'grid', 2);
};
const ear: Glyph = p => {
  p.line(arc([0, 0], 0.55, -110, 200, 16, 0.85), 'ink', 3);
  p.line(arc([0.05, 0.0], 0.28, -90, 170, 10, 0.5), 'ink', 2.5);
};
const arm: Glyph = p => {
  p.line([[-0.95, 0.3], [0.2, 0.3], [0.55, 0.05], [0.62, -0.45]], 'ink', 3);
  p.line([[-0.95, 0.75], [0.35, 0.75], [0.9, 0.4], [1, -0.45]], 'ink', 3);
  p.ring([0.82, -0.62], 0.22, 'ink', 3);
  p.line(arc([-0.35, 0.3], 0.38, 180, 360, 8, 0.28), 'ink', 3);
};
const comb: Glyph = p => {
  p.line([[-0.9, -0.3], [0.9, -0.3], [0.9, -0.05], [-0.9, -0.05]], 'ink', 3, true);
  for (let i = 0; i < 9; i++) {
    const x = -0.8 + i * 0.2;
    p.line([[x, -0.05], [x, 0.35]], 'ink', 2);
  }
};
const gate: Glyph = p => {
  p.line([[-0.9, 1], [-0.9, -0.8]], 'ink', 4);
  p.line([[0.9, 1], [0.9, -0.8]], 'ink', 4);
  [-0.5, -0.1, 0.3].forEach(y => p.line([[-0.9, y], [0.9, y]], 'ink', 2.5));
  [-0.45, 0, 0.45].forEach(x => p.line([[x, -0.6], [x, 0.8]], 'ink', 2.5));
};
const iron: Glyph = p => {
  p.line([[-0.85, 0.45], [0.9, 0.45], [0.55, -0.15], [-0.6, -0.15]], 'ink', 3, true);
  p.line([[-0.35, -0.15], [-0.25, -0.55], [0.35, -0.55], [0.4, -0.15]], 'ink', 3);
};
const inkpot: Glyph = p => {
  p.line([[-0.55, -0.2], [0.55, -0.2], [0.65, 0.8], [-0.65, 0.8]], 'ink', 3, true);
  p.line([[-0.25, -0.2], [-0.25, -0.5], [0.25, -0.5], [0.25, -0.2]], 'ink', 3);
  p.line([[-0.5, 0.35], [0.5, 0.35]], 'primary', 2);
};
const jacket: Glyph = p => {
  p.line([[-0.3, -0.85], [-0.85, -0.55], [-0.95, 0.4], [-0.6, 0.4], [-0.55, 0.9], [0.55, 0.9], [0.6, 0.4], [0.95, 0.4], [0.85, -0.55], [0.3, -0.85], [0, -0.55]], 'ink', 3, true);
  p.line([[0, -0.55], [0, 0.9]], 'ink', 2.5);
  [-0.2, 0.15, 0.5].forEach(y => p.ring([0.12, y], 0.05, 'ink', 1.5, true));
};
const jackfruit: Glyph = p => {
  p.line(arc([0, 0.1], 0.6, 0, 360, 16, 0.85), 'primary', 3, true);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      p.ring([-0.3 + c * 0.3 + (r % 2) * 0.12, -0.4 + r * 0.32], 0.05, 'primary', 1.5, true);
    }
  }
  p.line([[0, -0.75], [0.05, -0.98]], 'ink', 3);
};
const fox: Glyph = p => {
  p.line(arc([-0.15, 0.3], 0.55, 0, 360, 14, 0.3), 'accent', 3, true);
  p.line([[0.3, 0.1], [0.38, -0.55], [0.6, -0.2], [0.98, 0.15], [0.55, 0.3]], 'accent', 3, true);
  p.ring([0.55, -0.02], 0.06, 'ink', 1.5, true);
  p.line([[-0.65, 0.25], [-1, -0.2], [-0.98, 0.45], [-0.65, 0.4]], 'accent', 3, true);
  p.line([[-0.3, 0.6], [-0.3, 1]], 'ink', 3);
  p.line([[0.1, 0.6], [0.1, 1]], 'ink', 3);
};
const pen: Glyph = p => {
  p.line([[-0.9, 0.55], [0.55, -0.45], [0.7, -0.25], [-0.75, 0.75]], 'ink', 3, true);
  p.line([[-0.9, 0.55], [-1, 0.85], [-0.75, 0.75]], 'ink', 2.5);
  p.line([[0.2, -0.35], [0.5, -0.7]], 'ink', 2.5);
};
const bus: Glyph = p => {
  p.line([[-0.95, 0.5], [-0.95, -0.55], [0.95, -0.55], [0.95, 0.5]], 'ink', 3, true);
  for (let i = 0; i < 4; i++) {
    const x = -0.82 + i * 0.44;
    p.line([[x, -0.4], [x + 0.32, -0.4], [x + 0.32, -0.05], [x, -0.05]], 'ink', 2, true);
  }
  p.ring([-0.55, 0.55], 0.18, 'ink', 3);
  p.ring([0.55, 0.55], 0.18, 'ink', 3);
};
const ship: Glyph = p => {
  p.line([[-0.95, 0.15], [0.95, 0.15], [0.65, 0.6], [-0.7, 0.6]], 'ink', 3, true);
  p.line([[-0.5, 0.15], [-0.5, -0.25], [0.4, -0.25], [0.4, 0.15]], 'ink', 3);
  p.line([[0.0, -0.25], [0.0, -0.6], [0.25, -0.6], [0.25, -0.25]], 'ink', 3);
  p.line([[-0.95, 0.8], [-0.6, 0.7], [-0.3, 0.8], [0.0, 0.7], [0.3, 0.8], [0.6, 0.7], [0.95, 0.8]], 'primary', 2);
};
const kettle: Glyph = p => {
  p.line(arc([0, 0.3], 0.65, 180, 360, 12, 0.7).concat([[0.65, 0.3], [0.55, 0.75], [-0.55, 0.75], [-0.65, 0.3]]), 'ink', 3, true);
  p.line([[0.55, 0.1], [0.95, -0.25]], 'ink', 3);
  p.line(arc([0, -0.3], 0.4, 180, 360, 8, 0.35), 'ink', 3);
};
const key: Glyph = p => {
  p.ring([-0.55, 0], 0.32, 'accent', 3);
  p.line([[-0.23, 0], [0.9, 0], [0.9, 0.3]], 'accent', 3);
  p.line([[0.6, 0], [0.6, 0.25]], 'accent', 3);
};
const lemon: Glyph = p => {
  p.line(arc([0, 0], 0.7, 0, 360, 16, 0.48).concat([]), 'accent', 3, true);
  p.line([[-0.7, 0], [-0.9, -0.05]], 'accent', 3);
  p.line([[0.7, 0], [0.9, 0.05]], 'accent', 3);
};
const owl: Glyph = p => {
  p.line(arc([0, 0.25], 0.6, 0, 360, 16, 0.75), 'ink', 3, true);
  p.line([[-0.45, -0.3], [-0.5, -0.65], [-0.2, -0.45]], 'ink', 2.5);
  p.line([[0.45, -0.3], [0.5, -0.65], [0.2, -0.45]], 'ink', 2.5);
  p.ring([-0.22, -0.15], 0.17, 'ink', 2.5);
  p.ring([0.22, -0.15], 0.17, 'ink', 2.5);
  p.ring([-0.22, -0.15], 0.05, 'ink', 1.5, true);
  p.ring([0.22, -0.15], 0.05, 'ink', 1.5, true);
  p.line([[-0.07, 0.05], [0, 0.18], [0.07, 0.05]], 'accent', 2.5, true, 'accent');
  p.line([[-0.2, 1], [-0.2, 0.95]], 'ink', 3);
  p.line([[0.2, 1], [0.2, 0.95]], 'ink', 3);
};
const nest: Glyph = p => {
  p.line(arc([0, 0.1], 0.9, 0, 180, 12, 0.6), 'ink', 3);
  p.line([[-0.9, 0.1], [0.9, 0.1]], 'ink', 3);
  p.line([[-0.75, 0.25], [0.7, 0.45]], 'grid', 2);
  p.line([[-0.6, 0.5], [0.75, 0.25]], 'grid', 2);
  p.line([[-1, -0.05], [-0.7, 0.2]], 'ink', 2);
  p.line([[1, -0.05], [0.7, 0.2]], 'ink', 2);
  p.line([[-0.45, -0.05], [-0.25, 0.18]], 'ink', 2);
  p.line([[0.45, -0.05], [0.25, 0.18]], 'ink', 2);
};
const quill: Glyph = p => {
  p.line([[-0.7, 0.9], [0.75, -0.9]], 'ink', 2.5);
  p.line([[-0.35, 0.45], [-0.25, -0.1], [0.3, -0.75], [0.75, -0.9], [0.55, -0.45], [0.05, 0.25]], 'ink', 2.5, true);
};
const rose: Glyph = p => {
  p.line(arc([0, -0.4], 0.45, 0, 360, 14, 0.4), 'accent', 3, true);
  p.line(arc([0, -0.45], 0.22, 200, 520, 10, 0.18), 'accent', 2);
  p.line([[0, 0], [0, 0.95]], 'primary', 3);
  p.line([[0, 0.45], [0.4, 0.25], [0.15, 0.5]], 'primary', 2.5, true);
};
const ring: Glyph = p => {
  p.ring([0, 0.25], 0.55, 'accent', 4);
  p.line([[-0.2, -0.35], [0, -0.6], [0.2, -0.35], [0, -0.2]], 'ink', 2.5, true);
};
const swan: Glyph = p => {
  p.line([[-0.9, 0.2], [0.35, 0.2], [0.5, 0.6], [-0.6, 0.6]], 'ink', 3, true);
  p.line([[0.35, 0.2], [0.25, -0.4], [0.45, -0.7], [0.65, -0.55]], 'ink', 3);
  p.line([[0.65, -0.55], [0.85, -0.5], [0.65, -0.45]], 'accent', 2.5, true, 'accent');
  p.line([[-1, 0.75], [-0.6, 0.68], [-0.2, 0.75], [0.2, 0.68], [0.6, 0.75], [1, 0.68]], 'primary', 2);
};
const tomato: Glyph = p => {
  p.line(arc([0, 0.15], 0.75, 0, 360, 16, 0.62), 'accent', 3, true);
  p.line([[-0.3, -0.45], [0, -0.3], [0.3, -0.45], [0, -0.6], [-0.3, -0.45]], 'primary', 2.5);
};
const vase: Glyph = p => {
  p.line([[-0.25, -0.75], [-0.2, -0.45], [-0.6, 0.1], [-0.4, 0.85], [0.4, 0.85], [0.6, 0.1], [0.2, -0.45], [0.25, -0.75]], 'ink', 3, true);
  p.line([[-0.5, 0.3], [0.5, 0.3]], 'accent', 2);
};
const wall: Glyph = p => {
  for (let r = 0; r < 5; r++) {
    const y = -0.85 + r * 0.36;
    p.line([[-0.95, y], [0.95, y]], 'ink', 2.5);
    for (let c = 0; c < 4; c++) {
      const x = -0.95 + c * 0.5 + (r % 2) * 0.25;
      if (x > -0.95 && x < 0.95) {
        p.line([[x, y], [x, y + 0.36]], 'ink', 2);
      }
    }
  }
  p.line([[-0.95, 0.95], [0.95, 0.95]], 'ink', 2.5);
};
const xylophone: Glyph = p => {
  for (let i = 0; i < 5; i++) {
    const x = -0.8 + i * 0.4;
    const h = 0.7 - i * 0.1;
    p.line([[x - 0.14, -h], [x + 0.14, -h], [x + 0.14, h], [x - 0.14, h]], i % 2 ? 'accent' : 'primary', 2.5, true);
  }
  p.line([[0.4, -0.95], [0.95, -0.4]], 'ink', 2.5);
  p.ring([0.95, -0.4], 0.08, 'ink', 2, true);
};
const yak: Glyph = p => {
  p.line([[-0.85, 0.45], [-0.95, -0.15], [-0.4, -0.45], [0.4, -0.4], [0.7, -0.2], [0.75, 0.45], [0.5, 0.6], [-0.6, 0.6]], 'ink', 3, true);
  [-0.55, -0.3, 0.2, 0.45].forEach(x => p.line([[x, 0.6], [x, 1]], 'ink', 3));
  p.line([[0.7, -0.2], [0.98, 0.1], [0.8, 0.3]], 'ink', 3);
  p.line([[0.75, -0.25], [0.65, -0.6], [0.85, -0.7]], 'ink', 2.5);
  [-0.6, -0.3, 0, 0.3].forEach(x => p.line([[x, 0.45], [x - 0.05, 0.62]], 'grid', 2));
};
const yoyo: Glyph = p => {
  p.ring([0, 0.35], 0.5, 'accent', 3);
  p.ring([0, 0.35], 0.15, 'accent', 2);
  p.line([[0, -0.15], [0, -0.95]], 'ink', 2);
  p.ring([0, -0.95], 0.06, 'ink', 1.5);
};
const zip: Glyph = p => {
  p.line([[-0.15, -0.95], [-0.15, 0.95]], 'ink', 2.5);
  p.line([[0.15, -0.95], [0.15, 0.95]], 'ink', 2.5);
  for (let i = 0; i < 9; i++) {
    const y = -0.85 + i * 0.2;
    p.line([[i % 2 ? -0.15 : 0.15, y], [0, y]], 'ink', 2.5);
  }
  p.line([[-0.25, -0.2], [0.25, -0.2], [0.18, 0.15], [-0.18, 0.15]], 'accent', 2.5, true);
};
const feather: Glyph = p => {
  p.line([[-0.75, 0.9], [0.7, -0.85]], 'ink', 2.5);
  p.line([[-0.45, 0.5], [-0.5, 0.0], [-0.05, -0.5], [0.6, -0.95], [0.5, -0.35], [0.05, 0.25]], 'primary', 2.5, true);
};
const flag: Glyph = p => {
  p.line([[-0.75, 1], [-0.75, -0.95]], 'ink', 3);
  p.line([[-0.75, -0.9], [0.85, -0.9], [0.85, 0.1], [-0.75, 0.1]], 'ink', 2.5, true);
  p.line([[-0.75, -0.57], [0.85, -0.57]], 'ink', 2);
  p.line([[-0.75, -0.23], [0.85, -0.23]], 'ink', 2);
  p.ring([0.05, -0.4], 0.12, 'ink', 1.5);
};
const monkey: Glyph = p => {
  p.ring([0, -0.45], 0.32, 'ink', 3);
  p.ring([-0.38, -0.5], 0.12, 'ink', 2.5);
  p.ring([0.38, -0.5], 0.12, 'ink', 2.5);
  p.line(arc([0, -0.36], 0.2, 0, 360, 10, 0.16), 'ink', 2);
  p.ring([-0.11, -0.55], 0.04, 'ink', 1.5, true);
  p.ring([0.11, -0.55], 0.04, 'ink', 1.5, true);
  p.line(arc([0, 0.3], 0.32, 0, 360, 12, 0.42), 'ink', 3, true);
  p.line([[-0.25, 0.05], [-0.6, 0.35], [-0.5, 0.55]], 'ink', 3);
  p.line([[0.25, 0.05], [0.6, 0.35], [0.5, 0.55]], 'ink', 3);
  p.line([[-0.15, 0.7], [-0.3, 1]], 'ink', 3);
  p.line([[0.15, 0.7], [0.3, 1]], 'ink', 3);
  p.line([[0.25, 0.55], [0.7, 0.7], [0.9, 0.4], [0.75, 0.2]], 'ink', 2.5);
};
const snake: Glyph = p => {
  p.line([[-0.95, 0.6], [-0.6, 0.35], [-0.3, 0.6], [0, 0.35], [0.3, 0.6], [0.55, 0.38], [0.72, 0.1]], 'primary', 4);
  p.line(arc([0.78, -0.02], 0.2, 0, 360, 10, 0.14), 'primary', 3, true, 'primary');
  p.ring([0.84, -0.06], 0.035, 'ink', 1.5, true);
  p.line([[0.98, 0.0], [1.08, 0.0], [1.14, -0.05]], 'accent', 1.5);
};
const rabbit: Glyph = p => {
  p.line(arc([-0.1, 0.45], 0.55, 0, 360, 14, 0.38), 'ink', 3, true);
  p.ring([0.5, 0.05], 0.25, 'ink', 3);
  p.line([[0.42, -0.15], [0.32, -0.85], [0.48, -0.85], [0.55, -0.18]], 'ink', 2.5, true);
  p.line([[0.6, -0.15], [0.68, -0.82], [0.82, -0.78], [0.72, -0.12]], 'ink', 2.5, true);
  p.ring([0.58, 0.02], 0.04, 'ink', 1.5, true);
  p.ring([-0.68, 0.38], 0.1, 'ink', 2.5);
  p.line([[-0.35, 0.8], [-0.45, 1], [-0.15, 1]], 'ink', 2.5);
  p.line([[0.2, 0.78], [0.25, 1], [0.45, 1]], 'ink', 2.5);
};
const deer: Glyph = p => {
  p.line(arc([-0.1, 0.05], 0.55, 0, 360, 14, 0.28), 'accent', 3, true);
  [-0.5, -0.32, 0.18, 0.36].forEach(x => p.line([[x, 0.28], [x, 1]], 'accent', 3));
  p.line([[0.4, -0.12], [0.62, -0.5]], 'accent', 3);
  p.line([[0.55, -0.62], [0.95, -0.48], [0.9, -0.4], [0.58, -0.42]], 'accent', 3, true);
  p.line([[0.6, -0.62], [0.5, -0.95]], 'ink', 2);
  p.line([[0.56, -0.8], [0.38, -0.92]], 'ink', 2);
  p.line([[0.68, -0.62], [0.82, -0.95]], 'ink', 2);
  p.line([[0.76, -0.82], [0.95, -0.9]], 'ink', 2);
  p.line([[-0.65, -0.05], [-0.78, -0.18]], 'accent', 2.5);
};
const tiger: Glyph = p => {
  p.line(arc([-0.15, 0.2], 0.6, 0, 360, 14, 0.3), 'accent', 3, true);
  [-0.55, -0.35, 0.15, 0.35].forEach(x => p.line([[x, 0.45], [x, 1]], 'accent', 3));
  [-0.45, -0.2, 0.05].forEach(x => p.line([[x, -0.08], [x + 0.08, 0.2]], 'ink', 2.5));
  p.ring([0.62, -0.12], 0.3, 'accent', 3);
  p.line([[0.42, -0.38], [0.45, -0.52], [0.56, -0.42]], 'accent', 2.5);
  p.line([[0.7, -0.42], [0.82, -0.52], [0.86, -0.36]], 'accent', 2.5);
  p.ring([0.7, -0.16], 0.04, 'ink', 1.5, true);
  p.line([[0.78, -0.02], [0.9, -0.04]], 'ink', 2);
  p.line([[-0.75, 0.1], [-0.95, -0.15], [-0.85, -0.35]], 'accent', 2.5);
};
const men: Glyph = p => {
  [-0.45, 0.45].forEach(x => {
    p.ring([x, -0.7], 0.2, 'ink', 2.5);
    p.line([[x, -0.5], [x, 0.3]], 'ink', 3);
    p.line([[x - 0.3, 0.0], [x, -0.35], [x + 0.3, 0.0]], 'ink', 2.5);
    p.line([[x - 0.2, 1], [x, 0.3], [x + 0.2, 1]], 'ink', 2.5);
  });
};
const bat: Glyph = p => {
  p.line([[-0.5, -0.22], [-0.22, -0.5], [0.92, 0.62], [0.88, 0.82], [0.62, 0.92]], 'ink', 3, true, 'tint');
  p.line([[-0.36, -0.36], [-0.9, -0.9]], 'ink', 4);
  p.line([[-0.62, -0.62], [-0.82, -0.82]], 'accent', 4);
};
const whale: Glyph = p => {
  p.line([...arc([-0.1, 0.25], 0.75, 180, 360, 14, 0.55), [0.65, 0.4], [0.2, 0.62], [-0.85, 0.5]], 'primary', 3, true);
  p.line([[0.6, 0.3], [0.95, 0.0], [1.0, 0.5], [0.7, 0.42]], 'primary', 3, true);
  p.ring([-0.5, 0.1], 0.06, 'ink', 1.5, true);
  p.line([[-0.2, -0.32], [-0.25, -0.6], [-0.35, -0.75]], 'primary', 2);
  p.line([[-0.2, -0.32], [-0.1, -0.62], [0.0, -0.75]], 'primary', 2);
};
const spider: Glyph = p => {
  p.ring([0, 0.15], 0.3, 'ink', 3, true);
  p.ring([0, -0.3], 0.18, 'ink', 3, true);
  [-1, 1].forEach(k => {
    [-0.05, 0.1, 0.25, 0.4].forEach((y, i) => p.line([[0.25 * k, y], [0.6 * k, y - 0.3 + i * 0.12], [0.85 * k, y + 0.1 + i * 0.1]], 'ink', 2));
  });
};
const web: Glyph = p => {
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    p.line([[0, 0], [0.95 * Math.cos(a), 0.95 * Math.sin(a)]], 'grid', 2);
  }
  [0.3, 0.6, 0.9].forEach(r => p.line(arc([0, 0], r, 0, 360, 8), 'ink', 1.5, true));
};
const hive: Glyph = p => {
  p.line([[0, -0.95], [0, -0.75]], 'ink', 2.5);
  [[-0.35, -0.75, 0.35, -0.45], [-0.6, -0.45, 0.6, -0.05], [-0.75, -0.05, 0.75, 0.35], [-0.6, 0.35, 0.6, 0.7]].forEach(([x0, y0, x1, y1]) =>
    p.line([[x0 ?? 0, y0 ?? 0], [x1 ?? 0, y0 ?? 0], [x1 ?? 0, y1 ?? 0], [x0 ?? 0, y1 ?? 0]], 'accent', 3, true, 'tint'),
  );
  p.line(arc([0, 0.55], 0.15, 180, 360, 6), 'ink', 3, true, 'ink');
};
const anthill: Glyph = p => {
  p.line([[-1, 0.95], [-0.45, -0.1], [-0.15, -0.45], [0.15, -0.45], [0.45, -0.1], [1, 0.95]], 'accent', 3, false, 'tint');
  p.line([[-1, 0.95], [1, 0.95]], 'grid', 2);
  p.line(arc([0, -0.4], 0.12, 180, 360, 6), 'ink', 2.5, true, 'ink');
  [[-0.4, 0.4], [0.3, 0.2], [0.05, 0.65]].forEach(([x, y]) => p.ring([x ?? 0, y ?? 0], 0.05, 'ink', 1.5, true));
};
const burrow: Glyph = p => {
  p.line([[-1, 0.2], [-0.55, 0.2]], 'grid', 2.5);
  p.line([[0.55, 0.2], [1, 0.2]], 'grid', 2.5);
  p.line([...arc([0, 0.2], 0.55, 180, 360, 10, 0.5), [0.55, 0.2]], 'ink', 3);
  p.line(arc([0, 0.45], 0.5, 0, 180, 10, 0.4), 'ink', 3, true, 'ink');
  p.line([[-0.9, 0.95], [0.9, 0.95]], 'grid', 2);
};
const box: Glyph = p => {
  p.line([[-0.8, -0.3], [0.8, -0.3], [0.8, 0.85], [-0.8, 0.85]], 'ink', 3, true, 'tint');
  p.line([[-0.9, -0.3], [-0.9, -0.55], [0.9, -0.55], [0.9, -0.3]], 'ink', 3, true);
};
const boxOpen: Glyph = p => {
  p.line([[-0.8, -0.3], [0.8, -0.3], [0.8, 0.85], [-0.8, 0.85]], 'ink', 3, true, 'tint');
  p.line([[-0.8, -0.3], [-0.95, -1], [-0.7, -1.02], [-0.6, -0.32]], 'ink', 3, true);
};
const hat: Glyph = p => {
  p.line([[-0.45, 0.35], [-0.4, -0.45], [0.4, -0.45], [0.45, 0.35]], 'ink', 3, true, 'tint');
  p.line(arc([0, 0.38], 0.95, 180, 360, 14, 0.25), 'ink', 3, true);
  p.line([[-0.43, 0.15], [0.43, 0.15]], 'accent', 3);
};
const mug: Glyph = p => {
  p.line([[-0.55, -0.6], [0.45, -0.6], [0.45, 0.75], [-0.55, 0.75]], 'ink', 3, true);
  p.line(arc([0.45, 0.05], 0.3, -80, 80, 8), 'ink', 3);
};
const map: Glyph = p => {
  p.line([[-0.9, -0.6], [-0.3, -0.75], [0.3, -0.6], [0.9, -0.75], [0.9, 0.6], [0.3, 0.75], [-0.3, 0.6], [-0.9, 0.75]], 'ink', 3, true);
  p.line([[-0.3, -0.75], [-0.3, 0.6]], 'grid', 2);
  p.line([[0.3, -0.6], [0.3, 0.75]], 'grid', 2);
  p.line([[-0.7, 0.2], [-0.4, -0.2], [0.1, 0.1], [0.6, -0.3]], 'accent', 2, false);
};
const fan: Glyph = p => {
  p.ring([0, -0.2], 0.12, 'ink', 2.5);
  [0, 120, 240].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.line([[0.12 * Math.cos(r), -0.2 + 0.12 * Math.sin(r)], [0.75 * Math.cos(r - 0.2), -0.2 + 0.75 * Math.sin(r - 0.2)], [0.75 * Math.cos(r + 0.2), -0.2 + 0.75 * Math.sin(r + 0.2)]], 'ink', 2.5, true);
  });
  p.line([[0, -0.08], [0, 0.95]], 'ink', 3);
  p.line([[-0.4, 0.95], [0.4, 0.95]], 'ink', 3);
};
const milk: Glyph = p => {
  p.line([[-0.45, -0.7], [0.45, -0.7], [0.38, 0.85], [-0.38, 0.85]], 'ink', 3, true);
  p.line([[-0.43, -0.35], [0.43, -0.35]], 'ink', 2);
  p.line([[-0.36, 0.0], [0.36, 0.0]], 'grid', 2);
};
const toothbrush: Glyph = p => {
  p.line([[-0.95, 0.3], [0.5, 0.3]], 'ink', 4);
  p.line([[0.4, 0.3], [0.95, 0.3]], 'ink', 4);
  for (let i = 0; i < 5; i++) {
    p.line([[0.45 + i * 0.12, 0.3], [0.45 + i * 0.12, 0.0]], 'primary', 2);
  }
};
const rainbow: Glyph = p => {
  (['accent', 'primary', 'ink'] as const).forEach((role, i) => p.line(arc([0, 0.6], 0.95 - i * 0.2, 180, 360, 16), role, 3));
};
const mouth: Glyph = p => {
  p.line([[-0.9, 0], [-0.45, -0.4], [0, -0.22], [0.45, -0.4], [0.9, 0], [0.45, 0.42], [-0.45, 0.42]], 'accent', 3, true, 'accent');
  p.line([[-0.9, 0], [-0.3, 0.06], [0.3, 0.06], [0.9, 0]], 'ink', 2);
};
const food: Glyph = p => {
  p.line(arc([0, 0.15], 0.85, 0, 180, 12, 0.6), 'ink', 3);
  p.line([[-0.85, 0.15], [0.85, 0.15]], 'ink', 3);
  p.line(arc([0, 0.15], 0.6, 180, 360, 10, 0.45), 'accent', 3, true, 'accent');
};
/**
 * A bird standing side-on (feet at y = 1): `line` and `fill` colour it, `layers` fills deepen the colour (fills
 * are see-through); `k` scales it about its feet.
 */
const standingBird =
  (line: Role, fill: Role | undefined, k = 1, eye: Role = 'ink', layers = 1): Glyph =>
  p => {
    const q = ([x, y]: Pt): Pt => [x * k, 1 - (1 - y) * k];
    const qs = (pts: Pt[]): Pt[] => pts.map(q);
    for (let i = 0; i < layers; i++) {
      p.line(qs([[-0.5, 0.15], [-0.95, -0.02], [-0.9, 0.22], [-0.5, 0.36]]), line, 3, true, fill);
      p.line(qs(arc([-0.05, 0.2], 0.5, 0, 360, 16, 0.32)), line, 3, true, fill);
      p.line(qs(arc([0.42, -0.22], 0.2, 0, 360, 12)), line, 3, true, fill);
    }
    p.line(qs([[0.6, -0.28], [0.85, -0.2], [0.6, -0.13]]), 'accent', 2.5, true, 'accent');
    p.ring(q([0.47, -0.27]), 0.045 * k, eye, 1.5, true);
    p.line(qs(arc([-0.05, 0.18], 0.3, 200, 340, 6, 0.16)), line === 'ink' && fill === 'ink' ? 'grid' : line, 2);
    p.line(qs([[-0.08, 0.5], [-0.12, 1]]), 'accent', 2.5);
    p.line(qs([[0.1, 0.5], [0.12, 1]]), 'accent', 2.5);
  };
const crow = standingBird('ink', 'ink', 1, 'tint', 4);
const pigeon = standingBird('ink', 'ink');
const sparrow = standingBird('accent', 'tint', 0.7);
const cock: Glyph = p => {
  standingBird('ink', 'tint')(p);
  p.line([[0.28, -0.4], [0.33, -0.6], [0.4, -0.45], [0.47, -0.64], [0.53, -0.44], [0.6, -0.55], [0.6, -0.35]], 'accent', 2.5, true, 'accent');
  p.line([[0.62, -0.1], [0.66, 0.06], [0.58, 0.04]], 'accent', 2.5, true, 'accent');
  p.line([[-0.5, 0.15], [-0.62, -0.5], [-0.88, -0.62]], 'primary', 3);
  p.line([[-0.55, 0.2], [-0.8, -0.3], [-1, -0.32]], 'primary', 3);
};
const peacock: Glyph = p => {
  const c: Pt = [-0.15, 0.4];
  const rim = arc(c, 0.85, 185, 300, 8);
  p.line([c, ...rim, c], 'primary', 2.5, true, 'tint');
  rim.forEach((r, i) => {
    if (i % 2 === 0) {
      p.line([c, r], 'primary', 1.5);
      p.ring([c[0] + (r[0] - c[0]) * 0.85, c[1] + (r[1] - c[1]) * 0.85], 0.07, i % 4 ? 'accent' : 'primary', 2, true);
    }
  });
  p.line(arc([0.25, 0.4], 0.32, 0, 360, 14, 0.22), 'primary', 3, true, 'primary');
  p.line([[0.42, 0.25], [0.52, -0.3], [0.6, -0.48]], 'primary', 4);
  p.ring([0.6, -0.52], 0.1, 'primary', 3, true);
  p.line([[0.68, -0.55], [0.84, -0.5], [0.68, -0.46]], 'accent', 2, true, 'accent');
  [-0.04, 0.04, 0.12].forEach(dx => p.ring([0.58 + dx, -0.78], 0.035, 'primary', 1.5, true));
  [-0.04, 0.04, 0.12].forEach(dx => p.line([[0.6, -0.62], [0.58 + dx, -0.76]], 'primary', 1.2));
  p.line([[0.18, 0.6], [0.16, 1]], 'accent', 2.5);
  p.line([[0.32, 0.6], [0.34, 1]], 'accent', 2.5);
};
const pig: Glyph = p => {
  p.line(arc([-0.08, 0.25], 0.62, 0, 360, 18, 0.36), 'ink', 3, true, 'tint');
  p.line(arc([0.58, 0.05], 0.27, 0, 360, 12), 'ink', 3, true, 'tint');
  p.line(arc([0.86, 0.1], 0.09, 0, 360, 8, 0.13), 'ink', 2.5, true, 'tint');
  p.ring([0.84, 0.06], 0.02, 'ink', 1, true);
  p.ring([0.89, 0.14], 0.02, 'ink', 1, true);
  p.line([[0.42, -0.14], [0.5, -0.38], [0.64, -0.2]], 'ink', 2.5, true, 'tint');
  p.ring([0.66, -0.04], 0.035, 'ink', 1.5, true);
  [-0.5, -0.3, 0.15, 0.35].forEach(x => p.line([[x, 0.55], [x, 1]], 'ink', 3));
  p.line(arc([-0.78, 0.12], 0.08, 0, 300, 8), 'ink', 2);
};
const jam: Glyph = p => {
  p.line([[-0.5, -0.4], [0.5, -0.4], [0.55, 0.85], [-0.55, 0.85]], 'ink', 3, true, 'tint');
  p.line([[-0.55, -0.72], [0.55, -0.72], [0.55, -0.42], [-0.55, -0.42]], 'ink', 3, true, 'accent');
  p.text([0, 0.4], 'JAM', 12, 'ink');
};
const grass: Glyph = p => {
  [-0.7, -0.25, 0.2, 0.65].forEach(x => {
    p.line([[x - 0.15, 1], [x - 0.22, 0.45]], 'primary', 2.5);
    p.line([[x, 1], [x, 0.3]], 'primary', 2.5);
    p.line([[x + 0.15, 1], [x + 0.24, 0.5]], 'primary', 2.5);
  });
};
const field: Glyph = p => {
  p.line([[-1, 1], [-0.6, 0.1], [0.6, 0.1], [1, 1]], 'ink', 2.5, true, 'tint');
  [0.38, 0.62, 0.86].forEach((y, r) => {
    const n = 3 + r;
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * (0.34 + r * 0.03);
      p.line([[x, y], [x, y - 0.14]], 'primary', 2);
      p.line([[x - 0.06, y - 0.1], [x, y - 0.04], [x + 0.06, y - 0.1]], 'primary', 1.5);
    }
  });
};
const verandah: Glyph = p => {
  p.line([[-1, -0.3], [0, -0.95], [1, -0.3]], 'accent', 3, true, 'tint');
  p.line([[-0.9, -0.3], [0.9, -0.3], [0.9, 1], [-0.9, 1]], 'ink', 3, true);
  p.line([[-0.9, 0.85], [0.9, 0.85]], 'ink', 2);
  [-0.6, -0.2, 0.2, 0.6].forEach(x => p.line([[x, -0.3], [x, 0.85]], 'ink', 2.5));
  p.line([[-0.1, 0.1], [0.1, 0.1], [0.1, 0.85], [-0.1, 0.85]], 'grid', 2, true);
};
const beak: Glyph = p => {
  p.line(arc([-0.2, 0], 0.6, 0, 360, 16), 'ink', 3, true, 'tint');
  p.ring([0.05, -0.18], 0.07, 'ink', 1.5, true);
  p.line([[0.35, -0.2], [0.95, 0.02], [0.35, 0.24]], 'accent', 3, true, 'accent');
};
const num = (n: string): Glyph => p => p.text([0, 0.4], n, 44, 'ink');

/** Glyphs of this kit by name. */
export const G = { egg, cap: capHat, balloon, clock, axe, hand, tap, soap, goat, iceCube, jug, lion, mango, orange, nose, parrot, quilt, rat, umbrella, van, well, xray, yarn, zebra, foot, bee, cart, door, den, ear, arm, comb, gate, iron, inkpot, jacket, jackfruit, fox, pen, bus, ship, kettle, key, lemon, owl, nest, quill, rose, ring, swan, tomato, vase, wall, xylophone, yak, yoyo, zip, feather, flag, monkey, mug, map, fan, milk, toothbrush, rainbow, mouth, food, snake, rabbit, deer, tiger, men, bat, whale, spider, web, hive, anthill, burrow, box, boxOpen, hat, crow, pigeon, sparrow, cock, peacock, pig, jam, grass, field, verandah, beak, ...FOOD, ...SEASONS, ...COLOURS, six: num('6'), seven: num('7'), nine: num('9'), ten: num('10'), five: num('5'), question: num('?') } satisfies Record<string, Glyph>;
export type GName = keyof typeof G;

/** Glyphs that stand on `at` (feet on the ground). */
const STANDING = new Set<GName>(['goat', 'rat', 'zebra', 'parrot', 'den', 'fox', 'owl', 'yak', 'monkey', 'gate', 'fan', 'rabbit', 'deer', 'tiger', 'men', 'crow', 'pigeon', 'sparrow', 'cock', 'peacock', 'pig', 'grass', 'field', 'verandah', 'squirrel', 'stall']);

/** Draws one of this kit's glyphs (standing ones put their feet on `at`). */
export function draw(d: Draw, name: GName, o: ThingOptions): Draw {
  return glyph(d, G[name], { ...o, standing: STANDING.has(name) });
}

const KIT_ANIMAL = new Set(['dog', 'cat', 'horse', 'lamb']);
const GLYPH_ANIMAL = new Set(['ant', 'bird', 'fish', 'butterfly', 'snail', 'frog', 'elephant', 'hen', 'cow']);
const THING_ALIAS: Record<string, ThingName> = { lamp: 'diya', utensils: 'pot' };
const STANDING_THING = new Set(['tree', 'house', 'school', 'table', 'bed', 'mat', 'hut', 'mountain', 'pole', 'goal', 'plant']);
const ALIAS: Record<string, GName> = { 'ice-cube': 'iceCube', 'x-ray': 'xray', 'yo-yo': 'yoyo', mouse: 'rat', uniform: 'jacket', coat: 'jacket', 'question mark': 'question', ice: 'iceCube', 't-shirt': 'tshirt', 'woollen cap': 'woollenCap', 'dhoti-kurta': 'dhotiKurta', 'salwar suit': 'salwarSuit', 'lungi-angavastram': 'lungi', shirt: 'jacket', boat: 'paperBoat', 'new leaves': 'leaves' };

/**
 * Draws the picture for a word (an animal, a kit thing or one of this kit's glyphs) in a box of half-width
 * `size` centred at `c`; animals and standing things stand on the box's bottom edge.
 */
export function pic(d: Draw, word: string, c: Pt, size: number, start?: number, o: { facing?: 'left' | 'right' } = {}): Draw {
  const base: Pt = [c[0], c[1] + size];
  if (KIT_ANIMAL.has(word)) {
    return animal(d, word as AnimalKind, { at: base, scale: size / 40, start, facing: o.facing });
  }
  if (GLYPH_ANIMAL.has(word)) {
    return animal(d, word as AnimalKind, { at: base, scale: size / 26, start, facing: o.facing });
  }
  if (word === 'boy' || word === 'girl' || word === 'man' || word === 'woman') {
    return front(d, { at: base, height: size * 2.2, look: word === 'man' ? 'adult' : word, start });
  }
  const thingAlias = THING_ALIAS[word];
  if (thingAlias) {
    return thing(d, thingAlias, { at: c, size, start });
  }
  if (word === 'ox') {
    return animal(d, 'cow', { at: base, scale: size / 26, start, facing: o.facing });
  }
  const own = ALIAS[word] ?? (word in G ? (word as GName) : undefined);
  if (own) {
    return draw(d, own, { at: STANDING.has(own) ? base : c, size, start, facing: o.facing });
  }
  if ((THING_NAMES as readonly string[]).includes(word)) {
    return thing(d, word as ThingName, { at: STANDING_THING.has(word) ? base : c, size, start, facing: o.facing });
  }
  throw new Error(`No picture for "${word}"`);
}
