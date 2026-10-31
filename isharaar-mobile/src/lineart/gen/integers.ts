import type { Draw, Opts } from '@/lineart/draw';
import type { NumberLine } from '@/lineart/gen/numberline';
import { signed } from '@/lineart/gen/numberline';
import type { Bi, Pt, Role } from '@/lineart/scene';

/**
 * Drawing helpers for integers (Class 6 Maths chapter 10, "The Other Side of Zero"): a building whose
 * floors are numbered above and below the ground, a lift that rides it, vertical scales (a mine, the
 * sea level, a thermometer), plus and minus tokens, and the arithmetic the token model does.
 */

/** +3, −3 and 0, the way the textbook writes a floor or a movement. */
export const plus = (v: number): string => (v > 0 ? `+${v}` : signed(v));

/** (+3), (−3), (0): a term of an expression. */
export const par = (v: number): string => `(${plus(v)})`;

// ---------------------------------------------------------------------------------------------------
// The building
// ---------------------------------------------------------------------------------------------------

export interface BuildingSpec {
  /** Lowest and highest floor drawn. */
  min: number;
  max: number;
  /** Scene y of the top of the highest floor and the bottom of the lowest. */
  top: number;
  bottom: number;
  /** Left edge and width of the building (the lift shaft is its right-hand part). */
  x?: number;
  w?: number;
  /** Floor names written inside, by floor number. */
  names?: (f: number) => Bi | undefined;
  /** Floor numbers on the left (default true). */
  numbers?: boolean;
  /** Right end of the ground line (default the scene's right edge). */
  groundTo?: number;
  /** Which floor numbers to write (default all). */
  showNumber?: (f: number) => boolean;
  at?: number;
}

export interface Building {
  mid(f: number): number;
  topOf(f: number): number;
  bottomOf(f: number): number;
  x: number;
  w: number;
  shaftX: number;
  shaftW: number;
  groundY: number;
  floorH: number;
}

/** Draws floors from `min` to `max` with the ground under floor 0. Returns where each floor is. */
export function building(d: Draw, s: BuildingSpec): Building {
  const { min, max, top, bottom, x = 68, w = 140, at = d.t } = s;
  const floorH = (bottom - top) / (max - min + 1);
  const topOf = (f: number) => top + (max - f) * floorH;
  const bottomOf = (f: number) => topOf(f) + floorH;
  const mid = (f: number) => topOf(f) + floorH / 2;
  const shaftW = 22;
  const shaftX = x + w - shaftW;
  const groundY = bottomOf(0);
  if (min < 0) {
    // The earth below the ground line.
    d.rect([16, groundY], [304, bottom + 6], { role: 'tint', fill: 'tint', fillOpacity: 0.8, noStroke: true, at, dur: 0.4 });
  }
  d.rect([x, top], [x + w, bottom], { role: 'ink', stroke: 2, at, dur: 0.6 });
  for (let f = min; f < max; f++) {
    d.line([x, topOf(f)], [shaftX, topOf(f)], { role: 'grid', stroke: 1.2, at: at + 0.3, dur: 0.3 });
  }
  d.rect([shaftX, top], [x + w, bottom], { role: 'grid', stroke: 1.5, dash: true, at: at + 0.3, dur: 0.4 });
  d.line([16, groundY], [s.groundTo ?? 304, groundY], { role: 'ink', stroke: 3, at, dur: 0.6 });
  for (let f = min; f <= max; f++) {
    const name = s.names?.(f);
    if (name) {
      d.text([(x + shaftX) / 2, mid(f) + 5], name, { size: 14, at: at + 0.5 + (max - f) * 0.04, dur: 0.2 });
    }
    if ((s.numbers ?? true) && (s.showNumber?.(f) ?? true)) {
      d.text([x - 8, mid(f) + 5], plus(f), { size: 14, anchor: 'end', role: f > 0 ? 'primary' : f < 0 ? 'accent' : 'ink', at: at + 0.6 + (max - f) * 0.04, dur: 0.2 });
    }
  }
  return { mid, topOf, bottomOf, x, w, shaftX, shaftW, groundY, floorH };
}

/** A thick frame round one floor, to point at it. */
export function floorBox(d: Draw, b: Building, f: number, o: Opts = {}): void {
  d.rect([b.x - 2, b.topOf(f)], [b.x + b.w + 2, b.bottomOf(f)], { role: 'accent', stroke: 3, dur: 0.3, ...o });
}

