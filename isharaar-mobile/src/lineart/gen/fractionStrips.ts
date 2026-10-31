import type { Draw, Opts } from '@/lineart/draw';
import { arcPoints } from '@/lineart/geometry';
import { fractionLabel } from '@/lineart/gen/fractions';
import type { Bi, Pt, Role } from '@/lineart/scene';

/**
 * Exact fraction arithmetic (whole numbers only, never floating point) and the drawings the fractions
 * chapter needs that the shared kit does not have: strips cut into equal cells, shading, crossing out,
 * braces, stick-figure children, pies with unequal slices, and a row of written (stacked) fractions.
 */

export interface Frac {
  n: number;
  d: number;
}

export const fr = (n: number, d: number): Frac => ({ n, d });

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    [x, y] = [y, x % y];
  }
  return x;
}

export const lcm = (a: number, b: number): number => (a / gcd(a, b)) * b;

/** The same fraction with numerator and denominator divided by their highest common factor. */
export function lowest(f: Frac): Frac {
  const g = gcd(f.n, f.d);
  return { n: f.n / g, d: f.d / g };
}

/** The equivalent fraction with denominator `d` (which must be a multiple of `f.d`). */
export function toDen(f: Frac, d: number): Frac {
  if (d % f.d !== 0) {
    throw new Error(`${f.d} does not divide ${d}`);
  }
  return { n: f.n * (d / f.d), d };
}

/** Sum over the lowest common denominator, not reduced (as the book writes it before simplifying). */
export function addF(a: Frac, b: Frac): Frac {
  const d = lcm(a.d, b.d);
  return { n: toDen(a, d).n + toDen(b, d).n, d };
}

export function subF(a: Frac, b: Frac): Frac {
  const d = lcm(a.d, b.d);
  return { n: toDen(a, d).n - toDen(b, d).n, d };
}

/** −1, 0 or 1 as a is less than, equal to or more than b. */
export const cmpF = (a: Frac, b: Frac): number => Math.sign(a.n * b.d - b.n * a.d);

export const sameF = (a: Frac, b: Frac): boolean => cmpF(a, b) === 0;

/** Whole part and the fractional part left over (8/3 -> 2 and 2/3). */
export function toMixed(f: Frac): { whole: number; rest: Frac } {
  return { whole: Math.floor(f.n / f.d), rest: { n: f.n % f.d, d: f.d } };
}

export const fromMixed = (whole: number, rest: Frac): Frac => ({ n: whole * rest.d + rest.n, d: rest.d });

/** "3/4". */
export const fs = (f: Frac): string => `${f.n}/${f.d}`;

/** "2 2/3" (or "2" when nothing is left over). */
export function ms(f: Frac): string {
  const { whole, rest } = toMixed(f);
  return rest.n === 0 ? String(whole) : whole === 0 ? fs(rest) : `${whole} ${fs(rest)}`;
}

// ---------------------------------------------------------------------------------------------------
// Drawing

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

type Fill = 'primary' | 'accent' | 'glow' | 'tint';

/** Corners of cell i of a strip cut into `parts`. */
export function cellPts(b: Box, parts: number, i: number): Pt[] {
  const pw = b.w / parts;
  const x = b.x + i * pw;
  return [[x, b.y], [x + pw, b.y], [x + pw, b.y + b.h], [x, b.y + b.h]];
}

/** Centre of cell i. */
export const cellMid = (b: Box, parts: number, i: number): Pt => [b.x + (i + 0.5) * (b.w / parts), b.y + b.h / 2];

/** x of the divider after `k` cells. */
export const cut = (b: Box, parts: number, k: number): number => b.x + (k * b.w) / parts;

/** A strip: its outline and the lines that cut it into `parts` equal cells. */
export function strip(d: Draw, b: Box, parts: number, o: Opts & { thin?: boolean } = {}): void {
  const at = o.at ?? d.t;
  d.rect([b.x, b.y], [b.x + b.w, b.y + b.h], { role: 'ink', stroke: 2.5, at, dur: o.dur ?? 0.4 });
  for (let k = 1; k < parts; k++) {
    const x = cut(b, parts, k);
    d.line([x, b.y], [x, b.y + b.h], { role: o.thin ? 'grid' : 'ink', stroke: o.thin ? 1 : 2, dash: o.dash, at: at + 0.2, dur: 0.2 });
  }
}

