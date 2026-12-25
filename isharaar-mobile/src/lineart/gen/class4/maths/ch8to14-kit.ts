/**
 * Drawing helpers for Class 4 Maths (Maths Mela / गणित मेला), chapters 8 to 14: boxes and arrows, a pan balance,
 * packets and weights, bottles and measuring cans, hops over a number line, and units written in both languages.
 * Pure TypeScript like the rest of the line-art kit: no React, no randomness, colours are roles, and a value is
 * always written or counted, never shown by colour alone. Only chapters 8 to 14 of Class 4 Maths use this file.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, type Glyph } from '@/lineart/gen/figures';
import { rotatePoint } from '@/lineart/geometry';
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

/** A quick check about a number: the right number and the wrong ones, written the same in both languages. */
export const askNum = (question: Bi, right: number, wrongs: readonly number[], pos: number, why: Bi): Check =>
  askAt(question, same(right), wrongs.map(same), pos, why);

// ---------------------------------------------------------------------------------------------------
// Units in both languages, as the books write them (Hindi: ग्राम, कि.ग्रा., मि.ली., ली.).

export const grams = (n: number | string): Bi => bi(`${n} g`, `${n} ग्राम`);
export const kilos = (n: number | string): Bi => bi(`${n} kg`, `${n} कि.ग्रा.`);
export const ml = (n: number | string): Bi => bi(`${n} ml`, `${n} मि.ली.`);
export const litres = (n: number | string): Bi => bi(`${n} l`, `${n} ली.`);
/** Grams written short, for labels inside a picture ("500 g" / "500 ग्रा."). */
export const gShort = (n: number | string): Bi => bi(`${n} g`, `${n} ग्रा.`);

// ---------------------------------------------------------------------------------------------------
// Small shared drawings.

/** True when a label has something to write. */
const hasText = (t: string | Bi): boolean => (typeof t === 'string' ? t : t.en).trim() !== '';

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

/** An arc bowing upward from a to b with an arrow head and a label above it (drawn above the line, so it never covers tick numbers). */
export function hop(d: Draw, a: Pt, b: Pt, o: { at: number; label?: string | Bi; height?: number; role?: Role; size?: number }): void {
  const h = o.height ?? Math.min(30, Math.max(10, Math.abs(b[0] - a[0]) * 0.45));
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
  if (o.label) d.text([(a[0] + b[0]) / 2, a[1] - h - 6], o.label, { size: o.size ?? 13, role, at: o.at + 0.5, dur: 0.2 });
}

/** Centres of `n` things in rows of `perRow`, `gap` apart, the group centred on (cx, cy). */
export function gridPts(n: number, perRow: number, cx: number, cy: number, gapX: number, gapY = gapX): Pt[] {
  const rows = Math.ceil(n / perRow);
  return Array.from({ length: n }, (_, i) => {
    const r = Math.floor(i / perRow);
    const inRow = r === rows - 1 ? n - r * perRow : perRow;
    const c = i % perRow;
    return [cx + (c - (inRow - 1) / 2) * gapX, cy + (r - (rows - 1) / 2) * gapY] as Pt;
  });
}

// ---------------------------------------------------------------------------------------------------
// Weighing (chapter 8).

/**
 * A pan balance like the book's: a stand on the ground y = `base` at x = `cx`, a beam `half` long on each side turned
 * `tilt` degrees (positive: the right side goes down), and a flat pan on a short post at each end, so nothing
 * crosses the things put on a pan. A needle above the middle leans the way the beam turns. Returns the middle of
 * each pan's top, where things are put.
 */
