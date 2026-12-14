/**
 * Line-art glyphs for Class 6 Science chapter 3 (Mindful Eating): food, cooking tools, test plates and a
 * truck. Each draws in the -1..1 unit box (y down); place them with `glyph(d, g, { at, size })`.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';

/** A potato: a lumpy oval with two eyes. */
export const potato: Glyph = p => {
  p.line(arc([0, 0], 0.9, 0, 360, 18, 0.6), 'ink', 3, true);
  p.ring([-0.3, -0.1], 0.06, 'ink', 2);
  p.ring([0.3, 0.15], 0.06, 'ink', 2);
};

/** An ear of wheat: a stem with grains on both sides. */
export const wheat: Glyph = p => {
  p.line([[0, 0.95], [0, -0.7]], 'ink', 3);
  [-0.6, -0.3, 0, 0.3].forEach(y => {
    p.line([[0, y + 0.15], [-0.3, y - 0.1], [-0.05, y - 0.05]], 'ink', 2.5, true);
    p.line([[0, y + 0.15], [0.3, y - 0.1], [0.05, y - 0.05]], 'ink', 2.5, true);
  });
  p.line([[0, -0.7], [0, -0.98]], 'ink', 2.5);
};

/** A lemon (or small orange): a round fruit with a nub. */
export const lemon: Glyph = p => {
  p.line(arc([0, 0], 0.8, 0, 360, 18, 0.6), 'ink', 3, true);
  p.line([[0.8, 0], [0.95, -0.05]], 'ink', 3);
  p.line([[-0.8, 0], [-0.95, 0.05]], 'ink', 3);
};

/** A laddoo: a ball with a few dots. */
export const laddoo: Glyph = p => {
  p.ring([0, 0], 0.8, 'ink', 3);
  ([[-0.3, -0.3], [0.25, -0.35], [0, 0.05], [-0.35, 0.3], [0.35, 0.25]] as Array<[number, number]>).forEach(([x, y]) => p.ring([x, y], 0.07, 'ink', 2, true));
};

/** A peanut in its shell. */
export const peanut: Glyph = p => {
  p.line([...arc([-0.35, 0], 0.4, 90, 270, 8, 0.45), ...arc([0.35, 0], 0.4, 270, 450, 8, 0.45)], 'ink', 3, true);
  p.line([[0, -0.4], [0, 0.4]], 'grid', 1.5);
};

/** An egg. */
export const egg: Glyph = p => {
  p.line(arc([0, 0.1], 0.6, 0, 360, 18, 0.8), 'ink', 3, true);
};

/** A grain cluster of a millet: a small round head on a stem. */
export const millet: Glyph = p => {
  p.line([[0, 0.95], [0, 0.1]], 'ink', 3);
  p.line(arc([0, -0.35], 0.4, 0, 360, 16, 0.6), 'ink', 3, true);
  ([[-0.15, -0.5], [0.15, -0.5], [0, -0.3], [-0.15, -0.15], [0.15, -0.15]] as Array<[number, number]>).forEach(([x, y]) => p.ring([x, y], 0.06, 'ink', 2, true));
};

/** A traditional clay stove (chulha) with a pot and flames. */
export const chulha: Glyph = p => {
  p.line([[-0.8, 0.9], [-0.7, 0.2], [0.7, 0.2], [0.8, 0.9]], 'ink', 3, true);
  p.line(arc([0, 0.9], 0.3, 180, 360, 8, 0.4), 'ink', 2.5);
  p.line([[-0.55, 0.2], [-0.6, -0.4], [0.6, -0.4], [0.55, 0.2]], 'ink', 3, true);
  p.line([[-0.2, 0.1], [-0.1, -0.1], [0, 0.1], [0.12, -0.12], [0.2, 0.1]], 'accent', 3);
};

/** A gas stove: a box with a burner and a knob, a pan on top. */
export const gasStove: Glyph = p => {
  p.line([[-0.9, 0.2], [0.9, 0.2], [0.9, 0.8], [-0.9, 0.8]], 'ink', 3, true);
  p.ring([-0.5, 0.5], 0.1, 'ink', 2.5);
  p.ring([0.5, 0.5], 0.1, 'ink', 2.5);
  p.line([[-0.5, 0.2], [-0.5, 0.12], [0.5, 0.12], [0.5, 0.2]], 'ink', 2.5);
  p.line([[-0.5, 0.12], [-0.55, -0.35], [0.55, -0.35], [0.5, 0.12]], 'ink', 3, true);
  p.line([[0.5, -0.25], [0.95, -0.25]], 'ink', 3);
  p.line([[-0.1, 0.1], [0, -0.1], [0.1, 0.1]], 'accent', 2.5);
};

/** A stone grinder (sil-batta): a flat slab and a roller. */
export const silBatta: Glyph = p => {
  p.line([[-0.9, 0.2], [0.9, 0.2], [0.8, 0.6], [-0.8, 0.6]], 'ink', 3, true);
  p.line([[-0.5, -0.05], [0.5, -0.05], [0.5, 0.2], [-0.5, 0.2]], 'ink', 3, true);
  p.line([[-0.6, -0.05], [0.6, -0.05]], 'ink', 2);
};

