/**
 * Drawing helpers for Class 4 Physical Education (Khel Yoga / खेल योग) picture lessons and chapter games.
 * A copy of the Class 3 Khel Yoga kit (same house style), plus what Class 4 needs: a racquet, a shuttlecock,
 * a bucket seen from the side and a three-legged pair. Pure geometry on a `Draw`; only the shared figure kit is
 * imported, so no shared file changes.
 *
 * House style (set by Class 3 and kept here):
 *   - a skill is shown as numbered steps: one pose per step, with `badge(d, at, n)` naming the step;
 *   - a game is shown from above (`court`, `spot`) and the start / stop sign is a flag (`teacher(d, x, 'up')`):
 *     flag up means start, flag down means stop (the book's whistle, music or clap, made visible);
 *   - yoga poses use `front` (standing, sitting cross-legged) and the stick figures below (`sitSide`, `lying`,
 *     `prone`) on a `mat`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { SEG, solve } from '@/lineart/figure/rig';
import { arc, front, frontItems, frontPose, person, PERSON_HEIGHT, type FrontPose, type FrontPoseName, type Glyph, type PersonLook, type Pose } from '@/lineart/gen/figures';
import type { Check } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** `cap('Look', 'देखो')`. */
export const cap = (en: string, hi: string): Bi => ({ en, hi });

/** The ground line every standing figure uses. */
export const GROUND = 196;

/** A label (size 14 unless given), centred on `p`; `p` is near the text's baseline. */
export function label(d: Draw, p: Pt, text: string | Bi, o: Opts = {}): void {
  d.text(p, text, { size: 14, ...o });
}

/** A quick check with the right answer placed at `slot` among the wrong ones. */
export function ask(question: Bi, right: Bi, wrong: readonly Bi[], why: Bi, slot = 0): Check {
  const pos = Math.max(0, Math.min(slot, wrong.length));
  const options = [...wrong.slice(0, pos), right, ...wrong.slice(pos)];
  return { question, options, answer: options.indexOf(right), why };
}

/** A numbered ring: step 1, 2, 3... of a movement. */
export function badge(d: Draw, at: Pt, n: number | string, o: Opts = {}): void {
  d.circle(at, 11, { role: 'accent', stroke: 2.5, ...o });
  d.text([at[0], at[1] + 5], String(n), { size: 14, ...o, role: 'ink' });
}

/** An arrow from a to b with a small head. */
export function arrowTo(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  d.line(a, b, { stroke: 2.5, ...o });
  d.path([[b[0] - ux * 9 - uy * 5, b[1] - uy * 9 + ux * 5], b, [b[0] - ux * 9 + uy * 5, b[1] - uy * 9 - ux * 5]], { stroke: 2.5, ...o });
}

/** A tick: a "yes" mark that is a shape, not only a colour. */
export function tick(d: Draw, c: Pt, o: Opts = {}): void {
  d.path([[c[0] - 9, c[1]], [c[0] - 3, c[1] + 7], [c[0] + 10, c[1] - 9]], { role: 'primary', stroke: 4, ...o });
}

/** A cross: a "no" mark. */
export function cross(d: Draw, c: Pt, o: Opts = {}): void {
  d.line([c[0] - 8, c[1] - 8], [c[0] + 8, c[1] + 8], { role: 'accent', stroke: 4, ...o });
  d.line([c[0] + 8, c[1] - 8], [c[0] - 8, c[1] + 8], { role: 'accent', stroke: 4, ...o });
}

/** Points on a curve from `a` to `b` that rises `h` above the straight line (a ball in flight). */
export function flight(a: Pt, b: Pt, h: number, n = 14): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 4 * h * t * (1 - t)] as Pt;
  });
}

/** A ball: a ring with a seam, so it reads as a ball and not a dot. */
export function ball(d: Draw, c: Pt, r = 7, o: Opts = {}): void {
  d.circle(c, r, { stroke: 2.5, ...o });
  d.path(arc([c[0] - r * 1.2, c[1]], r * 1.05, -42, 42, 6), { stroke: 1.5, ...o });
}

