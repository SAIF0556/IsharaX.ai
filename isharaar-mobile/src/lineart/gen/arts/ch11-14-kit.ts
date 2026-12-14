/**
 * Small drawing helpers for Class 6 Arts chapters 11 to 14 (music and dance). Pure: no randomness, no React.
 * `lbl` writes a bilingual label, `arrow` an arrow, `face` an emotion face, `note` a music note,
 * `hand` a simple hand sign (mudra) in our own line style, `beats` a row of dots on a line.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Pt } from '@/lineart/scene';

export const c = (en: string, hi: string) => ({ en, hi });

/** A bilingual label, size 14 by default. */
export function lbl(d: Draw, at: Pt, en: string | undefined, hi: string | undefined, o: Opts = {}): void {
  d.text(at, { en: en ?? '', hi: hi ?? en ?? '' }, { size: 14, dur: 0.3, ...o });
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

/** A music note (head, stem and flag) whose head is at `at`, height `h`. */
export function note(d: Draw, at: Pt, h: number, o: Opts = {}): void {
  const [x, y] = at;
  d.circle([x, y], h * 0.18, { ...o, fill: o.role ?? 'ink', fillOpacity: 1 });
  d.line([x + h * 0.18, y], [x + h * 0.18, y - h], o);
  d.path([[x + h * 0.18, y - h], [x + h * 0.5, y - h * 0.7]], o);
}

export type HandKind = 'pataka' | 'mushti' | 'suchi' | 'shikhara' | 'alapadma' | 'trishula' | 'sarpashirsha';

/** A hand sign drawn by us: a palm with finger lines, `s` = palm width, wrist at the bottom. */
export function hand(d: Draw, kind: HandKind, at: Pt, s: number, o: Opts = {}): void {
  const [x, y] = at;
  const w = s;
  const op: Opts = { dur: 0.4, ...o };
  const L = (a: Pt, b: Pt, e: Opts = op): void => {
    d.line(a, b, e);
  };
  L([x - w * 0.25, y + w * 0.9], [x - w * 0.5, y + w * 0.1]);
  L([x + w * 0.25, y + w * 0.9], [x + w * 0.5, y + w * 0.1]);
  const finger = (fx: number, len: number, tilt = 0): void => {
    const tx = x + fx + tilt * len;
    const ty = y + w * 0.1 - len;
    L([x + fx - w * 0.08, y + w * 0.1], [tx - w * 0.08, ty]);
    L([x + fx + w * 0.08, y + w * 0.1], [tx + w * 0.08, ty]);
    L([tx - w * 0.08, ty], [tx + w * 0.08, ty]);
  };
  const thumb = (out: number, len: number): void => {
    L([x - w * 0.5, y + w * 0.35], [x - w * 0.5 - out, y + w * 0.35 - len]);
    L([x - w * 0.5 - out, y + w * 0.35 - len], [x - w * 0.5 - out + w * 0.18, y + w * 0.35 - len - w * 0.05]);
    L([x - w * 0.5 - out + w * 0.18, y + w * 0.35 - len - w * 0.05], [x - w * 0.35, y + w * 0.1]);
  };
  const fist = (): void => {
    L([x - w * 0.5, y + w * 0.1], [x - w * 0.5, y - w * 0.35]);
    L([x + w * 0.5, y + w * 0.1], [x + w * 0.5, y - w * 0.35]);
    L([x - w * 0.5, y - w * 0.35], [x + w * 0.5, y - w * 0.35]);
    [-0.3, 0, 0.3].forEach(f => L([x + w * f, y - w * 0.35], [x + w * f, y - w * 0.05], { ...op, stroke: 1.5 }));
  };
  if (kind === 'pataka') {
    [-0.34, -0.11, 0.12, 0.35].forEach(f => finger(w * f, w * 1.2));
    thumb(w * 0.25, w * 0.3);
  } else if (kind === 'mushti') {
    fist();
  } else if (kind === 'suchi') {
    fist();
    finger(-w * 0.34, w * 1.1);
  } else if (kind === 'shikhara') {
    fist();
    L([x - w * 0.6, y - w * 0.3], [x - w * 0.6, y - w * 1.0]);
    L([x - w * 0.6, y - w * 1.0], [x - w * 0.3, y - w * 1.0]);
    L([x - w * 0.3, y - w * 1.0], [x - w * 0.3, y - w * 0.35]);
  } else if (kind === 'alapadma') {
    [-0.34, -0.11, 0.12, 0.35].forEach((f, i) => finger(w * f, w * 1.1, (i - 1.5) * 0.28));
    thumb(w * 0.4, w * 0.3);
  } else if (kind === 'trishula') {
    [-0.34, 0.12, 0.35].forEach(f => finger(w * f, w * 1.2));
    fist();
  } else {
    L([x - w * 0.5, y + w * 0.1], [x - w * 0.45, y - w * 0.8]);
    L([x + w * 0.4, y + w * 0.1], [x + w * 0.4, y - w * 0.8]);
    d.path([[x - w * 0.45, y - w * 0.8], [x - w * 0.1, y - w * 1.15], [x + w * 0.4, y - w * 0.8]], op);
  }
}

/** A row of `n` filled dots (beats) from x0 to x1 at height y, one after another. */
export function beats(d: Draw, x0: number, x1: number, y: number, n: number, o: Opts & { every?: number } = {}): Pt[] {
  const pts: Pt[] = Array.from({ length: n }, (_, i) => [n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1), y] as Pt);
  const every = o.every ?? 0.3;
  const t0 = o.at ?? d.t;
  pts.forEach((p, i) => d.circle(p, o.r ?? 7, { ...o, at: t0 + i * every, dur: 0.2, fill: o.role ?? 'ink', fillOpacity: 1 }));
  return pts;
}

