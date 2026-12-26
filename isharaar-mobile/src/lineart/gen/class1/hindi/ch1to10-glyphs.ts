/**
 * Line-art glyphs for the Class 1 Hindi (Sarangi) lessons and games, chapters 1 to 10: the animals of the stories
 * (bear, rabbit, squirrel, donkey, snake, crocodile, owl, tortoise, parrot, rooster) and things a child
 * knows (a door, a plate, a small cup, a comb, slippers, a school bag, a cloth bag, a honey pot, a mango,
 * a swing, the fruit and food of the word games, a padlock, a reel of thread, a road, a net, a toy train, a sack,
 * a jalebi, a damru, wool, a kurta, a surahi, a tomato, a flag, an umbrella, a machan, a bridge, a pea pod...). Each draws in the -1..1 unit box (y down); animals stand
 * on y = 1, so place them with `glyph(d, g, { at: [x, groundY], size, standing: true })`. Facing right;
 * `facing: 'left'` mirrors.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

const eye = (p: Parameters<Glyph>[0], at: Pt, r = 0.05) => p.ring(at, r, 'ink', 2, true);

// ---------------------------------------------------------------------------------------------------
// Animals (standing on y = 1, facing right).

/** A bear (भालू): a big round body, short thick legs, round ears and a snout. */
export const bear: Glyph = p => {
  p.line(arc([-0.15, 0.25], 0.72, 0, 360, 22, 0.45), 'ink', 3, true);
  [-0.68, -0.42, 0.12, 0.38].forEach(x => p.line([[x, 0.55], [x, 1]], 'ink', 5));
  p.line(arc([0.6, -0.15], 0.32, 0, 360, 16, 0.3), 'ink', 3, true);
  p.ring([0.42, -0.44], 0.1, 'ink', 2.5);
  p.ring([0.74, -0.44], 0.1, 'ink', 2.5);
  p.line(arc([0.86, -0.05], 0.12, -80, 80, 6, 0.1), 'ink', 2.5);
  eye(p, [0.98, -0.08], 0.045);
  eye(p, [0.66, -0.2]);
};

/** A rabbit (खरगोश): an oval body, long upright ears, a round tail. */
export const rabbit: Glyph = p => {
  p.line(arc([-0.15, 0.45], 0.55, 0, 360, 18, 0.42), 'ink', 3, true);
  p.line(arc([0.45, 0.0], 0.25, 0, 360, 14, 0.22), 'ink', 3, true);
  p.line(arc([0.32, -0.5], 0.08, 0, 360, 10, 0.32), 'ink', 2.5, true);
  p.line(arc([0.5, -0.5], 0.08, 0, 360, 10, 0.32), 'ink', 2.5, true);
  eye(p, [0.52, -0.03]);
  p.ring([-0.72, 0.35], 0.1, 'ink', 2.5);
  p.line([[0.15, 0.82], [0.35, 1]], 'ink', 3);
  p.line([[-0.45, 0.85], [-0.2, 1], [0.05, 1]], 'ink', 3);
};

/** A squirrel (गिलहरी): a small body, a big bushy tail curling up behind. */
export const squirrel: Glyph = p => {
  p.line(arc([0.15, 0.55], 0.35, 0, 360, 16, 0.4), 'ink', 3, true);
  p.ring([0.5, 0.08], 0.2, 'ink', 3);
  p.line([[0.4, -0.1], [0.42, -0.25], [0.5, -0.12]], 'ink', 2.5);
  eye(p, [0.56, 0.05], 0.04);
  p.line([[-0.15, 0.8], ...arc([-0.5, 0.1], 0.45, 90, -150, 14, 0.75), [-0.25, 0.35]], 'primary', 3, true);
  p.line([[0.05, 0.95], [0.35, 0.95]], 'ink', 3);
  p.line([[0.45, 0.45], [0.62, 0.55]], 'ink', 2.5);
};

/** A donkey (गधा): like a small horse with long ears and a tufted tail. */
export const donkey: Glyph = p => {
  p.line(arc([-0.15, 0.15], 0.6, 0, 360, 20, 0.28), 'ink', 3, true);
  [-0.6, -0.42, 0.12, 0.3].forEach(x => p.line([[x, 0.35], [x, 1]], 'ink', 3));
  p.line([[0.35, 0.0], [0.58, -0.35]], 'ink', 3);
  p.line([[0.45, 0.1], [0.66, -0.25]], 'ink', 3);
  p.line([[0.52, -0.42], [0.92, -0.18], [0.9, -0.04], [0.62, -0.2]], 'ink', 3, true);
  p.line([[0.56, -0.42], [0.45, -0.9], [0.62, -0.45]], 'ink', 2.5, true);
  p.line([[0.64, -0.4], [0.68, -0.88], [0.72, -0.36]], 'ink', 2.5, true);
  eye(p, [0.66, -0.3], 0.04);
  p.line([[-0.74, 0.05], [-0.9, 0.5]], 'ink', 2);
  p.line([[-0.95, 0.5], [-0.9, 0.62], [-0.85, 0.5]], 'ink', 2, true);
};

