/**
 * Drawing helpers for Class 6 Social Science chapters 4 to 6 (history: timelines, sources, the
 * subcontinent and the Harappan cities). Used only by `lessons/social/ch4.ts`, `ch5.ts`, `ch6.ts` and
 * their chapter games. Pure kit code: no randomness, roles not colours.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, glyph, type Glyph } from '@/lineart/gen/figures';
import { group } from '@/lineart/geometry';
import type { Bi, Pt } from '@/lineart/scene';

export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** A year before the Common Era, written the book's way: "560 BCE" / "560 सा.सं.पू.". */
export const bce = (n: number): Bi => ({ en: `${group(n)} BCE`, hi: `${group(n)} सा.सं.पू.` });
/** A year of the Common Era: "1947 CE" / "1947 सा.सं.". */
export const ce = (n: number): Bi => ({ en: `${n} CE`, hi: `${n} सा.सं.` });
/** A signed year (negative = BCE) written as BCE or CE. */
export const yearText = (y: number): Bi => (y < 0 ? bce(-y) : ce(y));

/** Ordinal for a century or millennium: 21 -> 21st / 21वीं. */
export function ordinal(n: number): Bi {
  const tens = n % 100;
  const suffix = tens >= 11 && tens <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th';
  const hiWords: Record<number, string> = { 1: 'पहली', 2: 'दूसरी', 3: 'तीसरी', 4: 'चौथी' };
  return { en: `${n}${suffix}`, hi: hiWords[n] ?? `${n}वीं` };
}

/** The century a CE year falls in (1 to 100 is the 1st, 2001 to 2100 the 21st). */
export const centuryOf = (year: number): number => Math.ceil(year / 100);
/** The millennium a CE year falls in (2001 to 3000 is the 3rd). */
export const millenniumOf = (year: number): number => Math.ceil(year / 1000);
/** First and last year of a CE century. */
export const centuryCE = (c: number): [number, number] => [(c - 1) * 100 + 1, c * 100];
/** A BCE century runs backwards: the 3rd century BCE is 300 BCE to 201 BCE. */
export const centuryBCE = (c: number): [number, number] => [c * 100, (c - 1) * 100 + 1];
/** A BCE millennium: the 1st is 1000 BCE to 1 BCE (written from the older end). */
export const millenniumBCE = (m: number): [number, number] => [m * 1000, (m - 1) * 1000 + 1];
/**
 * Years between a BCE year and a CE year. There is no year zero, so add the two and take away 1
 * (the book: 2 BCE to 2 CE is 2 + 2 − 1 = 3 years).
 */
export const yearsBetween = (bceYear: number, ceYear: number): number => bceYear + ceYear - 1;
/** Gregorian leap year: every 4th year, but a century year only when it divides by 400. */
export const isLeap = (y: number): boolean => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

/** A short text label, 13 units by default. */
export function label(d: Draw, p: Pt, t: string | Bi, o: Opts = {}): Draw {
  return d.text(p, t, { size: 13, ...o });
}

/** A straight arrow from a to b with a small head. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): Draw {
  const opts: Opts = { role: 'ink', stroke: 2, dur: 0.4, ...o };
  d.line(a, b, opts);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 7;
  const p1: Pt = [b[0] - h * Math.cos(ang - 0.45), b[1] - h * Math.sin(ang - 0.45)];
  const p2: Pt = [b[0] - h * Math.cos(ang + 0.45), b[1] - h * Math.sin(ang + 0.45)];
  return d.path([p1, b, p2], { ...opts, at: (opts.at ?? d.t) + (opts.dur ?? 0.4) * 0.8, dur: 0.15 });
}

/** A labelled box centred on `c`. */
export function box(d: Draw, c: Pt, w: number, h: number, t: string | Bi, o: Opts = {}): Draw {
  const size = o.size ?? 13;
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { stroke: 2, dur: 0.3, ...o, size: undefined });
  return d.text([c[0], c[1] + size * 0.35], t, { size, role: o.role === 'grid' ? 'ink' : o.role, at: (o.at ?? d.t) + 0.15, dur: 0.25 });
}

