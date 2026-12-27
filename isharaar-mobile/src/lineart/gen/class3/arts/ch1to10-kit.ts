/**
 * Drawing helpers for Class 3 Arts (Bansuri – I), chapters 1 to 10: visual art (1 to 5) and music (6 to 10).
 * Pure geometry on a `Draw`, in the kit's plain line-art style; no randomness, no React, no shared kit file changed.
 * Glyphs draw in the -1..1 unit box (y down); pass them to `glyph(d, g, { at, size })` from figures.ts.
 *
 * Colour is never the only signal: a colour name is always written as a word and tied to an object (red like a
 * tomato), and a colour area is shown by a hatch pattern (lines in one direction per colour), so where two
 * colours overlap the picture shows a new, crossed pattern.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`: a short bilingual text. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });
/** Text that reads the same in both languages (numbers, bols written in Roman letters). */
export const same = (t: string): Bi => ({ en: t, hi: t });

/** A label (size 14 unless given) centred on `p`; `p` is near the text's baseline. */
export function label(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): void {
  d.text(p, text, { size: 14, ...o });
}

/** A quick check whose right answer sits at `slot` among the wrong ones (so answers do not always come first). */
export function ask(question: Bi, right: Bi, wrong: readonly Bi[], why: Bi, slot = 0): Check {
  const pos = Math.max(0, Math.min(slot, wrong.length));
  const options = [...wrong.slice(0, pos), right, ...wrong.slice(pos)];
  return { question, options, answer: options.indexOf(right), why };
}

/** An arrow from `a` to `b` with a small head. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const n = Math.hypot(dx, dy) || 1;
  const ux = dx / n;
  const uy = dy / n;
  const at = o.at ?? d.t;
  d.line(a, b, { stroke: 2.5, ...o, at });
  d.path(
    [
      [b[0] - ux * 9 - uy * 6, b[1] - uy * 9 + ux * 6],
      b,
      [b[0] - ux * 9 + uy * 6, b[1] - uy * 9 - ux * 6],
    ],
    { stroke: 2.5, ...o, at: at + 0.3, dur: 0.2 },
  );
}

/** A tick (a "yes" mark that is a shape, not only a colour). */
export function tick(d: Draw, c: Pt, o: Opts = {}): void {
  d.path([[c[0] - 8, c[1]], [c[0] - 2, c[1] + 7], [c[0] + 9, c[1] - 8]], { role: 'primary', stroke: 3.5, ...o });
}

/** A cross (a "no" mark). */
export function cross(d: Draw, c: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.line([c[0] - 7, c[1] - 7], [c[0] + 7, c[1] + 7], { role: 'accent', stroke: 3.5, ...o, at });
  d.line([c[0] + 7, c[1] - 7], [c[0] - 7, c[1] + 7], { role: 'accent', stroke: 3.5, ...o, at });
}

/** Points on an ellipse (closed when drawn with `poly`). */
export function ellipse(c: Pt, rx: number, ry: number, n = 28): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)] as Pt;
  });
}

// ---------------------------------------------------------------------------------------------------
// Lines (chapter 1, "Play with Lines").

/** The eight kinds of line the book asks for, in its order. */
export const LINE_KINDS = ['wavy', 'zigzag', 'dotted', 'dashed', 'standing', 'sleeping', 'sloping', 'swirling'] as const;
export type LineKind = (typeof LINE_KINDS)[number];

/** Each line kind's name, as the English and Hindi books print it. */
export const LINE_NAMES: Record<LineKind, Bi> = {
  wavy: cap('Wavy line', 'लहरदार रेखा'),
  zigzag: cap('Zigzag line', 'टेढ़ी-मेढ़ी रेखा'),
  dotted: cap('Dotted line', 'बिंदुदार रेखा'),
  dashed: cap('Dashed line', 'टूटी रेखा'),
  standing: cap('Standing line', 'खड़ी रेखा'),
  sleeping: cap('Sleeping line', 'पड़ी रेखा'),
  sloping: cap('Sloping line', 'तिरछी रेखा'),
  swirling: cap('Swirling line', 'घुमावदार रेखा'),
};

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Draws one kind of line inside a box. Wavy, zigzag, dotted, dashed and sleeping lines run across the middle;
 * a standing line runs down the middle; a sloping line goes corner to corner; a swirling line spirals out.
 */
export function drawLine(d: Draw, kind: LineKind, b: Box, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const st = o.stroke ?? 3;
  const base: Opts = { role: 'ink', ...o, stroke: st, at, dur: o.dur ?? 0.8 };
  const midY = b.y + b.h / 2;
  const midX = b.x + b.w / 2;
  if (kind === 'wavy') {
    const pts: Pt[] = Array.from({ length: 41 }, (_, i) => [b.x + (b.w * i) / 40, midY + (b.h / 2) * 0.8 * Math.sin((i / 40) * Math.PI * 4)] as Pt);
    d.path(pts, base);
  } else if (kind === 'zigzag') {
    const n = 8;
    const pts: Pt[] = Array.from({ length: n + 1 }, (_, i) => [b.x + (b.w * i) / n, i % 2 === 0 ? b.y + b.h * 0.1 : b.y + b.h * 0.9] as Pt);
    d.path(pts, base);
  } else if (kind === 'dotted') {
    const n = 11;
    for (let i = 0; i < n; i++) {
      d.circle([b.x + (b.w * i) / (n - 1), midY], st * 0.9, { ...base, fill: base.role, fillOpacity: 1, at: at + i * 0.05, dur: 0.15 });
    }
  } else if (kind === 'dashed') {
    const n = 7;
    const seg = b.w / (n * 2 - 1);
    for (let i = 0; i < n; i++) {
      const x = b.x + i * seg * 2;
      d.line([x, midY], [x + seg, midY], { ...base, at: at + i * 0.08, dur: 0.15 });
    }
  } else if (kind === 'standing') {
    d.line([midX, b.y], [midX, b.y + b.h], base);
  } else if (kind === 'sleeping') {
    d.line([b.x, midY], [b.x + b.w, midY], base);
  } else if (kind === 'sloping') {
    d.line([b.x + b.w * 0.15, b.y + b.h], [b.x + b.w * 0.85, b.y], base);
  } else {
    const r = Math.min(b.w, b.h) / 2;
    const pts: Pt[] = Array.from({ length: 61 }, (_, i) => {
      const t = i / 60;
      const a = t * Math.PI * 5;
      return [midX + r * t * Math.cos(a), midY + r * t * Math.sin(a)] as Pt;
    });
    d.path(pts, base);
  }
}

