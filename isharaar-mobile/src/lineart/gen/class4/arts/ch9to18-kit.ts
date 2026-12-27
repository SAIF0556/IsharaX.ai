/**
 * Drawing and writing helpers for Class 4 Arts (Bansuri), chapters 9 to 18: music (9 to 13) and dance (14 to 18).
 * Pure geometry on a `Draw`: no randomness, no React, no network. Only these chapters use this file (chapters 1
 * to 8 belong to another author and have their own kit).
 *
 * The learners are Deaf or hard of hearing, so music is never something to hear here. A note is a block on a
 * staircase, a beat is a dot, a block or a hand that lights up in turn, and a sound is shown as something that
 * shakes and can be felt (a drum skin, the lips, the throat).
 *
 * Several helpers are our own copies of the Class 3 arts helpers (label, ask, arrow, tick, cross, footprint,
 * clapHands, beatLine, frontMoves), kept here so the two books never share a file.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, front, type FrontPose, type Glyph, type PersonLook } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

/** `cap('Look', 'देखो')`: a short bilingual text. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });
/** Text that reads the same in both languages (numbers, names written in Roman letters in both books). */
export const same = (t: string): Bi => ({ en: t, hi: t });

/** Item `i` of a list that must have it (the lists here are fixed facts, so a miss is a bug). */
export function nth<T>(xs: readonly T[], i: number): T {
  const v = xs[i];
  if (v === undefined) throw new Error(`no item ${i} in a list of ${xs.length}`);
  return v;
}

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

/** A straight arrow from `a` to `b` with a small open head. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const dur = o.dur ?? 0.4;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 8;
  const l: Pt = [b[0] - h * Math.cos(ang - 0.45), b[1] - h * Math.sin(ang - 0.45)];
  const r: Pt = [b[0] - h * Math.cos(ang + 0.45), b[1] - h * Math.sin(ang + 0.45)];
  d.line(a, b, { stroke: 2.5, ...o, at, dur });
  d.path([l, b, r], { stroke: 2.5, ...o, at: at + dur, dur: 0.2 });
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

/** A numbered circle (a step of a sequence). */
export function badge(d: Draw, at: Pt, n: number | string, o: Opts = {}): void {
  d.circle(at, 11, { stroke: 2.5, dur: 0.3, ...o });
  d.text([at[0], at[1] + 5], String(n), { size: 14, dur: 0.2, ...o });
}

/** Points on an ellipse (closed when drawn with `poly`). */
export function ellipse(c: Pt, rx: number, ry: number, n = 28): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)] as Pt;
  });
}

/** Short wavy lines on both sides of `c`: something shaking (vibrating) that you can feel with your hand. */
export function shake(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  [-1, 1].forEach((side, i) => {
    [0, 1].forEach(k => {
      const x = c[0] + side * (r + 6 + k * 8);
      d.path([[x, c[1] - 9], [x + side * 3, c[1] - 3], [x, c[1] + 3], [x + side * 3, c[1] + 9]], { role: 'accent', stroke: 2, ...o, at: at + i * 0.1 + k * 0.2, dur: 0.2 });
    });
  });
}

/** A wave from `x0` to `x1` around `y`: `n` humps of height `amp` (many small humps: quick shaking; few big ones: slow). */
export function wave(d: Draw, x0: number, x1: number, y: number, n: number, amp: number, o: Opts = {}): void {
  const steps = Math.max(24, n * 12);
  const pts: Pt[] = Array.from({ length: steps + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / steps, y - amp * Math.sin((i / steps) * Math.PI * 2 * n)] as Pt);
  d.path(pts, { stroke: 2.5, dur: 0.8, ...o });
}

/** A box with a title on top (a group of things). */
export function box(d: Draw, a: Pt, b: Pt, title: string | Bi, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.rect(a, b, { role: 'grid', stroke: 2, ...o, at, dur: 0.3 });
  label(d, [(a[0] + b[0]) / 2, a[1] + 18], title, { at: at + 0.1, size: o.size ?? 14 });
}

// ---------------------------------------------------------------------------------------------------
// Notes, beats and cycles.

export interface StairOpts {
  x0?: number;
  x1?: number;
  /** The floor of the staircase. */
  base?: number;
  /** How much each block rises above the one before. */
  rise?: number;
  /** Blocks drawn thick and shaded (0-based). */
  shade?: readonly number[];
  /** Blocks drawn dashed (notes left out, 0-based). */
  missing?: readonly number[];
  start?: number;
  every?: number;
  size?: number;
}

