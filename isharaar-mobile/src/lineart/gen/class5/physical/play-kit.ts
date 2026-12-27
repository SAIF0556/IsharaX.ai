/**
 * Drawing helpers for Class 5 Physical Education (Khel Yoga / खेल योग) picture lessons and chapter games.
 * Class 5 keeps the Class 4 house style, so this file re-exports the Class 4 kit (same unit, same author) and adds
 * the pieces the Class 4 chapter files kept to themselves: the side-view poses for the motor skills and the
 * numbered step picture. Pure geometry on a `Draw`; no shared file changes.
 *
 * House style:
 *   - a skill is shown as numbered steps: one pose per step (`stepPic`);
 *   - a game is shown from above (`court`, `spot`, `coneTop`) and the start / stop sign is a flag: flag up means
 *     start, flag down means stop (the book's whistle, call or clap, made visible);
 *   - a called-out word becomes a picture card the teacher holds up (`signCard`).
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Pose } from '@/lineart/figure/rig';
import { ground } from '@/lineart/gen/figures';
import { badge, ball, GROUND, jointOf, kid, label, racquetAt, side, spot } from '@/lineart/gen/class4/physical/khel-kit';
import type { Bi, Pt } from '@/lineart/scene';

export * from '@/lineart/gen/class4/physical/khel-kit';

/** Side-view poses (facing right), as in Class 4. */
export const POSE = {
  stand: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12] },
  grip: { lean: 8, thigh: [16, -10], knee: [20, 16], shoulder: [50, 30], elbow: [70, 50] },
  swing: { lean: -8, thigh: [12, -12], knee: [12, 12], shoulder: [-100, 40], elbow: [25, 20] },
  stepIn: { lean: 6, thigh: [32, -22], knee: [6, 14], shoulder: [80, -50], elbow: [10, 20] },
  throwIt: { lean: 16, thigh: [32, -26], knee: [8, 22], shoulder: [105, -30], elbow: [0, 10] },
  ready: { lean: 22, thigh: [44, 34], knee: [64, 54], shoulder: [40, 34], elbow: [50, 50] },
  cup: { lean: 8, thigh: [18, 12], knee: [24, 22], shoulder: [72, 68], elbow: [22, 22] },
  eye: { lean: 4, thigh: [12, 6], knee: [16, 14], shoulder: [118, 112], elbow: [18, 18] },
  hold: { lean: 6, thigh: [14, 8], knee: [20, 16], shoulder: [18, 16], elbow: [118, 118] },
  upCup: { lean: -2, thigh: [10, 4], knee: [14, 10], shoulder: [156, 152], elbow: [-14, -14] },
  upPull: { lean: 0, thigh: [12, 6], knee: [16, 12], shoulder: [140, 136], elbow: [-96, -96] },
  underarm: { lean: 10, thigh: [24, -14], knee: [10, 14], shoulder: [70, 64], elbow: [8, 8] },
  overhead: { lean: -4, thigh: [20, -14], knee: [8, 12], shoulder: [165, 160], elbow: [-60, -60] },
  jumpCatch: { lean: 0, thigh: [20, -10], knee: [40, 30], shoulder: [156, 152], elbow: [-14, -14] },
  run: { lean: 14, thigh: [38, -26], knee: [20, 60], shoulder: [-40, 40], elbow: [70, 70] },
  kickStand: { lean: 4, thigh: [4, -4], knee: [4, 4], shoulder: [14, -10], elbow: [16, 16] },
  kickMove: { lean: 10, thigh: [26, -18], knee: [6, 24], shoulder: [-24, 28], elbow: [22, 22] },
  kickSwing: { lean: 2, thigh: [-28, 4], knee: [56, 4], shoulder: [36, -36], elbow: [20, 20] },
  kickFollow: { lean: -10, thigh: [62, -4], knee: [8, 4], shoulder: [-40, 70], elbow: [24, 24] },
  recvReady: { lean: 14, thigh: [22, 12], knee: [32, 24], shoulder: [24, 14], elbow: [36, 36] },
  recvLift: { lean: 8, thigh: [58, 6], knee: [52, 8], shoulder: [44, -26], elbow: [20, 20] },
  recvBack: { lean: 10, thigh: [24, 8], knee: [46, 10], shoulder: [44, -26], elbow: [20, 20] },
  recvBalance: { lean: 12, thigh: [28, 8], knee: [28, 16], shoulder: [56, -34], elbow: [12, 12] },
  strikeSide: { lean: 4, thigh: [16, -16], knee: [14, 14], shoulder: [-110, 46], elbow: [40, 40] },
  strikeStep: { lean: 6, thigh: [32, -22], knee: [8, 16], shoulder: [-60, 50], elbow: [30, 30] },
  strikeHit: { lean: 10, thigh: [32, -26], knee: [8, 20], shoulder: [70, 30], elbow: [0, 10] },
  strikeFollow: { lean: 4, thigh: [28, -26], knee: [8, 20], shoulder: [170, 20], elbow: [70, 10] },
  rrReady: { lean: 14, thigh: [22, 6], knee: [30, 16], shoulder: [62, 18], elbow: [14, 20] },
  rrBend: { lean: 32, thigh: [30, 10], knee: [42, 26], shoulder: [74, 30], elbow: [6, 20] },
  tBalance: { lean: 84, thigh: [0, -84], knee: [0, 0], shoulder: [92, 88], elbow: [0, 0] },
  squat: { lean: 30, thigh: [80, 76], knee: [120, 116], shoulder: [90, 86], elbow: [0, 0] },
  leap: { lean: 10, thigh: [60, -50], knee: [10, 30], shoulder: [100, -50], elbow: [10, 10] },
  dodge: { lean: -10, thigh: [30, -20], knee: [20, 40], shoulder: [60, -60], elbow: [40, 40] },
} satisfies Record<string, Partial<Pose>>;