/** A time axis from `min` to `max` (signed years, BCE negative), drawn as an arrow to the right. */
export interface TimeAxis {
  x: (year: number) => number;
  y: number;
}
export function timeAxis(d: Draw, o: { min: number; max: number; x0?: number; x1?: number; y?: number; at?: number }): TimeAxis {
  const { min, max, x0 = 30, x1 = 290, y = 130 } = o;
  const at = o.at ?? d.t;
  d.line([x0, y], [x1 + 4, y], { stroke: 3, at, dur: 0.6 });
  d.path([[x1 - 3, y - 6], [x1 + 6, y], [x1 - 3, y + 6]], { stroke: 3, at: at + 0.5, dur: 0.15 });
  return { x: v => x0 + ((v - min) / (max - min)) * (x1 - 10 - x0), y };
}

/** A tick on the axis with a label below (or above when `up`), and an optional event name on the other side. */
export function yearTick(
  d: Draw,
  axis: TimeAxis,
  year: number,
  text: string | Bi,
  o: Opts & { up?: boolean; event?: string | Bi; eventDy?: number; size?: number } = {},
): Draw {
  const x = axis.x(year);
  const { up, event, eventDy = 26, ...rest } = o;
  const size = o.size ?? 12;
  d.line([x, axis.y - 6], [x, axis.y + 6], { stroke: 2.5, dur: 0.2, ...rest, size: undefined });
  if (text !== '') d.text([x, up ? axis.y - 12 : axis.y + 8 + size], text, { size, dur: 0.25, ...rest });
  if (event !== undefined) {
    const ey = up ? axis.y + 8 + eventDy : axis.y - eventDy;
    d.line([x, up ? axis.y + 7 : axis.y - 7], [x, up ? ey - size : ey + 4], { role: rest.role ?? 'primary', stroke: 1.5, dash: true, dur: 0.25, at: rest.at });
    d.text([x, ey], event, { size, role: rest.role ?? 'primary', dur: 0.25, at: rest.at });
  }
  return d;
}

// ---------------------------------------------------------------------------------------------------
// Glyphs (unit box -1..1, y down).

