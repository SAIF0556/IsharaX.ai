/**
 * Drawing helpers for Class 6 Science chapter 5 (लंबाई एवं गति का मापन): rulers with cm and mm marks,
 * a handspan, a footprint, a bus, a kilometre stone, an eye, park rides, and a to-and-fro "flip-book"
 * for things that swing. Used by `lineart/lessons/science/ch5.ts` and the chapter's quiz pictures.
 * Pure geometry, deterministic, roles not colours.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Glyph } from '@/lineart/gen/figures';
import { rotatePoint } from '@/lineart/geometry';
import type { Bi, Move, Pt, Role } from '@/lineart/scene';

export { arrow, label } from '@/lineart/gen/science/ch4-magnets';

export interface RulerOpts {
  at?: number;
  /** The number written at the first big mark (a broken scale starts at 1). */
  from?: number;
  /** Draw the millimetre marks too (only when a centimetre is at least 8 units wide). */
  mm?: boolean;
  /** Height of the ruler body (default 26). */
  h?: number;
  /** Write a number at every `labelEvery`-th centimetre mark (default 1; 0 for none). */
  labelEvery?: number;
  /** Text size of the numbers (default 12). */
  size?: number;
  /** A jagged left end (a broken scale), this many cm before the first mark. */
  broken?: number;
  /** Extra length before the first and after the last mark (default 6 units). */
  pad?: number;
  role?: Role;
  move?: Move;
  hideAt?: number;
}

/**
 * A ruler lying flat: its top edge is at `y`, the mark for `from` is at `x0`, it shows `cm` centimetres,
 * `u` units per centimetre. Returns the x of a reading `v` (in cm, counted from `from`).
 */
export function ruler(d: Draw, x0: number, y: number, cm: number, u: number, o: RulerOpts = {}): (v: number) => number {
  const at = o.at ?? d.t;
  const h = o.h ?? 26;
  const pad = o.pad ?? 6;
  const from = o.from ?? 0;
  const base: Opts = { at, role: o.role, move: o.move, hideAt: o.hideAt };
  const x1 = x0 + cm * u + pad;
  const left = o.broken !== undefined ? x0 - o.broken * u : x0 - pad;
  if (o.broken !== undefined) {
    const zig: Pt[] = [[left, y], [left + 5, y + h * 0.25], [left - 2, y + h * 0.5], [left + 4, y + h * 0.75], [left, y + h]];
    d.path([[left, y + h], [x1, y + h], [x1, y], ...zig], { ...base, stroke: 2.5 });
  } else {
    d.rect([left, y], [x1, y + h], { ...base, stroke: 2.5 });
  }
  const every = o.labelEvery ?? 1;
  for (let i = 0; i <= cm; i++) {
    const x = x0 + i * u;
    const big = h * 0.42;
    d.line([x, y], [x, y + big], { ...base, stroke: 1.6, dur: 0.2 });
    if (every > 0 && i % every === 0) {
      d.text([x, y + big + (o.size ?? 12)], String(from + i), { ...base, size: o.size ?? 12, dur: 0.2 });
    }
    if (o.mm && u >= 8 && i < cm) {
      for (let k = 1; k < 10; k++) {
        const xm = x + (k * u) / 10;
        d.line([xm, y], [xm, y + (k === 5 ? h * 0.3 : h * 0.2)], { ...base, stroke: 1, dur: 0.2 });
      }
    }
  }
  return (v: number) => x0 + (v - from) * u;
}

/** A bracket under (or over, `up`) the span a..b at height y, with a label. */
export function span(d: Draw, a: number, b: number, y: number, text: Bi | string, o: { at?: number; up?: boolean; size?: number; role?: Role } = {}): void {
  const s = o.up ? -1 : 1;
  const at = o.at ?? d.t;
  d.path([[a, y - 5 * s], [a, y], [b, y], [b, y - 5 * s]], { at, stroke: 2, role: o.role ?? 'accent' });
  d.text([(a + b) / 2, y + s * (o.size ?? 13) + (s > 0 ? 2 : -2)], text, { at, size: o.size ?? 13, dur: 0.3 });
}