/** A staircase of notes (swaras), one block per name, each higher than the last; returns the top centre of block i. */
export function stairs(d: Draw, names: readonly (string | Bi)[], o: StairOpts = {}): { top: (i: number) => Pt; mid: (i: number) => Pt } {
  const x0 = o.x0 ?? 30;
  const x1 = o.x1 ?? 290;
  const base = o.base ?? 196;
  const rise = o.rise ?? 18;
  const w = (x1 - x0) / names.length;
  const start = o.start ?? d.t;
  const every = o.every ?? 0.25;
  names.forEach((nm, i) => {
    const at = start + i * every;
    const top = base - rise * (i + 1);
    const shaded = o.shade?.includes(i);
    const dashed = o.missing?.includes(i);
    d.rect([x0 + i * w, top], [x0 + (i + 1) * w, base], {
      role: dashed ? 'grid' : 'ink',
      stroke: shaded ? 3.5 : 2,
      dash: dashed || undefined,
      at,
      dur: 0.3,
      ...(shaded ? { fill: 'tint' as Role, fillOpacity: 0.5 } : null),
    });
    d.text([x0 + (i + 0.5) * w, top + Math.min(17, rise - 3)], nm, { size: o.size ?? 14, role: dashed ? 'grid' : 'ink', at, dur: 0.2 });
  });
  d.t = Math.max(d.t, start + names.length * every);
  return {
    top: i => [x0 + (i + 0.5) * w, base - rise * (i + 1)],
    mid: i => [x0 + (i + 0.5) * w, base - (rise * (i + 1)) / 2],
  };
}

export interface RowOpts {
  x0?: number;
  x1?: number;
  y: number;
  h?: number;
  gap?: number;
  start?: number;
  every?: number;
  size?: number;
  /** Write the beat number under each block (default true). */
  nums?: boolean;
  /** A mark written above a block (key: the block's number), e.g. 'X' for a clap, '0' for a wave. */
  marks?: Readonly<Record<number, string>>;
  /** Blocks drawn thick and shaded (0-based). */
  shade?: readonly number[];
  /** Light each block up briefly in turn (a beat you can see). Default true. */
  flash?: boolean;
  /** The number of the first block (for a second row of the same cycle). Default 1. */
  from?: number;
}

/** A row of blocks, one per beat or note, with a word in each (an empty word leaves the block blank); returns the centre of block i. */
export function beatRow(d: Draw, words: readonly (string | Bi)[], o: RowOpts): { centre: (i: number) => Pt } {
  const x0 = o.x0 ?? 28;
  const x1 = o.x1 ?? 292;
  const gap = o.gap ?? 6;
  const n = words.length;
  const w = (x1 - x0 - gap * (n - 1)) / n;
  const h = o.h ?? 34;
  const start = o.start ?? d.t;
  const every = o.every ?? 0.4;
  words.forEach((word, i) => {
    const x = x0 + i * (w + gap);
    const at = start + i * every;
    const shaded = o.shade?.includes(i);
    d.rect([x, o.y], [x + w, o.y + h], { stroke: shaded ? 3.5 : 2.5, at, dur: 0.2, ...(shaded ? { fill: 'tint' as Role, fillOpacity: 0.5 } : null) });
    if (o.flash !== false) {
      d.rect([x + 3, o.y + 3], [x + w - 3, o.y + h - 3], { noStroke: true, fill: 'accent', fillOpacity: 0.35, at: at + 0.1, dur: 0.1, hideAt: at + every });
    }
    if ((typeof word === 'string' ? word : word.en) !== '') d.text([x + w / 2, o.y + h / 2 + 5], word, { size: o.size ?? 14, at, dur: 0.2 });
    const num = (o.from ?? 1) + i;
    const mark = o.marks?.[num];
    if (mark) d.text([x + w / 2, o.y - 8], mark, { size: 16, role: 'accent', at, dur: 0.2 });
    if (o.nums !== false) d.text([x + w / 2, o.y + h + 16], String(num), { size: 12, at, dur: 0.2 });
  });
  d.t = Math.max(d.t, start + n * every);
  return { centre: i => [x0 + i * (w + gap) + w / 2, o.y + h / 2] };
}

