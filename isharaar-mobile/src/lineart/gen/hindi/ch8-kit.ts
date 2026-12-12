/**
 * Drawing helpers for the Class 6 Hindi picture lessons of chapters 8, 9 and 10 (Sattriya and Bihu,
 * Maiya main nahin makhan khayo, Pariksha): a bilingual label, a card, an arrow, a speech bubble and a few
 * glyphs (plane, bullock cart, hockey stick, chheeka). Pure geometry on top of `Draw`, no randomness.
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Glyph } from '@/lineart/gen/figures';
import type { Bi, Pt } from '@/lineart/scene';

export const b = (en: string, hi: string): Bi => ({ en, hi });

/** A centred label (size 14 by default). */
export function lab(d: Draw, at: Pt, text: Bi, o: Opts = {}): Draw {
  return d.text(at, text, { size: 14, ...o });
}

/** A rectangle card centred on `at`, `w` by `h`, with a label inside. */
export function card(d: Draw, at: Pt, w: number, h: number, text: Bi, o: Opts = {}): Draw {
  const { size, ...rest } = o;
  d.rect([at[0] - w / 2, at[1] - h / 2], [at[0] + w / 2, at[1] + h / 2], { role: 'tint', ...rest });
  return d.text([at[0], at[1] + (size ?? 14) * 0.35], text, { size: size ?? 14, ...rest, role: 'ink' });
}

/** A line with an arrow head at `to`. */
export function arrow(d: Draw, from: Pt, to: Pt, o: Opts = {}): Draw {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const h = 8;
  d.line(from, to, o);
  d.line(to, [to[0] - h * Math.cos(a - 0.5), to[1] - h * Math.sin(a - 0.5)], o);
  d.line(to, [to[0] - h * Math.cos(a + 0.5), to[1] - h * Math.sin(a + 0.5)], o);
  return d;
}

/** A speech bubble: a box centred on `at` with words inside and a tail pointing to `tail`. */
export function bubble(d: Draw, at: Pt, w: number, h: number, text: Bi, tail: Pt, o: Opts = {}): Draw {
  const x0 = at[0] - w / 2;
  const x1 = at[0] + w / 2;
  const y0 = at[1] - h / 2;
  const y1 = at[1] + h / 2;
  const tx = Math.min(Math.max(tail[0], x0 + 10), x1 - 10);
  d.poly([[x0, y0], [x1, y0], [x1, y1], [tx + 6, y1], tail, [tx - 6, y1], [x0, y1]], { role: 'accent', ...o });
  d.text([at[0], at[1] + 5], text, { size: 14, ...o, role: 'ink' });
  return d;
}

/** An aeroplane seen from the side, in the unit box. */
export const plane: Glyph = p => {
  p.line([[-1, 0], [-0.6, -0.25], [0.6, -0.25], [1, 0], [0.6, 0.2], [-0.8, 0.2], [-1, 0]], 'ink', 2, true);
  p.line([[-0.1, -0.25], [-0.5, -0.8], [-0.3, -0.8], [0.3, -0.25]], 'ink', 2);
  p.line([[-0.1, 0.2], [-0.5, 0.7], [-0.3, 0.7], [0.3, 0.2]], 'ink', 2);
  p.line([[-0.9, -0.05], [-0.9, -0.5], [-0.75, -0.25]], 'ink', 2);
};

/** A cart on two wheels with a pole, in the unit box. */
export const cart: Glyph = p => {
  p.line([[-0.8, -0.3], [0.8, -0.3], [0.65, 0.3], [-0.65, 0.3]], 'ink', 2, true);
  p.ring([-0.35, 0.55], 0.35, 'ink', 2);
  p.ring([0.35, 0.55], 0.35, 'ink', 2);
  p.line([[0.8, -0.1], [1.3, 0.25]], 'ink', 2);
};

/** A hockey stick in the unit box. */
export const stick: Glyph = p => {
  p.line([[-0.6, -1], [0.2, 0.7], [0.7, 0.8]], 'ink', 3);
};

/** A hanging rope net (chheeka) holding a pot, in the unit box. */
export const chheeka: Glyph = p => {
  p.line([[0, -1], [-0.55, -0.1]], 'ink', 2);
  p.line([[0, -1], [0.55, -0.1]], 'ink', 2);
  p.line([[0, -1], [0, -0.1]], 'ink', 2);
  p.line([[-0.6, -0.1], [-0.65, 0.4], [-0.4, 0.85], [0.4, 0.85], [0.65, 0.4], [0.6, -0.1]], 'ink', 2);
  p.line([[-0.35, -0.1], [0.35, -0.1], [0.45, 0.35], [0.25, 0.7], [-0.25, 0.7], [-0.45, 0.35]], 'primary', 2, true);
  p.line([[-0.55, 0.3], [0.55, 0.3]], 'ink', 1.5);
};

/** A small pot (matka) for butter, in the unit box. */
export const matka: Glyph = p => {
  p.line([[-0.35, -0.8], [0.35, -0.8], [0.3, -0.55], [0.85, 0], [0.7, 0.6], [0.3, 0.95], [-0.3, 0.95], [-0.7, 0.6], [-0.85, 0], [-0.3, -0.55]], 'ink', 2, true);
  p.line([[-0.5, -0.1], [0.5, -0.1]], 'primary', 2);
};

/** A drum with two sticks (dhol), in the unit box. */
export const dhol: Glyph = p => {
  p.line([[-0.9, -0.5], [0.9, -0.5], [0.9, 0.5], [-0.9, 0.5]], 'ink', 2, true);
  p.line([[-0.9, -0.5], [-0.5, 0], [-0.9, 0.5]], 'primary', 1.5);
  p.line([[0.9, -0.5], [0.5, 0], [0.9, 0.5]], 'primary', 1.5);
  p.line([[-0.5, 0], [0.5, 0]], 'primary', 1.5);
};

/** A folded letter (envelope), in the unit box. */
export const letter: Glyph = p => {
  p.line([[-1, -0.6], [1, -0.6], [1, 0.6], [-1, 0.6]], 'ink', 2, true);
  p.line([[-1, -0.6], [0, 0.15], [1, -0.6]], 'ink', 2);
};
