/**
 * More glyphs for the Class 1 English pictures (fruits, vegetables, flowers and the market), drawn in the unit
 * box like every other glyph. The kit (`kit.ts`) adds them to its glyph map, so `pic(d, 'potato', ...)` works.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

const potato: Glyph = p => {
  p.line([[-0.8, 0.05], [-0.6, -0.4], [-0.1, -0.5], [0.45, -0.42], [0.85, -0.1], [0.78, 0.35], [0.3, 0.5], [-0.35, 0.48], [-0.75, 0.32]], 'accent', 3, true, 'accent');
  ([[-0.4, -0.1], [0.1, 0.15], [0.45, -0.15]] as Pt[]).forEach(c => p.ring(c, 0.04, 'ink', 1.5, true));
};
const onion: Glyph = p => {
  p.line([[0, -0.6], [0.45, -0.1], [0.6, 0.35], [0.3, 0.75], [-0.3, 0.75], [-0.6, 0.35], [-0.45, -0.1]], 'accent', 3, true, 'tint');
  p.line([[0, -0.6], [0, -0.95]], 'primary', 3);
  p.line([[0, 0.75], [-0.12, 0.92]], 'ink', 1.5);
  p.line([[0, 0.75], [0.12, 0.92]], 'ink', 1.5);
  p.line([[-0.15, -0.35], [-0.3, 0.3], [-0.15, 0.7]], 'accent', 1.5);
  p.line([[0.15, -0.35], [0.3, 0.3], [0.15, 0.7]], 'accent', 1.5);
};
const cabbage: Glyph = p => {
  p.line(arc([0, 0.05], 0.8, 0, 360, 18), 'primary', 3, true, 'primary');
  p.line(arc([0.05, 0.1], 0.45, 160, 380, 10), 'primary', 2);
  p.line([[-0.6, -0.35], [0, 0.1], [0.55, -0.45]], 'primary', 2);
  p.line([[0, 0.1], [0, 0.8]], 'primary', 2);
};
const peas: Glyph = p => {
  p.line([[-0.95, 0], [-0.6, -0.3], [0, -0.38], [0.6, -0.3], [0.95, 0], [0.6, 0.28], [0, 0.36], [-0.6, 0.28]], 'primary', 3, true, 'primary');
  [-0.5, -0.17, 0.17, 0.5].forEach(x => p.ring([x, 0], 0.14, 'primary', 2, true));
  p.line([[-0.95, 0], [-1, -0.3]], 'primary', 2.5);
};
const brinjal: Glyph = p => {
  p.line([[-0.25, -0.5], [0.25, -0.5], [0.45, 0.1], [0.42, 0.65], [0.1, 0.95], [-0.2, 0.9], [-0.42, 0.55], [-0.45, 0]], 'ink', 3, true, 'ink');
  p.line([[-0.35, -0.45], [-0.15, -0.65], [0, -0.55], [0.15, -0.65], [0.35, -0.45], [0, -0.38]], 'primary', 2.5, true, 'primary');
  p.line([[0, -0.6], [0.08, -0.95]], 'primary', 3);
};
const cauliflower: Glyph = p => {
  p.line([[-0.9, 0], [-0.4, 0.9], [0.4, 0.9], [0.9, 0]], 'primary', 3, true, 'primary');
  ([[-0.45, -0.1], [0, -0.3], [0.45, -0.1], [-0.25, 0.2], [0.25, 0.2], [0, -0.02]] as Pt[]).forEach(c => p.ring(c, 0.3, 'ink', 2.5));
};
const radish: Glyph = p => {
  p.line([[-0.3, -0.35], [0.3, -0.35], [0.22, 0.25], [0.05, 0.8], [0, 1], [-0.05, 0.8], [-0.22, 0.25]], 'ink', 3, true, 'tint');
  p.line([[0, -0.35], [-0.4, -0.95], [-0.1, -0.6]], 'primary', 3);
  p.line([[0, -0.35], [0.05, -1]], 'primary', 3);
  p.line([[0, -0.35], [0.45, -0.9], [0.15, -0.6]], 'primary', 3);
};
const guava: Glyph = p => {
  p.line(arc([0, 0.1], 0.72, 0, 360, 18, 0.8), 'primary', 3, true, 'primary');
  p.line([[-0.12, 0.9], [0, 0.78], [0.12, 0.9]], 'ink', 2);
  p.line([[0, -0.7], [0.08, -0.95]], 'ink', 3);
  p.line([[0.08, -0.85], [0.5, -0.95], [0.3, -0.75]], 'primary', 2.5, true, 'primary');
};
const pineapple: Glyph = p => {
  p.line(arc([0, 0.38], 0.5, 0, 360, 16, 0.6), 'accent', 3, true, 'accent');
  [-0.25, 0.05, 0.35].forEach(x => p.line([[x - 0.3, 0], [x + 0.2, 0.9]], 'ink', 1.5));
  [-0.35, -0.05, 0.25].forEach(x => p.line([[x + 0.3, 0], [x - 0.2, 0.9]], 'ink', 1.5));
  p.line([[0, -0.2], [-0.4, -0.75], [-0.12, -0.4], [0, -0.95], [0.12, -0.4], [0.4, -0.75]], 'primary', 3, true, 'primary');
};
const watermelon: Glyph = p => {
  p.line(arc([0, 0.15], 0.95, 0, 360, 22, 0.65), 'primary', 3, true, 'primary');
  [-0.5, 0, 0.5].forEach(x => p.line([[x * 0.75, -0.45], [x, 0.15], [x * 0.75, 0.75]], 'primary', 2));
  p.line([[0.9, 0], [1, -0.2]], 'primary', 2.5);
};
const pumpkin: Glyph = p => {
  p.line(arc([0, 0.25], 0.95, 0, 360, 22, 0.65), 'accent', 3, true, 'accent');
  [-0.45, 0, 0.45].forEach(x => p.line([[x * 0.7, -0.35], [x, 0.25], [x * 0.7, 0.85]], 'accent', 2));
  p.line([[0, -0.38], [0.1, -0.75]], 'primary', 3.5);
};
const grapes: Glyph = p => {
  ([[-0.36, -0.3], [0, -0.3], [0.36, -0.3], [-0.18, 0.02], [0.18, 0.02], [0, 0.34], [-0.36, 0.34], [0.36, 0.34], [0, 0.66]] as Pt[]).forEach(c => p.ring(c, 0.18, 'primary', 2.5, true));
  p.line([[0, -0.48], [0.05, -0.9]], 'ink', 3);
  p.line([[0.05, -0.75], [0.45, -0.9], [0.3, -0.65]], 'primary', 2.5, true, 'primary');
};
/** A squirrel, side-on, feet at y = 1. */
const squirrel: Glyph = p => {
  p.line([[-0.25, 0.85], [-0.75, 0.6], [-0.95, 0.0], [-0.7, -0.55], [-0.3, -0.6], [-0.45, -0.25], [-0.55, 0.2], [-0.3, 0.6]], 'accent', 3, true, 'accent');
  p.line(arc([0.05, 0.5], 0.38, 0, 360, 14, 0.42), 'accent', 3, true, 'tint');
  p.line(arc([0.42, -0.02], 0.22, 0, 360, 12), 'accent', 3, true, 'tint');
  p.line([[0.36, -0.22], [0.4, -0.42], [0.5, -0.22]], 'accent', 2.5);
  p.ring([0.5, -0.06], 0.035, 'ink', 1.5, true);
  p.line([[0.25, 0.4], [0.45, 0.25]], 'accent', 2.5);
  p.line([[-0.05, 0.88], [-0.1, 1]], 'accent', 2.5);
  p.line([[0.25, 0.85], [0.3, 1]], 'accent', 2.5);
};
const marigold: Glyph = p => {
  arc([0, -0.15], 0.48, 0, 360, 10).slice(0, 10).forEach(c => p.ring(c, 0.24, 'accent', 2, true));
  p.ring([0, -0.15], 0.28, 'accent', 2.5, true);
  p.line([[0, 0.3], [0, 1]], 'primary', 3);
  p.line([[0, 0.7], [0.4, 0.5], [0.15, 0.75]], 'primary', 2.5, true, 'primary');
};
/** Small white jasmine flowers on a string. */
const jasmine: Glyph = p => {
  p.line(arc([0, -0.3], 0.95, 20, 160, 10, 0.9), 'primary', 2);
  arc([0, -0.3], 0.95, 30, 150, 4).forEach(c => {
    arc(c, 0.16, -90, 270, 5).slice(0, 5).forEach(q => p.ring(q, 0.1, 'ink', 1.5));
    p.ring(c, 0.05, 'accent', 1.5, true);
  });
};
/** A market stall: a striped roof on poles over a table of fruit. Stands on y = 1. */
const stall: Glyph = p => {
  p.line([[-0.95, -0.55], [-0.8, -0.95], [0.8, -0.95], [0.95, -0.55]], 'accent', 3, true, 'tint');
  [-0.48, 0, 0.48].forEach(x => p.line([[x - 0.08, -0.95], [x - 0.1, -0.55]], 'accent', 2));
  p.line([[-0.85, -0.55], [-0.85, 1]], 'ink', 3);
  p.line([[0.85, -0.55], [0.85, 1]], 'ink', 3);
  p.line([[-0.95, 0.35], [0.95, 0.35], [0.95, 0.55], [-0.95, 0.55]], 'ink', 3, true, 'tint');
  ([[-0.55, 0.2], [-0.3, 0.2], [0.05, 0.2], [0.3, 0.2], [0.6, 0.2]] as Pt[]).forEach((c, i) => p.ring(c, 0.13, i % 2 ? 'primary' : 'accent', 2, true));
};