/** Fills `count` cells from cell `from`, one after another. */
export function shade(d: Draw, b: Box, parts: number, from: number, count: number, o: Opts & { every?: number } = {}): void {
  const at = o.at ?? d.t;
  for (let k = 0; k < count; k++) {
    d.poly(cellPts(b, parts, from + k), {
      role: 'ink',
      stroke: o.stroke ?? 2,
      fill: (o.fill as Fill | undefined) ?? 'primary',
      fillOpacity: o.fillOpacity ?? 0.5,
      dash: o.dash,
      at: at + k * (o.every ?? 0.15),
      dur: 0.25,
      hideAt: o.hideAt,
    });
  }
}

/** Crosses out `count` cells from cell `from` (a part taken away). */
export function cross(d: Draw, b: Box, parts: number, from: number, count: number, o: Opts & { every?: number } = {}): void {
  const at = o.at ?? d.t;
  for (let k = 0; k < count; k++) {
    const [p0, p1, p2, p3] = cellPts(b, parts, from + k) as [Pt, Pt, Pt, Pt];
    const pad = Math.min(4, (p1[0] - p0[0]) / 5);
    const t = at + k * (o.every ?? 0.2);
    d.line([p0[0] + pad, p0[1] + pad], [p2[0] - pad, p2[1] - pad], { role: o.role ?? 'ink', stroke: 3, at: t, dur: 0.15 });
    d.line([p1[0] - pad, p1[1] + pad], [p3[0] + pad, p3[1] - pad], { role: o.role ?? 'ink', stroke: 3, at: t + 0.1, dur: 0.15 });
  }
}

/** Text in the middle of cell i. */
export function cellText(d: Draw, b: Box, parts: number, i: number, text: string | Bi, o: Opts = {}): void {
  const size = o.size ?? 14;
  const [x, y] = cellMid(b, parts, i);
  d.text([x, y + size * 0.35], text, { size, ...o });
}

/** A square bracket from x0 to x1 at height y, open towards the thing it groups, with a label. */
export function brace(d: Draw, x0: number, x1: number, y: number, label: string | Bi, o: Opts & { below?: boolean } = {}): void {
  const dir = o.below ? 1 : -1;
  const at = o.at ?? d.t;
  const role = o.role ?? 'ink';
  // Kept 4 units clear of the thing it groups, so its legs never sit on that thing's edge.
  const yy = y + dir * 4;
  d.path([[x0, yy - dir * 6], [x0, yy], [x1, yy], [x1, yy - dir * 6]], { role, stroke: 2, at, dur: 0.3 });
  const size = o.size ?? 15;
  d.text([(x0 + x1) / 2, o.below ? yy + size + 2 : yy - 6], label, { size, role, at: at + 0.2, dur: 0.2 });
}

/** A stick-figure child standing on y = `foot`, `h` units tall. */
export function child(d: Draw, x: number, foot: number, h: number, o: Opts = {}): void {
  const role = o.role ?? 'ink';
  const at = o.at ?? d.t;
  const head = h * 0.14;
  const neck = foot - h + 2 * head;
  const hip = foot - h * 0.38;
  const s = { role, stroke: o.stroke ?? 2, at, dur: 0.3 };
  d.circle([x, foot - h + head], head, { ...s, fill: o.fill, fillOpacity: o.fillOpacity });
  d.line([x, neck], [x, hip], s);
  d.path([[x - h * 0.22, neck + h * 0.2], [x, neck + h * 0.08], [x + h * 0.22, neck + h * 0.2]], s);
  d.path([[x - h * 0.17, foot], [x, hip], [x + h * 0.17, foot]], s);
}

export interface Slice {
  f: Frac;
  fill?: Fill;
  label?: string;
}

