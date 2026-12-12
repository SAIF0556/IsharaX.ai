/**
 * Small drawing helpers for Class 6 Arts chapters 15 to 18 (dance and theatre). Pure: no randomness, no React.
 * `c` makes a bilingual text, `lbl` a label, `arrow` an arrow, `face` an emotion face, `mask` a theatre mask,
 * `badge` a numbered circle for steps.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Pt } from '@/lineart/scene';

export const c = (en: string, hi: string) => ({ en, hi });

/** A bilingual label, size 14 by default. */
export function lbl(d: Draw, at: Pt, en: string, hi: string, o: Opts = {}): void {
  d.text(at, { en, hi }, { size: 14, dur: 0.3, ...o });
}

export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const n = Math.hypot(dx, dy) || 1;
  const ux = dx / n;
  const uy = dy / n;
  d.line(a, b, o);
  d.path([[b[0] - ux * 8 - uy * 5, b[1] - uy * 8 + ux * 5], b, [b[0] - ux * 8 + uy * 5, b[1] - uy * 8 - ux * 5]], { ...o, at: (o.at ?? d.t) + (o.dur ?? 0.5) * 0.8, dur: 0.2 });
}

export type FaceKind = 'smile' | 'laugh' | 'sad' | 'angry' | 'brave' | 'scared' | 'disgust' | 'wonder' | 'calm' | 'love';

/** A round face of radius r with eyes and a mouth that show the feeling (never colour alone). */
export function face(d: Draw, at: Pt, r: number, kind: FaceKind, o: Opts = {}): void {
  const [x, y] = at;
  const k = r / 20;
  const op: Opts = { ...o, at: o.at ?? d.t, dur: 0.4 };
  d.circle(at, r, { ...op, stroke: 3 });
  const eye = (dx: number): void => {
    const e: Pt = [x + dx * k, y - 5 * k];
    if (kind === 'calm') d.line([e[0] - 3 * k, e[1]], [e[0] + 3 * k, e[1]], op);
    else if (kind === 'wonder' || kind === 'scared') d.circle(e, 3.2 * k, op);
    else if (kind === 'love') d.path([[e[0] - 3 * k, e[1] + k], [e[0], e[1] - 3 * k], [e[0] + 3 * k, e[1] + k]], op);
    else d.circle(e, 1.8 * k, { ...op, fill: o.role ?? 'ink', fillOpacity: 1 });
  };
  eye(-7);
  eye(7);
  if (kind === 'angry') {
    d.line([x - 11 * k, y - 12 * k], [x - 3 * k, y - 8 * k], op);
    d.line([x + 11 * k, y - 12 * k], [x + 3 * k, y - 8 * k], op);
  }
  if (kind === 'sad') {
    d.line([x - 11 * k, y - 8 * k], [x - 3 * k, y - 12 * k], op);
    d.line([x + 11 * k, y - 8 * k], [x + 3 * k, y - 12 * k], op);
  }
  if (kind === 'brave') {
    d.line([x - 11 * k, y - 11 * k], [x - 3 * k, y - 11 * k], op);
    d.line([x + 11 * k, y - 11 * k], [x + 3 * k, y - 11 * k], op);
  }
  const mouth: Record<FaceKind, Pt[]> = {
    smile: [[x - 8 * k, y + 5 * k], [x - 3 * k, y + 9 * k], [x + 3 * k, y + 9 * k], [x + 8 * k, y + 5 * k]],
    love: [[x - 8 * k, y + 5 * k], [x - 3 * k, y + 9 * k], [x + 3 * k, y + 9 * k], [x + 8 * k, y + 5 * k]],
    laugh: [[x - 9 * k, y + 4 * k], [x - 5 * k, y + 12 * k], [x + 5 * k, y + 12 * k], [x + 9 * k, y + 4 * k], [x - 9 * k, y + 4 * k]],
    sad: [[x - 8 * k, y + 11 * k], [x - 3 * k, y + 6 * k], [x + 3 * k, y + 6 * k], [x + 8 * k, y + 11 * k]],
    angry: [[x - 8 * k, y + 10 * k], [x, y + 7 * k], [x + 8 * k, y + 10 * k]],
    brave: [[x - 8 * k, y + 6 * k], [x - 3 * k, y + 10 * k], [x + 3 * k, y + 10 * k], [x + 8 * k, y + 6 * k]],
    scared: [[x - 6 * k, y + 10 * k], [x - 2 * k, y + 6 * k], [x + 2 * k, y + 10 * k], [x + 6 * k, y + 6 * k]],
    disgust: [[x - 8 * k, y + 9 * k], [x - 3 * k, y + 6 * k], [x + 2 * k, y + 10 * k], [x + 8 * k, y + 7 * k]],
    wonder: [[x - 3 * k, y + 7 * k], [x + 3 * k, y + 7 * k], [x + 3 * k, y + 13 * k], [x - 3 * k, y + 13 * k], [x - 3 * k, y + 7 * k]],
    calm: [[x - 6 * k, y + 8 * k], [x + 6 * k, y + 8 * k]],
  };
  d.path(mouth[kind], op);
}

/** A theatre mask of half-width `w` at `at`: an outline, eye holes and a mouth that shows happy or sad. */
export function mask(d: Draw, at: Pt, w: number, kind: 'happy' | 'sad', o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { dur: 0.5, ...o };
  d.path([[x - w, y - w * 0.9], [x + w, y - w * 0.9], [x + w * 0.9, y + w * 0.3], [x + w * 0.4, y + w * 1.0], [x - w * 0.4, y + w * 1.0], [x - w * 0.9, y + w * 0.3], [x - w, y - w * 0.9]], { ...op, stroke: 3 });
  [-0.4, 0.4].forEach(f => d.path([[x + w * f - w * 0.2, y - w * 0.3], [x + w * f, y - w * 0.45], [x + w * f + w * 0.2, y - w * 0.3], [x + w * f, y - w * 0.15], [x + w * f - w * 0.2, y - w * 0.3]], op));
  if (kind === 'happy') d.path([[x - w * 0.4, y + w * 0.3], [x - w * 0.2, y + w * 0.5], [x + w * 0.2, y + w * 0.5], [x + w * 0.4, y + w * 0.3]], op);
  else d.path([[x - w * 0.4, y + w * 0.6], [x - w * 0.2, y + w * 0.4], [x + w * 0.2, y + w * 0.4], [x + w * 0.4, y + w * 0.6]], op);
}

/** A numbered circle (step badge) of radius r at `at`. */
export function badge(d: Draw, at: Pt, n: number, o: Opts = {}): void {
  d.circle(at, 11, { stroke: 2.5, dur: 0.3, ...o });
  d.text([at[0], at[1] + 5], String(n), { size: 14, stroke: 2, dur: 0.2, ...o });
}
