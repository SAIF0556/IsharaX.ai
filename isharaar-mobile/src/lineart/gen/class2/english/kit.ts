/**
 * Drawing helpers for the Class 2 English (Mridang) picture lessons and quiz pictures: word cards, pointer labels,
 * speech bubbles, letter tiles, rows of pictures with their words, a bicycle with named parts, and `pic`, which draws
 * the picture for a word of the book (an animal, a kit thing or one of this unit's glyphs in `./glyphs`).
 * The generic helpers follow the Class 1 Mridang kit (`gen/class1/english/kit.ts`), so the two books look alike.
 * Pure geometry on top of `Draw` and `lineart/gen/figures.ts`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animal, arc, front, glyph, thing, THING_NAMES, type AnimalKind, type ThingName } from '@/lineart/gen/figures';
import { G, STANDING, type GName } from '@/lineart/gen/class2/english/glyphs';
import type { Bi, Pt } from '@/lineart/scene';

/** English and Hindi text. */
export const bi = (en: string, hi: string): Bi => ({ en, hi });
/** The same text in both languages (an English word being taught). */
export const w = (word: string): Bi => ({ en: word, hi: word });

const txt = (t: string | Bi): string => (typeof t === 'string' ? t : t.en.length >= t.hi.length ? t.en : t.hi);

/** A card with a centred word; the width follows the text. Returns the width. */
export function card(d: Draw, c: Pt, text: string | Bi, o: Opts & { w?: number; h?: number } = {}): number {
  const size = o.size ?? 18;
  const wd = o.w ?? Math.max(40, txt(text).length * size * 0.56 + 18);
  const h = o.h ?? size + 16;
  const at = o.at ?? d.t;
  d.rect([c[0] - wd / 2, c[1] - h / 2], [c[0] + wd / 2, c[1] + h / 2], { role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at, dur: 0.3, dash: o.dash, hideAt: o.hideAt, move: o.move });
  d.text([c[0], c[1] + size * 0.36], text, { size, at: at + 0.15, role: 'ink', hideAt: o.hideAt, move: o.move });
  return wd;
}

/** An arrow from a to b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 9;
  const at = o.at ?? d.t;
  d.line(a, b, { role: o.role ?? 'accent', stroke: o.stroke ?? 3, at, dur: 0.4, hideAt: o.hideAt, dash: o.dash });
  d.path([[b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)], b, [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)]], { role: o.role ?? 'accent', stroke: o.stroke ?? 3, at: at + 0.3, dur: 0.2, hideAt: o.hideAt });
}

/** A label joined to a point of the picture by a thin line (the word sits at `to`). */
export function pointTo(d: Draw, part: Pt, to: Pt, text: string | Bi, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const size = o.size ?? 16;
  const left = to[0] < part[0];
  const end: Pt = [to[0] + (left ? 4 : -4), to[1] - size * 0.3];
  d.line(part, end, { role: 'grid', stroke: 1.5, at, dur: 0.3 });
  d.circle(part, 3, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at, dur: 0.2 });
  d.text([to[0] + (left ? -2 : 2), to[1]], text, { size, at: at + 0.25, anchor: left ? 'end' : 'start' });
}

/** A word centred at `tc` joined by a thin line to a point of the picture (the line stops at the word's edge). */
export function callout(d: Draw, part: Pt, tc: Pt, text: string | Bi, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const size = o.size ?? 18;
  const end: Pt = part[1] > tc[1] ? [tc[0], tc[1] + 6] : [tc[0], tc[1] - size * 0.85];
  d.line(part, end, { role: 'grid', stroke: 1.5, at, dur: 0.3 });
  d.circle(part, 3, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at, dur: 0.2 });
  d.text(tc, text, { size, at: at + 0.25, role: o.role ?? 'ink' });
}

