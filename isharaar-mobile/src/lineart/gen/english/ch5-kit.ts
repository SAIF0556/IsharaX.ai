/**
 * Small drawing helpers for the Class 6 English (Poorvi) chapter 5 lessons and quiz pictures:
 * a kite (diamond with spine, bar, tail and optional line), a reel, a tick/cross, a heart, a smile and a word box.
 * Pure geometry on top of `Draw`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

type R = 'ink' | 'primary' | 'accent';

/** Text centred at (x, y). */
export const tx = (d: Draw, x: number, y: number, s: string | Bi, size = 14, role: R = 'ink', o: Opts = {}): void => {
  d.text([x, y], s, { size, role, ...o });
};

/** A box with a centred word. */
export const word = (d: Draw, a: Pt, b: Pt, s: string | Bi, role: R = 'ink', size = 14, at?: number): void => {
  d.rect(a, b, { role, stroke: 2, at });
  d.text([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + size * 0.35], s, { size, role, at });
};

/** A tick drawn with lines (never colour alone). */
export const tick = (d: Draw, x: number, y: number, o: Opts = {}): void => {
  d.path([[x - 10, y], [x - 3, y + 8], [x + 10, y - 10]], { role: 'primary', stroke: 3, ...o });
};

/** A cross drawn with lines. */
export const cross = (d: Draw, x: number, y: number, o: Opts = {}): void => {
  d.line([x - 9, y - 9], [x + 9, y + 9], { role: 'accent', stroke: 3, ...o });
  d.line([x - 9, y + 9], [x + 9, y - 9], { role: 'accent', stroke: 3, ...o });
};

/** A heart centred near (x, y). */
export const heart = (d: Draw, x: number, y: number, s: number, role: 'primary' | 'accent' = 'accent'): void => {
  d.poly(
    [[x, y + s], [x - s, y - s * 0.1], [x - s * 0.8, y - s * 0.7], [x - s * 0.35, y - s * 0.8], [x, y - s * 0.4], [x + s * 0.35, y - s * 0.8], [x + s * 0.8, y - s * 0.7], [x + s, y - s * 0.1]],
    { role, stroke: 2.5 },
  );
};

/** A round face, happy or sad. */
export const face = (d: Draw, x: number, y: number, r: number, happy: boolean): void => {
  d.circle([x, y], r, { stroke: 2 });
  d.dot([[x - r * 0.35, y - r * 0.25], [x + r * 0.35, y - r * 0.25]], { r: 2 });
  const dy = happy ? r * 0.15 : r * 0.55;
  const bend = happy ? r * 0.35 : -r * 0.3;
  d.path([[x - r * 0.45, y + dy], [x, y + dy + bend], [x + r * 0.45, y + dy]], { stroke: 2 });
};

export interface KiteOpts extends Opts {
  /** Half-width of the kite. */
  s?: number;
  /** Draw the tail (default true). */
  tail?: boolean;
}

/** The corner points of a kite centred at (cx, cy): top, right, bottom, left. */
export const kitePoints = (cx: number, cy: number, s: number): [Pt, Pt, Pt, Pt] => [
  [cx, cy - s * 1.2],
  [cx + s * 0.8, cy],
  [cx, cy + s * 1.3],
  [cx - s * 0.8, cy],
];

/** A kite: diamond cover, vertical spine, cross bar and a wavy tail with bows. */
export function kite(d: Draw, cx: number, cy: number, o: KiteOpts = {}): void {
  const s = o.s ?? 30;
  const { tail, ...rest } = o;
  delete (rest as KiteOpts).s;
  const [top, right, bottom, left] = kitePoints(cx, cy, s);
  d.poly([top, right, bottom, left], { stroke: 2.5, ...rest });
  d.line(top, bottom, { stroke: 2, role: 'grid', ...rest });
  d.line(left, right, { stroke: 2, role: 'grid', ...rest });
  if (tail === false) return;
  const pts: Pt[] = [];
  for (let i = 0; i <= 8; i++) pts.push([cx + Math.sin(i * 1.1) * 7, bottom[1] + i * 5]);
  d.path(pts, { stroke: 2, ...rest });
  [2, 4, 6].forEach(i => d.circle(pts[i] as Pt, 3.5, { stroke: 2, ...rest }));
}

/** A reel: a circle with a spoke and a handle line. */
export function reel(d: Draw, x: number, y: number, r: number, o: Opts = {}): void {
  d.circle([x, y], r, { stroke: 2.5, ...o });
  d.circle([x, y], r * 0.35, { stroke: 2, ...o });
  d.line([x, y - r], [x, y + r], { stroke: 2, role: 'grid', ...o });
  d.line([x - r, y], [x + r, y], { stroke: 2, role: 'grid', ...o });
}

/** A needle with a thread loop. */
export function needle(d: Draw, x: number, y: number, len: number, o: Opts = {}): void {
  d.line([x, y], [x + len, y - len * 0.35], { stroke: 3, ...o });
  d.circle([x + len * 0.9, y - len * 0.32], 3, { stroke: 1.5, ...o });
  d.path([[x + len * 0.9, y - len * 0.32], [x + len * 0.6, y + 12], [x + len * 0.2, y + 6], [x - 10, y + 14]], { stroke: 2, role: 'accent', ...o });
}

/** A small cloud-free "wave" of wind: three curved lines. */
export function wind(d: Draw, x: number, y: number, o: Opts = {}): void {
  [0, 14, 28].forEach((dy, i) => {
    const pts: Pt[] = [];
    for (let k = 0; k <= 8; k++) pts.push([x + k * 6, y + dy + Math.sin(k * 0.9 + i) * 3]);
    d.path(pts, { stroke: 2, role: 'primary', ...o });
  });
}
