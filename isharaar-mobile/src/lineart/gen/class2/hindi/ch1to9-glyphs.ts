/**
 * Line-art glyphs for the Class 2 Hindi (Sarangi) lessons and games, chapters 1 to 9: things a child knows that the
 * shared kit lacks (slippers, a boat, a balloon, a door, a padlock, a key, a betel leaf, a conch, grapes, a monkey,
 * a temple...). Each draws in the -1..1 unit box (y down); things that stand on the ground reach y = 1, so place
 * them with `glyph(d, g, { at: [x, groundY], size, standing: true })`. Facing right; `facing: 'left'` mirrors.
 */
import { arc, type Glyph, type Pen } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

const eye = (p: Pen, at: Pt, r = 0.05) => p.ring(at, r, 'ink', 2, true);

/** A pair of slippers (चप्पलें), seen from above, side by side. */
export const slippers: Glyph = p => {
  [-0.42, 0.42].forEach(x => {
    p.line(arc([x, 0], 0.3, 0, 360, 18, 0.8), 'ink', 3, true);
    p.line([[x - 0.26, -0.2], [x, 0.05], [x + 0.26, -0.2]], 'accent', 3);
  });
};

/** A small rowing boat (नाव) on the water line y = 0.4. */
export const boat: Glyph = p => {
  p.line([[-1, 0], [1, 0], [0.7, 0.45], [-0.7, 0.45]], 'ink', 3, true);
  p.line([[0, 0], [0, -0.9]], 'ink', 2.5);
  p.line([[0.05, -0.85], [0.65, -0.1], [0.05, -0.1]], 'primary', 2.5, true);
};

/** A balloon (गुब्बारा) on a string. */
export const balloon: Glyph = p => {
  p.line(arc([0, -0.35], 0.45, 0, 360, 18, 0.58), 'accent', 3, true);
  p.line([[-0.06, 0.25], [0, 0.32], [0.06, 0.25]], 'accent', 2.5, true);
  p.line([[0, 0.32], [0.1, 0.55], [-0.08, 0.75], [0.04, 1]], 'ink', 1.5);
};

/** A door (दरवाज़ा) with a handle, standing on y = 1. */
export const door: Glyph = p => {
  p.line([[-0.55, 1], [-0.55, -1], [0.55, -1], [0.55, 1]], 'ink', 3.5);
  p.line([[-0.4, -0.85], [0.4, -0.85], [0.4, -0.1], [-0.4, -0.1]], 'grid', 2, true);
  p.line([[-0.4, 0.1], [0.4, 0.1], [0.4, 0.85], [-0.4, 0.85]], 'grid', 2, true);
  p.ring([0.3, 0], 0.07, 'accent', 3);
};

/** A padlock (ताला). */
export const padlock: Glyph = p => {
  p.line(arc([0, -0.2], 0.4, 180, 360, 10), 'ink', 4);
  p.line([[-0.4, -0.2], [-0.4, 0]], 'ink', 4);
  p.line([[0.4, -0.2], [0.4, 0]], 'ink', 4);
  p.line([[-0.65, 0], [0.65, 0], [0.65, 0.85], [-0.65, 0.85]], 'ink', 3, true, 'tint');
  p.ring([0, 0.35], 0.1, 'accent', 3);
  p.line([[0, 0.45], [0, 0.65]], 'accent', 3);
};

/** A key (चाबी). */
export const key: Glyph = p => {
  p.ring([-0.55, 0], 0.35, 'accent', 3.5);
  p.line([[-0.2, 0], [0.95, 0]], 'accent', 4);
  p.line([[0.6, 0], [0.6, 0.3]], 'accent', 4);
  p.line([[0.85, 0], [0.85, 0.25]], 'accent', 4);
};

/** A betel leaf (पान): heart-shaped with a stalk and veins. */
export const betelLeaf: Glyph = p => {
  p.line([[0, 0.9], [-0.55, 0.3], [-0.75, -0.2], [-0.55, -0.6], [-0.2, -0.65], [0, -0.4], [0.2, -0.65], [0.55, -0.6], [0.75, -0.2], [0.55, 0.3]], 'primary', 3, true);
  p.line([[0, -0.45], [0, 1]], 'primary', 2);
  p.line([[0, 0.1], [-0.4, -0.2]], 'primary', 1.5);
  p.line([[0, 0.1], [0.4, -0.2]], 'primary', 1.5);
};

