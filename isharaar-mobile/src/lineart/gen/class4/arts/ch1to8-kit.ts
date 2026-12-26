/**
 * Drawing helpers for Class 4 Arts (Bansuri), chapters 1 to 8: visual art (1 to 4) and theatre (5 to 8).
 * Pure geometry on a `Draw`, in the kit's plain line-art style; no randomness, no React, no shared kit file changed.
 * Glyphs draw in the -1..1 unit box (y down); pass them to `glyph(d, g, { at, size })` from figures.ts
 * (`standing: true` puts y = 1 on `at`).
 *
 * Colour is never the only signal: a colour is always named in words and tied to a thing, and a coloured area is
 * shown as a pattern (lines, dots or crosses).
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, type Glyph, type Pen } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`: a short bilingual text. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });
/** Text that reads the same in both languages (numbers, names in Roman letters). */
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

/** A small plus sign (one of the hide-and-seek symbols). */
export function plus(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.line([c[0] - s, c[1]], [c[0] + s, c[1]], { stroke: 2, dur: 0.15, ...o, at });
  d.line([c[0], c[1] - s], [c[0], c[1] + s], { stroke: 2, dur: 0.15, ...o, at });
}

/** Points on an ellipse (closed when drawn with `poly`). */
export function ellipse(c: Pt, rx: number, ry: number, n = 28): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)] as Pt;
  });
}

/** A numbered circle (a step number). */
export function badge(d: Draw, c: Pt, n: number | string, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, 11, { stroke: 2.5, dur: 0.3, ...o, at });
  d.text([c[0], c[1] + 5], String(n), { size: 14, dur: 0.2, ...o, at: at + 0.1 });
}

/** A card (a rectangle with rounded look) with a short text in it: a written sign, a chit, a label board. */
export function card(d: Draw, c: Pt, w: number, h: number, text: string | Bi, o: Opts & { textSize?: number } = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = c;
  d.poly(
    [
      [x - w / 2 + 6, y - h / 2],
      [x + w / 2 - 6, y - h / 2],
      [x + w / 2, y - h / 2 + 6],
      [x + w / 2, y + h / 2 - 6],
      [x + w / 2 - 6, y + h / 2],
      [x - w / 2 + 6, y + h / 2],
      [x - w / 2, y + h / 2 - 6],
      [x - w / 2, y - h / 2 + 6],
    ],
    { stroke: 2.5, dur: 0.3, role: o.role, dash: o.dash, fill: o.fill, fillOpacity: o.fillOpacity, at, hideAt: o.hideAt },
  );
  const size = o.textSize ?? 14;
  d.text([x, y + size * 0.35], text, { size, dur: 0.2, at: at + 0.2, hideAt: o.hideAt });
}

/** Parallel lines across a rectangle at 0 (across), 90 (up and down) or 45 degrees (slanting): a pattern fill. */
export function hatchRect(d: Draw, a: Pt, b: Pt, angle: 0 | 45 | 90, gap: number, o: Opts = {}): void {
  const [x0, y0] = a;
  const [x1, y1] = b;
  const at = o.at ?? d.t;
  const base: Opts = { role: 'ink', stroke: 1, dur: 0.2, ...o };
  if (angle === 0) {
    for (let y = y0 + gap / 2, k = 0; y < y1; y += gap, k++) d.line([x0, y], [x1, y], { ...base, at: at + k * 0.02 });
  } else if (angle === 90) {
    for (let x = x0 + gap / 2, k = 0; x < x1; x += gap, k++) d.line([x, y0], [x, y1], { ...base, at: at + k * 0.02 });
  } else {
    const w = x1 - x0;
    const h = y1 - y0;
    for (let s = gap, k = 0; s < w + h; s += gap, k++) {
      const p: Pt = [x0 + Math.max(0, s - h), y0 + Math.min(s, h)];
      const q: Pt = [x0 + Math.min(s, w), y0 + Math.max(0, s - w)];
      d.line(p, q, { ...base, at: at + k * 0.02 });
    }
  }
}

