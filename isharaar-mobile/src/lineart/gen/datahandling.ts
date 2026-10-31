/**
 * Drawing helpers for data handling (Class 6 Maths chapter 4): tables, pictograph symbols that can be cut to
 * a part, and bar graphs that stand up or lie down. Pure: no React, no randomness.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arcPoints } from '@/lineart/geometry';
import { both, type Bi, type Pt, type Role } from '@/lineart/scene';

export type Label = string | Bi;

const bi = (l: Label): Bi => (typeof l === 'string' ? both(l) : l);

/** A label split on '\n' into lines (the same number of lines in both languages, or one line). */
export function labelLines(l: Label): Bi[] {
  const b = bi(l);
  const en = b.en.split('\n');
  const hi = b.hi.split('\n');
  if (en.length !== hi.length) {
    return [{ en: en.join(' '), hi: hi.join(' ') }];
  }
  return en.map((e, i) => ({ en: e, hi: hi[i] ?? e }));
}

/** Text of one or more lines, centred (vertically) on `p`. */
export function multiText(d: Draw, p: Pt, l: Label, o: Opts = {}): void {
  const lines = labelLines(l);
  const size = o.size ?? 16;
  const lh = size * 1.1;
  const top = p[1] - ((lines.length - 1) * lh) / 2 + size * 0.35;
  lines.forEach((line, i) => d.text([p[0], top + i * lh], line, o));
}

// ---------------------------------------------------------------- tables

export interface TableSpec {
  x: number;
  y: number;
  /** Column widths. */
  cols: readonly number[];
  rowH: number;
  /** Cell texts, row by row ('' leaves a cell empty). Row 0 is the header. */
  rows: ReadonlyArray<ReadonlyArray<Label>>;
  at?: number;
  /** Seconds between rows appearing. */
  every?: number;
  size?: number;
  /** Columns whose texts are not written (filled in later by the lesson). */
  blankCols?: readonly number[];
}

export interface TableOut {
  /** Centre of a cell. */
  cell: (r: number, c: number) => Pt;
  /** Top-left x of a column. */
  colX: (c: number) => number;
  /** Top y of a row. */
  rowY: (r: number) => number;
  right: number;
  bottom: number;
}

/** A ruled table with a shaded header row. Rows appear one after another. */
export function table(d: Draw, s: TableSpec): TableOut {
  const at = s.at ?? d.t;
  const every = s.every ?? 0.15;
  const size = s.size ?? 14;
  const xs = [s.x];
  s.cols.forEach(w => xs.push((xs[xs.length - 1] ?? s.x) + w));
  const right = xs[xs.length - 1] ?? s.x;
  const bottom = s.y + s.rows.length * s.rowH;
  const colX = (c: number) => xs[c] ?? s.x;
  const rowY = (r: number) => s.y + r * s.rowH;
  const cell = (r: number, c: number): Pt => [(colX(c) + colX(c + 1)) / 2, rowY(r) + s.rowH / 2];

  d.rect([s.x, s.y], [right, s.y + s.rowH], { role: 'ink', stroke: 1, fill: 'tint', fillOpacity: 0.9, at, dur: 0.3 });
  d.rect([s.x, s.y], [right, bottom], { role: 'ink', stroke: 1.5, at, dur: 0.5 });
  for (let c = 1; c < s.cols.length; c++) {
    d.line([colX(c), s.y], [colX(c), bottom], { role: 'grid', stroke: 1, at, dur: 0.4 });
  }
  for (let r = 1; r < s.rows.length; r++) {
    d.line([s.x, rowY(r)], [right, rowY(r)], { role: 'grid', stroke: 1, at, dur: 0.4 });
  }
  s.rows.forEach((row, r) => {
    row.forEach((text, c) => {
      const plain = bi(text);
      if (plain.en === '' || (r > 0 && s.blankCols?.includes(c))) {
        return;
      }
      multiText(d, cell(r, c), text, { size: r === 0 ? Math.min(size, 14) : size, at: at + 0.3 + r * every, dur: 0.2, stroke: 1 });
    });
  });
  return { cell, colX, rowY, right, bottom };
}

