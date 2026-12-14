import { Draw } from '@/lineart/draw';
import { frameAt } from '@/lineart/frame';
import {
  ANIMAL_NAMES,
  FRONT_POSES,
  SIDE_POSES,
  THING_NAMES,
  animal,
  front,
  frontPose,
  glyph,
  ground,
  person,
  personItems,
  personMoves,
  thing,
  type ThingName,
} from '@/lineart/gen/figures';
import type { Scene } from '@/lineart/scene';

const inside = (scene: Scene) => {
  [0, scene.duration / 2, scene.duration + 1].forEach(t =>
    frameAt(scene, t, 'en').items.forEach(i =>
      i.pts.forEach(([x, y]) => {
        expect(Number.isFinite(x) && Number.isFinite(y)).toBe(true);
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x).toBeLessThanOrEqual(scene.w);
        expect(y).toBeGreaterThanOrEqual(0);
        expect(y).toBeLessThanOrEqual(scene.h);
      }),
    ),
  );
};
const build = (draw: (d: Draw) => void): Scene => {
  const d = new Draw();
  draw(d);
  return d.build();
};

describe('figures adapter (lineart/gen/figures.ts)', () => {
  it('stands every side and front pose on its feet point, inside the picture', () => {
    SIDE_POSES.forEach(pose => {
      const scene = build(d => person(d, { at: [160, 196], pose, height: 120 }));
      inside(scene);
      const ys = frameAt(scene, scene.duration + 1, 'en').items.flatMap(i => i.pts.map(p => p[1]));
      expect(Math.max(...ys)).toBeLessThanOrEqual(197);
      if (pose !== 'jump' && pose !== 'run') {
        expect(Math.max(...ys)).toBeGreaterThan(185);
      }
    });
    FRONT_POSES.forEach(pose => inside(build(d => front(d, { at: [160, 200], pose, height: 120 }))));
  });

  it('places every animal and thing where it is asked, at the size asked', () => {
    ANIMAL_NAMES.forEach(name => inside(build(d => animal(d, name, { at: [160, 196], scale: 0.8 }))));
    THING_NAMES.forEach(name => {
      const scene = build(d => thing(d, name as ThingName, { at: [160, 120], size: 30 }));
      inside(scene);
      const xs = frameAt(scene, scene.duration + 1, 'en').items.flatMap(i => i.pts.map(p => p[0]));
      expect(Math.min(...xs)).toBeGreaterThanOrEqual(160 - 30 * 1.3);
      expect(Math.max(...xs)).toBeLessThanOrEqual(160 + 30 * 1.3);
    });
  });

  it('mirrors a figure facing left, and is the same every time', () => {
    const right = build(d => person(d, { at: [160, 196], pose: 'point' }));
    const left = build(d => person(d, { at: [160, 196], pose: 'point', facing: 'left' }));
    const xs = (s: Scene) => s.items.flatMap(i => i.pts.map(p => p[0]));
    expect(Math.max(...xs(right))).toBeGreaterThan(190);
    expect(Math.min(...xs(left))).toBeLessThan(130);
    expect(build(d => person(d, { at: [160, 196], pose: 'point' }))).toEqual(right);
  });

  it('times and roles the parts as asked, and shows one pose at a time in a flip-book', () => {
    const scene = build(d => {
      ground(d);
      d.at(1);
      person(d, { at: [100, 196], pose: 'stand', role: 'primary', every: 0.1 });
      personMoves(d, { at: [220, 196], poses: ['stand', 'squat', { pose: 'jump', phase: 0.25 }], every: 0.5, start: 2 });
    });
    const first = scene.items.filter(i => i.at >= 1 && i.at < 2);
    expect(first.length).toBe(personItems({ pose: 'stand' }).length);
    expect(first.every(i => i.role === 'primary')).toBe(true);
    expect(first.map(i => i.at)).toEqual(first.map((_, k) => 1 + k * 0.1));
    const parts = personItems({ pose: 'stand' }).length;
    const visibleAt = (t: number) => scene.items.filter(i => i.at <= t && (i.hideAt === undefined || t < i.hideAt) && i.pts[0]![0] > 160).length;
    expect(visibleAt(2.2)).toBe(parts);
    expect(visibleAt(2.7)).toBe(parts);
    expect(visibleAt(4)).toBe(parts);
  });

  it('draws a custom glyph and a custom front pose', () => {
    const scene = build(d => {
      glyph(d, p => p.line([[-1, 0], [1, 0]], 'accent', 3), { at: [160, 60], size: 40 });
      front(d, { at: [160, 196], pose: { ...frontPose('armsOut'), tilt: 10 } });
    });
    inside(scene);
    expect(scene.items[0]?.pts).toEqual([[120, 60], [200, 60]]);
  });
});
