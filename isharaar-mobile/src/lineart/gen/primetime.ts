/**
 * Number-theory maths and drawing helpers for chapter 5 (Prime Time): factors, primes, prime
 * factorisation, number grids, jump arcs, factor trees, rows of prime factors and string art.
 * Pure TypeScript, no randomness: the same input always draws the same picture.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Bi, Pt, Role } from '@/lineart/scene';

// ---------------------------------------------------------------- maths

/** Every factor of n, smallest first: 24 -> [1, 2, 3, 4, 6, 8, 12, 24]. */
export function factorsOf(n: number): number[] {
  const out: number[] = [];
  for (let k = 1; k <= n; k++) {
    if (n % k === 0) {
      out.push(k);
    }
  }
  return out;
}

/** A prime has exactly two factors: 1 and itself. */
export const isPrime = (n: number): boolean => factorsOf(n).length === 2;

/** Neither 1 nor prime: more than two factors. */
export const isComposite = (n: number): boolean => factorsOf(n).length > 2;

/** Prime factorisation in increasing order: 72 -> [2, 2, 2, 3, 3]; 1 -> []. */
export function primeFactors(n: number): number[] {
  const out: number[] = [];
  let left = n;
  for (let p = 2; p * p <= left; p++) {
    while (left % p === 0) {
      out.push(p);
      left /= p;
    }
  }
  if (left > 1) {
    out.push(left);
  }
  return out;
}

export function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

/** Factors that divide every number given. */
export const commonFactors = (...ns: number[]): number[] => factorsOf(ns[0] ?? 1).filter(f => ns.every(n => n % f === 0));

/** Two numbers are co-prime when 1 is their only common factor. */
export const coprime = (a: number, b: number): boolean => gcd(a, b) === 1;

/** The first number (above 0) that is a multiple of every number given. */
export function firstCommonMultiple(...ns: number[]): number {
  return ns.reduce((m, n) => (m * n) / gcd(m, n), 1);
}

/** Multiples of k from k up to max. */
export const multiplesUpTo = (k: number, max: number): number[] =>
  Array.from({ length: Math.floor(max / k) }, (_, i) => (i + 1) * k);

/**
 * The Sieve of Eratosthenes on 1..limit, the textbook's way: each round circles the next number not yet
 * crossed out and crosses out its other multiples. Returns the rounds (circled number, newly crossed numbers)
 * and the primes.
 */
export function sieve(limit: number): { rounds: Array<{ p: number; crossed: number[] }>; primes: number[] } {
  const crossed = new Set<number>([1]);
  const rounds: Array<{ p: number; crossed: number[] }> = [];
  const primes: number[] = [];
  for (let n = 2; n <= limit; n++) {
    if (crossed.has(n)) {
      continue;
    }
    primes.push(n);
    const fresh: number[] = [];
    for (let m = 2 * n; m <= limit; m += n) {
      if (!crossed.has(m)) {
        crossed.add(m);
        fresh.push(m);
      }
    }
    rounds.push({ p: n, crossed: fresh });
  }
  return { rounds, primes };
}

/** True when the multiset `small` is contained in the multiset `big` (both prime factorisations). */
export function containsAll(big: readonly number[], small: readonly number[]): boolean {
  const left = [...big];
  return small.every(p => {
    const i = left.indexOf(p);
    if (i < 0) {
      return false;
    }
    left.splice(i, 1);
    return true;
  });
}

/** Writes a list of numbers joined by " × ". */
export const times = (ns: readonly number[]): string => ns.join(' × ');

// ---------------------------------------------------------------- drawing

/** Centre a text vertically on y (SVG text sits on its baseline). */
export const mid = (p: Pt, size: number): Pt => [p[0], p[1] + size * 0.35];

export interface GridSpec {
  x: number;
  y: number;
  w: number;
  h: number;
  cols: number;
  rows: number;
  /** The number in the top-left cell; numbers run left to right, top to bottom. */
  start: number;
  size?: number;
  at?: number;
  /** Draw the numbers; false leaves the cells empty. */
  numbers?: boolean;
}

export interface NumberGrid {
  /** Centre of the cell holding n. */
  c(n: number): Pt;
  cw: number;
  ch: number;
  has(n: number): boolean;
}

