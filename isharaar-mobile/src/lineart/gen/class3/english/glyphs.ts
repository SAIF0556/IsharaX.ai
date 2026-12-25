/**
 * Glyphs for the Class 3 English (Santoor) pictures: the book's animals, foods and things that the shared kit
 * lacks. Each draws with a `Pen` in a -1..1 box (y down); `STANDING3` lists the ones whose feet are at y = 1.
 * Colours are roles and never carry meaning alone: lessons name every colour in words.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

const oval = (c: Pt, rx: number, ry: number, n = 16): Pt[] => arc(c, rx, 0, 360, n, ry);

/** A duck swimming or standing, side view, facing right; the bottom of its body is at y = 1. */
const duck: Glyph = p => {
  p.line([[-0.62, 0.42], [-1, 0.18], [-0.72, 0.72]], 'ink', 3, true, 'tint');
  p.line(oval([-0.05, 0.62], 0.72, 0.36), 'ink', 3, true, 'tint');
  p.line([[0.35, 0.35], [0.42, 0.02]], 'ink', 3);
  p.line([[0.62, 0.38], [0.68, 0.02]], 'ink', 3);
  p.line(oval([0.55, -0.22], 0.27, 0.27, 12), 'ink', 3, true, 'tint');
  p.line([[0.78, -0.24], [1, -0.14], [0.78, -0.06]], 'accent', 2.5, true, 'accent');
  p.ring([0.6, -0.28], 0.05, 'ink', 1.5, true);
  p.line(arc([-0.15, 0.6], 0.38, 200, 330, 6, 0.18), 'ink', 2);
};

/** A small round chick with two thin legs (feet at y = 1). */
const chick: Glyph = p => {
  p.line(oval([-0.05, 0.35], 0.55, 0.45), 'ink', 3, true, 'tint');
  p.ring([0.4, -0.3], 0.3, 'ink', 3);
  p.line([[0.68, -0.34], [0.92, -0.26], [0.68, -0.18]], 'accent', 2.5, true, 'accent');
  p.ring([0.46, -0.36], 0.05, 'ink', 1.5, true);
  p.line([[-0.1, 0.78], [-0.15, 1]], 'accent', 2.5);
  p.line([[0.12, 0.78], [0.15, 1]], 'accent', 2.5);
};

/** A crayon lying flat, point to the right. */
const crayon: Glyph = p => {
  p.line([[-0.95, -0.22], [0.45, -0.22], [0.45, 0.22], [-0.95, 0.22]], 'ink', 3, true, 'tint');
  p.line([[0.45, -0.22], [0.95, 0], [0.45, 0.22]], 'ink', 3, true);
  p.line([[-0.6, -0.22], [-0.6, 0.22]], 'ink', 2);
  p.line([[0.1, -0.22], [0.1, 0.22]], 'ink', 2);
};

/** A bunch of grapes. */
const grapes: Glyph = p => {
  p.line([[0, -0.95], [0.05, -0.65]], 'ink', 3);
  p.line([[0.05, -0.8], [0.45, -0.95], [0.35, -0.7]], 'primary', 2.5, true, 'primary');
  ([[-0.3, -0.45], [0, -0.45], [0.3, -0.45], [-0.15, -0.15], [0.15, -0.15], [-0.42, -0.15], [0.42, -0.15], [0, 0.15], [-0.28, 0.15], [0.28, 0.15], [-0.14, 0.45], [0.14, 0.45], [0, 0.72]] as Pt[]).forEach(c => p.ring(c, 0.15, 'ink', 2.5));
};

/** A crab seen from above: body, eyes on stalks, claws and legs. */
const crab: Glyph = p => {
  p.line(oval([0, 0.2], 0.55, 0.35), 'ink', 3, true, 'tint');
  [-1, 1].forEach(s => {
    p.line([[0.15 * s, -0.12], [0.18 * s, -0.35]], 'ink', 2);
    p.ring([0.18 * s, -0.4], 0.06, 'ink', 1.5, true);
    p.line([[0.45 * s, 0], [0.75 * s, -0.3], [0.7 * s, -0.6]], 'ink', 3);
    p.line([[0.7 * s, -0.6], [0.95 * s, -0.75], [0.85 * s, -0.45], [0.7 * s, -0.6]], 'ink', 2.5, true, 'tint');
    [0.25, 0.4, 0.52].forEach((y, i) => p.line([[0.5 * s, y], [(0.85 + i * 0.03) * s, y + 0.25]], 'ink', 2.5));
  });
};

/** A crow standing side-on (feet at y = 1). */
const crow: Glyph = p => {
  for (let i = 0; i < 3; i++) {
    p.line([[-0.5, 0.15], [-0.95, -0.02], [-0.9, 0.22], [-0.5, 0.36]], 'ink', 3, true, 'ink');
    p.line(oval([-0.05, 0.2], 0.5, 0.32), 'ink', 3, true, 'ink');
    p.line(oval([0.42, -0.22], 0.2, 0.2, 12), 'ink', 3, true, 'ink');
  }
  p.line([[0.6, -0.28], [0.88, -0.2], [0.6, -0.13]], 'ink', 2.5, true, 'grid');
  p.ring([0.47, -0.27], 0.045, 'tint', 1.5, true);
  p.line([[-0.08, 0.5], [-0.12, 1]], 'ink', 2.5);
  p.line([[0.1, 0.5], [0.12, 1]], 'ink', 2.5);
};

/** A frock (a dress). */
const dress: Glyph = p => {
  p.line([[-0.3, -0.9], [-0.12, -0.75], [0.12, -0.75], [0.3, -0.9], [0.55, -0.6], [0.35, -0.45], [0.3, -0.2], [0.8, 0.9], [-0.8, 0.9], [-0.3, -0.2], [-0.35, -0.45], [-0.55, -0.6]], 'ink', 3, true, 'tint');
  p.line([[-0.3, -0.2], [0.3, -0.2]], 'ink', 2);
};

