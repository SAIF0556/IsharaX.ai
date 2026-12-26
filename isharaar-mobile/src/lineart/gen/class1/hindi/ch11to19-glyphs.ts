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

// ---------------------------------------------------------------------------------------------------
// Chapter 12: rotis, the kitchen and the letter pictures.

/** A rolling pin (बेलन), lying flat. */
export const rollingPin: Glyph = p => {
  p.line([[-0.62, -0.16], [0.62, -0.16], [0.62, 0.16], [-0.62, 0.16]], 'ink', 3, true);
  p.line([[-0.62, 0], [-1, 0]], 'ink', 5);
  p.line([[0.62, 0], [1, 0]], 'ink', 5);
};

/** A tawa (तवा): a flat round iron pan seen from the side, with a handle. */
export const tawa: Glyph = p => {
  p.line(arc([0, 0], 0.8, 0, 360, 20, 0.22), 'ink', 3.5, true);
  p.line([[0.78, -0.05], [1.05, -0.2]], 'ink', 4);
};

/** A puffed-up roti (फूली रोटी): a dome with brown spots. */
export const puffedRoti: Glyph = p => {
  p.line([[-0.9, 0.35], ...arc([0, 0.35], 0.9, 180, 360, 14, 0.75), [0.9, 0.35]], 'accent', 3, true, 'tint');
  p.line(arc([0, 0.35], 0.9, 0, 180, 10, 0.2), 'accent', 2.5);
  ([[-0.35, -0.05], [0.2, -0.2], [0.45, 0.1]] as Pt[]).forEach(c => p.ring(c, 0.06, 'accent', 2, true));
};

/** A roti that is not round: a wobbly shape. */
export const wobblyRoti: Glyph = p => {
  p.line([[-0.85, -0.1], [-0.6, -0.65], [-0.05, -0.55], [0.3, -0.85], [0.8, -0.45], [0.7, 0.1], [0.95, 0.5], [0.35, 0.75], [-0.2, 0.55], [-0.7, 0.7], [-0.95, 0.3]], 'ink', 3, true);
};

/** A lock (ताला) with its curved shackle. */
export const lock: Glyph = p => {
  p.line([[-0.55, -0.1], [0.55, -0.1], [0.55, 0.9], [-0.55, 0.9]], 'ink', 3.5, true, 'tint');
  p.line([[-0.32, -0.1], ...arc([0, -0.4], 0.32, 180, 360, 10), [0.32, -0.1]], 'ink', 4);
  p.ring([0, 0.3], 0.1, 'ink', 2.5, true);
  p.line([[0, 0.35], [0, 0.6]], 'ink', 3);
};

/** A swing (झूला) hanging from a branch; the seat is at y = 0.8. */
export const swing: Glyph = p => {
  p.line([[-1, -0.95], [1, -0.85]], 'ink', 4);
  p.line([[-0.45, -0.92], [-0.45, 0.8]], 'ink', 2);
  p.line([[0.45, -0.88], [0.45, 0.8]], 'ink', 2);
  p.line([[-0.6, 0.8], [0.6, 0.8], [0.6, 0.92], [-0.6, 0.92]], 'ink', 3, true);
};

/** Toys (खिलौने): a doll and a ball. */
export const toys: Glyph = p => {
  p.ring([-0.4, -0.55], 0.22, 'ink', 3);
  p.line([[-0.4, -0.33], [-0.75, 0.75], [-0.05, 0.75]], 'accent', 3, true);
  p.line([[-0.62, 0], [-0.18, 0]], 'ink', 2.5);
  p.ring([0.55, 0.45], 0.32, 'primary', 3);
  p.line([[0.23, 0.45], [0.87, 0.45]], 'primary', 2);
};

/** A damru (डमरू): a small two-headed hand drum shaped like an hourglass. */
export const damru: Glyph = p => {
  p.line([[-0.6, -0.75], [0.6, -0.75], [0.08, 0], [0.6, 0.75], [-0.6, 0.75], [-0.08, 0]], 'accent', 3, true);
  p.line([[0.08, 0], [0.75, 0.2]], 'ink', 2);
  p.ring([0.8, 0.22], 0.07, 'ink', 2, true);
};

/** An onion (प्याज). */
export const onion: Glyph = p => {
  p.line([[0, -0.95], [0.12, -0.55], ...arc([0, 0.2], 0.75, -70, 250, 18), [-0.12, -0.55]], 'accent', 3, true);
  p.line([[0, -0.5], [0, 0.85]], 'accent', 1.5);
};

