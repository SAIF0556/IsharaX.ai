/**
 * Drawing and writing helpers for Class 3 Arts (Bansuri – I), chapters 11 to 20: dance (11 to 14) and theatre
 * (15 to 20). Pure geometry on a `Draw`: no randomness, no React, no network. Only these chapters use this file.
 *
 * The learners are Deaf or hard of hearing, so a beat is always something to see (a dot, a block, a raised hand,
 * a foot or a clap drawn on a beat line) or to feel (a drum on the floor), never a sound.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { front, type FrontPose, type PersonLook } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** The same text in both languages (names, numbers, syllables written the same way). */
export const same = (s: string): Bi => ({ en: s, hi: s });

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

/** A big "?" in a ring (something to guess). */
export function guessMark(d: Draw, c: Pt, o: Opts & { r?: number } = {}): void {
  const r = o.r ?? 15;
  d.circle(c, r, { role: 'accent', stroke: 2.5, at: o.at, hideAt: o.hideAt });
  d.text([c[0], c[1] + r * 0.45], '?', { size: Math.max(14, r * 1.3), role: 'accent', at: (o.at ?? d.t) + 0.2, hideAt: o.hideAt });
}

/** Short wavy lines around `c`: something shaking that you can feel (a drum beat in the floor). */
export function shake(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  [-1, 1].forEach((side, i) => {
    [0, 1].forEach(k => {
      const x = c[0] + side * (r + 6 + k * 8);
      d.path([[x, c[1] - 9], [x + side * 3, c[1] - 3], [x, c[1] + 3], [x + side * 3, c[1] + 9]], { role: 'accent', stroke: 2, ...o, at: at + i * 0.1 + k * 0.2, dur: 0.2 });
    });
  });
}

/** Front-view dance poses for `front(d, { pose })` (angles from straight down, positive opens outward). */
export const DANCE_POSE = {
  joy: { arms: [[130, -30], [130, -30]], legs: [[6, 0], [6, 0]] },
  sway: { arms: [[150, -20], [70, 20]], legs: [[4, 0], [16, -12]], tilt: 8 },
  swayBack: { arms: [[70, 20], [150, -20]], legs: [[16, -12], [4, 0]], tilt: -8 },
  kick: { arms: [[100, 0], [100, 0]], legs: [[2, 0], [42, -30]] },
  hipHand: { arms: [[50, -120], [140, -40]], legs: [[8, 0], [8, 0]] },
  reach: { arms: [[175, 0], [60, 10]], legs: [[4, 0], [10, 0]] },
} satisfies Record<string, FrontPose>;

// ---------------------------------------------------------------------------------------------------
// Feet, hands and beats.