/** A conch shell (शंख) lying on its side: a pointed spire with bands on the left, a wide body, the opening below. */
export const conch: Glyph = p => {
  p.line([[-1, 0], [-0.6, -0.3], [0, -0.55], [0.6, -0.5], [0.95, -0.2], [0.9, 0.25], [0.5, 0.5], [-0.1, 0.45], [-0.6, 0.2], [-1, 0]], 'ink', 3, true);
  const bands: Array<[Pt, Pt]> = [
    [[-0.75, -0.18], [-0.72, 0.12]],
    [[-0.5, -0.33], [-0.45, 0.27]],
    [[-0.22, -0.45], [-0.15, 0.42]],
  ];
  bands.forEach(band => p.line(band, 'ink', 1.8));
  [0.15, 0.45].forEach(x => p.line([[x - 0.1, -0.53], [x, -0.7], [x + 0.1, -0.52]], 'ink', 2));
  p.line([[0, 0.45], [0.3, 0.1], [0.75, 0], [0.9, 0.25]], 'accent', 2.5);
};

/** A bunch of grapes (अंगूर) on a stalk with a leaf. */
export const grapes: Glyph = p => {
  const rows: Pt[][] = [
    [[-0.45, -0.3], [-0.05, -0.3], [0.35, -0.3]],
    [[-0.25, 0.05], [0.15, 0.05], [0.55, 0.05]],
    [[-0.05, 0.4], [0.35, 0.4]],
    [[0.15, 0.75]],
  ];
  rows.flat().forEach(c => p.ring(c, 0.2, 'primary', 2.5));
  p.line([[-0.05, -0.5], [-0.05, -0.95]], 'ink', 3);
  p.line([[-0.05, -0.8], [-0.55, -0.95], [-0.75, -0.65], [-0.3, -0.62], [-0.05, -0.8]], 'primary', 2, true);
};

/** A monkey (बंदर) sitting: a round head with big ears and a muzzle, a body, arms, and a curly tail. */
export const monkey: Glyph = p => {
  p.ring([0, -0.5], 0.33, 'ink', 3);
  p.ring([-0.38, -0.55], 0.12, 'ink', 2.5);
  p.ring([0.38, -0.55], 0.12, 'ink', 2.5);
  p.line(arc([0, -0.38], 0.18, 0, 360, 12, 0.12), 'ink', 2, true);
  eye(p, [-0.11, -0.58]);
  eye(p, [0.11, -0.58]);
  p.line(arc([0, 0.4], 0.38, 0, 360, 16, 0.5), 'ink', 3, true);
  p.line([[-0.3, 0.15], [-0.5, 0.45], [-0.25, 0.6]], 'ink', 2.5);
  p.line([[0.3, 0.15], [0.5, 0.45], [0.25, 0.6]], 'ink', 2.5);
  p.line([[-0.3, 0.85], [-0.15, 0.98]], 'ink', 3);
  p.line([[0.3, 0.85], [0.15, 0.98]], 'ink', 3);
  p.line([[0.35, 0.7], [0.75, 0.8], [0.9, 0.5], [0.75, 0.3], [0.6, 0.4]], 'primary', 2.5);
};

/** A temple (मंदिर) with a pointed top and a flag, standing on y = 1. */
export const temple: Glyph = p => {
  p.line([[-0.75, 1], [-0.75, 0.1], [0.75, 0.1], [0.75, 1]], 'ink', 3);
  p.line([[-0.55, 0.1], [-0.4, -0.45], [0, -0.8], [0.4, -0.45], [0.55, 0.1]], 'ink', 3);
  p.line([[-0.85, 1], [0.85, 1]], 'ink', 3);
  p.line([[-0.2, 1], [-0.2, 0.5], [0, 0.35], [0.2, 0.5], [0.2, 1]], 'accent', 2.5);
  p.line([[0, -0.8], [0, -1]], 'ink', 2.5);
  p.line([[0, -1], [0.3, -0.92], [0, -0.84]], 'accent', 2, true, 'accent');
};