/** A wandering scribble (a line that goes where it likes), drawn slowly. */
export function scribble(d: Draw, c: Pt, w: number, h: number, o: Opts = {}): void {
  const pts: Pt[] = Array.from({ length: 121 }, (_, i) => {
    const t = (i / 120) * Math.PI * 2;
    return [c[0] + (w / 2) * (0.65 * Math.sin(3 * t) + 0.35 * Math.sin(8 * t + 1)), c[1] + (h / 2) * (0.6 * Math.cos(2 * t) + 0.4 * Math.sin(7 * t))] as Pt;
  });
  d.path(pts, { stroke: 2.5, dur: 1.4, ...o });
}

// ---------------------------------------------------------------------------------------------------
// Colour as patterns (chapter 1 overlap, and anywhere a colour must be shown).

/** The book's three starting colours, each tied to a thing a child knows and to a hatch direction (degrees). */
export const COLOURS = {
  red: { name: cap('Red', 'लाल'), like: cap('like a tomato', 'टमाटर जैसा'), angle: 0 },
  yellow: { name: cap('Yellow', 'पीला'), like: cap('like a banana', 'केले जैसा'), angle: 90 },
  blue: { name: cap('Blue', 'नीला'), like: cap('like the sky', 'आसमान जैसा'), angle: 45 },
} as const;
export type ColourName = keyof typeof COLOURS;

/** What two of the starting colours make where they overlap, each tied to a thing. */
export const MIXES = [
  { a: 'red', b: 'yellow', makes: cap('Orange', 'नारंगी'), like: cap('like an orange', 'संतरे जैसा') },
  { a: 'yellow', b: 'blue', makes: cap('Green', 'हरा'), like: cap('like a leaf', 'पत्ते जैसा') },
  { a: 'red', b: 'blue', makes: cap('Purple', 'बैंगनी'), like: cap('like a brinjal', 'बैंगन जैसा') },
] as const satisfies ReadonlyArray<{ a: ColourName; b: ColourName; makes: Bi; like: Bi }>;

/** Parallel lines across a circle, `gap` apart, at `angle` degrees: a circle coloured in as a pattern. */
export function hatchCircle(d: Draw, c: Pt, r: number, angle: number, gap: number, o: Opts = {}): void {
  const a = (angle * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const at = o.at ?? d.t;
  let k = 0;
  for (let off = -r + gap / 2; off < r; off += gap) {
    const half = Math.sqrt(Math.max(0, r * r - off * off));
    const cx = c[0] - uy * off;
    const cy = c[1] + ux * off;
    d.line([cx - ux * half, cy - uy * half], [cx + ux * half, cy + uy * half], { role: 'ink', stroke: 1, dur: 0.2, ...o, at: at + k * 0.03 });
    k++;
  }
}

/** Parallel lines across a rectangle at 0 (across), 90 (up and down) or 45 degrees (slanting). */
export function hatchRect(d: Draw, a: Pt, b: Pt, angle: 0 | 45 | 90, gap: number, o: Opts = {}): void {
  const [x0, y0] = a;
  const [x1, y1] = b;
  const at = o.at ?? d.t;
  const base: Opts = { role: 'ink', stroke: 1, dur: 0.2, ...o };
  if (angle === 0) {
    for (let y = y0 + gap / 2, k = 0; y < y1; y += gap, k++) d.line([x0, y], [x1, y], { ...base, at: at + k * 0.03 });
  } else if (angle === 90) {
    for (let x = x0 + gap / 2, k = 0; x < x1; x += gap, k++) d.line([x, y0], [x, y1], { ...base, at: at + k * 0.03 });
  } else {
    const w = x1 - x0;
    const h = y1 - y0;
    for (let s = gap, k = 0; s < w + h; s += gap, k++) {
      const p: Pt = [x0 + Math.max(0, s - h), y0 + Math.min(s, h)];
      const q: Pt = [x0 + Math.min(s, w), y0 + Math.max(0, s - w)];
      d.line(p, q, { ...base, at: at + k * 0.03 });
    }
  }
}

// ---------------------------------------------------------------------------------------------------
// Glyphs for chapter 1 (objects, the trace-cut-overlap objects, colours tied to things, bottles, clay).

/** A hammer (an object used for working). */
export const hammer: Glyph = p => {
  p.line([[-0.15, -0.3], [0.65, 0.95]], 'ink', 4);
  p.line([[-0.75, -0.55], [0.15, -1], [0.4, -0.55], [-0.5, -0.1]], 'ink', 3, true, 'tint');
};

/** An envelope (one of the book's three objects to trace). */
export const envelope: Glyph = p => {
  p.line([[-1, -0.6], [1, -0.6], [1, 0.6], [-1, 0.6]], 'ink', 3, true);
  p.line([[-1, -0.6], [0, 0.1], [1, -0.6]], 'ink', 2.5);
};

/** A spinning top (lattoo), a wooden toy. */
export const spinningTop: Glyph = p => {
  p.line([[-0.75, -0.35], [0.75, -0.35], [0.1, 0.85], [-0.1, 0.85]], 'ink', 3, true, 'tint');
  p.line([[-0.75, -0.35], ...arc([0, -0.35], 0.75, 180, 360, 10, 0.35), [0.75, -0.35]], 'ink', 3);
  p.line([[0, -0.7], [0, -1]], 'ink', 3);
  p.line([[-0.55, -0.1], [0.55, -0.1]], 'accent', 2);
  p.line([[0, 0.85], [0, 1]], 'ink', 2);
};

/** A tomato (red). */
export const tomato: Glyph = p => {
  p.line(arc([0, 0.15], 0.8, 0, 360, 18, 0.7), 'ink', 3, true, 'tint');
  p.line([[-0.35, -0.6], [0, -0.42], [0.35, -0.6]], 'primary', 2.5);
  p.line([[0, -0.5], [0, -0.85]], 'primary', 2.5);
};

/** An orange (the fruit). */
export const orangeFruit: Glyph = p => {
  p.ring([0, 0.15], 0.78, 'ink', 3, false);
  p.ring([0, -0.55], 0.05, 'ink', 2, true);
  p.line([[0.05, -0.6], [0.45, -0.95], [0.65, -0.7], [0.05, -0.6]], 'primary', 2, true, 'primary');
};

/** A brinjal (purple): a long, leaning oval with a green cap. */
export const brinjal: Glyph = p => {
  const a = (-35 * Math.PI) / 180;
  const body: Pt[] = Array.from({ length: 24 }, (_, i) => {
    const t = (i / 24) * Math.PI * 2;
    const x = 0.42 * Math.cos(t);
    const y = 0.8 * Math.sin(t);
    return [0.05 + x * Math.cos(a) - y * Math.sin(a), 0.15 + x * Math.sin(a) + y * Math.cos(a)] as Pt;
  });
  p.line(body, 'ink', 3, true);
  p.line([[-0.05, -0.75], [0.3, -0.55], [0.5, -0.4]], 'primary', 3);
  p.line([[0.4, -0.6], [0.65, -0.95]], 'primary', 3);
};

/** A bottle cap seen from the side, with a happy face (the cap who lost its bottle). */
export const bottleCap: Glyph = p => {
  p.line([[-0.8, -0.5], [0.8, -0.5], [0.8, 0.6], [-0.8, 0.6]], 'ink', 3, true);
  for (let i = 0; i < 7; i++) p.line([[-0.6 + i * 0.2, -0.5], [-0.6 + i * 0.2, -0.25]], 'grid', 1.5);
  p.ring([-0.3, 0.05], 0.07, 'ink', 2, true);
  p.ring([0.3, 0.05], 0.07, 'ink', 2, true);
  p.line(arc([0, 0.15], 0.25, 20, 160, 6), 'ink', 2);
};

/** A bottle outline from a list of half-widths down its height (neck first), standing on `foot`. */
export function bottleShape(d: Draw, foot: Pt, h: number, halfWidths: readonly number[], o: Opts = {}): { top: Pt } {
  const n = halfWidths.length - 1;
  const left: Pt[] = halfWidths.map((w, i) => [foot[0] - w, foot[1] - h + (h * i) / n] as Pt);
  const right: Pt[] = halfWidths.map((w, i) => [foot[0] + w, foot[1] - h + (h * i) / n] as Pt);
  d.poly([...left, ...right.reverse()], { stroke: 3, dur: 0.7, ...o });
  return { top: [foot[0], foot[1] - h] };
}

/** A small cap sitting on a bottle top. */
export function capOn(d: Draw, top: Pt, w: number, o: Opts = {}): void {
  d.rect([top[0] - w, top[1] - 10], [top[0] + w, top[1]], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, dur: 0.3, ...o });
}