/** A ball flying along `pts` (dashed path, then the ball at the end). */
export function ballFlies(d: Draw, pts: readonly Pt[], o: Opts & { r?: number } = {}): void {
  const at = o.at ?? d.t;
  d.path(pts, { dash: true, stroke: 2, role: 'grid', at, dur: 0.8 });
  ball(d, pts[pts.length - 1] ?? [0, 0], o.r ?? 6, { ...o, at: at + 0.8 });
}

// ---------------------------------------------------------------------------------------------------
// People.

/** A side-view pose (rig angles) moved up or down so its lowest foot stands on the ground. */
export function side(p: Partial<Pose>): Pose {
  const base: Pose = { hip: [160, GROUND - SEG.thigh - SEG.shin], lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12], ...p };
  const sk = solve(base);
  const lowest = Math.max(...sk.legs.flatMap(l => [l.ankle[1], l.toe[1]]));
  return { ...base, hip: [base.hip[0], base.hip[1] + (GROUND - lowest)] };
}

const natural = (look?: PersonLook): number => (look === 'adult' || look === 'woman' ? PERSON_HEIGHT * 0.8 : PERSON_HEIGHT);

/** Where a joint of a side-view person lands in the scene (`person(d, { at, pose, height, facing, look })`). */
export function jointOf(pose: Pose, at: Pt, height: number, which: 'hand' | 'farHand' | 'foot' | 'farFoot' | 'head' | 'knee', facing: 'left' | 'right' = 'right', look?: PersonLook): Pt {
  const sk = solve(pose);
  const k = height / natural(look);
  const p: Pt = which === 'hand' ? (sk.arms[0]?.hand ?? sk.shoulder) : which === 'farHand' ? (sk.arms[1]?.hand ?? sk.shoulder) : which === 'foot' ? (sk.legs[0]?.ankle ?? sk.hip) : which === 'farFoot' ? (sk.legs[1]?.ankle ?? sk.hip) : which === 'knee' ? (sk.legs[0]?.knee ?? sk.hip) : sk.head;
  const flip = facing === 'left' ? -1 : 1;
  return [at[0] + (p[0] - 160) * k * flip, at[1] + (p[1] - GROUND) * k];
}

/** A side-view child in a pose, standing on `x`. */
export function kid(d: Draw, x: number, pose: Partial<Pose>, o: { height?: number; look?: PersonLook; facing?: 'left' | 'right'; at?: number; hideAt?: number; dash?: boolean; y?: number } = {}): Pose {
  const p = side(pose);
  person(d, { at: [x, o.y ?? GROUND], pose: p, height: o.height ?? 110, look: o.look, facing: o.facing, start: o.at, hideAt: o.hideAt, dash: o.dash });
  return p;
}

/** Where a front-view person's hand lands: `which` 0 is the figure's right hand (viewer's left), 1 its left. */
export function frontHand(pose: FrontPose | FrontPoseName, at: Pt, height: number, which: 0 | 1): Pt {
  const items = frontItems({ pose });
  const arm = items[5 + which];
  const p = arm?.pts[arm.pts.length - 1] ?? [0, 0];
  const k = height / PERSON_HEIGHT;
  return [at[0] + p[0] * k, at[1] + p[1] * k];
}

/** A front pose built from a named one with changes. */
export const fpose = (base: FrontPoseName, change: Partial<FrontPose> = {}): FrontPose => ({ ...frontPose(base), ...change });

/** Front view, both hands joined above the head (Vrikshasana step 2). */
export const HANDS_UP_JOINED: FrontPose['arms'] = [
  [170, 58],
  [170, 58],
];

/**
 * The teacher's start / stop sign: a grown-up holding a flag up (start) or down (stop). It replaces the book's
 * whistle, which a Deaf child may not hear. `x` is where the teacher stands.
 */