/**
 * A rhythm cycle (tala) as a circle of `n` numbered beat dots, beat 1 at the top, going clockwise; a marker then
 * travels round once and comes back to beat 1. `words` are written beside the dots (optional).
 */
export function cycle(d: Draw, n: number, c: Pt, r: number, o: { start?: number; every?: number; words?: readonly (string | Bi)[]; laps?: number } = {}): void {
  const start = o.start ?? d.t;
  const every = o.every ?? 0.3;
  d.circle(c, r, { role: 'grid', stroke: 2, at: start, dur: 0.4 });
  const pos = (i: number, rr: number): Pt => {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)];
  };
  for (let i = 0; i < n; i++) {
    const at = start + 0.4 + i * every;
    d.circle(pos(i, r), i === 0 ? 8 : 6, { fill: 'ink', fillOpacity: 1, at, dur: 0.2 });
    const [tx, ty] = pos(i, r - 20);
    d.text([tx, ty + 5], String(i + 1), { size: 13, at, dur: 0.2 });
    const word = o.words?.[i];
    if (word) {
      const [wx, wy] = pos(i, r + 22);
      d.text([wx, wy + 5], word, { size: 13, role: 'primary', at, dur: 0.2 });
    }
  }
  const laps = o.laps ?? 1;
  const path: Pt[] = Array.from({ length: n * 8 * laps + 1 }, (_, k) => pos(k / 8, r));
  d.dot(path, { role: 'accent', r: 7, at: start + 0.5 + n * every, dur: Math.min(5, n * 0.35 * laps) });
  d.t = Math.max(d.t, start + 0.5 + n * every + Math.min(5, n * 0.35 * laps));
}

// ---------------------------------------------------------------------------------------------------
// Faces (feelings shown by brows, eyes and mouth: never by colour).

export type Mood = 'happy' | 'sad' | 'angry' | 'afraid' | 'wonder' | 'calm';

/** A round face showing a feeling. */
export function face(d: Draw, c: Pt, r: number, mood: Mood, o: Opts = {}): void {
  const [x, y] = c;
  const at = o.at ?? d.t;
  const op: Opts = { stroke: 2.5, dur: 0.4, ...o, at };
  d.circle(c, r, op);
  const ex = r * 0.36;
  const ey = y - r * 0.18;
  const bigEyes = mood === 'afraid' || mood === 'wonder';
  [-1, 1].forEach(s => {
    if (bigEyes) {
      d.circle([x + s * ex, ey], r * 0.13, { ...op, stroke: 2 });
      d.circle([x + s * ex, ey], 1.8, { ...op, fill: 'ink', fillOpacity: 1 });
    } else if (mood === 'calm') {
      d.path(arc([x + s * ex, ey - r * 0.04], r * 0.12, 20, 160, 6), { ...op, stroke: 2 });
    } else {
      d.circle([x + s * ex, ey], 2.2, { ...op, fill: 'ink', fillOpacity: 1 });
    }
    // Brows: angry slope down to the middle, sad and afraid slope up to the middle, wonder high and round.
    const bx = x + s * ex;
    const by = ey - r * 0.28;
    // (bx - s * …) is the inner end of the brow, nearer the nose.
    if (mood === 'angry') d.line([bx - s * r * 0.2, by + r * 0.06], [bx + s * r * 0.18, by - r * 0.1], { ...op, stroke: 3 });
    if (mood === 'sad' || mood === 'afraid') d.line([bx - s * r * 0.2, by - r * 0.08], [bx + s * r * 0.18, by + r * 0.06], { ...op, stroke: 2.5 });
    if (mood === 'wonder') d.path(arc([bx, by + r * 0.04], r * 0.18, 200, 340, 6), { ...op, stroke: 2.5 });
  });
  const my = y + r * 0.42;
  const m = r * 0.42;
  if (mood === 'happy') d.path(arc([x, my - r * 0.2], m, 20, 160, 10), { ...op, stroke: 3 });
  if (mood === 'sad') d.path(arc([x, my + r * 0.18], m * 0.8, 200, 340, 10), { ...op, stroke: 3 });
  if (mood === 'angry') d.path([[x - m * 0.8, my + 2], [x - m * 0.3, my - 2], [x + m * 0.3, my - 2], [x + m * 0.8, my + 2]], { ...op, stroke: 3 });
  if (mood === 'afraid') d.path([[x - m * 0.8, my], [x - m * 0.4, my - 4], [x, my], [x + m * 0.4, my - 4], [x + m * 0.8, my]], { ...op, stroke: 2.5 });
  if (mood === 'wonder') d.poly(ellipse([x, my], r * 0.14, r * 0.18, 14), { ...op, stroke: 2.5 });
  if (mood === 'calm') d.line([x - m * 0.6, my], [x + m * 0.6, my], { ...op, stroke: 2.5 });
}

