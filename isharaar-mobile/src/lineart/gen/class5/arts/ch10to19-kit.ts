/**
 * Drawing and writing helpers for Class 5 Arts (Bansuri), chapters 10 to 19: music (10 to 14) and dance (15 to 19).
 * Pure geometry on a `Draw`: no randomness, no React, no network. Only these chapters use this file.
 *
 * The learners are Deaf or hard of hearing, so a beat is always something to see (a dot, a block, a raised hand, a
 * clap or a foot drawn on a beat line) or to feel (a drum on the floor, a hand on a drum), never a sound to hear.
 * Several helpers are our own copies of the Class 3 dance helpers (beat line, footprint, clap), renamed where needed.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { front, glyph, type FrontPose, type Glyph, type PersonLook } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** The same text in both languages (names, numbers, swara letters written the same way). */
export const same = (s: string): Bi => ({ en: s, hi: s });

/** A number as text in both languages. */
export const num = (n: number): Bi => same(String(n));

/** An item of a list, wrapping round (for tuples typed with noUncheckedIndexedAccess). */
export const pick = <T,>(a: readonly T[], i: number): T => a[((i % a.length) + a.length) % a.length] as T;

/** A label (size 14 unless given), centred on `p` horizontally; `p` is near the text's baseline. */
export function label(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): void {
  d.text(p, text, { size: 14, ...o });
}

/** A quick check with the right answer placed at `slot` among the wrong ones (so answers do not always come first). */
export function ask(question: Bi, right: Bi, wrong: readonly Bi[], why: Bi, slot = 0): Check {
  const pos = Math.max(0, Math.min(slot, wrong.length));
  const options = [...wrong.slice(0, pos), right, ...wrong.slice(pos)];
  return { question, options, answer: options.indexOf(right), why };
}

