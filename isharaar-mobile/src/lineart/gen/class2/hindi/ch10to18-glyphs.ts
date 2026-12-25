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

/** A snake (साँप): a wavy body with a head and a forked tongue, lying along y = 0.6. */
export const snake: Glyph = p => {
  const body: Pt[] = [];
  for (let i = 0; i <= 16; i++) {
    const x = -1 + (i / 16) * 1.6;
    body.push([x, 0.55 + 0.22 * Math.sin((i / 16) * Math.PI * 3)]);
  }
  p.line(body, 'primary', 4);
  p.line(arc([0.72, 0.35], 0.2, 0, 360, 10, 0.14), 'primary', 3, true);
  eye(p, [0.76, 0.3], 0.04);
  p.line([[0.92, 0.36], [1, 0.3], [0.95, 0.37], [1, 0.44]], 'accent', 2);
};

/** A crab (केकड़ा): a wide body, two claws, legs on each side. */
export const crab: Glyph = p => {
  p.line(arc([0, 0.2], 0.55, 0, 360, 16, 0.35), 'accent', 3, true);
  [-1, 1].forEach(s => {
    p.line([[s * 0.45, -0.05], [s * 0.7, -0.45], [s * 0.6, -0.7]], 'accent', 3);
    p.line([[s * 0.6, -0.7], [s * 0.85, -0.85], [s * 0.85, -0.55], [s * 0.7, -0.45]], 'accent', 3);
    [0.1, 0.3, 0.45].forEach(y => p.line([[s * 0.5, y], [s * 0.95, y + 0.25]], 'accent', 2.5));
  });
  eye(p, [-0.15, -0.05]);
  eye(p, [0.15, -0.05]);
};

/** A turtle (कछुआ): a domed shell with a pattern, head, legs and a tail, standing on y = 1. */
export const turtle: Glyph = p => {
  p.line(arc([0, 0.65], 0.75, 180, 360, 14, 0.6).concat([[0.75, 0.65], [-0.75, 0.65]]), 'primary', 3, true);
  p.line([[-0.35, 0.65], [-0.2, 0.25], [0.2, 0.25], [0.35, 0.65]], 'primary', 2);
  p.line([[-0.2, 0.25], [0, 0.08], [0.2, 0.25]], 'primary', 2);
  p.ring([0.95, 0.55], 0.17, 'ink', 3);
  eye(p, [1, 0.5], 0.035);
  [-0.5, 0.45].forEach(x => p.line([[x, 0.65], [x, 0.95]], 'ink', 4));
  p.line([[-0.75, 0.6], [-0.95, 0.72]], 'ink', 2.5);
};

/** A sarus crane (सारस): long legs, long neck and beak, standing on y = 1. */
export const sarus: Glyph = p => {
  p.line(arc([-0.15, 0.05], 0.42, 0, 360, 14, 0.24), 'ink', 3, true);
  p.line([[-0.55, 0.0], [-0.85, 0.25]], 'ink', 2.5);
  p.line([[0.2, -0.05], [0.35, -0.55], [0.3, -0.85]], 'ink', 3);
  p.ring([0.33, -0.88], 0.1, 'accent', 3, true);
  p.line([[0.4, -0.88], [0.8, -0.78]], 'ink', 2.5);
  p.line([[-0.2, 0.28], [-0.25, 1]], 'ink', 2.5);
  p.line([[0, 0.28], [0.05, 1]], 'ink', 2.5);
};

/** A kingfisher (किंगफ़िशर): a round bird with a big head and a long pointed beak. */
export const kingfisher: Glyph = p => {
  p.line(arc([-0.3, 0.25], 0.45, 0, 360, 16, 0.36), 'primary', 3, true);
  p.ring([0.12, -0.2], 0.28, 'primary', 3);
  eye(p, [0.18, -0.25], 0.05);
  p.line([[0.38, -0.28], [1, -0.16], [0.38, -0.08]], 'accent', 3, true, 'accent');
  p.line([[-0.72, 0.2], [-1, 0.5], [-0.75, 0.45]], 'primary', 3);
  p.line([[-0.25, 0.6], [-0.3, 0.9]], 'ink', 2);
  p.line([[-0.08, 0.6], [-0.05, 0.9]], 'ink', 2);
};