/** A prize cup on a stand. */
const prize: Glyph = p => {
  p.line([[-0.55, -0.85], [0.55, -0.85], [0.45, -0.2], [0.15, 0.1], [-0.15, 0.1], [-0.45, -0.2]], 'accent', 3, true, 'accent');
  p.line(arc([-0.55, -0.55], 0.25, 90, 270, 8), 'accent', 3);
  p.line(arc([0.55, -0.55], 0.25, -90, 90, 8), 'accent', 3);
  p.line([[-0.1, 0.1], [-0.1, 0.5], [0.1, 0.5], [0.1, 0.1]], 'ink', 2.5);
  p.line([[-0.45, 0.5], [0.45, 0.5], [0.45, 0.85], [-0.45, 0.85]], 'ink', 3, true);
};

/** Two cherries on stems. */
const cherry: Glyph = p => {
  p.ring([-0.4, 0.45], 0.32, 'accent', 3, false);
  p.ring([0.4, 0.5], 0.32, 'accent', 3, false);
  p.line([[-0.35, 0.13], [0.05, -0.8], [0.38, 0.18]], 'primary', 2.5);
  p.line([[0.05, -0.8], [0.45, -0.85], [0.3, -0.6]], 'primary', 2.5, true, 'primary');
};

/** A folded newspaper with a heading and lines of print. */
const newspaper: Glyph = p => {
  p.line([[-0.85, -0.7], [0.85, -0.7], [0.85, 0.75], [-0.85, 0.75]], 'ink', 3, true);
  p.text([0, -0.12], 'NEWS', 13, 'ink');
  [0.12, 0.3, 0.48].forEach(y => {
    p.line([[-0.7, y], [-0.08, y]], 'grid', 2);
    p.line([[0.08, y], [0.7, y]], 'grid', 2);
  });
};

/** A wriggly earthworm. */
const earthworm: Glyph = p => {
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => [-0.9 + i * 0.11, 0.2 + 0.25 * Math.sin(i * 0.8)]);
  p.line(pts, 'accent', 7);
  p.ring(pts[pts.length - 1] ?? [0.9, 0], 0.06, 'ink', 1.5, true);
  p.line([[-1, 0.85], [1, 0.85]], 'grid', 2);
};

/** Three small round berries with a little crown on each. */
const blueberry: Glyph = p => {
  ([[-0.38, 0.25], [0.38, 0.25], [0, -0.3]] as Pt[]).forEach(([x, y]) => {
    p.ring([x, y], 0.36, 'ink', 3);
    p.line([[x - 0.1, y - 0.06], [x, y + 0.04], [x + 0.1, y - 0.06]], 'ink', 2);
  });
};

/** A basketball: a ball under a hoop and net. */
const basketball: Glyph = p => {
  p.line([[0.55, -0.95], [0.55, 0.95]], 'ink', 3);
  p.line([[0.55, -0.6], [-0.05, -0.6]], 'ink', 3);
  p.line(oval([-0.3, -0.6], 0.28, 0.08, 12), 'accent', 3, true);
  p.line([[-0.55, -0.58], [-0.42, -0.25], [-0.18, -0.25], [-0.05, -0.58]], 'grid', 2);
  p.ring([-0.35, 0.5], 0.38, 'ink', 3);
  p.line([[-0.73, 0.5], [0.03, 0.5]], 'ink', 2);
  p.line(arc([-0.35, 0.5], 0.38, 260, 460, 8, 0.38).map(([x, y]) => [x * 0.45 - 0.19, y] as Pt), 'ink', 2);
};

/** A rainbow of three arcs over a little cloud. */
const rainbow: Glyph = p => {
  (['accent', 'primary', 'ink'] as const).forEach((role, i) => p.line(arc([0, 0.6], 0.95 - i * 0.2, 180, 360, 16), role, 3));
};

/** An ice-cream in a cone. */
const icecream: Glyph = p => {
  p.line(arc([0, -0.25], 0.45, 180, 360, 12).concat([[0.45, -0.2], [-0.45, -0.2]]), 'ink', 3, true, 'tint');
  p.line([[-0.42, -0.15], [0.42, -0.15], [0, 0.95]], 'accent', 3, true);
  p.line([[-0.2, 0.15], [0.25, -0.05]], 'accent', 1.5);
  p.line([[-0.1, 0.45], [0.15, 0.3]], 'accent', 1.5);
};

/** An orange: a ring with a small leaf. */
const orange: Glyph = p => {
  p.ring([0, 0.1], 0.75, 'accent', 3, false);
  p.line([[0, -0.65], [0.05, -0.85]], 'ink', 2.5);
  p.line([[0.05, -0.8], [0.45, -0.9], [0.3, -0.65]], 'primary', 2.5, true, 'primary');
  p.ring([0.25, -0.15], 0.06, 'accent', 1.5, true);
};

/** A box of crayons (a pack). */
const crayonPack: Glyph = p => {
  [-0.6, -0.36, -0.12, 0.12, 0.36, 0.6].forEach((x, i) => {
    const top = i % 2 ? -0.55 : -0.75;
    p.line([[x - 0.09, -0.2], [x - 0.09, top + 0.15], [x, top], [x + 0.09, top + 0.15], [x + 0.09, -0.2]], 'ink', 2.5);
  });
  p.line([[-0.8, -0.2], [0.8, -0.2], [0.8, 0.85], [-0.8, 0.85]], 'ink', 3, true, 'tint');
  p.text([0, 0.45], 'crayons', 13, 'ink');
};

/** A cricket bat, standing on its toe. */
const bat: Glyph = p => {
  p.line([[-0.05, -0.95], [0.05, -0.95], [0.06, -0.35], [-0.06, -0.35]], 'ink', 3, true);
  p.line([[-0.2, -0.35], [0.2, -0.35], [0.22, 0.9], [-0.22, 0.9]], 'ink', 3, true, 'tint');
};

