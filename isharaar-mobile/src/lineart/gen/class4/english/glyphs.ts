/**
 * Glyphs for the Class 4 English (Santoor) words that the shared kit cannot draw: things and places from the
 * stories, poems and exercises. Each draws in the unit box (-1..1, y down); draw them with `pic(d, word, ...)`
 * or `draw(d, name, ...)` from `./kit`. Some generic shapes follow the Class 2 English glyphs.
 */
import { arc, type Glyph, type Pen } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

const oval = (c: Pt, rx: number, ry: number, n = 16): Pt[] => arc(c, rx, 0, 360, n, ry);
const wheels = (p: Pen, xs: number[], r = 0.2, y = 1 - r): void => xs.forEach(x => p.ring([x, y], r, 'ink', 3));

// ---------------------------------------------------------------------------------------------------
// Places (they stand on `at`).

const hospital: Glyph = p => {
  p.line([[-0.85, -0.6], [0.85, -0.6], [0.85, 1], [-0.85, 1]], 'ink', 3, true);
  p.line([[-0.12, -0.45], [0.12, -0.45], [0.12, -0.3], [0.27, -0.3], [0.27, -0.06], [0.12, -0.06], [0.12, 0.09], [-0.12, 0.09], [-0.12, -0.06], [-0.27, -0.06], [-0.27, -0.3], [-0.12, -0.3]], 'accent', 2.5, true, 'accent');
  p.line([[-0.2, 1], [-0.2, 0.5], [0.2, 0.5], [0.2, 1]], 'ink', 2.5);
  [-0.6, 0.45].forEach(x => p.line([[x, 0.3], [x + 0.18, 0.3], [x + 0.18, 0.55], [x, 0.55]], 'ink', 2, true));
};
const bank: Glyph = p => {
  p.line([[-0.95, -0.4], [0, -0.9], [0.95, -0.4]], 'ink', 3, true);
  [-0.65, -0.22, 0.22, 0.65].forEach(x => p.line([[x, -0.3], [x, 0.85]], 'ink', 3));
  p.line([[-0.95, 0.95], [0.95, 0.95]], 'ink', 4);
};
/** A post office: a building with a letter (envelope) on its front. */
const postOffice: Glyph = p => {
  p.line([[-0.85, -0.5], [0.85, -0.5], [0.85, 1], [-0.85, 1]], 'ink', 3, true);
  p.line([[-0.95, -0.5], [0, -0.95], [0.95, -0.5]], 'ink', 3);
  p.line([[-0.35, -0.3], [0.35, -0.3], [0.35, 0.15], [-0.35, 0.15]], 'accent', 2.5, true);
  p.line([[-0.35, -0.3], [0, -0.05], [0.35, -0.3]], 'accent', 2.5);
  p.line([[-0.2, 1], [-0.2, 0.5], [0.2, 0.5], [0.2, 1]], 'ink', 2.5);
};
/** A book store: a shop front with books on a shelf. */
const bookStore: Glyph = p => {
  p.line([[-0.95, -0.5], [0.95, -0.5], [0.8, -0.85], [-0.8, -0.85]], 'accent', 3, true, 'tint');
  p.line([[-0.85, -0.5], [-0.85, 1]], 'ink', 3);
  p.line([[0.85, -0.5], [0.85, 1]], 'ink', 3);
  p.line([[-0.85, 0.35], [0.85, 0.35]], 'ink', 3);
  [-0.6, -0.42, -0.24, 0.1, 0.28, 0.46].forEach((x, i) => p.line([[x, 0.35], [x, i % 2 ? 0.0 : -0.08], [x + 0.13, i % 2 ? 0.0 : -0.08], [x + 0.13, 0.35]], i % 3 ? 'ink' : 'primary', 2));
};
const park: Glyph = p => {
  p.line([[-0.75, 1], [-0.75, 0.2]], 'ink', 3);
  p.line(arc([-0.75, -0.2], 0.4, 0, 360, 14), 'primary', 3, true, 'tint');
  p.line([[0.05, 1], [0.25, -0.2], [0.45, 1]], 'ink', 2.5);
  p.line([[0.45, 1], [0.65, -0.2], [0.85, 1]], 'ink', 2.5);
  p.line([[0.25, -0.2], [0.65, -0.2]], 'ink', 3);
  p.line([[0.4, -0.2], [0.4, 0.55]], 'ink', 1.5);
  p.line([[0.5, -0.2], [0.5, 0.55]], 'ink', 1.5);
  p.line([[0.33, 0.55], [0.57, 0.55]], 'accent', 3);
  p.line([[-0.4, 0.75], [0.0, 0.75]], 'accent', 3);
  p.line([[-0.35, 0.75], [-0.35, 1]], 'accent', 2);
  p.line([[-0.05, 0.75], [-0.05, 1]], 'accent', 2);
};

// ---------------------------------------------------------------------------------------------------
// Vehicles and things.

