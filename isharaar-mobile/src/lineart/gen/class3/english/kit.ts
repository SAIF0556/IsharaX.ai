/**
 * Drawing helpers for the Class 3 English (Santoor) picture lessons and quiz pictures: word cards, letter tiles,
 * arrows, speech bubbles, ticks and crosses, and `pic`, which draws the picture for a word (a kit person, animal or
 * thing, or one of this unit's own glyphs in `glyphs.ts`). Pure geometry on top of `Draw` and
 * `lineart/gen/figures.ts`; no colour carries meaning on its own (every colour is also named in words).
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animal, front, glyph, thing, THING_NAMES, type AnimalKind, type PersonLook, type ThingName, type ThingOptions } from '@/lineart/gen/figures';
import { G3, STANDING3, type G3Name } from '@/lineart/gen/class3/english/glyphs';
import type { Bi, Pt } from '@/lineart/scene';

/** English and Hindi text. */
export const bi = (en: string, hi: string): Bi => ({ en, hi });
/** A word that reads the same in both languages (the English word being taught). */
export const w = (word: string): Bi => ({ en: word, hi: word });

const longest = (t: string | Bi): string => (typeof t === 'string' ? t : t.en.length >= t.hi.length ? t.en : t.hi);

/** About how wide a text of `size` is, in scene units. */
export const textWidth = (t: string | Bi, size: number): number => longest(t).length * size * 0.56;

/** A card with a centred word; the width follows the text unless `w` is given. Returns the width. */
export function card(d: Draw, c: Pt, text: string | Bi, o: Opts & { w?: number; h?: number } = {}): number {
  const size = o.size ?? 18;
  const wd = o.w ?? Math.max(40, textWidth(text, size) + 18);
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
  const role = o.role ?? 'accent';
  d.line(a, b, { role, stroke: o.stroke ?? 3, at, dur: 0.4, hideAt: o.hideAt, dash: o.dash });
  d.path([[b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)], b, [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)]], { role, stroke: o.stroke ?? 3, at: at + 0.3, dur: 0.2, hideAt: o.hideAt });
}

/** A label joined to a point of the picture by a thin line (the word sits at `to`). */
export function pointTo(d: Draw, part: Pt, to: Pt, text: string | Bi, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const size = o.size ?? 16;
  const left = to[0] < part[0];
  d.line(part, [to[0] + (left ? 4 : -4), to[1] - size * 0.3], { role: 'grid', stroke: 1.5, at, dur: 0.3 });
  d.circle(part, 3, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at, dur: 0.2 });
  d.text([to[0] + (left ? -2 : 2), to[1]], text, { size, at: at + 0.25, anchor: left ? 'end' : 'start' });
}

/** A tick (right) and a cross (wrong): different shapes, so colour is never the only signal. */
export function tick(d: Draw, c: Pt, at: number, s = 10): void {
  d.path([[c[0] - s, c[1]], [c[0] - s / 3, c[1] + s * 0.7], [c[0] + s, c[1] - s * 0.8]], { role: 'primary', stroke: 4, at, dur: 0.3 });
}
export function cross(d: Draw, c: Pt, at: number, s = 9): void {
  d.line([c[0] - s, c[1] - s], [c[0] + s, c[1] + s], { role: 'accent', stroke: 4, at, dur: 0.2 });
  d.line([c[0] - s, c[1] + s], [c[0] + s, c[1] - s], { role: 'accent', stroke: 4, at: at + 0.15, dur: 0.2 });
}

/** A ring (dashed, so it reads without colour) round a box. */
export function ringBox(d: Draw, a: Pt, b: Pt, at: number): void {
  d.rect(a, b, { role: 'accent', dash: true, stroke: 3, at, dur: 0.3 });
}

/** A speech bubble centred at `c` whose tail points to `tail`. Several lines: pass `lines`. */
export function say(d: Draw, c: Pt, text: string | Bi | ReadonlyArray<string | Bi>, tail: Pt, o: Opts & { w?: number } = {}): void {
  const lines = Array.isArray(text) ? (text as ReadonlyArray<string | Bi>) : [text as string | Bi];
  const size = o.size ?? 15;
  const wd = o.w ?? Math.max(54, ...lines.map(l => textWidth(l, size) + 20));
  const h = lines.length * (size + 4) + 14;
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
  lines.forEach((l, i) => d.text([c[0], y0 + 7 + (i + 1) * (size + 4) - 4], l, { size, at: at + 0.3, hideAt: o.hideAt }));
}

/**
 * A word as letter tiles centred at `c`; `mark` lists the tiles to draw in the accent role with a thick edge
 * (for example the first two letters). Returns the tile centres.
 */
