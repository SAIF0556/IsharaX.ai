import type { Draw, Opts } from '@/lineart/draw';
import type { Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** A bee: round body, stripes, two wings. */
export const bee: Glyph = p => {
  p.ring([0, 0.1], 0.5, 'ink', 3);
  p.line([[-0.2, -0.3], [-0.2, 0.5]], 'accent', 4);
  p.line([[0.15, -0.35], [0.15, 0.55]], 'accent', 4);
  p.line([[-0.1, -0.35], [-0.5, -0.9], [0.1, -0.7]], 'primary', 2, true);
  p.line([[0.1, -0.35], [0.5, -0.9], [0.4, -0.5]], 'primary', 2, true);
  p.line([[0.5, 0.1], [0.85, 0.1]], 'ink', 2);
};

/** A moth: two wings and a body. */
export const moth: Glyph = p => {
  p.line([[0, -0.5], [0, 0.6]], 'ink', 4);
  p.line([[0, -0.2], [-0.9, -0.6], [-0.8, 0.3], [0, 0.2]], 'ink', 3, true);
  p.line([[0, -0.2], [0.9, -0.6], [0.8, 0.3], [0, 0.2]], 'ink', 3, true);
  p.line([[0, -0.5], [-0.25, -0.9]], 'primary', 2);
  p.line([[0, -0.5], [0.25, -0.9]], 'primary', 2);
};

/** A window with a cross frame. */
export const windowPane: Glyph = p => {
  p.line([[-0.8, -1], [0.8, -1], [0.8, 1], [-0.8, 1]], 'ink', 4, true);
  p.line([[0, -1], [0, 1]], 'ink', 3);
  p.line([[-0.8, 0], [0.8, 0]], 'ink', 3);
};

/** A tiny leaf mouth (stoma): two lips, open or closed. */
export function mouth(d: Draw, c: Pt, r: number, open: boolean, o: Opts = {}): void {
  const w = r * 1.4;
  const h = open ? r * 0.7 : 0.5;
  d.path([[c[0] - w, c[1]], [c[0], c[1] - h], [c[0] + w, c[1]]], { role: 'primary', stroke: 3, ...o });
  d.path([[c[0] - w, c[1]], [c[0], c[1] + h], [c[0] + w, c[1]]], { role: 'primary', stroke: 3, ...o });
}

/** A seedling in soil: soil line at `y`, stem growing `h` units up with two leaves, a root going down. */
export function seedling(d: Draw, x: number, y: number, h: number, o: Opts = {}): void {
  d.line([x, y], [x, y - h], { role: 'primary', stroke: 4, ...o });
  if (h > 14) {
    d.path([[x, y - h], [x - 16, y - h - 6], [x - 6, y - h + 6], [x, y - h]], { role: 'primary', stroke: 3, ...o });
    d.path([[x, y - h], [x + 16, y - h - 6], [x + 6, y - h + 6], [x, y - h]], { role: 'primary', stroke: 3, ...o });
  }
  d.path([[x, y], [x - 3, y + 14], [x + 6, y + 26]], { role: 'accent', stroke: 3, ...o });
  d.path([[x, y + 8], [x + 12, y + 18]], { role: 'accent', stroke: 2, ...o });
}