/** Quiz options with the right answer at `slot`: `{ options, answer }`, ready to spread into a quiz round. */
export function choose(right: Bi, wrong: readonly Bi[], slot = 0): { options: Bi[]; answer: number } {
  const pos = Math.max(0, Math.min(slot, wrong.length));
  const options = [...wrong.slice(0, pos), right, ...wrong.slice(pos)];
  return { options, answer: pos };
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

/** A numbered circle (a step of a sequence). */
export function badge(d: Draw, at: Pt, n: number | string, o: Opts = {}): void {
  d.circle(at, 11, { stroke: 2.5, dur: 0.3, ...o });
  d.text([at[0], at[1] + 5], String(n), { size: 14, dur: 0.2, ...o });
}

/** A tick (a "yes" mark that is a shape, not only a colour). */
export function tick(d: Draw, c: Pt, o: Opts = {}): void {
  d.path([[c[0] - 7, c[1]], [c[0] - 2, c[1] + 6], [c[0] + 8, c[1] - 7]], { role: 'primary', stroke: 3.5, ...o });
}

/** A cross (a "no" mark). */
export function cross(d: Draw, c: Pt, o: Opts = {}): void {
  d.line([c[0] - 6, c[1] - 6], [c[0] + 6, c[1] + 6], { role: 'accent', stroke: 3.5, ...o });
  d.line([c[0] + 6, c[1] - 6], [c[0] - 6, c[1] + 6], { role: 'accent', stroke: 3.5, ...o });
}

/** Short wavy lines on both sides of `c`: something shaking that you can feel (a drum beat in the floor). */
export function shake(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  [-1, 1].forEach((side, i) => {
    [0, 1].forEach(k => {
      const x = c[0] + side * (r + 6 + k * 8);
      d.path([[x, c[1] - 9], [x + side * 3, c[1] - 3], [x, c[1] + 3], [x + side * 3, c[1] + 9]], { role: 'accent', stroke: 2, ...o, at: at + i * 0.1 + k * 0.2, dur: 0.2 });
    });
  });
}

/** A rounded speech or thought box with a short tail to `tail`. */
export function bubble(d: Draw, c: Pt, w: number, h: number, tail: Pt, o: Opts = {}): void {
  const [x, y] = c;
  const op: Opts = { stroke: 2, dur: 0.3, ...o };
  d.poly([[x - w / 2 + 8, y - h / 2], [x + w / 2 - 8, y - h / 2], [x + w / 2, y - h / 2 + 8], [x + w / 2, y + h / 2 - 8], [x + w / 2 - 8, y + h / 2], [x - w / 2 + 8, y + h / 2], [x - w / 2, y + h / 2 - 8], [x - w / 2, y - h / 2 + 8]], op);
  const bx = Math.max(x - w / 2 + 12, Math.min(x + w / 2 - 12, tail[0]));
  const by = tail[1] > y ? y + h / 2 : y - h / 2;
  d.path([[bx - 6, by], tail, [bx + 6, by]], op);
}

/** A round face; its mood is shown by the mouth, eyes and brows (never by colour). */
export type Mood = 'happy' | 'laugh' | 'sad' | 'angry' | 'scared' | 'wonder' | 'calm' | 'disgust' | 'brave' | 'love';

export function face(d: Draw, at: Pt, r: number, mood: Mood, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.4, ...o };
  d.circle(at, r, op);
  const ex = r * 0.36;
  const ey = y - r * 0.18;
  const eyeR = mood === 'wonder' || mood === 'scared' ? r * 0.12 : r * 0.07;
  if (mood === 'laugh') {
    [-1, 1].forEach(f => d.path([[x + f * ex - r * 0.12, ey + 2], [x + f * ex, ey - 4], [x + f * ex + r * 0.12, ey + 2]], op));
  } else if (mood === 'love') {
    [-1, 1].forEach(f => d.path([[x + f * ex - r * 0.1, ey], [x + f * ex, ey + r * 0.08], [x + f * ex + r * 0.1, ey]], op));
  } else {
    [-1, 1].forEach(f => d.circle([x + f * ex, ey], eyeR, { ...op, fill: 'ink', fillOpacity: mood === 'wonder' || mood === 'scared' ? 0 : 1 }));
  }
  const brow = (inner: number, outer: number): void => {
    [-1, 1].forEach(f => d.line([x + f * r * 0.15, ey - r * inner], [x + f * r * 0.55, ey - r * outer], { ...op, stroke: 2.5 }));
  };
  const m = r * 0.42;
  const my = y + r * 0.38;
  if (mood === 'happy' || mood === 'love') {
    d.path([[x - m, my - r * 0.08], [x - m * 0.5, my + r * 0.12], [x, my + r * 0.18], [x + m * 0.5, my + r * 0.12], [x + m, my - r * 0.08]], op);
  } else if (mood === 'laugh') {
    d.poly([[x - m, my - r * 0.1], [x + m, my - r * 0.1], [x + m * 0.6, my + r * 0.2], [x, my + r * 0.3], [x - m * 0.6, my + r * 0.2]], op);
  } else if (mood === 'sad') {
    brow(0.4, 0.24);
    d.path([[x - m, my + r * 0.15], [x - m * 0.5, my - r * 0.02], [x, my - r * 0.06], [x + m * 0.5, my - r * 0.02], [x + m, my + r * 0.15]], op);
  } else if (mood === 'angry') {
    brow(0.18, 0.4);
    d.line([x - m * 0.8, my + r * 0.05], [x + m * 0.8, my + r * 0.05], { ...op, stroke: 3 });
  } else if (mood === 'scared') {
    brow(0.4, 0.3);
    d.path([[x - m * 0.7, my + r * 0.1], [x - m * 0.35, my], [x, my + r * 0.1], [x + m * 0.35, my], [x + m * 0.7, my + r * 0.1]], op);
  } else if (mood === 'wonder') {
    brow(0.42, 0.42);
    d.circle([x, my + r * 0.05], r * 0.14, op);
  } else if (mood === 'calm') {
    d.path([[x - m * 0.7, my], [x, my + r * 0.08], [x + m * 0.7, my]], op);
  } else if (mood === 'disgust') {
    brow(0.25, 0.3);
    d.path([[x - m, my + r * 0.05], [x - m * 0.3, my - r * 0.08], [x + m * 0.3, my + r * 0.1], [x + m, my - r * 0.05]], op);
  } else {
    brow(0.3, 0.42);
    d.line([x - m * 0.7, my], [x + m * 0.7, my], { ...op, stroke: 3 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Hands, feet and beats.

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

/** A small raised open hand (a beat you can see); `fingers` up (1 to 5) for counting in. */
export function raisedHand(d: Draw, at: Pt, s = 11, o: Opts & { fingers?: number } = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  const n = Math.max(0, Math.min(5, o.fingers ?? 5));
  d.path([[x - s * 0.45, y + s], [x - s * 0.5, y], [x + s * 0.5, y], [x + s * 0.45, y + s]], op);
  [-0.4, -0.13, 0.13, 0.4].forEach((f, i) => {
    const up = i < Math.min(4, n - (n === 5 ? 1 : 0));
    if (up) d.line([x + f * s, y], [x + f * s * 1.2, y - s * 0.95], op);
    else d.path([[x + f * s, y], [x + f * s, y - s * 0.25], [x + f * s + s * 0.08, y - s * 0.1]], { ...op, stroke: 2 });
  });
  if (n === 5) d.line([x - s * 0.5, y + s * 0.3], [x - s * 0.95, y - s * 0.2], op);
  else d.line([x - s * 0.5, y + s * 0.3], [x - s * 0.2, y + s * 0.1], { ...op, stroke: 2 });
}

/** A flat hand seen from the side, palm down on a surface (a tap), with the forearm and marks that show the hit. */
export function tapHand(d: Draw, at: Pt, s = 11, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  // Mitten outline: the wrist on the left, the fingertips on the right, the thumb as a bump on top.
  d.path([[x - s * 1.6, y - s * 1.3], [x - s * 0.9, y - s * 0.75], [x - s * 0.2, y - s * 0.75], [x + s * 0.1, y - s * 1.05], [x + s * 0.45, y - s * 0.9], [x + s * 0.4, y - s * 0.6], [x + s * 1.1, y - s * 0.5], [x + s * 1.3, y - s * 0.2], [x + s * 1.2, y], [x - s * 1.0, y], [x - s * 1.9, y - s * 0.75]], op);
  [0.35, 0.65].forEach(f => d.line([x + s * f, y - s * 0.45], [x + s * (f + 0.55), y - s * 0.4], { ...op, stroke: 1.5 }));
  d.line([x - s * 2.0, y + 3], [x + s * 1.8, y + 3], { ...op, stroke: 2 });
  const t = (o.at ?? d.t) + 0.25;
  [-1, 1].forEach(f => d.line([x + s * 0.1 + f * s * 1.6, y - s * 0.1], [x + s * 0.1 + f * s * 2.0, y - s * 0.6], { ...op, stroke: 2, at: t, dur: 0.15 }));
}

/** A heart outline (a feeling, belief or love), centred on `c`, about 2 × `r` wide. */
export function heart(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const pts: Pt[] = [];
  for (let i = 0; i <= 32; i++) {
    const t = (i / 32) * 2 * Math.PI;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    pts.push([c[0] + (x / 16) * r, c[1] - (y / 16) * r]);
  }
  d.poly(pts, { stroke: 3, dur: 0.5, ...o });
}

/** A finger snap: a thumb and middle finger with a small star where they snap. */
export function snapHand(d: Draw, at: Pt, s = 11, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  d.path([[x - s * 0.4, y + s], [x - s * 0.5, y + s * 0.1], [x - s * 0.1, y - s * 0.3], [x + s * 0.45, y - s * 0.1], [x + s * 0.4, y + s]], op);
  d.path([[x - s * 0.1, y - s * 0.3], [x + s * 0.05, y - s * 0.9], [x + s * 0.4, y - s * 0.7]], op);
  const t = (o.at ?? d.t) + 0.25;
  [0, 1, 2].forEach(k => {
    const a = -0.9 + k * 0.6;
    d.line([x + s * 0.65 + Math.cos(a) * 3, y - s * 0.8 + Math.sin(a) * 3], [x + s * 0.65 + Math.cos(a) * 9, y - s * 0.8 + Math.sin(a) * 9], { ...op, stroke: 2, at: t, dur: 0.15 });
  });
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
  d.text([x, y + 0.45 * s], side, { size: Math.max(12, s * 1.1), ...o, at: (o.at ?? d.t) + 0.1, dur: 0.2 });
}

/** A foot stamping flat on the floor, seen from the side, with marks that show the hit. */
export function stampFoot(d: Draw, at: Pt, s = 11, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  d.path([[x - s * 0.6, y - s * 1.6], [x - s * 0.6, y - s * 0.4], [x - s * 0.8, y], [x + s * 1.1, y], [x + s * 1.0, y - s * 0.4], [x - s * 0.1, y - s * 0.6], [x - s * 0.05, y - s * 1.6]], op);
  d.line([x - s * 1.4, y + 3], [x + s * 1.6, y + 3], { ...op, stroke: 2 });
  const t = (o.at ?? d.t) + 0.25;
  [-1, 1].forEach(f => d.line([x + s * 0.15 + f * s * 1.25, y - s * 0.2], [x + s * 0.15 + f * s * 1.65, y - s * 0.7], { ...op, stroke: 2, at: t, dur: 0.15 }));
}

/** What happens on one beat. */
export type BeatCell = 'L' | 'R' | 'clap' | 'snap' | 'tap' | 'stamp' | 'hand' | 'dot';

export const BEAT_WORD: Record<BeatCell, Bi> = {
  L: cap('LEFT', 'बायाँ'),
  R: cap('RIGHT', 'दायाँ'),
  clap: cap('CLAP', 'ताली'),
  snap: cap('SNAP', 'चुटकी'),
  tap: cap('TAP', 'थाप'),
  stamp: cap('STAMP', 'पद-थाप'),
  hand: cap('HAND UP', 'हाथ ऊपर'),
  dot: cap('BEAT', 'मात्रा'),
};

/** The icon of a beat cell, centred on `at`. */
export function beatIcon(d: Draw, cell: BeatCell, at: Pt, s = 11, o: Opts = {}): void {
  if (cell === 'L' || cell === 'R') footprint(d, at, cell, s * 0.85, o);
  else if (cell === 'clap') clapHands(d, at, s, o);
  else if (cell === 'snap') snapHand(d, at, s, o);
  else if (cell === 'tap') tapHand(d, [at[0], at[1] + s * 0.4], s, o);
  else if (cell === 'stamp') stampFoot(d, [at[0] - s * 0.2, at[1] + s * 0.8], s * 0.85, o);
  else if (cell === 'hand') raisedHand(d, [at[0], at[1] - 2], s, o);
}

export interface BeatLineOpts {
  /** Seconds between beats (default 0.5). */
  every?: number;
  /** Write the action word (CLAP, SNAP) under each icon (default true). */
  words?: boolean;
  /** Draw the arrow that goes back to beat 1 (repeat). */
  repeat?: boolean;
  /** Size of the icons (default 11). */
  s?: number;
  /** Beat numbers to write under the dots (default 1, 2, 3, ...). */
  numbers?: readonly (string | Bi)[];
  at?: number;
}

/**
 * A row of beats: a line with one numbered dot per beat, and above each dot what to do on it (a footprint with
 * L or R, a clap, a snap, a stamp). The dots appear one after another, left to right. Returns the dot positions.
 */
export function beatLine(d: Draw, cells: readonly BeatCell[], x0: number, x1: number, y: number, o: BeatLineOpts = {}): Pt[] {
  const start = o.at ?? d.t;
  const every = o.every ?? 0.5;
  const s = o.s ?? 11;
  const n = cells.length;
  const pts: Pt[] = cells.map((_, i) => [n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1), y]);
  d.line([x0 - 10, y], [x1 + 10, y], { role: 'grid', stroke: 2, at: start, dur: 0.3 });
  cells.forEach((cell, i) => {
    const x = pts[i]?.[0] ?? x0;
    const t = start + 0.3 + i * every;
    const iconY = y - s * 2.6 - (o.words === false ? 0 : 12);
    beatIcon(d, cell, [x, iconY], s, { at: t });
    if (o.words !== false && cell !== 'dot') d.text([x, y - 12], BEAT_WORD[cell], { size: 12, at: t + 0.1 });
    d.circle([x, y], 6, { fill: 'ink', fillOpacity: 1, at: t, dur: 0.2 });
    d.text([x, y + 22], o.numbers?.[i] ?? String(i + 1), { size: 14, at: t });
  });
  if (o.repeat) {
    const t = start + 0.3 + n * every;
    d.path([[x1, y + 30], [x1 - 20, y + 36], [x0 + 20, y + 36], [x0, y + 30]], { role: 'accent', stroke: 2, at: t, dur: 0.4 });
    d.path([[x0 + 7, y + 26], [x0, y + 30], [x0 + 8, y + 35]], { role: 'accent', stroke: 2, at: t + 0.4, dur: 0.15 });
  }
  d.t = Math.max(d.t, start + 0.3 + n * every + (o.repeat ? 0.6 : 0));
  return pts;
}

/** Blocks in a row, one per beat, with a word written in each; each lights up in turn. Returns the block centres. */
export function blocks(d: Draw, words: readonly (string | Bi)[], x0: number, y: number, w: number, o: { every?: number; at?: number; gap?: number; h?: number; size?: number; numbers?: boolean } = {}): Pt[] {
  const start = o.at ?? d.t;
  const every = o.every ?? 0.5;
  const gap = o.gap ?? 8;
  const h = o.h ?? 34;
  const out: Pt[] = [];
  words.forEach((b, i) => {
    const x = x0 + i * (w + gap);
    const t = start + i * every;
    d.rect([x, y], [x + w, y + h], { stroke: 2.5, at: t, dur: 0.2 });
    d.rect([x + 3, y + 3], [x + w - 3, y + h - 3], { noStroke: true, fill: 'accent', fillOpacity: 0.3, at: t + 0.15, dur: 0.1, hideAt: t + every });
    d.text([x + w / 2, y + h / 2 + 5], b, { size: o.size ?? 15, at: t });
    if (o.numbers !== false) d.text([x + w / 2, y + h + 18], String(i + 1), { size: 13, at: t });
    out.push([x + w / 2, y + h / 2]);
  });
  d.t = Math.max(d.t, start + words.length * every);
  return out;
}

// ---------------------------------------------------------------------------------------------------
// People.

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

/** Front-view poses used across these chapters (angles from straight down, positive opens outward). */
export const POSE = {
  stand: { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] },
  joy: { arms: [[130, -30], [130, -30]], legs: [[6, 0], [6, 0]] },
  sing: { arms: [[35, 70], [35, 70]], legs: [[4, 0], [4, 0]] },
  sway: { arms: [[150, -20], [70, 20]], legs: [[4, 0], [16, -12]], tilt: 8 },
  swayBack: { arms: [[70, 20], [150, -20]], legs: [[16, -12], [4, 0]], tilt: -8 },
  clap: { arms: [[40, -80], [40, -80]], legs: [[4, 0], [4, 0]] },
  oneUp: { arms: [[14, 4], [165, 0]], legs: [[4, 0], [4, 0]] },
  armsOut: { arms: [[90, 0], [90, 0]], legs: [[4, 0], [4, 0]] },
  armsUp: { arms: [[170, 0], [170, 0]], legs: [[4, 0], [4, 0]] },
  diagonal: { arms: [[135, 0], [45, 0]], legs: [[6, 0], [6, 0]] },
  hipHand: { arms: [[50, -120], [140, -40]], legs: [[8, 0], [8, 0]] },
  statue: { arms: [[160, -40], [60, -60]], legs: [[4, 0], [40, -60]] },
  kneel: { arms: [[60, -40], [60, -40]], legs: [[60, -100], [60, -100]], hipY: 30 },
} satisfies Record<string, FrontPose>;

/** A row of children seen from the front, standing on y 196, appearing one after another. */
export function childrenRow(d: Draw, xs: readonly number[], o: { pose?: FrontPose; poses?: readonly FrontPose[]; height?: number; at?: number; every?: number; looks?: readonly PersonLook[] } = {}): void {
  const start = o.at ?? d.t;
  xs.forEach((x, i) => {
    front(d, { at: [x, 196], pose: o.poses?.[i] ?? o.pose ?? POSE.stand, look: o.looks?.[i] ?? (i % 2 ? 'boy' : 'girl'), height: o.height ?? 90, start: start + i * (o.every ?? 0.2) });
  });
  d.t = Math.max(d.t, start + xs.length * (o.every ?? 0.2) + 0.4);
}

// ---------------------------------------------------------------------------------------------------
// Things (glyphs in a -1..1 box, y down).

/** A paper cup standing upright (open end up). */
export const CUP_UP: Glyph = p => {
  p.line([[-0.6, -0.8], [-0.4, 0.8], [0.4, 0.8], [0.6, -0.8]], 'ink', 3);
  p.line([[-0.6, -0.8], [0.6, -0.8]], 'ink', 2);
};
/** A paper cup turned upside down (open end on the table). */
export const CUP_DOWN: Glyph = p => {
  p.line([[-0.6, 0.8], [-0.4, -0.8], [0.4, -0.8], [0.6, 0.8]], 'ink', 3);
  p.line([[-0.4, -0.8], [0.4, -0.8]], 'ink', 2);
};
/** A fishing boat with an oar, on waves. */
export const BOAT: Glyph = p => {
  p.line([[-1, -0.1], [1, -0.1], [0.65, 0.4], [-0.7, 0.4]], 'ink', 3, true);
  p.line([[0.1, -0.1], [0.1, -0.95]], 'ink', 2.5);
  p.line([[0.1, -0.9], [0.7, -0.25], [0.1, -0.25]], 'ink', 2.5, true);
  p.line([[-0.5, -0.4], [-0.9, 0.7]], 'ink', 2.5);
  [0.6, 0.85].forEach(y => p.line(Array.from({ length: 9 }, (_, i) => [-1 + i / 4, y + 0.06 * Math.sin(i * 1.7)] as Pt), 'primary', 2));
};
/** A flag on a pole. */
export const FLAG: Glyph = p => {
  p.line([[-0.7, -1], [-0.7, 1]], 'ink', 3);
  p.line([[-0.7, -0.95], [0.8, -0.95], [0.8, -0.05], [-0.7, -0.05]], 'ink', 2.5, true);
  p.ring([0.05, -0.5], 0.17, 'ink', 2);
  p.line([[-0.7, -0.65], [0.8, -0.65]], 'grid', 1.5);
  p.line([[-0.7, -0.35], [0.8, -0.35]], 'grid', 1.5);
};
/** A clock face showing a time (hour hand angle from twelve, in hours). */
export function clockGlyph(hour: number, minute = 0): Glyph {
  return p => {
    p.ring([0, 0], 0.95, 'ink', 3);
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      p.line([[0.78 * Math.sin(a), -0.78 * Math.cos(a)], [0.9 * Math.sin(a), -0.9 * Math.cos(a)]], 'ink', 1.5);
    }
    const ha = ((hour % 12) + minute / 60) * (Math.PI / 6);
    const ma = (minute / 60) * 2 * Math.PI;
    p.line([[0, 0], [0.45 * Math.sin(ha), -0.45 * Math.cos(ha)]], 'ink', 3.5);
    p.line([[0, 0], [0.7 * Math.sin(ma), -0.7 * Math.cos(ma)]], 'ink', 2.5);
  };
}
/** A mobile phone shaking (a buzzing alarm you can feel). */
export const PHONE: Glyph = p => {
  p.line([[-0.4, -0.9], [0.4, -0.9], [0.4, 0.9], [-0.4, 0.9]], 'ink', 3, true);
  p.line([[-0.3, -0.7], [0.3, -0.7], [0.3, 0.6], [-0.3, 0.6]], 'grid', 1.5, true);
  [-1, 1].forEach(f => {
    p.line([[f * 0.6, -0.4], [f * 0.75, -0.2], [f * 0.6, 0], [f * 0.75, 0.2]], 'accent', 2);
    p.line([[f * 0.88, -0.3], [f * 1, -0.1], [f * 0.88, 0.1]], 'accent', 2);
  });
};
/** A small radio with a dial and a speaker grille. */
export const RADIO: Glyph = p => {
  p.line([[-0.95, -0.4], [0.95, -0.4], [0.95, 0.7], [-0.95, 0.7]], 'ink', 3, true);
  p.line([[0.5, -0.4], [0.9, -1]], 'ink', 2);
  p.ring([-0.45, 0.15], 0.3, 'ink', 2);
  p.ring([0.5, 0.15], 0.12, 'ink', 2);
  [-0.65, -0.45, -0.25].forEach(x => p.line([[x, -0.05], [x, 0.35]], 'grid', 1.5));
};
/** A television on a stand. */
export const TV: Glyph = p => {
  p.line([[-0.95, -0.7], [0.95, -0.7], [0.95, 0.5], [-0.95, 0.5]], 'ink', 3, true);
  p.line([[-0.8, -0.55], [0.8, -0.55], [0.8, 0.35], [-0.8, 0.35]], 'grid', 1.5, true);
  p.line([[-0.3, 0.5], [-0.45, 0.9]], 'ink', 2.5);
  p.line([[0.3, 0.5], [0.45, 0.9]], 'ink', 2.5);
};

/** Draws a glyph centred on `at` with half-width `size`. */
export function gly(d: Draw, g: Glyph, at: Pt, size: number, o: { start?: number; dur?: number; hideAt?: number } = {}): void {
  glyph(d, g, { at, size, ...o });
}

// ---------------------------------------------------------------------------------------------------
// Instruments of chapter 12 (glyphs in a -1..1 box, y down).

/** An ektara: a half coconut shell at the bottom, a bamboo stick up from it, one string from peg to peg. */
export const EKTARA: Glyph = p => {
  const shell: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const a = (i / 12) * Math.PI;
    return [0.45 * Math.cos(a), 0.55 + 0.4 * Math.sin(a)] as Pt;
  });
  p.line(shell, 'ink', 3);
  p.line([[-0.45, 0.55], [0.45, 0.55]], 'ink', 2);
  p.line([[-0.12, 0.5], [-0.12, -1]], 'ink', 3);
  p.line([[0.12, 0.5], [0.12, -1]], 'ink', 3);
  p.line([[-0.25, -0.85], [0.25, -0.85]], 'ink', 3);
  p.line([[0, -0.85], [0, 0.85]], 'primary', 1.5);
};