/** A water tap (नल) on a wall pipe, a drop falling. */
export const tap: Glyph = p => {
  p.line([[-1, -0.35], [0.25, -0.35], [0.45, -0.15], [0.45, 0.15]], 'ink', 3.5);
  p.line([[-1, -0.05], [0.12, -0.05], [0.18, 0.15]], 'ink', 3.5);
  p.line([[-0.2, -0.35], [-0.2, -0.65]], 'ink', 3);
  p.line([[-0.45, -0.65], [0.05, -0.65]], 'ink', 3);
  p.line([[0.32, 0.45], [0.25, 0.6], [0.32, 0.68], [0.39, 0.6], [0.32, 0.45]], 'primary', 2, true);
};

/** A bowl of dal (दाल): a round bowl with a wavy top. */
export const dalBowl: Glyph = p => {
  p.line([...arc([0, -0.1], 0.8, 0, 180, 12, 0.7)], 'ink', 3);
  p.line([[-0.8, -0.1], [0.8, -0.1]], 'ink', 3);
  p.line([[-0.6, -0.25], [-0.3, -0.35], [0, -0.25], [0.3, -0.35], [0.6, -0.25]], 'accent', 2.5);
  p.line([[-0.3, 0.6], [0.3, 0.6]], 'ink', 3);
};

/** A bus (बस) seen from the side, wheels on y = 1. */
export const bus: Glyph = p => {
  p.line([[-1, -0.55], [0.9, -0.55], [1, -0.3], [1, 0.75], [-1, 0.75]], 'ink', 3, true);
  [-0.85, -0.45, -0.05, 0.35].forEach(x => p.line([[x, -0.4], [x + 0.3, -0.4], [x + 0.3, -0.02], [x, -0.02]], 'ink', 1.8, true));
  p.line([[0.72, -0.4], [0.9, -0.4], [0.9, 0.55], [0.72, 0.55]], 'ink', 1.8, true);
  p.ring([-0.55, 0.8], 0.2, 'ink', 3, true);
  p.ring([0.55, 0.8], 0.2, 'ink', 3, true);
};

/** A plate (थाली) with two rotis. */
export const plate: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 20, 0.45), 'ink', 3, true);
  p.line(arc([-0.25, -0.05], 0.4, 0, 360, 14, 0.2), 'accent', 2.5, true);
  p.line(arc([0.3, 0.05], 0.35, 0, 360, 14, 0.18), 'primary', 2.5, true);
};

/** A silver anklet (पायल): a chain loop with tiny bells (घुँघरू) hanging from it. */
export const anklet: Glyph = p => {
  p.line(arc([0, -0.15], 0.85, 0, 360, 24, 0.45), 'ink', 3, true);
  arc([0, -0.15], 0.85, 20, 160, 6, 0.45).forEach(([x, y]) => {
    p.line([[x, y], [x, y + 0.18]], 'ink', 1.5);
    p.ring([x, y + 0.3], 0.12, 'accent', 2.5);
  });
};

/** A small box (डिब्बी) with its lid. `open` lifts the lid. */
const box = (open: boolean): Glyph => p => {
  p.line([[-0.7, -0.1], [0.7, -0.1], [0.7, 0.8], [-0.7, 0.8]], 'ink', 3, true);
  if (open) {
    p.line([[-0.75, -0.25], [-0.55, -0.95], [0.85, -0.95], [0.65, -0.25]], 'ink', 3, true);
  } else {
    p.line([[-0.8, -0.35], [0.8, -0.35], [0.8, -0.1], [-0.8, -0.1]], 'ink', 3, true);
    p.line([[0, -0.35], [0, 0.8]], 'accent', 2.5);
    p.line([[-0.2, -0.55], [0, -0.35], [0.2, -0.55]], 'accent', 2.5);
  }
};
export const smallBox = box(false);
export const openBox = box(true);

/** A letter in an envelope (चिट्ठी), as a postman carries. */
export const envelope: Glyph = p => {
  p.line([[-0.9, -0.55], [0.9, -0.55], [0.9, 0.55], [-0.9, 0.55]], 'ink', 3, true);
  p.line([[-0.9, -0.55], [0, 0.1], [0.9, -0.55]], 'ink', 2.5);
  p.line([[0.45, -0.4], [0.75, -0.4], [0.75, -0.15], [0.45, -0.15]], 'accent', 2, true);
};

