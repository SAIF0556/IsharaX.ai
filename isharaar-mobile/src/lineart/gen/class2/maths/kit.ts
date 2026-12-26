/**
 * Drawing helpers for Class 2 Maths (Joyful Mathematics) picture lessons and quiz pictures: tens and ones
 * (ten strips, unit blocks, trays of ten, garlands of ten), counters, a number strip, a clock face, coins and
 * notes with their value written on them, a pan balance, simple solid shapes and a hand span.
 *
 * Pure geometry on a `Draw`: no React, no randomness. Colours are roles, and a value is always written or
 * counted, never shown by colour alone.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arcPoints, rotatePoint } from '@/lineart/geometry';
import type { Check } from '@/lineart/lessons/types';
import { both, type Bi, type Pt, type Role } from '@/lineart/scene';

export interface At {
  at?: number;
  every?: number;
  role?: Role;
}

/** Points of `n` things in rows of `perRow`, `gap` apart, the group centred on (cx, cy). */
export function gridPts(n: number, perRow: number, cx: number, cy: number, gap: number): Pt[] {
  const rows = Math.ceil(n / perRow);
  const cols = Math.min(n, perRow);
  const x0 = cx - ((cols - 1) * gap) / 2;
  const y0 = cy - ((rows - 1) * gap) / 2;
  return Array.from({ length: n }, (_, i) => [x0 + (i % perRow) * gap, y0 + Math.floor(i / perRow) * gap] as Pt);
}

/** Filled round counters that pop in one after another (`every` seconds apart). Returns the time after the last. */
export function counters(d: Draw, pts: readonly Pt[], o: At & { r?: number; fill?: Role; hollow?: boolean } = {}): number {
  const t0 = o.at ?? d.t;
  const every = o.every ?? 0.05;
  const role = o.role ?? 'ink';
  pts.forEach((p, i) =>
    d.circle(p, o.r ?? 5, {
      role,
      fill: o.hollow ? undefined : (o.fill ?? role),
      fillOpacity: o.hollow ? undefined : 0.85,
      stroke: 1.5,
      at: t0 + i * every,
      dur: 0.2,
    }),
  );
  return t0 + pts.length * every + 0.2;
}

/** A ten strip: 10 square cells in a row (or a column), cell size `s`, top-left corner (x, y). */
export function tenStrip(d: Draw, x: number, y: number, s: number, o: At & { vertical?: boolean; fill?: Role; dash?: boolean; cells?: number } = {}): void {
  const n = o.cells ?? 10;
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  const w = o.vertical ? s : s * n;
  const h = o.vertical ? s * n : s;
  d.rect([x, y], [x + w, y + h], { role, stroke: 2, fill: o.fill ?? 'primary', fillOpacity: 0.25, dash: o.dash, at, dur: 0.3 });
  for (let i = 1; i < n; i++) {
    const a: Pt = o.vertical ? [x, y + i * s] : [x + i * s, y];
    const b: Pt = o.vertical ? [x + s, y + i * s] : [x + i * s, y + s];
    d.line(a, b, { role, stroke: 1, at: at + 0.15, dur: 0.15 });
  }
}

/** One unit block (a single cell). */
export function unitBlock(d: Draw, x: number, y: number, s: number, o: At & { fill?: Role } = {}): void {
  d.rect([x, y], [x + s, y + s], { role: o.role ?? 'ink', stroke: 2, fill: o.fill ?? 'accent', fillOpacity: 0.35, at: o.at ?? d.t, dur: 0.2 });
}

/**
 * Tens and ones in blocks: `tens` upright ten strips then `ones` single blocks in a column, standing on `base`
 * (scene y), starting at x0. Strips come one after another, then the blocks. Returns the right edge and end time.
 */