// ---------------------------------------------------------------- pictograph symbols

export type Glyph = 'face' | 'tri' | 'kite';

function outline(kind: Glyph, c: Pt, r: number): Pt[] {
  const [x, y] = c;
  if (kind === 'tri') {
    return [[x - r, y + r * 0.85], [x + r, y + r * 0.85], [x, y - r * 0.95]];
  }
  if (kind === 'kite') {
    return [[x, y - r], [x + r * 0.75, y], [x, y + r], [x - r * 0.75, y]];
  }
  return arcPoints(c, r, 90, 450, 20).slice(0, 20);
}

/** The part of a convex polygon left of the vertical line x = xMax. */
export function clipLeft(poly: readonly Pt[], xMax: number): Pt[] {
  const out: Pt[] = [];
  poly.forEach((p, i) => {
    const q = poly[(i + 1) % poly.length] ?? p;
    const pin = p[0] <= xMax + 1e-9;
    const qin = q[0] <= xMax + 1e-9;
    if (pin) {
      out.push(p);
    }
    if (pin !== qin) {
      const t = (xMax - p[0]) / (q[0] - p[0]);
      out.push([xMax, p[1] + t * (q[1] - p[1])]);
    }
  });
  return out;
}

export interface GlyphOpts {
  /** 1 is a whole symbol; 0.5 is its left half (cut straight down). */
  part?: number;
  at?: number;
  fill?: Role;
  role?: Role;
  dash?: boolean;
  hideAt?: number;
}

/** One pictograph symbol (a smiling face, a triangle or a kite), whole or cut to a part. */
export function glyph(d: Draw, kind: Glyph, c: Pt, r: number, o: GlyphOpts = {}): void {
  const part = Math.min(Math.max(o.part ?? 1, 0), 1);
  if (part <= 0) {
    return;
  }
  const at = o.at ?? d.t;
  const base = outline(kind, c, r);
  const minX = Math.min(...base.map(p => p[0]));
  const maxX = Math.max(...base.map(p => p[0]));
  const xMax = minX + part * (maxX - minX);
  const pts = part < 1 ? clipLeft(base, xMax) : base;
  const common = { at, dur: 0.2, hideAt: o.hideAt };
  d.poly(pts, { role: o.role ?? 'ink', stroke: 1.5, fill: o.fill ?? 'glow', fillOpacity: 0.85, dash: o.dash, ...common });
  const inside = (p: Pt) => p[0] <= xMax + 1e-9;
  if (kind === 'face') {
    const eyes: Pt[] = [[c[0] - r * 0.35, c[1] - r * 0.25], [c[0] + r * 0.35, c[1] - r * 0.25]];
    eyes.filter(inside).forEach(e => d.circle(e, Math.max(r * 0.12, 0.8), { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, ...common }));
    const smile = arcPoints(c, r * 0.55, 200, 340, 8).filter(inside);
    if (smile.length > 1) {
      d.path(smile, { role: 'ink', stroke: 1.2, ...common });
    }
  } else if (kind === 'kite') {
    const stick: [Pt, Pt] = [[c[0], c[1] - r], [c[0], c[1] + r]];
    if (inside(stick[0])) {
      d.line(stick[0], stick[1], { role: 'ink', stroke: 1, ...common });
    }
    const bar: [Pt, Pt] = [[c[0] - r * 0.75, c[1]], [Math.min(c[0] + r * 0.75, xMax), c[1]]];
    d.line(bar[0], bar[1], { role: 'ink', stroke: 1, ...common });
  }
}

export interface RowOpts extends Omit<GlyphOpts, 'part'> {
  r?: number;
  /** Distance between symbol centres. */
  gap?: number;
  /** Seconds between symbols. */
  every?: number;
}

