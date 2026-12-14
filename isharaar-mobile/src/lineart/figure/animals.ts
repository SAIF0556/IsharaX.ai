/**
 * Four-legged animals in side view, facing right: one body plan with four silhouettes (dog, cat, horse, lamb) that walk, run,
 * jump, sit and eat. Pure geometry, no randomness. Motion numbers live in `visual-grammar.json` (`animal.*`); the shapes
 * below are the art. Feet never go below the ground line and a loop repeats exactly after one period.
 */
import { GROUND_Y } from '@/lineart/figure/cycles';
import type { AnimalName, MannerName } from '@/lineart/figure/schema';
import grammar from '@/lineart/figure/visual-grammar.json';
import type { FrameItem, Pt, Role } from '@/lineart/scene';

export type AnimalAction = 'walk' | 'run' | 'jump' | 'sit' | 'eat' | 'say';

interface Look {
  body: number;
  leg: number;
  headR: number;
  snout: number;
  /** Neck base to head centre when the head is up (x forward, y up is negative). */
  neck: [number, number];
  ears: 'floppy' | 'point' | 'long' | 'small';
  tail: 'up' | 'curl' | 'down' | 'stub';
  mane: boolean;
  round: boolean;
}

const LOOKS: Record<AnimalName, Look> = {
  dog: { body: 56, leg: 28, headR: 9, snout: 10, neck: [13, -15], ears: 'floppy', tail: 'up', mane: false, round: false },
  cat: { body: 44, leg: 22, headR: 8, snout: 5, neck: [10, -13], ears: 'point', tail: 'curl', mane: false, round: false },
  horse: { body: 80, leg: 48, headR: 7, snout: 17, neck: [22, -36], ears: 'long', tail: 'down', mane: true, round: false },
  lamb: { body: 46, leg: 22, headR: 8, snout: 5, neck: [10, -13], ears: 'small', tail: 'stub', mane: false, round: true },
};

const cues = grammar.cues;
const TAU = 2 * Math.PI;
const base = { closed: false, r: 0, text: '', size: 16, anchor: 'middle' as const, fillOpacity: 0, opacity: 1, noStroke: false, dash: false };
const line = (pts: Pt[], role: Role, stroke: number, closed = false): FrameItem => ({ ...base, kind: 'path', pts, role, stroke, closed });
const ring = (c: Pt, r: number, role: Role, stroke: number, filled = false): FrameItem => ({ ...base, kind: 'circle', pts: [c], r, role, stroke, fill: filled ? role : undefined, fillOpacity: filled ? 1 : 0 });
const rad = (d: number) => (d * Math.PI) / 180;
const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);

/** Seconds for one loop. Manner only changes how fast an animal walks or runs. */
export function animalPeriod(action: AnimalAction, manner: MannerName | null): number {
  const c = cues[`animal.${action}`];
  if (action !== 'walk' && action !== 'run') {
    return c.period;
  }
  const speed = manner === 'fast' ? cues['manner.fast'].speedMultiplier : manner === 'slow' ? cues['manner.slow'].speedMultiplier : 1;
  return c.period / speed;
}

interface Pose {
  /** Body rise above standing height. */
  rise: number;
  /** Per leg [back near, front near, back far, front far]: swing angle in degrees from vertical, forward positive, and foot lift. */
  swing: [number, number, number, number];
  lift: [number, number, number, number];
  /** 0 = head up, 1 = head down at the ground. */
  dip: number;
  /** Tail angle offset in degrees. */
  wag: number;
  sitting: boolean;
}