/** A pot (matka) with a round body, a short neck and a lip: half-width `w`, standing on `foot`. */
export function pot(d: Draw, foot: Pt, w: number, h: number, o: Opts = {}): { mouth: Pt; mid: Pt } {
  const [x, y] = foot;
  const body = arc([x, y - h * 0.42], w, 235, -55, 22, h * 0.42);
  const neck = w * 0.45;
  const pts: Pt[] = [[x - neck, y - h * 0.88], ...body, [x + neck, y - h * 0.88]];
  d.path(pts, { stroke: 3, dur: 0.8, ...o });
  d.poly(ellipse([x, y - h * 0.9], neck * 1.25, Math.max(3, h * 0.05), 16), { stroke: 2.5, dur: 0.3, ...o, at: (o.at ?? d.t) + 0.6 });
  return { mouth: [x, y - h * 0.9], mid: [x, y - h * 0.42] };
}

/** A potter's wheel: a flat round top on a short stand, seen from the side; `c` is the middle of the top. */
export function potterWheel(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  d.poly(ellipse(c, r, r * 0.22, 24), { stroke: 3, dur: 0.5, ...o });
  d.line([c[0], c[1] + r * 0.22], [c[0], c[1] + r * 0.7], { stroke: 4, dur: 0.3, ...o });
  d.poly(ellipse([c[0], c[1] + r * 0.75], r * 0.55, r * 0.12, 16), { stroke: 2.5, dur: 0.3, ...o });
}

/** Curved "turning" marks beside a round thing (a wheel that spins). */
export function spinMarks(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.path(arc(c, r, 200, 250, 6, r * 0.35), { role: 'primary', stroke: 2, ...o, at });
  d.path(arc(c, r, -70, -20, 6, r * 0.35), { role: 'primary', stroke: 2, ...o, at: at + 0.2 });
}

/** A stick (the clay tool that adds dots and lines), from `a` to `b`. */
export function stickTool(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  d.line(a, b, { role: 'accent', stroke: 4, dur: 0.3, ...o });
}

// ---------------------------------------------------------------------------------------------------
// Plants (chapter 2): leaves, flowers, a jali (carved grill), a mortar and pestle.

/** Points round a leaf: pointed at both ends, `w` the half-width, `h` the half-length, turned by `tilt` degrees. */
export function leafPoints(c: Pt, w: number, h: number, tilt = 0, round = 0.8): Pt[] {
  const a = (tilt * Math.PI) / 180;
  const pts: Pt[] = [];
  const side = (sgn: number) => {
    for (let i = 0; i <= 10; i++) {
      const t = sgn > 0 ? i / 10 : 1 - i / 10;
      const y = -h + 2 * h * t;
      const half = w * Math.pow(Math.sin(Math.PI * t), round);
      pts.push([sgn * half, y]);
    }
  };
  side(1);
  side(-1);
  return pts.map(([x, y]) => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)] as Pt);
}

/** A leaf with its middle vein and side veins (the lines a child finds on a real leaf). */
export function leaf(d: Draw, c: Pt, w: number, h: number, o: Opts & { tilt?: number; veins?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const tilt = o.tilt ?? 0;
  const a = (tilt * Math.PI) / 180;
  const rot = (x: number, y: number): Pt => [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)];
  d.poly(leafPoints(c, w, h, tilt), { stroke: 2.5, dur: 0.6, ...o, at });
  if (o.veins === false) return;
  d.line(rot(0, -h), rot(0, h * 1.25), { stroke: 1.5, role: o.role ?? 'ink', at: at + 0.5, dur: 0.3 });
  [-0.45, -0.1, 0.25].forEach((t, i) => {
    const y = h * t;
    const half = w * 0.7 * Math.sin(Math.PI * (t + 1) / 2);
    d.line(rot(0, y + h * 0.18), rot(-half, y - h * 0.05), { stroke: 1.2, role: o.role ?? 'ink', at: at + 0.6 + i * 0.1, dur: 0.2 });
    d.line(rot(0, y + h * 0.18), rot(half, y - h * 0.05), { stroke: 1.2, role: o.role ?? 'ink', at: at + 0.6 + i * 0.1, dur: 0.2 });
  });
}

