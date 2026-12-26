/**
 * Glyphs for the Class 5 English (Santoor) words that the shared kit cannot draw: things, animals and places
 * from the poems, stories and exercises. Each draws in the unit box (-1..1, y down); draw them with
 * `pic(d, word, ...)` or `draw(d, name, ...)` from `./kit`. A few generic shapes follow the Class 4 English glyphs,
 * so the books of the series look alike.
 */
import { arc, type Glyph, type Pen } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

const oval = (c: Pt, rx: number, ry: number, n = 16): Pt[] => arc(c, rx, 0, 360, n, ry);
const wheels = (p: Pen, xs: number[], r = 0.2, y = 1 - r): void => xs.forEach(x => p.ring([x, y], r, 'ink', 3));

// ---------------------------------------------------------------------------------------------------
// Home things.

/** Spectacles seen from the front: two round lenses, a bridge, and the two arms. */
const spectacles: Glyph = p => {
  [-0.48, 0.48].forEach(x => p.ring([x, 0.05], 0.36, 'ink', 3));
  p.line([[-0.12, 0], [0, -0.12], [0.12, 0]], 'ink', 3);
  p.line([[-0.84, -0.02], [-1, -0.22]], 'ink', 3);
  p.line([[0.84, -0.02], [1, -0.22]], 'ink', 3);
};
/** A folded newspaper: a headline, a photo box and lines of print. */
const newspaper: Glyph = p => {
  p.line([[-0.75, -0.95], [0.75, -0.95], [0.75, 0.95], [-0.75, 0.95]], 'ink', 3, true, 'tint');
  p.line([[-0.6, -0.72], [0.6, -0.72]], 'ink', 5);
  p.line([[-0.6, -0.5], [-0.05, -0.5], [-0.05, 0.05], [-0.6, 0.05]], 'ink', 2, true);
  [-0.45, -0.25, -0.05].forEach(y => p.line([[0.08, y], [0.6, y]], 'grid', 2));
  [0.25, 0.45, 0.65].forEach(y => p.line([[-0.6, y], [0.6, y]], 'grid', 2));
};
/** A television on a small stand. */
const tv: Glyph = p => {
  p.line([[-0.95, -0.7], [0.95, -0.7], [0.95, 0.55], [-0.95, 0.55]], 'ink', 3, true);
  p.line([[-0.8, -0.57], [0.8, -0.57], [0.8, 0.42], [-0.8, 0.42]], 'grid', 2, true, 'tint');
  p.line([[-0.3, 0.55], [-0.45, 0.9]], 'ink', 3);
  p.line([[0.3, 0.55], [0.45, 0.9]], 'ink', 3);
  p.line([[-0.6, 0.9], [0.6, 0.9]], 'ink', 3);
};
/** A window with four panes and a sill. */
const window: Glyph = p => {
  p.line([[-0.8, -0.85], [0.8, -0.85], [0.8, 0.8], [-0.8, 0.8]], 'ink', 3, true);
  p.line([[0, -0.85], [0, 0.8]], 'ink', 2);
  p.line([[-0.8, 0], [0.8, 0]], 'ink', 2);
  p.line([[-0.95, 0.9], [0.95, 0.9]], 'ink', 4);
};
/** A chair seen from the side; it stands on `at`. */
const chair: Glyph = p => {
  p.line([[-0.45, -0.95], [-0.45, 1]], 'ink', 3.5);
  p.line([[-0.45, 0.15], [0.55, 0.15], [0.55, 1]], 'ink', 3.5);
  p.line([[-0.45, -0.95], [-0.15, -0.95], [-0.15, 0.15]], 'ink', 3);
};
/** A chopping board with a carrot and a tomato on it (no knife). */
const board: Glyph = p => {
  p.line([[-0.95, 0.35], [0.8, 0.35], [0.8, 0.75], [-0.95, 0.75]], 'ink', 3, true, 'tint');
  p.line([[0.8, 0.5], [1, 0.5], [1, 0.6], [0.8, 0.6]], 'ink', 2.5, true);
  p.line([[-0.85, 0.2], [-0.05, 0.05], [-0.1, 0.25]], 'accent', 3, true, 'accent');
  p.line([[-0.05, 0.05], [0.1, -0.12]], 'primary', 2.5);
  p.line([[-0.05, 0.1], [0.12, 0.05]], 'primary', 2.5);
  p.line(oval([0.45, 0.05], 0.25, 0.22), 'accent', 3, true, 'accent');
  p.line([[0.35, -0.17], [0.45, -0.1], [0.55, -0.17]], 'primary', 2.5);
};
/** A cloth with a fold line and a fringe (a towel, a handkerchief, a bedsheet: the caller sets the size). */
const cloth: Glyph = p => {
  p.line([[-0.85, -0.85], [0.85, -0.85], [0.85, 0.85], [-0.85, 0.85]], 'ink', 3, true, 'tint');
  p.line([[-0.85, 0], [0.85, 0]], 'grid', 2);
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(x => p.line([[x, 0.85], [x, 1]], 'ink', 2));
};

// ---------------------------------------------------------------------------------------------------
// Things that come in pairs.