/** A full sack, tied at the top. */
const sack: Glyph = p => {
  p.line([[-0.25, -0.55], [-0.7, 0.1], [-0.65, 0.85], [0.65, 0.85], [0.7, 0.1], [0.25, -0.55]], 'ink', 3, true, 'tint');
  p.line([[-0.3, -0.55], [0.3, -0.55]], 'ink', 3);
  p.line([[-0.2, -0.55], [-0.3, -0.85], [0, -0.65], [0.3, -0.85], [0.2, -0.55]], 'ink', 2.5);
};

/** A present: a box with a ribbon and a bow. */
const present: Glyph = p => {
  p.line([[-0.75, -0.3], [0.75, -0.3], [0.75, 0.85], [-0.75, 0.85]], 'ink', 3, true, 'tint');
  p.line([[-0.85, -0.55], [0.85, -0.55], [0.85, -0.3], [-0.85, -0.3]], 'ink', 3, true);
  p.line([[0, -0.55], [0, 0.85]], 'accent', 4);
  p.line([[0, -0.55], [-0.4, -0.9], [-0.35, -0.55]], 'accent', 3);
  p.line([[0, -0.55], [0.4, -0.9], [0.35, -0.55]], 'accent', 3);
};

/** A chair, side view (feet at y = 1). */
const chair: Glyph = p => {
  p.line([[-0.45, -0.95], [-0.45, 1]], 'ink', 3);
  p.line([[-0.45, 0.1], [0.5, 0.1], [0.5, 1]], 'ink', 3);
  p.line([[-0.45, -0.95], [-0.25, -0.95], [-0.25, 0.1]], 'ink', 2.5);
};

/** A sewing needle with a thread through its eye. */
const needle: Glyph = p => {
  p.line([[-0.8, 0.8], [0.7, -0.7]], 'ink', 3);
  p.line(oval([0.62, -0.62], 0.09, 0.05, 8).map(([x, y]) => [x, y] as Pt), 'ink', 2, true);
  p.line([[0.62, -0.62], [0.9, -0.9], [0.95, -0.3], [0.6, 0.1], [0.9, 0.6]], 'accent', 2);
};

/** A reel of thread. */
const thread: Glyph = p => {
  p.line([[-0.6, -0.8], [0.6, -0.8], [0.6, -0.62], [-0.6, -0.62]], 'ink', 3, true);
  p.line([[-0.6, 0.62], [0.6, 0.62], [0.6, 0.8], [-0.6, 0.8]], 'ink', 3, true);
  p.line([[-0.45, -0.62], [0.45, -0.62], [0.45, 0.62], [-0.45, 0.62]], 'accent', 3, true, 'tint');
  [-0.35, -0.1, 0.15, 0.4].forEach(y => p.line([[-0.45, y], [0.45, y + 0.12]], 'accent', 1.5));
};

/** A padlock. */
const lock: Glyph = p => {
  p.line(arc([0, -0.2], 0.42, 180, 360, 12), 'ink', 4);
  p.line([[-0.42, -0.2], [-0.42, 0]], 'ink', 4);
  p.line([[0.42, -0.2], [0.42, 0]], 'ink', 4);
  p.line([[-0.65, 0], [0.65, 0], [0.65, 0.9], [-0.65, 0.9]], 'ink', 3, true, 'tint');
  p.ring([0, 0.38], 0.1, 'ink', 2, true);
  p.line([[0, 0.45], [0, 0.68]], 'ink', 3);
};

/** A key. */
const key: Glyph = p => {
  p.ring([-0.55, 0], 0.32, 'ink', 3);
  p.line([[-0.23, 0], [0.9, 0]], 'ink', 3);
  p.line([[0.55, 0], [0.55, 0.3]], 'ink', 3);
  p.line([[0.8, 0], [0.8, 0.25]], 'ink', 3);
};

/** Two idlis on a plate. */
const idli: Glyph = p => {
  p.line(oval([0, 0.55], 0.95, 0.22), 'ink', 3, true);
  p.line(arc([-0.38, 0.45], 0.36, 180, 360, 10, 0.3).concat([[-0.02, 0.45], [-0.74, 0.45]]), 'ink', 3, true, 'tint');
  p.line(arc([0.38, 0.45], 0.36, 180, 360, 10, 0.3).concat([[0.74, 0.45], [0.02, 0.45]]), 'ink', 3, true, 'tint');
};

/** A bowl of sambar with steam. */
const sambar: Glyph = p => {
  p.line(arc([0, 0], 0.8, 0, 180, 12, 0.75).concat([[-0.8, 0]]), 'ink', 3, true);
  p.line([[-0.8, 0], [0.8, 0]], 'ink', 3);
  p.line(oval([0, 0], 0.8, 0.12), 'accent', 2, true, 'accent');
  [-0.3, 0, 0.3].forEach(x => p.line([[x, -0.25], [x + 0.08, -0.45], [x - 0.04, -0.65], [x + 0.06, -0.85]], 'grid', 2));
};

/** A coil of rope. */
const rope: Glyph = p => {
  [0.7, 0.5, 0.3].forEach(r => p.ring([0, 0.1], r, 'accent', 3));
  p.line([[0.7, 0.1], [0.85, -0.5], [0.6, -0.9]], 'accent', 3);
};

/** A leaf floating (flat, pointed both ends). */
const floatLeaf: Glyph = p => {
  p.line([...arc([0, 0.6], 1, 215, 325, 8), ...arc([0, -0.6], 1, 35, 145, 8)], 'primary', 3, true, 'primary');
  p.line([[-0.8, 0], [0.8, 0]], 'ink', 1.5);
};

/** A hunter's net on a short handle. */
const net: Glyph = p => {
  p.line([[0.9, 0.9], [0.25, 0.25]], 'ink', 3);
  p.ring([-0.2, -0.2], 0.62, 'ink', 3);
  [-0.55, -0.2, 0.15].forEach(x => p.line([[x, -0.75], [x, 0.35]], 'grid', 1.5));
  [-0.55, -0.2, 0.15].forEach(y => p.line([[-0.75, y], [0.35, y]], 'grid', 1.5));
};

