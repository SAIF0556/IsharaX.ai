/**
 * Small drawing helpers for Class 6 Vocational chapter 3 (Maker Skills): wheels, sticks, a bicycle and
 * the six simple machines. Pure TypeScript; draws with the lesson kit's `Draw`.
 */
import type { Draw } from '@/lineart/draw';
import type { Move, Pt, Role } from '@/lineart/scene';

interface O {
  at?: number;
  role?: Role;
  dur?: number;
  stroke?: number;
  move?: Move;
}

/** A wheel with spokes. `spin` turns the spokes by that many degrees (after `at`) so the wheel visibly rolls. */
export function wheel(d: Draw, c: Pt, r: number, o: O & { spin?: number; spokes?: number; stroke?: number } = {}): void {
  const { spin, spokes = 6, stroke = 3, ...rest } = o;
  d.circle(c, r, { stroke, ...rest });
  for (let i = 0; i < spokes / 2; i++) {
    const a = (i * Math.PI * 2) / spokes;
    const dx = r * Math.cos(a);
    const dy = r * Math.sin(a);
    d.line([c[0] - dx, c[1] - dy], [c[0] + dx, c[1] + dy], {
      stroke: 1.5,
      ...rest,
      ...(spin ? { move: { at: (o.at ?? d.t) + 0.3, dur: o.dur ?? 1.5, rotate: { c, deg: spin } } } : {}),
    });
  }
  d.circle(c, Math.max(2.5, r / 8), { ...rest, fill: rest.role ?? 'ink', fillOpacity: 1, stroke: 1 });
}

/** An ice-cream stick: a thick short line. */
export function stick(d: Draw, a: Pt, b: Pt, o: O = {}): void {
  d.line(a, b, { stroke: 7, role: 'accent', ...o });
}

/** A bottle cap seen from the side: a small circle with a ring inside. */
export function cap(d: Draw, c: Pt, o: O & { r?: number } = {}): void {
  const { r = 9, ...rest } = o;
  d.circle(c, r, { stroke: 2.5, ...rest });
  d.circle(c, r / 3, { stroke: 1.5, ...rest });
}

/** A rubber band: a loop (long thin ellipse as a polygon). */
export function band(d: Draw, a: Pt, b: Pt, o: O = {}): void {
  d.path([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 4], b], { stroke: 2, role: 'primary', dash: true, ...o });
}

/** A toothpick or a thin rod. */
export function rod(d: Draw, a: Pt, b: Pt, o: O = {}): void {
  d.line(a, b, { stroke: 3, ...o });
}

/** A balloon (round, with a knot and a tail). */
export function balloon(d: Draw, c: Pt, r: number, o: O = {}): void {
  d.circle(c, r, { stroke: 3, role: 'accent', fill: 'accent', fillOpacity: 0.2, ...o });
  d.path([[c[0] - 3, c[1] + r + 4], [c[0], c[1] + r], [c[0] + 3, c[1] + r + 4]], { stroke: 2.5, role: 'accent', ...o });
}

/** A solid box (a load) drawn as a tinted rectangle. */
export function load(d: Draw, a: Pt, b: Pt, o: O = {}): void {
  d.rect(a, b, { stroke: 2.5, fill: 'tint', fillOpacity: 0.6, ...o });
}

/** A bicycle in side view. Key points are exported so labels can point at them. */
export const BIKE = {
  rear: [95, 150] as Pt,
  front: [225, 150] as Pt,
  bb: [155, 150] as Pt,
  seat: [130, 98] as Pt,
  head: [205, 98] as Pt,
  r: 38,
};

export function bike(d: Draw, o: O & { spin?: number } = {}): void {
  const { rear, front, bb, seat, head, r } = BIKE;
  const rest = o.at !== undefined ? { at: o.at } : {};
  wheel(d, rear, r, { ...rest, spin: o.spin });
  wheel(d, front, r, { ...rest, spin: o.spin });
  d.path([rear, seat, head, front], { stroke: 3, ...rest });
  d.path([rear, bb, seat], { stroke: 3, ...rest });
  d.line(bb, head, { stroke: 3, ...rest });
  d.line([116, 92], [146, 92], { stroke: 5, ...rest });
  d.path([head, [200, 80], [216, 78]], { stroke: 3, ...rest });
  d.line([bb[0] - 10, bb[1] + 12], [bb[0] + 10, bb[1] + 12], { stroke: 4, ...rest });
}

/** Mark one part of the bicycle in the accent colour with a ring, so a label can point at it. */
export function ring(d: Draw, c: Pt, r: number, o: O = {}): void {
  d.circle(c, r, { role: 'accent', stroke: 3, dash: true, ...o });
}
