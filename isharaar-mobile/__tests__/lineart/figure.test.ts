import { loopPeriod, paramsFor, poseAt, poseForScene } from '@/lineart/figure/cycles';
import { cueIds, figureFrameAt, frameForInput, periodOf } from '@/lineart/figure/frame';
import { SEG, solve } from '@/lineart/figure/rig';
import { animalParts, animalPeriod, type AnimalAction } from '@/lineart/figure/animals';
import { objectItems, placeItems } from '@/lineart/figure/objects';
import { PICTURE_SCENES, sceneCueIds, sceneForSentence, sceneFrameAt, scenePeriod } from '@/lineart/figure/scenes';
import { ANIMALS, HELD_OBJECTS, PLACES, RAM_SCENES, validateFigureScene, type FigureScene } from '@/lineart/figure/schema';
import { VIEW_H, VIEW_W } from '@/lineart/scene';
import { dist } from '@/lineart/geometry';
import { toSvg } from '@/lineart/frame';
import type { Role } from '@/lineart/scene';

const COLORS: Record<Role, string> = { ink: '#000', grid: '#ccc', primary: '#00f', accent: '#f60', tint: '#eef', glow: '#fe8' };
const [plain, fast, slow] = RAM_SCENES as [FigureScene, FigureScene, FigureScene];
const samples = (period: number) => Array.from({ length: 41 }, (_, i) => (i / 40) * period);

describe('rig', () => {
  it('keeps every segment the same length at every moment of the cycle', () => {
    for (const scene of RAM_SCENES) {
      const params = paramsFor(scene);
      for (const t of samples(params.period)) {
        const sk = solve(poseAt(params, t));
        for (let i = 0; i < 2; i++) {
          const leg = sk.legs[i]!;
          const arm = sk.arms[i]!;
          expect(dist(sk.hip, leg.knee)).toBeCloseTo(SEG.thigh);
          expect(dist(leg.knee, leg.ankle)).toBeCloseTo(SEG.shin);
          expect(dist(leg.ankle, leg.toe)).toBeCloseTo(SEG.foot);
          expect(dist(sk.shoulder, arm.elbow)).toBeCloseTo(SEG.upperArm);
          expect(dist(arm.elbow, arm.hand)).toBeCloseTo(SEG.foreArm);
        }
        expect(dist(sk.hip, sk.shoulder)).toBeCloseTo(SEG.torso);
      }
    }
  });

  it('never bends a knee backwards and keeps the feet above the ground line', () => {
    const params = paramsFor(plain);
    for (const t of samples(params.period)) {
      const pose = poseAt(params, t);
      expect(pose.knee[0]).toBeGreaterThanOrEqual(0);
      expect(pose.knee[1]).toBeGreaterThanOrEqual(0);
      for (const leg of solve(pose).legs) {
        expect(leg.ankle[1]).toBeLessThanOrEqual(196 + 0.5);
      }
    }
  });
});

describe('run cycle', () => {
  it('is periodic: a frame one period later is identical', () => {
    for (const scene of RAM_SCENES) {
      const period = periodOf(scene);
      for (const t of [0, 0.13, 0.31]) {
        const a = toSvg(figureFrameAt(scene, t), COLORS);
        const b = toSvg(figureFrameAt(scene, t + period), COLORS);
        expect(b).toBe(a);
      }
    }
  });

  it('moves: the legs are in different places a quarter cycle apart, and swap sides half a cycle on', () => {
    const params = paramsFor(plain);
    const a = solve(poseAt(params, 0));
    const b = solve(poseAt(params, params.period / 4));
    expect(dist(a.legs[0]!.ankle, b.legs[0]!.ankle)).toBeGreaterThan(10);
    const half = solve(poseAt(params, params.period / 2));
    expect(half.legs[0]!.ankle[0]).toBeCloseTo(a.legs[1]!.ankle[0], 5);
  });

  it('swings the opposite arm with each leg', () => {
    const params = paramsFor(plain);
    const pose = poseAt(params, params.period / 4);
    expect(Math.sign(pose.thigh[0])).toBe(-Math.sign(pose.shoulder[0]));
  });

  it('runs faster and with longer strides for "fast", slower and shorter for "slow"', () => {
    const [p, f, s] = [paramsFor(plain), paramsFor(fast), paramsFor(slow)];
    expect(f.period).toBeLessThan(p.period);
    expect(s.period).toBeGreaterThan(p.period);
    expect(f.hipSwing).toBeGreaterThan(p.hipSwing);
    expect(s.hipSwing).toBeLessThan(p.hipSwing);
    expect(f.lean).toBeGreaterThan(p.lean);
  });

  it('is deterministic', () => {
    expect(toSvg(figureFrameAt(fast, 1.234), COLORS)).toBe(toSvg(figureFrameAt(fast, 1.234), COLORS));
  });

  it('matches a golden frame mid-stride', () => {
    expect(toSvg(figureFrameAt(plain, periodOf(plain) / 4), COLORS)).toMatchSnapshot();
  });
});

