/**
 * Drawing helpers for Class 5 Maths (Maths Mela / गणित मेला), chapters 9 to 15: picture lessons and chapter games.
 * Pure TypeScript like the rest of the line-art kit: no React, no randomness, colours are roles.
 * Only these chapters use this file; the shared kit files are never changed. (Some helpers repeat ideas from the
 * chapters 1 to 8 kit under new names, so the two parts of the book never import each other.)
 */
import type { Draw, Opts } from '@/lineart/draw';
import { group } from '@/lineart/geometry';
import { arc } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Move, Pt, Role } from '@/lineart/scene';

export const T = (en: string, hi: string): Bi => ({ en, hi });
export const S = (text: string | number): Bi => ({ en: String(text), hi: String(text) });
/** A number written with the book's commas (9,913), the same in both languages. */
export const n = (x: number): string => group(x);
export const N = (x: number): Bi => S(group(x));

/** A quick check with the right answer put at `pos` among the wrong ones, so the index is never typed by hand. */
export function ask(question: Bi, right: Bi, wrongs: readonly Bi[], pos: number, why: Bi): Check {
  const options = [...wrongs];
  const answer = pos % (wrongs.length + 1);
  options.splice(answer, 0, right);
  return { question, options, answer, why };
}

/** A number check: the right number and its wrong neighbours, written with commas. */
export const askN = (question: Bi, right: number, wrongs: readonly number[], pos: number, why: Bi): Check =>
  ask(question, N(right), wrongs.map(N), pos, why);

// ---------------------------------------------------------------------------------------------------
// Small drawings.

export interface CardOpts {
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
export function tag(d: Draw, x: number, y: number, w: number, h: number, text: string | Bi, o: CardOpts = {}): void {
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
  const size = o.size ?? 15;
  if ((typeof text === 'string' ? text : text.en) !== '') {
    d.text([x + w / 2, y + h / 2 + size * 0.35], text, { size, role: o.textRole ?? 'ink', at: at + 0.1, dur: 0.2, hideAt: o.hideAt, move: o.move });
  }
}

/** A straight arrow from a to b. */
export function arrowTo(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  const stroke = o.stroke ?? 2;
  d.line(a, b, { ...o, role, stroke, at });
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const head = (da: number): Pt => [b[0] - 8 * Math.cos(ang + da), b[1] - 8 * Math.sin(ang + da)];
  d.path([head(0.45), b, head(-0.45)], { role, stroke, at: at + (o.dur ?? 0.5) - 0.1, dur: 0.15, hideAt: o.hideAt });
}

/**
 * An arc bowing upward from a to b (either direction) with an arrow head and a label above it. Unlike the shared
 * `jump`, a leftward hop also arcs above the line, so it never covers the tick numbers below.
 */
export function arcHop(d: Draw, a: Pt, b: Pt, o: { at: number; label?: string | Bi; height?: number; role?: Role; size?: number; stroke?: number }): void {
  const h = o.height ?? Math.min(30, Math.max(10, Math.abs(b[0] - a[0]) * 0.45));
  const role = o.role ?? 'primary';
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [a[0] + (b[0] - a[0]) * t, a[1] - h * Math.sin(Math.PI * t)] as Pt;
  });
  const stroke = o.stroke ?? 2.5;
  d.path(pts, { role, stroke, at: o.at, dur: 0.5 });
  const prev = pts[14] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 7 * Math.cos(ang + da), b[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke, at: o.at + 0.4, dur: 0.1 });
  if (o.label !== undefined) {
    d.text([(a[0] + b[0]) / 2, a[1] - h - 6], o.label, { size: o.size ?? 13, role, at: o.at + 0.5, dur: 0.2 });
  }
}

/** An ellipse as a closed path. */
export const oval = (c: Pt, rx: number, ry: number, k = 24): Pt[] => arc(c, rx, 0, 360, k, ry).slice(0, k);