/** A snake (साँप): a wavy body lying on the ground, head raised a little, a forked tongue. No legs. */
export const snake: Glyph = p => {
  const wave = (i: number): Pt => [-1 + i * 0.1, 0.8 + 0.12 * Math.sin(i * 0.9)];
  p.line(Array.from({ length: 17 }, (_, i) => wave(i)), 'primary', 6);
  p.line([wave(16), [0.72, 0.55], [0.82, 0.48]], 'primary', 6);
  p.line(arc([0.88, 0.48], 0.1, 0, 360, 10, 0.07), 'ink', 3, true);
  eye(p, [0.88, 0.44], 0.03);
  p.line([[0.98, 0.5], [1.05, 0.5], [1.1, 0.45]], 'accent', 1.5);
  p.line([[1.05, 0.5], [1.1, 0.55]], 'accent', 1.5);
};

/** A crocodile (मगरमच्छ): a long low body, a long snout, short legs, a pointed tail, bumps on the back. */
export const crocodile: Glyph = p => {
  p.line([[-1, 0.7], [-0.5, 0.55], [0.3, 0.5], [0.6, 0.55], [1, 0.62], [1, 0.72], [0.6, 0.76], [0.3, 0.82], [-0.5, 0.8]], 'primary', 3, true);
  [-0.4, -0.2, 0, 0.2].forEach(x => p.line([[x - 0.06, 0.52], [x, 0.45], [x + 0.06, 0.52]], 'primary', 2));
  eye(p, [0.5, 0.52], 0.04);
  p.line([[0.62, 0.68], [0.98, 0.67]], 'ink', 1.5);
  [-0.3, 0.15].forEach(x => p.line([[x, 0.8], [x - 0.06, 1], [x + 0.06, 1]], 'primary', 2.5));
};

/** An owl (उल्लू): a round body, big round eyes, ear tufts, a small beak. Front view. */
export const owl: Glyph = p => {
  p.line(arc([0, 0.2], 0.55, 0, 360, 20, 0.78), 'ink', 3, true);
  p.line([[-0.45, -0.35], [-0.4, -0.75], [-0.15, -0.5]], 'ink', 2.5);
  p.line([[0.45, -0.35], [0.4, -0.75], [0.15, -0.5]], 'ink', 2.5);
  p.ring([-0.2, -0.2], 0.17, 'ink', 2.5);
  p.ring([0.2, -0.2], 0.17, 'ink', 2.5);
  eye(p, [-0.2, -0.2], 0.06);
  eye(p, [0.2, -0.2], 0.06);
  p.line([[-0.07, 0], [0, 0.12], [0.07, 0]], 'accent', 2.5, true, 'accent');
  p.line([[-0.2, 0.98], [-0.2, 0.9]], 'ink', 2.5);
  p.line([[0.2, 0.98], [0.2, 0.9]], 'ink', 2.5);
};

/** A tortoise (कछुआ): a domed shell with a pattern, a small head and short legs. */
export const tortoise: Glyph = p => {
  p.line([...arc([0, 0.75], 0.7, 180, 360, 14, 0.62), [0.7, 0.75], [-0.7, 0.75]], 'ink', 3, true);
  p.line([[-0.35, 0.75], [-0.25, 0.35], [0.25, 0.35], [0.35, 0.75]], 'primary', 2);
  p.line([[-0.25, 0.35], [0, 0.15], [0.25, 0.35]], 'primary', 2);
  p.line(arc([0.85, 0.6], 0.15, 0, 360, 12, 0.12), 'ink', 3, true);
  eye(p, [0.9, 0.57], 0.03);
  [-0.5, 0.45].forEach(x => p.line([[x, 0.75], [x, 0.95]], 'ink', 4));
  p.line([[-0.7, 0.7], [-0.85, 0.75]], 'ink', 2.5);
};

/** A parrot (तोता): a bird with a hooked beak and a long tail. */
export const parrot: Glyph = p => {
  p.line(arc([0, 0.1], 0.32, 0, 360, 16, 0.5), 'primary', 3, true);
  p.ring([0.12, -0.45], 0.22, 'primary', 3);
  eye(p, [0.18, -0.5], 0.04);
  p.line([[0.32, -0.52], [0.48, -0.42], [0.36, -0.3]], 'accent', 2.5, true, 'accent');
  p.line([[-0.15, 0.5], [-0.45, 1]], 'primary', 3);
  p.line([[-0.05, 0.55], [-0.25, 1]], 'primary', 3);
  p.line([[-0.25, 0.05], [0.15, 0.3]], 'ink', 2);
};