export function tensOnes(d: Draw, tens: number, ones: number, x0: number, base: number, s: number, o: At = {}): { right: number; end: number } {
  const t0 = o.at ?? d.t;
  const every = o.every ?? 0.3;
  let x = x0;
  for (let i = 0; i < tens; i++) {
    tenStrip(d, x, base - 10 * s, s, { vertical: true, at: t0 + i * every });
    x += s + 4;
  }
  x += 6;
  for (let j = 0; j < ones; j++) {
    unitBlock(d, x + (j % 2) * (s + 3), base - (Math.floor(j / 2) + 1) * s - Math.floor(j / 2) * 2, s, { at: t0 + tens * every + j * 0.15 });
  }
  const right = ones > 0 ? x + (ones > 1 ? 2 * s + 3 : s) : x - 10;
  return { right, end: t0 + tens * every + ones * 0.15 + 0.3 };
}

/** A tray holding 10 round fruits (2 rows of 5): `w` wide, centred on (cx, cy). */
export function tray(d: Draw, cx: number, cy: number, w: number, o: At & { filled?: number } = {}): void {
  const at = o.at ?? d.t;
  const h = w * 0.46;
  d.rect([cx - w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], { role: 'ink', stroke: 2, at, dur: 0.3 });
  const gap = w / 5.4;
  const r = gap * 0.38;
  const pts = gridPts(o.filled ?? 10, 5, cx, cy, gap).map(([x, y], i) => [x, y + (Math.floor(i / 5) === 0 ? -h * 0.02 : h * 0.02)] as Pt);
  counters(d, pts, { at: at + 0.2, every: 0.03, r, role: 'accent' });
}

/** A garland: 10 small flowers on a string, from a to b (as the book's garland of ten flowers). */
export function garland(d: Draw, a: Pt, b: Pt, o: At & { flowers?: number } = {}): void {
  const at = o.at ?? d.t;
  const n = o.flowers ?? 10;
  const sag = 10;
  const p = (t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + sag * Math.sin(Math.PI * t)];
  d.path(Array.from({ length: 13 }, (_, i) => p(i / 12)), { role: 'ink', stroke: 1.5, at, dur: 0.3 });
  for (let i = 0; i < n; i++) {
    flower(d, p((i + 0.5) / n), Math.min(6, Math.abs(b[0] - a[0]) / (n * 2.2)), { at: at + 0.2 + i * 0.03 });
  }
}

/** A small flower: a ring of five petals round a centre. */
export function flower(d: Draw, c: Pt, r: number, o: At = {}): void {
  const at = o.at ?? d.t;
  for (let k = 0; k < 5; k++) {
    const a = (k * 2 * Math.PI) / 5 - Math.PI / 2;
    d.circle([c[0] + r * 0.75 * Math.cos(a), c[1] + r * 0.75 * Math.sin(a)], r * 0.45, { role: o.role ?? 'accent', stroke: 1.2, at, dur: 0.15 });
  }
  d.circle(c, r * 0.3, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, at, dur: 0.15 });
}

/** A number strip: boxes numbered `from`..`to` in a row, each `w` wide, top-left (x, y). Returns the centre of each box. */
export function numberStrip(d: Draw, from: number, to: number, x: number, y: number, w: number, o: At & { size?: number } = {}): (v: number) => Pt {
  const at = o.at ?? d.t;
  const size = o.size ?? Math.max(12, Math.min(14, w * 0.6));
  for (let v = from; v <= to; v++) {
    const i = v - from;
    d.rect([x + i * w, y], [x + (i + 1) * w, y + w], { role: 'grid', stroke: 1.5, at: at + i * 0.02, dur: 0.2 });
    d.text([x + i * w + w / 2, y + w / 2 + size * 0.36], String(v), { size, at: at + 0.1 + i * 0.02, dur: 0.2 });
  }
  return v => [x + (v - from) * w + w / 2, y + w / 2];
}

