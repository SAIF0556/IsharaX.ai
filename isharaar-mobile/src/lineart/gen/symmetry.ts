import type { Draw, Opts } from '@/lineart/draw';
import { dist, pt, reflectPoint, rotatePoint } from '@/lineart/geometry';
import { polar } from '@/lineart/gen/angles';
import type { Pt } from '@/lineart/scene';

/**
 * Symmetry helpers (chapter 9): a figure is a list of closed polygons (curves are polygons with many
 * points). Lines of symmetry and angles of symmetry are found by testing whether the reflected or turned
 * figure lands exactly on itself, so every count shown in a picture is computed, never typed.
 */
export type Figure = Pt[][];

/** A line through two points (a line of symmetry, a fold). */
export type Axis = readonly [Pt, Pt];

const TOL = 1e-6;

export const mirrorPts = (pts: readonly Pt[], a: Pt, b: Pt): Pt[] => pts.map(p => reflectPoint(p, a, b));
export const turnPts = (pts: readonly Pt[], c: Pt, deg: number): Pt[] => pts.map(p => rotatePoint(p, c, deg));
export const mirrorFigure = (f: Figure, a: Pt, b: Pt): Figure => f.map(p => mirrorPts(p, a, b));
export const turnFigure = (f: Figure, c: Pt, deg: number): Figure => f.map(p => turnPts(p, c, deg));

/** Same closed polygon: the same corners in the same cyclic order (either direction, any start). */
export function samePolygon(p: readonly Pt[], q: readonly Pt[], tol = TOL): boolean {
  const n = p.length;
  if (n !== q.length) {
    return false;
  }
  for (let s = 0; s < n; s++) {
    for (const dir of [1, -1]) {
      let ok = true;
      for (let i = 0; i < n && ok; i++) {
        ok = dist(pt(p, i), pt(q, (((s + dir * i) % n) + n) % n)) < tol;
      }
      if (ok) {
        return true;
      }
    }
  }
  return false;
}

/** Two figures cover each other exactly: every polygon of one is a polygon of the other. */
export function sameFigure(f: Figure, g: Figure, tol = TOL): boolean {
  return f.length === g.length && g.every(q => f.some(p => samePolygon(p, q, tol))) && f.every(p => g.some(q => samePolygon(p, q, tol)));
}

/** The average of every corner: any symmetry of the figure keeps this point fixed. */
export function figureCentre(f: Figure): Pt {
  const all = f.flat();
  return [all.reduce((s, p) => s + p[0], 0) / all.length, all.reduce((s, p) => s + p[1], 0) / all.length];
}

/** Corners at the same distance from the centre as the first corner: where a symmetry can send it. */
function partners(f: Figure, c: Pt): { v0: Pt; ws: Pt[] } {
  const all = f.flat();
  const v0 = all.find(p => dist(p, c) > 1e-6) ?? pt(all, 0);
  const r = dist(v0, c);
  return { v0, ws: all.filter(w => Math.abs(dist(w, c) - r) < 1e-6) };
}

const deg = (p: Pt, c: Pt) => (Math.atan2(p[1] - c[1], p[0] - c[0]) * 180) / Math.PI;

/**
 * Every line of symmetry, each as (centre, a second point on the line), sorted by direction.
 * A reflection that maps the figure to itself sends the first corner v0 to a corner w at the same distance
 * from the centre, so the line runs through the centre and the midpoint of v0 and w: those are the only
 * candidates to test.
 */
export function symmetryAxes(f: Figure): Axis[] {
  const c = figureCentre(f);
  const { v0, ws } = partners(f, c);
  const out: Array<{ a: number; axis: Axis }> = [];
  for (const w of ws) {
    const m: Pt = [(v0[0] + w[0]) / 2, (v0[1] + w[1]) / 2];
    // When w is opposite v0 the midpoint is the centre: the line is then at right angles to v0 - c.
    const dir: Pt = dist(m, c) > 1e-6 ? [m[0] - c[0], m[1] - c[1]] : [-(v0[1] - c[1]), v0[0] - c[0]];
    const len = Math.hypot(dir[0], dir[1]);
    const b: Pt = [c[0] + dir[0] / len, c[1] + dir[1] / len];
    const a = (((deg(b, c) % 180) + 180) % 180) % 180;
    if (out.some(o => Math.abs(o.a - a) < 1e-4 || Math.abs(Math.abs(o.a - a) - 180) < 1e-4)) {
      continue;
    }
    if (sameFigure(f, mirrorFigure(f, c, b))) {
      out.push({ a, axis: [c, b] });
    }
  }
  return out.sort((p, q) => p.a - q.a).map(o => o.axis);
}

