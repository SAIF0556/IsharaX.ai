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

// ---------------------------------------------------------------------------------------------------
// Chapter 3 (Aqua World): water lines, sea animals with jobs, kolam dots, a hanging mobile.

/** A wavy line from `a` to `b`: `n` humps of height `h` (a wave on the sea, a ripple seen from the side). */
export function waveLine(a: Pt, b: Pt, n: number, h: number): Pt[] {
  const steps = n * 10;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - h * Math.sin(t * n * Math.PI * 2)] as Pt;
  });
}

/** The tops of the `n` humps of `waveLine(a, b, n, h)`. */
export function waveCrests(a: Pt, b: Pt, n: number, h: number): Pt[] {
  return Array.from({ length: n }, (_, k) => {
    const t = (k + 0.25) / n;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - h] as Pt;
  });
}

/** A crab from above: round body, eyes on stalks, two claws and three legs a side. */
export const crab: Glyph = p => {
  p.line(arc([0, 0.25], 0.55, 0, 360, 20, 0.36), 'ink', 3, true, 'tint');
  ([-1, 1] as const).forEach(s => {
    p.line([[s * 0.18, -0.05], [s * 0.24, -0.38]], 'ink', 2);
    p.ring([s * 0.24, -0.44], 0.07, 'ink', 2, true);
    p.line([[s * 0.48, 0.05], [s * 0.78, -0.3]], 'ink', 3);
    p.line([[s * 0.98, -0.55], [s * 0.78, -0.3], [s * 0.6, -0.62]], 'ink', 3);
    [0.25, 0.4, 0.55].forEach((y, i) => p.line([[s * 0.5, y], [s * (0.82 + i * 0.05), y + 0.22 + i * 0.08]], 'ink', 2));
  });
};

/** A tortoise from the side, facing right: a domed shell with plates, a head, two legs; feet on y = 1. */
export const tortoise: Glyph = p => {
  p.line([...arc([0, 0.6], 0.72, 180, 360, 18, 0.62), [-0.72, 0.6]], 'ink', 3, true);
  p.line([[-0.32, 0.6], [-0.2, 0.2], [0.2, 0.2], [0.32, 0.6]], 'ink', 2);
  p.line([[-0.2, 0.2], [-0.42, 0.06]], 'ink', 2);
  p.line([[0.2, 0.2], [0.42, 0.06]], 'ink', 2);
  p.line([[-0.05, 0.2], [-0.05, -0.02]], 'ink', 2);
  p.line([[0.62, 0.42], [0.8, 0.3]], 'ink', 3);
  p.ring([0.86, 0.3], 0.15, 'ink', 3);
  p.ring([0.9, 0.25], 0.03, 'ink', 2, true);
  p.line([[-0.42, 0.6], [-0.46, 1]], 'ink', 4);
  p.line([[0.4, 0.6], [0.44, 1]], 'ink', 4);
  p.line([[-0.72, 0.6], [-0.92, 0.7]], 'ink', 2.5);
};

/** An octopus from the front: a round head with eyes and six curling arms. */
export const octopus: Glyph = p => {
  p.line([...arc([0, -0.3], 0.5, 180, 360, 14, 0.55), [0.5, 0.15], [-0.5, 0.15]], 'ink', 3, true, 'tint');
  p.ring([-0.18, -0.28], 0.07, 'ink', 2, true);
  p.ring([0.18, -0.28], 0.07, 'ink', 2, true);
  p.line([[-0.1, -0.05], [0, 0.02], [0.1, -0.05]], 'ink', 2);
  [-0.42, -0.25, -0.08, 0.08, 0.25, 0.42].forEach((x0, i) => {
    const side = x0 < 0 ? -1 : 1;
    const pts = Array.from({ length: 9 }, (_, k) => {
      const t = k / 8;
      return [x0 + side * t * 0.45 + 0.08 * Math.sin(t * 7 + i), 0.15 + t * 0.85] as Pt;
    });
    p.line(pts, 'ink', 2.5);
  });
};