/** A table of consecutive numbers with cell lines, like the textbook's 1-100 table. */
export function numberGrid(d: Draw, g: GridSpec): NumberGrid {
  const at = g.at ?? d.t;
  const cw = g.w / g.cols;
  const ch = g.h / g.rows;
  const size = g.size ?? 14;
  const o: Opts = { role: 'grid', stroke: 1, at, dur: 0.3 };
  for (let c = 0; c <= g.cols; c++) {
    d.line([g.x + c * cw, g.y], [g.x + c * cw, g.y + g.h], o);
  }
  for (let r = 0; r <= g.rows; r++) {
    d.line([g.x, g.y + r * ch], [g.x + g.w, g.y + r * ch], o);
  }
  const c = (n: number): Pt => {
    const i = n - g.start;
    return [g.x + (i % g.cols) * cw + cw / 2, g.y + Math.floor(i / g.cols) * ch + ch / 2];
  };
  const grid: NumberGrid = { c, cw, ch, has: n => n >= g.start && n < g.start + g.cols * g.rows };
  if (g.numbers !== false) {
    gridNumbers(d, grid, g.start, g.cols * g.rows, size, at + 0.2);
  }
  return grid;
}

/** Writes the numbers into a grid drawn with `numbers: false` (call after any shading, so the digits stay on top). */
export function gridNumbers(d: Draw, g: NumberGrid, start: number, count: number, size: number, at: number): void {
  for (let i = 0; i < count; i++) {
    d.text(mid(g.c(start + i), size), String(start + i), { size, at, dur: 0.2 });
  }
}

/** Shades the cell of n (drawn under nothing: call it before the numbers you want on top, or accept the tint). */
export function shade(d: Draw, g: NumberGrid, n: number, o: Opts = {}): void {
  const [x, y] = g.c(n);
  const w = g.cw / 2 - 1;
  const h = g.ch / 2 - 1;
  d.rect([x - w, y - h], [x + w, y + h], { role: 'grid', fill: 'glow', fillOpacity: 0.45, stroke: 1, dur: 0.2, ...o });
}

/** A ring around a point. */
export function ring(d: Draw, p: Pt, r: number, o: Opts = {}): void {
  d.circle(p, r, { role: 'primary', stroke: 2, dur: 0.2, ...o });
}

/** One slanting stroke through a point: "crossed out". */
export function strike(d: Draw, p: Pt, half: number, o: Opts = {}): void {
  d.line([p[0] - half, p[1] + half * 0.7], [p[0] + half, p[1] - half * 0.7], { role: 'accent', stroke: 2, dur: 0.12, ...o });
}

/** An arched jump from a to b with an arrow head; `below` arches under the line. */
export function hop(d: Draw, a: Pt, b: Pt, o: Opts & { below?: boolean; height?: number; label?: string | Bi } = {}): void {
  const dir = o.below ? -1 : 1;
  const height = o.height ?? Math.min(30, Math.max(8, Math.abs(b[0] - a[0]) * 0.45));
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.3;
  const role: Role = o.role ?? 'primary';
  const path: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return [a[0] + (b[0] - a[0]) * t, a[1] - dir * height * Math.sin(Math.PI * t)] as Pt;
  });
  d.path(path, { role, stroke: o.stroke ?? 2.5, at, dur, dash: o.dash });
  const prev = path[10] ?? a;
  const ang = Math.atan2(b[1] - prev[1], b[0] - prev[0]);
  const head = (da: number): Pt => [b[0] - 7 * Math.cos(ang + da), b[1] - 7 * Math.sin(ang + da)];
  d.path([head(0.5), b, head(-0.5)], { role, stroke: o.stroke ?? 2.5, at: at + dur - 0.05, dur: 0.1 });
  if (o.label !== undefined) {
    const y = o.below ? a[1] + height + 16 : a[1] - height - 5;
    d.text([(a[0] + b[0]) / 2, y], o.label, { size: 13, role, at: at + dur, dur: 0.15 });
  }
}

/** A small treasure chest standing on point p (its bottom centre). */
export function chest(d: Draw, p: Pt, o: Opts = {}): void {
  const [x, y] = p;
  const at = o.at ?? d.t;
  d.rect([x - 9, y - 12], [x + 9, y], { role: 'accent', fill: 'accent', fillOpacity: 0.35, stroke: 2, at, dur: 0.3 });
  d.path([[x - 9, y - 12], [x - 7, y - 17], [x + 7, y - 17], [x + 9, y - 12]], { role: 'accent', stroke: 2, at, dur: 0.3 });
  d.line([x, y - 9], [x, y - 4], { role: 'accent', stroke: 2, at, dur: 0.2 });
}

