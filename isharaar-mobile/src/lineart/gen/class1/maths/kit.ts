/**
 * Drawing helpers for the Class 1 Maths picture lessons and quiz pictures (Joyful Mathematics, chapters 1 to 13).
 * Pure geometry: no React, no randomness, so a lesson draws the same picture every time. Everything a child counts
 * is drawn from a number (`many`, `row`), so the picture and the caption always agree. Glyphs are drawn in a -1..1
 * unit box (y down), like `lineart/gen/figures.ts`; furniture and big things take scene coordinates.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, glyph, type Glyph, type Placement } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

export type { Glyph } from '@/lineart/gen/figures';

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** `{ en, hi }` in one call. */
export const bi = (en: string, hi: string): Bi => ({ en, hi });

/** A number in both languages (Western digits in Hindi too, as the book prints them). */
export const num = (n: number): Bi => ({ en: String(n), hi: String(n) });

/** A lesson check with number options; the answer index is found from the value, never typed by hand. */
export function pickNumber(question: Bi, values: number[], right: number, why: Bi): Check {
  return { question, options: values.map(num), answer: values.indexOf(right), why };
}

/** A lesson check with word options; `right` is matched by its English. */
export function pickWord(question: Bi, options: Bi[], right: Bi, why: Bi): Check {
  return { question, options, answer: options.findIndex(o => o.en === right.en), why };
}

const rot = (p: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)];
};

/** Points round an ellipse (optionally tilted by `tilt` degrees). */
export const ellipse = (c: Pt, rx: number, ry: number, n = 20, tilt = 0): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (2 * Math.PI * i) / n;
    const q = rot([rx * Math.cos(a), ry * Math.sin(a)], tilt);
    return [c[0] + q[0], c[1] + q[1]] as Pt;
  });

/** Centre of spot `i` of `n`, in rows of `cols`, each row centred in `box`. */
export function spotAt(i: number, n: number, box: Box, cols = Math.min(n, 5)): Pt {
  const c = Math.max(1, cols);
  const rows = Math.max(1, Math.ceil(n / c));
  const cw = box.w / c;
  const rh = box.h / rows;
  const r = Math.floor(i / c);
  const inRow = Math.min(c, n - r * c);
  const x0 = box.x + (box.w - inRow * cw) / 2;
  return [x0 + ((i % c) + 0.5) * cw, box.y + (r + 0.5) * rh];
}

/** Centres of `n` spots in rows of `cols`, each row centred in `box`. */
export function spots(n: number, box: Box, cols = Math.min(n, 5)): Pt[] {
  return Array.from({ length: n }, (_, i) => spotAt(i, n, box, cols));
}

export interface ManyOpts {
  /** Half the width of one thing (default: fits the box). */
  size?: number;
  cols?: number;
  /** Seconds between one thing and the next (default 0.15). */
  every?: number;
  at?: number;
  role?: Role;
  dash?: boolean;
  hideAt?: number;
  /** Indexes drawn dashed (things taken away, flown away, eaten). */
  gone?: readonly number[];
  /** Glyphs that stand on their spot (people, animals) instead of being centred on it. */
  standing?: boolean;
}

/** `n` copies of a glyph laid out in `box`, appearing one after another. Returns their centres. */
export function many(d: Draw, g: Glyph, n: number, box: Box, o: ManyOpts = {}): Pt[] {
  const cols = o.cols ?? Math.min(n, 5);
  const pts = spots(n, box, cols);
  const rows = Math.max(1, Math.ceil(n / Math.max(1, cols)));
  const size = o.size ?? Math.min(18, box.w / Math.max(1, Math.min(n, cols)) / 2.5, box.h / rows / 2.5);
  const t0 = o.at ?? d.t;
  const every = o.every ?? 0.15;
  pts.forEach((p, i) => {
    const at: Pt = o.standing ? [p[0], p[1] + size] : p;
    glyph(d, g, { at, size, start: t0 + i * every, dur: 0.3, role: o.role, dash: o.dash || o.gone?.includes(i), hideAt: o.hideAt, standing: o.standing });
  });
  d.t = Math.max(d.t, t0 + n * every + 0.3);
  return pts;
}

/** One glyph centred at `at` (standing glyphs: `at` is the foot). */
export function put(d: Draw, g: Glyph, at: Pt, size: number, o: Partial<Placement> & { standing?: boolean } = {}): void {
  glyph(d, g, { at, size, ...o });
}

/** A word or number in large text. */
export function say(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): void {
  d.text(p, text, { size: 18, dur: 0.3, ...o });
}

/** A number written large inside a circle (an answer). */
export function bigNumber(d: Draw, p: Pt, n: number | string, o: Opts = {}): void {
  const role = o.role ?? 'accent';
  d.circle(p, o.r ?? 17, { role, stroke: 2.5, at: o.at, dur: 0.3 });
  d.text([p[0], p[1] + 7], String(n), { size: o.size ?? 20, role, at: o.at, dur: 0.3 });
}

