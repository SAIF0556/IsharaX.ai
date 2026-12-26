/**
 * Drawing helpers for Class 5 EVS (Our Wondrous World / हमारा अद्भुत संसार) picture lessons and chapter games.
 * Pure geometry on a `Draw`, in the kit's plain line-art style; no shared kit file is changed.
 * Glyphs draw in the -1..1 unit box (y down); pass them to `glyph(d, g, { at, size })` from figures.ts.
 */
import type { Check } from '@/lineart/lessons/types';
import type { Draw, Opts } from '@/lineart/draw';
import { arc, glyph, person, type Glyph, type PersonLook } from '@/lineart/gen/figures';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** A quick check with the right answer placed at `slot` among the wrong ones. */
export function ask(question: Bi, right: Bi, wrong: readonly Bi[], why: Bi, slot = 0): Check {
  const pos = Math.max(0, Math.min(slot, wrong.length));
  const options = [...wrong.slice(0, pos), right, ...wrong.slice(pos)];
  return { question, options, answer: options.indexOf(right), why };
}

/** A label (size 14 unless given) centred on `p`; `p` is near the text's baseline. */
export function label(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): void {
  d.text(p, text, { size: 14, ...o });
}

type SidePose = Parameters<typeof person>[1]['pose'];

/** A named person standing on the ground line at `x`, with the name under the feet. */
export function named(
  d: Draw,
  x: number,
  name: Bi,
  o: { look?: PersonLook; height?: number; at?: number; facing?: 'left' | 'right'; pose?: SidePose; y?: number; labelY?: number; holding?: Parameters<typeof person>[1]['holding'] } = {},
): void {
  const at = o.at ?? d.t;
  const y = o.y ?? 196;
  person(d, { at: [x, y], look: o.look ?? 'girl', height: o.height ?? 90, start: at, facing: o.facing, pose: o.pose, holding: o.holding });
  d.text([x, o.labelY ?? y + 20], name, { size: 13, at: at + 0.3 });
}

/** Draws a glyph with a label under it. */
export function labelled(d: Draw, g: Glyph, at: Pt, size: number, text: Bi, o: { start?: number; textSize?: number; gap?: number; standing?: boolean; role?: Opts['role'] } = {}): void {
  const start = o.start ?? d.t;
  glyph(d, g, { at, size, start, standing: o.standing, role: o.role });
  d.text([at[0], at[1] + (o.standing ? 0 : size) + (o.gap ?? 16)], text, { size: o.textSize ?? 13, at: start + 0.3 });
}

/** A speech box (what someone says or signs) with a tail pointing at `tail`. */
export function speech(d: Draw, c: Pt, w: number, text: Bi, tail: Pt, o: { at?: number; size?: number; h?: number } = {}): void {
  const at = o.at ?? d.t;
  const h = o.h ?? 26;
  const x0 = c[0] - w / 2;
  const x1 = c[0] + w / 2;
  const y0 = c[1] - h / 2;
  const y1 = c[1] + h / 2;
  d.rect([x0, y0], [x1, y1], { stroke: 2, role: 'primary', fill: 'tint', fillOpacity: 0.5, at });
  const bx = Math.max(x0 + 8, Math.min(x1 - 8, tail[0]));
  const by = tail[1] > y1 ? y1 : y0;
  d.path([[bx - 5, by], tail, [bx + 5, by]], { role: 'primary', stroke: 2, at, dur: 0.2 });
  d.text([c[0], c[1] + 5], text, { size: o.size ?? 13, at: at + 0.15 });
}

/** A framed panel (a small picture card) from `a` to `b`. */
export function panel(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  d.rect(a, b, { stroke: 2, role: 'grid', ...o });
}

/** A tick (a "yes" mark that is a shape, not only a colour). */
export function tick(d: Draw, c: Pt, o: Opts = {}): void {
  d.path([[c[0] - 8, c[1]], [c[0] - 2, c[1] + 7], [c[0] + 9, c[1] - 8]], { role: 'primary', stroke: 3.5, ...o });
}

/** A cross (a "no" mark). */
export function cross(d: Draw, c: Pt, o: Opts = {}): void {
  d.line([c[0] - 7, c[1] - 7], [c[0] + 7, c[1] + 7], { role: 'accent', stroke: 3.5, ...o });
  d.line([c[0] + 7, c[1] - 7], [c[0] - 7, c[1] + 7], { role: 'accent', stroke: 3.5, ...o });
}

/** An arrow from `a` to `b` with a small head. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 8;
  const l: Pt = [b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)];
  const r: Pt = [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)];
  d.line(a, b, { stroke: 2.5, ...o, at });
  d.path([l, b, r], { stroke: 2.5, ...o, at: at + 0.1 });
}

/** A step number in a ring (for pictures that show a process in numbered steps). */
export function badge(d: Draw, c: Pt, n: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, 10, { role: 'accent', stroke: 2, fill: 'tint', fillOpacity: 0.6, at, dur: 0.2 });
  d.text([c[0], c[1] + 5], String(n), { size: 13, at: at + 0.1 });
}

/** Points round an ellipse (for glyphs and drawings). */
export function oval(c: Pt, rx: number, ry: number, n = 16): Pt[] {
  return arc(c, rx, 0, 360, n, ry).slice(0, n);
}

/** Wavy water lines from x0 to x1, the first at y, `rows` of them 9 apart. */
export function waterLines(d: Draw, x0: number, x1: number, y: number, o: Opts & { rows?: number; gap?: number } = {}): void {
  const { rows = 2, gap = 9, ...rest } = o;
  for (let r = 0; r < rows; r++) {
    const pts: Pt[] = [];
    for (let x = x0; x <= x1; x += 6) {
      pts.push([x, y + r * gap + 2.5 * Math.sin((x - x0) / 6 + r)]);
    }
    d.path(pts, { role: 'primary', stroke: 2, ...rest, at: (rest.at ?? d.t) + r * 0.1 });
  }
}