/** A hop arc over a number strip or line, from point a to point b (above when `up`), with an arrow head. */
export function hop(d: Draw, a: Pt, b: Pt, o: Opts & { up?: boolean; height?: number; label?: string | Bi } = {}): void {
  const up = o.up ?? true;
  const h = (o.height ?? Math.min(26, Math.max(10, Math.abs(b[0] - a[0]) * 0.5))) * (up ? -1 : 1);
  const at = o.at ?? d.t;
  const role = o.role ?? 'primary';
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + h * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(pts, { role, stroke: 2.5, at, dur: o.dur ?? 0.4 });
  const tip = b;
  const prev = pts[14] ?? a;
  const ang = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);
  const head = (da: number): Pt => [tip[0] - 7 * Math.cos(ang + da), tip[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), tip, head(-0.5)], { role, stroke: 2.5, at: at + (o.dur ?? 0.4) - 0.05, dur: 0.1 });
  if (o.label !== undefined) {
    d.text([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + h + (up ? -5 : 15)], o.label, { size: o.size ?? 13, role, at: at + (o.dur ?? 0.4), dur: 0.2 });
  }
}

/**
 * A clock face: 12 numbers, a long minute hand and a short, thick hour hand. `hour` may be fractional
 * (3.5 is half past three); `minute` sets the minute hand (default: whole hours, so it points at 12).
 */
export function clock(d: Draw, c: Pt, r: number, hour: number, o: At & { minute?: number; numbers?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const minute = o.minute ?? 0;
  d.circle(c, r, { role: 'ink', stroke: 3, at, dur: 0.4 });
  if (o.numbers ?? true) {
    const size = Math.max(12, Math.min(14, r * 0.26));
    for (let k = 1; k <= 12; k++) {
      const a = (k * Math.PI) / 6;
      d.text([c[0] + r * 0.78 * Math.sin(a), c[1] - r * 0.78 * Math.cos(a) + size * 0.36], String(k), { size, at: at + 0.2, dur: 0.2 });
    }
  }
  const handAt = at + 0.5;
  const h = ((hour % 12) + minute / 60) * (Math.PI / 6);
  const m = (minute / 60) * 2 * Math.PI;
  d.line(c, [c[0] + r * 0.62 * Math.sin(m), c[1] - r * 0.62 * Math.cos(m)], { role: 'ink', stroke: 2.5, at: handAt, dur: 0.3 });
  d.line(c, [c[0] + r * 0.42 * Math.sin(h), c[1] - r * 0.42 * Math.cos(h)], { role: o.role ?? 'accent', stroke: 5, at: handAt + 0.3, dur: 0.3 });
  d.circle(c, 3, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, at: handAt, dur: 0.1 });
}

/** A coin with its value written on it ("₹5", "50 p"). */
export function coin(d: Draw, c: Pt, r: number, label: string, o: At = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.25, at, dur: 0.25 });
  d.circle(c, r * 0.8, { role: 'accent', stroke: 1, at, dur: 0.25 });
  d.text([c[0], c[1] + Math.min(14, r * 0.7) * 0.36], label, { size: Math.max(12, Math.min(14, r * 0.7)), at: at + 0.1, dur: 0.2 });
}

/** A note: a rectangle with a border and its value written in the middle. Centred on c. */
export function note(d: Draw, c: Pt, w: number, label: string, o: At = {}): void {
  const at = o.at ?? d.t;
  const h = w * 0.48;
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at, dur: 0.3 });
  d.rect([c[0] - w / 2 + 4, c[1] - h / 2 + 4], [c[0] + w / 2 - 4, c[1] + h / 2 - 4], { role: 'primary', stroke: 1, at, dur: 0.3 });
  d.text([c[0], c[1] + 5], label, { size: Math.max(12, Math.min(16, w * 0.24)), at: at + 0.15, dur: 0.2 });
}

/**
 * A pan balance: a stand at x = cx on the ground y = base, a beam `half` long each side tilted `tilt`
 * degrees (positive: the right pan goes down). Returns the two pan centres (where things sit).
 */