/** A rudraveena: a long tube with frets on top and two big round resonators (thumba) hanging below. */
export const RUDRAVEENA: Glyph = p => {
  p.line([[-1, -0.55], [1, -0.55], [1, -0.4], [-1, -0.4]], 'ink', 3, true);
  for (let i = 0; i < 9; i++) p.line([[-0.75 + i * 0.17, -0.55], [-0.75 + i * 0.17, -0.68]], 'ink', 1.5);
  p.line([[-1, -0.62], [1, -0.62]], 'primary', 1.2);
  [-0.6, 0.6].forEach(x => {
    p.line([[x, -0.4], [x, -0.15]], 'ink', 2.5);
    p.ring([x, 0.25], 0.4, 'ink', 3);
  });
};

/** A clay bird whistle: a round bird with a tail that is the mouthpiece, a small hole on top. */
export const BIRD_WHISTLE: Glyph = p => {
  const body: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const a = (i / 16) * 2 * Math.PI;
    return [0.1 + 0.6 * Math.cos(a), 0.15 + 0.45 * Math.sin(a)] as Pt;
  });
  p.line(body, 'ink', 3, true);
  p.ring([0.75, -0.35], 0.25, 'ink', 3);
  p.ring([0.8, -0.4], 0.05, 'ink', 2, true);
  p.line([[0.98, -0.38], [1.0, -0.3], [0.9, -0.28]], 'ink', 2.5);
  p.line([[-0.45, 0.0], [-1, -0.25], [-1, -0.05], [-0.45, 0.25]], 'ink', 3);
  p.ring([0.05, -0.28], 0.07, 'ink', 2);
  p.line([[-0.2, 0.6], [0.4, 0.6], [0.5, 0.75], [-0.3, 0.75]], 'ink', 2.5, true);
};

