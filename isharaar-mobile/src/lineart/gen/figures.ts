/**
 * People, animals and everyday things for picture lessons and quiz pictures of any subject, placed with a
 * `Draw` at a position and size. It adapts the Picture Meaning figure kit (`lineart/figure/*`: the rigged
 * side-view child, four animals, held objects and places) and adds a front-view person (yoga, dance, sport,
 * waving) and a set of line-art glyphs (sun, cloud, plant, magnet, drum, brush, kite...).
 *
 * Everything is pure geometry, deterministic, and in the kit's plain style. Colours are roles. Nothing here
 * is drawn unless you call it; the shared kit files are never changed. Need something that is missing?
 * Write your own `Glyph` (a function drawing in a -1..1 box with `Pen`) in your own file and pass it to
 * `glyph(d, myGlyph, ...)`, or build a custom `Pose` / `FrontPose`.
 *
 *   person(d, { at: [90, 196], pose: 'walk', height: 110 });          // side view, feet at (90, 196)
 *   front(d, { at: [160, 196], pose: 'tree', height: 120 });           // front view, yoga tree pose
 *   animal(d, 'cow', { at: [230, 196], scale: 0.8 });                  // any of ANIMAL_NAMES
 *   thing(d, 'sun', { at: [270, 50], size: 22 });                      // any of THING_NAMES, centred at `at`
 *
 * `at` is where the feet (or paws) touch the ground for people and animals, and the centre for things
 * (except tall places such as `tree`, `house`, `school`, `hut`, `mountain`: they stand on `at`).
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animalParts, type AnimalAction } from '@/lineart/figure/animals';
import { GROUND_Y, poseForScene } from '@/lineart/figure/cycles';
import { objectItems, placeItems } from '@/lineart/figure/objects';
import { SEG, solve, type Pose } from '@/lineart/figure/rig';
import type { FigureScene, HeldObject, PlaceName } from '@/lineart/figure/schema';
import { rotatePoint } from '@/lineart/geometry';
import type { FrameItem, Pt, Role } from '@/lineart/scene';

export type { Pose } from '@/lineart/figure/rig';

/** Where and how a figure or thing is placed. */
export interface Placement {
  /** Feet on the ground (people, animals, standing places) or the centre (small things). */
  at: Pt;
  /** Multiplies the natural size (a standing person is about 135 units tall, a dog about 60). */
  scale?: number;
  /** `left` mirrors the figure (side-view figures face right by default). */
  facing?: 'right' | 'left';
  /** Turns the whole figure about `at`, in degrees (clockwise on screen): 90 lays a person down. */
  rotate?: number;
  /** Line colour role for the near side (default ink). The far limbs use `far` (default primary). */
  role?: Role;
  far?: Role;
  /** Start time and draw-on time of every part (defaults: the Draw's cursor, 0.4 s). */
  start?: number;
  dur?: number;
  /** The parts appear one after another, this many seconds apart (default 0: together). */
  every?: number;
  /** Everything disappears at this time (for flip-book animation). */
  hideAt?: number;
  /** A slide, turn or fold applied to every part (see `Move` in scene.ts). */
  move?: Opts['move'];
  /** Dashed lines (a "maybe" or "before" figure). */
  dash?: boolean;
}

// ---------------------------------------------------------------------------------------------------
// Turning kit frame items into Draw items.

/**
 * Puts kit items (in the kit's own coordinates) into `d`, mapping each point with `map`. Radii and text
 * sizes are multiplied by `k`; strokes by `strokeK` (kept near 1 so lines stay the kit's weight).
 */
function emit(d: Draw, items: readonly FrameItem[], map: (p: Pt) => Pt, k: number, o: Placement, strokeK = k): void {
  const start = o.start ?? d.t;
  const every = o.every ?? 0;
  items.forEach((item, i) => {
    const opts: Opts = {
      role: o.role && item.role === 'ink' ? o.role : o.far && item.role === 'primary' ? o.far : item.role,
      at: start + i * every,
      dur: o.dur ?? 0.4,
      stroke: Math.max(1.5, item.stroke * Math.min(1.4, Math.max(0.7, Math.sqrt(strokeK)))),
      dash: o.dash || item.dash || undefined,
      fill: item.fill,
      fillOpacity: item.fill ? item.fillOpacity : undefined,
      hideAt: o.hideAt,
      move: o.move,
    };
    const pts = item.pts.map(map);
    if (item.kind === 'circle') {
      d.circle(pts[0] ?? [0, 0], Math.max(0.8, item.r * k), opts);
    } else if (item.kind === 'text') {
      d.text(pts[0] ?? [0, 0], item.text, { ...opts, size: Math.max(11, item.size * strokeK), anchor: item.anchor });
    } else if (item.closed) {
      d.poly(pts, opts);
    } else {
      d.path(pts, opts);
    }
  });
  if (every > 0) {
    d.t = Math.max(d.t, start + items.length * every);
  }
}

/** A map from kit coordinates (origin `origin`) to the scene: scale, mirror, turn, then move to `at`. */
function placer(origin: Pt, o: Placement, k: number): (p: Pt) => Pt {
  const flip = o.facing === 'left' ? -1 : 1;
  return p => {
    const q: Pt = [o.at[0] + (p[0] - origin[0]) * k * flip, o.at[1] + (p[1] - origin[1]) * k];
    return o.rotate ? rotatePoint(q, o.at, o.rotate) : q;
  };
}

const base = { closed: false, r: 0, text: '', size: 16, anchor: 'middle' as const, fillOpacity: 0, opacity: 1, noStroke: false, dash: false };
const line = (pts: Pt[], role: Role, stroke: number, closed = false, fill?: Role): FrameItem => ({ ...base, kind: 'path', pts, role, stroke, closed, fill, fillOpacity: fill ? 0.4 : 0 });
const ring = (c: Pt, r: number, role: Role, stroke: number, filled = false): FrameItem => ({ ...base, kind: 'circle', pts: [c], r, role, stroke, fill: filled ? role : undefined, fillOpacity: filled ? 1 : 0 });

