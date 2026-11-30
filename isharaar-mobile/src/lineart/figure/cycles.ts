/**
 * Pose cycles: joint angles as a periodic function of time. The numbers (period, swing, lean, bob)
 * come from `visual-grammar.json`, so "fast" and "slow" are edited as data, never in code.
 */
import grammar from '@/lineart/figure/visual-grammar.json';
import type { FigureScene } from '@/lineart/figure/schema';
import { SEG, type Pose } from '@/lineart/figure/rig';

export interface CycleParams {
  /** Seconds for one full cycle (two steps). */
  period: number;
  /** Degrees each thigh swings either side of vertical. */
  hipSwing: number;
  /** Degrees each upper arm swings either side of vertical. */
  armSwing: number;
  /** Torso lean in degrees. */
  lean: number;
  /** Rise of the body in flight, in scene units. */
  bob: number;
}

export const GROUND_Y = 196;
/** Hip height when standing straight (thigh + shin). */
export const HIP_REST = 60;
export const HIP_X = 160;

/** The cycle parameters for a scene: the action's cue, then the manner's cue applied on top. */
export function paramsFor(scene: FigureScene): CycleParams {
  const base = grammar.cues[scene.action === 'run' ? 'action.run' : 'action.walk'];
  const manner = scene.manner === 'fast' ? grammar.cues['manner.fast'] : scene.manner === 'slow' ? grammar.cues['manner.slow'] : null;
  const speed = manner?.speedMultiplier ?? 1;
  const stride = base.strideScale * (manner?.strideScale ?? 1);
  return {
    period: base.period / speed,
    hipSwing: base.hipSwing * stride,
    armSwing: base.armSwing * stride,
    lean: base.lean + (manner?.leanAdd ?? 0),
    bob: base.bob * stride,
  };
}

/** Knee bend for a leg at cycle angle `a` (radians): folded while the leg swings forward, nearly straight on the ground. */
function kneeBend(a: number, swing: number): number {
  const base = 12 + swing * 0.15;
  const recovery = Math.max(0, Math.cos(a + 0.55)) * swing * 1.6;
  return Math.min(base + recovery, 115);
}

/** The pose at time `t`. Periodic: `poseAt(p, t)` equals `poseAt(p, t + p.period)`. */
export function poseAt(p: CycleParams, t: number): Pose {
  const phase = (2 * Math.PI * t) / p.period;
  const sides = [0, 1].map(i => phase + i * Math.PI);
  const lift = p.bob * (0.5 - 0.5 * Math.cos(2 * phase));
  return {
    hip: [HIP_X, GROUND_Y - HIP_REST - lift],
    lean: p.lean,
    thigh: [p.hipSwing * Math.sin(sides[0] ?? 0), p.hipSwing * Math.sin(sides[1] ?? 0)],
    knee: [kneeBend(sides[0] ?? 0, p.hipSwing), kneeBend(sides[1] ?? 0, p.hipSwing)],
    shoulder: [-p.armSwing * Math.sin(sides[0] ?? 0), -p.armSwing * Math.sin(sides[1] ?? 0)],
    elbow: [75, 75],
  };
}

// ---------------------------------------------------------------------------------------------------
// Other actions. Each is a periodic pose function whose numbers come from `visual-grammar.json`.

const cue = grammar.cues;
const TAU = 2 * Math.PI;

/** Seconds for one loop of the scene's action (manner only scales run and walk). */
export function loopPeriod(scene: FigureScene): number {
  switch (scene.action) {
    case 'jump':
      return cue['action.jump'].period;
    case 'sit':
      return cue['action.sit'].period;
    case 'eat':
      return cue['action.eat'].period;
    case 'hold':
      return cue['action.hold'].period;
    case 'throw':
      return cue['action.throw'].period;
    case 'say':
      return cue['action.say'].period;
    default:
      return paramsFor(scene).period;
  }
}

/** Both feet leave the ground together, knees fold in the air, arms swing up. */
function jumpPose(t: number): Pose {
  const c = cue['action.jump'];
  const phase = (TAU * t) / c.period;
  const air = Math.max(0, Math.sin(phase));
  const crouch = Math.max(0, -Math.sin(phase));
  const lift = c.height * air;
  const thigh = 8 + 18 * air;
  const thighs: [number, number] = [thigh + 6, thigh - 8];
  const knees: [number, number] = [c.kneeBend * (0.25 * air + crouch), c.kneeBend * (0.25 * air + crouch) + 8];
  // Hip height from the legs, so the lower foot stands exactly on the ground until both leave it.
  const rad = (d: number) => (d * Math.PI) / 180;
  const reachOf = (i: 0 | 1) => SEG.thigh * Math.cos(rad(thighs[i])) + SEG.shin * Math.cos(rad(thighs[i] - knees[i]));
  const reach = Math.max(reachOf(0), reachOf(1));
  return {
    hip: [HIP_X, GROUND_Y - reach - lift],
    lean: 3 - 6 * air,
    thigh: thighs,
    knee: knees,
    shoulder: [-c.armRaise * air - 20 * crouch, -c.armRaise * air - 20 * crouch],
    elbow: [20, 20],
  };
}

