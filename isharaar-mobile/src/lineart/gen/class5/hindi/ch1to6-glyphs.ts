/**
 * Things the shared kit (`lineart/gen/figures.ts`) does not draw, for the Class 5 Hindi (Veena) lessons and games,
 * chapters 1 to 6. Each is a `Glyph` in the -1..1 box (y down); draw it with `glyph(d, squirrel, { at, size })`.
 * A few small scene helpers that draw with `Draw` directly (a child in bed, the earth lit on one side) sit at the
 * end of each chapter's part. Chapters 7 to 12 of this book have their own file.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, type Glyph } from '@/lineart/gen/figures';
import { face } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import type { Pt } from '@/lineart/scene';

/** Points along a wave from `a` to `b` (amplitude `amp`, `turns` full waves), for wind, streams and vines. */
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
// Chapter 1: किरन.

/** A squirrel (गिलहरी) sitting up, facing right, with a big bushy tail standing up behind it. */
export const squirrel: Glyph = p => {
  p.line([[-0.28, 0.6], [-0.75, 0.3], [-0.95, -0.25], [-0.75, -0.8], [-0.4, -0.9], [-0.3, -0.6], [-0.5, -0.25], [-0.42, 0.2]], 'accent', 3, true, 'tint');
  p.line(arc([0, 0.32], 0.32, 0, 360, 16, 0.48), 'ink', 3, true);
  p.ring([0.3, -0.24], 0.22, 'ink', 3);
  p.line([[0.2, -0.42], [0.24, -0.62], [0.36, -0.44]], 'ink', 2.5);
  p.ring([0.38, -0.27], 0.035, 'ink', 2, true);
  p.line([[0.16, 0.18], [0.36, 0.1]], 'ink', 2.5);
  p.line([[0.02, 0.8], [0.3, 0.82]], 'ink', 2.5);
};

/** A bushy wind: three wavy lines blowing to the right. */
export const wind: Glyph = p => {
  [-0.45, 0, 0.45].forEach((y, i) => p.line(wave([-0.9 + i * 0.1, y], [0.8 - i * 0.15, y], 0.1, 1.5, 16), 'ink', 2.5));
};

/** A window frame with four panes. */
export const windowFrame: Glyph = p => {
  p.line([[-1, -1], [1, -1], [1, 1], [-1, 1]], 'ink', 3, true);
  p.line([[0, -1], [0, 1]], 'ink', 2.5);
  p.line([[-1, 0], [1, 0]], 'ink', 2.5);
};

/** A desk lamp shining to the right (its light is drawn by the lesson). */
export const deskLamp: Glyph = p => {
  p.line([[-0.8, 0.95], [-0.2, 0.95]], 'ink', 3.5);
  p.line([[-0.5, 0.95], [-0.5, 0.1], [-0.1, -0.5]], 'ink', 3);
  p.line([[-0.25, -0.75], [0.25, -0.35], [0.05, -0.15], [-0.35, -0.5]], 'ink', 3, true, 'accent');
};

/** A sapling in a small heap of earth (a tree being planted). */
export const sapling: Glyph = p => {
  p.line([...arc([0, 1], 0.7, 180, 360, 10, 0.3)], 'ink', 3, true);
  p.line([[0, 0.72], [0, -0.3]], 'primary', 3);
  p.line([...arc([-0.3, -0.3], 0.3, 180, 360, 8, 0.18), [0, -0.3]], 'primary', 2.5, true, 'primary');
  p.line([...arc([0.3, -0.05], 0.3, 180, 360, 8, 0.18), [0, -0.05]], 'primary', 2.5, true, 'primary');
};

/** A space station: a box body and two wide solar panels. */
export const spaceStation: Glyph = p => {
  p.line([[-0.25, -0.2], [0.25, -0.2], [0.25, 0.2], [-0.25, 0.2]], 'ink', 3, true);
  p.line([[-0.25, 0], [-0.45, 0]], 'ink', 2.5);
  p.line([[0.25, 0], [0.45, 0]], 'ink', 2.5);
  p.line([[-1, -0.35], [-0.45, -0.35], [-0.45, 0.35], [-1, 0.35]], 'primary', 2.5, true);
  p.line([[0.45, -0.35], [1, -0.35], [1, 0.35], [0.45, 0.35]], 'primary', 2.5, true);
  p.line([[-0.72, -0.35], [-0.72, 0.35]], 'primary', 1.5);
  p.line([[0.72, -0.35], [0.72, 0.35]], 'primary', 1.5);
};

/**
 * A child asleep or awake in bed, the bed `w` wide with its foot at `at` (bottom left corner of the legs).
 * The head lies on a pillow at the left; a blanket covers the body. `awake` opens the eyes; `mood` sets the mouth.
 */
export function childInBed(d: Draw, at: Pt, w: number, o: Opts & { awake?: boolean; mood?: -1 | 0 | 1 } = {}): Draw {
  const { awake = false, mood = 1, ...rest } = o;
  const [x, y] = at;
  const top = y - 34;
  d.line([x, y], [x, top - 26], { stroke: 3.5, ...rest });
  d.line([x + w, y], [x + w, top - 8], { stroke: 3.5, ...rest });
  d.rect([x, top], [x + w, top + 14], { stroke: 3, ...rest });
  d.rect([x + 6, top - 12], [x + 40, top], { role: 'grid', stroke: 2.5, ...rest });
  if (awake) {
    face(d, [x + 26, top - 22], 14, mood, rest);
  } else {
    d.circle([x + 26, top - 22], 14, rest);
    d.path([[x + 18, top - 25], [x + 22, top - 22], [x + 26, top - 25]], { stroke: 2, ...rest });
  }
  d.path(
    [[x + 40, top], [x + 46, top - 20], [x + w * 0.6, top - 26], [x + w - 6, top - 18], [x + w - 2, top]],
    { role: 'primary', stroke: 3, fill: 'tint', ...rest },
  );
  return d;
}

