/**
 * Construction tools for chapter 8 (Playing with Constructions): a compass that sweeps an arc, a ruler,
 * a protractor, equal-side ticks, and the arc/arc and arc/line intersections a construction needs.
 * Pure geometry plus `Draw` calls; nothing here is chapter content.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { polar } from '@/lineart/gen/angles';
import { arcPoints, dist } from '@/lineart/geometry';
import type { Move, Pt } from '@/lineart/scene';

/** Direction of `p` seen from `c`, in degrees (0 = right, 90 = up on screen), as `polar` and `arcPoints` use. */
export const angleAt = (c: Pt, p: Pt): number => (Math.atan2(-(p[1] - c[1]), p[0] - c[0]) * 180) / Math.PI;

/** Where two circles cross: none, one (touching) or two points, the upper one (smaller y) first. */
export function circleCircle(c1: Pt, r1: number, c2: Pt, r2: number): Pt[] {
  const dx = c2[0] - c1[0];
  const dy = c2[1] - c1[1];
  const dd = Math.hypot(dx, dy);
  if (dd < 1e-12 || dd > r1 + r2 + 1e-9 || dd < Math.abs(r1 - r2) - 1e-9) {
    return [];
  }
  const a = (r1 * r1 - r2 * r2 + dd * dd) / (2 * dd);
  const h = Math.sqrt(Math.max(r1 * r1 - a * a, 0));
  const mx = c1[0] + (a * dx) / dd;
  const my = c1[1] + (a * dy) / dd;
  const p1: Pt = [mx + (h * dy) / dd, my - (h * dx) / dd];
  const p2: Pt = [mx - (h * dy) / dd, my + (h * dx) / dd];
  if (h < 1e-9) {
    return [p1];
  }
  return [p1, p2].sort((p, q) => p[1] - q[1] || p[0] - q[0]);
}

/** Where a circle crosses the (endless) line through `a` and `b`, in order from `a` towards `b`. */
export function circleLine(c: Pt, r: number, a: Pt, b: Pt): Pt[] {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const fx = a[0] - c[0];
  const fy = a[1] - c[1];
  const A = dx * dx + dy * dy;
  const B = 2 * (fx * dx + fy * dy);
  const C = fx * fx + fy * fy - r * r;
  const disc = B * B - 4 * A * C;
  if (A < 1e-12 || disc < -1e-9) {
    return [];
  }
  const s = Math.sqrt(Math.max(disc, 0));
  const ts = s < 1e-9 ? [-B / (2 * A)] : [(-B - s) / (2 * A), (-B + s) / (2 * A)];
  return ts.map(t => [a[0] + t * dx, a[1] + t * dy] as Pt);
}

/** The corner between legs of a compass whose needle is at `c` and pencil at `tip`. `side` 1 puts it to the left of c→tip. */
export function compassHinge(c: Pt, tip: Pt, side: 1 | -1 = 1, leg?: number): Pt {
  const r = dist(c, tip) || 1;
  const L = leg ?? Math.max(r * 0.62, r / 2 + 14);
  const ux = (tip[0] - c[0]) / r;
  const uy = (tip[1] - c[1]) / r;
  const h = Math.sqrt(Math.max(L * L - (r / 2) * (r / 2), 0));
  return [(c[0] + tip[0]) / 2 + side * uy * h, (c[1] + tip[1]) / 2 - side * ux * h];
}

export interface CompassOpts {
  at?: number;
  dur?: number;
  hideAt?: number;
  move?: Move;
  side?: 1 | -1;
  leg?: number;
}

/** A compass standing with its needle at `c` and its pencil at `tip` (three strokes: needle leg, pencil leg, handle). */
export function compassAt(d: Draw, c: Pt, tip: Pt, o: CompassOpts = {}): void {
  const hinge = compassHinge(c, tip, o.side ?? 1, o.leg);
  const r = dist(c, tip) || 1;
  const L = dist(c, hinge) || 1;
  const nx = (hinge[0] - (c[0] + tip[0]) / 2) / Math.max(Math.sqrt(Math.max(L * L - (r / 2) * (r / 2), 0)), 1e-6);
  const ny = (hinge[1] - (c[1] + tip[1]) / 2) / Math.max(Math.sqrt(Math.max(L * L - (r / 2) * (r / 2), 0)), 1e-6);
  const handle: Pt = [hinge[0] + nx * 11, hinge[1] + ny * 11];
  const base: Opts = { at: o.at ?? d.t, dur: o.dur ?? 0.3, hideAt: o.hideAt, move: o.move };
  d.line(c, hinge, { ...base, role: 'ink', stroke: 2.5 });
  d.line(hinge, tip, { ...base, role: 'accent', stroke: 4 });
  d.line(hinge, handle, { ...base, role: 'ink', stroke: 5 });
}

export interface ArcOpts extends CompassOpts {
  /** Leave the compass standing at the end of the sweep (default: it lifts away). */
  keep?: boolean;
  /** Draw the arc without the compass. */
  bare?: boolean;
  role?: Opts['role'];
  stroke?: number;
  dash?: boolean;
}