/** A spotted dove (फ़ाख्ता): a pigeon-like bird with spots on its neck. */
export const dove: Glyph = p => {
  p.line(arc([-0.05, 0.25], 0.6, 0, 360, 16, 0.38), 'ink', 3, true);
  p.ring([0.55, -0.2], 0.22, 'ink', 3);
  eye(p, [0.6, -0.24], 0.04);
  p.line([[0.76, -0.2], [0.95, -0.15], [0.76, -0.1]], 'ink', 2.5);
  [[0.25, -0.02], [0.38, 0.06], [0.22, 0.14], [0.35, 0.22]].forEach(([x, y]) => p.ring([x ?? 0, y ?? 0], 0.045, 'ink', 2, true));
  p.line([[-0.65, 0.2], [-1, 0.05], [-0.95, 0.35], [-0.62, 0.35]], 'ink', 3, true);
  p.line([[0, 0.62], [0, 0.9]], 'ink', 2);
  p.line([[0.15, 0.62], [0.15, 0.9]], 'ink', 2);
};

/** A parrot (तोता): a long tail, a hooked beak. */
export const parrot: Glyph = p => {
  p.line(arc([0, 0], 0.35, 0, 360, 14, 0.5), 'primary', 3, true);
  p.ring([0.15, -0.6], 0.22, 'primary', 3);
  eye(p, [0.2, -0.65], 0.04);
  p.line([[0.35, -0.65], [0.5, -0.5], [0.33, -0.45]], 'accent', 3);
  p.line([[-0.1, 0.45], [-0.35, 1]], 'primary', 3);
  p.line([[0.05, 0.48], [-0.15, 1]], 'primary', 3);
};

/** A spider web (जाला): spokes and rings, centred. */
export const web: Glyph = p => {
  for (let a = 0; a < 360; a += 45) {
    const r = (a * Math.PI) / 180;
    p.line([[0, 0], [Math.cos(r), Math.sin(r)]], 'grid', 2);
  }
  [0.35, 0.65, 0.95].forEach(r => p.line(arc([0, 0], r, 0, 360, 8), 'grid', 2, true));
  p.ring([0.2, 0.15], 0.1, 'ink', 2, true);
};

/** A sarus crane flying (सारस उड़ता हुआ): neck stretched forward, legs trailing, wings up. */
export const sarusFlying: Glyph = p => {
  p.line(arc([0, 0.1], 0.38, 0, 360, 14, 0.16), 'ink', 3, true);
  p.line([[0.35, 0.05], [0.8, -0.05]], 'ink', 3);
  p.ring([0.85, -0.07], 0.07, 'accent', 3, true);
  p.line([[0.92, -0.07], [1, -0.02]], 'ink', 2.5);
  p.line([[-0.35, 0.12], [-1, 0.2]], 'ink', 2.5);
  p.line([[-0.1, 0], [-0.4, -0.75], [-0.7, -0.6]], 'ink', 3);
  p.line([[0.1, 0], [0.25, -0.8], [0.0, -0.95]], 'ink', 3);
};

/** A flowerpot (गमला) with soil, standing on y = 1. */
export const flowerpot: Glyph = p => {
  p.line([[-0.75, -0.2], [0.75, -0.2], [0.75, 0.05], [-0.75, 0.05]], 'ink', 3, true);
  p.line([[-0.62, 0.05], [-0.45, 1], [0.45, 1], [0.62, 0.05]], 'ink', 3);
  p.line(arc([0, -0.2], 0.7, 180, 360, 10, 0.12), 'grid', 2);
};

