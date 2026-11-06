/**
 * The transfer scene: a boy tosses food to a dog. One loop of `TRANSFER_PERIOD` seconds:
 * holds the food, winds up, swings and lets go, the food flies in an arc, the dog catches it and eats.
 * Pure: `transferFrameAt(scene, t)` returns a `Frame` like every other scene.
 */
import { GROUND_Y, HIP_REST } from '@/lineart/figure/cycles';
import { solve, type Pose, type Skeleton } from '@/lineart/figure/rig';
import type { TransferScene } from '@/lineart/figure/schema';
import type { Frame, FrameItem, Pt, Role } from '@/lineart/scene';
import { VIEW_H, VIEW_W } from '@/lineart/scene';

export const TRANSFER_PERIOD = 4;

const BOY_X = 70;
const DOG_X = 250;
const RELEASE_AT = 2;
const LAND_AT = 3;

const base = { closed: false, r: 0, text: '', size: 16, anchor: 'middle' as const, fillOpacity: 0, opacity: 1, noStroke: false, dash: false };
const path = (pts: Pt[], role: Role, stroke: number): FrameItem => ({ ...base, kind: 'path', pts, role, stroke });
const circle = (c: Pt, r: number, role: Role, stroke: number, filled = false): FrameItem => ({ ...base, kind: 'circle', pts: [c], r, role, stroke, fill: filled ? role : undefined, fillOpacity: filled ? 1 : 0 });

const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
/** 0 before `from`, 1 after `to`, eased in between. */
const ramp = (t: number, from: number, to: number) => ease(clamp01((t - from) / (to - from)));
const mix = (a: number, b: number, q: number) => a + (b - a) * q;

/** The throwing arm's angle (degrees from straight down, forward positive) at time `t`. */
function throwArm(t: number): number {
  const rest = 15;
  const back = -55;
  const forward = 85;
  if (t < 1.6) {
    return mix(rest, back, ramp(t, 1, 1.6));
  }
  if (t < 2.8) {
    return mix(back, forward, ramp(t, 1.6, RELEASE_AT));
  }
  return mix(forward, rest, ramp(t, 2.8, 3.6));
}

function boyPose(t: number): Pose {
  return {
    hip: [BOY_X, GROUND_Y - HIP_REST],
    lean: mix(4, -3, ramp(t, 1, 1.6)) + mix(0, 9, ramp(t, 1.6, RELEASE_AT)) - mix(0, 6, ramp(t, 2.8, 3.6)),
    thigh: [8, -8],
    knee: [8, 6],
    shoulder: [throwArm(t), 12],
    elbow: [t >= 1 && t < 2.8 ? 25 : 55, 70],
  };
}

function drawBoy(sk: Skeleton): FrameItem[] {
  const limb = (i: number, role: Role, stroke: number): FrameItem[] => {
    const leg = sk.legs[i];
    const arm = sk.arms[i];
    return [
      ...(leg ? [path([sk.hip, leg.knee, leg.ankle, leg.toe], role, stroke)] : []),
      ...(arm ? [path([sk.shoulder, arm.elbow, arm.hand], role, stroke)] : []),
    ];
  };
  return [...limb(1, 'primary', 2.5), path([sk.hip, sk.shoulder, sk.neck], 'ink', 3.5), circle(sk.head, 12, 'ink', 3), ...limb(0, 'ink', 3.5)];
}

/** The dog's mouth when its head is up, where the food is caught. */
const MOUTH: Pt = [DOG_X - 58, GROUND_Y - 46];

function drawDog(t: number): FrameItem[] {
  const y = GROUND_Y - 28;
  const rump: Pt = [DOG_X + 26, y];
  const chest: Pt = [DOG_X - 24, y];
  // The head dips and chews after the catch (two quick bobs), then lifts again.
  const eating = clamp01((t - (LAND_AT + 0.05)) / 0.75);
  const dip = eating > 0 && eating < 1 ? 14 * Math.abs(Math.sin(eating * Math.PI * 2)) : 0;
  const head: Pt = [DOG_X - 44, y - 22 + dip];
  const snout: Pt = [head[0] - 16, head[1] + 6];
  const wag = 28 * Math.sin((2 * Math.PI * t * 3) / 1) * (t > LAND_AT ? 1 : 0.4);
  const tailTip: Pt = [rump[0] + 14 * Math.cos(((-60 + wag) * Math.PI) / 180), rump[1] + 22 * Math.sin(((-60 + wag) * Math.PI) / 180)];
  const leg = (x: number, role: Role): FrameItem => path([[x, y], [x, GROUND_Y]], role, role === 'ink' ? 3 : 2.5);
  return [
    leg(rump[0] - 4, 'primary'),
    leg(chest[0] + 6, 'primary'),
    path([rump, chest], 'ink', 3.5),
    path([chest, [head[0] + 4, head[1] + 8]], 'ink', 3.5),
    path([rump, tailTip], 'ink', 3),
    circle(head, 9, 'ink', 3),
    path([[head[0] - 7, head[1] + 2], snout], 'ink', 3),
    path([[head[0] + 2, head[1] - 8], [head[0] + 9, head[1] - 17], [head[0] + 9, head[1] - 4]], 'ink', 2.5),
    leg(rump[0], 'ink'),
    leg(chest[0], 'ink'),
  ];
}

export function transferFrameAt(_scene: TransferScene, time: number): Frame {
  const t = ((time % TRANSFER_PERIOD) + TRANSFER_PERIOD) % TRANSFER_PERIOD;
  const pose = boyPose(t);
  const sk = solve(pose);
  const items: FrameItem[] = [path([[20, GROUND_Y], [VIEW_W - 20, GROUND_Y]], 'grid', 2), ...drawBoy(sk), ...drawDog(t)];

  // The food: in the hand, then in flight along an arc to the dog's mouth, then gone (eaten).
  const releaseHand = solve(boyPose(RELEASE_AT)).arms[0]?.hand ?? sk.shoulder;
  const hand = sk.arms[0]?.hand ?? sk.shoulder;
  if (t < RELEASE_AT) {
    items.push(circle([hand[0] + 3, hand[1] - 3], 5, 'accent', 2.5, true));
  } else if (t < LAND_AT + 0.05) {
    const s = clamp01((t - RELEASE_AT) / (LAND_AT - RELEASE_AT));
    const x = mix(releaseHand[0], MOUTH[0], s);
    const y = mix(releaseHand[1], MOUTH[1], s) - 4 * 32 * s * (1 - s);
    items.push(circle([x, y], 5, 'accent', 2.5, true));
  }
  return { w: VIEW_W, h: VIEW_H, items };
}