export function teacher(d: Draw, x: number, flagState: 'up' | 'down', o: { height?: number; at?: number; hideAt?: number; y?: number } = {}): void {
  const h = o.height ?? 100;
  const y = o.y ?? GROUND;
  const pose = fpose('stand', { arms: [[14, 4], flagState === 'up' ? [165, 0] : [30, 0]] });
  const at = o.at ?? d.t;
  front(d, { at: [x, y], pose, height: h, look: 'woman', start: at, hideAt: o.hideAt });
  flag(d, frontHand(pose, [x, y], h, 1), flagState, { at: at + 0.3, hideAt: o.hideAt });
}

/** A hand flag held at `hand`: the pole goes up (start) or hangs down and out (stop). */
export function flag(d: Draw, hand: Pt, flagState: 'up' | 'down', o: Opts = {}): void {
  const [x, y] = hand;
  if (flagState === 'up') {
    d.line([x, y + 4], [x, y - 34], { stroke: 3, ...o });
    d.poly([[x, y - 34], [x + 24, y - 30], [x + 24, y - 16], [x, y - 20]], { role: 'accent', fill: 'accent', fillOpacity: 0.45, stroke: 2.5, ...o });
  } else {
    d.line([x, y - 4], [x + 14, y + 26], { stroke: 3, ...o });
    d.poly([[x + 14, y + 26], [x + 30, y + 14], [x + 36, y + 26], [x + 20, y + 36]], { role: 'accent', fill: 'accent', fillOpacity: 0.45, stroke: 2.5, ...o });
  }
}

// ---------------------------------------------------------------------------------------------------
// The playing area seen from above.

/** A court seen from above, with a centre line when `centre` is set. */
export function court(d: Draw, a: Pt, b: Pt, o: Opts & { centre?: 'v' | 'h' } = {}): void {
  const { centre, ...rest } = o;
  d.rect(a, b, { role: 'grid', stroke: 2.5, ...rest });
  if (centre === 'v') {
    const mx = (a[0] + b[0]) / 2;
    d.line([mx, a[1]], [mx, b[1]], { stroke: 2.5, ...rest });
  } else if (centre === 'h') {
    const my = (a[1] + b[1]) / 2;
    d.line([a[0], my], [b[0], my], { stroke: 2.5, ...rest });
  }
}

/** A player seen from above: team A is a filled ring, team B an empty one (shape, not colour, tells them apart). */
export function spot(d: Draw, at: Pt, team: 'A' | 'B' = 'A', o: Opts & { r?: number } = {}): void {
  const r = o.r ?? 7;
  d.circle(at, r, { stroke: 2.5, ...(team === 'A' ? { fill: 'ink' as const, fillOpacity: 0.85 } : null), ...o });
}

/** A traffic cone standing on `at`. */
export function cone(d: Draw, at: Pt, s = 9, o: Opts = {}): void {
  d.poly([[at[0] - s, at[1]], [at[0] + s, at[1]], [at[0], at[1] - s * 2]], { role: 'accent', stroke: 2.5, ...o });
  d.line([at[0] - s * 0.5, at[1] - s], [at[0] + s * 0.5, at[1] - s], { role: 'accent', stroke: 2, ...o });
}

/** A cone seen from above: a ring with a dot. */
export function coneTop(d: Draw, at: Pt, o: Opts = {}): void {
  d.circle(at, 6, { role: 'accent', stroke: 2.5, ...o });
  d.circle(at, 1.6, { role: 'accent', fill: 'accent', fillOpacity: 1, ...o });
}

/** A crumpled paper ball. */
export function paperBall(d: Draw, c: Pt, r = 7, o: Opts = {}): void {
  const pts = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2;
    const rr = r * (i % 2 ? 0.75 : 1);
    return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)] as Pt;
  });
  d.poly(pts, { stroke: 2, ...o });
}

/** A flat hoop seen from the side (an ellipse on the ground). */
export function hoop(d: Draw, at: Pt, rx = 20, o: Opts = {}): void {
  d.path(arc(at, rx, 0, 360, 24, rx * 0.3), { stroke: 2.5, ...o });
}

/** A hoop seen from above: a ring. */
export function hoopTop(d: Draw, at: Pt, r = 14, o: Opts = {}): void {
  d.circle(at, r, { stroke: 2.5, ...o });
}

