/**
 * Things the shared kit (`lineart/gen/figures.ts`) does not draw, for the Class 4 Hindi (Veena) lessons and games,
 * chapters 1 to 7. Each is a `Glyph` in the -1..1 box (y down); draw it with `glyph(d, owl, { at, size })`.
 * Glyphs marked "stands" put y = 1 on the ground: pass `standing: true`.
 * A few are copies of the Class 3 Veena glyphs (`gen/class3/hindi/ch1to9-glyphs.ts`), so the series looks alike.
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
// Chapter 1: चिड़िया का गीत.

/** An egg. */
export const egg: Glyph = p => {
  p.line(arc([0, 0.1], 0.6, 0, 360, 18, 0.85), 'ink', 3, true);
};

/** A chick curled up inside its egg: the egg's shell drawn dashed-thin, the chick's eye and beak inside. */
export const chickInEgg: Glyph = p => {
  p.line(arc([0, 0.1], 0.6, 0, 360, 18, 0.85), 'ink', 3, true);
  p.line(arc([0, 0.25], 0.32, 0, 360, 14, 0.38), 'accent', 2.5, true);
  p.ring([0.08, 0.12], 0.05, 'ink', 2, true);
  p.line([[0.25, 0.18], [0.4, 0.24], [0.25, 0.3]], 'accent', 2.5, true, 'accent');
};

/** A cup-shaped nest of dry straws (घोंसला), with `eggs` eggs showing over its rim. */
export const nest = (eggs: number): Glyph => p => {
  const xs = Array.from({ length: eggs }, (_, i) => (i - (eggs - 1) / 2) * 0.32);
  xs.forEach(x => p.line(arc([x, -0.08], 0.16, 0, 360, 12, 0.22), 'ink', 2.5, true));
  p.line([...arc([0, 0], 0.9, 0, 180, 16, 0.6), [0.9, 0]], 'accent', 3, true, 'tint');
  ([[[-0.8, 0.1], [0.5, 0.45]], [[-0.5, 0.45], [0.8, 0.12]], [[-0.7, 0.3], [0.7, 0.3]], [[-0.3, 0.05], [0.2, 0.55]]] as Pt[][]).forEach(l =>
    p.line(l, 'accent', 1.5),
  );
};

/** A leafy branch reaching in from the left edge: small leaves stand up from it, nothing hangs below. */
export const branch: Glyph = p => {
  p.line([[-1, 0.15], [0, 0.05], [1, -0.2]], 'ink', 3.5);
  ([[-0.7, 0.12], [-0.3, 0.09], [0.3, -0.03], [0.7, -0.13]] as Pt[]).forEach(([x, y], i) => {
    const lean = i % 2 ? 0.12 : -0.12;
    p.line([[x, y], [x + lean, y - 0.16]], 'primary', 2.5);
    p.line(arc([x + lean * 1.6, y - 0.26], 0.07, 0, 360, 10, 0.11), 'primary', 2.5, true);
  });
};

/** A bird flying: two curved wings. */
export const flyingBird: Glyph = p => {
  p.line(arc([-0.45, 0.2], 0.45, 200, 340, 8), 'ink', 3);
  p.line(arc([0.45, 0.2], 0.45, 200, 340, 8), 'ink', 3);
  p.ring([0, 0.08], 0.1, 'ink', 2.5, true);
};

/** A parrot (तोता): green body, curved beak (faces right). */
export const parrot: Glyph = p => {
  p.line(arc([0, 0], 0.4, 0, 360, 16, 0.55), 'primary', 3, true, 'primary');
  p.ring([0.25, -0.55], 0.25, 'primary', 3, true);
  p.line([[0.45, -0.62], [0.68, -0.5], [0.5, -0.38]], 'accent', 3, true, 'accent');
  p.ring([0.28, -0.6], 0.05, 'ink', 2, true);
  p.line([[-0.25, 0.45], [-0.6, 1]], 'primary', 4);
  p.line([[0, 0.55], [0, 0.75]], 'ink', 2.5);
};

/** A black bird on a perch: a crow (कौआ), or a koel (कोयल) when `koel` is set (a gold eye). */
export const blackBird =
  (koel: boolean): Glyph =>
  p => {
    p.line(arc([0, 0.05], 0.5, 0, 360, 16, 0.35), 'ink', 3, true, 'ink');
    p.ring([0.5, -0.3], 0.22, 'ink', 3, true);
    p.line([[0.68, -0.36], [0.98, -0.28], [0.68, -0.22]], 'ink', 3, true);
    p.ring([0.55, -0.34], 0.06, koel ? 'accent' : 'tint', 2, true);
    p.line([[-0.45, 0.05], [-0.95, 0.3]], 'ink', 4);
    p.line([[0, 0.4], [0, 0.65]], 'ink', 2.5);
    p.line([[-0.8, 0.65], [0.8, 0.65]], 'ink', 3);
  };

/** A bat (चमगादड़) with its wings open. */
export const bat: Glyph = p => {
  p.line(arc([0, 0], 0.17, 0, 360, 12, 0.3), 'ink', 3, true, 'ink');
  p.line([[-0.13, -0.22], [-0.18, -0.45], [-0.03, -0.28]], 'ink', 2.5);
  p.line([[0.13, -0.22], [0.18, -0.45], [0.03, -0.28]], 'ink', 2.5);
  [-1, 1].forEach(s =>
    p.line(
      [[s * 0.15, -0.1], [s * 0.5, -0.42], [s * 1, -0.25], [s * 0.88, 0.12], [s * 0.72, 0.02], [s * 0.56, 0.22], [s * 0.4, 0.06], [s * 0.18, 0.16]],
      'ink',
      3,
      true,
    ),
  );
};

/** A bat hanging upside down from a branch, wings folded (the branch is at y = -1). */
export const hangingBat: Glyph = p => {
  p.line([[-1, -0.95], [1, -0.95]], 'ink', 3.5);
  p.line([[-0.08, -0.95], [-0.08, -0.75]], 'ink', 2);
  p.line([[0.08, -0.95], [0.08, -0.75]], 'ink', 2);
  p.line([[-0.25, -0.75], [0.25, -0.75], [0.3, 0.3], [0, 0.55], [-0.3, 0.3]], 'ink', 3, true, 'ink');
  p.line([[-0.12, 0.6], [-0.18, 0.85], [-0.03, 0.68]], 'ink', 2.5);
  p.line([[0.12, 0.6], [0.18, 0.85], [0.03, 0.68]], 'ink', 2.5);
};

/** An owl (उल्लू): round body, big round eyes, ear tufts (stands). */
export const owl: Glyph = p => {
  p.line(arc([0, 0.25], 0.55, 0, 360, 18, 0.7), 'ink', 3, true);
  [-1, 1].forEach(s => {
    p.ring([s * 0.22, -0.1], 0.18, 'ink', 2.5);
    p.ring([s * 0.22, -0.1], 0.06, 'ink', 2, true);
    p.line([[s * 0.45, -0.25], [s * 0.42, -0.58], [s * 0.24, -0.38]], 'ink', 2.5);
    p.line([[s * 0.15, 0.92], [s * 0.15, 1]], 'accent', 3);
  });
  p.line([[-0.08, 0.06], [0, 0.24], [0.08, 0.06]], 'accent', 2.5, true, 'accent');
  p.line(arc([0, 0.5], 0.25, 20, 160, 8), 'ink', 2);
};

/** A peacock (मोर) with its tail open in a fan, an "eye" at the end of every feather (stands). */
export const peacock: Glyph = p => {
  const base: Pt = [-0.05, 0.45];
  for (let i = 0; i < 9; i += 1) {
    const a = ((195 + i * 18.75) * Math.PI) / 180;
    const end: Pt = [base[0] + 0.9 * Math.cos(a), base[1] + 0.9 * Math.sin(a)];
    p.line([base, end], 'primary', 2);
    p.ring(end, 0.08, 'accent', 2, true);
  }
  p.line(arc([0.05, 0.5], 0.28, 0, 360, 14, 0.2), 'primary', 3, true, 'tint');
  p.line([[0.22, 0.42], [0.32, 0.0]], 'primary', 4);
  p.ring([0.34, -0.06], 0.08, 'primary', 3, true);
  p.line([[0.4, -0.06], [0.52, -0.02], [0.4, 0.0]], 'ink', 2, true);
  [-0.08, 0.0, 0.08].forEach(dx => p.line([[0.34 + dx * 0.5, -0.14], [0.34 + dx, -0.3]], 'primary', 1.5));
  p.line([[0.0, 0.68], [-0.03, 1]], 'ink', 2.5);
  p.line([[0.12, 0.68], [0.15, 1]], 'ink', 2.5);
};