/** A monkey sitting, side view, long curled tail (feet at y = 1). */
const monkey: Glyph = p => {
  p.line(oval([0, 0.35], 0.38, 0.5), 'ink', 3, true, 'tint');
  p.ring([0.1, -0.45], 0.3, 'ink', 3);
  p.ring([-0.2, -0.62], 0.1, 'ink', 2);
  p.line(oval([0.22, -0.38], 0.14, 0.11, 8), 'ink', 2, true);
  p.ring([0.15, -0.52], 0.04, 'ink', 1.5, true);
  p.line([[0.25, 0.05], [0.6, 0.35], [0.45, 0.6]], 'ink', 3);
  p.line([[0.05, 0.8], [0.35, 0.85], [0.4, 1]], 'ink', 3);
  p.line([[-0.25, 0.8], [-0.2, 1]], 'ink', 3);
  p.line([[-0.35, 0.6], [-0.75, 0.7], [-0.95, 0.4], [-0.85, 0.1], [-0.65, 0.2]], 'ink', 2.5);
};

/** A lion standing, side view, with a mane (feet at y = 1). */
const lion: Glyph = p => {
  p.line(oval([-0.1, 0.3], 0.62, 0.3), 'ink', 3, true, 'tint');
  const mane = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * 2 * Math.PI;
    const r = i % 2 ? 0.42 : 0.32;
    return [0.55 + r * Math.cos(a), -0.15 + r * Math.sin(a)] as Pt;
  });
  p.line(mane, 'accent', 2.5, true, 'accent');
  p.ring([0.58, -0.15], 0.24, 'ink', 3, false);
  p.ring([0.66, -0.2], 0.035, 'ink', 1.5, true);
  [-0.55, -0.35, 0.15, 0.35].forEach(x => p.line([[x, 0.5], [x, 1]], 'ink', 3));
  p.line([[-0.72, 0.25], [-0.95, 0.05], [-0.98, -0.15]], 'ink', 2.5);
  p.ring([-0.98, -0.2], 0.06, 'accent', 2, true);
};

/** An eagle with wide wings and a hooked beak. */
const eagle: Glyph = p => {
  p.line([[-1, -0.2], [-0.6, -0.5], [-0.2, -0.1], [0.2, -0.1], [0.6, -0.5], [1, -0.2], [0.55, 0.1], [0.25, 0.25], [0.15, 0.7], [-0.15, 0.7], [-0.25, 0.25], [-0.55, 0.1]], 'ink', 3, true, 'tint');
  p.ring([0, -0.3], 0.2, 'ink', 3, false);
  p.line([[0.12, -0.32], [0.3, -0.25], [0.15, -0.15]], 'accent', 2.5, true, 'accent');
  p.ring([0.04, -0.36], 0.035, 'ink', 1.5, true);
};

/** An open umbrella. */
const umbrella: Glyph = p => {
  p.line([...arc([0, 0], 0.95, 180, 360, 14, 0.7), [0.95, 0], [0.63, -0.08], [0.32, 0], [0, -0.08], [-0.32, 0], [-0.63, -0.08], [-0.95, 0]], 'ink', 3, true, 'tint');
  p.line([[0, -0.7], [0, -0.85]], 'ink', 3);
  p.line([[0, -0.05], [0, 0.75], ...arc([0.15, 0.75], 0.15, 180, 0, 6).slice(1)], 'ink', 3);
};

/** An egg. */
const egg: Glyph = p => p.line(arc([0, 0.15], 0.6, 180, 360, 10, 0.95).concat(arc([0, 0.15], 0.6, 0, 180, 10, 0.75)), 'ink', 3, true);

/** A spinning top: a round body, a point at the bottom and a knob on top. */
const top: Glyph = p => {
  p.line([[-0.75, -0.25], [0.75, -0.25], [0.1, 0.85], [0, 1], [-0.1, 0.85]], 'ink', 3, true, 'tint');
  p.line(arc([0, -0.25], 0.75, 180, 360, 10, 0.35), 'ink', 3);
  p.line([[-0.55, 0.05], [0.55, 0.05]], 'accent', 2.5);
  p.line([[-0.35, 0.35], [0.35, 0.35]], 'accent', 2.5);
  p.line([[-0.12, -0.5], [-0.12, -0.85], [0.12, -0.85], [0.12, -0.5]], 'ink', 3);
};

/** A paper bag standing up, with its folded base at the top (as the puppet is held). */
const paperBag: Glyph = p => {
  p.line([[-0.6, -0.55], [0.6, -0.55], [0.6, 1], [-0.6, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.6, -0.55], [-0.6, -1], [0.6, -1], [0.6, -0.55]], 'ink', 3);
};

/** A toy aeroplane, side view, nose to the right. */
const aeroplane: Glyph = p => {
  p.line([[-0.95, -0.1], [0.7, -0.15], [0.95, 0], [0.7, 0.15], [-0.85, 0.12]], 'ink', 3, true, 'tint');
  p.line([[-0.1, 0], [-0.35, 0.7], [-0.15, 0.7], [0.2, 0.05]], 'ink', 2.5, true);
  p.line([[-0.1, -0.08], [-0.3, -0.6], [-0.12, -0.6], [0.15, -0.12]], 'ink', 2.5, true);
  p.line([[-0.8, -0.1], [-0.95, -0.55], [-0.8, -0.55], [-0.6, -0.12]], 'ink', 2.5, true);
  [0.1, 0.3, 0.5].forEach(x => p.ring([x, -0.03], 0.05, 'accent', 1.5));
};

/** A toy telephone with a handset and a round dial. */
const phone: Glyph = p => {
  p.line([[-0.8, 0.9], [0.8, 0.9], [0.55, -0.15], [-0.55, -0.15]], 'ink', 3, true, 'tint');
  p.line([[-0.9, -0.3], [-0.75, -0.55], [0.75, -0.55], [0.9, -0.3], [0.6, -0.3], [0.5, -0.42], [-0.5, -0.42], [-0.6, -0.3]], 'ink', 3, true);
  p.ring([0, 0.4], 0.3, 'ink', 2.5);
  p.ring([0, 0.4], 0.08, 'accent', 2, true);
};

