/**
 * Things the shared kit (`lineart/gen/figures.ts`) does not draw, for the Class 5 Hindi (Veena) lessons and games,
 * chapters 7 to 12. Each is a `Glyph` in the -1..1 box (y down); draw it with `glyph(d, gulliDanda, { at, size })`.
 * Glyphs marked "stands" put y = 1 on the ground: pass `standing: true`. A few are copies of Class 3 and 4 Veena
 * glyphs (same drawing, own file), so this unit never imports another unit's helpers.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** Points along a wave from `a` to `b` (amplitude `amp`, `turns` full waves), for water, smoke and vines. */
export function wave(a: Pt, b: Pt, amp: number, turns: number, n = 24): Pt[] {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const [nx, ny] = [-dy / len, dx / len];
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const s = amp * Math.sin(t * turns * 2 * Math.PI);
    return [a[0] + dx * t + nx * s, a[1] + dy * t + ny * s] as Pt;
  });
}

/** An ellipse centred on `c`, radii `rx`, `ry`, turned by `deg` degrees. */
export function ellipse(c: Pt, rx: number, ry: number, deg = 0, n = 20): Pt[] {
  const t = (deg * Math.PI) / 180;
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * 2 * Math.PI;
    const x = rx * Math.cos(a);
    const y = ry * Math.sin(a);
    return [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)] as Pt;
  });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 7: मेरा बचपन.

/** A गुल्ली (a short stick sharpened at both ends) and a डंडा (a long stick) lying side by side. */
export const gulliDanda: Glyph = p => {
  p.line([[-0.95, -0.35], [0.95, -0.55], [0.97, -0.43], [-0.93, -0.23]], 'ink', 3, true, 'tint');
  p.line([[-0.45, 0.45], [-0.25, 0.32], [0.25, 0.32], [0.45, 0.45], [0.25, 0.58], [-0.25, 0.58]], 'accent', 3, true, 'tint');
};

/** A गुल्ली alone: a short stick, pointed at both ends. */
export const gulli: Glyph = p => {
  p.line([[-0.9, 0], [-0.5, -0.28], [0.5, -0.28], [0.9, 0], [0.5, 0.28], [-0.5, 0.28]], 'accent', 3, true, 'tint');
};

/** A थापी: a wooden bat with a flat, wide end, used to beat clothes clean (handle up). */
export const thapi: Glyph = p => {
  p.line([[-0.12, -1], [0.12, -1], [0.12, -0.35], [-0.12, -0.35]], 'ink', 3, true);
  p.line([[-0.12, -0.35], [-0.4, -0.15], [-0.4, 0.95], [0.4, 0.95], [0.4, -0.15], [0.12, -0.35]], 'ink', 3, true, 'tint');
  p.line([[0, -0.1], [0, 0.8]], 'grid', 1.5);
};

/** A कौड़ी: a small sea shell, an oval with a toothed slit down the middle. */
export const kauri: Glyph = p => {
  p.line(ellipse([0, 0], 0.55, 0.85), 'ink', 3, true, 'tint');
  p.line(wave([0, -0.65], [0, 0.65], 0.06, 4, 24), 'ink', 2);
  [-0.45, -0.2, 0.05, 0.3].forEach(y => {
    p.line([[-0.12, y], [-0.22, y + 0.06]], 'ink', 1.5);
    p.line([[0.12, y + 0.1], [0.22, y + 0.16]], 'ink', 1.5);
  });
};

/** A bowl of चबेना: roasted grains heaped in a bowl. */
export const chabenaBowl: Glyph = p => {
  p.line([[-0.95, 0], ...arc([0, 0], 0.95, 180, 0, 14, 0.75).reverse(), [0.95, 0]], 'ink', 3, true, 'tint');
  p.line([[-0.95, 0], [0.95, 0]], 'ink', 3);
  ([[-0.6, -0.1], [-0.3, -0.12], [0, -0.13], [0.3, -0.12], [0.6, -0.1], [-0.45, -0.3], [-0.15, -0.33], [0.15, -0.33], [0.45, -0.3], [-0.3, -0.5], [0, -0.52], [0.3, -0.5], [0, -0.7]] as Pt[]).forEach(c =>
    p.line(ellipse(c, 0.11, 0.08, 0, 8), 'accent', 2, true, 'accent'),
  );
};

/** A mud house (कच्चा घर) with a crack in its wall and a thatched roof (stands). */
export const mudHouse: Glyph = p => {
  p.line([[-0.8, 1], [-0.8, -0.1], [0.8, -0.1], [0.8, 1]], 'ink', 3);
  p.line([[-1, -0.05], [0, -0.85], [1, -0.05]], 'accent', 3, true, 'tint');
  [-0.6, -0.3, 0.3, 0.6].forEach(x => p.line([[x, -0.05 - (0.8 - Math.abs(x)) * 0.8], [x * 1.15, -0.05]], 'accent', 1.5));
  p.line([[-0.2, 1], [-0.2, 0.4], [0.2, 0.4], [0.2, 1]], 'ink', 2.5);
  p.line([[0.45, 0.05], [0.55, 0.3], [0.48, 0.45], [0.6, 0.7]], 'ink', 2);
};

/** A bed of straw (पयाल का बिछौना) on the ground: a low heap of loose lines (stands). */
export const strawBed: Glyph = p => {
  p.line([[-1, 1], [-0.85, 0.55], [0.85, 0.55], [1, 1]], 'accent', 2.5, true, 'tint');
  for (let i = 0; i < 9; i++) {
    const x = -0.8 + i * 0.2;
    p.line([[x, 0.95], [x + 0.18, 0.6]], 'accent', 1.5);
  }
};

/** A mango (आम). Copied from the Class 3 Veena glyphs. */
export const mango: Glyph = p => {
  p.line(ellipse([0, 0.08], 0.52, 0.74, -25, 24), 'accent', 3, true, 'accent');
  p.line([[-0.05, -0.66], [0, -0.95]], 'ink', 2.5);
  p.line([[0, -0.9], [0.4, -1], [0.7, -0.85], [0.35, -0.78], [0, -0.9]], 'primary', 2, true, 'primary');
};

/** A लट्टू: a spinning top with its string. */
export const top: Glyph = p => {
  p.line([[-0.6, -0.35], [0.6, -0.35], [0.45, 0.15], [0, 0.85], [-0.45, 0.15]], 'ink', 3, true, 'tint');
  p.line([[0, 0.85], [0, 1]], 'ink', 3);
  p.line([[-0.1, -0.35], [-0.1, -0.6], [0.1, -0.6], [0.1, -0.35]], 'ink', 2.5);
  [-0.15, 0.05].forEach(y => p.line([[-0.5, y], [0.5, y]], 'accent', 1.5));
};