/** A hawk (बाज): a perched bird with a hooked beak and strong claws. */
export const hawk: Glyph = p => {
  p.line([[-0.6, 0.3], [-0.2, -0.35], [0.25, -0.4], [0.4, 0.1], [0.1, 0.55], [-0.95, 0.7]], 'ink', 3, true, 'tint');
  p.ring([0.32, -0.5], 0.2, 'ink', 3, true);
  p.line([[0.48, -0.58], [0.7, -0.5], [0.62, -0.32], [0.55, -0.42]], 'accent', 3, true, 'accent');
  p.ring([0.36, -0.55], 0.05, 'ink', 2, true);
  p.line([[0.05, 0.55], [0.05, 0.8], [-0.05, 0.9]], 'ink', 2.5);
  p.line([[0.05, 0.8], [0.15, 0.9]], 'ink', 2.5);
  p.line([[-0.8, 0.9], [0.8, 0.9]], 'ink', 3);
};

/** A swan (हंस) floating, its long neck curved (water line at y = 0.6). */
export const swan: Glyph = p => {
  p.line([[-0.8, 0.2], [0.4, 0.2], [0.55, 0.55], [-0.55, 0.55]], 'ink', 3, true, 'tint');
  p.line([[0.35, 0.25], [0.55, -0.3], [0.45, -0.7], [0.25, -0.75]], 'ink', 3);
  p.ring([0.3, -0.72], 0.1, 'ink', 2.5, true);
  p.line([[0.2, -0.75], [0.0, -0.68], [0.2, -0.65]], 'accent', 2.5, true, 'accent');
  p.line(wave([-1, 0.68], [1, 0.68], 0.05, 3, 24), 'primary', 2.5);
};

/** A heron (बगुला): long legs standing in water, long neck and long pointed beak (stands). */
export const heron: Glyph = p => {
  p.line(arc([-0.1, -0.05], 0.38, 0, 360, 14, 0.22), 'ink', 3, true, 'tint');
  p.line([[0.2, -0.12], [0.35, -0.5], [0.25, -0.75]], 'ink', 3);
  p.ring([0.28, -0.8], 0.08, 'ink', 2.5, true);
  p.line([[0.34, -0.82], [0.8, -0.75], [0.34, -0.74]], 'accent', 2.5, true, 'accent');
  p.line([[-0.15, 0.15], [-0.2, 1]], 'ink', 2.5);
  p.line([[0.0, 0.15], [0.05, 1]], 'ink', 2.5);
  p.line(wave([-0.7, 0.75], [0.7, 0.75], 0.04, 3, 18), 'primary', 2.5);
};

/** A stalk of sugarcane (गन्ना): a jointed stick with leaves at the top (stands). */
export const sugarcane: Glyph = p => {
  p.line([[-0.08, 1], [-0.08, -0.55], [0.08, -0.55], [0.08, 1]], 'primary', 3, true);
  [0.6, 0.2, -0.2].forEach(y => p.line([[-0.12, y], [0.12, y]], 'ink', 2.5));
  p.line([[0, -0.55], [-0.5, -0.95]], 'primary', 2.5);
  p.line([[0, -0.55], [0.45, -0.95]], 'primary', 2.5);
  p.line([[0, -0.55], [0.08, -1]], 'primary', 2.5);
};

/** A pea pod (मटर की फली) opened to show its peas. */
export const peaPod: Glyph = p => {
  p.line(arc([0, 0], 0.95, 0, 360, 20, 0.36), 'primary', 3, true);
  [-0.5, -0.17, 0.17, 0.5].forEach(x => p.ring([x, 0], 0.14, 'primary', 2.5, true));
  p.line([[0.95, 0], [1, -0.25]], 'primary', 2.5);
};

/** A pomegranate (अनार): a round fruit with a little crown. */
export const pomegranate: Glyph = p => {
  p.ring([0, 0.1], 0.7, 'accent', 3, false);
  ([[-0.3, -0.05], [0, -0.15], [0.3, -0.05], [-0.35, 0.3], [0, 0.2], [0.35, 0.3], [-0.15, 0.5], [0.15, 0.5]] as Pt[]).forEach(c => p.ring(c, 0.09, 'accent', 2, true));
  p.line([[-0.25, -0.55], [-0.2, -0.85], [-0.05, -0.65], [0.05, -0.9], [0.15, -0.65], [0.28, -0.85], [0.25, -0.55]], 'ink', 2.5);
};

/** A road (सड़क) going into the distance, with a dashed middle line. */
export const road: Glyph = p => {
  p.line([[-0.95, 1], [-0.15, -0.85]], 'ink', 3);
  p.line([[0.95, 1], [0.15, -0.85]], 'ink', 3);
  ([[0.95, 0.65], [0.45, 0.2], [0.05, -0.2], [-0.3, -0.5]] as Pt[]).forEach(([y0, y1]) => p.line([[0, y0], [0, y1]], 'accent', 3));
};

/** An old two-seater plane with two wings (like the Gypsy Moth), flying right. */
export const plane: Glyph = p => {
  p.line([[-0.95, -0.05], [0.7, -0.12], [0.82, 0], [0.7, 0.12], [-0.95, 0.05]], 'ink', 3, true, 'tint');
  p.line([[-0.25, -0.48], [0.45, -0.48], [0.45, -0.38], [-0.25, -0.38]], 'ink', 3, true, 'tint');
  p.line([[-0.25, 0.2], [0.45, 0.2], [0.45, 0.3], [-0.25, 0.3]], 'ink', 3, true, 'tint');
  p.line([[-0.1, -0.38], [-0.1, -0.1]], 'ink', 2);
  p.line([[0.3, -0.38], [0.3, -0.1]], 'ink', 2);
  p.line([[0.9, -0.35], [0.9, 0.35]], 'accent', 3);
  p.line([[-0.95, -0.05], [-1, -0.42], [-0.75, -0.08]], 'ink', 3, true);
  p.ring([0.15, 0.48], 0.09, 'ink', 2.5);
  p.ring([-0.05, -0.2], 0.07, 'ink', 2);
  p.ring([-0.45, -0.18], 0.07, 'ink', 2);
};

/** A dustbin (कूड़ेदान) with a lid (stands). */
export const dustbin: Glyph = p => {
  p.line([[-0.6, -0.55], [0.6, -0.55], [0.45, 1], [-0.45, 1]], 'ink', 3, true);
  p.line([[-0.7, -0.7], [0.7, -0.7]], 'ink', 4);
  p.line([[-0.15, -0.85], [0.15, -0.85]], 'ink', 3);
};

/** A coin (सिक्का): a gold disc with a rim. */
export const coin: Glyph = p => {
  p.ring([0, 0], 0.9, 'accent', 3, false);
  p.ring([0, 0], 0.55, 'accent', 2, true);
};

/** A rat or mouse (चूहा): round body, pointed nose, round ear and a long bare tail. Faces right. */
export const rat: Glyph = p => {
  p.line(arc([-0.05, 0.4], 0.55, 180, 360, 14, 0.42).concat([[0.5, 0.4], [0.85, 0.5], [0.5, 0.62], [-0.6, 0.62]]), 'ink', 3, true);
  p.ring([0.25, 0.02], 0.13, 'ink', 2.5);
  p.ring([0.55, 0.32], 0.035, 'ink', 2, true);
  p.line(arc([-0.6, 0.2], 0.4, 90, 250, 10, 0.35), 'ink', 2);
  p.line([[-0.25, 0.62], [-0.3, 0.78]], 'ink', 2);
  p.line([[0.25, 0.62], [0.3, 0.78]], 'ink', 2);
};