/** A flat round roti (or paratha, with `lines`), seen from above. */
const flatbread =
  (lines: boolean): Glyph =>
  p => {
    p.line(arc([0, 0], 0.85, 0, 360, 20, 0.6), 'accent', 3, true, 'tint');
    ([[-0.35, -0.15], [0.2, 0.2], [0.4, -0.2], [-0.1, 0.3]] as Pt[]).forEach(c => p.ring(c, 0.05, 'accent', 1.5, true));
    if (lines) {
      p.line(arc([0, 0], 0.55, 0, 360, 16, 0.38), 'accent', 1.5, true);
      p.line(arc([0, 0], 0.28, 0, 360, 12, 0.2), 'accent', 1.5, true);
    }
  };
const roti = flatbread(false);
const paratha = flatbread(true);
const poori: Glyph = p => {
  p.line([...arc([0, 0.3], 0.85, 180, 360, 14, 0.75), [0.85, 0.3], [-0.85, 0.3]], 'accent', 3, true, 'accent');
  p.line(arc([0, 0.3], 0.85, 0, 180, 10, 0.2), 'accent', 2.5);
};
const idli: Glyph = p => {
  ([[-0.42, 0.25], [0.42, 0.25], [0, -0.2]] as Pt[]).forEach(([x, y]) => {
    p.line(arc([x, y], 0.42, 0, 360, 14, 0.24), 'ink', 2.5, true, 'tint');
    p.line(arc([x, y - 0.05], 0.42, 180, 360, 8, 0.2), 'ink', 1.5);
  });
};
const chilla: Glyph = p => {
  p.line([[-0.95, 0.2], [-0.4, -0.15], [0.5, -0.2], [0.95, 0.15], [0.4, 0.4], [-0.5, 0.4]], 'accent', 3, true, 'accent');
  ([[-0.3, 0.1], [0.1, 0.05], [0.45, 0.12]] as Pt[]).forEach(c => p.ring(c, 0.05, 'primary', 1.5, true));
};
const lunchbox: Glyph = p => {
  p.line([[-0.9, -0.2], [0.9, -0.2], [0.9, 0.7], [-0.9, 0.7]], 'ink', 3, true, 'tint');
  p.line([[-0.95, -0.45], [0.95, -0.45], [0.95, -0.2], [-0.95, -0.2]], 'accent', 3, true, 'accent');
  p.line([[-0.3, -0.45], [-0.25, -0.7], [0.25, -0.7], [0.3, -0.45]], 'ink', 2.5);
};
const samosa: Glyph = p => {
  p.line([[0, -0.8], [0.85, 0.65], [-0.85, 0.65]], 'accent', 3, true, 'accent');
  p.line([[0, -0.8], [0, 0.65]], 'accent', 1.5);
};
const bread: Glyph = p => {
  p.line([[-0.65, -0.3], [-0.75, -0.6], [-0.4, -0.85], [0.4, -0.85], [0.75, -0.6], [0.65, -0.3], [0.65, 0.8], [-0.65, 0.8]], 'accent', 3, true, 'tint');
  p.line([[-0.5, -0.2], [0.5, -0.2], [0.5, 0.65], [-0.5, 0.65]], 'accent', 1.5, true);
};
const biscuit: Glyph = p => {
  p.line([[-0.95, -0.45], [0.95, -0.45], [0.95, 0.45], [-0.95, 0.45]], 'accent', 3, true, 'tint');
  ([[-0.55, 0], [0, 0], [0.55, 0]] as Pt[]).forEach(c => p.ring(c, 0.06, 'accent', 1.5, true));
};
const honey: Glyph = p => {
  p.line([[-0.55, -0.35], [0.55, -0.35], [0.6, 0.85], [-0.6, 0.85]], 'accent', 3, true, 'accent');
  p.line([[-0.6, -0.7], [0.6, -0.7], [0.6, -0.38], [-0.6, -0.38]], 'ink', 3, true, 'tint');
  p.line([[-0.6, -0.2], [-0.3, 0.05], [0, -0.2], [0.3, 0.05], [0.6, -0.2]], 'accent', 2);
};
const curd: Glyph = p => {
  p.line([...arc([0, -0.1], 0.85, 0, 180, 14, 0.85)], 'ink', 3, true, 'tint');
  p.line(arc([0, -0.1], 0.85, 180, 360, 14, 0.2), 'ink', 2.5, true);
  p.line(arc([0, -0.25], 0.5, 200, 340, 8, 0.25), 'grid', 2);
};
const butter: Glyph = p => {
  p.line([[-0.8, 0.0], [0.4, 0.0], [0.4, 0.6], [-0.8, 0.6]], 'accent', 3, true, 'tint');
  p.line([[-0.8, 0.0], [-0.5, -0.3], [0.7, -0.3], [0.4, 0.0]], 'accent', 3, true, 'tint');
  p.line([[0.7, -0.3], [0.7, 0.3], [0.4, 0.6]], 'accent', 3);
};
const coconut: Glyph = p => {
  p.line(arc([0, 0], 0.8, 0, 360, 18, 0.75), 'accent', 3, true, 'accent');
  ([[-0.22, -0.3], [0.12, -0.38], [-0.04, -0.08]] as Pt[]).forEach(c => p.ring(c, 0.07, 'ink', 1.5, true));
  p.line(arc([0, 0], 0.8, 200, 250, 4, 0.75).map(([x, y]) => [x * 0.7, y * 0.7] as Pt), 'ink', 1.5);
};
const jeep: Glyph = p => {
  p.line([[-0.95, 0.4], [-0.95, -0.05], [-0.5, -0.1], [-0.35, -0.6], [0.45, -0.6], [0.5, -0.1], [0.95, -0.05], [0.95, 0.4]], 'primary', 3, true, 'primary');
  p.line([[-0.25, -0.5], [0.35, -0.5], [0.38, -0.15], [-0.35, -0.15]], 'ink', 2, true, 'tint');
  p.ring([-0.55, 0.45], 0.24, 'ink', 3, true);
  p.ring([0.55, 0.45], 0.24, 'ink', 3, true);
};

/** This file's glyphs by name. */
export const FOOD = { potato, onion, cabbage, peas, brinjal, cauliflower, radish, guava, pineapple, watermelon, pumpkin, grapes, squirrel, marigold, jasmine, stall, roti, paratha, poori, idli, chilla, lunchbox, samosa, bread, biscuit, honey, curd, butter, coconut, jeep } satisfies Record<string, Glyph>;
