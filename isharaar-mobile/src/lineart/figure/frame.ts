/**
 * `figureFrameAt`: draws any validated `FigureScene` (people, animals, groups, objects, places,
 * speech bubbles, tense strip, negation cross) at time `t`, as an ordinary `Frame` so the phone's
 * `LineArtView` and the SVG test helper draw it unchanged. The motion loops forever; `t` may be any size.
 */
import { animalFoodPoint, animalLength, animalParts, animalPeriod, type AnimalAction } from '@/lineart/figure/animals';
import { GROUND_Y, loopPeriod, poseForScene } from '@/lineart/figure/cycles';
import { objectItems, placeItems } from '@/lineart/figure/objects';
import { solve } from '@/lineart/figure/rig';
import { ANIMALS, validateFigureScene, type AnimalName, type FigureScene } from '@/lineart/figure/schema';
import grammar from '@/lineart/figure/visual-grammar.json';
import type { Frame, FrameItem, Pt, Role } from '@/lineart/scene';
import { VIEW_H, VIEW_W } from '@/lineart/scene';

const GROUND_TICK = 60;

const base = { closed: false, r: 0, text: '', size: 16, anchor: 'middle' as const, fillOpacity: 0, opacity: 1, noStroke: false, dash: false };
const path = (pts: Pt[], role: Role, stroke: number): FrameItem => ({ ...base, kind: 'path', pts, role, stroke });

/** The held object's centre at time `t`: in the hand, and for a throw in flight along an arc after the release. */
function objectCentre(scene: FigureScene, sk: ReturnType<typeof solve>, t: number): Pt | null {
  const hand = sk.arms[0]?.hand ?? sk.shoulder;
  const size = grammar.cues['object.held'].size;
  const inHand: Pt = [hand[0] + size * 0.5, hand[1] - size * 0.7];
  if (scene.action !== 'throw') {
    return inHand;
  }
  const c = grammar.cues['action.throw'];
  if (t < c.releaseAt) {
    return inHand;
  }
  if (t > c.landAt) {
    return null;
  }
  const s = (t - c.releaseAt) / (c.landAt - c.releaseAt);
  const release = solve(poseForScene(scene, c.releaseAt)).arms[0]?.hand ?? hand;
  const x = release[0] + c.range * s;
  const y = release[1] + (GROUND_Y - size - release[1]) * s * s - 4 * 30 * s * (1 - s);
  return [x, y];
}

/** Seconds for one cycle of the scene's motion. */
export const periodOf = (scene: FigureScene): number =>
  (ANIMALS as readonly string[]).includes(scene.actor.figure) ? animalPeriod(scene.action as AnimalAction, scene.manner) : loopPeriod(scene);

/** The cue ids a scene uses, stored with each clip so a cue change can target a re-render. */
export function cueIds(scene: FigureScene): string[] {
  return [
    `action.${scene.action}`,
    'aspect.ongoing',
    ...(scene.manner ? [`manner.${scene.manner}`] : []),
    ...(scene.tense ? [`tense.${scene.tense}`] : []),
    ...(scene.negated ? ['negation'] : []),
    ...(scene.action === 'say' ? [scene.says ? 'speech.quote' : 'speech.bubble'] : []),
    ...(scene.object ? [`object.${scene.object}`] : []),
    ...(scene.place ? [`place.${scene.place}`] : []),
    ...((ANIMALS as readonly string[]).includes(scene.actor.figure) ? [`figure.${scene.actor.figure}`] : []),
    ...((scene.actor.count ?? 1) > 1 ? [`group.${scene.actor.count}`] : []),
  ];
}

export const GRAMMAR_VERSION: number = grammar.version;

/** Timeline strip across the top: before, now, after. A marker sits at the scene's tense; "now" is always ticked. */
function tenseStrip(tense: NonNullable<FigureScene['tense']>): FrameItem[] {
  const y = 26;
  const xs = [80, 150, 220];
  const at = grammar.cues[`tense.${tense}` as const].position;
  const items: FrameItem[] = [path([[xs[0] ?? 80, y], [(xs[2] ?? 220) + 14, y]], 'grid', 2.5)];
  xs.forEach((x, i) => {
    items.push(path([[x, y - (i === 1 ? 7 : 4)], [x, y + (i === 1 ? 7 : 4)]], 'ink', i === 1 ? 3 : 2));
  });
  items.push({ ...base, kind: 'circle', pts: [[xs[at] ?? 150, y]], r: 7, role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 1 });
  // An arrow head on the right end marks the direction of time.
  items.push(path([[228, y - 5], [236, y], [228, y + 5]], 'grid', 2.5));
  return items;
}

