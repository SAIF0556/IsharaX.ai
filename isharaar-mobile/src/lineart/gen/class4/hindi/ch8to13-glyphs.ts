/**
 * Drawings the shared kit lacks, for Class 4 Hindi (Veena) chapters 8 to 13: a Kerala snake boat, a coconut palm,
 * an umbrella, a flower rangoli (पूक्कलम), a tall lamp, a swing, a sheaf of paddy, a papad, a shirt (chapter 8);
 * sweets, a sweet shop, vegetables, grapes and a frying pan (chapter 9); a camera, a photo, an easel, a drone, a video
 * camera, a selfie stick, an incense stick, a squirrel, a tamarind pod and an eye (chapter 10); a gold coin, a palace, a
 * buffalo, a snake, a treasure chest, a loudspeaker and a lizard (chapter 11); chess pieces, a razor, a spinning top
 * and five stones (chapter 12); a spacecraft, a rocket, a chariot and the earth seen from space (chapter 13); and a king.
 * Pure drawing, no randomness. Glyphs draw in a -1..1 box (y down) and are placed with `glyph(d, g, { at, size })`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, glyph, person, type Glyph } from '@/lineart/gen/figures';
import { crown } from '@/lineart/gen/social/ch7-9-kit';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Chapter 8: Onam.

/** A long Kerala snake boat (चुंडन वल्लम) with a tall curved stern on the right and a row of rowers. */
export const snakeBoat: Glyph = p => {
  p.line([[-1, 0.05], [-0.82, 0.32], [0.55, 0.32], [0.8, 0.05], [0.92, -0.45], [1, -0.78]], 'ink', 3);
  p.line([[-1, 0.05], [0.8, 0.05]], 'ink', 2.5);
  [-0.72, -0.48, -0.24, 0, 0.24, 0.48].forEach(x => {
    p.ring([x, -0.16], 0.07, 'ink', 2);
    p.line([[x, -0.08], [x, 0.05]], 'ink', 2);
    p.line([[x + 0.05, -0.04], [x - 0.14, 0.5]], 'primary', 2);
  });
};

/** A coconut palm standing on its foot: a leaning trunk, drooping fronds and coconuts. */
export const palm: Glyph = p => {
  p.line([[0, 1], [0.08, 0.4], [0.13, -0.1], [0.1, -0.55]], 'ink', 3.5);
  const top: Pt = [0.1, -0.55];
  ([
    [[-0.3, -0.85], [-0.8, -0.4]],
    [[-0.25, -1], [-0.6, -0.95]],
    [[0.15, -1.02], [0.45, -0.98]],
    [[0.5, -0.88], [0.9, -0.45]],
    [[0.45, -0.6], [0.75, -0.15]],
    [[-0.2, -0.62], [-0.55, -0.12]],
  ] as Array<[Pt, Pt]>).forEach(([mid, end]) => p.line([top, mid, end], 'primary', 3));
  p.ring([0.02, -0.45], 0.08, 'ink', 2, true);
  p.ring([0.2, -0.44], 0.08, 'ink', 2, true);
};

/** An open umbrella with a curved handle (Vamana carries one). */
export const umbrella: Glyph = p => {
  p.line([...arc([0, 0], 0.9, 180, 360, 14, 0.55), [-0.9, 0]], 'accent', 3, true);
  p.line([[0, -0.55], [-0.45, 0]], 'accent', 2);
  p.line([[0, -0.55], [0.45, 0]], 'accent', 2);
  p.line([[0, -0.55], [0, 0.85], [0.12, 1], [0.26, 0.88]], 'ink', 3);
};

/**
 * A flower rangoli (पूक्कलम) seen from above, centred on `at`: rings drawn from the middle out, with a ring of
 * petals. Roles alternate so the rings stay apart without depending on colour alone.
 */
export function pookkalam(d: Draw, at: Pt, r: number, o: Opts & { every?: number } = {}): Draw {
  const { every = 0.3, ...rest } = o;
  const start = rest.at ?? d.t;
  d.circle(at, r * 0.18, { ...rest, role: 'accent', fill: 'accent', stroke: 2, at: start });
  d.circle(at, r * 0.4, { ...rest, role: 'primary', stroke: 3, at: start + every });
  Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4).forEach(a =>
    d.circle([at[0] + r * 0.62 * Math.cos(a), at[1] + r * 0.62 * Math.sin(a)], r * 0.16, { ...rest, role: 'accent', stroke: 2.5, fill: 'tint', at: start + 2 * every }),
  );
  d.circle(at, r * 0.84, { ...rest, role: 'primary', stroke: 3, at: start + 3 * every });
  return d.circle(at, r, { ...rest, role: 'ink', stroke: 2, dash: true, at: start + 3 * every });
}