/** A shark from the side, facing right: pointed body, a tall fin on top and a forked tail. */
export const shark: Glyph = p => {
  p.line([[-0.75, 0.02], [-0.3, -0.28], [0.5, -0.24], [0.95, 0.05], [0.5, 0.3], [-0.3, 0.24]], 'ink', 3, true);
  p.line([[-0.08, -0.27], [0.05, -0.72], [0.26, -0.25]], 'ink', 3);
  p.line([[-0.75, 0.02], [-1, -0.42], [-0.88, 0.02], [-1, 0.38]], 'ink', 3, true);
  p.line([[0.05, 0.27], [-0.05, 0.5], [0.2, 0.28]], 'ink', 2.5);
  p.ring([0.62, -0.06], 0.05, 'ink', 2, true);
  [0.3, 0.36, 0.42].forEach(x => p.line([[x, -0.08], [x - 0.04, 0.1]], 'ink', 1.5));
  p.line([[0.66, 0.14], [0.86, 0.1]], 'ink', 2);
};

/** A crocodile from the side, facing right: long body, bumpy back, toothy jaw, short legs; feet on y = 1. */
export const crocodile: Glyph = p => {
  p.line([[-1, 0.62], [-0.55, 0.4], [0.35, 0.4], [1, 0.56], [1, 0.68], [0.35, 0.78], [-0.55, 0.78]], 'ink', 3, true);
  p.line(Array.from({ length: 9 }, (_, i) => [-0.55 + i * 0.1, i % 2 === 0 ? 0.4 : 0.32] as Pt), 'ink', 2);
  p.ring([0.45, 0.36], 0.07, 'ink', 2);
  p.ring([0.46, 0.36], 0.025, 'ink', 2, true);
  p.line(Array.from({ length: 7 }, (_, i) => [0.5 + i * 0.075, i % 2 === 0 ? 0.62 : 0.56] as Pt), 'ink', 1.5);
  p.line([[-0.35, 0.78], [-0.42, 1]], 'ink', 4);
  p.line([[0.2, 0.78], [0.26, 1]], 'ink', 4);
};

/** A chef's tall puffy hat. */
export const chefHat: Glyph = p => {
  p.line([[-0.5, 0.35], [0.5, 0.35], [0.5, 0.8], [-0.5, 0.8]], 'ink', 3, true);
  p.line([...arc([-0.3, 0.05], 0.35, 100, 300, 10), ...arc([0, -0.2], 0.38, 200, 340, 10), ...arc([0.3, 0.05], 0.35, 240, 440, 10)], 'ink', 3);
};

/** A stethoscope: two ear pieces, a tube and a round chest piece. */
export const stethoscope: Glyph = p => {
  p.line([[-0.4, -0.9], [-0.4, -0.3], [0, 0.1], [0.4, -0.3], [0.4, -0.9]], 'ink', 2.5);
  p.line([[0, 0.1], [0, 0.45], [0.3, 0.6]], 'ink', 2.5);
  p.ring([0.45, 0.65], 0.18, 'ink', 3, true);
};

/** A neck tie. */
export const tie: Glyph = p => {
  p.line([[-0.25, -1], [0.25, -1], [0.12, -0.7], [-0.12, -0.7]], 'ink', 2.5, true);
  p.line([[-0.12, -0.7], [-0.3, 0.7], [0, 1], [0.3, 0.7], [0.12, -0.7]], 'ink', 2.5, true, 'tint');
};

/** A steering wheel (for a bus driver). */
export const wheel: Glyph = p => {
  p.ring([0, 0], 0.9, 'ink', 3.5);
  p.ring([0, 0], 0.18, 'ink', 2.5, true);
  p.line([[-0.88, 0], [-0.18, 0]], 'ink', 3);
  p.line([[0.18, 0], [0.88, 0]], 'ink', 3);
  p.line([[0, 0.18], [0, 0.88]], 'ink', 3);
};

/** A folded paper fish (origami): a diamond body and a triangle tail with fold lines. */
export const paperFish: Glyph = p => {
  p.line([[-0.3, 0], [0.25, -0.5], [0.9, 0], [0.25, 0.5]], 'ink', 2.5, true, 'tint');
  p.line([[-0.3, 0], [-0.9, -0.45], [-0.9, 0.45]], 'ink', 2.5, true);
  p.line([[0.25, -0.5], [0.25, 0.5]], 'grid', 1.5);
  p.ring([0.55, -0.08], 0.06, 'ink', 2, true);
};