const shoes: Glyph = p => {
  [-0.53, 0.53].forEach(dx => {
    p.line([[dx - 0.38, 0.6], [dx - 0.38, 0.15], [dx - 0.12, 0.15], [dx, 0.32], [dx + 0.34, 0.4], [dx + 0.4, 0.6]], 'ink', 3, true, 'tint');
  });
};
const socks: Glyph = p => {
  [-0.7, 0.05].forEach(x => {
    p.line([[x - 0.2, -0.85], [x + 0.15, -0.85], [x + 0.15, 0.35], [x + 0.55, 0.45], [x + 0.6, 0.75], [x + 0.1, 0.8], [x - 0.2, 0.55]], 'ink', 3, true, 'tint');
    p.line([[x - 0.2, -0.6], [x + 0.15, -0.6]], 'accent', 2.5);
  });
};
const trousers: Glyph = p => {
  p.line([[-0.55, -0.9], [0.55, -0.9], [0.62, 0.95], [0.15, 0.95], [0, -0.25], [-0.15, 0.95], [-0.62, 0.95]], 'ink', 3, true, 'tint');
  p.line([[-0.55, -0.72], [0.55, -0.72]], 'ink', 2);
};
const gloves: Glyph = p => {
  [-0.62, 0.2].forEach(x => {
    p.line([[x - 0.25, 0.9], [x - 0.25, -0.5], [x - 0.1, -0.8], [x + 0.15, -0.8], [x + 0.28, -0.5], [x + 0.28, 0.9]], 'ink', 3, true, 'tint');
    p.line([[x + 0.28, 0.0], [x + 0.5, -0.25], [x + 0.6, -0.1], [x + 0.28, 0.3]], 'ink', 3);
    p.line([[x - 0.25, 0.6], [x + 0.28, 0.6]], 'accent', 2.5);
  });
};
const earrings: Glyph = p => {
  [-0.45, 0.45].forEach(x => {
    p.line(arc([x, -0.7], 0.14, 180, 400, 8), 'ink', 2.5);
    p.line([[x, -0.56], [x, -0.3]], 'ink', 2);
    p.line([[x, -0.3], [x + 0.22, 0.15], [x, 0.55], [x - 0.22, 0.15]], 'accent', 2.5, true, 'accent');
    p.ring([x, 0.75], 0.1, 'accent', 2.5);
  });
};
const rackets: Glyph = p => {
  [-0.42, 0.42].forEach(x => {
    p.line(oval([x, -0.45], 0.3, 0.45), 'ink', 3, true);
    [-0.12, 0.12].forEach(dx => p.line([[x + dx, -0.82], [x + dx, -0.08]], 'grid', 1.5));
    [-0.6, -0.3].forEach(y => p.line([[x - 0.27, y], [x + 0.27, y]], 'grid', 1.5));
    p.line([[x, 0], [x, 0.95]], 'ink', 4);
  });
};

// ---------------------------------------------------------------------------------------------------
// Fruit and vegetables.

const onion: Glyph = p => {
  p.line([[0, -0.6] as Pt, ...arc([0, 0.25], 0.62, -50, 230, 14, 0.6)], 'accent', 3, true, 'tint');
  p.line(arc([0, 0.25], 0.32, -70, 70, 6, 0.55), 'accent', 1.5);
  p.line(arc([0, 0.25], 0.32, 110, 250, 6, 0.55), 'accent', 1.5);
  p.line([[0, -0.6], [-0.12, -0.95]], 'primary', 2.5);
  p.line([[0, -0.6], [0.14, -0.95]], 'primary', 2.5);
  [-0.12, 0, 0.12].forEach(x => p.line([[x, 0.84], [x * 1.6, 0.98]], 'ink', 1.5));
};
const tomato: Glyph = p => {
  p.line(oval([0, 0.15], 0.75, 0.62), 'accent', 3, true, 'accent');
  p.line([[-0.35, -0.5], [0, -0.35], [0.35, -0.5], [0.15, -0.3], [0, -0.6], [-0.15, -0.3]], 'primary', 2.5, true);
};
const cherry: Glyph = p => {
  p.ring([-0.38, 0.5], 0.3, 'accent', 3, true);
  p.ring([0.38, 0.58], 0.3, 'accent', 3, true);
  p.line([[-0.38, 0.2], [0.02, -0.75]], 'primary', 2.5);
  p.line([[0.38, 0.28], [0.02, -0.75]], 'primary', 2.5);
  p.line([[0.02, -0.75], [0.4, -0.9], [0.5, -0.65], [0.1, -0.7]], 'primary', 2, true, 'tint');
};
const strawberry: Glyph = p => {
  p.line([[-0.62, -0.3], [0.62, -0.3], [0.55, 0.15], [0.3, 0.6], [0, 0.92], [-0.3, 0.6], [-0.55, 0.15]], 'accent', 3, true, 'tint');
  ([[-0.3, -0.05], [0.05, 0.0], [0.35, -0.05], [-0.15, 0.3], [0.2, 0.32], [0, 0.6]] as Pt[]).forEach(c => p.ring(c, 0.05, 'ink', 1.5, true));
  p.line([[-0.55, -0.3], [-0.35, -0.62], [-0.15, -0.38], [0, -0.75], [0.15, -0.38], [0.35, -0.62], [0.55, -0.3]], 'primary', 2.5);
};
const watermelon: Glyph = p => {
  p.line(oval([0, 0.1], 0.95, 0.68, 20), 'primary', 3, true, 'tint');
  p.line(arc([0, 0.1], 0.35, -90, 90, 8, 0.68), 'primary', 2);
  p.line(arc([0, 0.1], 0.35, 90, 270, 8, 0.68), 'primary', 2);
  p.line(arc([0, 0.1], 0.7, -80, 80, 8, 0.66), 'primary', 2);
  p.line(arc([0, 0.1], 0.7, 100, 260, 8, 0.66), 'primary', 2);
};

// ---------------------------------------------------------------------------------------------------
// Animals (they stand on `at`).