/** A rooster (मुर्गा): a hen with a tall comb and a big tail. */
export const rooster: Glyph = p => {
  p.line(arc([0, 0.35], 0.55, 0, 360, 16, 0.42), 'ink', 3, true);
  p.ring([0.55, -0.2], 0.2, 'ink', 2.5);
  p.line([[0.42, -0.38], [0.48, -0.6], [0.56, -0.42], [0.64, -0.62], [0.7, -0.36]], 'accent', 2.5);
  p.line([[0.74, -0.18], [0.95, -0.12], [0.74, -0.06]], 'accent', 2, true, 'accent');
  p.line([[0.6, 0], [0.62, 0.15]], 'accent', 2.5);
  eye(p, [0.6, -0.24], 0.035);
  p.line([[-0.5, 0.2], [-0.8, -0.4], [-0.62, 0.15]], 'primary', 2.5);
  p.line([[-0.52, 0.3], [-0.95, -0.1], [-0.6, 0.35]], 'primary', 2.5);
  p.line([[0, 0.76], [0, 1]], 'ink', 2);
  p.line([[0.15, 0.76], [0.15, 1]], 'ink', 2);
};

// ---------------------------------------------------------------------------------------------------
// Things (centred on 0, 0 unless said).

/** A wooden door (किवाड़) with two panels and a ring handle; stands on y = 1. */
export const door: Glyph = p => {
  p.line([[-0.6, 1], [-0.6, -1], [0.6, -1], [0.6, 1]], 'ink', 3.5);
  p.line([[0, -1], [0, 1]], 'ink', 2);
  p.line([[-0.48, -0.85], [-0.12, -0.85], [-0.12, -0.1], [-0.48, -0.1]], 'grid', 2, true);
  p.line([[0.12, -0.85], [0.48, -0.85], [0.48, -0.1], [0.12, -0.1]], 'grid', 2, true);
  p.ring([-0.12, 0.1], 0.06, 'accent', 2.5);
  p.ring([0.12, 0.1], 0.06, 'accent', 2.5);
};

/** A plate (थाली) seen a little from the side. */
export const plate: Glyph = p => {
  p.line(arc([0, 0], 1, 0, 360, 22, 0.4), 'ink', 3, true);
  p.line(arc([0, 0], 0.75, 0, 360, 22, 0.28), 'grid', 2, true);
};

/** A small cup (प्याली) without a handle. */
export const cup: Glyph = p => {
  p.line([[-0.7, -0.5], [-0.45, 0.6], [0.45, 0.6], [0.7, -0.5]], 'ink', 3);
  p.line(arc([0, -0.5], 0.7, 0, 360, 16, 0.15), 'ink', 2.5, true);
};

/** A broken cup: two pieces apart, with a crack line. */
export const brokenCup: Glyph = p => {
  p.line([[-0.85, -0.5], [-0.6, 0.6], [-0.15, 0.6], [-0.05, 0.1], [-0.2, -0.2], [-0.1, -0.5]], 'ink', 3);
  p.line([[0.15, -0.4], [0.3, -0.1], [0.2, 0.3], [0.3, 0.7], [0.65, 0.7], [0.9, -0.4]], 'ink', 3);
  p.line([[-0.6, -0.85], [-0.5, -0.7]], 'accent', 2);
  p.line([[0, -0.9], [0, -0.7]], 'accent', 2);
  p.line([[0.6, -0.85], [0.5, -0.7]], 'accent', 2);
};

/** A sweet round pua (पुआ) or laddoo. */
export const sweetBall: Glyph = p => {
  p.ring([0, 0], 0.8, 'accent', 3);
  ([[-0.3, -0.3], [0.25, -0.35], [0, 0.05], [-0.35, 0.3], [0.35, 0.25]] as Pt[]).forEach(c => p.ring(c, 0.07, 'ink', 2, true));
};

/** A comb (कंघा). */
export const comb: Glyph = p => {
  p.line([[-1, -0.35], [1, -0.35], [1, -0.05], [-1, -0.05]], 'ink', 3, true);
  for (let i = 0; i < 11; i++) {
    const x = -0.9 + i * 0.18;
    p.line([[x, -0.05], [x, 0.45]], 'ink', 2);
  }
};