export function balance(d: Draw, cx: number, base: number, half: number, tilt: number, o: At = {}): { left: Pt; right: Pt } {
  const at = o.at ?? d.t;
  const top: Pt = [cx, base - 100];
  d.line([cx - 30, base], [cx + 30, base], { role: 'ink', stroke: 3, at, dur: 0.2 });
  d.line([cx, base], top, { role: 'ink', stroke: 3, at, dur: 0.3 });
  const l = rotatePoint([cx - half, top[1]], top, tilt);
  const r = rotatePoint([cx + half, top[1]], top, tilt);
  d.line(l, r, { role: 'ink', stroke: 3, at: at + 0.2, dur: 0.3 });
  const pan = (p: Pt): Pt => {
    const y = p[1] + 34;
    d.line(p, [p[0] - 24, y], { role: 'ink', stroke: 1.5, at: at + 0.4, dur: 0.2 });
    d.line(p, [p[0] + 24, y], { role: 'ink', stroke: 1.5, at: at + 0.4, dur: 0.2 });
    d.path(arcPoints([p[0], y], 26, 180, 360, 12).map(([x, yy]) => [x, y + (yy - y) * 0.35] as Pt), { role: 'ink', stroke: 2.5, at: at + 0.5, dur: 0.2 });
    d.line([p[0] - 26, y], [p[0] + 26, y], { role: 'ink', stroke: 2.5, at: at + 0.5, dur: 0.2 });
    return [p[0], y - 2];
  };
  return { left: pan(l), right: pan(r) };
}

/** A number card: a rounded box with `text` in it, centred on c, `w` wide. */
export function card(d: Draw, c: Pt, w: number, text: string | Bi, o: At & { h?: number; size?: number; dash?: boolean; move?: Opts['move'] } = {}): void {
  const at = o.at ?? d.t;
  const h = o.h ?? 34;
  const size = o.size ?? 20;
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { role: o.role ?? 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, dash: o.dash, at, dur: 0.25, move: o.move });
  d.text([c[0], c[1] + size * 0.36], text, { size, at: at + 0.1, dur: 0.2, move: o.move });
}

/** Tens and ones written in a two-column table (T | O, in Hindi द | इ), top-left (x, y), each cell `s` wide. `null` leaves a cell empty. */
export function toTable(d: Draw, x: number, y: number, s: number, tens: number | string | null, ones: number | string | null, o: At = {}): void {
  const at = o.at ?? d.t;
  const h = s * 0.7;
  d.rect([x, y], [x + 2 * s, y + h], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at, dur: 0.2 });
  d.rect([x, y + h], [x + 2 * s, y + h + s], { role: 'ink', stroke: 2, at, dur: 0.2 });
  d.line([x + s, y], [x + s, y + h + s], { role: 'ink', stroke: 2, at, dur: 0.2 });
  d.text([x + s / 2, y + h * 0.72], { en: 'T', hi: 'द' }, { size: 14, at: at + 0.1, dur: 0.2 });
  d.text([x + 1.5 * s, y + h * 0.72], { en: 'O', hi: 'इ' }, { size: 14, at: at + 0.1, dur: 0.2 });
  if (tens !== null) {
    d.text([x + s / 2, y + h + s * 0.68], String(tens), { size: 20, role: o.role ?? 'primary', at: at + 0.3, dur: 0.2 });
  }
  if (ones !== null) {
    d.text([x + 1.5 * s, y + h + s * 0.68], String(ones), { size: 20, role: o.role ?? 'primary', at: at + 0.4, dur: 0.2 });
  }
}

/** A quick check whose right answer `right` is placed at position `pos` among the `wrongs`. */
export function pick(question: Bi, right: Bi, wrongs: readonly Bi[], why: Bi, pos: number): Check {
  const options = [...wrongs];
  const at = pos % (options.length + 1);
  options.splice(at, 0, right);
  return { question, options, answer: at, why };
}

