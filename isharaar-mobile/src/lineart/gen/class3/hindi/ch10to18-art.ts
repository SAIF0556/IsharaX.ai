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

/**
 * A rider's pose (side view, facing right) for a figure `height` tall whose hip must sit `above` units over the
 * figure's `at` point: legs hang down the animal's side, hands forward on the reins.
 */
export function riderPose(height: number, above: number): Pose {
  const k = height / PERSON_HEIGHT;
  return { hip: [160, GROUND_Y - above / k], lean: 6, thigh: [60, 50], knee: [75, 65], shoulder: [40, 30], elbow: [40, 40] };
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

// ---------------------------------------------------------------------------------------------------
// Chapter 11: एक जादुई पिटारा.

/** A woven box (पिटारा) with its lid lifted open. */
export const pitara: Glyph = p => {
  p.line([[-0.9, -0.1], [0.9, -0.1], [0.75, 0.9], [-0.75, 0.9]], 'accent', 3, true);
  [0.2, 0.5].forEach(y => p.line([[-0.85 + y * 0.15, y], [0.85 - y * 0.15, y]], 'accent', 1.5));
  [-0.45, 0, 0.45].forEach(x => p.line([[x, -0.1], [x * 0.85, 0.9]], 'accent', 1.5));
  p.line([[-0.9, -0.1], [-0.55, -0.85], [0.35, -0.95], [0.1, -0.2]], 'accent', 3);
};

/** A stake (खूँटा) driven into the ground: a post with a pointed foot (stands). */
export const peg: Glyph = p => {
  p.line([[-0.2, -1], [0.2, -1], [0.2, 0.6], [0, 1], [-0.2, 0.6]], 'ink', 3, true);
  p.line([[-0.2, -0.75], [0.2, -0.75]], 'ink', 1.5);
};

/** A standing camel: long legs, a hump, a long curved neck. Faces right (stands). */
export const camelStanding: Glyph = p => {
  p.line([[-0.75, 0.05], [-0.55, -0.3], [-0.2, -0.55], [0.1, -0.3], [0.35, -0.15], [0.5, 0], [0.45, 0.2], [-0.7, 0.2]], 'ink', 3, true);
  p.line([[0.45, 0], [0.62, -0.55], [0.75, -0.7], [0.95, -0.65]], 'ink', 3);
  p.ring([0.78, -0.75], 0.03, 'ink', 1.5, true);
  [-0.6, -0.45, 0.25, 0.4].forEach(x => p.line([[x, 0.2], [x + 0.02, 1]], 'ink', 2.5));
  p.line([[-0.75, 0.05], [-0.9, 0.45]], 'ink', 2);
};

/** A betel nut (सुपारी): a small round nut with a lined skin. `cut` shows it split in two. */
export const supari = (cut: boolean): Glyph => p => {
  if (cut) {
    p.line([...arc([-0.25, 0], 0.55, 90, 270, 10), [-0.25, 0.55]], 'accent', 3, true);
    p.line([...arc([0.25, 0], 0.55, -90, 90, 10), [0.25, -0.55]], 'accent', 3, true);
    p.line([[-0.45, -0.25], [-0.35, 0.25]], 'accent', 1.5);
    p.line([[0.45, -0.25], [0.35, 0.25]], 'accent', 1.5);
    return;
  }
  p.ring([0, 0], 0.6, 'accent', 3);
  p.line([[-0.3, -0.45], [-0.15, 0.5]], 'accent', 1.5);
  p.line([[0.15, -0.5], [0.3, 0.45]], 'accent', 1.5);
};

/** A heap of flour or grain on the ground, dotted. */
export const heap: Glyph = p => {
  p.line([...arc([0, 0.9], 0.95, 180, 360, 16, 1.2), [0.95, 0.9], [-0.95, 0.9]], 'accent', 3, true);
  ([[-0.4, 0.5], [0, 0.2], [0.4, 0.5], [-0.15, 0.65], [0.2, 0.7], [0, -0.05]] as Pt[]).forEach(c => p.ring(c, 0.05, 'accent', 1.5, true));
};

/** A coconut: an oval husk with three eyes at the top. */
export const coconut: Glyph = p => {
  p.line(arc([0, 0.1], 0.65, 0, 360, 18, 0.8), 'ink', 3, true);
  ([[-0.15, -0.4], [0.15, -0.4], [0, -0.2]] as Pt[]).forEach(c => p.ring(c, 0.07, 'ink', 1.5, true));
  p.line([[-0.45, 0.1], [-0.3, 0.6]], 'ink', 1.5);
  p.line([[0.45, 0.1], [0.3, 0.6]], 'ink', 1.5);
};

/** The points of `n` small holes spread over a balloon of radius `r` centred on `c` (a glyph's unit box). */
export function holeSpots(n: number): Pt[] {
  return Array.from({ length: n }, (_, i) => {
    const ring = i < 8 ? 0.42 : 0.15;
    const k = i < 8 ? i : i - 8;
    const of = i < 8 ? 8 : n - 8;
    const a = (k / of) * 2 * Math.PI + (i < 8 ? 0 : 0.4);
    return [ring * Math.cos(a), -0.15 + ring * 1.1 * Math.sin(a)] as Pt;
  });
}

/** A balloon on a string with `holes` small holes in it. */
export const balloon = (holes: number): Glyph => p => {
  p.line(arc([0, -0.15], 0.62, 0, 360, 20, 0.75), 'primary', 3, true);
  p.line([[-0.06, 0.6], [0.06, 0.6], [0, 0.68]], 'primary', 2, true);
  p.line([[0, 0.68], [0.1, 0.85], [-0.05, 1]], 'ink', 1.5);
  holeSpots(holes).forEach(c => p.ring(c, 0.045, 'ink', 1.5, true));
};

/** A steam engine (इंजन): boiler, cab, chimney and three wheels. Faces right. */
export const engine: Glyph = p => {
  p.line([[-0.9, -0.6], [-0.3, -0.6], [-0.3, 0.45], [-0.9, 0.45]], 'ink', 3, true);
  p.line([[-0.3, -0.2], [0.85, -0.2], [0.85, 0.45], [-0.3, 0.45]], 'ink', 3, true);
  p.line([[0.5, -0.2], [0.5, -0.6], [0.7, -0.6], [0.7, -0.2]], 'ink', 3, true);
  p.line([[-0.75, -0.45], [-0.45, -0.45], [-0.45, -0.15], [-0.75, -0.15]], 'ink', 2, true);
  [-0.6, 0, 0.55].forEach(x => p.ring([x, 0.62], 0.2, 'ink', 3));
  p.line([[0.85, 0.3], [1, 0.55]], 'ink', 2.5);
};

/** A buffalo: a heavy body, big horns curving back, short legs. Faces right (stands). */
export const buffalo: Glyph = p => {
  p.line([[-0.85, -0.3], [0.45, -0.35], [0.6, -0.15], [0.55, 0.35], [-0.85, 0.35]], 'ink', 3, true, 'grid');
  p.line([[0.55, -0.3], [0.95, -0.15], [0.95, 0.15], [0.62, 0.1]], 'ink', 3, true);
  p.line([[0.62, -0.25], [0.5, -0.6], [0.2, -0.65]], 'ink', 3);
  p.line([[0.85, -0.2], [0.95, -0.55], [0.75, -0.75]], 'ink', 3);
  [-0.7, -0.45, 0.25, 0.45].forEach(x => p.line([[x, 0.35], [x, 1]], 'ink', 3));
  p.line([[-0.85, -0.25], [-1, 0.3]], 'ink', 2);
};

/** A wooden plough (हल): a long beam, a handle and a blade going into the soil (stands). */
export const plough: Glyph = p => {
  p.line([[-1, -0.6], [0.3, 0.7]], 'ink', 3);
  p.line([[0.3, 0.7], [0.75, 1], [0.95, 0.9]], 'ink', 3);
  p.line([[0.45, 0.85], [0.6, 0.2], [0.8, 0.1]], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 12: अपना-अपना काम.

/** A tree loaded with round fruit, its roots showing below the ground line (y 0.55 in the box). */
export const fruitTree = (roots: boolean): Glyph => p => {
  p.line([[-0.1, 0.55], [-0.08, -0.15], [0.08, -0.15], [0.1, 0.55]], 'ink', 3, true);
  p.line(arc([0, -0.45], 0.75, 0, 360, 22, 0.45), 'primary', 3, true);
  ([[-0.45, -0.5], [-0.15, -0.65], [0.2, -0.45], [0.45, -0.6], [-0.3, -0.25], [0.35, -0.25], [0, -0.3]] as Pt[]).forEach(c => p.ring(c, 0.08, 'accent', 2, true));
  if (roots) {
    p.line([[-0.05, 0.55], [-0.35, 0.8], [-0.55, 0.85]], 'accent', 2.5);
    p.line([[0, 0.55], [0, 0.95]], 'accent', 2.5);
    p.line([[0.05, 0.55], [0.35, 0.78], [0.55, 0.9]], 'accent', 2.5);
  }
};

/** A jar of honey with a lid and a drip. */
export const honeyJar: Glyph = p => {
  p.line([[-0.6, -0.4], [0.6, -0.4], [0.7, 0.85], [-0.7, 0.85]], 'ink', 3, true);
  p.line([[-0.7, -0.75], [0.7, -0.75], [0.7, -0.4], [-0.7, -0.4]], 'accent', 3, true, 'accent');
  p.line([[-0.6, 0.1], [0.62, 0.1]], 'accent', 2);
  p.line([[-0.2, -0.4], [-0.2, -0.1]], 'accent', 2.5);
};

/** A bird's nest: a woven bowl with eggs in it. */
export const nest: Glyph = p => {
  p.line([...arc([0, 0], 0.85, 0, 180, 14, 0.6)], 'accent', 3);
  p.line([[-0.85, 0], [0.85, 0]], 'accent', 3);
  [-0.6, -0.2, 0.2, 0.6].forEach(x => p.line([[x - 0.15, 0.1], [x + 0.15, 0.4]], 'accent', 1.5));
  ([[-0.3, -0.12], [0.05, -0.15], [0.38, -0.12]] as Pt[]).forEach(c => p.ring(c, 0.14, 'ink', 2));
};

// ---------------------------------------------------------------------------------------------------
// Chapter 13: पेड़ों की अम्मा 'तिमक्का'.

/** A wooden chair seen from the front; stands (pass `standing: true`). */
export const chair: Glyph = p => {
  p.line([[-0.45, -1], [0.45, -1], [0.45, -0.45], [-0.45, -0.45]], 'accent', 3, true);
  p.line([[-0.45, -0.45], [-0.45, 0.05]], 'accent', 3);
  p.line([[0.45, -0.45], [0.45, 0.05]], 'accent', 3);
  p.line([[-0.6, 0.05], [0.6, 0.05], [0.6, 0.2], [-0.6, 0.2]], 'accent', 3, true, 'accent');
  p.line([[-0.5, 0.2], [-0.5, 1]], 'accent', 3);
  p.line([[0.5, 0.2], [0.5, 1]], 'accent', 3);
};

/** A rubber tyre with its tread. */
export const tyre: Glyph = p => {
  p.ring([0, 0], 0.9, 'ink', 5);
  p.ring([0, 0], 0.42, 'ink', 3);
  for (let i = 0; i < 12; i++) {
    const a = (i * 30 * Math.PI) / 180;
    p.line([[0.6 * Math.cos(a), 0.6 * Math.sin(a)], [0.85 * Math.cos(a), 0.85 * Math.sin(a)]], 'ink', 2);
  }
};

/** A pair of eyes with eyebrows (नेत्र). */
export const eyes: Glyph = p => {
  [-0.5, 0.5].forEach(x => {
    p.line(arc([x, 0.1], 0.42, 0, 360, 18, 0.24), 'ink', 3, true);
    p.ring([x, 0.1], 0.15, 'primary', 2, true);
    p.ring([x, 0.1], 0.05, 'ink', 2, true);
    p.line(arc([x, -0.05], 0.45, 200, 340, 8, 0.3), 'ink', 4);
  });
};

/** The पद्मश्री: a round medal with a lotus on it, hanging from a ribbon. */
export const lotusMedal: Glyph = p => {
  p.line([[-0.45, -1], [-0.05, -0.1]], 'primary', 4);
  p.line([[0.45, -1], [0.05, -0.1]], 'primary', 4);
  p.ring([0, 0.4], 0.55, 'accent', 3);
  p.line([[0, 0.05], [0.13, 0.35], [0, 0.65], [-0.13, 0.35]], 'primary', 2, true, 'primary');
  p.line([[-0.05, 0.62], [-0.32, 0.3], [-0.35, 0.6]], 'primary', 2, true);
  p.line([[0.05, 0.62], [0.32, 0.3], [0.35, 0.6]], 'primary', 2, true);
};

/** A hill with the dark mouth of a mine (खान) in it; stands (pass `standing: true`). */
export const mineHill: Glyph = p => {
  p.line([[-1, 1], [-0.55, -0.3], [-0.15, -0.75], [0.3, -0.45], [0.65, -0.6], [1, 1]], 'ink', 3);
  p.line([[-0.35, 1], ...arc([0, 1], 0.35, 180, 360, 10, 0.55), [0.35, 1]], 'ink', 2.5, true, 'ink');
};

/** A low fence of stakes (बाड़) put round a young plant; stands (pass `standing: true`). */
export const plantGuard: Glyph = p => {
  [-0.8, -0.4, 0.4, 0.8].forEach(x => p.line([[x, 1], [x, -0.2]], 'accent', 3));
  p.line([[-0.9, 0.05], [-0.3, 0.05]], 'accent', 2.5);
  p.line([[0.3, 0.05], [0.9, 0.05]], 'accent', 2.5);
  p.line([[-0.9, 0.55], [-0.3, 0.55]], 'accent', 2.5);
  p.line([[0.3, 0.55], [0.9, 0.55]], 'accent', 2.5);
};

/** A road across the picture between y and y + 22, with a dashed middle line. */
export function road(d: Draw, y: number, o: Opts = {}): Draw {
  d.line([0, y], [320, y], { role: 'ink', stroke: 2.5, ...o });
  d.line([0, y + 22], [320, y + 22], { role: 'ink', stroke: 2.5, ...o });
  return d.line([8, y + 11], [312, y + 11], { role: 'grid', stroke: 2, dash: true, ...o });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 14: किसान की होशियारी. The crop glyphs put the ground at y = 0 of the box: the part we see is above,
// the roots below. Place them with `at: [x, groundY]`.

/** A bear (भालू): a big round body, a round head with small ears and a snout. Faces right (stands). */
export const bear: Glyph = p => {
  p.line([[-0.85, 0.5], ...arc([-0.15, 0.15], 0.72, 180, 360, 16, 0.5), [0.6, 0.15], [0.55, 0.5]], 'ink', 3.5, true, 'ink');
  p.ring([0.62, -0.2], 0.3, 'ink', 3.5, true);
  p.ring([0.45, -0.48], 0.1, 'ink', 3, true);
  p.ring([0.75, -0.5], 0.1, 'ink', 3, true);
  p.line([[0.85, -0.28], [1, -0.12], [0.86, -0.04]], 'ink', 3, true, 'ink');
  p.ring([0.7, -0.26], 0.05, 'grid', 2, true);
  [-0.7, -0.45, 0.2, 0.42].forEach(x => p.line([[x, 0.45], [x, 1]], 'ink', 6));
};

/** A potato plant (आलू): leaves above the ground, round potatoes under it. */
export const potatoPlant: Glyph = p => {
  p.line([[0, 0], [0, -0.55]], 'primary', 3);
  ([[-0.35, -0.4], [0.35, -0.5], [-0.25, -0.8], [0.25, -0.85]] as Pt[]).forEach(c => p.line(arc(c, 0.22, 0, 360, 10, 0.13), 'primary', 2.5, true, 'primary'));
  p.line([[0, 0], [-0.1, 0.4], [-0.35, 0.55]], 'ink', 2);
  p.line([[0, 0], [0.1, 0.45], [0.4, 0.6]], 'ink', 2);
  ([[-0.45, 0.62], [0.5, 0.7], [0, 0.78]] as Pt[]).forEach(c => p.line(arc(c, 0.2, 0, 360, 10, 0.15), 'accent', 3, true, 'tint'));
};

/** A wheat plant (गेहूँ): tall stalks with grain heads on top, thin roots under the ground. */
export const wheatPlant: Glyph = p => {
  [-0.3, 0, 0.3].forEach((x, i) => {
    const top = -0.6 - (i % 2) * 0.15;
    p.line([[x * 0.5, 0], [x, top]], 'primary', 2.5);
    p.line(arc([x, top - 0.18], 0.08, 0, 360, 10, 0.2), 'accent', 2.5, true, 'accent');
  });
  [-0.3, -0.1, 0.1, 0.3].forEach(x => p.line([[0, 0], [x, 0.55]], 'ink', 1.5));
};

/** A sugarcane plant (गन्ना): leaves on top, a jointed cane in the middle, roots under the ground. */
export const canePlant: Glyph = p => {
  p.line([[-0.08, 0], [-0.08, -0.7], [0.08, -0.7], [0.08, 0]], 'accent', 3, true);
  [-0.18, -0.36, -0.54].forEach(y => p.line([[-0.08, y], [0.08, y]], 'accent', 2));
  p.line([[0, -0.7], [-0.45, -0.95]], 'primary', 3);
  p.line([[0, -0.7], [0.45, -0.98]], 'primary', 3);
  p.line([[0, -0.7], [0.05, -1]], 'primary', 3);
  [-0.3, -0.1, 0.1, 0.3].forEach(x => p.line([[0, 0], [x, 0.5]], 'ink', 1.5));
};

/** A green chilli. */
export const chilli: Glyph = p => {
  p.line([[-0.8, -0.3], [-0.2, -0.05], [0.4, 0.15], [0.85, 0.55], [0.3, 0.35], [-0.3, 0.15], [-0.8, -0.15]], 'primary', 3, true, 'primary');
  p.line([[-0.8, -0.22], [-0.95, -0.5]], 'primary', 2.5);
};

/** A pea pod (फली) with peas showing. */
export const peaPod: Glyph = p => {
  p.line([[-0.9, 0], ...arc([0, -0.05], 0.9, 180, 360, 12, 0.35), [0.9, 0], ...arc([0, 0], 0.9, 0, 180, 12, 0.3)], 'primary', 3, true);
  [-0.5, -0.17, 0.17, 0.5].forEach(x => p.ring([x, 0], 0.14, 'primary', 2, true));
};

/** A brinjal (बैंगन) with its cap. */
export const brinjal: Glyph = p => {
  p.line(arc([0.1, 0.2], 0.55, 0, 360, 18, 0.7), 'ink', 3, true, 'grid');
  p.line([[-0.25, -0.35], [0.1, -0.55], [0.45, -0.35]], 'primary', 3);
  p.line([[0.1, -0.55], [0.1, -0.85]], 'primary', 3);
};

/** A tomato (टमाटर) with a small green top. */
export const tomato: Glyph = p => {
  p.line(arc([0, 0.1], 0.75, 0, 360, 20, 0.62), 'accent', 3, true, 'tint');
  p.line([[-0.25, -0.5], [0, -0.42], [0.25, -0.5]], 'primary', 3);
  p.line([[0, -0.45], [0, -0.75]], 'primary', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 15: भारत.

/** A crown (मुकुट) with five points and jewels. */
export const crown: Glyph = p => {
  p.line([[-0.9, 0.6], [-0.9, -0.5], [-0.45, 0], [0, -0.75], [0.45, 0], [0.9, -0.5], [0.9, 0.6]], 'accent', 3, true, 'tint');
  p.line([[-0.9, 0.3], [0.9, 0.3]], 'accent', 2.5);
  ([[-0.5, 0.45], [0, 0.45], [0.5, 0.45]] as Pt[]).forEach(c => p.ring(c, 0.09, 'primary', 2, true));
  ([[-0.9, -0.55], [0, -0.82], [0.9, -0.55]] as Pt[]).forEach(c => p.ring(c, 0.08, 'accent', 2, true));
};

/** A cut gem (रत्न) seen from the side: a flat top, a crown of facets and a pointed bottom. */
export const gem: Glyph = p => {
  p.line([[-0.5, -0.6], [0.5, -0.6], [0.9, -0.15], [0, 0.85], [-0.9, -0.15]], 'ink', 3, true);
  p.line([[-0.9, -0.15], [0.9, -0.15]], 'ink', 2);
  p.line([[-0.5, -0.6], [-0.25, -0.15], [0, -0.6], [0.25, -0.15], [0.5, -0.6]], 'ink', 1.5);
  p.line([[-0.25, -0.15], [0, 0.85], [0.25, -0.15]], 'ink', 1.5);
};

/** The flag on its pole, drawn in outline: three bands and the wheel in the middle. Stands. */
export const flag: Glyph = p => {
  p.line([[-0.9, 1], [-0.9, -1]], 'ink', 3);
  p.line([[-0.9, -0.95], [0.9, -0.95], [0.9, -0.6], [-0.9, -0.6]], 'accent', 2.5, true, 'accent');
  p.line([[-0.9, -0.6], [0.9, -0.6], [0.9, -0.25], [-0.9, -0.25]], 'ink', 2.5, true);
  p.line([[-0.9, -0.25], [0.9, -0.25], [0.9, 0.1], [-0.9, 0.1]], 'primary', 2.5, true, 'primary');
  p.ring([0, -0.425], 0.14, 'ink', 2);
  for (let i = 0; i < 12; i++) {
    const a = (i * 15 * Math.PI) / 180;
    p.line([[-0.13 * Math.cos(a), -0.425 - 0.13 * Math.sin(a)], [0.13 * Math.cos(a), -0.425 + 0.13 * Math.sin(a)]], 'ink', 0.8);
  }
};

/** A pair of spectacles (चश्मा). */
export const spectacles: Glyph = p => {
  p.ring([-0.45, 0.1], 0.35, 'ink', 3.5);
  p.ring([0.45, 0.1], 0.35, 'ink', 3.5);
  p.line([[-0.1, 0.05], [0, -0.05], [0.1, 0.05]], 'ink', 3);
  p.line([[-0.8, 0.05], [-1, -0.2]], 'ink', 3);
  p.line([[0.8, 0.05], [1, -0.2]], 'ink', 3);
};

// ---------------------------------------------------------------------------------------------------
// Chapter 16: चंद्रयान.

/** A rocket pointing up, with fins and a flame at the bottom. */
export const rocket: Glyph = p => {
  p.line([[0, -1], [0.28, -0.55], [0.28, 0.55], [-0.28, 0.55], [-0.28, -0.55]], 'ink', 3, true, 'grid');
  p.ring([0, -0.2], 0.12, 'ink', 2.5);
  p.line([[-0.28, 0.2], [-0.55, 0.65], [-0.28, 0.55]], 'ink', 3, true);
  p.line([[0.28, 0.2], [0.55, 0.65], [0.28, 0.55]], 'ink', 3, true);
  p.line([[-0.18, 0.55], [0, 1], [0.18, 0.55]], 'accent', 2.5, true, 'accent');
};

/** A full moon with craters. */
export const fullMoon: Glyph = p => {
  p.ring([0, 0], 0.95, 'accent', 3, true);
  ([[-0.35, -0.3, 0.18], [0.3, 0.1, 0.24], [-0.1, 0.45, 0.13]] as Array<[number, number, number]>).forEach(([x, y, r]) => p.ring([x, y], r, 'ink', 2));
};

/** The Vikram lander: a box body with a dish on top and four splayed legs (stands). */
export const lander: Glyph = p => {
  p.line([[-0.55, -0.4], [0.55, -0.4], [0.55, 0.3], [-0.55, 0.3]], 'ink', 3, true, 'tint');
  p.line([[-0.15, -0.4], [0, -0.75], [0.15, -0.4]], 'ink', 2.5);
  p.line(arc([0, -0.8], 0.22, 180, 360, 8, 0.1), 'ink', 2.5);
  p.line([[-0.55, 0.2], [-0.9, 1]], 'ink', 3);
  p.line([[0.55, 0.2], [0.9, 1]], 'ink', 3);
  p.line([[-0.3, 0.3], [-0.4, 1]], 'ink', 3);
  p.line([[0.3, 0.3], [0.4, 1]], 'ink', 3);
  p.line([[-1, 1], [-0.8, 1]], 'ink', 3);
  p.line([[0.8, 1], [1, 1]], 'ink', 3);
};

/** The Pragyan rover: a small box with a slanted solar panel on six wheels (stands). */
export const rover: Glyph = p => {
  p.line([[-0.7, 0.1], [0.7, 0.1], [0.7, 0.55], [-0.7, 0.55]], 'ink', 3, true);
  p.line([[-0.8, -0.5], [0.6, -0.2], [0.6, -0.05], [-0.8, -0.35]], 'primary', 2.5, true, 'primary');
  p.line([[-0.1, 0.1], [-0.1, -0.33]], 'ink', 2);
  p.line([[0.5, 0.1], [0.6, -0.5], [0.85, -0.55]], 'ink', 2);
  [-0.55, 0, 0.55].forEach(x => p.ring([x, 0.8], 0.2, 'ink', 3));
};

/** A ship on water (जलयान). */
export const ship: Glyph = p => {
  p.line([[-1, 0.1], [1, 0.1], [0.7, 0.6], [-0.75, 0.6]], 'ink', 3, true);
  p.line([[-0.5, 0.1], [-0.5, -0.3], [0.4, -0.3], [0.4, 0.1]], 'ink', 3, true);
  p.line([[0.05, -0.3], [0.05, -0.7], [0.3, -0.7], [0.3, -0.3]], 'ink', 3, true);
  [-0.3, -0.05].forEach(x => p.ring([x, -0.1], 0.08, 'ink', 2));
  p.line([[-1, 0.8], [-0.6, 0.7], [-0.2, 0.8], [0.2, 0.7], [0.6, 0.8], [1, 0.7]], 'primary', 2.5);
};

/** A glass flask with liquid, for a scientist. */
export const flask: Glyph = p => {
  p.line([[-0.2, -1], [0.2, -1], [0.2, -0.3], [0.75, 0.85], [-0.75, 0.85], [-0.2, -0.3]], 'ink', 3, true);
  p.line([[-0.5, 0.35], [0.5, 0.35], [0.75, 0.85], [-0.75, 0.85]], 'primary', 2, true, 'primary');
};

/** A soldier's peaked cap. */
export const cap: Glyph = p => {
  p.line([[-0.8, 0.2], ...arc([0, 0.2], 0.8, 180, 360, 10, 0.7), [0.8, 0.2]], 'primary', 3, true, 'primary');
  p.line([[-0.9, 0.2], [0.9, 0.2], [1, 0.45], [-0.3, 0.45]], 'ink', 3, true, 'ink');
  p.ring([0, -0.15], 0.15, 'accent', 2, true);
};

/** The moon's shape on a night: 0 new (not seen), 1 crescent, 2 half, 3 more than half, 4 full. */
export function moonPhase(d: Draw, c: Pt, r: number, k: 0 | 1 | 2 | 3 | 4, o: Opts = {}): Draw {
  if (k === 0) {
    return d.circle(c, r, { role: 'grid', stroke: 2, dash: true, ...o });
  }
  if (k === 4) {
    return d.circle(c, r, { role: 'accent', stroke: 3, fill: 'accent', ...o });
  }
  const outer: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const a = (-90 + i * 15) * (Math.PI / 180);
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
  });
  const bulge = k === 1 ? 0.5 : k === 2 ? 0 : -0.5;
  const inner: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const a = (90 - i * 15) * (Math.PI / 180);
    return [c[0] + bulge * r * Math.cos(a), c[1] + r * Math.sin(a)];
  });
  d.circle(c, r, { role: 'grid', stroke: 1.5, dash: true, ...o });
  return d.poly([...outer, ...inner], { role: 'accent', stroke: 2.5, fill: 'accent', ...o });
}

// ---------------------------------------------------------------------------------------------------
// Chapter 17: बोलने वाली माँद.

/** The same glyph turned to face the other way (mirrored left to right). */
export const mirror = (g: Glyph): Glyph => p =>
  g({
    line: (pts, ...rest) => p.line(pts.map(([x, y]): Pt => [-x, y]), ...rest),
    ring: (c, ...rest) => p.ring([-c[0], c[1]], ...rest),
    text: (c, ...rest) => p.text([-c[0], c[1]], ...rest),
  });

/** A lion seen from the side, facing right, with a gold mane and a tufted tail (stands). `roar` opens its mouth. */
export const lionSide = (roar = false): Glyph => p => {
  p.line([[-0.8, -0.12], [0.3, -0.2], [0.42, 0.05], [0.35, 0.38], [-0.8, 0.38], [-0.9, 0.12]], 'ink', 3, true, 'tint');
  [-0.68, -0.48, 0.12, 0.3].forEach(x => p.line([[x, 0.35], [x, 1]], 'ink', 4));
  p.line([[-0.88, 0.05], [-0.98, 0.3], [-0.95, -0.3]], 'ink', 2.5);
  p.ring([-0.95, -0.36], 0.08, 'accent', 2, true);
  p.ring([0.56, -0.3], 0.44, 'accent', 3, true);
  p.line(arc([0.62, -0.28], 0.25, 0, 360, 14), 'ink', 3, true, 'tint');
  p.ring([0.68, -0.36], 0.04, 'ink', 2, true);
  p.ring([0.84, -0.27], 0.05, 'ink', 2, true);
  if (roar) {
    p.line([[0.66, -0.12], [0.98, -0.22], [0.98, 0.02]], 'ink', 2.5, true, 'ink');
  } else {
    p.line([[0.72, -0.14], [0.84, -0.12]], 'ink', 2);
  }
};

/** A jackal (सियार) seen from the side, facing right: thin legs, big pointed ears, a long snout and a bushy tail (stands). */
export const jackal: Glyph = p => {
  p.line([[-0.6, -0.05], [0.3, -0.12], [0.42, 0.08], [0.3, 0.3], [-0.6, 0.3]], 'ink', 3, true, 'grid');
  p.line([[0.3, -0.06], [0.44, -0.42], [0.52, -0.72], [0.62, -0.46], [0.72, -0.66], [0.76, -0.4], [1, -0.26], [0.76, -0.12], [0.42, 0.1]], 'ink', 3, true, 'grid');
  p.ring([0.68, -0.32], 0.04, 'ink', 2, true);
  p.ring([0.98, -0.26], 0.03, 'ink', 2, true);
  [-0.5, -0.36, 0.18, 0.3].forEach(x => p.line([[x, 0.28], [x, 1]], 'ink', 2.5));
  p.line([[-0.6, 0], [-0.88, 0.12], [-1, 0.55], [-0.84, 0.52], [-0.6, 0.22]], 'ink', 3, true, 'grid');
};

/** A mouse (चूहा), facing right, with a long thin tail. */
export const mouse: Glyph = p => {
  p.line(arc([-0.1, 0.25], 0.55, 0, 360, 16, 0.33), 'ink', 3, true, 'grid');
  p.line([[0.35, 0.05], [0.9, 0.3], [0.38, 0.5]], 'ink', 3, true, 'grid');
  p.ring([0.28, -0.12], 0.17, 'ink', 2.5);
  p.ring([0.6, 0.2], 0.04, 'ink', 2, true);
  p.line([[-0.65, 0.3], [-0.85, 0.05], [-1, 0.25], [-0.95, 0.6]], 'ink', 2);
};

/** A den (माँद): a rocky hill with a grey, arched mouth at the bottom (stands). The mouth is 0.84 wide, 0.6 tall. */
export const den: Glyph = p => {
  p.line([[-1, 1], [-0.85, 0.1], [-0.55, -0.5], [-0.1, -0.82], [0.45, -0.66], [0.85, -0.1], [1, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.42, 1], ...arc([0, 1], 0.42, 180, 360, 12, 0.6), [0.42, 1]], 'ink', 3, true, 'grid');
  p.line([[-0.6, -0.2], [-0.4, -0.3]], 'ink', 2);
  p.line([[0.35, -0.35], [0.55, -0.2]], 'ink', 2);
};

/** A waterfall (झरना): water pouring over the edge of a rocky cliff into a pool (stands). */
export const waterfall: Glyph = p => {
  p.line([[-1, 1], [-1, -0.9], [-0.25, -0.9], [-0.15, -0.5], [-0.3, -0.1], [-0.15, 0.4], [-0.25, 1]], 'ink', 3, true, 'tint');
  p.line([[-0.25, -0.9], [0.05, -0.85], [0.3, -0.6], [0.45, 0.72], [-0.05, 0.72], [-0.1, -0.6]], 'primary', 2.5, true, 'primary');
  [0.02, 0.15, 0.28].forEach(x => p.line([[x - 0.12, -0.5], [x + 0.05, 0.6]], 'primary', 1.5));
  p.line([[-0.2, 0.8], [0.1, 0.72], [0.4, 0.8], [0.7, 0.72], [1, 0.8]], 'primary', 2.5);
  p.line([[-0.1, 0.95], [0.3, 0.88], [0.7, 0.95]], 'primary', 2);
  ([[-0.2, 0.62, -1], [0.55, 0.6, 1]] as Array<[number, number, number]>).forEach(([x, y, k]) => p.line([[x, y], [x + k * 0.12, y - 0.15]], 'primary', 2));
};

/** A fishing net (जाल) hanging from a pole: a diamond mesh. */
export const net: Glyph = p => {
  p.line([[-0.9, -0.85], [0.9, -0.85]], 'ink', 3.5);
  const rows = 5;
  for (let i = 0; i <= rows; i++) {
    const t = i / rows;
    p.line([[-0.8 + t * 1.6, -0.85], [-0.8 + t * 1.6 - 0.5 * (1 - Math.abs(t - 0.5)), 0.9]], 'ink', 1.8);
    p.line([[-0.8 + t * 1.6, -0.85], [-0.8 + t * 1.6 + 0.5 * (1 - Math.abs(t - 0.5)), 0.9]], 'ink', 1.8);
  }
  p.line([[-1, 0.9], [1, 0.9]], 'ink', 2.5);
};

/** A door (दरवाज़ा) with two panels and a knob (stands). */
export const door: Glyph = p => {
  p.line([[-0.6, 1], [-0.6, -1], [0.6, -1], [0.6, 1]], 'ink', 3.5, true, 'tint');
  p.line([[-0.4, -0.8], [0.4, -0.8], [0.4, -0.1], [-0.4, -0.1]], 'ink', 2, true);
  p.line([[-0.4, 0.1], [0.4, 0.1], [0.4, 0.8], [-0.4, 0.8]], 'ink', 2, true);
  p.ring([0.45, 0.02], 0.07, 'accent', 2, true);
};

/** An open umbrella (छाता). */
export const umbrella: Glyph = p => {
  p.line([[-1, 0], ...arc([0, 0], 1, 180, 360, 16, 0.8), [1, 0], [0.66, -0.12], [0.33, 0], [0, -0.12], [-0.33, 0], [-0.66, -0.12]], 'primary', 3, true, 'primary');
  p.line([[0, -0.8], [0, 0.85], [-0.12, 1], [-0.28, 0.9]], 'ink', 3);
};

/** Wind (हवा): three lines with curled ends. */
export const breeze: Glyph = p => {
  [-0.5, 0, 0.5].forEach((y, i) => {
    const x1 = 0.5 - i * 0.2;
    p.line([[-1, y], [x1, y], ...arc([x1, y - 0.18], 0.18, 90, -180, 8)], 'grid', 3);
  });
};

/** A paw print centred on `c`, `s` units for the pad, toes pointing at angle `a` (radians; 0 is to the right). */
export function pawPrint(d: Draw, c: Pt, s: number, a: number, o: Opts = {}): Draw {
  const rot = ([x, y]: Pt): Pt => [c[0] + s * (x * Math.cos(a) - y * Math.sin(a)), c[1] + s * (x * Math.sin(a) + y * Math.cos(a))];
  d.circle(c, s * 0.7, { role: 'ink', stroke: 1.5, fill: 'ink', ...o });
  ([[1.0, -0.8], [1.3, -0.28], [1.3, 0.28], [1.0, 0.8]] as Pt[]).forEach(t => d.circle(rot(t), s * 0.33, { role: 'ink', stroke: 1.5, fill: 'ink', ...o }));
  return d;
}

/** A cow's or a horse's hoof print centred on `c`: two halves side by side, `s` units tall. */
export function hoofPrint(d: Draw, c: Pt, s: number, o: Opts = {}): Draw {
  [-1, 1].forEach(k => {
    const x = c[0] + k * s * 0.08;
    d.poly(k > 0 ? arc([x, c[1]], s * 0.32, -90, 90, 8, s * 0.5) : arc([x, c[1]], s * 0.32, 90, 270, 8, s * 0.5), { role: 'ink', stroke: 1.5, fill: 'ink', ...o });
  });
  return d;
}

/** A bird's foot print centred on `c`: three thin toes forward (up) and one back. */
export function birdPrint(d: Draw, c: Pt, s: number, o: Opts = {}): Draw {
  [[-0.6, -1], [0, -1.15], [0.6, -1]].forEach(([x, y]) => d.line(c, [c[0] + s * (x ?? 0), c[1] + s * (y ?? 0)], { role: 'ink', stroke: 2.5, ...o }));
  return d.line(c, [c[0], c[1] + s * 0.6], { role: 'ink', stroke: 2.5, ...o });
}

/** A trail of `n` paw prints from `from` to `to`, left and right in turn, appearing one after another. */
export function pawTrail(d: Draw, from: Pt, to: Pt, n: number, s: number, o: Opts = {}): Draw {
  const a = Math.atan2(to[1] - from[1], to[0] - from[0]);
  const start = o.at ?? d.t;
  for (let i = 0; i < n; i++) {
    const t = n === 1 ? 0 : i / (n - 1);
    const side = (i % 2 === 0 ? 1 : -1) * s * 1.2;
    const c: Pt = [from[0] + (to[0] - from[0]) * t - Math.sin(a) * side, from[1] + (to[1] - from[1]) * t + Math.cos(a) * side];
    pawPrint(d, c, s, a, { ...o, at: start + i * 0.2 });
  }
  return d;
}

/** Shown sound: `n` arcs on each side of `c`, growing outwards one after another (a roar, a call, an echo). */
export function waves(d: Draw, c: Pt, n: number, gap: number, o: Opts = {}): Draw {
  const start = o.at ?? d.t;
  for (let i = 1; i <= n; i++) {
    const r = gap * i;
    d.path(arc(c, r, -45, 45, 8), { role: 'accent', stroke: 3, ...o, at: start + (i - 1) * 0.25 });
    d.path(arc(c, r, 135, 225, 8), { role: 'accent', stroke: 3, ...o, at: start + (i - 1) * 0.25 });
  }
  return d;
}

// ---------------------------------------------------------------------------------------------------
// Chapter 18: हम अनेक किंतु एक.

/** A garland (माला): one thread hanging in a curve, with flowers of different kinds along it. */
export const garland: Glyph = p => {
  const pts = arc([0, -0.75], 0.9, 180, 0, 12, 1.5);
  p.line(pts, 'ink', 2);
  pts.filter((_, i) => i % 2 === 1).forEach(([x, y], i) => {
    if (i % 3 === 0) {
      p.ring([x, y], 0.12, 'accent', 2, true);
    } else if (i % 3 === 1) {
      [0, 72, 144, 216, 288].forEach(a => p.ring([x + 0.1 * Math.cos((a * Math.PI) / 180), y + 0.1 * Math.sin((a * Math.PI) / 180)], 0.06, 'primary', 1.5, true));
    } else {
      p.line(arc([x, y], 0.13, 0, 360, 8), 'ink', 2, true, 'tint');
    }
  });
};

/** An open hand, palm towards us, fingers up: a hand making a sign. */
export const hand: Glyph = p => {
  p.line([[-0.45, 0.9], [-0.5, 0.05], [0.4, 0.05], [0.45, 0.9]], 'ink', 3, true, 'tint');
  [-0.36, -0.12, 0.12, 0.34].forEach((x, i) => p.line([[x, 0.05], [x + (x < 0 ? -0.06 : 0.06), i === 0 || i === 3 ? -0.6 : -0.9]], 'ink', 3.5));
  p.line([[-0.5, 0.5], [-0.8, 0.1], [-0.95, -0.15]], 'ink', 3.5);
};

/** Idli (इडली) on a plate: three white rounds, with a bowl of sambhar beside. */
export const idli: Glyph = p => {
  p.line(arc([0, 0.45], 1, 0, 360, 20, 0.3), 'ink', 2.5, true);
  ([[-0.5, 0.3], [0, 0.35], [-0.25, 0.1]] as Pt[]).forEach(c => p.line(arc(c, 0.28, 0, 360, 12, 0.15), 'ink', 2.5, true, 'tint'));
  p.line([[0.35, 0.05], ...arc([0.62, 0.05], 0.27, 180, 0, 8, 0.3), [0.89, 0.05]], 'ink', 2.5, true, 'accent');
};

/** Two dandiya sticks crossed, for the garba-dandiya dance. */
export const dandiya: Glyph = p => {
  p.line([[-0.8, 0.9], [0.8, -0.9]], 'accent', 6);
  p.line([[0.8, 0.9], [-0.8, -0.9]], 'primary', 6);
  ([[-0.4, 0.45], [0.4, -0.45], [0.4, 0.45], [-0.4, -0.45]] as Pt[]).forEach(c => p.ring(c, 0.07, 'ink', 2, true));
};

/** Dhokla (ढोकला): soft square cakes on a plate. */
export const dhokla: Glyph = p => {
  p.line(arc([0, 0.5], 1, 0, 360, 20, 0.3), 'ink', 2.5, true);
  ([[-0.55, 0.35], [0, 0.35], [0.55, 0.35], [-0.28, -0.1], [0.28, -0.1]] as Pt[]).forEach(([x, y]) => p.line([[x - 0.24, y - 0.2], [x + 0.24, y - 0.2], [x + 0.24, y + 0.2], [x - 0.24, y + 0.2]], 'ink', 2.5, true, 'accent'));
};