/** A girl is the same rig with a plait and a skirt line, so the cue "who" is the figure, not the colour. */
function girlExtras(sk: ReturnType<typeof solve>): FrameItem[] {
  const [hx, hy] = sk.head;
  const [sx, sy] = sk.hip;
  return [
    path([[hx - 8, hy - 3], [hx - 17, hy + 9], [hx - 14, hy + 21]], 'ink', 3),
    path([[sx - 12, sy + 8], [sx, sy - 6], [sx + 12, sy + 8], [sx - 12, sy + 8]], 'ink', 2.5),
  ];
}

/** "Not": a bold cross over the whole action, drawn last so it sits on top. Two strokes plus a wide stroke, never colour alone. */
function negationCross(offsets: number[]): FrameItem[] {
  const c = grammar.cues.negation;
  const left = 160 + Math.min(...offsets) - c.padX;
  const right = 160 + Math.max(...offsets) + c.padX;
  return [path([[left, c.top], [right, GROUND_Y]], 'accent', c.stroke), path([[right, c.top], [left, GROUND_Y]], 'accent', c.stroke)];
}

/** A speech bubble to the right of a head, with a tail pointing back at it. Carries the quotation, or three dots when there is none. */
function bubbleItems(head: Pt, says: string | undefined): FrameItem[] {
  const b = grammar.cues.bubble;
  const label = says ?? '';
  const w = Math.max(48, label.length * b.charW + 2 * b.pad);
  const left = Math.min(head[0] + b.gapX, VIEW_W - 8 - w);
  const top = Math.max(b.top, head[1] - 22);
  const bottom = top + b.height;
  const mid = (top + bottom) / 2;
  // Rounded-ish box with a tail on its left edge pointing at the speaker.
  const outline = path([[left, top], [left + w, top], [left + w, bottom], [left + 12, bottom], [Math.max(head[0] + 14, left - 10), mid + 8], [left, bottom - 8]], 'ink', 3);
  const items: FrameItem[] = [{ ...outline, closed: true }];
  if (label) {
    items.push({ ...base, kind: 'text', pts: [[left + w / 2, mid + b.size * 0.35]], text: label, size: b.size, role: 'ink', stroke: 1 });
  } else {
    for (const k of [-1, 0, 1]) {
      items.push({ ...base, kind: 'circle', pts: [[left + w / 2 + k * 12, mid]], r: 3, role: 'ink', stroke: 2, fill: 'ink', fillOpacity: 1 });
    }
  }
  return items;
}

const shift = (items: FrameItem[], dx: number): FrameItem[] => (dx === 0 ? items : items.map(i => ({ ...i, pts: i.pts.map(([x, y]) => [x + dx, y] as Pt) })));
const isAnimalScene = (scene: FigureScene): scene is FigureScene & { actor: { figure: AnimalName } } => (ANIMALS as readonly string[]).includes(scene.actor.figure);

/** Horizontal offsets of the figures in a pair or group, moved left when a place stands on the right. */
function groupOffsets(scene: FigureScene): number[] {
  const n = scene.actor.count ?? 1;
  const g = grammar.cues.group;
  const raw = n === 3 ? g.offsets3 : n === 2 ? g.offsets2 : [0];
  // Long animals need more room; a group of three is capped so it still fits the picture.
  const roomy = isAnimalScene(scene) ? Math.min(Math.max(animalLength(scene.actor.figure) / 45, 1), n === 3 ? 1.4 : 1.9) : 1;
  const spread = raw.map(x => x * roomy);
  const dx = scene.place && scene.place !== 'mat' && n > 1 ? g.shiftWithPlace : 0;
  return spread.map(x => x + dx);
}