/** A folded paper turtle (origami): a hexagon shell with four small feet and a head. */
export const paperTurtle: Glyph = p => {
  const hex = Array.from({ length: 6 }, (_, i) => [0.55 * Math.cos((i * Math.PI) / 3), 0.5 * Math.sin((i * Math.PI) / 3)] as Pt);
  p.line(hex, 'ink', 2.5, true, 'tint');
  p.line([[-0.28, -0.43], [0.28, 0.43]], 'grid', 1.5);
  p.line([[0.28, -0.43], [-0.28, 0.43]], 'grid', 1.5);
  p.line([[0.55, 0], [0.8, -0.12], [0.95, 0], [0.8, 0.12]], 'ink', 2.5, true);
  ([[-0.35, -0.45], [0.3, -0.45], [-0.35, 0.45], [0.3, 0.45]] as const).forEach(([x, y]) => p.line([[x, y], [x + (x < 0 ? -0.2 : 0.2), y * 1.5]], 'ink', 3));
};

/** A grid of kolam dots: `cols` by `rows`, `gap` apart, centred on `c`; returns the dot centres row by row. */
export function kolamDots(d: Draw, c: Pt, cols: number, rows: number, gap: number, o: Opts = {}): Pt[] {
  const at = o.at ?? d.t;
  const pts: Pt[] = [];
  for (let r = 0; r < rows; r++) {
    for (let i = 0; i < cols; i++) {
      pts.push([c[0] + (i - (cols - 1) / 2) * gap, c[1] + (r - (rows - 1) / 2) * gap]);
    }
  }
  pts.forEach((p, i) => d.circle(p, 2.5, { fill: 'ink', stroke: 1, ...o, at: at + i * 0.04, dur: 0.1 }));
  return pts;
}

/** A fish kolam round a 3 by 3 dot grid at `c` (gap `g`): a loop for the body, a loop for the tail, an eye. */
export function fishKolam(d: Draw, c: Pt, g: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = c;
  const body = ellipse([x + g * 0.2, y], g * 2.1, g * 1.6, 32);
  d.poly(body, { stroke: 2.5, dur: 0.8, ...o, at });
  d.poly([[x - g * 1.9, y], [x - g * 3, y - g], [x - g * 3, y + g]], { stroke: 2.5, dur: 0.5, ...o, at: at + 0.8 });
  d.path([[x - g * 0.5, y - g * 1.3], [x - g * 0.5, y + g * 1.3]], { stroke: 2, dur: 0.3, ...o, at: at + 1.3 });
  d.path([[x + g * 0.5, y - g * 1.3], [x + g * 0.5, y + g * 1.3]], { stroke: 2, dur: 0.3, ...o, at: at + 1.5 });
  d.circle([x + g * 1.5, y - g * 0.5], g * 0.2, { stroke: 2, ...o, at: at + 2 });
}

/**
 * A snake kolam round a column of four dots at `c` (gap `g`): two lines weave round the dots in opposite ways, so
 * they cross between the dots and ring each one. `stage` 1 shows one line, 2 both, 3 adds the head and tail.
 */