/** A grid of small dots filling a rectangle (a dotted pattern). */
export function dotFill(d: Draw, a: Pt, b: Pt, gap: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  let k = 0;
  for (let y = a[1] + gap / 2; y < b[1]; y += gap) {
    for (let x = a[0] + gap / 2; x < b[0]; x += gap) {
      d.circle([x, y], 1.4, { role: 'ink', fill: o.role ?? 'ink', fillOpacity: 1, dur: 0.1, ...o, at: at + k * 0.005 });
      k++;
    }
  }
}

/** Parallel lines across a circle, `gap` apart, at `angle` degrees: a round area filled with a pattern. */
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

/** A glyph turned upside down (its mirror image in water below it). */
export function upsideDown(g: Glyph): Glyph {
  return p => g(flipPen(p, (x, y) => [x, -y]));
}

/** A glyph mirrored left to right. */
export function mirrored(g: Glyph): Glyph {
  return p => g(flipPen(p, (x, y) => [-x, y]));
}

function flipPen(p: Pen, f: (x: number, y: number) => Pt): Pen {
  return {
    line: (pts, role, stroke, closed, fill) => p.line(pts.map(([x, y]) => f(x, y)), role, stroke, closed, fill),
    ring: (c, r, role, stroke, filled) => p.ring(f(c[0], c[1]), r, role, stroke, filled),
    text: (c, t, s, role) => p.text(f(c[0], c[1]), t, s, role),
  };
}

// ---------------------------------------------------------------------------------------------------
// The Hare and the Lion (the book's Panchatantra story): lion, hare, deer, well, cave.

/** Spiky points round a centre: a lion's mane. */
function maneRing(c: Pt, r0: number, r1: number, n: number): Pt[] {
  return Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2;
    const r = i % 2 === 0 ? r1 : r0;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
  });
}

/** A standing lion with a spiky mane, facing right; feet on y = 1. */
export const lion: Glyph = p => {
  p.line([[-0.85, -0.2], [0.3, -0.2], [0.35, 0.35], [-0.85, 0.35]], 'ink', 3, true);
  [-0.75, -0.55, 0.1, 0.28].forEach(x => p.line([[x, 0.35], [x, 1]], 'ink', 3.5));
  p.line([[-0.85, -0.1], [-1, 0.15], [-0.98, 0.45]], 'ink', 2.5);
  p.ring([-0.98, 0.5], 0.06, 'ink', 2, true);
  p.line(maneRing([0.55, -0.35], 0.34, 0.47, 11), 'accent', 2.5, true, 'tint');
  p.ring([0.58, -0.33], 0.25, 'ink', 3);
  p.ring([0.66, -0.4], 0.035, 'ink', 2, true);
  p.line([[0.78, -0.3], [0.83, -0.25], [0.76, -0.22]], 'ink', 2);
};

/** A lion's face from the front: mane, eyes, nose; `roar` opens the mouth wide. */
export function lionFace(roar = false): Glyph {
  return p => {
    p.line(maneRing([0, 0], 0.7, 0.98, 14), 'accent', 3, true, 'tint');
    p.ring([0, 0.02], 0.56, 'ink', 3);
    p.ring([-0.22, -0.15], 0.06, 'ink', 2, true);
    p.ring([0.22, -0.15], 0.06, 'ink', 2, true);
    p.line([[-0.1, 0.05], [0.1, 0.05], [0, 0.16]], 'ink', 2.5, true, 'ink');
    if (roar) {
      p.line([[-0.24, 0.24], [0.24, 0.24], [0.14, 0.46], [-0.14, 0.46]], 'ink', 2.5, true);
      p.line([[-0.16, 0.24], [-0.12, 0.31]], 'ink', 1.5);
      p.line([[0.16, 0.24], [0.12, 0.31]], 'ink', 1.5);
    } else {
      p.line([[0, 0.16], [0, 0.26], [-0.14, 0.33]], 'ink', 2);
      p.line([[0, 0.26], [0.14, 0.33]], 'ink', 2);
    }
  };
}