/** A footprint seen from above, toes up, about 2.2 × `s` tall, with "L" or "R" (left or right foot) inside. */
export function footprint(d: Draw, at: Pt, side: 'L' | 'R', s = 10, o: Opts = {}): void {
  const [x, y] = at;
  const f = side === 'L' ? -1 : 1;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  // Sole: wider at the ball, narrow at the heel, the big toe side on the inside.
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

/** What happens on one beat: tap the left or right foot, clap, or show a raised hand (a beat to see). */
export type BeatCell = 'L' | 'R' | 'clap' | 'hand' | 'dot';

export const BEAT_WORD: Record<BeatCell, Bi> = {
  L: cap('TAP', 'थाप'),
  R: cap('TAP', 'थाप'),
  clap: cap('CLAP', 'ताली'),
  hand: cap('HAND UP', 'हाथ ऊपर'),
  dot: cap('BEAT', 'ताल'),
};

/** A small raised open hand (a beat you can see). */
export function raisedHand(d: Draw, at: Pt, s = 11, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  d.path([[x - s * 0.45, y + s], [x - s * 0.5, y], [x + s * 0.5, y], [x + s * 0.45, y + s]], op);
  [-0.4, -0.13, 0.13, 0.4].forEach(f => d.line([x + f * s, y], [x + f * s * 1.2, y - s * 0.95], op));
  d.line([x - s * 0.5, y + s * 0.3], [x - s * 0.95, y - s * 0.2], op);
}

export interface BeatLineOpts {
  /** Seconds between beats (default 0.5). */
  every?: number;
  /** Write the action word (TAP, CLAP) under each icon (default true). */
  words?: boolean;
  /** Draw the arrow that goes back to beat 1 (repeat). */
  repeat?: boolean;
  /** Size of the icons (default 11). */
  s?: number;
  at?: number;
}

/**
 * A row of beats: a line with one numbered dot per beat, and above each dot what to do on it (a footprint with
 * L or R, a clap, a raised hand). The dots light up one after another, left to right. Returns the dot positions.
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
    if (cell === 'L' || cell === 'R') footprint(d, [x, iconY], cell, s * 0.85, { at: t });
    else if (cell === 'clap') clapHands(d, [x, iconY], s, { at: t });
    else if (cell === 'hand') raisedHand(d, [x, iconY - 2], s, { at: t });
    if (o.words !== false && cell !== 'dot') d.text([x, y - 12], BEAT_WORD[cell], { size: 12, at: t + 0.1 });
    d.circle([x, y], 6, { fill: 'ink', fillOpacity: 1, at: t, dur: 0.2 });
    d.text([x, y + 22], String(i + 1), { size: 14, at: t });
  });
  if (o.repeat) {
    const t = start + 0.3 + n * every;
    d.path([[x1, y + 30], [x1 - 20, y + 36], [x0 + 20, y + 36], [x0, y + 30]], { role: 'accent', stroke: 2, at: t, dur: 0.4 });
    d.path([[x0 + 7, y + 26], [x0, y + 30], [x0 + 8, y + 35]], { role: 'accent', stroke: 2, at: t + 0.4, dur: 0.15 });
  }
  d.t = Math.max(d.t, start + 0.3 + n * every + (o.repeat ? 0.6 : 0));
  return pts;
}

/** Four blocks in a row, one per beat, with a syllable (bol) written in each; they light up one after another. */
export function bolBlocks(d: Draw, bols: readonly Bi[], x0: number, y: number, w: number, o: { every?: number; at?: number } = {}): void {
  const start = o.at ?? d.t;
  const every = o.every ?? 0.5;
  bols.forEach((b, i) => {
    const x = x0 + i * (w + 8);
    const t = start + i * every;
    d.rect([x, y], [x + w, y + 34], { stroke: 2.5, at: t, dur: 0.2 });
    d.rect([x + 3, y + 3], [x + w - 3, y + 31], { noStroke: true, fill: 'accent', fillOpacity: 0.3, at: t + 0.15, dur: 0.1, hideAt: t + every });
    d.text([x + w / 2, y + 23], b, { size: 15, at: t });
    d.text([x + w / 2, y + 54], String(i + 1), { size: 13, at: t });
  });
  d.t = Math.max(d.t, start + bols.length * every);
}

/**
 * A foot and ankle seen from the side (toes to the right) with its sole on y, length `len`; returns the toe, flat
 * and heel points. `tilt` lifts the heel (positive, turning about the toe) or the toes (negative, about the heel).
 */
export function footSide(d: Draw, at: Pt, len: number, o: Opts = {}, tilt = 0): { toe: Pt; flat: Pt; heel: Pt } {
  const [x, y] = at;
  const op: Opts = { stroke: 3, dur: 0.4, ...o };
  const pivot: Pt = tilt >= 0 ? [x + len * 0.5, y] : [x - len * 0.45, y];
  const a = (tilt * Math.PI) / 180;
  const R = ([px, py]: Pt): Pt => [pivot[0] + (px - pivot[0]) * Math.cos(a) - (py - pivot[1]) * Math.sin(a), pivot[1] + (px - pivot[0]) * Math.sin(a) + (py - pivot[1]) * Math.cos(a)];
  const outline: Pt[] = [[x - len * 0.42, y - len * 0.5], [x - len * 0.4, y - len * 0.25], [x - len * 0.5, y - len * 0.12], [x - len * 0.45, y], [x + len * 0.5, y], [x + len * 0.55, y - len * 0.1], [x + len * 0.3, y - len * 0.2], [x - len * 0.15, y - len * 0.38], [x - len * 0.17, y - len * 0.5]];
  d.path(outline.map(R), op);
  return { toe: R([x + len * 0.45, y]), flat: R([x + len * 0.02, y]), heel: R([x - len * 0.42, y]) };
}

// ---------------------------------------------------------------------------------------------------
// Hand shapes (hasta mudras) drawn in our own line style: a palm and its fingers as strokes, wrist at the bottom.

export type HandShape = 'flower' | 'snake' | 'bird' | 'fish' | 'parrot' | 'deer';

/** One hand: a palm outline from the wrist at (x, y + s) up to the knuckles at y, tilted by `turn` degrees. */
function palm(d: Draw, x: number, y: number, s: number, turn: number, op: Opts): (p: Pt) => Pt {
  const a = (turn * Math.PI) / 180;
  const P = ([px, py]: Pt): Pt => [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)];
  d.path([P([-0.32 * s, 0.95 * s]), P([-0.42 * s, 0.15 * s]), P([-0.36 * s, 0]), P([0.36 * s, 0]), P([0.42 * s, 0.15 * s]), P([0.32 * s, 0.95 * s])], op);
  d.line(P([-0.36 * s, 1.0 * s]), P([0.36 * s, 1.0 * s]), { ...op, stroke: 2 });
  return P;
}

/** Fingers as strokes from the knuckles, `angles` in degrees from straight up (positive to the right). */
function fingers(d: Draw, P: (p: Pt) => Pt, s: number, angles: readonly number[], lens: readonly number[], op: Opts): void {
  const n = angles.length;
  angles.forEach((deg, i) => {
    const bx = n === 1 ? 0 : -0.3 * s + (0.6 * s * i) / (n - 1);
    const a = (deg * Math.PI) / 180;
    const len = (lens[i] ?? 0.9) * s;
    d.line(P([bx, 0]), P([bx + Math.sin(a) * len, -Math.cos(a) * len]), { ...op, stroke: 3.5 });
  });
}

/** A thumb from the side of the palm, `deg` from straight up (negative points left). */
function thumb(d: Draw, P: (p: Pt) => Pt, s: number, deg: number, len: number, op: Opts): void {
  const a = (deg * Math.PI) / 180;
  const base: Pt = [-0.4 * s, 0.4 * s];
  d.line(P(base), P([base[0] + Math.sin(a) * len * s, base[1] - Math.cos(a) * len * s]), { ...op, stroke: 3.5 });
}

/**
 * A hand shape centred on `at`; `s` is about half its height. Flower: fingers open like petals. Snake: fingers
 * together, bent forward like a hood. Bird: two hands crossed at the wrists, fingers open like wings. Fish: one
 * flat hand on the other, thumbs out like fins. Parrot: the first finger bent like a beak. Deer (an animal): two
 * fingers up like ears, the middle fingers folded.
 */