export function snakeKolam(d: Draw, c: Pt, g: number, stage: 1 | 2 | 3, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const [x, y] = c;
  const top = y - 1.5 * g;
  [0, 1, 2, 3].forEach(i => d.circle([x, top + i * g], 2.5, { fill: 'ink', stroke: 1, at: at + i * 0.04, dur: 0.1 }));
  const weave = (side: 1 | -1): Pt[] =>
    Array.from({ length: 41 }, (_, i) => {
      const yy = top - 0.5 * g + (i / 40) * 4 * g;
      return [x + side * 0.8 * g * Math.cos((Math.PI * (yy - top)) / g), yy] as Pt;
    });
  d.path(weave(1), { stroke: 2.5, dur: 0.8, ...o, at: at + 0.3 });
  if (stage < 2) return;
  d.path(weave(-1), { stroke: 2.5, dur: 0.8, ...o, at: at + 1.1 });
  if (stage < 3) return;
  d.circle([x, top - 0.5 * g - 0.5 * g], 0.5 * g, { stroke: 2.5, ...o, at: at + 1.9 });
  d.circle([x + 0.18 * g, top - 1.1 * g], 0.08 * g, { fill: 'ink', stroke: 1, at: at + 2.1 });
  d.path([[x, top + 3.5 * g], [x + 0.3 * g, top + 4.1 * g]], { stroke: 2.5, ...o, at: at + 2.2, dur: 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 4 (People in Action): figures built from circles and ovals, 3D forms, the spinning paper doll.

/** Points round an oval stretched from `a` to `b`, `w` wide on each side (an arm or leg as an oval). */
export function limbOval(a: Pt, b: Pt, w: number, n = 18): Pt[] {
  const c: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 + w * 0.4;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  return Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const x = len * Math.cos(t);
    const y = w * Math.sin(t);
    return [c[0] + x * Math.cos(ang) - y * Math.sin(ang), c[1] + x * Math.sin(ang) + y * Math.cos(ang)] as Pt;
  });
}

/** Joints of a figure about 100 units tall, feet at y = 0 (x right, y down, so up is negative). */
export interface OvalPose {
  head: Pt;
  neck: Pt;
  hip: Pt;
  arms: readonly [readonly [Pt, Pt], readonly [Pt, Pt]];
  legs: readonly [readonly [Pt, Pt], readonly [Pt, Pt]];
}

/** A few poses for the oval figures: standing, running, kicking, dancing, bending to bathe, eating. */
export const OVAL_POSES = {
  stand: { head: [0, -89], neck: [0, -78], hip: [0, -46], arms: [[[-11, -62], [-13, -46]], [[11, -62], [13, -46]]], legs: [[[-5, -23], [-6, 0]], [[5, -23], [6, 0]]] },
  run: { head: [8, -86], neck: [5, -76], hip: [0, -46], arms: [[[16, -64], [24, -74]], [[-10, -60], [-20, -52]]], legs: [[[16, -32], [12, -10]], [[-8, -24], [-26, -16]]] },
  kick: { head: [-5, -88], neck: [-4, -78], hip: [0, -46], arms: [[[-16, -70], [-30, -66]], [[13, -70], [26, -76]]], legs: [[[-3, -23], [-4, 0]], [[18, -42], [38, -50]]] },
  dance: { head: [0, -89], neck: [0, -78], hip: [0, -46], arms: [[[-14, -90], [-6, -106]], [[14, -90], [6, -106]]], legs: [[[-5, -23], [-5, 0]], [[16, -30], [2, -20]]] },
  bend: { head: [24, -66], neck: [16, -64], hip: [-4, -46], arms: [[[20, -46], [24, -30]], [[12, -44], [16, -28]]], legs: [[[-2, -23], [-6, 0]], [[6, -23], [6, 0]]] },
  eat: { head: [0, -89], neck: [0, -78], hip: [0, -46], arms: [[[12, -62], [6, -82]], [[-10, -62], [-12, -46]]], legs: [[[-5, -23], [-6, 0]], [[5, -23], [6, 0]]] },
} as const satisfies Record<string, OvalPose>;

/** A figure drawn the book's way: a circle head and ovals for chest, hips, arms and legs, with joint dots. */
export function ovalFigure(d: Draw, pose: OvalPose, foot: Pt, height: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const k = height / 106;
  const P = (p: Pt): Pt => [foot[0] + p[0] * k, foot[1] + p[1] * k];
  const line: Opts = { stroke: 2, dur: 0.2, ...o };
  d.circle(P(pose.head), 9 * k, { ...line, at });
  const waist: Pt = [(pose.neck[0] * 1 + pose.hip[0] * 2) / 3, (pose.neck[1] + pose.hip[1] * 2) / 3];
  d.poly(limbOval(P(pose.neck), P(waist), 10 * k), { ...line, at: at + 0.15 });
  d.poly(limbOval(P(waist), P(pose.hip), 8 * k), { ...line, at: at + 0.25 });
  let t = at + 0.35;
  pose.arms.forEach(([elbow, hand]) => {
    d.poly(limbOval(P(pose.neck), P(elbow), 3.8 * k), { ...line, at: t });
    d.poly(limbOval(P(elbow), P(hand), 3.2 * k), { ...line, at: t + 0.1 });
    d.circle(P(elbow), 2 * k, { ...line, at: t + 0.1, fill: 'ink' });
    t += 0.2;
  });
  pose.legs.forEach(([knee, ft]) => {
    d.poly(limbOval(P(pose.hip), P(knee), 5 * k), { ...line, at: t });
    d.poly(limbOval(P(knee), P(ft), 4 * k), { ...line, at: t + 0.1 });
    d.circle(P(knee), 2.2 * k, { ...line, at: t + 0.1, fill: 'ink' });
    t += 0.2;
  });
}

/** A sphere: a circle with a curved band round its middle. */
export function sphereForm(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.circle(c, r, { stroke: 2.5, ...o, at });
  d.path(arc(c, r, 0, 180, 14, r * 0.32), { stroke: 1.5, ...o, at: at + 0.3 });
  d.path(arc(c, r, 180, 360, 14, r * 0.32), { stroke: 1.2, role: 'grid', dash: true, at: at + 0.3 });
}

/** A cylinder standing up: an oval top, two sides and a curved base. */
export function cylinderForm(d: Draw, c: Pt, w: number, h: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const top = c[1] - h / 2;
  const bot = c[1] + h / 2;
  d.poly(ellipse([c[0], top], w / 2, w * 0.18, 24), { stroke: 2.5, ...o, at });
  d.line([c[0] - w / 2, top], [c[0] - w / 2, bot], { stroke: 2.5, ...o, at: at + 0.2 });
  d.line([c[0] + w / 2, top], [c[0] + w / 2, bot], { stroke: 2.5, ...o, at: at + 0.2 });
  d.path(arc([c[0], bot], w / 2, 0, 180, 14, w * 0.18), { stroke: 2.5, ...o, at: at + 0.3 });
}

/** A box seen from the front and a little above: a cube when `w` = `h`, a cuboid otherwise. */
export function boxForm(d: Draw, c: Pt, w: number, h: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const dx = Math.min(w, h) * 0.35;
  const [x0, y0] = [c[0] - w / 2 - dx / 2, c[1] - h / 2 + dx / 2];
  d.rect([x0, y0], [x0 + w, y0 + h], { stroke: 2.5, ...o, at });
  d.poly([[x0, y0], [x0 + dx, y0 - dx], [x0 + w + dx, y0 - dx], [x0 + w, y0]], { stroke: 2.5, ...o, at: at + 0.2 });
  d.poly([[x0 + w, y0], [x0 + w + dx, y0 - dx], [x0 + w + dx, y0 + h - dx], [x0 + w, y0 + h]], { stroke: 2.5, ...o, at: at + 0.3 });
}

/** A cone with its round end at `base` (radius `r`) and its tip at `tip`. */
export function coneForm(d: Draw, base: Pt, r: number, tip: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  d.poly(ellipse(base, r, r * 0.3, 24), { stroke: 2.5, ...o, at });
  d.line([base[0] - r, base[1]], tip, { stroke: 2.5, ...o, at: at + 0.2 });
  d.line([base[0] + r, base[1]], tip, { stroke: 2.5, ...o, at: at + 0.2 });
}

/**
 * The spinning paper doll on its stick, built up in `stage`s: 1 legs, 2 costume, 3 torso and arms, 4 head.
 * `c` is the middle of the stick; the doll is about 150 units tall.
 */
export function paperDoll(d: Draw, c: Pt, stage: 1 | 2 | 3 | 4, o: Opts & { from?: 1 | 2 | 3 | 4 } = {}): void {
  const at = o.at ?? d.t;
  const from = o.from ?? 1;
  const [x, y] = c;
  const shown = (s: number): number => (s < from ? at : at + (s - from) * 0.8);
  d.line([x, y - 90], [x, y + 90], { stroke: 3, at, role: 'grid' });
  d.path([[x, y + 20], [x - 8, y + 50], [x - 12, y + 72]], { stroke: 4, at: shown(1) });
  d.path([[x, y + 20], [x + 8, y + 50], [x + 12, y + 72]], { stroke: 4, at: shown(1) + 0.1 });
  if (stage < 2) return;
  const t2 = shown(2);
  d.poly([[x - 12, y], [x + 12, y], [x + 40, y + 34], [x - 40, y + 34]], { stroke: 2.5, fill: 'tint', at: t2 });
  [-24, -8, 8, 24].forEach((dx, i) => d.line([x + dx * 0.35, y], [x + dx, y + 34], { stroke: 1.2, at: t2 + 0.2 + i * 0.05 }));
  d.path(Array.from({ length: 11 }, (_, i) => [x - 40 + i * 8, y + 34 + (i % 2) * 5] as Pt), { stroke: 1.5, at: t2 + 0.4 });
  if (stage < 3) return;
  const t3 = shown(3);
  cylinderForm(d, [x, y - 16], 22, 30, { at: t3 });
  ([-1, 1] as const).forEach((s, i) => {
    d.path([[x + s * 11, y - 26], [x + s * 24, y - 12], [x + s * 28, y + 4], [x + s * 36, y + 2]], { stroke: 3.5, at: t3 + 0.3 + i * 0.1 });
  });
  if (stage < 4) return;
  const t4 = shown(4);
  coneForm(d, [x, y - 66], 14, [x, y - 32], { at: t4 });
  d.circle([x - 5, y - 56], 1.8, { fill: 'ink', stroke: 1, at: t4 + 0.3 });
  d.circle([x + 5, y - 56], 1.8, { fill: 'ink', stroke: 1, at: t4 + 0.3 });
  d.path([[x - 3, y - 46], [x, y - 44], [x + 3, y - 46]], { stroke: 1.5, at: t4 + 0.4 });
}

// ---------------------------------------------------------------------------------------------------
// Chapters 5 to 8 (Theatre): Vidushaka, cards and signals that replace spoken calls and sounds.

/** A jester's cap with three floppy points, each ending in a small bell; its band sits on y = 1. */
export const jesterCap: Glyph = p => {
  p.line([[-0.7, 1], [0.7, 1], [0.6, 0.6], [-0.6, 0.6]], 'ink', 2.5, true, 'tint');
  p.line([[-0.6, 0.6], [-1, -0.2], [-0.25, 0.4], [0, -0.7], [0.25, 0.4], [1, -0.2], [0.6, 0.6]], 'accent', 2.5, true);
  ([[-1, -0.32], [0, -0.82], [1, -0.32]] as const).forEach(c => p.ring(c, 0.12, 'ink', 2, true));
};

/** A magnifying glass (finding out). */
export const magnifier: Glyph = p => {
  p.ring([-0.2, -0.2], 0.55, 'ink', 3.5);
  p.line([[0.2, 0.2], [0.9, 0.9]], 'ink', 5);
};

/** A thought cloud: a bumpy oval round `c` with two small bubbles trailing down to `tail` (the thinker's head). */
export function thoughtCloud(d: Draw, c: Pt, rx: number, ry: number, tail: Pt, o: Opts = {}): void {
  const n = 10;
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 360;
    const mid: Pt = [c[0] + rx * Math.cos(((a0 + 18) * Math.PI) / 180), c[1] + ry * Math.sin(((a0 + 18) * Math.PI) / 180)];
    const bump = Math.min(rx, ry) * 0.32;
    pts.push(...arc(mid, bump, a0 + 18 - 100, a0 + 18 + 100, 6));
  }
  d.poly(pts, { stroke: 2.5, ...o });
  const at = o.at ?? d.t;
  [0.35, 0.7].forEach((f, i) => {
    const p: Pt = [c[0] + (tail[0] - c[0]) * (0.55 + f * 0.45), c[1] + ry + (tail[1] - c[1] - ry) * f];
    d.circle(p, 6 - i * 2.5, { stroke: 2, at: at + 0.1 * (i + 1) });
  });
}