/** A tall brass lamp (दीपदान) standing on its foot, with three flames. */
export const tallLamp: Glyph = p => {
  p.line([[-0.45, 1], [0.45, 1], [0.2, 0.8], [-0.2, 0.8]], 'ink', 3, true);
  p.line([[0, 0.8], [0, -0.3]], 'ink', 4);
  p.line([[-0.6, -0.3], [0.6, -0.3], [0.38, -0.12], [-0.38, -0.12]], 'ink', 3, true);
  [-0.42, 0, 0.42].forEach(x => p.line([[x, -0.32], [x - 0.09, -0.46], [x, -0.68], [x + 0.09, -0.46]], 'accent', 2, true, 'accent'));
};

/** A swing (झूला) hanging from the branch of a tree (trunk on the left, leaves on the branch). */
export const swing: Glyph = p => {
  p.line([[-0.9, 1], [-0.85, -0.85]], 'ink', 5);
  p.line([[-0.85, -0.85], [1, -0.75]], 'ink', 4);
  [-0.5, -0.05, 0.4, 0.85].forEach((x, i) => p.ring([x, -0.92 - (i % 2) * 0.05], 0.14, 'primary', 2.5));
  p.line([[-0.2, -0.82], [-0.05, 0.5]], 'ink', 2);
  p.line([[0.6, -0.78], [0.75, 0.5]], 'ink', 2);
  p.line([[-0.2, 0.5], [0.95, 0.5]], 'ink', 4);
};

/** A sheaf of harvested paddy (धान), tied in the middle, grains at the top. */
export const paddy: Glyph = p => {
  [-3, -2, -1, 0, 1, 2, 3].forEach(i => {
    p.line([[i * 0.06, 1], [i * 0.04, 0.1], [i * 0.2, -0.75]], 'primary', 2);
    p.ring([i * 0.2, -0.82], 0.06, 'accent', 1.5, true);
  });
  p.line([[-0.25, 0.15], [0.25, 0.15]], 'ink', 3.5);
};

/** A round papad with little dots. */
export const papad: Glyph = p => {
  p.ring([0, 0], 0.9, 'accent', 3);
  ([[-0.4, -0.3], [0.3, -0.45], [0.05, 0.1], [0.45, 0.3], [-0.35, 0.45]] as Pt[]).forEach(c => p.ring(c, 0.07, 'accent', 1.5, true));
};