describe('scene validation', () => {
  it('accepts the hand-written scenes and lists their cues', () => {
    for (const scene of RAM_SCENES) {
      expect(validateFigureScene(scene).ok).toBe(true);
    }
    expect(cueIds(fast)).toEqual(['action.run', 'aspect.ongoing', 'manner.fast']);
  });

  it('fails closed with a reason for anything the library cannot draw', () => {
    const reason = (patch: object) => {
      const v = validateFigureScene({ ...plain, ...patch });
      return v.ok ? 'ok' : v.reason;
    };
    expect(reason({ actor: { figure: 'dragon', name: 'Ram' } })).toBe('figure');
    expect(reason({ action: 'fly' })).toBe('action');
    expect(reason({ aspect: 'completed' })).toBe('aspect');
    expect(reason({ manner: 'carefully' })).toBe('manner');
    expect(reason({ wordMap: [{ word: 'Ram', role: 'noun' }] })).toBe('malformed');
    expect(validateFigureScene(null)).toEqual({ ok: false, reason: 'malformed' });
    expect(frameForInput({ ...plain, action: 'fly' }, 0)).toBeNull();
    expect(frameForInput(plain, 0)).not.toBeNull();
  });
});

describe('more actions, tense and the girl', () => {
  const make = (patch: Partial<FigureScene>): FigureScene => ({ ...plain, ...patch });
  const ACTIONS_NEW = ['jump', 'sit', 'eat'] as const;

  it('keeps every segment length and a periodic loop for jump, sit and eat', () => {
    for (const action of ACTIONS_NEW) {
      const scene = make({ action });
      const period = loopPeriod(scene);
      for (const t of samples(period)) {
        const sk = solve(poseForScene(scene, t));
        for (let i = 0; i < 2; i++) {
          expect(dist(sk.hip, sk.legs[i]!.knee)).toBeCloseTo(SEG.thigh);
          expect(dist(sk.legs[i]!.knee, sk.legs[i]!.ankle)).toBeCloseTo(SEG.shin);
          expect(dist(sk.shoulder, sk.arms[i]!.elbow)).toBeCloseTo(SEG.upperArm);
        }
        const pose = poseForScene(scene, t);
        expect(pose.knee[0]).toBeGreaterThanOrEqual(0);
        expect(pose.knee[1]).toBeGreaterThanOrEqual(0);
      }
      expect(toSvg(figureFrameAt(scene, 0.21), COLORS)).toBe(toSvg(figureFrameAt(scene, 0.21 + period), COLORS));
    }
  });

  it('never puts a jumping or eating figure below the ground', () => {
    for (const action of ['jump', 'eat'] as const) {
      const scene = make({ action });
      for (const t of samples(loopPeriod(scene))) {
        for (const leg of solve(poseForScene(scene, t)).legs) {
          expect(leg.ankle[1]).toBeLessThanOrEqual(196 + 0.5);
        }
      }
    }
  });

  it('really moves: the jump rises and the eating hand reaches the face', () => {
    const jump = make({ action: 'jump' });
    const ys = samples(loopPeriod(jump)).map(t => poseForScene(jump, t).hip[1]);
    expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(20);
    const eat = make({ action: 'eat' });
    const reach = samples(loopPeriod(eat)).map(t => {
      const sk = solve(poseForScene(eat, t));
      return dist(sk.arms[0]!.hand, sk.head);
    });
    expect(Math.min(...reach)).toBeLessThan(25);
  });

  it('adds a timeline strip only when the scene has a tense, with the marker at before, now or after', () => {
    const none = figureFrameAt(plain, 0).items.length;
    const markerX = (tense: 'past' | 'present' | 'future') => {
      const f = figureFrameAt(make({ tense }), 0);
      expect(f.items.length).toBeGreaterThan(none);
      return f.items.find(i => i.kind === 'circle' && i.role === 'accent' && i.r === 7)!.pts[0]![0];
    };
    expect(markerX('past')).toBeLessThan(markerX('present'));
    expect(markerX('present')).toBeLessThan(markerX('future'));
    expect(figureFrameAt(plain, 0).items.some(i => i.r === 7)).toBe(false);
  });

  it('draws a girl differently from a boy and lists the tense cue', () => {
    const girl = make({ actor: { figure: 'girl', name: 'Babli' }, tense: 'past' });
    expect(toSvg(figureFrameAt(girl, 0.2), COLORS)).not.toBe(toSvg(figureFrameAt(make({ tense: 'past' }), 0.2), COLORS));
    expect(cueIds(girl)).toEqual(['action.run', 'aspect.ongoing', 'tense.past']);
  });

  it('draws the neutral child like the base figure (no plait, no skirt), different from the girl', () => {
    const child = make({ actor: { figure: 'child', name: 'I' } });
    expect(validateFigureScene(child).ok).toBe(true);
    expect(toSvg(figureFrameAt(child, 0.2), COLORS)).toBe(toSvg(figureFrameAt(plain, 0.2), COLORS));
    expect(toSvg(figureFrameAt(child, 0.2), COLORS)).not.toBe(toSvg(figureFrameAt(make({ actor: { figure: 'girl', name: 'I' } }), 0.2), COLORS));
  });

  it('validates the new vocabulary and fails closed on a bad tense', () => {
    expect(validateFigureScene(make({ action: 'sit', tense: 'future', actor: { figure: 'girl', name: 'She' } })).ok).toBe(true);
    const bad = validateFigureScene({ ...plain, tense: 'conditional' });
    expect(bad).toEqual({ ok: false, reason: 'tense' });
  });
});