/** A circle cut into slices of the given (possibly different) sizes, clockwise from the top. */
export function pie(d: Draw, c: Pt, r: number, slices: readonly Slice[], o: Opts & { every?: number; size?: number } = {}): void {
  const at = o.at ?? d.t;
  let num = 0;
  let den = 1;
  slices.forEach((s, i) => {
    const start = { n: num, d: den };
    const l = lcm(den, s.f.d);
    num = (num * l) / den + (s.f.n * l) / s.f.d;
    den = l;
    const a0 = 90 - (360 * start.n) / start.d;
    const a1 = 90 - (360 * num) / den;
    const steps = Math.max(3, Math.ceil(Math.abs(a1 - a0) / 8));
    const t = at + i * (o.every ?? 0.4);
    d.poly([c, ...arcPoints(c, r, a0, a1, steps)], {
      role: 'ink',
      stroke: 2,
      fill: s.fill,
      fillOpacity: s.fill ? 0.5 : undefined,
      at: t,
      dur: 0.35,
    });
    if (s.label) {
      const mid = (((a0 + a1) / 2) * Math.PI) / 180;
      const rr = r * 0.6;
      const size = o.size ?? 14;
      d.text([c[0] + rr * Math.cos(mid), c[1] - rr * Math.sin(mid) + size * 0.35], s.label, { size, at: t + 0.2 });
    }
  });
}

/** A written fraction whose top and bottom may be words ("16 ÷ 4" over "20 ÷ 4"). */
export interface Written {
  n: number | string;
  d: number | string;
}

/** A mixed number: a whole part beside a fraction. */
export interface MixedTok {
  whole: number;
  f: Frac;
}

export type Tok = Written | MixedTok | string | Bi;

const isMixed = (t: Tok): t is MixedTok => typeof t === 'object' && 'whole' in t;
const isWritten = (t: Tok): t is Written => typeof t === 'object' && 'n' in t;
const textWidth = (t: string | Bi, size: number): number =>
  (typeof t === 'string' ? t.length : Math.max(t.en.length, t.hi.length * 0.85)) * size * 0.58;
const fracWidth = (f: Written, size: number): number => Math.max(String(f.n).length, String(f.d).length) * size * 0.58 + 8;

function tokWidth(t: Tok, size: number): number {
  if (isMixed(t)) {
    return String(t.whole).length * size * 1.3 * 0.58 + 3 + fracWidth(t.f, size);
  }
  if (isWritten(t)) {
    return fracWidth(t, size);
  }
  return textWidth(t, size);
}

/** Width of a row of written fractions and words (to plan a layout). */
export const rowWidth = (toks: readonly Tok[], size = 18): number =>
  toks.reduce((s, t) => s + tokWidth(t, size), 0) + size * 0.4 * Math.max(0, toks.length - 1);

/**
 * Fractions written the way the book writes them (numerator over a bar over the denominator), with words
 * and signs between, centred on x = `cx`; the fraction bars sit on y.
 */
export function fracRow(d: Draw, toks: readonly Tok[], cx: number, y: number, o: Opts & { size?: number } = {}): void {
  const size = o.size ?? 18;
  const gap = size * 0.4;
  let x = cx - rowWidth(toks, size) / 2;
  const at = o.at ?? d.t;
  toks.forEach(t => {
    const w = tokWidth(t, size);
    if (isMixed(t)) {
      const ww = String(t.whole).length * size * 1.3 * 0.58;
      d.text([x + ww / 2, y + size * 0.45], String(t.whole), { ...o, size: size * 1.3, at });
      const fw = fracWidth(t.f, size);
      fractionLabel(d, t.f.n, t.f.d, x + ww + 3 + fw / 2, y, { ...o, size, at });
    } else if (isWritten(t)) {
      fractionLabel(d, t.n, t.d, x + w / 2, y, { ...o, size, at });
    } else {
      d.text([x + w / 2, y + size * 0.35], t, { ...o, size, at });
    }
    x += w + gap;
  });
}

/** Label for a tick at value k/den on a number line: whole numbers stay whole. */
export const tickLabel = (den: number) => (v: number): string => {
  const k = Math.round(v * den);
  return k % den === 0 ? String(k / den) : `${k}/${den}`;
};

/** A filled marker strip of the given role between two x positions, just above a number line. */
export function segment(d: Draw, x0: number, x1: number, y: number, o: Opts & { role?: Role } = {}): void {
  d.line([x0, y], [x1, y], { role: o.role ?? 'primary', stroke: o.stroke ?? 6, dash: o.dash, at: o.at ?? d.t, dur: o.dur ?? 0.6 });
}