/** A target circle drawn on a wall (two rings). */
export function target(d: Draw, c: Pt, r = 20, o: Opts = {}): void {
  d.circle(c, r, { stroke: 2.5, ...o });
  d.circle(c, r * 0.45, { stroke: 2, role: 'accent', ...o });
}

/** A wall seen from the side: an upright band with bricks. */
export function wall(d: Draw, x: number, top = 40, o: Opts = {}): void {
  d.rect([x, top], [x + 14, GROUND], { stroke: 2.5, ...o });
  for (let y = top + 18; y < GROUND; y += 18) {
    d.line([x, y], [x + 14, y], { role: 'grid', stroke: 1.5, ...o });
  }
}

/** A stack of `n` flat stones, each a little smaller, resting on `at` (Seven Stones). */
export function stoneTower(d: Draw, at: Pt, n: number, o: Opts & { w?: number; h?: number } = {}): void {
  const w = o.w ?? 34;
  const h = o.h ?? 7;
  for (let i = 0; i < n; i++) {
    const half = (w - i * 3) / 2;
    d.rect([at[0] - half, at[1] - (i + 1) * h], [at[0] + half, at[1] - i * h], { stroke: 2, ...o, at: (o.at ?? d.t) + i * 0.08 });
  }
}

/** An open box (Flick in the Box). */
export function box(d: Draw, at: Pt, w = 40, h = 26, o: Opts = {}): void {
  d.poly([[at[0] - w / 2, at[1] - h], [at[0] - w / 2, at[1]], [at[0] + w / 2, at[1]], [at[0] + w / 2, at[1] - h]], { stroke: 2.5, ...o });
  d.path([[at[0] - w / 2, at[1] - h], [at[0] - w / 2 + 8, at[1] - h - 7], [at[0] + w / 2 + 8, at[1] - h - 7], [at[0] + w / 2, at[1] - h]], { stroke: 2, ...o });
}

// ---------------------------------------------------------------------------------------------------
// Things to play with.

/** A cricket bat, handle at the top. */
export const bat: Glyph = p => {
  p.line([[-0.08, -1], [0.08, -1], [0.08, -0.45], [-0.08, -0.45]], 'ink', 2.5, true);
  p.line([[-0.2, -0.45], [0.2, -0.45], [0.2, 1], [-0.2, 1]], 'ink', 3, true, 'accent');
};

/** A hockey stick, hook at the bottom right. */
export const hockeyStick: Glyph = p => {
  p.line([[-0.2, -1], [0.05, 0.6], ...arc([0.3, 0.6], 0.25, 180, 90, 6).slice(1), [0.7, 0.85]], 'ink', 3.5);
};

/** A balloon on a string. */
export const balloon: Glyph = p => {
  p.line(arc([0, -0.3], 0.55, 0, 360, 16, 0.68), 'ink', 3, true, 'accent');
  p.line([[-0.08, 0.38], [0, 0.45], [0.08, 0.38]], 'ink', 2.5, true);
  p.line([[0, 0.45], [0.12, 0.65], [-0.08, 0.82], [0.05, 1]], 'ink', 1.5);
};

/** A spoon carrying a lemon. */
export const spoonLemon: Glyph = p => {
  p.line([[-1, 0.1], [0.2, 0.1]], 'ink', 3);
  p.line(arc([0.55, 0.05], 0.38, 0, 360, 12, 0.18), 'ink', 2.5, true);
  p.line(arc([0.55, -0.18], 0.28, 0, 360, 12, 0.22), 'ink', 2.5, true, 'accent');
};

/** A long stick (for balancing, Bitta Kud, the den's pole). */
export const longStick: Glyph = p => {
  p.line([[-1, 0], [1, 0]], 'ink', 4);
};

/** A cloth band (a blindfold, or a cloth to tie legs). */
export const cloth: Glyph = p => {
  p.line([[-1, -0.2], [1, -0.2], [1, 0.2], [-1, 0.2]], 'ink', 2.5, true, 'accent');
  p.line([[1, 0], [1.2, 0.5]], 'ink', 2);
  p.line([[1, 0], [1.25, 0.25]], 'ink', 2);
};

