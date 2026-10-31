import type { Pt } from '@/lineart/scene';

export const EPS = 1e-9;

/** `pts[i]`, without the `undefined` the compiler adds for an index it cannot check. */
export const pt = (pts: readonly Pt[], i: number): Pt => pts[i] ?? [0, 0];

export function polygonArea(pts: readonly Pt[]): number {
  let sum = 0;
  for (let i = 0; i < pts.length; i++) {
    const [x1, y1] = pt(pts, i);
    const [x2, y2] = pt(pts, (i + 1) % pts.length);
    sum += x1 * y2 - x2 * y1;
  }
  return Math.abs(sum) / 2;
}

export function dist(a: Pt, b: Pt): number {
  return Math.hypot(b[0] - a[0], b[1] - a[1]);
}

export function pathLength(pts: readonly Pt[], closed: boolean): number {
  let sum = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    sum += dist(pt(pts, i), pt(pts, i + 1));
  }
  return closed && pts.length > 2 ? sum + dist(pt(pts, pts.length - 1), pt(pts, 0)) : sum;
}

export function polygonPerimeter(pts: readonly Pt[]): number {
  return pathLength(pts, true);
}

/** The point `d` units along the path (clamped to its ends). A closed path wraps around. */
export function pointAlong(pts: readonly Pt[], closed: boolean, d: number): Pt {
  const loop = closed && pts.length > 2 ? [...pts, pt(pts, 0)] : pts;
  const total = pathLength(loop, false);
  let left = closed && total > 0 ? ((d % total) + total) % total : Math.min(Math.max(d, 0), total);
  for (let i = 0; i + 1 < loop.length; i++) {
    const a = pt(loop, i);
    const b = pt(loop, i + 1);
    const len = dist(a, b);
    if (left <= len + EPS) {
      const f = len === 0 ? 0 : left / len;
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    }
    left -= len;
  }
  return pt(loop, loop.length - 1);
}

/** The first `frac` (0..1) of a path, as a shorter open path. */
export function truncatePath(pts: readonly Pt[], closed: boolean, frac: number): Pt[] {
  const loop = closed && pts.length > 2 ? [...pts, pt(pts, 0)] : [...pts];
  const target = pathLength(loop, false) * Math.min(Math.max(frac, 0), 1);
  const out: Pt[] = [pt(loop, 0)];
  let left = target;
  for (let i = 0; i + 1 < loop.length; i++) {
    const len = dist(pt(loop, i), pt(loop, i + 1));
    if (left >= len - EPS) {
      out.push(pt(loop, i + 1));
      left -= len;
    } else {
      if (left > EPS) {
        out.push(pointAlong(loop.slice(i, i + 2), false, left));
      }
      break;
    }
  }
  return out;
}

export function rotatePoint(p: Pt, c: Pt, deg: number): Pt {
  const r = (deg * Math.PI) / 180;
  const cos = Math.cos(r);
  const sin = Math.sin(r);
  const dx = p[0] - c[0];
  const dy = p[1] - c[1];
  return [c[0] + dx * cos - dy * sin, c[1] + dx * sin + dy * cos];
}

/** Cells are `[column, row]`, one unit square each, row 0 at the top. */
export type Cell = readonly [number, number];

const key = (c: Cell) => `${c[0]},${c[1]}`;

/** Every unit side of the shape that has no neighbouring square, as world segments. */
export function exposedEdges(cells: readonly Cell[]): Array<[Pt, Pt]> {
  const set = new Set(cells.map(key));
  const out: Array<[Pt, Pt]> = [];
  for (const [x, y] of cells) {
    if (!set.has(key([x, y - 1]))) {
      out.push([[x, y], [x + 1, y]]);
    }
    if (!set.has(key([x + 1, y]))) {
      out.push([[x + 1, y], [x + 1, y + 1]]);
    }
    if (!set.has(key([x, y + 1]))) {
      out.push([[x + 1, y + 1], [x, y + 1]]);
    }
    if (!set.has(key([x - 1, y]))) {
      out.push([[x, y + 1], [x, y]]);
    }
  }
  return out;
}

