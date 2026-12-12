/**
 * Small drawing helpers for the Class 6 English (Poorvi) picture lessons and quiz pictures of units 1 to 3:
 * word boxes, speech bubbles, arrows, a fox and a coin. Pure geometry on top of `Draw` and `lineart/gen/figures.ts`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Bi, Pt } from '@/lineart/scene';

export const cap = (en: string, hi: string): Bi => ({ en, hi });

const txt = (t: string | Bi): string => (typeof t === 'string' ? t : t.en);

/** A box with a centred word; width follows the text. Returns the box width. */
export function box(d: Draw, c: Pt, text: string | Bi, o: Opts & { w?: number; h?: number } = {}): number {
  const size = o.size ?? 14;
  const w = o.w ?? Math.max(44, txt(text).length * size * 0.6 + 16);
  const h = o.h ?? size + 14;
  const at = o.at ?? d.t;
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { role: o.role ?? 'ink', stroke: o.stroke ?? 2.5, at, dur: 0.4, hideAt: o.hideAt, dash: o.dash, move: o.move });
  d.text([c[0], c[1] + size * 0.35], text, { size, at: at + 0.2, role: o.role === 'accent' ? 'ink' : 'ink', hideAt: o.hideAt, move: o.move });
  return w;
}

/** A speech bubble with its tail pointing down-left to `tail`. */
export function bubble(d: Draw, c: Pt, text: string | Bi, tail: Pt, o: Opts & { w?: number; h?: number } = {}): void {
  const size = o.size ?? 14;
  const w = o.w ?? Math.max(50, txt(text).length * size * 0.6 + 18);
  const h = o.h ?? size + 16;
  const at = o.at ?? d.t;
  const x0 = c[0] - w / 2;
  const y1 = c[1] + h / 2;
  d.poly(
    [
      [x0, c[1] - h / 2],
      [x0 + w, c[1] - h / 2],
      [x0 + w, y1],
      [Math.min(x0 + w - 8, Math.max(x0 + 24, tail[0]) + 14), y1],
      tail,
      [Math.max(x0 + 8, Math.min(x0 + w - 30, tail[0])), y1],
      [x0, y1],
    ],
    { role: o.role ?? 'ink', stroke: 2.5, at, dur: 0.5, hideAt: o.hideAt },
  );
  d.text([c[0], c[1] + size * 0.35], text, { size, at: at + 0.3, hideAt: o.hideAt });
}

/** An arrow from a to b (a line with a small head). */
export function arrow(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const h = 8;
  const at = o.at ?? d.t;
  d.line(a, b, { role: o.role ?? 'accent', stroke: o.stroke ?? 3, at, dur: 0.5, hideAt: o.hideAt, dash: o.dash });
  d.path(
    [
      [b[0] - h * Math.cos(ang - 0.5), b[1] - h * Math.sin(ang - 0.5)],
      b,
      [b[0] - h * Math.cos(ang + 0.5), b[1] - h * Math.sin(ang + 0.5)],
    ],
    { role: o.role ?? 'accent', stroke: o.stroke ?? 3, at: at + 0.4, dur: 0.2, hideAt: o.hideAt },
  );
}

/** A tick mark and a cross (colour is never the only signal: the shapes differ). */
export function tick(d: Draw, c: Pt, at: number, s = 9): void {
  d.path([[c[0] - s, c[1]], [c[0] - s / 3, c[1] + s * 0.7], [c[0] + s, c[1] - s * 0.8]], { role: 'primary', stroke: 4, at, dur: 0.3 });
}
export function cross(d: Draw, c: Pt, at: number, s = 8): void {
  d.line([c[0] - s, c[1] - s], [c[0] + s, c[1] + s], { role: 'accent', stroke: 4, at, dur: 0.2 });
  d.line([c[0] - s, c[1] + s], [c[0] + s, c[1] - s], { role: 'accent', stroke: 4, at: at + 0.15, dur: 0.2 });
}

/** A fox (side view, faces right), in the unit box. */
export const fox: Glyph = p => {
  p.line(arc([-0.15, 0.3], 0.55, 0, 360, 14, 0.3), 'ink', 3, true);
  p.line([[0.3, 0.1], [0.38, -0.55], [0.6, -0.2], [0.98, 0.15], [0.55, 0.3]], 'ink', 3, true);
  p.ring([0.55, -0.02], 0.06, 'ink', 1.5, true);
  p.line([[-0.65, 0.25], [-1, -0.2], [-0.98, 0.45], [-0.65, 0.4]], 'ink', 3, true);
  p.line([[-0.3, 0.6], [-0.3, 1]], 'ink', 3);
  p.line([[0.1, 0.6], [0.1, 1]], 'ink', 3);
};

/** A gold coin with a mark inside. */
export const coin: Glyph = p => {
  p.ring([0, 0], 0.9, 'accent', 3.5);
  p.ring([0, 0], 0.6, 'accent', 2);
  p.text([0, 0.2], '$', 12, 'ink');
};

/** Three small sound lines beside a mouth or a beak at `c`, drawn one after another. */
export function sound(d: Draw, c: Pt, at: number, dir: 1 | -1 = 1): void {
  [-6, 0, 6].forEach((dy, i) => d.line([c[0] + dir * 8, c[1] + dy * 1.4], [c[0] + dir * (16 + (i === 1 ? 4 : 0)), c[1] + dy * 2.2], { role: 'accent', stroke: 2.5, at: at + i * 0.15, dur: 0.2 }));
}

/** A tree with one long limb to the right (a trunk, a limb and a few leaves); returns the limb's top at (x + 80, 100). */
export function limbTree(d: Draw, x: number, at = 0): void {
  d.line([x, 196], [x, 70], { stroke: 5, at, dur: 0.6 });
  d.line([x + 10, 196], [x + 10, 100], { stroke: 5, at, dur: 0.6 });
  d.line([x + 10, 100], [x + 100, 100], { stroke: 5, at: at + 0.3, dur: 0.5 });
  ([[x - 14, 60, 18], [x + 18, 52, 20], [x + 50, 64, 14]] as Array<[number, number, number]>).forEach(([cx, cy, r], i) => d.circle([cx, cy], r, { role: 'primary', stroke: 3, at: at + 0.5 + i * 0.1, dur: 0.4 }));
}