/** A picture card held up instead of a spoken call: a frame with a drawing inside. */
export function card(d: Draw, c: Pt, w: number, h: number, o: Opts = {}): void {
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { stroke: 2.5, ...o });
}

/** A clock face showing seconds passing (a hold timed in seconds). */
export function timer(d: Draw, c: Pt, r: number, seconds: number, o: Opts = {}): void {
  d.circle(c, r, { stroke: 2.5, ...o });
  d.line([c[0] - 4, c[1] - r - 6], [c[0] + 4, c[1] - r - 6], { stroke: 3, ...o });
  const a = -90 + (360 * Math.min(seconds, 60)) / 60;
  const tip: Pt = [c[0] + r * 0.8 * Math.cos((a * Math.PI) / 180), c[1] + r * 0.8 * Math.sin((a * Math.PI) / 180)];
  d.line(c, tip, { stroke: 2.5, role: 'accent', ...o });
}

// ---------------------------------------------------------------------------------------------------
// Yoga stick figures (lying, sitting from the side), drawn on a mat.

/** The point `len` from `p` at `deg` (0 = right, 90 = up on screen). */
export const polar = (p: Pt, len: number, deg: number): Pt => [p[0] + len * Math.cos((deg * Math.PI) / 180), p[1] - len * Math.sin((deg * Math.PI) / 180)];

/** A figure as a head, a torso and limbs (each a list of points), drawn with the figure kit's line weights. */
export interface Skel {
  head: Pt;
  torso: Pt[];
  limbs: Pt[][];
}

export function skel(d: Draw, s: Skel, o: Opts = {}): void {
  d.circle(s.head, 10, { stroke: 3, ...o });
  d.path(s.torso, { stroke: 3.5, ...o });
  s.limbs.forEach(l => d.path(l, { stroke: 3.5, ...o }));
}

/** A yoga mat seen from the side, centred on `at` (its top is the floor). */
export function mat(d: Draw, at: Pt, w = 160, o: Opts = {}): void {
  d.rect([at[0] - w / 2, at[1]], [at[0] + w / 2, at[1] + 5], { role: 'accent', fill: 'accent', fillOpacity: 0.25, stroke: 2, ...o });
}

export interface LyingOpts {
  /** Thigh and shin angles (0 = flat on the floor, 90 = straight up). */
  legs?: [number, number];
  /** Arms along the sides, over the head, or holding the knees. */
  arms?: 'side' | 'up' | 'knees';
  /** Head lifted towards the knees. */
  headUp?: boolean;
}

/** Lying on the back, head on the left; `floor` is the mat's top and `x` the head's centre. */
export function lying(d: Draw, x: number, floor: number, c: LyingOpts = {}, o: Opts = {}): Skel {
  const [t, s] = c.legs ?? [0, 0];
  const y = floor - 10;
  const hip: Pt = [x + 68, floor - 4];
  const knee = polar(hip, 36, t);
  const foot = polar(knee, 36, s);
  const sh: Pt = [x + 14, floor - 4];
  const head: Pt = c.headUp ? [x + 18, y - 16] : [x, y];
  const shoulder: Pt = c.headUp ? [x + 26, floor - 8] : sh;
  const arm: Pt[] = c.arms === 'up' ? [shoulder, [x - 10, floor - 4], [x - 34, floor - 4]] : c.arms === 'knees' ? [shoulder, polar(shoulder, 24, 35), [knee[0] - 4, knee[1] + 2]] : [shoulder, [shoulder[0] + 24, floor - 3], [shoulder[0] + 46, floor - 3]];
  const sk: Skel = { head, torso: [shoulder, hip], limbs: [[hip, knee, foot], arm] };
  skel(d, sk, o);
  return sk;
}

export interface ProneOpts {
  /** How far the chest is raised, in degrees from the floor. */
  chest?: number;
  /** Hands beside the chest, folded under the head (Makarasana) or stretched over the head. */
  arms?: 'chest' | 'pillow' | 'forward';
}