/** A pair of slippers (चप्पल) seen from above. */
export const slippers: Glyph = p => {
  [-0.45, 0.45].forEach(x => {
    p.line(arc([x, 0], 0.32, 0, 360, 16, 0.95), 'ink', 3, true);
    p.line([[x - 0.25, -0.2], [x, -0.5], [x + 0.25, -0.2]], 'primary', 3);
  });
};

/** A school bag (बस्ता) with two straps. */
export const schoolBag: Glyph = p => {
  p.line([[-0.6, -0.5], [0.6, -0.5], [0.65, 0.95], [-0.65, 0.95]], 'ink', 3, true);
  p.line(arc([0, -0.5], 0.3, 180, 360, 8, 0.35), 'ink', 3);
  p.line([[-0.45, 0.2], [0.45, 0.2], [0.45, 0.7], [-0.45, 0.7]], 'primary', 2.5, true);
  p.line([[-0.45, -0.3], [-0.45, 0.1]], 'grid', 2);
  p.line([[0.45, -0.3], [0.45, 0.1]], 'grid', 2);
};

/** A cloth bag (झोला) with one long strap. */
export const clothBag: Glyph = p => {
  p.line([[-0.6, 0], [0.6, 0], [0.55, 0.95], [-0.55, 0.95]], 'ink', 3, true);
  p.line([[-0.45, 0], ...arc([0, 0], 0.45, 180, 360, 12, 0.95), [0.45, 0]], 'ink', 3);
  p.line([[-0.6, 0.3], [0.6, 0.3]], 'accent', 2);
};

/** A pot of honey (शहद) with a lid. */
export const honeyPot: Glyph = p => {
  p.line([[-0.45, -0.5], ...arc([0, 0.2], 0.8, 220, -40, 18, 0.75).reverse(), [0.45, -0.5]], 'ink', 3, true);
  p.line([[-0.55, -0.5], [0.55, -0.5], [0.55, -0.68], [-0.55, -0.68]], 'ink', 3, true);
  p.line([[-0.3, 0.1], [0.3, 0.1]], 'accent', 2.5);
};

/** A mango (आम) with a leaf. */
export const mango: Glyph = p => {
  p.line([...arc([0, 0.15], 0.7, 120, 420, 20, 0.85)], 'accent', 3, true);
  p.line([[-0.1, -0.68], [0.05, -0.95]], 'ink', 2.5);
  p.line([[0.05, -0.9], [0.55, -0.95], [0.35, -0.7], [0.05, -0.9]], 'primary', 2.5, true);
};

/** A lump of jaggery (गुड़). */
export const jaggery: Glyph = p => {
  p.line([[-0.8, 0.5], [-0.6, -0.4], [0.1, -0.6], [0.75, -0.3], [0.85, 0.45], [0.2, 0.7]], 'ink', 3, true);
  p.line([[-0.6, -0.4], [-0.2, 0], [0.75, -0.3]], 'grid', 2);
  p.line([[-0.2, 0], [0.2, 0.7]], 'grid', 2);
};

/** One stalk of sugarcane (गन्ना) with joints and leaves at the top. */
export const sugarcane: Glyph = p => {
  p.line([[0, 1], [0, -0.55]], 'primary', 5);
  [0.6, 0.2, -0.2].forEach(y => p.line([[-0.12, y], [0.12, y]], 'ink', 2.5));
  p.line([[0, -0.55], [-0.45, -0.95]], 'primary', 3);
  p.line([[0, -0.55], [0.5, -0.9]], 'primary', 3);
  p.line([[0, -0.55], [0.05, -1]], 'primary', 3);
};

/** A nest (घोंसला) with three eggs. */
export const nest: Glyph = p => {
  [-0.35, 0, 0.35].forEach(x => p.ring([x, -0.1], 0.2, 'ink', 2.5));
  p.line([[-0.95, 0], [0.95, 0], ...arc([0, 0], 0.95, 0, 180, 14, 0.55)], 'ink', 3, true);
  p.line([[-0.7, 0.15], [0.6, 0.35]], 'grid', 2);
  p.line([[-0.6, 0.38], [0.7, 0.12]], 'grid', 2);
};

/** A swing (झूला) hanging from a branch; the seat is at y = 0.8. */
export const swing: Glyph = p => {
  p.line([[-1, -0.95], [1, -0.85]], 'ink', 4);
  p.line([[-0.45, -0.92], [-0.45, 0.8]], 'ink', 2);
  p.line([[0.45, -0.88], [0.45, 0.8]], 'ink', 2);
  p.line([[-0.6, 0.8], [0.6, 0.8], [0.6, 0.92], [-0.6, 0.92]], 'ink', 3, true);
};

