/**
 * Glyphs for the Class 2 English (Mridang) words that the shared kit cannot draw: things from the poems and stories
 * and the words of the "Read the words below each picture" pages. Each draws in the unit box (-1..1, y down);
 * draw them with `pic(d, word, ...)` from `./kit`.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';

const axe: Glyph = p => {
  p.line([[-0.45, 0.95], [0.35, -0.6]], 'ink', 4);
  p.line([[0.15, -0.75], [0.75, -0.45], [0.55, -0.05], [0.35, -0.3]], 'ink', 3, true);
};
const rat: Glyph = p => {
  p.line(arc([-0.1, 0.55], 0.5, 0, 360, 14, 0.3), 'ink', 3, true);
  p.line([[0.3, 0.38], [0.85, 0.66], [0.32, 0.78]], 'ink', 3, true);
  p.ring([0.32, 0.3], 0.13, 'ink', 2.5);
  p.ring([0.55, 0.56], 0.04, 'ink', 1.5, true);
  p.line([[-0.6, 0.6], [-0.82, 0.45], [-0.95, 0.2], [-0.82, 0.02]], 'ink', 2.5);
  p.line([[-0.3, 0.82], [-0.3, 1]], 'ink', 2.5);
  p.line([[0.15, 0.82], [0.15, 1]], 'ink', 2.5);
};
const pan: Glyph = p => {
  p.line([[-0.95, -0.05], [0.35, -0.05], [0.25, 0.4], [-0.85, 0.4]], 'ink', 3, true);
  p.line([[0.3, 0.05], [1, -0.2]], 'ink', 4);
};
const cap: Glyph = p => {
  p.line(arc([0, 0.25], 0.62, 180, 360, 12, 0.6), 'accent', 3, true, 'accent');
  p.line([[0.5, 0.25], [1, 0.35], [0.95, 0.45], [0.4, 0.38]], 'accent', 3, true);
  p.ring([0, -0.36], 0.07, 'ink', 2);
};
const helmet: Glyph = p => {
  p.line([...arc([0, 0.4], 0.95, 180, 360, 14, 1), [0.95, 0.4], [-0.95, 0.4]], 'ink', 3, true, 'accent');
  p.line([[-0.55, -0.25], [0.55, -0.25]], 'ink', 2);
  p.line([[-0.2, -0.55], [-0.2, -0.25]], 'ink', 2);
  p.line([[0.2, -0.55], [0.2, -0.25]], 'ink', 2);
  p.line([[1.05, 0.4], [0.95, 0.4]], 'ink', 3);
};
const tricycle: Glyph = p => {
  p.ring([-0.8, 0.72], 0.26, 'ink', 3);
  p.ring([-0.3, 0.72], 0.26, 'ink', 3);
  p.ring([0.52, 0.52], 0.46, 'ink', 3);
  p.line([[-0.8, 0.72], [-0.3, 0.72]], 'ink', 3);
  p.line([[-0.55, 0.72], [-0.15, 0.05], [0.38, -0.45], [0.52, 0.52]], 'accent', 3.5);
  p.line([[0.25, -0.55], [0.6, -0.62]], 'ink', 4);
  p.line([[-0.38, 0.0], [0.05, 0.0]], 'ink', 5);
};
const wheelchair: Glyph = p => {
  p.ring([-0.1, 0.35], 0.6, 'ink', 3.5);
  p.ring([-0.1, 0.35], 0.08, 'ink', 2, true);
  p.ring([0.75, 0.82], 0.16, 'ink', 3);
  p.line([[-0.45, -0.85], [-0.35, -0.05], [0.55, -0.05], [0.75, 0.66]], 'ink', 3.5);
  p.line([[-0.35, -0.05], [-0.45, -0.85], [-0.7, -0.85]], 'ink', 3.5);
  p.line([[-0.35, -0.45], [0.35, -0.45]], 'grid', 2.5);
};
const pump: Glyph = p => {
  p.line([[-0.25, -0.5], [0.25, -0.5], [0.25, 0.85], [-0.25, 0.85]], 'ink', 3, true);
  p.line([[0, -0.5], [0, -0.85]], 'ink', 3);
  p.line([[-0.45, -0.85], [0.45, -0.85]], 'ink', 4);
  p.line([[-0.5, 0.85], [0.5, 0.85]], 'ink', 4);
  p.line([[0.25, 0.6], [0.7, 0.6], [0.9, 0.2]], 'grid', 2.5);
};

/** Glyphs of this unit by name. */
export const G = { axe, rat, pan, cap, helmet, tricycle, wheelchair, pump } satisfies Record<string, Glyph>;
export type GName = keyof typeof G;

/** Glyphs that stand on `at` (feet or wheels on the ground). */
export const STANDING = new Set<GName>(['rat', 'tricycle', 'wheelchair']);