/** A small sprout (अंकुर): a short green stem with two round leaves, standing on y = 1. */
export const sprout: Glyph = p => {
  p.line([[0, 1], [0, 0.1]], 'primary', 3);
  p.line(arc([-0.32, 0.05], 0.32, 0, 360, 12, 0.18), 'primary', 2.5, true, 'tint');
  p.line(arc([0.32, -0.1], 0.32, 0, 360, 12, 0.18), 'primary', 2.5, true, 'tint');
};

/** A string cot (खाट / चारपाई) seen from the side: a frame on four legs, woven top; standing on y = 1. */
export const cot: Glyph = p => {
  p.line([[-1, 0.2], [1, 0.2]], 'ink', 3.5);
  p.line([[-0.9, 0.35], [0.9, 0.35]], 'ink', 2);
  for (let x = -0.8; x <= 0.81; x += 0.2) p.line([[x, 0.2], [x + 0.1, 0.35]], 'grid', 2);
  [-0.9, -0.75, 0.75, 0.9].forEach(x => p.line([[x, 0.2], [x, 1]], 'ink', 3));
};

/** A scarecrow (बिजूका): a pot head on a pole, arms out on a cross stick, an old shirt; standing on y = 1. */
export const scarecrow: Glyph = p => {
  p.line([[0, 1], [0, -0.55]], 'ink', 3);
  p.line([[-0.75, -0.3], [0.75, -0.3]], 'ink', 3);
  p.ring([0, -0.75], 0.22, 'ink', 3);
  [-0.08, 0.08].forEach(x => p.ring([x, -0.78], 0.03, 'ink', 2, true));
  p.line([[-0.08, -0.66], [0.08, -0.66]], 'ink', 2);
  p.line([[-0.3, -0.95], [0.3, -0.95], [0.18, -1], [-0.18, -1]], 'accent', 3, true, 'accent');
  p.line([[-0.6, -0.36], [-0.3, -0.22], [-0.32, 0.35], [0.32, 0.35], [0.3, -0.22], [0.6, -0.36]], 'accent', 3);
  p.line([[-0.75, -0.3], [-0.85, -0.15]], 'grid', 2);
  p.line([[0.75, -0.3], [0.85, -0.15]], 'grid', 2);
};

/** A tava (तवा): a flat iron griddle with a handle, seen a little from above, centred. */
export const tava: Glyph = p => {
  p.line(arc([0, 0], 0.8, 0, 360, 24, 0.3), 'ink', 4, true, 'grid');
  p.line([[0.78, -0.05], [1.2, -0.2]], 'ink', 4);
};

/** A sleeping bird in a nest: eyes shut, head tucked; centred. */
export const sleepingBird: Glyph = p => {
  p.line(arc([0, 0.45], 0.7, 0, 180, 10, 0.35), 'grid', 3);
  p.line([[-0.7, 0.45], [0.7, 0.45]], 'grid', 3);
  p.line(arc([0, 0.25], 0.45, 180, 360, 12, 0.4), 'ink', 3);
  p.line([[0.3, 0.0], [0.45, 0.05]], 'ink', 2);
  p.line([[0.12, 0.05], [0.26, 0.05]], 'ink', 2);
};

/** A paddy (धान) plant: thin leaves from the ground and one stalk bending over with hanging grains; standing on y = 1. */
export const paddy: Glyph = p => {
  [[-0.5, -0.3], [0.45, -0.4], [-0.2, -0.6]].forEach(([x, y]) => p.line([[0, 1], [(x ?? 0) * 0.5, 0.2], [x ?? 0, y ?? 0]], 'primary', 2.5));
  const stalk: Pt[] = [[0, 1], [0.05, 0], [0.2, -0.7], [0.5, -0.9], [0.75, -0.6]];
  p.line(stalk, 'ink', 2.5);
  [[0.28, -0.78], [0.42, -0.86], [0.56, -0.84], [0.66, -0.74], [0.74, -0.62]].forEach(([x, y]) => p.line(arc([x ?? 0, (y ?? 0) + 0.08], 0.06, 0, 360, 8, 0.1), 'accent', 2, true, 'accent'));
};