export function handShape(d: Draw, kind: HandShape, at: Pt, s = 34, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.5, ...o };
  if (kind === 'flower') {
    const P = palm(d, x, y + s * 0.1, s * 0.9, 0, op);
    fingers(d, P, s * 0.9, [-38, -13, 13, 38], [0.85, 0.95, 0.95, 0.8], op);
    thumb(d, P, s * 0.9, -75, 0.6, op);
  } else if (kind === 'snake') {
    // Seen from the side: the back of the hand rises from the wrist and the joined fingers bend forward like a hood.
    d.path([[x - s * 0.3, y + s], [x - s * 0.32, y - s * 0.35], [x - s * 0.15, y - s * 0.75], [x + s * 0.2, y - s * 0.85], [x + s * 0.5, y - s * 0.65], [x + s * 0.55, y - s * 0.45]], { ...op, stroke: 3 });
    d.path([[x + s * 0.25, y + s], [x + s * 0.28, y - s * 0.15], [x + s * 0.42, y - s * 0.35], [x + s * 0.55, y - s * 0.45]], { ...op, stroke: 3 });
    d.path([[x + s * 0.27, y + s * 0.15], [x + s * 0.48, y - s * 0.05], [x + s * 0.4, y + s * 0.1]], { ...op, stroke: 2.5 });
    d.line([x - s * 0.3, y + s], [x + s * 0.25, y + s], { ...op, stroke: 2 });
  } else if (kind === 'bird') {
    [-1, 1].forEach(side => {
      const P = palm(d, x + side * s * 0.12, y + s * 0.35, s * 0.7, side * 50, op);
      fingers(d, P, s * 0.7, [-20, -7, 7, 20], [1, 1.1, 1.1, 1], op);
    });
  } else if (kind === 'fish') {
    [0, 1].forEach(k => {
      const yy = y - s * 0.12 + k * s * 0.26;
      d.path([[x - s * 0.9, yy - s * 0.1], [x + s * 0.55, yy - s * 0.1], [x + s * 0.95, yy], [x + s * 0.55, yy + s * 0.1], [x - s * 0.9, yy + s * 0.1]], { ...op, stroke: 3 });
      d.line([x - s * 0.2, yy + (k ? 0.1 : -0.1) * s], [x - s * 0.45, yy + (k ? 0.5 : -0.5) * s], { ...op, stroke: 3.5 });
    });
  } else if (kind === 'parrot') {
    // A loose fist; the first finger curls over like a hooked beak and the thumb comes up under it.
    const P = palm(d, x - s * 0.1, y + s * 0.2, s * 0.9, 0, op);
    d.path([P([-0.3 * s, 0]), P([-0.25 * s, -0.55 * s]), P([0.05 * s, -0.8 * s]), P([0.4 * s, -0.7 * s]), P([0.5 * s, -0.45 * s]), P([0.38 * s, -0.3 * s])], { ...op, stroke: 3.5 });
    thumb(d, P, s * 0.9, 60, 0.75, op);
    [-0.05, 0.15, 0.32].forEach(f => d.path([P([f * s, 0]), P([f * s, -0.2 * s]), P([(f + 0.08) * s, -0.12 * s])], { ...op, stroke: 2.5 }));
  } else {
    // Two fingers stand up like ears; the two middle fingers fold down and the thumb holds them.
    const P = palm(d, x, y + s * 0.2, s * 0.9, 0, op);
    d.line(P([-0.3 * s, 0]), P([-0.42 * s, -0.95 * s]), { ...op, stroke: 3.5 });
    d.line(P([0.3 * s, 0]), P([0.42 * s, -0.85 * s]), { ...op, stroke: 3.5 });
    [-0.1, 0.1].forEach(f => d.path([P([f * s, 0]), P([f * s, -0.22 * s]), P([(f + 0.06) * s, -0.1 * s])], { ...op, stroke: 3 }));
    thumb(d, P, s * 0.9, 50, 0.55, op);
  }
}

/** A cobra with its hood open, sitting on its coils, base at `at`, about 2 × `s` tall. */
export function cobra(d: Draw, at: Pt, s = 30, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.5, ...o };
  d.path([[x - s * 0.4, y - s * 1.3], [x - s * 0.62, y - s * 1.7], [x - s * 0.3, y - s * 2.05], [x + s * 0.3, y - s * 2.05], [x + s * 0.62, y - s * 1.7], [x + s * 0.4, y - s * 1.3], [x + s * 0.12, y - s * 1.1], [x - s * 0.12, y - s * 1.1], [x - s * 0.4, y - s * 1.3]], op);
  [-1, 1].forEach(f => d.circle([x + f * s * 0.12, y - s * 1.75], 2, { ...op, fill: 'ink', fillOpacity: 1 }));
  d.path([[x - s * 0.12, y - s * 1.1], [x - s * 0.15, y - s * 0.5], [x - s * 0.6, y - s * 0.2], [x - s * 0.4, y], [x + s * 0.5, y], [x + s * 0.7, y - s * 0.2], [x + s * 0.12, y - s * 0.4], [x + s * 0.12, y - s * 1.1]], op);
}

/** A parrot's head (a round head, an eye and a hooked beak), facing right, centred on `at`. */
export function parrotHead(d: Draw, at: Pt, r = 22, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.5, ...o };
  d.circle(at, r, op);
  d.circle([x + r * 0.3, y - r * 0.25], 3, { ...op, fill: 'ink', fillOpacity: 1 });
  d.path([[x + r * 0.7, y - r * 0.7], [x + r * 1.3, y - r * 0.55], [x + r * 1.6, y - r * 0.1], [x + r * 1.45, y + r * 0.6], [x + r * 1.2, y + r * 0.2], [x + r * 0.95, y + r * 0.3]], { ...op, stroke: 3 });
  d.path([[x - r * 0.4, y + r * 0.9], [x - r * 0.5, y + r * 1.6], [x + r * 0.5, y + r * 1.6], [x + r * 0.5, y + r * 0.9]], op);
}

/** Names of the hand shapes, as the two books print them. */
export const HAND_NAME: Record<HandShape, Bi> = {
  flower: cap('Flower', 'पुष्प'),
  snake: cap('Snake', 'सर्प'),
  bird: cap('Flying bird', 'उड़ता पक्षी'),
  fish: cap('Fish', 'मछली'),
  parrot: cap('Parrot', 'तोता'),
  deer: cap('Animal', 'पशु'),
};

// ---------------------------------------------------------------------------------------------------
// Everyday things the people in these chapters hold or use.