/** Dots in `rows` rows of `cols`, the top-left dot at (x, y). Returns the dots' centres. */
export function dotArray(d: Draw, x: number, y: number, cols: number, rows: number, gap: number, o: Opts & { every?: number } = {}): Pt[] {
  const at = o.at ?? d.t;
  const pts: Pt[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const p: Pt = [x + c * gap, y + r * gap];
      pts.push(p);
      d.circle(p, o.r ?? gap * 0.32, { role: o.role ?? 'primary', fill: o.fill ?? 'primary', fillOpacity: o.fillOpacity ?? 0.5, stroke: 1.5, at: at + (r * cols + c) * (o.every ?? 0.02), dur: 0.15 });
    }
  }
  return pts;
}

/** A factor tree: a number and, when it splits, its two factors. */
export interface TreeNode {
  v: number;
  kids?: readonly [TreeNode, TreeNode];
}

/** The tree that splits n as a × b, then each part by its smallest prime factor, until only primes are left. */
export function splitTree(n: number, first?: readonly [number, number]): TreeNode {
  if (first) {
    return { v: n, kids: [splitTree(first[0]), splitTree(first[1])] };
  }
  const p = primeFactors(n)[0] ?? n;
  return p === n || n === 1 ? { v: n } : { v: n, kids: [{ v: p }, splitTree(n / p)] };
}

export const leaves = (t: TreeNode): number[] => (t.kids ? [...leaves(t.kids[0]), ...leaves(t.kids[1])] : [t.v]);

const depth = (t: TreeNode): number => (t.kids ? 1 + Math.max(depth(t.kids[0]), depth(t.kids[1])) : 0);

/**
 * Draws a factor tree top-down inside a box: each number in a box (primes in a ring, as leaves), lines to its
 * two factors. Leaves get equal widths, so labels never overlap. Returns the leaves' centres, left to right.
 */
export function factorTree(d: Draw, t: TreeNode, box: { x: number; y: number; w: number; h: number }, o: { at?: number; size?: number; every?: number } = {}): Pt[] {
  const at = o.at ?? d.t;
  const size = o.size ?? 15;
  const every = o.every ?? 0.5;
  const n = leaves(t).length;
  const levels = depth(t);
  const dy = levels > 0 ? box.h / levels : 0;
  const slot = box.w / n;
  const out: Pt[] = [];
  const place = (node: TreeNode, first: number, level: number): Pt => {
    const count = leaves(node).length;
    const p: Pt = [box.x + (first + count / 2) * slot, box.y + level * dy];
    const when = at + level * every;
    if (node.kids) {
      const [l, r] = node.kids;
      const lp = place(l, first, level + 1);
      const rp = place(r, first + leaves(l).length, level + 1);
      d.line([p[0], p[1] + 10], [lp[0], lp[1] - 11], { role: 'ink', stroke: 1.5, at: when + 0.2, dur: 0.25 });
      d.line([p[0], p[1] + 10], [rp[0], rp[1] - 11], { role: 'ink', stroke: 1.5, at: when + 0.2, dur: 0.25 });
      const half = String(node.v).length * size * 0.32 + 6;
      d.rect([p[0] - half, p[1] - 11], [p[0] + half, p[1] + 10], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.5, at: when, dur: 0.2 });
    } else if (isPrime(node.v)) {
      out.push(p);
      ring(d, p, String(node.v).length * size * 0.3 + 8, { at: when, role: 'primary', fill: 'primary', fillOpacity: 0.15 });
    } else {
      out.push(p);
      const half = String(node.v).length * size * 0.32 + 6;
      d.rect([p[0] - half, p[1] - 11], [p[0] + half, p[1] + 10], { role: 'ink', stroke: 1.5, fill: 'tint', fillOpacity: 0.5, at: when, dur: 0.2 });
    }
    d.text(mid(p, size), String(node.v), { size, at: when, dur: 0.2 });
    return p;
  };
  place(t, 0, 0);
  return out;
}

/** Width of one box in a row of prime factors. */
export const BOX = 24;
/** Gap between boxes (holds the × sign). */
export const GAP = 16;

/**
 * "n = p × q × ..." as a label and a row of boxed primes starting at x. Returns each box's centre so a
 * picture can link equal primes across rows.
 */