/** A santoor seen from above: a trapezoid box with many strings, and a pair of curved mallets (mizrab). */
export const SANTOOR_TOP: Glyph = p => {
  p.line([[-1, 0.6], [1, 0.6], [0.65, -0.55], [-0.65, -0.55]], 'ink', 3, true);
  for (let i = 1; i < 9; i++) {
    const y = -0.55 + (i * 1.15) / 9;
    const w = 0.65 + ((y + 0.55) / 1.15) * 0.35;
    p.line([[-w + 0.05, y], [w - 0.05, y]], 'primary', 1.2);
  }
  [-0.35, 0.35].forEach(x => p.line([[x, 0.1], [x, -0.1]], 'ink', 2));
};

// ---------------------------------------------------------------------------------------------------
// Notes and breath (chapter 13).

/** The seven swaras and upper Sa, in both scripts. Index 0..7. */
export const SWARA: readonly Bi[] = [
  cap('Sa', 'सा'),
  cap('Re', 'रे'),
  cap('Ga', 'ग'),
  cap('Ma', 'म'),
  cap('Pa', 'प'),
  cap('Dha', 'ध'),
  cap('Ni', 'नि'),
  cap('Sa+', 'सां'),
];

/**
 * Notes as stairs: one step per name, each higher than the last, the name written on the step. Steps in `skip` are
 * drawn dashed and empty (a note left out). Returns the top centre of each step.
 */