/** A few grains (दाने) in a little heap. */
export const grains: Glyph = p => {
  ([[-0.5, 0.5], [-0.2, 0.5], [0.1, 0.5], [0.4, 0.5], [-0.35, 0.2], [-0.05, 0.2], [0.25, 0.2], [-0.2, -0.1], [0.1, -0.1]] as Pt[]).forEach(c =>
    p.line(arc(c, 0.12, 0, 360, 8, 0.08), 'accent', 2.5, true, 'accent'),
  );
};

/** A railway engine with two coaches (रेलगाड़ी), on the rails at y = 1 (stands). */
export const train: Glyph = p => {
  p.line([[-1, 1], [1, 1]], 'ink', 2.5);
  p.line([[0.35, 0.75], [0.35, 0.05], [0.6, 0.05], [0.6, -0.35], [0.8, -0.35], [0.8, 0.05], [0.95, 0.25], [0.95, 0.75]], 'ink', 3, true, 'tint');
  [-0.95, -0.3].forEach(x => {
    p.line([[x, 0.75], [x, 0.0], [x + 0.6, 0.0], [x + 0.6, 0.75]], 'ink', 3, true);
    p.line([[x + 0.1, 0.15], [x + 0.25, 0.15], [x + 0.25, 0.35], [x + 0.1, 0.35]], 'ink', 2, true);
    p.line([[x + 0.35, 0.15], [x + 0.5, 0.15], [x + 0.5, 0.35], [x + 0.35, 0.35]], 'ink', 2, true);
  });
  [-0.8, -0.5, -0.15, 0.15, 0.5, 0.8].forEach(x => p.ring([x, 0.85], 0.12, 'ink', 2.5));
};

/** A ship (जलयान) on the water, with a funnel (water line at y = 0.55). */
export const ship: Glyph = p => {
  p.line([[-0.95, 0.15], [0.95, 0.15], [0.7, 0.55], [-0.75, 0.55]], 'ink', 3, true, 'tint');
  p.line([[-0.5, 0.15], [-0.5, -0.25], [0.45, -0.25], [0.45, 0.15]], 'ink', 3);
  p.line([[0.0, -0.25], [0.0, -0.65], [0.25, -0.65], [0.25, -0.25]], 'accent', 3, true);
  [-0.35, -0.1, 0.2].forEach(x => p.ring([x, -0.05], 0.07, 'ink', 2));
  p.line(wave([-1, 0.68], [1, 0.68], 0.05, 3, 24), 'primary', 2.5);
};

/** A field (खेत) seen from the side: rows of young plants on the ground (ground at y = 1). */
export const field: Glyph = p => {
  p.line([[-1, 1], [1, 1]], 'ink', 2.5);
  [-0.8, -0.4, 0, 0.4, 0.8].forEach(x => {
    p.line([[x, 1], [x, 0.55]], 'primary', 2.5);
    p.line([[x, 0.75], [x - 0.15, 0.55]], 'primary', 2);
    p.line([[x, 0.7], [x + 0.15, 0.5]], 'primary', 2);
  });
};

// ---------------------------------------------------------------------------------------------------
// Chapter 2: बगीचे का घोंघा.

/** A garden wall of bricks with a small round hole (छेद) at the bottom (stands). */
export const wallWithHole: Glyph = p => {
  p.line([[-1, 1], [-1, -0.6], [1, -0.6], [1, 1]], 'ink', 3);
  [-0.2, 0.2, 0.6].forEach(y => p.line([[-1, y], [1, y]], 'grid', 1.5));
  ([[-0.6, -0.6, -0.2], [0.2, -0.6, -0.2], [-0.2, -0.2, 0.2], [0.6, -0.2, 0.2], [-0.6, 0.2, 0.6], [0.2, 0.2, 0.6]] as Array<[number, number, number]>).forEach(([x, y0, y1]) =>
    p.line([[x, y0], [x, y1]], 'grid', 1.5),
  );
  p.line(arc([0, 1], 0.28, 180, 360, 12, 0.3).concat([[0.28, 1]]), 'ink', 3, true, 'ink');
};

/** A big round stone (पत्थर) lying on the ground (stands). */
export const stone: Glyph = p => {
  p.line([[-0.95, 1], [-0.85, 0.3], [-0.4, -0.15], [0.2, -0.2], [0.75, 0.2], [0.95, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.3, 0.35], [0.05, 0.25]], 'grid', 2);
  p.line([[0.3, 0.6], [0.55, 0.5]], 'grid', 2);
};

/** A tall date palm (खजूर का पेड़): a long thin trunk and a crown of long leaves at the very top (stands). */
export const palmTree: Glyph = p => {
  p.line([[-0.06, 1], [-0.02, -0.75], [0.04, -0.75], [0.08, 1]], 'ink', 3, true);
  [-0.5, 0.2, 0.9].forEach(y => p.line([[-0.06, y], [0.08, y - 0.04]], 'ink', 1.5));
  [160, 200, 240, 300, 340, 20].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.line([[0, -0.78], [0.35 * Math.cos(r), -0.78 + 0.18 * Math.sin(r) - 0.12], [0.7 * Math.cos(r), -0.78 + 0.3 * Math.sin(r) + 0.1]], 'primary', 3);
  });
};

/** A banyan tree (बड़ का पेड़): a very wide crown on a thick trunk, with roots hanging down from its branches (stands). */
export const banyan: Glyph = p => {
  p.line([[-0.18, 1], [-0.14, 0.0], [0.14, 0.0], [0.18, 1]], 'ink', 3, true);
  p.line([...arc([0, -0.15], 1, 180, 360, 22, 0.55), [1, -0.15], [-1, -0.15]], 'primary', 3, true);
  p.line([[-0.14, 0.0], [-0.7, -0.15]], 'ink', 2.5);
  p.line([[0.14, 0.0], [0.7, -0.15]], 'ink', 2.5);
  [-0.85, -0.6, -0.4, 0.4, 0.6, 0.85].forEach((x, i) => p.line([[x, -0.15], [x, 0.55 + (i % 2) * 0.3]], 'ink', 1.5));
};

/** A dry leaf (सूखा पत्ता), curled at the edge. */
export const dryLeaf: Glyph = p => {
  p.line([[-0.9, 0.2], [-0.4, -0.45], [0.3, -0.5], [0.9, 0], [0.3, 0.45], [-0.4, 0.5]], 'accent', 3, true, 'tint');
  p.line([[-1, 0.25], [0.9, 0]], 'accent', 2);
  [-0.4, 0, 0.4].forEach(x => {
    p.line([[x, 0.12 - x * 0.12], [x + 0.25, -0.3]], 'accent', 1.5);
    p.line([[x, 0.12 - x * 0.12], [x + 0.25, 0.35]], 'accent', 1.5);
  });
};

/** A squirrel (गिलहरी) sitting up, with a big bushy tail (faces right, stands). */
export const squirrel: Glyph = p => {
  p.line(arc([0.1, 0.45], 0.32, 0, 360, 14, 0.45), 'ink', 3, true, 'tint');
  p.ring([0.35, -0.12], 0.2, 'ink', 3, true);
  p.line([[0.3, -0.3], [0.32, -0.45], [0.42, -0.3]], 'ink', 2);
  p.ring([0.42, -0.15], 0.04, 'tint', 2, true);
  p.line([[-0.2, 0.75], [-0.6, 0.5], [-0.75, 0.0], [-0.55, -0.5], [-0.25, -0.6], [-0.3, -0.3], [-0.45, 0.05], [-0.3, 0.5], [-0.1, 0.65]], 'ink', 3, true, 'tint');
  p.line([[0.05, 0.9], [0.0, 1]], 'ink', 2.5);
  p.line([[0.25, 0.9], [0.3, 1]], 'ink', 2.5);
};

/** A small flower bed: low plants and two little flowers (ground at y = 1). */
export const flowerBed: Glyph = p => {
  p.line([[-1, 1], [1, 1]], 'ink', 2.5);
  [-0.7, -0.25, 0.25, 0.7].forEach((x, i) => {
    p.line([[x, 1], [x, 0.4]], 'primary', 2.5);
    p.line([[x, 0.75], [x - 0.15, 0.55]], 'primary', 2);
    p.line([[x, 0.7], [x + 0.15, 0.5]], 'primary', 2);
    if (i % 2 === 0) {
      p.ring([x, 0.3], 0.1, 'accent', 2.5, true);
    }
  });
};

