/**
 * Glyphs for the Class 1 English seasons pictures: clothes and weather, drawn in the unit box. The kit
 * (`kit.ts`) adds them to its glyph map, so `pic(d, 'frock', ...)` works.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

const frock: Glyph = p => {
  p.line([[-0.3, -0.8], [0.3, -0.8], [0.32, -0.3], [0.8, 0.8], [-0.8, 0.8], [-0.32, -0.3]], 'accent', 3, true, 'accent');
  p.line([[-0.3, -0.8], [-0.55, -0.6], [-0.42, -0.42], [-0.31, -0.5]], 'accent', 2.5);
  p.line([[0.3, -0.8], [0.55, -0.6], [0.42, -0.42], [0.31, -0.5]], 'accent', 2.5);
  p.line([[-0.34, -0.3], [0.34, -0.3]], 'accent', 2);
};
const tshirt: Glyph = p => {
  p.line([[-0.9, -0.5], [-0.35, -0.8], [0.35, -0.8], [0.9, -0.5], [0.7, -0.2], [0.45, -0.35], [0.45, 0.85], [-0.45, 0.85], [-0.45, -0.35], [-0.7, -0.2]], 'primary', 3, true, 'primary');
  p.line(arc([0, -0.8], 0.18, 0, 180, 6), 'primary', 2);
};
const pants: Glyph = p => {
  p.line([[-0.5, -0.85], [0.5, -0.85], [0.55, 0.9], [0.15, 0.9], [0, -0.2], [-0.15, 0.9], [-0.55, 0.9]], 'ink', 3, true, 'grid');
  p.line([[-0.5, -0.7], [0.5, -0.7]], 'ink', 2);
};
const sweater: Glyph = p => {
  p.line([[-0.95, 0.7], [-0.75, -0.55], [-0.35, -0.8], [0.35, -0.8], [0.75, -0.55], [0.95, 0.7], [0.72, 0.72], [0.5, -0.1], [0.5, 0.85], [-0.5, 0.85], [-0.5, -0.1], [-0.72, 0.72]], 'accent', 3, true, 'accent');
  p.line(arc([0, -0.8], 0.2, 0, 180, 6), 'accent', 2.5);
  [-0.3, -0.1, 0.1, 0.3].forEach(x => p.line([[x, 0.68], [x, 0.85]], 'accent', 1.5));
};
const woollenCap: Glyph = p => {
  p.line([...arc([0, 0.3], 0.75, 180, 360, 12, 0.8), [0.75, 0.3], [-0.75, 0.3]], 'primary', 3, true, 'primary');
  p.line([[-0.8, 0.3], [0.8, 0.3], [0.8, 0.6], [-0.8, 0.6]], 'primary', 3, true, 'tint');
  p.ring([0, -0.6], 0.16, 'primary', 2.5, true);
};
const sari: Glyph = p => {
  p.line([[-0.3, -0.9], [0.3, -0.9], [0.35, -0.2], [0.6, 0.95], [-0.6, 0.95], [-0.35, -0.2]], 'accent', 3, true, 'accent');
  p.line([[0.32, -0.88], [-0.25, -0.2], [-0.62, 0.5]], 'primary', 5);
  [-0.15, 0.05, 0.25].forEach(x => p.line([[x, 0.3], [x + 0.05, 0.95]], 'accent', 1.5));
  p.line([[-0.6, 0.82], [0.6, 0.82]], 'primary', 2.5);
};
const dhotiKurta: Glyph = p => {
  p.line([[-0.75, -0.5], [-0.3, -0.85], [0.3, -0.85], [0.75, -0.5], [0.6, -0.3], [0.42, -0.4], [0.45, 0.25], [-0.45, 0.25], [-0.42, -0.4], [-0.6, -0.3]], 'accent', 3, true, 'tint');
  p.line([[0, -0.85], [0, -0.4]], 'accent', 2);
  p.line([[-0.42, 0.25], [0.42, 0.25], [0.5, 0.95], [0.08, 0.95], [0, 0.55], [-0.08, 0.95], [-0.5, 0.95]], 'ink', 3, true);
  p.line([[0, 0.25], [0.12, 0.6]], 'ink', 1.5);
};
const salwarSuit: Glyph = p => {
  p.line([[-0.7, -0.5], [-0.3, -0.85], [0.3, -0.85], [0.7, -0.5], [0.55, -0.32], [0.38, -0.42], [0.45, 0.35], [-0.45, 0.35], [-0.38, -0.42], [-0.55, -0.32]], 'primary', 3, true, 'primary');
  p.line([[-0.4, 0.35], [0.4, 0.35], [0.32, 0.95], [0.08, 0.95], [0, 0.55], [-0.08, 0.95], [-0.32, 0.95]], 'primary', 3, true, 'tint');
  p.line([[-0.85, 0.2], [-0.5, -0.75], [0.5, -0.75], [0.85, 0.2]], 'accent', 3);
};
const lungi: Glyph = p => {
  p.line([[-0.45, 0], [0.45, 0], [0.5, 0.95], [-0.5, 0.95]], 'primary', 3, true, 'tint');
  [0.3, 0.6].forEach(y => p.line([[-0.47, y], [0.47, y]], 'primary', 1.5));
  [-0.15, 0.15].forEach(x => p.line([[x, 0], [x, 0.95]], 'primary', 1.5));
  p.line([[-0.45, -0.9], [0.45, -0.9], [0.45, 0], [-0.45, 0]], 'ink', 2.5, true);
  p.line([[0.4, -0.9], [-0.3, -0.2], [-0.7, 0.3]], 'accent', 5);
};
const pool: Glyph = p => {
  p.line([[-0.95, -0.3], [0.95, -0.3], [0.95, 0.7], [-0.95, 0.7]], 'primary', 3, true, 'primary');
  [-0.5, 0, 0.5].forEach(x => p.line([[x - 0.2, 0.05], [x, -0.05], [x + 0.2, 0.05]], 'primary', 2));
};
const lightning: Glyph = p => {
  p.line([[0.1, -0.95], [-0.35, 0.1], [0.05, 0.1], [-0.2, 0.95], [0.45, -0.25], [0.05, -0.25], [0.35, -0.95]], 'accent', 3, true, 'accent');
};
const puddle: Glyph = p => {
  p.line(arc([0, 0.5], 0.95, 0, 360, 18, 0.3), 'primary', 3, true, 'primary');
  ([[-0.3, 0.45], [0.35, 0.55]] as Pt[]).forEach(c => p.line(arc(c, 0.15, 0, 360, 8, 0.05), 'primary', 1.5, true));
};
const mud: Glyph = p => {
  p.line([[-0.95, 0.9], [-0.7, 0.4], [-0.3, 0.5], [0.1, 0.3], [0.5, 0.45], [0.95, 0.9]], 'accent', 3, true, 'accent');
  ([[-0.4, 0.7], [0.3, 0.65]] as Pt[]).forEach(c => p.ring(c, 0.06, 'accent', 1.5, true));
};
const paperBoat: Glyph = p => {
  p.line([[-0.95, 0.1], [0.95, 0.1], [0.6, 0.6], [-0.6, 0.6]], 'ink', 3, true, 'tint');
  p.line([[-0.45, 0.1], [0, -0.8], [0.45, 0.1]], 'ink', 3, true, 'tint');
};
const leaves: Glyph = p => {
  ([[-0.45, 0.1, -30], [0.45, 0.1, 30], [0, -0.35, 0]] as Array<[number, number, number]>).forEach(([x, y]) => {
    p.line([...arc([x, y], 0.35, 200, 340, 6, 0.5), ...arc([x, y - 0.32], 0.35, 20, 160, 6, 0.5)], 'primary', 2.5, true, 'primary');
  });
  p.line([[0, 0.95], [0, -0.2]], 'accent', 2.5);
};

/** This file's glyphs by name. */
export const SEASONS = { frock, tshirt, pants, sweater, woollenCap, sari, dhotiKurta, salwarSuit, lungi, pool, lightning, puddle, mud, paperBoat, leaves } satisfies Record<string, Glyph>;