/** A hare sitting up, facing right: round body, long ears, a puff of a tail; feet on y = 1. */
export const hare: Glyph = p => {
  p.line(arc([-0.1, 0.45], 0.55, 0, 360, 20, 0.52), 'ink', 3, true);
  p.ring([0.45, -0.12], 0.28, 'ink', 3);
  p.line([[0.33, -0.36], [0.2, -0.95], [0.32, -1], [0.45, -0.38]], 'ink', 2.5, true);
  p.line([[0.52, -0.38], [0.62, -0.97], [0.74, -0.93], [0.62, -0.34]], 'ink', 2.5, true);
  p.ring([0.55, -0.17], 0.045, 'ink', 2, true);
  p.line([[0.72, -0.05], [0.76, -0.02]], 'ink', 2);
  p.ring([-0.68, 0.42], 0.13, 'ink', 2.5);
  p.line([[0.05, 0.97], [0.45, 0.97]], 'ink', 3);
};

/** A deer with antlers, facing right; feet on y = 1. */
export const deer: Glyph = p => {
  p.line([[-0.7, -0.1], [0.2, -0.1], [0.2, 0.3], [-0.7, 0.3]], 'ink', 3, true);
  [-0.6, -0.4, 0, 0.15].forEach(x => p.line([[x, 0.3], [x, 1]], 'ink', 3));
  p.line([[0.2, -0.05], [0.5, -0.55]], 'ink', 3);
  p.ring([0.58, -0.65], 0.15, 'ink', 3);
  p.line([[0.55, -0.8], [0.45, -0.98], [0.3, -0.98]], 'primary', 3);
  p.line([[0.62, -0.8], [0.72, -0.98], [0.9, -0.98]], 'primary', 3);
  p.line([[-0.7, -0.05], [-0.82, 0.08]], 'ink', 2.5);
};

/** A bear standing on two legs, front view; feet on y = 1. */
export const bear: Glyph = p => {
  p.line(arc([0, 0.35], 0.5, 0, 360, 20, 0.5), 'ink', 3, true);
  p.ring([0, -0.45], 0.32, 'ink', 3);
  p.ring([-0.27, -0.72], 0.1, 'ink', 2.5);
  p.ring([0.27, -0.72], 0.1, 'ink', 2.5);
  p.ring([-0.11, -0.5], 0.04, 'ink', 2, true);
  p.ring([0.11, -0.5], 0.04, 'ink', 2, true);
  p.ring([0, -0.36], 0.07, 'ink', 2, true);
  p.line([[-0.25, 0.82], [-0.25, 1]], 'ink', 4);
  p.line([[0.25, 0.82], [0.25, 1]], 'ink', 4);
};

/** A stone well seen from the side: a low round wall with water inside; base on y = 1. */
export const well: Glyph = p => {
  p.line(arc([0, -0.2], 0.95, 180, 360, 16, 0.25), 'ink', 3);
  p.line(arc([0, -0.2], 0.95, 0, 180, 16, 0.25), 'ink', 3);
  p.line([[-0.95, -0.2], [-0.95, 0.75]], 'ink', 3);
  p.line([[0.95, -0.2], [0.95, 0.75]], 'ink', 3);
  p.line(arc([0, 0.75], 0.95, 0, 180, 16, 0.25), 'ink', 3);
  [0.15, 0.45].forEach(y => p.line(arc([0, y], 0.95, 0, 180, 16, 0.25), 'grid', 1.5));
  [-0.55, 0, 0.55].forEach((x, i) => p.line([[x, 0.15 + (i % 2) * 0.3], [x, 0.45 + (i % 2) * 0.3]], 'grid', 1.5));
};

/** A cave: a rocky arch with a dark opening; base on y = 1. */
export const cave: Glyph = p => {
  p.line([[-1, 1], [-0.85, 0.1], [-0.55, -0.55], [0, -0.8], [0.55, -0.55], [0.85, 0.1], [1, 1]], 'ink', 3);
  p.line([[-0.5, 1], [-0.45, 0.25], [0, -0.15], [0.45, 0.25], [0.5, 1]], 'ink', 2.5, true, 'tint');
};