/** Lying on the tummy, head on the left; `hip` is on the floor line `floor`. */
export function prone(d: Draw, hipX: number, floor: number, c: ProneOpts = {}, o: Opts = {}): Skel {
  const chest = c.chest ?? 0;
  const hip: Pt = [hipX, floor - 4];
  const sh = polar(hip, 50, 180 - chest);
  const head = polar(sh, 15, 180 - chest + (chest > 15 ? 30 : 4));
  const foot: Pt = [hipX + 70, floor - 4];
  const knee: Pt = [hipX + 35, floor - 4];
  const arm: Pt[] =
    c.arms === 'pillow'
      ? [sh, [sh[0] - 10, floor - 3], [sh[0] - 30, floor - 6]]
      : c.arms === 'forward'
        ? [sh, [sh[0] - 22, floor - 4], [sh[0] - 46, floor - 4]]
        : chest > 15
          ? [sh, [sh[0] + 4, (sh[1] + floor) / 2], [sh[0] + 2, floor - 2]]
          : [sh, [sh[0] + 10, floor - 8], [sh[0] + 14, floor - 2]];
  const sk: Skel = { head: c.arms === 'pillow' ? [sh[0] - 18, floor - 14] : head, torso: [sh, hip], limbs: [[hip, knee, foot], arm] };
  skel(d, sk, o);
  return sk;
}

/** Sitting on the floor seen from the side (facing right): legs straight (Dandasana), folded under (Vajrasana). */
export function sitSide(d: Draw, hipX: number, floor: number, kind: 'danda' | 'vajra' | 'relaxed', o: Opts = {}): Skel {
  const lift = kind === 'vajra' ? 14 : 4;
  const hip: Pt = [hipX, floor - lift];
  const lean = kind === 'relaxed' ? 110 : 90;
  const sh = polar(hip, 50, lean);
  const head = polar(sh, 16, lean);
  let leg: Pt[];
  if (kind === 'vajra') {
    leg = [hip, [hipX + 34, floor - 4], [hipX - 2, floor - 3], [hipX - 10, floor - 3]];
  } else {
    leg = [hip, [hipX + 36, floor - 4], [hipX + 72, floor - 4], [hipX + 74, floor - 14]];
  }
  const arm: Pt[] = kind === 'vajra' ? [sh, polar(sh, 22, -70), [hipX + 30, floor - 10]] : kind === 'relaxed' ? [sh, polar(sh, 22, -120), [hipX - 22, floor - 2]] : [sh, polar(sh, 22, -95), [hipX + 4, floor - 2]];
  const sk: Skel = { head, torso: [hip, sh], limbs: [leg, arm] };
  skel(d, sk, o);
  return sk;
}

/** A wall seen from the front (bricks), from corner `a` to corner `b`. */
export function wallFront(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  d.rect(a, b, { stroke: 2.5, ...o });
  const rows = Math.floor((b[1] - a[1]) / 20);
  for (let r = 1; r < rows + 1; r++) {
    const y = a[1] + r * 20;
    if (y < b[1]) {
      d.line([a[0], y], [b[0], y], { role: 'grid', stroke: 1.5, ...o });
    }
    for (let x = a[0] + (r % 2 ? 20 : 40); x < b[0]; x += 40) {
      d.line([x, y - 20], [x, Math.min(y, b[1])], { role: 'grid', stroke: 1.5, ...o });
    }
  }
}

// ---------------------------------------------------------------------------------------------------
// Class 4 additions.

/**
 * A badminton racquet held at `hand`: the handle points along `deg` (0 = right, 90 = up on screen), the oval head
 * sits beyond it. `len` is the whole length.
 */
export function racquetAt(d: Draw, hand: Pt, deg: number, len = 46, o: Opts = {}): void {
  const neck = polar(hand, len * 0.42, deg);
  const c = polar(hand, len * 0.72, deg);
  const a = (deg * Math.PI) / 180;
  const rx = len * 0.3;
  const ry = len * 0.2;
  const head: Pt[] = Array.from({ length: 19 }, (_, i) => {
    const t = (i / 18) * Math.PI * 2;
    const u = rx * Math.cos(t);
    const v = ry * Math.sin(t);
    return [c[0] + u * Math.cos(a) + v * Math.sin(a), c[1] - u * Math.sin(a) + v * Math.cos(a)] as Pt;
  });
  d.line(hand, neck, { stroke: 4, ...o });
  d.poly(head, { stroke: 3, ...o });
  d.line(polar(c, rx * 0.9, deg), polar(c, rx * 0.9, deg + 180), { role: 'grid', stroke: 1.5, ...o });
  d.line(polar(c, ry * 0.9, deg + 90), polar(c, ry * 0.9, deg - 90), { role: 'grid', stroke: 1.5, ...o });
}