/** An arrow from a to b (a short line with a head). */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 8;
  const l: Pt = [b[0] - h * Math.cos(ang - 0.45), b[1] - h * Math.sin(ang - 0.45)];
  const r: Pt = [b[0] - h * Math.cos(ang + 0.45), b[1] - h * Math.sin(ang + 0.45)];
  d.line(a, b, { role: 'accent', stroke: 2.5, dur: 0.4, ...o });
  d.path([l, b, r], { role: 'accent', stroke: 2.5, dur: 0.2, ...o, at: (o.at ?? d.t) + 0.3 });
}

/** A tick mark (a right answer, shown with a shape as well as colour). */
export function tick(d: Draw, c: Pt, o: Opts = {}): void {
  d.path([[c[0] - 9, c[1]], [c[0] - 2, c[1] + 8], [c[0] + 11, c[1] - 10]], { role: 'primary', stroke: 4, dur: 0.3, ...o });
}

/** A ring drawn round a thing to point it out (dashed, so it never reads as part of the thing). */
export function ringAround(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  d.circle(c, r, { role: 'accent', stroke: 2.5, dash: true, dur: 0.4, ...o });
}

// ---------------------------------------------------------------------------------------------------
// Furniture and big things (scene coordinates).

/** A bed from x0 to x1: headboard on the left, mattress top at `top`, legs down to `floor`. */
export function bed(d: Draw, x0: number, x1: number, top: number, floorY: number, at = d.t): void {
  d.rect([x0, top], [x1, top + 14], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.7, at, dur: 0.5 });
  d.path([[x0, floorY], [x0, top - 34], [x0 + 18, top - 34], [x0 + 18, top]], { role: 'ink', stroke: 3, at, dur: 0.5 });
  d.line([x1 - 6, top + 14], [x1 - 6, floorY], { role: 'ink', stroke: 3, at, dur: 0.3 });
  d.line([x0 + 18, top + 14], [x0 + 18, floorY], { role: 'ink', stroke: 3, at, dur: 0.3 });
}

/** A table from x0 to x1 with its top at `top` and legs down to `floor`. */
export function table(d: Draw, x0: number, x1: number, top: number, floorY: number, at = d.t): void {
  d.line([x0 - 6, top], [x1 + 6, top], { role: 'ink', stroke: 4, at, dur: 0.4 });
  d.line([x0, top], [x0, floorY], { role: 'ink', stroke: 3, at, dur: 0.3 });
  d.line([x1, top], [x1, floorY], { role: 'ink', stroke: 3, at, dur: 0.3 });
}

/** A floor line across the picture. */
export function floor(d: Draw, y: number, at = d.t): void {
  d.line([18, y], [302, y], { role: 'grid', stroke: 2, at, dur: 0.4 });
}

// ---------------------------------------------------------------------------------------------------
// Glyphs (unit box -1..1, y down). "Standing" glyphs have their foot on y = 1.

/** A sitting cat, facing right (standing glyph). */
export const CAT: Glyph = p => {
  p.line(ellipse([-0.1, 0.45], 0.55, 0.55, 18), 'ink', 3, true, 'tint');
  p.ring([0.28, -0.35], 0.38, 'ink', 3);
  p.line([[0.02, -0.55], [0.0, -0.98], [0.24, -0.72]], 'ink', 2.5);
  p.line([[0.34, -0.72], [0.58, -0.98], [0.6, -0.55]], 'ink', 2.5);
  p.ring([0.16, -0.38], 0.05, 'ink', 1.5, true);
  p.ring([0.42, -0.38], 0.05, 'ink', 1.5, true);
  p.line([[0.24, -0.22], [0.29, -0.17], [0.34, -0.22]], 'ink', 1.5);
  p.line([[-0.62, 0.75], [-0.95, 0.55], [-0.95, 0.15], [-0.8, -0.05]], 'ink', 3);
  p.line([[-0.3, 1], [0.25, 1]], 'ink', 3);
};

/** A school bag (backpack). */
export const BACKPACK: Glyph = p => {
  p.line([[-0.7, -0.6], [0.7, -0.6], [0.8, 1], [-0.8, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.7, -0.6], [-0.6, 0.1], [0.6, 0.1], [0.7, -0.6]], 'ink', 2.5);
  p.line(arc([0, -0.6], 0.35, 180, 360, 8), 'ink', 2.5);
};

/** A hat with a brim. */
export const HAT: Glyph = p => {
  p.line([[-0.5, 0.3], [-0.45, -0.5], [0.45, -0.5], [0.5, 0.3]], 'ink', 3, true, 'tint');
  p.line([[-1, 0.35], [1, 0.35]], 'ink', 3.5);
};

/** A glass jar with a lid. */
export const JAR: Glyph = p => {
  p.line([[-0.55, -0.6], [-0.7, -0.4], [-0.7, 1], [0.7, 1], [0.7, -0.4], [0.55, -0.6]], 'ink', 3, true);
  p.line([[-0.6, -0.95], [0.6, -0.95], [0.6, -0.6], [-0.6, -0.6]], 'ink', 3, true, 'tint');
};

/** A small car seen from the side, facing right. */
export const CAR: Glyph = p => {
  p.line([[-1, 0.45], [-1, 0], [-0.55, -0.05], [-0.3, -0.55], [0.4, -0.55], [0.65, -0.05], [1, 0.05], [1, 0.45]], 'ink', 3, true, 'tint');
  p.line([[-0.25, -0.05], [-0.1, -0.42], [0.3, -0.42], [0.45, -0.05]], 'ink', 2, true);
  [-0.55, 0.6].forEach(x => p.ring([x, 0.5], 0.24, 'ink', 3));
};