/** A stage seen from the front: floor, top border and two gathered side curtains, inside the box a..b. */
export function stageFrame(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const [x0, y0] = a;
  const [x1, y1] = b;
  const w = (x1 - x0) * 0.14;
  d.line([x0, y1], [x1, y1], { stroke: 3, ...o });
  d.line([x0, y0], [x1, y0], { stroke: 4, ...o });
  const curtain = (x: number, s: number): void => {
    d.poly([[x, y0], [x + s * w, y0], [x + s * w * 0.35, (y0 + y1) * 0.5], [x + s * w * 0.6, y1], [x, y1]], { stroke: 2.5, fill: 'tint', ...o });
  };
  curtain(x0, 1);
  curtain(x1, -1);
}

/** A costume of leaves on a front-view figure standing at `foot` with height `height`: a leaf skirt on a vine belt. */
export function leafCostume(d: Draw, foot: Pt, height: number, o: Opts = {}): void {
  const k = height / 135;
  const hipY = foot[1] - 60 * k;
  const beltY = hipY - 8 * k;
  d.line([foot[0] - 16 * k, beltY], [foot[0] + 16 * k, beltY], { stroke: 3, role: 'primary', ...o });
  [-12, -4, 4, 12].forEach((dx, i) =>
    leafShape(d, [foot[0] + dx * k, beltY + 13 * k], 7 * k, 24 * k, { tilt: dx * 1.2, role: 'primary', ...o, at: (o.at ?? d.t) + 0.1 * i }),
  );
}

