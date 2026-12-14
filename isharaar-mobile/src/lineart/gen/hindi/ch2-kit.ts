/** Glyphs for Class 6 Hindi chapter 2 (Gol): a hockey stick, a medal and a bamboo gotha. Pure drawing, no randomness. */
import type { Glyph } from '@/lineart/gen/figures';

/** A hockey stick: a long shaft bending at the bottom. */
export const stick: Glyph = p => {
  p.line([[-0.7, -1], [0.1, 0.7], [0.75, 0.85]], 'ink', 3);
};

/** A medal on a ribbon. */
export const medal: Glyph = p => {
  p.line([[-0.5, -1], [0, -0.2]], 'primary', 3);
  p.line([[0.5, -1], [0, -0.2]], 'primary', 3);
  p.ring([0, 0.35], 0.5, 'accent', 3);
  p.text([0, 0.5], '1', 14, 'ink');
};

/** The L-shaped bamboo stick of the Dandi or Gotha game. */
export const gotha: Glyph = p => {
  p.line([[-0.5, -1], [-0.5, 0.8], [0.6, 0.8]], 'primary', 4);
};
