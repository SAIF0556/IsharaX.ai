/**
 * Small drawings for Class 6 Hindi chapters 5 to 7 (Rahim's couplets, Meri Maa, Jalate Chalo):
 * a needle, a sword, a bulb, a knotted thread, bars, a crescent for the moon's phases. Pure drawing, no randomness.
 */
import type { Draw } from '@/lineart/draw';
import { arc, glyph, type Glyph } from '@/lineart/gen/figures';
import type { Pt, Role } from '@/lineart/scene';

/** A needle lying slanted: eye at the top, point at the bottom. */
export const NEEDLE: Glyph = p => {
  p.line([[-0.9, -0.9], [0.9, 0.9]], 'ink', 3);
  p.ring([-0.8, -0.8], 0.16, 'ink', 2);
};

/** A sword pointing up with a guard. */
export const SWORD: Glyph = p => {
  p.line([[0, -1], [0.18, 0.4], [-0.18, 0.4]], 'ink', 3, true);
  p.line([[-0.55, 0.4], [0.55, 0.4]], 'ink', 4);
  p.line([[0, 0.4], [0, 0.95]], 'ink', 4);
};

/** An electric bulb. */
export const BULB: Glyph = p => {
  p.line(arc([0, -0.2], 0.7, 125, 415, 20), 'ink', 3);
  p.line([[-0.3, 0.45], [-0.3, 0.8], [0.3, 0.8], [0.3, 0.45]], 'ink', 3);
  p.line([[-0.3, 0.62], [0.3, 0.62]], 'ink', 2);
  p.line([[-0.2, -0.1], [0, 0.3], [0.2, -0.1]], 'ink', 2);
};

/** Bars of a jail window. */
export const BARS: Glyph = p => {
  p.line([[-1, -0.9], [1, -0.9], [1, 0.9], [-1, 0.9]], 'ink', 3, true);
  [-0.5, 0, 0.5].forEach(x => p.line([[x, -0.9], [x, 0.9]], 'ink', 3));
};

/** A boat for a lamp to float on. */
export const BOAT: Glyph = p => {
  p.line([[-1, 0], [1, 0], [0.6, 0.6], [-0.6, 0.6]], 'ink', 3, true);
};

/** A sheet of paper with writing lines. */
export const SHEET: Glyph = p => {
  p.line([[-0.7, -0.9], [0.7, -0.9], [0.7, 0.9], [-0.7, 0.9]], 'ink', 3, true);
  [-0.5, -0.15, 0.2].forEach(y => p.line([[-0.4, y], [0.4, y]], 'ink', 2));
};

/** A sweet (laddu): a round ball with dots. */
export const SWEET: Glyph = p => {
  p.ring([0, 0], 0.8, 'accent', 3);
  [[-0.3, -0.2], [0.25, -0.3], [0, 0.25], [0.35, 0.2], [-0.35, 0.3]].forEach(c => p.ring([c[0] ?? 0, c[1] ?? 0] as Pt, 0.06, 'accent', 2, true));
};

/** Moon outline (dashed) and lit part for a phase: -1 new, -0.5 crescent, 0 half, 0.5 gibbous, 1 full. `wane` mirrors it. */
export function moonPhase(d: Draw, c: Pt, r: number, f: number, wane = false, o: { at?: number; role?: Role } = {}): void {
  const side = wane ? -1 : 1;
  const at = o.at ?? d.t;
  d.circle(c, r, { role: 'ink', stroke: 2, dash: f < 1, at, dur: 0.3 });
  if (f <= -1) {
    return;
  }
  const n = 14;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = (-90 + (180 * i) / n) * (Math.PI / 180);
    pts.push([c[0] + side * r * Math.cos(a), c[1] + r * Math.sin(a)]);
  }
  for (let i = n; i >= 0; i--) {
    const a = (-90 + (180 * i) / n) * (Math.PI / 180);
    pts.push([c[0] - side * f * r * Math.cos(a), c[1] + r * Math.sin(a)]);
  }
  d.poly(pts, { role: o.role ?? 'accent', fill: o.role ?? 'accent', fillOpacity: 0.55, stroke: 2, at, dur: 0.4 });
}

/** A thread: a gently wavy line from a to b. */
export function thread(d: Draw, a: Pt, b: Pt, o: { at?: number; dur?: number; role?: Role; stroke?: number } = {}): void {
  const n = 10;
  const pts: Pt[] = Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI * 2) * 5] as Pt;
  });
  d.path(pts, { role: o.role ?? 'primary', stroke: o.stroke ?? 3, at: o.at, dur: o.dur ?? 0.6 });
}

export { glyph };