/** One person: bench if sitting, far limbs, body, near limbs, what they hold. At the centre of the picture; the caller shifts it. */
function personItems(scene: FigureScene, t: number): FrameItem[] {
  const sk = solve(poseForScene(scene, t));
  const items: FrameItem[] = [];
  if (scene.action === 'sit') {
    const y = sk.hip[1] + 4;
    items.push(path([[sk.hip[0] - 40, y], [sk.hip[0] + 50, y]], 'ink', 4));
    items.push(path([[sk.hip[0] - 32, y], [sk.hip[0] - 32, GROUND_Y]], 'ink', 3));
    items.push(path([[sk.hip[0] + 42, y], [sk.hip[0] + 42, GROUND_Y]], 'ink', 3));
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
  if (scene.actor.figure === 'girl') {
    items.push(...girlExtras(sk));
  }
  limb(near, 'ink', 3.5);
  if (scene.action === 'eat' && !scene.object) {
    const hand = sk.arms[0]?.hand ?? sk.shoulder;
    items.push({ ...base, kind: 'circle', pts: [[hand[0] + 3, hand[1] - 3]], r: 5, role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 1 });
  }
  const wrap = (x: number, p: number) => ((x % p) + p) % p;
  if (scene.object) {
    const centre = objectCentre(scene, sk, wrap(t, loopPeriod(scene)));
    if (centre) {
      items.push(...objectItems(scene.object, centre, grammar.cues['object.held'].size));
    }
  }
  return items;
}

/** One animal, and when it eats the food on the ground in front of it. */
function animalSceneItems(scene: FigureScene & { actor: { figure: AnimalName } }, t: number): FrameItem[] {
  const name = scene.actor.figure;
  const action = scene.action as AnimalAction;
  const parts = animalParts(name, action, scene.manner, t);
  const items = [...parts.items];
  if (action === 'eat') {
    const food = animalFoodPoint(name);
    items.push(...objectItems(scene.object ?? 'food', [food[0], food[1] - 4], 6));
  }
  return items;
}

export function figureFrameAt(scene: FigureScene, t: number): Frame {
  const items: FrameItem[] = [];
  if (scene.tense) {
    items.push(...tenseStrip(scene.tense));
  }
  const period = periodOf(scene);
  const offsets = groupOffsets(scene);

  // The ground. For run and walk its marks slide back one tick per cycle: the figure moves on the spot, the world moves.
  items.push(path([[20, GROUND_Y], [VIEW_W - 20, GROUND_Y]], 'grid', 2));
  if (scene.action === 'run' || scene.action === 'walk') {
    const slide = ((t / period) * GROUND_TICK) % GROUND_TICK;
    for (let x = VIEW_W + GROUND_TICK - slide; x > -GROUND_TICK; x -= GROUND_TICK) {
      const a = Math.max(20, x - 8);
      const b = Math.min(VIEW_W - 20, x + 8);
      if (b > a) {
        items.push(path([[a, GROUND_Y + 10], [b, GROUND_Y + 10]], 'grid', 2));
      }
    }
  }
  if (scene.place === 'mat') {
    const mid = 160 + (offsets.reduce((a, b) => a + b, 0) / offsets.length);
    items.push(...placeItems('mat', mid, GROUND_Y, grammar.cues['place.backdrop'].mat));
  } else if (scene.place) {
    items.push(...placeItems(scene.place, grammar.cues['place.backdrop'].x, GROUND_Y, grammar.cues['place.backdrop'][scene.place]));
  }
  // Each figure of a group moves a touch later than the one before it, so they do not march in lock step.
  offsets.forEach((dx, i) => {
    const ti = t - i * grammar.cues.group.phase;
    items.push(...shift(isAnimalScene(scene) ? animalSceneItems(scene, ti) : personItems(scene, ti), dx));
  });
  if (scene.action === 'say') {
    const last = offsets.length - 1;
    const ti = t - last * grammar.cues.group.phase;
    const dx = offsets[last] ?? 0;
    const head: Pt = isAnimalScene(scene) ? animalParts(scene.actor.figure, 'say', scene.manner, ti).head : solve(poseForScene(scene, ti)).head;
    items.push(...bubbleItems([head[0] + dx, head[1]], scene.says));
  }
  if (scene.negated) {
    items.push(...negationCross(offsets));
  }
  return { w: VIEW_W, h: VIEW_H, items };
}

/** A scene that cannot be drawn gives `null`: the app shows no picture rather than a wrong one. */
export function frameForInput(input: unknown, t: number): Frame | null {
  const v = validateFigureScene(input);
  return v.ok ? figureFrameAt(v.scene, t) : null;
}
