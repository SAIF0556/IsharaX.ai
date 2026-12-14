/**
 * Drawing helpers for Class 6 Science chapter 4 (चुंबकों को जानें): bar magnets with marked poles, iron
 * filings, a magnetic compass with a turning needle, small iron things (nails, pins, clips). Used by the
 * chapter's picture lessons (`lineart/lessons/science/ch4.ts`) and its games' quiz pictures.
 * Pure geometry, deterministic, roles not colours: a pole is always marked by its letter as well as a fill.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { rotatePoint } from '@/lineart/geometry';
import type { Bi, Move, Pt, Role } from '@/lineart/scene';

export interface MagnetOpts {
  at?: number;
  dur?: number;
  /** Turns the magnet about its centre, degrees clockwise. */
  angle?: number;
  move?: Move;
  hideAt?: number;
  dash?: boolean;
  /** Which end is the north pole (default right). */
  north?: 'left' | 'right';
  /** Leave out the N and S letters (an unmarked magnet or an iron bar). */
  plain?: boolean;
  role?: Role;
}

const opts = (d: Draw, o: MagnetOpts): Opts => ({ at: o.at ?? d.t, dur: o.dur ?? 0.4, move: o.move, hideAt: o.hideAt, dash: o.dash, role: o.role });

/** A bar magnet centred on `c`: the north half is shaded and marked N, the south half marked S. */
export function barMagnet(d: Draw, c: Pt, len: number, h: number, o: MagnetOpts = {}): void {
  const a = o.angle ?? 0;
  const r = (x: number, y: number): Pt => rotatePoint([c[0] + x, c[1] + y], c, a);
  const base = opts(d, o);
  const hl = len / 2;
  const hh = h / 2;
  const nSign = o.north === 'left' ? -1 : 1;
  if (o.plain) {
    d.poly([r(-hl, -hh), r(hl, -hh), r(hl, hh), r(-hl, hh)], { ...base, stroke: 2.5 });
    return;
  }
  d.poly([r(0, -hh), r(nSign * hl, -hh), r(nSign * hl, hh), r(0, hh)], { ...base, stroke: 2.5, fill: 'accent', fillOpacity: 0.35 });
  d.poly([r(0, -hh), r(-nSign * hl, -hh), r(-nSign * hl, hh), r(0, hh)], { ...base, stroke: 2.5 });
  const size = Math.max(12, Math.min(16, h * 0.62));
  d.text(r(nSign * hl * 0.5, size * 0.36), 'N', { ...base, size, dur: 0.3 });
  d.text(r(-nSign * hl * 0.5, size * 0.36), 'S', { ...base, size, dur: 0.3 });
}

/** A plain iron bar (no poles), drawn hatched so it never reads as a magnet. */
export function ironBar(d: Draw, c: Pt, len: number, h: number, o: MagnetOpts = {}): void {
  barMagnet(d, c, len, h, { ...o, plain: true });
  const base = opts(d, o);
  for (let x = -len / 2 + 8; x < len / 2 - 4; x += 10) {
    const p = rotatePoint([c[0] + x, c[1] + h / 2], c, o.angle ?? 0);
    const q = rotatePoint([c[0] + x + 6, c[1] - h / 2], c, o.angle ?? 0);
    d.line(p, q, { ...base, role: 'grid', stroke: 1.2 });
  }
}

/** A fixed pseudo-random number in 0..1 (pictures must look the same every time). */
export function jitter(i: number): number {
  const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
}

/** `n` short iron-filing strokes scattered in an ellipse around `c` (radii rx, ry). */
export function filings(d: Draw, c: Pt, rx: number, ry: number, n: number, o: MagnetOpts & { seed?: number } = {}): void {
  const base = opts(d, o);
  const seed = o.seed ?? 1;
  for (let i = 0; i < n; i++) {
    const ang = jitter(seed * 101 + i) * Math.PI * 2;
    const rad = Math.sqrt(jitter(seed * 37 + i * 3));
    const x = c[0] + Math.cos(ang) * rx * rad;
    const y = c[1] + Math.sin(ang) * ry * rad;
    const t = jitter(seed * 7 + i * 5) * Math.PI;
    d.line([x - 2.5 * Math.cos(t), y - 2.5 * Math.sin(t)], [x + 2.5 * Math.cos(t), y + 2.5 * Math.sin(t)], { ...base, stroke: 1.5, dur: 0.2 });
  }
}

