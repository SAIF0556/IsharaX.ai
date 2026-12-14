/**
 * Small drawing helpers shared by Class 6 Science chapters 10, 11 and 12 (picture lessons and quiz
 * pictures): arrows, labels, a life-cycle ring, a pot, a beaker, stars and a few glyphs. Pure geometry in
 * the line-art kit's plain style; colours are roles. Only these three chapters import this file.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt, Role } from '@/lineart/scene';

export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** A quick check whose right answer is the option whose English text is `right`. */
export function ck(question: Bi, options: Bi[], right: string, why: Bi): Check {
  const answer = options.findIndex(o => o.en === right);
  if (answer < 0) {
    throw new Error(`The right answer "${right}" is not among the options`);
  }
  return { question, options, answer, why };
}

/** A straight arrow from a to b with a small head at b. */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts & { head?: number } = {}): Draw {
  const { head = 7, ...rest } = o;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const l: Pt = [b[0] - head * Math.cos(ang - 0.45), b[1] - head * Math.sin(ang - 0.45)];
  const r: Pt = [b[0] - head * Math.cos(ang + 0.45), b[1] - head * Math.sin(ang + 0.45)];
  const opts: Opts = { role: 'ink', stroke: 2.5, ...rest };
  d.line(a, b, opts);
  d.path([l, b, r], { ...opts, at: (opts.at ?? d.t) + (opts.dur ?? 0.5) * 0.8, dur: 0.2 });
  return d;
}

/** A curved arrow along an arc of the ellipse around c (degrees, 0 = right, clockwise). */
export function arcArrow(d: Draw, c: Pt, rx: number, ry: number, a0: number, a1: number, o: Opts = {}): Draw {
  const pts = arc(c, rx, a0, a1, 10, ry);
  const opts: Opts = { role: 'ink', stroke: 2.5, ...o };
  d.path(pts, opts);
  const b = pts[pts.length - 1] ?? c;
  const a = pts[pts.length - 2] ?? c;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 7;
  d.path(
    [
      [b[0] - h * Math.cos(ang - 0.45), b[1] - h * Math.sin(ang - 0.45)],
      b,
      [b[0] - h * Math.cos(ang + 0.45), b[1] - h * Math.sin(ang + 0.45)],
    ],
    { ...opts, at: (opts.at ?? d.t) + (opts.dur ?? 0.5) * 0.8, dur: 0.2 },
  );
  return d;
}

/** A label (default size 14). */
export function label(d: Draw, p: Pt, text: Bi, o: Opts = {}): Draw {
  return d.text(p, text, { size: 14, ...o });
}

/** A rounded-corner-free box with a label inside (a heading card or a sorting bin). */
export function card(d: Draw, x: number, y: number, w: number, h: number, o: Opts = {}): Draw {
  return d.rect([x, y], [x + w, y + h], { role: 'grid', stroke: 2, dur: 0.4, ...o });
}

/** A tick (right) or a cross (wrong) mark centred at p: the shape says it, not only the colour. */
export function mark(d: Draw, p: Pt, ok: boolean, o: Opts = {}): Draw {
  const [x, y] = p;
  if (ok) {
    return d.path([[x - 8, y], [x - 2, y + 7], [x + 9, y - 8]], { role: 'primary', stroke: 3.5, dur: 0.3, ...o });
  }
  d.line([x - 7, y - 7], [x + 7, y + 7], { role: 'accent', stroke: 3.5, dur: 0.2, ...o });
  return d.line([x + 7, y - 7], [x - 7, y + 7], { role: 'accent', stroke: 3.5, dur: 0.2, ...o, at: (o.at ?? d.t) + 0.15 });
}

/** A filled star dot of radius r (the night sky). */
export function starDot(d: Draw, p: Pt, r: number, o: Opts = {}): Draw {
  return d.circle(p, r, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, dur: 0.2, ...o });
}

/** A flower pot (trapezium) standing on y = base, with a soil line. Returns the soil-top y. */
export function flowerPot(d: Draw, cx: number, base: number, w = 44, h = 36, o: Opts = {}): number {
  const top = base - h;
  d.poly([[cx - w / 2, top], [cx + w / 2, top], [cx + w / 2 - 7, base], [cx - w / 2 + 7, base]], { role: 'ink', stroke: 2.5, ...o });
  const soil = top + 7;
  d.line([cx - w / 2 + 2, soil], [cx + w / 2 - 2, soil], { role: 'grid', stroke: 2, ...o });
  return soil;
}

/** A small sprout: a stem from (x, y) up by h, with two seed leaves. */
export function sprout(d: Draw, x: number, y: number, h: number, o: Opts = {}): Draw {
  d.path([[x, y], [x, y - h]], { role: 'primary', stroke: 2.5, ...o });
  const t = y - h;
  d.poly([[x, t], [x - 9, t - 6], [x - 13, t + 1], [x - 4, t + 2]], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.35, ...o });
  d.poly([[x, t], [x + 9, t - 6], [x + 13, t + 1], [x + 4, t + 2]], { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.35, ...o });
  return d;
}