/** A rope (रस्सी) in a loose coil. */
export const rope: Glyph = p => {
  p.line(arc([0, 0], 0.85, 0, 340, 20, 0.45), 'accent', 3);
  p.line(arc([0, 0], 0.6, 0, 340, 18, 0.3), 'accent', 3);
  p.line([[0.8, -0.15], [1, 0.4]], 'accent', 3);
};

/** A roti (रोटी): a flat round with a few brown spots. */
export const roti: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 22, 0.42), 'ink', 3, true);
  ([[-0.4, -0.05], [0.2, -0.15], [0.45, 0.12], [-0.1, 0.15]] as Pt[]).forEach(c => p.ring(c, 0.07, 'accent', 2, true));
};

/** A pomegranate (अनार): a round fruit with a little crown on top. */
export const pomegranate: Glyph = p => {
  p.line(arc([0, 0.12], 0.78, 0, 360, 24), 'accent', 3, true);
  p.line([[-0.25, -0.62], [-0.3, -0.92], [-0.1, -0.75], [0, -0.98], [0.1, -0.75], [0.3, -0.92], [0.25, -0.62]], 'accent', 2.5);
  ([[-0.3, 0.1], [0, 0.25], [0.3, 0.05], [-0.1, -0.15], [0.15, 0.45]] as Pt[]).forEach(c => p.ring(c, 0.07, 'accent', 2, true));
};

/** A guava (अमरूद): a round green fruit, a little pointed at the bottom, with a leaf. */
export const guava: Glyph = p => {
  p.line([...arc([0, 0.05], 0.75, 160, 380, 18), [0.1, 0.92], [-0.1, 0.92]], 'primary', 3, true);
  p.line([[0, -0.68], [0.05, -0.92]], 'ink', 2.5);
  p.line([[0.05, -0.9], [-0.45, -0.98], [-0.3, -0.72], [0.05, -0.9]], 'primary', 2.5, true);
  p.ring([0, 0.7], 0.06, 'ink', 2);
};

/** A piece of ginger (अदरक): a knobbly root with short fingers. */
export const ginger: Glyph = p => {
  p.line([[-0.9, 0.3], [-0.75, -0.05], [-0.4, 0.05], [-0.3, -0.45], [-0.05, -0.5], [0, -0.1], [0.3, -0.2], [0.45, -0.65], [0.75, -0.6], [0.7, -0.1], [0.9, 0.15], [0.7, 0.5], [0.1, 0.55], [-0.5, 0.6]], 'accent', 3, true);
  p.line([[-0.5, 0.3], [-0.2, 0.25]], 'grid', 2);
  p.line([[0.2, 0.3], [0.5, 0.25]], 'grid', 2);
};

/** An appam (अप्पम): a round rice pancake, soft in the middle with a lacy edge. */
export const appam: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 28, 0.5), 'ink', 3, true);
  p.line(arc([0, 0], 0.45, 0, 360, 16, 0.22), 'accent', 2.5, true, 'tint');
  arc([0, 0], 0.72, 0, 330, 11, 0.37).forEach(c => p.ring(c, 0.05, 'grid', 1.5));
};

/** A bar of soap (साबुन) with two bubbles. */
export const soap: Glyph = p => {
  p.line([[-0.8, -0.1], [-0.6, -0.4], [0.6, -0.4], [0.8, -0.1], [0.8, 0.3], [0.6, 0.5], [-0.6, 0.5], [-0.8, 0.3]], 'ink', 3, true, 'tint');
  p.ring([0.45, -0.7], 0.15, 'primary', 2);
  p.ring([0.8, -0.85], 0.1, 'primary', 2);
};

/** A neem twig for cleaning teeth (दातुन), with two leaves. */
export const twig: Glyph = p => {
  p.line([[-0.9, 0.3], [0.9, -0.3]], 'accent', 4);
  p.line([[0.3, -0.1], [0.55, -0.55], [0.75, -0.3], [0.3, -0.1]], 'primary', 2.5, true);
  p.line([[-0.2, 0.07], [-0.15, 0.5], [0.1, 0.3], [-0.2, 0.07]], 'primary', 2.5, true);
};

/**
 * A tree with a hollow (कोटर) in its wide trunk and a branch to the right, standing on y = 1. In a glyph of size
 * `s` at [x, y]: the hollow is at [x, y - 0.55 s] and the branch ends at [x + 0.75 s, y - 1.05 s].
 */
export const hollowTree: Glyph = p => {
  p.line([[-0.2, 1], [-0.16, -0.2]], 'ink', 3.5);
  p.line([[0.2, 1], [0.16, -0.2]], 'ink', 3.5);
  p.line(arc([0, 0.45], 0.09, 0, 360, 14, 0.15), 'ink', 2.5, true, 'ink');
  p.line([[0.16, 0.1], [0.75, -0.05]], 'ink', 3);
  p.line(arc([0, -0.65], 0.62, 0, 360, 24, 0.5), 'primary', 3, true);
};

