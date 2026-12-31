/**
 * Drawing helpers for the Class 5 English (Santoor) picture lessons and quiz pictures: word cards, letter tiles,
 * arrows, speech bubbles, ticks and crosses, pointer labels, numbered story steps, and `pic`, which draws the
 * picture for a word (a kit person, animal or thing, or one of this unit's own glyphs in `glyphs.ts`).
 * The generic helpers follow the Class 2 to 4 English kits, so the books of the series look alike.
 * Pure geometry on top of `Draw` and `lineart/gen/figures.ts`; no colour carries meaning on its own.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animal, arc, front, glyph, thing, THING_NAMES, type AnimalKind, type PersonLook, type ThingName, type ThingOptions } from '@/lineart/gen/figures';
import { G5, STANDING5, type G5Name } from '@/lineart/gen/class5/english/glyphs';
import type { Bi, Pt } from '@/lineart/scene';

/** English and Hindi text. */
export const bi = (en: string, hi: string): Bi => ({ en, hi });
/** A word that reads the same in both languages (the English word being taught). */
export const w = (word: string): Bi => ({ en: word, hi: word });

const longest = (t: string | Bi): string => (typeof t === 'string' ? t : t.en.length >= t.hi.length ? t.en : t.hi);

/** About how wide `text` is at `size` in the app's sans font: narrow letters count less, m and w more. */
export function textWidth(t: string | Bi, size: number): number {
  return [...longest(t)].reduce((sum, ch) => sum + size * (/[ijlI.,'!|]/.test(ch) ? 0.28 : /[ftr ]/.test(ch) ? 0.36 : /[mwMW]/.test(ch) ? 0.82 : /[A-Z]/.test(ch) ? 0.66 : 0.56), 0);
}

/** A card with a centred word; the width follows the text unless `w` is given. Returns the width. */
export function card(d: Draw, c: Pt, text: string | Bi, o: Opts & { w?: number; h?: number } = {}): number {
  const size = o.size ?? 18;
  const wd = o.w ?? Math.max(40, textWidth(text, size) + 20);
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

/** A speech bubble centred at `c` whose tail points to `tail`. Several lines: pass an array. */
export function say(d: Draw, c: Pt, text: string | Bi | ReadonlyArray<string | Bi>, tail: Pt, o: Opts & { w?: number } = {}): void {
  const lines = Array.isArray(text) ? (text as ReadonlyArray<string | Bi>) : [text as string | Bi];
  const size = o.size ?? 15;
  const wd = o.w ?? Math.max(54, ...lines.map(l => textWidth(l, size) + 22));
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
 * A word as letter tiles centred at `c`; `mark` lists the tiles to draw in the accent role with a thick edge.
 * Returns the tile centres.
 */
export function tiles(d: Draw, c: Pt, word: string, o: Opts & { tile?: number; mark?: readonly number[]; every?: number } = {}): Pt[] {
  const s = o.tile ?? 26;
  const at = o.at ?? d.t;
  const every = o.every ?? 0.08;
  const n = word.length;
  return Array.from(word).map((ch, i) => {
    const x = c[0] + (i - (n - 1) / 2) * (s + 4);
    const marked = o.mark?.includes(i) ?? false;
    d.rect([x - s / 2, c[1] - s / 2], [x + s / 2, c[1] + s / 2], { role: marked ? 'accent' : 'ink', stroke: marked ? 3.5 : 2, dash: marked, at: at + i * every, dur: 0.2, move: o.move });
    d.text([x, c[1] + s * 0.3], ch, { size: Math.max(12, s * 0.72), at: at + i * every + 0.1, move: o.move });
    return [x, c[1]] as Pt;
  });
}

/** x positions of `n` things spread evenly around `mid`, `step` apart. */
export const spread = (n: number, step = 100, mid = 160): number[] => Array.from({ length: n }, (_, i) => mid + (i - (n - 1) / 2) * step);

/**
 * A word with the letters from `from` to `to` (exclusive) drawn in the accent role and underlined, so a learner
 * sees the part being taught (the "-ful" of "careful"). The centring is approximate.
 */
export function markedWord(d: Draw, c: Pt, word: string, from: number, to: number, o: Opts = {}): void {
  const size = o.size ?? 20;
  const at = o.at ?? d.t;
  const x0 = c[0] - textWidth(word, size) / 2;
  const a = x0 + textWidth(word.slice(0, from), size);
  const b = x0 + textWidth(word.slice(0, to), size);
  // The renderer trims spaces at the ends of a text, so a space next to the marked part becomes a gap here.
  const left = word.slice(0, from);
  const right = word.slice(to);
  const lead = textWidth(left.slice(left.trimEnd().length), size);
  const trail = textWidth(right.slice(0, right.length - right.trimStart().length), size);
  if (left.trim()) {
    d.text([a - lead, c[1]], left.trimEnd(), { size, at, anchor: 'end' });
  }
  d.text([a, c[1]], word.slice(from, to), { size, at, anchor: 'start', role: 'accent' });
  if (right.trim()) {
    d.text([b + trail, c[1]], right.trimStart(), { size, at, anchor: 'start' });
  }
  d.line([a, c[1] + 6], [b, c[1] + 6], { role: 'accent', stroke: 3, at: at + 0.2, dur: 0.2 });
}

/** Numbers 1, 2, 3... in small circles at the points (for story order and steps). */
export function numbers(d: Draw, pts: readonly Pt[], at: number, every = 0.5): void {
  pts.forEach((p, i) => {
    d.circle(p, 11, { role: 'accent', stroke: 2.5, at: at + i * every, dur: 0.2 });
    d.text([p[0], p[1] + 5], String(i + 1), { size: 14, at: at + i * every + 0.1 });
  });
}

/** A heart outline (love, kindness), about 32 units wide at `s` = 1. */
export function heart(d: Draw, c: Pt, s: number, at: number, o: Opts = {}): void {
  const pts = Array.from({ length: 28 }, (_, i): Pt => {
    const t = (i / 28) * Math.PI * 2;
    return [c[0] + s * Math.sin(t) ** 3 * 16, c[1] - s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t))];
  });
  d.poly(pts, { role: o.role ?? 'accent', stroke: o.stroke ?? 3, at, fill: o.fill, fillOpacity: o.fillOpacity });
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

/** Word parts in boxes side by side, centred at `c`, with their count after them. */
export function partBoxes(d: Draw, c: Pt, parts: readonly string[], at = 0, size = 22, count = true): void {
  const widths = parts.map(p => textWidth(p, size) + 18);
  const total = widths.reduce((a, b) => a + b, 0) + (parts.length - 1) * 8;
  let x = c[0] - total / 2;
  parts.forEach((part, i) => {
    const wd = widths[i] ?? 40;
    card(d, [x + wd / 2, c[1]], part, { size, w: wd, at: at + i * 0.3 });
    x += wd + 8;
  });
  if (count) {
    d.text([c[0] + total / 2 + 24, c[1] + 8], String(parts.length), { size: 24, role: 'accent', at: at + parts.length * 0.3 });
  }
}

const KIT_ANIMAL = new Set(['dog', 'cat', 'horse', 'lamb']);
const GLYPH_ANIMAL = new Set(['ant', 'bird', 'fish', 'butterfly', 'snail', 'frog', 'elephant', 'hen', 'cow']);
const STANDING_THING = new Set(['tree', 'house', 'school', 'table', 'bed', 'mat', 'hut', 'mountain', 'pole', 'goal', 'plant']);
/** Words drawn as a kit animal under another name. */
const ALIAS_ANIMAL: Record<string, AnimalKind> = { sheep: 'lamb', puppy: 'dog', ox: 'cow', sparrow: 'bird', crow: 'bird', eagle: 'bird', parrot: 'bird', pigeon: 'bird', wolf: 'dog' };
/** Words drawn as one of this unit's glyphs under another name. */
const ALIAS_GLYPH: Record<string, G5Name> = { rabbit: 'hare' };
/** Words drawn as a front-view person. */
const PEOPLE: Record<string, PersonLook> = { boy: 'boy', girl: 'girl', man: 'adult', woman: 'woman', mother: 'woman', father: 'adult', teacher: 'woman', grandfather: 'adult' };

/** Draws one of this unit's glyphs (standing ones put their feet on `at`). */
export function draw(d: Draw, name: G5Name, o: ThingOptions): Draw {
  return glyph(d, G5[name], { ...o, standing: STANDING5.has(name) });
}

/** True when `pic` can draw `word` (tests use it to check word lists). */
export const hasPic = (word: string): boolean =>
  KIT_ANIMAL.has(word) || GLYPH_ANIMAL.has(word) || word in ALIAS_ANIMAL || word in PEOPLE || word in G5 || word in ALIAS_GLYPH || (THING_NAMES as readonly string[]).includes(word);

/**
 * Draws the picture for a word (a person, an animal, a kit thing or one of this unit's glyphs) in a box of
 * half-width `size` centred at `c`; people, animals and standing things stand on the box's bottom edge.
 */
export function pic(d: Draw, word: string, c: Pt, size: number, start?: number, o: { facing?: 'left' | 'right'; move?: Opts['move']; hideAt?: number; rotate?: number; role?: Opts['role'] } = {}): Draw {
  const base: Pt = [c[0], c[1] + size];
  const place = { start, facing: o.facing, move: o.move, hideAt: o.hideAt };
  const kind = ALIAS_ANIMAL[word] ?? (KIT_ANIMAL.has(word) || GLYPH_ANIMAL.has(word) ? (word as AnimalKind) : undefined);
  if (kind) {
    return animal(d, kind, { at: base, scale: size / (KIT_ANIMAL.has(kind) ? 40 : 26), ...place });
  }
  const look = PEOPLE[word];
  if (look) {
    return front(d, { at: base, height: size * 2.2, look, ...place });
  }
  if (word in G5 || word in ALIAS_GLYPH) {
    const name = ALIAS_GLYPH[word] ?? (word as G5Name);
    return glyph(d, G5[name], { at: STANDING5.has(name) ? base : c, size, standing: STANDING5.has(name), rotate: o.rotate, role: o.role, ...place });
  }
  if ((THING_NAMES as readonly string[]).includes(word)) {
    return thing(d, word as ThingName, { at: STANDING_THING.has(word) ? base : c, size, rotate: o.rotate, role: o.role, ...place });
  }
  throw new Error(`No picture for "${word}"`);
}

// ---------------------------------------------------------------------------------------------------
// Class 5 additions.

/** Where the head of a `front(...)` person with feet at `feet` and this `height` is (centre and radius). */
export function headOf(feet: Pt, height: number): { c: Pt; r: number } {
  const k = height / 135;
  return { c: [feet[0], feet[1] - 123 * k], r: 12 * k };
}

/** Spectacles worn on the eyes of a head (`onTop` puts them up on the hair instead). */
export function specsOn(d: Draw, head: { c: Pt; r: number }, at: number, onTop = false, o: Opts = {}): void {
  const { c, r } = head;
  const y = onTop ? c[1] - r * 1.15 : c[1] - r * 0.05;
  const lr = r * (onTop ? 0.34 : 0.4);
  const dx = r * (onTop ? 0.42 : 0.48);
  const role = o.role ?? 'accent';
  [-dx, dx].forEach(x => d.circle([c[0] + x, y], lr, { role, stroke: 2.5, at, dur: 0.3 }));
  d.line([c[0] - dx + lr, y], [c[0] + dx - lr, y], { role, stroke: 2.5, at, dur: 0.2 });
}

/**
 * A grid of letters (`rows` strings of equal length), centred at `c`, `gap` apart. Returns the centre of each
 * letter, row by row, so a caller can ring one.
 */
export function letterGrid(d: Draw, c: Pt, rows: readonly string[], o: Opts & { gap?: number; every?: number } = {}): Pt[][] {
  const gap = o.gap ?? 26;
  const size = o.size ?? 20;
  const at = o.at ?? d.t;
  const cols = Math.max(...rows.map(r => r.length));
  return rows.map((row, ri) =>
    [...row].map((ch, ci) => {
      const p: Pt = [c[0] + (ci - (cols - 1) / 2) * gap, c[1] + (ri - (rows.length - 1) / 2) * gap];
      d.text([p[0], p[1] + size * 0.36], ch, { size, at: at + ri * (o.every ?? 0.1) });
      return p;
    }),
  );
}

/** A sad face's tears: two small drops under the eyes of a head. */
export function tears(d: Draw, head: { c: Pt; r: number }, at: number): void {
  const { c, r } = head;
  [-0.45, 0.45].forEach((dx, i) => {
    const x = c[0] + dx * r;
    const y = c[1] + r * 0.5;
    d.poly([[x, y - r * 0.25], [x + r * 0.18, y + r * 0.12], [x, y + r * 0.3], [x - r * 0.18, y + r * 0.12]], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.6, at: at + i * 0.2, dur: 0.2 });
  });
}
