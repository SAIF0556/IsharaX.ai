import { frameAt } from '@/lineart/frame';
import { arcPoints, reflectPoint } from '@/lineart/geometry';
import { Draw } from '@/lineart/draw';
import { angleMark, polar } from '@/lineart/gen/angles';
import { barChart, tally } from '@/lineart/gen/charts';
import { fractionBar, fractionCircle } from '@/lineart/gen/fractions';
import { jump, markValue, numberLine, signed } from '@/lineart/gen/numberline';
import type { Pt } from '@/lineart/scene';

const near = (a: Pt, b: Pt) => {
  expect(a[0]).toBeCloseTo(b[0], 6);
  expect(a[1]).toBeCloseTo(b[1], 6);
};

describe('geometry additions', () => {
  it('reflects a point in a line', () => {
    near(reflectPoint([3, 1], [0, 0], [10, 0]), [3, -1]);
    near(reflectPoint([1, 0], [0, 0], [0, 5]), [-1, 0]);
    near(reflectPoint([2, 2], [0, 0], [4, 4]), [2, 2]);
  });

  it('draws an arc from one angle to another, counter-clockwise on screen', () => {
    const pts = arcPoints([0, 0], 10, 0, 90, 2);
    near(pts[0] as Pt, [10, 0]);
    near(pts[2] as Pt, [0, -10]);
  });

  it('turns a direction and length into a point (90 degrees is up on screen)', () => {
    near(polar([10, 10], 0, 5), [15, 10]);
    near(polar([10, 10], 90, 5), [10, 5]);
  });
});

describe('Move.flip', () => {
  it('carries a shape to its mirror image, crossing the fold line halfway', () => {
    const d = new Draw();
    d.poly([[10, 10], [30, 10], [20, 30]], { at: 0, dur: 0.1, move: { at: 1, dur: 1, flip: { a: [0, 60], b: [100, 60] } } });
    const scene = d.build();
    const at = (t: number) => frameAt(scene, t, 'en').items[0]?.pts ?? [];
    near(at(0.5)[0] as Pt, [10, 10]);
    near(at(1.5)[0] as Pt, [10, 60]);
    near(at(2.5)[0] as Pt, [10, 110]);
    near(at(2.5)[2] as Pt, [20, 90]);
  });
});

describe('number line', () => {
  it('maps values to evenly spaced points and writes a true minus sign', () => {
    const d = new Draw();
    const nl = numberLine(d, { min: -5, max: 5, x0: 20, x1: 220, y: 100 });
    near(nl.at(-5), [20, 100]);
    near(nl.at(0), [120, 100]);
    near(nl.at(5), [220, 100]);
    expect(signed(-3)).toBe('−3');
    expect(signed(4)).toBe('4');
    const labels = d.items.filter(i => i.kind === 'text').map(i => i.text?.en);
    expect(labels).toContain('−5');
    expect(labels).toContain('0');
    expect(labels).toContain('5');
  });

  it('draws jumps above the line going right and below it going left', () => {
    const d = new Draw();
    const nl = numberLine(d, { min: 0, max: 10, x0: 20, x1: 220, y: 100 });
    markValue(d, nl, 3, { label: '3' });
    const before = d.items.length;
    jump(d, nl, 2, 6, { label: '+4' });
    jump(d, nl, 6, 3, { label: '−3' });
    const arcs = d.items.slice(before).filter(i => i.kind === 'path' && i.pts.length > 5);
    expect(Math.min(...(arcs[0]?.pts ?? []).map(p => p[1]))).toBeLessThan(100);
    expect(Math.max(...(arcs[1]?.pts ?? []).map(p => p[1]))).toBeGreaterThan(100);
  });
});

describe('fractions, angles and charts', () => {
  it('shade exactly the asked parts of a bar and of a circle', () => {
    const bar = new Draw();
    fractionBar(bar, { x: 10, y: 10, w: 200, h: 30, parts: 4, shaded: 3 });
    expect(bar.items.filter(i => i.fill).length).toBe(3);
    expect(bar.items.length).toBe(4);
    const circle = new Draw();
    fractionCircle(circle, { cx: 100, cy: 100, r: 50, parts: 6, shaded: 2 });
    expect(circle.items.filter(i => i.fill).length).toBe(2);
    expect(circle.items.length).toBe(6);
  });

  it('draws an angle with two arms, an arc and its size', () => {
    const d = new Draw();
    angleMark(d, [50, 150], 0, 60, { label: '60°' });
    expect(d.items.filter(i => i.kind === 'path').length).toBe(3);
    expect(d.items.some(i => i.kind === 'text' && i.text?.en === '60°')).toBe(true);
  });

  it('draws one bar per value, scaled to the top of the scale, and groups tallies in fives', () => {
    const d = new Draw();
    const tops = barChart(d, { x: 40, y: 20, w: 240, h: 150, values: [2, 5, 3], labels: ['a', 'b', 'c'], max: 6, step: 2, highlightMax: true });
    expect(tops).toHaveLength(3);
    expect(tops[1]?.[1]).toBeLessThan(tops[0]?.[1] ?? 0);
    expect(d.items.filter(i => i.fill === 'accent').length).toBe(1);
    const t = new Draw();
    tally(t, 10, 10, 7);
    // 7 = one group of five (four strokes + a slash) + two strokes.
    expect(t.items.filter(i => i.kind === 'path').length).toBe(7);
  });
});
