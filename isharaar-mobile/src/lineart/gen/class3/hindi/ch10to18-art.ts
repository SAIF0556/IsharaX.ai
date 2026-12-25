/**
 * Things and poses the shared kit (`lineart/gen/figures.ts`) does not draw, for the Class 3 Hindi (Veena) lessons
 * and games, chapters 10 to 18. Glyphs are drawn in the -1..1 box (y down) with `glyph(d, mango, { at, size })`;
 * glyphs marked "stands" put y = 1 on the ground: pass `standing: true`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { solve, type Pose } from '@/lineart/figure/rig';
import { arc, GROUND_Y, PERSON_HEIGHT, person, type Glyph, type PersonLook } from '@/lineart/gen/figures';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Chapter 10: रस्साकशी.

/** A child leaning back and pulling a rope held out in front (side view, facing right). */
const PULL: Omit<Pose, 'hip'> = { lean: -24, thigh: [30, -20], knee: [0, 15], shoulder: [50, 56], elbow: [10, 8] };

/** The pulling pose with both feet on the ground line. */
export function pullPose(): Pose {
  const sk = solve({ ...PULL, hip: [160, 0] });
  const lowest = Math.max(...sk.legs.flatMap(l => [l.ankle[1], l.toe[1]]));
  return { ...PULL, hip: [160, GROUND_Y - lowest] };
}

/** Where the near hand of a puller standing on `at` (`height` tall) is, so a rope can pass through it. */
export function pullerHand(at: Pt, height: number, facing: 'right' | 'left'): Pt {
  const hand = solve(pullPose()).arms[0]?.hand ?? [160, GROUND_Y - 80];
  const k = height / PERSON_HEIGHT;
  const flip = facing === 'left' ? -1 : 1;
  return [at[0] + (hand[0] - 160) * k * flip, at[1] + (hand[1] - GROUND_Y) * k];
}

export interface TugOptions {
  /** Pullers on each side (default 2 and 2). */
  left?: number;
  right?: number;
  height?: number;
  /** Start time of the drawing. */
  start?: number;
  /** A slide of everything (people, rope and flag) as one team wins: `{ at, dur, translate }`. */
  move?: Opts['move'];
  /** Looks for the left and the right team, in order from the middle out. */
  looks?: readonly PersonLook[];
}

/**
 * Two teams pulling one rope across a middle line at x 160 (the line is not moved by `move`).
 * Returns the x of the flag tied at the middle of the rope, before any move.
 */
export function tugOfWar(d: Draw, o: TugOptions = {}): { flagX: number; ropeY: number } {
  const { left = 2, right = 2, height = 92, start = d.t, move, looks = ['boy', 'girl', 'boy', 'girl'] } = o;
  const gap = 46;
  const leftAt = Array.from({ length: left }, (_, i): Pt => [128 - i * gap, GROUND_Y]);
  const rightAt = Array.from({ length: right }, (_, i): Pt => [192 + i * gap, GROUND_Y]);
  leftAt.forEach((at, i) => person(d, { at, pose: pullPose(), height, look: looks[i % looks.length], start: start + i * 0.15, move }));
  rightAt.forEach((at, i) => person(d, { at, pose: pullPose(), height, look: looks[(i + 1) % looks.length], facing: 'left', start: start + i * 0.15, move }));
  const hands = [...leftAt.map(a => pullerHand(a, height, 'right')).reverse(), ...rightAt.map(a => pullerHand(a, height, 'left'))];
  const first = hands[0] ?? [40, 110];
  const last = hands[hands.length - 1] ?? [280, 110];
  const rope: Pt[] = [[first[0] - 18, first[1] + 4], ...hands, [last[0] + 18, last[1] + 4]];
  d.path(rope, { stroke: 4, role: 'accent', at: start + 0.6, move });
  const ropeY = (first[1] + last[1]) / 2;
  d.path([[160, ropeY], [154, ropeY + 14], [166, ropeY + 14], [160, ropeY]], { role: 'primary', stroke: 2.5, fill: 'primary', at: start + 0.8, move });
  d.line([160, GROUND_Y - 16], [160, GROUND_Y + 10], { role: 'ink', stroke: 3, dash: true, at: start });
  return { flagX: 160, ropeY };
}

/** A mango with a stem and a leaf. */
export const mango: Glyph = p => {
  p.line(arc([0, 0.1], 0.6, 0, 360, 20, 0.8).map(([x, y]) => [x + 0.12 * (y + 0.1), y] as Pt), 'accent', 3, true, 'accent');
  p.line([[0.05, -0.68], [0.1, -0.9]], 'ink', 2.5);
  p.line([[0.1, -0.85], [0.5, -1], [0.75, -0.8], [0.4, -0.72], [0.1, -0.85]], 'primary', 2.5, true);
};

/** A parrot sitting on a perch: round body, curved beak, long tail. Faces right. */
export const parrot: Glyph = p => {
  p.line(arc([-0.05, 0.05], 0.38, 0, 360, 16, 0.5), 'primary', 3, true);
  p.ring([0.32, -0.5], 0.22, 'primary', 3);
  p.line([[0.5, -0.6], [0.72, -0.5], [0.62, -0.32], [0.5, -0.4]], 'accent', 2.5, true, 'accent');
  p.ring([0.36, -0.56], 0.04, 'ink', 1.5, true);
  p.line([[-0.3, 0.4], [-0.75, 1]], 'primary', 3);
  p.line([[-0.2, 0.45], [-0.55, 1]], 'primary', 2.5);
  p.line([[-0.25, -0.05], [0.15, 0.25]], 'ink', 2);
};