/** An open cardboard box. */
export const BOX: Glyph = p => {
  p.line([[-0.8, -0.3], [0.8, -0.3], [0.8, 0.9], [-0.8, 0.9]], 'ink', 3, true, 'tint');
  p.line([[-0.8, -0.3], [-1, -0.75]], 'ink', 2.5);
  p.line([[0.8, -0.3], [1, -0.75]], 'ink', 2.5);
};

/** A pebble. */
export const PEBBLE: Glyph = p => p.line(ellipse([0, 0.1], 0.85, 0.55, 14, -10), 'ink', 2.5, true, 'tint');
/** A piece of chalk. */
export const CHALK: Glyph = p => p.line([[-1, -0.25], [1, -0.25], [1, 0.25], [-1, 0.25]], 'ink', 2.5, true);
/** A leaf. */
export const LEAF: Glyph = p => {
  p.line([...arc([0, 0.5], 1.1, 205, 335, 10), ...arc([0, -0.5], 1.1, 25, 155, 10)], 'primary', 2.5, true, 'primary');
  p.line([[-0.95, 0], [0.95, 0]], 'primary', 1.5);
};

/** A shirt button: round or square, with 2 or 4 holes. */
export const button = (shape: 'round' | 'square', holes: 2 | 4, fill: Role = 'accent'): Glyph => p => {
  if (shape === 'round') {
    p.line(ellipse([0, 0], 0.9, 0.9, 20), 'ink', 2.5, true, fill);
  } else {
    p.line([[-0.85, -0.85], [0.85, -0.85], [0.85, 0.85], [-0.85, 0.85]], 'ink', 2.5, true, fill);
  }
  const hs: Pt[] = holes === 2 ? [[-0.3, 0], [0.3, 0]] : [[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]];
  hs.forEach(h => p.ring(h, 0.13, 'ink', 2, true));
};

/** A railway engine facing left. */
export const ENGINE: Glyph = p => {
  p.line([[-1, 0.5], [-1, -0.1], [0.1, -0.1], [0.1, -0.8], [0.95, -0.8], [0.95, 0.5]], 'ink', 3, true, 'tint');
  p.line([[-0.75, -0.1], [-0.75, -0.6], [-0.5, -0.6], [-0.5, -0.1]], 'ink', 2.5);
  p.line([[0.3, -0.6], [0.75, -0.6], [0.75, -0.2], [0.3, -0.2]], 'ink', 2, true);
  [-0.6, 0.05, 0.65].forEach(x => p.ring([x, 0.7], 0.22, 'ink', 2.5));
};

/** A railway bogie (coach). */
export const bogie = (fill?: Role): Glyph => p => {
  p.line([[-0.95, -0.6], [0.95, -0.6], [0.95, 0.5], [-0.95, 0.5]], 'ink', 3, true, fill);
  p.line([[-0.6, -0.35], [-0.15, -0.35], [-0.15, 0.1], [-0.6, 0.1]], 'ink', 2, true);
  p.line([[0.15, -0.35], [0.6, -0.35], [0.6, 0.1], [0.15, 0.1]], 'ink', 2, true);
  [-0.55, 0.55].forEach(x => p.ring([x, 0.7], 0.22, 'ink', 2.5));
};

// ---------------------------------------------------------------------------------------------------
// Everyday things by shape (chapter 2, and later chapters). Unit box, y down.

/** A pencil box: long and flat, with a lid line and a clasp. */
export const PENCIL_BOX: Glyph = p => {
  p.line([[-1, -0.32], [1, -0.32], [1, 0.32], [-1, 0.32]], 'ink', 3, true, 'tint');
  p.line([[-1, -0.08], [1, -0.08]], 'ink', 1.5);
  p.ring([0.8, 0.12], 0.07, 'ink', 1.5, true);
};

/** A ball (round all over), with two seams. */
export const BALL: Glyph = p => {
  p.ring([0, 0], 0.95, 'ink', 3);
  p.line(arc([-1.25, 0], 0.85, -45, 45, 8), 'ink', 1.8);
  p.line(arc([1.25, 0], 0.85, 135, 225, 8), 'ink', 1.8);
};

/** A watermelon: round, with wavy stripes. */
export const WATERMELON: Glyph = p => {
  p.line(ellipse([0, 0], 0.95, 0.9, 24), 'ink', 3, true, 'primary');
  [-0.5, 0, 0.5].forEach(x =>
    p.line(
      Array.from({ length: 9 }, (_, i) => [x + (i % 2 ? 0.08 : -0.08) * (1 - Math.abs(x)), -0.85 + (1.7 * i) / 8] as Pt),
      'ink',
      1.5,
    ),
  );
};

/** An orange with a small leaf. */
export const ORANGE: Glyph = p => {
  p.line(ellipse([0, 0.1], 0.85, 0.82, 22), 'ink', 3, true, 'accent');
  p.line([[0, -0.72], [0, -0.92]], 'ink', 2);
  p.line([[0, -0.86], [0.3, -1], [0.45, -0.85], [0.15, -0.78]], 'primary', 2, true, 'primary');
};