/** A board game: a square board with a ladder and a snake. */
const boardGame: Glyph = p => {
  p.line([[-0.9, -0.9], [0.9, -0.9], [0.9, 0.9], [-0.9, 0.9]], 'ink', 3, true, 'tint');
  [-0.45, 0, 0.45].forEach(v => {
    p.line([[v, -0.9], [v, 0.9]], 'grid', 1);
    p.line([[-0.9, v], [0.9, v]], 'grid', 1);
  });
  p.line([[-0.6, 0.7], [-0.15, -0.6]], 'ink', 2);
  p.line([[-0.4, 0.75], [0.05, -0.55]], 'ink', 2);
  [0.4, 0.05, -0.3].forEach(t => p.line([[-0.6 + 0.45 * (0.7 - t) / 1.3, t], [-0.4 + 0.45 * (0.75 - t) / 1.3, t + 0.02]], 'ink', 1.5));
  p.line([[0.6, -0.7], [0.3, -0.4], [0.65, -0.1], [0.3, 0.25], [0.6, 0.65]], 'accent', 3);
  p.ring([0.6, -0.72], 0.08, 'accent', 2, true);
};

/** A toy train: an engine with a chimney and one coach. */
const train: Glyph = p => {
  p.line([[0.1, 0.5], [0.95, 0.5], [0.95, -0.1], [0.6, -0.1], [0.6, -0.5], [0.1, -0.5]], 'ink', 3, true, 'tint');
  p.line([[0.78, -0.1], [0.78, -0.35], [0.88, -0.35], [0.88, -0.1]], 'ink', 2.5);
  p.line([[-0.95, 0.5], [-0.05, 0.5], [-0.05, -0.3], [-0.95, -0.3]], 'ink', 3, true, 'tint');
  p.line([[-0.05, 0.3], [0.1, 0.3]], 'ink', 2.5);
  ([[-0.75, -0.15], [-0.35, -0.15], [0.2, -0.35]] as const).forEach(([x, y]) => p.line([[x, y], [x + 0.25, y], [x + 0.25, y + 0.25], [x, y + 0.25]], 'ink', 2, true));
  [-0.75, -0.25, 0.3, 0.75].forEach(x => p.ring([x, 0.62], 0.13, 'ink', 2.5));
};

/** A doll in a frock. */
const doll: Glyph = p => {
  p.ring([0, -0.65], 0.25, 'ink', 3);
  p.line([[-0.25, -0.72], [-0.32, -0.35]], 'accent', 2.5);
  p.line([[0.25, -0.72], [0.32, -0.35]], 'accent', 2.5);
  p.line([[0, -0.4], [0.45, 0.5], [-0.45, 0.5]], 'ink', 3, true, 'tint');
  p.line([[-0.12, -0.2], [-0.45, 0.05]], 'ink', 2.5);
  p.line([[0.12, -0.2], [0.45, 0.05]], 'ink', 2.5);
  p.line([[-0.15, 0.5], [-0.15, 0.95]], 'ink', 2.5);
  p.line([[0.15, 0.5], [0.15, 0.95]], 'ink', 2.5);
};

/** A lioness: a lion's body with no mane (feet at y = 1). */
const lioness: Glyph = p => {
  p.line(oval([-0.1, 0.3], 0.62, 0.28), 'ink', 3, true, 'tint');
  p.ring([0.6, -0.1], 0.22, 'ink', 3);
  p.ring([0.68, -0.15], 0.035, 'ink', 1.5, true);
  p.line([[0.5, -0.3], [0.48, -0.4], [0.56, -0.32]], 'ink', 2);
  [-0.55, -0.35, 0.15, 0.35].forEach(x => p.line([[x, 0.5], [x, 1]], 'ink', 3));
  p.line([[-0.72, 0.25], [-0.95, 0.05], [-0.98, -0.15]], 'ink', 2.5);
};

/** A peacock with its tail spread in a fan (feet at y = 1). */
const peacock: Glyph = p => {
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI * (1.05 + (i / 8) * 0.9);
    const tip: Pt = [-0.15 + 0.95 * Math.cos(a), 0.25 + 0.95 * Math.sin(a)];
    p.line([[-0.15, 0.25], tip], 'ink', 1.5);
    p.ring(tip, 0.09, 'accent', 2, true);
  }
  p.line(oval([0.05, 0.35], 0.3, 0.22), 'ink', 3, true, 'tint');
  p.line([[0.25, 0.2], [0.42, -0.35]], 'ink', 3);
  p.ring([0.46, -0.42], 0.1, 'ink', 2.5);
  p.line([[0.55, -0.42], [0.68, -0.38]], 'accent', 2);
  p.line([[0.44, -0.52], [0.4, -0.7], [0.5, -0.66]], 'accent', 1.5);
  p.line([[0, 0.55], [0, 1]], 'ink', 2.5);
  p.line([[0.12, 0.55], [0.15, 1]], 'ink', 2.5);
};

/** A peahen: a plain body and a short tail (feet at y = 1). */
const peahen: Glyph = p => {
  p.line(oval([0, 0.35], 0.4, 0.25), 'ink', 3, true, 'tint');
  p.line([[-0.38, 0.3], [-0.75, 0.15], [-0.7, 0.4], [-0.38, 0.42]], 'ink', 2.5);
  p.line([[0.3, 0.2], [0.42, -0.3]], 'ink', 3);
  p.ring([0.46, -0.38], 0.1, 'ink', 2.5);
  p.line([[0.55, -0.38], [0.68, -0.34]], 'accent', 2);
  p.line([[0.44, -0.48], [0.4, -0.64], [0.5, -0.6]], 'accent', 1.5);
  p.line([[-0.05, 0.6], [-0.05, 1]], 'ink', 2.5);
  p.line([[0.1, 0.6], [0.12, 1]], 'ink', 2.5);
};

/** A feather. */
const feather: Glyph = p => {
  p.line([[-0.6, 0.9], [0.6, -0.9]], 'ink', 2.5);
  p.line([[-0.35, 0.5], [-0.55, 0.05], [-0.1, -0.55], [0.6, -0.9], [0.45, -0.2], [0.05, 0.4], [-0.35, 0.5]], 'ink', 2.5, true, 'tint');
};