/** A first-aid box: a box with a handle and a plus sign. */
export const firstAidBox: Glyph = p => {
  p.line([[-0.9, -0.45], [0.9, -0.45], [0.9, 0.8], [-0.9, 0.8]], 'ink', 3, true);
  p.line([[-0.3, -0.45], [-0.3, -0.75], [0.3, -0.75], [0.3, -0.45]], 'ink', 3);
  p.line([[-0.12, -0.15], [0.12, -0.15], [0.12, 0.05], [0.32, 0.05], [0.32, 0.29], [0.12, 0.29], [0.12, 0.5], [-0.12, 0.5], [-0.12, 0.29], [-0.32, 0.29], [-0.32, 0.05], [-0.12, 0.05]], 'primary', 2.5, true, 'primary');
};

/** A roll of bandage (पट्टी): a wound roll with a loose end. */
export const bandage: Glyph = p => {
  p.ring([-0.3, 0], 0.55, 'ink', 3);
  p.ring([-0.3, 0], 0.18, 'ink', 2);
  p.line([[-0.3, 0.55], [0.9, 0.55], [0.9, 0.2], [0.2, 0.2]], 'ink', 2.5);
};

/** A ball of cotton wool (रुई): a soft cloud-like lump. */
export const cotton: Glyph = p => {
  p.line([...arc([-0.35, 0.1], 0.4, 120, 300, 8), ...arc([0.1, -0.15], 0.45, 200, 340, 8), ...arc([0.45, 0.15], 0.38, 260, 420, 8), [-0.5, 0.48]], 'ink', 2.5, true);
};

/** A tube of ointment (मरहम). */
export const ointment: Glyph = p => {
  p.line([[-0.9, -0.3], [0.4, -0.3], [0.6, -0.12], [0.6, 0.12], [0.4, 0.3], [-0.9, 0.3]], 'ink', 3, true);
  p.line([[0.6, -0.1], [0.9, -0.1], [0.9, 0.1], [0.6, 0.1]], 'accent', 2.5, true, 'accent');
  p.line([[-0.9, -0.3], [-0.75, 0], [-0.9, 0.3]], 'ink', 2);
};

/** A gilli (short stick, pointed at both ends) and a danda (the long stick that hits it). */
export const gilliDanda: Glyph = p => {
  p.line([[-1, 0.7], [0.55, -0.55]], 'ink', 4);
  p.line([[0.2, 0.75], [0.35, 0.65], [0.85, 0.65], [1, 0.75], [0.85, 0.85], [0.35, 0.85]], 'accent', 2.5, true, 'accent');
};

/** A brick, drawn as a box with a little depth. */
export const brick: Glyph = p => {
  p.line([[-0.9, -0.2], [0.7, -0.2], [0.7, 0.5], [-0.9, 0.5]], 'accent', 2.5, true);
  p.line([[-0.9, -0.2], [-0.7, -0.45], [0.9, -0.45], [0.7, -0.2]], 'accent', 2.5);
  p.line([[0.9, -0.45], [0.9, 0.25], [0.7, 0.5]], 'accent', 2.5);
};

/** A roti: a flat round bread with a few brown spots. */
export const roti: Glyph = p => {
  p.line(arc([0, 0], 0.9, 0, 360, 20, 0.45), 'accent', 3, true);
  ([[-0.4, -0.05], [0.1, 0.12], [0.45, -0.1], [-0.1, -0.2]] as Pt[]).forEach(c => p.ring(c, 0.06, 'accent', 1.5, true));
};

/** A string cot (खाट): a frame on four short legs (stands). */
export const cot: Glyph = p => {
  p.line([[-1, 0.3], [1, 0.3], [0.85, 0.5], [-0.85, 0.5]], 'ink', 3, true);
  [-0.85, 0.85].forEach(x => p.line([[x, 0.5], [x, 1]], 'ink', 3));
  [-0.6, -0.2, 0.2, 0.6].forEach(x => p.line([[x - 0.1, 0.32], [x + 0.1, 0.48]], 'grid', 1.5));
};

/** A camel lying down with its legs folded, eyes shut: a hump, a long neck and a small head. Faces right. */
export const camel: Glyph = p => {
  p.line([[-0.9, 0.55], [-0.75, 0.05], [-0.4, -0.2], [-0.15, -0.45], [0.1, -0.2], [0.45, 0.05], [0.55, 0.55]], 'ink', 3);
  p.line([[-0.95, 0.55], [0.65, 0.55]], 'ink', 3);
  p.line([[0.45, 0.1], [0.62, -0.5], [0.75, -0.62]], 'ink', 3);
  p.line(arc([0.85, -0.62], 0.16, 0, 360, 12, 0.1), 'ink', 2.5, true);
  p.line([[0.8, -0.66], [0.88, -0.66]], 'ink', 1.5);
  p.line([[-0.9, 0.2], [-1, 0.45]], 'ink', 2);
};

/** A small boat seen from the side, with waves of water inside it (the silly poem: a river sinks in a boat). */
export const boatWithRiver: Glyph = p => {
  p.line([[-1, -0.1], [1, -0.1], [0.65, 0.5], [-0.65, 0.5]], 'ink', 3, true);
  [-0.02, 0.22].forEach(y => p.line(Array.from({ length: 9 }, (_, i) => [-0.75 + i * 0.19, y + (i % 2 ? -0.07 : 0.07)] as Pt), 'primary', 2.5));
};