/** A straight bracket under (or over, `up`) x0..x1 with a label. */
export function brace(d: Draw, x0: number, x1: number, y: number, label: string | Bi, o: { at?: number; up?: boolean; role?: Role; size?: number } = {}): void {
  const at = o.at ?? d.t;
  const s = o.up ? -1 : 1;
  const role = o.role ?? 'primary';
  d.path([[x0, y - 6 * s], [x0, y], [x1, y], [x1, y - 6 * s]], { role, stroke: 2, at, dur: 0.3 });
  d.text([(x0 + x1) / 2, y + (o.up ? -8 : 17)], label, { size: o.size ?? 13, role, at: at + 0.2, dur: 0.2 });
}

/** An upright bracket beside y0..y1 at x, with a label to its left (or right, `right`). */
export function sideBrace(d: Draw, x: number, y0: number, y1: number, label: string | Bi, o: { at?: number; right?: boolean; role?: Role; size?: number } = {}): void {
  const at = o.at ?? d.t;
  const s = o.right ? -1 : 1;
  const role = o.role ?? 'primary';
  d.path([[x + 6 * s, y0], [x, y0], [x, y1], [x + 6 * s, y1]], { role, stroke: 2, at, dur: 0.3 });
  d.text([x - 6 * s, (y0 + y1) / 2 + 5], label, { size: o.size ?? 13, role, anchor: o.right ? 'start' : 'end', at: at + 0.2, dur: 0.2 });
}

/** A rupee note with its value written on it. */
export function rupeeNote(d: Draw, x: number, y: number, value: number, o: { at?: number; w?: number; hot?: boolean } = {}): void {
  const w = o.w ?? 56;
  const at = o.at ?? d.t;
  d.rect([x, y], [x + w, y + w * 0.48], { role: o.hot ? 'accent' : 'primary', stroke: o.hot ? 3 : 2, fill: 'primary', fillOpacity: 0.15, at, dur: 0.3 });
  d.circle([x + w * 0.82, y + w * 0.24], w * 0.09, { role: 'primary', stroke: 1.2, at, dur: 0.3 });
  d.text([x + w * 0.4, y + w * 0.24 + 5], `₹${group(value)}`, { size: 12, role: 'ink', at: at + 0.1, dur: 0.2 });
}

/** A coconut: a round shell with three small eyes at the top. */
export function coconut(d: Draw, c: Pt, r = 7, o: { at?: number; role?: Role; hideAt?: number; move?: Move; dash?: boolean } = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { role: o.role ?? 'ink', fill: 'tint', fillOpacity: 0.7, stroke: 1.5, at, dur: 0.2, hideAt: o.hideAt, move: o.move, dash: o.dash });
  if (r >= 6) {
    const e = r * 0.32;
    [-1, 0, 1].forEach(k => {
      d.circle([c[0] + k * e, c[1] - r * 0.35 + Math.abs(k) * e * 0.5], Math.max(0.9, r * 0.11), { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 0.5, at, dur: 0.2, hideAt: o.hideAt, move: o.move });
    });
  }
}