/** An open eye (आँख) seen from the front, with lashes. */
export const eyeFront: Glyph = p => {
  p.line([...arc([0, 0.375], 1.1, 210, 330, 10, 0.75), ...arc([0, -0.375], 1.1, 30, 150, 10, 0.75)], 'ink', 3, true);
  p.ring([0, 0], 0.3, 'ink', 2.5);
  p.ring([0, 0], 0.13, 'ink', 2, true);
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(x => {
    const lid = 0.375 - 0.75 * Math.sqrt(1 - (x / 1.1) ** 2);
    p.line([[x, lid - 0.04], [x * 1.2, lid - 0.3]], 'ink', 2);
  });
};

/** Bamboo (बाँस): two jointed stalks with a few leaves, standing. */
export const bamboo: Glyph = p => {
  [-0.25, 0.25].forEach((x, k) => {
    const top = k === 0 ? -1 : -0.75;
    p.line([[x - 0.1, 1], [x - 0.1, top], [x + 0.1, top], [x + 0.1, 1]], 'primary', 3, true);
    for (let y = top + 0.35; y < 1; y += 0.4) p.line([[x - 0.14, y], [x + 0.14, y]], 'primary', 3);
  });
  p.line([[-0.15, -0.5], [-0.65, -0.7], [-0.25, -0.42]], 'primary', 2.5, true);
  p.line([[0.35, -0.2], [0.85, -0.35], [0.4, -0.08]], 'primary', 2.5, true);
};

/** Teeth (दाँत): a wide smile with a row of teeth on top and below. */
export const teeth: Glyph = p => {
  const top = arc([0, -0.9], 1.2, 55, 125, 12, 0.6);
  const bottom = arc([0, -0.6], 1.2, 55, 125, 12, 1);
  p.line([...top, ...bottom.reverse()], 'ink', 3, true);
  p.line(arc([0, -0.75], 1.2, 58, 122, 12, 0.8), 'ink', 2);
  [-0.45, -0.15, 0.15, 0.45].forEach(x => {
    p.line([[x, -0.2 + Math.abs(x) * 0.25], [x, 0.12 + Math.abs(x) * 0.1]], 'ink', 1.5);
    p.line([[x, 0.12 + Math.abs(x) * 0.1], [x, 0.5 - Math.abs(x) * 0.35]], 'ink', 1.5);
  });
};

/** A snake (साँप) moving along the ground, head raised, tongue out. */
export const snake: Glyph = p => {
  const body: Pt[] = Array.from({ length: 21 }, (_, i) => {
    const x = -1 + i * 0.08;
    return [x, 0.75 + 0.18 * Math.sin(i * 0.9)] as Pt;
  });
  p.line([...body, [0.7, 0.55], [0.75, 0.2], [0.72, -0.08]], 'primary', 4);
  p.line(arc([0.82, -0.18], 0.2, 0, 360, 12, 0.12), 'primary', 3, true);
  eye(p, [0.86, -0.21], 0.035);
  p.line([[0.96, -0.16], [1.06, -0.16], [1.12, -0.22]], 'accent', 1.5);
  p.line([[1.06, -0.16], [1.12, -0.1]], 'accent', 1.5);
};

/** Misri (मिसरी): lumps of crystal sugar in a small bowl. */
export const misri: Glyph = p => {
  p.line([...arc([0, 0.1], 0.9, 0, 180, 12, 0.7), [-0.9, 0.1]], 'ink', 3, true);
  [[-0.5, -0.1], [-0.05, -0.2], [0.4, -0.1], [-0.25, -0.45], [0.2, -0.5]].forEach(([x = 0, y = 0]) =>
    p.line([[x - 0.18, y], [x, y - 0.2], [x + 0.18, y], [x, y + 0.2]], 'accent', 2.5, true),
  );
};