/** A monkey sitting: round head with ears, a body and a long curled tail; it sits on y = 1. */
export const monkey: Glyph = p => {
  p.line(arc([0, 0.45], 0.4, 0, 360, 18, 0.55), 'ink', 3, true);
  p.ring([0.05, -0.25], 0.32, 'ink', 3);
  p.ring([-0.3, -0.32], 0.12, 'ink', 2.5);
  p.ring([0.4, -0.32], 0.12, 'ink', 2.5);
  p.line(arc([0.05, -0.18], 0.16, 0, 360, 12, 0.11), 'ink', 2, true, 'tint');
  p.line([[-0.35, 0.65], [-0.75, 0.75], ...arc([-0.8, 0.35], 0.3, 90, 300, 10)], 'ink', 2.5);
  p.line([[-0.15, 1], [0.25, 1]], 'ink', 3);
};

/** A police cap: a crown with a badge and a short peak. */
export const policeCap: Glyph = p => {
  p.line([[-0.8, 0.2], [-0.9, -0.5], [0.9, -0.5], [0.8, 0.2]], 'ink', 2.5, true, 'tint');
  p.line([[-0.8, 0.2], [0.8, 0.2], [1, 0.45], [-0.2, 0.45]], 'ink', 2.5, true);
  p.line([[0, -0.38], [0.12, -0.18], [0, 0.02], [-0.12, -0.18]], 'accent', 2, true, 'accent');
};