/** A broom: a stick from `top` down to `foot` (on the floor) with a fan of straws at the bottom. */
export function broom(d: Draw, top: Pt, foot: Pt, o: Opts = {}): void {
  const op: Opts = { stroke: 2.5, dur: 0.4, ...o };
  const len = Math.hypot(foot[0] - top[0], foot[1] - top[1]) || 1;
  const k = Math.min(0.3, 26 / len);
  const neck: Pt = [foot[0] - (foot[0] - top[0]) * k, foot[1] - (foot[1] - top[1]) * k];
  d.line(top, neck, op);
  d.poly([[neck[0] - 3, neck[1]], [neck[0] + 3, neck[1]], [foot[0] + 12, foot[1]], [foot[0] - 12, foot[1]]], op);
  [-6, 0, 6].forEach(dx => d.line([neck[0] + dx * 0.3, neck[1] + 4], [foot[0] + dx, foot[1]], { ...op, stroke: 1.5 }));
}

/** A bucket with a handle, its bottom centre at `at`. */
export function bucketAt(d: Draw, at: Pt, s = 14, o: Opts = {}): void {
  const [x, y] = at;
  const op: Opts = { stroke: 2.5, dur: 0.4, ...o };
  d.poly([[x - s, y - s * 1.6], [x + s, y - s * 1.6], [x + s * 0.75, y], [x - s * 0.75, y]], op);
  d.path([[x - s, y - s * 1.6], [x - s * 0.6, y - s * 2.4], [x + s * 0.6, y - s * 2.4], [x + s, y - s * 1.6]], { ...op, stroke: 2 });
}

/**
 * A footprint from above where only part of the foot touches the floor: the outline is dashed and the touching
 * part (the toes and ball, the heel, or the whole sole) is shaded.
 */
export function footPart(d: Draw, at: Pt, side: 'L' | 'R', part: 'toe' | 'heel' | 'flat', s = 20, o: Opts = {}): void {
  const [x, y] = at;
  const t = o.at ?? d.t;
  footprint(d, at, side, s, { ...o, dash: part !== 'flat', at: t, ...(part === 'flat' ? { fill: 'accent', fillOpacity: 0.35 } : null) });
  const shade: Opts = { noStroke: true, fill: 'accent', fillOpacity: 0.45, at: t + 0.3, dur: 0.3 };
  if (part === 'toe') d.circle([x, y - 0.55 * s], 0.42 * s, shade);
  if (part === 'heel') d.circle([x, y + 0.7 * s], 0.35 * s, shade);
}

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

/** A child seen from above at `c`, facing the direction `a` (radians): a head, the shoulders behind it, a nose. */
export function childFromAbove(d: Draw, c: Pt, a: number, o: Opts = {}): void {
  const [x, y] = c;
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o };
  const back: Pt = [x - ux * 7, y - uy * 7];
  d.path([[back[0] - uy * 15 + ux * 3, back[1] + ux * 15 + uy * 3], [back[0] - uy * 8, back[1] + ux * 8], [back[0] + uy * 8, back[1] - ux * 8], [back[0] + uy * 15 + ux * 3, back[1] - ux * 15 + uy * 3]], { ...op, stroke: 3 });
  d.circle(c, 8, op);
  d.line([x + ux * 8, y + uy * 8], [x + ux * 12, y + uy * 12], op);
}

/** Points on a big face, for labels: where each tiny body part of the face is. */
export interface FaceParts {
  eyebrow: Pt;
  eye: Pt;
  nose: Pt;
  cheek: Pt;
  lips: Pt;
  teeth: Pt;
  tongue: Pt;
  chin: Pt;
  jaw: Pt;
}

/**
 * A big face seen from the front, centred on `c` with radius `r`: eyebrows, eyes with eyeballs, a nose, cheeks, an
 * open mouth with lips, teeth and tongue, a chin and the jaw line. Returns where each part is (for labels).
 */
export function bigFace(d: Draw, c: Pt, r: number, o: Opts = {}): FaceParts {
  const [x, y] = c;
  const t = o.at ?? d.t;
  const op: Opts = { stroke: 2.5, dur: 0.4, ...o, at: t };
  d.path([[x - r * 0.92, y - r * 0.3], [x - r * 0.9, y - r * 0.85], [x - r * 0.5, y - r * 1.1], [x + r * 0.5, y - r * 1.1], [x + r * 0.9, y - r * 0.85], [x + r * 0.92, y - r * 0.3], [x + r * 0.8, y + r * 0.45], [x + r * 0.35, y + r * 0.95], [x, y + r * 1.02], [x - r * 0.35, y + r * 0.95], [x - r * 0.8, y + r * 0.45], [x - r * 0.92, y - r * 0.3]], { ...op, stroke: 3 });
  [-1, 1].forEach(f => {
    d.path([[x + f * r * 0.62, y - r * 0.42], [x + f * r * 0.4, y - r * 0.55], [x + f * r * 0.15, y - r * 0.47]], { ...op, stroke: 3.5, at: t + 0.3 });
    d.path([[x + f * r * 0.6, y - r * 0.22], [x + f * r * 0.4, y - r * 0.34], [x + f * r * 0.2, y - r * 0.22], [x + f * r * 0.4, y - r * 0.1], [x + f * r * 0.6, y - r * 0.22]], { ...op, at: t + 0.5 });
    d.circle([x + f * r * 0.4, y - r * 0.22], r * 0.07, { ...op, fill: 'ink', fillOpacity: 1, at: t + 0.6 });
    d.path([[x + f * r * 0.72, y + r * 0.1], [x + f * r * 0.62, y + r * 0.2], [x + f * r * 0.5, y + r * 0.12]], { ...op, stroke: 1.5, at: t + 0.7 });
  });
  d.path([[x - r * 0.05, y - r * 0.15], [x - r * 0.12, y + r * 0.2], [x + r * 0.1, y + r * 0.22]], { ...op, at: t + 0.8 });
  // An open mouth: upper and lower lip, a row of teeth, the tongue.
  d.path([[x - r * 0.38, y + r * 0.45], [x - r * 0.15, y + r * 0.38], [x + r * 0.15, y + r * 0.38], [x + r * 0.38, y + r * 0.45], [x + r * 0.15, y + r * 0.72], [x - r * 0.15, y + r * 0.72], [x - r * 0.38, y + r * 0.45]], { ...op, stroke: 3, at: t + 1.0 });
  d.line([x - r * 0.3, y + r * 0.47], [x + r * 0.3, y + r * 0.47], { ...op, stroke: 1.5, at: t + 1.1 });
  [-0.15, 0, 0.15].forEach(f => d.line([x + f * r, y + r * 0.4], [x + f * r, y + r * 0.47], { ...op, stroke: 1.5, at: t + 1.1 }));
  d.path([[x - r * 0.14, y + r * 0.68], [x - r * 0.1, y + r * 0.58], [x + r * 0.1, y + r * 0.58], [x + r * 0.14, y + r * 0.68]], { ...op, stroke: 2, at: t + 1.2 });
  d.path([[x - r * 0.12, y + r * 0.9], [x, y + r * 0.86], [x + r * 0.12, y + r * 0.9]], { ...op, stroke: 1.5, at: t + 1.3 });
  return {
    eyebrow: [x + r * 0.4, y - r * 0.55],
    eye: [x - r * 0.4, y - r * 0.22],
    nose: [x - r * 0.1, y + r * 0.12],
    cheek: [x + r * 0.62, y + r * 0.16],
    lips: [x + r * 0.3, y + r * 0.5],
    teeth: [x, y + r * 0.44],
    tongue: [x, y + r * 0.63],
    chin: [x, y + r * 0.98],
    jaw: [x - r * 0.62, y + r * 0.66],
  };
}

