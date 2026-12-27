/**
 * Drawing helpers for Class 5 Arts (Bansuri), chapters 1 to 9: visual art (1 to 5) and theatre (6 to 9).
 * Pure geometry on a `Draw`, in the kit's plain line-art style; no randomness, no React, no shared kit file changed.
 * Glyphs draw in the -1..1 unit box (y down); pass them to `glyph(d, g, { at, size })` from figures.ts.
 *
 * Colour is never the only signal: a colour is always named in words and tied to a thing (red like a tomato),
 * and a coloured area is shown by a hatch pattern (lines in one direction per colour).
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, front, thing, type Glyph } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`: a short bilingual text. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });
/** Text that reads the same in both languages (numbers, symbols). */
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

/** A numbered circle (a step badge) at `c`. */
export function badge(d: Draw, c: Pt, n: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, 10, { stroke: 2, dur: 0.3, ...o, at });
  d.text([c[0], c[1] + 5], String(n), { size: 13, dur: 0.2, ...o, at: at + 0.1 });
}

/** A rounded-corner box (a card, a frame, a sign board). */
export function box(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const r = Math.min(8, (b[0] - a[0]) / 4, (b[1] - a[1]) / 4);
  const pts: Pt[] = [
    ...arc([a[0] + r, a[1] + r], r, 180, 270, 4),
    ...arc([b[0] - r, a[1] + r], r, 270, 360, 4),
    ...arc([b[0] - r, b[1] - r], r, 0, 90, 4),
    ...arc([a[0] + r, b[1] - r], r, 90, 180, 4),
  ];
  d.poly(pts, { stroke: 2.5, dur: 0.5, ...o });
}

// ---------------------------------------------------------------------------------------------------
// Colour as patterns (chapter 2 colour wheel, and anywhere a colour must be shown).

/** The colours the book names, each tied to a thing a child knows and to a hatch direction (degrees). */
export const COLOURS = {
  red: { name: cap('Red', 'लाल'), like: cap('like a tomato', 'टमाटर जैसा'), angle: 0 },
  yellow: { name: cap('Yellow', 'पीला'), like: cap('like a banana', 'केले जैसा'), angle: 90 },
  blue: { name: cap('Blue', 'नीला'), like: cap('like the sky', 'आसमान जैसा'), angle: 45 },
  orange: { name: cap('Orange', 'नारंगी'), like: cap('like an orange', 'संतरे जैसा'), angle: 135 },
  green: { name: cap('Green', 'हरा'), like: cap('like a leaf', 'पत्ते जैसा'), angle: 20 },
  purple: { name: cap('Purple', 'बैंगनी'), like: cap('like a brinjal', 'बैंगन जैसा'), angle: 70 },
} as const;
export type ColourName = keyof typeof COLOURS;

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
    d.line([cx - ux * half, cy - uy * half], [cx + ux * half, cy + uy * half], { role: 'ink', stroke: 1, dur: 0.2, ...o, at: at + k * 0.02 });
    k++;
  }
}

/** Is point `p` inside the wedge of a circle (centre `c`, radius `r`) between angles a0 and a1 (degrees, a0 < a1)? */
function inWedge(p: Pt, c: Pt, r: number, a0: number, a1: number): boolean {
  const dx = p[0] - c[0];
  const dy = p[1] - c[1];
  if (Math.hypot(dx, dy) > r) return false;
  let a = (Math.atan2(dy, dx) * 180) / Math.PI;
  while (a < a0) a += 360;
  return a <= a1;
}

/**
 * One wedge of a colour wheel (angles in degrees, 0 = right, clockwise), filled with parallel hatch lines at
 * `angle`, `gap` apart. The lines are clipped to the wedge by stepping along each one.
 */
export function hatchWedge(d: Draw, c: Pt, r: number, a0: number, a1: number, angle: number, gap: number, o: Opts = {}): void {
  const a = (angle * Math.PI) / 180;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const at = o.at ?? d.t;
  let k = 0;
  for (let off = -r + gap / 2; off < r; off += gap) {
    const half = Math.sqrt(Math.max(0, r * r - off * off));
    const cx = c[0] - uy * off;
    const cy = c[1] + ux * off;
    let start: Pt | null = null;
    let last: Pt | null = null;
    const steps = 24;
    for (let i = 0; i <= steps; i++) {
      const t = -half + (2 * half * i) / steps;
      const p: Pt = [cx + ux * t, cy + uy * t];
      const inside = inWedge(p, c, r - 2, a0, a1);
      if (inside && !start) start = p;
      if (inside) last = p;
      if ((!inside || i === steps) && start && last) {
        if (Math.hypot(last[0] - start[0], last[1] - start[1]) > 2) {
          d.line(start, last, { role: 'ink', stroke: 1, dur: 0.15, ...o, at: at + k * 0.02 });
          k++;
        }
        start = null;
        last = null;
      }
    }
  }
}

// ---------------------------------------------------------------------------------------------------
// Wheels and vehicles (chapter 1).

/** A wheel: a rim, a hub and `spokes` spokes. */
export function wheel(d: Draw, c: Pt, r: number, o: Opts & { spokes?: number } = {}): void {
  const at = o.at ?? d.t;
  const n = o.spokes ?? 6;
  d.circle(c, r, { stroke: 3, dur: 0.4, ...o, at });
  d.circle(c, Math.max(2, r * 0.15), { stroke: 2, dur: 0.2, ...o, at: at + 0.2 });
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    d.line([c[0] + r * 0.15 * Math.cos(a), c[1] + r * 0.15 * Math.sin(a)], [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], {
      stroke: 1.5,
      dur: 0.15,
      ...o,
      at: at + 0.3 + i * 0.03,
    });
  }
}

/** Curved "turning" marks beside a round thing (a wheel that spins). */
export function spinMarks(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.path(arc(c, r, 200, 250, 6), { role: 'primary', stroke: 2, ...o, at });
  d.path(arc(c, r, 20, 70, 6), { role: 'primary', stroke: 2, ...o, at: at + 0.2 });
}

/** A potter's wheel: a flat round top on a short stand, seen from the side; `c` is the middle of the top. */
export function potterWheel(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  d.poly(ellipse(c, r, r * 0.22, 24), { stroke: 3, dur: 0.5, ...o });
  d.line([c[0], c[1] + r * 0.22], [c[0], c[1] + r * 0.7], { stroke: 4, dur: 0.3, ...o });
  d.poly(ellipse([c[0], c[1] + r * 0.75], r * 0.55, r * 0.12, 16), { stroke: 2.5, dur: 0.3, ...o });
}

/** A small clay pot (matka) standing on `foot`, half-width `w`. */
export function clayPot(d: Draw, foot: Pt, w: number, h: number, o: Opts = {}): void {
  const [x, y] = foot;
  const body = arc([x, y - h * 0.42], w, 235, -55, 18, h * 0.42);
  const neck = w * 0.45;
  d.path([[x - neck, y - h * 0.9], ...body, [x + neck, y - h * 0.9]], { stroke: 3, dur: 0.6, ...o });
}

/** A bullock cart seen from the side: a box on one big wheel, with a pole in front. `g` is the ground y. */
export function cart(d: Draw, x: number, g: number, s: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const r = 22 * s;
  wheel(d, [x, g - r], r, { ...o, at, spokes: 8 });
  d.rect([x - 40 * s, g - r - 26 * s], [x + 40 * s, g - r - 6 * s], { stroke: 3, ...o, at: at + 0.4 });
  d.line([x + 40 * s, g - r - 10 * s], [x + 78 * s, g - r + 2 * s], { stroke: 3, ...o, at: at + 0.6 });
}

