import { View, type Draw, type Opts } from '@/lineart/draw';
import { dist, pt, rotatePoint } from '@/lineart/geometry';
import type { Bi, Move, Pt } from '@/lineart/scene';

export { View };

type WorldPt = readonly [number, number];
type Corner = [number, number];

/** World points mapped into the scene (a tuple stays a tuple, so `place(v, rectCorners(...))[2]` is a point). */
export const place = <T extends readonly WorldPt[]>(v: View, pts: T): { [K in keyof T]: Pt } =>
  pts.map(([x, y]) => v.p(x, y)) as unknown as { [K in keyof T]: Pt };

export function centroid(pts: readonly Pt[]): Pt {
  const n = pts.length;
  return [pts.reduce((s, p) => s + p[0], 0) / n, pts.reduce((s, p) => s + p[1], 0) / n];
}

/** A rectangle's corners, clockwise from the top-left: A, B, C, D (as the textbook names them). */
export const rectCorners = (x: number, y: number, w: number, h: number): [Corner, Corner, Corner, Corner] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

/** A triangle with the given side lengths: base along the bottom, apex above. World units, y down. */
export function triangleFromSides(left: number, right: number, base: number): [Corner, Corner, Corner] {
  const x = (base * base + left * left - right * right) / (2 * base);
  const h = Math.sqrt(Math.max(left * left - x * x, 0));
  return [
    [0, h],
    [base, h],
    [x, 0],
  ];
}

/** A regular polygon with side length `side`, centred on (cx, cy), flat side at the bottom. */
export function regularPolygon(n: number, side: number, cx: number, cy: number): Array<[number, number]> {
  const radius = side / (2 * Math.sin(Math.PI / n));
  const start = Math.PI / 2 + Math.PI / n;
  return Array.from({ length: n }, (_, i) => {
    const a = start + (2 * Math.PI * i) / n;
    return [cx + radius * Math.cos(a), cy + radius * Math.sin(a)] as [number, number];
  });
}

/** Writes `text` beside side a-b, on the side facing away from `centre`. */
export function outsideLabel(d: Draw, a: Pt, b: Pt, text: string | Bi, centre: Pt, off: number, o: Opts = {}): void {
  const len = dist(a, b) || 1;
  let nx = (a[1] - b[1]) / len;
  let ny = (b[0] - a[0]) / len;
  const mid: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (nx * (mid[0] - centre[0]) + ny * (mid[1] - centre[1]) < 0) {
    nx = -nx;
    ny = -ny;
  }
  const size = o.size ?? 16;
  d.text([mid[0] + nx * off, mid[1] + ny * off + size * 0.35], text, o);
}

/**
 * Writes `text` beside side a-b, on the side away from `centre`, leaving a clear `gap` between the line and
 * the nearest edge of the text. Unlike `outsideLabel` (which centres the text on a point `off` units out, so a
 * wide label such as "8 cm" crosses an upright side), the text is anchored on its near edge.
 */
export function clearLabel(d: Draw, a: Pt, b: Pt, text: string | Bi, centre: Pt, gap = 8, o: Opts = {}): void {
  const len = dist(a, b) || 1;
  let nx = (a[1] - b[1]) / len;
  let ny = (b[0] - a[0]) / len;
  const mid: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (nx * (mid[0] - centre[0]) + ny * (mid[1] - centre[1]) < 0) {
    nx = -nx;
    ny = -ny;
  }
  const size = o.size ?? 16;
  const anchor = nx > 0.3 ? 'start' : nx < -0.3 ? 'end' : 'middle';
  // Glyphs sit about 0.7 of the size above the baseline: shift so the near edge, not the middle, is `gap` away.
  const half = size * 0.4;
  const cy = mid[1] + ny * gap + (ny > 0.3 ? half : ny < -0.3 ? -half : 0);
  d.text([mid[0] + nx * gap, cy + size * 0.3], text, { anchor, ...o });
}