/** A string of small flags hung across the top of a picture (a festival). */
export function bunting(d: Draw, x0: number, x1: number, y: number, n = 7, o: Opts = {}): void {
  const t = o.at ?? d.t;
  d.path([[x0, y], [(x0 + x1) / 2, y + 10], [x1, y]], { role: 'grid', stroke: 1.5, at: t, dur: 0.3 });
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n;
    const x = x0 + (x1 - x0) * u;
    const yy = y + 10 * (1 - Math.abs(2 * u - 1)) + 1;
    d.poly([[x - 7, yy], [x + 7, yy], [x, yy + 14]], { stroke: 1.5, fill: i % 2 ? 'primary' : 'accent', fillOpacity: 0.35, at: t + 0.1 + i * 0.08, dur: 0.15 });
  }
}

/** A round arrow (going round, like pedals) centred on `c`. */
export function roundArrow(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const t = o.at ?? d.t;
  const pts: Pt[] = [];
  for (let i = 0; i <= 12; i++) {
    const a = (-Math.PI / 2) + (i / 12) * Math.PI * 1.6;
    pts.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]);
  }
  d.path(pts, { role: 'accent', stroke: 2.5, ...o, at: t, dur: 0.4 });
  const end = pts[pts.length - 1] ?? c;
  d.path([[end[0] - 6, end[1] - 6], end, [end[0] + 7, end[1] - 3]], { role: 'accent', stroke: 2.5, ...o, at: t + 0.4, dur: 0.15 });
}

/** Points around an ellipse centred on `c` (radii rx, ry), from angle a0 to a1 (radians), `n` pieces. */
export function ellipsePts(c: Pt, rx: number, ry: number, a0 = 0, a1 = Math.PI * 2, n = 24): Pt[] {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const a = a0 + ((a1 - a0) * i) / n;
    pts.push([c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)]);
  }
  return pts;
}

/** One foot move on a beat: a flat tap, a toe touch, a heel touch, a step, or a clap. */
export type FootMove = 'tap' | 'toe' | 'heel' | 'step' | 'clap';

export const FOOT_MOVE_WORD: Record<FootMove, Bi> = {
  tap: cap('TAP', 'थाप'),
  toe: cap('TOE', 'पंजा'),
  heel: cap('HEEL', 'एड़ी'),
  step: cap('STEP', 'कदम'),
  clap: cap('CLAP', 'ताली'),
};

/**
 * A row of foot moves, one per beat: a footprint from above with the part that touches the floor shaded (toe,
 * heel, or the whole sole for a tap or a step), or clapping hands; the word under it, a numbered dot under that.
 * The beats appear one after another. Steps change feet (L, R, L...); taps, toes and heels use the right foot.
 */
export function moveRow(d: Draw, moves: readonly FootMove[], x0: number, x1: number, y: number, o: { every?: number; s?: number; at?: number; words?: boolean } = {}): Pt[] {
  const start = o.at ?? d.t;
  const every = o.every ?? 0.5;
  const s = o.s ?? 16;
  const n = moves.length;
  const pts: Pt[] = moves.map((_, i) => [n === 1 ? (x0 + x1) / 2 : x0 + ((x1 - x0) * i) / (n - 1), y]);
  d.line([x0 - 12, y], [x1 + 12, y], { role: 'grid', stroke: 2, at: start, dur: 0.3 });
  let steps = 0;
  moves.forEach((m, i) => {
    const x = pts[i]?.[0] ?? x0;
    const t = start + 0.3 + i * every;
    const iconY = y - s * 2.4 - (o.words === false ? 0 : 10);
    if (m === 'clap') clapHands(d, [x, iconY], s * 0.75, { at: t });
    else if (m === 'step') footPart(d, [x, iconY], steps++ % 2 ? 'R' : 'L', 'flat', s, { at: t });
    else footPart(d, [x, iconY], 'R', m === 'tap' ? 'flat' : m, s, { at: t });
    if (o.words !== false) d.text([x, y - 10], FOOT_MOVE_WORD[m], { size: 12, at: t + 0.1 });
    d.circle([x, y], 6, { fill: 'ink', fillOpacity: 1, at: t, dur: 0.2 });
    d.text([x, y + 22], String(i + 1), { size: 14, at: t });
  });
  d.t = Math.max(d.t, start + 0.3 + n * every);
  return pts;
}

