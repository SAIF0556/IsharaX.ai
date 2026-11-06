/**
 * A side-view stick-boy facing right. Angles are degrees from straight down for limbs (positive swings
 * forward, towards +x) and from straight up for the torso (positive leans forward). Everything here is
 * pure geometry: `solve` turns joint angles into points, and segment lengths never change.
 */
import type { Pt } from '@/lineart/scene';

export const SEG = { torso: 46, neck: 5, headR: 12, thigh: 30, shin: 30, foot: 9, upperArm: 21, foreArm: 21 } as const;

export interface Pose {
  /** Hip position in the scene. */
  hip: Pt;
  /** Torso lean from vertical. */
  lean: number;
  /** Thigh angle from vertical, per leg (index 0 is the near leg). */
  thigh: [number, number];
  /** Knee bend: how far the shin folds back behind the thigh (0 = straight). */
  knee: [number, number];
  /** Upper-arm angle from vertical, per arm. */
  shoulder: [number, number];
  /** Elbow bend: how far the forearm folds forward of the upper arm. */
  elbow: [number, number];
}

export interface Skeleton {
  head: Pt;
  neck: Pt;
  hip: Pt;
  shoulder: Pt;
  /** Per side: knee and ankle and toe. */
  legs: Array<{ knee: Pt; ankle: Pt; toe: Pt }>;
  /** Per side: elbow and hand. */
  arms: Array<{ elbow: Pt; hand: Pt }>;
}

const rad = (deg: number) => (deg * Math.PI) / 180;
/** A point `len` away from `from`, at `deg` from straight down (positive = forward). */
const down = (from: Pt, deg: number, len: number): Pt => [from[0] + len * Math.sin(rad(deg)), from[1] + len * Math.cos(rad(deg))];

export function solve(p: Pose): Skeleton {
  const shoulder: Pt = [p.hip[0] + SEG.torso * Math.sin(rad(p.lean)), p.hip[1] - SEG.torso * Math.cos(rad(p.lean))];
  const neck: Pt = [shoulder[0] + SEG.neck * Math.sin(rad(p.lean)), shoulder[1] - SEG.neck * Math.cos(rad(p.lean))];
  const head: Pt = [neck[0] + SEG.headR * Math.sin(rad(p.lean)), neck[1] - SEG.headR * Math.cos(rad(p.lean))];
  const legs = [0, 1].map(i => {
    const thigh = p.thigh[i] ?? 0;
    const shinAngle = thigh - (p.knee[i] ?? 0);
    const knee = down(p.hip, thigh, SEG.thigh);
    const ankle = down(knee, shinAngle, SEG.shin);
    const toe = down(ankle, shinAngle + 90, SEG.foot);
    return { knee, ankle, toe };
  });
  const arms = [0, 1].map(i => {
    const upper = p.shoulder[i] ?? 0;
    const elbow = down(shoulder, upper, SEG.upperArm);
    const hand = down(elbow, upper + (p.elbow[i] ?? 0), SEG.foreArm);
    return { elbow, hand };
  });
  return { head, neck, hip: p.hip, shoulder, legs, arms };
}