/** A water body seen from the side: a filled band from y to `bottom` with wave lines. */
export function waterBody(d: Draw, x0: number, x1: number, y: number, bottom: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.rect([x0, y], [x1, bottom], { role: 'primary', fill: 'primary', fillOpacity: 0.1, noStroke: true, at, ...o });
  waterLines(d, x0, x1, y, { at, rows: 1, ...o });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 1 (Water): animals and plants of a pond, wells and pumps, salt, a deer.

/** A pond heron standing on long thin legs, facing right, with a long pointed beak. Feet on y = 1 (draw it standing). */
export const heron: Glyph = p => {
  p.line([[-0.6, -0.05], [-0.2, -0.32], [0.22, -0.28], [0.38, -0.08], [0.1, 0.12], [-0.35, 0.12]], 'ink', 2.5, true);
  p.line([[0.25, -0.28], [0.3, -0.6], [0.42, -0.78]], 'ink', 2.5);
  p.ring([0.48, -0.8], 0.09, 'ink', 2.5);
  p.line([[0.56, -0.84], [1, -0.78], [0.56, -0.74]], 'accent', 2.5, true);
  p.line([[-0.04, 0.12], [-0.1, 1]], 'ink', 2.5);
  p.line([[0.12, 0.1], [0.14, 1]], 'ink', 2.5);
  p.line([[-0.6, -0.05], [-0.9, 0.06]], 'ink', 2.5);
};

/** A dragonfly seen from above: a long body and four long wings. */
export const dragonfly: Glyph = p => {
  p.line([[0, -0.6], [0, 1]], 'ink', 3);
  p.ring([0, -0.72], 0.14, 'ink', 2.5);
  p.line(oval([-0.48, -0.42], 0.46, 0.13), 'grid', 2, true);
  p.line(oval([0.48, -0.42], 0.46, 0.13), 'grid', 2, true);
  p.line(oval([-0.44, -0.12], 0.42, 0.12), 'grid', 2, true);
  p.line(oval([0.44, -0.12], 0.42, 0.12), 'grid', 2, true);
};

/** A mosquito seen from the side: a thin body, two wings, long legs and a long mouth. */
export const mosquito: Glyph = p => {
  p.line([[-0.6, 0], [0.5, -0.1]], 'ink', 2.5);
  p.ring([0.6, -0.12], 0.12, 'ink', 2);
  p.line([[0.7, -0.1], [1, 0.1]], 'ink', 1.5);
  p.line(oval([-0.05, -0.45], 0.35, 0.14), 'grid', 1.5, true);
  ([[-0.3, 0], [0, -0.05], [0.3, -0.08]] as Pt[]).forEach(([x, y]) => p.line([[x, y], [x - 0.2, 0.5], [x - 0.3, 0.9]], 'ink', 1.5));
};

/** A water scorpion seen from above: a flat long body, front legs like pincers and a thin breathing tube behind. */
export const waterScorpion: Glyph = p => {
  p.line(oval([0, -0.05], 0.2, 0.5), 'ink', 2.5, true);
  p.line([[-0.12, -0.45], [-0.5, -0.7], [-0.4, -0.9]], 'ink', 2.5);
  p.line([[0.12, -0.45], [0.5, -0.7], [0.4, -0.9]], 'ink', 2.5);
  p.line([[-0.18, 0], [-0.6, 0.2]], 'ink', 2);
  p.line([[0.18, 0], [0.6, 0.2]], 'ink', 2);
  p.line([[0, 0.45], [0, 1]], 'accent', 2.5);
};

/** A turtle seen from the side, facing right: a low round shell, a head and short legs. */
export const turtle: Glyph = p => {
  p.line([...arc([0, 0.3], 0.7, 180, 360, 12, 0.6), [-0.7, 0.3]], 'ink', 2.5, true, 'tint');
  p.line([[-0.35, 0.05], [0, -0.15], [0.35, 0.05]], 'grid', 2);
  p.ring([0.88, 0.2], 0.14, 'ink', 2.5);
  p.line([[0.66, 0.26], [0.76, 0.22]], 'ink', 2.5);
  p.line([[-0.45, 0.3], [-0.5, 0.55]], 'ink', 3);
  p.line([[0.4, 0.3], [0.45, 0.55]], 'ink', 3);
  p.line([[-0.7, 0.3], [-0.9, 0.38]], 'ink', 2.5);
};

/** A water snake swimming to the right: a wavy body and a small head. */
export const waterSnake: Glyph = p => {
  const body: Pt[] = Array.from({ length: 17 }, (_, i) => [-1 + i * 0.11, 0.25 * Math.sin(i * 0.8)] as Pt);
  p.line(body, 'ink', 3);
  p.line(oval([0.9, 0.2], 0.14, 0.1), 'ink', 2.5, true);
};

/** A lotus: a pointed flower and a round pad floating on the water line (y = 0.45). */
export const lotus: Glyph = p => {
  p.line(oval([-0.35, 0.5], 0.55, 0.14), 'primary', 2.5, true);
  p.line([[0.3, 0.45], [0.18, 0.05], [0.3, -0.35], [0.42, 0.05]], 'accent', 2.5, true);
  p.line([[0.3, 0.45], [0.02, 0.15], [-0.05, -0.15], [0.2, 0.1]], 'accent', 2.5);
  p.line([[0.3, 0.45], [0.58, 0.15], [0.65, -0.15], [0.4, 0.1]], 'accent', 2.5);
  p.line([[0.3, 0.45], [0.3, 1]], 'primary', 2);
  p.line([[-0.35, 0.55], [-0.35, 1]], 'primary', 2);
};

/** Reeds: tall thin blades from one clump, two with a brown head. Base on y = 1 (draw it standing). */
export const reeds: Glyph = p => {
  ([[-0.5, -0.6], [-0.2, -0.95], [0.1, -0.8], [0.4, -1], [0.6, -0.5]] as Pt[]).forEach(([dx, top]) => {
    p.line([[dx * 0.3, 1], [dx, top]], 'primary', 2.5);
  });
  p.line([[-0.2, -0.95], [-0.2, -0.6]], 'accent', 5);
  p.line([[0.4, -1], [0.4, -0.66]], 'accent', 5);
};

/** Water hyacinth: round leaves on top of the water line (y = 0) and long roots hanging below. */
export const hyacinth: Glyph = p => {
  p.line(oval([-0.4, -0.3], 0.3, 0.22), 'primary', 2.5, true);
  p.line(oval([0.4, -0.3], 0.3, 0.22), 'primary', 2.5, true);
  p.line(oval([0, -0.55], 0.28, 0.24), 'primary', 2.5, true);
  p.line([[-0.25, -0.05], [0.25, -0.05], [0.18, 0.1], [-0.18, 0.1]], 'ink', 2.5, true);
  [-0.15, 0, 0.15].forEach(x => p.line([[x, 0.1], [x * 2, 0.55], [x, 1]], 'grid', 2));
};

/** A deer standing, facing right, with small antlers. Feet on y = 1 (draw it standing). */
export const deer: Glyph = p => {
  p.line([[-0.6, -0.1], [0.35, -0.1], [0.4, 0.25], [-0.55, 0.25]], 'ink', 2.5, true);
  p.line([[0.35, -0.1], [0.55, -0.55]], 'ink', 2.5);
  p.line([[0.48, -0.62], [0.85, -0.5], [0.6, -0.42]], 'ink', 2.5, true);
  p.line([[0.55, -0.62], [0.45, -0.95]], 'ink', 2);
  p.line([[0.5, -0.8], [0.3, -0.9]], 'ink', 2);
  p.line([[0.6, -0.62], [0.75, -0.92]], 'ink', 2);
  ([[-0.5, 0.25], [-0.3, 0.25], [0.2, 0.25], [0.35, 0.25]] as Pt[]).forEach(([x, y]) => p.line([[x, y], [x, 1]], 'ink', 2.5));
  p.line([[-0.6, -0.1], [-0.75, 0.05]], 'ink', 2.5);
};

/** A handpump: a body on a post, a spout on one side and a long handle on the other. Base on y = 1 (standing). */
export const handpump: Glyph = p => {
  p.line([[-0.15, -0.6], [0.15, -0.6], [0.15, 0.3], [-0.15, 0.3]], 'ink', 3, true);
  p.line([[0, 0.3], [0, 1]], 'ink', 3);
  p.line([[-0.5, 1], [0.5, 1]], 'ink', 3);
  p.line([[0.15, -0.3], [0.55, -0.3], [0.55, -0.15]], 'ink', 3);
  p.line([[-0.15, -0.55], [-0.85, -0.9]], 'ink', 3);
  p.ring([0, -0.68], 0.06, 'ink', 2);
};

/** A well: a round wall seen a little from above, with a frame and a pulley. Base on y = 1 (standing). */
export const well: Glyph = p => {
  p.line(oval([0, 0.2], 0.6, 0.15), 'ink', 2.5, true);
  p.line([[-0.6, 0.2], [-0.6, 0.85], [0.6, 0.85], [0.6, 0.2]], 'ink', 2.5);
  p.line(arc([0, 0.85], 0.6, 0, 180, 8, 0.15), 'ink', 2.5);
  p.line([[-0.45, 0.2], [-0.45, -0.8], [0.45, -0.8], [0.45, 0.2]], 'ink', 2.5);
  p.ring([0, -0.62], 0.12, 'ink', 2);
  p.line([[0, -0.5], [0, 0.1]], 'grid', 1.5);
};

/** A heap of white salt with grains on top. */
export const saltHeap: Glyph = p => {
  p.line([[-1, 0.6], [-0.3, -0.4], [0, -0.55], [0.3, -0.4], [1, 0.6]], 'ink', 2.5, true, 'tint');
  ([[-0.3, 0], [0.1, -0.2], [0.35, 0.15], [-0.05, 0.3], [-0.55, 0.4], [0.6, 0.4]] as Pt[]).forEach(c => p.ring(c, 0.05, 'grid', 1.5, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 2 (Journey of a River): forest animals, mangroves, boats, a toothbrush, a water ATM.

/** A tiger standing, facing right: a long body with stripes, a round head, four legs and a tail. Feet on y = 1. */
export const tiger: Glyph = p => {
  p.line([[-0.7, -0.2], [0.45, -0.25], [0.5, 0.25], [-0.7, 0.25]], 'ink', 2.5, true);
  p.ring([0.68, -0.32], 0.2, 'ink', 2.5);
  p.line([[0.55, -0.5], [0.58, -0.62], [0.66, -0.52]], 'ink', 2);
  ([[-0.6, 0.25], [-0.4, 0.25], [0.2, 0.25], [0.4, 0.25]] as Pt[]).forEach(([x, y]) => p.line([[x, y], [x, 1]], 'ink', 2.5));
  p.line([[-0.7, -0.15], [-0.95, -0.5]], 'ink', 2.5);
  [-0.45, -0.2, 0.05, 0.3].forEach(x => p.line([[x, -0.22], [x + 0.06, 0.05]], 'accent', 2.5));
};

/** A gecko (small lizard) seen from above: a thin body, four bent legs and a long tail. */
export const gecko: Glyph = p => {
  p.line([[0, -0.9], [0, 0.4], [0.15, 0.7], [0.05, 1]], 'ink', 3);
  p.line(oval([0, -0.8], 0.14, 0.18), 'ink', 2.5, true);
  ([[-1, -0.5], [1, -0.5], [-1, 0.2], [1, 0.2]] as Pt[]).forEach(([sx, y]) => p.line([[0, y], [sx * 0.35, y - 0.1], [sx * 0.45, y + 0.12]], 'ink', 2));
};

/** A mangrove tree standing in water: a round crown, a short trunk and arching roots. Base on y = 1. */
export const mangrove: Glyph = p => {
  p.line(oval([0, -0.55], 0.7, 0.4), 'primary', 2.5, true);
  p.line([[0, -0.2], [0, 0.35]], 'ink', 3);
  ([[-0.7, 1], [-0.35, 1], [0.35, 1], [0.7, 1]] as Pt[]).forEach(([x, y]) => p.line([[0, 0.3], [x * 0.6, 0.45], [x, y]], 'ink', 2));
};

/** A small boat with a person-free deck, seen from the side, sitting on y = 0.3. */
export const boat: Glyph = p => {
  p.line([[-1, 0], [1, 0], [0.7, 0.45], [-0.7, 0.45]], 'ink', 2.5, true, 'tint');
  p.line([[0, 0], [0, -0.9]], 'ink', 2.5);
  p.line([[0.05, -0.85], [0.6, -0.1], [0.05, -0.1]], 'accent', 2, true);
};

/** A toothbrush lying flat: a long handle and bristles at one end. */
export const toothbrush: Glyph = p => {
  p.line([[-1, 0.1], [0.5, 0.1], [0.5, -0.05], [-1, -0.05]], 'ink', 2.5, true);
  p.line([[0.5, -0.05], [1, -0.05]], 'ink', 2.5);
  [0.55, 0.68, 0.81, 0.94].forEach(x => p.line([[x, -0.05], [x, -0.35]], 'grid', 2));
};

/** A water ATM: a box with a screen, a coin slot and a tap at the bottom. Base on y = 1. */
export const waterAtm: Glyph = p => {
  p.line([[-0.6, -1], [0.6, -1], [0.6, 1], [-0.6, 1]], 'ink', 3, true);
  p.line([[-0.4, -0.8], [0.4, -0.8], [0.4, -0.35], [-0.4, -0.35]], 'primary', 2, true);
  p.line([[0.15, -0.15], [0.4, -0.15]], 'ink', 2.5);
  p.line([[-0.1, 0.3], [-0.1, 0.5], [0.05, 0.5], [0.05, 0.6]], 'ink', 2.5);
};

/** A torch (flashlight) pointing right with light lines. */
export const torch: Glyph = p => {
  p.line([[-1, -0.2], [0.2, -0.2], [0.5, -0.4], [0.5, 0.4], [0.2, 0.2], [-1, 0.2]], 'ink', 2.5, true);
  [-0.35, 0, 0.35].forEach(y => p.line([[0.65, y], [0.95, y * 1.6]], 'accent', 2));
};

/** A small first-aid box with a plus sign. */
export const firstAid: Glyph = p => {
  p.line([[-1, -0.6], [1, -0.6], [1, 0.8], [-1, 0.8]], 'ink', 2.5, true);
  p.line([[-0.3, -0.6], [-0.3, -0.85], [0.3, -0.85], [0.3, -0.6]], 'ink', 2.5);
  p.line([[0, -0.25], [0, 0.45]], 'accent', 4);
  p.line([[-0.35, 0.1], [0.35, 0.1]], 'accent', 4);
};

/** Rice (paddy) plants: three stalks with bent, grain-heavy tops. Base on y = 1. */
export const paddy: Glyph = p => {
  [-0.45, 0, 0.45].forEach(x => {
    p.line([[x, 1], [x, -0.4], [x + 0.35, -0.75]], 'primary', 2.5);
    [0, 1, 2].forEach(k => p.ring([x + 0.1 + k * 0.1, -0.5 - k * 0.1], 0.06, 'accent', 1.5, true));
    p.line([[x, 0.4], [x - 0.3, -0.1]], 'primary', 2);
  });
};

// ---------------------------------------------------------------------------------------------------
// Chapter 3 (The Mystery of Food): microbes, food that spoils or keeps, the fridge, teeth.

/** One microbe: a rounded rod with a wavy tail. Not to scale: real ones need a microscope. */
export const microbe: Glyph = p => {
  p.line([...arc([-0.35, 0], 0.3, 90, 270, 6), ...arc([0.35, 0], 0.3, -90, 90, 6)], 'ink', 2.5, true, 'tint');
  p.line([[0.65, 0], [0.75, -0.12], [0.85, 0.1], [0.95, -0.08], [1, 0.02]], 'ink', 1.5);
  p.ring([-0.25, 0.05], 0.06, 'ink', 1, true);
  p.ring([0.15, -0.08], 0.06, 'ink', 1, true);
};

/** A microscope seen from the side: base, arm, tube and eyepiece. Base on y = 1. */
export const microscope: Glyph = p => {
  p.line([[-0.7, 1], [0.7, 1], [0.7, 0.85], [-0.7, 0.85]], 'ink', 2.5, true);
  p.line([[0.4, 0.85], [0.4, 0.1], [0.1, -0.3]], 'ink', 3);
  p.line([[-0.25, -0.95], [0.05, -1], [0.25, 0.1], [-0.05, 0.15]], 'ink', 2.5, true);
  p.line([[-0.5, 0.4], [0.5, 0.4]], 'ink', 2.5);
};

/** A slice of bread: a puffed top (two humps) and straight sides. */
export const bread: Glyph = p => {
  p.line([[-0.7, 0.9], [-0.7, -0.2], ...arc([-0.35, -0.35], 0.45, 160, 300, 8), ...arc([0.35, -0.35], 0.45, 240, 380, 8), [0.7, -0.2], [0.7, 0.9]], 'ink', 2.5, true, 'tint');
};

/** A red chilli lying on its side: a curved, tapering pod with a green cap and stalk. */
export const redChilli: Glyph = p => {
  p.line([[-0.7, -0.35], [-0.2, -0.3], [0.3, -0.1], [0.7, 0.25], [0.95, 0.6], [0.6, 0.4], [0.2, 0.15], [-0.25, 0.05], [-0.7, 0.05]], 'accent', 2.5, true, 'accent');
  p.line([[-0.7, -0.4], [-0.85, -0.15], [-0.7, 0.1]], 'primary', 2.5);
  p.line([[-0.85, -0.15], [-1, -0.3]], 'primary', 2.5);
};

/** A mango: a fat tear shape with a stalk and a leaf. */
export const mango: Glyph = p => {
  p.line([[0.1, -0.8], [0.6, -0.5], [0.75, 0.1], [0.5, 0.7], [-0.1, 0.9], [-0.6, 0.6], [-0.7, 0], [-0.4, -0.6]], 'accent', 2.5, true, 'accent');
  p.line([[0.1, -0.8], [0.15, -1]], 'ink', 2);
  p.line([[0.15, -1], [0.55, -1.05], [0.35, -0.85]], 'primary', 2, true, 'primary');
};

/** A slice of tomato: a ring with seeds around the centre. */
export const tomatoSlice: Glyph = p => {
  p.ring([0, 0], 0.9, 'accent', 3);
  p.ring([0, 0], 0.3, 'accent', 1.5);
  [0, 60, 120, 180, 240, 300].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.ring([0.58 * Math.cos(r), 0.58 * Math.sin(r)], 0.08, 'ink', 1.5, true);
  });
};

/** A lychee: a round, bumpy fruit with a stalk. */
export const lychee: Glyph = p => {
  const pts: Pt[] = Array.from({ length: 24 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const r = i % 2 ? 0.8 : 0.9;
    return [r * Math.cos(a), 0.1 + r * Math.sin(a)];
  });
  p.line(pts, 'accent', 2, true);
  p.line([[0, -0.8], [0.1, -1]], 'ink', 2);
};

/** A fridge: a tall box with a freezer door on top and two handles. Base on y = 1. */
export const fridge: Glyph = p => {
  p.line([[-0.6, -1], [0.6, -1], [0.6, 1], [-0.6, 1]], 'ink', 3, true);
  p.line([[-0.6, -0.4], [0.6, -0.4]], 'ink', 2.5);
  p.line([[0.45, -0.85], [0.45, -0.55]], 'ink', 3);
  p.line([[0.45, -0.25], [0.45, 0.2]], 'ink', 3);
  [-0.7, -0.6].forEach(y => p.line([[-0.45, y + 0.05], [-0.3, y + 0.05]], 'primary', 2));
};

/** A food tin (can): a short cylinder with a label band. Base on y = 1. */
export const tin: Glyph = p => {
  p.line(oval([0, -0.7], 0.6, 0.2), 'ink', 2.5, true);
  p.line([[-0.6, -0.7], [-0.6, 0.8]], 'ink', 2.5);
  p.line([[0.6, -0.7], [0.6, 0.8]], 'ink', 2.5);
  p.line(oval([0, 0.8], 0.6, 0.2, 12).filter(([, y]) => y >= 0.8), 'ink', 2.5);
  p.line([[-0.6, -0.2], [0.6, -0.2]], 'grid', 2);
  p.line([[-0.6, 0.35], [0.6, 0.35]], 'grid', 2);
};

/** One tooth of a kind, root down: an incisor (flat edge), canine (one point), premolar (two bumps), molar (wide). */
export function toothShape(kind: 'incisor' | 'canine' | 'premolar' | 'molar'): Glyph {
  return p => {
    const crown: Record<typeof kind, Pt[]> = {
      incisor: [[-0.3, 0], [-0.32, -0.9], [0.32, -0.9], [0.3, 0]],
      canine: [[-0.32, 0], [-0.3, -0.6], [0, -1], [0.3, -0.6], [0.32, 0]],
      premolar: [[-0.45, 0], [-0.45, -0.7], [-0.25, -0.9], [0, -0.75], [0.25, -0.9], [0.45, -0.7], [0.45, 0]],
      molar: [[-0.7, 0], [-0.7, -0.7], [-0.5, -0.9], [-0.25, -0.75], [0, -0.9], [0.25, -0.75], [0.5, -0.9], [0.7, -0.7], [0.7, 0]],
    };
    const roots: Record<typeof kind, Pt[][]> = {
      incisor: [[[-0.3, 0], [-0.1, 0.9], [0.1, 0.9], [0.3, 0]]],
      canine: [[[-0.32, 0], [-0.05, 1], [0.05, 1], [0.32, 0]]],
      premolar: [[[-0.45, 0], [-0.2, 0.85], [0, 0.4], [0.2, 0.85], [0.45, 0]]],
      molar: [[[-0.7, 0], [-0.5, 0.9], [-0.25, 0.35], [0.25, 0.35], [0.5, 0.9], [0.7, 0]]],
    };
    p.line(crown[kind], 'ink', 2.5, true, 'tint');
    roots[kind].forEach(r => p.line(r, 'ink', 2.5));
  };
}

/** A molar with a dark hole (cavity) in its top. */
export const cavityTooth: Glyph = p => {
  toothShape('molar')(p);
  p.line([[-0.15, -0.78], [0.05, -0.5], [0.2, -0.78]], 'ink', 2.5, true, 'ink');
};

/** A few idlis: white domes on a plate. */
export const idlis: Glyph = p => {
  p.line([[-1, 0.5], [-0.85, 0.7], [0.85, 0.7], [1, 0.5]], 'ink', 2.5);
  [-0.5, 0.05, 0.6].forEach(x => p.line([...oval([x, 0.45], 0.32, 0.3, 12).filter(([, y]) => y <= 0.5)], 'ink', 2.5, true, 'tint'));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 4 (Our School — A Happy Place): bins, traffic lights, fire safety.

/** A dustbin with a lid and handle, base on y = 1. `fill` tints the body (always label the bin too). */
export function dustbin(fill: 'primary' | 'accent' | 'tint' = 'tint'): Glyph {
  return p => {
    p.line([[-0.6, -0.55], [0.6, -0.55], [0.5, 1], [-0.5, 1]], 'ink', 2.5, true, fill);
    p.line([[-0.75, -0.7], [0.75, -0.7], [0.75, -0.55], [-0.75, -0.55]], 'ink', 2.5, true);
    p.line([[-0.2, -0.7], [-0.2, -0.85], [0.2, -0.85], [0.2, -0.7]], 'ink', 2);
    [-0.25, 0, 0.25].forEach(x => p.line([[x, -0.3], [x * 0.9, 0.8]], 'ink', 1.5));
  };
}

/** A traffic light on a pole: three lamps, top to bottom red, amber, green; `lit` fills one (0, 1 or 2). */
export function trafficLight(lit: 0 | 1 | 2): Glyph {
  return p => {
    p.line([[-0.3, -1], [0.3, -1], [0.3, 0.1], [-0.3, 0.1]], 'ink', 2.5, true);
    p.line([[0, 0.1], [0, 1]], 'ink', 3);
    ([-0.8, -0.45, -0.1] as const).forEach((y, i) => p.ring([0, y], 0.13, i === lit ? (i === 2 ? 'primary' : 'accent') : 'ink', 2, i === lit));
  };
}

/** A fire extinguisher: a tall cylinder with a nozzle and hose. Base on y = 1. */
export const extinguisher: Glyph = p => {
  p.line([[-0.35, -0.5], [0.35, -0.5], [0.35, 1], [-0.35, 1]], 'accent', 2.5, true, 'accent');
  p.line([[-0.15, -0.5], [-0.15, -0.75], [0.15, -0.75], [0.15, -0.5]], 'ink', 2.5);
  p.line([[0, -0.75], [0, -0.9], [0.55, -0.9]], 'ink', 2.5);
  p.line([[0.15, -0.65], [0.6, -0.4], [0.6, 0.3]], 'ink', 2);
};

/** A bench seen from the side: a seat, a back and two legs. Feet on y = 1. */
export const bench: Glyph = p => {
  p.line([[-1, 0.2], [1, 0.2]], 'ink', 3);
  p.line([[-1, -0.4], [1, -0.4]], 'ink', 3);
  p.line([[-0.8, -0.4], [-0.8, 1]], 'ink', 3);
  p.line([[0.8, -0.4], [0.8, 1]], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 5 (Our Vibrant Country): the flag, the emblem, national symbols, headgear, drums, rockets.

/** The Ashoka Chakra: a wheel with 24 spokes. */
export const chakra: Glyph = p => {
  p.ring([0, 0], 0.9, 'ink', 2.5);
  p.ring([0, 0], 0.12, 'ink', 2, true);
  for (let i = 0; i < 24; i++) {
    const a = (i * 15 * Math.PI) / 180;
    p.line([[0.12 * Math.cos(a), 0.12 * Math.sin(a)], [0.88 * Math.cos(a), 0.88 * Math.sin(a)]], 'ink', 1);
  }
};

/**
 * The National Flag from `a` (top left) to `b` (bottom right): three bands with the chakra in the middle band.
 * The band colours are approximations in the kit's palette, so a lesson must also label the bands in words.
 */
export function tricolour(d: Draw, a: Pt, b: Pt, o: { at?: number } = {}): void {
  const at = o.at ?? d.t;
  const h = (b[1] - a[1]) / 3;
  d.rect(a, [b[0], a[1] + h], { role: 'accent', fill: 'accent', fillOpacity: 0.55, stroke: 2, at });
  d.rect([a[0], a[1] + h], [b[0], a[1] + 2 * h], { stroke: 2, at });
  d.rect([a[0], a[1] + 2 * h], b, { role: 'primary', fill: 'primary', fillOpacity: 0.6, stroke: 2, at });
  glyph(d, chakra, { at: [(a[0] + b[0]) / 2, a[1] + 1.5 * h], size: h * 0.45, start: at + 0.2 });
}

/** A lion's face seen from the front: a spiky mane round a round face. */
export const lionFace: Glyph = p => {
  const mane: Pt[] = [];
  for (let i = 0; i < 24; i++) {
    const a = (i * 15 * Math.PI) / 180;
    const r = i % 2 ? 0.95 : 0.75;
    mane.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  p.line(mane, 'accent', 2, true, 'tint');
  p.ring([0, 0.05], 0.5, 'ink', 2.5);
  p.ring([-0.18, -0.08], 0.05, 'ink', 2, true);
  p.ring([0.18, -0.08], 0.05, 'ink', 2, true);
  p.line([[-0.1, 0.12], [0.1, 0.12], [0, 0.24]], 'ink', 2, true, 'ink');
  p.line([[-0.15, 0.36], [0, 0.3], [0.15, 0.36]], 'ink', 2);
};

/** A peacock standing, facing right, with its tail fanned out behind it. Feet on y = 1. */
export const peacock: Glyph = p => {
  for (let i = 0; i < 9; i++) {
    const a = ((200 + i * 17.5) * Math.PI) / 180;
    const tip: Pt = [-0.15 + 0.85 * Math.cos(a), 0.2 + 0.85 * Math.sin(a)];
    p.line([[-0.15, 0.2], tip], 'primary', 1.5);
    p.ring(tip, 0.1, 'primary', 2, true);
  }
  p.line(oval([0.05, 0.4], 0.32, 0.17), 'ink', 2.5, true, 'tint');
  p.line([[0.3, 0.3], [0.42, -0.1], [0.44, -0.4]], 'ink', 3);
  p.ring([0.45, -0.5], 0.08, 'ink', 2, true);
  p.line([[0.52, -0.5], [0.66, -0.46]], 'accent', 2);
  p.line([[0.4, -0.55], [0.38, -0.72]], 'ink', 1.5);
  p.line([[0.46, -0.55], [0.5, -0.72]], 'ink', 1.5);
  p.ring([0.38, -0.74], 0.04, 'ink', 1.5, true);
  p.ring([0.5, -0.74], 0.04, 'ink', 1.5, true);
  p.line([[0, 0.55], [0, 1]], 'ink', 2);
  p.line([[0.15, 0.5], [0.15, 1]], 'ink', 2);
};

/** A dhol lying on its side: a barrel with a drum skin at each end and a strap. */
export const dhol: Glyph = p => {
  p.line([[-0.7, -0.45], [0.7, -0.45], [0.75, 0], [0.7, 0.45], [-0.7, 0.45], [-0.75, 0]], 'ink', 2.5, true, 'tint');
  p.line(oval([-0.72, 0], 0.12, 0.45), 'ink', 2.5, true);
  p.line(oval([0.72, 0], 0.12, 0.45), 'ink', 2.5, true);
  p.line([[-0.6, -0.45], [-0.3, 0.45], [0, -0.45], [0.3, 0.45], [0.6, -0.45]], 'ink', 1.5);
  p.line([[-0.5, -0.45], [0, -0.95], [0.5, -0.45]], 'accent', 2);
};

/** A mridangam: a long barrel drum, wider in the middle, with two skins. */
export const mridangam: Glyph = p => {
  p.line([[-0.8, -0.3], [-0.2, -0.45], [0.2, -0.45], [0.8, -0.35], [0.8, 0.35], [0.2, 0.45], [-0.2, 0.45], [-0.8, 0.3]], 'ink', 2.5, true, 'accent');
  p.line(oval([-0.8, 0], 0.08, 0.3), 'ink', 2.5, true);
  p.line(oval([0.8, 0], 0.1, 0.35), 'ink', 2.5, true);
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(x => p.line([[x, -0.4], [x, 0.4]], 'ink', 1));
};

/** A nagara: a big bowl-shaped drum with a flat skin on top and two sticks. */
export const nagara: Glyph = p => {
  p.line(oval([0, -0.2], 0.85, 0.2), 'ink', 2.5, true, 'tint');
  p.line([[-0.85, -0.2], [-0.6, 0.5], [0, 0.75], [0.6, 0.5], [0.85, -0.2]], 'ink', 2.5);
  p.line([[-0.2, -0.95], [0.2, -0.35]], 'accent', 2.5);
  p.line([[0.55, -0.95], [0.35, -0.35]], 'accent', 2.5);
};

/** A khanjira: a small round frame drum with jingles in the rim. */
export const khanjira: Glyph = p => {
  p.ring([0, 0], 0.8, 'ink', 2.5);
  p.ring([0, 0], 0.62, 'ink', 1.5);
  p.ring([0.71, 0], 0.08, 'accent', 2, true);
  p.ring([-0.71, 0], 0.08, 'accent', 2, true);
  p.ring([0, 0.71], 0.08, 'accent', 2, true);
};

/** A head and shoulders with a kind of headgear on top: a pagri, a topi, a helmet or a hard hat. */
export function headgear(kind: 'pagri' | 'topi' | 'helmet' | 'hardhat'): Glyph {
  return p => {
    p.ring([0, 0.25], 0.38, 'ink', 2.5);
    p.line([[-0.75, 1], [-0.6, 0.75], [0.6, 0.75], [0.75, 1]], 'ink', 2.5);
    if (kind === 'pagri') {
      p.line([[-0.45, 0.1], [-0.5, -0.25], [-0.2, -0.5], [0.3, -0.5], [0.5, -0.25], [0.45, 0.1]], 'accent', 2.5, true, 'accent');
      p.line([[-0.45, -0.05], [0.45, -0.3]], 'ink', 1.5);
      p.line([[-0.45, -0.25], [0.35, -0.45]], 'ink', 1.5);
      p.line([[0.45, 0], [0.7, 0.3], [0.62, 0.6]], 'accent', 3);
    } else if (kind === 'topi') {
      p.line([[-0.42, 0.05], [-0.42, -0.3], [0.42, -0.3], [0.42, 0.05]], 'ink', 2.5, true, 'tint');
      p.line([[-0.42, -0.08], [0.42, -0.08], [0.42, 0.05], [-0.42, 0.05]], 'primary', 2.5, true, 'primary');
    } else if (kind === 'helmet') {
      p.line([...arc([0, 0.2], 0.5, 180, 360, 10), [0.5, 0.35], [-0.5, 0.35]], 'ink', 2.5, true, 'accent');
      p.line([[-0.1, 0.12], [0.5, 0.12], [0.5, 0.3]], 'ink', 2);
    } else {
      p.line([...arc([0, 0.05], 0.42, 180, 360, 10)], 'accent', 2.5, true, 'accent');
      p.line([[-0.6, 0.05], [0.6, 0.05]], 'ink', 3);
    }
  };
}

/** A rocket standing on its tail fins. Base on y = 1. */
export const rocket: Glyph = p => {
  p.line([[0, -1], [0.25, -0.6], [0.25, 0.6], [-0.25, 0.6], [-0.25, -0.6]], 'ink', 2.5, true, 'tint');
  p.line([[-0.25, 0.3], [-0.5, 0.75], [-0.25, 0.6]], 'ink', 2.5, true);
  p.line([[0.25, 0.3], [0.5, 0.75], [0.25, 0.6]], 'ink', 2.5, true);
  p.ring([0, -0.3], 0.1, 'ink', 2);
  p.line([[-0.15, 0.6], [0, 1], [0.15, 0.6]], 'accent', 2.5, true, 'accent');
};

/** A fighter jet seen from above, nose pointing right. */
export const jet: Glyph = p => {
  p.line([[1, 0], [0.6, -0.1], [0.1, -0.15], [-0.2, -0.8], [-0.4, -0.8], [-0.3, -0.15], [-0.7, -0.12], [-0.9, -0.4], [-1, -0.4], [-0.95, 0], [-1, 0.4], [-0.9, 0.4], [-0.7, 0.12], [-0.3, 0.15], [-0.4, 0.8], [-0.2, 0.8], [0.1, 0.15], [0.6, 0.1]], 'ink', 2, true, 'tint');
};

/** Round spectacles (the Swachh Bharat symbol is drawn from Gandhi ji's spectacles). */
export const spectacles: Glyph = p => {
  p.ring([-0.45, 0], 0.38, 'ink', 2.5);
  p.ring([0.45, 0], 0.38, 'ink', 2.5);
  p.line([[-0.07, -0.05], [0.07, -0.05]], 'ink', 2.5);
  p.line([[-0.83, -0.05], [-1, -0.2]], 'ink', 2);
  p.line([[0.83, -0.05], [1, -0.2]], 'ink', 2);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 6 (Some Unique Places): island trees and birds, sea animals, mangroves, the Northeast, the Western Ghats.

/** A tall island tree with wide buttress roots spreading out at its base. Base on y = 1. */
export const buttressTree: Glyph = p => {
  p.line([[-0.12, 1], [-0.1, -0.5]], 'ink', 3);
  p.line([[0.12, 1], [0.1, -0.5]], 'ink', 3);
  p.line([[-0.12, 0.45], [-0.35, 0.8], [-0.7, 1]], 'ink', 2.5);
  p.line([[0.12, 0.45], [0.35, 0.8], [0.7, 1]], 'ink', 2.5);
  p.line([[-0.08, 0.6], [-0.2, 1]], 'ink', 2);
  p.line([[0.08, 0.6], [0.2, 1]], 'ink', 2);
  p.line(oval([0, -0.7], 0.6, 0.3), 'primary', 2.5, true, 'primary');
};

/** A hornbill perched, facing right: a big curved beak with a casque on top. Feet on y = 1. */
export const hornbill: Glyph = p => {
  p.line(oval([-0.1, 0.25], 0.45, 0.3), 'ink', 2.5, true, 'tint');
  p.ring([0.35, -0.2], 0.18, 'ink', 2.5);
  p.line([[0.5, -0.28], [0.95, -0.05], [0.5, -0.1]], 'accent', 2.5, true, 'accent');
  p.line([[0.45, -0.32], [0.75, -0.3], [0.5, -0.4]], 'accent', 2, true);
  p.line([[-0.5, 0.3], [-0.95, 0.6]], 'ink', 3);
  p.line([[0, 0.55], [0, 1]], 'ink', 2);
  p.line([[0.15, 0.5], [0.15, 1]], 'ink', 2);
};

/** A branch of coral with round tips. */
export const coral: Glyph = p => {
  p.line([[0, 1], [0, 0.2], [-0.4, -0.3], [-0.5, -0.8]], 'accent', 3);
  p.line([[0, 0.2], [0.35, -0.2], [0.4, -0.7]], 'accent', 3);
  p.line([[0, 0.5], [0.6, 0.1], [0.75, -0.3]], 'accent', 3);
  p.line([[-0.4, -0.3], [-0.8, -0.4]], 'accent', 3);
  ([[-0.5, -0.8], [0.4, -0.7], [0.75, -0.3], [-0.8, -0.4]] as Pt[]).forEach(c => p.ring(c, 0.08, 'accent', 2, true));
};

/** A starfish with five arms. */
export const starfish: Glyph = p => {
  const pts: Pt[] = [];
  for (let i = 0; i < 10; i++) {
    const a = ((-90 + i * 36) * Math.PI) / 180;
    const r = i % 2 ? 0.35 : 0.95;
    pts.push([r * Math.cos(a), r * Math.sin(a)]);
  }
  p.line(pts, 'accent', 2.5, true, 'tint');
};

/** A seahorse standing upright, facing right, with a curled tail. */
export const seahorse: Glyph = p => {
  p.line([[0.1, -0.9], [0.45, -0.75], [0.3, -0.6], [0.2, -0.4], [0.35, 0], [0.25, 0.4], [0, 0.6], [-0.1, 0.85], [0.1, 0.95], [0.15, 0.8]], 'ink', 2.5);
  p.line([[0.1, -0.9], [-0.15, -0.6], [-0.2, -0.2], [-0.1, 0.3], [0, 0.6]], 'ink', 2.5);
  p.line([[0.45, -0.75], [0.75, -0.7]], 'ink', 2.5);
  p.ring([0.18, -0.72], 0.05, 'ink', 1.5, true);
  p.line([[-0.2, -0.2], [-0.45, -0.1], [-0.2, 0.05]], 'primary', 2);
};

/** An octopus: a round head and eight wavy arms. */
export const octopus: Glyph = p => {
  p.line(oval([0, -0.45], 0.45, 0.45), 'ink', 2.5, true, 'tint');
  p.ring([-0.15, -0.45], 0.06, 'ink', 1.5, true);
  p.ring([0.15, -0.45], 0.06, 'ink', 1.5, true);
  for (let i = 0; i < 8; i++) {
    const x = -0.42 + i * 0.12;
    const s = i % 2 ? 0.1 : -0.1;
    p.line([[x, -0.1], [x * 1.4 + s, 0.35], [x * 1.8 - s, 0.7], [x * 2, 0.95]], 'ink', 2);
  }
};

/** A jellyfish: a see-through dome with long trailing tentacles. */
export const jellyfish: Glyph = p => {
  p.line([...arc([0, 0], 0.6, 180, 360, 12), [0.6, 0], [-0.6, 0]], 'primary', 2.5, true, 'tint');
  [-0.4, -0.15, 0.15, 0.4].forEach((x, i) => p.line([[x, 0], [x + (i % 2 ? 0.1 : -0.1), 0.4], [x, 0.7], [x + (i % 2 ? -0.1 : 0.1), 1]], 'primary', 1.5));
};

/** A dolphin leaping, facing right. */
export const dolphin: Glyph = p => {
  p.line([[-0.95, 0.35], [-0.5, -0.1], [0, -0.3], [0.5, -0.2], [0.95, 0.05], [0.5, 0.05], [0, 0.15], [-0.5, 0.3]], 'ink', 2.5, true, 'tint');
  p.line([[0, -0.3], [-0.15, -0.6], [0.2, -0.28]], 'ink', 2.5, true);
  p.line([[-0.95, 0.35], [-1, 0.05], [-0.8, 0.3], [-0.95, 0.55]], 'ink', 2.5);
  p.ring([0.55, -0.1], 0.04, 'ink', 1.5, true);
};

/** A life jacket: a sleeveless vest with straps and buckles. */
export const lifeJacket: Glyph = p => {
  p.line([[-0.5, -0.9], [-0.2, -0.9], [-0.1, -0.5], [-0.1, 0.9], [-0.7, 0.9], [-0.7, -0.4]], 'accent', 2.5, true, 'accent');
  p.line([[0.5, -0.9], [0.2, -0.9], [0.1, -0.5], [0.1, 0.9], [0.7, 0.9], [0.7, -0.4]], 'accent', 2.5, true, 'accent');
  p.line([[-0.7, 0.2], [0.7, 0.2]], 'ink', 2.5);
  p.line([[-0.7, 0.55], [0.7, 0.55]], 'ink', 2.5);
};

/** A face mask worn on the back of the head: an oval face with two eyes. */
export const faceMask: Glyph = p => {
  p.line(oval([0, 0], 0.6, 0.85), 'ink', 2.5, true, 'tint');
  p.ring([-0.22, -0.2], 0.1, 'ink', 2, true);
  p.ring([0.22, -0.2], 0.1, 'ink', 2, true);
  p.line([[-0.2, 0.35], [0, 0.45], [0.2, 0.35]], 'ink', 2);
};

/** A greater adjutant stork (hargila): long legs, a big heavy beak and a pouch at the neck. Feet on y = 1. */
export const adjutant: Glyph = p => {
  p.line(oval([-0.1, -0.05], 0.4, 0.3), 'ink', 2.5, true, 'tint');
  p.line([[0.2, -0.2], [0.3, -0.6]], 'ink', 2.5);
  p.ring([0.32, -0.7], 0.13, 'ink', 2.5);
  p.line([[0.42, -0.75], [0.9, -0.45], [0.42, -0.62]], 'accent', 2.5, true, 'accent');
  p.line(oval([0.32, -0.38], 0.1, 0.14), 'accent', 2, true);
  p.line([[-0.15, 0.25], [-0.15, 1]], 'ink', 2);
  p.line([[0.05, 0.25], [0.05, 1]], 'ink', 2);
};

/** A bird's nest with three eggs. */
export const nest: Glyph = p => {
  ([-0.2, 0.1, 0.4] as const).forEach(x => p.line(oval([x - 0.1, -0.05], 0.18, 0.24), 'ink', 2, true, 'tint'));
  p.line([...arc([0, -0.05], 0.8, 0, 180, 12, 0.6)], 'accent', 3, true, 'accent');
  p.line([[-0.7, 0.15], [0.7, 0.25]], 'ink', 1.5);
  p.line([[-0.6, 0.35], [0.6, 0.3]], 'ink', 1.5);
};

/** A lion-tailed macaque sitting: a grey mane round the face and a tufted tail. Base on y = 1. */
export const macaque: Glyph = p => {
  p.line(oval([0, 0.4], 0.38, 0.5), 'ink', 2.5, true);
  const mane: Pt[] = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * 22.5 * Math.PI) / 180;
    const r = i % 2 ? 0.42 : 0.32;
    mane.push([r * Math.cos(a), -0.45 + r * Math.sin(a)]);
  }
  p.line(mane, 'ink', 1.5, true, 'tint');
  p.ring([0, -0.45], 0.18, 'ink', 2);
  p.line([[0.35, 0.7], [0.75, 0.6], [0.85, 0.2]], 'ink', 2);
  p.ring([0.85, 0.12], 0.08, 'ink', 2, true);
};

/** A house of bamboo raised on stilts above the ground. Stilt feet on y = 1. */
export const stiltHouse: Glyph = p => {
  p.line([[-0.7, -0.1], [0.7, -0.1], [0.7, 0.5], [-0.7, 0.5]], 'ink', 2.5, true, 'tint');
  p.line([[-0.85, -0.1], [0, -0.75], [0.85, -0.1]], 'accent', 2.5, true, 'accent');
  [-0.6, -0.2, 0.2, 0.6].forEach(x => p.line([[x, 0.5], [x, 1]], 'ink', 2.5));
  p.line([[-0.2, 0.1], [0.2, 0.1], [0.2, 0.5], [-0.2, 0.5]], 'ink', 2, true);
  [-0.55, -0.4, 0.4, 0.55].forEach(x => p.line([[x, -0.05], [x, 0.45]], 'grid', 1));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 7 (Energy — How Things Work): balloons, a rubber-band box, sockets, a pinwheel, a water wheel, a battery.

/** A blown-up balloon with its neck at the bottom (y = 1). */
export const balloon: Glyph = p => {
  p.line(oval([0, -0.2], 0.6, 0.75), 'accent', 2.5, true, 'tint');
  p.line([[-0.1, 0.55], [0, 0.7], [0.1, 0.55]], 'accent', 2.5, true, 'accent');
  p.line([[-0.25, -0.6], [-0.35, -0.35]], 'ink', 1.5);
};

/** A cardboard box with a round hole and rubber bands stretched across it (seen from above). */
export const bandBox: Glyph = p => {
  p.line([[-1, -0.6], [1, -0.6], [1, 0.6], [-1, 0.6]], 'ink', 2.5, true, 'tint');
  p.ring([0, 0], 0.35, 'ink', 2.5);
  p.line([[-0.75, -0.6], [-0.75, 0.6]], 'ink', 3);
  ([-0.3, -0.1, 0.1, 0.3] as const).forEach((y, i) => p.line([[-0.95, y], [0.95, y]], 'accent', 1 + i * 0.6));
};

/** A wall socket with a plug half pushed in. */
export const socket: Glyph = p => {
  p.line([[-0.6, -0.8], [0.6, -0.8], [0.6, 0.4], [-0.6, 0.4]], 'ink', 2.5, true, 'tint');
  ([[-0.2, -0.35], [0.2, -0.35], [0, 0.05]] as Pt[]).forEach(c => p.ring(c, 0.08, 'ink', 2, true));
  p.line([[0.6, 0.6], [0.95, 0.6], [0.95, 0.95]], 'ink', 2.5);
};

/** An electric pole with wires, and a transformer box on it. Base on y = 1. */
export const electricPole: Glyph = p => {
  p.line([[0, -1], [0, 1]], 'ink', 3);
  p.line([[-0.6, -0.8], [0.6, -0.8]], 'ink', 3);
  p.line([[-1, -0.7], [-0.6, -0.8], [0.6, -0.8], [1, -0.7]], 'ink', 1.5);
  p.line([[-0.35, -0.3], [0.35, -0.3], [0.35, 0.2], [-0.35, 0.2]], 'accent', 2.5, true, 'accent');
  p.line([[-0.1, -0.2], [0.1, -0.05], [-0.05, -0.05], [0.1, 0.12]], 'ink', 2);
};

/** A paper pinwheel on a stick: four curled blades round a pin. */
export const pinwheel: Glyph = p => {
  ([0, 90, 180, 270] as const).forEach(deg => {
    const a = (deg * Math.PI) / 180;
    const b = a + Math.PI / 2;
    p.line([[0, -0.3], [0.6 * Math.cos(a), -0.3 + 0.6 * Math.sin(a)], [0.3 * Math.cos(b), -0.3 + 0.3 * Math.sin(b)]], 'accent', 2, true, 'tint');
  });
  p.ring([0, -0.3], 0.06, 'ink', 2, true);
  p.line([[0, -0.3], [0, 1]], 'ink', 2.5);
};

/** A water wheel: a cup on an axle with five spoons sticking out like paddles. */
export const waterWheel: Glyph = p => {
  p.ring([0, 0], 0.35, 'ink', 2.5);
  for (let i = 0; i < 5; i++) {
    const a = ((i * 72 - 90) * Math.PI) / 180;
    const tip: Pt = [0.85 * Math.cos(a), 0.85 * Math.sin(a)];
    p.line([[0.35 * Math.cos(a), 0.35 * Math.sin(a)], tip], 'ink', 2);
    p.line(oval(tip, 0.1, 0.1, 8), 'ink', 2, true, 'tint');
  }
  p.line([[-1, 0], [1, 0]], 'accent', 2);
};

/** A battery cell lying down: a body, a positive cap and a plus sign. */
export const battery: Glyph = p => {
  p.line([[-0.8, -0.35], [0.7, -0.35], [0.7, 0.35], [-0.8, 0.35]], 'ink', 2.5, true, 'tint');
  p.line([[0.7, -0.15], [0.9, -0.15], [0.9, 0.15], [0.7, 0.15]], 'ink', 2.5, true, 'ink');
  p.line([[0.3, 0], [0.5, 0]], 'ink', 2);
  p.line([[0.4, -0.1], [0.4, 0.1]], 'ink', 2);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 8 (Clothes — How Things are Made): weaving, spinning, silk, stitching and nests.

/**
 * A woven mat seen from above: `n` up-down strips and `n` across strips going over and under in turn.
 * Up-down strips are plain (tint); across strips are filled (accent) so the two sets differ by shape and fill.
 */
export function weave(d: Draw, x: number, y: number, size: number, n: number, o: Opts = {}): void {
  const s = size / n;
  const at = o.at ?? d.t;
  for (let i = 0; i < n; i++) d.rect([x + i * s + 2, y], [x + (i + 1) * s - 2, y + size], { stroke: 1.5, fill: 'tint', fillOpacity: 0.6, ...o, at });
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      if ((i + j) % 2 === 0) {
        d.rect([x + i * s, y + j * s + 2], [x + (i + 1) * s, y + (j + 1) * s - 2], { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.45, ...o, at: at + 0.3 + j * 0.15 });
      }
    }
  }
}

/** A baya weaver's nest: a long woven pouch hanging from a twig, with an entrance tube at the bottom. */
export const bayaNest: Glyph = p => {
  p.line([[-1, -1], [1, -0.9]], 'ink', 2.5);
  p.line([[0, -0.95], [-0.1, -0.7]], 'ink', 2);
  p.line([[-0.1, -0.7], [-0.45, -0.3], [-0.45, 0.25], [-0.15, 0.45], [0.2, 0.45], [0.45, 0.2], [0.4, -0.3], [-0.1, -0.7]], 'ink', 2.5, true, 'tint');
  p.line([[-0.15, 0.45], [-0.1, 1], [0.12, 1], [0.2, 0.45]], 'ink', 2);
  ([-0.3, -0.05, 0.2] as const).forEach(y => p.line([[-0.4, y], [0.4, y + 0.05]], 'grid', 1.5));
  ([-0.2, 0.1] as const).forEach(x => p.line([[x, -0.55], [x, 0.4]], 'grid', 1.5));
};

/** A spider web: spokes and rings, with a small spider. */
export const web: Glyph = p => {
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    p.line([[0, 0], [Math.cos(a), Math.sin(a)]], 'ink', 1.2);
  }
  ([0.3, 0.55, 0.8] as const).forEach(r => p.line(oval([0, 0], r, r, 8), 'ink', 1.2, true));
  p.ring([0.3, -0.3], 0.08, 'ink', 2, true);
};

/** A hand loom: a frame with up-down threads, a cross bar and a shuttle. */
export const loom: Glyph = p => {
  p.line([[-1, -0.9], [1, -0.9], [1, 0.9], [-1, 0.9]], 'ink', 3, true);
  for (let i = 0; i < 9; i++) p.line([[-0.8 + i * 0.2, -0.9], [-0.8 + i * 0.2, 0.9]], 'grid', 1.2);
  p.line([[-1, 0.1], [1, 0.1]], 'ink', 3);
  p.line([[-0.8, 0.5], [0.8, 0.5]], 'accent', 2.5);
  p.line([[-0.8, 0.6], [0.8, 0.6]], 'accent', 2.5);
  p.line(oval([0.3, 0.3], 0.25, 0.08), 'ink', 2, true, 'tint');
};

/** A charkha (spinning wheel): a big wheel on a stand, a cord to a small spindle on the right. */
export const charkha: Glyph = p => {
  p.ring([-0.35, -0.1], 0.6, 'ink', 2.5);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    p.line([[-0.35, -0.1], [-0.35 + 0.6 * Math.cos(a), -0.1 + 0.6 * Math.sin(a)]], 'ink', 1.5);
  }
  p.line([[-0.35, -0.1], [-0.6, 0.9]], 'ink', 2.5);
  p.line([[-0.35, -0.1], [-0.1, 0.9]], 'ink', 2.5);
  p.line([[-1, 0.9], [1, 0.9]], 'ink', 3);
  p.line([[-0.35, -0.7], [0.75, 0.25]], 'grid', 1.2);
  p.line([[-0.35, 0.5], [0.75, 0.35]], 'grid', 1.2);
  p.line([[0.55, 0.3], [1, 0.3]], 'ink', 2.5);
  p.line([[0.75, 0.3], [0.75, 0.9]], 'ink', 2.5);
};

/** A cotton boll: fluffy white lobes on a brown cup. */
export const cottonBoll: Glyph = p => {
  ([[-0.35, -0.2], [0.35, -0.2], [0, -0.5], [0, 0.05]] as Pt[]).forEach(c => p.line(oval(c, 0.38, 0.32, 12), 'ink', 2, true, 'tint'));
  p.line([[-0.5, 0.25], [-0.3, 0.55], [0.3, 0.55], [0.5, 0.25]], 'accent', 2.5);
  p.line([[0, 0.55], [0, 1]], 'accent', 2.5);
};

/** A sewing needle with thread through its eye. */
export const needle: Glyph = p => {
  p.line([[-0.9, 0.9], [0.8, -0.8]], 'ink', 2.5);
  p.line(oval([0.7, -0.7], 0.08, 0.05, 8), 'ink', 1.5, true);
  p.line([[0.7, -0.7], [0.95, -0.95], [0.6, -1], [0.2, -0.6], [0, -0.1]], 'accent', 1.5);
};

/** A silk cocoon: an oval with silky lines. */
export const cocoon: Glyph = p => {
  p.line(oval([0, 0], 0.5, 0.85), 'ink', 2.5, true, 'tint');
  ([-0.5, -0.2, 0.1, 0.4] as const).forEach(y => p.line([[-0.42, y], [0.42, y + 0.15]], 'grid', 1.2));
};

/** A silkworm caterpillar: a row of body rings, a head and tiny legs. */
export const caterpillar: Glyph = p => {
  for (let i = 0; i < 6; i++) p.ring([-0.75 + i * 0.28, 0], 0.18, 'ink', 2, false);
  p.ring([0.9, -0.12], 0.14, 'ink', 2, true);
  for (let i = 0; i < 6; i++) p.line([[-0.75 + i * 0.28, 0.18], [-0.75 + i * 0.28, 0.32]], 'ink', 1.5);
};

/** A silk moth: plump body and four pale wings, seen from above. */
export const silkMoth: Glyph = p => {
  p.line(oval([0, 0.05], 0.12, 0.55), 'ink', 2.5, true, 'ink');
  p.line([[0, -0.3], [-0.9, -0.7], [-0.8, 0.05], [0, 0]], 'ink', 2, true, 'tint');
  p.line([[0, -0.3], [0.9, -0.7], [0.8, 0.05], [0, 0]], 'ink', 2, true, 'tint');
  p.line([[0, 0.05], [-0.6, 0.55], [-0.15, 0.5]], 'ink', 2, true, 'tint');
  p.line([[0, 0.05], [0.6, 0.55], [0.15, 0.5]], 'ink', 2, true, 'tint');
  p.line([[-0.05, -0.5], [-0.25, -0.85]], 'ink', 1.5);
  p.line([[0.05, -0.5], [0.25, -0.85]], 'ink', 1.5);
};

/** A big leaf with its edges stitched into a sleeve (the tailorbird's nest). */
export const leafSleeve: Glyph = p => {
  p.line([[0, -1], [-0.6, -0.4], [-0.55, 0.5], [0, 1], [0.55, 0.5], [0.6, -0.4]], 'primary', 2.5, true, 'tint');
  p.line([[0, -1], [0, 1]], 'primary', 1.5);
  for (let i = 0; i < 5; i++) {
    const y = -0.4 + i * 0.22;
    p.line([[-0.5, y], [0.5, y + 0.08]], 'ink', 1.5);
  }
};

/** A shirt seen from the front. */
export const shirt: Glyph = p => {
  p.line([[-0.35, -0.9], [-0.95, -0.55], [-0.75, -0.15], [-0.55, -0.3], [-0.55, 0.9], [0.55, 0.9], [0.55, -0.3], [0.75, -0.15], [0.95, -0.55], [0.35, -0.9], [0, -0.65]], 'ink', 2.5, true, 'tint');
  p.line([[0, -0.65], [0, 0.9]], 'ink', 1.5);
  ([-0.3, 0, 0.3, 0.6] as const).forEach(y => p.ring([0.08, y], 0.04, 'ink', 1.5, true));
};

/** A patchwork quilt: a grid of small pieces, every other one filled, with running-stitch edges. */
export const quilt: Glyph = p => {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const x = -0.9 + c * 0.45;
      const y = -0.9 + r * 0.45;
      p.line([[x, y], [x + 0.45, y], [x + 0.45, y + 0.45], [x, y + 0.45]], (r + c) % 2 === 0 ? 'accent' : 'ink', 1.5, true, (r + c) % 2 === 0 ? 'tint' : undefined);
    }
  }
};

// ---------------------------------------------------------------------------------------------------
// Chapter 10 (Earth — Our Shared Home): a space station, sugarcane, a marigold, a postage stamp.

/** A space station: a central body with two long solar-panel wings. */
export const spaceStation: Glyph = p => {
  p.line([[-0.2, -0.15], [0.2, -0.15], [0.2, 0.15], [-0.2, 0.15]], 'ink', 2.5, true, 'tint');
  p.line([[-0.2, 0], [-0.45, 0]], 'ink', 2);
  p.line([[0.2, 0], [0.45, 0]], 'ink', 2);
  ([-1, 0.45] as const).forEach(x => {
    p.line([[x, -0.35], [x + 0.55, -0.35], [x + 0.55, 0.35], [x, 0.35]], 'ink', 2, true, 'tint');
    p.line([[x + 0.275, -0.35], [x + 0.275, 0.35]], 'ink', 1.2);
    p.line([[x, 0], [x + 0.55, 0]], 'ink', 1.2);
  });
};

/** Sugarcane: three tall jointed stalks with a few leaves at the top. Base on y = 1. */
export const sugarcane: Glyph = p => {
  ([-0.35, 0, 0.35] as const).forEach(x => {
    p.line([[x, 1], [x, -0.6]], 'primary', 3);
    ([0.6, 0.2, -0.2] as const).forEach(y => p.line([[x - 0.08, y], [x + 0.08, y]], 'ink', 2));
    p.line([[x, -0.6], [x - 0.3, -1]], 'primary', 2);
    p.line([[x, -0.6], [x + 0.3, -0.95]], 'primary', 2);
  });
};

/** A marigold: a frilly ring of petals around a dense centre, on a short stem. */
export const marigold: Glyph = p => {
  const petals: Pt[] = Array.from({ length: 25 }, (_, i) => {
    const a = (i / 24) * 2 * Math.PI;
    const r = i % 2 === 0 ? 0.6 : 0.45;
    return [r * Math.cos(a), -0.2 + r * Math.sin(a)] as Pt;
  });
  p.line(petals, 'accent', 2, true, 'tint');
  p.line(oval([0, -0.2], 0.3, 0.3, 12), 'accent', 2, true, 'accent');
  p.line([[0, 0.4], [0, 1]], 'primary', 2.5);
  p.line([[0, 0.7], [0.3, 0.55]], 'primary', 2);
};

/** A postage stamp outline with a zig-zag (perforated) edge; draw a picture inside it. */
export function stamp(d: Draw, x: number, y: number, w: number, h: number, o: Opts = {}): void {
  const n = 8;
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) pts.push([x + (w * i) / n, y + (i % 2 === 0 ? 0 : 3)]);
  for (let i = 0; i <= n; i++) pts.push([x + w - (i % 2 === 0 ? 0 : 3), y + (h * i) / n]);
  for (let i = 0; i <= n; i++) pts.push([x + w - (w * i) / n, y + h - (i % 2 === 0 ? 0 : 3)]);
  for (let i = 0; i <= n; i++) pts.push([x + (i % 2 === 0 ? 0 : 3), y + h - (h * i) / n]);
  d.poly(pts, { stroke: 1.5, fill: 'tint', fillOpacity: 0.3, ...o });
}