// ---------------------------------------------------------------------------------------------------
// Side-view person (the Picture Meaning rig: a child facing right).

export type PersonLook = 'boy' | 'girl' | 'adult' | 'woman';
export const PERSON_HEIGHT = 135;

/** Side-view poses. Moving poses (walk, run, jump, eat, throw, say, sit) take `phase` (0 to 1) of their loop. */
export const SIDE_POSES = ['stand', 'walk', 'run', 'jump', 'sit', 'eat', 'hold', 'throw', 'say', 'kick', 'bend', 'squat', 'armsUp', 'point', 'wave', 'catch', 'push', 'dig'] as const;
export type SidePoseName = (typeof SIDE_POSES)[number];

const HIP_REST = SEG.thigh + SEG.shin;
const sceneOf = (action: FigureScene['action']): FigureScene => ({ text: '', actor: { figure: 'boy', name: '' }, action, aspect: 'ongoing', manner: null, wordMap: [] });
const PERIOD: Partial<Record<SidePoseName, number>> = { walk: 1.1, run: 0.7, jump: 1.2, eat: 2, throw: 2.4, say: 1.6, sit: 2, hold: 2 };

const standingPose = (p: Partial<Pose>): Pose => ({
  hip: [160, GROUND_Y - HIP_REST],
  lean: 2,
  thigh: [4, -4],
  knee: [3, 3],
  shoulder: [10, -8],
  elbow: [12, 12],
  ...p,
});

/** The rig's joint angles for a named pose (`phase` picks the moment of a moving one). */
export function sidePose(name: SidePoseName, phase = 0.25): Pose {
  const moving = PERIOD[name];
  if (moving && (name === 'walk' || name === 'run' || name === 'jump' || name === 'eat' || name === 'throw' || name === 'say' || name === 'sit' || name === 'hold')) {
    return poseForScene(sceneOf(name), phase * moving);
  }
  switch (name) {
    case 'kick':
      return standingPose({ lean: -6, thigh: [-4, 70], knee: [4, 10], shoulder: [-30, 35], elbow: [20, 20] });
    case 'bend': {
      // Bending forward from the hips, hands down to the toes.
      return standingPose({ lean: 110, thigh: [-8, -12], knee: [0, 0], shoulder: [4, -4], elbow: [0, 0] });
    }
    case 'squat': {
      const thigh = 80;
      const knee = 120;
      const reach = SEG.thigh * Math.cos((thigh * Math.PI) / 180) + SEG.shin * Math.cos(((thigh - knee) * Math.PI) / 180);
      return { hip: [160, GROUND_Y - reach], lean: 20, thigh: [thigh, thigh - 6], knee: [knee, knee - 8], shoulder: [75, 70], elbow: [0, 10] };
    }
    case 'armsUp':
      return standingPose({ lean: 0, shoulder: [135, 125], elbow: [10, 10] });
    case 'point':
      return standingPose({ shoulder: [95, -5], elbow: [0, 10] });
    case 'wave':
      return standingPose({ shoulder: [150, -6], elbow: [-25, 10] });
    case 'catch':
      return standingPose({ lean: 6, thigh: [12, -10], knee: [10, 8], shoulder: [100, 95], elbow: [-20, -15] });
    case 'push':
      return standingPose({ lean: 22, thigh: [-10, 25], knee: [6, 4], shoulder: [80, 75], elbow: [5, 5] });
    case 'dig':
      return standingPose({ lean: 35, thigh: [8, -8], knee: [14, 8], shoulder: [55, 40], elbow: [30, 40] });
    default:
      return standingPose({});
  }
}

export interface PersonOptions extends Placement {
  /** A named pose or your own joint angles (see `Pose` in lineart/figure/rig.ts; hip at x 160 on the ground line 196). */
  pose?: SidePoseName | Pose;
  /** The moment of a moving pose, 0 to 1. */
  phase?: number;
  look?: PersonLook;
  /** Overall height in scene units (overrides `scale`). */
  height?: number;
  /** Something in the near hand: a kit object or any glyph name. */
  holding?: ThingName;
}

/** The finished figure's items in kit coordinates (for tests and custom drawings). */
export function personItems(o: Pick<PersonOptions, 'pose' | 'phase' | 'look' | 'holding'>): FrameItem[] {
  const pose = typeof o.pose === 'object' ? o.pose : grounded(sidePose(o.pose ?? 'stand', o.phase), o.pose ?? 'stand');
  const sk = solve(pose);
  const items: FrameItem[] = [];
  const limb = (i: number, role: Role, stroke: number) => {
    const leg = sk.legs[i];
    const arm = sk.arms[i];
    if (leg) {
      items.push(line([sk.hip, leg.knee, leg.ankle, leg.toe], role, stroke));
    }
    if (arm) {
      items.push(line([sk.shoulder, arm.elbow, arm.hand], role, stroke));
    }
  };
  if (o.pose === 'sit') {
    // The kit's sitting child sits on a bench; draw it so the figure is not sitting on air.
    const y = sk.hip[1] + 4;
    items.push(line([[sk.hip[0] - 30, y], [sk.hip[0] + 40, y]], 'ink', 4));
    items.push(line([[sk.hip[0] - 24, y], [sk.hip[0] - 24, GROUND_Y]], 'ink', 3));
    items.push(line([[sk.hip[0] + 34, y], [sk.hip[0] + 34, GROUND_Y]], 'ink', 3));
  }
  limb(1, 'primary', 2.5);
  items.push(line([sk.hip, sk.shoulder, sk.neck], 'ink', 3.5));
  items.push(ring(sk.head, SEG.headR, 'ink', 3));
  const [hx, hy] = sk.head;
  const [sx, sy] = sk.hip;
  if (o.look === 'girl' || o.look === 'woman') {
    items.push(line([[hx - 8, hy - 3], [hx - 17, hy + 9], [hx - 14, hy + 21]], 'ink', 3));
    items.push(line([[sx - 12, sy + 8], [sx, sy - 6], [sx + 12, sy + 8], [sx - 12, sy + 8]], 'ink', 2.5));
  }
  if (o.look === 'adult') {
    // A moustache-free "grown-up" mark: a collar line across the shoulders.
    items.push(line([[sk.shoulder[0] - 8, sk.shoulder[1] + 4], [sk.shoulder[0] + 8, sk.shoulder[1] + 4]], 'ink', 2.5));
  }
  limb(0, 'ink', 3.5);
  if (o.holding) {
    const hand = sk.arms[0]?.hand ?? sk.shoulder;
    items.push(...thingItems(o.holding, [hand[0] + 6, hand[1] - 6], 7));
  }
  return items;
}