// ---------------------------------------------------------------------------------------------------
// Chapter 3: नीम.

/** A neem tree (नीम): a round, leafy crown of small leaf sprays on a strong trunk (stands). */
export const neemTree: Glyph = p => {
  p.line([[-0.14, 1], [-0.1, 0.05], [0.1, 0.05], [0.14, 1]], 'ink', 3, true);
  p.line([[-0.05, 0.3], [-0.45, -0.1]], 'ink', 2.5);
  p.line([[0.05, 0.25], [0.45, -0.15]], 'ink', 2.5);
  p.line(arc([0, -0.3], 0.85, 0, 360, 24, 0.6), 'primary', 3, true);
  ([[-0.5, -0.4], [0, -0.6], [0.5, -0.4], [-0.3, -0.05], [0.3, -0.05], [0, -0.25]] as Pt[]).forEach(([x, y]) => {
    p.line([[x - 0.15, y + 0.06], [x + 0.15, y - 0.06]], 'primary', 1.5);
    [-0.1, 0, 0.1].forEach(t => {
      p.line([[x + t, y - t * 0.4], [x + t - 0.05, y - t * 0.4 - 0.08]], 'primary', 1.5);
      p.line([[x + t, y - t * 0.4], [x + t + 0.05, y - t * 0.4 + 0.08]], 'primary', 1.5);
    });
  });
};

/** A neem leaf spray: a stalk with pairs of thin, toothed leaflets. */
export const neemLeaf: Glyph = p => {
  p.line([[-1, 0.4], [0.9, -0.3]], 'ink', 2);
  [-0.6, -0.2, 0.2, 0.6].forEach(x => {
    const y = 0.4 - ((x + 1) / 1.9) * 0.7;
    [-1, 1].forEach(s => {
      const tip: Pt = [x + 0.1, y + s * 0.42];
      p.line([[x, y], [x + 0.18, y + s * 0.14], tip, [x - 0.05, y + s * 0.18], [x, y]], 'primary', 2, true);
      p.line([[x + 0.06, y + s * 0.2], [x + 0.13, y + s * 0.22]], 'primary', 1);
    });
  });
  p.line([[0.9, -0.3], [1, -0.55], [0.8, -0.45], [0.9, -0.3]], 'primary', 2, true);
};

/** A factory (कारखाना) with a chimney giving out dark smoke (stands). */
export const factory: Glyph = p => {
  p.line([[-0.9, 1], [-0.9, 0.2], [-0.5, 0.45], [-0.5, 0.2], [-0.1, 0.45], [-0.1, 0.2], [0.3, 0.45], [0.3, 1]], 'ink', 3, true);
  p.line([[0.45, 1], [0.45, -0.4], [0.7, -0.4], [0.7, 1]], 'ink', 3);
  p.ring([0.6, -0.6], 0.15, 'ink', 2.5, true);
  p.ring([0.75, -0.85], 0.12, 'ink', 2.5, true);
  p.ring([0.5, -0.95], 0.1, 'ink', 2.5, true);
  [-0.7, -0.3].forEach(x => p.line([[x, 0.65], [x + 0.2, 0.65], [x + 0.2, 0.85], [x, 0.85]], 'ink', 2, true));
};

/** A neem twig used as a toothbrush (दातुन). */
export const datun: Glyph = p => {
  p.line([[-0.9, 0.3], [0.9, -0.3]], 'accent', 4);
  [-0.9, -0.85, -0.8].forEach((x, i) => p.line([[x, 0.3 - i * 0.02], [x - 0.12, 0.42 - i * 0.12]], 'accent', 1.5));
};

/** A string of mango leaves hung over a door (बंदनवार / तोरण). */
export const toran: Glyph = p => {
  p.line([[-1, -0.6], [-0.5, -0.45], [0, -0.4], [0.5, -0.45], [1, -0.6]], 'ink', 2.5);
  [-0.8, -0.48, -0.16, 0.16, 0.48, 0.8].forEach(x => {
    const y = -0.5 + Math.abs(x) * -0.1 + 0.05;
    p.line([[x, y], [x - 0.11, y + 0.3], [x, y + 0.6], [x + 0.11, y + 0.3]], 'primary', 2.5, true);
    p.line([[x, y], [x, y + 0.6]], 'primary', 1);
  });
};

/** A long, pointed mango leaf. */
export const mangoLeaf: Glyph = p => {
  p.line([[-1, 0], [-0.4, -0.28], [0.4, -0.22], [1, 0], [0.4, 0.22], [-0.4, 0.28]], 'primary', 3, true);
  p.line([[-1, 0], [1, 0]], 'primary', 1.5);
};

/** A peepal leaf: shaped like a heart, with a long pointed tip. */
export const peepalLeaf: Glyph = p => {
  p.line([[0, 0.95], [-0.45, 0.35], [-0.75, -0.15], [-0.6, -0.55], [-0.25, -0.62], [0, -0.45], [0.25, -0.62], [0.6, -0.55], [0.75, -0.15], [0.45, 0.35]], 'primary', 3, true);
  p.line([[0, -0.45], [0, -0.95]], 'primary', 2);
  p.line([[0, -0.45], [0, 0.9]], 'primary', 1.5);
};

/** A papaya leaf: big, with deep cuts, like a star. */
export const papayaLeaf: Glyph = p => {
  const pts: Pt[] = [];
  for (let i = 0; i < 14; i += 1) {
    const a = ((i * 360) / 14 - 90) * (Math.PI / 180);
    const r = i % 2 === 0 ? 0.95 : 0.4;
    pts.push([r * Math.cos(a), r * Math.sin(a) * 0.9]);
  }
  p.line(pts, 'primary', 3, true);
  p.line([[0, 0], [0, 1]], 'primary', 2);
};

/** A coconut leaf: long thin strips along a midrib, like a paper fan. */
export const coconutLeaf: Glyph = p => {
  p.line([[-0.95, 0.8], [0.9, -0.7]], 'primary', 2.5);
  for (let i = 1; i < 9; i += 1) {
    const t = i / 9;
    const x = -0.95 + 1.85 * t;
    const y = 0.8 - 1.5 * t;
    p.line([[x, y], [x - 0.15, y - 0.45]], 'primary', 1.5);
    p.line([[x, y], [x + 0.4, y + 0.2]], 'primary', 1.5);
  }
};

/** A semal leaf: five leaflets spread like the fingers of a hand. */
export const semalLeaf: Glyph = p => {
  p.line([[0, 0.5], [0, 1]], 'primary', 2);
  [-60, -30, 0, 30, 60].forEach(a => {
    const r = ((a - 90) * Math.PI) / 180;
    const tip: Pt = [0.9 * Math.cos(r), 0.5 + 0.9 * Math.sin(r)];
    const side: Pt = [-Math.sin(r) * 0.12, Math.cos(r) * 0.12];
    const mid: Pt = [0.45 * Math.cos(r), 0.5 + 0.45 * Math.sin(r)];
    p.line([[0, 0.5], [mid[0] + side[0], mid[1] + side[1]], tip, [mid[0] - side[0], mid[1] - side[1]]], 'primary', 2.5, true);
  });
};

/** A kachnar leaf: two round lobes joined, like a camel’s foot. */
export const kachnarLeaf: Glyph = p => {
  p.line([[0, 0.8], ...arc([-0.38, -0.05], 0.42, 90, 300, 10), [0, -0.35], ...arc([0.38, -0.05], 0.42, 240, 450, 10), [0, 0.8]], 'primary', 3, true);
  p.line([[0, 0.8], [0, 1]], 'primary', 2);
};