/** A dholak: a barrel drum lying on its side, with ropes in a zigzag, centred on `c`, `w` wide. */
export function dholak(d: Draw, c: Pt, w = 70, o: Opts = {}): void {
  const [x, y] = c;
  const h = w * 0.5;
  const t = o.at ?? d.t;
  const op: Opts = { stroke: 2.5, dur: 0.4, ...o, at: t };
  d.path(ellipsePts([x - w / 2, y], w * 0.08, h * 0.42), op);
  d.path(ellipsePts([x + w / 2, y], w * 0.08, h * 0.42), op);
  d.path([[x - w / 2, y - h * 0.42], [x, y - h * 0.55], [x + w / 2, y - h * 0.42]], op);
  d.path([[x - w / 2, y + h * 0.42], [x, y + h * 0.55], [x + w / 2, y + h * 0.42]], op);
  const zig: Pt[] = [];
  for (let i = 0; i <= 8; i++) zig.push([x - w / 2 + (w * i) / 8, y + (i % 2 ? h * 0.4 : -h * 0.4)]);
  d.path(zig, { ...op, stroke: 1.5, at: t + 0.3 });
}

/** A harmonium: a box with a row of white and black keys in front and folded bellows at the back. */
export function harmonium(d: Draw, c: Pt, w = 80, o: Opts = {}): void {
  const [x, y] = c;
  const t = o.at ?? d.t;
  const op: Opts = { stroke: 2.5, dur: 0.4, ...o, at: t };
  d.rect([x - w / 2, y - w * 0.12], [x + w / 2, y + w * 0.3], op);
  d.poly([[x - w / 2, y - w * 0.12], [x - w * 0.4, y - w * 0.3], [x + w * 0.6, y - w * 0.3], [x + w / 2, y - w * 0.12]], { ...op, at: t + 0.2 });
  for (let i = 1; i < 4; i++) d.line([x - w * 0.4 + (w * 0.98 * i) / 4, y - w * 0.3], [x - w / 2 + (w * i) / 4, y - w * 0.12], { ...op, stroke: 1.5, at: t + 0.3 });
  d.rect([x - w * 0.42, y - w * 0.06], [x + w * 0.42, y + w * 0.08], { ...op, stroke: 2, at: t + 0.4 });
  for (let i = 1; i < 10; i++) {
    const kx = x - w * 0.42 + (w * 0.84 * i) / 10;
    d.line([kx, y - w * 0.06], [kx, y + w * 0.08], { ...op, stroke: 1, at: t + 0.5 });
    if (i % 3 !== 0) d.rect([kx - 1.5, y - w * 0.06], [kx + 1.5, y], { noStroke: true, fill: 'ink', fillOpacity: 1, at: t + 0.5, dur: 0.1 });
  }
  [0.4, 0.5, 0.6].forEach(f => d.path([[x + w / 2, y - w * 0.12 + w * 0.42 * (f - 0.35)], [x + w * 0.58, y - w * 0.12 + w * 0.42 * (f - 0.3)]], { ...op, stroke: 1.5, at: t + 0.6 }));
}

/** Manjira: two small cymbals (little domes) joined by a cord, centred on `c`. */
export function manjira(d: Draw, c: Pt, s = 18, o: Opts = {}): void {
  const [x, y] = c;
  const t = o.at ?? d.t;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o, at: t };
  [-1, 1].forEach(f => {
    const cx = x + f * s * 1.3;
    const cy = y + s * 0.6;
    d.path(ellipsePts([cx, cy], s * 0.8, s * 0.6, Math.PI, Math.PI * 2, 12), op);
    d.line([cx - s * 0.8, cy], [cx + s * 0.8, cy], op);
    d.circle([cx, cy - s * 0.65], s * 0.15, { ...op, fill: 'ink', fillOpacity: 1 });
  });
  d.path([[x - s * 1.3, y - s * 0.2], [x - s * 0.8, y - s * 1.4], [x, y - s * 1.1], [x + s * 0.8, y - s * 1.4], [x + s * 1.3, y - s * 0.2]], { ...op, stroke: 2, at: t + 0.2 });
}

/** Small arcs on both sides of `c`: a thing shaking (a beat you can see and feel). */
export function vibes(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const t = o.at ?? d.t;
  [1, 1.5].forEach((k, i) =>
    [-1, 1].forEach(f => {
      const a0 = f > 0 ? -0.5 : Math.PI - 0.5;
      d.path(ellipsePts(c, r * k, r * k, a0, a0 + 1, 6), { role: 'accent', stroke: 2, ...o, at: t + i * 0.15, dur: 0.15 });
    }),
  );
}

/** Where the two hands of a front figure are (figure standing on `at`, `height` tall, in `pose`): [left, right]. */
export function frontHands(at: Pt, height: number, pose: FrontPose): [Pt, Pt] {
  const k = height / 135;
  const rad = (deg: number): number => (deg * Math.PI) / 180;
  const jy = -(pose.hipY ?? 60) - 46;
  const out = [-1, 1].map((side, i): Pt => {
    const [s, e] = pose.arms[i] ?? [0, 0];
    const ex = side * 12 + side * 21 * Math.sin(rad(s));
    const ey = jy + 21 * Math.cos(rad(s));
    return [at[0] + (ex + side * 21 * Math.sin(rad(s + e))) * k, at[1] + (ey + 21 * Math.cos(rad(s + e))) * k];
  });
  return [out[0] ?? at, out[1] ?? at];
}

/**
 * A peacock seen from the side, standing on `at` and facing right, `s` tall: legs, a round body, a long neck, a
 * small head with a crest, and (when `fan` is set) the tail spread out behind it like a fan of feathers with eyes.
 */