/** An eraser. */
const eraser: Glyph = p => {
  p.line([[-0.9, -0.1], [0.5, -0.45], [0.9, 0.05], [-0.5, 0.45]], 'ink', 3, true, 'tint');
  p.line([[0.1, -0.35], [0.5, 0.15]], 'ink', 2);
};

/** A stalk of wheat. */
const wheat: Glyph = p => {
  p.line([[0, 1], [0, -0.3]], 'ink', 2.5);
  for (let i = 0; i < 4; i++) {
    const y = -0.35 - i * 0.18;
    p.line(oval([-0.1, y], 0.1, 0.06, 8), 'accent', 2, true, 'accent');
    p.line(oval([0.1, y], 0.1, 0.06, 8), 'accent', 2, true, 'accent');
  }
  p.line([[0, 0.3], [-0.35, 0.05]], 'ink', 2);
};

/** A round chapatti with brown spots. */
const roti: Glyph = p => {
  p.line(oval([0, 0], 0.95, 0.5), 'ink', 3, true, 'tint');
  ([[-0.4, -0.1], [0.2, 0.15], [0.5, -0.15], [-0.1, 0.25]] as const).forEach(c => p.ring([c[0], c[1]], 0.06, 'accent', 1.5, true));
};

/** A plum with a leaf. */
const plum: Glyph = p => {
  p.line(oval([0, 0.15], 0.7, 0.75), 'ink', 3, true, 'tint');
  p.line([[0, -0.6], [0.05, -0.85]], 'ink', 2.5);
  p.line([[0.05, -0.8], [0.45, -0.95], [0.6, -0.7], [0.05, -0.8]], 'ink', 2, true);
};

/** A folded blanket with checks. */
const blanket: Glyph = p => {
  p.line([[-0.9, -0.5], [0.9, -0.5], [0.9, 0.5], [-0.9, 0.5]], 'ink', 3, true, 'tint');
  [-0.45, 0, 0.45].forEach(x => p.line([[x, -0.5], [x, 0.5]], 'accent', 1.5));
  p.line([[-0.9, 0], [0.9, 0]], 'accent', 1.5);
};

/** A round laddoo with little grains. */
const laddoo: Glyph = p => {
  p.line(oval([0, 0], 0.9, 0.9), 'ink', 3, true, 'tint');
  ([[-0.4, -0.3], [0.3, -0.4], [0.1, 0.1], [-0.3, 0.4], [0.45, 0.35], [-0.55, 0.05]] as const).forEach(c => p.ring([c[0], c[1]], 0.06, 'accent', 1.5, true));
};

/** A whole watermelon with stripes. */
const watermelon: Glyph = p => {
  p.line(oval([0, 0.1], 0.95, 0.7), 'ink', 3, true, 'tint');
  [-0.5, 0, 0.5].forEach(x => p.line([[x, -0.55], [x * 1.15, 0.1], [x, 0.75]], 'primary', 2));
};

/** A papaya, long and round, cut open to show its seeds. */
const papaya: Glyph = p => {
  p.line(oval([0, 0], 0.55, 0.95), 'ink', 3, true, 'tint');
  p.line(oval([0, 0.1], 0.25, 0.5, 10), 'accent', 2, true);
  ([[0, -0.15], [0.08, 0.1], [-0.08, 0.25], [0, 0.4]] as const).forEach(c => p.ring([c[0], c[1]], 0.05, 'ink', 1.5, true));
};

/** Half a lemon, showing its segments. */
const lemon: Glyph = p => {
  p.ring([0, 0], 0.8, 'ink', 3);
  p.ring([0, 0], 0.62, 'accent', 2);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * 2 * Math.PI;
    p.line([[0, 0], [0.62 * Math.cos(a), 0.62 * Math.sin(a)]], 'accent', 1.5);
  }
};

/** A folded handkerchief with a border. */
const hanky: Glyph = p => {
  p.line([[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8]], 'ink', 3, true, 'tint');
  p.line([[-0.6, -0.6], [0.6, -0.6], [0.6, 0.6], [-0.6, 0.6]], 'accent', 1.5, true);
};

/** A rabbit sitting, with long ears and a puff of tail (feet at y = 1). */
const rabbit: Glyph = p => {
  p.line(oval([-0.1, 0.45], 0.55, 0.45), 'ink', 3, true, 'tint');
  p.ring([0.5, -0.05], 0.25, 'ink', 3);
  p.line(oval([0.42, -0.6], 0.07, 0.3, 10), 'ink', 2.5, true);
  p.line(oval([0.6, -0.58], 0.07, 0.3, 10), 'ink', 2.5, true);
  p.ring([0.58, -0.08], 0.035, 'ink', 1.5, true);
  p.ring([-0.68, 0.4], 0.12, 'ink', 2.5);
  p.line([[0.2, 0.85], [0.45, 1]], 'ink', 3);
};

/** A tortoise: a domed shell, a head and short legs (feet at y = 1). */
const tortoise: Glyph = p => {
  p.line([...arc([0, 0.65], 0.75, 180, 360, 12, 0.75), [0.75, 0.65]], 'ink', 3, true, 'tint');
  p.line([[-0.35, 0.1], [-0.2, 0.4], [0.2, 0.4], [0.35, 0.1]], 'accent', 2);
  p.line([[0.72, 0.55], [0.95, 0.4], [1, 0.55], [0.8, 0.7]], 'ink', 2.5, true);
  [-0.5, 0.45].forEach(x => p.line([[x, 0.7], [x, 1]], 'ink', 3));
  p.line([[-0.75, 0.65], [-0.92, 0.75]], 'ink', 2);
};

