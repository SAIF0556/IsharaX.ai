/**
 * Drawing helpers for Class 6 Physical Education chapters 1 to 3 (games, motor skills, kho-kho).
 * Pure drawing: only the `Draw` kit and `gen/figures`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Glyph } from '@/lineart/gen/figures';
import { front, frontPose, type FrontOptions, type FrontPose, type FrontPoseName } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** Options for these helpers: `Opts`, and `start` as another name for `at` (as in `gen/figures`). */
export type KO = Opts & { start?: number };
const norm = (o: KO): Opts => {
  const { start, ...rest } = o;
  return start === undefined ? rest : { ...rest, at: start };
};

/** A bilingual label. */
export function tag(d: Draw, at: Pt, en: string, hi: string, o0: KO = {}): void {
  const o = norm(o0);
  d.text(at, { en, hi }, { size: 14, ...o });
}

/** A traffic cone (shanku) standing on `at`. */
export function cone(d: Draw, at: Pt, s = 8, o0: KO = {}): void {
  const o = norm(o0);
  d.poly([[at[0] - s, at[1]], [at[0] + s, at[1]], [at[0], at[1] - s * 1.9]], o);
  d.line([at[0] - s * 0.5, at[1] - s * 0.95], [at[0] + s * 0.5, at[1] - s * 0.95], { ...o, stroke: 1.5 });
}

/** A stack of `n` flat stones, centred on `at`, resting on it. */
export function stones(d: Draw, at: Pt, n: number, w = 28, h = 6, o0: KO = {}): void {
  const o = norm(o0);
  for (let i = 0; i < n; i++) {
    const half = (w - i * 1.5) / 2;
    d.rect([at[0] - half, at[1] - (i + 1) * h], [at[0] + half, at[1] - i * h], o);
  }
}

/** A hoop seen from the front: a flat ring on the ground. */
export function hoopFlat(d: Draw, at: Pt, rx = 20, o0: KO = {}): void {
  const o = norm(o0);
  const pts: Pt[] = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    pts.push([at[0] + rx * Math.cos(a), at[1] + rx * 0.3 * Math.sin(a)]);
  }
  d.path(pts, o);
}

/** An arrow from a to b with a small head. */
export function arrowTo(d: Draw, a: Pt, b: Pt, o0: KO = {}): void {
  const o = norm(o0);
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  d.line(a, b, o);
  d.path([[b[0] - ux * 9 - uy * 5, b[1] - uy * 9 + ux * 5], b, [b[0] - ux * 9 + uy * 5, b[1] - uy * 9 - ux * 5]], o);
}

/** A numbered ring, for steps 1, 2, 3. */
export function badge(d: Draw, at: Pt, n: number | string, o0: KO = {}): void {
  const o = norm(o0);
  d.circle(at, 10, { role: 'accent', ...o });
  d.text([at[0], at[1] + 5], String(n), { size: 14, ...o });
}

/** A player seen from above: a ring, with a name or number beside it when given. */
export function dot(d: Draw, at: Pt, r = 6, o0: KO = {}): void {
  const o = norm(o0);
  d.circle(at, r, o);
}

/** A front-view person with changes to one of the named poses. */
export function frontLike(d: Draw, base: FrontPoseName, change: Partial<FrontPose>, at: Pt, height = 100, o: Omit<FrontOptions, 'at' | 'pose' | 'height'> = {}): void {
  front(d, { ...o, at, pose: { ...frontPose(base), ...change }, height });
}

/** A heart, drawn in the -1..1 box. */
export const heartGlyph: Glyph = p => {
  p.line([[0, 0.8], [-0.9, -0.1], [-0.9, -0.5], [-0.55, -0.8], [-0.2, -0.7], [0, -0.35], [0.2, -0.7], [0.55, -0.8], [0.9, -0.5], [0.9, -0.1], [0, 0.8]]);
};

/** A side-view player in a push-up (plank) position: hands on the ground at `hands`, body slopes back to the feet. */
export function plank(d: Draw, hands: Pt, dir: 1 | -1 = 1, o0: KO = {}): void {
  const o = norm(o0);
  const [x, y] = hands;
  d.path([[x - dir * 80, y - 4], [x - dir * 4, y - 46]], { ...o, stroke: 3.5 });
  d.line([x - dir * 4, y - 46], [x, y], { ...o, stroke: 3.5 });
  d.circle([x + dir * 8, y - 56], 8, { ...o, stroke: 3 });
  d.line([x - dir * 80, y - 4], [x - dir * 84, y], { ...o, stroke: 3.5 });
}

/** A player lying on the back with one leg raised and held (hamstring stretch). */
export function lyingLegUp(d: Draw, at: Pt, o0: KO = {}): void {
  const o = norm(o0);
  const [x, y] = at;
  d.line([x - 60, y - 4], [x + 20, y - 4], { ...o, stroke: 3.5 });
  d.circle([x - 74, y - 10], 9, { ...o, stroke: 3 });
  d.path([[x + 5, y - 4], [x + 8, y - 50], [x - 20, y - 78]], { ...o, stroke: 3.5 });
  d.path([[x - 30, y - 10], [x - 8, y - 44], [x - 4, y - 56]], { ...o, stroke: 3.5 });
  d.line([x + 20, y - 4], [x + 40, y - 4], { ...o, stroke: 3.5 });
}

/** A player lying on the tummy and pushing the upper body up on straight arms (stomach-muscle stretch). */
export function cobraUp(d: Draw, at: Pt, o0: KO = {}): void {
  const o = norm(o0);
  const [x, y] = at;
  d.line([x - 70, y - 4], [x + 10, y - 20], { ...o, stroke: 3.5 });
  d.line([x + 10, y - 20], [x + 30, y - 4], { ...o, stroke: 3.5 });
  d.line([x + 14, y - 20], [x + 30, y - 4], { ...o, stroke: 3.5 });
  d.circle([x + 20, y - 62], 9, { ...o, stroke: 3 });
  d.line([x + 14, y - 44], [x + 18, y - 24], { ...o, stroke: 1 });
  d.line([x + 10, y - 20], [x + 14, y - 48], { ...o, stroke: 3.5 });
}