/** A row of `count` symbols from left centre `p`; a fractional count ends with a part symbol. Returns the centres. */
export function glyphRow(d: Draw, kind: Glyph, p: Pt, count: number, o: RowOpts = {}): Pt[] {
  const r = o.r ?? 7;
  const gap = o.gap ?? r * 2.4;
  const at = o.at ?? d.t;
  const every = o.every ?? 0.08;
  const centres: Pt[] = [];
  const whole = Math.floor(count + 1e-9);
  const rest = count - whole;
  for (let i = 0; i < whole + (rest > 1e-9 ? 1 : 0); i++) {
    const c: Pt = [p[0] + r + i * gap, p[1]];
    centres.push(c);
    glyph(d, kind, c, r, { ...o, at: at + i * every, part: i < whole ? 1 : rest });
  }
  return centres;
}

// ---------------------------------------------------------------- bar graphs

export interface BarStyle {
  fill?: Role;
  dash?: boolean;
  /** Leave the bar out (an empty slot). */
  skip?: boolean;
}

export interface BarsSpec {
  /** Plot box: the value axis runs along `h` (standing bars) or `w` (lying bars). */
  x: number;
  y: number;
  w: number;
  h: number;
  values: readonly number[];
  labels: readonly Label[];
  max: number;
  /** A gridline every `step`. */
  step: number;
  /** Write a scale number every `labelEvery` (default: every step). */
  labelEvery?: number;
  /** Bars lie down, growing to the right (categories on the left). */
  horizontal?: boolean;
  at?: number;
  /** Seconds between bars. */
  every?: number;
  gap?: number;
  tickText?: (v: number) => string;
  /** Write the value at the end of each bar (or a custom text). */
  valueLabels?: boolean | ((v: number, i: number) => Label);
  style?: (i: number) => BarStyle;
  labelSize?: number;
  /** Draw only the axes, scale and category names. */
  noBars?: boolean;
  /** Leave out the scale numbers (a graph whose scale is to be found). */
  noScale?: boolean;
  /** Standing bars: every second category name sits one line lower, so long names do not touch. */
  stagger?: boolean;
}

export interface BarsOut {
  /** Scene coordinate (y for standing bars, x for lying bars) of value v. */
  pos: (v: number) => number;
  /** Centre of category i across the bars. */
  slot: (i: number) => number;
  /** Width of a bar. */
  bw: number;
  /** The end (top or right tip, centred) of bar i. */
  tip: (i: number) => Pt;
  /** The bar's rectangle as [corner at the axis, far corner]. */
  rect: (i: number) => [Pt, Pt];
}

/** The geometry of a bar graph, without drawing it (for lessons that draw parts of it themselves). */
export function barsLayout(s: BarsSpec): BarsOut {
  const n = s.values.length;
  const gap = s.gap ?? 0.35;
  if (s.horizontal) {
    const slotH = s.h / n;
    const bw = slotH * (1 - gap);
    // Category 0 at the bottom, as the textbook draws lying bars.
    const slot = (i: number) => s.y + s.h - (i + 0.5) * slotH;
    const pos = (v: number) => s.x + (v / s.max) * s.w;
    return {
      pos,
      slot,
      bw,
      tip: i => [pos(s.values[i] ?? 0), slot(i)],
      rect: i => [[s.x, slot(i) + bw / 2], [pos(s.values[i] ?? 0), slot(i) - bw / 2]],
    };
  }
  const slotW = s.w / n;
  const bw = slotW * (1 - gap);
  const slot = (i: number) => s.x + (i + 0.5) * slotW;
  const pos = (v: number) => s.y + s.h - (v / s.max) * s.h;
  return {
    pos,
    slot,
    bw,
    tip: i => [slot(i), pos(s.values[i] ?? 0)],
    rect: i => [[slot(i) - bw / 2, s.y + s.h], [slot(i) + bw / 2, pos(s.values[i] ?? 0)]],
  };
}