/** A mango: a fat curved oval with a short stalk and a leaf. */
const mango: Glyph = p => {
  const body: Pt[] = Array.from({ length: 20 }, (_, k) => {
    const a = (k / 20) * 2 * Math.PI;
    const x = 0.62 * Math.cos(a) + 0.18 * Math.sin(a) * Math.sin(a) - 0.06;
    const y = 0.82 * Math.sin(a) + 0.05;
    const r = (20 * Math.PI) / 180;
    return [x * Math.cos(r) - y * Math.sin(r), x * Math.sin(r) + y * Math.cos(r)];
  });
  p.line(body, 'ink', 3, true, 'tint');
  p.line([[0.2, -0.72], [0.25, -0.95]], 'ink', 2.5);
  p.line([[0.25, -0.9], [0.65, -1], [0.55, -0.75]], 'primary', 2.5, true, 'primary');
};

/** A guava: round, with a small crown at the bottom. */
const guava: Glyph = p => {
  p.line(oval([0, 0], 0.75, 0.8), 'ink', 3, true, 'tint');
  p.line([[-0.15, 0.8], [0, 0.65], [0.15, 0.8]], 'ink', 2);
  p.line([[0, -0.8], [0.05, -0.98]], 'ink', 2.5);
};

/** A jackfruit: a big oval covered in small bumps. */
const jackfruit: Glyph = p => {
  p.line(oval([0, 0.05], 0.65, 0.92), 'ink', 3, true, 'tint');
  for (let r = -2; r <= 2; r++) {
    for (let c = -1; c <= 1; c++) {
      p.line([[c * 0.3 - 0.06, r * 0.3 + 0.1], [c * 0.3, r * 0.3 + 0.02], [c * 0.3 + 0.06, r * 0.3 + 0.1]], 'accent', 1.5);
    }
  }
};

/** A samosa: a fat triangle with a crimped edge. */
const samosa: Glyph = p => {
  p.line([[-0.9, 0.7], [0, -0.85], [0.9, 0.7]], 'ink', 3, true, 'tint');
  p.line([[-0.6, 0.7], [-0.5, 0.55], [-0.3, 0.7], [-0.15, 0.55], [0, 0.7], [0.15, 0.55], [0.3, 0.7], [0.5, 0.55], [0.6, 0.7]], 'accent', 1.5);
};

/** A vada: a round ring with a hole. */
const vada: Glyph = p => {
  p.line(oval([0, 0], 0.9, 0.7), 'ink', 3, true, 'tint');
  p.line(oval([0, 0], 0.22, 0.17, 10), 'ink', 2.5, true);
};

/** A packet of chips. */
const chips: Glyph = p => {
  p.line([[-0.6, -0.9], [0.6, -0.9], [0.7, 0.9], [-0.7, 0.9]], 'ink', 3, true, 'tint');
  p.line(oval([0, 0.05], 0.3, 0.22, 10), 'accent', 2, true);
  p.line([[-0.6, -0.7], [0.6, -0.7]], 'ink', 1.5);
};

/** A jug with a handle and a spout. */
const jug: Glyph = p => {
  p.line([[-0.5, -0.8], [0.45, -0.8], [0.55, 0.9], [-0.6, 0.9]], 'ink', 3, true, 'tint');
  p.line([[-0.5, -0.8], [-0.78, -0.95]], 'ink', 3);
  p.line([[0.48, -0.5], [0.9, -0.4], [0.9, 0.3], [0.52, 0.4]], 'ink', 3);
  p.line([[-0.53, -0.3], [0.47, -0.3]], 'primary', 1.5);
};

/** A television on short legs. */
const tv: Glyph = p => {
  p.line([[-0.95, -0.7], [0.95, -0.7], [0.95, 0.6], [-0.95, 0.6]], 'ink', 3, true);
  p.line([[-0.8, -0.55], [0.8, -0.55], [0.8, 0.45], [-0.8, 0.45]], 'ink', 2, true, 'tint');
  p.line([[-0.5, 0.6], [-0.65, 0.9]], 'ink', 3);
  p.line([[0.5, 0.6], [0.65, 0.9]], 'ink', 3);
};

/** A pen lying flat, nib to the right. */
const pen: Glyph = p => {
  p.line([[-0.95, -0.14], [0.5, -0.14], [0.5, 0.14], [-0.95, 0.14]], 'ink', 3, true, 'tint');
  p.line([[0.5, -0.14], [0.95, 0], [0.5, 0.14]], 'ink', 2.5, true);
  p.line([[-0.6, -0.14], [-0.2, -0.3], [-0.2, -0.14]], 'ink', 2);
};

/** A sunflower on a stalk with two leaves (stalk foot at y = 1). */
const sunflower: Glyph = p => {
  p.line([[0, 1], [0, -0.2]], 'primary', 3);
  p.line([[0, 0.5], [-0.4, 0.3], [-0.05, 0.4]], 'primary', 2.5, true, 'primary');
  p.line([[0, 0.65], [0.4, 0.45], [0.05, 0.55]], 'primary', 2.5, true, 'primary');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 2 * Math.PI;
    p.ring([0.42 * Math.cos(a), -0.55 + 0.42 * Math.sin(a)], 0.14, 'accent', 2);
  }
  p.ring([0, -0.55], 0.28, 'ink', 3, true);
};

/** A pair of sunglasses with dark lenses. */
const sunglasses: Glyph = p => {
  p.line(oval([-0.45, 0.05], 0.38, 0.3, 12), 'ink', 3, true, 'ink');
  p.line(oval([0.45, 0.05], 0.38, 0.3, 12), 'ink', 3, true, 'ink');
  p.line([[-0.08, -0.05], [0.08, -0.05]], 'ink', 3);
  p.line([[-0.83, -0.05], [-1, -0.25]], 'ink', 2.5);
  p.line([[0.83, -0.05], [1, -0.25]], 'ink', 2.5);
};

/** A dustbin with a lid (bottom at y = 1). */
const dustbin: Glyph = p => {
  p.line([[-0.6, -0.6], [0.6, -0.6], [0.48, 1], [-0.48, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.72, -0.6], [0.72, -0.6], [0.72, -0.78], [-0.72, -0.78]], 'ink', 3, true);
  p.line([[-0.15, -0.78], [-0.15, -0.92], [0.15, -0.92], [0.15, -0.78]], 'ink', 2.5);
  [-0.25, 0, 0.25].forEach(x => p.line([[x, -0.35], [x * 0.85, 0.8]], 'ink', 1.5));
};