/** A compass dial (a ring with N E S W) centred on `c`. Letters are Western as in the book. */
export function compassDial(d: Draw, c: Pt, r: number, o: MagnetOpts & { letters?: boolean } = {}): void {
  const base = opts(d, o);
  d.circle(c, r, { ...base, stroke: 2.5 });
  d.circle(c, r - 4, { ...base, role: 'grid', stroke: 1 });
  const a = o.angle ?? 0;
  for (let k = 0; k < 8; k++) {
    const p = rotatePoint([c[0], c[1] - r + 4], c, a + k * 45);
    const q = rotatePoint([c[0], c[1] - r + (k % 2 ? 8 : 11)], c, a + k * 45);
    d.line(p, q, { ...base, stroke: 1.5 });
  }
  if (o.letters !== false) {
    (['N', 'E', 'S', 'W'] as const).forEach((l, k) => {
      const p = rotatePoint([c[0], c[1] - r - 9], c, a + k * 90);
      d.text([p[0], p[1] + 5], l, { ...base, size: 13 });
    });
  }
}

/**
 * A compass needle on its pin at `c`, pointing at `deg` (0 = up, clockwise). Its north end is shaded and
 * marked by a ring at its tip. `turn` swings it by that many degrees during `move`-time [turnAt, turnAt + 1].
 */
export function needle(d: Draw, c: Pt, len: number, deg: number, o: MagnetOpts & { turn?: number; turnAt?: number } = {}): void {
  const base = opts(d, o);
  const r = (x: number, y: number): Pt => rotatePoint([c[0] + x, c[1] + y], c, deg);
  const w = Math.max(4, len * 0.16);
  const move: Move | undefined = o.turn ? { at: o.turnAt ?? (base.at ?? 0) + 0.8, dur: 1, rotate: { c, deg: o.turn } } : o.move;
  d.poly([r(0, -len), r(w, 0), r(-w, 0)], { ...base, move, stroke: 2, fill: 'accent', fillOpacity: 0.85 });
  d.poly([r(0, len), r(w, 0), r(-w, 0)], { ...base, move, stroke: 2 });
  d.circle(c, 2.5, { ...base, fill: 'ink', fillOpacity: 1, stroke: 1 });
}

/** A whole compass: dial plus needle. */
export function compass(d: Draw, c: Pt, r: number, deg = 0, o: MagnetOpts & { turn?: number; turnAt?: number; letters?: boolean } = {}): void {
  compassDial(d, c, r, { ...o, angle: 0 });
  needle(d, c, r - 9, deg, o);
}

/** An iron nail from `a` (head) to `b` (point). */
export function nail(d: Draw, a: Pt, b: Pt, o: MagnetOpts = {}): void {
  const base = opts(d, o);
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const nx = (-(b[1] - a[1]) / len) * 5;
  const ny = ((b[0] - a[0]) / len) * 5;
  d.line([a[0] - nx, a[1] - ny], [a[0] + nx, a[1] + ny], { ...base, stroke: 3 });
  d.line(a, b, { ...base, stroke: 2.5 });
}

/** A small steel paper clip centred on `c`, about 18 units long. */
export function clip(d: Draw, c: Pt, o: MagnetOpts = {}): void {
  const [x, y] = c;
  d.path([[x - 9, y + 3], [x + 7, y + 3], [x + 9, y], [x + 7, y - 3], [x - 7, y - 3], [x - 8, y - 1], [x - 7, y + 1], [x + 4, y + 1]], { ...opts(d, o), stroke: 1.8 });
}

/** A text label in both languages. */
export function label(d: Draw, p: Pt, text: Bi | string, o: MagnetOpts & { size?: number; anchor?: 'start' | 'middle' | 'end' } = {}): void {
  d.text(p, text, { ...opts(d, o), dur: 0.3, size: o.size ?? 14, anchor: o.anchor });
}

/** An arrow from a to b with a small head (a push, a pull, a direction). */
export function arrow(d: Draw, a: Pt, b: Pt, o: MagnetOpts & { stroke?: number; head?: number } = {}): void {
  const base = opts(d, o);
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const hd = o.head ?? 8;
  d.line(a, b, { ...base, stroke: o.stroke ?? 2.5 });
  d.path([[b[0] - hd * Math.cos(ang - 0.45), b[1] - hd * Math.sin(ang - 0.45)], b, [b[0] - hd * Math.cos(ang + 0.45), b[1] - hd * Math.sin(ang + 0.45)]], { ...base, stroke: o.stroke ?? 2.5 });
}