/** A flower: `n` oval petals round a centre of radius `r * 0.3`. */
export function flower(d: Draw, c: Pt, r: number, n = 6, o: Opts = {}): void {
  const at = o.at ?? d.t;
  for (let i = 0; i < n; i++) {
    const tilt = (360 / n) * i;
    const a = (tilt * Math.PI) / 180;
    const pc: Pt = [c[0] + Math.sin(a) * r * 0.62, c[1] - Math.cos(a) * r * 0.62];
    d.poly(leafPoints(pc, r * 0.28, r * 0.42, tilt, 0.6), { stroke: 2, dur: 0.3, ...o, at: at + i * 0.08 });
  }
  d.circle(c, r * 0.24, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.5, dur: 0.3, ...o, at: at + n * 0.08 });
}

/** A round-topped (arched) window outline from x0 to x1, bottom at y1, arch starting at yArch. */
export function archPoints(x0: number, x1: number, yArch: number, y1: number): Pt[] {
  const r = (x1 - x0) / 2;
  return [[x0, y1], [x0, yArch], ...arc([x0 + r, yArch], r, 180, 360, 16), [x1, yArch], [x1, y1]];
}

/** Is `p` inside an arched window? */
function insideArch(p: Pt, x0: number, x1: number, yArch: number, y1: number, pad: number): boolean {
  const r = (x1 - x0) / 2;
  const cx = x0 + r;
  if (p[0] < x0 + pad || p[0] > x1 - pad || p[1] > y1 - pad) return false;
  if (p[1] >= yArch) return true;
  return Math.hypot(p[0] - cx, p[1] - yArch) <= r - pad;
}

/** A jali: an arched window filled with a carved geometric pattern (rows of small diamonds or circles). */
export function jaliWindow(d: Draw, x0: number, x1: number, yArch: number, y1: number, o: Opts & { motif?: 'diamond' | 'circle'; gap?: number } = {}): void {
  const at = o.at ?? d.t;
  d.poly(archPoints(x0, x1, yArch, y1), { stroke: 3, dur: 0.6, ...o, at });
  const gap = o.gap ?? 16;
  const top = yArch - (x1 - x0) / 2;
  let k = 0;
  for (let y = top + gap * 0.8; y < y1; y += gap) {
    const row = Math.round((y - top) / gap);
    for (let x = x0 + gap / 2 + (row % 2 ? gap / 2 : 0); x < x1; x += gap) {
      if (!insideArch([x, y], x0, x1, yArch, y1, gap * 0.45)) continue;
      const s = gap * 0.32;
      const opts: Opts = { stroke: 1.5, role: o.role ?? 'ink', at: at + 0.5 + k * 0.01, dur: 0.2 };
      if (o.motif === 'circle') d.circle([x, y], s, opts);
      else d.poly([[x, y - s], [x + s, y], [x, y + s], [x - s, y]], opts);
      k++;
    }
  }
}

/** A mortar and pestle (for crushing leaves, flowers and fruit into colour). */
export const mortar: Glyph = p => {
  p.line(arc([0, -0.1], 0.8, 180, 0, 12, 0.85), 'ink', 3, true);
  p.line([[-0.85, -0.1], [0.85, -0.1]], 'ink', 3);
  p.line([[0.05, 0.2], [0.75, -0.95]], 'ink', 5);
};

// ---------------------------------------------------------------------------------------------------
// People (chapter 4): faces that differ, a dress with pattern bands, a hand.

export interface FaceLook {
  hair?: 'short' | 'long' | 'curly' | 'none';
  nose?: 'small' | 'long';
  eyes?: 'round' | 'narrow';
  glasses?: boolean;
  wide?: number;
}

/** A front-view face of radius `r` with eyes, eyebrows, nose, mouth, ears and hair; `look` makes faces differ. */
export function face(d: Draw, c: Pt, r: number, look: FaceLook = {}, o: { at?: number; every?: number; parts?: number } = {}): void {
  const at = o.at ?? d.t;
  const e = o.every ?? 0.25;
  const parts = o.parts ?? 6;
  const w = look.wide ?? 0.85;
  const [x, y] = c;
  d.poly(ellipse(c, r * w, r, 26), { stroke: 3, at });
  if (parts >= 2) {
    const ey = y - r * 0.15;
    [-1, 1].forEach(s => {
      if (look.eyes === 'narrow') d.line([x + s * r * 0.45 - 6, ey], [x + s * r * 0.45 + 6, ey], { stroke: 3, at: at + e });
      else d.circle([x + s * r * 0.35, ey], r * 0.09, { stroke: 2, fill: 'ink', fillOpacity: 0.9, at: at + e });
      d.line([x + s * r * 0.18, ey - r * 0.2], [x + s * r * 0.5, ey - r * 0.22], { stroke: 2, at: at + e });
      if (look.glasses) d.circle([x + s * r * 0.35, ey], r * 0.2, { stroke: 2, role: 'primary', at: at + e });
    });
    if (look.glasses) d.line([x - r * 0.15, ey], [x + r * 0.15, ey], { stroke: 2, role: 'primary', at: at + e });
  }
  if (parts >= 3) {
    d.poly(ellipse([x - r * w - 3, y], 4, r * 0.18, 10), { stroke: 2.5, at: at + 2 * e });
    d.poly(ellipse([x + r * w + 3, y], 4, r * 0.18, 10), { stroke: 2.5, at: at + 2 * e });
  }
  if (parts >= 4) {
    const nl = look.nose === 'long' ? 0.3 : 0.15;
    d.path([[x, y - r * 0.05], [x - r * 0.08, y + r * nl], [x + r * 0.06, y + r * nl]], { stroke: 2, at: at + 3 * e });
  }
  if (parts >= 5) d.path(arc([x, y + r * 0.28], r * 0.3, 25, 155, 8, r * 0.2), { stroke: 2.5, at: at + 4 * e });
  if (parts >= 6 && look.hair !== 'none') {
    if (look.hair === 'curly') {
      for (let i = 0; i < 7; i++) {
        const a = Math.PI + (Math.PI * i) / 6;
        d.circle([x + r * w * 0.95 * Math.cos(a), y - r * 0.35 + r * 0.75 * Math.sin(a)], r * 0.2, { stroke: 2.5, at: at + 5 * e + i * 0.05 });
      }
    } else {
      d.path(arc([x, y - r * 0.25], r * w * 1.02, 185, 355, 14, r * 0.82), { stroke: 4, at: at + 5 * e });
      if (look.hair === 'long') {
        d.path([[x - r * w, y - r * 0.4], [x - r * w * 1.1, y + r * 0.6], [x - r * w * 0.9, y + r * 1.1]], { stroke: 4, at: at + 5 * e });
        d.path([[x + r * w, y - r * 0.4], [x + r * w * 1.1, y + r * 0.6], [x + r * w * 0.9, y + r * 1.1]], { stroke: 4, at: at + 5 * e });
      }
    }
  }
}

