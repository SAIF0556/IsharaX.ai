/**
 * Synthetic hands for the fingerspelling coach tests.
 *
 * These are made-up geometric shapes (open hand, fist, one finger, two fingers), NOT ISL letters.
 * Tests may give them letter labels only because the coach spells words letter by letter; the
 * pairing is arbitrary and must never be copied into the real template file.
 */
import type { TemplateFileJson, TemplateSampleJson } from '@/features/mirror/handCoach/classifier';
import type { Hand, HandFrame, Handedness, Landmark } from '@/features/mirror/handCoach/types';

/** Straightness per finger, thumb to little finger: 1 straight, 0 curled. */
export type Extension = readonly [number, number, number, number, number];

export const OPEN: Extension = [1, 1, 1, 1, 1];
export const FIST: Extension = [0, 0, 0, 0, 0];
export const POINT: Extension = [0, 1, 0, 0, 0];
export const VEE: Extension = [0, 1, 1, 0, 0];

export interface PoseOptions {
  handedness?: Handedness;
  /** Wrist position in the picture (0..1). */
  wrist?: { x: number; y: number };
  /** Palm length in picture units. */
  size?: number;
  /** Turn in the picture plane, radians. */
  roll?: number;
  score?: number;
  /** Deterministic noise added to every coordinate, in palm lengths. */
  jitter?: number;
  seed?: number;
}

const DEG = Math.PI / 180;

interface P {
  x: number;
  y: number;
  z: number;
}

/** Builds a right hand in palm units (wrist at 0, fingers up = -y, thumb towards +x, curling to -z). */
function localRightHand(extension: Extension): P[] {
  const points: P[] = new Array(21);
  points[0] = { x: 0, y: 0, z: 0 };

  // Thumb: base, then three segments; its two hinges turn it across the palm.
  const [thumb = 1, ...fingers] = extension;
  const thumbBends = [0, 70 * DEG * (1 - thumb), 80 * DEG * (1 - thumb)];
  const thumbLengths = [0.35, 0.3, 0.25];
  let tp: P = { x: 0.22, y: -0.22, z: 0 };
  points[1] = tp;
  let phi = 0;
  thumbLengths.forEach((len, s) => {
    phi += thumbBends[s] as number;
    const dir = { x: 0.6 * Math.cos(phi) - 0.8 * Math.sin(phi), y: -0.6 * Math.sin(phi) - 0.8 * Math.cos(phi), z: -0.3 * Math.sin(phi) };
    tp = { x: tp.x + dir.x * len, y: tp.y + dir.y * len, z: tp.z + dir.z * len };
    points[2 + s] = tp;
  });

  const knuckles: P[] = [
    { x: 0.3, y: -0.95, z: 0 },
    { x: 0.08, y: -1, z: 0 },
    { x: -0.13, y: -0.95, z: 0 },
    { x: -0.32, y: -0.85, z: 0 },
  ];
  const lengths = [
    [0.45, 0.28, 0.22],
    [0.48, 0.3, 0.23],
    [0.45, 0.28, 0.22],
    [0.35, 0.22, 0.2],
  ];
  knuckles.forEach((mcp, f) => {
    const ext = fingers[f] ?? 1;
    const bends = [80 * DEG * (1 - ext), 100 * DEG * (1 - ext), 70 * DEG * (1 - ext)];
    const base = 5 + f * 4;
    points[base] = mcp;
    let p = mcp;
    let angle = 0;
    (lengths[f] as number[]).forEach((len, s) => {
      angle += bends[s] as number;
      p = { x: p.x, y: p.y - Math.cos(angle) * len, z: p.z - Math.sin(angle) * len };
      points[base + 1 + s] = p;
    });
  });
  return points;
}

/** Deterministic noise in -0.5..0.5 (Park-Miller), so jittered tests never flake. */
function random(seed: number): () => number {
  const MODULUS = 2147483647;
  let state = Math.abs(Math.floor(seed)) % MODULUS || 1;
  // Small seeds start near zero; a few rounds spread them out.
  for (let i = 0; i < 3; i += 1) {
    state = (state * 16807) % MODULUS;
  }
  return () => {
    state = (state * 16807) % MODULUS;
    return state / MODULUS - 0.5;
  };
}

/** A synthetic hand as a detector would report it on an unmirrored, square picture. */
export function pose(extension: Extension, options: PoseOptions = {}): Hand {
  const { handedness = 'right', wrist = { x: 0.5, y: 0.75 }, size = 0.12, roll = 0, score = 0.95, jitter = 0, seed = 7 } = options;
  const noise = random(seed);
  const cos = Math.cos(roll);
  const sin = Math.sin(roll);
  const landmarks: Landmark[] = localRightHand(extension).map(p => {
    const lx = (handedness === 'left' ? -p.x : p.x) + noise() * jitter;
    const ly = p.y + noise() * jitter;
    const lz = p.z + noise() * jitter;
    const rx = lx * cos - ly * sin;
    const ry = lx * sin + ly * cos;
    return { x: wrist.x + rx * size, y: wrist.y + ry * size, z: lz * size };
  });
  return { landmarks, handedness, score };
}

export function frameOf(hands: readonly Hand[], timestamp = 0, extra: Partial<Pick<HandFrame, 'mirrored' | 'aspectRatio'>> = {}): HandFrame {
  return { hands, timestamp, ...extra };
}

export const NO_HANDS = (timestamp: number): HandFrame => ({ hands: [], timestamp });

/** The same frame as a selfie camera's flipped picture would give it (handedness stays the real hand). */
export function mirrorFrame(frame: HandFrame): HandFrame {
  return {
    ...frame,
    mirrored: !frame.mirrored,
    hands: frame.hands.map(h => ({ ...h, landmarks: h.landmarks.map(p => ({ ...p, x: 1 - p.x })) })),
  };
}

/** The mirror-image scene signed by someone with the other dominant hand (real hands swap sides). */
export function otherHandedScene(frame: HandFrame): HandFrame {
  return {
    ...frame,
    hands: frame.hands.map(h => ({
      ...h,
      handedness: h.handedness === 'left' ? 'right' : 'left',
      landmarks: h.landmarks.map(p => ({ ...p, x: 1 - p.x })),
    })),
  };
}

export function sample(label: string, hands: readonly Hand[], extra: Partial<TemplateSampleJson> = {}): TemplateSampleJson {
  return {
    label,
    hands: hands.map(h => ({ handedness: h.handedness, landmarks: h.landmarks.map(p => [p.x, p.y, p.z] as [number, number, number]) })),
    ...extra,
  };
}

export function templateFile(templates: TemplateSampleJson[]): TemplateFileJson {
  return { version: 1, templates };
}

/** Two-hand scenes: main (right) hand pointing, the other (left) hand open, apart or close together. */
export function pairApart(options: { jitter?: number; seed?: number } = {}): Hand[] {
  return [
    pose(POINT, { handedness: 'right', wrist: { x: 0.68, y: 0.7 }, ...options }),
    pose(OPEN, { handedness: 'left', wrist: { x: 0.3, y: 0.75 }, ...options }),
  ];
}

export function pairClose(options: { jitter?: number; seed?: number } = {}): Hand[] {
  return [
    pose(POINT, { handedness: 'right', wrist: { x: 0.52, y: 0.62 }, roll: -60 * DEG, ...options }),
    pose(OPEN, { handedness: 'left', wrist: { x: 0.45, y: 0.78 }, roll: 20 * DEG, ...options }),
  ];
}