export const STEP_H = 120;

/** A numbered step picture: ground, the step number at top left, a short name beside it, the child in the pose. */
export function stepPic(d: Draw, n: number, name: Bi, pose: Partial<Pose>, x = 130, h = STEP_H): Pose {
  ground(d);
  badge(d, [30, 30], n);
  label(d, [48, 35], name, { anchor: 'start', at: 0.2 });
  return kid(d, x, pose, { height: h, at: 0.3 });
}

/** The hand or foot of a side-view pose drawn with `kid(d, x, pose, { height: h })`. */
export const handOf = (pose: Partial<Pose>, x: number, h: number, facing: 'left' | 'right' = 'right', y = GROUND): Pt => jointOf(side(pose), [x, y], h, 'hand', facing);
export const footOf = (pose: Partial<Pose>, x: number, h: number, facing: 'left' | 'right' = 'right', y = GROUND): Pt => jointOf(side(pose), [x, y], h, 'foot', facing);

/** A ball in (or just off) the near hand of a pose; returns its centre. */
export function ballInHand(d: Draw, pose: Partial<Pose>, x: number, h: number, at = d.t, dx = 6, dy = -4): Pt {
  const hand = handOf(pose, x, h);
  const c: Pt = [hand[0] + dx, hand[1] + dy];
  ball(d, c, 8, { at });
  return c;
}

/** A ball resting on the ground at `x`. */
export const groundBall = (d: Draw, x: number, at = d.t, r = 8): void => ball(d, [x, GROUND - r], r, { at });

/** A racquet (or bat) held in the near hand of a pose, at `deg` (0 = right, 90 = up); returns the hand. */
export function racquetIn(d: Draw, pose: Partial<Pose>, x: number, h: number, deg: number, at = d.t, facing: 'left' | 'right' = 'right', len = 46): Pt {
  const hand = handOf(pose, x, h, facing);
  racquetAt(d, hand, facing === 'left' ? 180 - deg : deg, len, { at });
  return hand;
}

/** A line of `n` children seen from above, left to right; returns their centres. */
export function lineOf(d: Draw, n: number, x0: number, y: number, gap: number, at = 0, team: 'A' | 'B' = 'A'): Pt[] {
  const pts = Array.from({ length: n }, (_, i) => [x0 + i * gap, y] as Pt);
  pts.forEach((p, i) => spot(d, p, team, { at: at + i * 0.1 }));
  return pts;
}

/** `n` children in a ring of radius `r` around `c`, seen from above; returns their centres. */
export function ringOf(d: Draw, c: Pt, r: number, n: number, at = 0, team: 'A' | 'B' = 'A'): Pt[] {
  const pts = Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos((i * 2 * Math.PI) / n - Math.PI / 2), c[1] + r * Math.sin((i * 2 * Math.PI) / n - Math.PI / 2)] as Pt);
  pts.forEach((p, i) => spot(d, p, team, { at: at + i * 0.08 }));
  return pts;
}

/** A card the teacher holds up with a word on it: the book's called-out word, made visible. */
export function signCard(d: Draw, c: Pt, text: Bi | string, o: Opts & { w?: number } = {}): void {
  const w = o.w ?? 96;
  d.rect([c[0] - w / 2, c[1] - 18], [c[0] + w / 2, c[1] + 18], { stroke: 2.5, fill: 'tint', fillOpacity: 0.7, ...o });
  label(d, [c[0], c[1] + 6], text, { size: 15, ...o });
}
