/**
 * Drawings the shared kit lacks, for Class 4 Hindi (Veena) chapters 8 to 13: a Kerala snake boat, a coconut palm,
 * an umbrella, a flower rangoli (पूक्कलम), a tall lamp, a swing, a sheaf of paddy, a papad, a shirt (chapter 8);
 * sweets, a sweet shop, vegetables, grapes and a frying pan (chapter 9); and a king.
 * Pure drawing, no randomness. Glyphs draw in a -1..1 box (y down) and are placed with `glyph(d, g, { at, size })`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, glyph, person, type Glyph } from '@/lineart/gen/figures';
import { crown } from '@/lineart/gen/social/ch7-9-kit';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Chapter 8: Onam.

/** A long Kerala snake boat (चुंडन वल्लम) with a tall curved stern on the right and a row of rowers. */
export const snakeBoat: Glyph = p => {
  p.line([[-1, 0.05], [-0.82, 0.32], [0.55, 0.32], [0.8, 0.05], [0.92, -0.45], [1, -0.78]], 'ink', 3);
  p.line([[-1, 0.05], [0.8, 0.05]], 'ink', 2.5);
  [-0.72, -0.48, -0.24, 0, 0.24, 0.48].forEach(x => {
    p.ring([x, -0.16], 0.07, 'ink', 2);
    p.line([[x, -0.08], [x, 0.05]], 'ink', 2);
    p.line([[x + 0.05, -0.04], [x - 0.14, 0.5]], 'primary', 2);
  });
};

/** A coconut palm standing on its foot: a leaning trunk, drooping fronds and coconuts. */
export const palm: Glyph = p => {
  p.line([[0, 1], [0.08, 0.4], [0.13, -0.1], [0.1, -0.55]], 'ink', 3.5);
  const top: Pt = [0.1, -0.55];
  ([
    [[-0.3, -0.85], [-0.8, -0.4]],
    [[-0.25, -1], [-0.6, -0.95]],
    [[0.15, -1.02], [0.45, -0.98]],
    [[0.5, -0.88], [0.9, -0.45]],
    [[0.45, -0.6], [0.75, -0.15]],
    [[-0.2, -0.62], [-0.55, -0.12]],
  ] as Array<[Pt, Pt]>).forEach(([mid, end]) => p.line([top, mid, end], 'primary', 3));
  p.ring([0.02, -0.45], 0.08, 'ink', 2, true);
  p.ring([0.2, -0.44], 0.08, 'ink', 2, true);
};

/** An open umbrella with a curved handle (Vamana carries one). */
export const umbrella: Glyph = p => {
  p.line([...arc([0, 0], 0.9, 180, 360, 14, 0.55), [-0.9, 0]], 'accent', 3, true);
  p.line([[0, -0.55], [-0.45, 0]], 'accent', 2);
  p.line([[0, -0.55], [0.45, 0]], 'accent', 2);
  p.line([[0, -0.55], [0, 0.85], [0.12, 1], [0.26, 0.88]], 'ink', 3);
};

/**
 * A flower rangoli (पूक्कलम) seen from above, centred on `at`: rings drawn from the middle out, with a ring of
 * petals. Roles alternate so the rings stay apart without depending on colour alone.
 */
export function pookkalam(d: Draw, at: Pt, r: number, o: Opts & { every?: number } = {}): Draw {
  const { every = 0.3, ...rest } = o;
  const start = rest.at ?? d.t;
  d.circle(at, r * 0.18, { ...rest, role: 'accent', fill: 'accent', stroke: 2, at: start });
  d.circle(at, r * 0.4, { ...rest, role: 'primary', stroke: 3, at: start + every });
  Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4).forEach(a =>
    d.circle([at[0] + r * 0.62 * Math.cos(a), at[1] + r * 0.62 * Math.sin(a)], r * 0.16, { ...rest, role: 'accent', stroke: 2.5, fill: 'tint', at: start + 2 * every }),
  );
  d.circle(at, r * 0.84, { ...rest, role: 'primary', stroke: 3, at: start + 3 * every });
  return d.circle(at, r, { ...rest, role: 'ink', stroke: 2, dash: true, at: start + 3 * every });
}

/** A tall brass lamp (दीपदान) standing on its foot, with three flames. */
export const tallLamp: Glyph = p => {
  p.line([[-0.45, 1], [0.45, 1], [0.2, 0.8], [-0.2, 0.8]], 'ink', 3, true);
  p.line([[0, 0.8], [0, -0.3]], 'ink', 4);
  p.line([[-0.6, -0.3], [0.6, -0.3], [0.38, -0.12], [-0.38, -0.12]], 'ink', 3, true);
  [-0.42, 0, 0.42].forEach(x => p.line([[x, -0.32], [x - 0.09, -0.46], [x, -0.68], [x + 0.09, -0.46]], 'accent', 2, true, 'accent'));
};

