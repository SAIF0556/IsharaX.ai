/**
 * Line-art glyphs for the Class 2 Hindi (Sarangi) lessons and games, chapters 10 to 18: things a child knows that
 * the shared kit lacks (a crow, a balloon, grass, jamun fruit, a waterfall...). Each draws in the -1..1 unit box
 * (y down); things that stand on the ground reach y = 1, so place them with
 * `glyph(d, g, { at: [x, groundY], size, standing: true })`. Facing right; `facing: 'left'` mirrors.
 */
import { arc, type Glyph, type Pen } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** A small filled eye. */
export const eye = (p: Pen, at: Pt, r = 0.05) => p.ring(at, r, 'ink', 2, true);

/** A crow (कौआ), standing, facing right: a filled body so it reads as black. */
export const crow: Glyph = p => {
  p.line(arc([-0.05, 0.15], 0.55, 0, 360, 16, 0.35), 'ink', 3, true, 'ink');
  p.ring([0.5, -0.25], 0.25, 'ink', 3, true);
  p.line([[0.72, -0.32], [1, -0.22], [0.72, -0.14]], 'ink', 3, true, 'ink');
  p.line([[-0.55, 0.05], [-1, -0.15], [-0.95, 0.15], [-0.55, 0.25]], 'ink', 3, true, 'ink');
  p.ring([0.55, -0.3], 0.06, 'tint', 2, true);
  p.line([[-0.05, 0.5], [-0.1, 1]], 'ink', 2.5);
  p.line([[0.15, 0.5], [0.15, 1]], 'ink', 2.5);
};

/** A balloon (गुब्बारा) on a string. */
export const balloon: Glyph = p => {
  p.line(arc([0, -0.35], 0.45, 0, 360, 18, 0.58), 'accent', 3, true);
  p.line([[-0.06, 0.25], [0, 0.32], [0.06, 0.25]], 'accent', 2.5, true);
  p.line([[0, 0.32], [0.1, 0.55], [-0.08, 0.75], [0.04, 1]], 'ink', 1.5);
};

/** A tuft of grass (घास), standing on y = 1. */
export const grass: Glyph = p => {
  [-0.7, -0.35, 0, 0.35, 0.7].forEach((x, i) => {
    const h = i % 2 === 0 ? -0.2 : 0.1;
    p.line([[x - 0.12, 1], [x - 0.2, h], [x, 1]], 'primary', 2.5);
    p.line([[x, 1], [x + 0.15, h - 0.15], [x + 0.12, 1]], 'primary', 2.5);
  });
};

/** Dry grass: the same tuft, bent and dashed-looking, in grey (yellow and dry in the story). */
export const dryGrass: Glyph = p => {
  [-0.7, -0.35, 0, 0.35, 0.7].forEach(x => {
    p.line([[x - 0.1, 1], [x - 0.05, 0.45], [x + 0.3, 0.3]], 'grid', 2.5);
    p.line([[x + 0.05, 1], [x + 0.1, 0.6], [x + 0.35, 0.55]], 'grid', 2.5);
  });
};

/** A jamun fruit (जामुन): an oval berry with a short stalk, filled dark. */
export const jamunFruit: Glyph = p => {
  p.line(arc([0, 0.15], 0.5, 0, 360, 16, 0.7), 'ink', 3, true, 'ink');
  p.line([[0, -0.55], [0.1, -0.9]], 'primary', 3);
  p.ring([-0.18, -0.05], 0.1, 'tint', 2, true);
};

/** A waterfall (झरना): a hill with water falling from a ledge into a pool. Stands on y = 1. */
export const waterfall: Glyph = p => {
  // The rock: a hill whose right side drops straight down from a ledge.
  p.line([[-1, 1], [-0.75, -0.35], [-0.4, -0.85], [-0.05, -0.6], [0.05, -0.6], [0.05, 1]], 'ink', 3);
  // Water pouring over the ledge in wavy streams.
  [0.12, 0.27, 0.42, 0.57].forEach((x, i) => {
    const pts: Pt[] = [];
    for (let k = 0; k <= 6; k++) {
      const y = -0.6 + (k / 6) * 1.3;
      pts.push([x + (k / 6) * 0.08 * (i + 1) + (k % 2 === 0 ? 0 : 0.03), y]);
    }
    p.line([[0.05, -0.6], ...pts], 'primary', 2.5);
  });
  // The pool below, with a little splash.
  p.line(arc([0.5, 0.85], 0.48, 0, 360, 16, 0.13), 'primary', 2.5, true);
  [[0.3, 0.62], [0.8, 0.6]].forEach(([x, y]) => p.line([[x ?? 0, y ?? 0], [(x ?? 0) + (x === 0.3 ? -0.12 : 0.12), (y ?? 0) - 0.14]], 'primary', 2));
};