/** A cactus (नागफनी) with thorns (stands). */
export const cactus: Glyph = p => {
  p.line([[-0.2, 1], [-0.2, -0.8], [0.2, -0.8], [0.2, 1]], 'primary', 3, true);
  p.line([[-0.2, 0.1], [-0.6, 0.1], [-0.6, -0.4]], 'primary', 3);
  p.line([[0.2, 0.3], [0.6, 0.3], [0.6, -0.2]], 'primary', 3);
  ([[-0.3, -0.5], [0.3, -0.3], [-0.3, 0.4], [0.3, 0.7], [-0.7, -0.2], [0.7, 0.0]] as Pt[]).forEach(([x, y]) => p.line([[x, y], [x + (x < 0 ? -0.12 : 0.12), y - 0.08]], 'ink', 1.5));
};

/** A banana leaf, very big, used as a plate. */
export const bananaLeaf: Glyph = p => {
  p.line([[-1, 0.1], [-0.6, -0.45], [0.5, -0.5], [1, -0.1], [0.6, 0.4], [-0.5, 0.45]], 'primary', 3, true);
  p.line([[-1, 0.1], [1, -0.1]], 'primary', 2);
  [-0.5, -0.1, 0.3].forEach(x => {
    p.line([[x, 0.05 - x * 0.1], [x + 0.12, -0.38]], 'primary', 1);
    p.line([[x, 0.05 - x * 0.1], [x + 0.12, 0.36]], 'primary', 1);
  });
};

/** Tiny tamarind leaflets on a stalk, next to a fingertip for size. */
export const tamarindLeaf: Glyph = p => {
  p.line([[-0.9, 0.2], [0.9, -0.2]], 'ink', 2);
  for (let i = 0; i < 9; i += 1) {
    const x = -0.75 + i * 0.18;
    const y = 0.17 - (x + 0.9) * 0.22;
    p.ring([x, y - 0.1], 0.05, 'primary', 1.5);
    p.ring([x, y + 0.1], 0.05, 'primary', 1.5);
  }
};

/** A tulsi plant: small round leaves in pairs up a stem, in a pot (stands). */
export const tulsi: Glyph = p => {
  p.line([[-0.45, 0.4], [0.45, 0.4], [0.35, 1], [-0.35, 1]], 'ink', 3, true);
  p.line([[0, 0.4], [0, -0.8]], 'primary', 2.5);
  [0.1, -0.2, -0.5].forEach(y => {
    p.line(arc([-0.2, y], 0.15, 0, 360, 10, 0.1), 'primary', 2, true);
    p.line(arc([0.2, y], 0.15, 0, 360, 10, 0.1), 'primary', 2, true);
  });
  p.line(arc([0, -0.85], 0.08, 0, 360, 8, 0.12), 'primary', 2, true);
};

/** Half a coconut showing the white kernel (गरी). */
export const coconutHalf: Glyph = p => {
  p.line([...arc([0, -0.1], 0.9, 0, 180, 16, 0.75), [0.9, -0.1]], 'ink', 3.5, true);
  p.line([...arc([0, -0.1], 0.7, 0, 180, 14, 0.55), [0.7, -0.1]], 'ink', 2);
};

/** A wristwatch (हाथ घड़ी). */
export const wristwatch: Glyph = p => {
  p.line([[-0.25, -1], [-0.25, -0.5]], 'ink', 3);
  p.line([[0.25, -1], [0.25, -0.5]], 'ink', 3);
  p.line([[-0.25, 1], [-0.25, 0.5]], 'ink', 3);
  p.line([[0.25, 1], [0.25, 0.5]], 'ink', 3);
  p.ring([0, 0], 0.5, 'ink', 3);
  p.line([[0, 0], [0, -0.32]], 'ink', 2.5);
  p.line([[0, 0], [0.22, 0.1]], 'accent', 2.5);
};

/** A map (मानचित्र): a sheet with a coastline, a river and a dot for a city. */
export const mapSheet: Glyph = p => {
  p.line([[-0.95, -0.7], [0.95, -0.7], [0.95, 0.7], [-0.95, 0.7]], 'ink', 3, true);
  p.line([[-0.5, -0.7], [-0.3, -0.3], [-0.45, 0.1], [-0.2, 0.4], [-0.3, 0.7]], 'ink', 2);
  p.line(wave([-0.95, 0.5], [-0.55, 0.6], 0.04, 1.5, 10), 'primary', 2);
  p.line([[0.6, -0.7], [0.3, -0.2], [0.45, 0.2], [0.1, 0.7]], 'primary', 2.5);
  p.ring([0.0, -0.15], 0.06, 'accent', 2, true);
};