describe('objects, places, hold and throw', () => {
  const make = (patch: Partial<FigureScene>): FigureScene => ({ ...plain, ...patch });
  const finite = (pts: ReadonlyArray<readonly [number, number]>) => pts.every(([x, y]) => Number.isFinite(x) && Number.isFinite(y));

  it('draws every object and place with finite points, inside the picture when placed as the engine places them', () => {
    for (const name of HELD_OBJECTS) {
      const items = objectItems(name, [160, 120], 9);
      expect(items.length).toBeGreaterThan(0);
      for (const it of items) {
        expect(finite(it.pts)).toBe(true);
        for (const [x, y] of it.pts) {
          expect(x).toBeGreaterThan(130);
          expect(x).toBeLessThan(190);
          expect(y).toBeGreaterThan(95);
          expect(y).toBeLessThan(145);
        }
      }
    }
    for (const name of PLACES) {
      const items = placeItems(name, 258, 196, 100);
      for (const it of items) {
        expect(finite(it.pts)).toBe(true);
        for (const [x, y] of it.pts) {
          expect(x).toBeGreaterThan(190);
          expect(x).toBeLessThan(VIEW_W);
          expect(y).toBeGreaterThan(60);
          expect(y).toBeLessThanOrEqual(196 + 0.01);
          expect(y).toBeLessThan(VIEW_H);
        }
      }
    }
  });

  it('validates objects and places, and hold and throw need an object', () => {
    expect(validateFigureScene(make({ action: 'hold', object: 'ball' })).ok).toBe(true);
    expect(validateFigureScene(make({ action: 'walk', place: 'school', tense: 'past' })).ok).toBe(true);
    const reason = (patch: object) => {
      const v = validateFigureScene({ ...plain, ...patch });
      return v.ok ? 'ok' : v.reason;
    };
    expect(reason({ action: 'hold' })).toBe('object');
    expect(reason({ action: 'throw' })).toBe('object');
    expect(reason({ action: 'eat', object: 'rocket' })).toBe('object');
    expect(reason({ place: 'moon' })).toBe('place');
    expect(cueIds(make({ action: 'hold', object: 'ball', place: 'tree' }))).toEqual(['action.hold', 'aspect.ongoing', 'object.ball', 'place.tree']);
  });

  it('keeps segments, ground contact and periodicity for hold and throw', () => {
    for (const action of ['hold', 'throw'] as const) {
      const scene = make({ action, object: 'ball' });
      const period = loopPeriod(scene);
      for (const t of samples(period)) {
        const pose = poseForScene(scene, t);
        const sk = solve(pose);
        expect(dist(sk.shoulder, sk.arms[0]!.elbow)).toBeCloseTo(SEG.upperArm);
        expect(dist(sk.hip, sk.shoulder)).toBeCloseTo(SEG.torso);
        for (const leg of sk.legs) {
          expect(leg.ankle[1]).toBeLessThanOrEqual(196 + 0.5);
        }
        expect(pose.knee[0]).toBeGreaterThanOrEqual(0);
      }
      expect(toSvg(figureFrameAt(scene, 0.4), COLORS)).toBe(toSvg(figureFrameAt(scene, 0.4 + period), COLORS));
    }
  });

  it('holds the object at the hand, and a thrown ball leaves it, travels forward and lands', () => {
    const ballX = (scene: FigureScene, t: number) => {
      const circles = figureFrameAt(scene, t).items.filter(i => i.kind === 'circle' && i.role === 'ink' && i.r !== 12 && i.r! < 12);
      return circles[0]?.pts[0]?.[0] ?? null;
    };
    const hold = make({ action: 'hold', object: 'ball' });
    for (const t of samples(loopPeriod(hold))) {
      const sk = solve(poseForScene(hold, t));
      const x = ballX(hold, t)!;
      expect(Math.abs(x - sk.arms[0]!.hand[0])).toBeLessThan(20);
    }
    const thrown = make({ action: 'throw', object: 'ball' });
    const before = ballX(thrown, 0.5)!;
    const early = ballX(thrown, 1.3)!;
    const later = ballX(thrown, 1.8)!;
    expect(early).toBeGreaterThan(before + 10);
    expect(later).toBeGreaterThan(early);
    expect(ballX(thrown, 2.2)).toBeNull();
  });

  it('draws a place behind the figure and a banana instead of the generic food when eating one', () => {
    const plainEat = figureFrameAt(make({ action: 'eat' }), 0.9).items.length;
    const banana = figureFrameAt(make({ action: 'eat', object: 'banana' }), 0.9).items.length;
    expect(banana).toBeGreaterThan(plainEat - 1);
    expect(figureFrameAt(make({ action: 'walk', place: 'tree' }), 0).items.length).toBeGreaterThan(figureFrameAt(plain, 0).items.length);
  });
});

