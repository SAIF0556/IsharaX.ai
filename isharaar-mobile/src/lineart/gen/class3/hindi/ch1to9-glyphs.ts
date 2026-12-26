/**
 * Things the shared kit (`lineart/gen/figures.ts`) does not draw, for the Class 3 Hindi (Veena) lessons and games,
 * chapters 1 to 9. Each is a `Glyph` in the -1..1 box (y down); draw it with `glyph(d, bentTree, { at, size })`.
 * Glyphs marked "stands" put y = 1 on the ground: pass `standing: true`.
 */
import { arc, type Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** Points along a wave from `a` to `b` (amplitude `amp`, `turns` full waves), for smoke, streams and vines. */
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

// ---------------------------------------------------------------------------------------------------
// Chapter 1: सीखो.

/** A tree whose branches bend low under round fruit (stands). */
export const bentTree: Glyph = p => {
  p.line([[-0.1, 1], [-0.07, -0.1], [0.07, -0.1], [0.1, 1]], 'ink', 3, true);
  [-1, 1].forEach(side => {
    p.line([[0, -0.1], [side * 0.3, -0.6], [side * 0.6, -0.55], [side * 0.82, -0.2], [side * 0.9, 0.35]], 'primary', 3);
    p.line([[0, 0.15], [side * 0.3, -0.15], [side * 0.5, 0.1], [side * 0.55, 0.5]], 'primary', 3);
    ([[0.9, 0.47], [0.84, -0.05], [0.55, 0.62], [0.5, 0.22]] as Pt[]).forEach(([x, y]) => p.ring([side * x, y], 0.1, 'accent', 2.5, true));
  });
  p.line([[0, -0.1], [0, -0.75]], 'primary', 3);
  p.ring([0, -0.85], 0.1, 'accent', 2.5, true);
};

/** A tree with a creeper (लता) winding round its trunk (stands). */
export const vineTree: Glyph = p => {
  p.line([[-0.13, 1], [-0.1, -0.3], [0.1, -0.3], [0.13, 1]], 'ink', 3, true);
  p.line(arc([0, -0.6], 0.6, 0, 360, 20, 0.42), 'primary', 3, true);
  const vine = wave([0, 0.98], [0, -0.3], 0.2, 2.5, 30);
  p.line(vine, 'accent', 2.5);
  [5, 11, 17, 23].forEach(i => {
    const c = vine[i];
    if (c) {
      p.ring([c[0] + (i % 2 ? 0.12 : -0.12), c[1]], 0.07, 'accent', 2, true);
    }
  });
};

/** Smoke rising in three curls from a small fire. */
export const smoke: Glyph = p => {
  p.line([[-0.3, 1], [0, 0.6], [0.3, 1]], 'accent', 3, true);
  [-0.15, 0.05, 0.25].forEach((x, i) => p.line(wave([x, 0.55], [x + 0.15, -0.9 + i * 0.1], 0.08, 1.5, 16), 'ink', 2));
  p.ring([0.2, -0.85], 0.12, 'ink', 2);
  p.ring([0.4, -0.65], 0.09, 'ink', 2);
};

/** A rat (चूहा): round body, pointed nose, round ear and a long bare tail. Faces right. */
export const rat: Glyph = p => {
  p.line(arc([-0.05, 0.4], 0.55, 180, 360, 14, 0.42).concat([[0.5, 0.4], [0.85, 0.5], [0.5, 0.62], [-0.6, 0.62]]), 'ink', 3, true);
  p.ring([0.25, 0.02], 0.13, 'ink', 2.5);
  p.ring([0.55, 0.32], 0.035, 'ink', 2, true);
  p.line(arc([-0.6, 0.2], 0.4, 90, 250, 10, 0.35), 'ink', 2);
  p.line([[-0.25, 0.62], [-0.3, 0.78]], 'ink', 2);
  p.line([[0.25, 0.62], [0.3, 0.78]], 'ink', 2);
};

/** A bowl of गुलाब जामुन: three round sweets in syrup. */
export const gulabJamun: Glyph = p => {
  p.line(arc([0, 0.1], 0.9, 0, 180, 14, 0.6), 'ink', 3);
  p.line([[-0.9, 0.1], [0.9, 0.1]], 'ink', 3);
  [-0.45, 0, 0.45].forEach(x => p.ring([x, -0.08], 0.22, 'accent', 3, true));
  p.line([[-0.7, 0.3], [0.7, 0.3]], 'grid', 2);
};

/** A rose (गुलाब): a spiral flower on a stem with a leaf. */
export const rose: Glyph = p => {
  p.ring([0, -0.45], 0.42, 'accent', 3);
  p.line(arc([0, -0.45], 0.22, 0, 300, 10), 'accent', 2.5);
  p.line([[0, -0.03], [0, 1]], 'primary', 3);
  p.line([[0, 0.45], [0.4, 0.25], [0.5, 0.45], [0, 0.55]], 'primary', 2.5, true);
};

/** A bunch of जामुन fruits on a twig. */
export const jamunFruit: Glyph = p => {
  p.line([[-0.6, -0.9], [0, -0.4], [0.5, -0.8]], 'ink', 2.5);
  ([[-0.3, -0.05], [0.25, -0.05], [0, 0.45], [-0.45, 0.5], [0.45, 0.5]] as Pt[]).forEach(c =>
    p.line(arc(c, 0.2, 0, 360, 12, 0.28), 'primary', 3, true, 'primary'),
  );
};

/** A bird flying: two curved wings. */
export const flyingBird: Glyph = p => {
  p.line(arc([-0.45, 0.2], 0.45, 200, 340, 8), 'ink', 3);
  p.line(arc([0.45, 0.2], 0.45, 200, 340, 8), 'ink', 3);
  p.ring([0, 0.08], 0.1, 'ink', 2.5, true);
};

/** Milk and water mixing: a glass with swirls. */
export const mixGlass: Glyph = p => {
  p.line([[-0.55, -0.9], [-0.4, 1], [0.4, 1], [0.55, -0.9]], 'ink', 3);
  p.line(wave([-0.45, -0.1], [0.45, -0.1], 0.08, 2, 16), 'primary', 2.5);
  p.line(wave([-0.42, 0.35], [0.42, 0.35], 0.08, 2, 16), 'primary', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 2: चींटी.

/** An anthill (बाँबी): a mound with three doorways (stands). */
export const anthill: Glyph = p => {
  p.line(arc([0, 1], 0.95, 180, 360, 16, 1.5), 'ink', 3);
  p.line([[-0.95, 1], [0.95, 1]], 'ink', 3);
  ([[-0.35, 0.7], [0.3, 0.55], [0, 0.1]] as Pt[]).forEach(c => p.line(arc(c, 0.12, 180, 360, 8, 0.14).concat([[c[0] + 0.12, c[1] + 0.12], [c[0] - 0.12, c[1] + 0.12]]), 'ink', 2.5, true, 'ink'));
};

/** A grain of wheat (गेहूँ का दाना). */
export const grain: Glyph = p => {
  p.line(arc([0, 0], 0.55, 0, 360, 14, 0.9), 'accent', 3, true, 'accent');
  p.line([[0, -0.75], [0, 0.75]], 'ink', 1.5);
};

/** A pair of tiny slippers (चप्पल), seen from above. */
export const chappals: Glyph = p => {
  [-0.45, 0.45].forEach(x => {
    p.line(arc([x, 0], 0.3, 0, 360, 14, 0.85), 'primary', 3, true);
    p.line([[x - 0.25, -0.2], [x, -0.45], [x + 0.25, -0.2]], 'primary', 2.5);
  });
};

/** A bitter gourd (करेला): long and bumpy. */
export const karela: Glyph = p => {
  const top = arc([0, 0], 0.95, 180, 360, 14, 0.35);
  p.line(top.concat(arc([0, 0], 0.95, 0, 180, 14, 0.35)), 'primary', 3, true);
  [-0.6, -0.3, 0, 0.3, 0.6].forEach(x => p.ring([x, 0], 0.07, 'primary', 2, true));
  p.line([[-0.95, 0], [-1, -0.25]], 'primary', 2.5);
};

/** A jar of honey (शहद) with a drip. */
export const honeyJar: Glyph = p => {
  p.line([[-0.55, -0.5], [-0.6, 0.9], [0.6, 0.9], [0.55, -0.5]], 'ink', 3, true);
  p.line([[-0.65, -0.5], [0.65, -0.5], [0.65, -0.75], [-0.65, -0.75]], 'ink', 3, true);
  p.line([[-0.5, -0.2], [0.5, -0.2]], 'accent', 2.5);
  p.line([[0.2, -0.5], [0.2, -0.1], [0.12, 0], [0.28, 0]], 'accent', 2.5);
};

/** A small bowl heaped with sugar (चीनी). */
export const sugarBowl: Glyph = p => {
  p.line(arc([0, 0.2], 0.85, 0, 180, 12, 0.6), 'ink', 3);
  p.line([[-0.85, 0.2], [0.85, 0.2]], 'ink', 3);
  p.line(arc([0, 0.2], 0.6, 180, 360, 10, 0.4), 'grid', 2);
  ([[-0.3, 0], [0, -0.1], [0.3, 0], [-0.15, 0.1], [0.15, 0.1]] as Pt[]).forEach(c => p.ring(c, 0.05, 'ink', 1.5, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 3: कितने पैर?

/** An earthworm (केंचुआ): a long wavy body with rings and no legs. */
export const earthworm: Glyph = p => {
  const body = wave([-0.95, 0.2], [0.9, 0.2], 0.18, 1.5, 30);
  p.line(body, 'accent', 6);
  [6, 12, 18, 24].forEach(i => {
    const c = body[i];
    if (c) {
      p.line([[c[0], c[1] - 0.08], [c[0], c[1] + 0.08]], 'ink', 1.5);
    }
  });
  p.ring([0.92, 0.2], 0.05, 'ink', 2, true);
};

/** Points on an ellipse centred on `c` (radii `rx`, `ry`), turned by `tilt` degrees. */
function ellipse(c: Pt, rx: number, ry: number, tilt = 0, n = 18): Pt[] {
  const t = (tilt * Math.PI) / 180;
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * 2 * Math.PI;
    const [x, y] = [rx * Math.cos(a), ry * Math.sin(a)];
    return [c[0] + x * Math.cos(t) - y * Math.sin(t), c[1] + x * Math.sin(t) + y * Math.cos(t)] as Pt;
  });
}

/** A kangaroo upright on its big back legs, tail on the ground, with a pouch (stands, faces right). */
export const kangaroo: Glyph = p => {
  p.line([[-0.2, 0.45], [-0.55, 0.75], [-0.95, 0.97]], 'ink', 5);
  p.line(ellipse([0, 0.1], 0.3, 0.5, -18), 'ink', 3, true);
  p.line(ellipse([0.36, -0.58], 0.2, 0.12, 10), 'ink', 3, true);
  p.line([[0.06, -0.36], [0.2, -0.54]], 'ink', 3);
  p.line([[0.2, -0.28], [0.3, -0.47]], 'ink', 3);
  p.line([[0.24, -0.66], [0.16, -0.95]], 'ink', 2.5);
  p.line([[0.32, -0.68], [0.3, -0.97]], 'ink', 2.5);
  p.ring([0.4, -0.62], 0.025, 'ink', 2, true);
  p.line([[0.22, -0.18], [0.42, -0.02], [0.5, 0.06]], 'ink', 2.5);
  p.line([[0.12, 0.45], [0.28, 0.72], [0.08, 0.97], [0.6, 1]], 'ink', 3.5);
  p.line(arc([0.16, 0.18], 0.13, 10, 170, 8, 0.09), 'accent', 2.5);
};

/** Where a slow kangaroo touches the ground, in its unit box: 2 front paws, 2 back feet, then the tail. */
export const KANGAROO_LOW_TOUCH: Pt[] = [[0.42, 1], [0.56, 1], [-0.28, 1], [-0.1, 1], [-0.98, 1]];

/** A kangaroo walking slowly: bent over on four legs, tail on the ground (stands, faces right). */
export const kangarooLow: Glyph = p => {
  p.line([[-0.45, 0.4], [-0.75, 0.75], [-0.98, 1]], 'ink', 5);
  p.line(ellipse([0, 0.32], 0.5, 0.27, -8), 'ink', 3, true);
  p.line(ellipse([0.66, 0.02], 0.18, 0.11, 15), 'ink', 3, true);
  p.line([[0.4, 0.16], [0.5, 0.04]], 'ink', 3);
  p.line([[0.48, 0.24], [0.56, 0.1]], 'ink', 3);
  p.line([[0.58, -0.06], [0.52, -0.32]], 'ink', 2.5);
  p.line([[0.66, -0.07], [0.66, -0.33]], 'ink', 2.5);
  p.line([[0.4, 0.5], [0.42, 1]], 'ink', 2.5);
  p.line([[0.48, 0.48], [0.56, 1]], 'ink', 2.5);
  p.line([[-0.2, 0.55], [-0.05, 0.78], [-0.28, 1], [-0.1, 1]], 'ink', 3.5);
};

/** A shoe, side view (toe to the right). */
export const shoe: Glyph = p => {
  p.line([[-0.8, -0.5], [-0.8, 0.5], [0.9, 0.5], [0.9, 0.2], [0.3, 0], [0, -0.5]], 'ink', 3, true);
  p.line([[-0.8, 0.35], [0.9, 0.35]], 'ink', 2);
  p.line([[-0.1, -0.3], [0.2, -0.1]], 'accent', 2);
};

/** A lump of jaggery (गुड़ की डली). */
export const jaggery: Glyph = p => {
  p.line([[-0.8, 0.5], [-0.6, -0.4], [0, -0.7], [0.7, -0.3], [0.85, 0.45], [0, 0.7]], 'accent', 3, true, 'accent');
};

/** A buffalo (भैंस): a heavy body, four legs and curved horns (stands, faces right). */
export const buffalo: Glyph = p => {
  p.line([[-0.85, -0.3], [0.55, -0.3], [0.6, 0.35], [-0.85, 0.35]], 'ink', 3, true);
  [-0.7, -0.45, 0.25, 0.45].forEach(x => p.line([[x, 0.35], [x, 1]], 'ink', 3));
  p.line([[0.55, -0.25], [0.95, -0.1], [0.95, 0.2], [0.6, 0.15]], 'ink', 3, true);
  p.line(arc([0.75, -0.3], 0.2, 180, 360, 8), 'ink', 2.5);
  p.line([[-0.85, -0.2], [-1, 0.3]], 'ink', 2);
};

/** A firefly (जुगनू): a small bug with wings and a glowing tail. */
export const firefly: Glyph = p => {
  p.ring([0.45, 0.35], 0.42, 'glow', 2, true);
  p.line(arc([0, 0], 0.4, 0, 360, 14, 0.22), 'ink', 3, true);
  p.ring([0.45, 0.35], 0.16, 'accent', 2, true);
  p.line([[-0.1, -0.15], [-0.45, -0.75], [0.15, -0.3]], 'ink', 2, true);
  p.line([[0.05, -0.15], [0.3, -0.8], [0.35, -0.2]], 'ink', 2, true);
  p.ring([-0.42, -0.02], 0.1, 'ink', 2, true);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 4: बया हमारी चिड़िया रानी!

/** A baya's nest: a woven bottle hanging from a string, with its long doorway tube at the bottom. */
export const bayaNest: Glyph = p => {
  p.line([[0, -1], [0, -0.75]], 'ink', 2.5);
  p.line(arc([0, -0.15], 0.48, 0, 360, 20, 0.6), 'accent', 3, true);
  p.line([[-0.12, 0.42], [-0.1, 0.98], [0.1, 0.98], [0.12, 0.42]], 'accent', 3);
  [-0.45, -0.2, 0.05, 0.3].forEach(y => p.line([[-0.4, y], [0.4, y + 0.1]], 'accent', 1.5));
};

/** A dry straw (तिनका). */
export const straw: Glyph = p => {
  p.line([[-1, 0.3], [1, -0.3]], 'accent', 3);
  p.line([[0.4, -0.12], [0.6, -0.4]], 'accent', 2);
};

/** An egg. */
export const egg: Glyph = p => {
  p.line(arc([0, 0.1], 0.6, 0, 360, 18, 0.85), 'ink', 3, true);
};

/** A water tank (हौज) full of water. */
export const tank: Glyph = p => {
  p.line([[-0.9, -0.5], [-0.9, 0.8], [0.9, 0.8], [0.9, -0.5]], 'ink', 3);
  p.line(wave([-0.85, -0.25], [0.85, -0.25], 0.06, 3, 24), 'primary', 2.5);
  p.line(wave([-0.85, 0.2], [0.85, 0.2], 0.06, 3, 24), 'primary', 2);
};

/** A parrot (तोता): green body, curved red beak (faces right). */
export const parrot: Glyph = p => {
  p.line(arc([0, 0], 0.4, 0, 360, 16, 0.55), 'primary', 3, true, 'primary');
  p.ring([0.25, -0.55], 0.25, 'primary', 3, true);
  p.line([[0.45, -0.62], [0.68, -0.5], [0.5, -0.38]], 'accent', 3, true, 'accent');
  p.ring([0.28, -0.6], 0.05, 'ink', 2, true);
  p.line([[-0.25, 0.45], [-0.6, 1]], 'primary', 4);
  p.line([[0, 0.55], [0, 0.75]], 'ink', 2.5);
};

/** A black bird on a perch: a crow (कौआ), or a koel (कोयल) when `koel` is set (a gold eye). */
export const blackBird = (koel: boolean): Glyph => p => {
  p.line(arc([0, 0.05], 0.5, 0, 360, 16, 0.35), 'ink', 3, true, 'ink');
  p.ring([0.5, -0.3], 0.22, 'ink', 3, true);
  p.line([[0.68, -0.36], [0.98, -0.28], [0.68, -0.22]], 'ink', 3, true);
  p.ring([0.55, -0.34], 0.06, koel ? 'accent' : 'tint', 2, true);
  p.line([[-0.45, 0.05], [-0.95, 0.3]], 'ink', 4);
  p.line([[0, 0.4], [0, 0.65]], 'ink', 2.5);
  p.line([[-0.8, 0.65], [0.8, 0.65]], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 5: आम का पेड़

/** A mango (आम): a fat kidney shape with a short stalk and one leaf. */
export const mango: Glyph = p => {
  p.line(ellipse([0, 0.08], 0.52, 0.74, -25, 24), 'accent', 3, true, 'accent');
  p.line([[-0.05, -0.66], [0, -0.95]], 'ink', 2.5);
  p.line([[0, -0.9], [0.4, -1], [0.7, -0.85], [0.35, -0.78], [0, -0.9]], 'primary', 2, true, 'primary');
};

/** A mango stone (गुठली): a flat oval with hairy lines. */
export const mangoStone: Glyph = p => {
  p.line(arc([0, 0], 0.7, 0, 360, 20, 0.45), 'ink', 3, true, 'tint');
  [-0.4, -0.1, 0.2, 0.45].forEach(x => p.line([[x, -0.25], [x + 0.08, 0.25]], 'ink', 1.5));
};

/** A tiny mango plant with red young leaves (लाल कोंपलें), standing on the ground. */
export const redSprout: Glyph = p => {
  p.line([[0, 1], [0, -0.3]], 'primary', 3);
  p.line([[0, -0.3], [-0.5, -0.6], [-0.2, -0.1], [0, -0.3]], 'accent', 2.5, true, 'accent');
  p.line([[0, -0.3], [0.5, -0.7], [0.25, -0.1], [0, -0.3]], 'accent', 2.5, true, 'accent');
  p.line([[0, -0.3], [0.05, -0.95], [-0.15, -0.6], [0, -0.3]], 'accent', 2.5, true, 'accent');
};

/** A hand trowel (खुरपी): a short handle and a pointed blade. */
export const trowel: Glyph = p => {
  p.line([[-0.9, -0.5], [-0.3, -0.1]], 'ink', 5);
  p.line([[-0.3, -0.1], [0.1, -0.3], [0.9, 0.5], [0.1, 0.3], [-0.3, -0.1]], 'ink', 3, true, 'tint');
};

/** A sack of manure (खाद). */
export const sack: Glyph = p => {
  p.line([[-0.5, -0.6], [-0.7, 0.9], [0.7, 0.9], [0.5, -0.6]], 'ink', 3, true, 'tint');
  p.line([[-0.5, -0.6], [-0.3, -0.85], [0.3, -0.85], [0.5, -0.6]], 'ink', 3);
  p.line([[-0.35, -0.72], [0.35, -0.72]], 'accent', 2);
};

/** A pomegranate (अनार): a round fruit with a little crown. */
export const pomegranate: Glyph = p => {
  p.ring([0, 0.1], 0.7, 'accent', 3, false);
  ([[-0.3, -0.05], [0, -0.15], [0.3, -0.05], [-0.35, 0.3], [0, 0.2], [0.35, 0.3], [-0.15, 0.5], [0.15, 0.5]] as Pt[]).forEach(c => p.ring(c, 0.09, 'accent', 2, true));
  p.line([[-0.25, -0.55], [-0.2, -0.85], [-0.05, -0.65], [0.05, -0.9], [0.15, -0.65], [0.28, -0.85], [0.25, -0.55]], 'ink', 2.5);
};

/** A watermelon slice (तरबूज): green rind, red inside, black seeds. */
export const melonSlice: Glyph = p => {
  p.line([...arc([0, -0.3], 0.9, 0, 180, 16), [0.9, -0.3]], 'primary', 4, true, 'accent');
  p.line(arc([0, -0.3], 0.72, 0, 180, 16), 'primary', 2);
  ([[-0.4, 0], [0, 0.15], [0.4, 0], [-0.15, 0.05], [0.2, -0.1]] as Pt[]).forEach(c => p.ring(c, 0.05, 'ink', 2, true));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 6: बीरबल की खिचड़ी

/** A small fire on the ground: three sticks and a flame (stands on y = 1). */
export const smallFire: Glyph = p => {
  p.line([[-0.7, 1], [0.5, 0.6]], 'ink', 3);
  p.line([[-0.5, 0.6], [0.7, 1]], 'ink', 3);
  p.line([[-0.35, 0.75], [-0.3, 0.1], [-0.1, 0.35], [0, -0.4], [0.12, 0.35], [0.3, 0.1], [0.35, 0.75]], 'accent', 3, true, 'accent');
};

/** A clay cooking pot (हाँडी) with a rim, hanging from a string at the top. */
export const handi: Glyph = p => {
  p.line([[0, -1], [0, -0.55]], 'ink', 2);
  p.line([[-0.35, -0.55], [0.35, -0.55]], 'ink', 3);
  p.line([[0.3, -0.5], ...arc([0, 0.15], 0.7, -55, 235, 20, 0.6), [-0.3, -0.5]], 'ink', 3, true, 'tint');
};

/** A cloth bag of gold coins (मोहरें), tied at the neck. */
export const coinBag: Glyph = p => {
  p.line([[-0.3, -0.5], [-0.75, 0.3], [-0.6, 0.85], [0.6, 0.85], [0.75, 0.3], [0.3, -0.5]], 'ink', 3, true, 'tint');
  p.line([[-0.35, -0.55], [-0.2, -0.85], [0.2, -0.85], [0.35, -0.55]], 'ink', 3);
  p.line([[-0.35, -0.5], [0.35, -0.5]], 'accent', 3);
  p.ring([0, 0.3], 0.25, 'accent', 3, true);
};

/** A palace (राजमहल) with domes and a lit lamp in a window (stands on y = 1). */
export const palace: Glyph = p => {
  p.line([[-0.9, 1], [-0.9, -0.2], [0.9, -0.2], [0.9, 1]], 'ink', 3);
  p.line(arc([0, -0.2], 0.4, 180, 360, 12, 0.45), 'ink', 3);
  p.line([[0, -0.65], [0, -0.85]], 'ink', 2);
  [-0.65, 0.65].forEach(x => p.line(arc([x, -0.2], 0.2, 180, 360, 8, 0.25), 'ink', 2.5));
  p.line([[-0.2, 1], [-0.2, 0.45], [0.2, 0.45], [0.2, 1]], 'ink', 2.5);
  p.line([[0.45, 0.05], [0.75, 0.05], [0.75, 0.35], [0.45, 0.35]], 'ink', 2, true, 'glow');
  p.ring([0.6, 0.22], 0.06, 'accent', 2, true);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 7: मित्र को पत्र

/** A closed envelope (लिफाफा) with a stamp in the corner. */
export const envelope: Glyph = p => {
  p.line([[-0.9, -0.55], [0.9, -0.55], [0.9, 0.55], [-0.9, 0.55]], 'ink', 3, true);
  p.line([[-0.9, -0.55], [0, 0.1], [0.9, -0.55]], 'ink', 2.5);
  p.line([[0.5, -0.45], [0.8, -0.45], [0.8, -0.15], [0.5, -0.15]], 'accent', 2, true, 'accent');
};

/** A rowing boat (नाव) with one oar, floating on y = 0.6. */
export const boat: Glyph = p => {
  p.line([[-0.9, 0.2], [0.9, 0.2], [0.6, 0.6], [-0.6, 0.6]], 'ink', 3, true, 'tint');
  p.line([[0.2, -0.5], [0.6, 0.9]], 'accent', 3);
};

/** A cricket bat and ball. */
export const batBall: Glyph = p => {
  p.line([[-0.6, -0.9], [-0.45, -0.4]], 'ink', 4);
  p.line([[-0.55, -0.4], [-0.3, -0.45], [0.05, 0.85], [-0.2, 0.9]], 'ink', 3, true, 'tint');
  p.ring([0.55, 0.6], 0.2, 'accent', 3, true);
};

/** A pile of flat stones for पिट्ठू (seven stones), with a ball beside it. */
export const pitthu: Glyph = p => {
  [0.85, 0.6, 0.38, 0.18, 0, -0.16, -0.3].forEach((y, i) => {
    const w = 0.6 - i * 0.06;
    p.line([[-w, y], [w, y], [w - 0.05, y - 0.16], [-w + 0.05, y - 0.16]], 'ink', 2.5, true, 'tint');
  });
  p.ring([0.85, 0.8], 0.15, 'accent', 3, true);
};

/** A river island seen from above: an outline of land with water lines round it. */
export const island: Glyph = p => {
  p.line([[-0.8, 0], [-0.5, -0.35], [0, -0.4], [0.55, -0.25], [0.85, 0.05], [0.5, 0.3], [-0.1, 0.35], [-0.6, 0.25], [-0.8, 0]], 'ink', 3, true, 'tint');
  p.line(wave([-1, -0.65], [1, -0.65], 0.05, 4, 28), 'primary', 1.5);
  p.line(wave([-1, 0.65], [1, 0.65], 0.05, 4, 28), 'primary', 1.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 8: चतुर गीदड़

/** A crocodile (मगरमच्छ) lying flat, seen from the side, with a long tail on the left (stands on y = 1). */
export const crocodile: Glyph = p => {
  p.line([[-1, 0.85], [-0.4, 0.6], [0.3, 0.55], [0.75, 0.62], [1, 0.75], [0.75, 0.88], [0.3, 0.92], [-0.4, 0.95], [-1, 0.85]], 'primary', 3, true, 'tint');
  [-0.55, -0.35, -0.15, 0.05, 0.25].forEach(x => p.line([[x, 0.62], [x + 0.07, 0.52], [x + 0.14, 0.6]], 'primary', 2));
  p.line([[0.55, 0.78], [1, 0.78]], 'ink', 2);
  p.ring([0.55, 0.6], 0.05, 'ink', 2, true);
  [-0.2, 0.3].forEach(x => p.line([[x, 0.93], [x - 0.08, 1]], 'primary', 3));
};

/** A tortoise (कछुआ): a domed shell with a pattern, head and feet (stands on y = 1, faces right). */
export const tortoise: Glyph = p => {
  p.line([[-0.75, 0.75], ...arc([0, 0.75], 0.75, 180, 360, 14, 0.7), [0.75, 0.75]], 'ink', 3, true, 'tint');
  p.line([[-0.35, 0.75], [-0.25, 0.35], [0.25, 0.35], [0.35, 0.75]], 'ink', 2);
  p.line([[-0.25, 0.35], [0, 0.1], [0.25, 0.35]], 'ink', 2);
  p.line([[0.72, 0.7], [0.95, 0.55], [1, 0.7], [0.8, 0.8]], 'ink', 3, true);
  p.ring([0.93, 0.62], 0.03, 'ink', 2, true);
  [-0.5, 0.45].forEach(x => p.line([[x, 0.78], [x, 1]], 'ink', 4));
};

/** A jackal (गीदड़): a thin dog-like body, tall pointed ears and a bushy tail (stands on y = 1, faces right). */
export const jackal: Glyph = p => {
  p.line([[-0.45, 0.05], [0.4, 0.05], [0.45, 0.3], [-0.45, 0.32], [-0.45, 0.05]], 'ink', 3, true, 'tint');
  p.line([[0.4, 0.08], [0.55, -0.3], [0.9, -0.2], [0.6, -0.05], [0.45, 0.2]], 'ink', 3, true, 'tint');
  p.line([[0.55, -0.3], [0.55, -0.6], [0.68, -0.32]], 'ink', 2.5);
  p.line([[0.66, -0.32], [0.72, -0.58], [0.78, -0.27]], 'ink', 2.5);
  p.ring([0.68, -0.18], 0.03, 'ink', 2, true);
  p.line([[-0.45, 0.12], [-0.75, 0.05], [-0.95, 0.4], [-0.7, 0.35], [-0.45, 0.25]], 'accent', 3, true, 'accent');
  [-0.35, -0.2, 0.25, 0.38].forEach(x => p.line([[x, 0.3], [x, 1]], 'ink', 3));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 9: प्रकृति पर्व — फूलदेई

/** A front door with its frame and a raised doorstep (देहली) at the bottom, marked in gold (stands on y = 1). */
export const doorway: Glyph = p => {
  p.line([[-0.7, 0.85], [-0.7, -0.9], [0.7, -0.9], [0.7, 0.85]], 'ink', 3);
  p.line([[-0.5, 0.85], [-0.5, -0.7], [0.5, -0.7], [0.5, 0.85]], 'ink', 2);
  p.ring([0.32, 0.1], 0.05, 'ink', 2, true);
  p.line([[-0.9, 0.85], [0.9, 0.85], [0.9, 1], [-0.9, 1]], 'accent', 3, true, 'tint');
};

/** A toran: a string that sags a little, hung with leaves and flowers. Drawn at the doorway's size it fits its top. */
export const toran: Glyph = p => {
  const sag = (x: number): number => -0.9 + 0.12 * (1 - x * x);
  p.line(Array.from({ length: 11 }, (_, i) => { const x = -0.8 + i * 0.16; return [x, sag(x)] as Pt; }), 'ink', 2);
  for (let i = 0; i < 9; i++) {
    const x = -0.72 + i * 0.18;
    const y = sag(x);
    if (i % 2 === 0) p.line([[x - 0.06, y], [x, y + 0.3], [x + 0.06, y]], 'primary', 2, true, 'primary');
    else p.ring([x, y + 0.1], 0.07, 'accent', 2, true);
  }
};

/** A फ्योंली flower: five round yellow (gold) petals around a small centre. */
export const fyonli: Glyph = p => {
  for (let k = 0; k < 5; k++) {
    const a = ((-90 + k * 72) * Math.PI) / 180;
    p.ring([0.45 * Math.cos(a), 0.45 * Math.sin(a)], 0.38, 'accent', 2, true);
  }
  p.ring([0, 0], 0.22, 'primary', 2, true);
};

/** A बुरांस branch: a round bunch of flowers with long leaves under it. */
export const buransh: Glyph = p => {
  p.line([[0, 0.3], [0, 1]], 'ink', 3);
  ([[-0.9, 0.55], [0.9, 0.55], [-0.6, 0.9], [0.6, 0.9]] as Pt[]).forEach(([x, y]) => p.line([[0, 0.35], [x, y], [x * 0.5, y - 0.2]], 'primary', 2, true, 'primary'));
  ([[0, -0.55], [-0.4, -0.25], [0.4, -0.25], [-0.2, 0.1], [0.2, 0.1], [0, -0.15]] as Pt[]).forEach(([x, y]) => {
    p.line(arc([x, y], 0.2, 0, 360, 10), 'ink', 2.5, true, 'tint');
    p.ring([x, y], 0.05, 'ink', 1.5, true);
  });
};

/** A sunflower (सूरजमुखी): a ring of pointed petals round a dark centre, on a stem with a leaf (stands on y = 1). */
export const sunflower: Glyph = p => {
  p.line([[0, 0.1], [0, 1]], 'primary', 3);
  p.line([[0, 0.6], [0.4, 0.35], [0.05, 0.45]], 'primary', 2, true, 'primary');
  const c: Pt = [0, -0.45];
  for (let k = 0; k < 12; k++) {
    const a = (k * 30 * Math.PI) / 180;
    const w = (12 * Math.PI) / 180;
    const at = (r: number, t: number): Pt => [c[0] + r * Math.cos(t), c[1] + r * Math.sin(t)];
    p.line([at(0.24, a - w), at(0.55, a), at(0.24, a + w)], 'accent', 2, true, 'accent');
  }
  p.ring(c, 0.25, 'ink', 2.5, true);
};

/** A mountain peak (outline only). Draw `snowCap` on top at the same place and size for snow. */
export const peak: Glyph = p => {
  p.line([[-1, 1], [-0.1, -0.8], [0.3, -0.2], [0.55, -0.5], [1, 1]], 'ink', 3);
};

/** The snow on top of `peak`. */
export const snowCap: Glyph = p => {
  p.line([[-0.42, -0.15], [-0.1, -0.8], [0.2, -0.35], [0.05, -0.25], [-0.1, -0.4], [-0.25, -0.2]], 'ink', 2, true, 'tint');
};