/** The squares of इकड़ी-दुकड़ी (hopscotch) chalked on the ground, seen from above. */
export const hopscotch: Glyph = p => {
  const s = 0.32;
  const box = (x: number, y: number): void => p.line([[x - s / 2, y - s / 2], [x + s / 2, y - s / 2], [x + s / 2, y + s / 2], [x - s / 2, y + s / 2]], 'ink', 2.5, true);
  box(0, 0.8);
  box(0, 0.48);
  box(-s / 2, 0.16);
  box(s / 2, 0.16);
  box(0, -0.16);
  box(-s / 2, -0.48);
  box(s / 2, -0.48);
  p.line(arc([0, -0.64], s, 180, 360, 10, 0.3), 'ink', 2.5);
  p.ring([s / 2, 0.16], 0.07, 'accent', 2, true);
};

/** A बैसाखी (crutch): a long pole with a pad on top and a hand grip. */
export const crutch: Glyph = p => {
  p.line([[-0.35, -0.9], [0.35, -0.9]], 'ink', 4);
  p.line([[-0.3, -0.9], [-0.05, 0.4]], 'ink', 3);
  p.line([[0.3, -0.9], [0.05, 0.4]], 'ink', 3);
  p.line([[-0.2, -0.2], [0.2, -0.2]], 'ink', 3);
  p.line([[0, 0.4], [0, 1]], 'ink', 3);
};

/** A cricket bat and ball. Copied from the Class 3 Veena glyphs. */
export const batBall: Glyph = p => {
  p.line([[-0.6, -0.9], [-0.45, -0.4]], 'ink', 4);
  p.line([[-0.55, -0.4], [-0.3, -0.45], [0.05, 0.85], [-0.2, 0.9]], 'ink', 3, true, 'tint');
  p.ring([0.55, 0.6], 0.2, 'accent', 3, true);
};

/** A coin (सिक्का): a gold disc with a rim. Copied from the Class 4 Veena glyphs. */
export const coin: Glyph = p => {
  p.ring([0, 0], 0.9, 'accent', 3, false);
  p.ring([0, 0], 0.55, 'accent', 2, true);
};

/** A first-aid box (प्राथमिक चिकित्सा पेटी): a box with a handle and a plus sign. */
export const firstAidBox: Glyph = p => {
  p.line([[-0.9, -0.4], [0.9, -0.4], [0.9, 0.8], [-0.9, 0.8]], 'ink', 3, true, 'tint');
  p.line([[-0.3, -0.4], [-0.3, -0.7], [0.3, -0.7], [0.3, -0.4]], 'ink', 3);
  p.line([[-0.12, -0.1], [0.12, -0.1], [0.12, 0.08], [0.3, 0.08], [0.3, 0.32], [0.12, 0.32], [0.12, 0.5], [-0.12, 0.5], [-0.12, 0.32], [-0.3, 0.32], [-0.3, 0.08], [-0.12, 0.08]], 'accent', 2.5, true, 'accent');
};

/** A roll of bandage (पट्टी) with its loose end. */
export const bandage: Glyph = p => {
  p.line(ellipse([-0.3, 0], 0.3, 0.6), 'ink', 3, true, 'tint');
  p.line(ellipse([-0.3, 0], 0.1, 0.22), 'ink', 2);
  p.line([[-0.3, -0.6], [0.4, -0.6], [0.9, -0.2], [0.9, 0.45], [0.3, 0.6], [-0.3, 0.6]], 'ink', 2.5);
};

/** A ball of cotton wool (रुई): a soft lumpy cloud shape. */
export const cotton: Glyph = p => {
  p.line([...arc([-0.4, 0.15], 0.4, 90, 270, 8), ...arc([0, -0.2], 0.45, 200, 340, 8), ...arc([0.45, 0.15], 0.4, 270, 450, 8)], 'ink', 3, true, 'tint');
};

/** A small bottle of medicine (दवा) with a label. */
export const medicine: Glyph = p => {
  p.line([[-0.45, -0.3], [0.45, -0.3], [0.45, 0.95], [-0.45, 0.95]], 'ink', 3, true, 'tint');
  p.line([[-0.2, -0.3], [-0.2, -0.6], [0.2, -0.6], [0.2, -0.3]], 'ink', 3);
  p.line([[-0.25, -0.6], [-0.25, -0.85], [0.25, -0.85], [0.25, -0.6]], 'accent', 3, true, 'accent');
  p.line([[-0.45, 0.15], [0.45, 0.15], [0.45, 0.55], [-0.45, 0.55]], 'grid', 2, true);
};

/** A medal (पदक): a disc hanging from a ribbon. */
export const medal: Glyph = p => {
  p.line([[-0.45, -1], [0, -0.1], [0.45, -1]], 'primary', 4);
  p.ring([0, 0.35], 0.5, 'accent', 3, true);
  p.ring([0, 0.35], 0.3, 'ink', 2);
};

/** A swimmer seen from the side: head, one arm stretched over the water, waves. */
export const swimmer: Glyph = p => {
  p.line(wave([-1, 0.3], [1, 0.3], 0.06, 4, 30), 'primary', 2.5);
  p.line(wave([-1, 0.6], [1, 0.6], 0.06, 4, 30), 'primary', 2);
  p.ring([0.45, 0.05], 0.18, 'ink', 3);
  p.line([[0.3, 0.2], [-0.7, 0.25]], 'ink', 4);
  p.line([[0.25, 0.15], [0.1, -0.35], [0.7, -0.4]], 'ink', 3);
  p.line([[-0.7, 0.25], [-0.95, 0.15]], 'ink', 3);
};

/** A stage (मंच) with curtains pulled to both sides (stands). */
export const stage: Glyph = p => {
  p.line([[-1, 1], [-1, 0.6], [1, 0.6], [1, 1]], 'ink', 3, true, 'tint');
  p.line([[-1, -1], [1, -1]], 'ink', 3);
  p.line([[-1, -1], [-0.55, -1], [-0.7, -0.3], [-0.95, 0.6], [-1, 0.6]], 'accent', 2.5, true, 'tint');
  p.line([[1, -1], [0.55, -1], [0.7, -0.3], [0.95, 0.6], [1, 0.6]], 'accent', 2.5, true, 'tint');
};

/** A crown (मुकुट) for a king in a play. */
export const crown: Glyph = p => {
  p.line([[-0.8, 0.5], [-0.8, -0.4], [-0.4, 0.05], [0, -0.6], [0.4, 0.05], [0.8, -0.4], [0.8, 0.5]], 'accent', 3, true, 'tint');
  [-0.8, 0, 0.8].forEach((x, i) => p.ring([x, [-0.4, -0.6, -0.4][i] ?? 0], 0.09, 'accent', 2, true));
};