describe('the scenes the app bundles', () => {
  it('every scene is found by its own sentence, renders finite frames over a whole loop, and lists its cues', () => {
    expect(PICTURE_SCENES.length).toBeGreaterThan(0);
    for (const scene of PICTURE_SCENES) {
      expect(sceneForSentence(scene.text)).toBe(scene);
      expect(sceneCueIds(scene).length).toBeGreaterThan(0);
      for (const t of samples(scenePeriod(scene))) {
        const frame = sceneFrameAt(scene, t);
        expect(frame.items.length).toBeGreaterThan(0);
        for (const item of frame.items) {
          for (const [x, y] of item.pts) {
            expect(Number.isFinite(x) && Number.isFinite(y)).toBe(true);
          }
        }
      }
    }
  });
});

describe('animals', () => {
  const mk = (figure: string, action: string, patch: object = {}) => ({ ...plain, actor: { figure, name: 'x' }, action, ...patch }) as unknown as FigureScene;
  const allowed = (name: string): AnimalAction[] => (name === 'horse' ? ['walk', 'run', 'jump', 'eat'] : ['walk', 'run', 'jump', 'sit', 'eat']);

  it('draws every animal and action with finite points, inside the picture, never below the ground, and repeats exactly each loop', () => {
    for (const name of ANIMALS) {
      for (const action of allowed(name)) {
        const scene = mk(name, action);
        expect(validateFigureScene(scene).ok).toBe(true);
        const period = periodOf(scene);
        for (const t of samples(period)) {
          for (const item of figureFrameAt(scene, t).items) {
            for (const [x, y] of item.pts) {
              expect(Number.isFinite(x) && Number.isFinite(y)).toBe(true);
              expect(x).toBeGreaterThan(0);
              expect(x).toBeLessThan(VIEW_W);
              if (item.role !== 'grid' && y > 196.5) {
                throw new Error(`${name} ${action} t=${t.toFixed(2)} role=${item.role} kind=${item.kind} y=${y} r=${item.r}`);
              }
            }
          }
        }
        expect(toSvg(figureFrameAt(scene, 0.13), COLORS)).toBe(toSvg(figureFrameAt(scene, 0.13 + period), COLORS));
      }
    }
  });

  it('gives each animal its own shape', () => {
    const shapes = ANIMALS.map(n => toSvg(figureFrameAt(mk(n, 'walk'), 0.2), COLORS));
    expect(new Set(shapes).size).toBe(ANIMALS.length);
  });

  it('really moves: legs swing, a jump rises, the head goes down to eat and the tail wags', () => {
    for (const name of ANIMALS) {
      const a = animalParts(name, 'walk', null, 0);
      const b = animalParts(name, 'walk', null, animalPeriod('walk', null) / 4);
      expect(dist(a.items[0]!.pts[a.items[0]!.pts.length - 1]!, b.items[0]!.pts[b.items[0]!.pts.length - 1]!)).toBeGreaterThan(3);
      const ys = samples(animalPeriod('jump', null)).map(t => animalParts(name, 'jump', null, t).rump[1]);
      expect(Math.max(...ys) - Math.min(...ys)).toBeGreaterThan(15);
      const up = animalParts(name, 'eat', null, 0).head[1];
      const down = animalParts(name, 'eat', null, animalPeriod('eat', null) / 2).head[1];
      expect(down).toBeGreaterThan(up + 10);
      const tails = samples(animalPeriod('sit', null)).map(t => animalParts(name === 'horse' ? 'dog' : name, 'sit', null, t).tailTip);
      const range = (k: 0 | 1) => Math.max(...tails.map(p => p[k])) - Math.min(...tails.map(p => p[k]));
      expect(Math.hypot(range(0), range(1))).toBeGreaterThan(2);
    }
  });

  it('runs faster and with longer strides when "fast", slower when "slow"', () => {
    expect(animalPeriod('run', 'fast')).toBeLessThan(animalPeriod('run', null));
    expect(animalPeriod('walk', 'slow')).toBeGreaterThan(animalPeriod('walk', null));
  });

  it('fails closed: no horse sitting, no holding or throwing, objects only for eating, a mat only for a sitting animal', () => {
    const reason = (scene: unknown) => {
      const v = validateFigureScene(scene);
      return v.ok ? 'ok' : v.reason;
    };
    expect(reason(mk('horse', 'sit'))).toBe('action');
    expect(reason(mk('dog', 'hold', { object: 'ball' }))).toBe('action');
    expect(reason(mk('cat', 'throw', { object: 'ball' }))).toBe('action');
    expect(reason(mk('dog', 'run', { object: 'ball' }))).toBe('object');
    expect(reason(mk('lamb', 'eat', { object: 'book' }))).toBe('object');
    expect(reason(mk('lamb', 'eat', { object: 'banana' }))).toBe('ok');
    expect(reason(mk('dog', 'sit', { place: 'mat' }))).toBe('ok');
    expect(reason(mk('dog', 'run', { place: 'mat' }))).toBe('place');
    expect(reason({ ...mk('boy', 'sit'), place: 'mat' })).toBe('place');
    expect(reason(mk('dragon', 'run'))).toBe('figure');
  });

  it('lists the animal in the cues', () => {
    expect(cueIds(mk('dog', 'sit', { place: 'mat' }))).toEqual(['action.sit', 'aspect.ongoing', 'place.mat', 'figure.dog']);
  });
});

