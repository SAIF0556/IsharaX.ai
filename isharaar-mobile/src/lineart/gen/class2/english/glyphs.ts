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

// Chapter 2: OUT! OUT! and the e words.
const bat: Glyph = p => {
  p.line([[-0.12, -1], [0.12, -1], [0.1, -0.45], [-0.1, -0.45]], 'ink', 3, true);
  p.line([[-0.1, -0.45], [-0.28, -0.3], [-0.28, 0.95], [0.28, 0.95], [0.28, -0.3], [0.1, -0.45]], 'ink', 3, true);
};
const rope: Glyph = p => {
  p.line([[-0.9, -0.6], [-0.9, -0.2]], 'ink', 5);
  p.line([[0.9, -0.6], [0.9, -0.2]], 'ink', 5);
  p.line(arc([0, -0.2], 0.9, 0, 180, 16, 1), 'accent', 2.5);
};
const rag: Glyph = p => {
  p.line([[-0.8, -0.5], [-0.3, -0.7], [0.4, -0.55], [0.85, -0.65], [0.7, 0.1], [0.85, 0.6], [0.1, 0.5], [-0.5, 0.7], [-0.75, 0.2]], 'ink', 3, true);
  p.line([[-0.5, -0.2], [0.4, 0.1]], 'grid', 2);
};
const wool: Glyph = p => {
  p.ring([0, 0], 0.7, 'accent', 3);
  p.line(arc([-0.35, 0.1], 0.55, -60, 60, 8), 'accent', 2);
  p.line(arc([0.0, 0.2], 0.55, -80, 30, 8), 'accent', 2);
  p.line(arc([0.3, -0.3], 0.5, 100, 200, 8), 'accent', 2);
  p.line([[0.6, 0.4], [0.85, 0.75], [0.7, 0.95]], 'accent', 2);
};
const string: Glyph = p => {
  p.line([[-0.9, 0.3], [-0.5, -0.2], [-0.1, 0.25], [0.3, -0.25], [0.7, 0.2], [0.95, -0.1]], 'ink', 2.5);
};
const egg: Glyph = p => p.line(arc([0, 0.15], 0.62, 180, 360, 10, 0.95).concat(arc([0, 0.15], 0.62, 0, 180, 10, 0.75)), 'ink', 3, true);
const engine: Glyph = p => {
  p.line([[-0.95, 0.45], [-0.95, -0.15], [0.2, -0.15], [0.2, -0.6], [0.85, -0.6], [0.85, 0.45]], 'ink', 3, true);
  p.line([[-0.6, -0.15], [-0.6, -0.65], [-0.35, -0.65], [-0.35, -0.15]], 'ink', 3);
  p.line([[0.35, -0.5], [0.7, -0.5], [0.7, -0.2], [0.35, -0.2]], 'ink', 2.5, true);
  [-0.6, -0.05, 0.55].forEach(x => p.ring([x, 0.62], 0.22, 'ink', 3));
};
const pen: Glyph = p => {
  p.line([[-0.9, 0.55], [0.55, -0.45], [0.7, -0.25], [-0.75, 0.75]], 'ink', 3, true);
  p.line([[-0.9, 0.55], [-1, 0.85], [-0.75, 0.75]], 'ink', 2.5);
  p.line([[0.2, -0.35], [0.5, -0.7]], 'ink', 2.5);
};
const kettle: Glyph = p => {
  p.line(arc([0, 0.3], 0.65, 180, 360, 12, 0.7).concat([[0.65, 0.3], [0.55, 0.75], [-0.55, 0.75], [-0.65, 0.3]]), 'ink', 3, true);
  p.line([[0.55, 0.1], [0.95, -0.25]], 'ink', 3);
  p.line(arc([0, -0.3], 0.4, 180, 360, 8, 0.35), 'ink', 3);
};
const well: Glyph = p => {
  p.line(arc([0, 0.15], 0.7, 0, 360, 16, 0.18), 'ink', 3, true);
  p.line([[-0.7, 0.15], [-0.7, 0.85]], 'ink', 3);
  p.line([[0.7, 0.15], [0.7, 0.85]], 'ink', 3);
  p.line(arc([0, 0.85], 0.7, 0, 180, 10, 0.15), 'ink', 3);
  [0.4, 0.65].forEach(y => p.line([[-0.7, y], [0.7, y]], 'grid', 2));
  p.line([[-0.55, 0.1], [-0.55, -0.8]], 'ink', 3);
  p.line([[0.55, 0.1], [0.55, -0.8]], 'ink', 3);
  p.line([[-0.7, -0.8], [0.7, -0.8]], 'ink', 3);
  p.line([[0, -0.8], [0, -0.3]], 'ink', 1.5);
  p.line([[-0.12, -0.3], [0.12, -0.3], [0.09, -0.1], [-0.09, -0.1]], 'ink', 2, true);
};
const lock: Glyph = p => {
  p.line([[-0.55, -0.1], [0.55, -0.1], [0.55, 0.85], [-0.55, 0.85]], 'ink', 3, true, 'accent');
  p.line(arc([0, -0.1], 0.35, 180, 360, 10, 0.55), 'ink', 3);
  p.ring([0, 0.35], 0.09, 'ink', 2, true);
};
const mango: Glyph = p => {
  p.line([[-0.2, -0.6], [0.35, -0.55], [0.7, -0.1], [0.6, 0.45], [0.1, 0.72], [-0.45, 0.5], [-0.62, 0.0], [-0.5, -0.42]], 'accent', 3, true, 'accent');
  p.line([[-0.15, -0.6], [-0.1, -0.82]], 'ink', 2.5);
  p.line([[-0.1, -0.82], [0.3, -0.98], [0.52, -0.82], [0.15, -0.7]], 'primary', 2.5, true);
};
const grapes: Glyph = p => {
  ([[-0.3, -0.35], [0.0, -0.35], [0.3, -0.35], [-0.15, -0.05], [0.15, -0.05], [-0.3, 0.25], [0.0, 0.25], [0.3, 0.25], [-0.15, 0.55], [0.15, 0.55], [0, 0.82]] as const).forEach(c => p.ring([c[0], c[1]], 0.15, 'primary', 2.5));
  p.line([[0, -0.5], [0.05, -0.9]], 'ink', 2.5);
};
const cup: Glyph = p => {
  p.line([[-0.55, -0.3], [0.45, -0.3], [0.35, 0.75], [-0.45, 0.75]], 'ink', 3, true);
  p.line(arc([0.45, 0.15], 0.28, -80, 80, 8), 'ink', 3);
};
const ice: Glyph = p => {
  p.line([[-0.6, -0.2], [0.3, -0.2], [0.3, 0.7], [-0.6, 0.7]], 'ink', 3, true);
  p.line([[-0.6, -0.2], [-0.25, -0.55], [0.65, -0.55], [0.3, -0.2]], 'ink', 3);
  p.line([[0.65, -0.55], [0.65, 0.35], [0.3, 0.7]], 'ink', 3);
  p.line([[-0.4, 0.0], [-0.2, 0.0]], 'primary', 2);
};
const box: Glyph = p => {
  p.line([[-0.85, -0.3], [0.85, -0.3], [0.85, 0.8], [-0.85, 0.8]], 'ink', 3, true);
  p.line([[-0.85, -0.3], [-0.55, -0.6], [1, -0.6], [0.85, -0.3]], 'ink', 2.5);
  p.line([[1, -0.6], [1, 0.5], [0.85, 0.8]], 'ink', 2.5);
};

/** Glyphs of this unit by name. */
export const G = { axe, rat, pan, cap, helmet, tricycle, wheelchair, pump, bat, rope, rag, wool, string, egg, engine, pen, kettle, well, lock, mango, grapes, cup, ice, box } satisfies Record<string, Glyph>;
export type GName = keyof typeof G;

/** Glyphs that stand on `at` (feet or wheels on the ground). */
export const STANDING = new Set<GName>(['rat', 'tricycle', 'wheelchair', 'well', 'engine']);