function poseOf(action: AnimalAction, manner: MannerName | null, t: number): Pose {
  const phase = (TAU * t) / animalPeriod(action, manner);
  const stand: Pose = { rise: 0, swing: [0, 0, 0, 0], lift: [0, 0, 0, 0], dip: 0, wag: 0, sitting: false };
  switch (action) {
    case 'walk':
    case 'run': {
      const c = cues[`animal.${action}`];
      const stride = manner === 'fast' ? cues['manner.fast'].strideScale : manner === 'slow' ? cues['manner.slow'].strideScale : 1;
      const a = c.swing * stride;
      // Diagonal pairs move together: back near with front far, front near with back far.
      const s = (o: number) => a * Math.sin(phase + o);
      const l = (o: number) => c.lift * Math.max(0, Math.cos(phase + o));
      return { ...stand, rise: c.bob * (0.5 - 0.5 * Math.cos(2 * phase)), swing: [s(0), s(Math.PI), s(Math.PI), s(0)], lift: [l(0), l(Math.PI), l(Math.PI), l(0)], wag: 10 * Math.sin(2 * phase) };
    }
    case 'jump': {
      const c = cues['animal.jump'];
      const air = Math.max(0, Math.sin(phase));
      const crouch = Math.max(0, -Math.sin(phase));
      return { ...stand, rise: c.height * air, swing: [-c.tuck * air, c.tuck * air, -c.tuck * air, c.tuck * air], lift: [0.5 * air, 0.5 * air, 0.5 * air, 0.5 * air], dip: 0.15 * crouch, wag: -20 * air };
    }
    case 'sit': {
      const c = cues['animal.sit'];
      return { ...stand, sitting: true, wag: c.wag * Math.sin(phase) };
    }
    case 'say':
      return { ...stand, wag: cues['animal.say'].wag * Math.sin(phase) };
    default: {
      const c = cues['animal.eat'];
      // Head goes down to the food, stays there a moment, comes up.
      const x = (((t % c.period) + c.period) % c.period) / c.period;
      const dip = x < 0.25 ? x / 0.25 : x < 0.75 ? 1 : (1 - x) / 0.25;
      return { ...stand, dip: clamp01(dip), wag: c.wag * Math.sin(phase * 2) };
    }
  }
}