/** A burrow (बिल): a low mound of earth with a dark hole in it. */
export const burrow: Glyph = p => {
  p.line([[-1, 1], ...arc([0, 1], 1, 180, 360, 16, 0.75)], 'ink', 3);
  p.line(arc([0.1, 0.78], 0.28, 180, 360, 10, 0.24), 'ink', 3, true, 'ink');
};

/** A cow shed (गोशाला): a sloping thatched roof on four poles, standing on y = 1. */
export const shed: Glyph = p => {
  p.line([[-1, -0.35], [0.9, -0.6], [1, -0.3], [-0.9, -0.05]], 'accent', 3, true);
  [-0.6, -0.2, 0.2, 0.6].forEach(x => p.line([[x, -0.45 + (x + 1) * -0.06], [x - 0.08, -0.15 + (x + 1) * -0.06]], 'accent', 1.5));
  p.line([[-0.85, -0.08], [-0.85, 1]], 'ink', 3);
  p.line([[0.85, -0.38], [0.85, 1]], 'ink', 3);
};

/** A balloon (गुब्बारा) on a string. */
export const balloon: Glyph = p => {
  p.line(arc([0, -0.35], 0.5, 0, 360, 20, 0.62), 'accent', 3, true, 'tint');
  p.line([[-0.06, 0.27], [0, 0.33], [0.06, 0.27]], 'accent', 2.5);
  p.line([[0, 0.33], [0.1, 0.6], [-0.08, 0.8], [0.05, 1]], 'ink', 2);
};

/** A flower pot (गमला) with a small plant. */
export const flowerPot: Glyph = p => {
  p.line([[-0.55, 0.1], [0.55, 0.1], [0.4, 1], [-0.4, 1]], 'accent', 3, true);
  p.line([[0, 0.1], [0, -0.6]], 'primary', 3);
  p.line([[0, -0.3], [-0.4, -0.55], [-0.1, -0.2]], 'primary', 2.5);
  p.line([[0, -0.45], [0.4, -0.75], [0.1, -0.35]], 'primary', 2.5);
};

/** A sweet shop (हलवाई की दुकान): a striped awning over a counter with a tray of round sweets; stands on y = 1. */
export const sweetShop: Glyph = p => {
  p.line([[-1, -0.55], [1, -0.55], [0.9, -0.25], [-0.9, -0.25]], 'accent', 3, true);
  [-0.6, -0.2, 0.2, 0.6].forEach(x => p.line([[x, -0.55], [x - 0.04, -0.25]], 'accent', 2));
  p.line([[-0.85, -0.25], [-0.85, 1]], 'ink', 3);
  p.line([[0.85, -0.25], [0.85, 1]], 'ink', 3);
  p.line([[-0.85, 0.35], [0.85, 0.35], [0.85, 1], [-0.85, 1]], 'ink', 3, true);
  p.line([[-0.6, 0.3], [0.6, 0.3]], 'ink', 2.5);
  [-0.4, -0.13, 0.13, 0.4].forEach(x => p.ring([x, 0.2], 0.1, 'accent', 2.5, true));
};