describe('pairs and groups', () => {
  const make = (patch: object = {}) => ({ ...plain, ...patch }) as unknown as FigureScene;
  const heads = (scene: FigureScene) => figureFrameAt(scene, 0.2).items.filter(i => i.kind === 'circle' && i.r === 12);

  it('draws one, two or three figures, side by side, inside the picture', () => {
    for (const count of [1, 2, 3] as const) {
      const scene = make({ actor: { figure: 'boy', name: 'x', count } });
      expect(validateFigureScene(scene).ok).toBe(true);
      const h = heads(scene);
      expect(h).toHaveLength(count);
      const xs = h.map(i => i.pts[0]![0]).sort((a, b) => a - b);
      for (let i = 1; i < xs.length; i++) {
        expect(xs[i]! - xs[i - 1]!).toBeGreaterThan(30);
      }
      for (const x of xs) {
        expect(x).toBeGreaterThan(30);
        expect(x).toBeLessThan(VIEW_W - 30);
      }
    }
  });

  it('moves a group left of a place, keeps them from overlapping it, and staggers their timing', () => {
    const scene = make({ action: 'walk', place: 'school', actor: { figure: 'girl', name: 'x', count: 2 } });
    const xs = heads(scene).map(i => i.pts[0]![0]);
    expect(Math.max(...xs)).toBeLessThan(170);
    const [a, b] = heads(make({ action: 'jump', actor: { figure: 'boy', name: 'x', count: 2 } }));
    expect(a!.pts[0]![1]).not.toBe(b!.pts[0]![1]);
  });

  it('spaces long animals apart and puts a mat under a sitting animal', () => {
    const horses = make({ action: 'walk', actor: { figure: 'horse', name: 'x', count: 2 } });
    expect(figureFrameAt(horses, 0.1).items.length).toBeGreaterThan(figureFrameAt(make({ action: 'walk', actor: { figure: 'horse', name: 'x' } }), 0.1).items.length);
    const dog = make({ action: 'sit', place: 'mat', actor: { figure: 'dog', name: 'x' } });
    expect(figureFrameAt(dog, 0).items.length).toBeGreaterThan(figureFrameAt(make({ action: 'sit', actor: { figure: 'dog', name: 'x' } }), 0).items.length);
  });

  it('rejects a bad count and lists the group cue', () => {
    expect(validateFigureScene(make({ actor: { figure: 'boy', name: 'x', count: 5 } }))).toEqual({ ok: false, reason: 'malformed' });
    expect(cueIds(make({ actor: { figure: 'boy', name: 'x', count: 2 } }))).toEqual(['action.run', 'aspect.ongoing', 'group.2']);
    const one = validateFigureScene(make({ actor: { figure: 'boy', name: 'x', count: 1 } }));
    expect(one.ok && one.scene.actor.count).toBeFalsy();
  });

  it('loops group throw and animal eat identically across negative start phases', () => {
    const groupThrow = make({
      actor: { figure: 'boy', name: 'x', count: 3 },
      action: 'throw',
      object: 'ball',
    });
    const dogEat = make({
      actor: { figure: 'dog', name: 'x', count: 3 },
      action: 'eat',
      object: 'food',
    });
    for (const scene of [groupThrow, dogEat]) {
      const period = periodOf(scene);
      for (const t of [0, 0.05, 0.1, 0.2]) {
        expect(toSvg(figureFrameAt(scene, t), COLORS)).toBe(toSvg(figureFrameAt(scene, t + period), COLORS));
      }
    }
  });
});

