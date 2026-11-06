/**
 * `figureFrameAt`: the running boy at time `t`, as an ordinary `Frame` so the phone's `LineArtView`
 * and the SVG test helper draw it unchanged. The motion loops forever; `t` may be any size.
 */
import { paramsFor, poseAt, GROUND_Y } from '@/lineart/figure/cycles';
import { solve } from '@/lineart/figure/rig';
import { validateFigureScene, type FigureScene } from '@/lineart/figure/schema';
import grammar from '@/lineart/figure/visual-grammar.json';
import type { Frame, FrameItem, Pt, Role } from '@/lineart/scene';
import { VIEW_H, VIEW_W } from '@/lineart/scene';

const GROUND_TICK = 60;

const base = { closed: false, r: 0, text: '', size: 16, anchor: 'middle' as const, fillOpacity: 0, opacity: 1, noStroke: false, dash: false };
const path = (pts: Pt[], role: Role, stroke: number): FrameItem => ({ ...base, kind: 'path', pts, role, stroke });

/** Seconds for one cycle of the scene's motion. */
export const periodOf = (scene: FigureScene): number => paramsFor(scene).period;

/** The cue ids a scene uses, stored with each clip so a cue change can target a re-render. */
export function cueIds(scene: FigureScene): string[] {
  return [`action.${scene.action}`, 'aspect.ongoing', ...(scene.manner ? [`manner.${scene.manner}`] : [])];
}

export const GRAMMAR_VERSION: number = grammar.version;

export function figureFrameAt(scene: FigureScene, t: number): Frame {
  const params = paramsFor(scene);
  const sk = solve(poseAt(params, t));
  const items: FrameItem[] = [];

  // The ground, with marks that slide back one tick per cycle: the boy runs on the spot, the world moves.
  items.push(path([[20, GROUND_Y], [VIEW_W - 20, GROUND_Y]], 'grid', 2));
  const shift = ((t / params.period) * GROUND_TICK) % GROUND_TICK;
  for (let x = VIEW_W + GROUND_TICK - shift; x > -GROUND_TICK; x -= GROUND_TICK) {
    const a = Math.max(20, x - 8);
    const b = Math.min(VIEW_W - 20, x + 8);
    if (b > a) {
      items.push(path([[a, GROUND_Y + 10], [b, GROUND_Y + 10]], 'grid', 2));
    }
  }

  // Far limbs first (thinner, in the primary role), then the body, then the near limbs on top.
  const far = 1;
  const near = 0;
  const limb = (i: number, role: Role, stroke: number) => {
    const leg = sk.legs[i];
    const arm = sk.arms[i];
    if (leg) {
      items.push(path([sk.hip, leg.knee, leg.ankle, leg.toe], role, stroke));
    }
    if (arm) {
      items.push(path([sk.shoulder, arm.elbow, arm.hand], role, stroke));
    }
  };
  limb(far, 'primary', 2.5);
  items.push(path([sk.hip, sk.shoulder, sk.neck], 'ink', 3.5));
  items.push({ ...base, kind: 'circle', pts: [sk.head], r: 12, role: 'ink', stroke: 3 });
  limb(near, 'ink', 3.5);
  return { w: VIEW_W, h: VIEW_H, items };
}

/** A scene that cannot be drawn gives `null`: the app shows no picture rather than a wrong one. */
export function frameForInput(input: unknown, t: number): Frame | null {
  const v = validateFigureScene(input);
  return v.ok ? figureFrameAt(v.scene, t) : null;
}