// ---------------------------------------------------------------------------------------------------
// Instruments and objects (chapter 1: the animal band and the picture gallery).

/** A tanpura: a long neck with pegs, a big round gourd at the bottom, four strings. */
export const tanpura: Glyph = p => {
  p.ring([0, 0.55], 0.42, 'ink', 3);
  p.line([[-0.12, 0.15], [-0.1, -0.95], [0.1, -0.95], [0.12, 0.15]], 'ink', 2.5);
  [-0.85, -0.7, -0.55].forEach(y => {
    p.line([[-0.1, y], [-0.25, y]], 'ink', 2.5);
    p.line([[0.1, y + 0.05], [0.25, y + 0.05]], 'ink', 2.5);
  });
  [-0.06, -0.02, 0.02, 0.06].forEach(x => p.line([[x, -0.9], [x, 0.8]], 'grid', 1));
};

/** A dhak: a big barrel drum lying on its side with two sticks. */
export const dhak: Glyph = p => {
  p.line(arc([-0.75, 0], 0.18, 0, 360, 14, 0.55), 'ink', 3, true);
  p.line(arc([0.75, 0], 0.18, 90, 270, 8, 0.55), 'ink', 3);
  p.line([[-0.75, -0.55], [-0.4, -0.7], [0.4, -0.7], [0.75, -0.55]], 'ink', 3);
  p.line([[-0.75, 0.55], [-0.4, 0.7], [0.4, 0.7], [0.75, 0.55]], 'ink', 3);
  [-0.4, 0, 0.4].forEach(x => p.line([[x, -0.7], [x + 0.2, 0.7]], 'grid', 1.5));
  p.line([[0.35, -0.75], [0.95, -1]], 'accent', 3);
  p.line([[0.5, -0.6], [1, -0.5]], 'accent', 3);
};

/** A ghatam: a clay pot with a wide mouth, played by tapping it with the fingers. */
export const ghatam: Glyph = p => {
  p.line(arc([0, 0.25], 0.8, 235, -55, 22, 0.7), 'ink', 3);
  p.line(arc([0, -0.52], 0.42, 0, 360, 16, 0.12), 'ink', 3, true);
  p.line([[-0.46, -0.32], [-0.4, -0.48]], 'ink', 3);
  p.line([[0.46, -0.32], [0.4, -0.48]], 'ink', 3);
  p.line(arc([0, 0.25], 0.8, 200, 340, 10, 0.25), 'grid', 1.5);
};

/** A singa: a long curved horn, thin at the mouth end and wide at the bell end. */
export const singa: Glyph = p => {
  const outer = arc([0, 0.7], 0.95, 190, 350, 16, 1.4);
  const inner = arc([0, 0.7], 0.8, 350, 190, 16, 1.2);
  p.line([...outer, ...inner], 'ink', 3, true);
  p.line(arc([0.88, 0.55], 0.12, 0, 360, 10, 0.2), 'ink', 2.5, true);
};

/** A pair of manjira (small hand cymbals) joined by a string. */
export const manjira: Glyph = p => {
  p.line(arc([-0.45, 0.2], 0.42, 180, 360, 10, 0.3).concat([[-0.03, 0.2], [-0.87, 0.2]]), 'ink', 3, true);
  p.line(arc([0.45, 0.2], 0.42, 180, 360, 10, 0.3).concat([[0.87, 0.2], [0.03, 0.2]]), 'ink', 3, true);
  p.line([[-0.45, -0.1], [-0.3, -0.7], [0.3, -0.7], [0.45, -0.1]], 'grid', 1.5);
};

/** A padlock: a box with a curved shackle on top. */
export const lock: Glyph = p => {
  p.line([[-0.6, -0.1], [0.6, -0.1], [0.6, 0.9], [-0.6, 0.9]], 'ink', 3, true);
  p.line(arc([0, -0.1], 0.38, 180, 360, 12, 0.7), 'ink', 3);
  p.ring([0, 0.3], 0.08, 'ink', 2, true);
  p.line([[0, 0.35], [0, 0.6]], 'ink', 2.5);
};