/** A named pose moved up or down so its lowest foot is on the ground (in the air: jump and run). */
function grounded(pose: Pose, name: SidePoseName): Pose {
  if (name === 'jump' || name === 'run') {
    return pose;
  }
  const sk = solve(pose);
  const lowest = Math.max(...sk.legs.flatMap(l => [l.ankle[1], l.toe[1]]));
  return { ...pose, hip: [pose.hip[0], pose.hip[1] + (GROUND_Y - lowest)] };
}

const scaleFor = (o: { scale?: number; height?: number }, natural: number): number => (o.height ? o.height / natural : (o.scale ?? 1));

/** A side-view person standing on `at` (see the file comment). Adults are drawn taller with `height`. */
export function person(d: Draw, o: PersonOptions): Draw {
  const k = scaleFor(o, o.look === 'adult' || o.look === 'woman' ? PERSON_HEIGHT * 0.8 : PERSON_HEIGHT);
  emit(d, personItems(o), placer([160, GROUND_Y], o, k), k, o);
  return d;
}

/**
 * A short flip-book: the same person in several poses, each shown for `every` seconds (the last one stays).
 * Use it for a movement the picture must show happening (a kho-kho sit and rise, a jump, a throw).
 */
export function personMoves(d: Draw, o: Omit<PersonOptions, 'pose' | 'phase' | 'every' | 'hideAt'> & { poses: Array<SidePoseName | Pose | { pose: SidePoseName; phase: number }>; every?: number }): Draw {
  const start = o.start ?? d.t;
  const every = o.every ?? 0.6;
  o.poses.forEach((p, i) => {
    const last = i === o.poses.length - 1;
    const spec = typeof p === 'object' && 'pose' in p ? { pose: p.pose, phase: p.phase } : { pose: p };
    person(d, { ...o, ...spec, every: 0, start: start + i * every, dur: i === 0 ? (o.dur ?? 0.4) : 0.01, hideAt: last ? undefined : start + (i + 1) * every });
  });
  d.t = Math.max(d.t, start + o.poses.length * every);
  return d;
}

// ---------------------------------------------------------------------------------------------------
// Front-view person: for yoga, exercise, dance and greetings, where both arms and legs must show.

/** Angles in degrees from straight down; positive opens away from the body. Elbow/knee bend adds to it. */
export interface FrontPose {
  /** [shoulder, elbow] for the figure's right arm (viewer's left) and left arm. */
  arms: [[number, number], [number, number]];
  /** [hip, knee] for the figure's right leg and left leg. Negative knee folds the shin back inward. */
  legs: [[number, number], [number, number]];
  /** Height of the hips above the ground (60 standing, about 10 sitting on the floor). */
  hipY?: number;
  /** Sideways tilt of the body in degrees (positive leans to the viewer's right). */
  tilt?: number;
}

export const FRONT_POSES = ['stand', 'armsUp', 'armsOut', 'wave', 'star', 'tree', 'sitCrossed', 'namaste', 'handsOnHips', 'squat', 'sideBend', 'triangle', 'oneLeg', 'clap'] as const;
export type FrontPoseName = (typeof FRONT_POSES)[number];

const FRONT: Record<FrontPoseName, FrontPose> = {
  stand: { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] },
  armsUp: { arms: [[160, 0], [160, 0]], legs: [[3, 0], [3, 0]] },
  armsOut: { arms: [[90, 0], [90, 0]], legs: [[4, 0], [4, 0]] },
  wave: { arms: [[14, 4], [140, -40]], legs: [[4, 0], [4, 0]] },
  star: { arms: [[135, 0], [135, 0]], legs: [[24, 0], [24, 0]] },
  // Vrikshasana: one foot against the other leg, palms together at the chest.
  tree: { arms: [[25, -110], [25, -110]], legs: [[0, 0], [70, -140]] },
  // Sukhasana: sitting cross-legged, hands on the knees.
  sitCrossed: { arms: [[30, -20], [30, -20]], legs: [[80, -160], [80, -160]], hipY: 10 },
  namaste: { arms: [[25, -110], [25, -110]], legs: [[3, 0], [3, 0]] },
  handsOnHips: { arms: [[50, -120], [50, -120]], legs: [[8, 0], [8, 0]] },
  squat: { arms: [[80, 0], [80, 0]], legs: [[60, -100], [60, -100]], hipY: 30 },
  sideBend: { arms: [[150, 10], [10, 0]], legs: [[8, 0], [8, 0]], tilt: 20 },
  // Trikonasana: feet wide, one hand down to the foot, the other up.
  triangle: { arms: [[175, 0], [5, 0]], legs: [[28, 0], [28, 0]], hipY: 54, tilt: 60 },
  oneLeg: { arms: [[90, 0], [90, 0]], legs: [[0, 0], [30, -60]] },
  clap: { arms: [[40, -80], [40, -80]], legs: [[4, 0], [4, 0]] },
};