/** Two curved arrows that swap two places `a` and `b`: one over the top, one underneath. */
export function swapArrows(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const mid: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const r = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2;
  const top = arc(mid, r, 200, 340, 12, r * 0.45);
  const bottom = arc(mid, r, 20, 160, 12, r * 0.45);
  d.path(top, { stroke: 2.5, role: 'accent', ...o, at });
  d.path(bottom, { stroke: 2.5, role: 'accent', ...o, at: at + 0.2 });
  const head = (tip: Pt, from: Pt, t: number): void => {
    const dx = tip[0] - from[0];
    const dy = tip[1] - from[1];
    const n = Math.hypot(dx, dy) || 1;
    const ux = dx / n;
    const uy = dy / n;
    d.path([[tip[0] - ux * 9 - uy * 6, tip[1] - uy * 9 + ux * 6], tip, [tip[0] - ux * 9 + uy * 6, tip[1] - uy * 9 - ux * 6]], { stroke: 2.5, role: 'accent', ...o, at: t });
  };
  const tEnd = top[top.length - 1] ?? b;
  const tPrev = top[top.length - 2] ?? a;
  const bEnd = bottom[bottom.length - 1] ?? a;
  const bPrev = bottom[bottom.length - 2] ?? b;
  head(tEnd, tPrev, at + 0.3);
  head(bEnd, bPrev, at + 0.5);
}

/** A tiger mask (Huli Vesha): a round face with ears, eyes, a nose and stripes on the forehead and cheeks. */
export const tigerMask: Glyph = p => {
  p.line(arc([0, 0.1], 0.85, 0, 360, 28), 'ink', 3, true, 'tint');
  p.line(arc([-0.62, -0.62], 0.22, 160, 380, 8), 'ink', 2.5);
  p.line(arc([0.62, -0.62], 0.22, 160, 380, 8), 'ink', 2.5);
  p.ring([-0.3, -0.05], 0.09, 'ink', 2, true);
  p.ring([0.3, -0.05], 0.09, 'ink', 2, true);
  p.line([[-0.12, 0.25], [0.12, 0.25], [0, 0.4]], 'ink', 2.5, true, 'ink');
  p.line([[0, 0.4], [-0.15, 0.55]], 'ink', 2);
  p.line([[0, 0.4], [0.15, 0.55]], 'ink', 2);
  ([[-0.2, -0.72, -0.12, -0.45], [0, -0.75, 0, -0.45], [0.2, -0.72, 0.12, -0.45]] as const).forEach(([a, b, c, e]) => p.line([[a, b], [c, e]], 'accent', 3));
  ([[-0.85, 0.05, -0.55, 0.15], [-0.82, 0.35, -0.55, 0.35], [0.85, 0.05, 0.55, 0.15], [0.82, 0.35, 0.55, 0.35]] as const).forEach(([a, b, c, e]) => p.line([[a, b], [c, e]], 'accent', 3));
};