/** A birthday cap: a cone, point up, with dots and a pom-pom. */
export const CAP: Glyph = p => {
  p.line([[0, -0.85], [0.7, 0.85], [-0.7, 0.85]], 'ink', 3, true, 'accent');
  const dots: Pt[] = [[-0.15, 0.1], [0.2, 0.35], [-0.3, 0.6], [0.05, -0.3]];
  dots.forEach(c => p.ring(c, 0.07, 'ink', 1.5, true));
  p.ring([0, -0.92], 0.12, 'ink', 2, true);
};

/** An ice-cream cone: a cone, point down, with a scoop. */
export const ICE_CREAM: Glyph = p => {
  p.line([[-0.55, -0.2], [0.55, -0.2], [0, 1]], 'ink', 3, true, 'accent');
  p.line([[-0.3, -0.2], [0.15, 0.55]], 'ink', 1.2);
  p.line([[0.3, -0.2], [-0.15, 0.55]], 'ink', 1.2);
  p.line([...arc([0, -0.2], 0.55, 180, 360, 12)], 'ink', 3, true, 'tint');
};

/** A paper cone (rolled paper), point down. */
export const PAPER_CONE: Glyph = p => {
  p.line([[-0.5, -0.9], [0.5, -0.9], [0.05, 1]], 'ink', 3, true, 'tint');
  p.line([[0.1, -0.9], [0.05, 1]], 'ink', 1.2);
  p.line(arc([0, -0.9], 0.5, 0, 180, 10, 0.12), 'ink', 2);
};

/** A drinking glass, standing. */
export const TUMBLER: Glyph = p => {
  p.line([[-0.5, -0.9], [-0.4, 0.95], [0.4, 0.95], [0.5, -0.9]], 'ink', 3);
  p.line(ellipse([0, -0.9], 0.5, 0.12, 16), 'ink', 2, true);
  p.line([[-0.44, -0.2], [0.44, -0.2]], 'grid', 1.5);
};

/** A water bottle, standing. */
export const BOTTLE: Glyph = p => {
  p.line([[-0.4, 1], [-0.4, -0.35], [-0.18, -0.6], [-0.18, -0.78], [0.18, -0.78], [0.18, -0.6], [0.4, -0.35], [0.4, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.2, -0.78], [-0.2, -1], [0.2, -1], [0.2, -0.78]], 'ink', 2.5, true, 'primary');
};

/** A candle with a flame. */
export const CANDLE: Glyph = p => {
  p.line([[-0.28, -0.45], [0.28, -0.45], [0.28, 1], [-0.28, 1]], 'ink', 3, true, 'tint');
  p.line([[0, -0.52], [0.16, -0.76], [0, -1], [-0.16, -0.76]], 'accent', 2, true, 'accent');
};

/** A dholak (a barrel drum) lying on its side, so it can roll. */
export const DHOLAK: Glyph = p => {
  p.line([[-0.75, -0.6], [-0.2, -0.68], [0.2, -0.68], [0.75, -0.6]], 'ink', 3);
  p.line([[-0.75, 0.6], [-0.2, 0.68], [0.2, 0.68], [0.75, 0.6]], 'ink', 3);
  p.line(ellipse([-0.75, 0], 0.22, 0.6, 16), 'ink', 3, true, 'tint');
  p.line(arc([0.75, 0], 0.22, -90, 90, 8, 0.6), 'ink', 3);
  [-0.45, -0.05, 0.35].forEach(x => p.line([[x, -0.66], [x + 0.25, 0.66]], 'accent', 1.5));
};

/** A matchbox: a small flat box, seen a little from above. */
export const MATCHBOX: Glyph = p => {
  p.line([[-1, -0.25], [0.7, -0.25], [1, -0.55], [-0.7, -0.55]], 'ink', 2.5, true);
  p.line([[-1, -0.25], [0.7, -0.25], [0.7, 0.45], [-1, 0.45]], 'ink', 3, true, 'tint');
  p.line([[0.7, -0.25], [1, -0.55], [1, 0.15], [0.7, 0.45]], 'ink', 2.5, true);
  p.line([[-0.8, 0.1], [0.5, 0.1]], 'grid', 1.5);
};

/** A gift box with a ribbon. */
export const GIFT_BOX: Glyph = p => {
  p.line([[-0.85, -0.3], [0.85, -0.3], [0.85, 0.9], [-0.85, 0.9]], 'ink', 3, true, 'tint');
  p.line([[-0.95, -0.55], [0.95, -0.55], [0.95, -0.3], [-0.95, -0.3]], 'ink', 3, true, 'accent');
  p.line([[0, -0.55], [0, 0.9]], 'accent', 3);
  p.line([[0, -0.55], [-0.4, -0.9], [-0.15, -0.55]], 'accent', 2);
  p.line([[0, -0.55], [0.4, -0.9], [0.15, -0.55]], 'accent', 2);
};

/** A closed book lying flat, seen a little from above. */
export const BOOK: Glyph = p => {
  p.line([[-0.95, -0.2], [0.75, -0.2], [0.95, -0.5], [-0.75, -0.5]], 'ink', 2.5, true, 'primary');
  p.line([[-0.95, -0.2], [0.75, -0.2], [0.75, 0.3], [-0.95, 0.3]], 'ink', 3, true, 'tint');
  p.line([[0.75, -0.2], [0.95, -0.5], [0.95, 0], [0.75, 0.3]], 'ink', 2.5, true);
  [-0.05, 0.1].forEach(y => p.line([[-0.85, y], [0.65, y]], 'grid', 1.2));
};