export function tiles(d: Draw, c: Pt, word: string, o: Opts & { tile?: number; mark?: readonly number[]; every?: number } = {}): Pt[] {
  const s = o.tile ?? 26;
  const at = o.at ?? d.t;
  const every = o.every ?? 0.08;
  const n = word.length;
  return Array.from(word).map((ch, i) => {
    const x = c[0] + (i - (n - 1) / 2) * (s + 4);
    const marked = o.mark?.includes(i) ?? false;
    d.rect([x - s / 2, c[1] - s / 2], [x + s / 2, c[1] + s / 2], { role: marked ? 'accent' : 'ink', stroke: marked ? 3.5 : 2, at: at + i * every, dur: 0.2, move: o.move });
    d.text([x, c[1] + s * 0.3], ch, { size: Math.max(12, s * 0.72), at: at + i * every + 0.1, move: o.move });
    return [x, c[1]] as Pt;
  });
}

/** x positions of `n` things spread evenly around `mid`, `step` apart. */
export const spread = (n: number, step = 100, mid = 160): number[] => Array.from({ length: n }, (_, i) => mid + (i - (n - 1) / 2) * step);

/** A word with the letters in `marked` (indexes) drawn in the accent role and underlined. */
export function markedWord(d: Draw, c: Pt, word: string, marked: readonly number[], o: Opts = {}): void {
  const size = o.size ?? 18;
  const at = o.at ?? d.t;
  const cw = size * 0.6;
  const x0 = c[0] - (word.length * cw) / 2 + cw / 2;
  Array.from(word).forEach((ch, i) => {
    const x = x0 + i * cw;
    if (ch === ' ') {
      return;
    }
    const m = marked.includes(i);
    d.text([x, c[1]], ch, { size, at, role: m ? 'accent' : 'ink' });
    if (m) {
      d.line([x - cw / 2, c[1] + 5], [x + cw / 2, c[1] + 5], { role: 'accent', stroke: 3, at: at + 0.2, dur: 0.2 });
    }
  });
}

const KIT_ANIMAL = new Set(['dog', 'cat', 'horse', 'lamb']);
const GLYPH_ANIMAL = new Set(['ant', 'bird', 'fish', 'butterfly', 'snail', 'frog', 'elephant', 'hen', 'cow']);
const STANDING_THING = new Set(['tree', 'house', 'school', 'table', 'bed', 'mat', 'hut', 'mountain', 'pole', 'goal', 'plant']);
/** Young animals drawn as a small grown-up (and their kit name). */
const YOUNG: Record<string, AnimalKind> = { kitten: 'cat', puppy: 'dog', calf: 'cow' };
/** Words drawn as one of the kit's animals. */
const ANIMAL_ALIAS: Record<string, AnimalKind> = { sparrow: 'bird', dove: 'bird', pigeon: 'bird', birds: 'bird' };
/** Words drawn as a front-view person. */
const PEOPLE: Record<string, PersonLook> = { boy: 'boy', girl: 'girl', man: 'adult', woman: 'woman', mother: 'woman', father: 'adult', grandmother: 'woman' };

/** Draws one of this unit's glyphs (standing ones put their feet on `at`). */
export function draw(d: Draw, name: G3Name, o: ThingOptions): Draw {
  return glyph(d, G3[name], { ...o, standing: STANDING3.has(name) });
}

/**
 * Draws the picture for a word (a person, an animal, a kit thing or one of this unit's glyphs) in a box of
 * half-width `size` centred at `c`; people, animals and standing things stand on the box's bottom edge.
 */
export function pic(d: Draw, word: string, c: Pt, size: number, start?: number, o: { facing?: 'left' | 'right'; move?: Opts['move']; hideAt?: number } = {}): Draw {
  const base: Pt = [c[0], c[1] + size];
  const place = { start, facing: o.facing, move: o.move, hideAt: o.hideAt };
  const alias = ANIMAL_ALIAS[word];
  if (alias) {
    return animal(d, alias, { at: base, scale: (size / 26) * 0.8, ...place });
  }
  const young = YOUNG[word];
  if (young) {
    return animal(d, young, { at: base, scale: (size / (KIT_ANIMAL.has(young) ? 40 : 26)) * 0.7, ...place });
  }
  if (KIT_ANIMAL.has(word)) {
    return animal(d, word as AnimalKind, { at: base, scale: size / 40, ...place });
  }
  if (GLYPH_ANIMAL.has(word)) {
    return animal(d, word as AnimalKind, { at: base, scale: size / 26, ...place });
  }
  const look = PEOPLE[word];
  if (look) {
    return front(d, { at: base, height: size * 2.2, look, ...place });
  }
  if (word in G3) {
    const name = word as G3Name;
    return draw(d, name, { at: STANDING3.has(name) ? base : c, size, ...place });
  }
  if ((THING_NAMES as readonly string[]).includes(word)) {
    return thing(d, word as ThingName, { at: STANDING_THING.has(word) ? base : c, size, ...place });
  }
  throw new Error(`No picture for "${word}"`);
}