export function primeRow(d: Draw, x: number, y: number, n: number, primes: readonly number[], o: { at?: number; size?: number; labelW?: number } = {}): Pt[] {
  const at = o.at ?? d.t;
  const size = o.size ?? 15;
  const labelW = o.labelW ?? 52;
  d.text(mid([x + labelW - 4, y], size), `${n} =`, { size, anchor: 'end', at, dur: 0.2 });
  return primes.map((p, i) => {
    const cx = x + labelW + 6 + i * (BOX + GAP) + BOX / 2;
    const c: Pt = [cx, y];
    d.rect([cx - BOX / 2, y - 12], [cx + BOX / 2, y + 12], { role: 'ink', stroke: 1.5, at: at + 0.2 + i * 0.15, dur: 0.2 });
    d.text(mid(c, size), String(p), { size, at: at + 0.2 + i * 0.15, dur: 0.2 });
    if (i > 0) {
      d.text(mid([cx - BOX / 2 - GAP / 2, y], size), '×', { size, at: at + 0.2 + i * 0.15, dur: 0.2 });
    }
    return c;
  });
}

/** Marks a box of a prime row (thick outline). */
export function markBox(d: Draw, c: Pt, o: Opts = {}): void {
  d.rect([c[0] - BOX / 2 - 2, c[1] - 14], [c[0] + BOX / 2 + 2, c[1] + 14], { role: 'accent', stroke: 3.5, dur: 0.25, ...o });
}

/** Digits of a number written one by one at a fixed pitch, so a few of them can be boxed. Returns digit centres. */
export function digitsAt(d: Draw, x: number, y: number, s: string, o: { size?: number; at?: number; anchor?: 'start' | 'middle' } = {}): Pt[] {
  const size = o.size ?? 18;
  const pitch = size * 0.72;
  const x0 = o.anchor === 'middle' ? x - ((s.length - 1) * pitch) / 2 : x;
  return [...s].map((ch, i) => {
    const c: Pt = [x0 + i * pitch, y];
    d.text(mid(c, size), ch, { size, at: o.at ?? d.t, dur: 0.2 });
    return c;
  });
}

/** A box around digits `from`..`to` (centres from digitsAt). */
export function boxDigits(d: Draw, cs: readonly Pt[], from: number, to: number, size: number, o: Opts = {}): void {
  const a = cs[from];
  const b = cs[to];
  if (!a || !b) {
    return;
  }
  const half = size * 0.34;
  d.rect([a[0] - half - 2, a[1] - size * 0.62], [b[0] + half + 2, b[1] + size * 0.62], { role: 'accent', stroke: 2.5, dur: 0.25, ...o });
}

/**
 * String art: n pegs round a circle (pegs numbered clockwise like a clock face: n at the top,
 * then 1, 2, ...) and a thread tied to every `gap`-th peg until it is back at the start.
 * Returns how many different pegs the thread touched.
 */
export function stringArt(d: Draw, c: Pt, r: number, n: number, gap: number, o: { at?: number; size?: number; labels?: boolean; every?: number } = {}): number {
  const at = o.at ?? d.t;
  const size = o.size ?? 11;
  const peg = (k: number): Pt => {
    const a = -Math.PI / 2 + (2 * Math.PI * k) / n;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
  };
  const touched = new Set<number>([0]);
  const path: Pt[] = [peg(0)];
  let k = 0;
  do {
    k = (k + gap) % n;
    touched.add(k);
    path.push(peg(k));
  } while (k !== 0);
  d.circle(c, r, { role: 'grid', stroke: 1, at, dur: 0.3 });
  for (let i = 0; i < n; i++) {
    const p = peg(i);
    d.circle(p, 3.5, { role: 'ink', stroke: 1.5, at: at + 0.1, dur: 0.2, fill: touched.has(i) ? 'accent' : undefined, fillOpacity: 1 });
    if (o.labels !== false) {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      const lp: Pt = [c[0] + (r + 12) * Math.cos(a), c[1] + (r + 12) * Math.sin(a)];
      d.text(mid(lp, size), String(i === 0 ? n : i), { size, at: at + 0.2, dur: 0.2 });
    }
  }
  d.path(path, { role: 'primary', stroke: 2.5, at: at + 0.6, dur: (path.length - 1) * (o.every ?? 0.35) });
  return touched.size;
}
