/**
 * Glyphs for Class 6 Science chapter 10 (सजीव — विशेषताओं का अन्वेषण): the stages of a mosquito and of a
 * frog, a Drosera leaf, a touch-me-not leaf, a seed with its coat, a pigeon-free snail shell, a baby.
 * Each is a `Glyph` (drawn in a -1..1 box, y down) for `glyph(d, g, { at, size })`.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** Mosquito eggs: a small raft of ovals floating on water. */
export const mosquitoEggs: Glyph = p => {
  for (let i = 0; i < 6; i++) {
    const x = -0.75 + i * 0.3;
    p.line(arc([x, 0], 0.13, 0, 360, 10, 0.32), 'ink', 2, true, 'ink');
  }
};

/** A mosquito larva hanging head-down from the surface, breathing tube up. */
export const larva: Glyph = p => {
  p.line([[0.05, -1], [0.05, -0.75]], 'ink', 2.5);
  p.line([[-0.12, -0.75], [0.22, -0.75], [0.2, 0.55], [-0.1, 0.55]], 'ink', 2.5, true);
  [-0.45, -0.1, 0.25].forEach(y => {
    p.line([[-0.12, y], [-0.4, y - 0.08]], 'ink', 1.5);
    p.line([[0.22, y], [0.5, y - 0.08]], 'ink', 1.5);
  });
  p.ring([0.05, 0.75], 0.2, 'ink', 2.5, true);
};

/** A mosquito pupa: a comma with a big round front and a curled tail. */
export const pupa: Glyph = p => {
  p.line([...arc([0, -0.2], 0.55, 180, 450, 14), [0.05, 0.5], [-0.15, 0.85], [-0.45, 0.8]], 'ink', 3);
  p.ring([0.15, -0.25], 0.08, 'ink', 2, true);
  p.line([[-0.2, -0.75], [-0.3, -1], [-0.1, -1]], 'ink', 2);
};

/** An adult mosquito seen from the side: body, wings, long legs, a long mouth part. */
export const mosquito: Glyph = p => {
  p.line([[-0.9, 0.05], [0.25, -0.05]], 'ink', 3.5);
  p.ring([0.38, -0.08], 0.13, 'ink', 2.5, true);
  p.line([[0.5, -0.05], [1, 0.25]], 'ink', 2);
  p.line([...arc([-0.2, -0.35], 0.45, 160, 340, 8, 0.2)], 'grid', 2, true);
  p.line([...arc([-0.35, -0.3], 0.4, 150, 330, 8, 0.18)], 'grid', 2, true);
  [-0.05, 0.1, 0.25].forEach((x, i) => {
    p.line([[x, 0], [x - 0.3 + i * 0.05, 0.45], [x - 0.5 + i * 0.25, 0.95]], 'ink', 1.5);
  });
};

/** Frog spawn (जलांडक): a jelly mass of eggs, each a ring with a dark dot. */
export const frogSpawn: Glyph = p => {
  const pts: Pt[] = [[-0.55, -0.3], [0, -0.45], [0.55, -0.3], [-0.3, 0.2], [0.3, 0.2], [0, 0.65], [-0.75, 0.35], [0.75, 0.35]];
  pts.forEach(c => {
    p.ring(c, 0.26, 'grid', 2);
    p.ring(c, 0.08, 'ink', 2, true);
  });
};

/** An embryo inside its egg: a ring with a little curled body. */
export const frogEmbryo: Glyph = p => {
  p.ring([0, 0], 0.8, 'grid', 2.5);
  p.line([...arc([0, 0], 0.35, 200, 470, 12)], 'ink', 3);
  p.ring([-0.25, -0.15], 0.14, 'ink', 2, true);
};

/** A tadpole: a round head and a long wavy tail; `legs` adds back legs. */
export const tadpole = (legs: boolean): Glyph => p => {
  p.line(arc([-0.45, 0], 0.4, 0, 360, 14, 0.32), 'ink', 3, true, 'ink');
  p.line([[-0.08, 0], [0.2, -0.12], [0.45, 0.08], [0.7, -0.1], [0.95, 0.05]], 'ink', 2.5);
  if (legs) {
    p.line([[-0.2, 0.25], [-0.05, 0.55], [-0.25, 0.7]], 'primary', 2.5);
    p.line([[-0.35, 0.28], [-0.25, 0.6], [-0.45, 0.72]], 'primary', 2.5);
  }
};

/** A frog sitting, seen from the side; `tail` adds a stub tail (a froglet, मंडूकक). */
export const frog = (tail: boolean): Glyph => p => {
  p.line([[-0.75, 0.35], ...arc([0, 0.1], 0.75, 180, 330, 10, 0.5), [0.8, 0.05], [0.6, 0.35], [-0.75, 0.35]], 'ink', 3, true);
  p.ring([0.45, -0.35], 0.14, 'ink', 2.5);
  p.line([[-0.55, 0.3], [-0.85, 0.65], [-0.2, 0.7], [-0.45, 0.4]], 'primary', 2.5);
  p.line([[0.35, 0.35], [0.3, 0.7], [0.5, 0.72]], 'primary', 2.5);
  if (tail) {
    p.line([[-0.75, 0.3], [-1, 0.15]], 'ink', 2.5);
  }
};

/** A seed cut open: the seed coat (बीजावरण) and the tiny embryo (भ्रूण) inside. */
export const seedInside: Glyph = p => {
  p.line(arc([0, 0], 1, 0, 360, 20, 0.7), 'ink', 3.5, true);
  p.line(arc([0, 0], 0.82, 0, 360, 20, 0.54), 'grid', 1.5, true);
  p.line([[-0.25, 0.25], [-0.05, -0.1], [0.25, -0.25]], 'primary', 3);
  p.ring([0.3, -0.25], 0.1, 'primary', 2, true);
};

/** A snail shell (empty spiral, no body). */
export const shell: Glyph = p => {
  const pts: Pt[] = [];
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 4.2;
    const r = 0.08 + (0.85 * i) / 40;
    pts.push([r * Math.cos(a), r * Math.sin(a) * 0.9]);
  }
  p.line(pts, 'ink', 3);
  p.line([[-0.95, 0.75], [0.95, 0.75]], 'ink', 2.5);
};

/** A baby lying down (round head, small body). */
export const baby: Glyph = p => {
  p.ring([-0.6, 0], 0.3, 'ink', 3);
  p.line([[-0.3, 0.05], [0.5, 0.05]], 'ink', 4);
  p.line([[0.5, 0.05], [0.85, -0.25]], 'ink', 3);
  p.line([[0.5, 0.05], [0.9, 0.2]], 'ink', 3);
  p.line([[-0.05, 0.05], [0.15, -0.3]], 'ink', 3);
  p.line([[-0.9, 0.45], [1, 0.45]], 'grid', 2);
};

/** A thorn on the ground (a sharp point). */
export const thorn: Glyph = p => {
  p.line([[-0.9, 0.6], [0.9, 0.6]], 'grid', 2);
  p.line([[-0.3, 0.6], [0, -0.6], [0.3, 0.6]], 'ink', 3, true, 'ink');
};

/** A silk moth cocoon: an oval wound with thread. */
export const cocoon: Glyph = p => {
  p.line(arc([0, 0], 0.6, 0, 360, 18, 0.95), 'ink', 3, true);
  [-0.5, -0.15, 0.2, 0.55].forEach(y => p.line([[-0.5, y], [0.5, y + 0.15]], 'grid', 1.5));
};