// ---------------------------------------------------------------------------------------------------
// Hands and feet (rhythm with the body, dance steps).

/** Two palms meeting (a clap), centred on `at`, `s` = half the height, with small marks that show the hit. */
export function clapHands(d: Draw, at: Pt, s = 12, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  [-1, 1].forEach(f => {
    d.path([[x + f * 1.5, y + s], [x + f * 1.5, y - s * 0.9], [x + f * s * 0.35, y - s], [x + f * s * 0.6, y - s * 0.3], [x + f * s * 0.55, y + s * 0.4], [x + f * s * 0.2, y + s]], op);
  });
  const t = (o.at ?? d.t) + 0.25;
  [-1, 1].forEach(f => {
    d.line([x + f * s * 0.5, y - s * 1.25], [x + f * s * 0.85, y - s * 1.6], { ...op, stroke: 2, at: t, dur: 0.15 });
    d.line([x + f * s * 0.8, y - s * 0.75], [x + f * s * 1.2, y - s * 0.85], { ...op, stroke: 2, at: t, dur: 0.15 });
  });
}

/** A snap: a hand whose thumb and middle finger meet, with small marks at the tips. */
export function snapHand(d: Draw, at: Pt, s = 12, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  d.path([[x - s * 0.5, y + s], [x - s * 0.55, y], [x + s * 0.3, y - s * 0.1], [x + s * 0.5, y + s * 0.4], [x + s * 0.3, y + s]], op);
  d.path([[x - s * 0.3, y], [x - s * 0.1, y - s * 0.9], [x + s * 0.3, y - s * 0.75]], { ...op, stroke: 3 });
  d.line([x + s * 0.3, y - s * 0.1], [x + s * 0.35, y - s * 0.7], { ...op, stroke: 3 });
  const t = (o.at ?? d.t) + 0.25;
  d.line([x + s * 0.55, y - s * 0.95], [x + s * 0.9, y - s * 1.25], { ...op, stroke: 2, at: t, dur: 0.15 });
  d.line([x + s * 0.65, y - s * 0.6], [x + s * 1.05, y - s * 0.6], { ...op, stroke: 2, at: t, dur: 0.15 });
}

/** A footprint seen from above, toes up, about 2.2 × `s` tall, with "L" or "R" (left or right foot) inside. */
export function footprint(d: Draw, at: Pt, side: 'L' | 'R', s = 10, o: Opts = {}): void {
  const [x, y] = at;
  const f = side === 'L' ? -1 : 1;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  const sole: Pt[] = [
    [x - 0.55 * s * f, y - 0.6 * s],
    [x - 0.2 * s * f, y - 0.95 * s],
    [x + 0.45 * s * f, y - 0.8 * s],
    [x + 0.6 * s * f, y - 0.1 * s],
    [x + 0.4 * s * f, y + 0.7 * s],
    [x + 0.05 * s * f, y + 1.1 * s],
    [x - 0.35 * s * f, y + 0.9 * s],
    [x - 0.5 * s * f, y + 0.1 * s],
  ];
  d.poly(sole, op);
  [-0.4, -0.05, 0.25, 0.5].forEach((dx, i) => d.circle([x + dx * s * f, y - (1.25 - i * 0.07) * s], (i === 0 ? 0.22 : 0.15) * s, { ...op, stroke: 2 }));
  d.text([x, y + 0.45 * s], side, { size: Math.max(12, s * 1.1), ...o, dash: undefined, at: (o.at ?? d.t) + 0.1, dur: 0.2 });
}