/** A named front pose's angles (copy and change it for your own). */
export const frontPose = (name: FrontPoseName): FrontPose => FRONT[name];

export interface FrontOptions extends Placement {
  pose?: FrontPoseName | FrontPose;
  look?: PersonLook;
  height?: number;
}

/** Front-view person items, feet on (0, 0), in kit units. */
export function frontItems(o: Pick<FrontOptions, 'pose' | 'look'>): FrameItem[] {
  const p = typeof o.pose === 'object' ? o.pose : FRONT[o.pose ?? 'stand'];
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const hipY = -(p.hipY ?? HIP_REST);
  const tilt = rad(p.tilt ?? 0);
  const hip: Pt = [0, hipY];
  const up = (len: number): Pt => [hip[0] + len * Math.sin(tilt), hip[1] - len * Math.cos(tilt)];
  const shoulder = up(SEG.torso);
  const neck = up(SEG.torso + SEG.neck);
  const head = up(SEG.torso + SEG.neck + SEG.headR);
  // side -1: the figure's right (viewer's left); +1: its left.
  const seg = (from: Pt, deg: number, len: number, side: number): Pt => [from[0] + side * len * Math.sin(rad(deg)), from[1] + len * Math.cos(rad(deg))];
  const items: FrameItem[] = [];
  [-1, 1].forEach((side, i) => {
    const [hipDeg, kneeDeg] = p.legs[i] ?? [0, 0];
    const joint: Pt = [hip[0] + side * 5, hip[1]];
    const knee = seg(joint, hipDeg, SEG.thigh, side);
    const ankle = seg(knee, hipDeg + kneeDeg, SEG.shin, side);
    const toe: Pt = [ankle[0] + side * SEG.foot * 0.8, ankle[1]];
    items.push(line([joint, knee, ankle, toe], 'ink', 3.5));
  });
  const across: Pt = [Math.cos(tilt), Math.sin(tilt)];
  items.push(line([[hip[0] - 5 * across[0], hip[1] - 5 * across[1]], [hip[0] + 5 * across[0], hip[1] + 5 * across[1]]], 'ink', 3.5));
  items.push(line([hip, shoulder, neck], 'ink', 3.5));
  items.push(ring(head, SEG.headR, 'ink', 3));
  [-1, 1].forEach((side, i) => {
    const [sDeg, eDeg] = p.arms[i] ?? [0, 0];
    const joint: Pt = [shoulder[0] + side * 12 * across[0], shoulder[1] + side * 12 * across[1]];
    const elbow = seg(joint, sDeg, SEG.upperArm, side);
    const hand = seg(elbow, sDeg + eDeg, SEG.foreArm, side);
    items.push(line([[shoulder[0], shoulder[1]], joint, elbow, hand], 'ink', 3.5));
  });
  if (o.look === 'girl' || o.look === 'woman') {
    items.push(line([[head[0] - 12, head[1] + 2], [head[0] - 15, head[1] + 18]], 'ink', 3));
    items.push(line([[head[0] + 12, head[1] + 2], [head[0] + 15, head[1] + 18]], 'ink', 3));
  }
  return items;
}

/** A front-view person standing (or sitting) on `at`. */
export function front(d: Draw, o: FrontOptions): Draw {
  const k = scaleFor(o, PERSON_HEIGHT);
  emit(d, frontItems(o), placer([0, 0], o, k), k, o);
  return d;
}

// ---------------------------------------------------------------------------------------------------
// Animals.

/** The kit's four-legged animals move (walk, run, jump, sit, eat); the rest are still glyphs. */
export const KIT_ANIMALS = ['dog', 'cat', 'horse', 'lamb'] as const;
export const GLYPH_ANIMALS = ['cow', 'bird', 'fish', 'butterfly', 'ant', 'snail', 'frog', 'elephant', 'hen'] as const;
export const ANIMAL_NAMES = [...KIT_ANIMALS, ...GLYPH_ANIMALS] as const;
export type AnimalKind = (typeof ANIMAL_NAMES)[number];

export interface AnimalOptions extends Placement {
  action?: AnimalAction;
  /** Moment of the action's loop, in seconds. */
  time?: number;
}

/** An animal standing on `at`, facing right unless `facing: 'left'`. */
export function animal(d: Draw, name: AnimalKind, o: AnimalOptions): Draw {
  const k = o.scale ?? 1;
  if ((KIT_ANIMALS as readonly string[]).includes(name)) {
    const parts = animalParts(name as (typeof KIT_ANIMALS)[number], o.action ?? 'walk', null, o.time ?? 0, 160);
    emit(d, parts.items, placer([160, GROUND_Y], o, k), k, o);
    return d;
  }
  // Glyph animals: drawn in a unit box standing on y = 1, about 2 * size across.
  const size = 26 * k;
  emit(d, render(GLYPHS[name as GlyphName], [0, 0], 1), p => placeGlyph(p, o, size, true), size, o, 1);
  return d;
}

// ---------------------------------------------------------------------------------------------------
// Things: glyphs drawn in a unit box (-1..1, y down).

/** The pen a glyph draws with: unit-box coordinates. */
export interface Pen {
  line: (pts: Pt[], role?: Role, stroke?: number, closed?: boolean, fill?: Role) => void;
  ring: (c: Pt, r: number, role?: Role, stroke?: number, filled?: boolean) => void;
  text: (c: Pt, text: string, size?: number, role?: Role) => void;
}
/** A drawing in the unit box. Write your own and pass it to `glyph(...)`. */
export type Glyph = (p: Pen) => void;

