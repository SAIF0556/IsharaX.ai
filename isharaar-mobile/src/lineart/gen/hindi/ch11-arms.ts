import type { Glyph } from '@/lineart/gen/figures';

/** A spear (भाला): a long shaft with a pointed head. */
export const spear: Glyph = p => {
  p.line([[-1, 0.8], [0.7, -0.7]]);
  p.line([[0.55, -0.45], [1, -1], [0.45, -0.7]], 'primary', 3, true);
};

/** A round shield (ढाल) with a boss in the middle. */
export const shield: Glyph = p => {
  p.ring([0, 0], 0.95);
  p.ring([0, 0], 0.45, 'primary');
  p.ring([0, 0], 0.12, 'ink', 2, true);
};

/** A curved sword (करवाल). */
export const sword: Glyph = p => {
  p.line([[-0.9, 0.9], [-0.6, 0.6]], 'ink', 4);
  p.line([[-0.75, 0.45], [-0.45, 0.75]], 'ink', 3);
  p.line([[-0.55, 0.5], [0, -0.1], [0.6, -0.7], [0.95, -0.95]], 'primary', 3);
};

/** A quiver (निषंग) with arrows. */
export const quiver: Glyph = p => {
  p.line([[-0.3, -0.5], [0.3, -0.5], [0.4, 0.9], [-0.4, 0.9]], 'ink', 3, true);
  p.line([[-0.15, -0.5], [-0.2, -1]], 'primary');
  p.line([[0, -0.5], [0, -1]], 'primary');
  p.line([[0.15, -0.5], [0.2, -1]], 'primary');
};

/** Wind: three flowing lines. */
export const wind: Glyph = p => {
  p.line([[-1, -0.5], [0.4, -0.5], [0.8, -0.8]], 'accent', 3);
  p.line([[-1, 0], [0.7, 0], [1, 0.3]], 'accent', 3);
  p.line([[-1, 0.5], [0.2, 0.5], [0.5, 0.8]], 'accent', 3);
};