export function panBalance(d: Draw, cx: number, base: number, half: number, tilt: number, o: { at?: number; height?: number; panW?: number } = {}): { left: Pt; right: Pt } {
  const at = o.at ?? d.t;
  const top: Pt = [cx, base - (o.height ?? 56)];
  const panW = o.panW ?? 36;
  d.poly([[cx - 34, base], [cx + 34, base], [cx + 18, base - 12], [cx - 18, base - 12]], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at, dur: 0.2 });
  d.line([cx, base - 12], top, { role: 'ink', stroke: 3.5, at, dur: 0.3 });
  const l = rotatePoint([cx - half, top[1]], top, tilt);
  const r = rotatePoint([cx + half, top[1]], top, tilt);
  d.line(l, r, { role: 'ink', stroke: 3.5, at: at + 0.2, dur: 0.3 });
  d.circle(top, 4, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, at: at + 0.2, dur: 0.1 });
  const tip = rotatePoint([cx, top[1] - 26], top, tilt);
  d.line(top, tip, { role: 'accent', stroke: 3, at: at + 0.3, dur: 0.2 });
  const pan = (p: Pt): Pt => {
    const y = p[1] - 14;
    d.line(p, [p[0], y], { role: 'ink', stroke: 3, at: at + 0.4, dur: 0.15 });
    d.poly([[p[0] - panW, y], [p[0] + panW, y], [p[0] + panW - 8, y + 6], [p[0] - panW + 8, y + 6]], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: at + 0.45, dur: 0.2 });
    return [p[0], y];
  };
  return { left: pan(l), right: pan(r) };
}

/** Which way a balance turns for these two loads: + when the right side is heavier, − when the left is. */
export const tiltFor = (left: number, right: number, deg = 10): number => (left === right ? 0 : left > right ? -deg : deg);

/** A packet (a bag folded at the top) standing on (cx, bottom), `w` wide and `h` tall, with its label on it. */
export function packet(d: Draw, cx: number, bottom: number, w: number, h: number, label: string | Bi, o: { at?: number; size?: number; hot?: boolean; dash?: boolean; hideAt?: number; move?: Move } = {}): void {
  const at = o.at ?? d.t;
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const top = bottom - h;
  d.poly([[x0, bottom], [x1, bottom], [x1 - 2, top + 6], [x0 + 2, top + 6]], {
    role: o.hot ? 'accent' : 'ink',
    stroke: o.hot ? 3 : 2,
    fill: 'tint',
    fillOpacity: 0.7,
    dash: o.dash,
    at,
    dur: 0.25,
    hideAt: o.hideAt,
    move: o.move,
  });
  d.path([[x0 + 2, top + 6], [cx - w / 4, top], [cx, top + 5], [cx + w / 4, top], [x1 - 2, top + 6]], { role: 'ink', stroke: 1.5, at, dur: 0.2, hideAt: o.hideAt, move: o.move });
  const size = o.size ?? 12;
  if (hasText(label)) d.text([cx, bottom - h / 2 + size * 0.4], label, { size, at: at + 0.1, dur: 0.2, hideAt: o.hideAt, move: o.move });
}

/** A metal weight (a block with a knob) standing on (cx, bottom), with its value written on it. */
export function weight(d: Draw, cx: number, bottom: number, w: number, label: string | Bi, o: { at?: number; size?: number } = {}): void {
  const at = o.at ?? d.t;
  const h = w * 0.7;
  d.poly([[cx - w / 2, bottom], [cx + w / 2, bottom], [cx + w / 2 - 6, bottom - h], [cx - w / 2 + 6, bottom - h]], { role: 'ink', stroke: 2.5, fill: 'grid', fillOpacity: 0.35, at, dur: 0.25 });
  d.circle([cx, bottom - h - 5], 5, { role: 'ink', stroke: 2, at, dur: 0.2 });
  const size = o.size ?? 12;
  if (hasText(label)) d.text([cx, bottom - h / 2 + size * 0.4], label, { size, at: at + 0.1, dur: 0.2 });
}

/** A soap bar, a chocolate bar or an eraser: a flat block on (cx, bottom) with a short label. */
export function bar(d: Draw, cx: number, bottom: number, w: number, h: number, label: string | Bi, o: { at?: number; size?: number; hideAt?: number } = {}): void {
  const at = o.at ?? d.t;
  d.rect([cx - w / 2, bottom - h], [cx + w / 2, bottom], { role: 'ink', stroke: 1.8, fill: 'tint', fillOpacity: 0.7, at, dur: 0.2, hideAt: o.hideAt });
  const size = o.size ?? 12;
  if (hasText(label)) d.text([cx, bottom - h / 2 + size * 0.36], label, { size, at: at + 0.05, dur: 0.15, hideAt: o.hideAt });
}