/** A shoe box seen from the front with its open side facing us (a diorama box). */
export function openBox(d: Draw, a: Pt, b: Pt, depth: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x0, y0] = a;
  const [x1, y1] = b;
  const bx0 = x0 + depth;
  const by0 = y0 + depth * 0.6;
  const bx1 = x1 - depth;
  const by1 = y1 - depth * 0.4;
  d.rect(a, b, { stroke: 3, dur: 0.5, ...o, at });
  d.rect([bx0, by0], [bx1, by1], { stroke: 2, dur: 0.4, ...o, at: at + 0.3 });
  d.line([x0, y0], [bx0, by0], { stroke: 2, ...o, at: at + 0.5, dur: 0.2 });
  d.line([x1, y0], [bx1, by0], { stroke: 2, ...o, at: at + 0.5, dur: 0.2 });
  d.line([x0, y1], [bx0, by1], { stroke: 2, ...o, at: at + 0.5, dur: 0.2 });
  d.line([x1, y1], [bx1, by1], { stroke: 2, ...o, at: at + 0.5, dur: 0.2 });
}

/** A wandering closed squiggle through a box (the hide-and-seek line): loops that cross over things. */
export function squiggle(c: Pt, w: number, h: number, n = 140): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    return [c[0] + (w / 2) * (0.62 * Math.sin(2 * t) + 0.38 * Math.sin(5 * t + 0.6)), c[1] + (h / 2) * (0.55 * Math.cos(3 * t) + 0.45 * Math.sin(4 * t + 1.1))] as Pt;
  });
}

/** A hammer (a tool). */
export const hammer: Glyph = p => {
  p.line([[-0.15, -0.3], [0.65, 0.95]], 'ink', 4);
  p.line([[-0.75, -0.55], [0.15, -1], [0.4, -0.55], [-0.5, -0.1]], 'ink', 3, true, 'tint');
};

/** A shirt (clothes). */
export const shirt: Glyph = p => {
  p.line([[-0.35, -0.85], [-0.95, -0.5], [-0.75, -0.1], [-0.5, -0.25], [-0.5, 0.9], [0.5, 0.9], [0.5, -0.25], [0.75, -0.1], [0.95, -0.5], [0.35, -0.85], [0, -0.6]], 'ink', 3, true);
  [-0.25, 0.1, 0.45].forEach(y => p.ring([0, y], 0.05, 'ink', 2, true));
};

/** A toothbrush (a thing for keeping clean). */
export const toothbrush: Glyph = p => {
  p.line([[-0.95, 0.75], [0.45, -0.45]], 'ink', 4);
  p.line([[0.35, -0.55], [0.85, -0.95]], 'ink', 3);
  [0, 1, 2, 3].forEach(i => {
    const x = 0.42 + i * 0.13;
    const y = -0.58 - i * 0.1;
    p.line([[x, y], [x - 0.12, y - 0.16]], 'ink', 2);
  });
};

// ---------------------------------------------------------------------------------------------------
// Chapter 2 (Textures in Nature): textures, trees, leaves, frottage, collage and leaf printing.

/** The four textures the book names, felt by touch. */
export type TextureKind = 'rough' | 'smooth' | 'bumpy' | 'soft';

/**
 * A square swatch that shows a texture as lines: rough is short broken jagged marks, smooth is an empty face with a
 * shine, bumpy is rows of little circles, soft is curly fluff.
 */