/** An array of coconuts: `rows` by `cols`, centred on `c`, `gap` apart. Returns the centres row by row. */
export function coconutArray(d: Draw, c: Pt, rows: number, cols: number, gap: number, o: { at?: number; every?: number; r?: number } = {}): Pt[] {
  const at = o.at ?? d.t;
  const x0 = c[0] - ((cols - 1) * gap) / 2;
  const y0 = c[1] - ((rows - 1) * gap) / 2;
  const out: Pt[] = [];
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < cols; k++) {
      const p: Pt = [x0 + k * gap, y0 + r * gap];
      coconut(d, p, o.r ?? gap * 0.36, { at: at + r * (o.every ?? 0.15) });
      out.push(p);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------------------------------
// Division by taking away groups (the book's "partial quotients"), worked in code.

export interface TakeRow {
  /** What is left before this row. */
  before: number;
  /** The part of the quotient taken in this row. */
  part: number;
  /** D × part, the amount taken away. */
  taken: number;
  /** What is left after this row. */
  after: number;
}

/** Takes away D × part for each part in turn. Throws if a part takes away more than is left. */
export function takeAway(dividend: number, divisor: number, parts: readonly number[]): { rows: TakeRow[]; q: number; r: number } {
  let left = dividend;
  const rows = parts.map(part => {
    const taken = divisor * part;
    if (taken > left) throw new Error(`cannot take ${taken} from ${left}`);
    const row = { before: left, part, taken, after: left - taken };
    left -= taken;
    return row;
  });
  return { rows, q: parts.reduce((s, p) => s + p, 0), r: left };
}

/** Quotient and remainder of a whole-number division. */
export const divmod = (a: number, b: number): { q: number; r: number } => ({ q: Math.floor(a / b), r: a % b });

/**
 * Draws a division by taking away groups: a heading "6 ) 582", then one row per part ("582 − 120 = 462" and
 * "6 × 20" beside it), then the quotient (the parts added) and the remainder. `x` is where the "=" column sits.
 * Returns the y of the last line written.
 */
export function takeAwayWork(
  d: Draw,
  x: number,
  y: number,
  dividend: number,
  divisor: number,
  parts: readonly number[],
  o: { at?: number; every?: number; size?: number; rh?: number; sum?: boolean; qLabel?: Bi } = {},
): number {
  const at = o.at ?? d.t;
  const size = o.size ?? 14;
  const rh = o.rh ?? 20;
  const every = o.every ?? 0.7;
  const { rows, q, r } = takeAway(dividend, divisor, parts);
  d.text([x, y], `${n(divisor)} ) ${n(dividend)}`, { size: size + 1, role: 'ink', anchor: 'end', at, dur: 0.3 });
  rows.forEach((row, i) => {
    const yy = y + (i + 1) * rh;
    const t = at + 0.5 + i * every;
    d.text([x, yy], `${n(row.before)} − ${n(row.taken)} = ${n(row.after)}`, { size, anchor: 'end', at: t, dur: 0.3 });
    d.text([x + 14, yy], `(${n(divisor)} × ${n(row.part)})`, { size, role: 'primary', anchor: 'start', at: t + 0.2, dur: 0.3 });
  });
  let yy = y + (rows.length + 1) * rh + 4;
  if (o.sum !== false) {
    const t = at + 0.6 + rows.length * every;
    const sum = parts.length > 1 ? `${parts.map(n).join(' + ')} = ${n(q)}` : n(q);
    const label = o.qLabel ?? T('Q', 'भागफल');
    d.text([160, yy], { en: `${label.en} = ${sum}`, hi: `${label.hi} = ${sum}` }, { size, role: 'accent', at: t, dur: 0.3 });
    if (r > 0) {
      yy += rh;
      d.text([160, yy], T(`Remainder = ${n(r)}`, `शेषफल = ${n(r)}`), { size, role: 'accent', at: t + 0.3, dur: 0.3 });
    }
  }
  return yy;
}

// ---------------------------------------------------------------------------------------------------
// Place-value tokens (100, 10, 1), as in the book's division by place value.

/** A place-value token: a hundred is a big square, a ten a long bar, a one a small square, each with its value. */
export function pvToken(d: Draw, x: number, y: number, value: 100 | 10 | 1, o: { at?: number; hideAt?: number; move?: Move; hot?: boolean } = {}): { w: number; h: number } {
  const at = o.at ?? d.t;
  const w = value === 100 ? 26 : value === 10 ? 10 : 10;
  const h = value === 100 ? 26 : value === 10 ? 26 : 10;
  const role: Role = value === 100 ? 'accent' : value === 10 ? 'primary' : 'ink';
  d.rect([x, y], [x + w, y + h], { role: o.hot ? 'accent' : role, stroke: o.hot ? 3 : value === 1 ? 1.5 : 2, fill: role, fillOpacity: 0.25, at, dur: 0.2, hideAt: o.hideAt, move: o.move });
  if (value === 100) d.text([x + w / 2, y + h / 2 + 4], '100', { size: 12, at: at + 0.05, dur: 0.2, hideAt: o.hideAt, move: o.move });
  return { w, h };
}

/** A plate (a shallow bowl seen from the side) for sharing things into, with a label under it. */
export function plate(d: Draw, x: number, y: number, w: number, label?: string | Bi, o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  d.path([[x, y], [x + 8, y + 10], [x + w - 8, y + 10], [x + w, y]], { role: 'ink', stroke: 2, at, dur: 0.3 });
  if (label !== undefined) d.text([x + w / 2, y + 26], label, { size: 12, role: 'primary', at: at + 0.1, dur: 0.2 });
}
