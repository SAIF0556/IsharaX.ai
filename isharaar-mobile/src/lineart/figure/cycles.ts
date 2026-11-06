/**
 * Pose cycles: joint angles as a periodic function of time. The numbers (period, swing, lean, bob)
 * come from `visual-grammar.json`, so "fast" and "slow" are edited as data, never in code.
 */
import grammar from '@/lineart/figure/visual-grammar.json';
import type { FigureScene } from '@/lineart/figure/schema';
import type { Pose } from '@/lineart/figure/rig';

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