/**
 * The earth as a ball lit from one side: a circle, the night half shaded, a line for the day/night edge.
 * `lit` is the side the light comes from. Labels are the lesson's.
 */
export function earthLit(d: Draw, at: Pt, r: number, lit: 'left' | 'right', o: Opts = {}): Draw {
  const [cx, cy] = at;
  const half = lit === 'left' ? arc([cx, cy], r, -90, 90, 16) : arc([cx, cy], r, 90, 270, 16);
  d.circle(at, r, { stroke: 3, ...o });
  d.poly(half, { role: 'ink', fill: 'ink', fillOpacity: 0.28, stroke: 1.5, ...o });
  d.line([cx, cy - r], [cx, cy + r], { role: 'grid', stroke: 2, ...o });
  return d;
}

// ---------------------------------------------------------------------------------------------------
// Chapter 2: न्याय की कुर्सी.

/** A low grassy mound (टीला). Stands: y = 1 is the ground. */
export const mound: Glyph = p => {
  p.line([[-1, 1], ...arc([0, 1], 0.9, 180, 360, 16, 0.75).slice(1, -1), [1, 1]], 'ink', 3);
  [-0.5, -0.1, 0.35].forEach((x, i) => p.line([[x, 0.55 - (i === 1 ? 0.2 : 0)], [x + 0.06, 0.42 - (i === 1 ? 0.2 : 0)]], 'primary', 2));
};

/** A big smooth stone (शिला), flat on top. */
export const stone: Glyph = p => {
  p.line([[-0.9, 0.5], [-0.8, -0.1], [-0.4, -0.35], [0.45, -0.35], [0.85, -0.05], [0.92, 0.5]], 'ink', 3, true, 'tint');
  p.line([[-0.5, -0.15], [0.3, -0.15]], 'grid', 2);
};

/** A small winged figure, as carved on the throne’s legs (a statue that can fly). */
export const wingedStatue: Glyph = p => {
  p.ring([0, -0.55], 0.2, 'ink', 2.5);
  p.line([[0, -0.35], [0.25, 0.7], [-0.25, 0.7]], 'ink', 2.5, true);
  p.line([[-0.08, -0.15], [-0.6, -0.6], [-0.85, -0.2], [-0.5, 0.05], [-0.12, 0.05]], 'accent', 2.5, true, 'tint');
  p.line([[0.08, -0.15], [0.6, -0.6], [0.85, -0.2], [0.5, 0.05], [0.12, 0.05]], 'accent', 2.5, true, 'tint');
};

/** A royal throne (सिंहासन): a tall carved back, a seat, and four legs with a small winged figure on each front leg. */
export const throne: Glyph = p => {
  p.line([[-0.55, 0.05], [-0.55, -0.75], ...arc([0, -0.75], 0.55, 180, 360, 12, 0.3), [0.55, 0.05]], 'accent', 3);
  p.line(arc([0, -0.55], 0.2, 0, 360, 12), 'accent', 2);
  p.line([[-0.8, 0.05], [0.8, 0.05], [0.8, 0.25], [-0.8, 0.25]], 'ink', 3, true, 'tint');
  [-0.7, 0.7].forEach(x => p.line([[x, 0.25], [x, 1]], 'ink', 3.5));
  [-0.7, 0.7].forEach(x => {
    p.ring([x, 0.45], 0.08, 'accent', 2);
    p.line([[x - 0.2, 0.5], [x, 0.58], [x + 0.2, 0.5]], 'accent', 2);
  });
  [-0.8, 0.8].forEach(x => p.line([[x, 0.05], [x, -0.25]], 'ink', 2.5));
};

/** A chair (कुर्सी), side-on. Stands. */
export const chair: Glyph = p => {
  p.line([[-0.45, -1], [-0.45, 1]], 'ink', 3);
  p.line([[-0.45, 0.1], [0.5, 0.1], [0.5, 1]], 'ink', 3);
  p.line([[-0.45, -0.4], [-0.25, -0.4]], 'ink', 2);
};

/** A woven bed on four legs (चारपाई), seen from the side, with criss-cross weaving. Stands. */
export const charpai: Glyph = p => {
  p.line([[-1, 0.1], [1, 0.1], [1, 0.3], [-1, 0.3]], 'ink', 3, true);
  [-0.9, 0.9].forEach(x => p.line([[x, 0.3], [x, 1]], 'ink', 3.5));
  for (let i = 0; i < 6; i += 1) {
    const x = -0.85 + i * 0.32;
    p.line([[x, 0.12], [x + 0.18, 0.28]], 'accent', 1.5);
  }
};

/** A round stool of reed (मूढ़ा): narrow waist, flat top. Stands. */
export const mooda: Glyph = p => {
  p.line([[-0.6, -0.3], [-0.3, 0.35], [-0.6, 1], [0.6, 1], [0.3, 0.35], [0.6, -0.3]], 'ink', 3, true, 'tint');
  p.line(arc([0, -0.3], 0.6, 0, 360, 16, 0.14), 'ink', 3, true);
  p.line([[-0.45, 0], [0.45, 0.7]], 'accent', 1.5);
  p.line([[0.45, 0], [-0.45, 0.7]], 'accent', 1.5);
};