describe('negation', () => {
  const make = (patch: object = {}) => ({ ...plain, ...patch }) as unknown as FigureScene;
  it('draws a cross over the whole action only when negated, in the accent role, drawn last', () => {
    const plainItems = figureFrameAt(make(), 0.2).items;
    const negated = figureFrameAt(make({ negated: true }), 0.2).items;
    expect(negated.length).toBe(plainItems.length + 2);
    const cross = negated.slice(-2);
    expect(cross.every(i => i.role === 'accent' && i.kind === 'path' && i.stroke! >= 5)).toBe(true);
    const [a, b] = cross as [(typeof cross)[0], (typeof cross)[0]];
    // The two strokes cross: one runs down to the right, the other down to the left.
    expect(Math.sign(a.pts[1]![0] - a.pts[0]![0])).toBe(-Math.sign(b.pts[1]![0] - b.pts[0]![0]));
    expect(figureFrameAt(make({ negated: false }), 0.2).items.length).toBe(plainItems.length);
  });

  it('covers a whole group, stays inside the picture, validates, and lists its cue', () => {
    const group = make({ negated: true, actor: { figure: 'boy', name: 'x', count: 3 } });
    for (const i of figureFrameAt(group, 0).items.slice(-2)) {
      for (const [x, y] of i.pts) {
        expect(x).toBeGreaterThan(0);
        expect(x).toBeLessThan(VIEW_W);
        expect(y).toBeLessThanOrEqual(196);
      }
    }
    expect(validateFigureScene(group).ok).toBe(true);
    expect(validateFigureScene(make({ negated: 'yes' }))).toEqual({ ok: false, reason: 'malformed' });
    expect(cueIds(make({ negated: true }))).toEqual(['action.run', 'aspect.ongoing', 'negation']);
  });
});