export function peacock(d: Draw, at: Pt, s = 80, o: Opts & { fan?: boolean } = {}): void {
  const [x, y] = at;
  const t = o.at ?? d.t;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o, at: t };
  const body: Pt = [x, y - s * 0.38];
  if (o.fan) {
    for (let i = 0; i < 9; i++) {
      const a = Math.PI + (i / 8) * Math.PI;
      const tip: Pt = [body[0] - s * 0.1 + s * 0.62 * Math.cos(a), body[1] + s * 0.62 * Math.sin(a) * 0.95];
      d.line([body[0] - s * 0.08, body[1]], tip, { ...op, stroke: 1.5, at: t + 0.1 + i * 0.05 });
      d.circle(tip, s * 0.05, { ...op, stroke: 1.5, fill: 'accent', fillOpacity: 0.4, at: t + 0.2 + i * 0.05 });
    }
    d.path(ellipsePts([body[0] - s * 0.1, body[1]], s * 0.68, s * 0.62, Math.PI, Math.PI * 2, 18), { ...op, stroke: 1.5, at: t + 0.6 });
  } else {
    d.path([[body[0] - s * 0.12, body[1]], [body[0] - s * 0.7, body[1] + s * 0.18], [body[0] - s * 0.75, body[1] + s * 0.28], [body[0] - s * 0.1, body[1] + s * 0.12]], { ...op, at: t + 0.1 });
  }
  d.path(ellipsePts(body, s * 0.18, s * 0.12), { ...op, at: t + 0.7 });
  d.path([[body[0] + s * 0.12, body[1] - s * 0.06], [body[0] + s * 0.16, body[1] - s * 0.3], [body[0] + s * 0.2, body[1] - s * 0.46]], { ...op, stroke: 3, at: t + 0.8 });
  const head: Pt = [body[0] + s * 0.22, body[1] - s * 0.5];
  d.circle(head, s * 0.05, { ...op, at: t + 0.9 });
  d.line([head[0] + s * 0.05, head[1]], [head[0] + s * 0.11, head[1] + s * 0.02], { ...op, at: t + 0.9 });
  [-1, 0, 1].forEach(k => {
    const tip: Pt = [head[0] + k * s * 0.04, head[1] - s * 0.14];
    d.line([head[0], head[1] - s * 0.05], tip, { ...op, stroke: 1.5, at: t + 1.0 });
    d.circle(tip, s * 0.015, { ...op, fill: 'ink', fillOpacity: 1, at: t + 1.0 });
  });
  d.line([body[0] - s * 0.04, body[1] + s * 0.1], [body[0] - s * 0.06, y], { ...op, at: t + 0.7 });
  d.line([body[0] + s * 0.04, body[1] + s * 0.1], [body[0] + s * 0.06, y], { ...op, at: t + 0.7 });
}

/** A few wavy lines blowing from left to right: wind. */
export function windLines(d: Draw, x0: number, y0: number, w: number, o: Opts = {}): void {
  const t = o.at ?? d.t;
  [0, 1, 2].forEach(i => {
    const pts: Pt[] = [];
    for (let k = 0; k <= 12; k++) pts.push([x0 + i * 12 + (w * k) / 12, y0 + i * 18 + 4 * Math.sin((k / 12) * Math.PI * 2)]);
    d.path(pts, { role: 'grid', stroke: 2, ...o, at: t + i * 0.15, dur: 0.3 });
    const end = pts[pts.length - 1] ?? [x0, y0];
    d.path([[end[0] - 6, end[1] - 3], [end[0] + 2, end[1] + 4], [end[0] + 6, end[1] - 4]], { role: 'grid', stroke: 2, ...o, at: t + i * 0.15 + 0.3, dur: 0.1 });
  });
}

/** Short slanted rain lines over a box from (x0, y0) to (x1, y1). */
export function rainLines(d: Draw, x0: number, y0: number, x1: number, y1: number, o: Opts = {}): void {
  const t = o.at ?? d.t;
  let k = 0;
  for (let y = y0; y < y1; y += 26) {
    for (let x = x0 + (k % 2) * 14; x < x1; x += 28) {
      d.line([x, y], [x - 5, y + 12], { role: 'grid', stroke: 2, ...o, at: t + k * 0.03, dur: 0.1 });
      k++;
    }
  }
}

/** The head centre and radius of a front figure standing on `at`, `height` tall, hips at `hipY`, body tilted `tilt` degrees. */
export function frontHead(at: Pt, height = 135, hipY = 60, tilt = 0): { c: Pt; r: number } {
  const k = height / 135;
  const t = (tilt * Math.PI) / 180;
  return { c: [at[0] + 63 * Math.sin(t) * k, at[1] - (hipY + 63 * Math.cos(t)) * k], r: 12 * k };
}

/** A face mood drawn on a head: eyes and a mouth (and brows for some moods). */
export type Mood = 'happy' | 'ouch' | 'cold' | 'think' | 'wow' | 'hot' | 'sad';

/** Draws eyes, a mouth and sometimes brows inside a head circle (centre `c`, radius `r`). */
export function faceOn(d: Draw, c: Pt, r: number, mood: Mood, o: Opts = {}): void {
  const [x, y] = c;
  const t = o.at ?? d.t;
  const op: Opts = { stroke: Math.max(1.2, r * 0.13), dur: 0.2, ...o, at: t };
  const ex = r * 0.38;
  const ey = y - r * 0.15;
  if (mood === 'ouch') {
    // Squeezed eyes: a small > on the left and < on the right.
    [-1, 1].forEach(f => {
      const cx = x + f * ex;
      d.path([[cx + f * r * 0.18, ey - r * 0.1], [cx, ey], [cx + f * r * 0.18, ey + r * 0.1]], op);
    });
  } else if (mood === 'think') {
    [-1, 1].forEach(f => d.circle([x + f * ex + r * 0.08, ey - r * 0.12], r * 0.09, { ...op, fill: 'ink', fillOpacity: 1 }));
  } else {
    [-1, 1].forEach(f => d.circle([x + f * ex, ey], r * (mood === 'wow' ? 0.13 : 0.09), { ...op, fill: 'ink', fillOpacity: 1 }));
  }
  const my = y + r * 0.42;
  if (mood === 'happy') d.path([[x - r * 0.4, my - r * 0.1], [x, my + r * 0.18], [x + r * 0.4, my - r * 0.1]], op);
  if (mood === 'sad' || mood === 'hot') d.path([[x - r * 0.35, my + r * 0.1], [x, my - r * 0.08], [x + r * 0.35, my + r * 0.1]], op);
  if (mood === 'ouch' || mood === 'wow') d.path(ellipsePts([x, my], r * 0.16, r * 0.2, 0, Math.PI * 2, 10), op);
  if (mood === 'cold') d.path([[x - r * 0.4, my], [x - r * 0.2, my - r * 0.08], [x, my], [x + r * 0.2, my - r * 0.08], [x + r * 0.4, my]], op);
  if (mood === 'think') d.line([x - r * 0.25, my], [x + r * 0.25, my - r * 0.05], op);
  if (mood === 'ouch' || mood === 'sad') [-1, 1].forEach(f => d.line([x + f * ex * 1.5, ey - r * 0.3], [x + f * ex * 0.5, ey - r * 0.38], op));
}