/** A shuttlecock (चिड़िया) with its round cork at `c`, feathers opening away along `deg` (90 = feathers up). */
export function shuttleAt(d: Draw, c: Pt, s = 10, deg = 90, o: Opts = {}): void {
  const tip = polar(c, s * 2.2, deg);
  const l = polar(tip, s * 0.9, deg + 90);
  const r = polar(tip, s * 0.9, deg - 90);
  const a = polar(c, s * 0.5, deg + 90);
  const b = polar(c, s * 0.5, deg - 90);
  d.poly([a, l, r, b], { role: 'accent', stroke: 2, ...o });
  d.circle(c, s * 0.55, { stroke: 2.5, fill: 'ink', fillOpacity: 0.8, ...o });
}

/** A bucket seen from the side, standing on `at`. */
export function bucket(d: Draw, at: Pt, w = 40, h = 40, o: Opts = {}): void {
  const [x, y] = at;
  d.poly([[x - w / 2, y - h], [x - w / 2 + 6, y], [x + w / 2 - 6, y], [x + w / 2, y - h]], { stroke: 2.5, ...o });
  d.path(arc([x, y - h], w / 2, 0, 360, 18, 5), { stroke: 2, ...o });
}

/** A short "seconds" label like "5 s" / "5 सेकंड". */
export const secs = (n: number): Bi => ({ en: `${n} s`, hi: `${n} सेकंड` });

/** Metres, "5 m" / "5 मीटर". */
export const metres = (n: number): Bi => ({ en: `${n} m`, hi: `${n} मीटर` });

/** A dashed loop between two people's near legs (a cloth tying a three-legged pair). */
export function tie(d: Draw, a: Pt, b: Pt, o: Opts = {}): void {
  d.rect([Math.min(a[0], b[0]) - 4, a[1] - 5], [Math.max(a[0], b[0]) + 4, a[1] + 5], { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2, ...o });
}

/** A knee push-up seen from the side, facing left: knees on the floor at `x`, arms straight (`up`) or bent. */
export function kneePushUp(d: Draw, x: number, floor: number, up: boolean, o: Opts = {}): Skel {
  const knee: Pt = [x, floor - 4];
  const foot: Pt = [x + 30, floor - 16];
  const shoulder = polar(knee, 62, up ? 158 : 172);
  const head = polar(shoulder, 15, up ? 160 : 175);
  const hand: Pt = [shoulder[0] + 2, floor - 2];
  const elbow: Pt = up ? [shoulder[0] + 1, (shoulder[1] + floor) / 2] : [shoulder[0] + 14, floor - 10];
  const sk: Skel = { head, torso: [shoulder, knee], limbs: [[knee, foot], [shoulder, elbow, hand]] };
  skel(d, sk, o);
  return sk;
}

/** Sitting curled up on the floor (facing right): knees to the chest, hands on the ankles, chin tucked in. */
export function tuckSit(d: Draw, hipX: number, floor: number, o: Opts = {}): Skel {
  const hip: Pt = [hipX, floor - 6];
  const knee = polar(hip, 32, 56);
  const ankle: Pt = [hipX + 34, floor - 4];
  const shoulder = polar(hip, 44, 104);
  const head = polar(shoulder, 15, 50);
  const elbow = polar(shoulder, 22, -20);
  const sk: Skel = { head, torso: [hip, shoulder], limbs: [[hip, knee, ankle], [shoulder, elbow, [ankle[0] - 2, ankle[1] - 4]]] };
  skel(d, sk, o);
  return sk;
}