/** A roller skate seen from the side (wheels at y = 1). */
const skate: Glyph = p => {
  p.line([[-0.7, -0.8], [-0.2, -0.8], [-0.2, 0.1], [0.8, 0.2], [0.85, 0.6], [-0.75, 0.6]], 'ink', 3, true, 'tint');
  [-0.45, 0.5].forEach(x => p.ring([x, 0.82], 0.18, 'ink', 3));
  [-0.55, -0.4, -0.25].forEach(y => p.line([[-0.6, y], [-0.3, y]], 'accent', 1.5));
};

/** A short flight of stairs going up to the right (bottom at y = 1). */
const stairs: Glyph = p => {
  p.line([[-1, 1], [-1, 0.5], [-0.5, 0.5], [-0.5, 0], [0, 0], [0, -0.5], [0.5, -0.5], [0.5, -1], [1, -1], [1, 1]], 'ink', 3, true, 'tint');
};

/** A pencil sharpener: a small block with a hole and a blade. */
const sharpener: Glyph = p => {
  p.line([[-0.7, -0.5], [0.7, -0.5], [0.7, 0.5], [-0.7, 0.5]], 'ink', 3, true, 'tint');
  p.ring([-0.15, 0], 0.22, 'ink', 2.5);
  p.line([[0.25, -0.35], [0.5, -0.35], [0.5, 0.35], [0.25, 0.35]], 'accent', 2, true);
};

/** An open pencil box with a pencil inside. */
const pencilBox: Glyph = p => {
  p.line([[-0.95, -0.1], [0.95, -0.1], [0.95, 0.45], [-0.95, 0.45]], 'ink', 3, true, 'tint');
  p.line([[-0.95, -0.1], [-0.85, -0.55], [0.85, -0.55], [0.95, -0.1]], 'ink', 2.5);
  p.line([[-0.7, 0.18], [0.45, 0.18]], 'ink', 3);
  p.line([[0.45, 0.1], [0.65, 0.18], [0.45, 0.26]], 'ink', 2, true);
};

/** A camera with a lens and a button. */
const camera: Glyph = p => {
  p.line([[-0.9, -0.45], [-0.35, -0.45], [-0.25, -0.7], [0.25, -0.7], [0.35, -0.45], [0.9, -0.45], [0.9, 0.65], [-0.9, 0.65]], 'ink', 3, true, 'tint');
  p.ring([0, 0.1], 0.38, 'ink', 3);
  p.ring([0, 0.1], 0.18, 'accent', 2);
  p.line([[0.55, -0.3], [0.75, -0.3]], 'accent', 3);
};

/** A crescent (thin) moon. */
const crescent: Glyph = p => {
  const outer = arc([0, 0], 0.9, 60, 300, 14);
  const inner = arc([0.35, 0], 0.72, 285, 75, 12, 0.78);
  p.line([...outer, ...inner], 'ink', 3, true, 'tint');
};

/** A rocket standing upright with fins and a window (bottom at y = 1). */
const rocket: Glyph = p => {
  p.line([[0, -1], [0.3, -0.55], [0.3, 0.6], [-0.3, 0.6], [-0.3, -0.55]], 'ink', 3, true, 'tint');
  p.ring([0, -0.2], 0.13, 'accent', 2.5);
  p.line([[-0.3, 0.2], [-0.6, 0.75], [-0.3, 0.6]], 'ink', 2.5, true);
  p.line([[0.3, 0.2], [0.6, 0.75], [0.3, 0.6]], 'ink', 2.5, true);
  p.line([[-0.15, 0.6], [0, 1], [0.15, 0.6]], 'accent', 2.5, true, 'accent');
};

/** A Moon lander: a box body on four thin legs (feet at y = 1). */
const lander: Glyph = p => {
  p.line([[-0.5, -0.4], [0.5, -0.4], [0.5, 0.3], [-0.5, 0.3]], 'ink', 3, true, 'tint');
  p.line([[0, -0.4], [0, -0.7]], 'ink', 2);
  p.line([[-0.25, -0.75], [0.25, -0.75]], 'ink', 2.5);
  p.line([[-0.5, 0.2], [-0.85, 1]], 'ink', 2.5);
  p.line([[0.5, 0.2], [0.85, 1]], 'ink', 2.5);
  p.line([[-0.25, 0.3], [-0.35, 1]], 'ink', 2);
  p.line([[0.25, 0.3], [0.35, 1]], 'ink', 2);
  [-0.85, 0.85].forEach(x => p.line([[x - 0.12, 1], [x + 0.12, 1]], 'ink', 2.5));
};

/** Glyphs of this unit by name. */
export const G3 = { duck, duckling: duck, chick, crayon, grapes, crab, crow, dress, prize, cherry, newspaper, earthworm, blueberry, basketball, rainbow, icecream, orange, crayonPack, bat, sack, present, chair, needle, thread, lock, key, idli, sambar, rope, floatLeaf, net, monkey, lion, eagle, umbrella, egg, top, paperBag, aeroplane, phone, boardGame, train, doll, lioness, peacock, peahen, feather, eraser, wheat, roti, plum, blanket, laddoo, watermelon, papaya, lemon, hanky, rabbit, tortoise, mango, guava, jackfruit, samosa, vada, chips, jug, tv, pen, sunflower, sunglasses, dustbin, skate, stairs, sharpener, pencilBox, camera, crescent, rocket, lander } satisfies Record<string, Glyph>;
export type G3Name = keyof typeof G3;

/** Glyphs whose feet (or bottom) sit on `at`. */
export const STANDING3 = new Set<G3Name>(['duck', 'duckling', 'chick', 'crow', 'chair', 'monkey', 'lion', 'lioness', 'peacock', 'peahen', 'wheat', 'rabbit', 'tortoise', 'sunflower', 'dustbin', 'skate', 'stairs', 'rocket', 'lander']);