/** A low flat wooden seat (पीढ़ा) on short legs. Stands. */
export const peedha: Glyph = p => {
  p.line([[-0.9, 0.45], [0.9, 0.45], [0.9, 0.65], [-0.9, 0.65]], 'ink', 3, true, 'tint');
  [-0.7, 0.7].forEach(x => p.line([[x, 0.65], [x, 1]], 'ink', 3.5));
};

/** A floor rug with stripes (दरी), seen slightly from above. */
export const dari: Glyph = p => {
  p.line([[-0.85, -0.35], [0.85, -0.35], [1, 0.35], [-1, 0.35]], 'ink', 3, true);
  [-0.15, 0.1].forEach(y => p.line([[-0.9 + (0.35 - y) * 0.2, y], [0.9 - (0.35 - y) * 0.2, y]], 'primary', 2.5));
  p.line([[-0.95, 0.2], [0.95, 0.2]], 'accent', 2.5);
};

/** A long jute strip (टाट पट्टी) that children sit on in a row. */
export const tatPatti: Glyph = p => {
  p.line([[-1, -0.15], [1, -0.15], [1, 0.15], [-1, 0.15]], 'ink', 3, true, 'tint');
  for (let i = 0; i < 9; i += 1) {
    p.line([[-0.9 + i * 0.22, -0.15], [-0.9 + i * 0.22, 0.15]], 'grid', 1.5);
  }
};

/** A slice of watermelon (तरबूज): green rind, the flesh, black seeds. */
export const melonSlice: Glyph = p => {
  p.line([...arc([0, -0.3], 0.9, 0, 180, 16), [0.9, -0.3]], 'primary', 4, true, 'accent');
  p.line(arc([0, -0.3], 0.72, 0, 180, 16), 'primary', 2);
  ([[-0.4, 0], [0, 0.15], [0.4, 0], [-0.15, 0.05], [0.2, -0.1]] as Pt[]).forEach(c => p.ring(c, 0.05, 'ink', 2, true));
};

/** A peacock (मोर) with its tail feathers spread, each ending in an “eye”. Stands. */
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