/** A small raised open hand (a beat you can see). */
export function raisedHand(d: Draw, at: Pt, s = 11, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  d.path([[x - s * 0.45, y + s], [x - s * 0.5, y], [x + s * 0.5, y], [x + s * 0.45, y + s]], op);
  [-0.4, -0.13, 0.13, 0.4].forEach(f => d.line([x + f * s, y], [x + f * s * 1.2, y - s * 0.95], op));
  d.line([x - s * 0.5, y + s * 0.3], [x - s * 0.95, y - s * 0.2], op);
}

/** A foot stamping the floor, seen from the side (toes to the right), with marks that show the floor shaking. */
export function stomp(d: Draw, at: Pt, s = 14, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  d.path([[x - s * 0.6, y - s * 1.6], [x - s * 0.55, y - s * 0.4], [x - s * 0.8, y], [x + s * 1.1, y], [x + s * 1.1, y - s * 0.3], [x + s * 0.2, y - s * 0.5], [x + s * 0.1, y - s * 1.6]], op);
  const t = (o.at ?? d.t) + 0.25;
  [-1, 1].forEach(f => d.path([[x + s * 0.15 + f * s * 1.4, y - 2], [x + s * 0.15 + f * s * 1.9, y - s * 0.5]], { ...op, stroke: 2, role: 'accent', at: t, dur: 0.15 }));
  d.line([x - s * 1.3, y + 3], [x + s * 1.6, y + 3], { role: 'grid', stroke: 2, at: o.at, dur: 0.2 });
}

/** What happens on one beat: tap the left or right foot, clap, or show a raised hand (a beat to see). */
export type BeatCell = 'L' | 'R' | 'clap' | 'hand' | 'dot';

/** A row of beats: a line with one numbered dot per beat and, above each dot, what to do on it. Returns the dots. */
export function beatLine(d: Draw, cells: readonly BeatCell[], x0: number, x1: number, y: number, o: { every?: number; s?: number; at?: number } = {}): Pt[] {
  const start = o.at ?? d.t;
  const every = o.every ?? 0.5;
  const s = o.s ?? 11;
  const n = cells.length;
  const pts: Pt[] = cells.map((_, i) => [n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1), y]);
  d.line([x0 - 10, y], [x1 + 10, y], { role: 'grid', stroke: 2, at: start, dur: 0.3 });
  cells.forEach((cell, i) => {
    const x = pts[i]?.[0] ?? x0;
    const t = start + 0.3 + i * every;
    const iconY = y - s * 2.6;
    if (cell === 'L' || cell === 'R') footprint(d, [x, iconY], cell, s * 0.85, { at: t });
    else if (cell === 'clap') clapHands(d, [x, iconY], s, { at: t });
    else if (cell === 'hand') raisedHand(d, [x, iconY - 2], s, { at: t });
    d.circle([x, y], 6, { fill: 'ink', fillOpacity: 1, at: t, dur: 0.2 });
    d.text([x, y + 22], String(i + 1), { size: 14, at: t });
  });
  d.t = Math.max(d.t, start + 0.3 + n * every);
  return pts;
}

/** Front-view dance poses for `front(d, { pose })` (angles from straight down, positive opens outward). */
export const DANCE_POSE = {
  joy: { arms: [[130, -30], [130, -30]], legs: [[6, 0], [6, 0]] },
  sway: { arms: [[150, -20], [70, 20]], legs: [[4, 0], [16, -12]], tilt: 8 },
  swayBack: { arms: [[70, 20], [150, -20]], legs: [[16, -12], [4, 0]], tilt: -8 },
  wings: { arms: [[100, -15], [100, -15]], legs: [[4, 0], [4, 0]] },
  wingsDown: { arms: [[55, 15], [55, 15]], legs: [[4, 0], [4, 0]] },
  peck: { arms: [[70, 10], [70, 10]], legs: [[14, -30], [14, -30]], hipY: 48, tilt: 0 },
  shrink: { arms: [[40, -130], [40, -130]], legs: [[12, -40], [12, -40]], hipY: 46 },
  stompPose: { arms: [[60, -100], [60, -100]], legs: [[4, 0], [36, -60]] },
  heavy: { arms: [[10, 0], [10, 0]], legs: [[4, 0], [4, 0]], tilt: 0 },
  reach: { arms: [[175, 0], [60, 10]], legs: [[4, 0], [10, 0]] },
  kick: { arms: [[100, 0], [100, 0]], legs: [[2, 0], [42, -30]] },
} satisfies Record<string, FrontPose>;

