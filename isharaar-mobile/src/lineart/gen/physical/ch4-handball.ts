/**
 * Drawing helpers for Class 6 Physical Education chapter 4 (handball skills).
 * Pure drawing: only the `Draw` kit and `gen/figures`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { sidePose, type Pose } from '@/lineart/gen/figures';
import { solve } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

/** A bilingual label (size 14 or more). */
export function lab(d: Draw, at: Pt, en: string, hi: string, o: Opts = {}): void {
  d.text(at, { en, hi }, { size: 14, ...o });
}

/** An arrow from a to b with a small head. */
export function arrowTo(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  d.line(a, b, o);
  d.path([[b[0] - ux * 9 - uy * 5, b[1] - uy * 9 + ux * 5], b, [b[0] - ux * 9 + uy * 5, b[1] - uy * 9 - ux * 5]], o);
}

/** A traffic cone (shanku) standing on `at`. */
export function cone(d: Draw, at: Pt, s = 7, o: Opts = {}): void {
  d.poly([[at[0] - s, at[1]], [at[0] + s, at[1]], [at[0], at[1] - s * 1.9]], { role: 'accent', ...o });
}

/** A ring with a number in it (step 1, 2, 3 or player 1, 2, 3). */
export function badge(d: Draw, at: Pt, n: number | string, o: Opts = {}): void {
  d.circle(at, 10, { role: 'accent', ...o });
  d.text([at[0], at[1] + 5], String(n), { size: 14, ...o });
}

/** A player seen from above: a ring, filled when `solid`. */
export function top(d: Draw, at: Pt, o: Opts & { solid?: boolean } = {}): void {
  const { solid, ...rest } = o;
  d.circle(at, 9, solid ? { fill: rest.role ?? 'ink', fillOpacity: 0.5, ...rest } : rest);
}

/** A small ball seen from above or the side. */
export function ball(d: Draw, at: Pt, r = 5, o: Opts = {}): void {
  d.circle(at, r, { role: 'accent', fill: 'accent', fillOpacity: 0.5, ...o });
}

/** Points on a circle of radius r around c, from degrees a0 to a1 (0 = right, clockwise on screen). */
export function arcPts(c: Pt, r: number, a0: number, a1: number, n = 14): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
  });
}

/** The stages of an overhand throw, as custom side poses (the throwing arm is the near arm). `lift` raises the hips (a jump). */
export function throwPose(stage: 'ready' | 'release' | 'follow', lift = 0): Pose {
  const base = sidePose('stand');
  const hip: Pt = [base.hip[0], base.hip[1] - lift];
  const legs = { thigh: [12, -12] as [number, number], knee: [4, 8] as [number, number] };
  if (stage === 'ready') {
    return { ...base, ...legs, hip, lean: -8, shoulder: [-75, 15], elbow: [-95, 0] };
  }
  if (stage === 'release') {
    return { ...base, ...legs, hip, lean: 10, shoulder: [165, 15], elbow: [0, 0] };
  }
  return { ...base, ...legs, hip, lean: 20, shoulder: [70, 15], elbow: [10, 0] };
}

const KIT_GROUND = 196;

/** Where a joint of a side-view `person` placed with the same `at`, `height` and `facing` lands in the scene. */
export function jointAt(pose: Pose, joint: 'hand' | 'elbow' | 'head' | 'shoulder', at: Pt, height: number, facing: 'right' | 'left' = 'right'): Pt {
  const sk = solve(pose);
  const arm = sk.arms[0];
  const p: Pt = joint === 'hand' ? (arm?.hand ?? sk.shoulder) : joint === 'elbow' ? (arm?.elbow ?? sk.shoulder) : joint === 'head' ? sk.head : sk.shoulder;
  const k = height / 135;
  const flip = facing === 'left' ? -1 : 1;
  return [at[0] + (p[0] - 160) * k * flip, at[1] + (p[1] - KIT_GROUND) * k];
}
