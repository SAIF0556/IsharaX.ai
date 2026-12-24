/**
 * Line-art glyphs for the Class 1 Hindi (Sarangi) lessons and games, chapters 11 to 19: the foods, animals and
 * things of these chapters (a corn cob, a bear, a kulfi, a frying pan, ...). Each draws in the -1..1 unit box
 * (y down); animals stand on y = 1, so place them with `glyph(d, g, { at: [x, groundY], size, standing: true })`.
 * Facing right; `facing: 'left'` mirrors. Everything else is centred on (0, 0).
 */
import { arc, type Glyph, type Pen } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

const eye = (p: Pen, at: Pt, r = 0.05) => p.ring(at, r, 'ink', 2, true);

// ---------------------------------------------------------------------------------------------------
// Chapter 11: corn and cooking.

/** A corn cob (भुट्टा) standing up, kernels in rows and two husk leaves; `roasted` adds dark burnt spots. */
function cob(roasted: boolean): Glyph {
  return p => {
    p.line(arc([0, -0.12], 0.36, 0, 360, 20, 0.78), 'ink', 3, true);
    for (let r = 0; r < 6; r++) {
      const y = -0.68 + r * 0.22;
      const cols = r % 2 === 0 ? [-0.16, 0.16] : [-0.3, 0, 0.3];
      cols.forEach(x => {
        if (Math.abs(x) < 0.34 * Math.sqrt(Math.max(0, 1 - ((y + 0.12) / 0.78) ** 2))) {
          p.ring([x, y], 0.07, 'accent', 2, !roasted || (r + Math.round(x * 10)) % 3 !== 0);
        }
      });
    }
    if (roasted) {
      ([[-0.12, -0.45], [0.15, -0.05], [-0.1, 0.3], [0.18, 0.45]] as Pt[]).forEach(c => p.ring(c, 0.06, 'ink', 2, true));
    }
    p.line([[0, 0.98], [-0.42, 0.55], [-0.44, 0.05]], 'primary', 3);
    p.line([[0, 0.98], [0.44, 0.55], [0.46, 0.15]], 'primary', 3);
  };
}
export const cornCob: Glyph = cob(false);
export const roastedCob: Glyph = cob(true);

/** Small flames over glowing coals: cooking on an open fire. */
export const flames: Glyph = p => {
  ([[-0.5, 0.15], [0, -0.1], [0.5, 0.15]] as Pt[]).forEach(([x, y]) => {
    p.line([[x - 0.25, 0.7], [x - 0.22, y + 0.25], [x - 0.05, y + 0.35], [x, y - 0.45], [x + 0.08, y + 0.3], [x + 0.25, y + 0.2], [x + 0.25, 0.7]], 'accent', 3, true, 'accent');
  });
  p.line([[-0.95, 0.72], [0.95, 0.72], [0.8, 0.95], [-0.8, 0.95]], 'ink', 3, true);
};

/** A bear (भालू): a big round body, short thick legs, round ears and a snout. Stands on y = 1. */
export const bear: Glyph = p => {
  p.line(arc([-0.12, 0.25], 0.72, 0, 360, 22, 0.45), 'ink', 3, true);
  [-0.65, -0.4, 0.15, 0.4].forEach(x => p.line([[x, 0.6], [x, 1]], 'ink', 5));
  p.line(arc([0.62, -0.12], 0.3, 0, 360, 16, 0.28), 'ink', 3, true);
  p.ring([0.46, -0.4], 0.09, 'ink', 2.5);
  p.ring([0.76, -0.4], 0.09, 'ink', 2.5);
  p.line(arc([0.88, -0.03], 0.11, -80, 80, 6, 0.09), 'ink', 2.5);
  eye(p, [0.98, -0.06], 0.045);
  eye(p, [0.68, -0.17]);
};

/** A kulfi (कुल्फ़ी) on a stick. */
export const kulfi: Glyph = p => {
  p.line([[-0.4, -0.55], ...arc([0, -0.55], 0.4, 180, 360, 10, 0.35), [0.4, -0.55], [0.28, 0.45], [-0.28, 0.45]], 'accent', 3, true, 'tint');
  p.line([[-0.3, -0.2], [0.32, -0.1]], 'grid', 2);
  p.line([[0, 0.45], [0, 1]], 'ink', 4);
};

/** A cucumber (खीरा): long and green, with a few lines. */
export const cucumber: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 20, 0.32), 'primary', 3, true);
  ([[-0.5, -0.05], [-0.1, 0.08], [0.3, -0.06], [0.62, 0.06]] as Pt[]).forEach(([x, y]) => p.line([[x - 0.08, y], [x + 0.08, y]], 'primary', 2));
};

/** A puffed puri (पूरी), fried in oil. */
export const puri: Glyph = p => {
  p.line(arc([0, 0.1], 0.9, 0, 360, 20, 0.5), 'accent', 3, true);
  p.line(arc([0, 0.1], 0.6, 200, 340, 8, 0.3), 'accent', 2);
};

/** A papad (पापड़): a thin flat round with tiny dots. */
export const papad: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 22, 0.4), 'ink', 3, true);
  ([[-0.5, 0], [-0.2, -0.15], [0.15, 0.1], [0.45, -0.1], [0, 0.22], [-0.3, 0.2]] as Pt[]).forEach(c => p.ring(c, 0.04, 'ink', 1.5, true));
};

/** A kadhai (कड़ाही): a deep frying pan with two handles and oil. */
export const kadhai: Glyph = p => {
  p.line(arc([0, -0.2], 0.95, 180, 0, 14, 0.75), 'ink', 3.5);
  p.line([[-0.95, -0.2], [0.95, -0.2]], 'ink', 2.5);
  p.ring([-1.05, -0.28], 0.12, 'ink', 2.5);
  p.ring([1.05, -0.28], 0.12, 'ink', 2.5);
  p.line(Array.from({ length: 9 }, (_, i) => [-0.75 + i * 0.19, -0.05 + (i % 2 ? 0.05 : -0.03)] as Pt), 'accent', 2);
};

/** Wavy lines of steam rising (above a pot of boiling water); the lines go up from y = 1 to y = -1. */
export const steam: Glyph = p => {
  [-0.5, 0, 0.5].forEach(x =>
    p.line(Array.from({ length: 9 }, (_, i) => [x + 0.15 * Math.sin(i * 1.2), 1 - i * 0.25] as Pt), 'grid', 2.5),
  );
};