/** A stretched hand seen from above: thumb tip at the left edge, little finger tip at the right. */
export const hand: Glyph = p => {
  p.ring([0, 0.5], 0.34);
  p.line([[-0.26, 0.36], [-0.62, 0.12], [-1, 0]], 'ink', 3);
  p.line([[-0.2, 0.18], [-0.38, -0.62]], 'ink', 3);
  p.line([[0, 0.16], [0, -0.78]], 'ink', 3);
  p.line([[0.2, 0.18], [0.38, -0.62]], 'ink', 3);
  p.line([[0.26, 0.36], [0.64, 0.1], [1, -0.04]], 'ink', 3);
};

/** A footprint (heel down, toes up) in the unit box. */
export const foot: Glyph = p => {
  p.line([[-0.3, 1], [-0.42, 0.4], [-0.4, -0.3], [-0.2, -0.62], [0.2, -0.62], [0.38, -0.3], [0.32, 0.4], [0.2, 1]], 'ink', 2.5, true, 'tint');
  p.ring([-0.3, -0.86], 0.11);
  p.ring([-0.06, -0.92], 0.11);
  p.ring([0.18, -0.88], 0.1);
  p.ring([0.38, -0.76], 0.09);
};

/** A forearm from elbow (left) to fingertips (right): the "हाथ" length people measure cloth with. */
export const forearm: Glyph = p => {
  p.line([[-1, -0.18], [0.5, -0.24], [0.72, -0.34], [1, -0.12], [0.98, 0.1], [0.5, 0.2], [-1, 0.2]], 'ink', 2.5, true, 'tint');
  p.line([[0.5, -0.24], [0.5, 0.2]], 'grid', 1.5);
};

/** A city bus seen from the side, with three windows. */
export const bus: Glyph = p => {
  p.line([[-1, 0.5], [-1, -0.5], [0.9, -0.5], [1, -0.2], [1, 0.5]], 'ink', 3, true);
  for (let i = 0; i < 3; i++) {
    const x = -0.85 + i * 0.55;
    p.line([[x, -0.35], [x + 0.42, -0.35], [x + 0.42, 0], [x, 0]], 'ink', 2, true, 'tint');
  }
  p.ring([-0.6, 0.6], 0.18, 'ink', 3, true);
  p.ring([0.6, 0.6], 0.18, 'ink', 3, true);
};

/** An eye seen from the side, looking down. */
export const eye: Glyph = p => {
  p.line([[-1, 0], [-0.4, -0.5], [0.4, -0.5], [1, 0], [0.4, 0.5], [-0.4, 0.5]], 'ink', 2.5, true);
  p.ring([0, 0.05], 0.34, 'ink', 2, true);
};

/** A bow (dhanush), an old unit of length. */
export const bow: Glyph = p => {
  p.line([[-0.2, -1], [0.35, -0.6], [0.55, 0], [0.35, 0.6], [-0.2, 1]], 'ink', 3);
  p.line([[-0.2, -1], [-0.2, 1]], 'ink', 1.5);
};

/** A kilometre stone standing on y = `base` at x, with two lines of text (a place and a distance). */
export function milestone(d: Draw, x: number, base: number, place: Bi, km: number, o: { at?: number; move?: Move; hideAt?: number } = {}): void {
  const at = o.at ?? d.t;
  const w = 30;
  const top = base - 64;
  const arc: Pt[] = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI + (Math.PI * i) / 8;
    return [x + w * Math.cos(a), top + 22 + 22 * Math.sin(a)] as Pt;
  });
  d.path([[x - w, base], ...arc, [x + w, base]], { at, stroke: 2.5, move: o.move, hideAt: o.hideAt });
  d.text([x, top + 26], place, { at: at + 0.2, size: 12, move: o.move, hideAt: o.hideAt });
  d.text([x, top + 46], `${km} km`, { at: at + 0.3, size: 13, move: o.move, hideAt: o.hideAt });
}

/**
 * A flip-book swing: draws `drawAt(angle, at, hideAt)` for each angle in turn, `every` seconds apart; the
 * last one stays. Used for a pendulum, a swing seat and a vibrating strip.
 */
export function flip(d: Draw, angles: number[], every: number, start: number, drawAt: (angle: number, at: number, hideAt?: number) => void): void {
  angles.forEach((a, i) => {
    const at = start + i * every;
    drawAt(a, at, i < angles.length - 1 ? at + every : undefined);
  });
}