/** A bow (धनुष) with its string and an arrow. */
export const bowArrow: Glyph = p => {
  p.line(arc([-0.6, 0], 0.9, -70, 70, 14), 'ink', 3);
  p.line([[-0.29, -0.85], [-0.29, 0.85]], 'ink', 1.5);
  p.line([[-0.29, 0], [0.95, 0]], 'accent', 2.5);
  p.line([[0.75, -0.12], [0.95, 0], [0.75, 0.12]], 'accent', 2.5);
};

/** A puppet (कठपुतली) hanging by strings from a wooden bar. */
export const puppet: Glyph = p => {
  p.line([[-0.6, -0.95], [0.6, -0.95]], 'ink', 4);
  [[-0.5, -0.95, -0.35, 0.05], [0, -0.95, 0, -0.45], [0.5, -0.95, 0.35, 0.05]].forEach(([a, b2, c, e]) =>
    p.line([[a ?? 0, b2 ?? 0], [c ?? 0, e ?? 0]], 'grid', 1.5),
  );
  p.ring([0, -0.3], 0.15, 'ink', 3);
  p.line([[-0.25, 0.65], [0, -0.15], [0.25, 0.65]], 'accent', 3, true, 'tint');
  p.line([[-0.35, 0.05], [0, -0.05], [0.35, 0.05]], 'ink', 2.5);
  p.line([[-0.1, 0.65], [-0.15, 0.95]], 'ink', 2.5);
  p.line([[0.1, 0.65], [0.15, 0.95]], 'ink', 2.5);
};