/** Points on an arc around `c` from `a0` to `a1` degrees (0 = right, clockwise on screen). */
export function arc(c: Pt, r: number, a0: number, a1: number, n = 12, ry = r): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] + ry * Math.sin(a)] as Pt;
  });
}

function render(g: Glyph, centre: Pt, size: number): FrameItem[] {
  const out: FrameItem[] = [];
  const at = (q: Pt): Pt => [centre[0] + q[0] * size, centre[1] + q[1] * size];
  g({
    line: (pts, role = 'ink', stroke = 3, closed = false, fill) => out.push(line(pts.map(at), role, stroke, closed, fill)),
    ring: (c, r, role = 'ink', stroke = 3, filled = false) => out.push(ring(at(c), r * size, role, stroke, filled)),
    text: (c, text, s = 14, role = 'ink') => out.push({ ...base, kind: 'text', pts: [at(c)], text, size: s, role, stroke: 1 }),
  });
  return out;
}

const GLYPHS = {
  // Sky and weather.
  sun: p => {
    p.ring([0, 0], 0.5, 'accent', 3, false);
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      p.line([[0.68 * Math.cos(a), 0.68 * Math.sin(a)], [Math.cos(a), Math.sin(a)]], 'accent', 3);
    }
  },
  moon: p => p.line([...arc([0, 0], 0.95, 60, 300, 18), ...arc([0.5, 0], 0.75, 245, 115, 14)], 'ink', 3, true),
  star: p => p.line(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 0.42 : 1; return [r * Math.cos(a), r * Math.sin(a)] as Pt; }), 'accent', 2.5, true),
  cloud: p => p.line([...arc([-0.45, 0.1], 0.45, 90, 270, 8), ...arc([0.05, -0.2], 0.55, 190, 340, 8), ...arc([0.55, 0.1], 0.42, 270, 450, 8)], 'ink', 3, true),
  rain: p => {
    GLYPHS.cloud(p);
    [-0.5, 0, 0.5].forEach(x => p.line([[x, 0.75], [x - 0.12, 1]], 'primary', 2.5));
  },
  drop: p => p.line([[0, -1], ...arc([0, 0.35], 0.6, -30, 210, 14)], 'primary', 3, true),
  // Land and water.
  mountain: p => {
    p.line([[-1, 1], [-0.3, -0.6], [0.1, 0.1], [0.45, -0.3], [1, 1]], 'ink', 3);
    p.line([[-0.48, -0.18], [-0.3, -0.6], [-0.12, -0.18]], 'ink', 2);
  },
  water: p => [-0.4, 0.1, 0.6].forEach(y => p.line(Array.from({ length: 9 }, (_, i) => [-1 + i / 4, y + 0.12 * Math.sin(i * 1.6)] as Pt), 'primary', 2.5)),
  river: p => {
    p.line([[-1, -0.8], [-0.4, -0.3], [0.2, -0.1], [1, 0.6]], 'primary', 3);
    p.line([[-1, -0.4], [-0.45, 0.1], [0.1, 0.3], [0.8, 1]], 'primary', 3);
  },
  globe: p => {
    p.ring([0, 0], 1, 'ink', 3);
    p.line([[-1, 0], [1, 0]], 'ink', 2);
    p.line(arc([0, 0], 1, -90, 90, 12, 1).map(([x, y]) => [x * 0.45, y] as Pt), 'grid', 1.5);
    p.line(arc([0, 0], 1, 90, 270, 12, 1).map(([x, y]) => [x * 0.45, y] as Pt), 'grid', 1.5);
    p.line([[-0.87, -0.5], [0.87, -0.5]], 'grid', 1.5);
    p.line([[-0.87, 0.5], [0.87, 0.5]], 'grid', 1.5);
  },
  compass: p => {
    p.ring([0, 0], 1, 'ink', 2.5);
    p.line([[0, -0.85], [0.2, 0], [0, 0.85], [-0.2, 0]], 'ink', 2.5, true);
    p.line([[0, -0.85], [0.2, 0], [-0.2, 0]], 'accent', 2.5, true, 'accent');
    p.text([0, -1.15], 'N', 13);
  },
  // Plants.
  plant: p => {
    p.line([[0, 1], [0, -0.2]], 'primary', 3);
    p.line([...arc([-0.35, -0.2], 0.35, 180, 360, 8), [0, -0.2]], 'primary', 2.5, true, 'primary');
    p.line([...arc([0.35, -0.45], 0.35, 180, 360, 8), [0, -0.45]], 'primary', 2.5, true, 'primary');
    p.line([[-0.6, 1], [0.6, 1]], 'ink', 2.5);
  },
  leaf: p => {
    p.line([...arc([0, 0.5], 1.1, 205, 335, 10), ...arc([0, -0.5], 1.1, 25, 155, 10)], 'primary', 3, true);
    p.line([[-0.95, 0], [0.95, 0]], 'primary', 2);
  },
  seed: p => p.line(arc([0, 0], 0.7, 0, 360, 16, 0.45), 'ink', 3, true, 'accent'),
  // Home and food.
  pot: p => p.line([[0.35, -0.85], [0.3, -0.5], ...arc([0, 0.2], 0.8, -60, 240, 18), [-0.3, -0.5], [-0.35, -0.85]], 'ink', 3),
  diya: p => {
    p.line([...arc([0, 0.1], 0.9, 0, 180, 12, 0.6), [-0.9, 0.1]], 'ink', 3, true);
    p.line([[0.55, 0], [0.75, -0.55], [0.95, 0]], 'accent', 2.5, true, 'accent');
  },
  bowl: p => p.line([[-1, -0.2], ...arc([0, -0.2], 1, 0, 180, 12, 0.9).reverse(), [1, -0.2]], 'ink', 3, true),
  spoon: p => {
    p.line(arc([0, -0.6], 0.3, 0, 360, 12, 0.4), 'ink', 2.5, true);
    p.line([[0, -0.2], [0, 1]], 'ink', 3);
  },
  apple: p => {
    p.line([...arc([-0.3, 0.1], 0.6, 100, 300, 10), ...arc([0.3, 0.1], 0.6, 240, 440, 10)], 'ink', 3, true);
    p.line([[0, -0.4], [0.1, -0.9]], 'ink', 2.5);
  },
  carrot: p => {
    p.line([[-0.3, -0.5], [0.3, -0.5], [0, 1]], 'accent', 3, true, 'accent');
    p.line([[0, -0.5], [-0.25, -1]], 'primary', 2.5);
    p.line([[0, -0.5], [0.25, -1]], 'primary', 2.5);
  },
  bottle: p => p.line([[-0.2, -1], [0.2, -1], [0.2, -0.6], [0.45, -0.3], [0.45, 1], [-0.45, 1], [-0.45, -0.3], [-0.2, -0.6]], 'ink', 3, true),
  bucket: p => {
    p.line([[-0.8, -0.5], [-0.6, 1], [0.6, 1], [0.8, -0.5]], 'ink', 3, true);
    p.line(arc([0, -0.5], 0.8, 180, 360, 10), 'ink', 2.5);
  },
  hut: p => {
    p.line([[-0.8, 1], [-0.8, 0], [0.8, 0], [0.8, 1]], 'ink', 3);
    p.line([[-1.1, 0.05], [0, -1], [1.1, 0.05]], 'ink', 3.5);
    p.line([[-0.2, 1], [-0.2, 0.4], [0.2, 0.4], [0.2, 1]], 'ink', 2.5);
  },
  // School, science and art.
  magnet: p => {
    p.line([[-0.8, -0.9], [-0.8, 0.2], ...arc([0, 0.2], 0.8, 180, 0, 10).slice(1), [0.8, -0.9], [0.4, -0.9], [0.4, 0.2], ...arc([0, 0.2], 0.4, 0, 180, 8).slice(1), [-0.4, -0.9]], 'ink', 3, true);
    p.line([[-0.8, -0.55], [-0.4, -0.55]], 'ink', 2);
    p.line([[0.4, -0.55], [0.8, -0.55]], 'ink', 2);
    p.text([-0.6, -1.1], 'N', 12);
    p.text([0.6, -1.1], 'S', 12);
  },
  thermometer: p => {
    p.line([[-0.15, 0.55], [-0.15, -0.9], ...arc([0, -0.9], 0.15, 180, 360, 6), [0.15, 0.55]], 'ink', 2.5);
    p.ring([0, 0.75], 0.27, 'accent', 2.5, true);
    p.line([[0, 0.6], [0, -0.3]], 'accent', 3);
  },
  ruler: p => {
    p.line([[-1, -0.25], [1, -0.25], [1, 0.25], [-1, 0.25]], 'ink', 2.5, true);
    for (let i = 0; i <= 8; i++) {
      p.line([[-0.9 + i * 0.225, -0.25], [-0.9 + i * 0.225, i % 2 ? -0.1 : 0.02]], 'ink', 1.5);
    }
  },
  pencil: p => {
    p.line([[-1, -0.15], [0.55, -0.15], [1, 0], [0.55, 0.15], [-1, 0.15]], 'ink', 2.5, true);
    p.line([[0.55, -0.15], [0.55, 0.15]], 'ink', 2);
  },
  brush: p => {
    p.line([[-1, 0], [0.3, 0]], 'ink', 3);
    p.line([[0.3, -0.12], [0.55, -0.15], [1, 0], [0.55, 0.15], [0.3, 0.12]], 'accent', 2.5, true, 'accent');
  },
  palette: p => {
    p.line([...arc([0, 0], 1, 30, 330, 16, 0.75), [0.45, 0]], 'ink', 3, true);
    ([[-0.5, -0.3], [-0.05, -0.45], [-0.55, 0.25]] as Pt[]).forEach(c => p.ring(c, 0.14, 'accent', 2, true));
    p.ring([0.05, 0.35], 0.14, 'primary', 2, true);
  },
  scissors: p => {
    p.ring([-0.6, -0.45], 0.28, 'ink', 2.5);
    p.ring([-0.6, 0.45], 0.28, 'ink', 2.5);
    p.line([[-0.38, -0.3], [1, 0.25]], 'ink', 2.5);
    p.line([[-0.38, 0.3], [1, -0.25]], 'ink', 2.5);
  },
  paper: p => {
    p.line([[-0.75, -1], [0.4, -1], [0.75, -0.65], [0.75, 1], [-0.75, 1]], 'ink', 2.5, true);
    p.line([[0.4, -1], [0.4, -0.65], [0.75, -0.65]], 'ink', 2);
  },
  seal: p => {
    p.line([[-0.85, -0.85], [0.85, -0.85], [0.85, 0.85], [-0.85, 0.85]], 'ink', 3, true);
    p.line([[-0.5, 0.3], [0.3, 0.3], [0.5, 0.55]], 'ink', 2);
    p.ring([-0.25, -0.35], 0.22, 'ink', 2);
  },
  mask: p => {
    p.line([...arc([0, -0.1], 0.95, 180, 360, 12, 0.75), ...arc([0, -0.1], 0.95, 0, 180, 12, 1.05)], 'ink', 3, true);
    p.ring([-0.35, -0.2], 0.15, 'ink', 2.5);
    p.ring([0.35, -0.2], 0.15, 'ink', 2.5);
    p.line(arc([0, 0.2], 0.4, 20, 160, 8), 'ink', 2.5);
  },
  kite: p => {
    p.line([[0, -1], [0.65, -0.1], [0, 0.7], [-0.65, -0.1]], 'ink', 3, true, 'accent');
    p.line([[0, -1], [0, 0.7]], 'ink', 1.5);
    p.line([[0, 0.7], [0.15, 0.85], [-0.1, 0.95], [0.1, 1.05]], 'ink', 2);
  },
  // Music.
  drum: p => {
    p.line(arc([0, -0.55], 0.9, 0, 360, 16, 0.3), 'ink', 3, true);
    p.line([[-0.9, -0.55], [-0.9, 0.6]], 'ink', 3);
    p.line([[0.9, -0.55], [0.9, 0.6]], 'ink', 3);
    p.line(arc([0, 0.6], 0.9, 0, 180, 10, 0.3), 'ink', 3);
    p.line([[-0.9, -0.4], [-0.45, 0.65], [0, -0.4], [0.45, 0.65], [0.9, -0.4]], 'ink', 1.5);
  },
  flute: p => {
    p.line([[-1, -0.1], [1, -0.1], [1, 0.1], [-1, 0.1]], 'ink', 2.5, true);
    [-0.6, -0.2, 0.1, 0.35, 0.6].forEach(x => p.ring([x, 0], 0.045, 'ink', 1.5, true));
  },
  sitar: p => {
    p.line(arc([-0.45, 0.45], 0.5, 0, 360, 16), 'ink', 3, true);
    p.line([[-0.05, 0.25], [1, -0.85]], 'ink', 3);
    p.line([[-0.2, 0.4], [0.95, -0.95]], 'ink', 1);
  },
  tabla: p => {
    p.line(arc([-0.5, -0.3], 0.38, 0, 360, 12, 0.12), 'ink', 2.5, true);
    p.line([[-0.88, -0.3], [-0.8, 0.8], [-0.2, 0.8], [-0.12, -0.3]], 'ink', 2.5);
    p.line(arc([0.5, -0.1], 0.48, 0, 360, 12, 0.14), 'ink', 2.5, true);
    p.line([...arc([0.5, 0.35], 0.5, 180, 360, 10).reverse(), ...arc([0.5, 0.35], 0.5, 0, 180, 10)], 'ink', 2.5, true);
  },
  // Sport.
  pole: p => {
    p.line([[0, 1], [0, -1]], 'ink', 4);
    p.line([[-0.3, 1], [0.3, 1]], 'ink', 3);
  },
  goal: p => {
    p.line([[-1, 1], [-1, -0.5], [1, -0.5], [1, 1]], 'ink', 3.5);
    for (let i = 1; i < 5; i++) {
      p.line([[-1 + i * 0.4, -0.5], [-1 + i * 0.4, 1]], 'grid', 1.5);
    }
    p.line([[-1, 0.25], [1, 0.25]], 'grid', 1.5);
  },
  whistle: p => {
    p.line([[-0.9, -0.3], [0.2, -0.3], ...arc([0.4, 0.15], 0.5, 270, 450, 10).slice(1), [-0.9, 0.2]], 'ink', 3, true);
    p.ring([0.4, 0.15], 0.15, 'ink', 2);
  },
  arrow: p => {
    p.line([[-1, 0], [1, 0]], 'ink', 3);
    p.line([[0.6, -0.35], [1, 0], [0.6, 0.35]], 'ink', 3);
  },
  // Glyph animals (standing on y = 1).
  cow: p => {
    // Body, four legs, a head with horns and an ear, a tail with a tuft.
    p.line([...arc([-0.15, 0.25], 0.7, 180, 360, 10, 0.3), ...arc([-0.15, 0.25], 0.7, 0, 180, 10, 0.25)], 'ink', 3, true);
    [-0.7, -0.5, 0.25, 0.45].forEach(x => p.line([[x, 0.4], [x, 1]], 'ink', 3));
    p.line([[0.5, 0.05], [0.75, -0.25], [1, -0.1], [0.95, 0.15], [0.62, 0.25]], 'ink', 3, true);
    p.line([[0.72, -0.24], [0.66, -0.45]], 'ink', 2.5);
    p.line([[0.86, -0.2], [0.92, -0.42]], 'ink', 2.5);
    p.line([[-0.85, 0.15], [-1, 0.6]], 'ink', 2);
    p.ring([-1, 0.65], 0.06, 'ink', 2, true);
  },
  bird: p => {
    p.line(arc([0, 0.3], 0.55, 0, 360, 14, 0.35), 'ink', 3, true);
    p.ring([0.6, 0], 0.2, 'ink', 2.5);
    p.line([[0.78, -0.02], [0.98, 0.05], [0.78, 0.1]], 'accent', 2, true, 'accent');
    p.line([[-0.1, 0.25], [-0.3, -0.25], [0.2, 0.15]], 'ink', 2.5);
    p.line([[-0.55, 0.3], [-0.9, 0.1]], 'ink', 2.5);
    p.line([[0, 0.65], [0, 1]], 'ink', 2);
    p.line([[0.15, 0.65], [0.15, 1]], 'ink', 2);
  },
  fish: p => {
    p.line(arc([0.15, 0.5], 0.7, 0, 360, 16, 0.38), 'ink', 3, true);
    p.line([[-0.5, 0.5], [-1, 0.2], [-1, 0.8]], 'ink', 3, true);
    p.ring([0.5, 0.42], 0.07, 'ink', 1.5, true);
  },
  butterfly: p => {
    p.line([[0, 0.1], [-0.8, -0.5], [-0.8, 0.4]], 'ink', 2.5, true, 'accent');
    p.line([[0, 0.1], [0.8, -0.5], [0.8, 0.4]], 'ink', 2.5, true, 'accent');
    p.line([[0, -0.3], [0, 0.6]], 'ink', 3);
  },
  ant: p => {
    [-0.55, 0, 0.5].forEach((x, i) => p.ring([x, 0.6], i === 1 ? 0.18 : 0.24, 'ink', 2.5, true));
    [-0.2, 0, 0.2].forEach(dx => {
      p.line([[dx, 0.6], [dx - 0.2, 1]], 'ink', 1.5);
      p.line([[dx, 0.6], [dx + 0.2, 1]], 'ink', 1.5);
    });
  },
  snail: p => {
    p.line(arc([0, 0.35], 0.55, 0, 360, 16), 'ink', 3, true);
    p.line(arc([0, 0.35], 0.25, 0, 300, 10), 'ink', 2);
    p.line([[-0.8, 1], [0.9, 1], [0.8, 0.6]], 'ink', 3);
    p.line([[0.8, 0.6], [0.9, 0.25]], 'ink', 2);
  },
  frog: p => {
    p.line(arc([0, 0.55], 0.7, 180, 360, 12, 0.45).concat([[0.7, 0.55], [0.5, 1], [-0.5, 1], [-0.7, 0.55]]), 'primary', 3, true);
    p.ring([-0.3, 0.05], 0.15, 'ink', 2.5);
    p.ring([0.3, 0.05], 0.15, 'ink', 2.5);
  },
  elephant: p => {
    p.line(arc([-0.1, 0.1], 0.75, 180, 360, 12, 0.6).concat([[0.65, 0.5], [-0.85, 0.5]]), 'ink', 3, true);
    [-0.7, -0.4, 0.2, 0.5].forEach(x => p.line([[x, 0.5], [x, 1]], 'ink', 4));
    p.ring([0.75, -0.1], 0.3, 'ink', 3);
    p.line([[0.95, 0.05], [1, 0.6], [0.85, 0.8]], 'ink', 3);
  },
  hen: p => {
    p.line(arc([0, 0.35], 0.6, 0, 360, 14, 0.45), 'ink', 3, true);
    p.ring([0.6, -0.15], 0.2, 'ink', 2.5);
    p.line([[0.6, -0.35], [0.65, -0.5], [0.72, -0.35]], 'accent', 2);
    p.line([[0.78, -0.12], [0.95, -0.08], [0.78, -0.02]], 'accent', 2, true, 'accent');
    p.line([[-0.6, 0.3], [-0.85, -0.05]], 'ink', 2.5);
    p.line([[0, 0.78], [0, 1]], 'ink', 2);
    p.line([[0.15, 0.78], [0.15, 1]], 'ink', 2);
  },
} satisfies Record<string, Glyph>;