/** A tick and a cross (shapes differ, so colour is never the only signal). */
export function tick(d: Draw, c: Pt, at: number, s = 10): void {
  d.path([[c[0] - s, c[1]], [c[0] - s / 3, c[1] + s * 0.7], [c[0] + s, c[1] - s * 0.8]], { role: 'primary', stroke: 4, at, dur: 0.3 });
}
export function cross(d: Draw, c: Pt, at: number, s = 9): void {
  d.line([c[0] - s, c[1] - s], [c[0] + s, c[1] + s], { role: 'accent', stroke: 4, at, dur: 0.2 });
  d.line([c[0] - s, c[1] + s], [c[0] + s, c[1] - s], { role: 'accent', stroke: 4, at: at + 0.15, dur: 0.2 });
}

/** A speech bubble centred at `c` whose tail points to `tail`. */
export function say(d: Draw, c: Pt, text: string | Bi, tail: Pt, o: Opts & { w?: number } = {}): void {
  const size = o.size ?? 16;
  const wd = o.w ?? Math.max(54, txt(text).length * size * 0.54 + 20);
  const h = size + 18;
  const at = o.at ?? d.t;
  const x0 = c[0] - wd / 2;
  const x1 = c[0] + wd / 2;
  const y0 = c[1] - h / 2;
  const y1 = c[1] + h / 2;
  const below = tail[1] > y1;
  const bx = Math.min(x1 - 22, Math.max(x0 + 10, tail[0] - 6));
  const pts: Pt[] = below
    ? [[x0, y0], [x1, y0], [x1, y1], [bx + 14, y1], tail, [bx, y1], [x0, y1]]
    : [[x0, y0], [bx, y0], tail, [bx + 14, y0], [x1, y0], [x1, y1], [x0, y1]];
  d.poly(pts, { stroke: 2.5, at, dur: 0.4, hideAt: o.hideAt });
  d.text([c[0], c[1] + size * 0.36], text, { size, at: at + 0.3, hideAt: o.hideAt });
}

/**
 * A word as letter tiles centred at `c`. Tiles in `marks` are drawn in the accent colour with a thick dashed
 * border (the letters being taught). The tile at `gap` starts empty and its letter appears at `fillAt`.
 * Returns the tile centres.
 */
export function tiles(d: Draw, c: Pt, word: string, o: Opts & { gap?: number; fillAt?: number; tile?: number; marks?: readonly number[] } = {}): Pt[] {
  const s = o.tile ?? 28;
  const at = o.at ?? d.t;
  const n = word.length;
  const centres: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const x = c[0] + (i - (n - 1) / 2) * (s + 4);
    centres.push([x, c[1]]);
    const isGap = i === o.gap;
    const marked = o.marks?.includes(i) ?? false;
    d.rect([x - s / 2, c[1] - s / 2], [x + s / 2, c[1] + s / 2], { role: isGap || marked ? 'accent' : 'ink', stroke: isGap || marked ? 3 : 2, dash: isGap || marked, at: at + i * 0.1, dur: 0.2 });
    if (!isGap) {
      d.text([x, c[1] + s * 0.3], word[i] ?? '', { size: s * 0.75, at: at + i * 0.1 + 0.1, role: marked ? 'accent' : 'ink' });
    } else if (o.fillAt !== undefined) {
      d.text([x, c[1] + s * 0.3], word[i] ?? '', { size: s * 0.75, at: o.fillAt, role: 'accent' });
    }
  }
  return centres;
}

/** x positions of `n` things spread evenly around the middle, `step` apart. */
export const spread = (n: number, step = 100, mid = 160): number[] => Array.from({ length: n }, (_, i) => mid + (i - (n - 1) / 2) * step);

/**
 * A word with the letters from `from` to `to` (exclusive) drawn apart in the accent colour and underlined, so a
 * learner sees the shared letters (the "at" of cat, mat, rat). The centring is approximate.
 */