/** A swing (झूला) hanging from the branch of a tree (trunk on the left, leaves on the branch). */
export const swing: Glyph = p => {
  p.line([[-0.9, 1], [-0.85, -0.85]], 'ink', 5);
  p.line([[-0.85, -0.85], [1, -0.75]], 'ink', 4);
  [-0.5, -0.05, 0.4, 0.85].forEach((x, i) => p.ring([x, -0.92 - (i % 2) * 0.05], 0.14, 'primary', 2.5));
  p.line([[-0.2, -0.82], [-0.05, 0.5]], 'ink', 2);
  p.line([[0.6, -0.78], [0.75, 0.5]], 'ink', 2);
  p.line([[-0.2, 0.5], [0.95, 0.5]], 'ink', 4);
};

/** A sheaf of harvested paddy (धान), tied in the middle, grains at the top. */
export const paddy: Glyph = p => {
  [-3, -2, -1, 0, 1, 2, 3].forEach(i => {
    p.line([[i * 0.06, 1], [i * 0.04, 0.1], [i * 0.2, -0.75]], 'primary', 2);
    p.ring([i * 0.2, -0.82], 0.06, 'accent', 1.5, true);
  });
  p.line([[-0.25, 0.15], [0.25, 0.15]], 'ink', 3.5);
};

/** A round papad with little dots. */
export const papad: Glyph = p => {
  p.ring([0, 0], 0.9, 'accent', 3);
  ([[-0.4, -0.3], [0.3, -0.45], [0.05, 0.1], [0.45, 0.3], [-0.35, 0.45]] as Pt[]).forEach(c => p.ring(c, 0.07, 'accent', 1.5, true));
};