/** A hare (a rabbit-like animal): long ears, a round tail. */
const hare: Glyph = p => {
  p.line(oval([-0.1, 0.55], 0.5, 0.4), 'ink', 3, true, 'tint');
  p.ring([0.45, 0.1], 0.25, 'ink', 3);
  p.line([[0.36, -0.1], [0.26, -0.8], [0.4, -0.82], [0.48, -0.12]], 'ink', 2.5, true);
  p.line([[0.52, -0.12], [0.62, -0.78], [0.74, -0.74], [0.62, -0.08]], 'ink', 2.5, true);
  p.ring([0.55, 0.06], 0.04, 'ink', 1.5, true);
  p.ring([-0.62, 0.42], 0.11, 'ink', 2.5);
  p.line([[-0.35, 0.95], [0.25, 0.95]], 'ink', 3);
};
/** A squirrel sitting up, its bushy tail curled behind. */
const squirrel: Glyph = p => {
  p.line([[-0.15, 0.85], [-0.7, 0.25], [-0.8, -0.45], [-0.45, -0.85], [-0.18, -0.6], [-0.42, -0.2], [-0.25, 0.3]], 'accent', 2.5, true, 'tint');
  p.line(oval([0.1, 0.45], 0.32, 0.45), 'ink', 3, true);
  p.ring([0.35, -0.15], 0.22, 'ink', 3);
  p.line([[0.25, -0.33], [0.3, -0.5], [0.4, -0.35]], 'ink', 2);
  p.ring([0.42, -0.18], 0.035, 'ink', 1.5, true);
  p.line([[0, 0.95], [0.38, 0.95]], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// Vehicles.

/** A scooter with a small basket in front of the handle. */
const scooter: Glyph = p => {
  p.line([[-0.85, 0.55], [-0.85, 0.1], [-0.2, 0.1], [0.1, 0.55]], 'ink', 3, true, 'tint');
  p.line([[-0.75, 0.1], [-0.6, -0.1], [-0.15, -0.1], [-0.2, 0.1]], 'ink', 3, true);
  p.line([[0.1, 0.55], [0.55, -0.7]], 'ink', 3.5);
  p.line([[0.4, -0.75], [0.75, -0.65]], 'ink', 3.5);
  p.line([[0.55, -0.5], [0.95, -0.5], [0.88, -0.2], [0.58, -0.2]], 'accent', 2.5, true);
  p.line([[0.62, 0.0], [0.62, 0.25]], 'ink', 2);
  wheels(p, [-0.6, 0.62], 0.22, 0.75);
};
const car: Glyph = p => {
  p.line([[-0.95, 0.15], [-0.6, 0.15], [-0.4, -0.25], [0.35, -0.25], [0.6, 0.15], [0.95, 0.2], [0.95, 0.75], [-0.95, 0.75]], 'ink', 3, true);
  p.line([[-0.05, -0.25], [-0.05, 0.15]], 'ink', 2);
  wheels(p, [-0.55, 0.55], 0.22);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 2: Gone with the Scooter.

/** A hockey stick: a long handle and a curved, flat blade at the foot. */
const hockeyStick: Glyph = p => {
  p.line([[0.35, -0.95], [-0.15, 0.7]], 'ink', 4);
  p.line([[-0.15, 0.7], [-0.25, 0.92], [-0.6, 0.95], [-0.62, 0.8], [-0.32, 0.75]], 'ink', 3.5);
  p.line([[0.28, -0.75], [0.18, -0.4]], 'accent', 5);
};
/** A garden gate with bars. */
const gate: Glyph = p => {
  p.line([[-0.9, 1], [-0.9, -0.8]], 'ink', 4);
  p.line([[0.9, 1], [0.9, -0.8]], 'ink', 4);
  p.line([[-0.75, -0.55], [0.75, -0.55]], 'ink', 3);
  p.line([[-0.75, 0.75], [0.75, 0.75]], 'ink', 3);
  [-0.5, -0.17, 0.17, 0.5].forEach(x => p.line([[x, -0.7], [x, 0.85]], 'ink', 2.5));
};
/** A short wooden fence. */
const fence: Glyph = p => {
  [-0.8, -0.4, 0, 0.4, 0.8].forEach(x => p.line([[x - 0.12, 1], [x - 0.12, -0.5], [x, -0.75], [x + 0.12, -0.5], [x + 0.12, 1]], 'ink', 2.5, true));
  [-0.2, 0.5].forEach(y => p.line([[-1, y], [1, y]], 'ink', 2.5));
};
/** A round bush of leaves. */
const bush: Glyph = p => {
  p.line([...arc([-0.45, 0.35], 0.5, 90, 270, 8), ...arc([0, -0.05], 0.55, 180, 360, 10), ...arc([0.5, 0.35], 0.5, 270, 450, 8)], 'primary', 3, true, 'tint');
  p.line([[-0.9, 0.85], [0.9, 0.85]], 'ink', 2);
};
/** A heap of dry leaves; it stands on `at`. */
const leafHeap: Glyph = p => {
  p.line([...arc([0, 1], 0.95, 180, 360, 14, 0.9)], 'accent', 3, true, 'tint');
  ([[-0.5, 0.75], [-0.1, 0.6], [0.35, 0.75], [0.1, 0.3], [-0.3, 0.4], [0.55, 0.55]] as Pt[]).forEach(([x, y]) =>
    p.line([[x - 0.18, y], [x, y - 0.1], [x + 0.18, y], [x, y + 0.1]], 'accent', 2, true),
  );
};
/** A helmet seen from the side, with its visor. */
const helmet: Glyph = p => {
  p.line([...arc([0, 0.3], 0.8, 180, 360, 14, 0.85), [0.8, 0.55], [-0.8, 0.55]], 'ink', 3, true, 'tint');
  p.line([[0.15, -0.05], [0.85, -0.05], [0.85, 0.3], [0.2, 0.3]], 'accent', 3, true);
  p.line([[-0.6, 0.55], [-0.4, 0.85], [0.2, 0.85]], 'ink', 2);
};
/** A train engine and one coach on a track. */
const train: Glyph = p => {
  p.line([[-0.95, -0.3], [-0.05, -0.3], [-0.05, 0.6], [-0.95, 0.6]], 'ink', 3, true);
  p.line([[0.05, -0.1], [0.65, -0.1], [0.65, -0.5], [0.85, -0.5], [0.85, -0.1], [0.98, 0.15], [0.98, 0.6], [0.05, 0.6]], 'ink', 3, true, 'tint');
  [-0.8, -0.5].forEach(x => p.line([[x, -0.15], [x + 0.2, -0.15], [x + 0.2, 0.15], [x, 0.15]], 'ink', 2, true));
  wheels(p, [-0.75, -0.25, 0.25, 0.75], 0.13, 0.75);
  p.line([[-1, 0.92], [1, 0.92]], 'grid', 2.5);
};
/** A sailing boat on water. */
const sailboat: Glyph = p => {
  p.line([[-0.85, 0.35], [0.85, 0.35], [0.55, 0.75], [-0.55, 0.75]], 'ink', 3, true, 'tint');
  p.line([[0, 0.35], [0, -0.95]], 'ink', 3);
  p.line([[0.05, -0.85], [0.7, 0.2], [0.05, 0.2]], 'accent', 3, true, 'tint');
  p.line([[-0.05, -0.6], [-0.55, 0.2], [-0.05, 0.2]], 'accent', 2.5, true);
  p.line([[-1, 0.9], [-0.6, 0.85], [-0.2, 0.9], [0.2, 0.85], [0.6, 0.9], [1, 0.85]], 'primary', 2);
};
/** A flight of stairs going up to the right. */
const stairs: Glyph = p => {
  const pts: Pt[] = [[-0.95, 0.95]];
  for (let i = 0; i < 4; i++) {
    pts.push([-0.95 + i * 0.45, 0.95 - (i + 1) * 0.45], [-0.95 + (i + 1) * 0.45, 0.95 - (i + 1) * 0.45]);
  }
  pts.push([0.85, 0.95]);
  p.line(pts, 'ink', 3, true);
};
const mango: Glyph = p => {
  p.line([[-0.2, -0.6], [0.35, -0.55], [0.7, -0.1], [0.6, 0.45], [0.1, 0.72], [-0.45, 0.5], [-0.62, 0.0], [-0.5, -0.42]], 'accent', 3, true, 'accent');
  p.line([[-0.15, -0.6], [-0.1, -0.82]], 'ink', 2.5);
  p.line([[-0.1, -0.82], [0.3, -0.98], [0.52, -0.82], [0.15, -0.7]], 'primary', 2.5, true);
};
/** A football with its patches. */
const football: Glyph = p => {
  p.ring([0, 0], 0.85, 'ink', 3);
  p.line([[0, -0.3], [0.28, -0.1], [0.18, 0.25], [-0.18, 0.25], [-0.28, -0.1]], 'ink', 2.5, true, 'ink');
  [[0, -0.3, 0, -0.85], [0.28, -0.1, 0.8, -0.28], [0.18, 0.25, 0.5, 0.68], [-0.18, 0.25, -0.5, 0.68], [-0.28, -0.1, -0.8, -0.28]].forEach(([a, b, c, e]) => p.line([[a ?? 0, b ?? 0], [c ?? 0, e ?? 0]], 'ink', 2));
};
const sunflower: Glyph = p => {
  p.line([[0, 0.2], [0, 1]], 'primary', 3);
  p.line([[0, 0.65], [0.4, 0.45], [0.2, 0.75]], 'primary', 2.5, true, 'tint');
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    p.line([[0.25 * Math.cos(a - 0.3), -0.35 + 0.25 * Math.sin(a - 0.3)], [0.62 * Math.cos(a), -0.35 + 0.62 * Math.sin(a)], [0.25 * Math.cos(a + 0.3), -0.35 + 0.25 * Math.sin(a + 0.3)]], 'accent', 2, true, 'tint');
  }
  p.ring([0, -0.35], 0.25, 'ink', 2.5, true);
};
/** An envelope (mail). */
const letter: Glyph = p => {
  p.line([[-0.9, -0.55], [0.9, -0.55], [0.9, 0.55], [-0.9, 0.55]], 'ink', 3, true);
  p.line([[-0.9, -0.55], [0, 0.1], [0.9, -0.55]], 'ink', 2.5);
};

/** Glyphs of this unit by name. */
// ---------------------------------------------------------------------------------------------------
// Chapter 3 (The Rainbow): a ship, the friend-word things, kitchen spices and a bow.

/** A big ship side-on: a long hull, a deck house, a funnel with smoke, and waves. */
const ship: Glyph = p => {
  p.line([[-1, 0.2], [1, 0.2], [0.75, 0.65], [-0.8, 0.65]], 'ink', 3, true, 'tint');
  p.line([[-0.5, 0.2], [-0.5, -0.15], [0.35, -0.15], [0.35, 0.2]], 'ink', 3);
  [-0.35, -0.1, 0.15].forEach(x => p.ring([x, 0.02], 0.07, 'ink', 2));
  p.line([[0.05, -0.15], [0.05, -0.55], [0.3, -0.55], [0.3, -0.15]], 'ink', 3);
  p.line([[0.18, -0.65], [0.3, -0.8], [0.5, -0.85], [0.65, -0.95]], 'grid', 2);
  p.line([[-1, 0.85], [-0.6, 0.78], [-0.2, 0.85], [0.2, 0.78], [0.6, 0.85], [1, 0.78]], 'primary', 2);
};
/** A teacup on a saucer, with a handle. */
const teacup: Glyph = p => {
  p.line([[-0.6, -0.3], [0.5, -0.3], [0.35, 0.5], [-0.45, 0.5]], 'ink', 3, true, 'tint');
  p.line([...arc([0.52, 0.02], 0.22, -70, 110, 8)], 'ink', 3);
  p.line([[-0.9, 0.62], [0.8, 0.62]], 'ink', 3);
  p.line([[-0.15, -0.45], [-0.05, -0.65], [-0.15, -0.85]], 'grid', 2);
};
/** A wristwatch: a round face with two hands and a strap above and below. */
const watch: Glyph = p => {
  p.line([[-0.25, -0.45], [-0.25, -1], [0.25, -1], [0.25, -0.45]], 'ink', 3);
  p.line([[-0.25, 0.45], [-0.25, 1], [0.25, 1], [0.25, 0.45]], 'ink', 3);
  p.ring([0, 0], 0.5, 'ink', 3, true);
  p.line([[0, 0], [0, -0.32]], 'accent', 3);
  p.line([[0, 0], [0.24, 0.1]], 'accent', 3);
};
/** An earthworm: a long wavy body with rings. */
const worm: Glyph = p => {
  const body: Pt[] = Array.from({ length: 13 }, (_, i) => [-0.95 + i * 0.16, 0.25 * Math.sin(i * 0.9)]);
  p.line(body, 'ink', 7);
  body.slice(2, 11).filter((_, i) => i % 2 === 0).forEach(([x, y]) => p.line([[x, y - 0.12], [x, y + 0.12]], 'grid', 2));
  p.ring(body[12] ?? [0.97, 0], 0.03, 'ink', 2, true);
};
/** A toothbrush lying down: a long handle and a head of bristles. */
const toothbrush: Glyph = p => {
  p.line([[-1, 0.2], [0.4, 0.2], [0.95, 0.1], [0.95, 0.25], [0.4, 0.35], [-1, 0.35]], 'ink', 3, true, 'tint');
  for (let i = 0; i < 6; i++) {
    const x = 0.45 + i * 0.09;
    p.line([[x, 0.15], [x, -0.2]], 'primary', 2.5);
  }
};
/** A dry red chilli: a long curved pod with a stalk. */
const chilli: Glyph = p => {
  p.line([...arc([0.1, -0.9], 1.4, 95, 150, 10), ...arc([0.1, -0.9], 1.15, 150, 95, 10)], 'ink', 3, true, 'tint');
  p.line([[0.02, 0.28], [0.12, 0.15], [0.3, 0.05]], 'primary', 3);
};
/** A garlic bulb: a round bulb with clove lines, a pointed top and roots. */
const garlic: Glyph = p => {
  p.line([[0, -0.85], [0.18, -0.45], ...arc([0, 0.15], 0.65, -60, 240, 18), [-0.18, -0.45]], 'ink', 3, true, 'tint');
  p.line([[0, -0.4], [0, 0.75]], 'grid', 2);
  p.line([[-0.3, -0.3], [-0.38, 0.7]], 'grid', 2);
  p.line([[0.3, -0.3], [0.38, 0.7]], 'grid', 2);
  [-0.2, 0, 0.2].forEach(x => p.line([[x, 0.8], [x * 1.5, 1]], 'ink', 2));
};
/** A bow for shooting arrows: a curved stick and a straight string. */
const bow: Glyph = p => {
  p.line([...arc([-0.6, 0], 1.1, -60, 60, 14)], 'ink', 4);
  p.line([[-0.05, -0.95], [-0.05, 0.95]], 'grid', 2);
};
/** A tin of paint with a handle and a drip. */
const paintTin: Glyph = p => {
  p.line([[-0.6, -0.4], [0.6, -0.4], [0.6, 0.9], [-0.6, 0.9]], 'ink', 3, true, 'tint');
  p.line([...arc([0, -0.4], 0.6, 180, 360, 10)], 'ink', 2.5);
  p.line([[-0.6, -0.25], [-0.2, -0.25], [-0.2, 0.2], [-0.05, 0.25], [0.1, -0.25], [0.6, -0.25]], 'accent', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 4 (The Wise Parrot): collective-noun things.

/** A bee: a striped round body, two wings and a sting. */
const bee: Glyph = p => {
  p.line(oval([0, 0.15], 0.6, 0.4), 'ink', 3, true, 'tint');
  [-0.2, 0.1, 0.4].forEach(x => p.line([[x, -0.22], [x, 0.52]], 'ink', 3));
  p.line(oval([-0.15, -0.5], 0.28, 0.4), 'grid', 2.5, true);
  p.line(oval([0.25, -0.5], 0.28, 0.4), 'grid', 2.5, true);
  p.ring([-0.72, 0.1], 0.18, 'ink', 3, true);
  p.line([[0.6, 0.15], [0.9, 0.2]], 'ink', 3);
};
/** A door key: a round bow with a hole, a long shaft and teeth. */
const key: Glyph = p => {
  p.ring([-0.6, 0], 0.35, 'ink', 3);
  p.ring([-0.6, 0], 0.1, 'ink', 2);
  p.line([[-0.25, 0], [0.95, 0]], 'ink', 3);
  p.line([[0.55, 0], [0.55, 0.3], [0.7, 0.3], [0.7, 0]], 'ink', 3);
  p.line([[0.82, 0], [0.82, 0.22]], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 5 (The Frog): a snake and water animals.

/** A snake lying in waves, with a head, an eye and a forked tongue. */
const snake: Glyph = p => {
  const body: Pt[] = Array.from({ length: 15 }, (_, i) => [-1 + i * 0.12, 0.3 + 0.28 * Math.sin(i * 0.8)]);
  p.line(body, 'ink', 6);
  const head = body[14] ?? [0.68, 0.5];
  p.line(oval([head[0] + 0.1, head[1] - 0.05], 0.16, 0.11), 'ink', 3, true, 'tint');
  p.ring([head[0] + 0.12, head[1] - 0.08], 0.03, 'ink', 2, true);
  p.line([[head[0] + 0.26, head[1] - 0.03], [head[0] + 0.4, head[1] - 0.03], [head[0] + 0.48, head[1] - 0.1]], 'accent', 2);
  p.line([[head[0] + 0.4, head[1] - 0.03], [head[0] + 0.48, head[1] + 0.04]], 'accent', 2);
};
/** A river dolphin: a long body, a long thin snout, a fin and a tail. */
const dolphin: Glyph = p => {
  p.line([[-0.85, 0.05], [-0.4, -0.25], [0.3, -0.25], [0.6, -0.1], [1, -0.05], [0.6, 0.05], [0.3, 0.2], [-0.4, 0.2]], 'ink', 3, true, 'tint');
  p.line([[-0.05, -0.25], [0.1, -0.5], [0.2, -0.25]], 'ink', 3);
  p.line([[-0.85, 0.05], [-1, -0.25], [-0.9, 0.05], [-1, 0.3], [-0.85, 0.05]], 'ink', 3);
  p.ring([0.45, -0.1], 0.03, 'ink', 2, true);
};
/** An octopus: a round head and eight wavy arms. */
const octopus: Glyph = p => {
  p.line(oval([0, -0.45], 0.45, 0.42), 'ink', 3, true, 'tint');
  [-0.15, 0.15].forEach(x => p.ring([x, -0.4], 0.06, 'ink', 2, true));
  for (let i = 0; i < 8; i++) {
    const x0 = -0.4 + (i * 0.8) / 7;
    p.line([[x0, -0.1], [x0 * 1.5 + 0.06, 0.3], [x0 * 2, 0.6], [x0 * 2.2 + 0.08, 0.9]], 'ink', 2.5);
  }
};
/** A starfish with five arms. */
const starfish: Glyph = p => {
  const pts: Pt[] = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? 0.95 : 0.38;
    return [r * Math.cos(a), r * Math.sin(a) + 0.05];
  });
  p.line(pts, 'accent', 3, true, 'tint');
  ([[0, -0.4], [0.35, -0.05], [-0.35, -0.05], [0.2, 0.4], [-0.2, 0.4]] as Pt[]).forEach(c => p.ring(c, 0.04, 'accent', 2, true));
};
/** A jellyfish: a dome and long trailing tentacles. */
const jellyfish: Glyph = p => {
  p.line([...arc([0, -0.2], 0.65, 180, 360, 14, 0.55), [-0.65, -0.2]], 'ink', 3, true, 'tint');
  [-0.45, -0.15, 0.15, 0.45].forEach((x, i) => p.line([[x, -0.2], [x + 0.08, 0.15], [x - 0.06, 0.5], [x + 0.06, 0.9 - (i % 2) * 0.15]], 'grid', 2.5));
};
/** A puffer fish blown up into a spiky ball. */
const puffer: Glyph = p => {
  p.line(oval([0, 0], 0.62, 0.62), 'ink', 3, true, 'tint');
  for (let i = 0; i < 14; i++) {
    const a = (i * Math.PI * 2) / 14;
    p.line([[0.62 * Math.cos(a), 0.62 * Math.sin(a)], [0.85 * Math.cos(a), 0.85 * Math.sin(a)]], 'ink', 2.5);
  }
  p.ring([0.3, -0.15], 0.07, 'ink', 2, true);
  p.line([[0.5, 0.12], [0.6, 0.12]], 'ink', 2.5);
};
/** A seahorse standing up: a horse-like head, a curved body and a curled tail. */
const seahorse: Glyph = p => {
  p.line([[0.35, -0.75], [0.05, -0.85], [-0.1, -0.6], [0.05, -0.35], [-0.15, -0.05], [-0.05, 0.3], [0.2, 0.45], [0.25, 0.7], [0.05, 0.85], [-0.1, 0.7], [0.05, 0.6]], 'ink', 3.5);
  p.line([[0.05, -0.85], [0.1, -0.95]], 'ink', 3);
  p.line([[0.35, -0.75], [0.7, -0.68]], 'ink', 3);
  p.ring([0.12, -0.7], 0.04, 'ink', 2, true);
  p.line([[0.05, -0.3], [0.3, -0.2], [0.05, -0.05]], 'grid', 2);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 6 (What a Tank!): water tanks and the shapes of Punjab's tanks.

/** A round water tank with a lid, standing on short legs. */
const tank: Glyph = p => {
  p.line([[-0.7, -0.6], [0.7, -0.6], [0.7, 0.45], [-0.7, 0.45]], 'ink', 3, true, 'tint');
  p.line(oval([0, -0.6], 0.7, 0.16), 'ink', 3, true);
  p.line([[-0.7, -0.1], [0.7, -0.1]], 'grid', 2);
  p.line([[-0.5, 0.45], [-0.55, 0.95]], 'ink', 3);
  p.line([[0.5, 0.45], [0.55, 0.95]], 'ink', 3);
};
/** A tractor side-on: a big back wheel, a small front wheel, a cab and a bonnet with an exhaust. */
const tractor: Glyph = p => {
  p.line([[-0.6, 0.2], [-0.6, -0.65], [-0.05, -0.65], [-0.05, -0.05], [0.75, -0.05], [0.75, 0.35], [0.1, 0.35]], 'ink', 3, true, 'tint');
  p.line([[0.45, -0.05], [0.45, -0.4]], 'ink', 3);
  p.ring([-0.4, 0.45], 0.45, 'ink', 3.5);
  p.ring([-0.4, 0.45], 0.12, 'ink', 2);
  p.ring([0.6, 0.65], 0.25, 'ink', 3);
};
/** An aeroplane seen from the side: a long body, a wing, a tail fin and windows. */
const aeroplane: Glyph = p => {
  p.line([[-0.95, -0.05], [0.75, -0.1], [1, 0.02], [0.75, 0.14], [-0.95, 0.1]], 'ink', 3, true, 'tint');
  p.line([[-0.1, 0.05], [0.25, 0.6], [0.4, 0.6], [0.2, 0.05]], 'ink', 3);
  p.line([[-0.75, -0.05], [-0.9, -0.5], [-0.75, -0.5], [-0.55, -0.06]], 'ink', 3);
  [-0.4, -0.2, 0, 0.2, 0.4].forEach(x => p.ring([x, 0.02], 0.04, 'ink', 2, true));
};
/** A water tap on a wall pipe, with a handle and a drop. */
const tap: Glyph = p => {
  p.line([[-1, -0.3], [-0.1, -0.3], [0.2, -0.3], [0.4, -0.1], [0.4, 0.15], [0.25, 0.15], [0.25, -0.05], [0.15, -0.15], [-1, -0.15]], 'ink', 3, true, 'tint');
  p.line([[-0.1, -0.3], [-0.1, -0.6]], 'ink', 3);
  p.line([[-0.3, -0.6], [0.1, -0.6]], 'accent', 3.5);
  p.line([[0.32, 0.4], [0.24, 0.55], [0.32, 0.68], [0.4, 0.55], [0.32, 0.4]], 'primary', 2.5, true);
};
/** A mug with a handle. */
const mug: Glyph = p => {
  p.line([[-0.55, -0.6], [0.4, -0.6], [0.4, 0.8], [-0.55, 0.8]], 'ink', 3, true, 'tint');
  p.line([...arc([0.4, 0.1], 0.32, -90, 90, 10)], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 9 (Vocation): the poem's things and the tools of many jobs.

/** A gong: a round metal disc hanging from a frame, with a small hammer. */
const gong: Glyph = p => {
  p.line([[-0.8, 0.95], [-0.8, -0.85], [0.8, -0.85], [0.8, 0.95]], 'ink', 3);
  p.line([[-0.2, -0.85], [-0.2, -0.55]], 'grid', 2);
  p.line([[0.2, -0.85], [0.2, -0.55]], 'grid', 2);
  p.ring([0, 0.05], 0.55, 'ink', 3);
  p.ring([0, 0.05], 0.2, 'accent', 2);
  p.line([[0.55, 0.85], [0.9, 0.5]], 'accent', 3);
};
/** A spade: a flat blade on a long handle with a grip. */
const spade: Glyph = p => {
  p.line([[-0.3, 0.45], [0.3, 0.45], [0.3, 0.85], [0, 1], [-0.3, 0.85]], 'ink', 3, true, 'tint');
  p.line([[0, 0.45], [0, -0.85]], 'accent', 4);
  p.line([[-0.25, -0.85], [0.25, -0.85]], 'accent', 4);
};
/** A lantern: a glass case with a flame, a base and a carrying ring. */
const lantern: Glyph = p => {
  p.ring([0, -0.85], 0.15, 'ink', 2.5);
  p.line([[-0.35, -0.6], [0.35, -0.6], [0.45, -0.45], [-0.45, -0.45]], 'ink', 3, true);
  p.line([[-0.35, -0.45], [-0.35, 0.6], [0.35, 0.6], [0.35, -0.45]], 'ink', 2.5, true, 'tint');
  p.line([[0, 0.3], [-0.12, 0.05], [0, -0.25], [0.12, 0.05], [0, 0.3]], 'accent', 2.5, true);
  p.line([[-0.5, 0.6], [0.5, 0.6], [0.5, 0.8], [-0.5, 0.8]], 'ink', 3, true);
};
/** A street lamp: a tall pole with a lamp at the top. */
const streetLamp: Glyph = p => {
  p.line([[0, 1], [0, -0.7], [0.35, -0.85]], 'ink', 3.5);
  p.line([[0.2, -0.85], [0.55, -0.85], [0.45, -0.7], [0.3, -0.7]], 'ink', 3, true, 'tint');
  p.ring([0.38, -0.62], 0.08, 'accent', 2, true);
  p.line([[-0.25, 1], [0.25, 1]], 'ink', 4);
};
/** A hammer: a heavy head on a handle. */
const hammer: Glyph = p => {
  p.line([[-0.55, -0.75], [0.45, -0.75], [0.55, -0.45], [-0.55, -0.45]], 'ink', 3, true, 'tint');
  p.line([[0, -0.45], [0, 1]], 'accent', 5);
};
/** A saw: a flat blade with teeth and a handle. */
const saw: Glyph = p => {
  const teeth: Pt[] = Array.from({ length: 11 }, (_, i): Pt => [-0.95 + i * 0.13, i % 2 === 0 ? 0.3 : 0.42]);
  p.line([[-0.95, -0.1], [0.4, -0.25], ...teeth.reverse()], 'ink', 2.5, true, 'tint');
  p.line([[0.4, -0.35], [0.95, -0.35], [0.95, 0.35], [0.4, 0.35]], 'accent', 3, true);
};
/** A screwdriver: a thick handle and a thin metal shaft. */
const screwdriver: Glyph = p => {
  p.line([[-0.95, -0.15], [-0.25, -0.15], [-0.25, 0.15], [-0.95, 0.15]], 'accent', 3, true, 'tint');
  p.line([[-0.25, 0], [0.85, 0]], 'ink', 3);
  p.line([[0.85, -0.06], [0.95, 0], [0.85, 0.06]], 'ink', 2.5);
};
/** A sickle: a curved blade on a short handle. */
const sickle: Glyph = p => {
  p.line(arc([0.05, -0.15], 0.6, 200, 380, 12), 'ink', 4);
  p.line([[-0.53, -0.33], [-0.75, 0.95]], 'accent', 5);
};
/** A stethoscope: two ear pieces, a tube and a round chest piece. */
const stethoscope: Glyph = p => {
  p.line([[-0.45, -0.9], [-0.35, -0.3], [0, 0.1]], 'ink', 3);
  p.line([[0.45, -0.9], [0.35, -0.3], [0, 0.1]], 'ink', 3);
  p.line([[0, 0.1], [0.05, 0.5], [0.4, 0.65]], 'ink', 3);
  p.ring([0.55, 0.7], 0.2, 'ink', 3, true);
};
/** A telescope on a stand, pointing up at the sky. */
const telescope: Glyph = p => {
  p.line([[-0.8, 0.05], [0.7, -0.6], [0.8, -0.4], [-0.7, 0.25]], 'ink', 3, true, 'tint');
  p.line([[0, -0.1], [-0.45, 1]], 'ink', 3);
  p.line([[0, -0.1], [0.4, 1]], 'ink', 3);
  p.line([[0, -0.1], [0, 1]], 'ink', 3);
};
/** A camera: a box with a big round lens and a button. */
const camera: Glyph = p => {
  p.line([[-0.85, -0.45], [0.85, -0.45], [0.85, 0.6], [-0.85, 0.6]], 'ink', 3, true, 'tint');
  p.line([[-0.35, -0.45], [-0.25, -0.7], [0.25, -0.7], [0.35, -0.45]], 'ink', 3);
  p.ring([0, 0.08], 0.35, 'ink', 3);
  p.ring([0, 0.08], 0.15, 'ink', 2);
  p.ring([0.6, -0.25], 0.07, 'accent', 2, true);
};
/** A compass for drawing circles: two legs, one with a point and one with a pencil. */
const compass: Glyph = p => {
  p.ring([0, -0.8], 0.12, 'ink', 2.5);
  p.line([[0, -0.68], [-0.5, 0.95]], 'ink', 3);
  p.line([[0, -0.68], [0.5, 0.8]], 'ink', 3);
  p.line([[0.45, 0.65], [0.58, 0.95]], 'accent', 4);
};
/** Two round bangles, one in front of the other. */
const bangles: Glyph = p => {
  p.line(oval([-0.2, 0], 0.6, 0.6), 'primary', 4, true);
  p.line(oval([0.25, 0.1], 0.6, 0.6), 'accent', 4, true);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 10 (Glass Bangles): the bangle workshop, Diwali and saving money.

/** A furnace: a brick oven with an arched mouth and a fire inside. */
const furnace: Glyph = p => {
  p.line([[-0.85, 1], [-0.85, -0.5], [-0.4, -0.85], [0.4, -0.85], [0.85, -0.5], [0.85, 1]], 'ink', 3, true, 'tint');
  [-0.2, 0.25, 0.65].forEach(y => p.line([[-0.85, y], [0.85, y]], 'grid', 1.5));
  p.line([[-0.45, 1], [-0.45, 0.25], ...arc([0, 0.25], 0.45, 180, 360, 8), [0.45, 1]], 'ink', 3);
  p.line([[-0.25, 0.95], [-0.15, 0.55], [0, 0.75], [0.1, 0.4], [0.25, 0.95]], 'accent', 3);
};
/** A diya: a small clay lamp with a flame. */
const diya: Glyph = p => {
  p.line([[-0.9, 0.2], [0.9, 0.2], [0.55, 0.7], [-0.55, 0.7]], 'ink', 3, true, 'tint');
  p.line([[0.9, 0.2], [1, 0.05]], 'ink', 3);
  p.line([[0, 0.15], [-0.18, -0.25], [0, -0.85], [0.18, -0.25], [0, 0.15]], 'accent', 3, true);
};
/** A piggy bank (gullak): a round pot with a coin slot and a coin going in. */
const gullak: Glyph = p => {
  p.line([[-0.75, 0.9], [0.75, 0.9]], 'ink', 3);
  p.line([[-0.75, 0.9], ...arc([0, 0.15], 0.85, 150, 390, 14), [0.75, 0.9]], 'ink', 3, false);
  p.line([[-0.25, -0.62], [0.25, -0.62]], 'ink', 4);
  p.ring([0, -0.95], 0.12, 'accent', 2.5, true);
};

export const G5 = {
  spectacles,
  newspaper,
  tv,
  window,
  chair,
  board,
  cloth,
  shoes,
  socks,
  trousers,
  gloves,
  earrings,
  rackets,
  onion,
  tomato,
  cherry,
  strawberry,
  watermelon,
  hare,
  squirrel,
  scooter,
  car,
  hockeyStick,
  gate,
  fence,
  bush,
  leafHeap,
  helmet,
  train,
  sailboat,
  stairs,
  mango,
  football,
  sunflower,
  letter,
  ship,
  teacup,
  watch,
  worm,
  toothbrush,
  chilli,
  garlic,
  bow,
  paintTin,
  bee,
  key,
  snake,
  dolphin,
  octopus,
  starfish,
  jellyfish,
  puffer,
  seahorse,
  tank,
  tractor,
  aeroplane,
  tap,
  mug,
  gong,
  spade,
  lantern,
  streetLamp,
  hammer,
  saw,
  screwdriver,
  sickle,
  stethoscope,
  telescope,
  camera,
  compass,
  bangles,
  furnace,
  diya,
  gullak,
} satisfies Record<string, Glyph>;

export type G5Name = keyof typeof G5;

/** Glyphs that stand on `at` (their foot), not centred on it. */
export const STANDING5: ReadonlySet<string> = new Set<G5Name>(['chair', 'hare', 'squirrel', 'gate', 'fence', 'bush', 'stairs', 'sunflower', 'leafHeap']);