/** A new shirt (kurta), flat. */
export const shirt: Glyph = p => {
  p.line([[-0.45, -0.85], [-0.95, -0.5], [-0.72, -0.18], [-0.48, -0.36], [-0.48, 0.92], [0.48, 0.92], [0.48, -0.36], [0.72, -0.18], [0.95, -0.5], [0.45, -0.85], [0.18, -0.85], [0, -0.6], [-0.18, -0.85]], 'ink', 3, true);
  p.line([[0, -0.6], [0, 0.2]], 'ink', 2);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 9: the sweets' meeting.

/** A jalebi: a spiral of loops. */
export const jalebi: Glyph = p => {
  p.line(Array.from({ length: 41 }, (_, i) => {
    const a = (i / 40) * Math.PI * 5;
    const r = 0.12 + (i / 40) * 0.78;
    return [r * Math.cos(a), r * Math.sin(a) * 0.85] as Pt;
  }), 'accent', 3.5);
};

/** A piece of barfi: a diamond slab with a layer line and a silver leaf mark. */
export const barfi: Glyph = p => {
  p.line([[0, -0.75], [0.95, 0], [0, 0.75], [-0.95, 0]], 'ink', 3, true);
  p.line([[-0.45, -0.38], [0.5, 0.38]], 'ink', 1.5);
  p.ring([0, 0], 0.08, 'accent', 2, true);
};

/** A rasgulla: a soft white ball in a bowl of syrup. */
export const rasgulla: Glyph = p => {
  p.line([[-0.95, -0.05], [0.95, -0.05], [0.6, 0.7], [-0.6, 0.7]], 'ink', 3, true);
  p.ring([0, -0.35], 0.45, 'ink', 2.5);
  p.line([[-0.8, 0.2], [-0.5, 0.15], [-0.2, 0.22], [0.2, 0.15], [0.5, 0.22], [0.8, 0.15]], 'primary', 2);
};

/** A peda: a flat round sweet pressed in the middle. */
export const peda: Glyph = p => {
  p.line(arc([0, 0], 0.85, 0, 360, 18, 0.55), 'ink', 3, true);
  p.line(arc([0, -0.05], 0.3, 0, 360, 12, 0.18), 'accent', 2, true);
};

/** A gulab jamun: a dark ball, shaded. */
export const gulabJamun: Glyph = p => {
  p.ring([0, 0], 0.7, 'ink', 3, true);
  p.ring([-0.25, -0.25], 0.12, 'tint', 2, true);
};

/** A gujhia: a half-moon sweet with a crimped edge. */
export const gujhia: Glyph = p => {
  p.line([...arc([0, 0.35], 0.9, 180, 360, 14, 0.85), [-0.9, 0.35]], 'ink', 3, true);
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(x => p.line([[x, 0.35], [x + 0.12, 0.2]], 'accent', 2));
};

/** A samosa: a fat triangle with a fold line. */
export const samosa: Glyph = p => {
  p.line([[0, -0.85], [0.9, 0.7], [-0.9, 0.7]], 'ink', 3, true);
  p.line([[0, -0.85], [0.1, 0.7]], 'ink', 1.5);
};

/** A sweet shop seen from the front: a counter with trays and a sloping roof. */
export const sweetShop: Glyph = p => {
  p.line([[-1, -0.55], [0, -1], [1, -0.55]], 'ink', 3, true);
  p.line([[-0.9, -0.55], [-0.9, 1], [0.9, 1], [0.9, -0.55]], 'ink', 3);
  p.line([[-0.9, 0.2], [0.9, 0.2]], 'ink', 3);
  [-0.55, 0, 0.55].forEach(x => p.line([[x - 0.22, 0.12], [x + 0.22, 0.12]], 'accent', 3));
};

/** A frying pan (कड़ाही) with two handles. */
export const kadhai: Glyph = p => {
  p.line([[-0.95, -0.2], ...arc([0, -0.2], 0.95, 0, 180, 14, 0.7).reverse().slice(1), [0.95, -0.2]], 'ink', 3, true);
  p.line(arc([-1.05, -0.2], 0.15, 180, 360, 6), 'ink', 2.5);
  p.line(arc([1.05, -0.2], 0.15, 180, 360, 6), 'ink', 2.5);
};

/** A bunch of grapes. */
export const grapes: Glyph = p => {
  p.line([[0, -0.95], [0, -0.65]], 'ink', 2.5);
  ([[-0.3, -0.5], [0.3, -0.5], [0, -0.5], [-0.45, -0.1], [-0.15, -0.1], [0.15, -0.1], [0.45, -0.1], [-0.3, 0.3], [0, 0.3], [0.3, 0.3], [-0.15, 0.65], [0.15, 0.65]] as Pt[]).forEach(c => p.ring(c, 0.17, 'primary', 2));
};

/** A tomato: a round fruit with a star of leaves. */
export const tomato: Glyph = p => {
  p.line(arc([0, 0.1], 0.85, 0, 360, 18, 0.75), 'ink', 3, true);
  p.line([[-0.35, -0.75], [0, -0.55], [0.35, -0.75]], 'primary', 2.5);
  p.line([[0, -0.55], [0, -0.85]], 'primary', 2.5);
};

/** An onion: round with a pointed top and lines. */
export const onion: Glyph = p => {
  p.line([[0, -0.95], ...arc([0, 0.2], 0.75, -60, 240, 18), [0, -0.95]], 'ink', 3, true);
  p.line([[0, -0.6], [0, 0.9]], 'ink', 1.5);
  p.line([[-0.1, 1], [0, 0.95], [0.1, 1]], 'ink', 2);
};

/** A brinjal: a long fruit with a cap. */
export const brinjal: Glyph = p => {
  p.line(arc([0, 0.2], 0.42, 0, 360, 18, 0.78), 'ink', 3, true);
  p.line([[-0.3, -0.5], [0, -0.66], [0.3, -0.5]], 'primary', 2.5);
  p.line([[0, -0.66], [0, -0.95]], 'primary', 2.5);
};

/** A green chilli: a thin curved pod with a stalk. */
export const greenChilli: Glyph = p => {
  p.line([[-0.75, -0.5], [-0.3, 0.1], [0.3, 0.42], [0.95, 0.5], [0.3, 0.62], [-0.4, 0.32], [-0.85, -0.32]], 'primary', 2.5, true);
  p.line([[-0.8, -0.42], [-0.95, -0.85]], 'primary', 2.5);
};

/** A bitter gourd (करेला): long and bumpy. */
export const karela: Glyph = p => {
  p.line([[0, -0.95], [0.3, -0.5], [0.35, 0], [0.25, 0.5], [0, 0.95], [-0.25, 0.5], [-0.35, 0], [-0.3, -0.5], [0, -0.95]], 'primary', 3, true);
  [-0.5, -0.1, 0.3].forEach(y => p.line([[-0.2, y], [0.2, y + 0.1]], 'primary', 1.5));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 10: the camera.

/** A camera seen from the front: a body, a round lens, a flash window and a button on top. */
export const camera: Glyph = p => {
  p.line([[-0.95, -0.45], [0.95, -0.45], [0.95, 0.65], [-0.95, 0.65]], 'ink', 3, true);
  p.line([[-0.35, -0.45], [-0.25, -0.7], [0.25, -0.7], [0.35, -0.45]], 'ink', 3);
  p.ring([0, 0.1], 0.38, 'ink', 3);
  p.ring([0, 0.1], 0.18, 'primary', 2.5, true);
  p.line([[0.55, -0.32], [0.82, -0.32], [0.82, -0.15], [0.55, -0.15]], 'accent', 2, true);
  p.line([[-0.75, -0.45], [-0.75, -0.6], [-0.55, -0.6], [-0.55, -0.45]], 'ink', 2.5);
};

/** A printed photo: a framed rectangle with a hill and the sun in it. */
export const photo: Glyph = p => {
  p.line([[-0.9, -0.7], [0.9, -0.7], [0.9, 0.7], [-0.9, 0.7]], 'accent', 3, true);
  p.line([[-0.75, 0.55], [-0.3, -0.1], [0.05, 0.3], [0.3, 0.05], [0.75, 0.55]], 'ink', 2.5);
  p.ring([0.45, -0.35], 0.14, 'ink', 2.5);
};

/** A painter's easel holding a canvas. */
export const easel: Glyph = p => {
  p.line([[-0.55, 1], [0, -1], [0.55, 1]], 'ink', 3);
  p.line([[0, -0.6], [0.25, 1]], 'ink', 2.5);
  p.line([[-0.7, -0.75], [0.7, -0.75], [0.7, 0.3], [-0.7, 0.3]], 'accent', 3, true);
  p.line([[-0.7, 0.3], [0.7, 0.3]], 'ink', 3);
};

/** A drone with four propellers. */
export const drone: Glyph = p => {
  p.line([[-0.3, -0.12], [0.3, -0.12], [0.3, 0.18], [-0.3, 0.18]], 'ink', 3, true);
  ([[-0.75, -0.4], [0.75, -0.4]] as Pt[]).forEach(([x, y]) => {
    p.line([[x * 0.4, 0], [x, y + 0.08]], 'ink', 2.5);
    p.line([[x - 0.28, y], [x + 0.28, y]], 'primary', 3);
  });
  p.ring([0, 0.35], 0.13, 'ink', 2.5);
  p.line([[-0.2, 0.18], [-0.3, 0.45]], 'ink', 2);
  p.line([[0.2, 0.18], [0.3, 0.45]], 'ink', 2);
};

/** A video camera: a long body, a lens in front, a strap on top and a side screen. */
export const videoCamera: Glyph = p => {
  p.line([[-0.9, -0.35], [0.45, -0.35], [0.45, 0.45], [-0.9, 0.45]], 'ink', 3, true);
  p.line([[0.45, -0.2], [0.95, -0.4], [0.95, 0.5], [0.45, 0.3]], 'ink', 3, true);
  p.line([[-0.7, -0.35], [-0.6, -0.6], [0.2, -0.6], [0.3, -0.35]], 'ink', 2.5);
  p.line([[-0.95, -0.2], [-1, -0.2], [-1, 0.3], [-0.95, 0.3]], 'ink', 2);
  p.ring([-0.55, 0.05], 0.12, 'accent', 2.5, true);
};

/** A mobile phone with a camera dot, held on a long selfie stick. */
export const selfieStick: Glyph = p => {
  p.line([[-0.25, -1], [0.25, -1], [0.25, -0.35], [-0.25, -0.35]], 'ink', 3, true);
  p.ring([0, -0.85], 0.06, 'primary', 2, true);
  p.line([[0, -0.35], [0, 0.95]], 'ink', 3);
  p.line([[-0.08, 0.6], [0.08, 0.6], [0.08, 1], [-0.08, 1]], 'ink', 3, true);
};

/** An incense stick (धूप) in a little stand, with curls of smoke. */
export const incense: Glyph = p => {
  p.line([[-0.45, 1], [0.45, 1], [0.3, 0.75], [-0.3, 0.75]], 'ink', 3, true);
  p.line([[0, 0.75], [0.12, -0.3]], 'accent', 3);
  p.line([[0.12, -0.35], [0, -0.55], [0.2, -0.75], [0, -0.95]], 'grid', 2);
  p.line([[0.2, -0.4], [0.35, -0.6], [0.25, -0.8]], 'grid', 2);
};

/** A squirrel sitting up, with a big curled tail behind it. */
export const squirrel: Glyph = p => {
  p.line(arc([0.15, 0.3], 0.35, 0, 360, 16, 0.5), 'ink', 3, true);
  p.ring([0.35, -0.3], 0.2, 'ink', 3);
  p.line([[0.3, -0.5], [0.28, -0.62], [0.4, -0.5]], 'ink', 2);
  p.ring([0.42, -0.33], 0.03, 'ink', 2, true);
  p.line([[-0.15, 0.7], [-0.6, 0.6], [-0.9, 0.1], [-0.8, -0.5], [-0.45, -0.75], [-0.2, -0.55], [-0.4, -0.25], [-0.35, 0.2], [-0.1, 0.45]], 'accent', 3);
  p.line([[0.35, 0.1], [0.55, 0.05]], 'ink', 2);
  p.line([[0, 0.78], [0.35, 0.78]], 'ink', 2.5);
};

/** A tamarind pod: a long, gently curved brown pod, pinched between the seeds. */
export const tamarind: Glyph = p => {
  const xs = [-0.95, -0.6, -0.25, 0.1, 0.45, 0.8, 0.95];
  const mid = (x: number): number => 0.12 * x * x - 0.06;
  const top = xs.map((x, i) => [x, mid(x) - (i === 0 || i === xs.length - 1 ? 0 : i % 2 ? 0.26 : 0.18)] as Pt);
  const bottom = [...xs].reverse().map((x, i) => [x, mid(x) + (i === 0 || i === xs.length - 1 ? 0 : i % 2 ? 0.26 : 0.18)] as Pt);
  p.line([...top, ...bottom], 'accent', 3, true);
  [-0.6, -0.1, 0.4].forEach(x => p.ring([x, mid(x)], 0.08, 'accent', 2, true));
  p.line([[-0.95, mid(-0.95)], [-1, mid(-0.95) - 0.12]], 'ink', 2);
};

/** An eye: an almond shape with the round dark part and a light spot. */
export const eye: Glyph = p => {
  p.line([...arc([0, 0.55], 1.05, 210, 330, 10), ...arc([0, -0.55], 1.05, 30, 150, 10)], 'ink', 3, true);
  p.ring([0, 0], 0.32, 'ink', 3);
  p.ring([0, 0], 0.14, 'ink', 2, true);
  p.ring([0.1, -0.1], 0.05, 'tint', 1.5, true);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 11: the magic of a poem.

/** A gold coin (अशर्फी): a round coin with a rim and a star stamped on it. */
export const goldCoin: Glyph = p => {
  p.ring([0, 0], 0.9, 'accent', 3, true);
  p.ring([0, 0], 0.65, 'accent', 2);
  p.line([[0, -0.4], [0.12, -0.12], [0.4, -0.1], [0.18, 0.08], [0.25, 0.38], [0, 0.2], [-0.25, 0.38], [-0.18, 0.08], [-0.4, -0.1], [-0.12, -0.12]], 'ink', 1.5, true);
};

/** A palace standing on its foot: a wide hall, a big middle dome, two small domes and a gate. */
export const palace: Glyph = p => {
  p.line([[-1, 1], [-1, -0.1], [1, -0.1], [1, 1]], 'ink', 3);
  p.line([[-0.35, -0.1], ...arc([0, -0.1], 0.35, 180, 360, 10), [0.35, -0.1]], 'ink', 3);
  p.line([[0, -0.45], [0, -0.7]], 'accent', 2.5);
  [-0.75, 0.75].forEach(x => p.line(arc([x, -0.1], 0.2, 180, 360, 8), 'ink', 2.5));
  p.line([[-0.2, 1], [-0.2, 0.45], ...arc([0, 0.45], 0.2, 180, 360, 6), [0.2, 1]], 'accent', 2.5);
  [-0.65, 0.65].forEach(x => p.line([[x - 0.1, 0.3], [x + 0.1, 0.3], [x + 0.1, 0.55], [x - 0.1, 0.55]], 'ink', 2, true));
};

/** A buffalo standing, facing right, head down to drink: a heavy body, curved horns. */
export const buffalo: Glyph = p => {
  p.line([[-0.85, -0.35], [0.45, -0.4], [0.6, -0.1], [0.55, 0.3], [-0.8, 0.3], [-0.95, 0]], 'ink', 3, true);
  p.line([[0.5, -0.3], [0.85, 0.05], [0.95, 0.4], [0.75, 0.45], [0.55, 0.15]], 'ink', 3);
  p.line([[0.72, -0.05], [0.6, -0.35], [0.85, -0.45]], 'ink', 2.5);
  [-0.7, -0.45, 0.25, 0.45].forEach(x => p.line([[x, 0.3], [x, 0.95]], 'ink', 3));
  p.line([[-0.92, -0.2], [-1, 0.4]], 'ink', 2);
};

/** A snake sliding along the ground (y = 0 line), head on the right with a forked tongue. */
export const snake: Glyph = p => {
  const body = Array.from({ length: 25 }, (_, i) => [-1 + i * 0.075, 0.18 * Math.sin(i * 0.65)] as Pt);
  p.line(body, 'primary', 4);
  const head = body[body.length - 1] ?? [0.8, 0];
  p.ring([head[0] + 0.08, head[1]], 0.1, 'primary', 3, true);
  p.line([[head[0] + 0.18, head[1]], [head[0] + 0.3, head[1] - 0.05]], 'accent', 1.5);
  p.line([[head[0] + 0.18, head[1]], [head[0] + 0.3, head[1] + 0.05]], 'accent', 1.5);
};

/** A treasure chest: a box with a curved lid, a lock and coins peeping out. */
export const chest: Glyph = p => {
  p.line([[-0.9, -0.1], [0.9, -0.1], [0.9, 0.8], [-0.9, 0.8]], 'ink', 3, true);
  p.line([[-0.9, -0.1], ...arc([0, -0.1], 0.9, 180, 360, 12, 0.45), [0.9, -0.1]], 'ink', 3);
  p.line([[-0.12, -0.1], [0.12, -0.1], [0.12, 0.2], [-0.12, 0.2]], 'accent', 2.5, true);
  [-0.55, 0.5].forEach(x => p.ring([x, -0.25], 0.12, 'accent', 2, true));
};

/** A loudspeaker horn on a pole. */
export const loudspeaker: Glyph = p => {
  p.line([[-0.6, -0.55], [-0.35, -0.55], [0.6, -0.95], [0.6, 0.05], [-0.35, -0.35], [-0.6, -0.35]], 'ink', 3, true);
  p.line([[-0.45, -0.35], [-0.45, 1]], 'ink', 3);
  p.line([[0.75, -0.65], [0.9, -0.75]], 'accent', 2);
  p.line([[0.78, -0.45], [0.95, -0.45]], 'accent', 2);
  p.line([[0.75, -0.25], [0.9, -0.15]], 'accent', 2);
};

/** A lizard seen from above: a long body, four bent legs and a tail. */
export const lizard: Glyph = p => {
  p.line([[0.95, 0], [0.75, -0.08], [0.4, -0.1], [-0.2, -0.08], [-0.55, 0], [-1, 0.15]], 'ink', 3);
  p.line([[0.4, 0.1], [-0.2, 0.08], [-0.55, 0]], 'ink', 3);
  p.ring([0.8, -0.02], 0.1, 'ink', 2.5);
  ([[0.3, -0.1, -1], [0.3, 0.1, 1], [-0.15, -0.08, -1], [-0.15, 0.08, 1]] as Array<[number, number, number]>).forEach(([x, y, k]) =>
    p.line([[x, y], [x + 0.12, y + k * 0.3], [x + 0.25, y + k * 0.32]], 'ink', 2),
  );
};

// ---------------------------------------------------------------------------------------------------
// Chapter 12: checkmate in chess.

/** The base every chess piece stands on. */
const pieceBase = (p: Parameters<Glyph>[0]): void => {
  p.line([[-0.6, 1], [0.6, 1], [0.5, 0.78], [-0.5, 0.78]], 'ink', 3, true);
};

/** Chess king (राजा): a tall body with a cross on top. */
export const chessKing: Glyph = p => {
  pieceBase(p);
  p.line([[-0.35, 0.78], [-0.25, -0.35], [0.25, -0.35], [0.35, 0.78]], 'ink', 3);
  p.line([[-0.35, -0.35], [0.35, -0.35]], 'ink', 3);
  p.line([[0, -0.4], [0, -0.95]], 'accent', 3);
  p.line([[-0.18, -0.75], [0.18, -0.75]], 'accent', 3);
};

/** Chess minister (मंत्री): a tall body with a pointed crown. */
export const chessMinister: Glyph = p => {
  pieceBase(p);
  p.line([[-0.35, 0.78], [-0.25, -0.35], [0.25, -0.35], [0.35, 0.78]], 'ink', 3);
  p.line([[-0.32, -0.35], [-0.38, -0.75], [-0.15, -0.5], [0, -0.85], [0.15, -0.5], [0.38, -0.75], [0.32, -0.35]], 'accent', 2.5);
};

/** Chess horse (घोड़ा): a horse's head and neck. */
export const chessHorse: Glyph = p => {
  pieceBase(p);
  p.line([[-0.4, 0.78], [-0.35, 0.1], [-0.45, -0.3], [-0.1, -0.85], [0.15, -0.75], [0.5, -0.25], [0.4, -0.05], [0.05, -0.2], [0.35, 0.78]], 'ink', 3, true);
  p.ring([0.02, -0.5], 0.06, 'ink', 2, true);
};

/** Chess elephant (हाथी, the castle): a tower with battlements. */
export const chessElephant: Glyph = p => {
  pieceBase(p);
  p.line([[-0.35, 0.78], [-0.35, -0.45], [0.35, -0.45], [0.35, 0.78]], 'ink', 3);
  p.line([[-0.45, -0.45], [-0.45, -0.8], [-0.25, -0.8], [-0.25, -0.62], [-0.08, -0.62], [-0.08, -0.8], [0.08, -0.8], [0.08, -0.62], [0.25, -0.62], [0.25, -0.8], [0.45, -0.8], [0.45, -0.45]], 'ink', 2.5);
};

/** Chess camel (ऊँट, the bishop): a rounded cap with a slit. */
export const chessCamel: Glyph = p => {
  pieceBase(p);
  p.line([[-0.3, 0.78], [-0.2, 0], [0.2, 0], [0.3, 0.78]], 'ink', 3);
  p.line([[-0.2, 0], ...arc([0, -0.35], 0.3, 160, 380, 12, 0.45), [0.2, 0]], 'ink', 3);
  p.line([[0.05, -0.55], [-0.12, -0.25]], 'accent', 2.5);
  p.ring([0, -0.9], 0.07, 'ink', 2, true);
};

/** Chess pawn (प्यादा): a small ball on a short body. */
export const chessPawn: Glyph = p => {
  pieceBase(p);
  p.line([[-0.3, 0.78], [-0.15, 0.05], [0.15, 0.05], [0.3, 0.78]], 'ink', 3);
  p.ring([0, -0.2], 0.26, 'ink', 3);
};

/** A barber's razor (उस्तरा), half open. */
export const razor: Glyph = p => {
  p.line([[-0.9, 0.35], [0.05, 0.05], [0.1, 0.25], [-0.85, 0.55]], 'ink', 3, true);
  p.line([[0.05, 0.05], [0.85, -0.6], [0.95, -0.4], [0.1, 0.25]], 'accent', 2.5, true);
  p.ring([0.07, 0.15], 0.05, 'ink', 2, true);
};

/** A spinning top (लट्टू) with its string. */
export const spinningTop: Glyph = p => {
  p.line([[0, 1], [-0.55, 0.05], ...arc([0, 0], 0.55, 180, 360, 10, 0.35), [0.55, 0.05]], 'accent', 3, true);
  p.line([[0, -0.35], [0, -0.7]], 'ink', 3);
  p.line([[0, -0.6], [0.4, -0.75], [0.6, -0.55], [0.9, -0.7]], 'ink', 1.5);
};

/** Five small stones for गुट्टे. */
export const stones: Glyph = p => {
  ([[-0.6, 0.3], [-0.2, 0.45], [0.25, 0.3], [0.6, 0.45], [0, -0.4]] as Pt[]).forEach(c => p.ring(c, 0.18, 'ink', 2.5, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 13: the sun and Aditya-L1.

/** A spacecraft like Aditya-L1: a box body, two solar wings and a short telescope pointing left. */
export const spacecraft: Glyph = p => {
  p.line([[-0.28, -0.3], [0.28, -0.3], [0.28, 0.3], [-0.28, 0.3]], 'ink', 3, true, 'tint');
  p.line([[-0.28, -0.12], [-0.6, -0.12], [-0.6, 0.12], [-0.28, 0.12]], 'ink', 2.5);
  p.line([[-0.6, -0.18], [-0.6, 0.18]], 'accent', 3);
  // Wings above and below, joined by short struts.
  p.line([[0, -0.3], [0, -0.45]], 'ink', 2);
  p.line([[0, 0.3], [0, 0.45]], 'ink', 2);
  p.line([[-0.35, -0.45], [0.35, -0.45], [0.35, -0.95], [-0.35, -0.95]], 'primary', 2.5, true);
  p.line([[-0.35, 0.45], [0.35, 0.45], [0.35, 0.95], [-0.35, 0.95]], 'primary', 2.5, true);
  p.line([[0, -0.45], [0, -0.95]], 'primary', 1.5);
  p.line([[0, 0.45], [0, 0.95]], 'primary', 1.5);
  p.line([[-0.35, -0.7], [0.35, -0.7]], 'primary', 1.5);
  p.line([[-0.35, 0.7], [0.35, 0.7]], 'primary', 1.5);
};

/** A rocket standing on its foot: a pointed nose, a long body, two fins and a flame below. */
export const rocket: Glyph = p => {
  p.line([[-0.22, 0.6], [-0.22, -0.5], [0, -1], [0.22, -0.5], [0.22, 0.6]], 'ink', 3, true, 'tint');
  p.line([[-0.22, -0.5], [0.22, -0.5]], 'ink', 2);
  p.ring([0, -0.2], 0.09, 'ink', 2);
  p.line([[-0.22, 0.25], [-0.45, 0.65], [-0.22, 0.6]], 'ink', 2.5, true);
  p.line([[0.22, 0.25], [0.45, 0.65], [0.22, 0.6]], 'ink', 2.5, true);
  p.line([[-0.15, 0.62], [0, 1], [0.15, 0.62]], 'accent', 2.5, true, 'accent');
};

/** A chariot (रथ) facing right: a seat box on a big wheel, with a pole in front. */
export const chariot: Glyph = p => {
  p.line([[-0.8, -0.2], [-0.8, 0.25], [0.2, 0.25], [0.2, -0.05]], 'ink', 3);
  p.line([[0.2, 0.1], [1, 0.1]], 'ink', 3);
  p.ring([-0.3, 0.55], 0.42, 'ink', 3);
  p.ring([-0.3, 0.55], 0.06, 'ink', 2, true);
  [0, 45, 90, 135].forEach(a => {
    const r = (a * Math.PI) / 180;
    const dx = 0.42 * Math.cos(r);
    const dy = 0.42 * Math.sin(r);
    p.line([[-0.3 + dx, 0.55 + dy], [-0.3 - dx, 0.55 - dy]], 'ink', 1.5);
  });
};

/** The earth seen from space: a round ball with two patches of land. */
export const earthBall: Glyph = p => {
  p.ring([0, 0], 0.95, 'ink', 3);
  p.line([[-0.6, -0.5], [-0.2, -0.65], [0.05, -0.35], [-0.15, 0], [-0.5, 0.05], [-0.7, -0.2]], 'primary', 2.5, true, 'primary');
  p.line([[0.2, 0.15], [0.6, 0.05], [0.7, 0.4], [0.4, 0.7], [0.15, 0.5]], 'primary', 2.5, true, 'primary');
};

// ---------------------------------------------------------------------------------------------------
// People.

/** A king: an adult with a crown on the head (Mahabali, the king of Vijayanagar, the court's king). */
export function king(d: Draw, at: Pt, o: { facing?: 'left' | 'right'; start?: number; height?: number; pose?: 'stand' | 'point' | 'say' | 'walk' | 'bend' | 'sit' } = {}): void {
  const h = o.height ?? 100;
  const start = o.start ?? d.t;
  person(d, { at, pose: o.pose ?? 'stand', look: 'adult', height: h, facing: o.facing, start });
  if (o.pose !== 'bend' && o.pose !== 'sit') {
    glyph(d, crown, { at: [at[0], at[1] - h * 1.3], size: h * 0.09, start: start + 0.2 });
  }
}