/**
 * A compass sweeping an arc round centre `c` (radius `r`, scene units) from direction `a0` to `a1` (degrees,
 * as `arcPoints`). The arc draws on as the pencil moves. The turn is made of short legs (at most 20 degrees
 * each), so the pencil stays on the line it draws. Returns the time the sweep ends.
 */
export function compassArc(d: Draw, c: Pt, r: number, a0: number, a1: number, o: ArcOpts = {}): number {
  const start = o.at ?? d.t;
  const span = a1 - a0;
  const sweep = o.bare ? start : start + 0.4;
  const dur = o.dur ?? Math.max(0.8, Math.abs(span) / 120);
  d.path(arcPoints(c, r, a0, a1, Math.max(8, Math.ceil(Math.abs(span) / 6))), {
    role: o.role ?? 'primary',
    stroke: o.stroke ?? 2.5,
    dash: o.dash,
    at: sweep,
    dur,
  });
  if (o.bare) {
    return sweep + dur;
  }
  const n = Math.max(1, Math.ceil(Math.abs(span) / 20));
  const slot = dur / n;
  const lift = sweep + dur + 0.5;
  for (let i = 0; i < n; i++) {
    const tip = polar(c, a0 + (span * i) / n, r);
    const last = i === n - 1;
    compassAt(d, c, tip, {
      side: o.side,
      leg: o.leg,
      at: i === 0 ? start : sweep + i * slot,
      dur: i === 0 ? 0.3 : 0,
      hideAt: last ? (o.keep ? undefined : lift) : sweep + (i + 1) * slot,
      move: { at: sweep + i * slot, dur: slot, rotate: { c, deg: -span / n } },
    });
  }
  return o.keep ? sweep + dur : lift;
}

/** A straight ruler lying under the line y = `y` from x = `x0`, `n` units long at `unit` scene units each, numbered. */
export function ruler(d: Draw, x0: number, y: number, n: number, unit: number, o: Opts & { every?: number } = {}): void {
  const at = o.at ?? d.t;
  const every = o.every ?? 1;
  d.rect([x0 - 10, y], [x0 + n * unit + 10, y + 32], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.5, at, dur: 0.3 });
  for (let i = 0; i <= n * 2; i++) {
    const x = x0 + (i * unit) / 2;
    d.line([x, y], [x, y + (i % 2 === 0 ? 9 : 5)], { role: 'ink', stroke: 1, at: at + 0.2, dur: 0.1 });
    if (i % 2 === 0 && (i / 2) % every === 0) {
      d.text([x, y + 27], String(i / 2), { size: 14, at: at + 0.25, dur: 0.1 });
    }
  }
}

/** A half-round protractor centred on `c`, flat side along the direction `base` (degrees), marks every 30 degrees, 90 marked. */
export function protractor(d: Draw, c: Pt, r: number, base = 0, o: Opts = {}): Pt {
  const at = o.at ?? d.t;
  d.path([...arcPoints(c, r, base, base + 180, 24), polar(c, base, r)], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.45, at, dur: 0.5 });
  for (let k = 1; k < 6; k++) {
    const deg = base + k * 30;
    d.line(polar(c, deg, r), polar(c, deg, r - (k === 3 ? 12 : 7)), { role: 'ink', stroke: k === 3 ? 2 : 1, at: at + 0.4, dur: 0.1 });
  }
  const mark = polar(c, base + 90, r + 6);
  d.circle(mark, 3.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: at + 0.7, dur: 0.2 });
  return mark;
}

/** The small stroke that marks sides of equal length (the book's '।' mark), across the middle of a-b. */
export function equalTick(d: Draw, a: Pt, b: Pt, o: Opts & { count?: number } = {}): void {
  const len = dist(a, b) || 1;
  const ux = (b[0] - a[0]) / len;
  const uy = (b[1] - a[1]) / len;
  const count = o.count ?? 1;
  for (let k = 0; k < count; k++) {
    const shift = (k - (count - 1) / 2) * 5;
    const m: Pt = [(a[0] + b[0]) / 2 + ux * shift, (a[1] + b[1]) / 2 + uy * shift];
    d.line([m[0] - uy * 6, m[1] + ux * 6], [m[0] + uy * 6, m[1] - ux * 6], { role: 'ink', stroke: 2, dur: 0.15, ...o });
  }
}

/** A point drawn as a solid dot. */
export function pointDot(d: Draw, p: Pt, o: Opts = {}): void {
  d.circle(p, 3.5, { role: 'ink', fill: o.role ?? 'ink', fillOpacity: 1, dur: 0.2, ...o });
}

/** A small cross where two lines or arcs meet. */
export function crossMark(d: Draw, p: Pt, o: Opts = {}): void {
  const s = 5;
  d.line([p[0] - s, p[1] - s], [p[0] + s, p[1] + s], { role: 'ink', stroke: 2, dur: 0.15, ...o });
  d.line([p[0] - s, p[1] + s], [p[0] + s, p[1] - s], { role: 'ink', stroke: 2, dur: 0.15, ...o });
}
