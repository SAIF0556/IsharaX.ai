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