/** A carrom striker: a flat disc that slides. */
export const STRIKER: Glyph = p => {
  p.line(ellipse([0, 0], 0.95, 0.35, 20), 'ink', 3, true, 'tint');
  p.line([[-0.95, 0], [-0.95, 0.25]], 'ink', 2);
  p.line([[0.95, 0], [0.95, 0.25]], 'ink', 2);
  p.line(arc([0, 0.25], 0.95, 0, 180, 12, 0.35), 'ink', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Counting things (chapter 3 and later). Unit box, y down.

/** A mango with a stalk and a leaf. */
export const MANGO: Glyph = p => {
  p.line(ellipse([0, 0.12], 0.62, 0.85, 22, 28), 'ink', 3, true, 'accent');
  p.line([[0.32, -0.7], [0.45, -0.98]], 'ink', 2.5);
  p.line([...arc([0.75, -0.95], 0.32, 150, 290, 6), [0.45, -0.98]], 'primary', 2, true, 'primary');
};

/** A squirrel sitting up, facing right, with a big curled tail (centred). */
export const SQUIRREL: Glyph = p => {
  p.line(ellipse([0.15, 0.45], 0.45, 0.4, 18), 'ink', 3, true, 'tint');
  p.ring([0.6, -0.05], 0.25, 'ink', 3);
  p.line([[0.55, -0.3], [0.62, -0.5], [0.72, -0.28]], 'ink', 2);
  p.ring([0.68, -0.08], 0.04, 'ink', 1.5, true);
  p.line([[-0.25, 0.6], [-0.75, 0.4], [-0.95, -0.1], [-0.75, -0.6], [-0.35, -0.75], [-0.25, -0.45], [-0.5, -0.3], [-0.55, 0.05], [-0.3, 0.3]], 'ink', 3);
  p.line([[0.05, 0.85], [0.05, 1]], 'ink', 2.5);
  p.line([[0.35, 0.85], [0.35, 1]], 'ink', 2.5);
};

/** A small bird, side view, facing right (centred). */
export const BIRD: Glyph = p => {
  p.line(ellipse([-0.05, 0.2], 0.62, 0.42, 18), 'ink', 3, true, 'tint');
  p.ring([0.55, -0.25], 0.28, 'ink', 3);
  p.ring([0.6, -0.3], 0.05, 'ink', 1.5, true);
  p.line([[0.8, -0.3], [1, -0.18], [0.8, -0.12]], 'accent', 2.5, true, 'accent');
  p.line([[-0.6, 0.1], [-1, -0.05], [-0.9, 0.3]], 'ink', 2.5);
  p.line([[-0.25, 0.05], [0.1, 0.3], [-0.35, 0.35]], 'ink', 2);
  p.line([[0, 0.6], [0, 0.85]], 'ink', 2);
  p.line([[0.2, 0.6], [0.2, 0.85]], 'ink', 2);
};

/** A hand with `n` fingers up (0 to 5): fingers first, from the one next to the thumb; the thumb is the fifth. */
export const hand = (n: number): Glyph => p => {
  p.line([[-0.5, -0.05], [0.5, -0.05], [0.5, 0.6], [0.35, 1], [-0.35, 1], [-0.5, 0.6]], 'ink', 2.5, true, 'tint');
  [-0.36, -0.12, 0.12, 0.36].forEach((x, i) => {
    const up = i < n;
    const top = up ? (i === 1 ? -1 : i === 3 ? -0.72 : -0.9) : -0.3;
    p.line([[x - 0.1, -0.05], ...arc([x, top], 0.1, 180, 360, 6), [x + 0.1, -0.05]], 'ink', 2.5, false, up ? 'tint' : undefined);
  });
  if (n >= 5) {
    p.line([[-0.5, 0.5], [-0.92, 0.02], [-0.78, -0.1], [-0.5, 0.15]], 'ink', 2.5, true, 'tint');
  } else {
    p.line([[-0.5, 0.45], [-0.1, 0.3], [-0.12, 0.16], [-0.5, 0.2]], 'ink', 2.5, true, 'tint');
  }
};

const DOT_SPOTS: Record<number, Pt[]> = (() => {
  const g = 0.55;
  const c: Pt[] = [
    [-g, -g],
    [g, -g],
    [-g, g],
    [g, g],
  ];
  const mid: Pt[] = [
    [-g, 0],
    [g, 0],
  ];
  const tb: Pt[] = [
    [0, -g],
    [0, g],
  ];
  return {
    1: [[0, 0]],
    2: [
      [-g, -g],
      [g, g],
    ],
    3: [[-g, -g], [0, 0], [g, g]],
    4: c,
    5: [...c, [0, 0]],
    6: [...c, ...mid],
    7: [...c, ...mid, [0, 0]],
    8: [...c, ...mid, ...tb],
    9: [...c, ...mid, ...tb, [0, 0]],
  };
})();

/** A card with `n` dots (1 to 9) in the usual patterns, so a child sees the number at a glance. */
export const dots = (n: number): Glyph => p => {
  p.line([[-0.95, -0.95], [0.95, -0.95], [0.95, 0.95], [-0.95, 0.95]], 'ink', 2.5, true);
  (DOT_SPOTS[n] ?? []).forEach(q => p.ring(q, 0.17, 'ink', 1.5, true));
};

/** A jamun (a small dark oval fruit) with a stalk and a leaf on top. */
export const JAMUN: Glyph = p => {
  p.line(ellipse([0, 0.2], 0.55, 0.75, 18), 'ink', 3, true, 'ink');
  p.ring([-0.18, -0.05], 0.1, 'tint', 1.5, true);
  p.line([[0, -0.55], [0.05, -0.85]], 'ink', 2.5);
  p.line([[0.05, -0.8], [0.6, -1], [0.35, -0.65]], 'primary', 2, true, 'primary');
};

/** A lotus flower on a leaf. */
export const LOTUS: Glyph = p => {
  p.line(ellipse([0, 0.7], 0.95, 0.22, 18), 'primary', 2.5, true, 'primary');
  p.line([[0, 0.55], [-0.3, 0], [0, -0.85], [0.3, 0]], 'ink', 2.5, true, 'accent');
  p.line([[-0.05, 0.55], [-0.75, 0.15], [-0.5, -0.4], [-0.2, 0.1]], 'ink', 2.5, true, 'accent');
  p.line([[0.05, 0.55], [0.75, 0.15], [0.5, -0.4], [0.2, 0.1]], 'ink', 2.5, true, 'accent');
};

/** A five-pointed star. */
export const STAR: Glyph = p => {
  const pts: Pt[] = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (Math.PI * i) / 5;
    const r = i % 2 ? 0.42 : 1;
    return [r * Math.cos(a), r * Math.sin(a) + 0.08];
  });
  p.line(pts, 'ink', 2.5, true, 'accent');
};