/** A sleeping dog (कुत्ता) lying down, facing right; spots are drawn by the lesson. Stands on y = 1. */
export const dogLying: Glyph = p => {
  p.line(arc([-0.1, 0.62], 0.62, 180, 360, 14, 0.32).concat([[0.52, 1], [-0.72, 1]]), 'ink', 3, true);
  p.ring([0.65, 0.55], 0.25, 'ink', 3);
  p.line([[0.55, 0.36], [0.42, 0.62], [0.55, 0.62]], 'ink', 2.5);
  p.line([[0.62, 0.6], [0.78, 0.6]], 'ink', 2);
  p.line([[-0.72, 0.85], [-0.98, 0.7]], 'ink', 2.5);
};

/** A small round spot, to put on Jojo (filled with the accent tint and outlined, so it reads without colour). */
export const spot: Glyph = p => {
  p.ring([0, 0], 0.8, 'accent', 2, true);
};

/** A brinjal (बैंगन): a long curved body with a green cap. */
export const brinjal: Glyph = p => {
  p.line([[-0.55, -0.35], [-0.2, -0.55], [0.4, -0.2], [0.8, 0.35], [0.7, 0.8], [0.25, 0.85], [-0.1, 0.4], [-0.55, -0.1]], 'ink', 3, true, 'tint');
  p.line([[-0.85, -0.65], [-0.55, -0.35], [-0.3, -0.7], [-0.15, -0.45]], 'primary', 3);
};

/** A tomato (टमाटर): round, with a small leafy top. */
export const tomato: Glyph = p => {
  p.line(arc([0, 0.15], 0.75, 0, 360, 18, 0.65), 'accent', 3, true);
  p.line([[-0.3, -0.45], [0, -0.3], [0.3, -0.45]], 'primary', 3);
  p.line([[0, -0.3], [0, -0.7]], 'primary', 3);
};

/** A pea pod (मटर) with three peas showing. */
export const peaPod: Glyph = p => {
  p.line(arc([0, 0], 0.95, 160, 380, 16, 0.42), 'primary', 3, true);
  [-0.45, 0, 0.45].forEach(x => p.ring([x, 0.02], 0.2, 'primary', 2.5));
};

/** A sunflower (सूरजमुखी): a big centre ring with petals all round, on a stalk. Stands on y = 1. */
export const sunflower: Glyph = p => {
  p.line([[0, -0.2], [0, 1]], 'primary', 3);
  p.line([[0, 0.5], [0.4, 0.25]], 'primary', 3);
  for (let a = 0; a < 360; a += 30) {
    const r = (a * Math.PI) / 180;
    p.line([[0.28 * Math.cos(r), -0.55 + 0.28 * Math.sin(r)], [0.55 * Math.cos(r), -0.55 + 0.55 * Math.sin(r)]], 'accent', 3);
  }
  p.ring([0, -0.55], 0.26, 'ink', 3, true);
};

/** A chunni (चुन्नी, a long scarf) hanging from a rod, with a fringe at the bottom. */
export const chunni: Glyph = p => {
  p.line([[-0.9, -0.85], [0.9, -0.85]], 'ink', 3);
  p.line([[-0.45, -0.85], [-0.55, 0.7], [0.15, 0.7], [0.3, -0.85]], 'accent', 3, true, 'tint');
  [-0.45, -0.3, -0.15, 0, 0.12].forEach(x => p.line([[x, 0.7], [x, 0.9]], 'accent', 2));
  p.line([[-0.5, 0.2], [0.2, 0.2]], 'accent', 2);
};

/** A bed seen from the side with a pillow; two sleepers are drawn by the lesson. Stands on y = 1. */
export const bigBed: Glyph = p => {
  p.line([[-1, 1], [-1, -0.2]], 'ink', 3);
  p.line([[1, 1], [1, 0.1]], 'ink', 3);
  p.line([[-1, 0.35], [1, 0.35]], 'ink', 3);
  p.line([[-1, 0.6], [1, 0.6]], 'ink', 3);
  p.line(arc([-0.72, 0.22], 0.22, 0, 360, 10, 0.12), 'grid', 2, true);
};