type GlyphName = keyof typeof GLYPHS;

/** Things that stand on the ground: `at` is their foot, not their centre. */
const STANDING = new Set<string>(['tree', 'house', 'school', 'table', 'bed', 'mat', 'hut', 'mountain', 'pole', 'goal', 'plant']);

const KIT_OBJECTS = ['ball', 'bag', 'book', 'flower', 'banana', 'glass', 'basket', 'bell', 'food'] as const;
const KIT_PLACES = ['tree', 'house', 'school', 'table', 'bed', 'mat'] as const;
const OWN = Object.keys(GLYPHS).filter(k => !(GLYPH_ANIMALS as readonly string[]).includes(k));

/** Every thing `thing(...)` can draw. */
export const THING_NAMES = [...KIT_OBJECTS, ...KIT_PLACES, ...OWN] as readonly string[];
export type ThingName = (typeof KIT_OBJECTS)[number] | (typeof KIT_PLACES)[number] | Exclude<GlyphName, (typeof GLYPH_ANIMALS)[number]>;

/** A unit-box point placed at `o.at` with half-size `size` (standing things put y = 1 on `at`). */
function placeGlyph(p: Pt, o: Placement, size: number, standing: boolean): Pt {
  const flip = o.facing === 'left' ? -1 : 1;
  const q: Pt = [o.at[0] + p[0] * size * flip, o.at[1] + (standing ? p[1] - 1 : p[1]) * size];
  return o.rotate ? rotatePoint(q, o.at, o.rotate) : q;
}

