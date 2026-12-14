/**
 * Drawing helpers for Class 6 Physical Education chapter 5 (yoga).
 * Pure drawing: only the `Draw` kit. Stick-figure poses that the figure kit cannot make (lying, face down, sitting from the side).
 */
import type { Draw, Opts } from '@/lineart/draw';
import type { Pt } from '@/lineart/scene';

export { arrowTo, badge, lab } from '@/lineart/gen/physical/ch4-handball';

/** The point `len` away from `p` at `deg` (0 = right, 90 = up on screen). */
export const polar = (p: Pt, len: number, deg: number): Pt => [p[0] + len * Math.cos((deg * Math.PI) / 180), p[1] - len * Math.sin((deg * Math.PI) / 180)];

/** A figure as a head, a torso and limbs, each limb a list of points. */
export interface Skel {
  head: Pt;
  torso: Pt[];
  limbs: Pt[][];
}

/** Draw a stick figure. */
export function skel(d: Draw, s: Skel, o: Opts = {}): void {
  d.circle(s.head, 9, { stroke: 3, ...o });
  d.path(s.torso, { stroke: 5, ...o });
  s.limbs.forEach(l => d.path(l, { stroke: 4, ...o }));
}

export interface LyingOpts {
  /** Thigh and shin angles in degrees (0 = flat along the floor, 90 = straight up). Both legs. */
  legs?: [number, number];
  /** Arms: along the sides, over the head, or reaching to the knees. */
  arms?: 'side' | 'up' | 'knees';
  /** Lift the head and chest off the floor. */
  headUp?: boolean;
  /** Draw only one leg raised and the other flat (single-leg pawanmuktasana). */
  oneLeg?: boolean;
}

/** A person lying on the back with the head on the left; `at` is the head-centre. Floor at y = at[1] + 9. */
export function lying(d: Draw, at: Pt, c: LyingOpts = {}, o: Opts = {}): Skel {
  const [t, s] = c.legs ?? [0, 0];
  const hip: Pt = [at[0] + 66, at[1] + 2];
  const knee = polar(hip, 38, t);
  const foot = polar(knee, 38, s);
  const flat: Pt[] = [hip, [hip[0] + 38, hip[1]], [hip[0] + 76, hip[1]]];
  const lift: Pt[] = [hip, knee, foot];
  const sh: Pt = [at[0] + 11, at[1] + 2];
  const arms: Pt[][] = c.arms === 'up' ? [[sh, [at[0] - 8, at[1] + 2], [at[0] - 30, at[1] + 2]]] : c.arms === 'knees' ? [[sh, polar(sh, 26, 40), knee]] : [[sh, [sh[0] + 28, sh[1] + 5], [sh[0] + 50, sh[1] + 5]]];
  const head: Pt = c.headUp ? [at[0] + 2, at[1] - 10] : at;
  const sk: Skel = { head, torso: [sh, hip], limbs: [c.oneLeg ? flat : lift, ...(c.oneLeg ? [lift] : []), ...arms] };
  skel(d, sk, o);
  return sk;
}

export interface ProneOpts {
  /** How far the chest is raised, in degrees from the floor (0 = flat). */
  chest?: number;
  /** How far the legs are raised, in degrees from the floor. */
  legs?: number;
  /** Arms stretched forward over the head (makarasana: head on the hands). */
  arms?: 'press' | 'under' | 'forward' | 'rest';
}

/** A person lying on the belly with the head on the left; `at` is the hip. The floor is at y = at[1] + 5. */
export function prone(d: Draw, at: Pt, c: ProneOpts = {}, o: Opts = {}): Skel {
  const chest = c.chest ?? 0;
  const sh = polar(at, 58, 180 - chest);
  const head = polar(sh, 16, 180 - chest + (chest > 20 ? 25 : 0));
  const foot = polar(at, 68, c.legs ?? 0);
  const floorY = at[1] + 5;
  const hand: Pt = [sh[0] - 4, floorY];
  const arm: Pt[] = c.arms === 'press' ? [sh, [sh[0] + 4, (sh[1] + floorY) / 2], hand] : c.arms === 'forward' ? [sh, [sh[0] - 24, floorY - 2], [sh[0] - 46, floorY - 2]] : c.arms === 'under' ? [sh, [sh[0] + 14, floorY - 6], [sh[0] + 36, floorY - 8]] : [sh, [sh[0] + 22, sh[1] + 6], [sh[0] + 44, sh[1] + 10]];
  const sk: Skel = { head, torso: [sh, at], limbs: [[at, foot], arm] };
  skel(d, sk, o);
  return sk;
}

/** A person sitting cross-legged seen from the front, drawn as a figure kit sitCrossed (use `front`). A mat under a person. */
export function mat(d: Draw, at: Pt, w = 120, o: Opts = {}): void {
  d.rect([at[0] - w / 2, at[1] - 3], [at[0] + w / 2, at[1] + 3], { role: 'accent', fill: 'accent', fillOpacity: 0.25, stroke: 2, ...o });
}

/** A ring of points (a breath cycle, a circle drawn by the head). */
export function ring(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  d.circle(c, r, { dash: true, stroke: 2, ...o });
}

/** A tick (right) or cross (wrong) mark. */
export function tick(d: Draw, at: Pt, o: Opts = {}): void {
  d.path([[at[0] - 8, at[1]], [at[0] - 2, at[1] + 7], [at[0] + 9, at[1] - 8]], { role: 'primary', stroke: 4, ...o });
}
export function cross(d: Draw, at: Pt, o: Opts = {}): void {
  d.line([at[0] - 8, at[1] - 8], [at[0] + 8, at[1] + 8], { role: 'accent', stroke: 4, ...o });
  d.line([at[0] - 8, at[1] + 8], [at[0] + 8, at[1] - 8], { role: 'accent', stroke: 4, ...o });
}
