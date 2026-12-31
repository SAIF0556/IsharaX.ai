/**
 * Hand geometry for the fingerspelling coach (FRD AGENT-02, 3.8 step 3).
 *
 * Each hand is moved so the wrist is the origin, scaled so the palm is 1 unit, and flipped so it
 * always reads as a right hand. The same letter then gives the same numbers wherever the hands are
 * in the picture, however near the camera, whether the image was mirrored, and for left-handed
 * signers. Two-hand letters add where the second hand is and which fingertips touch it.
 *
 * The axes stay aligned with the camera (no rotation is removed), so palm facing and finger
 * direction still count: some letters differ mainly in how the hand is turned.
 */
import { LANDMARKS_PER_HAND, LM, type Hand, type HandFrame, type Handedness } from '@/features/mirror/handCoach/types';

export interface Vec3 {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

const sub = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
const cross = (a: Vec3, b: Vec3): Vec3 => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
const length = (a: Vec3): number => Math.sqrt(dot(a, a));

export function distance(a: Vec3, b: Vec3): number {
  return length(sub(a, b));
}

function unit(a: Vec3): Vec3 {
  const len = length(a);
  return len > 0 ? { x: a.x / len, y: a.y / len, z: a.z / len } : { x: 0, y: 0, z: 0 };
}

/** Angle between two vectors in radians, 0..π. 0 when either is zero length. */
function angleBetween(a: Vec3, b: Vec3): number {
  const lens = length(a) * length(b);
  if (lens === 0) {
    return 0;
  }
  return Math.acos(Math.max(-1, Math.min(1, dot(a, b) / lens)));
}

function mean(points: readonly Vec3[]): Vec3 {
  const n = points.length;
  const total = points.reduce((acc, p) => ({ x: acc.x + p.x, y: acc.y + p.y, z: acc.z + p.z }), { x: 0, y: 0, z: 0 });
  return { x: total.x / n, y: total.y / n, z: total.z / n };
}

function at(points: readonly Vec3[], index: number): Vec3 {
  const p = points[index];
  if (!p) {
    throw new RangeError(`Hand landmark ${index} is missing`);
  }
  return p;
}

const PALM_RING = [LM.WRIST, LM.INDEX_MCP, LM.MIDDLE_MCP, LM.RING_MCP, LM.PINKY_MCP] as const;
const TIPS = [LM.THUMB_TIP, LM.INDEX_TIP, LM.MIDDLE_TIP, LM.RING_TIP, LM.PINKY_TIP] as const;

/** Palm size: the mean of wrist to index, middle and little-finger knuckles, and index to little-finger knuckle. */
export function palmSize(points: readonly Vec3[]): number {
  const wrist = at(points, LM.WRIST);
  return (
    (distance(wrist, at(points, LM.INDEX_MCP)) +
      distance(wrist, at(points, LM.MIDDLE_MCP)) +
      distance(wrist, at(points, LM.PINKY_MCP)) +
      distance(at(points, LM.INDEX_MCP), at(points, LM.PINKY_MCP))) /
    4
  );
}

export function palmCentre(points: readonly Vec3[]): Vec3 {
  return mean(PALM_RING.map(i => at(points, i)));
}

export interface ViewOptions {
  /** The landmarks came from a mirrored (selfie) image. */
  mirrored?: boolean;
  /** Image width / height. Default 1. */
  aspectRatio?: number;
}

/**
 * Landmarks in one unit on every axis. MediaPipe divides x by the image width and y by its height;
 * multiplying x (and z, which shares x's scale) by width/height undoes the stretch of a non-square frame.
 */
function isotropic(hand: Hand, aspectRatio: number): Vec3[] {
  return hand.landmarks.map(p => ({ x: p.x * aspectRatio, y: p.y, z: p.z * aspectRatio }));
}

/** Whether this hand must be flipped left-right to read as a right hand in an unmirrored picture. */
function needsFlip(handedness: Handedness, mirrored: boolean): boolean {
  return (handedness === 'left') !== mirrored;
}

export interface NormalizedHand {
  /** 21 points: wrist at the origin, palm size 1, flipped so it reads as a right hand. */
  readonly points: readonly Vec3[];
  readonly handedness: Handedness;
}

function isUsable(hand: Hand): boolean {
  return (
    hand.landmarks.length === LANDMARKS_PER_HAND &&
    hand.landmarks.every(p => Number.isFinite(p.x) && Number.isFinite(p.y) && Number.isFinite(p.z))
  );
}

/** Puts points into a frame: `origin` at 0, divided by `scale`, x negated when `flip`. */
function reframe(points: readonly Vec3[], origin: Vec3, scale: number, flip: boolean): Vec3[] {
  return points.map(p => ({
    x: ((flip ? -1 : 1) * (p.x - origin.x)) / scale,
    y: (p.y - origin.y) / scale,
    z: (p.z - origin.z) / scale,
  }));
}

const MIN_PALM = 1e-6;

/** Wrist origin, palm-size scale, right-hand orientation. Null for a malformed or collapsed hand. */
export function normalizeHand(hand: Hand, view: ViewOptions = {}): NormalizedHand | null {
  if (!isUsable(hand)) {
    return null;
  }
  const points = isotropic(hand, view.aspectRatio ?? 1);
  const size = palmSize(points);
  if (!(size > MIN_PALM)) {
    return null;
  }
  return {
    points: reframe(points, at(points, LM.WRIST), size, needsFlip(hand.handedness, view.mirrored ?? false)),
    handedness: hand.handedness,
  };
}

/** Total bend of a tight curl: about 135° over the thumb's two joints, 240° over a finger's three. */
const THUMB_CURL = (3 * Math.PI) / 4;
const FINGER_CURL = (4 * Math.PI) / 3;

/** Joint chains whose bends are summed. The thumb starts at its base so only its two hinges count. */
const FINGER_CHAINS: readonly { chain: readonly number[]; fullCurl: number }[] = [
  { chain: [LM.THUMB_CMC, LM.THUMB_MCP, LM.THUMB_IP, LM.THUMB_TIP], fullCurl: THUMB_CURL },
  { chain: [LM.WRIST, LM.INDEX_MCP, LM.INDEX_PIP, LM.INDEX_DIP, LM.INDEX_TIP], fullCurl: FINGER_CURL },
  { chain: [LM.WRIST, LM.MIDDLE_MCP, LM.MIDDLE_PIP, LM.MIDDLE_DIP, LM.MIDDLE_TIP], fullCurl: FINGER_CURL },
  { chain: [LM.WRIST, LM.RING_MCP, LM.RING_PIP, LM.RING_DIP, LM.RING_TIP], fullCurl: FINGER_CURL },
  { chain: [LM.WRIST, LM.PINKY_MCP, LM.PINKY_PIP, LM.PINKY_DIP, LM.PINKY_TIP], fullCurl: FINGER_CURL },
];

function totalBend(points: readonly Vec3[], chain: readonly number[]): number {
  let bend = 0;
  for (let i = 1; i < chain.length - 1; i += 1) {
    const before = sub(at(points, chain[i] as number), at(points, chain[i - 1] as number));
    const after = sub(at(points, chain[i + 1] as number), at(points, chain[i] as number));
    bend += angleBetween(before, after);
  }
  return bend;
}

/**
 * How straight each finger is, thumb to little finger: 1 is straight, 0 is curled tight
 * (curl is `1 - extension`). Bends are angles, so this does not care about mirroring or turning.
 */
export function fingerExtension(points: readonly Vec3[]): number[] {
  return FINGER_CHAINS.map(({ chain, fullCurl }) => Math.max(0, Math.min(1, 1 - totalBend(points, chain) / fullCurl)));
}

/** The 10 fingertip-to-fingertip distances (thumb-index, thumb-middle, ... ring-little), in palm units. */
export function fingertipDistances(points: readonly Vec3[]): number[] {
  const out: number[] = [];
  for (let a = 0; a < TIPS.length; a += 1) {
    for (let b = a + 1; b < TIPS.length; b += 1) {
      out.push(distance(at(points, TIPS[a] as number), at(points, TIPS[b] as number)));
    }
  }
  return out;
}

/** Each fingertip's distance from the middle of the palm, thumb first. */
export function fingertipToPalm(points: readonly Vec3[]): number[] {
  const centre = palmCentre(points);
  return TIPS.map(tip => distance(at(points, tip), centre));
}

/** Which way the palm faces and which way the hand points (wrist to middle knuckle), as unit vectors. */
export function handOrientation(points: readonly Vec3[]): { palmNormal: Vec3; pointing: Vec3 } {
  const wrist = at(points, LM.WRIST);
  return {
    palmNormal: unit(cross(sub(at(points, LM.INDEX_MCP), wrist), sub(at(points, LM.PINKY_MCP), wrist))),
    pointing: unit(sub(at(points, LM.MIDDLE_MCP), wrist)),
  };
}

/** Hands further apart than this many palms are simply "far"; beyond it distance adds only noise. */
const CONTACT_CLAMP = 2;
const OFFSET_CLAMP = 3;
const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export interface TwoHandFeatures {
  /** Second hand's wrist relative to the main hand's wrist, in main-hand palms. */
  offset: Vec3;
  /**
   * For each main-hand fingertip (thumb first), its distance to each second-hand fingertip and then
   * to the second hand's palm centre: 5 × 6 values, clamped at `CONTACT_CLAMP`.
   */
  contacts: number[];
}

/**
 * Where the second hand is and what the main hand's fingertips touch. Both hands are put in the
 * main hand's frame (its wrist at 0, its palm 1, flipped so the main hand reads as a right hand), so
 * a left-handed signer's mirror image gives the same numbers.
 */
export function twoHandFeatures(main: Hand, other: Hand, view: ViewOptions = {}): TwoHandFeatures | null {
  if (!isUsable(main) || !isUsable(other)) {
    return null;
  }
  const aspect = view.aspectRatio ?? 1;
  const mainIso = isotropic(main, aspect);
  const size = palmSize(mainIso);
  if (!(size > MIN_PALM)) {
    return null;
  }
  const origin = at(mainIso, LM.WRIST);
  const flip = needsFlip(main.handedness, view.mirrored ?? false);
  const a = reframe(mainIso, origin, size, flip);
  const b = reframe(isotropic(other, aspect), origin, size, flip);
  const targets = [...TIPS.map(tip => at(b, tip)), palmCentre(b)];
  const wrist = at(b, LM.WRIST);
  return {
    offset: { x: clamp(wrist.x, OFFSET_CLAMP), y: clamp(wrist.y, OFFSET_CLAMP), z: clamp(wrist.z, OFFSET_CLAMP) },
    contacts: TIPS.flatMap(tip => targets.map(target => Math.min(CONTACT_CLAMP, distance(at(a, tip), target)))),
  };
}

/**
 * Picks the main (dominant) hand and the second hand. Prefers a hand on the dominant side; a lone
 * hand is the main hand whatever its side. Ties go to the detector's surer hand.
 */
export function pickHands(hands: readonly Hand[], dominant: Handedness): { main: Hand; other: Hand | null } | null {
  const ranked = [...hands].sort((a, b) => {
    const side = Number(b.handedness === dominant) - Number(a.handedness === dominant);
    return side !== 0 ? side : b.score - a.score;
  });
  const [main, other] = ranked;
  return main ? { main, other: other ?? null } : null;
}

/**
 * Weight of each feature group. Each element is divided by √(group size) so a group's pull on the
 * distance does not grow with how many numbers it has. Starting values: tune them, and the
 * classifier's match radius, against real recorded samples.
 */
const GROUP_WEIGHTS = {
  extension: 1,
  tipDistances: 1,
  tipToPalm: 1,
  orientation: 0.75,
  offset: 0.75,
  contacts: 1,
} as const;

function weighted(values: readonly number[], group: keyof typeof GROUP_WEIGHTS): number[] {
  const w = GROUP_WEIGHTS[group] / Math.sqrt(values.length);
  return values.map(v => v * w);
}

function handVector(hand: NormalizedHand): number[] {
  const { palmNormal, pointing } = handOrientation(hand.points);
  return [
    ...weighted(fingerExtension(hand.points), 'extension'),
    ...weighted(fingertipDistances(hand.points), 'tipDistances'),
    ...weighted(fingertipToPalm(hand.points), 'tipToPalm'),
    ...weighted([palmNormal.x, palmNormal.y, palmNormal.z, pointing.x, pointing.y, pointing.z], 'orientation'),
  ];
}

export interface FrameFeatures {
  /** 1 or 2. Frames and templates only compare when this matches. */
  handCount: 1 | 2;
  /** Weighted feature vector: per hand (main first) then, for two hands, offset and contacts. */
  vector: number[];
}

export interface FeatureOptions extends ViewOptions {
  /** The signer's dominant hand. Default right. */
  dominantHand?: Handedness;
}

/** The classifier's input for a frame or a recorded sample. Null when no usable hand is in it. */
export function frameFeatures(
  hands: readonly Hand[],
  options: FeatureOptions = {},
): FrameFeatures | null {
  const picked = pickHands(hands.filter(isUsable), options.dominantHand ?? 'right');
  if (!picked) {
    return null;
  }
  const main = normalizeHand(picked.main, options);
  if (!main) {
    return null;
  }
  const other = picked.other ? normalizeHand(picked.other, options) : null;
  const pair = picked.other && other ? twoHandFeatures(picked.main, picked.other, options) : null;
  if (!other || !pair) {
    return { handCount: 1, vector: handVector(main) };
  }
  return {
    handCount: 2,
    vector: [
      ...handVector(main),
      ...handVector(other),
      ...weighted([pair.offset.x, pair.offset.y, pair.offset.z], 'offset'),
      ...weighted(pair.contacts, 'contacts'),
    ],
  };
}

/** `frameFeatures` for a detector frame, using the frame's own mirroring and aspect ratio. */
export function featuresOfFrame(frame: HandFrame, dominantHand: Handedness = 'right'): FrameFeatures | null {
  return frameFeatures(frame.hands, { mirrored: frame.mirrored, aspectRatio: frame.aspectRatio, dominantHand });
}

/** Euclidean distance between two equal-length vectors. */
export function vectorDistance(a: readonly number[], b: readonly number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i += 1) {
    const d = (a[i] as number) - (b[i] as number);
    sum += d * d;
  }
  return Math.sqrt(sum);
}

/** True when any landmark sits within `margin` of the picture's edge, so part of the hand may be cut off. */
export function nearEdge(frame: HandFrame, margin = 0.04): boolean {
  return frame.hands.some(hand => hand.landmarks.some(p => p.x < margin || p.x > 1 - margin || p.y < margin || p.y > 1 - margin));
}
