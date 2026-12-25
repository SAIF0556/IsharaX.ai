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