/** `clearLabel` for each side i -> i+1 of a closed shape; `null` skips a side. */
export function clearLabels(d: Draw, pts: readonly Pt[], labels: ReadonlyArray<string | Bi | null>, gap = 8, o: Opts = {}): void {
  const c = centroid(pts);
  labels.forEach((label, i) => {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    if (label !== null && a && b) {
      clearLabel(d, a, b, label, c, gap, o);
    }
  });
}

/** Labels each side i -> i+1 of a closed shape; `null` skips a side. */
export function sideTexts(d: Draw, pts: readonly Pt[], labels: ReadonlyArray<string | Bi | null>, off: number, o: Opts = {}): void {
  const c = centroid(pts);
  labels.forEach((label, i) => {
    if (label !== null && label !== undefined) {
      outsideLabel(d, pt(pts, i), pt(pts, (i + 1) % pts.length), label, c, off, o);
    }
  });
}

/** Letters (A, B, C...) just outside each corner. */
export function cornerNames(d: Draw, pts: readonly Pt[], names: string, off = 13, o: Opts = {}): void {
  const c = centroid(pts);
  pts.forEach((p, i) => {
    const len = dist(p, c) || 1;
    d.text([p[0] + ((p[0] - c[0]) / len) * off, p[1] + ((p[1] - c[1]) / len) * off + 6], names[i] ?? '', { size: 15, stroke: 1, ...o });
  });
}

/** Clockwise running path of a w x h rectangle, starting at its bottom-right corner (world units). */
export const lapCorners = (w: number, h: number): Array<[number, number]> => [
  [w, h],
  [0, h],
  [0, 0],
  [w, 0],
];

/**
 * The turn (or slide) that carries triangle `from` exactly onto triangle `to`, trying every way of
 * matching corners. Used to show one piece covering another. A turn is about its true centre, so
 * the piece swings along a short arc and stays on the page. Null if the triangles are not congruent.
 */
export function rigidFit(from: readonly Pt[], to: readonly Pt[], at: number, dur: number): Move | null {
  const orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  for (const order of orders) {
    const t = order.map(i => pt(to, i));
    const [f0, f1] = [pt(from, 0), pt(from, 1)];
    const [t0, t1] = [pt(t, 0), pt(t, 1)];
    const a0 = Math.atan2(f1[1] - f0[1], f1[0] - f0[0]);
    const a1 = Math.atan2(t1[1] - t0[1], t1[0] - t0[0]);
    const rad = a1 - a0;
    const deg = (rad * 180) / Math.PI;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const turned = (p: Pt, c: Pt): Pt => rotatePoint(p, c, deg);
    let centre: Pt = f0;
    let slide: Pt | undefined = [t0[0] - f0[0], t0[1] - f0[1]];
    const det = 2 - 2 * cos;
    if (det > 1e-9) {
      // Rotating about c takes f0 to t0 when c = (I - R)^-1 (t0 - R f0).
      const rx = t0[0] - (cos * f0[0] - sin * f0[1]);
      const ry = t0[1] - (sin * f0[0] + cos * f0[1]);
      centre = [((1 - cos) * rx - sin * ry) / det, (sin * rx + (1 - cos) * ry) / det];
      slide = undefined;
    }
    const ok = from.every((p, i) => {
      const r = turned(p, centre);
      const target = pt(t, i);
      const dx = slide ? slide[0] : 0;
      const dy = slide ? slide[1] : 0;
      return Math.abs(r[0] + dx - target[0]) < 1e-6 && Math.abs(r[1] + dy - target[1]) < 1e-6;
    });
    if (ok) {
      return slide ? { at, dur, translate: slide } : { at, dur, rotate: { c: centre, deg } };
    }
  }
  return null;
}

/** The part of the scene left for the drawing when an equation is written along the bottom. */
export const FIT = { x: 28, y: 22, w: 264, h: 166 } as const;

/** One line of working along the bottom of the scene. */
export function equation(d: Draw, text: string | Bi, at: number, o: Opts = {}): void {
  d.text([160, 222], text, { size: 18, at, dur: 0.4, role: 'ink', ...o });
}