/** `pick` for numbers: `numPick(q, 34, [43, 7], why, 1)`; `fmt` writes each number (default: the digits). */
export const numPick = (question: Bi, right: number, wrongs: readonly number[], why: Bi, pos: number, fmt: (n: number) => string = String): Check =>
  pick(question, both(fmt(right)), wrongs.map(w => both(fmt(w))), why, pos);

// ---------------------------------------------------------------------------------------------------
// Solid shapes, drawn as line art seen a little from above and to the right (hidden lines dashed).

/** Points on an ellipse from angle a0 to a1 (degrees, 0 = right, 90 = down on screen). */
export function ellipsePts(c: Pt, rx: number, ry: number, a0: number, a1: number, n = 16): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)] as Pt;
  });
}

/** A box's eight corners: index bit 0 = right, bit 1 = down, bit 2 = back. */
export const BOX_CORNERS = Array.from({ length: 8 }, (_, i) => [i % 2, Math.floor(i / 2) % 2, Math.floor(i / 4) % 2] as const);
/** A box's edges: pairs of corners that differ in exactly one direction (12 of them). */
export const BOX_EDGES: Array<[number, number]> = BOX_CORNERS.flatMap((p, i) =>
  BOX_CORNERS.map((q, j) => [i, j, p.filter((v, k) => v !== q[k]).length] as const)
    .filter(([a, b, diff]) => b > a && diff === 1)
    .map(([a, b]) => [a, b] as [number, number]),
);
/** A box's faces: for each direction, the corners with that coordinate 0 or 1 (6 of them). */
export const BOX_FACES: number[][] = [0, 1, 2].flatMap(k => [0, 1].map(v => BOX_CORNERS.map((p, i) => (p[k] === v ? i : -1)).filter(i => i >= 0)));

/** Is corner i hidden from the viewer (the back, bottom, left one)? */
const hiddenCorner = (i: number): boolean => i === 6;

/**
 * A box (cuboid; a cube when w = h = depth) centred near c. Returns its corners on screen, so a lesson can put
 * things on its corners and edges. Edges through the hidden back corner are dashed.
 */
export function box(d: Draw, c: Pt, w: number, h: number, depth: number, o: At & { fill?: Role; edges?: boolean } = {}): Pt[] {
  const at = o.at ?? d.t;
  const kx = depth * 0.55;
  const ky = -depth * 0.45;
  const x = c[0] - (w + kx) / 2;
  const y = c[1] - (h - ky) / 2 - ky;
  const P = (i: number): Pt => {
    const [r, dn, bk] = BOX_CORNERS[i] ?? [0, 0, 0];
    return [x + r * w + bk * kx, y + dn * h + bk * ky];
  };
  const pts = BOX_CORNERS.map((_, i) => P(i));
  const fill = o.fill ?? 'tint';
  // Visible faces: front (bk = 0), top (dn = 0), right (r = 1).
  d.poly([P(0), P(1), P(3), P(2)], { role: 'ink', stroke: 2.5, fill, fillOpacity: 0.5, at, dur: 0.4 });
  d.poly([P(0), P(1), P(5), P(4)], { role: 'ink', stroke: 2.5, fill, fillOpacity: 0.3, at: at + 0.2, dur: 0.4 });
  d.poly([P(1), P(5), P(7), P(3)], { role: 'ink', stroke: 2.5, fill, fillOpacity: 0.15, at: at + 0.3, dur: 0.4 });
  if (o.edges ?? true) {
    BOX_EDGES.filter(([a, b]) => hiddenCorner(a) || hiddenCorner(b)).forEach(([a, b]) => d.line(P(a), P(b), { role: 'grid', stroke: 1.5, dash: true, at: at + 0.5, dur: 0.3 }));
  }
  return pts;
}