/** A pumpkin (a ridged round) on (cx, bottom); a half pumpkin is the left half with its cut face showing. */
export function pumpkin(d: Draw, cx: number, bottom: number, r: number, o: { at?: number; half?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const c: Pt = [cx, bottom - r * 0.8];
  if (o.half) {
    d.poly(arc(c, r, 90, 270, 14, r * 0.8), { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at, dur: 0.3 });
    d.poly(arc(c, r * 0.35, 90, 270, 8, r * 0.5), { role: 'accent', stroke: 1.5, at: at + 0.2, dur: 0.2 });
    return;
  }
  d.poly(ellipse(c, r, r * 0.8, 24), { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at, dur: 0.3 });
  d.path(arc(c, r * 0.45, 270, 450, 10, r * 0.8), { role: 'ink', stroke: 1.2, at: at + 0.1, dur: 0.2 });
  d.path(arc(c, r * 0.45, 90, 270, 10, r * 0.8), { role: 'ink', stroke: 1.2, at: at + 0.1, dur: 0.2 });
  d.line([cx, c[1] - r * 0.8], [cx + 4, c[1] - r * 0.8 - 8], { role: 'primary', stroke: 3, at: at + 0.2, dur: 0.1 });
}

// ---------------------------------------------------------------------------------------------------
// Capacity (chapter 8).

/**
 * A bottle standing on (cx, bottom), `w` wide and `h` tall, filled to `full` (0 to 1) with its capacity written on
 * its body. The water is a tinted part with a level line, so "how full" never rests on colour alone.
 */
export function bottle(d: Draw, cx: number, bottom: number, w: number, h: number, label: string | Bi, o: { at?: number; full?: number; size?: number; hot?: boolean; hideAt?: number } = {}): void {
  const at = o.at ?? d.t;
  const x0 = cx - w / 2;
  const x1 = cx + w / 2;
  const shoulder = bottom - h * 0.72;
  const neck = w * 0.18;
  const outline: Pt[] = [
    [x0, bottom],
    [x1, bottom],
    [x1, shoulder],
    [cx + neck, bottom - h * 0.86],
    [cx + neck, bottom - h],
    [cx - neck, bottom - h],
    [cx - neck, bottom - h * 0.86],
    [x0, shoulder],
  ];
  const full = o.full ?? 0;
  if (full > 0) {
    const level = bottom - h * 0.72 * Math.min(1, full);
    d.rect([x0 + 1.5, level], [x1 - 1.5, bottom - 1.5], { role: 'primary', stroke: 1, fill: 'primary', fillOpacity: 0.22, at: at + 0.2, dur: 0.4, hideAt: o.hideAt });
  }
  d.poly(outline, { role: o.hot ? 'accent' : 'ink', stroke: o.hot ? 3 : 2.2, at, dur: 0.3, hideAt: o.hideAt });
  const size = o.size ?? 12;
  if (hasText(label)) d.text([cx, bottom - h * 0.36 + size * 0.36], label, { size, at: at + 0.15, dur: 0.2, hideAt: o.hideAt });
}

/** A measuring can (a cylinder with a handle) on (cx, bottom), with its capacity written on it. */
export function can(d: Draw, cx: number, bottom: number, w: number, h: number, label: string | Bi, o: { at?: number; size?: number; hot?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const top = bottom - h;
  d.rect([cx - w / 2, top], [cx + w / 2, bottom], { role: o.hot ? 'accent' : 'ink', stroke: o.hot ? 3 : 2.2, fill: 'tint', fillOpacity: 0.6, at, dur: 0.3 });
  d.path(
    [
      [cx - w / 2, top + 4],
      [cx - w / 2 - Math.min(14, w * 0.3), top + 4],
      [cx - w / 2 - Math.min(14, w * 0.3), top - Math.min(30, h * 0.9)],
    ],
    { role: 'ink', stroke: 2, at: at + 0.1, dur: 0.2 },
  );
  const size = o.size ?? 12;
  if (hasText(label)) d.text([cx, bottom - h / 2 + size * 0.36], label, { size, at: at + 0.15, dur: 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Animals the figures kit does not have, as glyphs (unit box, standing on y = 1).

export const GIRAFFE: Glyph = p => {
  p.line(arc([-0.25, 0.05], 0.42, 0, 360, 16, 0.2), 'ink', 2.5, true);
  [-0.55, -0.4, 0, 0.12].forEach(x => p.line([[x, 0.2], [x, 1]], 'ink', 2.5));
  p.line([[0.08, -0.05], [0.5, -0.8]], 'ink', 3);
  p.line([[0.17, 0.05], [0.6, -0.72]], 'ink', 3);
  p.line(arc([0.68, -0.82], 0.16, 0, 360, 10, 0.1), 'ink', 2.5, true);
  p.line([[0.55, -0.9], [0.52, -1]], 'ink', 2);
  p.line([[-0.66, -0.05], [-0.8, 0.3]], 'ink', 2);
  [[-0.4, 0], [-0.15, 0.08], [0.3, -0.35]].forEach(([x, y]) => p.ring([x ?? 0, y ?? 0], 0.06, 'accent', 2, true));
};

export const SQUIRREL: Glyph = p => {
  p.line(arc([0.05, 0.62], 0.36, 0, 360, 14, 0.3), 'ink', 2.5, true);
  p.ring([0.42, 0.28], 0.18, 'ink', 2.5);
  p.line([[0.36, 0.1], [0.4, -0.02], [0.48, 0.12]], 'ink', 2);
  p.line([[-0.3, 0.7], [-0.75, 0.4], [-0.85, -0.1], [-0.6, -0.45], [-0.3, -0.3], [-0.45, 0.05], [-0.25, 0.4]], 'ink', 2.5);
  p.line([[0.2, 0.92], [0.2, 1]], 'ink', 2);
  p.line([[-0.1, 0.92], [-0.1, 1]], 'ink', 2);
};

// ---------------------------------------------------------------------------------------------------
// Tables, arrays and jumps (chapters 9 to 14).

export interface TableOpts {
  at?: number;
  /** Seconds between rows appearing. */
  every?: number;
  size?: number;
  /** Rows (0-based) drawn as a heading: tinted, in the primary colour. */
  head?: number;
  /** Cells to mark (thick gold edge and a light fill), as [row, column]. */
  hot?: ReadonlyArray<readonly [number, number]>;
}

/**
 * A table with its top-left corner at (x, y): column widths `cols`, row height `rowH`, and the text of every cell
 * (null leaves a cell empty). Returns the centre of each cell, so a picture can point at one.
 */
export function table(d: Draw, x: number, y: number, cols: readonly number[], rowH: number, rows: ReadonlyArray<ReadonlyArray<string | Bi | null>>, o: TableOpts = {}): Pt[][] {
  const at = o.at ?? d.t;
  const every = o.every ?? 0.25;
  const size = o.size ?? 14;
  const head = o.head ?? 0;
  const hot = new Set((o.hot ?? []).map(([r, c]) => `${r},${c}`));
  const centres: Pt[][] = [];
  rows.forEach((row, r) => {
    const t = at + r * every;
    let cx = x;
    const line: Pt[] = [];
    row.forEach((cell, c) => {
      const w = cols[c] ?? 40;
      const isHot = hot.has(`${r},${c}`);
      d.rect([cx, y + r * rowH], [cx + w, y + (r + 1) * rowH], {
        role: isHot ? 'accent' : 'ink',
        stroke: isHot ? 3 : 1.5,
        fill: isHot ? 'glow' : r < head ? 'tint' : undefined,
        fillOpacity: isHot ? 0.4 : 0.6,
        at: t,
        dur: 0.2,
      });
      const centre: Pt = [cx + w / 2, y + r * rowH + rowH / 2];
      line.push(centre);
      if (cell !== null && hasText(cell)) d.text([centre[0], centre[1] + size * 0.36], cell, { size, role: r < head ? 'primary' : 'ink', at: t + 0.1, dur: 0.2 });
      cx += w;
    });
    centres.push(line);
  });
  return centres;
}

/** `rows` × `cols` round counters centred on (cx, cy), `gap` apart, appearing row by row. Returns the centres. */
export function dotArray(d: Draw, cx: number, cy: number, rows: number, cols: number, gap: number, o: { at?: number; every?: number; r?: number; role?: Role; fill?: boolean } = {}): Pt[] {
  const at = o.at ?? d.t;
  const r = o.r ?? Math.min(7, gap * 0.36);
  const pts: Pt[] = [];
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const p: Pt = [cx + (j - (cols - 1) / 2) * gap, cy + (i - (rows - 1) / 2) * gap];
      pts.push(p);
      d.circle(p, r, { role: o.role ?? 'ink', stroke: 1.8, fill: o.fill === false ? undefined : (o.role ?? 'primary'), fillOpacity: 0.35, at: at + i * (o.every ?? 0.2), dur: 0.15 });
    }
  }
  return pts;
}

/**
 * A number line from `min` (default 0) to `max` with a tick every `tick`, and hops of `jump` between the multiples of
 * `jump` up to `upTo`, every landing dotted. `y` is the line; labels go below it and hops above, so nothing covers a
 * number. Returns where a value sits on the line.
 */
export function jumpsLine(
  d: Draw,
  max: number,
  jump: number,
  o: { at?: number; y?: number; min?: number; tick?: number; every?: number; labelEvery?: number; x0?: number; x1?: number; upTo?: number; role?: Role; hopH?: number; hops?: boolean } = {},
): (v: number) => Pt {
  const at = o.at ?? d.t;
  const y = o.y ?? 140;
  const min = o.min ?? 0;
  const x0 = o.x0 ?? 24;
  const x1 = o.x1 ?? 296;
  const tick = o.tick ?? 1;
  const labelEvery = o.labelEvery ?? jump;
  const pos = (v: number): Pt => [x0 + ((x1 - x0) * (v - min)) / (max - min), y];
  d.line([x0, y], [x1, y], { role: 'ink', stroke: 2.5, at, dur: 0.4 });
  for (let v = min; v <= max; v += tick) {
    const [x] = pos(v);
    const big = v % labelEvery === 0;
    d.line([x, y - (big ? 5 : 3)], [x, y + (big ? 5 : 3)], { role: 'ink', stroke: big ? 2 : 1, at: at + 0.2, dur: 0.1 });
    if (big) d.text([x, y + 20], String(v), { size: 12, at: at + 0.3, dur: 0.1 });
  }
  const upTo = o.upTo ?? max;
  const every = o.every ?? 0.35;
  const role = o.role ?? 'primary';
  const first = Math.ceil(min / jump) * jump;
  for (let v = first, k = 0; v <= upTo; v += jump, k++) {
    if (v > first && o.hops !== false) hop(d, pos(v - jump), pos(v), { at: at + 0.6 + k * every - every, role, height: o.hopH });
    d.circle(pos(v), 4, { role, fill: role, fillOpacity: 0.8, stroke: 1, at: at + 0.9 + k * every - every, dur: 0.1 });
  }
  return pos;
}

/** The first `n` multiples of `k` (k, 2k, 3k ...). */
export const multiples = (k: number, n: number): number[] => Array.from({ length: n }, (_, i) => (i + 1) * k);

/** An operation chart (addition or multiplication): a header row and column, then f(row, column) in each cell. */
export function opChart(
  d: Draw,
  x: number,
  y: number,
  sign: string,
  rows: readonly number[],
  cols: readonly number[],
  f: (r: number, c: number) => number,
  o: { at?: number; every?: number; cell?: number; rowH?: number; size?: number; mark?: (r: number, c: number) => boolean } = {},
): Pt[][] {
  const head: Array<string | null> = [sign, ...cols.map(String)];
  const body = rows.map(r => [String(r), ...cols.map(c => String(f(r, c)))]);
  const hot: Array<[number, number]> = [];
  if (o.mark) rows.forEach((r, i) => cols.forEach((c, j) => o.mark?.(r, c) && hot.push([i + 1, j + 1])));
  return table(d, x, y, Array.from({ length: cols.length + 1 }, () => o.cell ?? 26), o.rowH ?? 16.5, [head, ...body], { at: o.at, every: o.every ?? 0.12, head: 1, size: o.size ?? 12, hot });
}

/** Place-value headings: thousands, hundreds, tens, ones (the Hindi book's ह. सै. द. इ.). */
export const PLACES: readonly Bi[] = [
  { en: 'Th', hi: 'ह.' },
  { en: 'H', hi: 'सै.' },
  { en: 'T', hi: 'द.' },
  { en: 'O', hi: 'इ.' },
];

const digitsOf = (n: number, places: number): number[] => String(n).padStart(places, ' ').split('').map(ch => (ch === ' ' ? -1 : Number(ch)));

/** Carries of a column addition, by place from the left (thousands first); 0 where nothing is carried in. */
export function carries(nums: readonly number[], places = 4): number[] {
  const out = Array.from({ length: places }, () => 0);
  let carry = 0;
  for (let p = places - 1; p >= 0; p--) {
    const sum = nums.reduce((s, n) => s + (Math.floor(n / 10 ** (places - 1 - p)) % 10), 0) + carry;
    carry = Math.floor(sum / 10);
    if (p > 0) out[p - 1] = carry;
  }
  return out;
}

/** The top number's digits after regrouping for a - b, by place from the left; null where the digit is unchanged. */
export function regroup(a: number, b: number, places = 4): Array<number | null> {
  const top = digitsOf(a, places).map(v => Math.max(v, 0));
  const bot = digitsOf(b, places).map(v => Math.max(v, 0));
  const changed = top.map(() => false);
  for (let p = places - 1; p > 0; p--) {
    if ((top[p] ?? 0) < (bot[p] ?? 0)) {
      top[p] = (top[p] ?? 0) + 10;
      top[p - 1] = (top[p - 1] ?? 0) - 1;
      changed[p] = true;
      changed[p - 1] = true;
    }
  }
  return top.map((v, i) => (changed[i] ? v : null));
}

/**
 * A column sum like the book's: place headings, each number in its row, the line, and the answer. Addition shows the
 * carried digits above the headings; subtraction shows the top number's regrouped digits there. Every digit comes from
 * the numbers passed in. `x` is the left edge of the sign column; each place is `w` wide.
 */
export function columnSum(d: Draw, x: number, y: number, nums: readonly number[], op: '+' | '−', o: { at?: number; every?: number; w?: number; rowH?: number; size?: number } = {}): number {
  const at = o.at ?? d.t;
  const every = o.every ?? 0.5;
  const w = o.w ?? 30;
  const rowH = o.rowH ?? 26;
  const size = o.size ?? 20;
  const places = 4;
  const answer = op === '+' ? nums.reduce((a, b) => a + b, 0) : (nums[0] ?? 0) - (nums[1] ?? 0);
  const cx = (p: number) => x + w * (p + 1) + w / 2;
  const top = y + 18;
  PLACES.forEach((h, p) => d.text([cx(p), top + rowH * 0.5], h, { size: 13, role: 'primary', at, dur: 0.2 }));
  const marks = op === '+' ? carries(nums, places).map(c => (c > 0 ? c : null)) : regroup(nums[0] ?? 0, nums[1] ?? 0, places);
  nums.forEach((n, i) => {
    const t = at + 0.3 + i * every;
    const rowY = top + rowH * (i + 1.5);
    digitsOf(n, places).forEach((v, p) => {
      if (v >= 0) d.text([cx(p), rowY], String(v), { size, at: t, dur: 0.2 });
    });
    if (i === nums.length - 1) d.text([x + w / 2, rowY], op, { size, at: t, dur: 0.2 });
  });
  const lineY = top + rowH * (nums.length + 1.8);
  d.line([x + 4, lineY], [x + w * (places + 1), lineY], { role: 'ink', stroke: 2.5, at: at + 0.3 + nums.length * every, dur: 0.3 });
  const tMarks = at + 0.6 + nums.length * every;
  marks.forEach((m, p) => {
    if (m === null) return;
    d.text([cx(p), y + 10], String(m), { size: 13, role: 'accent', at: tMarks + (places - p) * 0.3, dur: 0.2 });
    if (op === '−') d.line([cx(p) - 8, top + rowH * 1.5 - 4], [cx(p) + 8, top + rowH * 1.5 - 14], { role: 'accent', stroke: 1.5, at: tMarks + (places - p) * 0.3, dur: 0.15 });
  });
  const tAns = tMarks + places * 0.3 + 0.3;
  digitsOf(answer, places).forEach((v, p) => {
    if (v >= 0) d.text([cx(p), lineY + rowH * 0.8], String(v), { size, role: 'primary', at: tAns + (places - p) * 0.25, dur: 0.2 });
  });
  return answer;
}

// ---------------------------------------------------------------------------------------------------
// Clocks and calendars (ch12). Times are minutes after midnight, so sums of minutes are plain additions.

/** Minutes after midnight. */
export const toMin = (h: number, m = 0): number => h * 60 + m;
const two = (n: number): string => String(n).padStart(2, '0');
/** 12-hour time as the books write it: "8:05 AM" / "पूर्वाह्न 8:05". 12:00 AM is midnight, 12:00 PM is noon. */
export function ampm(t: number): Bi {
  const h = Math.floor(t / 60) % 24;
  const m = t % 60;
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return bi(`${h12}:${two(m)} ${h < 12 ? 'AM' : 'PM'}`, `${h < 12 ? 'पूर्वाह्न' : 'अपराह्न'} ${h12}:${two(m)}`);
}
/** The 12-hour clock reading with no AM / PM: "8:05". */
export const dial = (t: number): string => {
  const h = Math.floor(t / 60) % 12;
  return `${h === 0 ? 12 : h}:${two(t % 60)}`;
};
/** 24-hour digital time as the book's table writes it: "00:00", "7:15", "13:00", "23:45". */
export function digital(t: number): string {
  const h = Math.floor(t / 60) % 24;
  return `${h === 0 ? '00' : String(h)}:${two(t % 60)}`;
}
/** Minutes written in both languages. */
export const mins = (n: number): Bi => bi(`${n} minutes`, `${n} मिनट`);

/** A point on a clock dial `r` from `c`, at `minute` (0..60) round from 12. */
const onDial = (c: Pt, r: number, minute: number): Pt => [c[0] + r * Math.sin((minute / 30) * Math.PI), c[1] - r * Math.cos((minute / 30) * Math.PI)];

/**
 * A clock face showing time `t` (minutes after midnight): 12 numbers, a long thin minute hand and a short thick hour
 * hand. `shade` fills the dial from one minute mark to another (for "15 minutes later"); `ticks` adds minute marks.
 */
export function clock(d: Draw, c: Pt, r: number, t: number, o: { at?: number; numbers?: boolean; shade?: [number, number]; ticks?: boolean; size?: number } = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at, dur: 0.3 });
  if (o.shade) {
    const [a, b] = o.shade;
    const n = Math.max(2, Math.ceil(Math.abs(b - a) / 2));
    const pts: Pt[] = [c, ...Array.from({ length: n + 1 }, (_, k) => onDial(c, r - 1.5, a + ((b - a) * k) / n))];
    d.poly(pts, { role: 'primary', stroke: 1, fill: 'primary', fillOpacity: 0.3, at: at + 0.2, dur: 0.3 });
  }
  if (o.ticks) for (let k = 0; k < 60; k++) if (k % 5 !== 0) d.line(onDial(c, r * 0.92, k), onDial(c, r, k), { role: 'grid', stroke: 1, at, dur: 0.1 });
  if (o.numbers ?? true) {
    const size = o.size ?? Math.max(12, Math.min(14, r * 0.26));
    for (let k = 1; k <= 12; k++) {
      const p = onDial(c, r * 0.76, k * 5);
      d.text([p[0], p[1] + size * 0.36], String(k), { size, at: at + 0.1, dur: 0.2 });
    }
  } else {
    for (let k = 0; k < 12; k++) d.line(onDial(c, r * 0.82, k * 5), onDial(c, r, k * 5), { role: 'ink', stroke: k % 3 === 0 ? 2.5 : 1.5, at, dur: 0.1 });
  }
  const m = t % 60;
  const h = (Math.floor(t / 60) % 12) + m / 60;
  d.line(c, onDial(c, r * 0.66, m), { role: 'ink', stroke: 2.5, at: at + 0.4, dur: 0.3 });
  d.line(c, onDial(c, r * 0.42, h * 5), { role: 'accent', stroke: 5, at: at + 0.6, dur: 0.3 });
  d.circle(c, 3, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, at: at + 0.4, dur: 0.1 });
}

