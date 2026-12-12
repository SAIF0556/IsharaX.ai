/**
 * Drawing helpers for Class 6 Arts chapters 19 to 22 (puppets, the grand finale, joining the art forms,
 * assessment). Pure TypeScript on top of the shared kit; nothing here changes a shared file.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc } from '@/lineart/gen/figures';
import type { Bi, Pt } from '@/lineart/scene';

export const c = (en: string, hi: string): Bi => ({ en, hi });

/** A label centred (or anchored) on a point, at least 13 units tall. */
export function lbl(d: Draw, p: Pt, en: string, hi: string, o: Opts = {}): void {
  d.text(p, c(en, hi), { size: 14, dur: 0.3, ...o });
}

export type Mood = 'happy' | 'angry' | 'sad' | 'scared' | 'calm';

/** A round face; the mouth and brows (not colour) tell the mood. */
export function face(d: Draw, at: Pt, r: number, mood: Mood, o: Opts = {}): void {
  const [x, y] = at;
  d.circle(at, r, o);
  const eye = r * 0.3;
  const ey = y - r * 0.2;
  d.circle([x - eye, ey], Math.max(1.5, r * 0.08), { ...o, fill: 'ink', dur: 0.2 });
  d.circle([x + eye, ey], Math.max(1.5, r * 0.08), { ...o, fill: 'ink', dur: 0.2 });
  const m = (pts: Pt[]): void => {
    d.path(pts, { ...o, dur: 0.3 });
  };
  if (mood === 'happy') {
    m(arc([x, y + r * 0.05], r * 0.5, 20, 160, 8));
  } else if (mood === 'sad') {
    m(arc([x, y + r * 0.65], r * 0.4, 200, 340, 8));
  } else if (mood === 'calm') {
    m([[x - r * 0.35, y + r * 0.4], [x + r * 0.35, y + r * 0.4]]);
  } else if (mood === 'scared') {
    d.circle([x, y + r * 0.45], r * 0.17, { ...o, dur: 0.2 });
    m([[x - eye - r * 0.15, ey - r * 0.3], [x - eye + r * 0.15, ey - r * 0.4]]);
    m([[x + eye - r * 0.15, ey - r * 0.4], [x + eye + r * 0.15, ey - r * 0.3]]);
  } else {
    m([[x - r * 0.35, y + r * 0.45], [x + r * 0.35, y + r * 0.45]]);
    m([[x - eye - r * 0.2, ey - r * 0.4], [x - eye + r * 0.15, ey - r * 0.2]]);
    m([[x + eye + r * 0.2, ey - r * 0.4], [x + eye - r * 0.15, ey - r * 0.2]]);
  }
}

/** A paper-cup finger puppet: the cone to wear on a finger, with a face. `base` is the bottom centre. */
export function fingerCup(d: Draw, base: Pt, s: number, o: Opts = {}): void {
  const [x, y] = base;
  d.poly([[x - 13 * s, y], [x + 13 * s, y], [x + 10 * s, y - 40 * s], [x - 10 * s, y - 40 * s]], o);
}

/** A sock puppet: a tall rounded sock with eyes and a mouth. */
export function sock(d: Draw, base: Pt, s: number, o: Opts = {}): void {
  const [x, y] = base;
  const top: Pt = [x, y - 50 * s];
  d.poly([[x - 20 * s, y], [x + 20 * s, y], ...arc(top, 20 * s, 360, 180, 10)], o);
  d.circle([x - 8 * s, y - 56 * s], 4 * s, { ...o, fill: 'ink', dur: 0.2 });
  d.circle([x + 8 * s, y - 56 * s], 4 * s, { ...o, fill: 'ink', dur: 0.2 });
  d.path(arc([x, y - 44 * s], 9 * s, 20, 160, 8), { ...o, dur: 0.3 });
}

/** A cut-out figure (head, body, arms) in `o.fill`. `foot` is the bottom centre; it is about 60 * s tall. */
export function cutout(d: Draw, foot: Pt, s: number, o: Opts = {}): void {
  const [x, y] = foot;
  d.poly([[x - 12 * s, y], [x + 12 * s, y], [x + 9 * s, y - 34 * s], [x - 9 * s, y - 34 * s]], o);
  d.circle([x, y - 46 * s], 11 * s, o);
  d.line([x - 9 * s, y - 30 * s], [x - 22 * s, y - 14 * s], o);
  d.line([x + 9 * s, y - 30 * s], [x + 22 * s, y - 14 * s], o);
}

/** A rod puppet: a stick with a cut-out figure pasted on its top end. */
export function rodPuppet(d: Draw, foot: Pt, s: number, o: Opts = {}): void {
  const [x, y] = foot;
  d.line([x, y + 30 * s], [x, y - 20 * s], { ...o, stroke: 4 });
  cutout(d, [x, y - 20 * s], s, o);
}

/** A numbered circle badge for "step 1, 2, 3". */
export function badge(d: Draw, p: Pt, n: number, o: Opts = {}): void {
  d.circle(p, 11, { role: 'primary', ...o });
  d.text([p[0], p[1] + 5], String(n), { size: 14, dur: 0.2, ...o });
}

/** A straight arrow from a to b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 8;
  d.line(a, b, o);
  d.path(
    [
      [b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)],
      b,
      [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)],
    ],
    { ...o, dur: 0.2 },
  );
}

/** A torch (side view) pointing right; `tip` is the lamp end. */
export function torch(d: Draw, tip: Pt, o: Opts = {}): void {
  const [x, y] = tip;
  d.poly([[x, y - 9], [x - 12, y - 5], [x - 12, y + 5], [x, y + 9]], o);
  d.rect([x - 40, y - 5], [x - 12, y + 5], o);
}

/** A speech bubble with a tail pointing down-left to `tail`. */
export function bubble(d: Draw, centre: Pt, w: number, h: number, tail: Pt, o: Opts = {}): void {
  const [x, y] = centre;
  d.poly([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 4, y + h / 2], tail, [x - w / 2 + 6, y + h / 2], [x - w / 2, y + h / 2]], o);
}

/** A tick mark. */
export function tick(d: Draw, p: Pt, o: Opts = {}): void {
  d.path([[p[0] - 7, p[1]], [p[0] - 2, p[1] + 6], [p[0] + 8, p[1] - 8]], { role: 'primary', stroke: 4, ...o });
}