/** A tomato (टमाटर): round, with a green star of leaves on top. */
export const tomato: Glyph = p => {
  p.line(arc([0, 0.1], 0.85, 0, 360, 20, 0.75), 'accent', 3, true);
  p.line([[-0.35, -0.6], [0, -0.5], [0.35, -0.6]], 'primary', 3);
  p.line([[0, -0.5], [0, -0.85]], 'primary', 3);
};

/** A pumpkin (कद्दू): a wide round with grooves and a short stem. */
export const pumpkin: Glyph = p => {
  p.line(arc([0, 0.15], 0.95, 0, 360, 22, 0.7), 'accent', 3, true);
  p.line(arc([0, 0.15], 0.45, 0, 360, 16, 0.7), 'accent', 2, true);
  p.line([[0, -0.55], [0.1, -0.9]], 'primary', 4);
};

/** A brinjal (बैंगन): a long curved body with a green cap. */
export const brinjal: Glyph = p => {
  p.line([...arc([0.25, 0.3], 0.55, -60, 200, 16, 0.6), [-0.35, -0.3], [0, -0.5]], 'ink', 3, true, 'ink');
  p.line([[-0.1, -0.55], [0.35, -0.3], [0.5, -0.55]], 'primary', 3);
  p.line([[0.2, -0.45], [0.05, -0.95]], 'primary', 3);
};

/** A ladle (करछी): a long handle and a small round cup. */
export const ladle: Glyph = p => {
  p.line([[0.9, -0.9], [-0.25, 0.3]], 'ink', 3.5);
  p.line(arc([-0.45, 0.5], 0.35, -20, 200, 10), 'ink', 3, true);
};

/** Puffed rice (मुरमुरे): a small heap of grains. */
export const puffedRice: Glyph = p => {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c <= r; c++) {
      p.line(arc([(c - r / 2) * 0.42, -0.6 + r * 0.42], 0.16, 0, 360, 8, 0.1), 'ink', 2, true);
    }
  }
};

/** Sev (सेव): thin crunchy strands in a heap. */
export const sev: Glyph = p => {
  [-0.5, -0.2, 0.1, 0.4].forEach((y, i) =>
    p.line(Array.from({ length: 9 }, (_, k) => [-0.8 + k * 0.2 + i * 0.05, y + 0.12 * Math.sin(k * 1.7 + i)] as Pt), 'accent', 2.5),
  );
};

// ---------------------------------------------------------------------------------------------------
// Chapter 13: the fair.

/** A big wheel swing (a giant wheel) with seats; stands on y = 1. */
export const giantWheel: Glyph = p => {
  p.ring([0, -0.25], 0.68, 'ink', 3);
  p.ring([0, -0.25], 0.08, 'ink', 2.5, true);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const end: Pt = [0.68 * Math.cos(a), -0.25 + 0.68 * Math.sin(a)];
    p.line([[0, -0.25], end], 'grid', 2);
    p.line([[end[0] - 0.12, end[1] + 0.02], [end[0] + 0.12, end[1] + 0.02], [end[0] + 0.1, end[1] + 0.16], [end[0] - 0.1, end[1] + 0.16]], 'accent', 2.5, true);
  }
  p.line([[-0.5, 1], [0, -0.25], [0.5, 1]], 'ink', 3.5);
};

/** A bunch of three balloons on strings, tied at the bottom (y = 1). */
export const balloons: Glyph = p => {
  ([[-0.45, -0.5, 'accent'], [0.45, -0.45, 'primary'], [0, -0.75, 'ink']] as const).forEach(([x, y, role]) => {
    p.line(arc([x, y], 0.3, 0, 360, 14, 0.36), role, 3, true);
    p.line([[x, y + 0.36], [0, 1]], 'grid', 1.5);
  });
};

/** A handcart (ठेला) with two wheels and a flat top; stands on y = 1. */
export const cart: Glyph = p => {
  p.line([[-0.95, 0.1], [0.8, 0.1], [0.8, 0.3], [-0.95, 0.3]], 'ink', 3, true, 'tint');
  p.line([[0.8, 0.2], [1, 0.05]], 'ink', 3);
  p.ring([-0.55, 0.68], 0.3, 'ink', 3);
  p.ring([0.4, 0.68], 0.3, 'ink', 3);
  p.line([[-0.55, 0.38], [-0.55, 0.98]], 'grid', 1.5);
  p.line([[0.4, 0.38], [0.4, 0.98]], 'grid', 1.5);
};