/** A digital clock: a rounded box with the time in large figures. */
export function digitalClock(d: Draw, c: Pt, text: string, o: { at?: number; w?: number } = {}): void {
  const at = o.at ?? d.t;
  const w = o.w ?? 84;
  d.rect([c[0] - w / 2, c[1] - 18], [c[0] + w / 2, c[1] + 18], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 1, at, dur: 0.3 });
  d.text([c[0], c[1] + 8], text, { size: 22, role: 'primary', at: at + 0.2, dur: 0.2 });
}

export const WEEKDAYS: readonly Bi[] = [bi('Sunday', 'रविवार'), bi('Monday', 'सोमवार'), bi('Tuesday', 'मंगलवार'), bi('Wednesday', 'बुधवार'), bi('Thursday', 'गुरुवार'), bi('Friday', 'शुक्रवार'), bi('Saturday', 'शनिवार')];
const WEEK_SHORT: readonly Bi[] = [bi('Sun', 'रवि'), bi('Mon', 'सोम'), bi('Tue', 'मंगल'), bi('Wed', 'बुध'), bi('Thu', 'गुरु'), bi('Fri', 'शुक्र'), bi('Sat', 'शनि')];
export const MONTHS: readonly Bi[] = [
  bi('January', 'जनवरी'),
  bi('February', 'फरवरी'),
  bi('March', 'मार्च'),
  bi('April', 'अप्रैल'),
  bi('May', 'मई'),
  bi('June', 'जून'),
  bi('July', 'जुलाई'),
  bi('August', 'अगस्त'),
  bi('September', 'सितंबर'),
  bi('October', 'अक्टूबर'),
  bi('November', 'नवंबर'),
  bi('December', 'दिसंबर'),
];
export const isLeap = (y: number): boolean => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
export const daysIn = (y: number, month: number): number => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1] ?? 0;
/** Day of the week, 0 = Sunday (the Gregorian calendar, worked out by Zeller's rule, no clock needed). */
export function weekday(y: number, month: number, day: number): number {
  const mm = month < 3 ? month + 12 : month;
  const yy = month < 3 ? y - 1 : y;
  const k = yy % 100;
  const j = Math.floor(yy / 100);
  const h = (day + Math.floor((13 * (mm + 1)) / 5) + k + Math.floor(k / 4) + Math.floor(j / 4) + 5 * j) % 7;
  return (h + 6) % 7;
}