/** A front-view flip-book: the same child in several poses, each shown `every` seconds (the last one stays). */
export function frontMoves(d: Draw, o: { at: Pt; poses: readonly FrontPose[]; every?: number; look?: PersonLook; height?: number; start?: number }): void {
  const start = o.start ?? d.t;
  const every = o.every ?? 0.6;
  o.poses.forEach((pose, i) => {
    const last = i === o.poses.length - 1;
    front(d, { at: o.at, pose, look: o.look, height: o.height, start: start + i * every, dur: i === 0 ? 0.4 : 0.01, hideAt: last ? undefined : start + (i + 1) * every });
  });
  d.t = Math.max(d.t, start + o.poses.length * every);
}

// ---------------------------------------------------------------------------------------------------
// Hastas (hand gestures of Indian dance), drawn as a simple hand seen from the front.

/** One finger's shape: straight up, bent like a claw, bent in to touch the thumb, or spread out sideways. */
export type Finger = 'up' | 'bent' | 'tip' | 'out';
/** The thumb: held out sideways, bent in across the palm (to meet the 'tip' fingers), or along the side. */
export type Thumb = 'out' | 'in' | 'side';

/**
 * A hand seen from the front, palm out, wrist at the bottom, `s` = half the palm's width. `fingers` are index,
 * middle, ring and little finger. `rotate` turns the whole hand (degrees, about `c`); `flip` mirrors it (a left
 * hand). Our own simple drawing: not traced from any book.
 */
export function hasta(d: Draw, c: Pt, s: number, fingers: readonly Finger[], thumb: Thumb, o: Opts & { rotate?: number; flip?: boolean } = {}): void {
  const [cx, cy] = c;
  const f = o.flip ? -1 : 1;
  const rad = ((o.rotate ?? 0) * Math.PI) / 180;
  const P = (x: number, y: number): Pt => {
    const dx = x * s * f;
    const dy = y * s;
    return [cx + dx * Math.cos(rad) - dy * Math.sin(rad), cy + dx * Math.sin(rad) + dy * Math.cos(rad)];
  };
  const op: Opts = { stroke: 2.5, dur: 0.3, at: o.at, role: o.role, hideAt: o.hideAt };
  d.poly([P(-0.55, 0.7), P(-0.6, -0.2), P(0.6, -0.2), P(0.55, 0.7)], { ...op, fill: 'tint', fillOpacity: 0.5 });
  d.line(P(-0.45, 0.7), P(-0.42, 1.3), op);
  d.line(P(0.45, 0.7), P(0.42, 1.3), op);
  const meet: Pt = P(-0.3, -0.85);
  const bases = [-0.42, -0.14, 0.14, 0.42];
  const lens = [1.3, 1.45, 1.35, 1.05];
  fingers.forEach((fg, i) => {
    const bx = bases[i] ?? 0;
    const L = lens[i] ?? 1;
    const base = P(bx, -0.2);
    if (fg === 'up') d.line(base, P(bx * 1.08, -0.2 - L), op);
    if (fg === 'out') d.line(base, P(bx + (bx < 0 ? -1 : 1) * L * 0.55, -0.2 - L * 0.8), op);
    if (fg === 'bent') d.path([base, P(bx, -0.2 - L * 0.55), P(bx + 0.06, -0.2 - L * 0.7), P(bx + 0.12, -0.2 - L * 0.45)], op);
    if (fg === 'tip') d.path([base, P(bx, -0.2 - L * 0.45), meet], op);
  });
  if (thumb === 'out') d.line(P(-0.58, 0.25), P(-1.05, -0.2), op);
  if (thumb === 'side') d.line(P(-0.58, 0.25), P(-0.72, -0.45), op);
  if (thumb === 'in') d.path([P(-0.58, 0.3), P(-0.75, -0.3), meet], op);
  if (fingers.includes('tip')) d.circle(meet, s * 0.12, { ...op, fill: 'accent', fillOpacity: 0.8, at: (op.at ?? d.t) + 0.2 });
}