export function textureSwatch(d: Draw, kind: TextureKind, c: Pt, s: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = c;
  const h = s / 2;
  d.rect([x - h, y - h], [x + h, y + h], { stroke: 2.5, dur: 0.3, ...o, at });
  const t0 = at + 0.3;
  if (kind === 'rough') {
    for (let r = 0; r < 5; r++) {
      const yy = y - h + (s * (r + 0.5)) / 5;
      const pts: Pt[] = Array.from({ length: 9 }, (_, i) => [x - h + 4 + (i * (s - 8)) / 8, yy + ((i + r) % 3 === 0 ? -3 : (i + r) % 3 === 1 ? 3 : 0)] as Pt);
      d.path(pts, { stroke: 1.8, dur: 0.2, ...o, at: t0 + r * 0.08 });
    }
  } else if (kind === 'smooth') {
    d.path(arc([x + h * 0.2, y + h * 0.2], h * 0.55, 200, 260, 6), { stroke: 2, role: 'grid', dur: 0.2, ...o, at: t0 });
    d.path(arc([x + h * 0.2, y + h * 0.2], h * 0.35, 205, 250, 5), { stroke: 2, role: 'grid', dur: 0.2, ...o, at: t0 + 0.1 });
  } else if (kind === 'bumpy') {
    let k = 0;
    for (let r = 0; r < 4; r++) {
      for (let i = 0; i < 4; i++) {
        d.circle([x - h + (s * (i + 0.5 + (r % 2) * 0.25)) / 4.3, y - h + (s * (r + 0.5)) / 4], s / 14, { stroke: 1.5, dur: 0.1, ...o, at: t0 + k * 0.02 });
        k++;
      }
    }
  } else {
    for (let r = 0; r < 3; r++) {
      for (let i = 0; i < 3; i++) {
        const cc: Pt = [x - h + (s * (i + 0.5)) / 3, y - h + (s * (r + 0.5)) / 3];
        d.path(arc(cc, s / 9, 0, 300, 8), { stroke: 1.5, dur: 0.15, ...o, at: t0 + (r * 3 + i) * 0.03 });
      }
    }
  }
}

/** Points round a leaf: pointed at both ends, `w` the half-width, `h` the half-length, turned by `tilt` degrees. */
export function leafPoints(c: Pt, w: number, h: number, tilt = 0, round = 0.8): Pt[] {
  const a = (tilt * Math.PI) / 180;
  const pts: Pt[] = [];
  const side = (sgn: number): void => {
    for (let i = 0; i <= 10; i++) {
      const t = sgn > 0 ? i / 10 : 1 - i / 10;
      const yy = -h + 2 * h * t;
      const half = w * Math.pow(Math.sin(Math.PI * t), round);
      pts.push([sgn * half, yy]);
    }
  };
  side(1);
  side(-1);
  return pts.map(([px, py]) => [c[0] + px * Math.cos(a) - py * Math.sin(a), c[1] + px * Math.sin(a) + py * Math.cos(a)] as Pt);
}

/** A leaf with its middle vein and side veins. */
export function leafShape(d: Draw, c: Pt, w: number, h: number, o: Opts & { tilt?: number; veins?: boolean } = {}): void {
  const at = o.at ?? d.t;
  const tilt = o.tilt ?? 0;
  const a = (tilt * Math.PI) / 180;
  const rot = (px: number, py: number): Pt => [c[0] + px * Math.cos(a) - py * Math.sin(a), c[1] + px * Math.sin(a) + py * Math.cos(a)];
  const role = o.role ?? 'ink';
  d.poly(leafPoints(c, w, h, tilt), { stroke: 2.5, dur: 0.5, ...o, at });
  if (o.veins === false) return;
  d.line(rot(0, -h), rot(0, h * 1.25), { stroke: 1.5, role, at: at + 0.4, dur: 0.3, dash: o.dash, hideAt: o.hideAt, move: o.move });
  [-0.45, -0.1, 0.25].forEach((t, i) => {
    const yy = h * t;
    const half = w * 0.7 * Math.sin((Math.PI * (t + 1)) / 2);
    const vo: Opts = { stroke: 1.2, role, at: at + 0.5 + i * 0.1, dur: 0.2, dash: o.dash, hideAt: o.hideAt, move: o.move };
    d.line(rot(0, yy + h * 0.18), rot(-half, yy - h * 0.05), vo);
    d.line(rot(0, yy + h * 0.18), rot(half, yy - h * 0.05), vo);
  });
}