/** A medal on a V-shaped ribbon. */
export const medal: Glyph = p => {
  p.line([[-0.5, -1], [0, -0.1], [0.5, -1]], 'accent', 3);
  p.line([[-0.25, -1], [0, -0.45], [0.25, -1]], 'accent', 2);
  p.line(arc([0, 0.4], 0.5, 0, 360, 24), 'ink', 3, true, 'accent');
  p.line(Array.from({ length: 11 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 0.1 : 0.25; return [r * Math.cos(a), 0.4 + r * Math.sin(a)] as Pt; }), 'ink', 2, true);
};

/** Tiger stripes painted on a front-view figure standing at `foot` with height `height` (arms hanging, legs apart). */
export function tigerStripes(d: Draw, foot: Pt, height: number, o: Opts = {}): void {
  const k = height / 135;
  const at = o.at ?? d.t;
  const mark = (x: number, y: number, i: number): void => {
    d.line([foot[0] + (x - 5) * k, foot[1] - y * k], [foot[0] + (x + 5) * k, foot[1] - (y - 3) * k], { stroke: 3, role: 'accent', ...o, at: at + i * 0.05 });
  };
  [[0, 96], [0, 84], [0, 72]].forEach(([x, y], i) => mark(x ?? 0, y ?? 0, i));
  [[-8, 40], [-10, 22], [8, 40], [10, 22]].forEach(([x, y], i) => mark(x ?? 0, y ?? 0, i + 3));
}

/** A Pasu Nritya costume: a huge decorated animal body carried by two dancers, whose four legs show beneath it. */
export function beastCostume(d: Draw, c: Pt, w: number, o: Opts = {}): void {
  const at = o.at ?? d.t;
  const h = w * 0.42;
  const body = arc(c, w / 2, 0, 360, 28, h / 2);
  d.poly(body, { stroke: 3, fill: 'tint', ...o, at });
  for (let i = 0; i < 9; i++) {
    const x = c[0] - w * 0.36 + (i * w * 0.72) / 8;
    d.path([[x, c[1] + h * 0.18], [x + w * 0.045, c[1] + h * 0.32], [x + w * 0.09, c[1] + h * 0.18]], { stroke: 2, role: 'accent', ...o, at: at + 0.3 + i * 0.03 });
  }
  [-0.25, 0, 0.25].forEach((f, i) => d.circle([c[0] + f * w, c[1] - h * 0.12], w * 0.035, { stroke: 2, role: 'accent', fill: 'accent', ...o, at: at + 0.5 + i * 0.05 }));
  const neck: Pt = [c[0] + w * 0.45, c[1] - h * 0.2];
  const head: Pt = [c[0] + w * 0.6, c[1] - h * 0.62];
  d.path([neck, [head[0] - w * 0.04, head[1] + h * 0.2]], { stroke: 3, ...o, at: at + 0.6 });
  d.poly(arc(head, w * 0.1, 0, 360, 18, w * 0.13), { stroke: 3, fill: 'tint', ...o, at: at + 0.7 });
  d.circle([head[0] + w * 0.03, head[1] - w * 0.03], w * 0.015, { stroke: 1.5, fill: 'ink', ...o, at: at + 0.8 });
  d.path([[head[0] - w * 0.05, head[1] - w * 0.12], [head[0] - w * 0.02, head[1] - w * 0.2], [head[0], head[1] - w * 0.12]], { stroke: 2.5, ...o, at: at + 0.8 });
  const footY = c[1] + h / 2 + w * 0.22;
  [-0.32, -0.2, 0.2, 0.32].forEach((f, i) => {
    const x = c[0] + f * w;
    d.path([[x, c[1] + h * 0.42], [x + (i % 2 ? 3 : -3), footY], [x + (i % 2 ? 11 : 5), footY]], { stroke: 3.5, ...o, at: at + 0.9 + i * 0.05 });
  });
}