/** A giant wheel at a fair: a big wheel on two legs, with a cabin hanging at each spoke end. `c` is the hub. */
export function giantWheel(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  wheel(d, c, r, { ...o, at, spokes: 8 });
  d.line(c, [c[0] - r * 0.7, c[1] + r * 1.25], { stroke: 3, ...o, at: at + 0.3 });
  d.line(c, [c[0] + r * 0.7, c[1] + r * 1.25], { stroke: 3, ...o, at: at + 0.3 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const p: Pt = [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
    d.rect([p[0] - 6, p[1] + 2], [p[0] + 6, p[1] + 11], { stroke: 2, dur: 0.2, ...o, at: at + 0.6 + i * 0.05 });
  }
}

/** Where the parts of a bus sit, so lessons can point at its shapes. */
export interface BusShapes {
  body: [Pt, Pt];
  windows: Array<[Pt, Pt]>;
  door: [Pt, Pt];
  wheels: Pt[];
  r: number;
}

/** The shapes of a bus whose body runs from x0 to x1 and whose wheels touch the ground at y `g`. */
export function busShapes(x0: number, x1: number, g: number): BusShapes {
  const w = x1 - x0;
  const r = w * 0.085;
  const top = g - r - w * 0.36;
  const bottom = g - r * 0.6;
  const winTop = top + w * 0.06;
  const winBot = top + w * 0.17;
  const ww = w * 0.13;
  const windows: Array<[Pt, Pt]> = [0, 1, 2, 3].map(i => {
    const x = x0 + w * 0.05 + i * (ww + w * 0.04);
    return [[x, winTop], [x + ww, winBot]];
  });
  const door: [Pt, Pt] = [[x1 - w * 0.17, winTop], [x1 - w * 0.06, bottom - 2]];
  return { body: [[x0, top], [x1, bottom]], windows, door, wheels: [[x0 + w * 0.2, g - r], [x1 - w * 0.31, g - r]], r };
}

/** A bus drawn from its shapes: a rectangle body, square windows, a door and two round wheels. */
export function bus(d: Draw, x0: number, x1: number, g: number, o: Opts = {}): BusShapes {
  const s = busShapes(x0, x1, g);
  const at = o.at ?? d.t;
  d.rect(s.body[0], s.body[1], { stroke: 3, dur: 0.6, ...o, at });
  s.windows.forEach((wn, i) => d.rect(wn[0], wn[1], { stroke: 2, dur: 0.2, ...o, at: at + 0.5 + i * 0.1 }));
  d.rect(s.door[0], s.door[1], { stroke: 2, dur: 0.3, ...o, at: at + 0.9 });
  s.wheels.forEach((c, i) => wheel(d, c, s.r, { ...o, at: at + 1 + i * 0.2, spokes: 5 }));
  return s;
}

/** A flat, hatched shadow on the ground under something from x0 to x1 (the sun is up and to the left). */
export function groundShadow(d: Draw, x0: number, x1: number, g: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const pts = ellipse([(x0 + x1) / 2 + 14, g + 5], (x1 - x0) / 2 + 10, 6, 24);
  d.poly(pts, { role: 'grid', stroke: 1.5, dur: 0.4, ...o, at });
  for (let x = x0 + 4; x < x1 + 24; x += 8) d.line([x, g + 2], [x + 6, g + 8], { role: 'grid', stroke: 1, dur: 0.1, ...o, at: at + 0.3 });
}

/** An auto rickshaw: a curved roof, an open side, one wheel in front and one at the back. */
export const autoRickshaw: Glyph = p => {
  p.line([[-0.9, 0.55], [-0.95, -0.2], ...arc([-0.2, -0.2], 0.75, 180, 270, 6), [0.4, -0.95], [0.75, -0.3], [0.95, 0.1], [0.9, 0.55]], 'ink', 3, true);
  p.line([[0.4, -0.95], [0.45, 0.3]], 'ink', 2.5);
  p.line([[-0.6, -0.55], [0.1, -0.55], [0.1, 0.1], [-0.6, 0.1]], 'ink', 2, true);
  p.ring([-0.55, 0.65], 0.28, 'ink', 3);
  p.ring([0.6, 0.65], 0.28, 'ink', 3);
};

/** An aeroplane seen from the side. */
export const aeroplane: Glyph = p => {
  p.line([[-1, -0.1], [0.8, -0.1], [1, 0.05], [0.8, 0.2], [-0.8, 0.2]], 'ink', 3, true);
  p.line([[-0.15, 0.05], [-0.45, 0.75], [-0.2, 0.75], [0.25, 0.05]], 'ink', 2.5);
  p.line([[-0.75, -0.1], [-0.95, -0.6], [-0.75, -0.6], [-0.5, -0.1]], 'ink', 2.5);
};

/** A boat with a sail on water. */
export const sailBoat: Glyph = p => {
  p.line([[-0.9, 0.35], [0.9, 0.35], [0.6, 0.75], [-0.6, 0.75]], 'ink', 3, true);
  p.line([[0, 0.35], [0, -0.95]], 'ink', 2.5);
  p.line([[0.05, -0.85], [0.7, 0.2], [0.05, 0.2]], 'ink', 2.5, true);
  p.line(Array.from({ length: 9 }, (_, i) => [-1 + i / 4, 0.9 + 0.06 * Math.sin(i * 1.6)] as Pt), 'primary', 2);
};

/** A truck: a cab in front and a long box behind, on two wheels. */
export const truck: Glyph = p => {
  p.line([[-1, -0.6], [0.3, -0.6], [0.3, 0.45], [-1, 0.45]], 'ink', 3, true);
  p.line([[0.3, -0.25], [0.75, -0.25], [1, 0.1], [1, 0.45], [0.3, 0.45]], 'ink', 3, true);
  p.line([[0.45, -0.15], [0.7, -0.15], [0.85, 0.08], [0.45, 0.08]], 'ink', 2, true);
  p.ring([-0.6, 0.6], 0.22, 'ink', 3);
  p.ring([0.65, 0.6], 0.22, 'ink', 3);
};

/** A wheelchair seen from the side: a seat, a back, a big wheel and a small front wheel. */
export const wheelchair: Glyph = p => {
  p.ring([-0.1, 0.35], 0.6, 'ink', 3);
  p.ring([-0.1, 0.35], 0.08, 'ink', 2);
  p.ring([0.75, 0.82], 0.15, 'ink', 2.5);
  p.line([[-0.55, -0.95], [-0.45, 0], [0.55, 0], [0.75, 0.65]], 'ink', 3);
  p.line([[0.55, 0], [0.85, 0.25]], 'ink', 2.5);
};

/**
 * A bus stop shelter from x0 to x1 on the ground `g`: posts, a sloping roof (shade) and a bench.
 * Returns where the bench top and the roof are, for labels.
 */
export function busStop(d: Draw, x0: number, x1: number, g: number, o: Opts & { h?: number } = {}): { bench: Pt; roof: Pt } {
  const at = o.at ?? d.t;
  const h = o.h ?? 128;
  const top = g - h;
  d.line([x0 + 8, g], [x0 + 8, top + 6], { stroke: 3, dur: 0.3, ...o, at });
  d.line([x1 - 8, g], [x1 - 8, top - 2], { stroke: 3, dur: 0.3, ...o, at });
  d.poly([[x0 - 6, top + 8], [x1 + 6, top - 4], [x1 + 6, top - 12], [x0 - 6, top]], { stroke: 3, dur: 0.4, ...o, at: at + 0.3 });
  const by = g - Math.max(10, h * 0.24);
  const inset = Math.min(18, (x1 - x0) / 6);
  d.line([x0 + inset, by], [x1 - inset, by], { stroke: 4, dur: 0.3, ...o, at: at + 0.6 });
  d.line([x0 + inset + 6, by], [x0 + inset + 6, g], { stroke: 2.5, dur: 0.2, ...o, at: at + 0.7 });
  d.line([x1 - inset - 6, by], [x1 - inset - 6, g], { stroke: 2.5, dur: 0.2, ...o, at: at + 0.7 });
  return { bench: [(x0 + x1) / 2, by], roof: [(x0 + x1) / 2, top - 6] };
}

/** A ramp: a gentle slope from the ground at x0 up to a platform of height `h` at x1. */
export function ramp(d: Draw, x0: number, x1: number, g: number, h: number, o: Opts = {}): void {
  d.poly([[x0, g], [x1, g - h], [x1, g]], { stroke: 3, dur: 0.4, ...o });
}

// ---------------------------------------------------------------------------------------------------
// A bicycle and its parts (chapter 1: visual elements, patterns from parts, the puzzle).

export const BIKE_PARTS = ['backWheel', 'frontWheel', 'frame', 'seat', 'handlebar', 'pedal'] as const;
export type BikePart = (typeof BIKE_PARTS)[number];

/** Each bicycle part's name, in English and Hindi. */
export const BIKE_PART_NAMES: Record<BikePart, Bi> = {
  backWheel: cap('Back wheel', 'पिछला पहिया'),
  frontWheel: cap('Front wheel', 'अगला पहिया'),
  frame: cap('Frame', 'ढाँचा'),
  seat: cap('Seat', 'सीट'),
  handlebar: cap('Handlebar', 'हैंडल'),
  pedal: cap('Pedal', 'पेडल'),
};

/**
 * Draws one bicycle part as it sits on a bicycle whose back hub is at `c` (scale `s`; wheel radius 30 * s).
 * `shift` moves the part away from its place, and `o.move` can slide it back (the puzzle).
 */
export function bikePart(d: Draw, part: BikePart, c: Pt, s: number, o: Opts & { shift?: Pt } = {}): void {
  const [sx, sy] = o.shift ?? [0, 0];
  const q = (x: number, y: number): Pt => [c[0] + x * s + sx, c[1] + y * s + sy];
  const at = o.at ?? d.t;
  const base: Opts = { stroke: 3, dur: 0.4, ...o, at };
  if (part === 'backWheel' || part === 'frontWheel') {
    const cx = part === 'backWheel' ? 0 : 100;
    wheel(d, q(cx, 0), 30 * s, { ...base, spokes: 8 });
  } else if (part === 'frame') {
    d.poly([q(0, 0), q(38, 0), q(30, -42), q(82, -42), q(38, 0)], { ...base });
    d.line(q(0, 0), q(30, -42), base);
    d.line(q(82, -42), q(100, 0), base);
  } else if (part === 'seat') {
    d.line(q(30, -42), q(27, -52), base);
    d.poly([q(14, -54), q(38, -54), q(34, -50), q(18, -50)], { ...base, fill: 'tint', fillOpacity: 0.5 });
  } else if (part === 'handlebar') {
    d.line(q(82, -42), q(78, -58), base);
    d.path([q(66, -60), q(78, -58), q(90, -64)], base);
  } else {
    d.circle(q(38, 0), 8 * s, base);
    d.line(q(38, 0), q(48, 10), base);
    d.line(q(43, 10), q(54, 10), { ...base, stroke: 4 });
  }
}

/** A whole bicycle (every part in place). */
export function bicycle(d: Draw, c: Pt, s: number, o: Opts & { every?: number } = {}): void {
  const at = o.at ?? d.t;
  BIKE_PARTS.forEach((p, i) => bikePart(d, p, c, s, { ...o, at: at + i * (o.every ?? 0.3) }));
}

/** A bicycle bell (a part to make a pattern with). */
export const bell: Glyph = p => {
  p.line([[-0.7, 0.4], ...arc([0, 0.4], 0.7, 180, 360, 10, 1), [0.7, 0.4]], 'ink', 3, true);
  p.line([[-0.85, 0.4], [0.85, 0.4]], 'ink', 3);
  p.ring([0, 0.6], 0.15, 'ink', 2.5, true);
  p.line([[0, -0.6], [0, -0.9]], 'ink', 3);
};

/** A steering wheel (a part to make a pattern with). */
export const steeringWheel: Glyph = p => {
  p.ring([0, 0], 0.9, 'ink', 3);
  p.ring([0, 0], 0.25, 'ink', 2.5);
  p.line([[-0.9, 0], [-0.25, 0]], 'ink', 3);
  p.line([[0.25, 0], [0.9, 0]], 'ink', 3);
  p.line([[0, 0.25], [0, 0.9]], 'ink', 3);
};

/** A side mirror (a part to make a pattern with). */
export const sideMirror: Glyph = p => {
  p.line(arc([0, -0.3], 0.6, 0, 360, 16, 0.45), 'ink', 3, true);
  p.line([[0, 0.15], [0, 0.95]], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// People's faces and theatre things (chapters 3 and 6 to 9).

export type FaceKind = 'smile' | 'laugh' | 'sad' | 'angry' | 'scared' | 'wonder' | 'calm' | 'wink' | 'tongue' | 'tired';

/** A round face of radius r whose eyes and mouth show the feeling (never colour alone). */
export function face(d: Draw, at: Pt, r: number, kind: FaceKind, o: Opts = {}): void {
  const [x, y] = at;
  const k = r / 20;
  const op: Opts = { dur: 0.4, ...o, at: o.at ?? d.t };
  d.circle(at, r, { ...op, stroke: 3 });
  const eye = (dx: number, right: boolean): void => {
    const e: Pt = [x + dx * k, y - 5 * k];
    if (kind === 'calm' || kind === 'tired' || (kind === 'wink' && right)) d.line([e[0] - 3 * k, e[1]], [e[0] + 3 * k, e[1]], op);
    else if (kind === 'wonder' || kind === 'scared') d.circle(e, 3.2 * k, op);
    else d.circle(e, 1.8 * k, { ...op, fill: o.role ?? 'ink', fillOpacity: 1 });
  };
  eye(-7, false);
  eye(7, true);
  if (kind === 'angry') {
    d.line([x - 11 * k, y - 12 * k], [x - 3 * k, y - 8 * k], op);
    d.line([x + 11 * k, y - 12 * k], [x + 3 * k, y - 8 * k], op);
  }
  if (kind === 'sad' || kind === 'scared') {
    d.line([x - 11 * k, y - 8 * k], [x - 3 * k, y - 12 * k], op);
    d.line([x + 11 * k, y - 8 * k], [x + 3 * k, y - 12 * k], op);
  }
  const mouth: Record<FaceKind, Pt[]> = {
    smile: [[x - 8 * k, y + 5 * k], [x - 3 * k, y + 9 * k], [x + 3 * k, y + 9 * k], [x + 8 * k, y + 5 * k]],
    wink: [[x - 8 * k, y + 5 * k], [x - 3 * k, y + 9 * k], [x + 3 * k, y + 9 * k], [x + 8 * k, y + 5 * k]],
    tongue: [[x - 8 * k, y + 5 * k], [x + 8 * k, y + 5 * k]],
    laugh: [[x - 9 * k, y + 4 * k], [x - 5 * k, y + 12 * k], [x + 5 * k, y + 12 * k], [x + 9 * k, y + 4 * k], [x - 9 * k, y + 4 * k]],
    sad: [[x - 8 * k, y + 11 * k], [x - 3 * k, y + 6 * k], [x + 3 * k, y + 6 * k], [x + 8 * k, y + 11 * k]],
    angry: [[x - 8 * k, y + 10 * k], [x, y + 7 * k], [x + 8 * k, y + 10 * k]],
    scared: [[x - 6 * k, y + 10 * k], [x - 2 * k, y + 6 * k], [x + 2 * k, y + 10 * k], [x + 6 * k, y + 6 * k]],
    wonder: [[x - 3 * k, y + 7 * k], [x + 3 * k, y + 7 * k], [x + 3 * k, y + 13 * k], [x - 3 * k, y + 13 * k], [x - 3 * k, y + 7 * k]],
    calm: [[x - 6 * k, y + 8 * k], [x + 6 * k, y + 8 * k]],
    tired: [[x - 4 * k, y + 8 * k], [x + 4 * k, y + 8 * k], [x + 4 * k, y + 13 * k], [x - 4 * k, y + 13 * k], [x - 4 * k, y + 8 * k]],
  };
  d.path(mouth[kind], op);
  if (kind === 'tongue') d.path([[x - 3 * k, y + 5 * k], [x - 3 * k, y + 11 * k], [x + 3 * k, y + 11 * k], [x + 3 * k, y + 5 * k]], op);
}

/** A picture frame of a storyboard or comic, numbered in its corner. */
export function panel(d: Draw, a: Pt, b: Pt, n: number | null, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.rect(a, b, { stroke: 2.5, dur: 0.4, ...o, at });
  if (n !== null) badge(d, [a[0] + 11, a[1] + 11], n, { ...o, at: at + 0.2 });
}

/** A speech bubble (or thought bubble when `thought`) centred on `c`, its tail pointing at `tail`. */
export function bubble(d: Draw, c: Pt, w: number, h: number, tail: Pt, o: Opts & { thought?: boolean } = {}): void {
  const at = o.at ?? d.t;
  box(d, [c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { ...o, at });
  if (o.thought) {
    [0.35, 0.7].forEach((f, i) => d.circle([c[0] + (tail[0] - c[0]) * (0.6 + f * 0.4), c[1] + h / 2 + (tail[1] - c[1] - h / 2) * f], 3 - i, { stroke: 2, ...o, at: at + 0.3 }));
  } else {
    d.path([[c[0] - 6, c[1] + h / 2], tail, [c[0] + 6, c[1] + h / 2]], { stroke: 2.5, dur: 0.2, ...o, at: at + 0.3 });
  }
}

/** A stage seen from the audience: a floor line, side curtains and a top border. Returns the floor y. */
export function stage(d: Draw, x0: number, x1: number, top: number, floor: number, o: Opts = {}): number {
  const at = o.at ?? d.t;
  d.line([x0, floor], [x1, floor], { stroke: 3, dur: 0.4, ...o, at });
  d.line([x0, top], [x1, top], { stroke: 3, dur: 0.4, ...o, at });
  const fold = (x: number, dir: number): void => {
    d.path([[x, top], [x + dir * 22, top + (floor - top) * 0.45], [x + dir * 10, floor]], { role: 'primary', stroke: 2.5, dur: 0.4, ...o, at: at + 0.3 });
    d.line([x, top], [x, floor], { role: 'primary', stroke: 2.5, dur: 0.3, ...o, at: at + 0.3 });
    d.path([[x + dir * 8, top], [x + dir * 16, top + (floor - top) * 0.5], [x + dir * 6, floor]], { role: 'primary', stroke: 1.5, dur: 0.3, ...o, at: at + 0.4 });
  };
  fold(x0, 1);
  fold(x1, -1);
  return floor;
}

/** Rows of round heads seen from behind: the audience at the bottom of a picture. */
export function audience(d: Draw, x0: number, x1: number, y: number, n: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const step = (x1 - x0) / Math.max(1, n - 1);
  for (let i = 0; i < n; i++) {
    const x = x0 + i * step;
    d.circle([x, y], 8, { stroke: 2, dur: 0.2, ...o, at: at + i * 0.05 });
    d.path(arc([x, y + 18], 12, 200, 340, 6), { stroke: 2, dur: 0.2, ...o, at: at + i * 0.05 });
  }
}

/** A clock face with hands showing `h` o'clock (and `m` minutes). */
export function clock(d: Draw, c: Pt, r: number, h: number, m = 0, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { stroke: 2.5, dur: 0.3, ...o, at });
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    d.line([c[0] + r * 0.8 * Math.sin(a), c[1] - r * 0.8 * Math.cos(a)], [c[0] + r * 0.95 * Math.sin(a), c[1] - r * 0.95 * Math.cos(a)], { stroke: 1.5, dur: 0.1, ...o, at: at + 0.1 });
  }
  const ha = (((h % 12) + m / 60) / 12) * Math.PI * 2;
  const ma = (m / 60) * Math.PI * 2;
  d.line(c, [c[0] + r * 0.5 * Math.sin(ha), c[1] - r * 0.5 * Math.cos(ha)], { stroke: 3, dur: 0.2, ...o, at: at + 0.3 });
  d.line(c, [c[0] + r * 0.78 * Math.sin(ma), c[1] - r * 0.78 * Math.cos(ma)], { stroke: 2, dur: 0.2, ...o, at: at + 0.4 });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 2: climbers, mehndi, the colour wheel.

/** The primary colours in the book's order, and what two of them make (a secondary colour). */
export const PRIMARY: readonly ColourName[] = ['red', 'blue', 'yellow'];
export const SECONDARY_OF = {
  orange: ['red', 'yellow'],
  green: ['yellow', 'blue'],
  purple: ['red', 'blue'],
} as const satisfies Record<string, readonly [ColourName, ColourName]>;
export type SecondaryName = keyof typeof SECONDARY_OF;

/** The six colours round the wheel: each secondary sits between the two primaries that make it. */
export const WHEEL6: readonly ColourName[] = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];

/** The hatch directions that show a colour: one for a primary, the two crossed parents for a secondary. */
export function hatchAngles(c: ColourName): number[] {
  if (c === 'orange' || c === 'green' || c === 'purple') return SECONDARY_OF[c].map(p => COLOURS[p].angle);
  return [COLOURS[c].angle];
}

/**
 * A colour wheel of `colours` (3 or 6 wedges, the first at the top), each wedge hatched in its colour's pattern
 * and named outside the circle. `names: false` leaves the names off.
 */
export function colourWheel(d: Draw, c: Pt, r: number, colours: readonly ColourName[], o: Opts & { names?: boolean; every?: number } = {}): void {
  const at = o.at ?? d.t;
  const n = colours.length;
  const span = 360 / n;
  const every = o.every ?? 0.5;
  d.circle(c, r, { stroke: 2.5, dur: 0.4, ...o, at });
  colours.forEach((col, i) => {
    const a0 = -90 - span / 2 + i * span;
    const t = at + 0.3 + i * every;
    const rad = (a0 * Math.PI) / 180;
    d.line(c, [c[0] + r * Math.cos(rad), c[1] + r * Math.sin(rad)], { stroke: 2, dur: 0.2, ...o, at });
    hatchAngles(col).forEach(ang => hatchWedge(d, c, r, a0, a0 + span, ang, 7, { at: t }));
    if (o.names !== false) {
      const mid = ((a0 + span / 2) * Math.PI) / 180;
      const p: Pt = [c[0] + (r + 24) * Math.cos(mid), c[1] + (r + 20) * Math.sin(mid) + 5];
      d.text(p, COLOURS[col].name, { size: 13, dur: 0.3, ...o, at: t + 0.2 });
    }
  });
}

/** A climber: a stem that twists round a straight pole from `foot` up to height `h`, with leaves and curly tendrils. */
export function climber(d: Draw, foot: Pt, h: number, o: Opts & { pole?: boolean; turns?: number; bend?: number } = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = foot;
  const bend = o.bend ?? 0;
  if (o.pole !== false) d.line([x, y], [x, y - h], { role: 'grid', stroke: 4, dur: 0.4, ...o, at });
  const turns = o.turns ?? 3;
  const pts: Pt[] = Array.from({ length: 49 }, (_, i) => {
    const t = i / 48;
    return [x + 9 * Math.sin(t * Math.PI * 2 * turns) + bend * t * t, y - h * t] as Pt;
  });
  d.path(pts, { role: 'primary', stroke: 2.5, dur: 1.2, ...o, at: at + 0.3 });
  for (let k = 1; k <= turns * 2; k++) {
    const t = k / (turns * 2 + 1);
    const p = pts[Math.round(t * 48)] ?? foot;
    const side = k % 2 ? 1 : -1;
    const lc: Pt = [p[0] + side * 13, p[1] - 4];
    d.poly(ellipse(lc, 8, 4.5, 12), { role: 'primary', stroke: 1.8, dur: 0.2, ...o, at: at + 0.6 + k * 0.12 });
    const curl = Array.from({ length: 9 }, (_, j) => {
      const a = j * 0.8;
      const rr = 6 - j * 0.6;
      return [p[0] - side * (6 + rr * Math.cos(a)), p[1] + 6 - rr * Math.sin(a)] as Pt;
    });
    d.path(curl, { role: 'primary', stroke: 1.5, dur: 0.2, ...o, at: at + 0.7 + k * 0.12 });
  }
}

/** A window frame with two panes, from `a` (top left) to `b`. */
export function windowFrame(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.rect(a, b, { stroke: 4, dur: 0.4, ...o, at });
  d.line([(a[0] + b[0]) / 2, a[1]], [(a[0] + b[0]) / 2, b[1]], { stroke: 3, dur: 0.3, ...o, at: at + 0.2 });
  d.line([a[0] - 6, b[1]], [b[0] + 6, b[1]], { stroke: 4, dur: 0.3, ...o, at: at + 0.3 });
}

/** Slanting rain lines over a box. */
export function rainLines(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  let k = 0;
  for (let y = a[1] + 6; y < b[1] - 12; y += 22) {
    for (let x = a[0] + ((y / 22) % 2 ? 6 : 16); x < b[0] - 8; x += 22) {
      d.line([x + 4, y], [x - 2, y + 12], { role: 'primary', stroke: 1.8, dur: 0.15, ...o, at: at + k * 0.02 });
      k++;
    }
  }
}

/** An open hand, palm towards us, fingers up; `c` is the middle of the palm, `s` its half-width. */
export function hand(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  const [x, y] = c;
  const at = o.at ?? d.t;
  const fingers: Array<[number, number, number]> = [
    [-0.75, 1.55, -10],
    [-0.25, 1.95, -3],
    [0.25, 2.05, 3],
    [0.75, 1.7, 10],
  ];
  const pts: Pt[] = [[x - s, y + 1.4 * s], [x - s, y - 0.4 * s]];
  fingers.forEach(([fx, len, tilt]) => {
    const bx = x + fx * s;
    const a = (tilt * Math.PI) / 180;
    const top: Pt = [bx + Math.sin(a) * len * s, y - 0.4 * s - Math.cos(a) * len * s];
    pts.push([bx - 0.22 * s, y - 0.45 * s], [top[0] - 0.22 * s, top[1] + 0.1 * s], ...arc(top, 0.22 * s, 180, 360, 4), [bx + 0.22 * s, y - 0.45 * s]);
  });
  pts.push([x + s, y - 0.2 * s], [x + 1.5 * s, y - 0.9 * s], [x + 1.8 * s, y - 0.6 * s], [x + s, y + 0.6 * s], [x + s, y + 1.4 * s]);
  d.path(pts, { stroke: 2.5, dur: 0.8, ...o, at });
}

/** A mehndi cone: a thin paper cone, tip down at `tip`. */
export const mehndiCone: Glyph = p => {
  p.line([[-0.35, -1], [0.35, -1], [0, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.25, -0.6], [0.25, -0.6]], 'ink', 1.5);
};

/** A mortar and pestle (for grinding leaves into a paste). */
export const mortar: Glyph = p => {
  p.line(arc([0, -0.1], 0.8, 180, 0, 12, 0.85), 'ink', 3, true);
  p.line([[-0.85, -0.1], [0.85, -0.1]], 'ink', 3);
  p.line([[0.05, 0.2], [0.75, -0.95]], 'ink', 5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 3: shadows, shadow puppets, emojis, storyboards.

/** A shadow: a closed outline filled dark, drawn from unit-box points `pts` placed at `c` with half-size `s`. */
export function shadowShape(d: Draw, pts: readonly Pt[], c: Pt, s: number, o: Opts & { flip?: boolean } = {}): void {
  const k = o.flip ? -1 : 1;
  d.poly(
    pts.map(([x, y]) => [c[0] + k * x * s, c[1] + y * s] as Pt),
    { stroke: 1.5, fill: 'ink', fillOpacity: 0.7, dur: 0.5, ...o, at: o.at ?? d.t },
  );
}

/** Hand shadow of a flying bird: two hands crossed at the thumbs, fingers spread as wings. */
export const BIRD_SHADOW: readonly Pt[] = [
  [0, -0.38], [0.12, -0.26], [0.15, -0.1], [0.4, -0.3], [0.55, -0.55], [0.62, -0.38], [0.75, -0.62], [0.8, -0.44], [0.95, -0.6],
  [0.9, -0.34], [1, -0.38], [0.85, -0.08], [0.4, 0.1], [0.15, 0.15], [0.1, 0.5], [0, 0.4], [-0.1, 0.5], [-0.15, 0.15], [-0.4, 0.1],
  [-0.85, -0.08], [-1, -0.38], [-0.9, -0.34], [-0.95, -0.6], [-0.8, -0.44], [-0.75, -0.62], [-0.62, -0.38], [-0.55, -0.55],
  [-0.4, -0.3], [-0.15, -0.1], [-0.12, -0.26],
];

/** Hand shadow of a dog's head, facing right, with its mouth open. */
export const DOG_SHADOW: readonly Pt[] = [
  [-0.8, 0.7], [-0.8, -0.1], [-0.6, -0.5], [-0.45, -0.95], [-0.25, -0.5], [0.1, -0.45], [0.6, -0.3], [0.95, -0.15], [0.9, 0],
  [0.4, 0.06], [0.85, 0.22], [0.7, 0.36], [0, 0.3], [-0.2, 0.7],
];

/** Hand shadow of a rabbit's head, facing right, with two long ears. */
export const RABBIT_SHADOW: readonly Pt[] = [
  [-0.6, 0.7], [-0.7, 0.2], [-0.5, -0.1], [-0.6, -0.9], [-0.45, -0.95], [-0.3, -0.2], [-0.25, -0.95], [-0.1, -0.9], [-0.05, -0.15],
  [0.4, -0.05], [0.72, 0.15], [0.6, 0.3], [0.2, 0.4], [0, 0.7],
];

/** A torch lying on its side at `c`, shining to the right, with its beam as thin lines to `x1`. */
export function torch(d: Draw, c: Pt, x1: number, o: Opts & { beam?: number } = {}): void {
  const [x, y] = c;
  const at = o.at ?? d.t;
  const b = o.beam ?? 60;
  d.poly([[x - 26, y - 7], [x + 4, y - 7], [x + 14, y - 13], [x + 14, y + 13], [x + 4, y + 7], [x - 26, y + 7]], { stroke: 2.5, dur: 0.4, ...o, at });
  [-1, 0, 1].forEach((k, i) => d.line([x + 18, y + k * 8], [x1, y + k * b], { role: 'accent', stroke: 1.5, dash: true, dur: 0.4, ...o, at: at + 0.3 + i * 0.1 }));
}

/** A street light: a pole from the ground `g` up to `h`, a lamp at the top, and light rays below it. */
export function streetLight(d: Draw, x: number, g: number, h: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.line([x, g], [x, g - h], { stroke: 3, dur: 0.4, ...o, at });
  d.path([[x, g - h], [x + 22, g - h - 6], [x + 30, g - h]], { stroke: 3, dur: 0.3, ...o, at: at + 0.2 });
  d.poly([[x + 22, g - h], [x + 38, g - h], [x + 34, g - h + 8], [x + 26, g - h + 8]], { stroke: 2, fill: 'accent', fillOpacity: 0.4, dur: 0.2, ...o, at: at + 0.3 });
  [-18, 0, 18].forEach((dx, i) => d.line([x + 30 + dx * 0.3, g - h + 14], [x + 30 + dx, g - h + 34], { role: 'accent', stroke: 1.5, dur: 0.2, ...o, at: at + 0.4 + i * 0.05 }));
}

/** A shadow lying on the ground from the feet at `x` to `x + len` (negative to the left). */
export function groundShadowOf(d: Draw, x: number, g: number, len: number, o: Opts = {}): void {
  const mid: Pt = [x + len / 2, g + 3];
  d.poly(ellipse(mid, Math.abs(len) / 2, 4, 20), { stroke: 1, fill: 'ink', fillOpacity: 0.6, dur: 0.4, ...o, at: o.at ?? d.t });
}

/**
 * A shadow puppet seen on the screen: a side-facing figure with patterned clothes, pinned joints (small rings)
 * at the shoulder, elbow and knee, and two thin sticks held from below. Feet at `foot`, height `h`.
 */
export function shadowPuppet(d: Draw, foot: Pt, h: number, o: Opts & { joints?: boolean } = {}): void {
  const [x, y] = foot;
  const at = o.at ?? d.t;
  const k = h / 120;
  const P = (dx: number, dy: number): Pt => [x + dx * k, y - dy * k];
  d.circle(P(0, 108), 10 * k, { stroke: 2.5, dur: 0.3, ...o, at });
  d.path([P(-4, 118), P(0, 124), P(5, 118)], { stroke: 2, dur: 0.2, ...o, at: at + 0.1 });
  const body: Pt[] = [P(-10, 96), P(10, 96), P(16, 52), P(-16, 52)];
  d.poly(body, { stroke: 2.5, dur: 0.3, ...o, at: at + 0.2 });
  [62, 72, 82].forEach((yy, i) => d.line(P(-13, yy), P(13, yy), { role: 'primary', stroke: 1.5, dur: 0.1, ...o, at: at + 0.3 + i * 0.05 }));
  const skirt: Pt[] = [P(-16, 52), P(16, 52), P(24, 4), P(-24, 4)];
  d.poly(skirt, { stroke: 2.5, dur: 0.3, ...o, at: at + 0.4 });
  [[-10, 44], [4, 34], [-8, 22], [8, 14]].forEach(([a, b], i) => d.circle(P(a ?? 0, b ?? 0), 3.5 * k, { role: 'accent', stroke: 1.5, dur: 0.1, ...o, at: at + 0.5 + i * 0.05 }));
  const sh = P(10, 92);
  const el = P(30, 70);
  const wr = P(46, 88);
  d.path([sh, el], { stroke: 4, dur: 0.2, ...o, at: at + 0.6 });
  d.path([el, wr], { stroke: 4, dur: 0.2, ...o, at: at + 0.7 });
  if (o.joints !== false) [sh, el].forEach((p, i) => d.circle(p, 3.5 * k, { role: 'accent', stroke: 2, dur: 0.1, ...o, at: at + 0.8 + i * 0.1 }));
  d.line(wr, [wr[0] + 4, y + 30 * k], { role: 'grid', stroke: 2, dur: 0.3, ...o, at: at + 1 });
  d.line(P(0, 70), [x + 2, y + 30 * k], { role: 'grid', stroke: 2, dur: 0.3, ...o, at: at + 1.1 });
}

/** A face that mixes two feelings: angry brows over a laughing mouth, or a tear on a smiling face. */
export function mixedFace(d: Draw, c: Pt, r: number, kind: 'angryLaugh' | 'crySmile', o: Opts = {}): void {
  const at = o.at ?? d.t;
  const k = r / 20;
  const [x, y] = c;
  face(d, c, r, kind === 'angryLaugh' ? 'laugh' : 'smile', { ...o, at });
  if (kind === 'angryLaugh') {
    d.line([x - 11 * k, y - 12 * k], [x - 3 * k, y - 8 * k], { stroke: 3, dur: 0.2, ...o, at: at + 0.4 });
    d.line([x + 11 * k, y - 12 * k], [x + 3 * k, y - 8 * k], { stroke: 3, dur: 0.2, ...o, at: at + 0.4 });
  } else {
    d.poly([[x - 7 * k, y - 1 * k], [x - 9 * k, y + 5 * k], [x - 7 * k, y + 7 * k], [x - 5 * k, y + 5 * k]], { role: 'primary', stroke: 2, fill: 'primary', dur: 0.2, ...o, at: at + 0.4 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Chapter 4: imaginary beings.

/** The parts of Navagunjara, in the order the book numbers them (page 34). */
export const NAVAGUNJARA_PARTS = ['crown', 'beak', 'neck', 'hump', 'belly', 'frontLeg', 'leftHind', 'rightHind', 'tail'] as const;
export type NavagunjaraPart = (typeof NAVAGUNJARA_PARTS)[number];

/** Where each part of Navagunjara sits on our drawing, in body units (body centre at 0,0; one unit is s/50). */
const NAVA_AT: Record<NavagunjaraPart | 'hand', Pt> = {
  crown: [63, -97],
  beak: [77, -79],
  neck: [52, -46],
  hump: [10, -30],
  belly: [-5, 8],
  frontLeg: [33, 40],
  leftHind: [-37, 40],
  rightHind: [-13, 40],
  tail: [-62, -40],
  hand: [86, -30],
};

/** The scene point of one part of a Navagunjara drawn at `c` with size `s`. */
export function navagunjaraAt(part: NavagunjaraPart | 'hand', c: Pt, s: number): Pt {
  const [x, y] = NAVA_AT[part];
  const k = s / 50;
  return [c[0] + x * k, c[1] + y * k];
}

/**
 * Navagunjara from Odisha, side view facing right: a rooster's crown, a parrot's beak, a peacock's neck, a bull's hump,
 * a lion's belly, an elephant's front leg, a tiger's and a deer's hind legs, a snake for a tail, and a human hand
 * raised in front holding a flower. `c` is the middle of the body, `s` about half the body length.
 */
export function navagunjara(d: Draw, c: Pt, s: number, o: Opts & { every?: number } = {}): void {
  const k = s / 50;
  const at = o.at ?? d.t;
  const e = o.every ?? 0.25;
  const P = (x: number, y: number): Pt => [c[0] + x * k, c[1] + y * k];
  const op = (i: number, extra: Opts = {}): Opts => ({ stroke: 2.5, dur: 0.4, ...o, ...extra, at: at + i * e });
  d.poly(ellipse(P(0, 0), 50 * k, 22 * k, 28), op(0));
  d.path(arc(P(10, -16), 16 * k, 200, 340, 8, 14 * k), op(1));
  d.path([P(36, -14), P(44, -40), P(54, -62), P(58, -76)], op(2, { stroke: 3 }));
  d.path([P(46, -10), P(52, -38), P(62, -60), P(66, -74)], op(2, { stroke: 3 }));
  const eyes: Pt[] = [P(48, -28), P(54, -44), P(60, -58)];
  eyes.forEach((p, i) => d.circle(p, 2.5 * k, op(2.2 + i * 0.2, { role: 'primary', stroke: 1.5 })));
  d.circle(P(63, -82), 9 * k, op(3));
  d.path([P(55, -88), P(57, -98), P(61, -92), P(64, -101), P(67, -92), P(71, -97), P(70, -88)], op(3, { role: 'accent' }));
  d.path([P(71, -85), P(81, -82), P(80, -74), P(72, -78)], op(3.2));
  d.circle(P(65, -84), 1.5 * k, op(3.2, { fill: o.role ?? 'ink', fillOpacity: 1 }));
  d.path([P(-48, -6), P(-60, -18), P(-56, -34), P(-68, -48), P(-62, -64)], op(4, { role: 'primary', stroke: 3 }));
  d.poly(ellipse(P(-61, -70), 5 * k, 7 * k, 10), op(4.2, { role: 'primary', stroke: 2 }));
  d.path([P(-61, -77), P(-61, -83), P(-58, -86)], op(4.3, { role: 'primary', stroke: 1.5 }));
  d.rect(P(26, 16), P(40, 56), op(5));
  [28.5, 33, 37.5].forEach((x, i) => d.path(arc(P(x, 56), 2.2 * k, 180, 360, 4), op(5.2 + i * 0.1, { stroke: 1.5 })));
  d.path([P(-34, 16), P(-38, 40), P(-40, 56)], op(6, { stroke: 4 }));
  [26, 36, 46].forEach((y, i) => d.line(P(-41, y), P(-33, y - 2), op(6.2 + i * 0.1, { stroke: 1.5 })));
  d.poly(ellipse(P(-40, 58), 5 * k, 3 * k, 10), op(6.6));
  d.path([P(-14, 18), P(-12, 40), P(-14, 54)], op(7));
  d.poly([P(-17, 54), P(-11, 54), P(-14, 60)], op(7.2, { stroke: 1.5 }));
  d.path([P(42, 4), P(70, -4), P(84, -24)], op(8, { stroke: 3.5 }));
  thing(d, 'flower', { at: P(88, -40), size: 9 * k, start: at + 8.4 * e });
}

/** A worm burrowing through soil: a wavy body centred at `c`, about 2s long. */
export function earthworm(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  const pts = Array.from({ length: 17 }, (_, i) => [c[0] - s + (i / 16) * 2 * s, c[1] + 0.18 * s * Math.sin(i * 0.9)] as Pt);
  d.path(pts, { role: 'accent', stroke: 4, dur: 0.6, ...o, at: o.at ?? d.t });
}

/** A spider web: eight spokes and three rings round `c`. */
export function spiderWeb(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    d.line(c, [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)], { stroke: 1.5, dur: 0.2, ...o, at: at + i * 0.03 });
  }
  [0.35, 0.65, 0.95].forEach((f, j) => {
    const ring = Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return [c[0] + r * f * Math.cos(a), c[1] + r * f * Math.sin(a)] as Pt;
    });
    d.poly(ring, { stroke: 1.5, dur: 0.3, ...o, at: at + 0.3 + j * 0.1 });
  });
}

/**
 * An imaginary being made of three parts stacked: a lion's head on top, a person's body in the middle, and tree
 * roots as feet. `foot` is where the roots meet the ground; `h` its height.
 */
export function rootLion(d: Draw, foot: Pt, h: number, o: Opts = {}): void {
  const [x, y] = foot;
  const k = h / 160;
  const at = o.at ?? d.t;
  const P = (dx: number, dy: number): Pt => [x + dx * k, y - dy * k];
  const op = (t: number, extra: Opts = {}): Opts => ({ stroke: 2.5, dur: 0.4, ...o, ...extra, at: at + t });
  [-24, -10, 6, 20].forEach((dx, i) => d.path([P(0, 40), P(dx * 0.5, 20), P(dx, 4), P(dx * 1.3, 0)], op(0.1 * i, { role: 'primary' })));
  d.poly([P(-14, 100), P(14, 100), P(12, 40), P(-12, 40)], op(0.5));
  d.path([P(-14, 96), P(-34, 70), P(-30, 52)], op(0.7));
  d.path([P(14, 96), P(34, 70), P(30, 52)], op(0.7));
  d.circle(P(0, 124), 16 * k, op(1));
  const mane = Array.from({ length: 19 }, (_, i) => {
    const a = (i / 18) * Math.PI * 2;
    const r = (i % 2 ? 22 : 27) * k;
    return [x + r * Math.cos(a), y - 124 * k + r * Math.sin(a)] as Pt;
  });
  d.path(mane, op(1.2, { role: 'accent', stroke: 2 }));
  d.circle(P(-6, 128), 1.8 * k, op(1.4, { fill: o.role ?? 'ink', fillOpacity: 1 }));
  d.circle(P(6, 128), 1.8 * k, op(1.4, { fill: o.role ?? 'ink', fillOpacity: 1 }));
  d.path([P(-5, 118), P(0, 115), P(5, 118)], op(1.5, { stroke: 2 }));
}

// ---------------------------------------------------------------------------------------------------
// Chapter 5: posters and design.

/** Rows of short grey lines that stand for small print, from `x0` to `x1`, starting at `y`. */
export function smallPrint(d: Draw, x0: number, x1: number, y: number, rows: number, o: Opts & { gap?: number } = {}): void {
  const at = o.at ?? d.t;
  const gap = o.gap ?? 8;
  for (let i = 0; i < rows; i++) {
    const end = i === rows - 1 ? x0 + (x1 - x0) * 0.6 : x1;
    d.line([x0, y + i * gap], [end, y + i * gap], { role: 'grid', stroke: 2, dur: 0.15, ...o, at: at + i * 0.05 });
  }
}

/** A newspaper page: a big bold headline bar, a picture box, and columns of small print. */
export function newspaper(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x0, y0] = a;
  const [x1, y1] = b;
  const w = x1 - x0;
  d.rect(a, b, { stroke: 2.5, dur: 0.4, ...o, at });
  d.rect([x0 + 8, y0 + 8], [x1 - 8, y0 + 26], { stroke: 1, fill: 'ink', fillOpacity: 0.8, dur: 0.3, ...o, at: at + 0.3 });
  d.rect([x0 + 8, y0 + 34], [x0 + w * 0.5, y0 + 34 + (y1 - y0) * 0.35], { stroke: 1.5, dur: 0.3, ...o, at: at + 0.5 });
  smallPrint(d, x0 + w * 0.5 + 6, x1 - 8, y0 + 38, 5, { ...o, at: at + 0.6, gap: 7 });
  smallPrint(d, x0 + 8, x1 - 8, y0 + 44 + (y1 - y0) * 0.35, Math.max(2, Math.floor((y1 - y0 - 52 - (y1 - y0) * 0.35) / 7)), { ...o, at: at + 0.8, gap: 7 });
}

/** A strong underline (emphasis) under a word from `x0` to `x1` at `y`. */
export function underline(d: Draw, x0: number, x1: number, y: number, o: Opts = {}): void {
  d.line([x0, y], [x1, y], { role: 'accent', stroke: 4, dur: 0.3, ...o, at: o.at ?? d.t });
}

// ---------------------------------------------------------------------------------------------------
// Chapters 6 to 9: theatre (Vidushaka, actors on a stage, sets and props).

/** The head of a front-view figure from figures.ts standing on `foot` with height `h`: its centre and radius. */
export function headOf(foot: Pt, h: number): { c: Pt; r: number } {
  const k = h / 135;
  return { c: [foot[0], foot[1] - 123 * k], r: 12 * k };
}

/** A feeling drawn inside the head of a front-view figure (eyes and mouth; never colour alone). */
export function faceOn(d: Draw, foot: Pt, h: number, kind: FaceKind, o: Opts = {}): void {
  const { c, r } = headOf(foot, h);
  const k = r / 20;
  const op: Opts = { dur: 0.3, stroke: 2, ...o, at: o.at ?? d.t };
  const eye = (dx: number): void => {
    if (kind === 'tired' || kind === 'calm') d.line([c[0] + (dx - 3) * k, c[1] - 4 * k], [c[0] + (dx + 3) * k, c[1] - 4 * k], op);
    else d.circle([c[0] + dx * k, c[1] - 4 * k], 2 * k, { ...op, fill: o.role ?? 'ink', fillOpacity: 1 });
  };
  eye(-7);
  eye(7);
  if (kind === 'angry') {
    d.line([c[0] - 11 * k, c[1] - 12 * k], [c[0] - 3 * k, c[1] - 8 * k], op);
    d.line([c[0] + 11 * k, c[1] - 12 * k], [c[0] + 3 * k, c[1] - 8 * k], op);
  }
  const mouth: Partial<Record<FaceKind, Pt[]>> = {
    smile: [[-8, 5], [-3, 9], [3, 9], [8, 5]],
    laugh: [[-9, 4], [-5, 11], [5, 11], [9, 4], [-9, 4]],
    sad: [[-8, 11], [-3, 7], [3, 7], [8, 11]],
    angry: [[-7, 10], [0, 7], [7, 10]],
    tired: [[-4, 6], [4, 6], [4, 13], [-4, 13], [-4, 6]],
    wonder: [[-3, 6], [3, 6], [3, 12], [-3, 12], [-3, 6]],
    calm: [[-6, 8], [6, 8]],
  };
  const m = mouth[kind] ?? mouth.smile ?? [];
  d.path(m.map(([x, y]) => [c[0] + x * k, c[1] + y * k] as Pt), op);
}

/** The back of a head (hair seen from behind): the figure has turned its back to the viewer. */
export function backOfHead(d: Draw, foot: Pt, h: number, o: Opts = {}): void {
  const { c, r } = headOf(foot, h);
  d.circle(c, r * 0.92, { role: 'ink', stroke: 1, fill: 'ink', fillOpacity: 0.75, dur: 0.3, ...o, at: o.at ?? d.t });
}

/** A jester's cap with three points and a bell on each tip, sitting on a head centred at `c` with radius `r`. */
export function jesterCap(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = c;
  const tips: Pt[] = [[x - r * 2, y - r * 1.4], [x, y - r * 2.6], [x + r * 2, y - r * 1.4]];
  d.path([[x - r * 1.05, y - r * 0.3], tips[0] as Pt, [x - r * 0.4, y - r * 0.95], tips[1] as Pt, [x + r * 0.4, y - r * 0.95], tips[2] as Pt, [x + r * 1.05, y - r * 0.3]], { role: 'accent', stroke: 2.5, dur: 0.5, ...o, at });
  d.line([x - r * 1.05, y - r * 0.3], [x + r * 1.05, y - r * 0.3], { role: 'accent', stroke: 2.5, dur: 0.2, ...o, at: at + 0.4 });
  tips.forEach((t, i) => d.circle(t, r * 0.28, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.8, dur: 0.15, ...o, at: at + 0.5 + i * 0.1 }));
}

/** Vidushaka, the jolly friend and guide from old Indian theatre: a waving figure with a jester's cap and a big laugh. */
export function vidushaka(d: Draw, foot: Pt, h: number, o: Opts & { pose?: 'wave' | 'armsOut' | 'namaste' | 'stand' } = {}): void {
  const at = o.at ?? d.t;
  front(d, { at: foot, pose: o.pose ?? 'wave', look: 'adult', height: h, start: at });
  const { c, r } = headOf(foot, h);
  faceOn(d, foot, h, 'laugh', { at: at + 0.6 });
  jesterCap(d, c, r, { at: at + 0.8 });
  const k = h / 135;
  const collar: Pt[] = [-14, -7, 0, 7, 14].map((dx, i) => [foot[0] + dx * k, foot[1] - (104 - (i % 2) * 8) * k] as Pt);
  d.path(collar, { role: 'accent', stroke: 2, dur: 0.3, at: at + 1 });
}

/** A chair seen from the side, standing on `foot`, its back on the left (or right when `flip`). */
export function chair(d: Draw, foot: Pt, s: number, o: Opts & { flip?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const f = o.flip ? -1 : 1;
  const [x, y] = foot;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o, at };
  d.line([x - f * s * 0.5, y - s], [x + f * s * 0.5, y - s], op);
  d.line([x - f * s * 0.5, y - s * 2], [x - f * s * 0.5, y], op);
  d.line([x + f * s * 0.5, y - s], [x + f * s * 0.5, y], op);
}

/** An open laptop sitting on `base` (a point on a table top). */
export function laptop(d: Draw, base: Pt, s: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = base;
  d.line([x - s, y], [x + s * 0.6, y], { stroke: 3, dur: 0.2, ...o, at });
  d.poly([[x - s, y], [x - s * 1.2, y - s * 1.1], [x + s * 0.2, y - s * 1.1], [x + s * 0.3, y]], { stroke: 2, dur: 0.3, ...o, at: at + 0.1 });
}

/** A short stack of files or papers lying on `base`. */
export function files(d: Draw, base: Pt, s: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  [0, 1, 2].forEach(i => d.rect([base[0] - s, base[1] - (i + 1) * s * 0.3], [base[0] + s, base[1] - i * s * 0.3], { stroke: 1.5, dur: 0.15, ...o, at: at + i * 0.08 }));
}

/** A king's crown centred at `c`: a costume clue for a story set long ago. */
export function crown(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  const [x, y] = c;
  d.poly([[x - s, y + s * 0.5], [x - s, y - s * 0.4], [x - s * 0.5, y + s * 0.05], [x, y - s * 0.6], [x + s * 0.5, y + s * 0.05], [x + s, y - s * 0.4], [x + s, y + s * 0.5]], { role: 'accent', stroke: 2.5, dur: 0.4, ...o, at: o.at ?? d.t });
}

/** A space helmet with an antenna centred at `c`: a costume clue for a story set in the future. */
export function spaceHelmet(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = c;
  d.circle(c, s, { stroke: 2.5, dur: 0.3, ...o, at });
  d.rect([x - s * 0.6, y - s * 0.35], [x + s * 0.6, y + s * 0.25], { stroke: 2, dur: 0.2, ...o, at: at + 0.2 });
  d.line([x, y - s], [x, y - s * 1.6], { stroke: 2, dur: 0.15, ...o, at: at + 0.3 });
  d.circle([x, y - s * 1.7], s * 0.14, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.8, dur: 0.1, ...o, at: at + 0.4 });
}

/** A little card held up in a scene, showing `text` (a price, a name, a time): words drawn instead of called out. */
export function card(d: Draw, c: Pt, text: string | Bi, o: Opts & { w?: number } = {}): void {
  const at = o.at ?? d.t;
  const w = o.w ?? 34;
  box(d, [c[0] - w / 2, c[1] - 11], [c[0] + w / 2, c[1] + 11], { ...o, at });
  label(d, [c[0], c[1] + 5], text, { size: 13, ...o, at: at + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 7: stitching, storyboards and the Raju story.

/** A sewing needle from its eye `a` to its tip `b`, with a thread trailing from the eye along `thread`. */
export function needle(d: Draw, a: Pt, b: Pt, thread: readonly Pt[] = [], o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.line(a, b, { stroke: 2.5, dur: 0.3, ...o, at });
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const e: Pt = [a[0] + Math.cos(ang) * 4, a[1] + Math.sin(ang) * 4];
  d.circle(e, 2.2, { stroke: 1.5, dur: 0.1, ...o, at: at + 0.2 });
  if (thread.length) d.path([e, ...thread], { role: 'accent', stroke: 2, dur: 0.5, ...o, at: at + 0.3 });
}

/** A running stitch (short dashes of thread) along `pts`. */
export function stitches(d: Draw, pts: readonly Pt[], o: Opts = {}): void {
  d.path(pts, { role: 'accent', stroke: 2.5, dash: true, dur: 0.6, ...o, at: o.at ?? d.t });
}

/** A piece of cloth from `a` to `b`, shown by a light diagonal weave so it does not read as paper. */
export function cloth(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.rect(a, b, { stroke: 2, dur: 0.3, ...o, at });
  const [x0, y0] = a;
  const [x1, y1] = b;
  for (let x = x0 + 10; x < x1; x += 10) d.line([x, y0 + 2], [Math.max(x0 + 2, x - (y1 - y0) * 0.3), y1 - 2], { role: 'grid', stroke: 1, dur: 0.05, ...o, at: at + 0.2 });
}

/** A delivery scooter standing on `foot` (between its wheels), facing right, with a box on the back. */
export function scooter(d: Draw, foot: Pt, s: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = foot;
  const r = s * 0.28;
  d.circle([x - s * 0.7, y - r], r, { stroke: 2.5, dur: 0.2, ...o, at });
  d.circle([x + s * 0.7, y - r], r, { stroke: 2.5, dur: 0.2, ...o, at: at + 0.1 });
  d.path([[x - s * 0.7, y - r], [x - s * 0.2, y - r * 1.2], [x + s * 0.35, y - r * 1.2], [x + s * 0.55, y - s * 1.1], [x + s * 0.75, y - s * 1.1]], { stroke: 3, dur: 0.4, ...o, at: at + 0.2 });
  d.path([[x - s * 0.95, y - r * 2.4], [x - s * 0.2, y - r * 2.4], [x - s * 0.2, y - r * 1.2]], { stroke: 2.5, dur: 0.3, ...o, at: at + 0.4 });
  d.rect([x - s * 0.95, y - r * 2.4 - s * 0.45], [x - s * 0.4, y - r * 2.4], { stroke: 2, dur: 0.2, ...o, at: at + 0.6 });
}

/** A folded paper chit with a mark on it, centred at `c`. */
export function chit(d: Draw, c: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = c;
  d.poly([[x - 12, y - 7], [x + 12, y - 9], [x + 13, y + 7], [x - 11, y + 8]], { stroke: 2, dur: 0.2, ...o, at });
  d.line([x - 6, y], [x + 6, y - 1], { stroke: 1.5, dur: 0.1, ...o, at: at + 0.1 });
}
