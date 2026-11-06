import { paramsFor, poseAt } from '@/lineart/figure/cycles';
import { cueIds, figureFrameAt, frameForInput, periodOf } from '@/lineart/figure/frame';
import { SEG, solve } from '@/lineart/figure/rig';
import { RAM_SCENES, validateFigureScene, type FigureScene } from '@/lineart/figure/schema';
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