export type BandPattern = 'dots' | 'zigzag' | 'wavy' | 'triangles' | 'circles';

/** One band of a repeating pattern from x0 to x1 around y (dots, zigzag, wavy line, triangles or circles). */
export function patternBand(d: Draw, kind: BandPattern, x0: number, x1: number, y: number, h: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const base: Opts = { role: 'primary', stroke: 2, ...o, at };
  if (kind === 'zigzag' || kind === 'wavy') {
    drawLine(d, kind, { x: x0, y: y - h / 2, w: x1 - x0, h }, base);
    return;
  }
  const n = Math.max(2, Math.floor((x1 - x0) / (h * 1.4)));
  for (let i = 0; i < n; i++) {
    const cx = x0 + ((x1 - x0) * (i + 0.5)) / n;
    const t = at + i * 0.06;
    if (kind === 'dots') d.circle([cx, y], h * 0.18, { ...base, fill: base.role, fillOpacity: 1, at: t, dur: 0.15 });
    if (kind === 'circles') d.circle([cx, y], h * 0.38, { ...base, at: t, dur: 0.2 });
    if (kind === 'triangles') d.poly([[cx - h * 0.45, y + h * 0.4], [cx + h * 0.45, y + h * 0.4], [cx, y - h * 0.4]], { ...base, at: t, dur: 0.2 });
  }
}

/** A frock (dress) outline centred on x, from the shoulders at y0 to the hem at y1, with pattern bands. */
export function frock(d: Draw, x: number, y0: number, y1: number, w: number, bands: readonly BandPattern[] = [], o: Opts = {}): void {
  const at = o.at ?? d.t;
  const waist = y0 + (y1 - y0) * 0.38;
  const pts: Pt[] = [
    [x - w * 0.3, y0], [x - w * 0.55, y0 + 10], [x - w * 0.42, y0 + 24], [x - w * 0.3, y0 + 18], [x - w * 0.28, waist],
    [x - w, y1], [x + w, y1],
    [x + w * 0.28, waist], [x + w * 0.3, y0 + 18], [x + w * 0.42, y0 + 24], [x + w * 0.55, y0 + 10], [x + w * 0.3, y0],
  ];
  d.poly(pts, { stroke: 3, dur: 0.8, ...o, at });
  d.path(arc([x, y0], w * 0.3, 0, 180, 8, 8), { stroke: 2.5, at: at + 0.4 });
  d.line([x - w * 0.28, waist], [x + w * 0.28, waist], { stroke: 2, at: at + 0.5 });
  bands.forEach((b, i) => {
    const y = waist + ((y1 - waist) * (i + 1)) / (bands.length + 1);
    const half = w * 0.28 + ((w - w * 0.28) * (y - waist)) / (y1 - waist);
    patternBand(d, b, x - half * 0.8, x + half * 0.8, y, 12, { at: at + 1 + i * 0.6 });
  });
}

/** An open hand (palm and five fingers), wrist at `wrist`, `k` the size (1 = a child's hand about 90 units tall). */
export function hand(d: Draw, wrist: Pt, k: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = wrist;
  d.line([x - 22 * k, y], [x - 26 * k, y - 38 * k], { stroke: 3, ...o, at });
  d.line([x + 22 * k, y], [x + 26 * k, y - 39 * k], { stroke: 3, ...o, at });
  const fingers: Array<[number, number, number]> = [
    [-20, -38, 32], [-7, -40, 40], [7, -40, 42], [20, -39, 36],
  ];
  fingers.forEach(([fx, fy, len], i) => {
    const bx = x + fx * k;
    const by = y + fy * k;
    d.path([[bx - 6 * k, by], [bx - 6 * k, by - len * k], ...arc([bx, by - len * k], 6 * k, 180, 360, 6), [bx + 6 * k, by]], { stroke: 3, ...o, at: at + 0.2 + i * 0.1 });
  });
  d.path([[x - 24 * k, y - 18 * k], [x - 44 * k, y - 34 * k], ...arc([x - 40 * k, y - 40 * k], 6 * k, 140, 320, 6), [x - 26 * k, y - 32 * k]], { stroke: 3, ...o, at: at + 0.7 });
}

// ---------------------------------------------------------------------------------------------------
// Festivals (chapter 5): dot grids for rangoli, a toran over a door, a paper lantern, a clay lamp, a bracelet.

/** The centres of an `n` x `n` grid of dots, `gap` apart, centred on c (row by row, top-left first). */
export function gridPoints(c: Pt, n: number, gap: number): Pt[] {
  const pts: Pt[] = [];
  const o = ((n - 1) * gap) / 2;
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) pts.push([c[0] - o + k * gap, c[1] - o + r * gap]);
  return pts;
}

/** Draws the dots of a grid (filled, so they read as dots, not rings). */
export function dotGrid(d: Draw, pts: readonly Pt[], o: Opts = {}): void {
  const at = o.at ?? d.t;
  pts.forEach((p, i) => d.circle(p, 3, { fill: 'ink', fillOpacity: 1, stroke: 1, dur: 0.1, ...o, at: at + i * 0.03 }));
}