/** Sugarcane (गन्ना): two jointed canes with long leaves at the top, standing. */
export const sugarcane: Glyph = p => {
  [-0.18, 0.18].forEach((x, k) => {
    const top = k === 0 ? -0.55 : -0.4;
    p.line([[x - 0.06, 1], [x - 0.06, top], [x + 0.06, top], [x + 0.06, 1]], 'primary', 2.5, true);
    for (let y = top + 0.3; y < 1; y += 0.3) p.line([[x - 0.09, y], [x + 0.09, y]], 'primary', 2.5);
    p.line([[x, top], [x - 0.45, top - 0.4], [x - 0.6, top - 0.2]], 'primary', 2.5);
    p.line([[x, top], [x + 0.4, top - 0.45], [x + 0.6, top - 0.3]], 'primary', 2.5);
    p.line([[x, top], [x + 0.05, top - 0.45]], 'primary', 2.5);
  });
};

/** A heap of sugar (शक्कर) on a small plate: a mound with grains. */
export const sugarHeap: Glyph = p => {
  p.line(arc([0, 0.55], 0.95, 0, 360, 20, 0.2), 'ink', 3, true);
  p.line([[-0.7, 0.5], [-0.35, 0], [0, -0.25], [0.35, 0], [0.7, 0.5]], 'ink', 3);
  [[-0.3, 0.3], [0, 0.1], [0.25, 0.32], [-0.05, 0.4], [0.4, 0.42], [-0.45, 0.45]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.04, 'accent', 2, true));
};

/** A glass of sharbat (शरबत) with a straw and a slice of lemon. */
export const sharbat: Glyph = p => {
  p.line([[-0.5, -0.6], [-0.38, 0.95], [0.38, 0.95], [0.5, -0.6]], 'ink', 3, true);
  p.line([[-0.46, -0.25], [0.46, -0.25]], 'accent', 2.5);
  p.line([[0.1, 0.6], [0.3, -0.95], [0.55, -1]], 'primary', 2.5);
  p.line(arc([-0.5, -0.6], 0.22, 180, 360, 8, 0.22), 'accent', 2.5, true);
};

/** A roti (रोटी): a flat round bread with a few brown spots. */
export const roti: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 22, 0.5), 'accent', 3, true);
  [[-0.4, -0.1], [0.2, 0.15], [0.45, -0.2], [-0.1, 0.25]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.07, 'ink', 1.5));
};

/** A market stall (बाज़ार की दुकान) with a striped awning, standing. */
export const stall: Glyph = p => {
  p.line([[-0.9, -0.5], [0.9, -0.5], [1, -0.25], [-1, -0.25]], 'accent', 3, true);
  [-0.5, 0, 0.5].forEach(x => p.line([[x, -0.5], [x + 0.05, -0.25]], 'accent', 2));
  p.line([[-0.85, -0.25], [-0.85, 1]], 'ink', 3);
  p.line([[0.85, -0.25], [0.85, 1]], 'ink', 3);
  p.line([[-0.85, 0.35], [0.85, 0.35], [0.85, 0.6], [-0.85, 0.6]], 'ink', 3, true);
  [-0.5, -0.15, 0.2, 0.55].forEach(x => p.line(arc([x, 0.35], 0.13, 180, 360, 6, 0.12), 'primary', 2));
};

/** A school gate (गेट): two posts and two barred leaves, standing. */
export const gate: Glyph = p => {
  p.line([[-1, 1], [-1, -0.9]], 'ink', 4);
  p.line([[1, 1], [1, -0.9]], 'ink', 4);
  p.ring([-1, -0.95], 0.08, 'ink', 3, true);
  p.ring([1, -0.95], 0.08, 'ink', 3, true);
  [[-0.95, -0.03], [0.03, 0.95]].forEach(([a = 0, c = 0]) => {
    p.line([[a, -0.55], [c, -0.55], [c, 0.95], [a, 0.95]], 'ink', 2.5, true);
    for (let x = a + 0.16; x < c - 0.05; x += 0.16) p.line([[x, -0.55], [x, 0.95]], 'ink', 1.5);
  });
};

/** A fig (अंजीर): a round fruit with a short stalk, cut open to show the seeds. */
export const fig: Glyph = p => {
  p.line([[0, -0.85], [0.25, -0.5], [0.7, 0], [0.6, 0.55], [0, 0.85], [-0.6, 0.55], [-0.7, 0], [-0.25, -0.5], [0, -0.85]], 'primary', 3, true);
  p.line([[0, -0.85], [0.1, -1]], 'primary', 2.5);
  p.line(arc([0, 0.25], 0.42, 0, 360, 14, 0.42), 'accent', 2, true);
  [[-0.15, 0.1], [0.15, 0.2], [0, 0.4], [-0.2, 0.42], [0.2, 0.45], [0, 0.1]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.04, 'accent', 1.5, true));
};