/** Where the head and the tail tip are, shared by the drawing and by the tests. */
export function animalParts(name: AnimalName, action: AnimalAction, manner: MannerName | null, t: number, cx = 160) {
  const look = LOOKS[name];
  const pose = poseOf(action, manner, t);
  const items: FrameItem[] = [];

  // Body line. Sitting tilts it: the rump rests on the ground, the chest stays up.
  const standY = GROUND_Y - look.leg - pose.rise;
  const rump: Pt = pose.sitting ? [cx - look.body / 2, GROUND_Y - 7] : [cx - look.body / 2, standY];
  const chest: Pt = pose.sitting ? [cx + look.body / 2 - 12, GROUND_Y - look.leg - 8] : [cx + look.body / 2, standY];

  // Head: from the neck base, rotated from "up" towards "down in front" by `dip`.
  const neckBase: Pt = [chest[0], chest[1] - 2];
  const len = Math.hypot(look.neck[0], look.neck[1]);
  const up = Math.atan2(look.neck[1], look.neck[0]);
  const down = rad(80);
  const a = up + (down - up) * pose.dip;
  const head: Pt = [neckBase[0] + len * Math.cos(a), neckBase[1] + len * Math.sin(a)];
  const faceAngle = a + rad(look.neck[1] < -20 ? 55 : 35); // the muzzle points forward and down from the head
  // The muzzle touches the ground when the head is down, never goes through it.
  const muzzle: Pt = [head[0] + look.snout * Math.cos(faceAngle - rad(30)), Math.min(GROUND_Y, head[1] + look.snout * Math.sin(faceAngle - rad(30)) * 0.6 + 2)];

  // Far legs first (thinner, primary role), then the body, then the near legs on top.
  const legs: Array<{ hip: Pt; role: Role; stroke: number; i: number }> = [
    { hip: [rump[0] + 5, rump[1]], role: 'primary', stroke: 2.5, i: 2 },
    { hip: [chest[0] - 5, chest[1]], role: 'primary', stroke: 2.5, i: 3 },
    { hip: [rump[0] + 5, rump[1]], role: 'ink', stroke: 3.5, i: 0 },
    { hip: [chest[0] - 5, chest[1]], role: 'ink', stroke: 3.5, i: 1 },
  ];
  const drawLeg = (L: (typeof legs)[number]) => {
    const front = L.i === 1 || L.i === 3;
    if (pose.sitting) {
      if (front) {
        return line([L.hip, [L.hip[0] + 2, GROUND_Y]], L.role, L.stroke);
      }
      // A folded haunch: thigh forward along the ground to a foot under the chest.
      return line([L.hip, [L.hip[0] + look.leg * 0.35, GROUND_Y - 6], [L.hip[0] + look.leg * 0.7, GROUND_Y]], L.role, L.stroke);
    }
    const swing = pose.swing[L.i] ?? 0;
    const lift = (pose.lift[L.i] ?? 0) * look.leg * 0.35;
    const foot: Pt = [L.hip[0] + look.leg * Math.sin(rad(swing)), Math.min(GROUND_Y, L.hip[1] + look.leg * Math.cos(rad(swing)) - lift)];
    const knee: Pt = [(L.hip[0] + foot[0]) / 2 - (front ? -3 : 4), (L.hip[1] + foot[1]) / 2];
    return line([L.hip, knee, foot, [foot[0] + 4, foot[1]]], L.role, L.stroke);
  };
  items.push(drawLeg(legs[0] as (typeof legs)[number]), drawLeg(legs[1] as (typeof legs)[number]));

  // Body.
  if (look.round) {
    const c: Pt = [(rump[0] + chest[0]) / 2, (rump[1] + chest[1]) / 2 - 3];
    const pts = Array.from({ length: 24 }, (_, k) => [c[0] + (look.body / 2 + 4) * Math.cos((k / 24) * TAU), c[1] + 15 * Math.sin((k / 24) * TAU)] as Pt);
    items.push(line(pts, 'ink', 3.5, true));
  } else {
    items.push(line([rump, chest], 'ink', 4));
    items.push(line([neckBase, head], 'ink', look.neck[1] < -20 ? 5 : 4));
  }
  if (look.round) {
    items.push(line([neckBase, head], 'ink', 4));
  }
  if (look.mane) {
    for (let k = 1; k <= 4; k++) {
      const p: Pt = [neckBase[0] + ((head[0] - neckBase[0]) * k) / 5, neckBase[1] + ((head[1] - neckBase[1]) * k) / 5];
      items.push(line([p, [p[0] - 7, p[1] - 1]], 'ink', 2.5));
    }
  }

  // Head, muzzle, eye, ears.
  items.push(ring(head, look.headR, 'ink', 3));
  items.push(line([[head[0] + look.headR * 0.6, head[1] + 1], muzzle], 'ink', 3));
  items.push(ring([head[0] + 2, head[1] - 2], 1.6, 'ink', 1.5, true));
  const [hx, hy] = head;
  const r = look.headR;
  if (look.ears === 'floppy') {
    items.push(line([[hx - 2, hy - r + 1], [hx - 7, hy + 5], [hx - 1, hy + 4]], 'ink', 2.5));
  } else if (look.ears === 'point') {
    items.push(line([[hx - 6, hy - r + 3], [hx - 4, hy - r - 7], [hx, hy - r]], 'ink', 2.5));
    items.push(line([[hx + 1, hy - r], [hx + 5, hy - r - 7], [hx + 7, hy - r + 3]], 'ink', 2.5));
  } else if (look.ears === 'long') {
    items.push(line([[hx - 2, hy - r + 1], [hx - 4, hy - r - 9], [hx + 2, hy - r]], 'ink', 2.5));
  } else {
    items.push(line([[hx - 3, hy - r + 2], [hx - 10, hy - r + 5]], 'ink', 3));
  }

  // Tail.
  const wag = rad(pose.wag);
  const tailBase: Pt = [rump[0], rump[1] + (pose.sitting ? -2 : 0)];
  let tailTip: Pt;
  if (look.tail === 'up') {
    tailTip = [tailBase[0] - 14 * Math.cos(rad(55) - wag), tailBase[1] - 20 * Math.sin(rad(55) - wag)];
    items.push(line([tailBase, tailTip], 'ink', 3));
  } else if (look.tail === 'curl') {
    const mid: Pt = [tailBase[0] - 12, tailBase[1] - 6 + 4 * Math.sin(wag * 3)];
    tailTip = [mid[0] - 3 + 6 * Math.sin(wag * 2), mid[1] - 20];
    items.push(line([tailBase, mid, tailTip], 'ink', 3));
  } else if (look.tail === 'down') {
    tailTip = [tailBase[0] - 10 - 4 * Math.sin(wag * 2), tailBase[1] + 34];
    items.push(line([tailBase, [tailBase[0] - 8, tailBase[1] + 14], tailTip], 'ink', 3.5));
  } else {
    tailTip = [tailBase[0] - 7, tailBase[1] - 3 + 3 * Math.sin(wag * 2)];
    items.push(line([tailBase, tailTip], 'ink', 3.5));
  }

  items.push(drawLeg(legs[2] as (typeof legs)[number]), drawLeg(legs[3] as (typeof legs)[number]));
  return { items, head, muzzle, tailTip, rump, chest };
}

/** Body length: pairs and groups of animals are spaced by it so long bodies do not overlap. */
export const animalLength = (name: AnimalName): number => LOOKS[name].body;

/** The ground point where food lies, in front of the animal's muzzle when its head is down. */
export const animalFoodPoint = (name: AnimalName, cx = 160): Pt => {
  const look = LOOKS[name];
  return [cx + look.body / 2 + look.neck[0] * 0.6 + look.snout + 6, GROUND_Y - 6];
};