/** A bar graph with a scale, gridlines, category names and bars of equal width and equal gaps. */
export function bars(d: Draw, s: BarsSpec): BarsOut {
  const at = s.at ?? d.t;
  const every = s.every ?? 0.3;
  const lsize = s.labelSize ?? 12;
  const L = barsLayout(s);
  const labelEvery = s.labelEvery ?? s.step;
  const tick = s.tickText ?? ((v: number) => String(v));
  const bottom = s.y + s.h;
  d.line([s.x, s.y - 4], [s.x, bottom], { role: 'ink', stroke: 2.5, at, dur: 0.4 });
  d.line([s.x, bottom], [s.x + s.w + 4, bottom], { role: 'ink', stroke: 2.5, at, dur: 0.4 });
  const count = Math.round(s.max / s.step);
  for (let k = 0; k <= count; k++) {
    const v = k * s.step;
    const p = L.pos(v);
    const labelled = !s.noScale && Math.abs(v / labelEvery - Math.round(v / labelEvery)) < 1e-9;
    if (s.horizontal) {
      if (k > 0) {
        d.line([p, s.y], [p, bottom], { role: 'grid', stroke: 1, at: at + 0.2, dur: 0.3 });
      }
      if (labelled) {
        d.text([p, bottom + 15], tick(v), { size: 12, at: at + 0.2, dur: 0.2 });
      }
    } else {
      if (k > 0) {
        d.line([s.x, p], [s.x + s.w, p], { role: 'grid', stroke: 1, at: at + 0.2, dur: 0.3 });
      }
      if (labelled) {
        d.text([s.x - 5, p + 4], tick(v), { size: 12, anchor: 'end', at: at + 0.2, dur: 0.2 });
      }
    }
  }
  s.labels.forEach((label, i) => {
    if (s.horizontal) {
      const lines = labelLines(label);
      const lh = lsize * 1.1;
      lines.forEach((line, j) =>
        d.text([s.x - 6, L.slot(i) + lsize * 0.35 + (j - (lines.length - 1) / 2) * lh], line, { size: lsize, anchor: 'end', at: at + 0.3, dur: 0.2 }),
      );
    } else {
      const lines = labelLines(label);
      const drop = s.stagger && i % 2 === 1 ? lsize * 1.15 : 0;
      lines.forEach((line, j) => d.text([L.slot(i), bottom + 14 + drop + j * lsize * 1.1], line, { size: lsize, at: at + 0.3, dur: 0.2 }));
    }
  });
  if (!s.noBars) {
    s.values.forEach((v, i) => {
      const st = s.style?.(i) ?? {};
      if (st.skip) {
        return;
      }
      const [a, b] = L.rect(i);
      const t = at + 0.6 + i * every;
      if (v > 0) {
        // Drawn from the axis outwards, so the bar grows.
        const pts: Pt[] = s.horizontal ? [[a[0], a[1]], [a[0], b[1]], [b[0], b[1]], [b[0], a[1]]] : [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]];
        d.poly(pts, { role: 'ink', stroke: 1.5, fill: st.fill ?? 'primary', fillOpacity: 0.5, dash: st.dash, at: t, dur: 0.4 });
      }
      if (s.valueLabels) {
        const text = typeof s.valueLabels === 'function' ? s.valueLabels(v, i) : String(v);
        if (bi(text).en.trim() === '') {
          return;
        }
        const tip = L.tip(i);
        const p: Pt = s.horizontal ? [tip[0] + 5, tip[1] + 5] : [tip[0], tip[1] - 5];
        d.text(p, text, { size: 14, anchor: s.horizontal ? 'start' : 'middle', at: t + 0.3, dur: 0.2 });
      }
    });
  }
  return L;
}

/** A pictograph or bar graph key: "symbol = text", written from `p` (left end). */
export function glyphKey(d: Draw, kind: Glyph, p: Pt, text: Label, o: { at?: number; r?: number; part?: number } = {}): void {
  const r = o.r ?? 7;
  glyph(d, kind, [p[0] + r, p[1]], r, { at: o.at, part: o.part });
  d.text([p[0] + 2 * r + 4, p[1] + 5], typeof text === 'string' ? `= ${text}` : { en: `= ${text.en}`, hi: `= ${text.hi}` }, { size: 14, anchor: 'start', at: o.at, dur: 0.2 });
}
