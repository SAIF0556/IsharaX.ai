/**
 * Drawing helpers for Class 4 Maths (Maths Mela / गणित मेला), chapters 1 to 7: picture lessons and chapter games.
 * Pure TypeScript like the rest of the line-art kit: no React, no randomness, colours are roles. Some helpers are
 * copied from the Class 3 Maths kit under this file's own names, so the two books never share a file. Only the
 * Class 4 Maths chapters 1 to 7 use this file; the shared kit files are never changed.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Move, Pt, Role } from '@/lineart/scene';

export const bi = (en: string, hi: string): Bi => ({ en, hi });
export const same = (text: string | number): Bi => ({ en: String(text), hi: String(text) });

/** A quick check with the right answer put at `pos` among the wrong ones, so the index is never typed by hand. */
export function askAt(question: Bi, right: Bi, wrongs: readonly Bi[], pos: number, why: Bi): Check {
  const options = [...wrongs];
  const answer = pos % (wrongs.length + 1);
  options.splice(answer, 0, right);
  return { question, options, answer, why };
}

// ---------------------------------------------------------------------------------------------------
// Small shared drawings.

export interface BoxOpts {
  at?: number;
  hot?: boolean;
  size?: number;
  role?: Role;
  textRole?: Role;
  fill?: Role;
  fillOpacity?: number;
  dash?: boolean;
  hideAt?: number;
  stroke?: number;
  move?: Move;
}

/** A box with a word or number centred in it. A "hot" box is thick-edged and lightly filled (never colour alone). */
export function box(d: Draw, x: number, y: number, w: number, h: number, text: string | Bi, o: BoxOpts = {}): void {
  const at = o.at ?? d.t;
  d.rect([x, y], [x + w, y + h], {
    role: o.hot ? 'accent' : (o.role ?? 'ink'),
    stroke: o.stroke ?? (o.hot ? 3.5 : 1.5),
    fill: o.hot ? 'glow' : o.fill,
    fillOpacity: o.hot ? 0.35 : (o.fillOpacity ?? 0.5),
    dash: o.dash,
    at,
    dur: 0.3,
    hideAt: o.hideAt,
    move: o.move,
  });
  const size = o.size ?? 16;
  if ((typeof text === 'string' ? text : text.en) !== '') {
    d.text([x + w / 2, y + h / 2 + size * 0.35], text, { size, role: o.textRole ?? 'ink', at: at + 0.1, dur: 0.2, hideAt: o.hideAt, move: o.move });
  }
}

/** A straight arrow from a to b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  const stroke = o.stroke ?? 2;
  d.line(a, b, { ...o, role, stroke, at });
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const head = (da: number): Pt => [b[0] - 8 * Math.cos(ang + da), b[1] - 8 * Math.sin(ang + da)];
  d.path([head(0.45), b, head(-0.45)], { role, stroke, at: at + (o.dur ?? 0.5) - 0.1, dur: 0.15, hideAt: o.hideAt });
}

/** An ellipse as a closed path. */
export const ellipse = (c: Pt, rx: number, ry: number, n = 24): Pt[] => arc(c, rx, 0, 360, n, ry).slice(0, n);

/** An arc bowing upward (or downward with `below`) from a to b, with an arrow head and an optional label. */
export function hop(d: Draw, a: Pt, b: Pt, o: { at: number; label?: string | Bi; height?: number; role?: Role; below?: boolean; size?: number }): void {
  const h = (o.height ?? Math.min(30, Math.max(10, Math.abs(b[0] - a[0]) * 0.45))) * (o.below ? -1 : 1);
  const role = o.role ?? 'primary';
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] - h * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(pts, { role, stroke: 2.5, at: o.at, dur: 0.5 });
  const prev = pts[14] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 7 * Math.cos(ang + da), b[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: 2.5, at: o.at + 0.4, dur: 0.1 });
  if (o.label !== undefined) {
    const size = o.size ?? 13;
    d.text([(a[0] + b[0]) / 2, o.below ? a[1] - h + size + 4 : a[1] - h - 6], o.label, { size, role, at: o.at + 0.5, dur: 0.2 });
  }
}