/** A jalebi (जलेबी): an orange spiral. */
export const jalebi: Glyph = p => {
  p.line(Array.from({ length: 34 }, (_, i) => {
    const a = i * 0.5;
    const r = 0.12 + i * 0.026;
    return [r * Math.cos(a), r * Math.sin(a)] as Pt;
  }), 'accent', 2.5);
};

/** Spectacles (ऐनक): two round glasses and a bridge, with side arms. */
export const specs: Glyph = p => {
  p.ring([-0.45, 0], 0.32, 'ink', 3);
  p.ring([0.45, 0], 0.32, 'ink', 3);
  p.line(arc([0, 0.02], 0.13, 200, 340, 6), 'ink', 2.5);
  p.line([[-0.77, -0.05], [-1, -0.25]], 'ink', 2.5);
  p.line([[0.77, -0.05], [1, -0.25]], 'ink', 2.5);
};

/** Money (पैसे): a note and two coins. */
export const money: Glyph = p => {
  p.line([[-0.95, -0.55], [0.35, -0.55], [0.35, 0.15], [-0.95, 0.15]], 'primary', 3, true);
  p.ring([-0.3, -0.2], 0.16, 'primary', 2);
  p.ring([0.55, 0.45], 0.3, 'accent', 3);
  p.ring([0.05, 0.6], 0.26, 'accent', 3);
};

/** A doll (गुड़िया) in a frock. */
export const doll: Glyph = p => {
  p.ring([0, -0.62], 0.26, 'ink', 3);
  p.line([[-0.24, -0.72], [-0.38, -0.25]], 'ink', 2.5);
  p.line([[0.24, -0.72], [0.38, -0.25]], 'ink', 2.5);
  p.line([[0, -0.36], [-0.55, 0.65], [0.55, 0.65]], 'accent', 3, true);
  p.line([[-0.3, -0.1], [-0.65, 0.15]], 'ink', 2.5);
  p.line([[0.3, -0.1], [0.65, 0.15]], 'ink', 2.5);
  p.line([[-0.2, 0.65], [-0.2, 0.98]], 'ink', 2.5);
  p.line([[0.2, 0.65], [0.2, 0.98]], 'ink', 2.5);
};

/** A string of triangle flags (bunting) across the top of the box. */
export const bunting: Glyph = p => {
  p.line([[-1, -0.7], [0, -0.45], [1, -0.7]], 'grid', 2);
  for (let i = 0; i < 8; i++) {
    const x = -0.88 + i * 0.25;
    const y = -0.7 + 0.25 * (1 - Math.abs(x));
    p.line([[x - 0.09, y], [x + 0.09, y], [x, y + 0.22]], i % 2 ? 'accent' : 'primary', 2.5, true);
  }
};

/** A toran: a string of mango leaves and flowers hung over a door (across the top of the box). */
export const toran: Glyph = p => {
  p.line([[-1, -0.9], [1, -0.9]], 'ink', 2.5);
  for (let i = 0; i < 9; i++) {
    const x = -0.88 + i * 0.22;
    if (i % 2) {
      p.ring([x, -0.78], 0.08, 'accent', 2.5);
    } else {
      p.line([[x, -0.9], [x - 0.07, -0.68], [x, -0.5], [x + 0.07, -0.68]], 'primary', 2.5, true);
    }
  }
};

// ---------------------------------------------------------------------------------------------------
// Chapter 14: the hen and the duck.

/** A duck (बत्तख) seen from the side, facing right, standing: a long body, a flat bill and webbed feet on y = 1. */
export const duck: Glyph = p => {
  p.line([...arc([-0.1, 0.25], 0.62, 180, 360, 12, 0.36), [0.45, 0.2], ...arc([-0.1, 0.25], 0.62, 0, 180, 12, 0.36).slice(1)], 'ink', 3, true);
  p.line([[0.35, 0.05], [0.42, -0.45]], 'ink', 3);
  p.ring([0.5, -0.6], 0.2, 'ink', 3);
  p.line([[0.66, -0.62], [0.98, -0.58], [0.96, -0.5], [0.66, -0.5]], 'accent', 2.5, true, 'accent');
  eye(p, [0.53, -0.66]);
  p.line([[-0.55, 0.2], [-0.15, 0.35], [-0.35, 0.05]], 'grid', 2);
  p.line([[-0.1, 0.6], [-0.1, 0.92]], 'accent', 2.5);
  p.line([[0.15, 0.6], [0.15, 0.92]], 'accent', 2.5);
  p.line([[-0.25, 1], [-0.1, 0.92], [0.05, 1]], 'accent', 2.5, true, 'accent');
  p.line([[0, 1], [0.15, 0.92], [0.3, 1]], 'accent', 2.5, true, 'accent');
};