/** An ambulance: a van with a cross and a light on top. */
const ambulance: Glyph = p => {
  p.line([[-0.95, -0.35], [0.4, -0.35], [0.95, 0.15], [0.95, 0.75], [-0.95, 0.75]], 'ink', 3, true);
  p.line([[0.4, -0.35], [0.4, 0.15], [0.95, 0.15]], 'ink', 2);
  p.line([[-0.55, -0.18], [-0.35, -0.18], [-0.35, 0.02], [-0.15, 0.02], [-0.15, 0.22], [-0.35, 0.22], [-0.35, 0.42], [-0.55, 0.42], [-0.55, 0.22], [-0.75, 0.22], [-0.75, 0.02], [-0.55, 0.02]], 'accent', 2, true, 'accent');
  p.line([[-0.2, -0.35], [-0.2, -0.5], [0, -0.5], [0, -0.35]], 'accent', 2.5, true, 'accent');
  wheels(p, [-0.55, 0.55], 0.22);
};
const wheelchair: Glyph = p => {
  p.ring([-0.1, 0.35], 0.6, 'ink', 3.5);
  p.ring([-0.1, 0.35], 0.08, 'ink', 2, true);
  p.ring([0.75, 0.82], 0.16, 'ink', 3);
  p.line([[-0.45, -0.85], [-0.35, -0.05], [0.55, -0.05], [0.75, 0.66]], 'ink', 3.5);
  p.line([[-0.35, -0.05], [-0.45, -0.85], [-0.7, -0.85]], 'ink', 3.5);
  p.line([[-0.35, -0.45], [0.35, -0.45]], 'grid', 2.5);
};
const broom: Glyph = p => {
  p.line([[0.35, -0.95], [-0.05, 0.2]], 'accent', 3);
  p.line([[-0.25, 0.15], [0.15, 0.25], [0.05, 1], [-0.7, 0.85]], 'accent', 2.5, true, 'tint');
  [-0.5, -0.3, -0.1].forEach(x => p.line([[x + 0.15, 0.25], [x, 0.9]], 'accent', 1.2));
};
const key: Glyph = p => {
  p.ring([-0.55, 0], 0.32, 'ink', 3);
  p.line([[-0.23, 0], [0.9, 0]], 'ink', 3);
  p.line([[0.55, 0], [0.55, 0.3]], 'ink', 3);
  p.line([[0.8, 0], [0.8, 0.25]], 'ink', 3);
};
/** A bunch of keys on a ring. */
const keys: Glyph = p => {
  p.ring([0, -0.6], 0.25, 'ink', 3);
  [-35, 0, 35].forEach(a => {
    const r = (a * Math.PI) / 180;
    const s = Math.sin(r);
    const c = Math.cos(r);
    const P = (x: number, y: number): Pt => [x * c - y * s, -0.45 + x * s + y * c];
    p.ring(P(0, 0.2), 0.14, 'ink', 2.5);
    p.line([P(0, 0.34), P(0, 1.2)], 'ink', 3);
    p.line([P(0, 1.0), P(0.18, 1.0)], 'ink', 2.5);
    p.line([P(0, 1.15), P(0.15, 1.15)], 'ink', 2.5);
  });
};
/** A bundle of sticks tied in the middle. */
const sticks: Glyph = p => {
  [-0.36, -0.18, 0, 0.18, 0.36].forEach((x, i) => p.line([[x - 0.1 + i * 0.04, -0.95], [x + 0.1 - i * 0.04, 0.95]], 'ink', 3));
  p.line([[-0.5, 0], [0.5, 0]], 'accent', 4);
  p.line([[-0.5, 0.12], [0.5, 0.12]], 'accent', 2);
};
/** A bouquet: flowers tied together. */
const bouquet: Glyph = p => {
  p.line([[-0.25, 0.25], [0, 1], [0.25, 0.25]], 'primary', 3, true, 'tint');
  [[-0.45, -0.35], [0, -0.6], [0.45, -0.35], [-0.2, 0.0], [0.25, 0.0]].forEach(([x, y]) => {
    const c: Pt = [x ?? 0, y ?? 0];
    p.ring(c, 0.1, 'accent', 2, true);
    for (let i = 0; i < 5; i++) {
      const a = (i * 2 * Math.PI) / 5;
      p.ring([c[0] + 0.17 * Math.cos(a), c[1] + 0.17 * Math.sin(a)], 0.09, 'accent', 2);
    }
  });
  p.line([[-0.2, 0.55], [0.2, 0.55]], 'accent', 3);
};
const bee: Glyph = p => {
  p.line(arc([-0.1, -0.3], 0.28, 0, 360, 10, 0.2), 'ink', 2, true, 'tint');
  p.line(arc([0.25, -0.3], 0.28, 0, 360, 10, 0.2), 'ink', 2, true, 'tint');
  p.line(arc([0.05, 0.2], 0.6, 0, 360, 16, 0.36), 'ink', 3, true, 'accent');
  [-0.15, 0.1, 0.35].forEach(x => p.line([[x, -0.12], [x, 0.52]], 'ink', 3));
  p.ring([-0.72, 0.15], 0.2, 'ink', 3, true);
  p.line([[0.65, 0.2], [0.9, 0.2]], 'ink', 2.5);
};
/** A beehive hanging from a branch. */
const hive: Glyph = p => {
  p.line([[-1, -0.9], [1, -0.9]], 'ink', 3);
  p.line([[0, -0.9], [0, -0.7]], 'ink', 2);
  [[-0.7, 0.35], [-0.4, 0.55], [-0.05, 0.7], [0.3, 0.6], [0.6, 0.45]].forEach(([y, r]) => p.line(oval([0, y ?? 0], r ?? 0.5, 0.15, 14), 'accent', 2.5, true));
  p.ring([0, 0.55], 0.12, 'ink', 2.5, true);
};
/** A wolf: a dog-like animal with pointed ears, standing on `at`. */
const wolf: Glyph = p => {
  p.line(oval([-0.1, 0.2], 0.6, 0.26), 'ink', 3, true, 'tint');
  p.line([[0.38, 0.05], [0.55, -0.25], [0.72, -0.22], [1.0, -0.02], [0.62, 0.12]], 'ink', 3, true, 'tint');
  p.line([[0.56, -0.24], [0.6, -0.48], [0.7, -0.22]], 'ink', 2.5, true);
  p.ring([0.72, -0.1], 0.04, 'ink', 1.5, true);
  p.line([[-0.68, 0.12], [-0.98, 0.42], [-0.88, 0.55], [-0.62, 0.3]], 'ink', 2.5, true, 'tint');
  [-0.5, -0.3, 0.15, 0.35].forEach(x => p.line([[x, 0.42], [x, 1]], 'ink', 3));
};
/** An envelope (a letter). */
const letter: Glyph = p => {
  p.line([[-0.9, -0.55], [0.9, -0.55], [0.9, 0.55], [-0.9, 0.55]], 'ink', 3, true);
  p.line([[-0.9, -0.55], [0, 0.1], [0.9, -0.55]], 'ink', 2.5);
};
/** A window with four panes. */
const window: Glyph = p => {
  p.line([[-0.8, -0.8], [0.8, -0.8], [0.8, 0.8], [-0.8, 0.8]], 'ink', 3, true);
  p.line([[0, -0.8], [0, 0.8]], 'ink', 2);
  p.line([[-0.8, 0], [0.8, 0]], 'ink', 2);
};
/** A plate of food (a roti and rice). */
const plate: Glyph = p => {
  p.line(oval([0, 0.3], 0.95, 0.35), 'ink', 3, true);
  p.line(oval([0, 0.3], 0.7, 0.24), 'grid', 1.5, true);
  p.line(oval([-0.25, 0.22], 0.3, 0.12), 'accent', 2.5, true, 'tint');
  [0.2, 0.32, 0.44].forEach(x => p.ring([x, 0.25], 0.05, 'ink', 1.5, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 2: The Tinkling Bells.

/** A young goat (a kid): small body, short horns, a little tail; stands on `at`. */
const goat: Glyph = p => {
  p.line(oval([-0.1, 0.15], 0.55, 0.28), 'ink', 3, true);
  p.line([[0.35, 0.0], [0.5, -0.45], [0.85, -0.35], [0.9, -0.15], [0.55, -0.05]], 'ink', 3, true);
  p.line([[0.55, -0.42], [0.5, -0.65]], 'ink', 2.5);
  p.line([[0.66, -0.42], [0.66, -0.66]], 'ink', 2.5);
  p.line([[0.5, -0.3], [0.32, -0.2]], 'ink', 2.5);
  p.ring([0.7, -0.28], 0.04, 'ink', 1.5, true);
  p.line([[-0.62, 0.02], [-0.75, -0.18]], 'ink', 2.5);
  [-0.45, -0.28, 0.12, 0.28].forEach(x => p.line([[x, 0.4], [x, 1]], 'ink', 3));
};
/** Two small bells on a string. */
const bells: Glyph = p => {
  p.line(arc([0, -0.55], 0.75, 200, 340, 10, 0.3), 'ink', 2);
  [-0.45, 0.45].forEach(x => {
    p.line([[x, -0.55], [x, -0.3]], 'ink', 2);
    p.line([[x - 0.12, -0.3], [x + 0.12, -0.3], [x + 0.3, 0.45], [x - 0.3, 0.45]], 'accent', 3, true, 'accent');
    p.ring([x, 0.58], 0.1, 'accent', 2.5, true);
  });
};
const shop: Glyph = p => {
  p.line([[-0.95, -0.5], [0.95, -0.5], [0.8, -0.85], [-0.8, -0.85]], 'accent', 3, true, 'tint');
  [-0.57, -0.19, 0.19, 0.57].forEach(x => p.line([[x, -0.5], [x + 0.06, -0.85]], 'accent', 1.5));
  p.line([[-0.85, -0.5], [-0.85, 1]], 'ink', 3);
  p.line([[0.85, -0.5], [0.85, 1]], 'ink', 3);
  p.line([[-0.85, 0.35], [0.85, 0.35]], 'ink', 3);
  p.line([[-0.85, -0.05], [0.85, -0.05]], 'ink', 1.5);
  [-0.55, -0.15, 0.25, 0.6].forEach((x, i) => p.line([[x - 0.1, i % 2 ? -0.05 : 0.35], [x - 0.1, (i % 2 ? -0.05 : 0.35) - 0.25], [x + 0.1, (i % 2 ? -0.05 : 0.35) - 0.25], [x + 0.1, i % 2 ? -0.05 : 0.35]], 'primary', 2));
};
const mango: Glyph = p => {
  p.line([[-0.2, -0.6], [0.35, -0.55], [0.7, -0.1], [0.6, 0.45], [0.1, 0.72], [-0.45, 0.5], [-0.62, 0.0], [-0.5, -0.42]], 'accent', 3, true, 'accent');
  p.line([[-0.15, -0.6], [-0.1, -0.82]], 'ink', 2.5);
  p.line([[-0.1, -0.82], [0.3, -0.98], [0.52, -0.82], [0.15, -0.7]], 'primary', 2.5, true);
};
const tomato: Glyph = p => {
  p.line(oval([0, 0.15], 0.75, 0.62), 'accent', 3, true, 'accent');
  p.line([[-0.35, -0.5], [0, -0.35], [0.35, -0.5], [0.15, -0.3], [0, -0.6], [-0.15, -0.3]], 'primary', 2.5, true);
};
const brinjal: Glyph = p => {
  p.line([[-0.2, -0.45], [0.35, -0.3], [0.6, 0.2], [0.45, 0.75], [-0.05, 0.9], [-0.45, 0.6], [-0.5, 0.0]], 'ink', 3, true, 'tint');
  p.line([[-0.35, -0.45], [0.05, -0.65], [0.35, -0.4], [0.05, -0.3]], 'primary', 2.5, true, 'primary');
  p.line([[0.05, -0.65], [0.1, -0.95]], 'primary', 3);
};
const pineapple: Glyph = p => {
  p.line(oval([0, 0.35], 0.5, 0.6), 'accent', 3, true, 'tint');
  [-0.25, 0.05, 0.35].forEach(y => p.line([[-0.45, y], [0.45, y + 0.3]], 'accent', 1.5));
  [-0.25, 0.05, 0.35].forEach(y => p.line([[0.45, y], [-0.45, y + 0.3]], 'accent', 1.5));
  p.line([[-0.3, -0.25], [-0.45, -0.75], [-0.1, -0.35], [0, -0.95], [0.1, -0.35], [0.45, -0.75], [0.3, -0.25]], 'primary', 2.5);
};
/** A rupee note; the text is drawn by the caller. */
const note: Glyph = p => {
  p.line([[-0.95, -0.5], [0.95, -0.5], [0.95, 0.5], [-0.95, 0.5]], 'primary', 3, true, 'tint');
  p.ring([0.55, 0], 0.25, 'primary', 2);
};
const chocolate: Glyph = p => {
  p.line([[-0.9, -0.45], [0.9, -0.45], [0.9, 0.45], [-0.9, 0.45]], 'ink', 3, true, 'tint');
  [-0.45, 0, 0.45].forEach(x => p.line([[x, -0.45], [x, 0.45]], 'ink', 1.5));
  p.line([[-0.9, 0], [0.9, 0]], 'ink', 1.5);
};
const shoes: Glyph = p => {
  [-0.5, 0.45].forEach(dx => {
    p.line([[dx - 0.45, 0.6], [dx - 0.45, 0.1], [dx - 0.15, 0.1], [dx, 0.3], [dx + 0.4, 0.38], [dx + 0.48, 0.6]], 'ink', 3, true);
  });
};
const chair: Glyph = p => {
  p.line([[-0.45, -0.95], [-0.45, 1]], 'ink', 3.5);
  p.line([[-0.45, 0.15], [0.55, 0.15], [0.55, 1]], 'ink', 3.5);
  p.line([[-0.45, -0.95], [-0.15, -0.95], [-0.15, 0.15]], 'ink', 3);
};
const pen: Glyph = p => {
  p.line([[-0.9, 0.55], [0.55, -0.45], [0.7, -0.25], [-0.75, 0.75]], 'ink', 3, true);
  p.line([[-0.9, 0.55], [-1, 0.85], [-0.75, 0.75]], 'ink', 2.5);
  p.line([[0.2, -0.35], [0.5, -0.7]], 'ink', 2.5);
};
/** A pen broken in two. */
const brokenPen: Glyph = p => {
  p.line([[-0.95, 0.65], [-0.2, 0.1], [-0.05, 0.3], [-0.8, 0.85]], 'ink', 3, true);
  p.line([[0.1, 0.05], [0.75, -0.45], [0.9, -0.25], [0.25, 0.25]], 'ink', 3, true);
  p.line([[-0.15, 0.0], [0.05, -0.2]], 'accent', 2);
  p.line([[0.05, 0.4], [0.2, 0.55]], 'accent', 2);
};
const notebook: Glyph = p => {
  p.line([[-0.65, -0.85], [0.7, -0.85], [0.7, 0.85], [-0.65, 0.85]], 'ink', 3, true);
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(y => p.ring([-0.65, y], 0.08, 'ink', 1.5));
  [-0.45, -0.15, 0.15, 0.45].forEach(y => p.line([[-0.4, y], [0.5, y]], 'grid', 1.5));
};
/** A lunch box with food. */
const lunchBox: Glyph = p => {
  p.line([[-0.85, -0.2], [0.85, -0.2], [0.85, 0.7], [-0.85, 0.7]], 'accent', 3, true);
  p.line([[-0.9, -0.2], [-0.9, -0.45], [0.9, -0.45], [0.9, -0.2]], 'accent', 3, true, 'tint');
  p.line([[0, -0.2], [0, 0.7]], 'accent', 2);
  p.ring([-0.42, 0.25], 0.18, 'ink', 2);
  p.line([[0.2, 0.15], [0.65, 0.15]], 'ink', 2);
  p.line([[0.2, 0.4], [0.65, 0.4]], 'ink', 2);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 3: Be Smart, Be Safe.

const car: Glyph = p => {
  p.line([[-0.95, 0.15], [-0.6, 0.15], [-0.4, -0.25], [0.35, -0.25], [0.6, 0.15], [0.95, 0.2], [0.95, 0.75], [-0.95, 0.75]], 'ink', 3, true);
  p.line([[-0.05, -0.25], [-0.05, 0.15]], 'ink', 2);
  wheels(p, [-0.55, 0.55], 0.22);
};
const bus: Glyph = p => {
  p.line([[-0.95, -0.35], [0.85, -0.35], [0.95, -0.1], [0.95, 0.8], [-0.95, 0.8]], 'accent', 3, true);
  [-0.75, -0.35, 0.05].forEach(x => p.line([[x, -0.2], [x + 0.3, -0.2], [x + 0.3, 0.15], [x, 0.15]], 'ink', 2, true));
  p.line([[0.5, -0.2], [0.8, -0.2], [0.8, 0.8]], 'ink', 2);
  p.line([[0.5, -0.2], [0.5, 0.8]], 'ink', 2);
  wheels(p, [-0.6, 0.65], 0.2);
};
const bicycle: Glyph = p => {
  p.ring([-0.55, 0.5], 0.42, 'ink', 3);
  p.ring([0.55, 0.5], 0.42, 'ink', 3);
  p.line([[-0.55, 0.5], [-0.1, 0.5], [0.3, -0.1], [-0.25, -0.1], [-0.55, 0.5]], 'accent', 3);
  p.line([[-0.1, 0.5], [-0.3, -0.25]], 'accent', 3);
  p.line([[0.3, -0.1], [0.55, 0.5]], 'accent', 3);
  p.line([[0.3, -0.1], [0.25, -0.35], [0.45, -0.38]], 'ink', 3);
  p.line([[-0.42, -0.28], [-0.18, -0.28]], 'ink', 4);
};
/** A traffic light on a pole: three lamps (top, middle, bottom). */
const trafficLight: Glyph = p => {
  p.line([[0, 0.2], [0, 1]], 'ink', 3);
  p.line([[-0.3, -1], [0.3, -1], [0.3, 0.2], [-0.3, 0.2]], 'ink', 3, true);
  [-0.75, -0.4, -0.05].forEach(y => p.ring([0, y], 0.14, 'ink', 2.5));
};
const phone: Glyph = p => {
  p.line([[-0.45, -0.9], [0.45, -0.9], [0.45, 0.9], [-0.45, 0.9]], 'ink', 3, true);
  p.line([[-0.32, -0.65], [0.32, -0.65], [0.32, 0.55], [-0.32, 0.55]], 'grid', 2, true, 'tint');
  p.ring([0, 0.72], 0.08, 'ink', 2);
};
const headphones: Glyph = p => {
  p.line(arc([0, 0.2], 0.7, 180, 360, 14), 'ink', 3.5);
  [-0.7, 0.7].forEach(x => p.line([[x - 0.18, 0.1], [x + 0.18, 0.1], [x + 0.18, 0.65], [x - 0.18, 0.65]], 'ink', 3, true, 'tint'));
};
/** A shining reflective sticker (a star with rays). */
const sticker: Glyph = p => {
  const pts: Pt[] = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 ? 0.28 : 0.6;
    return [r * Math.cos(a), r * Math.sin(a)];
  });
  p.line(pts, 'accent', 3, true, 'accent');
  [0, 1, 2, 3].forEach(i => {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    p.line([[0.72 * Math.cos(a), 0.72 * Math.sin(a)], [0.98 * Math.cos(a), 0.98 * Math.sin(a)]], 'accent', 2);
  });
};
const blender: Glyph = p => {
  p.line([[-0.45, -0.9], [0.45, -0.9], [0.35, 0.35], [-0.35, 0.35]], 'ink', 3, true);
  p.line([[-0.5, 0.35], [0.5, 0.35], [0.55, 0.95], [-0.55, 0.95]], 'ink', 3, true, 'tint');
  p.line([[-0.5, -1], [0.5, -1]], 'ink', 4);
  p.ring([0, 0.65], 0.12, 'ink', 2);
};
const iceCubes: Glyph = p => {
  [[-0.45, 0.25], [0.35, 0.3], [-0.05, -0.4]].forEach(([x, y]) => {
    const cx = x ?? 0;
    const cy = y ?? 0;
    p.line([[cx - 0.35, cy - 0.35], [cx + 0.35, cy - 0.35], [cx + 0.35, cy + 0.35], [cx - 0.35, cy + 0.35]], 'primary', 2.5, true, 'tint');
  });
};
const honey: Glyph = p => {
  p.line([[-0.55, -0.45], [0.55, -0.45], [0.6, 0.9], [-0.6, 0.9]], 'accent', 3, true, 'tint');
  p.line([[-0.6, -0.75], [0.6, -0.75], [0.6, -0.45], [-0.6, -0.45]], 'ink', 3, true);
  p.line(arc([0, 0.3], 0.3, 0, 360, 10, 0.2), 'accent', 2, true);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 4: One Thing at a Time.

const computer: Glyph = p => {
  p.line([[-0.85, -0.85], [0.85, -0.85], [0.85, 0.3], [-0.85, 0.3]], 'ink', 3, true);
  p.line([[-0.7, -0.7], [0.7, -0.7], [0.7, 0.15], [-0.7, 0.15]], 'grid', 2, true, 'tint');
  p.line([[0, 0.3], [0, 0.5]], 'ink', 3);
  p.line([[-0.9, 0.6], [0.9, 0.6], [1, 0.9], [-1, 0.9]], 'ink', 3, true);
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(x => p.line([[x, 0.72], [x + 0.12, 0.72]], 'ink', 2));
};
/** A candle: tall white body, a flame on top. */
const candle: Glyph = p => {
  p.line([[-0.25, -0.35], [0.25, -0.35], [0.25, 0.95], [-0.25, 0.95]], 'ink', 3, true);
  p.line([[0, -0.35], [0, -0.5]], 'ink', 2);
  p.line([[0, -0.95], [0.15, -0.65], [0, -0.5], [-0.15, -0.65]], 'accent', 2.5, true, 'accent');
};
const coconut: Glyph = p => {
  p.line(arc([0, 0.05], 0.8, 0, 360, 18, 0.88), 'ink', 3, true, 'accent');
  [[-0.2, -0.3], [0.15, -0.35], [0, -0.05]].forEach(([x, y]) => p.ring([x ?? 0, y ?? 0], 0.08, 'ink', 2, true));
};
/** Half a coconut: brown shell outside, white inside. */
const coconutHalf: Glyph = p => {
  p.line([...arc([0, 0], 0.85, 0, 180, 14), [-0.85, 0]], 'ink', 3, true, 'accent');
  p.line([...arc([0, 0], 0.65, 0, 180, 12), [-0.65, 0]], 'ink', 2, true, 'tint');
};
/** An open smiling mouth with a row of teeth on top and below. */
const teeth: Glyph = p => {
  p.line([[-0.95, -0.2], [-0.5, -0.45], [0.5, -0.45], [0.95, -0.2], [0.5, 0.5], [-0.5, 0.5]], 'accent', 3, true);
  p.line([[-0.75, -0.1], [0.75, -0.1]], 'ink', 2);
  p.line([[-0.6, 0.2], [0.6, 0.2]], 'ink', 2);
  [-0.5, -0.2, 0.1, 0.4].forEach(x => p.line([[x + 0.05, -0.4], [x + 0.05, -0.1]], 'ink', 2));
  [-0.35, -0.05, 0.25].forEach(x => p.line([[x + 0.05, 0.2], [x + 0.05, 0.45]], 'ink', 2));
};
const toothbrush: Glyph = p => {
  p.line([[-0.95, 0.15], [0.4, 0.15], [0.4, 0.3], [-0.95, 0.3]], 'ink', 3, true);
  p.line([[0.4, 0.1], [0.95, 0.1], [0.95, 0.3], [0.4, 0.3]], 'ink', 2, true);
  [0.5, 0.65, 0.8].forEach(x => p.line([[x, 0.1], [x, -0.15]], 'primary', 2.5));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 5: The Old Stag.

/** A stag (male deer): slim body, long legs, branched antlers. Stands on y = 1. */
const stag: Glyph = p => {
  p.line(oval([-0.1, 0.05], 0.5, 0.22), 'ink', 3, true);
  p.line([[0.32, -0.08], [0.48, -0.45], [0.8, -0.38], [0.84, -0.22], [0.55, -0.18]], 'ink', 3, true);
  p.line([[0.52, -0.46], [0.42, -0.8], [0.3, -0.95]], 'accent', 2.5);
  p.line([[0.44, -0.74], [0.58, -0.92]], 'accent', 2.5);
  p.line([[0.6, -0.45], [0.66, -0.78], [0.8, -0.95]], 'accent', 2.5);
  p.line([[0.65, -0.68], [0.5, -0.82]], 'accent', 2);
  p.ring([0.66, -0.32], 0.035, 'ink', 1.5, true);
  p.line([[-0.58, -0.05], [-0.68, -0.2]], 'ink', 2.5);
  [-0.42, -0.26, 0.12, 0.26].forEach(x => p.line([[x, 0.25], [x, 1]], 'ink', 3));
};
/** A deer without antlers (a doe or a young deer). Stands on y = 1. */
const deer: Glyph = p => {
  p.line(oval([-0.1, 0.05], 0.48, 0.21), 'ink', 3, true);
  p.line([[0.3, -0.08], [0.46, -0.45], [0.78, -0.38], [0.82, -0.22], [0.53, -0.18]], 'ink', 3, true);
  p.line([[0.5, -0.45], [0.46, -0.62], [0.58, -0.47]], 'ink', 2.5, true);
  p.ring([0.64, -0.32], 0.035, 'ink', 1.5, true);
  p.line([[-0.56, -0.05], [-0.66, -0.2]], 'ink', 2.5);
  [-0.4, -0.25, 0.1, 0.24].forEach(x => p.line([[x, 0.24], [x, 1]], 'ink', 3));
};
/** A giraffe: long neck, small horns, patches. Stands on y = 1. */
const giraffe: Glyph = p => {
  p.line(oval([-0.25, 0.15], 0.42, 0.2), 'ink', 3, true);
  p.line([[0.05, 0.05], [0.4, -0.75], [0.52, -0.7], [0.18, 0.12]], 'ink', 3, true);
  p.line([[0.36, -0.78], [0.42, -0.92], [0.72, -0.82], [0.7, -0.72], [0.46, -0.68]], 'ink', 3, true);
  p.line([[0.42, -0.9], [0.4, -1]], 'ink', 2);
  p.line([[0.5, -0.88], [0.52, -0.98]], 'ink', 2);
  [[-0.4, 0.12], [-0.15, 0.18], [0.24, -0.3], [0.34, -0.55]].forEach(([x, y]) => p.ring([x ?? 0, y ?? 0], 0.06, 'accent', 2, true));
  [-0.55, -0.4, -0.05, 0.08].forEach(x => p.line([[x, 0.32], [x, 1]], 'ink', 3));
};
/** A monkey sitting: round head with ears, body, a long curled tail. */
const monkey: Glyph = p => {
  p.ring([0, -0.5], 0.3, 'ink', 3);
  p.ring([-0.33, -0.5], 0.1, 'ink', 2.5);
  p.ring([0.33, -0.5], 0.1, 'ink', 2.5);
  p.line(oval([0, -0.45], 0.16, 0.12), 'ink', 2, true, 'tint');
  p.line(oval([0, 0.25], 0.32, 0.42), 'ink', 3, true);
  p.line([[-0.25, 0.1], [-0.5, 0.35], [-0.35, 0.55]], 'ink', 3);
  p.line([[0.25, 0.1], [0.5, 0.35], [0.35, 0.55]], 'ink', 3);
  p.line([[0.25, 0.55], [0.7, 0.75], [0.85, 0.4], [0.7, 0.25]], 'ink', 2.5);
  p.line([[-0.25, 0.62], [-0.4, 0.95]], 'ink', 3);
  p.line([[0.1, 0.65], [0.2, 0.95]], 'ink', 3);
};
const rabbit: Glyph = p => {
  p.line(oval([-0.1, 0.45], 0.45, 0.35), 'ink', 3, true);
  p.ring([0.38, 0.05], 0.22, 'ink', 3);
  p.line(oval([0.28, -0.42], 0.07, 0.28), 'ink', 2.5, true);
  p.line(oval([0.46, -0.4], 0.07, 0.28), 'ink', 2.5, true);
  p.ring([0.45, 0.02], 0.035, 'ink', 1.5, true);
  p.ring([-0.58, 0.4], 0.1, 'ink', 2.5);
  p.line([[-0.3, 0.8], [0.1, 0.8]], 'ink', 3);
};
/** A small hill covered in grass. Stands on y = 1. */
const hillock: Glyph = p => {
  p.line([...arc([0, 1], 0.95, 180, 360, 16, 0.75), [0.95, 1]], 'primary', 3, true, 'primary');
  [[-0.5, 0.55], [-0.15, 0.32], [0.25, 0.35], [0.6, 0.62]].forEach(([x, y]) => {
    const cx = x ?? 0;
    const cy = y ?? 0;
    p.line([[cx - 0.08, cy], [cx - 0.12, cy - 0.12]], 'primary', 2);
    p.line([[cx, cy], [cx, cy - 0.16]], 'primary', 2);
    p.line([[cx + 0.08, cy], [cx + 0.12, cy - 0.12]], 'primary', 2);
  });
};
/** A bowl of jalebis (coiled sweets). */
const jalebis: Glyph = p => {
  p.line([...arc([0, 0.1], 0.9, 0, 180, 14, 0.7), [-0.9, 0.1]], 'ink', 3, true);
  [-0.5, 0, 0.5].forEach((x, i) => p.line(arc([x, -0.05 - (i % 2) * 0.1], 0.22, 0, 600, 20, 0.16).map(([a, b], k) => [x + (a - x) * (0.4 + k / 33), b] as Pt), 'accent', 3));
};
const leaves: Glyph = p => {
  [-35, 0, 35].forEach(deg => {
    const a = (deg * Math.PI) / 180;
    const tip: Pt = [Math.sin(a) * 0.9, -Math.cos(a) * 0.9 + 0.3];
    const mid: Pt = [tip[0] * 0.5, (tip[1] + 0.3) / 2];
    p.line([[0, 0.3], [mid[0] - 0.22, mid[1]], tip, [mid[0] + 0.22, mid[1]]], 'primary', 2.5, true, 'primary');
    p.line([[0, 0.3], tip], 'primary', 1.5);
  });
  p.line([[0, 0.3], [0, 0.95]], 'ink', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 6: Braille.

const hammer: Glyph = p => {
  p.line([[-0.1, -0.3], [0.1, -0.3], [0.1, 0.95], [-0.1, 0.95]], 'ink', 3, true, 'accent');
  p.line([[-0.6, -0.75], [0.6, -0.75], [0.6, -0.3], [-0.6, -0.3]], 'ink', 3, true, 'tint');
};
/** A blacksmith's anvil. Stands on y = 1. */
const anvil: Glyph = p => {
  p.line([[-0.95, -0.2], [0.6, -0.2], [0.95, -0.05], [0.4, 0.15], [0.25, 0.15], [0.3, 0.6], [0.55, 1], [-0.55, 1], [-0.3, 0.6], [-0.25, 0.15], [-0.7, 0.15]], 'ink', 3, true, 'tint');
};
const goggles: Glyph = p => {
  p.line(oval([-0.45, 0], 0.35, 0.28), 'ink', 3, true, 'tint');
  p.line(oval([0.45, 0], 0.35, 0.28), 'ink', 3, true, 'tint');
  p.line([[-0.1, 0], [0.1, 0]], 'ink', 3);
  p.line([[-0.8, 0], [-0.98, -0.1]], 'ink', 2.5);
  p.line([[0.8, 0], [0.98, -0.1]], 'ink', 2.5);
};
/** A firecracker with a lit fuse. */
const firecracker: Glyph = p => {
  p.line([[-0.25, -0.3], [0.25, -0.3], [0.25, 0.95], [-0.25, 0.95]], 'accent', 3, true, 'accent');
  p.line([[0, -0.3], [0.15, -0.55], [0.05, -0.7]], 'ink', 2);
  [0, 60, 120, 180, 240, 300].forEach(deg => {
    const a = (deg * Math.PI) / 180;
    p.line([[0.05 + Math.cos(a) * 0.1, -0.8 + Math.sin(a) * 0.1], [0.05 + Math.cos(a) * 0.25, -0.8 + Math.sin(a) * 0.25]], 'accent', 2);
  });
};
/** A squirrel sitting, with a big bushy tail. */
const squirrel: Glyph = p => {
  p.line(oval([0.15, 0.35], 0.25, 0.4), 'ink', 3, true);
  p.ring([0.35, -0.2], 0.2, 'ink', 3);
  p.line([[0.25, -0.38], [0.3, -0.52], [0.38, -0.38]], 'ink', 2.5, true);
  p.ring([0.42, -0.22], 0.03, 'ink', 1.5, true);
  p.line([[-0.05, 0.6], [-0.6, 0.6], [-0.85, 0.1], [-0.7, -0.5], [-0.35, -0.6], [-0.2, -0.2], [-0.45, 0.05], [-0.1, 0.3]], 'accent', 3, true, 'accent');
  p.line([[0.2, 0.75], [0.4, 0.95]], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 7: Fit Body, Fit Mind, Fit Nation.

const hockeyStick: Glyph = p => {
  p.line([[-0.2, -0.95], [0.15, 0.6], [0.3, 0.85], [0.75, 0.85]], 'ink', 4);
  p.ring([0.85, 0.82], 0.1, 'accent', 2.5, true);
};
/** A roller skate seen from the side. */
const skate: Glyph = p => {
  p.line([[-0.6, -0.6], [0, -0.6], [0.1, 0], [0.8, 0.1], [0.85, 0.35], [-0.6, 0.35]], 'ink', 3, true, 'tint');
  p.line([[-0.45, -0.4], [-0.05, -0.4]], 'ink', 2);
  wheels(p, [-0.4, 0.55], 0.18, 0.55);
};
const guitar: Glyph = p => {
  p.line(oval([-0.3, 0.45], 0.42, 0.4), 'ink', 3, true, 'accent');
  p.line(oval([0.05, 0.05], 0.3, 0.28), 'ink', 3, true, 'accent');
  p.ring([-0.18, 0.3], 0.12, 'ink', 2.5, true);
  p.line([[0.15, -0.05], [0.85, -0.85]], 'ink', 4);
  p.line([[0.78, -0.95], [0.98, -0.75]], 'ink', 4);
};
/** A medal on a ribbon. */
const medal: Glyph = p => {
  p.line([[-0.45, -0.95], [-0.1, -0.1]], 'primary', 4);
  p.line([[0.45, -0.95], [0.1, -0.1]], 'primary', 4);
  p.ring([0, 0.35], 0.45, 'accent', 3, true);
  p.ring([0, 0.35], 0.25, 'ink', 2);
};
/** A pair of music notes (shows music, not sound). */
const musicNote: Glyph = p => {
  p.line([[-0.45, 0.55], [-0.45, -0.7], [0.55, -0.9], [0.55, 0.35]], 'ink', 3);
  p.line([[-0.45, -0.45], [0.55, -0.65]], 'ink', 3);
  p.line(oval([-0.62, 0.6], 0.2, 0.15), 'ink', 2.5, true, 'ink');
  p.line(oval([0.38, 0.4], 0.2, 0.15), 'ink', 2.5, true, 'ink');
};

// ---------------------------------------------------------------------------------------------------
// Chapter 11: A Journey to the Magical Mountains.

/** A yak: a big shaggy body with a fringe of long hair, a hump and curved horns. */
const yak: Glyph = p => {
  p.line(oval([-0.1, 0.05], 0.62, 0.36), 'ink', 3, true, 'tint');
  p.line([[-0.6, 0.3], [-0.5, 0.5], [-0.35, 0.32], [-0.2, 0.52], [-0.05, 0.34], [0.1, 0.52], [0.25, 0.34], [0.4, 0.5]], 'ink', 2.5);
  p.line([[0.4, -0.15], [0.62, -0.32], [0.88, -0.2], [0.9, 0.08], [0.6, 0.1]], 'ink', 3, true);
  p.line([[0.62, -0.3], [0.52, -0.5], [0.62, -0.62]], 'ink', 2.5);
  p.line([[0.82, -0.27], [0.9, -0.5], [0.8, -0.62]], 'ink', 2.5);
  p.ring([0.76, -0.12], 0.04, 'ink', 1.5, true);
  [-0.5, -0.3, 0.1, 0.3].forEach(x => p.line([[x, 0.48], [x, 1]], 'ink', 3.5));
  p.line([[-0.72, 0.0], [-0.9, 0.3]], 'ink', 2.5);
};
/** A snowman: two snowballs, a hat, a carrot nose and stick arms. */
const snowman: Glyph = p => {
  p.ring([0, 0.5], 0.5, 'ink', 3);
  p.ring([0, -0.3], 0.32, 'ink', 3);
  p.line([[-0.3, -0.6], [0.3, -0.6]], 'ink', 3);
  p.line([[-0.18, -0.6], [-0.18, -0.9], [0.18, -0.9], [0.18, -0.6]], 'ink', 3, true, 'ink');
  p.line([[0.02, -0.28], [0.25, -0.22], [0.02, -0.18]], 'accent', 2.5, true, 'accent');
  p.ring([-0.1, -0.38], 0.035, 'ink', 1.5, true);
  p.ring([0.12, -0.38], 0.035, 'ink', 1.5, true);
  p.line([[-0.45, 0.25], [-0.9, -0.05]], 'ink', 2.5);
  p.line([[0.45, 0.25], [0.9, -0.05]], 'ink', 2.5);
};
/** A santoor: a trapezium box with strings, and two thin hammers. */
const santoor: Glyph = p => {
  p.line([[-0.9, 0.5], [0.9, 0.5], [0.6, -0.3], [-0.6, -0.3], [-0.9, 0.5]], 'ink', 3, true, 'tint');
  [-0.15, 0.05, 0.25].forEach(y => p.line([[-0.75 + (0.5 - y) * 0.2, y], [0.75 - (0.5 - y) * 0.2, y]], 'ink', 1.5));
  p.line([[-0.3, -0.75], [-0.1, -0.35]], 'accent', 2.5);
  p.line([[0.3, -0.75], [0.1, -0.35]], 'accent', 2.5);
};

/** Glyphs of this unit by name. */
export const G4 = {
  hospital,
  bank,
  postOffice,
  bookStore,
  park,
  ambulance,
  wheelchair,
  broom,
  key,
  keys,
  sticks,
  bouquet,
  bee,
  hive,
  wolf,
  letter,
  window,
  plate,
  goat,
  bells,
  shop,
  mango,
  tomato,
  brinjal,
  pineapple,
  note,
  chocolate,
  shoes,
  chair,
  pen,
  brokenPen,
  notebook,
  lunchBox,
  car,
  bus,
  bicycle,
  trafficLight,
  phone,
  headphones,
  sticker,
  blender,
  iceCubes,
  honey,
  computer,
  candle,
  coconut,
  coconutHalf,
  teeth,
  toothbrush,
  stag,
  deer,
  giraffe,
  monkey,
  rabbit,
  hillock,
  jalebis,
  leaves,
  hammer,
  anvil,
  goggles,
  firecracker,
  squirrel,
  hockeyStick,
  skate,
  guitar,
  medal,
  musicNote,
  yak,
  snowman,
  santoor,
} satisfies Record<string, Glyph>;
export type G4Name = keyof typeof G4;

/** Glyphs whose feet (or bottom) sit on `at`. */
export const STANDING4 = new Set<G4Name>(['hospital', 'bank', 'postOffice', 'bookStore', 'park', 'ambulance', 'wolf', 'goat', 'shop', 'chair', 'car', 'bus', 'bicycle', 'trafficLight', 'stag', 'deer', 'giraffe', 'hillock', 'anvil', 'yak', 'snowman']);