/** Joins grid dots by index with straight lines, one stroke per pair (a rangoli by joining the dots). */
export function joinDots(d: Draw, pts: readonly Pt[], pairs: ReadonlyArray<readonly [number, number]>, o: Opts = {}): void {
  const at = o.at ?? d.t;
  pairs.forEach(([a, b], i) => {
    const p = pts[a];
    const q = pts[b];
    if (p && q) d.line(p, q, { role: 'primary', stroke: 3, dur: 0.25, ...o, at: at + i * 0.2 });
  });
}

/** A doorway with its frame, from x0 to x1, top at y0, standing on y1. */
export function doorway(d: Draw, x0: number, x1: number, y0: number, y1: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.path([[x0, y1], [x0, y0], [x1, y0], [x1, y1]], { stroke: 3, ...o, at });
  d.path([[x0 + 10, y1], [x0 + 10, y0 + 10], [x1 - 10, y0 + 10], [x1 - 10, y1]], { stroke: 2, role: 'grid', ...o, at: at + 0.3 });
}

/** A toran: a thread from a to b with flowers and leaves hanging in a repeating pattern (flower, leaf, flower ...). */
export function toran(d: Draw, a: Pt, b: Pt, n: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.line(a, b, { stroke: 2, ...o, at });
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const p: Pt = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    if (i % 2 === 0) flower(d, [p[0], p[1] + 10], 9, 5, { at: at + 0.3 + i * 0.15 });
    else leaf(d, [p[0], p[1] + 14], 5, 11, { at: at + 0.3 + i * 0.15, veins: false, role: 'primary' });
  }
}

/** A paper lantern (a rolled cylinder) centred on x, top y0, bottom y1, width w, with jali holes, a handle and tassels. */
export function lantern(d: Draw, x: number, y0: number, y1: number, w: number, o: Opts & { holes?: boolean; tassels?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const ry = w * 0.18;
  d.poly(ellipse([x, y0], w / 2, ry, 20), { stroke: 2.5, at });
  d.line([x - w / 2, y0], [x - w / 2, y1], { stroke: 2.5, at: at + 0.2 });
  d.line([x + w / 2, y0], [x + w / 2, y1], { stroke: 2.5, at: at + 0.2 });
  d.path(arc([x, y1], w / 2, 0, 180, 12, ry), { stroke: 2.5, at: at + 0.4 });
  if (o.holes !== false) {
    [-0.25, 0, 0.25].forEach((k, i) => {
      d.poly(leafPoints([x + k * w, (y0 + y1) / 2], w * 0.06, (y1 - y0) * 0.22, 0), { stroke: 2, role: 'accent', at: at + 0.6 + i * 0.1 });
    });
  }
  d.path(arc([x, y0], w * 0.35, 180, 360, 10, w * 0.4), { stroke: 2, at: at + 0.9 });
  if (o.tassels !== false) {
    [-0.35, -0.12, 0.12, 0.35].forEach((k, i) => d.line([x + k * w, y1 + ry * 0.8], [x + k * w, y1 + ry * 0.8 + 26], { stroke: 2, role: 'primary', at: at + 1.1 + i * 0.08 }));
  }
}

/** A clay lamp (deepak) seen from the side, base centre at foot, with an optional flame and painted dots. */
export function deepak(d: Draw, foot: Pt, w: number, o: Opts & { flame?: boolean; dots?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = foot;
  const h = w * 0.42;
  const body: Pt[] = [...arc([x, y - h], w / 2, 180, 0, 14, h), [x + w / 2 + w * 0.18, y - h - w * 0.06]];
  d.path(body, { stroke: 3, ...o, at });
  d.line([x - w / 2, y - h], [x + w / 2 + w * 0.18, y - h - w * 0.06], { stroke: 2.5, ...o, at: at + 0.3 });
  if (o.dots) [-0.25, 0, 0.25].forEach((k, i) => d.circle([x + k * w, y - h * 0.45], w * 0.04, { fill: 'accent', fillOpacity: 1, role: 'accent', at: at + 0.5 + i * 0.1 }));
  if (o.flame) {
    const fx = x + w / 2 + w * 0.1;
    const fy = y - h - w * 0.06;
    d.poly([[fx, fy - w * 0.4], [fx + w * 0.1, fy - w * 0.12], [fx, fy], [fx - w * 0.1, fy - w * 0.12]], { stroke: 2, role: 'accent', fill: 'accent', fillOpacity: 0.5, at: at + 0.8 });
  }
}

/** A paper bracelet (a band seen at a slant): two ellipses joined at the sides, with an optional pattern band. */
export function bracelet(d: Draw, c: Pt, rx: number, band: number, pattern?: BandPattern, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const ry = rx * 0.35;
  d.poly(ellipse([c[0], c[1] - band / 2], rx, ry, 24), { stroke: 2.5, ...o, at });
  d.line([c[0] - rx, c[1] - band / 2], [c[0] - rx, c[1] + band / 2], { stroke: 2.5, ...o, at: at + 0.2 });
  d.line([c[0] + rx, c[1] - band / 2], [c[0] + rx, c[1] + band / 2], { stroke: 2.5, ...o, at: at + 0.2 });
  d.path(arc([c[0], c[1] + band / 2], rx, 0, 180, 14, ry), { stroke: 2.5, ...o, at: at + 0.3 });
  if (pattern) patternBand(d, pattern, c[0] - rx * 0.75, c[0] + rx * 0.75, c[1] + ry * 0.9, band * 0.45, { at: at + 0.6 });
}

// ---------------------------------------------------------------------------------------------------
// Music (chapters 6 to 10). Sound is never assumed: a sound is drawn as the thing that moves (shaking lines beside
// it), a beat as a dot or block, a strong beat as a bigger dot, and a note's height as a step up or down.
// The Class 6 music kit (src/lineart/gen/arts/ch6to10-music.ts) is stable and imported read-only for matraRow,
// swarStairs, chips and its instrument glyphs.

/** Shaking marks on both sides of c (curved lines): "this thing is moving fast; you can feel it". */
export function vibes(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  [1, 1.35].forEach((k, i) => {
    d.path(arc(c, r * k, -35, 35, 6), { role: 'accent', stroke: 2, dur: 0.2, ...o, at: at + i * 0.15 });
    d.path(arc(c, r * k, 145, 215, 6), { role: 'accent', stroke: 2, dur: 0.2, ...o, at: at + i * 0.15 });
  });
}

/** The national flag on a pole standing at foot: three bands named in words (top, middle, bottom) and the wheel. */
export function flag(d: Draw, foot: Pt, h: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = foot;
  const w = h * 0.55;
  const fh = w * (2 / 3);
  const top = y - h;
  d.line([x, y], [x, top - 4], { stroke: 3, ...o, at });
  d.rect([x, top], [x + w, top + fh], { stroke: 2.5, ...o, at: at + 0.3 });
  d.line([x, top + fh / 3], [x + w, top + fh / 3], { stroke: 2, ...o, at: at + 0.5 });
  d.line([x, top + (2 * fh) / 3], [x + w, top + (2 * fh) / 3], { stroke: 2, ...o, at: at + 0.5 });
  hatchRect(d, [x, top], [x + w, top + fh / 3], 45, 5, { at: at + 0.6 });
  hatchRect(d, [x, top + (2 * fh) / 3], [x + w, top + fh], 90, 5, { at: at + 0.7 });
  const cc: Pt = [x + w / 2, top + fh / 2];
  d.circle(cc, fh / 7, { stroke: 1.5, role: 'primary', at: at + 0.9 });
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI * i) / 6;
    d.line([cc[0] - Math.cos(a) * (fh / 7), cc[1] - Math.sin(a) * (fh / 7)], [cc[0] + Math.cos(a) * (fh / 7), cc[1] + Math.sin(a) * (fh / 7)], { stroke: 1, role: 'primary', at: at + 1 });
  }
}