/** The lift car on floor `from`, shown from `at`; it slides to floor `to` over [`moveAt`, `moveAt + dur`]. */
export function liftCar(d: Draw, b: Building, from: number, to: number, o: { at: number; moveAt: number; dur: number; hideAt?: number }): void {
  d.rect([b.shaftX + 3, b.topOf(from) + 2], [b.x + b.w - 3, b.bottomOf(from) - 2], {
    role: 'accent',
    stroke: 2.5,
    fill: 'accent',
    fillOpacity: 0.45,
    at: o.at,
    dur: 0.01,
    hideAt: o.hideAt,
    move: { at: o.moveAt, dur: o.dur, translate: [0, b.mid(to) - b.mid(from)] },
  });
}

/** The lift's two buttons (+ above, −), drawn at `c`. Returns their centres. */
export function liftButtons(d: Draw, c: Pt, at: number): { up: Pt; down: Pt } {
  const up: Pt = [c[0], c[1] - 18];
  const down: Pt = [c[0], c[1] + 18];
  d.rect([c[0] - 18, c[1] - 40], [c[0] + 18, c[1] + 40], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
  [up, down].forEach((p, i) => {
    d.circle(p, 12, { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
    d.line([p[0] - 6, p[1]], [p[0] + 6, p[1]], { role: 'ink', stroke: 2.5, at: at + 0.2, dur: 0.1 });
    if (i === 0) {
      d.line([p[0], p[1] - 6], [p[0], p[1] + 6], { role: 'ink', stroke: 2.5, at: at + 0.2, dur: 0.1 });
    }
  });
  return { up, down };
}

/** Flashes a button `times` times from `at` (a ring that lights up). Returns the time after the last press. */
export function press(d: Draw, p: Pt, times: number, at: number, gap = 0.35): number {
  for (let i = 0; i < times; i++) {
    d.circle(p, 15, { role: 'accent', stroke: 3, at: at + i * gap, dur: 0.05, hideAt: at + i * gap + 0.25 });
  }
  return at + times * gap;
}

// ---------------------------------------------------------------------------------------------------
// Vertical scales and arrows
// ---------------------------------------------------------------------------------------------------

export interface VScale {
  y(v: number): number;
  x: number;
}

/** A vertical scale from `min` (at `bottom`) to `max` (at `top`): ticks every `step`, labels on the left. */
export function vScale(
  d: Draw,
  s: { x: number; top: number; bottom: number; min: number; max: number; step: number; labelEvery?: number; label?: (v: number) => string | Bi; at?: number; size?: number; arrows?: boolean },
): VScale {
  const { x, top, bottom, min, max, step, labelEvery = 1, at = d.t, size = 14 } = s;
  const y = (v: number) => bottom - ((v - min) / (max - min)) * (bottom - top);
  const ext = s.arrows ? 8 : 0;
  d.line([x, bottom + ext], [x, top - ext], { role: 'ink', stroke: 2.5, at, dur: 0.5 });
  if (s.arrows) {
    d.path([[x - 5, top - ext + 8], [x, top - ext], [x + 5, top - ext + 8]], { role: 'ink', stroke: 2.5, at, dur: 0.2 });
    d.path([[x - 5, bottom + ext - 8], [x, bottom + ext], [x + 5, bottom + ext - 8]], { role: 'ink', stroke: 2.5, at, dur: 0.2 });
  }
  const count = Math.round((max - min) / step);
  for (let i = 0; i <= count; i++) {
    const v = min + i * step;
    d.line([x - 4, y(v)], [x + 4, y(v)], { role: 'ink', stroke: 2, at: at + 0.2 + i * 0.02, dur: 0.1 });
    if (i % labelEvery === 0) {
      d.text([x - 8, y(v) + size * 0.35], s.label ? s.label(v) : plus(v), { size, anchor: 'end', at: at + 0.3 + i * 0.02, dur: 0.2 });
    }
  }
  return { y, x };
}

/** A straight up or down arrow at `x` from scene y `y0` to `y1`, with a label beside it. */
export function vArrow(d: Draw, x: number, y0: number, y1: number, o: Opts & { label?: string | Bi; labelSide?: 'left' | 'right' } = {}): void {
  const role = o.role ?? 'primary';
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.6;
  d.line([x, y0], [x, y1], { role, stroke: 3, at, dur });
  const dir = y1 < y0 ? -1 : 1;
  d.path([[x - 6, y1 - dir * 9], [x, y1], [x + 6, y1 - dir * 9]], { role, stroke: 3, at: at + dur - 0.1, dur: 0.15 });
  if (o.label !== undefined) {
    const side = o.labelSide ?? 'right';
    d.text([x + (side === 'right' ? 8 : -8), (y0 + y1) / 2 + 5], o.label, { size: o.size ?? 15, role, anchor: side === 'right' ? 'start' : 'end', at: at + dur, dur: 0.2 });
  }
}

/** A thermometer: a tube from `top` to `bottom` (values `max` to `min`) and a bulb, filled up to `value`. */
export function thermometer(
  d: Draw,
  s: { x: number; top: number; bottom: number; min: number; max: number; value: number; step?: number; labels?: boolean; at?: number; fillAt?: number },
): VScale {
  const { x, top, bottom, min, max, value, step = 10, at = d.t } = s;
  const y = (v: number) => bottom - ((v - min) / (max - min)) * (bottom - top);
  const half = 6;
  d.path([[x - half, bottom + 4], [x - half, top - 4], [x + half, top - 4], [x + half, bottom + 4]], { role: 'ink', stroke: 2, at, dur: 0.4 });
  d.circle([x, bottom + 14], 11, { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.8, at, dur: 0.3 });
  const count = Math.round((max - min) / step);
  for (let i = 0; i <= count; i++) {
    const v = min + i * step;
    d.line([x - half - 6, y(v)], [x - half, y(v)], { role: 'ink', stroke: v === 0 ? 3 : 1.5, at: at + 0.2, dur: 0.1 });
    if (s.labels ?? true) {
      d.text([x - half - 9, y(v) + 5], signed(v), { size: 14, anchor: 'end', at: at + 0.3, dur: 0.2 });
    }
  }
  const fillAt = s.fillAt ?? at + 0.6;
  d.rect([x - half + 2, bottom + 6], [x + half - 2, y(value)], { role: 'accent', fill: 'accent', fillOpacity: 0.8, noStroke: true, at: fillAt, dur: 0.8 });
  d.line([x - half - 2, y(value)], [x + half + 2, y(value)], { role: 'ink', stroke: 3, at: fillAt + 0.8, dur: 0.1 });
  return { y, x };
}

// ---------------------------------------------------------------------------------------------------
// Tokens (the textbook's green + and red − counters)
// ---------------------------------------------------------------------------------------------------

export const TOKEN_R = 10;

/** One token: a ring with + (positive, green) or − (negative, gold and dashed): the sign, not colour, tells them apart. */
export function token(d: Draw, c: Pt, sign: 1 | -1, o: Opts = {}): void {
  const role: Role = sign > 0 ? 'primary' : 'accent';
  const at = o.at ?? d.t;
  const base: Opts = { at, hideAt: o.hideAt, move: o.move };
  d.circle(c, o.r ?? TOKEN_R, { ...base, role, stroke: 2.5, fill: role, fillOpacity: 0.2, dash: sign < 0, dur: 0.2 });
  d.line([c[0] - 5, c[1]], [c[0] + 5, c[1]], { ...base, role, stroke: 3, dur: 0.1, at: at + 0.1 });
  if (sign > 0) {
    d.line([c[0], c[1] - 5], [c[0], c[1] + 5], { ...base, role, stroke: 3, dur: 0.1, at: at + 0.1 });
  }
}

/** A row of `n` tokens from `x0` (centres `gap` apart), each `every` seconds after the last. Returns their centres. */
export function tokenRow(d: Draw, x0: number, y: number, n: number, sign: 1 | -1, o: { at?: number; gap?: number; every?: number; hideAt?: number } = {}): Pt[] {
  const gap = o.gap ?? 25;
  const at = o.at ?? d.t;
  const every = o.every ?? 0.12;
  return Array.from({ length: n }, (_, i) => {
    const c: Pt = [x0 + i * gap, y];
    token(d, c, sign, { at: at + i * every, hideAt: o.hideAt });
    return c;
  });
}

/** Crosses a token out (cancelled or taken away). */
export function strike(d: Draw, c: Pt, at: number, role: Role = 'ink'): void {
  d.line([c[0] - TOKEN_R + 1, c[1] + TOKEN_R - 1], [c[0] + TOKEN_R - 1, c[1] - TOKEN_R + 1], { role, stroke: 3, at, dur: 0.15 });
}

/** A dashed loop round a positive token above a negative one: a zero pair. */
export function pairLoop(d: Draw, top: Pt, bottom: Pt, at: number): void {
  const r = TOKEN_R + 3;
  d.poly([[top[0] - r, top[1] - r], [top[0] + r, top[1] - r], [bottom[0] + r, bottom[1] + r], [bottom[0] - r, bottom[1] + r]], { role: 'ink', stroke: 1.5, dash: true, at, dur: 0.3 });
}

/** Adding with tokens: put both sets together, then remove zero pairs (one + with one −). */
export function tokenAdd(a: number, b: number): { positives: number; negatives: number; zeroPairs: number; result: number } {
  const positives = Math.max(a, 0) + Math.max(b, 0);
  const negatives = Math.max(-a, 0) + Math.max(-b, 0);
  const zeroPairs = Math.min(positives, negatives);
  return { positives, negatives, zeroPairs, result: positives - zeroPairs - (negatives - zeroPairs) };
}

/**
 * Subtracting with tokens: start with the tokens of `a`; to take away `b`'s tokens, first put in as many
 * zero pairs as are missing (they do not change the value), then take them out and count what is left.
 */
export function tokenSubtract(a: number, b: number): { start: { positives: number; negatives: number }; zeroPairs: number; left: { positives: number; negatives: number }; result: number } {
  const start = { positives: Math.max(a, 0), negatives: Math.max(-a, 0) };
  const takePos = Math.max(b, 0);
  const takeNeg = Math.max(-b, 0);
  const zeroPairs = Math.max(0, takePos - start.positives) + Math.max(0, takeNeg - start.negatives);
  const positives = start.positives + zeroPairs - takePos;
  const negatives = start.negatives + zeroPairs - takeNeg;
  return { start, zeroPairs, left: { positives, negatives }, result: positives - negatives };
}

/** A number line of any scale, for the "unmarked number line": only the points you place are drawn. */
export function unmarkedLine(d: Draw, s: { x0: number; x1: number; y: number; min: number; max: number; at?: number }): NumberLine {
  const { x0, x1, y, min, max, at = d.t } = s;
  const scale = (x1 - x0) / (max - min);
  const pos = (v: number): Pt => [x0 + (v - min) * scale, y];
  d.line([x0 - 18, y], [x1 + 18, y], { role: 'ink', stroke: 2.5, at, dur: 0.6 });
  d.path([[x0 - 10, y - 5], [x0 - 18, y], [x0 - 10, y + 5]], { role: 'ink', stroke: 2.5, at, dur: 0.2 });
  d.path([[x1 + 10, y - 5], [x1 + 18, y], [x1 + 10, y + 5]], { role: 'ink', stroke: 2.5, at, dur: 0.2 });
  return { at: pos, y, x0, x1, min, max };
}

/**
 * A jump on a number line that always arches above it, with its label on top: the tick labels under
 * the line stay clear whichever way the jump goes.
 */
export function hop(d: Draw, nl: NumberLine, from: number, to: number, o: Opts & { label?: string | Bi; height?: number } = {}): void {
  const a = nl.at(from);
  const b = nl.at(to);
  const height = o.height ?? Math.min(30, Math.max(12, Math.abs(b[0] - a[0]) * 0.4));
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.7;
  const role = o.role ?? 'primary';
  const path: Pt[] = Array.from({ length: 21 }, (_, i) => {
    const t = i / 20;
    return [a[0] + (b[0] - a[0]) * t, a[1] - height * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(path, { role, stroke: 3, at, dur, dash: o.dash });
  const prev = path[18] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 9 * Math.cos(ang + da), b[1] - 9 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: 3, at: at + dur - 0.1, dur: 0.15 });
  if (o.label !== undefined) {
    d.text([(a[0] + b[0]) / 2, a[1] - height - 7], o.label, { size: o.size ?? 15, role, at: at + dur, dur: 0.2 });
  }
}

/** A tick with a label under it (or above it) on any number line. */
export function tickAt(d: Draw, nl: NumberLine, v: number, label: string | Bi, o: Opts & { above?: boolean } = {}): void {
  const [x, y] = nl.at(v);
  d.line([x, y - 6], [x, y + 6], { role: 'ink', stroke: 2.5, at: o.at ?? d.t, dur: 0.15 });
  d.text([x, o.above ? y - 12 : y + 24], label, { size: o.size ?? 15, role: o.role ?? 'ink', at: (o.at ?? d.t) + 0.1, dur: 0.2 });
}