export const coin: Glyph = p => {
  p.ring([0, 0], 0.9, 'accent', 3);
  p.ring([0, 0], 0.6, 'accent', 1.5);
  p.line([[-0.25, 0.2], [0, -0.3], [0.25, 0.2]], 'accent', 2);
};
export const manuscript: Glyph = p => {
  p.line([[-0.8, -0.6], [0.8, -0.6], [0.8, 0.6], [-0.8, 0.6]], 'ink', 2.5, true, 'tint');
  [-0.3, 0, 0.3].forEach(y => p.line([[-0.6, y], [0.6, y]], 'ink', 1.5));
  p.ring([0, 0.6], 0.08, 'ink', 1.5);
};
export const inscription: Glyph = p => {
  p.line([[-0.55, 1], [-0.55, -0.55], [0, -1], [0.55, -0.55], [0.55, 1]], 'ink', 3, true, 'tint');
  [-0.45, -0.15, 0.15, 0.45].forEach(y => p.line([[-0.35, y], [0.35, y]], 'ink', 1.5));
};
export const handAxe: Glyph = p => {
  p.line([[0, -1], [0.55, 0], [0.4, 0.8], [-0.4, 0.8], [-0.55, 0]], 'ink', 3, true, 'tint');
  p.line([[0, -0.6], [0.2, 0.1]], 'ink', 1.5);
};
export const bone: Glyph = p => {
  p.line([[-0.6, 0], [0.6, 0]], 'ink', 6);
  [-0.75, 0.75].forEach(x => {
    p.ring([x, -0.15], 0.17, 'ink', 2.5);
    p.ring([x, 0.15], 0.17, 'ink', 2.5);
  });
};
export const fire: Glyph = p => {
  p.line([[0, -1], [0.45, -0.2], [0.55, 0.45], [0.2, 0.8], [-0.2, 0.8], [-0.55, 0.45], [-0.45, -0.2]], 'accent', 3, true, 'accent');
  p.line([[-0.8, 0.9], [0.8, 0.7]], 'ink', 3);
  p.line([[-0.8, 0.7], [0.8, 0.9]], 'ink', 3);
};
export const cave: Glyph = p => {
  p.line([[-1, 1], [-0.9, -0.3], [-0.5, -0.8], [0.2, -0.95], [0.8, -0.6], [1, 1]], 'ink', 3);
  p.line([...arc([0, 1], 0.5, 180, 360, 10, 0.8)], 'ink', 2.5);
};
export const bricks: Glyph = p => {
  p.line([[-1, -0.8], [1, -0.8], [1, 0.8], [-1, 0.8]], 'ink', 2.5, true, 'tint');
  [-0.27, 0.27].forEach(y => p.line([[-1, y], [1, y]], 'ink', 1.5));
  const joints: Array<[number, number, number]> = [
    [-0.5, -0.8, -0.27],
    [0.5, -0.8, -0.27],
    [0, -0.27, 0.27],
    [-0.5, 0.27, 0.8],
    [0.5, 0.27, 0.8],
  ];
  joints.forEach(([x, a, b]) => p.line([[x, a], [x, b]], 'ink', 1.5));
};
export const beads: Glyph = p => {
  p.line(arc([0, -0.4], 0.9, 20, 160, 10), 'ink', 1.5);
  arc([0, -0.4], 0.9, 20, 160, 6).forEach(c => p.ring(c, 0.16, 'accent', 2.5, true));
};
export const boat: Glyph = p => {
  p.line([[-1, 0.3], [1, 0.3], [0.65, 0.8], [-0.65, 0.8]], 'ink', 3, true, 'tint');
  p.line([[0, 0.3], [0, -1]], 'ink', 2.5);
  p.line([[0.05, -0.9], [0.7, 0.1], [0.05, 0.1]], 'ink', 2, true);
};
export const sealStamp: Glyph = p => {
  p.line([[-0.9, -0.9], [0.9, -0.9], [0.9, 0.9], [-0.9, 0.9]], 'ink', 3, true, 'tint');
  // script signs along the top
  [-0.5, -0.15, 0.2, 0.5].forEach((x, i) => p.line(i % 2 ? [[x, -0.72], [x + 0.12, -0.5]] : [[x, -0.72], [x, -0.48]], 'ink', 2));
  // a simple bull-like animal
  p.line([[-0.55, 0.05], [0.35, 0.05], [0.45, 0.45], [-0.5, 0.45]], 'ink', 2.5, true);
  p.line([[0.35, 0.05], [0.65, -0.15], [0.7, 0.05]], 'ink', 2);
  p.line([[0.62, -0.15], [0.75, -0.4]], 'ink', 2);
  [-0.4, -0.2, 0.15, 0.35].forEach(x => p.line([[x, 0.45], [x, 0.7]], 'ink', 2));
};
export const calendar: Glyph = p => {
  p.line([[-0.85, -0.8], [0.85, -0.8], [0.85, 0.9], [-0.85, 0.9]], 'ink', 2.5, true);
  p.line([[-0.85, -0.45], [0.85, -0.45]], 'ink', 2);
  [-0.4, 0.4].forEach(x => p.line([[x, -1], [x, -0.65]], 'ink', 2.5));
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 4; c++) {
      p.ring([-0.55 + c * 0.37, -0.15 + r * 0.35], 0.06, 'ink', 2, true);
    }
  }
};
export const puzzle: Glyph = p => {
  p.line([[-0.8, -0.8], [-0.15, -0.8], ...arc([0, -0.8], 0.17, 180, 360, 8), [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8]], 'ink', 2.5, true, 'tint');
};
export const magnifier: Glyph = p => {
  p.ring([-0.2, -0.2], 0.6, 'ink', 3);
  p.line([[0.25, 0.25], [0.9, 0.9]], 'ink', 4);
};
export const stupa: Glyph = p => {
  p.line([[-1, 1], [1, 1]], 'ink', 3);
  p.line([[-0.85, 1], [-0.85, 0.7], [0.85, 0.7], [0.85, 1]], 'ink', 2.5);
  p.line(arc([0, 0.7], 0.8, 180, 360, 14), 'ink', 3);
  p.line([[0, -0.1], [0, -0.55]], 'ink', 2);
  p.line([[-0.25, -0.4], [0.25, -0.4]], 'ink', 2);
};
export const jamunTree: Glyph = p => {
  p.line([[-0.08, 1], [-0.08, 0.1], [0.08, 0.1], [0.08, 1]], 'ink', 2.5);
  p.ring([0, -0.35], 0.6, 'primary', 3);
  const fruit: Pt[] = [[-0.25, -0.5], [0.2, -0.6], [0.05, -0.2], [-0.3, -0.1], [0.3, -0.2]];
  fruit.forEach(c => p.ring(c, 0.08, 'ink', 2, true));
};
export const plough: Glyph = p => {
  p.line([[-1, -0.6], [0.3, 0.3]], 'ink', 3);
  p.line([[0.1, 0.15], [0.5, 0.8], [0.95, 0.7]], 'ink', 3);
  p.line([[0.3, 0.3], [0.65, -0.5]], 'ink', 3);
};
export const bangles: Glyph = p => {
  [-0.5, -0.1, 0.3].forEach(y => p.line(arc([0, y], 0.6, 0, 360, 16, 0.18), 'accent', 2.5, true));
};
export const mirror: Glyph = p => {
  p.ring([0, -0.3], 0.6, 'ink', 3);
  p.line([[0, 0.3], [0, 1]], 'ink', 4);
};
export const scroll = manuscript;