/** A plant on (x, y) of height h with `pairs` pairs of leaves (a bigger sprout). */
export function leafyPlant(d: Draw, x: number, y: number, h: number, pairs: number, o: Opts = {}): Draw {
  d.path([[x, y], [x, y - h]], { role: 'primary', stroke: 3, ...o });
  for (let i = 0; i < pairs; i++) {
    const ly = y - h * (0.35 + (0.6 * i) / Math.max(1, pairs));
    const s = 1 - i * 0.12;
    [-1, 1].forEach(side => {
      d.poly(
        [[x, ly], [x + side * 10 * s, ly - 8 * s], [x + side * 20 * s, ly - 4 * s], [x + side * 10 * s, ly + 1]],
        { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.3, ...o },
      );
    });
  }
  return d;
}

/** A sun-ray burst from a corner: short dashed lines pointing from `from` toward `to`. */
export function rays(d: Draw, from: Pt, to: Pt, n = 3, o: Opts = {}): Draw {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  for (let i = 0; i < n; i++) {
    const k = (i - (n - 1) / 2) * 12;
    arrow(d, [from[0] + nx * k, from[1] + ny * k], [to[0] + nx * k, to[1] + ny * k], { role: 'accent', stroke: 2, dash: true, head: 6, ...o });
  }
  return d;
}

/** Wavy water surface from x0 to x1 at y. */
export function waves(d: Draw, x0: number, x1: number, y: number, o: Opts = {}): Draw {
  const n = Math.max(4, Math.round((x1 - x0) / 8));
  const pts: Pt[] = Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, y + 2 * Math.sin(i * 1.4)] as Pt);
  return d.path(pts, { role: 'primary', stroke: 2.5, ...o });
}

/** A simple car seen from the side, wheels on y = base. */
export const car: Glyph = p => {
  p.line([[-1, 0.3], [-1, -0.05], [-0.55, -0.1], [-0.35, -0.5], [0.35, -0.5], [0.6, -0.1], [1, -0.05], [1, 0.3]], 'ink', 3, true);
  p.line([[-0.25, -0.42], [-0.25, -0.12]], 'ink', 2);
  p.ring([-0.55, 0.35], 0.22, 'ink', 3);
  p.ring([0.55, 0.35], 0.22, 'ink', 3);
};

/** A cup with steam (a hot cup of tea). */
export const hotCup: Glyph = p => {
  p.line([[-0.6, -0.2], [-0.5, 0.8], [0.5, 0.8], [0.6, -0.2]], 'ink', 3, true);
  p.line(arc([0.75, 0.25], 0.25, -90, 90, 8), 'ink', 2.5);
  [-0.25, 0.15].forEach(x => p.line([[x, -0.35], [x + 0.12, -0.6], [x - 0.05, -0.8], [x + 0.08, -1]], 'accent', 2));
};

/** A simple house with a sloping roof (for rainwater and the city). */
export const box: Glyph = p => p.line([[-1, -1], [1, -1], [1, 1], [-1, 1]], 'ink', 3, true);

/** Fills a ring of `n` points around c (for stage positions on a cycle). */
export function ringPoints(c: Pt, rx: number, ry: number, n: number, startDeg = -90): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const a = ((startDeg + (360 * i) / n) * Math.PI) / 180;
    return [c[0] + rx * Math.cos(a), c[1] + ry * Math.sin(a)] as Pt;
  });
}

/**
 * A life cycle: stage pictures placed around an ellipse, each with a short label under it, and curved
 * arrows from each stage to the next (the last back to the first). Stages appear one after another.
 */
export function lifeCycle(
  d: Draw,
  stages: ReadonlyArray<{ draw: (d: Draw, at: Pt, t: number) => void; label: Bi }>,
  o: { c?: Pt; rx?: number; ry?: number; start?: number; every?: number; labelDy?: number; size?: number; close?: boolean } = {},
): Draw {
  const { c = [160, 112], rx = 105, ry = 72, start = d.t, every = 1.1, labelDy = 24, size = 13, close = true } = o;
  const n = stages.length;
  const pts = ringPoints(c, rx, ry, n);
  stages.forEach((s, i) => {
    const t = start + i * every;
    const at = pts[i] ?? c;
    s.draw(d, at, t);
    d.text([at[0], at[1] + labelDy], s.label, { size, at: t + 0.3 });
    if (i < n - 1 || close) {
      const a0 = -90 + (360 * i) / n + 360 / n / 3.2;
      const a1 = -90 + (360 * (i + 1)) / n - 360 / n / 3.2;
      arcArrow(d, c, rx, ry, a0, a1, { at: t + 0.6, dur: 0.4, role: 'grid', stroke: 2 });
    }
  });
  d.t = start + n * every;
  return d;
}

export type { Role };