/** About how wide `text` is at `size` in the app's sans font: narrow letters (i, l, t...) count less, m and w more. */
export function textWidth(text: string, size: number): number {
  return [...text].reduce((sum, ch) => sum + size * (/[ijlI.,'!|]/.test(ch) ? 0.26 : /[ftr ]/.test(ch) ? 0.34 : /[mwMW]/.test(ch) ? 0.82 : /[A-Z]/.test(ch) ? 0.66 : 0.55), 0);
}

export function markedWord(d: Draw, c: Pt, word: string, from: number, to: number, o: Opts = {}): void {
  const size = o.size ?? 20;
  const at = o.at ?? d.t;
  const x0 = c[0] - textWidth(word, size) / 2;
  const a = x0 + textWidth(word.slice(0, from), size);
  const b = x0 + textWidth(word.slice(0, to), size);
  if (from > 0) {
    d.text([a, c[1]], word.slice(0, from), { size, at, anchor: 'end' });
  }
  d.text([a, c[1]], word.slice(from, to), { size, at, anchor: 'start', role: 'accent' });
  if (to < word.length) {
    d.text([b, c[1]], word.slice(to), { size, at, anchor: 'start' });
  }
  d.line([a, c[1] + 6], [b, c[1] + 6], { role: 'accent', stroke: 3, at: at + 0.2, dur: 0.2 });
}

/**
 * A row of pictures with their words under them. `mark` rings one picture (the answer); `part` marks the same
 * letters in every word (`[from, to]`, or a function of the word). Returns the x positions.
 */
export function picRow(d: Draw, words: readonly string[], o: { y?: number; size?: number; at?: number; every?: number; mark?: number; step?: number; gap?: number; text?: number; labels?: readonly string[]; part?: readonly [number, number] | ((word: string) => readonly [number, number]) } = {}): number[] {
  const at = o.at ?? d.t;
  const every = o.every ?? 0.5;
  const size = o.size ?? (words.length > 3 ? 24 : 30);
  const y = o.y ?? 95;
  const xs = spread(words.length, o.step ?? (words.length > 3 ? 76 : 100));
  const gap = o.gap ?? 40;
  const ts = o.text ?? (words.length > 3 ? 16 : 18);
  words.forEach((word, i) => {
    const t = at + i * every;
    const x = xs[i] ?? 0;
    pic(d, word, [x, y], size, t);
    const label = o.labels?.[i] ?? word;
    const part = typeof o.part === 'function' ? o.part(label) : o.part;
    if (part) {
      markedWord(d, [x, y + size + gap], label, part[0], part[1], { size: ts, at: t + 0.2 });
    } else {
      d.text([x, y + size + gap], label, { size: ts, at: t + 0.2 });
    }
  });
  if (o.mark !== undefined) {
    const x = xs[o.mark] ?? 0;
    const t = at + 0.3 + words.length * every;
    d.rect([x - size - 8, y - size - 8], [x + size + 8, y + size + gap + 10], { role: 'accent', dash: true, stroke: 3, at: t });
  }
  return xs;
}

/** Points of the bicycle, for labels. */
export interface BikePoints {
  seat: Pt;
  pedal: Pt;
  back: Pt;
  front: Pt;
  bell: Pt;
  handle: Pt;
  carrier: Pt;
  brake: Pt;
  tyre: Pt;
  frame: Pt;
  r: number;
}

/**
 * A side-view bicycle standing on `groundY`, centred on `cx`, `s` times its natural size (about 200 units long).
 * `parts` lists what to draw besides the frame and wheels: the carrier is optional. Returns the parts' points.
 */
export function bicycle(d: Draw, cx: number, groundY: number, s = 1, o: Opts & { carrier?: boolean } = {}): BikePoints {
  const at = o.at ?? d.t;
  const first = d.items.length;
  const r = 36 * s;
  const cy = groundY - r;
  const P = (x: number, y: number): Pt => [cx + x * s, cy + y * s];
  const back = P(-62, 0);
  const frontHub = P(62, 0);
  const crank = P(-8, 4);
  const seatTop = P(-24, -52);
  const head = P(40, -46);
  const wheel = (c: Pt, t: number) => {
    d.circle(c, r, { stroke: 3.5, at: t, dur: 0.4 });
    d.circle(c, r - 5 * s, { role: 'grid', stroke: 1.5, at: t, dur: 0.4 });
    [0, 60, 120].forEach(a => {
      const rad = (a * Math.PI) / 180;
      d.line([c[0] - (r - 5 * s) * Math.cos(rad), c[1] - (r - 5 * s) * Math.sin(rad)], [c[0] + (r - 5 * s) * Math.cos(rad), c[1] + (r - 5 * s) * Math.sin(rad)], { role: 'grid', stroke: 1.2, at: t + 0.2, dur: 0.2 });
    });
    d.circle(c, 3 * s, { stroke: 2, fill: 'ink', fillOpacity: 1, at: t + 0.2, dur: 0.2 });
  };
  wheel(back, at);
  wheel(frontHub, at + 0.1);
  const fr = { role: 'accent' as const, stroke: 4, dur: 0.4 };
  d.path([back, crank, head, P(34, -52), seatTop, back], { ...fr, at: at + 0.3 });
  d.line(crank, seatTop, { ...fr, at: at + 0.35 });
  d.line(head, frontHub, { ...fr, at: at + 0.4 });
  // Handle: stem up, bar back with a grip.
  d.path([head, P(38, -64), P(52, -66)], { stroke: 3.5, at: at + 0.5, dur: 0.3 });
  d.line(P(50, -66), P(62, -64), { stroke: 6, at: at + 0.55, dur: 0.2 });
  // Bell on the bar.
  d.circle(P(44, -72), 5 * s, { stroke: 2.5, at: at + 0.6, dur: 0.2 });
  // Brake lever under the bar and the brake at the front wheel.
  d.line(P(52, -62), P(60, -56), { stroke: 2.5, at: at + 0.6, dur: 0.2 });
  d.rect(P(49, -30), P(57, -22), { stroke: 2.5, at: at + 0.65, dur: 0.2 });
  // Seat.
  d.poly([P(-38, -58), P(-12, -60), P(-16, -54), P(-36, -53)], { stroke: 3, at: at + 0.6, dur: 0.3, fill: 'ink', fillOpacity: 0.6 });
  // Pedal: crank arm and pedal.
  d.line(crank, P(4, 18), { stroke: 3, at: at + 0.7, dur: 0.2 });
  d.line(P(-3, 19), P(11, 19), { stroke: 5, at: at + 0.75, dur: 0.2 });
  d.circle(crank, 7 * s, { stroke: 2.5, at: at + 0.7, dur: 0.2 });
  if (o.carrier !== false) {
    d.line(P(-86, -40), P(-30, -40), { stroke: 3, at: at + 0.8, dur: 0.3 });
    d.line(P(-80, -40), back, { stroke: 2, at: at + 0.85, dur: 0.2 });
  }
  if (o.move) {
    d.items.slice(first).forEach(item => {
      item.move = o.move;
    });
  }
  d.t = Math.max(d.t, at + 1);
  return {
    seat: P(-25, -58),
    pedal: P(11, 19),
    back,
    front: frontHub,
    bell: P(44, -72),
    handle: P(62, -64),
    carrier: P(-70, -40),
    brake: P(53, -26),
    tyre: [frontHub[0] + r * 0.7, frontHub[1] + r * 0.7],
    frame: P(10, -20),
    r,
  };
}

const KIT_ANIMAL = new Set(['dog', 'cat', 'horse', 'lamb']);
const GLYPH_ANIMAL = new Set(['ant', 'bird', 'fish', 'butterfly', 'snail', 'frog', 'elephant', 'hen', 'cow']);
const STANDING_THING = new Set(['tree', 'house', 'school', 'table', 'bed', 'mat', 'hut', 'mountain', 'pole', 'goal', 'plant']);
const ALIAS: Record<string, GName> = { mouse: 'rat', rags: 'rag', aeroplane: 'plane', dustbin: 'bin', groundnuts: 'groundnut' };
const PEOPLE: Record<string, 'boy' | 'girl' | 'adult' | 'woman'> = { boy: 'boy', girl: 'girl', man: 'adult', woman: 'woman', teacher: 'woman' };

/** True when `pic` can draw `word` (tests use it to check every word list). */
export const hasPic = (word: string): boolean =>
  KIT_ANIMAL.has(word) || GLYPH_ANIMAL.has(word) || word in PEOPLE || word === 'ox' || word in ALIAS || word in G || (THING_NAMES as readonly string[]).includes(word);

/**
 * Draws the picture for a word (an animal, a kit thing or one of this unit's glyphs) in a box of half-width
 * `size` centred at `c`; animals and standing things stand on the box's bottom edge.
 */
export function pic(d: Draw, word: string, c: Pt, size: number, start?: number, o: { facing?: 'left' | 'right'; role?: Opts['role']; move?: Opts['move']; hideAt?: number; rotate?: number } = {}): Draw {
  const base: Pt = [c[0], c[1] + size];
  const first = d.items.length;
  drawPic(d, word, c, base, size, start, o);
  if (o.move || o.hideAt !== undefined) {
    d.items.slice(first).forEach(item => {
      item.move = o.move ?? item.move;
      item.hideAt = o.hideAt ?? item.hideAt;
    });
  }
  return d;
}

function drawPic(d: Draw, word: string, c: Pt, base: Pt, size: number, start: number | undefined, o: { facing?: 'left' | 'right'; role?: Opts['role']; rotate?: number }): Draw {
  if (KIT_ANIMAL.has(word)) {
    return animal(d, word as AnimalKind, { at: base, scale: size / 40, start, facing: o.facing });
  }
  if (GLYPH_ANIMAL.has(word)) {
    return animal(d, word as AnimalKind, { at: base, scale: size / 26, start, facing: o.facing });
  }
  if (word === 'ox') {
    return animal(d, 'cow', { at: base, scale: size / 26, start, facing: o.facing });
  }
  const look = PEOPLE[word];
  if (look) {
    return front(d, { at: base, height: size * 2.2, look, start });
  }
  const own = ALIAS[word] ?? (word in G ? (word as GName) : undefined);
  if (own) {
    return glyph(d, G[own], { at: STANDING.has(own) ? base : c, size, start, facing: o.facing, standing: STANDING.has(own), role: o.role, rotate: o.rotate });
  }
  if ((THING_NAMES as readonly string[]).includes(word)) {
    return thing(d, word as ThingName, { at: STANDING_THING.has(word) ? base : c, size, start, facing: o.facing, role: o.role, rotate: o.rotate });
  }
  throw new Error(`No picture for "${word}"`);
}

/** A soft cloud outline centred at `c`, `wd` wide (for skies). */
export function cloud(d: Draw, c: Pt, wd: number, o: Opts = {}): void {
  const r = wd / 4;
  const pts: Pt[] = [
    ...arc([c[0] - r * 1.2, c[1]], r * 0.9, 90, 270, 8),
    ...arc([c[0] - r * 0.3, c[1] - r * 0.5], r, 180, 330, 8),
    ...arc([c[0] + r * 0.9, c[1] - r * 0.2], r * 0.9, 220, 360, 8),
    ...arc([c[0] + r * 1.3, c[1] + r * 0.2], r * 0.7, 270, 450, 8),
  ];
  d.poly(pts, { role: o.role ?? 'grid', stroke: o.stroke ?? 2.5, at: o.at ?? d.t, dur: o.dur ?? 0.5, dash: o.dash, hideAt: o.hideAt, move: o.move });
}

/** Numbers 1, 2, 3... in small circles beside the points (for story order and steps). */
export function numbers(d: Draw, pts: readonly Pt[], at: number, every = 0.5): void {
  pts.forEach((p, i) => {
    d.circle(p, 11, { role: 'accent', stroke: 2.5, at: at + i * every, dur: 0.2 });
    d.text([p[0], p[1] + 5], String(i + 1), { size: 14, at: at + i * every + 0.1 });
  });
}