/** A maize cob (मक्का / भुट्टा): kernels in a grid, two husk leaves; centred. */
export const cob: Glyph = p => {
  p.line(arc([0, -0.1], 0.3, 0, 360, 16, 0.8), 'accent', 3, true, 'tint');
  [-0.5, -0.25, 0, 0.25].forEach(y => p.line([[-0.26, y], [0.26, y]], 'accent', 1.5));
  p.line([[0, -0.85], [0, 0.65]], 'accent', 1.5);
  p.line([[0, 0.9], [-0.45, 0.3], [-0.4, -0.4]], 'primary', 2.5);
  p.line([[0, 0.9], [0.45, 0.3], [0.4, -0.4]], 'primary', 2.5);
};

/** A radish (मूली): a long white root tapering down, a bunch of leaves on top; the root's top is at y = -0.3. */
export const radish: Glyph = p => {
  p.line([[-0.2, -0.3], [0.2, -0.3], [0.16, 0.3], [0.06, 0.8], [0, 1], [-0.06, 0.8], [-0.16, 0.3]], 'ink', 3, true, 'tint');
  p.line([[-0.06, 0.1], [0.04, 0.12]], 'grid', 1.5);
  p.line([[-0.04, 0.45], [0.05, 0.47]], 'grid', 1.5);
  [[-0.45, -0.95], [-0.1, -1], [0.3, -0.98], [0.5, -0.75]].forEach(([x, y]) => {
    p.line([[0, -0.3], [x ?? 0, y ?? 0]], 'primary', 2.5);
    p.line(arc([((x ?? 0) * 2) / 3, ((y ?? 0) * 2) / 3 - 0.1], 0.1, 0, 360, 8, 0.18), 'primary', 2, true, 'primary');
  });
};

/** A damru (डमरू): a small hourglass drum with two beads on strings; centred. */
export const damru: Glyph = p => {
  p.line([[-0.5, -0.8], [0.5, -0.8], [0.08, 0], [0.5, 0.8], [-0.5, 0.8], [-0.08, 0]], 'accent', 3, true, 'tint');
  p.line(arc([0, -0.8], 0.5, 0, 360, 14, 0.12), 'accent', 2.5, true);
  p.line(arc([0, 0.8], 0.5, 0, 360, 14, 0.12), 'accent', 2.5, true);
  p.line([[-0.1, 0], [-0.7, -0.2]], 'ink', 2);
  p.line([[0.1, 0], [0.7, 0.2]], 'ink', 2);
  p.ring([-0.75, -0.22], 0.08, 'ink', 2, true);
  p.ring([0.75, 0.22], 0.08, 'ink', 2, true);
};

/** A clock or watch face (घड़ी): a ring, hour marks and two hands; centred. */
export const clock: Glyph = p => {
  p.ring([0, 0], 0.9, 'ink', 3);
  for (let h = 0; h < 12; h += 3) {
    const a = (h / 12) * Math.PI * 2;
    p.line([[0.72 * Math.sin(a), -0.72 * Math.cos(a)], [0.85 * Math.sin(a), -0.85 * Math.cos(a)]], 'ink', 2.5);
  }
  p.line([[0, 0], [0, -0.6]], 'ink', 3);
  p.line([[0, 0], [0.4, 0.15]], 'accent', 3);
};

/** An almond (बादाम): a pointed oval nut with a line; centred. */
export const almond: Glyph = p => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 16; i++) {
    const t = (i / 16) * Math.PI * 2;
    pts.push([0.5 * Math.sin(t) * (1 - 0.35 * Math.cos(t)), -0.9 * Math.cos(t)]);
  }
  p.line(pts, 'accent', 3, true, 'tint');
  p.line([[0, -0.6], [0.05, 0.6]], 'accent', 1.5);
};

/** A stone (पत्थर): a lumpy round shape; centred. */
export const stone: Glyph = p => {
  p.line([[-0.9, 0.3], [-0.6, -0.4], [0, -0.6], [0.7, -0.35], [0.95, 0.25], [0.5, 0.6], [-0.4, 0.6]], 'ink', 3, true, 'grid');
};

