/**
 * Drawing helpers for Class 6 Science chapter 12 (Beyond Earth): star patterns, a telescope, a spiral galaxy,
 * and a few star fields. Pure geometry in the line-art kit's plain style; only chapter 12 imports this file.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { starDot } from '@/lineart/gen/science/ch10-12-draw';
import type { Glyph } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

/** A star pattern: stars (x, y) and the pairs of stars joined by an imaginary line. */
export interface Pattern {
  stars: Pt[];
  links: Array<[number, number]>;
}

/** Orion the hunter: 0 Betelgeuse, 1 Bellatrix, 2 to 4 the belt, 5 Saiph, 6 Rigel. */
export const ORION: Pattern = {
  stars: [[112, 62], [184, 66], [134, 112], [148, 108], [162, 104], [118, 164], [186, 160]],
  links: [[0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 1], [5, 6]],
};

/** The Big Dipper: handle 0 to 2, cup 3 to 6; stars 5 and 6 are the pointers to the Pole Star. */
export const BIG_DIPPER: Pattern = {
  stars: [[38, 178], [56, 168], [74, 166], [92, 172], [96, 196], [124, 194], [128, 174]],
  links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
};

/** The Pole Star: from the pointers, about 5 times the distance between them. */
export const POLE_STAR: Pt = [
  BIG_DIPPER.stars[6]![0] + 5 * (BIG_DIPPER.stars[6]![0] - BIG_DIPPER.stars[5]![0]),
  BIG_DIPPER.stars[6]![1] + 5 * (BIG_DIPPER.stars[6]![1] - BIG_DIPPER.stars[5]![1]),
];

/** The Little Dipper hangs from the Pole Star (its handle end). */
export const LITTLE_DIPPER: Pattern = {
  stars: [POLE_STAR, [172, 74], [194, 84], [214, 92], [222, 114], [250, 112], [246, 90]],
  links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]],
};

/** Draws the lines of a pattern, one after another from `at`, then the stars. Returns the time it ends. */
export function pattern(d: Draw, p: Pattern, at: number, o: { every?: number; role?: Opts['role']; r?: number; dx?: number; dy?: number } = {}): number {
  const { every = 0.4, role = 'grid', r = 4, dx = 0, dy = 0 } = o;
  const at2 = (q: Pt): Pt => [q[0] + dx, q[1] + dy];
  p.links.forEach(([a, b], i) => d.line(at2(p.stars[a]!), at2(p.stars[b]!), { role, stroke: 2, dash: true, at: at + i * every, dur: every }));
  p.stars.forEach((s, i) => starDot(d, at2(s), r, { at: at + (i * every * p.links.length) / p.stars.length }));
  return at + p.links.length * every;
}

/** Plain star dots (no lines) from a list. */
export function stars(d: Draw, pts: Pt[], r = 2.5, at = 0, every = 0.05): void {
  pts.forEach((p, i) => starDot(d, p, r, { at: at + i * every, dur: 0.15 }));
}

/** A repeatable pseudo-random scatter of n points inside a box (no two the same twice). */
export function scatter(n: number, box: { x0: number; y0: number; x1: number; y1: number }, seed = 7): Pt[] {
  let s = seed;
  const next = (): number => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: n }, () => [box.x0 + next() * (box.x1 - box.x0), box.y0 + next() * (box.y1 - box.y0)] as Pt);
}

/** A bright star: a dot with four short rays (the rays and the size say "bright", not only colour). */
export function brightStar(d: Draw, c: Pt, size: number, at = 0): void {
  starDot(d, c, size * 0.35, { at });
  ([[1, 0], [-1, 0], [0, 1], [0, -1]] as Pt[]).forEach(([x, y], i) =>
    d.line([c[0] + x * size * 0.55, c[1] + y * size * 0.55], [c[0] + x * size, c[1] + y * size], { role: 'accent', stroke: 2, at: at + 0.1 + i * 0.05, dur: 0.2 }),
  );
}

/** A mountain skyline with the ground at the foot. */
export function skyline(d: Draw, at = 0): void {
  d.path([[26, 190], [66, 150], [104, 178], [158, 134], [210, 180], [250, 152], [294, 190]], { role: 'grid', stroke: 2.5, at, dur: 0.8 });
}

/** A telescope on a tripod: a tube pointing up and to the right, centred on the origin of a -1..1 box. */
export const telescope: Glyph = p => {
  p.line([[-0.8, 0.1], [0.5, -0.8], [0.8, -0.45], [-0.5, 0.45]], 'ink', 3, true);
  p.line([[-0.3, 0.3], [-0.5, 0.95]], 'ink', 3);
  p.line([[-0.1, 0.15], [0.15, 0.95]], 'ink', 3);
  p.line([[-0.1, 0.15], [-0.75, 0.95]], 'ink', 3);
  p.line([[-0.8, 0.1], [-0.5, 0.45]], 'ink', 3);
};

/** A spiral galaxy with `arms` arms centred on c; radius r. */
export function spiralGalaxy(d: Draw, c: Pt, r: number, at = 0, arms = 2, per = 14): void {
  for (let a = 0; a < arms; a++) {
    for (let i = 0; i < per; i++) {
      const f = (i + 1) / per;
      const ang = (a * 2 * Math.PI) / arms + f * 4.2;
      const rad = r * (0.12 + 0.88 * f);
      starDot(d, [c[0] + rad * Math.cos(ang), c[1] + (rad * Math.sin(ang)) * 0.55], 1.8 + (1 - f) * 1.2, { at: at + i * 0.06 + a * 0.03, dur: 0.15 });
    }
  }
  d.circle(c, r * 0.09, { role: 'accent', fill: 'accent', fillOpacity: 1, at, dur: 0.3 });
}