/** A thing's items in its unit box (kit objects and places included), for tests and custom drawings. */
export function thingItems(name: ThingName, centre: Pt = [0, 0], size = 1): FrameItem[] {
  if ((KIT_OBJECTS as readonly string[]).includes(name)) {
    return objectItems(name as HeldObject, centre, size);
  }
  if ((KIT_PLACES as readonly string[]).includes(name)) {
    // The kit draws places standing on the ground; shift so the unit box is -1..1 like every glyph.
    return placeItems(name as PlaceName, centre[0], centre[1] + size, size * 2);
  }
  return render(GLYPHS[name as GlyphName], centre, size);
}

export interface ThingOptions extends Placement {
  /** Half the width (and height) of the thing, in scene units (default 20). */
  size?: number;
}

/** Draws a thing at `at` (its centre; for standing things, its foot). */
export function thing(d: Draw, name: ThingName, o: ThingOptions): Draw {
  const size = o.size ?? 20;
  emit(d, thingItems(name), p => placeGlyph(p, o, size, STANDING.has(name)), size, o, 1);
  return d;
}

/** Draws your own glyph (a `Glyph` function) like a thing: `glyph(d, myVeena, { at: [160, 120], size: 30 })`. */
export function glyph(d: Draw, g: Glyph, o: ThingOptions & { standing?: boolean }): Draw {
  const size = o.size ?? 20;
  emit(d, render(g, [0, 0], 1), p => placeGlyph(p, o, size, Boolean(o.standing)), size, o, 1);
  return d;
}

/** A ground line across the picture (people and animals stand on y = `y`). */
export function ground(d: Draw, y = GROUND_Y, o: Opts = {}): Draw {
  return d.line([16, y], [304, y], { role: 'grid', stroke: 2, ...o });
}

export { GROUND_Y };