/** A stick of sugarcane (गन्ना) with its joints and leaves. Stands. */
export const sugarcane: Glyph = p => {
  p.line([[-0.08, 1], [-0.08, -0.55], [0.08, -0.55], [0.08, 1]], 'primary', 3, true);
  [0.6, 0.2, -0.2].forEach(y => p.line([[-0.12, y], [0.12, y]], 'ink', 2.5));
  p.line([[0, -0.55], [-0.5, -0.95]], 'primary', 2.5);
  p.line([[0, -0.55], [0.45, -0.95]], 'primary', 2.5);
  p.line([[0, -0.55], [0.08, -1]], 'primary', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 3: चाँद का कुरता.

/** A loose, long kurta (झिंगोला) with wide sleeves, front view. */
export const kurta: Glyph = p => {
  p.line([[-0.25, -0.9], [-0.95, -0.55], [-0.75, -0.15], [-0.45, -0.3], [-0.5, 0.95], [0.5, 0.95], [0.45, -0.3], [0.75, -0.15], [0.95, -0.55], [0.25, -0.9]], 'ink', 3, true, 'tint');
  p.line([[-0.25, -0.9], [0, -0.6], [0.25, -0.9]], 'ink', 2.5);
  p.line([[0, -0.6], [0, -0.1]], 'grid', 2);
  [-0.45, -0.25].forEach(y => p.ring([0.08, y], 0.04, 'ink', 2, true));
};

/** A woollen sweater with ribbed cuffs and hem. */
export const sweater: Glyph = p => {
  p.line([[-0.3, -0.85], [-0.9, -0.5], [-0.95, 0.6], [-0.65, 0.6], [-0.6, -0.15], [-0.6, 0.85], [0.6, 0.85], [0.6, -0.15], [0.65, 0.6], [0.95, 0.6], [0.9, -0.5], [0.3, -0.85]], 'primary', 3, true, 'tint');
  p.line(arc([0, -0.85], 0.3, 0, 180, 8, 0.2), 'primary', 2.5);
  [0.68, 0.76].forEach(y => p.line([[-0.6, y], [0.6, y]], 'primary', 1.5));
  for (let i = 0; i < 5; i += 1) {
    p.line([[-0.4 + i * 0.2, -0.3], [-0.3 + i * 0.2, -0.15], [-0.4 + i * 0.2, 0]], 'primary', 1.5);
  }
};

/** A woollen cap with a bobble. */
export const woolCap: Glyph = p => {
  p.line([[-0.8, 0.5], ...arc([0, 0.5], 0.8, 180, 360, 14, 0.9), [0.8, 0.5]], 'accent', 3, true, 'tint');
  p.line([[-0.85, 0.5], [0.85, 0.5], [0.85, 0.8], [-0.85, 0.8]], 'accent', 3, true);
  p.ring([0, -0.55], 0.15, 'accent', 3, true);
};

/** A long scarf (मफ़लर) hanging down, with a fringe. */
export const scarf: Glyph = p => {
  p.line([[-0.7, -0.7], [0.7, -0.7], [0.7, -0.4], [-0.7, -0.4]], 'primary', 3, true, 'tint');
  p.line([[0.2, -0.4], [0.2, 0.75], [0.55, 0.75], [0.55, -0.4]], 'primary', 3, true, 'tint');
  [0.25, 0.35, 0.45].forEach(x => p.line([[x + 0.02, 0.75], [x + 0.02, 0.95]], 'primary', 2));
};

/** The outline of an open hand, in the glyph box; shared by `hand` and `gloves`. */
const HAND_PTS: Pt[] = [
  [-0.45, 0.95], [-0.5, 0.15], [-0.85, -0.15], [-0.75, -0.3], [-0.45, -0.1],
  [-0.45, -0.75], [-0.3, -0.75], [-0.28, -0.25], [-0.2, -0.95], [-0.05, -0.95], [-0.02, -0.25],
  [0.08, -0.85], [0.23, -0.85], [0.22, -0.2], [0.35, -0.65], [0.5, -0.6], [0.42, 0.15], [0.4, 0.95],
];

/** A pair of woollen gloves (दस्ताने). */
export const gloves: Glyph = p => {
  [-1, 1].forEach(side => {
    const cx = side * 0.46;
    const pts = HAND_PTS.map(([x, y]) => [cx - side * (x + 0.18) * 0.5, -0.15 + y * 0.6] as Pt);
    p.line(pts, 'accent', 3, true, 'tint');
    const [l, r] = [cx - side * 0.32, cx + side * 0.17];
    p.line([[l, 0.42], [l, 0.8], [r, 0.8], [r, 0.42]], 'accent', 3, true, 'tint');
    p.line([[l, 0.6], [r, 0.6]], 'accent', 2);
  });
};

/** A pair of socks (मोज़े). */
export const socks: Glyph = p => {
  [-0.45, 0.4].forEach(cx => {
    p.line([[cx - 0.2, -0.85], [cx + 0.2, -0.85], [cx + 0.2, 0.35], [cx + 0.45, 0.6], [cx + 0.35, 0.9], [cx - 0.05, 0.9], [cx - 0.2, 0.6]], 'ink', 3, true, 'tint');
    p.line([[cx - 0.2, -0.6], [cx + 0.2, -0.6]], 'ink', 2);
  });
};

/** An open umbrella (छाता). */
export const umbrella: Glyph = p => {
  p.line([...arc([0, -0.1], 0.95, 180, 360, 16, 0.75), [0.95, -0.1], [0.63, 0.05], [0.32, -0.1], [0, 0.05], [-0.32, -0.1], [-0.63, 0.05], [-0.95, -0.1]], 'ink', 3, true, 'tint');
  p.line([[0, -0.85], [0, 0.8]], 'ink', 3);
  p.line(arc([0.15, 0.8], 0.15, 0, 180, 6), 'ink', 3);
};

/** A tailor’s measuring tape, partly rolled, with marks. */
export const tape: Glyph = p => {
  p.ring([-0.6, 0], 0.35, 'accent', 3);
  p.ring([-0.6, 0], 0.12, 'accent', 2);
  p.line([[-0.6, 0.35], [0.95, 0.35], [0.95, 0.05], [-0.25, 0.05]], 'accent', 3);
  for (let i = 0; i < 7; i += 1) {
    p.line([[-0.15 + i * 0.17, 0.35], [-0.15 + i * 0.17, i % 2 ? 0.25 : 0.18]], 'ink', 1.5);
  }
};

/** A lotus flower (कमल) on the water. */
export const lotus: Glyph = p => {
  p.line([[-0.1, 0.4], [-0.35, -0.3], [0, -0.9], [0.35, -0.3], [0.1, 0.4]], 'accent', 3, true, 'tint');
  p.line([[-0.1, 0.4], [-0.75, -0.2], [-0.5, 0.4]], 'accent', 3, true, 'tint');
  p.line([[0.1, 0.4], [0.75, -0.2], [0.5, 0.4]], 'accent', 3, true, 'tint');
  p.line([[-0.95, 0.55], [0.95, 0.55]], 'primary', 3);
  p.line(arc([0.55, 0.55], 0.3, 180, 360, 8, 0.1), 'primary', 2.5);
};

/** An open hand, palm facing us, with five fingers (हाथ का पंजा). */
export const hand: Glyph = p => {
  p.line(HAND_PTS, 'ink', 3, true, 'tint');
};

/**
 * The moon in one phase: `f` runs 0 (new moon, all dark) to 0.5 (full) and on to 1 (new again).
 * The dark part is shaded grey; the lit part is outlined in gold. Points are computed from `f`, so a row of
 * phases is drawn from a list of numbers.
 */
export function moonPhase(d: Draw, at: Pt, r: number, f: number, o: Opts = {}): Draw {
  const [cx, cy] = at;
  d.circle(at, r, { role: 'ink', fill: 'ink', fillOpacity: 0.22, stroke: 2, ...o });
  const lit = (1 - Math.cos(2 * Math.PI * f)) / 2;
  if (lit < 0.01) {
    return d;
  }
  const waxing = f <= 0.5;
  const side = waxing ? 1 : -1;
  const k = Math.cos(2 * Math.PI * (waxing ? f : 1 - f));
  const n = 16;
  const limb = Array.from({ length: n + 1 }, (_, i) => {
    const t = -Math.PI / 2 + (i * Math.PI) / n;
    return [cx + side * r * Math.cos(t), cy + r * Math.sin(t)] as Pt;
  });
  const edge = Array.from({ length: n + 1 }, (_, i) => {
    const t = Math.PI / 2 - (i * Math.PI) / n;
    return [cx + side * r * k * Math.cos(t), cy + r * Math.sin(t)] as Pt;
  });
  d.poly([...limb, ...edge], { role: 'accent', fill: 'glow', fillOpacity: 0.45, stroke: 2.5, ...o });
  return d;
}

// ---------------------------------------------------------------------------------------------------
// Chapter 4: साङकेन.

/** A city bus seen from the side. */
export const bus: Glyph = p => {
  p.line([[-0.95, 0.45], [-0.95, -0.45], [0.8, -0.45], [0.95, -0.2], [0.95, 0.45]], 'primary', 3, true, 'tint');
  [-0.75, -0.4, -0.05, 0.3].forEach(x => p.line([[x, -0.3], [x + 0.28, -0.3], [x + 0.28, -0.02], [x, -0.02]], 'primary', 2, true));
  p.line([[0.66, -0.3], [0.86, -0.3], [0.9, -0.02], [0.66, -0.02]], 'primary', 2, true);
  p.ring([-0.55, 0.5], 0.17, 'ink', 3, true);
  p.ring([0.55, 0.5], 0.17, 'ink', 3, true);
};

/** A small car seen from the side. */
export const car: Glyph = p => {
  p.line([[-0.95, 0.35], [-0.95, 0], [-0.55, -0.05], [-0.3, -0.4], [0.35, -0.4], [0.6, -0.05], [0.95, 0], [0.95, 0.35]], 'accent', 3, true, 'tint');
  p.line([[-0.22, -0.3], [0, -0.3], [0, -0.07], [-0.42, -0.07]], 'accent', 2, true);
  p.line([[0.1, -0.3], [0.3, -0.3], [0.46, -0.07], [0.1, -0.07]], 'accent', 2, true);
  p.ring([-0.5, 0.4], 0.17, 'ink', 3, true);
  p.ring([0.5, 0.4], 0.17, 'ink', 3, true);
};

/** A seated figure of the Buddha in meditation: round head, a top-knot, folded legs. */
export const seatedBuddha: Glyph = p => {
  p.ring([0, -0.55], 0.25, 'accent', 3, true);
  p.ring([0, -0.85], 0.08, 'accent', 2.5, true);
  p.line([[-0.3, -0.25], [0.3, -0.25], [0.45, 0.35], [-0.45, 0.35]], 'accent', 3, true, 'tint');
  p.line([[-0.75, 0.35], [0.75, 0.35], [0.6, 0.65], [-0.6, 0.65]], 'accent', 3, true, 'tint');
  p.line([[-0.2, 0.2], [0.2, 0.2]], 'accent', 2);
};

/** A palanquin (पालकी): a small roofed seat with a carrying pole through it. `at` is the middle of the pole. */
export const palanquin: Glyph = p => {
  p.line([[-0.6, 0.1], [-0.6, -0.5], [0.6, -0.5], [0.6, 0.1]], 'ink', 3, true, 'tint');
  p.line([[-0.75, -0.5], [0, -0.95], [0.75, -0.5]], 'accent', 3, true, 'tint');
  p.line([[-1, 0.1], [1, 0.1]], 'ink', 4);
  p.line([[-0.6, 0.1], [-0.6, 0.25]], 'ink', 2.5);
  p.line([[0.6, 0.1], [0.6, 0.25]], 'ink', 2.5);
};

/** A temple of bamboo with latticed walls, green branches tucked in, and flowers. `at` is its foot. */
export const bambooTemple: Glyph = p => {
  p.line([[-0.8, 1], [-0.8, -0.2], [0.8, -0.2], [0.8, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.95, -0.2], [0, -0.85], [0.95, -0.2]], 'ink', 3, true, 'tint');
  for (let i = 0; i < 6; i++) {
    const x = -0.8 + i * 0.32;
    p.line([[x, -0.2], [Math.min(x + 0.32 * 3.75, 0.8), Math.min(-0.2 + 1.2, 1)]], 'grid', 1.5);
    p.line([[-x, -0.2], [Math.max(-x - 0.32 * 3.75, -0.8), Math.min(-0.2 + 1.2, 1)]], 'grid', 1.5);
  }
  p.line([[-0.25, 1], [-0.25, 0.35], [0.25, 0.35], [0.25, 1]], 'ink', 3, true, 'tint');
  [-0.6, -0.2, 0.2, 0.6].forEach(x => {
    p.line([[x, -0.2], [x - 0.12, -0.42]], 'primary', 2.5);
    p.line([[x, -0.2], [x + 0.12, -0.42]], 'primary', 2.5);
    p.ring([x, -0.47], 0.06, 'accent', 2, true);
  });
};

/** A plate of sweets: round laddoos and a coiled jalebi. */
export const sweetsPlate: Glyph = p => {
  p.line(arc([0, 0.35], 0.95, 0, 180, 16, 0.3), 'ink', 3);
  p.line([[-0.95, 0.35], [0.95, 0.35]], 'ink', 3);
  ([[-0.45, 0.1], [-0.05, 0.1], [-0.25, -0.22]] as Pt[]).forEach(c => p.ring(c, 0.2, 'accent', 3, true));
  p.line(
    Array.from({ length: 30 }, (_, i) => {
      const a = i * 0.45;
      const r = 0.04 + i * 0.009;
      return [0.5 + r * Math.cos(a), 0.05 + r * Math.sin(a)] as Pt;
    }),
    'accent',
    3,
  );
};

/** A coconut palm. `at` is its foot. */
export const coconutTree: Glyph = p => {
  p.line([[-0.05, 1], [0.05, 0.3], [0.2, -0.4], [0.25, -0.6]], 'ink', 4);
  (
    [
      [-0.75, -0.3],
      [-0.5, -0.9],
      [0.3, -1],
      [0.95, -0.55],
      [0.85, -0.05],
    ] as Pt[]
  ).forEach(tip => p.line([[0.25, -0.6], [(0.25 + tip[0]) / 2, Math.min(-0.6, tip[1]) - 0.15], tip], 'primary', 3));
  ([[0.15, -0.5], [0.33, -0.5]] as Pt[]).forEach(c => p.ring(c, 0.08, 'ink', 2.5, true));
};

/** A stalk of wheat with its ear of grain. `at` is its foot. */
export const wheat: Glyph = p => {
  p.line([[0, 1], [0, -0.3]], 'primary', 3);
  p.line([[0, 0.4], [-0.3, 0.1]], 'primary', 2.5);
  for (let i = 0; i < 5; i++) {
    const y = -0.35 - i * 0.13;
    p.line(arc([-0.09, y], 0.09, 0, 360, 8, 0.06), 'accent', 2.5, true, 'tint');
    p.line(arc([0.09, y], 0.09, 0, 360, 8, 0.06), 'accent', 2.5, true, 'tint');
  }
  p.line([[0, -0.95], [0, -1]], 'accent', 2);
};

/** A mustard plant in flower. `at` is its foot. */
export const mustard: Glyph = p => {
  p.line([[0, 1], [0, -0.5]], 'primary', 3);
  p.line([[0, 0.3], [-0.4, -0.1]], 'primary', 2.5);
  p.line([[0, 0], [0.4, -0.35]], 'primary', 2.5);
  ([[0, -0.6], [-0.45, -0.2], [0.45, -0.45], [-0.15, -0.8], [0.15, -0.78]] as Pt[]).forEach(c => p.ring(c, 0.1, 'accent', 2.5, true));
};

/** Flames of a bonfire on a heap of wood. `at` is its foot. */
export const bonfire: Glyph = p => {
  p.line([[-0.8, 1], [0.8, 0.65]], 'ink', 4);
  p.line([[-0.8, 0.65], [0.8, 1]], 'ink', 4);
  p.line([[-0.55, 0.65], [-0.6, 0.1], [-0.3, -0.3], [-0.25, 0.05], [0, -0.9], [0.25, 0], [0.35, -0.35], [0.6, 0.15], [0.55, 0.65]], 'accent', 3, true, 'glow');
  p.line([[-0.2, 0.65], [-0.15, 0.25], [0, -0.1], [0.15, 0.25], [0.2, 0.65]], 'accent', 2.5);
};

/** A pair of small hand cymbals (मंजीरे) on a cord. */
export const cymbals: Glyph = p => {
  p.line(arc([-0.45, 0.2], 0.4, 180, 360, 10, 0.25), 'accent', 3, true, 'tint');
  p.line(arc([0.45, 0.2], 0.4, 180, 360, 10, 0.25), 'accent', 3, true, 'tint');
  p.line([[-0.45, -0.05], [-0.3, -0.6], [0.3, -0.6], [0.45, -0.05]], 'ink', 2);
};

/** A fish made of dry leaves: two leaf shapes for the body and tail, and an eye. */
export const leafFish: Glyph = p => {
  p.line([...arc([0, 0], 0.6, 180, 360, 10, 0.4), ...arc([0, 0], 0.6, 0, 180, 10, 0.4)], 'accent', 3, true, 'tint');
  p.line([[-0.55, 0], [0.55, 0]], 'accent', 1.5);
  [-0.3, 0, 0.3].forEach(x => {
    p.line([[x, 0], [x - 0.12, -0.2]], 'accent', 1.2);
    p.line([[x, 0], [x - 0.12, 0.2]], 'accent', 1.2);
  });
  p.line([[0.55, 0], [0.95, -0.4], [0.85, 0], [0.95, 0.4]], 'accent', 3, true, 'tint');
  p.ring([-0.35, -0.1], 0.05, 'ink', 2, true);
};

/** A milk can with its size written on it. */
export function milkCan(litres: number): Glyph {
  return p => {
    const w = 0.35 + litres * 0.08;
    p.line([[-w, 0.9], [-w, -0.4], [-w * 0.5, -0.7], [w * 0.5, -0.7], [w, -0.4], [w, 0.9]], 'ink', 3, true, 'tint');
    p.line([[-w * 0.5, -0.7], [-w * 0.5, -0.85], [w * 0.5, -0.85], [w * 0.5, -0.7]], 'ink', 3);
    p.text([0, 0.2], `${litres} ली.`, 14, 'ink');
  };
}

/** A wide cooking pot (पतीला). */
export const pateela: Glyph = p => {
  p.line([[-0.9, -0.3], [-0.8, 0.7], [0.8, 0.7], [0.9, -0.3]], 'ink', 3, true, 'tint');
  p.line([[-1, -0.3], [1, -0.3]], 'ink', 3.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 5: सुंदरिया.

/** An empty fodder trough on short legs. `at` is its foot. */
export const trough: Glyph = p => {
  p.line([[-0.95, 0.2], [-0.75, 0.75], [0.75, 0.75], [0.95, 0.2]], 'ink', 3, true, 'tint');
  p.line([[-0.6, 0.75], [-0.6, 1]], 'ink', 3);
  p.line([[0.6, 0.75], [0.6, 1]], 'ink', 3);
};

/** A small stack of rupee notes with the ₹ sign. */
export const rupeeNotes: Glyph = p => {
  [0.2, 0, -0.2].forEach((dy, i) => p.line([[-0.85 + i * 0.08, -0.45 + dy], [0.85 + i * 0.08, -0.45 + dy], [0.85 + i * 0.08, 0.45 + dy], [-0.85 + i * 0.08, 0.45 + dy]], 'primary', 2.5, true, 'tint'));
  p.ring([0.16, -0.2], 0.28, 'primary', 2);
  p.text([0.16, -0.2], '₹', 14, 'primary');
};

/** A motorbike seen from the side. */
export const motorbike: Glyph = p => {
  p.ring([-0.6, 0.45], 0.32, 'ink', 3);
  p.ring([0.6, 0.45], 0.32, 'ink', 3);
  p.line([[-0.6, 0.45], [-0.2, 0], [0.35, 0], [0.6, 0.45]], 'ink', 3);
  p.line([[-0.45, -0.05], [0.25, -0.05], [0.15, -0.25], [-0.35, -0.25]], 'accent', 3, true, 'tint');
  p.line([[0.35, 0], [0.5, -0.45], [0.7, -0.5]], 'ink', 3);
};

/** A helmet with a visor. */
export const helmet: Glyph = p => {
  p.line([...arc([0, 0.2], 0.8, 180, 360, 14, 0.85), [0.8, 0.45], [-0.8, 0.45]], 'accent', 3, true, 'tint');
  p.line([[0.05, -0.05], [0.8, -0.05], [0.8, 0.2], [0.05, 0.2]], 'ink', 2.5, true);
};

/**
 * A traffic light: three lamps one above the other. `lit` is 0 (top, stop), 1 (middle, wait) or 2 (bottom, go);
 * the lit lamp is filled, so the picture never depends on seeing a colour.
 */
export function trafficLight(lit: 0 | 1 | 2): Glyph {
  return p => {
    p.line([[-0.35, -0.95], [0.35, -0.95], [0.35, 0.55], [-0.35, 0.55]], 'ink', 3, true, 'tint');
    p.line([[0, 0.55], [0, 1]], 'ink', 3);
    [-0.65, -0.2, 0.25].forEach((y, i) => p.ring([0, y], 0.18, i === lit ? 'accent' : 'grid', 2.5, i === lit));
  };
}

/** A round stop sign with रुको written on it. */
export const stopSign: Glyph = p => {
  p.line(arc([0, -0.3], 0.6, 0, 360, 8), 'accent', 3.5, true, 'tint');
  p.text([0, -0.3], 'रुको', 14, 'ink');
  p.line([[0, 0.3], [0, 1]], 'ink', 3);
};

/** A triangle sign for a crossing, with a zebra pattern inside. */
export const crossingSign: Glyph = p => {
  p.line([[0, -0.95], [0.7, 0.25], [-0.7, 0.25]], 'accent', 3.5, true, 'tint');
  [-0.25, 0, 0.25].forEach(x => p.line([[x - 0.06, 0.12], [x + 0.06, -0.2]], 'ink', 3));
  p.line([[0, 0.25], [0, 1]], 'ink', 3);
};

/** A wooden rowing boat. */
export const boat: Glyph = p => {
  p.line([[-0.95, -0.1], [0.95, -0.1], [0.65, 0.4], [-0.65, 0.4]], 'accent', 3, true, 'tint');
  [-0.4, 0, 0.4].forEach(x => p.line([[x, -0.1], [x, 0.4]], 'accent', 1.5));
  p.line([[0.2, -0.1], [0.55, -0.7]], 'ink', 3);
};

/** A tortoise with a domed shell. */
export const tortoise: Glyph = p => {
  p.line([...arc([0, 0.3], 0.7, 180, 360, 14, 0.6), [0.7, 0.3], [-0.7, 0.3]], 'primary', 3, true, 'tint');
  p.line([[-0.35, -0.1], [-0.15, 0.3]], 'primary', 1.5);
  p.line([[0.35, -0.1], [0.15, 0.3]], 'primary', 1.5);
  p.line([[-0.35, -0.1], [0.35, -0.1]], 'primary', 1.5);
  p.line([[0.7, 0.25], [0.95, 0.05], [1, 0.25], [0.75, 0.35]], 'ink', 2.5, true, 'tint');
  p.line([[-0.5, 0.3], [-0.55, 0.5]], 'ink', 3);
  p.line([[0.45, 0.3], [0.5, 0.5]], 'ink', 3);
  p.line([[-0.7, 0.3], [-0.9, 0.4]], 'ink', 2.5);
};

/** A wooden peg (खूँटा) in the ground with a rope tied to it. `at` is its foot. */
export const peg: Glyph = p => {
  p.line([[-0.15, 1], [-0.15, -0.3], [0, -0.45], [0.15, -0.3], [0.15, 1]], 'ink', 3, true, 'tint');
  p.line([[0.15, 0.1], [0.5, 0.3], [0.9, 0.2]], 'accent', 2.5);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 6: चतुर चित्रकार (the painter and the lion) and the folk tale of the two frogs.

/** Mirror points left-right when `flip` is set, so one drawing can face either way. */
const mirrorIf = (flip: boolean) => (pts: Pt[]): Pt[] => (flip ? pts.map(([x, y]) => [-x, y] as Pt) : pts);

/** A zigzag ring (a lion's mane) around `c`. */
function mane(c: Pt, outer: number, inner: number, n = 20): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = (i / n) * 2 * Math.PI;
    const r = i % 2 === 0 ? outer : inner;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
  });
}

/**
 * A lion (शेर), facing right unless `flip`. `sit` draws him squatting on his haunches, `shut` closes his eyes.
 * `at` is his middle; his paws reach y = 0.85 of the box.
 */
export function lion(o: { sit?: boolean; shut?: boolean; flip?: boolean } = {}): Glyph {
  const m = mirrorIf(!!o.flip);
  const s = o.flip ? -1 : 1;
  return p => {
    const head: Pt = o.sit ? [0.18 * s, -0.42] : [0.52 * s, -0.18];
    if (o.sit) {
      p.line(arc([-0.05 * s, 0.32], 0.3, 0, 360, 16, 0.5), 'ink', 3, true, 'tint');
      p.line(arc([-0.22 * s, 0.6], 0.24, 0, 360, 12, 0.24), 'ink', 2.5, true, 'tint');
      [0.1, 0.24].forEach(x => p.line(m([[x, 0.3], [x, 0.85], [x + 0.1, 0.85]]), 'ink', 3.5));
      p.line(m([[-0.42, 0.82], [-0.75, 0.86], [-0.9, 0.7]]), 'ink', 2.5);
      p.ring(m([[-0.92, 0.66]])[0] ?? [0, 0], 0.06, 'accent', 2, true);
    } else {
      p.line(arc([-0.15 * s, 0.12], 0.55, 0, 360, 16, 0.25), 'ink', 3, true, 'tint');
      [-0.55, -0.35, 0.1, 0.3].forEach(x => p.line(m([[x, 0.3], [x, 0.85]]), 'ink', 4));
      p.line(m([[-0.7, 0.12], [-0.88, -0.05], [-0.9, -0.3]]), 'ink', 2.5);
      p.ring(m([[-0.9, -0.35]])[0] ?? [0, 0], 0.06, 'accent', 2, true);
    }
    p.line(mane(head, 0.36, 0.27), 'accent', 2.5, true, 'tint');
    p.line(arc(head, 0.2, 0, 360, 14), 'ink', 2.5, true, 'tint');
    const [hx, hy] = head;
    if (o.shut) p.line([[hx + 0.03 * s, hy - 0.04], [hx + 0.13 * s, hy - 0.04]], 'ink', 2);
    else p.ring([hx + 0.08 * s, hy - 0.05], 0.035, 'ink', 2, true);
    p.line([[hx + 0.2 * s, hy + 0.05], [hx + 0.08 * s, hy + 0.11]], 'ink', 2);
  };
}

/** A painter's easel with a canvas: blank, with hills and a sun, or with a lion's face. `at` is its foot. */
export function easel(pic: 'none' | 'hills' | 'lion' = 'none'): Glyph {
  return p => {
    p.line([[-0.5, 1], [0, -0.9]], 'ink', 2.5);
    p.line([[0.5, 1], [0, -0.9]], 'ink', 2.5);
    p.line([[0, -0.9], [0.1, 1]], 'ink', 2);
    p.line([[-0.6, -0.75], [0.6, -0.75], [0.6, 0.25], [-0.6, 0.25]], 'ink', 2.5, true, 'tint');
    p.line([[-0.68, 0.3], [0.68, 0.3]], 'ink', 3);
    if (pic === 'hills') {
      p.line([[-0.5, 0.15], [-0.22, -0.32], [0.02, 0.02], [0.24, -0.42], [0.5, 0.15]], 'primary', 2);
      p.ring([0.36, -0.55], 0.08, 'accent', 2);
    } else if (pic === 'lion') {
      p.line(mane([0, -0.25], 0.32, 0.24), 'accent', 2);
      p.ring([0, -0.25], 0.17, 'ink', 2);
    }
  };
}

/** A frog standing up on its hind legs, one arm stretched forward; faces right unless `flip`. */
export function uprightFrog(flip = false): Glyph {
  const m = mirrorIf(flip);
  const s = flip ? -1 : 1;
  return p => {
    p.line(arc([-0.1 * s, 0.2], 0.3, 0, 360, 14, 0.46), 'primary', 3, true, 'tint');
    p.line(arc([0.05 * s, -0.42], 0.26, 0, 360, 12, 0.2), 'primary', 3, true, 'tint');
    p.ring([0.1 * s, -0.6], 0.09, 'ink', 2);
    p.ring([0.12 * s, -0.6], 0.03, 'ink', 2, true);
    p.line(m([[0.14, -0.36], [0.28, -0.38]]), 'ink', 2);
    p.line(m([[0.1, -0.05], [0.5, -0.2], [0.85, -0.25]]), 'ink', 2.5);
    p.line(m([[-0.2, 0.6], [-0.5, 0.75], [-0.2, 0.9], [0.1, 0.95]]), 'ink', 3);
  };
}

/** A city skyline: blocks of buildings with windows and one temple roof. `at` is its foot. */
export const city: Glyph = p => {
  const blocks: Array<[number, number, number]> = [
    [-0.9, -0.55, -0.2],
    [-0.5, -0.1, -0.6],
    [-0.05, 0.3, 0],
    [0.35, 0.85, -0.45],
  ];
  blocks.forEach(([x0, x1, top]) => {
    p.line([[x0, 1], [x0, top], [x1, top], [x1, 1]], 'ink', 2.5, true, 'tint');
    for (let y = top + 0.15; y < 0.85; y += 0.3) p.line([[x0 + 0.1, y], [x0 + 0.2, y]], 'ink', 2);
  });
  p.line([[-0.6, -0.6], [-0.3, -0.85], [0, -0.6]], 'accent', 3);
  p.line([[-0.5, -0.75], [-0.3, -0.95], [-0.1, -0.75]], 'accent', 2.5);
};

/** A mango with its stalk. */
export const mango: Glyph = p => {
  p.line([[0, -0.75], [0.5, -0.45], [0.6, 0.2], [0.2, 0.8], [-0.3, 0.6], [-0.5, 0], [-0.3, -0.55]], 'primary', 3, true, 'tint');
  p.line([[0, -0.75], [0.1, -1]], 'ink', 2.5);
};