export function noteStairs(
  d: Draw,
  names: readonly Bi[],
  o: { x0?: number; x1?: number; base?: number; rise?: number; start?: number; every?: number; skip?: readonly number[]; size?: number; minH?: number; mirror?: boolean } = {},
): Pt[] {
  const x0 = o.x0 ?? 36;
  const x1 = o.x1 ?? 284;
  const base = o.base ?? 196;
  const rise = o.rise ?? 18;
  const w = (x1 - x0) / names.length;
  const start = o.start ?? d.t;
  const every = o.every ?? 0.25;
  return names.map((nm, i) => {
    const slot = o.mirror ? names.length - 1 - i : i;
    const at = start + slot * every;
    const top = base - (o.minH ?? rise) - rise * i;
    const skipped = o.skip?.includes(i) ?? false;
    d.rect([x0 + slot * w, top], [x0 + (slot + 1) * w, base], { stroke: skipped ? 1.5 : 2.5, at, dur: 0.25, ...(skipped ? { dash: true } : null) });
    if (!skipped) d.text([x0 + (slot + 0.5) * w, base - 6], nm, { size: o.size ?? 14, at, dur: 0.2 });
    return [x0 + (slot + 0.5) * w, top] as Pt;
  });
}

/** A wave from x0 to x1 around y: `regular` is an even, steady wave; otherwise an uneven, jumpy line (fixed shape). */
export function wave(d: Draw, x0: number, x1: number, y: number, regular: boolean, o: Opts & { amp?: number; waves?: number } = {}): void {
  const amp = o.amp ?? 16;
  const n = 64;
  const waves = o.waves ?? 5;
  const JUMP = [0.2, -0.9, 0.5, 1, -0.3, -1, 0.8, -0.6, 0.1, 0.9, -0.8, 0.4, -0.2, 1, -0.7, 0.3];
  const pts: Pt[] = Array.from({ length: n + 1 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    const v = regular ? Math.sin((i / n) * waves * 2 * Math.PI) : pick(JUMP, Math.floor((i * JUMP.length) / (n + 1)) + (i % 3)) * (i % 2 ? 1 : 0.6);
    return [x, y - amp * v] as Pt;
  });
  d.path(pts, { stroke: 2.5, dur: 0.8, ...o });
}