/** A month page: weekday heads and dates in 7 columns from (x, y). Dates in `hot` are ringed. Returns each date's centre. */
export function calendar(d: Draw, x: number, y: number, year: number, month: number, o: { at?: number; cw?: number; rh?: number; hot?: readonly number[]; title?: boolean; size?: number } = {}): Map<number, Pt> {
  const at = o.at ?? d.t;
  const cw = o.cw ?? 40;
  const rh = o.rh ?? 22;
  const size = o.size ?? 13;
  const out = new Map<number, Pt>();
  let top = y;
  if (o.title ?? true) {
    const name = MONTHS[month - 1] ?? bi('', '');
    d.text([x + (cw * 7) / 2, y + 14], bi(`${name.en} ${year}`, `${name.hi} ${year}`), { size: 15, role: 'primary', at, dur: 0.2 });
    top += 22;
  }
  d.rect([x, top], [x + cw * 7, top + rh], { role: 'grid', stroke: 1, fill: 'tint', fillOpacity: 1, at, dur: 0.2 });
  WEEK_SHORT.forEach((w, i) => d.text([x + cw * i + cw / 2, top + rh / 2 + 4.5], w, { size: 12, role: 'primary', at: at + 0.1, dur: 0.1 }));
  const first = weekday(year, month, 1);
  const n = daysIn(year, month);
  for (let day = 1; day <= n; day++) {
    const cell = first + day - 1;
    const c: Pt = [x + cw * (cell % 7) + cw / 2, top + rh * (1 + Math.floor(cell / 7)) + rh / 2];
    out.set(day, c);
    d.text([c[0], c[1] + size * 0.36], String(day), { size, at: at + 0.2 + day * 0.02, dur: 0.1 });
    if (o.hot?.includes(day)) d.circle(c, Math.min(cw, rh) / 2 + 1, { role: 'accent', stroke: 2.5, at: at + 0.9, dur: 0.2 });
  }
  const rows = Math.ceil((first + n) / 7);
  d.rect([x, top], [x + cw * 7, top + rh * (rows + 1)], { role: 'ink', stroke: 1.5, at, dur: 0.2 });
  return out;
}