/**
 * Every angle of symmetry in (0, 360], smallest first: turning (clockwise on screen) about the centre by
 * that angle lands the figure on itself. 360 is always one.
 */
export function anglesOfSymmetry(f: Figure, c: Pt = figureCentre(f)): number[] {
  const { v0, ws } = partners(f, c);
  const out: number[] = [];
  for (const w of ws) {
    let a = (((deg(w, c) - deg(v0, c)) % 360) + 360) % 360;
    if (a < 1e-6 || 360 - a < 1e-6) {
      a = 360;
    }
    if (!out.some(o => Math.abs(o - a) < 1e-4) && sameFigure(f, turnFigure(f, c, a))) {
      out.push(a);
    }
  }
  if (!out.some(o => Math.abs(o - 360) < 1e-4)) {
    out.push(360);
  }
  return out.sort((p, q) => p - q);
}

/** The two ends of a line of symmetry drawn `half` units each side of its first point. */
export function axisEnds(axis: Axis, half: number): [Pt, Pt] {
  const [c, b] = axis;
  const len = dist(c, b) || 1;
  const ux = (b[0] - c[0]) / len;
  const uy = (b[1] - c[1]) / len;
  return [
    [c[0] - ux * half, c[1] - uy * half],
    [c[0] + ux * half, c[1] + uy * half],
  ];
}

/** Draws every polygon of a figure with the same options. */
export function drawFigure(d: Draw, f: Figure, o: Opts = {}): void {
  f.forEach(p => d.poly(p, o));
}

/** An ellipse of `n` points centred on `c`, its long axis pointing at `angle` degrees (0 = right, 90 = up). */
export function ellipse(c: Pt, rx: number, ry: number, angle: number, n = 20): Pt[] {
  const u = polar([0, 0], angle, 1);
  const v = polar([0, 0], angle - 90, 1);
  return Array.from({ length: n }, (_, k) => {
    const t = (2 * Math.PI * k) / n;
    return [c[0] + u[0] * rx * Math.cos(t) + v[0] * ry * Math.sin(t), c[1] + u[1] * rx * Math.cos(t) + v[1] * ry * Math.sin(t)] as Pt;
  });
}

/** `n` equal petals (ellipses) round `c`, the first pointing at `start` degrees. */
export const petals = (c: Pt, n: number, len: number, width: number, start = 90, points = 20): Figure =>
  Array.from({ length: n }, (_, i) => {
    const a = start + (360 * i) / n;
    return ellipse(polar(c, a, len / 2), len / 2, width / 2, a, points);
  });

function meet(p: Pt, u: Pt, q: Pt, v: Pt): Pt {
  // p + s u = q + t v
  const den = u[0] * v[1] - u[1] * v[0];
  const s = ((q[0] - p[0]) * v[1] - (q[1] - p[1]) * v[0]) / den;
  return [p[0] + s * u[0], p[1] + s * u[1]];
}

/**
 * The outline of a figure of straight radial arms (strips of width `w`, `len` long) from `c`, at the given
 * directions in degrees (0 = right, 90 = up), as one polygon. Neighbouring arms must be less than 180° apart.
 */
export function radialArms(c: Pt, dirs: readonly number[], len: number, w: number): Pt[] {
  const sorted = [...dirs].sort((a, b) => a - b);
  const out: Pt[] = [];
  sorted.forEach((a, i) => {
    const next = sorted[(i + 1) % sorted.length] ?? a;
    const right = polar(c, a - 90, w / 2);
    const left = polar(c, a + 90, w / 2);
    out.push(polar(right, a, len), polar(left, a, len));
    const nRight = polar(c, next - 90, w / 2);
    out.push(meet(left, polar([0, 0], a, 1), nRight, polar([0, 0], next, 1)));
  });
  return out;
}

/**
 * The whole outline of a shape cut from paper folded twice: `quarter` runs from a point on the vertical
 * fold (u = 0, below the centre) to a point on the horizontal fold (v = 0), in units right (u) and down (v)
 * of the centre `c`. The other three quarters are its reflections in the folds.
 */
export function unfoldQuarter(c: Pt, quarter: ReadonlyArray<readonly [number, number]>): Pt[] {
  const br = quarter.map(([u, v]) => [u, v] as const);
  const tr = [...quarter].reverse().map(([u, v]) => [u, -v] as const);
  const tl = quarter.map(([u, v]) => [-u, -v] as const);
  const bl = [...quarter].reverse().map(([u, v]) => [-u, v] as const);
  const all = [...br, ...tr, ...tl, ...bl].map(([u, v]) => [c[0] + u, c[1] + v] as Pt);
  return all.filter((p, i) => dist(p, pt(all, (i + 1) % all.length)) > 1e-9);
}