/** A flower pot (गमला): a wide rim on a tapering pot (stands). */
export const flowerPot: Glyph = p => {
  p.line([[-0.8, -0.5], [0.8, -0.5], [0.8, -0.3], [-0.8, -0.3]], 'ink', 3, true);
  p.line([[-0.7, -0.3], [0.7, -0.3], [0.5, 1], [-0.5, 1]], 'ink', 3, true);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 4: हमारा आहार.

/** A potato (आलू): a lumpy oval with eyes. */
export const potato: Glyph = p => {
  p.line([[-0.9, 0], [-0.7, -0.45], [-0.1, -0.6], [0.5, -0.5], [0.9, -0.1], [0.8, 0.35], [0.2, 0.55], [-0.5, 0.5]], 'ink', 3, true);
  ([[-0.4, -0.1], [0.2, 0.1], [0.5, -0.25]] as Pt[]).forEach(c => p.ring(c, 0.05, 'ink', 1.5, true));
};

/** A tomato (टमाटर): round, with a small star of leaves on top. */
export const tomato: Glyph = p => {
  p.line(arc([0, 0.1], 0.85, 0, 360, 22, 0.75), 'ink', 3, true);
  [-50, -20, 20, 50].forEach(a => {
    const r = (a - 90) * (Math.PI / 180);
    p.line([[0, -0.45], [0.35 * Math.cos(r), -0.45 + 0.3 * Math.sin(r) + 0.2]], 'primary', 2.5);
  });
  p.line([[0, -0.45], [0, -0.75]], 'primary', 2.5);
};

/** A long gourd or cucumber (लौकी, खीरा, परवल, तोरई): a long, slightly bent shape with stripes. */
export const gourd: Glyph = p => {
  p.line([[-0.95, -0.1], [-0.6, -0.35], [0.4, -0.3], [0.9, -0.05], [0.95, 0.1], [0.4, 0.3], [-0.6, 0.3], [-0.95, 0.05]], 'primary', 3, true);
  [-0.4, 0, 0.4].forEach(x => p.line([[x - 0.15, -0.05], [x + 0.15, -0.05]], 'primary', 1.5));
  p.line([[0.95, 0.02], [1, -0.2]], 'ink', 2);
};

/** Okra (भिंडी): a thin, ridged pod with a cap. */
export const okra: Glyph = p => {
  p.line([[-0.9, 0], [-0.6, -0.15], [0.7, -0.08], [1, 0], [0.7, 0.08], [-0.6, 0.15]], 'primary', 3, true);
  p.line([[-0.6, 0], [0.8, 0]], 'primary', 1.2);
  p.line([[-0.9, 0], [-1, -0.1]], 'ink', 2);
};

/** Bitter gourd (करेला): a pointed gourd covered in bumps. */
export const karela: Glyph = p => {
  p.line([[-1, 0], [-0.5, -0.28], [0.4, -0.25], [0.9, 0], [0.4, 0.25], [-0.5, 0.28]], 'primary', 3, true);
  for (let i = 0; i < 5; i += 1) {
    const x = -0.55 + i * 0.27;
    p.ring([x, -0.08], 0.05, 'primary', 1.5);
    p.ring([x + 0.13, 0.1], 0.05, 'primary', 1.5);
  }
};

/** A watermelon slice (तरबूज): a half circle with a rind and seeds. */
export const watermelon: Glyph = p => {
  p.line([...arc([0, -0.2], 0.95, 0, 180, 18), [-0.95, -0.2]], 'primary', 3.5, true);
  p.line(arc([0, -0.2], 0.75, 0, 180, 16), 'ink', 1.5);
  ([[-0.35, 0.05], [0, 0.2], [0.35, 0.05], [-0.15, 0.3], [0.2, 0.32]] as Pt[]).forEach(c => p.ring(c, 0.04, 'ink', 2, true));
};

/** A muskmelon (खरबूज): round with lines from top to bottom. */
export const melon: Glyph = p => {
  p.ring([0, 0], 0.8, 'accent', 3);
  [-0.4, 0, 0.4].forEach(x => p.line(arc([0, 0], 0.8, -90, 90, 10).map(([px, py]) => [px * (x / 0.8) * 1.8 * 0.5, py] as Pt), 'accent', 1.5));
};

/** A mango (आम): a kidney shape with a stalk and a leaf. */
export const mangoFruit: Glyph = p => {
  p.line([[-0.2, -0.75], [0.4, -0.6], [0.75, -0.1], [0.6, 0.5], [0.1, 0.8], [-0.45, 0.55], [-0.6, 0], [-0.5, -0.5]], 'accent', 3, true);
  p.line([[-0.2, -0.75], [-0.15, -0.95]], 'ink', 2);
  p.line([[-0.15, -0.9], [0.3, -1], [0.55, -0.85], [0.1, -0.8], [-0.15, -0.9]], 'primary', 2, true);
};

/** A guava (अमरूद): round with a little crown at the bottom. */
export const guava: Glyph = p => {
  p.line(arc([0, 0], 0.75, 0, 360, 20, 0.7), 'primary', 3, true);
  p.line([[-0.1, 0.7], [0, 0.85], [0.1, 0.7]], 'primary', 2);
  p.line([[0, -0.7], [0.05, -0.9]], 'ink', 2);
};

/** A papaya (पपीता): long and pear-shaped. */
export const papaya: Glyph = p => {
  p.line([[0, -0.95], [0.3, -0.7], [0.5, 0], [0.45, 0.6], [0, 0.9], [-0.45, 0.6], [-0.5, 0], [-0.3, -0.7]], 'accent', 3, true);
  p.line([[0, -0.6], [0, 0.7]], 'accent', 1);
};

/** A radish (मूली): a long white root with leaves on top. */
export const radish: Glyph = p => {
  p.line([[-0.25, -0.3], [0.25, -0.3], [0.15, 0.4], [0, 1], [-0.15, 0.4]], 'ink', 3, true);
  p.line([[0, -0.3], [-0.35, -0.95]], 'primary', 2.5);
  p.line([[0, -0.3], [0, -1]], 'primary', 2.5);
  p.line([[0, -0.3], [0.35, -0.95]], 'primary', 2.5);
};

/** A bunch of spinach (पालक): broad leaves on stalks, tied together. */
export const spinach: Glyph = p => {
  ([-0.5, 0, 0.5] as const).forEach(x => {
    p.line([[x * 0.3, 0.9], [x, -0.1]], 'primary', 2);
    p.line([[x, -0.1], [x - 0.28, -0.55], [x, -0.95], [x + 0.28, -0.55]], 'primary', 2.5, true);
  });
  p.line([[-0.25, 0.55], [0.25, 0.55]], 'ink', 3);
};

/** A corn cob (भुट्टा) in its green husk. */
export const corn: Glyph = p => {
  p.line([[0, -0.95], [0.3, -0.6], [0.32, 0.4], [0, 0.7], [-0.32, 0.4], [-0.3, -0.6]], 'accent', 3, true);
  for (let i = 0; i < 4; i += 1) {
    const y = -0.5 + i * 0.25;
    p.line([[-0.25, y], [0.25, y]], 'accent', 1);
  }
  p.line([[0, 0.7], [-0.5, 0.1], [-0.45, 0.95], [0, 0.7]], 'primary', 2.5, true);
  p.line([[0, 0.7], [0.5, 0.1], [0.45, 0.95], [0, 0.7]], 'primary', 2.5, true);
};

/** An onion (प्याज): round with a pointed top and roots. */
export const onion: Glyph = p => {
  p.line([[0, -0.95], [0.15, -0.55], [0.7, -0.15], [0.65, 0.45], [0, 0.75], [-0.65, 0.45], [-0.7, -0.15], [-0.15, -0.55]], 'ink', 3, true);
  p.line([[0, -0.5], [0, 0.7]], 'ink', 1);
  [-0.15, 0, 0.15].forEach(x => p.line([[x * 0.5, 0.75], [x, 0.95]], 'ink', 1.5));
};

/** A bowl of curd or dal: a bowl with a filled top. */
export const filledBowl: Glyph = p => {
  p.line([...arc([0, -0.1], 0.9, 0, 180, 16, 0.7), [-0.9, -0.1]], 'ink', 3, true);
  p.line(arc([0, -0.1], 0.9, 180, 360, 16, 0.18), 'accent', 2, true, 'accent');
};

/** A cold drink bottle with bubbles (कोल्ड ड्रिंक). */
export const coldDrink: Glyph = p => {
  p.line([[-0.12, -1], [0.12, -1], [0.12, -0.7], [0.35, -0.4], [0.35, 1], [-0.35, 1], [-0.35, -0.4], [-0.12, -0.7]], 'ink', 3, true);
  ([[-0.1, 0.2], [0.12, 0.5], [-0.05, 0.75]] as Pt[]).forEach(c => p.ring(c, 0.06, 'ink', 1.5));
  p.line([[-0.35, -0.1], [0.35, -0.1]], 'ink', 1.5);
};

/** A plant with its parts labelled by position: roots, stem, leaves, flower, fruit (stands). */
export const plantParts: Glyph = p => {
  p.line([[0, 0.4], [0, -0.75]], 'primary', 3);
  p.line([[0, -0.1], [-0.45, -0.3], [-0.75, -0.2], [-0.45, -0.05], [0, -0.1]], 'primary', 2.5, true);
  p.line([[0, 0.1], [0.45, -0.05], [0.75, 0.05], [0.45, 0.2], [0, 0.1]], 'primary', 2.5, true);
  p.ring([0, -0.85], 0.12, 'accent', 2.5, true);
  [0, 72, 144, 216, 288].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.ring([0.22 * Math.cos(r), -0.85 + 0.22 * Math.sin(r)], 0.1, 'accent', 2);
  });
  p.line([[0, -0.4], [0.35, -0.5]], 'primary', 2);
  p.ring([0.42, -0.5], 0.09, 'accent', 2.5, true);
  p.line([[-1, 0.4], [1, 0.4]], 'grid', 2);
  p.line([[0, 0.4], [0, 0.95]], 'ink', 2);
  p.line([[0, 0.55], [-0.3, 0.85]], 'ink', 1.5);
  p.line([[0, 0.55], [0.3, 0.85]], 'ink', 1.5);
  p.line([[0, 0.7], [-0.18, 0.95]], 'ink', 1.5);
  p.line([[0, 0.7], [0.18, 0.95]], 'ink', 1.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 5: आसमान गिरा. Side-view animals face right and stand on y = 1.

/** A rabbit (खरगोश): a round body, a small head and two long ears (stands). */
export const rabbit: Glyph = p => {
  p.line(arc([-0.15, 0.55], 0.5, 0, 360, 18, 0.42), 'ink', 3, true);
  p.ring([0.45, 0.2], 0.22, 'ink', 3);
  p.line([[0.4, 0], [0.3, -0.6], [0.42, -0.62], [0.5, -0.02]], 'ink', 2.5, true);
  p.line([[0.52, 0.02], [0.62, -0.55], [0.72, -0.5], [0.6, 0.05]], 'ink', 2.5, true);
  p.ring([0.52, 0.16], 0.03, 'ink', 2, true);
  p.ring([-0.68, 0.5], 0.1, 'ink', 2.5);
  p.line([[0.1, 0.95], [0.3, 1]], 'ink', 2.5);
  p.line([[-0.45, 0.95], [-0.2, 1]], 'ink', 2.5);
};

/** A fox (लोमड़ी): a long body, pointed snout and ears, and a big bushy tail (stands). */
export const fox: Glyph = p => {
  p.line([[-0.55, 0.15], [0.35, 0.1], [0.45, 0.55], [-0.55, 0.55]], 'accent', 3, true);
  p.line([[0.35, 0.1], [0.5, -0.2], [0.95, -0.02], [0.55, 0.15]], 'accent', 3, true);
  p.line([[0.5, -0.2], [0.52, -0.45], [0.66, -0.15]], 'accent', 2.5);
  p.ring([0.62, -0.08], 0.03, 'ink', 2, true);
  p.line([[-0.55, 0.3], [-0.85, 0.05], [-1, 0.35], [-0.85, 0.6], [-0.55, 0.5]], 'accent', 3, true);
  [-0.45, -0.25, 0.2, 0.38].forEach(x => p.line([[x, 0.55], [x, 1]], 'accent', 2.5));
};

/** A bear (भालू): a big round body, a round head with round ears (stands). */
export const bear: Glyph = p => {
  p.line(arc([-0.1, 0.35], 0.7, 0, 360, 22, 0.45), 'ink', 3.5, true);
  p.ring([0.6, -0.05], 0.28, 'ink', 3.5);
  p.ring([0.5, -0.35], 0.09, 'ink', 3);
  p.ring([0.75, -0.33], 0.09, 'ink', 3);
  p.ring([0.72, -0.08], 0.03, 'ink', 2, true);
  p.ring([0.86, 0.02], 0.05, 'ink', 2, true);
  [-0.6, -0.35, 0.15, 0.4].forEach(x => p.line([[x, 0.7], [x, 1]], 'ink', 4));
};

/** A lion (शेर): a body with a tufted tail and a big mane round the head (stands). */
export const lion: Glyph = p => {
  p.line([[-0.6, 0.15], [0.3, 0.15], [0.35, 0.6], [-0.6, 0.6]], 'accent', 3, true);
  for (let i = 0; i < 12; i += 1) {
    const a = (i * 30 * Math.PI) / 180;
    p.line([[0.5 + 0.28 * Math.cos(a), -0.1 + 0.28 * Math.sin(a)], [0.5 + 0.42 * Math.cos(a), -0.1 + 0.42 * Math.sin(a)]], 'accent', 2.5);
  }
  p.ring([0.5, -0.1], 0.26, 'accent', 3);
  p.ring([0.58, -0.16], 0.03, 'ink', 2, true);
  p.line([[0.6, 0], [0.7, -0.02]], 'ink', 2);
  p.line([[-0.6, 0.25], [-0.85, 0], [-0.9, -0.2]], 'accent', 2.5);
  p.ring([-0.9, -0.25], 0.07, 'accent', 2.5, true);
  [-0.5, -0.28, 0.12, 0.3].forEach(x => p.line([[x, 0.6], [x, 1]], 'accent', 3));
};

/** A big jackfruit (कटहल), covered in little spikes. */
export const jackfruit: Glyph = p => {
  p.line(arc([0, 0.05], 0.7, 0, 360, 22, 0.9), 'primary', 3, true);
  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 3; c += 1) {
      const x = -0.35 + c * 0.35;
      const y = -0.35 + r * 0.38;
      p.line([[x - 0.06, y + 0.05], [x, y - 0.05], [x + 0.06, y + 0.05]], 'primary', 1.5);
    }
  }
  p.line([[0, -0.6], [0, -0.9]], 'ink', 2.5);
};