/** A clock dial showing a time span: the hand sweeps from 12 o'clock round to `seconds` (out of 60). */
export function timerDial(d: Draw, c: Pt, r: number, seconds: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { stroke: 3, ...o, at });
  for (let i = 0; i < 12; i++) {
    const a = (Math.PI * 2 * i) / 12;
    d.line([c[0] + Math.sin(a) * r * 0.85, c[1] - Math.cos(a) * r * 0.85], [c[0] + Math.sin(a) * r, c[1] - Math.cos(a) * r], { stroke: 2, at: at + 0.2 });
  }
  const end = -90 + (360 * seconds) / 60;
  d.poly([c, ...arc(c, r * 0.8, -90, end, 24)], { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.3, at: at + 0.5, dur: 1.2 });
  const a = (end * Math.PI) / 180;
  d.line(c, [c[0] + Math.cos(a) * r * 0.8, c[1] + Math.sin(a) * r * 0.8], { stroke: 3, at: at + 1.7 });
}

/** A row of beat dots from x0 to x1 at y; `strong` beats (1-based) are drawn bigger. Returns the dot centres. */
export function beatDots(d: Draw, n: number, x0: number, x1: number, y: number, o: Opts & { strong?: readonly number[]; gaps?: readonly number[]; every?: number } = {}): Pt[] {
  const at = o.at ?? d.t;
  const every = o.every ?? 0.3;
  const pts: Pt[] = [];
  const step = n > 1 ? (x1 - x0) / (n - 1) : 0;
  for (let i = 0; i < n; i++) {
    const p: Pt = [x0 + (o.gaps ? (o.gaps[i] ?? i) : i) * step, y];
    pts.push(p);
    const big = o.strong?.includes(i + 1);
    d.circle(p, big ? 10 : 6, { fill: big ? 'primary' : 'ink', fillOpacity: 1, role: big ? 'primary' : 'ink', stroke: 1, dur: 0.15, at: at + i * every });
  }
  return pts;
}

/** Damru: two drum heads joined at the waist, with two beads on strings that hit the heads when it is twisted. */
export const damru: Glyph = p => {
  p.line([[-0.5, -0.9], [0.5, -0.9], [0.08, 0], [0.5, 0.9], [-0.5, 0.9], [-0.08, 0]], 'ink', 2.5, true);
  p.line([[-0.5, -0.9], [0.5, -0.9]], 'ink', 3);
  p.line([[-0.5, 0.9], [0.5, 0.9]], 'ink', 3);
  p.line([[-0.1, 0], [-0.75, -0.2]], 'ink', 1.5);
  p.line([[0.1, 0], [0.75, 0.2]], 'ink', 1.5);
  p.ring([-0.8, -0.22], 0.09, 'accent', 2, true);
  p.ring([0.8, 0.22], 0.09, 'accent', 2, true);
};

/** Pakhavaj: a long barrel drum lying down, played with the hands on both heads. */
export const pakhavaj: Glyph = p => {
  p.line([[-0.85, -0.35], [-0.5, -0.55], [0.5, -0.55], [0.9, -0.4], [0.9, 0.4], [0.5, 0.55], [-0.5, 0.55], [-0.85, 0.35]], 'ink', 2.5, true);
  p.line([[-0.85, -0.35], [-0.85, 0.35]], 'ink', 3);
  p.line([[0.9, -0.4], [0.9, 0.4]], 'ink', 3);
  [-0.5, -0.2, 0.1, 0.4].forEach(x => p.line([[x, -0.55], [x + 0.15, 0.55]], 'primary', 1.2));
};

/** Manjeera: two small round cymbals joined by a string, struck together. */
export const manjeera: Glyph = p => {
  p.ring([-0.5, 0.35], 0.4, 'ink', 2.5);
  p.ring([-0.5, 0.35], 0.1, 'ink', 2, true);
  p.ring([0.5, 0.35], 0.4, 'ink', 2.5);
  p.ring([0.5, 0.35], 0.1, 'ink', 2, true);
  p.line([[-0.5, 0.25], [-0.3, -0.6], [0, -0.85], [0.3, -0.6], [0.5, 0.25]], 'primary', 1.5);
};

export type BodyBeat = 'clap' | 'snap' | 'stomp' | 'mouth' | 'rest';

/**
 * A body-percussion picture centred on c, about `s` units tall: two hands meeting (clap), thumb and finger with a
 * spark (snap), a foot on the floor with shaking lines (stomp: felt through the floor), puffed cheeks with a round
 * mouth (mouth sound: seen on the face), or open hands apart (rest: a silent beat).
 */