/** An egg (अंडा). */
export const egg: Glyph = p => {
  const pts = Array.from({ length: 25 }, (_, i) => {
    const a = (i / 24) * Math.PI * 2;
    const ry = Math.sin(a) < 0 ? 0.95 : 0.75;
    return [0.62 * Math.cos(a), 0.1 + ry * Math.sin(a)] as Pt;
  });
  p.line(pts, 'ink', 3, true);
};

/** A kulfi (कुल्फ़ी) on a stick: a cone of frozen milk. */
export const kulfi: Glyph = p => {
  p.line([[-0.35, -0.8], [0.35, -0.8], [0.12, 0.45], [-0.12, 0.45]], 'ink', 3, true);
  p.line(arc([0, -0.8], 0.35, 180, 360, 8, 0.15), 'ink', 3);
  p.line([[-0.2, -0.45], [0.2, -0.45]], 'accent', 2);
  p.line([[0, 0.45], [0, 1]], 'accent', 3);
};

/** A round fruit outline (for a tomato or an orange), centre (0, 0.1), with `top` drawn on it. */
const roundFruit = (r: number, top: (p: Pen) => void): Glyph => p => {
  p.line(arc([0, 0.1], r, 0, 360, 22, r * 0.9), 'ink', 3, true);
  top(p);
};

/** A tomato (टमाटर): a round fruit with a star of little leaves on top. */
export const tomato: Glyph = roundFruit(0.85, p => {
  p.line([[-0.35, -0.6], [0, -0.68], [0.35, -0.6]], 'primary', 2.5);
  p.line([[-0.2, -0.85], [0, -0.68], [0.2, -0.85]], 'primary', 2.5);
  p.line([[0, -0.68], [0, -0.95]], 'primary', 2.5);
});

/** An orange (नारंगी / संतरा): a round fruit with a leaf on its stalk and a dimpled skin. */
export const orangeFruit: Glyph = roundFruit(0.85, p => {
  p.line([[0, -0.66], [0.05, -0.85]], 'ink', 2.5);
  p.line([[0.05, -0.85], [0.45, -1], [0.3, -0.78], [0.05, -0.85]], 'primary', 2.5, true);
  [[-0.35, 0], [0.3, 0.3], [0, 0.5], [0.4, -0.2], [-0.3, 0.45]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.03, 'ink', 1.5, true));
});

/** Cherries (चेरी): two small round fruits on joined stalks. */
export const cherries: Glyph = p => {
  p.ring([-0.4, 0.5], 0.32, 'ink', 3);
  p.ring([0.4, 0.6], 0.32, 'ink', 3);
  p.line([[-0.4, 0.18], [0.05, -0.8], [0.4, 0.28]], 'primary', 2.5);
  p.line([[0.05, -0.8], [0.5, -0.95], [0.3, -0.7], [0.05, -0.8]], 'primary', 2.5, true);
};

/** A brinjal (बैंगन): a long curved fruit with a leafy cap; बैंगनी (purple) takes its name. */
export const brinjal: Glyph = p => {
  p.line([[-0.2, -0.55], [0.25, -0.55], [0.45, -0.1], [0.55, 0.4], [0.35, 0.85], [-0.05, 0.9], [-0.35, 0.6], [-0.35, 0], [-0.2, -0.55]], 'ink', 3, true);
  p.line([[-0.3, -0.5], [0, -0.7], [0.35, -0.5], [0.15, -0.38], [0, -0.55], [-0.15, -0.38], [-0.3, -0.5]], 'primary', 2.5, true);
  p.line([[0, -0.7], [0.1, -0.98]], 'primary', 3);
};

/** A rose (गुलाब): a spiral flower head on a stalk with a thorn and a leaf, standing. */
export const rose: Glyph = p => {
  const spiral: Pt[] = Array.from({ length: 20 }, (_, i) => {
    const a = i * 0.7;
    const r = 0.04 + i * 0.018;
    return [r * Math.cos(a), -0.55 + r * Math.sin(a)] as Pt;
  });
  p.line(spiral, 'accent', 2.5);
  p.line(arc([0, -0.55], 0.4, 0, 360, 16, 0.36), 'accent', 3, true);
  p.line([[0, -0.2], [0, 1]], 'primary', 3);
  p.line([[0, 0.3], [0.4, 0.1], [0.3, 0.35], [0, 0.3]], 'primary', 2.5, true);
  p.line([[0, 0.6], [-0.1, 0.55]], 'primary', 2);
};