export type BhangaKind = 'sama' | 'abha' | 'dvi' | 'tri' | 'ati';

/** The body's middle line drawn as a simple figure: head, a spine that bends, two legs. `h` = total height. */
export function bhanga(d: Draw, kind: BhangaKind, feet: Pt, h: number, o: Opts = {}): void {
  const [fx, fy] = feet;
  const u = h / 100;
  // offsets (x in units of u) of head, chest, waist, hip along the body, y fractions from the ground
  const shape: Record<BhangaKind, number[]> = {
    sama: [0, 0, 0, 0],
    abha: [3, 6, 2, 0],
    dvi: [-8, 4, 8, 0],
    tri: [-10, 6, -4, 6],
    ati: [-16, 4, 12, 8],
  };
  const [hx = 0, cx = 0, wx = 0, px = 0] = shape[kind];
  const op: Opts = { dur: 0.5, ...o };
  const head: Pt = [fx + hx * u, fy - 92 * u];
  const neck: Pt = [fx + hx * u * 0.8, fy - 80 * u];
  const chest: Pt = [fx + cx * u, fy - 68 * u];
  const waist: Pt = [fx + wx * u * 0.5, fy - 52 * u];
  const hip: Pt = [fx + px * u, fy - 44 * u];
  d.circle(head, 8 * u, op);
  d.path([neck, chest, waist, hip], { ...op, stroke: 3.5 });
  d.line([chest[0] - 16 * u, chest[1] + 3 * u], [chest[0] + 16 * u, chest[1] - 3 * u * (kind === 'tri' || kind === 'dvi' ? 1 : 0)], op);
  const lean = kind === 'sama' ? 0 : 3;
  d.line(hip, [fx - 7 * u, fy], op);
  d.line(hip, [fx + (7 + lean) * u, fy], op);
  d.line([fx - 20 * u, fy], [fx + 20 * u, fy], { ...op, role: 'grid', stroke: 1.5 });
  d.line([fx, fy - 100 * u], [fx, fy], { ...op, dash: true, role: 'accent', stroke: 1.5, at: (op.at ?? d.t) + 0.3 });
}