/** Box breathing: a square traced side by side; each side is one part (in, hold, out, hold) with `count` dots. */
export function breathBox(d: Draw, c: Pt, s: number, parts: readonly Bi[], o: { start?: number; every?: number; count?: number } = {}): void {
  const start = o.start ?? d.t;
  const every = o.every ?? 0.9;
  const h = s / 2;
  const [cx, cy] = c;
  const corners: Pt[] = [[cx - h, cy + h], [cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h]];
  const count = o.count ?? 4;
  for (let k = 0; k < 4; k++) {
    const a = pick(corners, k);
    const b = pick(corners, k + 1);
    const at = start + k * every;
    d.line(a, b, { stroke: 3.5, role: k % 2 === 0 ? 'primary' : 'ink', at, dur: every * 0.8 });
    for (let i = 1; i <= count; i++) {
      const f = i / (count + 1);
      d.circle([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f], 3.5, { fill: 'ink', fillOpacity: 1, noStroke: true, at: at + (f * every * 0.8) });
    }
    const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const off: Pt = k === 0 ? [-14, 5] : k === 1 ? [0, -12] : k === 2 ? [14, 5] : [0, 24];
    d.text([m[0] + off[0], m[1] + off[1]], pick(parts, k), { size: 14, at, anchor: k === 0 ? 'end' : k === 2 ? 'start' : 'middle' });
  }
}

/** A car seen from the side. */
export const CAR: Glyph = p => {
  p.line([[-1, 0.3], [-1, -0.05], [-0.55, -0.1], [-0.35, -0.5], [0.35, -0.5], [0.6, -0.1], [1, -0.05], [1, 0.3]], 'ink', 3, true);
  p.line([[-0.25, -0.1], [-0.2, -0.4], [0.25, -0.4], [0.4, -0.1]], 'ink', 2);
  p.ring([-0.55, 0.35], 0.2, 'ink', 3);
  p.ring([0.55, 0.35], 0.2, 'ink', 3);
};

/** An open notebook page with ruled lines. */
export const NOTEBOOK: Glyph = p => {
  p.line([[-1, -0.8], [0, -0.7], [1, -0.8], [1, 0.8], [0, 0.9], [-1, 0.8]], 'ink', 3, true);
  p.line([[0, -0.7], [0, 0.9]], 'ink', 2);
  for (let i = 0; i < 5; i++) {
    const y = -0.45 + i * 0.27;
    p.line([[-0.85, y], [-0.12, y + 0.05]], 'grid', 1.5);
    p.line([[0.12, y + 0.05], [0.85, y]], 'grid', 1.5);
  }
};

/**
 * A melody graph: time runs left to right, pitch goes up. Faint lines for the notes 0..top with their names on the
 * left; each group of notes is a row of dots joined by lines, with the note letter under each dot.
 */
export function melody(
  d: Draw,
  groups: readonly (readonly number[])[],
  letters: readonly Bi[],
  o: { x0?: number; x1?: number; base?: number; dy?: number; top?: number; start?: number; every?: number; names?: readonly Bi[] } = {},
): void {
  const x0 = o.x0 ?? 70;
  const x1 = o.x1 ?? 300;
  const base = o.base ?? 200;
  const dy = o.dy ?? 20;
  const top = o.top ?? 7;
  const start = o.start ?? d.t;
  const every = o.every ?? 0.3;
  for (let n = 0; n <= top; n++) {
    d.line([x0 - 6, base - n * dy], [x1, base - n * dy], { role: 'grid', stroke: 1, at: start });
    const nm = o.names?.[n];
    if (nm) d.text([x0 - 12, base - n * dy + 5], nm, { size: 12, anchor: 'end', at: start });
  }
  const total = groups.reduce((t, g) => t + g.length, 0) + groups.length - 1;
  const dx = (x1 - x0) / total;
  let k = 0;
  groups.forEach((g, gi) => {
    let prev: Pt | null = null;
    g.forEach(n => {
      const p: Pt = [x0 + (k + 0.5) * dx, base - n * dy];
      const at = start + 0.3 + k * every;
      if (prev) d.line(prev, p, { role: gi % 2 ? 'accent' : 'primary', stroke: 2.5, at: at - 0.1, dur: 0.2 });
      d.circle(p, 5.5, { fill: gi % 2 ? 'accent' : 'primary', fillOpacity: 1, at });
      const l = letters[n];
      if (l) d.text([p[0], base + 18], l, { size: 12, at });
      prev = p;
      k++;
    });
    k++;
  });
}

// ---------------------------------------------------------------------------------------------------
// Story animals and things (chapter 14).

/** A monkey sitting: round head with ears and face, body, curled tail. */
export const MONKEY: Glyph = p => {
  p.ring([0, -0.5], 0.32, 'ink', 3);
  p.ring([-0.38, -0.55], 0.1, 'ink', 2.5);
  p.ring([0.38, -0.55], 0.1, 'ink', 2.5);
  p.ring([0, -0.4], 0.16, 'ink', 2);
  p.ring([-0.11, -0.58], 0.03, 'ink', 2, true);
  p.ring([0.11, -0.58], 0.03, 'ink', 2, true);
  p.line([[-0.28, -0.2], [-0.35, 0.6], [0.35, 0.6], [0.28, -0.2]], 'ink', 3);
  p.line([[-0.25, 0.05], [-0.6, 0.3]], 'ink', 2.5);
  p.line([[0.25, 0.05], [0.6, 0.3]], 'ink', 2.5);
  p.line([[0.35, 0.55], [0.8, 0.5], [0.9, 0.2], [0.75, 0.05], [0.65, 0.2]], 'ink', 2.5);
};

/** A crocodile seen from the side, swimming right: long snout, ridged back, tail. */
export const CROC: Glyph = p => {
  p.line([[-1, 0.15], [-0.6, -0.05], [0.35, -0.12], [0.55, -0.25], [1, -0.12], [1, 0.0], [0.55, 0.02], [1, 0.1], [0.5, 0.2], [-0.4, 0.25]], 'ink', 3, true);
  for (let i = 0; i < 6; i++) {
    const x = -0.55 + i * 0.16;
    p.line([[x, -0.07], [x + 0.06, -0.2], [x + 0.12, -0.08]], 'ink', 2);
  }
  p.ring([0.55, -0.17], 0.04, 'ink', 2, true);
  p.line([[-0.2, 0.22], [-0.25, 0.4]], 'ink', 2.5);
  p.line([[0.25, 0.18], [0.2, 0.38]], 'ink', 2.5);
};