/** A sunflower (सूरजमुखी): a big round centre with petals, on a tall stalk, standing. */
export const sunflower: Glyph = p => {
  const c: Pt = [0, -0.5];
  p.ring(c, 0.2, 'ink', 3);
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6;
    const tip: Pt = [c[0] + 0.48 * Math.cos(a), c[1] + 0.48 * Math.sin(a)];
    const l: Pt = [c[0] + 0.24 * Math.cos(a - 0.22), c[1] + 0.24 * Math.sin(a - 0.22)];
    const r: Pt = [c[0] + 0.24 * Math.cos(a + 0.22), c[1] + 0.24 * Math.sin(a + 0.22)];
    p.line([l, tip, r], 'accent', 2);
  }
  p.line([[0, -0.3], [0, 1]], 'primary', 3);
  p.line([[0, 0.4], [-0.45, 0.2], [-0.3, 0.45], [0, 0.4]], 'primary', 2.5, true);
};

/** A watermelon (तरबूज़) slice: a half-moon with a rind and seeds. */
export const watermelon: Glyph = p => {
  p.line([...arc([0, -0.2], 0.95, 0, 180, 16, 0.95), [-0.95, -0.2]], 'primary', 3, true);
  p.line(arc([0, -0.2], 0.78, 5, 175, 14, 0.78), 'ink', 2);
  [[-0.4, 0.05], [0, 0.2], [0.4, 0.05], [-0.2, 0.3], [0.2, 0.32]].forEach(([x = 0, y = 0]) => p.ring([x, y], 0.04, 'ink', 1.5, true));
};

/** A peacock feather (मोर का पंख): a long quill with barbs and an eye near the tip. */
export const peacockFeather: Glyph = p => {
  p.line([[0, 1], [0, -0.95]], 'ink', 2.5);
  for (let y = 0.8; y > -0.4; y -= 0.15) {
    p.line([[0, y], [-0.3, y - 0.12]], 'primary', 1.5);
    p.line([[0, y], [0.3, y - 0.12]], 'primary', 1.5);
  }
  p.line(arc([0, -0.62], 0.32, 0, 360, 16, 0.36), 'primary', 2.5, true);
  p.line(arc([0, -0.62], 0.18, 0, 360, 12, 0.2), 'accent', 2.5, true);
  p.ring([0, -0.62], 0.07, 'ink', 2, true);
};

/** A ripe mango (आम): a kidney-shaped fruit with a stalk and a leaf. */
export const mango: Glyph = p => {
  p.line([[-0.1, -0.7], [0.4, -0.55], [0.7, -0.1], [0.6, 0.45], [0.15, 0.8], [-0.4, 0.7], [-0.7, 0.3], [-0.55, -0.3], [-0.1, -0.7]], 'ink', 3, true);
  p.line([[-0.1, -0.7], [0, -0.9]], 'ink', 2.5);
  p.line([[0, -0.9], [0.5, -1], [0.35, -0.82], [0, -0.9]], 'primary', 2.5, true);
};

/** A pea pod (मटर), open, with round peas inside. */
export const peaPod: Glyph = p => {
  p.line([[-1, 0.1], [-0.5, -0.3], [0.5, -0.3], [1, 0.05], [0.5, 0.35], [-0.5, 0.35], [-1, 0.1]], 'primary', 3, true);
  [-0.55, -0.2, 0.15, 0.5].forEach(x => p.ring([x, 0.03], 0.15, 'primary', 2.5));
  p.line([[-1, 0.1], [-1.05, -0.15]], 'primary', 2.5);
};

