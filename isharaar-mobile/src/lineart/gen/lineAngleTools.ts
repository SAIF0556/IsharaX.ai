import type { Draw, Opts } from '@/lineart/draw';
import { arcPoints, dist } from '@/lineart/geometry';
import { polar } from '@/lineart/gen/angles';
import type { Bi, Pt } from '@/lineart/scene';

/**
 * Drawing tools for the lines-and-angles lessons (Class 6 Maths chapter 2): a point marker, a line with
 * arrows at both ends, centred labels, a protractor and a clock face. Pure data, like the rest of the kit.
 */

/** Text centred on `p` (horizontally and vertically), not sitting on it. */
export function label(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): void {
  const size = o.size ?? 16;
  d.text([p[0], p[1] + size * 0.35], text, { ...o, size });
}

/** A small filled dot that marks a point. */
export function pointMark(d: Draw, p: Pt, o: Opts = {}): void {
  d.circle(p, o.r ?? 4, { role: 'ink', fill: o.role ?? 'ink', fillOpacity: 1, stroke: 1, dur: 0.2, ...o });
}

/** An arrow head at `tip`, pointing away from `from`. */
export function arrowHead(d: Draw, from: Pt, tip: Pt, o: Opts = {}): void {
  const deg = (Math.atan2(-(tip[1] - from[1]), tip[0] - from[0]) * 180) / Math.PI;
  const back = (da: number): Pt => polar(tip, deg + 180 + da, 9);
  d.path([back(25), tip, back(-25)], { role: 'ink', stroke: 2.5, dur: 0.2, ...o });
}

/** A line through `a` and `b`, drawn from end to end with an arrow at both ends (it never stops). */
export function arrowLine(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  d.line(a, b, { role: 'ink', stroke: 2.5, ...o });
  const at = (o.at ?? d.t) + (o.dur ?? 0.5) - 0.1;
  arrowHead(d, b, a, { ...o, at, dur: 0.2 });
  arrowHead(d, a, b, { ...o, at, dur: 0.2 });
}

/** The point at fraction `f` of the way from `a` to `b` (f < 0 or f > 1 goes beyond the ends). */
export const lerp = (a: Pt, b: Pt, f: number): Pt => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];

/** Direction from `a` to `b` in degrees (0 = right, 90 = up on screen), in [0, 360). */
export function heading(a: Pt, b: Pt): number {
  const deg = (Math.atan2(-(b[1] - a[1]), b[0] - a[0]) * 180) / Math.PI;
  return (deg + 360) % 360;
}

/** Distance from `p` to the line through `a` and `b`. */
export function distToLine(p: Pt, a: Pt, b: Pt): number {
  const len = dist(a, b) || 1;
  return Math.abs((b[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (b[1] - a[1])) / len;
}

/** A filled wedge (a slice of a circle) at `c`, from direction a0 to a1 (degrees). */
export function wedge(d: Draw, c: Pt, r: number, a0: number, a1: number, o: Opts = {}): void {
  d.poly([c, ...arcPoints(c, r, a0, a1, 18)], { role: 'grid', fill: 'tint', fillOpacity: 0.8, stroke: 1, ...o });
}

export interface ProtractorOpts {
  at?: number;
  /** Degree marks: 1 draws every degree (as on the book's unmarked protractor), 5 only the 5 and 10 marks. */
  every?: 1 | 5;
  /** Degrees whose numbers are written, on both scales (none: an unmarked protractor). */
  numbers?: readonly number[];
  /** Write the inner scale too (inner reads from the right, outer from the left). */
  inner?: boolean;
}

/**
 * A protractor with its centre at `c` and radius `r`: a half circle, a base line, marks every 5 degrees
 * (long ones every 10) and the numbers asked for. The inner scale reads 0 at the right end, the outer scale
 * 0 at the left end, as on a geometry-box protractor.
 */
export function protractor(d: Draw, c: Pt, r: number, o: ProtractorOpts = {}): void {
  const at = o.at ?? d.t;
  const every = o.every ?? 5;
  d.path(arcPoints(c, r, 0, 180, 36), { role: 'ink', stroke: 1.5, at, dur: 0.5 });
  d.line(polar(c, 0, r), polar(c, 180, r), { role: 'ink', stroke: 1.5, at, dur: 0.5 });
  d.path(arcPoints(c, r * 0.18, 0, 180, 12), { role: 'grid', stroke: 1.5, at, dur: 0.3 });
  for (let deg = 0; deg <= 180; deg += every) {
    const len = deg % 10 === 0 ? 12 : deg % 5 === 0 ? 8 : 4;
    d.line(polar(c, deg, r), polar(c, deg, r - len), { role: deg % 5 === 0 ? 'ink' : 'grid', stroke: deg % 10 === 0 ? 1.5 : 1, at: at + 0.3, dur: 0.2 });
  }
  (o.numbers ?? []).forEach(n => {
    // n on the inner scale sits at direction n; on the outer scale at direction 180 - n.
    const place = (deg: number) => Math.min(Math.max(deg, 7), 173);
    label(d, polar(c, place(180 - n), r - 22), String(n), { size: 14, role: 'ink', at: at + 0.5 });
    if (o.inner) {
      label(d, polar(c, place(n), r - 40), String(n), { size: 14, role: 'primary', at: at + 0.6 });
    }
  });
}

/**
 * A clock face: a mark at every hour and the numbers asked for (all 12 by default). Hands point at `hour`
 * o'clock (hour hand) and 12 (minute hand). Directions are returned in degrees (0 = right, 90 = up).
 */
export function clockFace(d: Draw, c: Pt, r: number, hour: number, o: { at?: number; numbers?: readonly number[] } = {}): { hourDeg: number; minuteDeg: number } {
  const at = o.at ?? d.t;
  d.circle(c, r, { role: 'ink', stroke: 2.5, at, dur: 0.4 });
  for (let h = 1; h <= 12; h++) {
    d.line(polar(c, 90 - 30 * h, r), polar(c, 90 - 30 * h, r - 5), { role: 'ink', stroke: 1.5, at: at + 0.2, dur: 0.2 });
  }
  (o.numbers ?? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).forEach(h => {
    label(d, polar(c, 90 - 30 * h, r - 14), String(h), { size: 14, at: at + 0.2, dur: 0.2 });
  });
  const minuteDeg = 90;
  const hourDeg = 90 - 30 * hour;
  d.line(c, polar(c, minuteDeg, r * 0.6), { role: 'ink', stroke: 3, at: at + 0.6 });
  d.line(c, polar(c, hourDeg, r * 0.5), { role: 'ink', stroke: 5, at: at + 0.6 });
  d.circle(c, 3.5, { role: 'ink', fill: 'ink', fillOpacity: 1, at: at + 0.6 });
  return { hourDeg, minuteDeg };
}