/** A कड़ाही (a deep round pan with two handles) over a small fire. */
export const kadhai: Glyph = p => {
  p.line([[-0.8, -0.2], ...arc([0, -0.2], 0.8, 180, 0, 12, 0.55).reverse(), [0.8, -0.2]], 'ink', 3, true, 'tint');
  p.line(arc([-0.88, -0.2], 0.12, 90, 270, 6), 'ink', 2.5);
  p.line(arc([0.88, -0.2], 0.12, -90, 90, 6), 'ink', 2.5);
  p.line([[-0.4, 0.95], [-0.25, 0.55], [-0.1, 0.8], [0, 0.45], [0.12, 0.8], [0.25, 0.55], [0.4, 0.95]], 'accent', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 8: काजीरंगा राष्ट्रीय उद्यान की यात्रा.

/** The one-horned rhino (एक सींग वाला गैंडा): a heavy body with folds of thick skin, one horn on the nose (stands, faces right). */
export const rhino: Glyph = p => {
  p.line([[-0.9, 0.55], [-0.95, 0.05], [-0.7, -0.35], [0.05, -0.45], [0.5, -0.3], [0.62, -0.05], [0.95, 0.15], [0.98, 0.35], [0.7, 0.42], [0.5, 0.5], [0.45, 0.6], [-0.9, 0.6]], 'ink', 3, true, 'tint');
  p.line([[0.86, 0.12], [0.92, -0.18], [0.78, 0.08]], 'ink', 3, true, 'ink');
  p.line([[0.5, -0.3], [0.45, -0.5], [0.58, -0.36]], 'ink', 2.5);
  p.ring([0.66, 0.05], 0.035, 'ink', 2, true);
  [-0.45, 0.05, 0.4].forEach(x => p.line([[x, -0.4], [x - 0.08, 0.05], [x, 0.55]], 'grid', 2));
  [-0.75, -0.45, 0.1, 0.35].forEach(x => p.line([[x, 0.6], [x, 1]], 'ink', 5));
  p.line([[-0.93, 0], [-1, 0.25]], 'ink', 2);
};

/** A deer (हिरण) with branching antlers (stands, faces right). */
export const deer: Glyph = p => {
  p.line([[-0.6, 0.15], [-0.55, -0.1], [0.3, -0.12], [0.4, 0.15], [-0.6, 0.2]], 'ink', 3, true, 'tint');
  p.line([[0.3, -0.1], [0.5, -0.5], [0.72, -0.45], [0.75, -0.35], [0.5, -0.3]], 'ink', 3, true, 'tint');
  p.line([[0.55, -0.5], [0.45, -0.85], [0.35, -0.95]], 'accent', 2.5);
  p.line([[0.47, -0.78], [0.62, -0.95]], 'accent', 2.5);
  p.line([[0.6, -0.48], [0.7, -0.78], [0.82, -0.88]], 'accent', 2.5);
  [-0.5, -0.35, 0.2, 0.32].forEach(x => p.line([[x, 0.15], [x + 0.02, 1]], 'ink', 2.5));
  p.line([[-0.6, -0.05], [-0.72, -0.15]], 'ink', 2);
};

/** A wild buffalo (जंगली भैंस): a heavy body and wide curved horns. Based on the Class 3 Veena buffalo (stands). */
export const buffalo: Glyph = p => {
  p.line([[-0.85, -0.3], [0.55, -0.3], [0.6, 0.35], [-0.85, 0.35]], 'ink', 3, true);
  [-0.7, -0.45, 0.25, 0.45].forEach(x => p.line([[x, 0.35], [x, 1]], 'ink', 3));
  p.line([[0.55, -0.25], [0.95, -0.1], [0.95, 0.2], [0.6, 0.15]], 'ink', 3, true);
  p.line(arc([0.75, -0.3], 0.3, 180, 360, 10), 'ink', 2.5);
  p.line([[-0.85, -0.2], [-1, 0.3]], 'ink', 2);
};

/** A wild boar (जंगली सूअर): a bristly back, a long snout and a small tusk (stands, faces right). */
export const boar: Glyph = p => {
  p.line([[-0.85, 0.5], [-0.9, 0.1], [-0.6, -0.3], [-0.3, -0.38], [-0.1, -0.3], [0.2, -0.35], [0.5, -0.2], [0.75, 0.05], [0.98, 0.15], [0.98, 0.3], [0.6, 0.35], [0.4, 0.5]], 'ink', 3, true, 'tint');
  p.line([[0.8, 0.3], [0.88, 0.12]], 'ink', 2.5);
  p.ring([0.6, 0.05], 0.035, 'ink', 2, true);
  p.line([[0.45, -0.2], [0.42, -0.42], [0.55, -0.25]], 'ink', 2.5);
  [-0.7, -0.45, 0.15, 0.35].forEach(x => p.line([[x, 0.45], [x, 1]], 'ink', 3.5));
  p.line(wave([-0.6, -0.33], [0.2, -0.38], 0.04, 4, 16), 'ink', 1.5);
};

/** A tiger (बाघ): a long cat body with stripes and a curling tail (stands, faces right). */
export const tiger: Glyph = p => {
  p.line([[-0.75, 0.3], [-0.7, -0.15], [0.35, -0.2], [0.5, 0.25], [-0.75, 0.32]], 'accent', 3, true, 'tint');
  p.ring([0.65, -0.25], 0.25, 'accent', 3);
  p.line([[0.5, -0.45], [0.52, -0.58], [0.62, -0.48]], 'accent', 2.5);
  p.line([[0.72, -0.48], [0.82, -0.58], [0.84, -0.44]], 'accent', 2.5);
  p.ring([0.72, -0.28], 0.03, 'ink', 2, true);
  [-0.45, -0.2, 0.05, 0.3].forEach(x => p.line([[x, -0.17], [x + 0.06, 0.05]], 'ink', 2.5));
  [-0.6, -0.4, 0.25, 0.42].forEach(x => p.line([[x, 0.3], [x, 1]], 'accent', 3));
  p.line([[-0.73, -0.05], [-0.95, -0.2], [-0.95, -0.5]], 'accent', 2.5);
};

/** A pelican (पेलिकन, a water bird): a big body and a long bill with a pouch below it (stands, faces right). */
export const pelican: Glyph = p => {
  p.line(ellipse([-0.2, 0.25], 0.55, 0.35), 'ink', 3, true, 'tint');
  p.line([[0.2, 0.05], [0.3, -0.45]], 'ink', 3);
  p.ring([0.35, -0.55], 0.14, 'ink', 3);
  p.line([[0.48, -0.55], [1, -0.4], [0.5, -0.45]], 'accent', 2.5);
  p.line([[0.5, -0.45], [0.75, -0.2], [0.98, -0.38]], 'accent', 2.5, false);
  p.ring([0.38, -0.58], 0.025, 'ink', 2, true);
  p.line([[-0.2, 0.6], [-0.2, 1]], 'ink', 2.5);
  p.line([[0, 0.58], [0, 1]], 'ink', 2.5);
};

/** A tall wading bird: very long legs and neck, a long thin bill. `mark` adds a red cap as on the सारस crane. */
function tallBird(mark: boolean): Glyph {
  return p => {
    p.line(ellipse([-0.15, -0.05], 0.4, 0.2, -10), 'ink', 3, true, 'tint');
    p.line([[0.2, -0.12], [0.3, -0.75]], 'ink', 2.5);
    p.ring([0.33, -0.82], 0.09, 'ink', 2.5, false);
    p.line([[0.42, -0.82], [0.85, -0.74]], 'ink', 2.5);
    if (mark) {
      p.ring([0.33, -0.86], 0.06, 'accent', 2, true);
    }
    p.line([[-0.2, 0.14], [-0.25, 1]], 'ink', 2);
    p.line([[-0.05, 0.14], [0.05, 1]], 'ink', 2);
    p.line([[-0.5, -0.05], [-0.8, 0.1]], 'ink', 2);
  };
}
/** A सारस (sarus crane), with its red cap (stands, faces right). */
export const sarus: Glyph = tallBird(true);
/** A बगुला (egret or heron), all white (stands, faces right). */
export const egret: Glyph = tallBird(false);

/** An otter (ऊदबिलाव) swimming: a long body with a round head and a thick tail, over water lines. */
export const otter: Glyph = p => {
  p.line([[-0.9, 0.2], [-0.5, 0.0], [0.3, -0.05], [0.55, 0.05], [0.3, 0.25], [-0.5, 0.25]], 'ink', 3, true, 'tint');
  p.ring([0.65, -0.1], 0.18, 'ink', 3);
  p.ring([0.72, -0.14], 0.03, 'ink', 2, true);
  p.line([[0.8, -0.05], [0.95, -0.02]], 'ink', 1.5);
  p.line(wave([-1, 0.32], [1, 0.32], 0.05, 4, 30), 'primary', 2.5);
  p.line(wave([-1, 0.55], [1, 0.55], 0.05, 4, 30), 'primary', 2);
};

/** A jeep (जीप): an open car with a windscreen and two big wheels (stands, faces right). */
export const jeep: Glyph = p => {
  p.line([[-0.95, 0.6], [-0.95, 0.05], [0.25, 0.05], [0.45, -0.35], [0.5, 0.05], [0.95, 0.15], [0.95, 0.6]], 'ink', 3, true, 'tint');
  p.line([[-0.95, -0.35], [-0.95, 0.05]], 'ink', 2.5);
  p.line([[-0.95, -0.35], [0.1, -0.35], [0.1, 0.05]], 'ink', 2.5);
  p.ring([-0.55, 0.7], 0.28, 'ink', 3);
  p.ring([0.55, 0.7], 0.28, 'ink', 3);
  p.ring([-0.55, 0.7], 0.08, 'ink', 2, true);
  p.ring([0.55, 0.7], 0.08, 'ink', 2, true);
};

/** A beehive (मधुमक्खियों का छत्ता) hanging from a branch, with a few bees. */
export const beehive: Glyph = p => {
  p.line([[-0.9, -0.85], [0.9, -0.85]], 'ink', 3);
  p.line(ellipse([0, 0.05], 0.5, 0.8), 'accent', 3, true, 'tint');
  [-0.35, -0.05, 0.25, 0.55].forEach(y => p.line([[-Math.sqrt(Math.max(0, 1 - ((y - 0.05) / 0.8) ** 2)) * 0.5, y], [Math.sqrt(Math.max(0, 1 - ((y - 0.05) / 0.8) ** 2)) * 0.5, y]], 'accent', 2));
  p.ring([0, 0.6], 0.08, 'ink', 2, true);
  ([[0.7, -0.3], [0.8, 0.3], [-0.75, 0.1]] as Pt[]).forEach(([x, y]) => {
    p.ring([x, y], 0.07, 'ink', 2, true);
    p.line([[x - 0.06, y - 0.06], [x - 0.12, y - 0.16]], 'ink', 1.5);
    p.line([[x + 0.06, y - 0.06], [x + 0.12, y - 0.16]], 'ink', 1.5);
  });
};

/** A bunch of keys (चाबियों का गुच्छा) on a ring. */
export const keyBunch: Glyph = p => {
  p.ring([0, -0.6], 0.25, 'ink', 3);
  [-30, 0, 30].forEach(deg => {
    const a = (deg * Math.PI) / 180;
    const head: Pt = [Math.sin(a) * 0.25, -0.38];
    const end: Pt = [Math.sin(a) * 0.95, 0.75];
    p.ring([head[0] + Math.sin(a) * 0.15, head[1] + 0.15], 0.13, 'accent', 2.5);
    p.line([[head[0] + Math.sin(a) * 0.25, head[1] + 0.28], end], 'accent', 3);
    p.line([end, [end[0] + 0.12, end[1] - 0.05]], 'accent', 2.5);
    p.line([[end[0] - Math.sin(a) * 0.15, end[1] - 0.15], [end[0] - Math.sin(a) * 0.15 + 0.12, end[1] - 0.2]], 'accent', 2.5);
  });
};

/** A bundle of logs (लकड़ियों का गट्ठर), tied with a rope (stands). */
export const logBundle: Glyph = p => {
  ([[-0.5, 0.8], [0, 0.8], [0.5, 0.8], [-0.25, 0.4], [0.25, 0.4], [0, 0]] as Pt[]).forEach(c => {
    p.ring(c, 0.22, 'ink', 3, false);
    p.ring(c, 0.08, 'grid', 1.5);
  });
  p.line([[-0.75, 0.55], [-0.2, -0.2], [0.2, -0.2], [0.75, 0.55]], 'accent', 2.5);
};

/** A bunch of grapes (अंगूर का गुच्छा). */
export const grapes: Glyph = p => {
  p.line([[0, -0.95], [0.05, -0.65]], 'ink', 2.5);
  p.line([[0.05, -0.85], [0.45, -0.95], [0.6, -0.75], [0.25, -0.72]], 'primary', 2, true, 'primary');
  ([[-0.35, -0.45], [0, -0.45], [0.35, -0.45], [-0.18, -0.12], [0.18, -0.12], [-0.35, 0.2], [0, 0.2], [0.35, 0.2], [-0.18, 0.52], [0.18, 0.52], [0, 0.82]] as Pt[]).forEach(c => p.ring(c, 0.17, 'primary', 2.5, false));
};

/** A फुमदी: a floating mat of thick grass on a lake, with a fisherman's hut on it. */
export const phumdi: Glyph = p => {
  p.line(wave([-1, 0.55], [1, 0.55], 0.05, 5, 36), 'primary', 2.5);
  p.line(wave([-1, 0.85], [1, 0.85], 0.05, 5, 36), 'primary', 2);
  p.line([[-0.8, 0.45], [-0.6, 0.25], [0.6, 0.25], [0.8, 0.45], [-0.8, 0.45]], 'primary', 3, true, 'tint');
  for (let i = 0; i < 8; i++) {
    const x = -0.6 + i * 0.17;
    p.line([[x, 0.27], [x - 0.04, 0.12]], 'primary', 1.5);
  }
  p.line([[-0.15, 0.25], [-0.15, -0.15], [0.35, -0.15], [0.35, 0.25]], 'ink', 2.5);
  p.line([[-0.28, -0.12], [0.1, -0.5], [0.48, -0.12]], 'accent', 2.5, true, 'tint');
};

/** Green hills (पहाड़ियाँ) with rows of bushes, as at a tea or coffee garden (stands). */
export const hills: Glyph = p => {
  p.line([[-1, 1], ...arc([-0.4, 1], 0.7, 180, 360, 12, 0.9), ...arc([0.45, 1], 0.6, 180, 360, 12, 1.1), [1, 1]], 'primary', 3);
  ([[-0.6, 0.6], [-0.3, 0.5], [-0.05, 0.75], [0.3, 0.4], [0.6, 0.55], [0.45, 0.8]] as Pt[]).forEach(c => p.ring(c, 0.08, 'primary', 2, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 9: न्याय.

/** A swan (हंस) in flight: the long neck stretched forward, one wing raised (faces right). */
export const swanFly: Glyph = p => {
  p.line([[-0.3, 0.08], [-0.5, -0.35], [-0.85, -0.8], [-0.4, -0.68], [-0.05, -0.35], [0.15, 0.05]], 'ink', 3, true, 'tint');
  p.line([[-0.42, -0.5], [-0.2, -0.45]], 'grid', 1.5);
  p.line([[-0.3, -0.2], [-0.08, -0.18]], 'grid', 1.5);
  p.line(ellipse([-0.1, 0.18], 0.5, 0.18, -3), 'ink', 3, true, 'tint');
  p.line([[0.36, 0.1], [0.62, 0], [0.84, -0.05]], 'ink', 3);
  p.ring([0.89, -0.07], 0.07, 'ink', 2.5);
  p.line([[0.95, -0.09], [1, -0.04], [0.94, -0.01]], 'accent', 2.5, true, 'accent');
  p.line([[-0.58, 0.15], [-0.85, 0.06], [-0.62, 0.28]], 'ink', 2.5);
};

/** A swan (हंस) sitting: a round body and a long S-shaped neck (stands, faces right). */
export const swan: Glyph = p => {
  p.line([[-0.95, 0.2], [-0.6, 0.45], [-0.2, 0.5], [0.3, 0.45], [0.55, 0.65], [0.35, 0.95], [-0.3, 1], [-0.75, 0.75]], 'ink', 3, true, 'tint');
  p.line([[-0.55, 0.65], [-0.1, 0.6], [0.25, 0.7]], 'grid', 2);
  p.line([[0.38, 0.5], [0.55, 0.2], [0.42, -0.1], [0.48, -0.4]], 'ink', 3);
  p.ring([0.56, -0.48], 0.1, 'ink', 2.5);
  p.ring([0.58, -0.5], 0.02, 'ink', 2, true);
  p.line([[0.65, -0.5], [0.85, -0.44], [0.65, -0.41]], 'accent', 2.5, true, 'accent');
};

/** A royal seat (आसन) with a high rounded back (stands). */
export const throne: Glyph = p => {
  p.line([[-0.6, 0.2], [-0.6, -0.5], ...arc([0, -0.5], 0.6, 180, 360, 10), [0.6, 0.2]], 'accent', 3, true, 'tint');
  p.line([[-0.8, 0.2], [0.8, 0.2], [0.8, 0.42], [-0.8, 0.42]], 'accent', 3, true, 'tint');
  p.line([[-0.65, 0.42], [-0.65, 1]], 'ink', 3);
  p.line([[0.65, 0.42], [0.65, 1]], 'ink', 3);
};

/** A crocodile (मगरमच्छ): a long low body, a bumpy back and a toothy jaw (stands, faces right). */
export const crocodile: Glyph = p => {
  p.line([[-1, 0.55], [-0.6, 0.38], [0.2, 0.32], [0.45, 0.35], [1, 0.48], [1, 0.62], [0.45, 0.62], [0.2, 0.72], [-0.6, 0.72]], 'primary', 3, true, 'tint');
  p.line(wave([-0.55, 0.37], [0.2, 0.31], 0.04, 5, 20), 'primary', 1.5);
  p.line([[0.45, 0.55], [0.55, 0.5], [0.62, 0.55], [0.7, 0.5], [0.78, 0.55], [0.86, 0.5], [0.95, 0.55]], 'ink', 1.5);
  p.ring([0.38, 0.34], 0.05, 'ink', 2, true);
  [-0.45, -0.15, 0.05, 0.25].forEach(x => p.line([[x, 0.7], [x - 0.05, 1]], 'primary', 3));
};

/** A monkey (बंदर) sitting, with a curling tail (stands). */
export const monkey: Glyph = p => {
  p.line(ellipse([0.05, 0.4], 0.32, 0.42), 'ink', 3, true, 'tint');
  p.line([[-0.25, 0.7], [-0.6, 0.85], [-0.85, 0.55], [-0.7, 0.35]], 'ink', 2.5);
  p.ring([0.05, -0.38], 0.28, 'ink', 3);
  p.ring([-0.27, -0.42], 0.08, 'ink', 2.5);
  p.ring([0.37, -0.42], 0.08, 'ink', 2.5);
  p.line(ellipse([0.05, -0.28], 0.15, 0.1), 'ink', 2);
  p.ring([-0.04, -0.46], 0.03, 'ink', 2, true);
  p.ring([0.14, -0.46], 0.03, 'ink', 2, true);
  p.line([[-0.2, 0.15], [-0.42, 0.45], [-0.25, 0.6]], 'ink', 2.5);
  p.line([[0.3, 0.15], [0.52, 0.45], [0.35, 0.6]], 'ink', 2.5);
  p.line([[-0.15, 0.8], [-0.25, 1], [0, 1]], 'ink', 2.5);
  p.line([[0.25, 0.8], [0.35, 1], [0.1, 1]], 'ink', 2.5);
};

/** A piece of ginger (अदरक): a knobbly root. */
export const ginger: Glyph = p => {
  p.line([[-0.9, 0.1], [-0.7, -0.15], [-0.45, -0.1], [-0.35, -0.55], [-0.1, -0.5], [0, -0.15], [0.3, -0.2], [0.45, -0.6], [0.7, -0.5], [0.65, -0.1], [0.9, 0.05], [0.8, 0.35], [0.3, 0.3], [-0.2, 0.4], [-0.7, 0.4]], 'accent', 3, true, 'tint');
  p.line([[-0.5, 0.1], [-0.45, 0.25]], 'grid', 1.5);
  p.line([[0.2, 0], [0.25, 0.18]], 'grid', 1.5);
};

/** A mouse (चूहा): a small round body, a big ear and a long thin tail (stands, faces right). */
export const mouse: Glyph = p => {
  p.line([[-0.6, 0.9], [-0.65, 0.5], [-0.3, 0.2], [0.2, 0.2], [0.55, 0.45], [0.9, 0.7], [0.55, 0.9]], 'ink', 3, true, 'tint');
  p.ring([0.25, 0.25], 0.16, 'ink', 2.5);
  p.ring([0.6, 0.6], 0.03, 'ink', 2, true);
  p.line([[-0.6, 0.85], [-0.85, 0.75], [-1, 0.95]], 'ink', 2);
  p.line([[-0.3, 0.9], [-0.3, 1]], 'ink', 2.5);
  p.line([[0.3, 0.9], [0.3, 1]], 'ink', 2.5);
};

/** A cut tree: a stump with rings and a fallen log beside it (stands). */
export const stump: Glyph = p => {
  p.line([[-0.75, 1], [-0.7, 0.1], [-0.2, 0.1], [-0.15, 1]], 'ink', 3, true, 'tint');
  p.line(ellipse([-0.45, 0.1], 0.25, 0.08), 'ink', 2.5, true, 'tint');
  p.line(ellipse([-0.45, 0.1], 0.12, 0.04), 'grid', 1.5);
  p.line([[0, 0.7], [0.95, 0.7], [0.95, 1], [0, 1]], 'ink', 3, true, 'tint');
  p.line(ellipse([0, 0.85], 0.06, 0.15), 'ink', 2.5);
};

/** A factory with a tall chimney giving out smoke (stands). */
export const factory: Glyph = p => {
  p.line([[-0.9, 1], [-0.9, 0.2], [-0.5, 0.45], [-0.5, 0.2], [-0.1, 0.45], [-0.1, 0.2], [0.3, 0.45], [0.3, 1]], 'ink', 3, true, 'tint');
  p.line([[0.45, 1], [0.45, -0.3], [0.7, -0.3], [0.7, 1]], 'ink', 3, true, 'tint');
  p.line(wave([0.58, -0.4], [0.95, -1], 0.06, 2, 16), 'grid', 3);
  p.line(wave([0.5, -0.45], [0.2, -0.95], 0.05, 2, 16), 'grid', 3);
};

/** A mobile tower: a tall lattice mast sending out signal arcs (stands). */
export const tower: Glyph = p => {
  p.line([[-0.4, 1], [0, -0.6], [0.4, 1]], 'ink', 3);
  [0.6, 0.2, -0.2].forEach(y => {
    const w = 0.4 * ((y + 0.6) / 1.6);
    p.line([[-w, y], [w, y]], 'ink', 2);
  });
  p.line([[0, -0.6], [0, -0.8]], 'ink', 3);
  [0.25, 0.45].forEach(r => {
    p.line(arc([0, -0.8], r, -60, 60, 6), 'accent', 2);
    p.line(arc([0, -0.8], r, 120, 240, 6), 'accent', 2);
  });
};

/** A drinking-water tap (पेयजल) on a stand, with a drop falling (stands). */
export const tap: Glyph = p => {
  p.line([[-0.55, 1], [-0.55, -0.6], [0.15, -0.6], [0.15, 1]], 'ink', 3, true, 'tint');
  p.line([[0.15, -0.2], [0.55, -0.2], [0.55, 0]], 'ink', 3);
  p.line([[0.4, -0.32], [0.7, -0.32]], 'ink', 3);
  p.line([[0.55, 0.15], ...arc([0.55, 0.32], 0.1, -30, 210, 8)], 'primary', 2.5, true);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 10: तीन मछलियाँ.

/** How one fish looks, so fish can be told apart (and so two can be drawn exactly alike for a spot-the-pair). */
export interface FishLook {
  /** Upright stripes across the body. */
  stripes?: number;
  /** Three small spots on the body. */
  spots?: boolean;
  /** A fin on the back. */
  fin?: boolean;
  /** A forked (V) tail instead of a plain fan. */
  forked?: boolean;
  /** Eyes shut tight (an X), as when playing dead. */
  shut?: boolean;
  role?: 'ink' | 'accent' | 'primary';
}

/** A fish facing right, in the -1..1 box, drawn to a `FishLook`. */
export function fishGlyph(o: FishLook = {}): Glyph {
  return p => {
    const role = o.role ?? 'ink';
    p.line([...arc([0, 0.4], 0.7, 215, 325, 10), ...arc([0, -0.4], 0.7, 35, 145, 10)], role, 3, true, 'tint');
    p.line(o.forked ? [[-0.55, 0], [-0.95, -0.38], [-0.78, 0], [-0.95, 0.38]] : [[-0.55, 0], [-0.95, -0.32], [-0.95, 0.32]], role, 3, true, 'tint');
    if (o.fin) {
      p.line([[-0.2, -0.27], [0, -0.52], [0.18, -0.27]], role, 2.5);
    }
    for (let i = 0; i < (o.stripes ?? 0); i++) {
      const x = -0.3 + i * 0.22;
      const edge = 0.4 - Math.sqrt(0.49 - x * x);
      p.line([[x, edge + 0.04], [x, -edge - 0.04]], 'grid', 2);
    }
    if (o.spots) {
      ([[-0.22, 0.06], [0.02, -0.1], [0.08, 0.12]] as Pt[]).forEach(c => p.ring(c, 0.05, role, 2, true));
    }
    if (o.shut) {
      p.line([[0.3, -0.12], [0.4, -0.02]], 'ink', 2);
      p.line([[0.3, -0.02], [0.4, -0.12]], 'ink', 2);
    } else {
      p.ring([0.35, -0.07], 0.045, 'ink', 2, true);
    }
    p.line([[0.57, 0.02], [0.47, 0.07]], 'ink', 2);
  };
}

/** A fishing net (जाल): a rope along the top and a mesh hanging below. */
export const net: Glyph = p => {
  p.line([[-0.9, -0.7], [-0.6, 0.8], [0.6, 0.8], [0.9, -0.7]], 'ink', 2, true, 'tint');
  [-0.45, -0.15, 0.15, 0.45].forEach(x => p.line([[x * 1.5, -0.7], [x, 0.8]], 'ink', 1.5));
  [-0.3, 0.1, 0.45].forEach(y => {
    const w = 0.9 - ((y + 0.7) / 1.5) * 0.3;
    p.line([[-w, y], [w, y]], 'ink', 1.5);
  });
  p.line([[-1, -0.7], [1, -0.7]], 'accent', 4);
};

/** A fox (लोमड़ी): pointed ears, a long snout and a bushy tail (stands, faces right). */
export const fox: Glyph = p => {
  p.line(ellipse([-0.1, 0.25], 0.5, 0.22), 'accent', 3, true, 'tint');
  p.line([[0.3, 0.12], [0.45, -0.25], [0.55, -0.45], [0.62, -0.25], [0.95, -0.1], [0.62, 0.02], [0.4, 0.2]], 'accent', 3, true, 'tint');
  p.line([[0.45, -0.25], [0.42, -0.5], [0.52, -0.38]], 'accent', 2.5);
  p.ring([0.6, -0.17], 0.03, 'ink', 2, true);
  p.line([[-0.58, 0.2], [-0.85, 0.05], [-1, 0.25], [-0.85, 0.45], [-0.58, 0.32]], 'accent', 3, true, 'tint');
  [-0.4, -0.25, 0.1, 0.25].forEach(x => p.line([[x, 0.42], [x, 1]], 'accent', 3));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 11: हमारे ये कलामंदिर.

/** A hillside with a row of cave mouths cut into it, as at अजंता (stands). */
export const caves: Glyph = p => {
  p.line([[-1, 1], [-0.95, 0.1], [-0.7, -0.35], [-0.3, -0.55], [0.2, -0.6], [0.6, -0.45], [0.9, -0.15], [1, 1]], 'ink', 3, true, 'tint');
  [-0.68, -0.34, 0, 0.34, 0.68].forEach(x => p.line([[x - 0.11, 0.55], [x - 0.11, 0.25], ...arc([x, 0.25], 0.11, 180, 360, 6), [x + 0.11, 0.55]], 'ink', 2.5, true));
  p.line([[-1, 0.55], [1, 0.55]], 'grid', 2);
};

/** A train (रेलगाड़ी): an engine and one coach on rails (stands, faces right). */
export const train: Glyph = p => {
  p.line([[0.25, 0.7], [0.25, -0.2], [0.6, -0.2], [0.6, -0.45], [0.75, -0.45], [0.75, -0.2], [0.95, 0.1], [0.95, 0.7]], 'ink', 3, true, 'tint');
  p.line([[-0.95, 0.7], [-0.95, -0.25], [0.18, -0.25], [0.18, 0.7]], 'ink', 3, true, 'tint');
  [-0.75, -0.45, -0.15].forEach(x => p.line([[x, -0.1], [x + 0.2, -0.1], [x + 0.2, 0.15], [x, 0.15]], 'ink', 2, true));
  [-0.75, -0.35, 0.4, 0.8].forEach(x => p.ring([x, 0.8], 0.13, 'ink', 2.5));
  p.line([[-1, 0.95], [1, 0.95]], 'ink', 2);
};

/** A bus: a long box with windows and two wheels (stands, faces right). */
export const bus: Glyph = p => {
  p.line([[-0.95, 0.65], [-0.95, -0.4], [0.8, -0.4], [0.95, -0.1], [0.95, 0.65]], 'ink', 3, true, 'tint');
  [-0.8, -0.45, -0.1, 0.25].forEach(x => p.line([[x, -0.25], [x + 0.25, -0.25], [x + 0.25, 0.05], [x, 0.05]], 'ink', 2, true));
  p.line([[0.6, -0.25], [0.85, -0.25], [0.9, 0.05], [0.6, 0.05]], 'ink', 2, true);
  [-0.6, 0.6].forEach(x => p.ring([x, 0.75], 0.2, 'ink', 3));
};

/** A monk seated cross-legged in thought, a ring of light behind the head, as in a cave painting (stands). */
export const monk: Glyph = p => {
  p.ring([0, -0.55], 0.32, 'accent', 2);
  p.ring([0, -0.55], 0.16, 'ink', 3);
  p.line([[-0.3, 0.45], [-0.25, -0.25], [0.25, -0.25], [0.3, 0.45]], 'ink', 3, true, 'tint');
  p.line([[-0.75, 0.9], [-0.3, 0.5], [0.3, 0.5], [0.75, 0.9], [-0.75, 0.9]], 'ink', 3, true, 'tint');
  p.line([[-0.25, -0.15], [-0.4, 0.25], [0, 0.4], [0.4, 0.25], [0.25, -0.15]], 'ink', 2.5);
};

/** A statue (मूर्ति) carved in stone, standing on a block (stands). */
export const statue: Glyph = p => {
  p.line([[-0.5, 1], [-0.5, 0.7], [0.5, 0.7], [0.5, 1]], 'ink', 3, true, 'tint');
  p.ring([0, -0.7], 0.16, 'ink', 3);
  p.line([[-0.25, 0.7], [-0.3, -0.45], [0.3, -0.45], [0.25, 0.7]], 'ink', 3, true, 'tint');
  p.line([[-0.3, -0.35], [-0.55, 0], [-0.4, 0.15]], 'ink', 2.5);
  p.line([[0.3, -0.35], [0.5, -0.7]], 'ink', 2.5);
  p.line([[0.45, -0.75], [0.5, -0.9], [0.58, -0.75]], 'ink', 2);
};

/** The कैलाश मंदिर: a temple with a tall tower, carved down into one great rock (stands). */
export const kailash: Glyph = p => {
  p.line([[-1, 1], [-1, -0.6], [-0.75, -0.6], [-0.75, 1]], 'grid', 2.5, true, 'tint');
  p.line([[0.75, 1], [0.75, -0.6], [1, -0.6], [1, 1]], 'grid', 2.5, true, 'tint');
  p.line([[-0.6, 1], [-0.6, 0.2], [0.6, 0.2], [0.6, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.4, 0.2], [-0.3, -0.4], [-0.12, -0.75], [0, -0.85], [0.12, -0.75], [0.3, -0.4], [0.4, 0.2]], 'ink', 3, true, 'tint');
  [-0.1, 0.25].forEach(y => p.line([[-0.35 + (y + 0.4) * 0.05, y], [0.35 - (y + 0.4) * 0.05, y]], 'grid', 1.5));
  p.line([[-0.15, 1], [-0.15, 0.6], ...arc([0, 0.6], 0.15, 180, 360, 6), [0.15, 1]], 'ink', 2.5);
  p.line([[-0.06, -0.85], [0, -1], [0.06, -0.85]], 'accent', 2.5);
};

/** An open hand raised, palm out: a मुद्रा as in the paintings. */
export const palm: Glyph = p => {
  p.line([[-0.35, 1], [-0.4, 0.15], [-0.65, -0.2], [-0.55, -0.3], [-0.35, -0.1], [-0.35, -0.75], [-0.2, -0.78], [-0.15, -0.2], [-0.1, -0.9], [0.05, -0.9], [0.08, -0.2], [0.15, -0.8], [0.3, -0.78], [0.28, -0.15], [0.38, -0.6], [0.52, -0.55], [0.45, 0.15], [0.35, 1]], 'ink', 3, true, 'tint');
};

// ---------------------------------------------------------------------------------------------------
// Chapter 12: गंगा की कहानी.

/** Snowy peaks with a glacier whose ice ends in a mouth, where a thin stream begins (गोमुख) (stands). */
export const glacier: Glyph = p => {
  p.line([[-1, 1], [-0.6, -0.45], [-0.3, -0.1], [0.1, -0.9], [0.5, -0.2], [0.75, -0.55], [1, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.72, -0.05], [-0.6, -0.2], [-0.5, -0.05], [-0.42, -0.18]], 'grid', 2);
  p.line([[-0.12, -0.45], [0, -0.6], [0.1, -0.45], [0.2, -0.6], [0.3, -0.45]], 'grid', 2);
  p.line([[-0.35, 0.05], [0.4, 0.05], [0.22, 0.6], [-0.22, 0.6]], 'grid', 2, true);
  p.line(arc([0, 0.6], 0.16, 180, 360, 8), 'ink', 3);
  p.line(wave([0, 0.62], [0.12, 1], 0.05, 2, 12), 'primary', 3);
};

/** A temple with a tall curved tower and a flag, as at गंगोत्री (stands). */
export const shrine: Glyph = p => {
  p.line([[-0.8, 1], [-0.8, 0.82], [0.8, 0.82], [0.8, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.55, 0.82], [-0.55, 0.1], [0.55, 0.1], [0.55, 0.82]], 'ink', 3, true, 'tint');
  p.line([[-0.45, 0.1], [-0.35, -0.4], [0, -0.75], [0.35, -0.4], [0.45, 0.1]], 'ink', 3, true, 'tint');
  p.line([[-0.15, 0.82], [-0.15, 0.45], ...arc([0, 0.45], 0.15, 180, 360, 6), [0.15, 0.82]], 'ink', 2.5);
  p.line([[0, -0.75], [0, -1]], 'ink', 2);
  p.line([[0, -1], [0.32, -0.92], [0, -0.84]], 'accent', 2.5, true, 'tint');
};

/** A rocket standing on its fins, a flame at the base (stands). */
export const rocket: Glyph = p => {
  p.line([[-0.25, 0.7], [-0.25, -0.5], [0, -1], [0.25, -0.5], [0.25, 0.7]], 'ink', 3, true, 'tint');
  p.line([[-0.25, 0.3], [-0.5, 0.8], [-0.25, 0.7]], 'ink', 3, true, 'tint');
  p.line([[0.25, 0.3], [0.5, 0.8], [0.25, 0.7]], 'ink', 3, true, 'tint');
  p.ring([0, -0.25], 0.12, 'ink', 2.5);
  p.line([[-0.15, 0.72], [0, 1], [0.15, 0.72]], 'accent', 3);
};

/** A human-like robot (like व्योममित्र): a head with a visor, a body, two arms, on a base (stands). */
export const robot: Glyph = p => {
  p.line([[-0.3, -0.95], [0.3, -0.95], [0.3, -0.45], [-0.3, -0.45]], 'ink', 3, true, 'tint');
  p.line([[-0.2, -0.72], [0.2, -0.72]], 'primary', 3);
  p.line([[0, -0.45], [0, -0.35]], 'ink', 3);
  p.line([[-0.4, -0.35], [0.4, -0.35], [0.35, 0.5], [-0.35, 0.5]], 'ink', 3, true, 'tint');
  p.line([[-0.4, -0.3], [-0.7, 0.2], [-0.6, 0.45]], 'ink', 3);
  p.line([[0.4, -0.3], [0.7, 0.2], [0.6, 0.45]], 'ink', 3);
  p.ring([0, 0], 0.1, 'accent', 2.5);
  p.line([[-0.5, 0.5], [0.5, 0.5], [0.5, 1], [-0.5, 1]], 'ink', 3, true, 'tint');
};

/** A laptop computer, open, with a little chip drawn on its screen. */
export const laptop: Glyph = p => {
  p.line([[-0.7, 0.4], [-0.7, -0.6], [0.7, -0.6], [0.7, 0.4]], 'ink', 3, true, 'tint');
  p.line([[-0.95, 0.4], [0.95, 0.4], [0.8, 0.62], [-0.8, 0.62]], 'ink', 3, true, 'tint');
  p.line([[-0.2, -0.35], [0.2, -0.35], [0.2, 0.05], [-0.2, 0.05]], 'accent', 2.5, true);
  [-0.1, 0.1].forEach(x => {
    p.line([[x, -0.35], [x, -0.45]], 'accent', 2);
    p.line([[x, 0.05], [x, 0.15]], 'accent', 2);
  });
};