/** A new shirt (kurta), flat. */
export const shirt: Glyph = p => {
  p.line([[-0.45, -0.85], [-0.95, -0.5], [-0.72, -0.18], [-0.48, -0.36], [-0.48, 0.92], [0.48, 0.92], [0.48, -0.36], [0.72, -0.18], [0.95, -0.5], [0.45, -0.85], [0.18, -0.85], [0, -0.6], [-0.18, -0.85]], 'ink', 3, true);
  p.line([[0, -0.6], [0, 0.2]], 'ink', 2);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 9: the sweets' meeting.

/** A jalebi: a spiral of loops. */
export const jalebi: Glyph = p => {
  p.line(Array.from({ length: 41 }, (_, i) => {
    const a = (i / 40) * Math.PI * 5;
    const r = 0.12 + (i / 40) * 0.78;
    return [r * Math.cos(a), r * Math.sin(a) * 0.85] as Pt;
  }), 'accent', 3.5);
};

/** A piece of barfi: a diamond slab with a layer line and a silver leaf mark. */
export const barfi: Glyph = p => {
  p.line([[0, -0.75], [0.95, 0], [0, 0.75], [-0.95, 0]], 'ink', 3, true);
  p.line([[-0.45, -0.38], [0.5, 0.38]], 'ink', 1.5);
  p.ring([0, 0], 0.08, 'accent', 2, true);
};

/** A rasgulla: a soft white ball in a bowl of syrup. */
export const rasgulla: Glyph = p => {
  p.line([[-0.95, -0.05], [0.95, -0.05], [0.6, 0.7], [-0.6, 0.7]], 'ink', 3, true);
  p.ring([0, -0.35], 0.45, 'ink', 2.5);
  p.line([[-0.8, 0.2], [-0.5, 0.15], [-0.2, 0.22], [0.2, 0.15], [0.5, 0.22], [0.8, 0.15]], 'primary', 2);
};

/** A peda: a flat round sweet pressed in the middle. */
export const peda: Glyph = p => {
  p.line(arc([0, 0], 0.85, 0, 360, 18, 0.55), 'ink', 3, true);
  p.line(arc([0, -0.05], 0.3, 0, 360, 12, 0.18), 'accent', 2, true);
};

/** A gulab jamun: a dark ball, shaded. */
export const gulabJamun: Glyph = p => {
  p.ring([0, 0], 0.7, 'ink', 3, true);
  p.ring([-0.25, -0.25], 0.12, 'tint', 2, true);
};

/** A gujhia: a half-moon sweet with a crimped edge. */
export const gujhia: Glyph = p => {
  p.line([...arc([0, 0.35], 0.9, 180, 360, 14, 0.85), [-0.9, 0.35]], 'ink', 3, true);
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(x => p.line([[x, 0.35], [x + 0.12, 0.2]], 'accent', 2));
};

/** A samosa: a fat triangle with a fold line. */
export const samosa: Glyph = p => {
  p.line([[0, -0.85], [0.9, 0.7], [-0.9, 0.7]], 'ink', 3, true);
  p.line([[0, -0.85], [0.1, 0.7]], 'ink', 1.5);
};

/** A sweet shop seen from the front: a counter with trays and a sloping roof. */
export const sweetShop: Glyph = p => {
  p.line([[-1, -0.55], [0, -1], [1, -0.55]], 'ink', 3, true);
  p.line([[-0.9, -0.55], [-0.9, 1], [0.9, 1], [0.9, -0.55]], 'ink', 3);
  p.line([[-0.9, 0.2], [0.9, 0.2]], 'ink', 3);
  [-0.55, 0, 0.55].forEach(x => p.line([[x - 0.22, 0.12], [x + 0.22, 0.12]], 'accent', 3));
};

/** A frying pan (कड़ाही) with two handles. */
export const kadhai: Glyph = p => {
  p.line([[-0.95, -0.2], ...arc([0, -0.2], 0.95, 0, 180, 14, 0.7).reverse().slice(1), [0.95, -0.2]], 'ink', 3, true);
  p.line(arc([-1.05, -0.2], 0.15, 180, 360, 6), 'ink', 2.5);
  p.line(arc([1.05, -0.2], 0.15, 180, 360, 6), 'ink', 2.5);
};

/** A bunch of grapes. */
export const grapes: Glyph = p => {
  p.line([[0, -0.95], [0, -0.65]], 'ink', 2.5);
  ([[-0.3, -0.5], [0.3, -0.5], [0, -0.5], [-0.45, -0.1], [-0.15, -0.1], [0.15, -0.1], [0.45, -0.1], [-0.3, 0.3], [0, 0.3], [0.3, 0.3], [-0.15, 0.65], [0.15, 0.65]] as Pt[]).forEach(c => p.ring(c, 0.17, 'primary', 2));
};

/** A tomato: a round fruit with a star of leaves. */
export const tomato: Glyph = p => {
  p.line(arc([0, 0.1], 0.85, 0, 360, 18, 0.75), 'ink', 3, true);
  p.line([[-0.35, -0.75], [0, -0.55], [0.35, -0.75]], 'primary', 2.5);
  p.line([[0, -0.55], [0, -0.85]], 'primary', 2.5);
};

/** An onion: round with a pointed top and lines. */
export const onion: Glyph = p => {
  p.line([[0, -0.95], ...arc([0, 0.2], 0.75, -60, 240, 18), [0, -0.95]], 'ink', 3, true);
  p.line([[0, -0.6], [0, 0.9]], 'ink', 1.5);
  p.line([[-0.1, 1], [0, 0.95], [0.1, 1]], 'ink', 2);
};

/** A brinjal: a long fruit with a cap. */
export const brinjal: Glyph = p => {
  p.line(arc([0, 0.2], 0.42, 0, 360, 18, 0.78), 'ink', 3, true);
  p.line([[-0.3, -0.5], [0, -0.66], [0.3, -0.5]], 'primary', 2.5);
  p.line([[0, -0.66], [0, -0.95]], 'primary', 2.5);
};

/** A green chilli: a thin curved pod with a stalk. */
export const greenChilli: Glyph = p => {
  p.line([[-0.75, -0.5], [-0.3, 0.1], [0.3, 0.42], [0.95, 0.5], [0.3, 0.62], [-0.4, 0.32], [-0.85, -0.32]], 'primary', 2.5, true);
  p.line([[-0.8, -0.42], [-0.95, -0.85]], 'primary', 2.5);
};

/** A bitter gourd (करेला): long and bumpy. */
export const karela: Glyph = p => {
  p.line([[0, -0.95], [0.3, -0.5], [0.35, 0], [0.25, 0.5], [0, 0.95], [-0.25, 0.5], [-0.35, 0], [-0.3, -0.5], [0, -0.95]], 'primary', 3, true);
  [-0.5, -0.1, 0.3].forEach(y => p.line([[-0.2, y], [0.2, y + 0.1]], 'primary', 1.5));
};

// ---------------------------------------------------------------------------------------------------
// People.

/** A king: an adult with a crown on the head (Mahabali, the king of Vijayanagar, the court's king). */
export function king(d: Draw, at: Pt, o: { facing?: 'left' | 'right'; start?: number; height?: number; pose?: 'stand' | 'point' | 'say' | 'walk' | 'bend' | 'sit' } = {}): void {
  const h = o.height ?? 100;
  const start = o.start ?? d.t;
  person(d, { at, pose: o.pose ?? 'stand', look: 'adult', height: h, facing: o.facing, start });
  if (o.pose !== 'bend' && o.pose !== 'sit') {
    glyph(d, crown, { at: [at[0], at[1] - h * 1.3], size: h * 0.09, start: start + 0.2 });
  }
}