/** A tea cup with a handle. */
export const CUP: Glyph = p => {
  p.line([[-0.7, -0.5], [0.5, -0.5], [0.4, 0.6], [-0.6, 0.6]], 'ink', 3, true, 'tint');
  p.line(arc([0.5, 0], 0.3, -80, 80, 8, 0.35), 'ink', 2.5);
  p.line([[-0.85, 0.75], [0.65, 0.75]], 'ink', 2.5);
};

/** A spoon lying flat. */
export const SPOON: Glyph = p => {
  p.line(ellipse([-0.6, 0], 0.35, 0.22, 14), 'ink', 2.5, true, 'tint');
  p.line([[-0.25, 0], [1, 0]], 'ink', 3);
};

/** An apple. */
export const APPLE: Glyph = p => {
  p.line([...arc([-0.32, 0.1], 0.6, 100, 300, 10), ...arc([0.32, 0.1], 0.6, 240, 440, 10)], 'ink', 3, true, 'accent');
  p.line([[0, -0.45], [0.1, -0.9]], 'ink', 2.5);
  p.line([[0.1, -0.75], [0.55, -0.95], [0.35, -0.6]], 'primary', 2, true, 'primary');
};

/** A banana: a thick crescent with a stalk. */
export const BANANA: Glyph = p => {
  p.line([...arc([0, -1.0], 1.3, 30, 150, 14), ...arc([0, -1.5], 1.45, 132, 48, 14)], 'ink', 3, true, 'accent');
  p.line([[-1.13, -0.35], [-1.0, -0.42]], 'ink', 3.5);
  p.line([[0.95, -0.42], [1.1, -0.5]], 'ink', 2.5);
};

/** A child's face seen from the front. */
export const CHILD_FACE: Glyph = p => {
  p.ring([0, 0.1], 0.8, 'ink', 3);
  p.line(arc([0, 0.1], 0.8, 200, 340, 10), 'ink', 4);
  p.ring([-0.3, 0.05], 0.09, 'ink', 1.5, true);
  p.ring([0.3, 0.05], 0.09, 'ink', 1.5, true);
  p.line(arc([0, 0.3], 0.3, 30, 150, 8), 'ink', 2);
};

/** A sheet of drawing paper. */
export const PAPER: Glyph = p => {
  p.line([[-0.7, -0.9], [0.4, -0.9], [0.7, -0.6], [0.7, 0.9], [-0.7, 0.9]], 'ink', 2.5, true, 'tint');
  p.line([[0.4, -0.9], [0.4, -0.6], [0.7, -0.6]], 'ink', 1.5);
};

/** A crayon, lying flat, point to the right. */
export const CRAYON: Glyph = p => {
  p.line([[-1, -0.25], [0.55, -0.25], [1, 0], [0.55, 0.25], [-1, 0.25]], 'ink', 2.5, true, 'accent');
  p.line([[0.55, -0.25], [0.55, 0.25]], 'ink', 1.5);
};

/** A pencil, lying flat, point to the right. */
export const PENCIL: Glyph = p => {
  p.line([[-1, -0.18], [0.6, -0.18], [1, 0], [0.6, 0.18], [-1, 0.18]], 'ink', 2.5, true, 'tint');
  p.line([[0.6, -0.18], [0.6, 0.18]], 'ink', 1.5);
  p.line([[0.88, -0.05], [1, 0], [0.88, 0.05]], 'ink', 2, true, 'ink');
};