/** The hastas used in this book's animal lessons: finger shapes and thumb (our reading of the gestures). */
export const HASTA = {
  mayura: { fingers: ['up', 'up', 'tip', 'up'], thumb: 'in' },
  simhamukha: { fingers: ['up', 'tip', 'tip', 'up'], thumb: 'in' },
  sarpasheersha: { fingers: ['up', 'up', 'up', 'up'], thumb: 'side' },
  vyaghra: { fingers: ['bent', 'bent', 'bent', 'bent'], thumb: 'out' },
  mukula: { fingers: ['tip', 'tip', 'tip', 'tip'], thumb: 'in' },
  pataka: { fingers: ['up', 'up', 'up', 'up'], thumb: 'side' },
} as const satisfies Record<string, { fingers: readonly Finger[]; thumb: Thumb }>;

// ---------------------------------------------------------------------------------------------------
// Glyphs (unit box -1..1, y down; animals face right and stand on y = 1: draw them with `standing: true`).

const oval = (cx: number, cy: number, rx: number, ry: number, n = 18): Pt[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as Pt;
  });

/** A deer with antlers. */
export const DEER: Glyph = p => {
  p.line(oval(-0.05, 0.05, 0.55, 0.24), 'ink', 3, true);
  p.line([[0.4, -0.05], [0.58, -0.5]], 'ink', 3);
  p.line(oval(0.72, -0.55, 0.2, 0.11, 14), 'ink', 3, true);
  p.ring([0.78, -0.58], 0.03, 'ink', 2, true);
  p.line([[0.6, -0.65], [0.5, -0.95], [0.38, -1]], 'ink', 2.5);
  p.line([[0.53, -0.85], [0.66, -0.98]], 'ink', 2.5);
  p.line([[0.68, -0.66], [0.72, -0.96]], 'ink', 2.5);
  [-0.42, -0.25, 0.22, 0.38].forEach(x => p.line([[x, 0.22], [x + 0.03, 1]], 'ink', 2.5));
  p.line([[-0.58, -0.02], [-0.72, -0.18]], 'ink', 2.5);
};

/** A turtle: a round shell with a pattern, a head and short legs. */
export const TURTLE: Glyph = p => {
  p.line([[-0.75, 0.7], ...arc([0, 0.7], 0.75, 180, 360, 14, 0.62), [0.75, 0.7]], 'ink', 3, true, 'tint');
  p.line([[-0.35, 0.7], [-0.25, 0.35], [0.25, 0.35], [0.35, 0.7]], 'ink', 2);
  p.line([[-0.25, 0.35], [-0.15, 0.15], [0.15, 0.15], [0.25, 0.35]], 'ink', 2);
  p.ring([0.95, 0.55], 0.16, 'ink', 3);
  p.ring([1.0, 0.5], 0.03, 'ink', 2, true);
  p.line([[-0.55, 0.72], [-0.6, 1]], 'ink', 3);
  p.line([[0.5, 0.72], [0.55, 1]], 'ink', 3);
  p.line([[-0.75, 0.68], [-0.95, 0.8]], 'ink', 2.5);
};

/** A rat: a pointed face, a round ear and a long tail. */
export const RAT: Glyph = p => {
  p.line([[-0.5, 0.95], ...arc([-0.05, 0.62], 0.48, 180, 340, 12, 0.33), [0.75, 0.75], [0.35, 0.95]], 'ink', 3, true);
  p.ring([0.25, 0.36], 0.13, 'ink', 2.5);
  p.ring([0.5, 0.62], 0.03, 'ink', 2, true);
  p.line([[-0.5, 0.9], [-0.8, 0.85], [-0.95, 0.6], [-0.85, 0.35]], 'ink', 2);
  p.line([[0.75, 0.75], [0.95, 0.68]], 'ink', 1.5);
  p.line([[0.75, 0.78], [0.95, 0.85]], 'ink', 1.5);
  p.line([[-0.2, 0.95], [-0.22, 1]], 'ink', 2.5);
  p.line([[0.2, 0.95], [0.22, 1]], 'ink', 2.5);
};

/** A crow (a black bird): a filled body, a pointed beak. */
export const CROW: Glyph = p => {
  p.line([[-0.8, 0.1], [-0.3, -0.2], [0.35, -0.25], [0.55, -0.45], [0.9, -0.38], [0.6, -0.25], [0.5, 0.15], [0.1, 0.35], [-0.5, 0.3]], 'ink', 3, true, 'ink');
  p.ring([0.6, -0.36], 0.04, 'tint', 2, true);
  p.line([[0.05, 0.35], [0, 0.75]], 'ink', 2.5);
  p.line([[0.25, 0.3], [0.25, 0.75]], 'ink', 2.5);
};