/** A bob hanging from `pivot` on a thread of length `len`, turned by `deg` (0 = straight down, + to the right). */
export function bob(d: Draw, pivot: Pt, len: number, deg: number, o: { at?: number; hideAt?: number; r?: number; square?: boolean } = {}): Pt {
  const end = rotatePoint([pivot[0], pivot[1] + len], pivot, -deg);
  const r = o.r ?? 10;
  d.line(pivot, end, { at: o.at, hideAt: o.hideAt, stroke: 1.8, dur: 0.05 });
  if (o.square) {
    d.rect([end[0] - r, end[1]], [end[0] + r, end[1] + r * 1.3], { at: o.at, hideAt: o.hideAt, stroke: 2.5, fill: 'tint', fillOpacity: 0.6, dur: 0.05 });
  } else {
    d.circle(end, r, { at: o.at, hideAt: o.hideAt, stroke: 2.5, fill: 'tint', fillOpacity: 0.6, dur: 0.05 });
  }
  return end;
}

/** Points on a circle around c (for paths a marker travels along), starting at the top, clockwise. */
export function ringPath(c: Pt, r: number, turns = 1, n = 48): Pt[] {
  return Array.from({ length: Math.round(n * turns) + 1 }, (_, i) => {
    const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
  });
}

/** A slide (side view) standing on y = base, ladder on the left. */
export function slide(d: Draw, x: number, base: number, o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  d.line([x, base], [x, base - 80], { at, stroke: 2.5 });
  d.line([x + 14, base], [x + 14, base - 80], { at, stroke: 2.5 });
  for (let k = 1; k < 5; k++) {
    d.line([x, base - k * 16], [x + 14, base - k * 16], { at, stroke: 1.5 });
  }
  d.path([[x + 14, base - 80], [x + 30, base - 80], [x + 86, base - 8], [x + 100, base - 8]], { at, stroke: 3 });
}

/** A swing frame (two posts and a bar) standing on y = base; returns the pivot point of the seat. */
export function swingFrame(d: Draw, x: number, base: number, o: { at?: number; w?: number; h?: number } = {}): Pt {
  const at = o.at ?? d.t;
  const w = o.w ?? 70;
  const h = o.h ?? 100;
  d.line([x - w / 2 - 10, base], [x - w / 2, base - h], { at, stroke: 2.5 });
  d.line([x + w / 2 + 10, base], [x + w / 2, base - h], { at, stroke: 2.5 });
  d.line([x - w / 2 - 6, base - h], [x + w / 2 + 6, base - h], { at, stroke: 3 });
  return [x, base - h];
}

/** A swing seat hanging from `pivot` on two ropes of length len, turned by deg. */
export function seat(d: Draw, pivot: Pt, len: number, deg: number, o: { at?: number; hideAt?: number } = {}): void {
  const r = (x: number, y: number): Pt => rotatePoint([pivot[0] + x, pivot[1] + y], pivot, -deg);
  d.line(r(-8, 0), r(-14, len), { at: o.at, hideAt: o.hideAt, stroke: 1.6, dur: 0.05 });
  d.line(r(8, 0), r(14, len), { at: o.at, hideAt: o.hideAt, stroke: 1.6, dur: 0.05 });
  d.poly([r(-18, len), r(18, len), r(18, len + 5), r(-18, len + 5)], { at: o.at, hideAt: o.hideAt, stroke: 2.5, fill: 'tint', fillOpacity: 0.7, dur: 0.05 });
}

/** A merry-go-round seen from above: a disc with `n` seats, turning `turns` times from `turnAt`. */
export function merryGoRound(d: Draw, c: Pt, r: number, o: { at?: number; turnAt?: number; turns?: number; n?: number } = {}): void {
  const at = o.at ?? d.t;
  const n = o.n ?? 4;
  const move: Move | undefined = o.turns ? { at: o.turnAt ?? at + 0.5, dur: 1.6 * o.turns, rotate: { c, deg: 360 * o.turns } } : undefined;
  d.circle(c, r, { at, stroke: 2.5 });
  d.circle(c, 5, { at, stroke: 2, fill: 'ink', fillOpacity: 1 });
  for (let i = 0; i < n; i++) {
    const p = rotatePoint([c[0], c[1] - r + 10], c, (360 * i) / n);
    d.line(c, p, { at, stroke: 1.5, role: 'grid', move });
    d.circle(p, 7, { at, stroke: 2.5, fill: 'tint', fillOpacity: 0.7, move });
  }
}