/** Sitting on a bench: thighs forward, lower legs swing gently. */
function sitPose(t: number): Pose {
  const c = cue['action.sit'];
  const kick = c.legKick * Math.sin((TAU * t) / c.period);
  return {
    hip: [HIP_X, c.benchY],
    lean: 2,
    thigh: [88, 88],
    knee: [90 - kick, 90 + kick * 0.5],
    shoulder: [25, 10],
    elbow: [70, 40],
  };
}

/** Standing, one hand carries food to the mouth and back, the other rests. */
function eatPose(t: number): Pose {
  const c = cue['action.eat'];
  const up = 0.5 - 0.5 * Math.cos((TAU * t) / c.period);
  return {
    hip: [HIP_X, GROUND_Y - HIP_REST],
    lean: 3,
    thigh: [6, -6],
    knee: [6, 6],
    shoulder: [20 + (c.armUp - 20) * up, 10],
    elbow: [20 + (c.elbowBend - 20) * up, 60],
  };
}

/** Standing and holding something out in front, with a small sway. */
function holdPose(t: number): Pose {
  const c = cue['action.hold'];
  const sway = c.sway * Math.sin((TAU * t) / c.period);
  return {
    hip: [HIP_X, GROUND_Y - HIP_REST],
    lean: 3 + sway * 0.3,
    thigh: [5, -5],
    knee: [5, 5],
    shoulder: [c.armForward + sway, 10],
    elbow: [c.elbowBend, 60],
  };
}

const clamp01 = (x: number) => Math.min(Math.max(x, 0), 1);
const mix = (a: number, b: number, q: number) => a + (b - a) * q;
const ease = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);

/** The throwing arm's angle at time `t`: wind back, swing forward and let go at `releaseAt`, then relax. */
export function throwArm(t: number): number {
  const c = cue['action.throw'];
  const windEnd = c.releaseAt - 0.35;
  if (t < 0.3) {
    return mix(15, c.windBack, ease(clamp01(t / 0.3)));
  }
  if (t < c.releaseAt) {
    return t < windEnd ? c.windBack : mix(c.windBack, c.forward, ease(clamp01((t - windEnd) / 0.35)));
  }
  return mix(c.forward, 15, ease(clamp01((t - c.releaseAt) / 0.9)));
}

/** Standing, one arm winds back and throws forward. */
function throwPose(t: number): Pose {
  const c = cue['action.throw'];
  const lean = 4 - 7 * ease(clamp01(t / 0.3)) + 14 * ease(clamp01((t - (c.releaseAt - 0.35)) / 0.35)) - 7 * ease(clamp01((t - c.releaseAt) / 0.9));
  return {
    hip: [HIP_X, GROUND_Y - HIP_REST],
    lean,
    thigh: [10, -10],
    knee: [8, 6],
    shoulder: [throwArm(t), 12],
    elbow: [t < c.releaseAt ? 30 : 55, 70],
  };
}

/** Standing and talking: one hand lifts and moves as people do while they speak. */
function sayPose(t: number): Pose {
  const c = cue['action.say'];
  const k = Math.sin((TAU * t) / c.period);
  return {
    hip: [HIP_X, GROUND_Y - HIP_REST],
    lean: 2,
    thigh: [5, -5],
    knee: [5, 5],
    shoulder: [c.armLift + c.gesture * k, 8],
    elbow: [55 + 12 * k, 55],
  };
}

/** The pose of the scene's figure at time `t`. */
export function poseForScene(scene: FigureScene, t: number): Pose {
  switch (scene.action) {
    case 'jump':
      return jumpPose(t);
    case 'sit':
      return sitPose(t);
    case 'eat':
      return eatPose(t);
    case 'hold':
      return holdPose(t);
    case 'say':
      return sayPose(t);
    case 'throw': {
      const period = cue['action.throw'].period;
      return throwPose(((t % period) + period) % period);
    }
    default:
      return poseAt(paramsFor(scene), t);
  }
}
