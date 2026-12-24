/**
 * Glyphs for the Class 1 English rainbow chapter, drawn in the unit box. The kit (`kit.ts`) adds them to
 * its glyph map, so `pic(d, 'window', ...)` works.
 */
import type { Glyph } from '@/lineart/gen/figures';

const window: Glyph = p => {
  p.line([[-0.8, -0.9], [0.8, -0.9], [0.8, 0.9], [-0.8, 0.9]], 'ink', 3, true);
  p.line([[0, -0.9], [0, 0.9]], 'ink', 2.5);
  p.line([[-0.8, 0], [0.8, 0]], 'ink', 2.5);
  p.line([[-0.95, 0.9], [0.95, 0.9]], 'ink', 4);
};
/** The Indian flag in plain ink (role colours change with the theme, so the lesson names each band in words). */
const indianFlag: Glyph = p => {
  p.line([[-0.85, 1], [-0.85, -0.95]], 'ink', 3);
  p.line([[-0.85, -0.9], [0.9, -0.9], [0.9, -0.5], [-0.85, -0.5]], 'ink', 2.5, true);
  p.line([[-0.85, -0.5], [0.9, -0.5], [0.9, -0.1], [-0.85, -0.1]], 'ink', 2, true);
  p.line([[-0.85, -0.1], [0.9, -0.1], [0.9, 0.3], [-0.85, 0.3]], 'ink', 2.5, true);
  p.ring([0.02, -0.3], 0.14, 'ink', 1.5);
  [0, 45, 90, 135].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.line([[0.02 - 0.14 * Math.cos(r), -0.3 - 0.14 * Math.sin(r)], [0.02 + 0.14 * Math.cos(r), -0.3 + 0.14 * Math.sin(r)]], 'ink', 1);
  });
};

/** This file's glyphs by name. */
export const COLOURS = { window, indianFlag } satisfies Record<string, Glyph>;