/** A cylinder standing upright, `w` wide and `h` tall, centred on c. */
export function cylinder(d: Draw, c: Pt, w: number, h: number, o: At & { fill?: Role } = {}): void {
  const at = o.at ?? d.t;
  const rx = w / 2;
  const ry = w * 0.16;
  const top: Pt = [c[0], c[1] - h / 2];
  const bot: Pt = [c[0], c[1] + h / 2];
  d.poly(ellipsePts(top, rx, ry, 0, 360, 24).slice(0, 24), { role: 'ink', stroke: 2.5, fill: o.fill ?? 'tint', fillOpacity: 0.5, at, dur: 0.4 });
  d.line([c[0] - rx, top[1]], [c[0] - rx, bot[1]], { role: 'ink', stroke: 2.5, at: at + 0.2, dur: 0.3 });
  d.line([c[0] + rx, top[1]], [c[0] + rx, bot[1]], { role: 'ink', stroke: 2.5, at: at + 0.2, dur: 0.3 });
  d.path(ellipsePts(bot, rx, ry, 0, 180), { role: 'ink', stroke: 2.5, at: at + 0.4, dur: 0.3 });
  d.path(ellipsePts(bot, rx, ry, 180, 360), { role: 'grid', stroke: 1.5, dash: true, at: at + 0.5, dur: 0.3 });
}

/** A cone standing on its round base, `w` wide and `h` tall, centred on c. Returns the tip (its one corner). */
export function cone(d: Draw, c: Pt, w: number, h: number, o: At & { fill?: Role; upsideDown?: boolean } = {}): Pt {
  const at = o.at ?? d.t;
  const rx = w / 2;
  const ry = w * 0.16;
  const down = o.upsideDown ? -1 : 1;
  const base: Pt = [c[0], c[1] + (down * h) / 2];
  const tip: Pt = [c[0], c[1] - (down * h) / 2];
  d.poly([tip, ...ellipsePts(base, rx, ry, 180, 0)], { role: 'ink', noStroke: true, fill: o.fill ?? 'tint', fillOpacity: 0.4, at, dur: 0.3 });
  d.line(tip, [c[0] - rx, base[1]], { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  d.line(tip, [c[0] + rx, base[1]], { role: 'ink', stroke: 2.5, at, dur: 0.3 });
  const front = ellipsePts(base, rx, ry, 0, 180);
  const back = ellipsePts(base, rx, ry, 180, 360);
  d.path(o.upsideDown ? back : front, { role: 'ink', stroke: 2.5, at: at + 0.3, dur: 0.3 });
  d.path(o.upsideDown ? front : back, o.upsideDown ? { role: 'ink', stroke: 2.5, at: at + 0.3, dur: 0.3 } : { role: 'grid', stroke: 1.5, dash: true, at: at + 0.4, dur: 0.3 });
  return tip;
}

/** A sphere (a ball): a circle with a dashed line round its middle. */
export function sphere(d: Draw, c: Pt, r: number, o: At & { fill?: Role } = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { role: 'ink', stroke: 2.5, fill: o.fill ?? 'tint', fillOpacity: 0.5, at, dur: 0.4 });
  d.path(ellipsePts(c, r, r * 0.28, 0, 180), { role: 'ink', stroke: 1.5, at: at + 0.3, dur: 0.3 });
  d.path(ellipsePts(c, r, r * 0.28, 180, 360), { role: 'grid', stroke: 1.2, dash: true, at: at + 0.3, dur: 0.3 });
}

export type SolidKind = 'cube' | 'cuboid' | 'cylinder' | 'cone' | 'sphere';

/** Any of the five solids, about `size` across, centred on c. */
export function solid(d: Draw, kind: SolidKind, c: Pt, size: number, o: At & { fill?: Role } = {}): void {
  switch (kind) {
    case 'cube':
      box(d, c, size * 0.62, size * 0.62, size * 0.62, o);
      break;
    case 'cuboid':
      box(d, c, size * 0.85, size * 0.45, size * 0.4, o);
      break;
    case 'cylinder':
      cylinder(d, c, size * 0.55, size * 0.8, o);
      break;
    case 'cone':
      cone(d, c, size * 0.6, size * 0.85, o);
      break;
    default:
      sphere(d, c, size * 0.42, o);
  }
}