/** A tick (right) or a cross (wrong) centred on `c`: a shape, so it never depends on colour. */
export function mark(d: Draw, c: Pt, ok: boolean, o: { at?: number; size?: number } = {}): void {
  const s = o.size ?? 9;
  const at = o.at ?? d.t;
  if (ok) {
    d.path([[c[0] - s, c[1]], [c[0] - s * 0.3, c[1] + s * 0.7], [c[0] + s, c[1] - s * 0.8]], { role: 'primary', stroke: 3.5, at, dur: 0.3 });
  } else {
    d.line([c[0] - s * 0.8, c[1] - s * 0.8], [c[0] + s * 0.8, c[1] + s * 0.8], { role: 'accent', stroke: 3.5, at, dur: 0.15 });
    d.line([c[0] + s * 0.8, c[1] - s * 0.8], [c[0] - s * 0.8, c[1] + s * 0.8], { role: 'accent', stroke: 3.5, at: at + 0.15, dur: 0.15 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Solids in a simple slanted view (chapter 1). Boxes: (x, y) is the bottom-left corner of the front face.
// Round solids, prisms and pyramids: (cx, y) is the centre of the bottom face.

export interface SolidOpts {
  at?: number;
  dur?: number;
  role?: Role;
  stroke?: number;
  /** Fill role for the faces (default tint). */
  fill?: Role;
  /** Show the hidden back edges, dashed. */
  hidden?: boolean;
  hideAt?: number;
  move?: Move;
  dash?: boolean;
}

/** How far the back face sits from the front face, per unit of depth. */
export const DEPTH: Pt = [0.5, -0.4];
/** Round solids show their bottom and top faces this flat (height / width). */
export const ROUND_RY = 0.32;
/** Prisms and pyramids show their bottom and top faces a little rounder, so the base shape reads. */
export const BASE_RY = 0.5;

export interface BoxCorners {
  front: [Pt, Pt, Pt, Pt];
  top: [Pt, Pt, Pt, Pt];
  side: [Pt, Pt, Pt, Pt];
  /** The hidden back face: bottom-left, bottom-right, top-right, top-left. */
  back: [Pt, Pt, Pt, Pt];
  topCentre: Pt;
}

/** The corners of a box whose front face has its bottom-left corner at (x, y); no drawing. */
export function boxCorners(x: number, y: number, w: number, h: number, dep: number): BoxCorners {
  const ox = dep * DEPTH[0];
  const oy = dep * DEPTH[1];
  const fl: Pt = [x, y];
  const fr: Pt = [x + w, y];
  const tl: Pt = [x, y - h];
  const tr: Pt = [x + w, y - h];
  const btl: Pt = [x + ox, y - h + oy];
  const btr: Pt = [x + w + ox, y - h + oy];
  const bbr: Pt = [x + w + ox, y + oy];
  const bbl: Pt = [x + ox, y + oy];
  return {
    front: [tl, tr, fr, fl],
    top: [btl, btr, tr, tl],
    side: [tr, btr, bbr, fr],
    back: [bbl, bbr, btr, btl],
    topCentre: [x + w / 2 + ox / 2, y - h + oy / 2],
  };
}

const solidBase = (d: Draw, o: SolidOpts) =>
  ({ role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at: o.at ?? d.t, dur: o.dur ?? 0.5, hideAt: o.hideAt, move: o.move, dash: o.dash }) as const;

export function cuboid(d: Draw, x: number, y: number, w: number, h: number, dep: number, o: SolidOpts = {}): BoxCorners {
  const b = boxCorners(x, y, w, h, dep);
  const [tl, , fr, fl] = b.front;
  const [bbl, bbr, btr, btl] = b.back;
  const base = solidBase(d, o);
  const fill = o.fill ?? 'tint';
  // an opaque underlay, so a solid drawn later in front hides what is behind it
  d.poly([fl, tl, btl, btr, bbr, fr], { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.poly(b.front, { ...base, fill, fillOpacity: 0.25 });
  d.poly(b.top, { ...base, fill, fillOpacity: 0.5 });
  d.poly(b.side, { ...base, fill, fillOpacity: 0.75 });
  if (o.hidden) {
    d.path([bbl, bbr], { ...base, stroke: 1.5, dash: true });
    d.path([bbl, btl], { ...base, stroke: 1.5, dash: true });
    d.path([bbl, fl], { ...base, stroke: 1.5, dash: true });
  }
  return b;
}

export const cube = (d: Draw, x: number, y: number, s: number, o: SolidOpts = {}): BoxCorners => cuboid(d, x, y, s, s, s, o);

/** A cuboid whose bottom face is centred on `c` (to stand it on top of another solid). */
export const cuboidOn = (d: Draw, c: Pt, w: number, h: number, dep: number, o: SolidOpts = {}): BoxCorners =>
  cuboid(d, c[0] - w / 2 - (dep * DEPTH[0]) / 2, c[1] - (dep * DEPTH[1]) / 2, w, h, dep, o);

/** The 12 edges (9 seen, 3 hidden) and 8 corners (7 seen, 1 hidden) of a drawn box. */
export function boxParts(b: BoxCorners): { edges: Array<[Pt, Pt]>; hiddenEdges: Array<[Pt, Pt]>; corners: Pt[]; hiddenCorner: Pt } {
  const [tl, tr, fr, fl] = b.front;
  const [bbl, bbr, btr, btl] = b.back;
  return {
    edges: [
      [tl, tr],
      [tr, fr],
      [fr, fl],
      [fl, tl],
      [tl, btl],
      [btl, btr],
      [btr, tr],
      [btr, bbr],
      [bbr, fr],
    ],
    hiddenEdges: [
      [bbl, bbr],
      [bbl, btl],
      [bbl, fl],
    ],
    corners: [tl, tr, fr, fl, btl, btr, bbr],
    hiddenCorner: bbl,
  };
}

/** A cylinder standing on its round face. */
export function cylinder(d: Draw, cx: number, y: number, rx: number, h: number, o: SolidOpts = {}): { topCentre: Pt } {
  const ry = rx * ROUND_RY;
  const base = solidBase(d, o);
  const top: Pt = [cx, y - h];
  const bottomFront = arc([cx, y], rx, 0, 180, 14, ry);
  const topFront = arc(top, rx, 0, 180, 14, ry);
  const body: Pt[] = [[cx + rx, y - h], ...bottomFront, [cx - rx, y - h], ...topFront.slice().reverse()];
  d.poly([...body, ...arc(top, rx, 180, 360, 14, ry)], { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.poly(body, { ...base, noStroke: true, fill: o.fill ?? 'tint', fillOpacity: 0.45 });
  d.line([cx - rx, y - h], [cx - rx, y], base);
  d.line([cx + rx, y - h], [cx + rx, y], base);
  d.path(bottomFront, base);
  if (o.hidden) {
    d.path(arc([cx, y], rx, 180, 360, 14, ry), { ...base, stroke: 1.5, dash: true });
  }
  d.poly(ellipse(top, rx, ry), { ...base, fill: o.fill ?? 'tint', fillOpacity: 0.2 });
  return { topCentre: top };
}

/** A cone standing on its round face. */
export function cone(d: Draw, cx: number, y: number, rx: number, h: number, o: SolidOpts = {}): { apex: Pt } {
  const ry = rx * ROUND_RY;
  const base = solidBase(d, o);
  const apex: Pt = [cx, y - h];
  const front = arc([cx, y], rx, 0, 180, 14, ry);
  d.poly([apex, ...front], { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.poly([apex, ...front], { ...base, noStroke: true, fill: o.fill ?? 'tint', fillOpacity: 0.45 });
  d.path([[cx - rx, y], apex, [cx + rx, y]], base);
  d.path(front, base);
  d.path(arc([cx, y], rx, 180, 360, 14, ry), { ...base, stroke: 1.5, dash: true });
  return { apex };
}

/** A ball: a circle with a line round its middle. */
export function sphere(d: Draw, c: Pt, r: number, o: SolidOpts = {}): void {
  const base = solidBase(d, o);
  d.circle(c, r, { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.circle(c, r, { ...base, fill: o.fill ?? 'tint', fillOpacity: 0.45 });
  d.path(arc(c, r, 0, 180, 14, r * 0.3), { ...base, stroke: 1.5 });
  d.path(arc(c, r, 180, 360, 14, r * 0.3), { ...base, stroke: 1.2, dash: true });
}

/** The corners of an upright n-sided base around (cx, y), seen from a little above (front corners lower). */
export function baseCorners(n: number, cx: number, y: number, r: number, turn = 0): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = ((turn + (360 * i) / n + 90) * Math.PI) / 180;
    return [cx + r * Math.cos(a), y + r * BASE_RY * Math.sin(a)] as Pt;
  });
}

const frontOf = (p: Pt, y: number): boolean => p[1] >= y - 0.01;

/** The outer outline of a set of points (gift wrapping), to fill a solid's shape. */
function hull(pts: readonly Pt[]): Pt[] {
  const sorted = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: Pt[] = [];
  for (const p of sorted) {
    while (lower.length >= 2 && cross(lower[lower.length - 2] as Pt, lower[lower.length - 1] as Pt, p) <= 0) lower.pop();
    lower.push(p);
  }
  const upper: Pt[] = [];
  for (const p of [...sorted].reverse()) {
    while (upper.length >= 2 && cross(upper[upper.length - 2] as Pt, upper[upper.length - 1] as Pt, p) <= 0) upper.pop();
    upper.push(p);
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}

/** Which base corners show an upright edge: the front ones and the far left and right ones. */
function seenCorners(c: readonly Pt[], y: number): boolean[] {
  const xs = c.map(p => p[0]);
  const lo = Math.min(...xs);
  const hi = Math.max(...xs);
  return c.map(p => frontOf(p, y) || Math.abs(p[0] - lo) < 0.5 || Math.abs(p[0] - hi) < 0.5);
}

/** An upright prism on an n-sided base (n = 3 triangular, 4 square, 6 hexagonal). Returns its corners. */
export function prism(d: Draw, n: number, cx: number, y: number, r: number, h: number, o: SolidOpts & { turn?: number } = {}): { bottom: Pt[]; top: Pt[] } {
  const base = solidBase(d, o);
  const bottom = baseCorners(n, cx, y, r, o.turn ?? 0);
  const top = bottom.map(([x, yy]) => [x, yy - h] as Pt);
  d.poly(hull([...bottom, ...top]), { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.poly(hull([...bottom, ...top]), { ...base, noStroke: true, fill: o.fill ?? 'tint', fillOpacity: 0.4 });
  const seen = seenCorners(bottom, y);
  bottom.forEach((p, i) => {
    const q = bottom[(i + 1) % n] as Pt;
    const front = (p[1] + q[1]) / 2 > y + 0.01;
    if (front) d.line(p, q, base);
    else if (o.hidden !== false) d.line(p, q, { ...base, stroke: 1.5, dash: true });
    if (seen[i]) d.line(p, top[i] as Pt, base);
    else if (o.hidden !== false) d.line(p, top[i] as Pt, { ...base, stroke: 1.5, dash: true });
  });
  d.poly(top, { ...base, fill: o.fill ?? 'tint', fillOpacity: 0.25 });
  return { bottom, top };
}

/** An upright pyramid on an n-sided base (n = 3 triangular, 4 square, 5 pentagonal). */
export function pyramid(d: Draw, n: number, cx: number, y: number, r: number, h: number, o: SolidOpts & { turn?: number } = {}): { bottom: Pt[]; apex: Pt } {
  const base = solidBase(d, o);
  const bottom = baseCorners(n, cx, y, r, o.turn ?? 0);
  const apex: Pt = [cx, y - h];
  d.poly(hull([...bottom, apex]), { ...base, noStroke: true, fill: 'tint', fillOpacity: 1 });
  d.poly(hull([...bottom, apex]), { ...base, noStroke: true, fill: o.fill ?? 'tint', fillOpacity: 0.4 });
  const seen = seenCorners(bottom, y);
  bottom.forEach((p, i) => {
    const q = bottom[(i + 1) % n] as Pt;
    const front = (p[1] + q[1]) / 2 > y + 0.01;
    if (front) d.line(p, q, base);
    else if (o.hidden !== false) d.line(p, q, { ...base, stroke: 1.5, dash: true });
    if (seen[i]) d.line(p, apex, base);
    else if (o.hidden !== false) d.line(p, apex, { ...base, stroke: 1.5, dash: true });
  });
  return { bottom, apex };
}

/** Faces, corners and edges of a prism and a pyramid on an n-sided base. */
export const prismCounts = (n: number) => ({ faces: n + 2, corners: 2 * n, edges: 3 * n });
export const pyramidCounts = (n: number) => ({ faces: n + 1, corners: n + 1, edges: 2 * n });

// ---------------------------------------------------------------------------------------------------
// A die face (chapter 1).

/** Pip positions of a die face (unit square, 0..1). */
export function pips(n: number): Pt[] {
  const c = 0.5;
  const lo = 0.25;
  const hi = 0.75;
  const table: Record<number, Pt[]> = {
    1: [[c, c]],
    2: [[lo, lo], [hi, hi]],
    3: [[lo, lo], [c, c], [hi, hi]],
    4: [[lo, lo], [hi, lo], [lo, hi], [hi, hi]],
    5: [[lo, lo], [hi, lo], [c, c], [lo, hi], [hi, hi]],
    6: [[lo, lo], [hi, lo], [lo, c], [hi, c], [lo, hi], [hi, hi]],
  };
  return table[n] ?? [];
}

/** Puts `n` pips on a face given by its corners (top-left, top-right, bottom-right, bottom-left). */
export function pipsOn(d: Draw, face: readonly [Pt, Pt, Pt, Pt], n: number, o: { at?: number; r?: number; role?: Role } = {}): void {
  const [a, b, , dd] = face;
  pips(n).forEach(([u, v]) => {
    const p: Pt = [a[0] + u * (b[0] - a[0]) + v * (dd[0] - a[0]), a[1] + u * (b[1] - a[1]) + v * (dd[1] - a[1])];
    d.circle(p, o.r ?? 3, { role: o.role ?? 'ink', fill: o.role ?? 'ink', fillOpacity: 1, stroke: 1, at: o.at ?? d.t, dur: 0.2 });
  });
}

/** A flat die face (a square) with its pips. */
export function dieFace(d: Draw, x: number, y: number, s: number, n: number, o: { at?: number; hot?: boolean } = {}): void {
  const at = o.at ?? d.t;
  d.rect([x, y], [x + s, y + s], { role: o.hot ? 'accent' : 'ink', stroke: o.hot ? 3.5 : 2, fill: o.hot ? 'glow' : 'tint', fillOpacity: 0.35, at, dur: 0.3 });
  pipsOn(d, [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], n, { at: at + 0.2, r: Math.max(2, s * 0.08) });
}

// ---------------------------------------------------------------------------------------------------
// Matchsticks (chapter 1): a line with a round head at `a`.

export function matchstick(d: Draw, a: Pt, b: Pt, o: { at?: number; role?: Role; hideAt?: number; move?: Move } = {}): void {
  const at = o.at ?? d.t;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const head: Pt = [a[0] + 4 * Math.cos(ang), a[1] + 4 * Math.sin(ang)];
  const tail: Pt = [b[0] - 3 * Math.cos(ang), b[1] - 3 * Math.sin(ang)];
  d.line(head, tail, { role: o.role ?? 'ink', stroke: 3, at, dur: 0.25, hideAt: o.hideAt, move: o.move });
  d.circle(head, 3.6, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at, dur: 0.2, hideAt: o.hideAt, move: o.move });
}