export function bodyBeat(d: Draw, kind: BodyBeat, c: Pt, s: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = c;
  const k = s / 90;
  if (kind === 'clap' || kind === 'rest') {
    const gap = kind === 'clap' ? 0 : 16 * k;
    [-1, 1].forEach(side => {
      const bx = x + side * (gap + 14 * k);
      d.path([[bx - 14 * k, y + 40 * k], [bx - 14 * k, y - 30 * k], ...arc([bx, y - 30 * k], 14 * k, 180, 360, 8), [bx + 14 * k, y + 40 * k]], { stroke: 2.5, ...o, at });
      d.path([[bx + side * 14 * k, y + 6 * k], [bx + side * 26 * k, y - 8 * k], [bx + side * 22 * k, y - 14 * k], [bx + side * 14 * k, y - 6 * k]], { stroke: 2.5, ...o, at });
    });
    if (kind === 'clap') vibes(d, [x, y - 10 * k], 30 * k, { at: at + 0.3 });
    return;
  }
  if (kind === 'snap') {
    d.path([[x - 20 * k, y + 40 * k], [x - 24 * k, y - 4 * k], [x - 6 * k, y - 30 * k], [x + 6 * k, y - 26 * k], [x + 2 * k, y - 4 * k], [x + 18 * k, y + 2 * k], [x + 18 * k, y + 40 * k]], { stroke: 2.5, ...o, at });
    [0, 60, 120].forEach((a, i) => {
      const r = ((a - 120) * Math.PI) / 180;
      d.line([x + 10 * k + Math.cos(r) * 14 * k, y - 34 * k + Math.sin(r) * 14 * k], [x + 10 * k + Math.cos(r) * 26 * k, y - 34 * k + Math.sin(r) * 26 * k], { role: 'accent', stroke: 2.5, at: at + 0.3 + i * 0.05 });
    });
    return;
  }
  if (kind === 'stomp') {
    d.path([[x - 10 * k, y - 40 * k], [x - 10 * k, y + 22 * k], [x - 28 * k, y + 30 * k], [x - 28 * k, y + 40 * k], [x + 26 * k, y + 40 * k], [x + 26 * k, y + 26 * k], [x + 10 * k, y + 18 * k], [x + 10 * k, y - 40 * k]], { stroke: 2.5, ...o, at });
    d.line([x - 44 * k, y + 42 * k], [x + 44 * k, y + 42 * k], { stroke: 3, role: 'grid', at: at + 0.2 });
    [-1, 1].forEach((side, i) => d.path([[x + side * 34 * k, y + 34 * k], [x + side * 40 * k, y + 26 * k], [x + side * 46 * k, y + 34 * k]], { role: 'accent', stroke: 2, at: at + 0.4 + i * 0.05 }));
    return;
  }
  d.circle(c, 34 * k, { stroke: 2.5, ...o, at });
  d.circle([x - 12 * k, y - 10 * k], 3 * k, { fill: 'ink', fillOpacity: 1, at: at + 0.1 });
  d.circle([x + 12 * k, y - 10 * k], 3 * k, { fill: 'ink', fillOpacity: 1, at: at + 0.1 });
  d.path(arc([x - 20 * k, y + 8 * k], 9 * k, 90, 270, 6), { stroke: 1.5, role: 'grid', at: at + 0.2 });
  d.path(arc([x + 20 * k, y + 8 * k], 9 * k, -90, 90, 6), { stroke: 1.5, role: 'grid', at: at + 0.2 });
  d.circle([x, y + 14 * k], 7 * k, { stroke: 2.5, at: at + 0.3 });
}

/** A heart outline centred on c, `r` across (for the heartbeat). */
export function heart(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const [x, y] = c;
  const pts: Pt[] = [];
  for (let i = 0; i <= 32; i++) {
    const t = (Math.PI * 2 * i) / 32;
    const hx = 16 * Math.sin(t) ** 3;
    const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push([x + (hx / 16) * r, y - (hy / 16) * r]);
  }
  d.poly(pts, { stroke: 3, ...o, at: o.at ?? d.t });
}

/** A bumblebee: striped round body, two wings, a sting. */
export const bee: Glyph = p => {
  p.line(ellipse([0, 0.2], 0.62, 0.42, 20), 'ink', 2.5, true);
  [-0.25, 0.05, 0.35].forEach(x => p.line([[x, -0.18], [x, 0.58]], 'ink', 3));
  p.line(ellipse([-0.25, -0.5], 0.28, 0.22, 12), 'ink', 2, true);
  p.line(ellipse([0.2, -0.55], 0.3, 0.24, 12), 'ink', 2, true);
  p.line([[0.62, 0.2], [0.85, 0.3]], 'ink', 2.5);
  p.ring([-0.68, 0.05], 0.14, 'ink', 2.5);
};

/** A rat or mouse: oval body, round ear, pointed nose, long curling tail. */
export const mouse: Glyph = p => {
  p.line([[0.75, 0.35], [0.2, -0.1], [-0.35, -0.05], [-0.6, 0.35], [0.75, 0.35]], 'ink', 2.5, true);
  p.ring([0.25, -0.2], 0.14, 'ink', 2.5);
  p.ring([0.55, 0.12], 0.04, 'ink', 2, true);
  p.line([[-0.6, 0.3], [-0.85, 0.1], [-0.9, -0.2], [-0.7, -0.35]], 'ink', 2);
};

/** A bullock cart seen from the side: a flat cart with a big spoked wheel and a pole to the bullock. */
export function cart(d: Draw, foot: Pt, w: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = foot;
  const r = w * 0.28;
  d.circle([x, y - r], r, { stroke: 3, ...o, at });
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI * i) / 4;
    d.line([x - Math.cos(a) * r, y - r - Math.sin(a) * r], [x + Math.cos(a) * r, y - r + Math.sin(a) * r], { stroke: 1.5, at: at + 0.2 });
  }
  d.rect([x - w * 0.45, y - r * 2 - 14], [x + w * 0.45, y - r * 2 + 2], { stroke: 2.5, ...o, at: at + 0.4 });
  d.line([x + w * 0.45, y - r * 2 - 4], [x + w * 0.85, y - r * 2 + 6], { stroke: 3, ...o, at: at + 0.6 });
}