/** A mouse (चूहा), facing right: a round body, big round ear, pointed nose, long tail; standing on y = 1. */
export const mouse: Glyph = p => {
  p.line(arc([-0.05, 0.55], 0.5, 0, 360, 16, 0.42), 'ink', 3, true);
  p.line([[0.4, 0.4], [0.85, 0.75], [0.4, 0.85]], 'ink', 3);
  p.ring([0.25, 0.15], 0.17, 'ink', 2.5);
  eye(p, [0.55, 0.6], 0.04);
  p.line([[-0.55, 0.7], [-0.8, 0.95], [-1, 0.85]], 'ink', 2);
  p.line([[-0.15, 0.95], [-0.15, 1]], 'ink', 2.5);
  p.line([[0.2, 0.95], [0.2, 1]], 'ink', 2.5);
};

/** A rabbit (खरगोश), facing right: round body, round head, two long ears, puff tail; standing on y = 1. */
export const rabbit: Glyph = p => {
  p.line(arc([-0.15, 0.55], 0.5, 0, 360, 16, 0.42), 'ink', 3, true);
  p.ring([0.45, 0.15], 0.25, 'ink', 3);
  eye(p, [0.52, 0.12], 0.04);
  p.line([[0.35, -0.08], [0.25, -0.85], [0.42, -0.1]], 'ink', 2.5, true);
  p.line([[0.5, -0.08], [0.62, -0.85], [0.6, -0.08]], 'ink', 2.5, true);
  p.ring([-0.68, 0.5], 0.1, 'ink', 2.5, true);
  p.line([[0.05, 0.95], [0.3, 1]], 'ink', 2.5);
};

/** A bear (भालू), facing right on all fours: a big body, round head, small ears; standing on y = 1. */
export const bear: Glyph = p => {
  p.line(arc([-0.15, 0.2], 0.7, 0, 360, 18, 0.45), 'ink', 3.5, true, 'grid');
  p.ring([0.65, -0.05], 0.3, 'ink', 3);
  p.ring([0.55, -0.35], 0.09, 'ink', 2.5);
  p.ring([0.8, -0.32], 0.09, 'ink', 2.5);
  eye(p, [0.72, -0.08], 0.04);
  p.ring([0.92, 0.02], 0.05, 'ink', 2, true);
  [-0.6, -0.35, 0.15, 0.35].forEach(x => p.line([[x, 0.55], [x, 1]], 'ink', 4));
};

/** A hunter's net (जाल): a square mesh that sags at the bottom; centred. */
export const net: Glyph = p => {
  for (let i = 0; i <= 5; i++) {
    const t = -1 + (i * 2) / 5;
    p.line([[t, -1], [t * 0.9, 1 - Math.abs(t) * 0.2]], 'grid', 2);
    p.line([[-1 + Math.abs(t + 1) * 0.02, t], [1, t]], 'grid', 2);
  }
  p.line([[-1, -1], [1, -1]], 'ink', 3);
};

/** A trident (त्रिशूल): a staff with three points; centred. */
export const trident: Glyph = p => {
  p.line([[0, 1], [0, -1]], 'ink', 3);
  p.line([[-0.45, -0.75], [-0.4, -0.35], [0.4, -0.35], [0.45, -0.75]], 'ink', 3);
  [[-0.45, -0.75], [0, -1], [0.45, -0.75]].forEach(([x, y]) => p.line([[x ?? 0, (y ?? 0) + 0.12], [x ?? 0, y ?? 0]], 'accent', 3));
};

/** A letter in an envelope (पत्र); centred. */
export const envelope: Glyph = p => {
  p.line([[-1, -0.6], [1, -0.6], [1, 0.6], [-1, 0.6]], 'ink', 3, true, 'tint');
  p.line([[-1, -0.6], [0, 0.1], [1, -0.6]], 'ink', 2.5);
  p.line([[0.6, -0.45], [0.85, -0.45], [0.85, -0.2], [0.6, -0.2]], 'accent', 2, true);
};