/** An umbrella, open. */
export const UMBRELLA: Glyph = p => {
  p.line([...arc([0, 0], 0.95, 180, 360, 14), [0.95, 0], [0.63, -0.12], [0.32, 0], [0, -0.12], [-0.32, 0], [-0.63, -0.12]], 'ink', 2.5, true, 'accent');
  p.line([[0, -0.95], [0, 0.85]], 'ink', 2.5);
  p.line(arc([-0.15, 0.85], 0.15, 0, 180, 6), 'ink', 2.5);
};

/** A ladybird seen from above with `n` dots (1 to 9) on its back, in the dot-card patterns. */
export const ladybird = (n: number): Glyph => p => {
  p.line(ellipse([-0.95, 0], 0.32, 0.36, 12), 'ink', 2.5, true, 'ink');
  p.line([[-1.15, -0.3], [-1.35, -0.6]], 'ink', 2);
  p.line([[-1.15, 0.3], [-1.35, 0.6]], 'ink', 2);
  [-0.45, 0, 0.45].forEach(x => {
    p.line([[x, -0.7], [x - 0.1, -1]], 'ink', 2);
    p.line([[x, 0.7], [x - 0.1, 1]], 'ink', 2);
  });
  p.line(ellipse([0.05, 0], 0.85, 0.75, 22), 'ink', 3, true, 'accent');
  p.line([[-0.8, 0], [0.9, 0]], 'ink', 2);
  (DOT_SPOTS[n] ?? []).forEach(q => p.ring([0.05 + q[0] * 0.82, q[1] * 0.75], 0.14, 'ink', 1.5, true));
};

/** A round bead with a hole. */
export const BEAD: Glyph = p => {
  p.line(ellipse([0, 0], 0.9, 0.8, 16), 'ink', 2.5, true, 'accent');
  p.ring([0, 0], 0.18, 'ink', 1.5, false);
};

/** A small round stone (the book's dark stones split by a stick). */
export const STONE: Glyph = p => {
  p.line([[-0.9, 0.5], [-0.75, -0.35], [-0.2, -0.8], [0.45, -0.7], [0.9, -0.1], [0.8, 0.55], [0.1, 0.8], [-0.5, 0.75]], 'ink', 2.5, true, 'ink');
};

/** A thin stick standing up. */
export const STICK: Glyph = p => {
  p.line([[-0.08, -1], [0.08, -1], [0.08, 1], [-0.08, 1]], 'ink', 2, true, 'accent');
};

/** A balloon on a string. */
export const BALLOON: Glyph = p => {
  p.line(ellipse([0, -0.3], 0.6, 0.7, 18), 'ink', 2.5, true, 'accent');
  p.line([[-0.1, 0.4], [0.1, 0.4], [0, 0.5]], 'ink', 2, true);
  p.line([[0, 0.5], [0.15, 0.75], [-0.1, 1]], 'ink', 1.5);
};

/** A round laddoo with a few speckles. */
export const LADDOO: Glyph = p => {
  p.line(ellipse([0, 0], 0.85, 0.85, 18), 'ink', 2.5, true, 'accent');
  ([[-0.3, -0.3], [0.25, -0.1], [-0.1, 0.35], [0.4, 0.4]] as Pt[]).forEach(q => p.ring(q, 0.07, 'ink', 1, true));
};

/** A sea shell (a fan with ridges). */
export const SHELL: Glyph = p => {
  p.line([[0, 0.85], ...arc([0, 0.85], 1.5, 210, 330, 12), [0, 0.85]], 'ink', 2.5, true, 'tint');
  [-0.45, 0, 0.45].forEach(x => p.line([[0, 0.85], [x * 1.4, -0.4]], 'ink', 1.5));
};

/** A glass marble with a swirl. */
export const MARBLE: Glyph = p => {
  p.line(ellipse([0, 0], 0.8, 0.8, 18), 'ink', 2.5, true, 'primary');
  p.line(arc([0, 0], 0.45, 200, 340, 8), 'ink', 1.5);
};

/** A coconut with its three eyes. */
export const COCONUT: Glyph = p => {
  p.line(ellipse([0, 0.05], 0.85, 0.9, 18), 'ink', 3, true, 'accent');
  ([[-0.22, -0.35], [0.22, -0.35], [0, -0.05]] as Pt[]).forEach(q => p.ring(q, 0.1, 'ink', 1.5, true));
};

/** A spinning top (lattu) with its point down. */
export const TOP: Glyph = p => {
  p.line([[-0.8, -0.3], [0.8, -0.3], [0.1, 0.9], [-0.1, 0.9]], 'ink', 2.5, true, 'accent');
  p.line([[-0.8, -0.3], [-0.5, -0.6], [0.5, -0.6], [0.8, -0.3]], 'ink', 2.5, true, 'tint');
  p.line([[0, -0.6], [0, -1]], 'ink', 3);
  p.line([[-0.6, -0.05], [0.6, -0.05]], 'ink', 1.5);
};