/** A tamarind pod (इमली): a long brown pod with three bumps and a stalk. */
export const tamarind: Glyph = p => {
  ([[-0.5, 0], [0, 0.12], [0.5, 0]] as Pt[]).forEach(c => p.line(arc(c, 0.32, 0, 360, 16, 0.24), 'accent', 3, true));
  p.line([[-0.82, -0.02], [-1, -0.15]], 'ink', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 7 things.

/** A padlock (ताला): a square body, a curved shackle on top and a keyhole. */
export const padlock: Glyph = p => {
  p.line([[-0.36, -0.05], ...arc([0, -0.05], 0.36, 180, 360, 12, 0.6), [0.36, -0.05]], 'ink', 4);
  p.line([[-0.6, -0.05], [0.6, -0.05], [0.6, 0.85], [-0.6, 0.85]], 'accent', 3.5, true, 'tint');
  p.ring([0, 0.3], 0.1, 'ink', 2.5, true);
  p.line([[0, 0.38], [0, 0.6]], 'ink', 3);
};

/** A reel of thread (धागा): a spool with wound thread and a loose end. */
export const spool: Glyph = p => {
  p.line([[-0.6, -0.75], [0.6, -0.75]], 'ink', 4);
  p.line([[-0.6, 0.75], [0.6, 0.75]], 'ink', 4);
  p.line([[-0.42, -0.65], [0.42, -0.65], [0.42, 0.65], [-0.42, 0.65]], 'accent', 3, true, 'tint');
  [-0.4, -0.15, 0.1, 0.35].forEach(y => p.line([[-0.42, y], [0.42, y + 0.18]], 'accent', 2));
  p.line([[0.42, 0.3], [0.75, 0.45], [0.9, 0.85]], 'accent', 2.5);
};

/** A road (सड़क) going into the distance, with a dashed middle line; stands on y = 1. */
export const road: Glyph = p => {
  p.line([[-1, 1], [-0.12, -0.6]], 'ink', 3);
  p.line([[1, 1], [0.12, -0.6]], 'ink', 3);
  ([[0.75, 0.45], [0.25, 0], [-0.15, -0.3], [-0.42, -0.5]] as Pt[]).forEach(([y0, y1]) => p.line([[0, y0], [0, y1]], 'accent', 3));
};

/** A fishing net (जाल): a square mesh with floats along the top. */
export const net: Glyph = p => {
  p.line([[-0.8, -0.7], [0.8, -0.7], [0.65, 0.8], [-0.65, 0.8]], 'ink', 3, true);
  [-0.4, 0, 0.4].forEach(x => p.line([[x, -0.7], [x * 0.82, 0.8]], 'grid', 2));
  [-0.32, 0.05, 0.42].forEach(y => p.line([[-0.76 + (y + 0.7) * 0.1, y], [0.76 - (y + 0.7) * 0.1, y]], 'grid', 2));
  [-0.6, 0, 0.6].forEach(x => p.ring([x, -0.7], 0.09, 'accent', 2.5, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 8 things.

/** A toy train (रेल): an engine with a chimney and a cab, two coaches, round wheels. */
export const train: Glyph = p => {
  p.line([[-1, -0.15], [-0.35, -0.15], [-0.35, 0.55], [-1, 0.55]], 'ink', 3, true);
  p.line([[-0.6, -0.15], [-0.6, -0.6], [-0.35, -0.6], [-0.35, -0.15]], 'ink', 3, true);
  p.line([[-0.88, -0.15], [-0.88, -0.45]], 'ink', 4);
  ([[-0.25, 0.3], [0.42, 1]] as Pt[]).forEach(([x0, x1]) => p.line([[x0, -0.15], [x1, -0.15], [x1, 0.55], [x0, 0.55]], 'accent', 3, true));
  [-0.85, -0.5, -0.1, 0.15, 0.57, 0.85].forEach(x => p.ring([x, 0.68], 0.12, 'ink', 2.5));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 9 things.

/** A sack (बोरा) tied at the top, with a hole near the bottom. */
export const sack: Glyph = p => {
  p.line([[-0.25, -0.75], [-0.55, -0.35], [-0.7, 0.45], [-0.5, 0.9], [0.5, 0.9], [0.7, 0.45], [0.55, -0.35], [0.25, -0.75]], 'ink', 3, true, 'tint');
  p.line([[-0.3, -0.75], [0.3, -0.75]], 'accent', 3);
  p.line([[-0.2, -0.75], [-0.35, -0.98]], 'ink', 2);
  p.line([[0.2, -0.75], [0.35, -0.98]], 'ink', 2);
  p.line(arc([0.35, 0.6], 0.14, 0, 360, 10, 0.1), 'ink', 2.5, true, 'ink');
};

/** A jalebi (जलेबी): a round spiral of sweet. */
export const jalebi: Glyph = p => {
  p.line(Array.from({ length: 34 }, (_, i) => {
    const a = i * 0.5;
    const r = 0.1 + i * 0.026;
    return [r * Math.cos(a), r * Math.sin(a)] as Pt;
  }), 'accent', 4);
};

/** A damru (डमरू): a small hourglass drum with two beads on strings. */
export const damru: Glyph = p => {
  p.line([[-0.5, -0.8], [0.5, -0.8], [0, 0], [0.5, 0.8], [-0.5, 0.8], [0, 0]], 'ink', 3, true, 'tint');
  p.line([[-0.08, 0], [-0.7, 0.2]], 'ink', 2);
  p.line([[0.08, 0], [0.7, -0.2]], 'ink', 2);
  p.ring([-0.75, 0.22], 0.09, 'accent', 2, true);
  p.ring([0.75, -0.22], 0.09, 'accent', 2, true);
};

/** A ball of wool (ऊन) with a loose end. */
export const woolBall: Glyph = p => {
  p.ring([0, 0], 0.7, 'accent', 3);
  p.line(arc([0, 0], 0.7, 200, 340, 8, 0.3), 'accent', 2);
  p.line(arc([0, 0], 0.3, 100, 260, 8, 0.7), 'accent', 2);
  p.line([[0.62, 0.32], [0.95, 0.45], [0.8, 0.7], [1, 0.95]], 'accent', 2.5);
};

/** A kurta (कुरता): a long shirt with sleeves and a slit collar. */
export const kurta: Glyph = p => {
  p.line([[-0.3, -0.9], [-0.85, -0.6], [-0.75, -0.25], [-0.45, -0.4], [-0.5, 0.95], [0.5, 0.95], [0.45, -0.4], [0.75, -0.25], [0.85, -0.6], [0.3, -0.9], [0, -0.75]], 'primary', 3, true, 'tint');
  p.line([[0, -0.75], [0, -0.35]], 'primary', 2);
};

/** A surahi (सुराही): a round clay water pot with a long neck. */
export const surahi: Glyph = p => {
  p.line([[-0.15, -0.95], [-0.15, -0.45], ...arc([0, 0.25], 0.65, 250, 650, 24, 0.7).slice(0, 23), [0.15, -0.45], [0.15, -0.95]], 'accent', 3);
  p.line([[-0.22, -0.95], [0.22, -0.95]], 'accent', 3);
};

/** A tomato (टमाटर): a round fruit with a star of leaves on top. */
export const tomato: Glyph = p => {
  p.line(arc([0, 0.1], 0.8, 0, 360, 22, 0.7), 'accent', 3, true, 'tint');
  ([[-0.35, -0.75], [0, -0.85], [0.35, -0.75]] as Pt[]).forEach(e => p.line([[0, -0.6], e], 'primary', 2.5));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 10 things.

/** A flag (झंडा) on a pole; stands on y = 1. */
export const flag: Glyph = p => {
  p.line([[-0.6, 1], [-0.6, -1]], 'ink', 3);
  p.line([[-0.6, -0.95], [0.25, -0.85], [0.8, -0.95], [0.8, -0.3], [0.25, -0.2], [-0.6, -0.3]], 'accent', 3, true, 'tint');
};

/** An open umbrella (छतरी) with a curved handle. */
export const umbrella: Glyph = p => {
  p.line([[-1, -0.1], ...arc([0, -0.1], 1, 180, 360, 16, 0.85), [1, -0.1]], 'accent', 3, false, 'tint');
  [-0.5, 0, 0.5].forEach(x => p.line([[x - 0.25, -0.1], ...arc([x, -0.1], 0.25, 180, 0, 6, 0.12)], 'accent', 2));
  p.line([[0, -0.95], [0, 0.75], ...arc([0.18, 0.75], 0.18, 180, 0, 6, 0.2).reverse()], 'ink', 3);
};

/** A machan (मचान): a raised platform on four poles with a ladder, to watch over a field; stands on y = 1. */
export const machan: Glyph = p => {
  [-0.7, -0.35, 0.35, 0.7].forEach(x => p.line([[x, 1], [x * 0.9, -0.2]], 'ink', 3));
  p.line([[-0.85, -0.2], [0.85, -0.2], [0.85, -0.05], [-0.85, -0.05]], 'accent', 3, true, 'tint');
  [-0.75, 0.75].forEach(x => p.line([[x, -0.2], [x, -0.9]], 'ink', 2));
  p.line([[-0.95, -0.85], [0, -1], [0.95, -0.85]], 'primary', 3);
  p.line([[1, 1], [0.8, -0.05]], 'grid', 2);
  p.line([[1.25, 1], [1.05, -0.05]], 'grid', 2);
  [0.25, 0.5, 0.75].forEach(y => p.line([[0.86 + (1 - y) * 0.2, y], [1.1 + (1 - y) * 0.2, y]], 'grid', 2));
};

/** A little bridge (पुल) over water: an arch with railings; stands on y = 1. */
export const bridge: Glyph = p => {
  p.line(arc([0, 0.6], 1, 180, 360, 16, 0.7), 'ink', 3);
  p.line(arc([0, 0.3], 1, 180, 360, 16, 0.7), 'ink', 2);
  [-0.6, -0.2, 0.2, 0.6].forEach(x => p.line([[x, 0.6 - 0.7 * Math.sqrt(1 - x * x)], [x, 0.3 - 0.7 * Math.sqrt(1 - x * x)]], 'ink', 2));
  p.line([[-1, 0.9], [-0.6, 0.85], [-0.2, 0.9], [0.2, 0.85], [0.6, 0.9], [1, 0.85]], 'primary', 2.5);
};

/** A pea pod (मटर) split open, with round peas inside. */
export const peaPod: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 22, 0.4), 'primary', 3, true);
  [-0.5, -0.17, 0.17, 0.5].forEach(x => p.ring([x, 0], 0.15, 'primary', 2.5, true));
};