/** An open window (खिड़की) with its shutter swung out. */
export const openWindow: Glyph = p => {
  p.line([[-0.6, -0.8], [0.6, -0.8], [0.6, 0.8], [-0.6, 0.8]], 'ink', 3, true);
  p.line([[-0.6, -0.8], [-0.95, -0.6], [-0.95, 0.95], [-0.6, 0.8]], 'ink', 2.5, true);
  p.line([[0, -0.8], [0, 0.8]], 'grid', 1.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 6: जयपुर से पत्र. Buildings stand on y = 1.

/** A letter in an envelope (लिफ़ाफ़ा): a rectangle with a flap and a stamp box. */
export const envelope: Glyph = p => {
  p.line([[-0.95, -0.6], [0.95, -0.6], [0.95, 0.6], [-0.95, 0.6]], 'ink', 3, true);
  p.line([[-0.95, -0.6], [0, 0.1], [0.95, -0.6]], 'ink', 2.5);
  p.line([[0.55, -0.5], [0.85, -0.5], [0.85, -0.15], [0.55, -0.15]], 'accent', 2, true);
};

/** A sheet of letter paper with lines of writing. */
export const letterSheet: Glyph = p => {
  p.line([[-0.7, -0.95], [0.7, -0.95], [0.7, 0.95], [-0.7, 0.95]], 'ink', 3, true);
  [-0.6, -0.35, -0.1, 0.15, 0.4].forEach((y, i) => p.line([[-0.5, y], [i === 0 ? 0 : 0.5, y]], 'grid', 2));
  p.line([[0.1, 0.7], [0.5, 0.7]], 'grid', 2);
};

/** Hawa Mahal (हवामहल): a tall, stepped front full of small windows (stands). */
export const hawaMahal: Glyph = p => {
  p.line([[-0.9, 1], [-0.9, 0.2], [-0.6, 0.2], [-0.6, -0.3], [-0.3, -0.3], [-0.3, -0.8], [0.3, -0.8], [0.3, -0.3], [0.6, -0.3], [0.6, 0.2], [0.9, 0.2], [0.9, 1]], 'accent', 3, true);
  for (let r = 0; r < 4; r += 1) {
    const y = -0.6 + r * 0.42;
    const half = r === 0 ? 0.2 : r === 1 ? 0.45 : 0.75;
    for (let x = -half; x <= half + 0.01; x += 0.25) {
      p.line(arc([x, y + 0.08], 0.07, 180, 360, 6), 'accent', 1.5);
      p.line([[x - 0.07, y + 0.08], [x - 0.07, y + 0.2], [x + 0.07, y + 0.2], [x + 0.07, y + 0.08]], 'accent', 1.5);
    }
  }
};

/** The big sundial of Jantar Mantar (जंतर-मंतर): a tall triangle with steps and a curved scale (stands). */
export const sundial: Glyph = p => {
  p.line([[-0.2, 1], [0.6, 1], [0.6, -0.9]], 'ink', 3, true);
  p.line([[-0.2, 1], [0.6, -0.9]], 'ink', 3);
  for (let i = 1; i < 8; i += 1) {
    const t = i / 8;
    p.line([[-0.2 + 0.8 * t, 1 - 1.9 * t], [-0.12 + 0.8 * t, 1 - 1.9 * t]], 'ink', 1.5);
  }
  p.line(arc([0.6, 0.6], 0.5, 180, 270, 8), 'accent', 2.5);
  p.line(arc([-0.6, 0.6], 0.4, 270, 360, 8), 'accent', 2.5);
};

/** A hill fort (दुर्ग, किला): a long wall with towers and battlements (stands). */
export const fort: Glyph = p => {
  p.line([[-0.95, 1], [-0.95, -0.1], [0.95, -0.1], [0.95, 1]], 'accent', 3);
  [-0.95, -0.2, 0.55].forEach(x => {
    p.line([[x, -0.1], [x, -0.6], [x + 0.4, -0.6], [x + 0.4, -0.1]], 'accent', 3);
    [0, 0.13, 0.26].forEach(d => p.line([[x + d, -0.6], [x + d, -0.72], [x + d + 0.08, -0.72], [x + d + 0.08, -0.6]], 'accent', 2));
  });
  p.line([[-0.12, 1], [-0.12, 0.55], ...arc([0, 0.55], 0.12, 180, 360, 6), [0.12, 1]], 'accent', 2.5);
};

/** A temple (मंदिर) with a pointed top and a flag (stands). */
export const temple: Glyph = p => {
  p.line([[-0.6, 1], [-0.6, 0.2], [0.6, 0.2], [0.6, 1]], 'ink', 3);
  p.line([[-0.45, 0.2], [-0.2, -0.6], [0, -0.85], [0.2, -0.6], [0.45, 0.2]], 'ink', 3);
  p.line([[0, -0.85], [0, -1]], 'ink', 2);
  p.line([[0, -1], [0.25, -0.93], [0, -0.86]], 'accent', 2, true, 'accent');
  p.line([[-0.15, 1], [-0.15, 0.6], [0.15, 0.6], [0.15, 1]], 'ink', 2);
};

/** A museum (संग्रहालय): a building with a triangular roof and pillars (stands). */
export const museum: Glyph = p => {
  p.line([[-0.9, -0.4], [0, -0.9], [0.9, -0.4]], 'ink', 3, true);
  p.line([[-0.9, 1], [0.9, 1]], 'ink', 3);
  p.line([[-0.85, -0.3], [0.85, -0.3]], 'ink', 2.5);
  [-0.65, -0.22, 0.22, 0.65].forEach(x => p.line([[x, -0.3], [x, 1]], 'ink', 3));
};

/** A post box (डाक पेटी) on a pole, with a slot for letters (stands). */
export const postBox: Glyph = p => {
  p.line([[-0.4, 0.3], [-0.4, -0.6], ...arc([0, -0.6], 0.4, 180, 360, 10), [0.4, 0.3]], 'ink', 3, true);
  p.line([[-0.2, -0.35], [0.2, -0.35]], 'ink', 3);
  p.line([[0, 0.3], [0, 1]], 'ink', 3);
  p.line([[-0.25, 1], [0.25, 1]], 'ink', 3);
};

/** A mortar and pestle (ओखली और मूसल). */
export const mortar: Glyph = p => {
  p.line([[-0.5, -0.1], [0.5, -0.1], [0.35, 0.9], [-0.35, 0.9]], 'ink', 3, true);
  p.line([[0.1, 0.1], [0.55, -0.95]], 'accent', 4);
};

/** Charminar (चारमीनार): a square gate with four tall minarets (stands). */
export const charminar: Glyph = p => {
  p.line([[-0.6, 1], [-0.6, -0.2], [0.6, -0.2], [0.6, 1]], 'ink', 3);
  p.line([[-0.3, 1], [-0.3, 0.3], ...arc([0, 0.3], 0.3, 180, 360, 8), [0.3, 1]], 'ink', 2.5);
  [-0.7, 0.7].forEach(x => {
    p.line([[x - 0.08, 1], [x - 0.08, -0.8], [x + 0.08, -0.8], [x + 0.08, 1]], 'ink', 2.5);
    p.line([[x - 0.08, -0.8], [x, -1], [x + 0.08, -0.8]], 'ink', 2.5);
  });
};

/** A bridge (पुल) with two towers and hanging cables over water. */
export const bridge: Glyph = p => {
  p.line([[-1, 0.4], [1, 0.4]], 'ink', 3);
  [-0.5, 0.5].forEach(x => p.line([[x - 0.06, 0.4], [x - 0.06, -0.6], [x + 0.06, -0.6], [x + 0.06, 0.4]], 'ink', 3));
  p.line([[-1, 0.1], [-0.5, -0.6], ...arc([0, -0.6], 0.5, 180, 360, 10, 0.8).map(([x, y]) => [x, -1.2 - y] as Pt), [0.5, -0.6], [1, 0.1]], 'ink', 2);
  p.line(wave([-1, 0.75], [1, 0.75], 0.05, 2, 20), 'primary', 2);
};

/** The Taj Mahal (ताजमहल): a big onion dome on a base, with two thin minarets (stands). */
export const tajMahal: Glyph = p => {
  p.line([[-0.6, 1], [-0.6, 0.1], [0.6, 0.1], [0.6, 1]], 'ink', 3);
  p.line([[-0.35, 0.1], [-0.4, -0.25], [-0.2, -0.6], [0, -0.75], [0.2, -0.6], [0.4, -0.25], [0.35, 0.1]], 'ink', 3);
  p.line([[0, -0.75], [0, -0.95]], 'ink', 2);
  p.line([[-0.2, 1], [-0.2, 0.5], ...arc([0, 0.5], 0.2, 180, 360, 6), [0.2, 1]], 'ink', 2);
  [-0.9, 0.9].forEach(x => p.line([[x - 0.05, 1], [x - 0.05, -0.4], [x, -0.5], [x + 0.05, -0.4], [x + 0.05, 1]], 'ink', 2));
};

/** A cave entrance (गुफा) cut into a rock face (stands). */
export const cave: Glyph = p => {
  p.line([[-1, 1], [-0.8, -0.3], [-0.3, -0.7], [0.4, -0.6], [0.9, -0.2], [1, 1]], 'ink', 3);
  p.line([[-0.35, 1], [-0.35, 0.3], ...arc([0, 0.3], 0.35, 180, 360, 10), [0.35, 1]], 'ink', 3);
  [-0.2, 0.2].forEach(x => p.line([[x, 1], [x, 0.4]], 'ink', 2));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 7: नकली हीरे.

/** A king’s crown (मुकुट): a band with three points, a ball on each point. Its base sits at y = 1. */
export const crown: Glyph = p => {
  p.line([[-0.8, 1], [-0.8, 0.6], [0.8, 0.6], [0.8, 1]], 'accent', 3, true, 'accent');
  p.line([[-0.8, 0.6], [-0.8, -0.4], [-0.4, 0.15], [0, -0.6], [0.4, 0.15], [0.8, -0.4], [0.8, 0.6]], 'accent', 3);
  p.ring([-0.8, -0.55], 0.13, 'accent', 2, true);
  p.ring([0, -0.75], 0.13, 'accent', 2, true);
  p.ring([0.8, -0.55], 0.13, 'accent', 2, true);
};

/** A cut diamond (हीरा): a flat top, slanting sides and a point at the bottom, with facet lines. */
export const diamond: Glyph = p => {
  p.line([[-0.5, -0.6], [0.5, -0.6], [0.9, -0.15], [0, 0.85], [-0.9, -0.15]], 'primary', 3, true);
  p.line([[-0.9, -0.15], [0.9, -0.15]], 'primary', 2);
  p.line([[-0.5, -0.6], [-0.3, -0.15], [0, 0.85], [0.3, -0.15], [0.5, -0.6]], 'primary', 1.5);
  p.line([[0, -0.6], [-0.3, -0.15]], 'primary', 1.5);
  p.line([[0, -0.6], [0.3, -0.15]], 'primary', 1.5);
};

/** A diamond broken into pieces: shows a fake one. */
export const brokenDiamond: Glyph = p => {
  p.line([[-0.6, -0.55], [-0.05, -0.55], [-0.15, 0.1], [-0.05, 0.75], [-0.95, -0.15]], 'ink', 2.5, true);
  p.line([[0.15, -0.55], [0.6, -0.55], [0.95, -0.15], [0.1, 0.75], [0.2, 0.1]], 'ink', 2.5, true);
};

/** A throne (सिंहासन): a high back, a seat and short legs (stands). */
export const throne: Glyph = p => {
  p.line([[-0.5, 0.25], [-0.5, -0.8], ...arc([0, -0.8], 0.5, 180, 360, 10), [0.5, 0.25]], 'accent', 3);
  p.line([[-0.7, 0.25], [0.7, 0.25], [0.7, 0.45], [-0.7, 0.45]], 'accent', 3, true);
  p.line([[-0.6, 0.45], [-0.6, 1]], 'accent', 3);
  p.line([[0.6, 0.45], [0.6, 1]], 'accent', 3);
  p.line([[-0.7, 0.25], [-0.7, -0.05], [-0.5, -0.05]], 'accent', 2.5);
  p.line([[0.7, 0.25], [0.7, -0.05], [0.5, -0.05]], 'accent', 2.5);
};

/** A magnifying glass (आतशी शीशा), as a jeweller uses to check a stone. */
export const magnifier: Glyph = p => {
  p.ring([-0.25, -0.25], 0.55, 'ink', 3);
  p.line([[0.15, 0.15], [0.85, 0.85]], 'ink', 5);
};

/** A swirl of dust (धूल) lifted by the wind. */
export const dustCloud: Glyph = p => {
  p.line(arc([0, 0], 0.8, 200, 520, 24, 0.45), 'grid', 2.5);
  p.line(arc([0.05, 0], 0.5, 220, 520, 18, 0.4), 'grid', 2);
  const specks: Pt[] = [[-0.7, -0.5], [-0.2, -0.7], [0.5, -0.6], [0.8, 0.3], [-0.6, 0.55], [0.2, 0.7]];
  specks.forEach(c => p.ring(c, 0.05, 'ink', 1.5, true));
};
