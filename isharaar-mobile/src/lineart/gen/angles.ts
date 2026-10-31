import type { Draw, Opts } from '@/lineart/draw';
import { arcPoints } from '@/lineart/geometry';
import type { Bi, Pt } from '@/lineart/scene';

/** The point `len` away from `from` in direction `deg` (0 = right, 90 = up on screen). */
export const polar = (from: Pt, deg: number, len: number): Pt => [
  from[0] + len * Math.cos((deg * Math.PI) / 180),
  from[1] - len * Math.sin((deg * Math.PI) / 180),
];

/** A ray from `from` at `deg`, `len` long, with an arrow head. */
export function ray(d: Draw, from: Pt, deg: number, len: number, o: Opts = {}): Pt {
  const tip = polar(from, deg, len);
  d.line(from, tip, { role: 'ink', stroke: 2.5, ...o });
  const back = (da: number): Pt => polar(tip, deg + 180 + da, 9);
  d.path([back(25), tip, back(-25)], { role: 'ink', stroke: 2.5, ...o, dur: 0.2, at: (o.at ?? d.t) + (o.dur ?? 0.5) - 0.1 });
  return tip;
}

/**
 * An angle at `v` between directions `a0` and `a1` (degrees): two arms, a coloured arc and the size.
 * The arc is drawn from a0 to a1 counter-clockwise on screen when a1 > a0.
 */
export function angleMark(d: Draw, v: Pt, a0: number, a1: number, o: Opts & { arm?: number; r?: number; label?: string | Bi; arrows?: boolean } = {}): void {
  const arm = o.arm ?? 90;
  const r = o.r ?? 28;
  const at = o.at ?? d.t;
  if (o.arrows) {
    ray(d, v, a0, arm, { at, dur: 0.5 });
    ray(d, v, a1, arm, { at, dur: 0.5 });
  } else {
    d.line(v, polar(v, a0, arm), { role: 'ink', stroke: 2.5, at, dur: 0.5 });
    d.line(v, polar(v, a1, arm), { role: 'ink', stroke: 2.5, at, dur: 0.5 });
  }
  d.path(arcPoints(v, r, a0, a1, 18), { role: 'accent', stroke: 3.5, at: at + 0.4, dur: 0.5 });
  if (o.label !== undefined) {
    d.text(polar(v, (a0 + a1) / 2, r + 17), o.label, { size: 15, role: 'accent', at: at + 0.8, dur: 0.2 });
  }
}

/** The small square that marks a right angle at `v` between directions `a0` and `a1` (90 degrees apart). */
export function rightAngleMark(d: Draw, v: Pt, a0: number, a1: number, size = 12, o: Opts = {}): void {
  const p = polar(v, a0, size);
  const q = polar(v, a1, size);
  const corner: Pt = [p[0] + q[0] - v[0], p[1] + q[1] - v[1]];
  d.path([p, corner, q], { role: 'accent', stroke: 2.5, dur: 0.3, ...o });
}