/** Vidushaka's cap on a head (centre `c`, radius `r`): two soft points with a bell on each. */
export function jesterCap(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const [x, y] = c;
  const t = o.at ?? d.t;
  const op: Opts = { stroke: 2.5, dur: 0.3, ...o, at: t };
  d.poly([[x - r * 1.05, y - r * 0.45], [x - r * 1.9, y - r * 1.5], [x - r * 0.3, y - r * 1.2], [x, y - r * 2.1], [x + r * 0.3, y - r * 1.2], [x + r * 1.9, y - r * 1.5], [x + r * 1.05, y - r * 0.45]], { ...op, fill: 'accent', fillOpacity: 0.3 });
  const bells: Pt[] = [[x - r * 1.9, y - r * 1.5], [x, y - r * 2.1], [x + r * 1.9, y - r * 1.5]];
  bells.forEach(p => d.circle(p, r * 0.22, { ...op, fill: 'ink', fillOpacity: 1, at: t + 0.2 }));
}

/** A card with a word on it (a word to read instead of a word called out). */
export function wordCard(d: Draw, c: Pt, text: string | Bi, o: Opts & { w?: number; size?: number } = {}): void {
  const w = o.w ?? 70;
  const t = o.at ?? d.t;
  d.rect([c[0] - w / 2, c[1] - 16], [c[0] + w / 2, c[1] + 16], { stroke: 2.5, ...o, at: t, dur: 0.2 });
  d.text([c[0], c[1] + 6], text, { size: o.size ?? 15, at: t + 0.1 });
}

/** A thought bubble above-right of a head: small circles rising to a cloud centred on `c`. */
export function thoughtBubble(d: Draw, from: Pt, c: Pt, rx: number, ry: number, o: Opts = {}): void {
  const t = o.at ?? d.t;
  [0.25, 0.5].forEach((u, i) => d.circle([from[0] + (c[0] - from[0]) * u, from[1] + (c[1] - from[1]) * u], 3 + i * 2, { stroke: 2, ...o, at: t + i * 0.1 }));
  d.path(ellipsePts(c, rx, ry, 0, Math.PI * 2, 28).map(([px, py], i) => [px + (i % 2 ? 3 : -3) * Math.cos((i / 28) * Math.PI * 2), py + (i % 2 ? 3 : -3) * Math.sin((i / 28) * Math.PI * 2)] as Pt), { stroke: 2, ...o, at: t + 0.2, dur: 0.3 });
}

/** A hammer with its head at `head`, the handle going down-left. */
export function hammer(d: Draw, head: Pt, s = 30, o: Opts = {}): void {
  const t = o.at ?? d.t;
  d.rect([head[0] - s * 0.35, head[1] - s * 0.15], [head[0] + s * 0.35, head[1] + s * 0.15], { stroke: 2.5, fill: 'ink', fillOpacity: 0.6, ...o, at: t });
  d.line([head[0], head[1] + s * 0.15], [head[0] - s * 0.2, head[1] + s], { stroke: 4, ...o, at: t });
}

/** A mug of hot drink centred on `c`, with steam. */
export function mug(d: Draw, c: Pt, s = 20, o: Opts = {}): void {
  const t = o.at ?? d.t;
  d.path([[c[0] - s * 0.5, c[1] - s * 0.5], [c[0] - s * 0.45, c[1] + s * 0.5], [c[0] + s * 0.45, c[1] + s * 0.5], [c[0] + s * 0.5, c[1] - s * 0.5]], { stroke: 2.5, ...o, at: t });
  d.path(ellipsePts([c[0] + s * 0.6, c[1]], s * 0.25, s * 0.25, -Math.PI / 2, Math.PI / 2, 8), { stroke: 2.5, ...o, at: t });
  [-0.2, 0.15].forEach((f, i) => d.path([[c[0] + f * s, c[1] - s * 0.7], [c[0] + f * s + s * 0.1, c[1] - s * 0.9], [c[0] + f * s, c[1] - s * 1.1], [c[0] + f * s + s * 0.1, c[1] - s * 1.3]], { role: 'grid', stroke: 2, ...o, at: t + 0.2 + i * 0.1 }));
}

/** A toothbrush lying flat, centred on `c`, `s` long. */
export function toothbrushAt(d: Draw, c: Pt, s = 80, o: Opts = {}): void {
  const t = o.at ?? d.t;
  const k = s / 80;
  d.rect([c[0] - 40 * k, c[1] - 3 * k], [c[0] + 22 * k, c[1] + 3 * k], { stroke: 2.5, ...o, at: t });
  d.rect([c[0] + 22 * k, c[1] - 5 * k], [c[0] + 42 * k, c[1] + 5 * k], { stroke: 2.5, ...o, at: t + 0.2 });
  [26, 31, 36, 40].forEach(x => d.line([c[0] + x * k, c[1] - 5 * k], [c[0] + x * k, c[1] - 14 * k], { stroke: 2, ...o, at: t + 0.3 }));
}