/** A lion with a mane. */
export const LION: Glyph = p => {
  p.line(oval(-0.1, 0.25, 0.6, 0.27), 'ink', 3, true);
  const mane: Pt[] = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const r = i % 2 === 0 ? 0.42 : 0.33;
    return [0.55 + r * Math.cos(a), -0.12 + r * Math.sin(a)] as Pt;
  });
  p.line(mane, 'ink', 2.5, true, 'tint');
  p.ring([0.6, -0.1], 0.22, 'ink', 3);
  p.ring([0.68, -0.16], 0.03, 'ink', 2, true);
  p.line([[0.74, -0.02], [0.82, -0.02]], 'ink', 2);
  [-0.5, -0.3, 0.12, 0.32].forEach(x => p.line([[x, 0.45], [x, 1]], 'ink', 3.5));
  p.line([[-0.7, 0.2], [-0.9, -0.1], [-0.95, -0.3]], 'ink', 2.5);
  p.ring([-0.95, -0.35], 0.07, 'ink', 2, true);
};

/** A hare: long ears, a round tail. */
export const HARE: Glyph = p => {
  p.line(oval(-0.1, 0.55, 0.45, 0.3), 'ink', 3, true);
  p.ring([0.4, 0.15], 0.2, 'ink', 3);
  p.ring([0.48, 0.1], 0.03, 'ink', 2, true);
  p.line(oval(0.3, -0.35, 0.07, 0.3, 12), 'ink', 2.5, true);
  p.line(oval(0.45, -0.32, 0.07, 0.28, 12), 'ink', 2.5, true);
  p.ring([-0.58, 0.45], 0.09, 'ink', 2.5);
  p.line([[-0.3, 0.8], [-0.4, 1]], 'ink', 3);
  p.line([[0.15, 0.8], [0.2, 1]], 'ink', 3);
};

/** A sack tied at the top. */
export const SACK: Glyph = p => {
  p.line([[-0.3, -0.55], [-0.7, 0.2], [-0.6, 0.85], [0.6, 0.85], [0.7, 0.2], [0.3, -0.55]], 'ink', 3, true, 'tint');
  p.line([[-0.35, -0.6], [0.35, -0.6]], 'ink', 3);
  p.line([[-0.2, -0.6], [-0.35, -0.95]], 'ink', 2);
  p.line([[0.2, -0.6], [0.35, -0.95]], 'ink', 2);
};

/** Manjira: two small cymbals joined by a cord. */
export const MANJIRA: Glyph = p => {
  p.line(oval(-0.45, 0.3, 0.42, 0.15), 'ink', 3, true, 'tint');
  p.line(oval(0.45, 0.3, 0.42, 0.15), 'ink', 3, true, 'tint');
  p.ring([-0.45, 0.22], 0.08, 'ink', 2, true);
  p.ring([0.45, 0.22], 0.08, 'ink', 2, true);
  p.line([[-0.45, 0.15], [-0.3, -0.6], [0, -0.8], [0.3, -0.6], [0.45, 0.15]], 'primary', 2);
};

/** Ghatam: a round clay pot played with the fingers and palms. */
export const GHATAM: Glyph = p => {
  p.line([[-0.3, -0.6], ...arc([0, 0.15], 0.8, 235, -55, 18, 0.75), [0.3, -0.6]], 'ink', 3);
  p.line(oval(0, -0.62, 0.32, 0.08), 'ink', 2.5, true);
};

/** A popsicle-stick harmonica: two sticks with a paper strip between, a rubber band at each end. */
export const STICK_HARMONICA: Glyph = p => {
  p.line([[-0.95, -0.25], [0.95, -0.25], [0.95, -0.05], [-0.95, -0.05]], 'ink', 3, true);
  p.line([[-0.95, 0.05], [0.95, 0.05], [0.95, 0.25], [-0.95, 0.25]], 'ink', 3, true);
  p.line([[-0.85, 0], [0.85, 0]], 'primary', 2);
  [-0.75, 0.75].forEach(x => p.line([[x - 0.05, -0.35], [x + 0.05, -0.35], [x + 0.05, 0.35], [x - 0.05, 0.35]], 'accent', 2.5, true));
};
