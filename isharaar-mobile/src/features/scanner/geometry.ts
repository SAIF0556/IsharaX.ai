/**
 * Scanner geometry.
 *
 * OCR boxes arrive in camera SENSOR coordinates. The preview's own sensor→view transform
 * (from VisionCamera / CameraX) is affine: scale, rotation by multiples of 90°, translation.
 * We recover it from three point correspondences per result, so boxes stay aligned with what
 * the learner sees even when the preview (e.g. 4:3, cropped to fill) and the analysis frame
 * (16:9) cover different parts of the sensor.
 */

export interface Size {
  width: number;
  height: number;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Point {
  x: number;
  y: number;
}

/** x' = a·x + c·y + tx ; y' = b·x + d·y + ty */
export interface Affine {
  a: number;
  b: number;
  c: number;
  d: number;
  tx: number;
  ty: number;
}

export function applyAffine(m: Affine, p: Point): Point {
  return { x: m.a * p.x + m.c * p.y + m.tx, y: m.b * p.x + m.d * p.y + m.ty };
}

/** The affine map taking src[i] to dst[i]. The three src points must not be collinear. */
export function affineFromPoints(
  src: readonly [Point, Point, Point],
  dst: readonly [Point, Point, Point],
): Affine {
  const [p0, p1, p2] = src;
  const [q0, q1, q2] = dst;
  // Basis vectors in each space.
  const s1 = { x: p1.x - p0.x, y: p1.y - p0.y };
  const s2 = { x: p2.x - p0.x, y: p2.y - p0.y };
  const d1 = { x: q1.x - q0.x, y: q1.y - q0.y };
  const d2 = { x: q2.x - q0.x, y: q2.y - q0.y };
  const det = s1.x * s2.y - s2.x * s1.y;
  if (Math.abs(det) < 1e-12) {
    throw new Error('affineFromPoints: source points are collinear');
  }
  // L = D · S⁻¹, where S = [s1 s2] and D = [d1 d2] are column matrices.
  const inv = { a: s2.y / det, b: -s1.y / det, c: -s2.x / det, d: s1.x / det };
  const a = d1.x * inv.a + d2.x * inv.b;
  const c = d1.x * inv.c + d2.x * inv.d;
  const b = d1.y * inv.a + d2.y * inv.b;
  const d = d1.y * inv.c + d2.y * inv.d;
  return { a, b, c, d, tx: q0.x - (a * p0.x + c * p0.y), ty: q0.y - (b * p0.x + d * p0.y) };
}

export function invertAffine(m: Affine): Affine {
  const det = m.a * m.d - m.b * m.c;
  if (Math.abs(det) < 1e-12) {
    throw new Error('invertAffine: matrix is singular');
  }
  const a = m.d / det;
  const b = -m.b / det;
  const c = -m.c / det;
  const d = m.a / det;
  return { a, b, c, d, tx: -(a * m.tx + c * m.ty), ty: -(b * m.tx + d * m.ty) };
}

/** Axis-aligned bounding box of a rectangle after an affine map. */
export function mapRect(m: Affine, r: Rect): Rect {
  const corners = [
    applyAffine(m, { x: r.x, y: r.y }),
    applyAffine(m, { x: r.x + r.width, y: r.y }),
    applyAffine(m, { x: r.x, y: r.y + r.height }),
    applyAffine(m, { x: r.x + r.width, y: r.y + r.height }),
  ];
  const xs = corners.map(p => p.x);
  const ys = corners.map(p => p.y);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
}

/**
 * Finds the box under a tap. Small hands miss small words, so each box is grown by `slop`
 * pixels; when several grown boxes contain the point, the one whose centre is closest wins.
 */
export function hitTest<T extends Rect>(boxes: readonly T[], point: Point, slop = 12): T | null {
  let best: T | null = null;
  let bestDistance = Number.POSITIVE_INFINITY;
  for (const box of boxes) {
    const inside =
      point.x >= box.x - slop &&
      point.x <= box.x + box.width + slop &&
      point.y >= box.y - slop &&
      point.y <= box.y + box.height + slop;
    if (!inside) {
      continue;
    }
    const dx = point.x - (box.x + box.width / 2);
    const dy = point.y - (box.y + box.height / 2);
    const distance = dx * dx + dy * dy;
    if (distance < bestDistance) {
      best = box;
      bestDistance = distance;
    }
  }
  return best;
}