/** A duck swimming: the same body with no legs, sitting on the water line (y = 0.55). */
export const swimmingDuck: Glyph = p => {
  p.line([...arc([-0.1, 0.25], 0.62, 180, 360, 12, 0.32), [0.45, 0.2], ...arc([-0.1, 0.25], 0.62, 0, 180, 12, 0.32).slice(1)], 'ink', 3, true);
  p.line([[0.35, 0.05], [0.42, -0.45]], 'ink', 3);
  p.ring([0.5, -0.6], 0.2, 'ink', 3);
  p.line([[0.66, -0.62], [0.98, -0.58], [0.96, -0.5], [0.66, -0.5]], 'accent', 2.5, true, 'accent');
  eye(p, [0.53, -0.66]);
  p.line([[-0.55, 0.2], [-0.15, 0.32], [-0.35, 0.05]], 'grid', 2);
};

/** A chick (चूज़ा): a small round body, a round head, a tiny beak and two thin legs on y = 1. */
export const chick: Glyph = p => {
  p.ring([-0.05, 0.3], 0.45, 'accent', 3);
  p.ring([0.32, -0.3], 0.28, 'accent', 3);
  p.line([[0.58, -0.34], [0.8, -0.26], [0.58, -0.2]], 'ink', 2.5, true, 'ink');
  eye(p, [0.38, -0.36], 0.05);
  p.line([[-0.15, 0.74], [-0.15, 1]], 'ink', 2);
  p.line([[0.1, 0.74], [0.1, 1]], 'ink', 2);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 15: Holi.

/** A pichkari (पिचकारी): a squirt gun for coloured water, nozzle to the right, with a jet. */
export const pichkari: Glyph = p => {
  p.line([[-0.7, -0.15], [0.35, -0.15], [0.35, 0.15], [-0.7, 0.15]], 'accent', 3, true, 'tint');
  p.line([[0.35, -0.05], [0.65, -0.03], [0.65, 0.03], [0.35, 0.05]], 'ink', 2.5, true);
  p.line([[-0.7, 0], [-0.95, 0]], 'ink', 3);
  p.line([[-0.95, -0.2], [-0.95, 0.2]], 'ink', 3);
  ([[0.78, -0.08], [0.9, -0.16], [1, -0.26]] as Pt[]).forEach((c, i) => p.ring(c, 0.04 + i * 0.015, 'primary', 2, true));
};

/** Gulal (गुलाल): a heap of colour powder on a plate. */
export const gulal: Glyph = p => {
  p.line(arc([0, 0.45], 0.9, 0, 180, 14, 0.25), 'ink', 3);
  p.line([[-0.9, 0.45], [0.9, 0.45]], 'ink', 3);
  p.line([[-0.6, 0.45], ...arc([0, 0.45], 0.6, 180, 360, 12, 0.6), [0.6, 0.45]], 'accent', 3, true, 'accent');
};

/** A pua (पुआ): a round fried sweet pancake with a ridged edge. */
export const pua: Glyph = p => {
  p.line(arc([0, 0], 0.85, 0, 360, 24, 0.5), 'accent', 3, true, 'tint');
  p.line(arc([0, 0], 0.55, 0, 360, 18, 0.3), 'accent', 2);
};

/** A modak (मोदक): a sweet dumpling with a pointed top and pleats. */
export const modak: Glyph = p => {
  p.line([[0, -0.9], [0.55, 0.1], ...arc([0, 0.25], 0.62, -15, 195, 12, 0.6), [-0.55, 0.1]], 'ink', 3, true, 'tint');
  [-0.3, 0, 0.3].forEach(x => p.line([[0, -0.85], [x, 0.75]], 'grid', 2));
};

/** A potli (पोटली): a cloth bundle tied at the neck. */
export const potli: Glyph = p => {
  p.line([...arc([0, 0.3], 0.7, 200, 340, 8, 0.25), ...arc([0, 0.3], 0.7, -20, 200, 14, 0.62)], 'accent', 3, true, 'tint');
  p.line([[-0.3, -0.25], [-0.45, -0.75], [0, -0.45], [0.45, -0.75], [0.3, -0.25]], 'accent', 3);
  p.line([[-0.32, -0.25], [0.32, -0.25]], 'ink', 3.5);
};

/** A hammer (हथौड़ा): a handle and a heavy head. */
export const hammer: Glyph = p => {
  p.line([[-0.08, -0.4], [0.08, -0.4], [0.08, 0.95], [-0.08, 0.95]], 'accent', 3, true);
  p.line([[-0.6, -0.8], [0.6, -0.8], [0.6, -0.4], [-0.6, -0.4]], 'ink', 3.5, true, 'tint');
};

/** An okhli (ओखली): a mortar with a pestle standing in it; stands on y = 1. */
export const okhli: Glyph = p => {
  p.line([[-0.55, -0.2], [0.55, -0.2], [0.35, 0.6], [0.5, 1], [-0.5, 1], [-0.35, 0.6]], 'accent', 3, true, 'tint');
  p.line([[0.1, -0.2], [0.45, -0.95]], 'ink', 5);
};

/** A cauliflower (गोभी): a bumpy white head in green leaves. */
export const cauliflower: Glyph = p => {
  p.line([[-0.85, 0], [-0.5, 0.75], [0.5, 0.75], [0.85, 0]], 'primary', 3);
  ([[-0.4, -0.1], [0, -0.3], [0.4, -0.1], [-0.2, 0.25], [0.2, 0.25]] as Pt[]).forEach(c => p.ring(c, 0.3, 'ink', 2.5));
};

/** A lauki (लौकी): a long bottle gourd lying down, stalk on the left. */
export const lauki: Glyph = p => {
  p.line([...arc([-0.45, 0], 0.3, 90, 270, 8, 0.25), ...arc([0.35, 0], 0.6, -90, 90, 12, 0.42)], 'primary', 3, true, 'tint');
  p.line([[-0.75, 0], [-0.95, -0.12]], 'primary', 3);
};

/** A garland (माला) of flowers hanging in a loop. */
export const garland: Glyph = p => {
  arc([0, -0.3], 0.75, -10, 190, 12, 1.1).forEach((c, i) => p.ring(c, 0.13, i % 2 ? 'accent' : 'primary', 2.5));
};

/** A pea pod (मटर) open, showing four peas. */
export const peaPod: Glyph = p => {
  p.line([...arc([0, 0], 0.95, 180, 360, 14, 0.4), ...arc([0, 0], 0.95, 0, 180, 14, 0.15)], 'primary', 3, true);
  [-0.54, -0.18, 0.18, 0.54].forEach(x => p.ring([x, -0.06], 0.16, 'primary', 2.5, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 16: plant a tree on your birthday.

/** A birthday cake with three candles; stands on y = 1. */
export const cake: Glyph = p => {
  p.line([[-0.8, 0.1], [0.8, 0.1], [0.8, 1], [-0.8, 1]], 'accent', 3, true, 'tint');
  p.line([[-0.8, 0.45], [0.8, 0.45]], 'accent', 2);
  [-0.45, 0, 0.45].forEach(x => {
    p.line([[x, 0.1], [x, -0.35]], 'ink', 3);
    p.line([[x, -0.4], [x - 0.07, -0.55], [x, -0.75], [x + 0.07, -0.55]], 'accent', 2, true, 'accent');
  });
};

/** A watering can, spout to the right, with drops falling from the rose. */
export const wateringCan: Glyph = p => {
  p.line([[-0.6, -0.2], [0.2, -0.2], [0.2, 0.6], [-0.6, 0.6]], 'primary', 3, true, 'tint');
  p.line([[0.2, 0.3], [0.75, -0.3]], 'primary', 3);
  p.line([[0.7, -0.4], [0.85, -0.2]], 'primary', 3.5);
  p.line(arc([-0.2, -0.2], 0.3, 180, 360, 8, 0.3), 'primary', 3);
  ([[0.82, 0], [0.9, 0.2], [0.8, 0.35]] as Pt[]).forEach(c => p.ring(c, 0.04, 'primary', 2, true));
};

/** A fruit tree: a round crown with fruits and flowers on it; stands on y = 1. */
export const fruitTree: Glyph = p => {
  p.line([[-0.1, 1], [-0.08, 0.1], [0.08, 0.1], [0.1, 1]], 'ink', 3, true);
  p.line(arc([0, -0.35], 0.75, 0, 360, 22, 0.55), 'primary', 3, true, 'tint');
  ([[-0.4, -0.4], [0.3, -0.55], [0.1, -0.1], [-0.15, -0.65], [0.45, -0.15]] as Pt[]).forEach((c, i) =>
    i % 2 ? p.ring(c, 0.08, 'accent', 2.5) : p.ring(c, 0.1, 'accent', 2.5, true),
  );
};

// ---------------------------------------------------------------------------------------------------
// Chapter 17: the wind.

/** One balloon (फुग्गा) on a string, tied at the bottom (y = 1). */
export const balloon: Glyph = p => {
  p.line(arc([0, -0.35], 0.5, 0, 360, 18, 0.6), 'accent', 3, true, 'tint');
  p.line([[-0.08, 0.25], [0.08, 0.25], [0, 0.33]], 'accent', 2.5, true);
  p.line([[0, 0.33], [0.1, 0.6], [-0.05, 0.8], [0, 1]], 'grid', 1.5);
};

/** Gusts of wind: three curling lines blowing to the right. */
export const gust: Glyph = p => {
  [-0.5, 0, 0.5].forEach((y, i) => {
    const x0 = -0.9 + i * 0.15;
    p.line([[x0, y], [0.3, y], ...arc([0.3, y - 0.18], 0.18, 90, -180, 8)], 'grid', 2.5);
  });
};

// ---------------------------------------------------------------------------------------------------
// Chapter 18: the lovely world.

/** A rabbit (खरगोश) sitting, facing right, with long ears; sits on y = 1. */
export const rabbit: Glyph = p => {
  p.line(arc([-0.15, 0.55], 0.6, 0, 360, 18, 0.45), 'ink', 3, true);
  p.ring([0.5, 0.05], 0.27, 'ink', 3);
  p.line([[0.42, -0.2], [0.3, -0.95], [0.5, -0.25]], 'ink', 2.5, true);
  p.line([[0.58, -0.2], [0.68, -0.9], [0.68, -0.22]], 'ink', 2.5, true);
  eye(p, [0.58, 0]);
  p.ring([-0.78, 0.5], 0.1, 'ink', 2.5);
  p.line([[0.1, 1], [0.45, 1]], 'ink', 3);
};

/** A buffalo (भैंस) seen from the side, facing right, with curved horns; stands on y = 1. */
export const buffalo: Glyph = p => {
  p.line([[-0.8, -0.2], [0.45, -0.25], [0.55, 0.35], [-0.8, 0.35]], 'ink', 3.5, true, 'ink');
  p.line([[0.45, -0.25], [0.8, -0.1], [0.95, 0.2], [0.75, 0.3], [0.55, 0.2]], 'ink', 3, true, 'ink');
  p.line([[0.58, -0.22], [0.46, -0.42], [0.62, -0.52]], 'ink', 2.5);
  p.line([[0.72, -0.18], [0.7, -0.4], [0.86, -0.46]], 'ink', 2.5);
  [-0.7, -0.45, 0.25, 0.45].forEach(x => p.line([[x, 0.35], [x, 1]], 'ink', 3));
  p.line([[-0.8, -0.1], [-0.95, 0.4]], 'ink', 2);
};

/** An egret (बगुला): a white bird with a long neck and long thin legs; stands on y = 1. */
export const egret: Glyph = p => {
  p.line(arc([-0.1, 0.05], 0.38, 0, 360, 14, 0.22), 'ink', 2.5, true);
  p.line([[0.2, -0.05], [0.3, -0.5], [0.2, -0.75]], 'ink', 2.5);
  p.ring([0.26, -0.82], 0.1, 'ink', 2.5);
  p.line([[0.35, -0.84], [0.7, -0.8]], 'accent', 2.5);
  p.line([[-0.15, 0.25], [-0.15, 1]], 'accent', 2);
  p.line([[0.0, 0.25], [0.05, 1]], 'accent', 2);
};

/** A peacock (मोर): a body with a crest and a tall fan of tail feathers with eyes; stands on y = 1. */
export const peacock: Glyph = p => {
  arc([-0.15, 0.2], 0.75, 190, 350, 7).forEach(c => {
    p.line([[-0.15, 0.35], c], 'primary', 2);
    p.ring(c, 0.1, 'primary', 2.5, true);
  });
  p.line(arc([0.05, 0.4], 0.28, 0, 360, 12, 0.22), 'ink', 3, true, 'tint');
  p.line([[0.25, 0.3], [0.38, -0.1]], 'ink', 3);
  p.ring([0.4, -0.18], 0.1, 'ink', 2.5);
  p.line([[0.4, -0.28], [0.36, -0.42]], 'accent', 2);
  p.line([[0.5, -0.18], [0.62, -0.15]], 'accent', 2.5);
  p.line([[0, 0.6], [0, 1]], 'ink', 2);
  p.line([[0.12, 0.6], [0.14, 1]], 'ink', 2);
};

/** A parrot (तोता) sitting on a branch, facing right, with a hooked beak. */
export const parrot: Glyph = p => {
  p.line([[-1, 0.55], [1, 0.55]], 'ink', 3);
  p.line(arc([0, 0], 0.32, 0, 360, 14, 0.48), 'primary', 3, true, 'tint');
  p.ring([0.12, -0.55], 0.22, 'primary', 3);
  p.line([[0.32, -0.6], [0.48, -0.5], [0.33, -0.42]], 'accent', 2.5, true, 'accent');
  eye(p, [0.16, -0.6]);
  p.line([[-0.2, 0.4], [-0.5, 0.95]], 'primary', 3);
};

/** A bow (धनुष) with its string and an arrow. */
export const bow: Glyph = p => {
  p.line(arc([-0.6, 0], 0.95, -70, 70, 12, 0.9), 'accent', 3.5);
  p.line([[-0.28, -0.85], [-0.28, 0.85]], 'grid', 1.5);
  p.line([[-0.28, 0], [0.95, 0]], 'ink', 2.5);
  p.line([[0.95, 0], [0.8, -0.1], [0.8, 0.1]], 'ink', 2.5, true, 'ink');
};

// ---------------------------------------------------------------------------------------------------
// Chapter 19: the moon's baby, the thirsty crow, three things in the garden.

/** A big round full moon with a few soft craters. */
export const fullMoon: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 24), 'accent', 3, true, 'tint');
  p.ring([-0.3, -0.25], 0.16, 'grid', 2);
  p.ring([0.32, 0.1], 0.22, 'grid', 2);
  p.ring([-0.1, 0.45], 0.12, 'grid', 2);
};

/** A half moon: the right half lit. */
export const halfMoon: Glyph = p => {
  p.line([...arc([0, 0], 0.95, -90, 90, 14), [0, -0.95]], 'accent', 3, true, 'tint');
};

/** A thin new moon (the "baby" moon): a slim crescent, lit on the right. */
export const thinMoon: Glyph = p => {
  p.line([...arc([0, 0], 0.95, -90, 90, 14), ...arc([-0.35, 0], 1.0, 70, -70, 12)], 'accent', 3, true, 'tint');
};

/** A crow standing, facing right: a dark body, a strong beak, thin legs; stands on y = 1. */
export const crow: Glyph = p => {
  p.line([[-0.9, 0.05], [-0.3, -0.25], [0.3, -0.3], [0.45, 0.1], [0.05, 0.45], [-0.5, 0.35]], 'ink', 3, true, 'ink');
  p.ring([0.5, -0.4], 0.22, 'ink', 3, true);
  p.line([[0.68, -0.48], [0.98, -0.38], [0.68, -0.3]], 'ink', 2.5, true, 'ink');
  p.ring([0.54, -0.44], 0.05, 'grid', 2, true);
  p.line([[-0.05, 0.4], [-0.1, 1]], 'ink', 2);
  p.line([[0.15, 0.35], [0.15, 1]], 'ink', 2);
};

/** A crow flying, facing right, wings up. */
export const flyingCrow: Glyph = p => {
  p.line([[-0.9, 0.1], [-0.2, -0.05], [0.4, -0.05], [0.5, 0.15], [-0.2, 0.25]], 'ink', 3, true, 'ink');
  p.line([[-0.2, 0], [-0.4, -0.8], [0.1, -0.7], [0.2, -0.05]], 'ink', 3, true, 'ink');
  p.ring([0.55, -0.05], 0.18, 'ink', 3, true);
  p.line([[0.7, -0.1], [0.98, -0.02], [0.7, 0.06]], 'ink', 2.5, true, 'ink');
};

/** A clay pot (मटका) with water up to `level` (0 empty, 1 full): wide belly, narrow neck. */
export const potWith = (level: number): Glyph => p => {
  p.line([[-0.3, -0.65], ...arc([0, 0.2], 0.75, 240, -60, 20, 0.8), [0.3, -0.65]], 'ink', 3);
  p.line([[-0.36, -0.75], [0.36, -0.75]], 'ink', 3);
  const y = 0.7 - level * 1.25;
  const k = (y - 0.2) / 0.6;
  const w = Math.abs(k) < 1 ? 0.75 * Math.sqrt(1 - k * k) - 0.06 : 0.24;
  p.line([[-w, y], [w, y]], 'primary', 3);
  if (level > 0.15) p.line([[-w * 0.6, y + 0.14], [w * 0.6, y + 0.14]], 'primary', 1.5);
};

/** A small pebble. */
export const pebble: Glyph = p => {
  p.line(arc([0, 0], 0.9, 0, 360, 10, 0.65), 'ink', 2.5, true, 'tint');
};

/** A spider on its thread: a round body and eight bent legs. */
export const spider: Glyph = p => {
  p.line([[0, -1], [0, -0.35]], 'grid', 1.5);
  p.ring([0, 0], 0.32, 'ink', 3, true);
  p.ring([0, -0.36], 0.14, 'ink', 2.5, true);
  [-1, 1].forEach(s =>
    [-0.25, -0.05, 0.12, 0.28].forEach((y, i) => p.line([[s * 0.25, y * 0.6], [s * (0.65 + i * 0.05), y - 0.25], [s * (0.85 + i * 0.03), y + 0.3]], 'ink', 2)),
  );
};

/** A piece of wood (लकड़ी): a log with rings on its cut end. */
export const log: Glyph = p => {
  p.line([[-0.9, -0.3], [0.7, -0.3]], 'accent', 3);
  p.line([[-0.9, 0.3], [0.7, 0.3]], 'accent', 3);
  p.line(arc([-0.9, 0], 0.3, 90, 270, 8, 1), 'accent', 3);
  p.ring([0.7, 0], 0.3, 'accent', 3);
  p.ring([0.7, 0], 0.14, 'accent', 1.5);
};

/** A beetroot (चुकंदर): a round root with a thin tail and leaves on top. */
export const beetroot: Glyph = p => {
  p.ring([0, 0.2], 0.5, 'accent', 3, true);
  p.line([[0, 0.7], [0.05, 1]], 'accent', 2);
  p.line([[-0.1, -0.3], [-0.4, -0.95], [-0.15, -0.6], [-0.05, -0.3]], 'primary', 2.5, true, 'tint');
  p.line([[0.1, -0.3], [0.35, -0.9], [0.2, -0.55], [0.08, -0.3]], 'primary', 2.5, true, 'tint');
};

/** A monkey sitting, facing us: a round head with ears, a body and a curled tail; sits on y = 1. */
export const monkey: Glyph = p => {
  p.line(arc([0, 0.5], 0.42, 0, 360, 16, 0.46), 'ink', 3, true);
  p.ring([0, -0.3], 0.3, 'ink', 3);
  p.ring([-0.36, -0.32], 0.1, 'ink', 2.5);
  p.ring([0.36, -0.32], 0.1, 'ink', 2.5);
  p.line(arc([0, -0.2], 0.17, 0, 360, 10, 0.11), 'accent', 2);
  eye(p, [-0.1, -0.38]);
  eye(p, [0.1, -0.38]);
  p.line([[-0.3, 0.2], [-0.45, 0.6], [-0.2, 0.75]], 'ink', 2.5);
  p.line([[0.3, 0.2], [0.45, 0.6], [0.2, 0.75]], 'ink', 2.5);
  p.line([[-0.3, 0.95], [0.3, 0.95]], 'ink', 3);
  p.line([[0.4, 0.75], [0.75, 0.8], [0.85, 0.5], [0.7, 0.35]], 'ink', 2.5);
};

/** A cart wheel with spokes. */
export const wheel: Glyph = p => {
  p.ring([0, 0], 0.95, 'accent', 3.5);
  p.ring([0, 0], 0.16, 'accent', 3);
  [0, 45, 90, 135].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.line([[Math.cos(r) * 0.16, Math.sin(r) * 0.16], [Math.cos(r) * 0.95, Math.sin(r) * 0.95]], 'accent', 2.5);
    p.line([[-Math.cos(r) * 0.16, -Math.sin(r) * 0.16], [-Math.cos(r) * 0.95, -Math.sin(r) * 0.95]], 'accent', 2.5);
  });
};

/** A wooden chest (box) with a lid: a square-ish shape. */
export const chest: Glyph = p => {
  p.line([[-0.9, -0.5], [0.9, -0.5], [0.9, 0.9], [-0.9, 0.9]], 'accent', 3, true, 'tint');
  p.line([[-0.9, -0.5], [-0.8, -0.9], [0.8, -0.9], [0.9, -0.5]], 'accent', 3);
  p.line([[-0.9, 0], [0.9, 0]], 'accent', 2);
  p.line([[-0.12, -0.2], [0.12, -0.2], [0.12, 0.2], [-0.12, 0.2]], 'ink', 2.5, true);
};

/** A samosa: a fat triangle with a crimped edge. */
export const samosa: Glyph = p => {
  p.line([[0, -0.9], [0.95, 0.75], [-0.95, 0.75]], 'accent', 3, true, 'tint');
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(x => p.line([[x, 0.75], [x, 0.6]], 'accent', 1.5));
};