/** An electric grinder: a jar on a base with a cord. */
export const grinder: Glyph = p => {
  p.line([[-0.8, 0.5], [0.8, 0.5], [0.8, 0.9], [-0.8, 0.9]], 'ink', 3, true);
  p.line([[-0.5, 0.5], [-0.65, -0.7], [0.65, -0.7], [0.5, 0.5]], 'ink', 3, true);
  p.line([[-0.7, -0.7], [0.7, -0.7]], 'ink', 4);
  p.ring([0.5, 0.7], 0.08, 'ink', 2);
  p.line([[0.8, 0.8], [0.95, 0.8]], 'ink', 2.5);
};

/** A flat plate (seen from the side as an oval) used for the food tests; `fill` darkens it. */
export const plateOf =
  (dark: boolean): Glyph =>
  p => {
    p.line(arc([0, 0], 0.95, 0, 360, 20, 0.45), 'ink', 3, true);
    p.line(arc([0, 0], 0.6, 0, 360, 16, 0.28), 'grid', 1.5, true, dark ? 'ink' : undefined);
  };

/** A test tube with liquid up to `level` (0..1); `fill` marks it as coloured (with hatch lines). */
export const tube =
  (level: number, coloured: boolean): Glyph =>
  p => {
    p.line([[-0.3, -0.95], [-0.3, 0.6], ...arc([0, 0.6], 0.3, 180, 0, 8), [0.3, -0.95]], 'ink', 3);
    p.line([[-0.38, -0.95], [0.38, -0.95]], 'ink', 3);
    const top = 0.7 - 1.5 * level;
    p.line([[-0.3, top], [0.3, top]], 'primary', 2);
    if (coloured) {
      [0.1, 0.3, 0.5].forEach(y => p.line([[-0.22, y], [0.22, y - 0.12]], 'primary', 2));
    }
  };

/** A paper with an oily spot (`oily`) or none. */
export const paperSpot =
  (oily: boolean): Glyph =>
  p => {
    p.line([[-0.7, -0.9], [0.7, -0.9], [0.7, 0.9], [-0.7, 0.9]], 'ink', 3, true);
    if (oily) {
      p.line(arc([0, 0], 0.35, 0, 360, 14, 0.3), 'accent', 3, true);
      p.line([[-0.15, 0], [0.15, 0]], 'accent', 2);
    }
  };

/** A food truck (side view). */
export const truck: Glyph = p => {
  p.line([[-0.95, -0.5], [0.2, -0.5], [0.2, 0.4], [-0.95, 0.4]], 'ink', 3, true);
  p.line([[0.2, -0.2], [0.65, -0.2], [0.95, 0.1], [0.95, 0.4], [0.2, 0.4]], 'ink', 3, true);
  p.ring([-0.55, 0.5], 0.17, 'ink', 3);
  p.ring([0.6, 0.5], 0.17, 'ink', 3);
};

/** A person's head and neck from the front; `swollen` adds a swelling at the front of the neck. */
export const neckFront =
  (swollen: boolean): Glyph =>
  p => {
    p.ring([0, -0.45], 0.4, 'ink', 3);
    p.line([[-0.2, -0.08], [-0.2, 0.4], [-0.8, 0.6]], 'ink', 3);
    p.line([[0.2, -0.08], [0.2, 0.4], [0.8, 0.6]], 'ink', 3);
    p.ring([-0.14, -0.5], 0.04, 'ink', 2, true);
    p.ring([0.14, -0.5], 0.04, 'ink', 2, true);
    if (swollen) {
      p.line(arc([0, 0.3], 0.3, 0, 360, 14, 0.22), 'accent', 3.5, true);
    }
  };

/** A polar bear (side view, facing right) with an inner outline under the skin (the layer of fat). */
export const polarBear: Glyph = p => {
  p.line(arc([-0.1, -0.05], 0.7, 0, 360, 22, 0.42), 'ink', 3, true);
  p.line(arc([-0.1, -0.05], 0.5, 0, 360, 18, 0.25), 'accent', 2.5, true);
  ([[-0.55, 0.3, 0.7], [-0.3, 0.38, 0.8], [0.25, 0.38, 0.8], [0.5, 0.3, 0.7]] as Array<[number, number, number]>).forEach(([x, y0, y1]) => p.line([[x - 0.06, y0], [x - 0.06, y1], [x + 0.1, y1], [x + 0.1, y0]], 'ink', 3));
  p.ring([0.78, -0.3], 0.24, 'ink', 3);
  p.line([[0.97, -0.28], [1.1, -0.2], [0.95, -0.15]], 'ink', 3);
  p.ring([0.74, -0.5], 0.07, 'ink', 2.5);
  p.ring([0.83, -0.33], 0.03, 'ink', 2, true);
};