/** Perimeter (in unit sides) of a set of unit squares: every side that has no neighbour. */
export const polyominoPerimeter = (cells: readonly Cell[]): number => exposedEdges(cells).length;

/** True when every square touches another along a full side. */
export function isConnected(cells: readonly Cell[]): boolean {
  const first = cells[0];
  if (!first) {
    return true;
  }
  const set = new Set(cells.map(key));
  const seen = new Set<string>([key(first)]);
  const queue: Cell[] = [first];
  while (queue.length > 0) {
    const [x, y] = queue.pop() as Cell;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
      const next: Cell = [x + dx, y + dy];
      if (set.has(key(next)) && !seen.has(key(next))) {
        seen.add(key(next));
        queue.push(next);
      }
    }
  }
  return seen.size === set.size;
}

/** Exact area of a convex, counter-clockwise polygon clipped to one unit cell (Sutherland-Hodgman). */
export function cellCoverage(cell: Cell, convex: readonly Pt[]): number {
  const [cx, cy] = cell;
  let poly: Pt[] = [[cx, cy], [cx + 1, cy], [cx + 1, cy + 1], [cx, cy + 1]];
  // Orient the clip polygon so that "inside" is to the left of each edge.
  const signed = convex.reduce((s, p, i) => {
    const q = pt(convex, (i + 1) % convex.length);
    return s + (p[0] * q[1] - q[0] * p[1]);
  }, 0);
  const clip = signed >= 0 ? convex : [...convex].reverse();
  for (let i = 0; i < clip.length && poly.length > 0; i++) {
    const a = pt(clip, i);
    const b = pt(clip, (i + 1) % clip.length);
    const side = (p: Pt) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    const next: Pt[] = [];
    for (let j = 0; j < poly.length; j++) {
      const p = pt(poly, j);
      const q = pt(poly, (j + 1) % poly.length);
      const sp = side(p);
      const sq = side(q);
      if (sp >= -EPS) {
        next.push(p);
      }
      if ((sp > EPS && sq < -EPS) || (sp < -EPS && sq > EPS)) {
        const f = sp / (sp - sq);
        next.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]);
      }
    }
    poly = next;
  }
  return poly.length < 3 ? 0 : polygonArea(poly);
}

/** Whole-number rectangles with this area, thinnest first: `[1, 24], [2, 12], ...` (length >= width). */
export function factorPairs(area: number): Array<[number, number]> {
  const out: Array<[number, number]> = [];
  for (let w = 1; w * w <= area; w++) {
    if (area % w === 0) {
      out.push([area / w, w]);
    }
  }
  return out;
}

/** 21600 -> "21,600"; 100000 -> "1,00,000" (Indian grouping, as printed in the textbook's country). */
export function group(n: number): string {
  const s = String(Math.round(n));
  if (s.length <= 3) {
    return s;
  }
  const head = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${head},${s.slice(-3)}`;
}

/** 5 -> "5"; 4.5 -> "4.5"; 4.2426 -> "4.24". */
export function num(n: number, digits = 2): string {
  return String(Number(n.toFixed(digits)));
}

/** The mirror image of `p` in the line through `a` and `b`. */
export function reflectPoint(p: Pt, a: Pt, b: Pt): Pt {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) {
    return p;
  }
  const t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2;
  const foot: Pt = [a[0] + t * dx, a[1] + t * dy];
  return [2 * foot[0] - p[0], 2 * foot[1] - p[1]];
}

/** Points on a circular arc from angle `a0` to `a1` (degrees, 0 = right, counter-clockwise on screen: y is down so 90 = up). */
export function arcPoints(c: Pt, r: number, a0: number, a1: number, steps = 24): Pt[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / steps) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] - r * Math.sin(a)] as Pt;
  });
}