/** Draws one of the glyphs above. */
export function draw(d: Draw, g: Glyph, at: Pt, size: number, o: Opts = {}): Draw {
  return glyph(d, g, { at, size, start: o.at, role: o.role, dash: o.dash, dur: o.dur, hideAt: o.hideAt, move: o.move });
}

// ---------------------------------------------------------------------------------------------------
// A simple outline of the Indian subcontinent (own drawing, not traced), in scene units.

/** Points of the outline for a map whose box is about x 60..262, y 24..200. */
export const SUBCONTINENT: Pt[] = [
  [62, 108],
  [70, 80],
  [88, 60],
  [108, 44],
  [128, 28],
  [148, 38],
  [176, 60],
  [212, 72],
  [244, 68],
  [262, 82],
  [250, 100],
  [232, 104],
  [218, 112],
  [200, 126],
  [182, 146],
  [166, 172],
  [152, 198],
  [140, 180],
  [130, 152],
  [120, 126],
  [104, 118],
  [86, 112],
];

/** Draws the outline (and optionally a Himalaya zigzag) and returns nothing. */
export function subcontinent(d: Draw, o: Opts & { mountains?: boolean } = {}): Draw {
  d.poly(SUBCONTINENT, { stroke: 2.5, fill: 'tint', fillOpacity: 0.25, dur: 1, ...o });
  if (o.mountains) {
    const zig: Pt[] = [];
    for (let i = 0; i <= 16; i++) {
      const x = 104 + i * 8.5;
      zig.push([x, 52 + (i / 16) * 18 + (i % 2 ? -6 : 0)]);
    }
    d.path(zig, { stroke: 2, role: 'ink', at: (o.at ?? d.t) + 0.6, dur: 0.6 });
  }
  return d;
}

/** A small dot with a name beside it (a place on a map). */
export function place(d: Draw, p: Pt, name: string | Bi, o: Opts & { dx?: number; dy?: number; anchor?: 'start' | 'middle' | 'end' } = {}): Draw {
  const { dx = 7, dy = 4, anchor = 'start', ...rest } = o;
  d.circle(p, 3.5, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, dur: 0.2, ...rest });
  return d.text([p[0] + dx, p[1] + dy], name, { size: 12, anchor, dur: 0.25, ...rest });
}