/** A snake raising its head (S-curve body, head with a tongue). */
export const SNAKE: Glyph = p => {
  const body: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const t = i / 16;
    return [-0.9 + t * 1.3, 0.6 - t * 0.9 + 0.25 * Math.sin(t * 3 * Math.PI)] as Pt;
  });
  p.line(body, 'ink', 4);
  p.ring([0.45, -0.4], 0.14, 'ink', 3);
  p.line([[0.58, -0.38], [0.75, -0.36], [0.82, -0.42]], 'accent', 2);
  p.line([[0.75, -0.36], [0.82, -0.3]], 'accent', 2);
};

/** A globe: a circle with an equator and two curved meridians. */
export const GLOBE: Glyph = p => {
  p.ring([0, 0], 0.9, 'ink', 3);
  p.line([[-0.9, 0], [0.9, 0]], 'ink', 2);
  p.line(Array.from({ length: 13 }, (_, i) => [0.45 * Math.sin((i / 12) * Math.PI), -0.9 + (i / 12) * 1.8] as Pt), 'ink', 2);
  p.line(Array.from({ length: 13 }, (_, i) => [-0.45 * Math.sin((i / 12) * Math.PI), -0.9 + (i / 12) * 1.8] as Pt), 'ink', 2);
};

// ---------------------------------------------------------------------------------------------------
// Hand gestures (hastas) and eye paths (chapter 15 onwards).

/** One finger: straight up, leaning out, bent at the top, or folded into the palm. */
export type Finger = 'up' | 'outL' | 'outR' | 'bent' | 'fold';
/** The thumb: out to the side, up beside the index, folded across the palm, or touching a finger's tip. */
export type Thumb = 'out' | 'up' | 'in' | 'touch';

/**
 * A right hand, palm facing you, drawn large at `c` (the middle of the palm). `fingers` are index, middle, ring and
 * little, left to right. With `thumb: 'touch'`, the thumb reaches the tip of finger `touch` and a ring marks the join.
 * `mirror` draws a left hand.
 */
export function hastaHand(
  d: Draw,
  c: Pt,
  s: number,
  o: { fingers: readonly [Finger, Finger, Finger, Finger]; thumb: Thumb; touch?: number; mirror?: boolean; at?: number; role?: Opts['role'] },
): void {
  const [cx, cy] = c;
  const f = o.mirror ? -1 : 1;
  const X = (x: number): number => cx + f * x * s;
  const Y = (y: number): number => cy + y * s;
  const at = o.at ?? d.t;
  const op: Opts = { stroke: 2.5, at, dur: 0.4, role: o.role };
  // Palm and wrist.
  d.path([[X(-0.52), Y(-0.35)], [X(-0.55), Y(0.45)], [X(-0.35), Y(0.85)], [X(-0.3), Y(1.35)]], op);
  d.path([[X(0.52), Y(-0.35)], [X(0.5), Y(0.5)], [X(0.32), Y(0.85)], [X(0.3), Y(1.35)]], op);
  const xs = [-0.39, -0.13, 0.13, 0.39];
  const len = [0.95, 1.05, 0.95, 0.75];
  const w = 0.12;
  const tips: Pt[] = [];
  o.fingers.forEach((st, i) => {
    const bx = pick(xs, i);
    const L = pick(len, i) * (st === 'bent' ? 0.5 : st === 'fold' ? 0.16 : 1);
    const lean = st === 'outL' ? -0.35 : st === 'outR' ? 0.35 : 0;
    const tx = bx + lean * L;
    const ty = -0.35 - L;
    const t = at + 0.3 + i * 0.1;
    const fo: Opts = { ...op, at: t, dur: 0.25 };
    d.path([[X(bx - w), Y(-0.35)], [X(tx - w), Y(ty + w)], [X(tx - w * 0.6), Y(ty)], [X(tx), Y(ty - w * 0.5)], [X(tx + w * 0.6), Y(ty)], [X(tx + w), Y(ty + w)], [X(bx + w), Y(-0.35)]], fo);
    if (st === 'bent' || st === 'fold') d.line([X(tx - w), Y(ty + w * 1.6)], [X(tx + w), Y(ty + w * 1.6)], { ...fo, stroke: 1.5 });
    tips.push([X(tx), Y(ty)]);
  });
  const base: Pt = [X(-0.54), Y(0.35)];
  const t = at + 0.8;
  const to: Opts = { ...op, at: t, dur: 0.3 };
  if (o.thumb === 'out') d.path([[X(-0.54), Y(0.15)], [X(-0.95), Y(-0.25)], [X(-1.0), Y(-0.38)], [X(-0.85), Y(-0.36)], [X(-0.5), Y(-0.05)]], to);
  else if (o.thumb === 'up') d.path([[X(-0.54), Y(0.2)], [X(-0.7), Y(-0.2)], [X(-0.66), Y(-0.33)], [X(-0.55), Y(-0.25)]], to);
  else if (o.thumb === 'in') d.path([base, [X(-0.1), Y(0.15)], [X(0.25), Y(0.05)], [X(0.3), Y(0.2)], [X(-0.1), Y(0.32)], [X(-0.5), Y(0.55)]], to);
  else {
    const tip = tips[o.touch ?? 0] ?? [X(0), Y(-0.6)];
    d.path([base, [X(-0.8), Y(-0.1)], tip], { ...to, stroke: 3 });
    d.circle(tip, s * 0.1, { ...to, role: 'primary', stroke: 2.5 });
  }
}

/** Eyes looking along a path: two eyes with brows above, and the path the eyes follow drawn beside them. */
export function eyesFollow(d: Draw, c: Pt, r: number, path: readonly Pt[], o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  [-1, 1].forEach(f => {
    const e: Pt = [c[0] + f * r * 1.3, c[1]];
    d.path([[e[0] - r, e[1]], [e[0], e[1] - r * 0.6], [e[0] + r, e[1]], [e[0], e[1] + r * 0.6], [e[0] - r, e[1]]], { stroke: 2.5, at, dur: 0.3 });
    d.circle(e, r * 0.3, { fill: 'ink', fillOpacity: 1, at: at + 0.2 });
    d.path([[e[0] - r, e[1] - r * 0.8], [e[0], e[1] - r * 1.1], [e[0] + r, e[1] - r * 0.85]], { stroke: 2.5, at: at + 0.2 });
  });
  d.path(path, { stroke: 3, role: 'primary', dash: true, at: at + 0.6, dur: 1.2 });
  const n = path.length;
  const a = path[n - 2];
  const b = path[n - 1];
  if (a && b) arrow(d, a, b, { at: at + 1.7, role: 'primary' });
}