/** A crayon: a wrapped stick with a pointed tip (tip at the top). */
export const crayon: Glyph = p => {
  p.line([[-0.25, -0.45], [0, -1], [0.25, -0.45]], 'ink', 2.5, true, 'accent');
  p.line([[-0.25, -0.45], [0.25, -0.45], [0.25, 1], [-0.25, 1]], 'ink', 2.5, true);
  p.line([[-0.25, -0.1], [0.25, -0.1]], 'ink', 1.5);
  p.line([[-0.25, 0.7], [0.25, 0.7]], 'ink', 1.5);
};

/** A sponge: a soft block full of holes. */
export const sponge: Glyph = p => {
  p.line([[-0.9, -0.5], [0.9, -0.5], [0.9, 0.5], [-0.9, 0.5]], 'ink', 3, true, 'tint');
  ([[-0.5, -0.15], [0, 0.15], [0.5, -0.2], [-0.2, -0.3], [0.35, 0.25], [-0.6, 0.25]] as const).forEach(c => p.ring(c, 0.07, 'ink', 1.5));
};

/** A tree drawn so each part shows: roots, trunk, branches, leaves, a flower, fruits and a thorn. */
export function partsTree(d: Draw, foot: Pt, h: number, o: Opts = {}): Record<'roots' | 'trunk' | 'branch' | 'leaves' | 'flower' | 'fruit' | 'thorn', Pt> {
  const at = o.at ?? d.t;
  const [x, y] = foot;
  const k = h / 160;
  const P = (dx: number, dy: number): Pt => [x + dx * k, y - dy * k];
  d.poly([P(-12, 0), P(-9, 70), P(9, 70), P(12, 0)], { stroke: 3, ...o, at });
  d.path([P(-9, 66), P(-40, 100), P(-60, 106)], { stroke: 3, ...o, at: at + 0.3 });
  d.path([P(9, 66), P(42, 96), P(62, 100)], { stroke: 3, ...o, at: at + 0.35 });
  d.path([P(0, 70), P(0, 112)], { stroke: 3, ...o, at: at + 0.4 });
  d.path([P(-12, 0), P(-30, -12), P(-44, -14)], { stroke: 2, ...o, at: at + 0.5 });
  d.path([P(12, 0), P(28, -10), P(40, -16)], { stroke: 2, ...o, at: at + 0.55 });
  d.path([P(0, 0), P(4, -16)], { stroke: 2, ...o, at: at + 0.6 });
  d.poly(ellipse(P(0, 118), 74 * k, 40 * k, 24), { stroke: 2.5, role: 'primary', ...o, at: at + 0.8 });
  leafShape(d, P(-58, 116), 7 * k, 12 * k, { tilt: -40, veins: false, role: 'primary', at: at + 1 });
  leafShape(d, P(56, 120), 7 * k, 12 * k, { tilt: 40, veins: false, role: 'primary', at: at + 1 });
  d.circle(P(-30, 106), 6 * k, { stroke: 2, role: 'accent', fill: 'accent', fillOpacity: 0.35, ...o, at: at + 1.2 });
  d.circle(P(24, 100), 6 * k, { stroke: 2, role: 'accent', fill: 'accent', fillOpacity: 0.35, ...o, at: at + 1.25 });
  [0, 72, 144, 216, 288].forEach((deg, i) => {
    const r = (deg * Math.PI) / 180;
    const c = P(28, 136);
    d.circle([c[0] + Math.sin(r) * 5 * k, c[1] - Math.cos(r) * 5 * k], 3.5 * k, { stroke: 1.5, ...o, at: at + 1.3 + i * 0.03 });
  });
  d.path([P(9, 40), P(18, 44), P(9, 48)], { stroke: 2, ...o, at: at + 1.4 });
  return { roots: P(-30, -12), trunk: P(10, 30), branch: P(-48, 102), leaves: P(-58, 116), flower: P(28, 136), fruit: P(24, 100), thorn: P(18, 44) };
}