describe('speech', () => {
  const make = (patch: object = {}) => ({ ...plain, action: 'say', ...patch }) as unknown as FigureScene;
  const text = (scene: FigureScene, t = 0.3) => figureFrameAt(scene, t).items.filter(i => i.kind === 'text');

  it('draws a bubble carrying the quoted words, inside the picture, beside the speaker', () => {
    const scene = make({ says: 'Good!', tense: 'past' });
    const label = text(scene)[0]!;
    expect(label.text).toBe('Good!');
    const [lx, ly] = label.pts[0]!;
    expect(lx).toBeGreaterThan(160);
    expect(lx).toBeLessThan(VIEW_W - 20);
    expect(ly).toBeGreaterThan(30);
    expect(ly).toBeLessThan(110);
    const bubble = figureFrameAt(scene, 0.3).items.find(i => i.kind === 'path' && i.closed && i.role === 'ink' && i.pts.length === 6)!;
    for (const [x, y] of bubble.pts) {
      expect(x).toBeLessThan(VIEW_W);
      expect(y).toBeGreaterThan(20);
    }
  });

  it('shows three dots when there is no quotation, and no bubble for other actions', () => {
    const none = make();
    expect(text(none)).toHaveLength(0);
    expect(figureFrameAt(none, 0.3).items.filter(i => i.kind === 'circle' && i.r === 3)).toHaveLength(3);
    expect(figureFrameAt(plain, 0.3).items.filter(i => i.kind === 'circle' && i.r === 3)).toHaveLength(0);
  });

  it('works for an animal and a group (bubble by the rightmost figure) and loops exactly', () => {
    const cat = make({ says: 'meow', actor: { figure: 'cat', name: 'x' } });
    expect(validateFigureScene(cat).ok).toBe(true);
    expect(text(cat)[0]!.text).toBe('meow');
    const pair = make({ says: 'Hello', actor: { figure: 'girl', name: 'x', count: 2 } });
    const heads = figureFrameAt(pair, 0.3).items.filter(i => i.kind === 'circle' && i.r === 12).map(i => i.pts[0]![0]);
    expect(text(pair)[0]!.pts[0]![0]).toBeGreaterThan(Math.max(...heads));
    for (const scene of [cat, pair, make({ says: 'Hi' })]) {
      const period = periodOf(scene);
      expect(toSvg(figureFrameAt(scene, 0.4), COLORS)).toBe(toSvg(figureFrameAt(scene, 0.4 + period), COLORS));
    }
  });

  it('validates the quotation: only for say, not empty, short enough', () => {
    const reason = (patch: object) => {
      const v = validateFigureScene(make(patch));
      return v.ok ? 'ok' : v.reason;
    };
    expect(reason({ says: 'Hi' })).toBe('ok');
    expect(reason({ says: '' })).toBe('malformed');
    expect(reason({ says: 'x'.repeat(17) })).toBe('malformed');
    expect(reason({ says: 5 })).toBe('malformed');
    expect(reason({ action: 'run', says: 'Hi' })).toBe('malformed');
    expect(cueIds(make({ says: 'Hi' }))).toEqual(['action.say', 'aspect.ongoing', 'speech.quote']);
    expect(cueIds(make())).toEqual(['action.say', 'aspect.ongoing', 'speech.bubble']);
  });
});