// ---------------------------------------------------------------------------------------------------
// Footwork (chapter 16 on): one small front-view dancer per beat, with the working foot marked in the primary colour.

export type FootMove = 'step' | 'heel' | 'stamp' | 'jump' | 'cross' | 'turn';
export const FOOT_WORD: Record<FootMove, Bi> = {
  step: cap('Step', 'पद'),
  heel: cap('Heel front', 'एड़ी सामने'),
  stamp: cap('Stamp', 'थाप'),
  jump: cap('Jump', 'उछलना'),
  cross: cap('Cross', 'क्रॉस'),
  turn: cap('Turn', 'घूमना'),
};
export const SIDE_WORD: Record<'R' | 'L', Bi> = { R: cap('Right', 'दायाँ'), L: cap('Left', 'बायाँ') };
/** The book's short side letters: R and L, दा and बा. */
export const SIDE_LETTER: Record<'R' | 'L', Bi> = { R: cap('R', 'दा'), L: cap('L', 'बा') };

/**
 * A dancer of height `h` standing on `at`, doing one foot move with its right (`R`, the viewer's left) or left foot.
 * The working foot gets a primary mark: a ring for a step or a cross, a dot on the heel, impact lines for a stamp, a
 * curved arrow for a turn. A jump lifts the whole dancer above a shadow line.
 */
export function footMove(d: Draw, m: FootMove, side: 'R' | 'L', at: Pt, h: number, o: { at?: number; look?: PersonLook } = {}): void {
  const t = o.at ?? d.t;
  const k = h / 135;
  const i = side === 'R' ? 0 : 1;
  const sx = side === 'R' ? -1 : 1;
  const legs: [[number, number], [number, number]] = [[4, 0], [4, 0]];
  let arms: FrontPose['arms'] = [[35, 30], [35, 30]];
  let lift = 0;
  if (m === 'step') legs[i] = [34, -64];
  if (m === 'heel') legs[i] = [24, 0];
  if (m === 'stamp') legs[i] = [10, 0];
  if (m === 'cross') legs[i] = [-14, 0];
  if (m === 'turn') arms = [[90, 0], [90, 0]];
  if (m === 'jump') {
    legs[0] = [14, -50];
    legs[1] = [14, -50];
    arms = [[150, 0], [150, 0]];
    lift = h * 0.16;
  }
  const leg = legs[i];
  const rad = (v: number) => (v * Math.PI) / 180;
  const ankle: Pt = [
    at[0] + sx * k * (5 + 30 * Math.sin(rad(leg[0])) + 30 * Math.sin(rad(leg[0] + leg[1]))),
    at[1] - lift - k * (60 - 30 * Math.cos(rad(leg[0])) - 30 * Math.cos(rad(leg[0] + leg[1]))),
  ];
  front(d, { at: [at[0], at[1] - lift], pose: { arms, legs }, look: o.look ?? 'girl', height: h, start: t });
  const op: Opts = { role: 'primary', stroke: 2.5, at: t + 0.35, dur: 0.3 };
  const r = Math.max(4, h * 0.06);
  if (m === 'step' || m === 'cross') d.circle(ankle, r, op);
  if (m === 'heel') d.circle(ankle, r * 0.6, { ...op, fill: 'primary', fillOpacity: 1 });
  if (m === 'stamp') {
    [-1, 1].forEach(f => d.line([ankle[0] + f * r * 1.4, ankle[1] - r * 0.4], [ankle[0] + f * r * 2.6, ankle[1] - r * 1.6], op));
    d.line([ankle[0] - r * 2.4, at[1] + 2], [ankle[0] + r * 2.4, at[1] + 2], op);
  }
  if (m === 'jump') {
    d.line([at[0] - h * 0.18, at[1]], [at[0] + h * 0.18, at[1]], { ...op, role: 'grid' });
    arrow(d, [at[0] + h * 0.3, at[1] - 4], [at[0] + h * 0.3, at[1] - h * 0.32], op);
  }
  if (m === 'turn') {
    const cy = at[1] - h * 0.5;
    const rx = h * 0.36;
    const pts: Pt[] = Array.from({ length: 19 }, (_, j) => [at[0] + rx * Math.cos(rad(200 + j * 16)), cy + rx * 0.28 * Math.sin(rad(200 + j * 16))]);
    d.path(pts, op);
    const end = pts[pts.length - 1] ?? [at[0], cy];
    const prev = pts[pts.length - 2] ?? end;
    arrow(d, prev, end, op);
  }
}

/**
 * A row of foot moves on one ground line: a dancer per beat, then the beat number, the side letter and the move word.
 * `cells` are [move, side, syllable?]. The syllable (jham, thei, di) is written above the dancer.
 */
export function footRow(
  d: Draw,
  cells: readonly (readonly [FootMove, 'R' | 'L', Bi?])[],
  x0: number,
  x1: number,
  groundY: number,
  o: { h?: number; at?: number; every?: number; words?: boolean; numbers?: boolean } = {},
): Pt[] {
  const start = o.at ?? d.t;
  const every = o.every ?? 0.6;
  const h = o.h ?? 64;
  const n = cells.length;
  const xs = cells.map((_, j) => (n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * j) / (n - 1)));
  d.line([x0 - 26, groundY], [x1 + 26, groundY], { role: 'grid', stroke: 2, at: start, dur: 0.3 });
  cells.forEach(([m, side, syl], j) => {
    const x = xs[j] ?? x0;
    const t = start + 0.3 + j * every;
    footMove(d, m, side, [x, groundY], h, { at: t });
    if (syl) d.text([x, groundY - h * 1.22 - 6], syl, { size: 13, role: 'accent', at: t + 0.2 });
    if (o.numbers !== false) d.text([x, groundY + 17], `${j + 1}`, { size: 13, at: t });
    if (o.words !== false) {
      d.text([x, groundY + 33], SIDE_LETTER[side], { size: 13, role: 'primary', at: t + 0.1 });
      d.text([x, groundY + 49], FOOT_WORD[m], { size: 12, at: t + 0.1 });
    }
  });
  d.t = Math.max(d.t, start + 0.3 + n * every);
  return xs.map(x => [x, groundY] as Pt);
}