/** A clay pot. */
export const POT: Glyph = p => {
  p.line([[-0.45, -0.8], [0.45, -0.8], [0.35, -0.6], [0.85, -0.1], [0.6, 0.65], [0.3, 0.85], [-0.3, 0.85], [-0.6, 0.65], [-0.85, -0.1], [-0.35, -0.6]], 'ink', 2.5, true, 'accent');
  p.line([[-0.7, 0.1], [0.7, 0.1]], 'ink', 1.5);
};

/** A tomato with a green star of leaves on top. */
export const TOMATO: Glyph = p => {
  p.line(ellipse([0, 0.12], 0.9, 0.75, 20), 'ink', 2.5, true, 'accent');
  p.line([[-0.4, -0.55], [0, -0.4], [0.4, -0.55], [0.15, -0.6], [0, -0.85], [-0.15, -0.6]], 'primary', 2, true, 'primary');
};

/** A carrot, pointed end down, with leaves. */
export const CARROT: Glyph = p => {
  p.line([[-0.4, -0.45], [0.4, -0.45], [0.05, 1], [-0.05, 1]], 'ink', 2.5, true, 'accent');
  [-0.2, 0, 0.2].forEach(x => p.line([[x * 0.5, -0.45], [x * 2, -1]], 'primary', 2.5));
  p.line([[-0.25, 0], [0.05, 0]], 'ink', 1.5);
  p.line([[0, 0.4], [0.15, 0.4]], 'ink', 1.5);
};

/** A white radish (mooli) with leaves. */
export const RADISH: Glyph = p => {
  p.line([[-0.3, -0.4], [0.3, -0.4], [0.2, 0.6], [0, 1], [-0.2, 0.6]], 'ink', 2.5, true, 'tint');
  p.line([[0, -0.4], [-0.5, -1]], 'primary', 2.5);
  p.line([[0, -0.4], [0.5, -1]], 'primary', 2.5);
  p.line([[0, -0.4], [0, -1]], 'primary', 2.5);
};

/** A bangle (a ring seen from the side, tilted). */
export const BANGLE: Glyph = p => {
  p.line(ellipse([0, 0], 0.9, 0.45, 20), 'accent', 3.5, true);
  p.line(ellipse([0, 0], 0.72, 0.3, 20), 'ink', 1.5, true);
};

/** A wrapped toffee. */
export const TOFFEE: Glyph = p => {
  p.line(ellipse([0, 0], 0.5, 0.38, 14), 'ink', 2.5, true, 'accent');
  p.line([[-0.5, 0], [-0.95, -0.35], [-0.95, 0.35]], 'ink', 2, true, 'tint');
  p.line([[0.5, 0], [0.95, -0.35], [0.95, 0.35]], 'ink', 2, true, 'tint');
};

/** A lemon: a small oval with pointed ends. */
export const LEMON: Glyph = p => {
  p.line([[-0.95, 0], ...arc([0, 0.9], 1.2, 228, 312, 8), [0.95, 0], ...arc([0, -0.9], 1.2, 48, 132, 8)], 'ink', 2.5, true, 'accent');
};

/** A jug with a handle and a spout. */
export const JUG: Glyph = p => {
  p.line([[-0.55, -0.8], [0.45, -0.8], [0.75, -0.95], [0.55, -0.6], [0.6, 1], [-0.6, 1]], 'ink', 2.5, true, 'tint');
  p.line([[-0.58, -0.5], [-0.95, -0.4], [-0.95, 0.4], [-0.6, 0.5]], 'ink', 2.5);
};

/** A bucket full of water (a line of water near the top). */
export const BUCKET: Glyph = p => {
  p.line([[-0.85, -0.55], [-0.65, 1], [0.65, 1], [0.85, -0.55]], 'ink', 3, true, 'tint');
  p.line([[-0.8, -0.3], [0.8, -0.3]], 'primary', 2);
  p.line(arc([0, -0.55], 0.85, 180, 360, 10), 'ink', 1.5);
};

/** A mug: a straight cup with a handle (no saucer). */
export const MUG: Glyph = p => {
  p.line([[-0.6, -0.8], [0.45, -0.8], [0.45, 0.9], [-0.6, 0.9]], 'ink', 3, true, 'tint');
  p.line([[0.45, -0.45], [0.9, -0.45], [0.9, 0.45], [0.45, 0.45]], 'ink', 2.5);
};

/** A woven basket; with `cat`, a cat's head peeks out of it. */
export const basket = (cat = false): Glyph => p => {
  if (cat) {
    p.ring([0, -0.45], 0.42, 'ink', 3, false);
    p.line([[-0.32, -0.7], [-0.3, -1.05], [-0.08, -0.85]], 'ink', 2.5);
    p.line([[0.08, -0.85], [0.3, -1.05], [0.32, -0.7]], 'ink', 2.5);
    p.ring([-0.14, -0.5], 0.05, 'ink', 1.5, true);
    p.ring([0.14, -0.5], 0.05, 'ink', 1.5, true);
  }
  p.line([[-0.95, -0.15], [0.95, -0.15], [0.7, 0.9], [-0.7, 0.9]], 'ink', 3, true, 'accent');
  [-0.45, 0, 0.45].forEach(x => p.line([[x * 1.05, -0.15], [x * 0.78, 0.9]], 'ink', 1.5));
  p.line([[-0.85, 0.3], [0.85, 0.3]], 'ink', 1.5);
};