/** A bunch of spinach (पालक): long leaves with veins, tied at the stalks. */
export const spinach: Glyph = p => {
  [-0.45, 0, 0.45].forEach((x, k) => {
    const top = k === 1 ? -0.95 : -0.7;
    p.line([[x * 0.3, 0.6], [x - 0.25, (top + 0.6) / 2], [x, top], [x + 0.25, (top + 0.6) / 2], [x * 0.3, 0.6]], 'primary', 2.5, true);
    p.line([[x * 0.3, 0.6], [x, top + 0.1]], 'primary', 1.5);
  });
  p.line([[-0.2, 0.6], [-0.15, 1], [0.15, 1], [0.2, 0.6]], 'ink', 2.5);
  p.line([[-0.2, 0.72], [0.2, 0.72]], 'accent', 2.5);
};

/** A cabbage (बंदगोभी): a round head of folded leaves. */
export const cabbage: Glyph = p => {
  p.ring([0, 0.05], 0.85, 'primary', 3);
  p.line(arc([0, 0.05], 0.55, 200, 340, 10, 0.55), 'primary', 2);
  p.line(arc([0, 0.05], 0.3, 160, 380, 12, 0.3), 'primary', 2);
  p.line([[0, 0.9], [0, 0.35]], 'primary', 1.5);
  p.line([[-0.6, 0.6], [-0.2, 0.25]], 'primary', 1.5);
  p.line([[0.6, 0.6], [0.2, 0.25]], 'primary', 1.5);
};

/** A mouse (चूहा): a small round body, big ear, long tail. */
export const mouse: Glyph = p => {
  p.line(arc([-0.1, 0.45], 0.55, 180, 360, 12, 0.4), 'ink', 3);
  p.line([[-0.65, 0.45], [0.45, 0.45], [0.75, 0.3], [0.45, 0.1]], 'ink', 3);
  p.ring([0.25, 0.05], 0.15, 'ink', 2.5);
  eye(p, [0.52, 0.25], 0.04);
  p.line([[-0.65, 0.45], [-0.85, 0.3], [-1, 0.45], [-0.9, 0.6]], 'ink', 2);
  p.line([[-0.3, 0.45], [-0.3, 0.6]], 'ink', 2);
  p.line([[0.2, 0.45], [0.2, 0.6]], 'ink', 2);
};

/** A pillow (तकिया): a soft rectangle with puffy corners. */
export const pillow: Glyph = p => {
  p.line([[-0.9, -0.45], [-0.5, -0.38], [0.5, -0.38], [0.9, -0.45], [0.82, 0], [0.9, 0.45], [0.5, 0.38], [-0.5, 0.38], [-0.9, 0.45], [-0.82, 0], [-0.9, -0.45]], 'ink', 3, true);
};

/** A bicycle (साइकिल): two wheels, a frame, a seat and handlebars. */
export const bicycle: Glyph = p => {
  p.ring([-0.6, 0.45], 0.4, 'ink', 2.5);
  p.ring([0.6, 0.45], 0.4, 'ink', 2.5);
  p.line([[-0.6, 0.45], [-0.15, -0.15], [0.45, -0.15], [0.6, 0.45]], 'ink', 2.5);
  p.line([[-0.6, 0.45], [0.05, 0.45], [-0.15, -0.15]], 'ink', 2.5);
  p.line([[0.05, 0.45], [0.45, -0.15]], 'ink', 2.5);
  p.line([[-0.25, -0.3], [-0.05, -0.3]], 'ink', 3);
  p.line([[0.45, -0.15], [0.4, -0.45], [0.6, -0.5]], 'ink', 2.5);
};

/** A small train (रेल): an engine with a chimney and one carriage, wheels on y = 0.8. */
export const train: Glyph = p => {
  p.line([[-1, -0.3], [-0.1, -0.3], [-0.1, 0.6], [-1, 0.6]], 'ink', 3, true);
  p.line([[-0.85, -0.15], [-0.55, -0.15], [-0.55, 0.15], [-0.85, 0.15]], 'ink', 2, true);
  p.line([[0, 0], [0.6, 0], [0.6, -0.55], [0.9, -0.55], [0.9, 0.6], [0, 0.6]], 'ink', 3, true);
  p.line([[0.15, 0], [0.15, -0.35], [0.3, -0.35], [0.3, 0]], 'ink', 2.5);
  [-0.8, -0.3, 0.2, 0.7].forEach(x => p.ring([x, 0.72], 0.13, 'ink', 2.5));
  p.line([[-0.1, 0.4], [0, 0.4]], 'ink', 2);
};
