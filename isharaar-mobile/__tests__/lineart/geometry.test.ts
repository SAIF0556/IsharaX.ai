import { View, rigidFit } from '@/lineart/gen/shapes';
import {
  cellCoverage,
  exposedEdges,
  factorPairs,
  group,
  isConnected,
  num,
  pathLength,
  pointAlong,
  polygonArea,
  polygonPerimeter,
  polyominoPerimeter,
  rotatePoint,
  truncatePath,
  type Cell,
} from '@/lineart/geometry';
import type { Pt } from '@/lineart/scene';

const square: Pt[] = [[0, 0], [4, 0], [4, 4], [0, 4]];

describe('polygons', () => {
  it('measures area and perimeter', () => {
    expect(polygonArea(square)).toBe(16);
    expect(polygonPerimeter(square)).toBe(16);
    expect(polygonArea([[0, 0], [6, 0], [3, 4]])).toBe(12);
  });

  it('finds points along a closed path and wraps past the end', () => {
    expect(pointAlong(square, true, 2)).toEqual([2, 0]);
    expect(pointAlong(square, true, 6)).toEqual([4, 2]);
    expect(pointAlong(square, true, 18)).toEqual([2, 0]);
    expect(pointAlong(square, false, 99)).toEqual([0, 4]);
  });

  it('cuts a path to a fraction of its length', () => {
    const half = truncatePath(square, true, 0.5);
    expect(pathLength(half, false)).toBeCloseTo(8);
    expect(half[half.length - 1]).toEqual([4, 4]);
    expect(truncatePath(square, true, 1)).toHaveLength(5);
    expect(truncatePath(square, true, 0)).toEqual([[0, 0]]);
  });

  it('rotates about a point', () => {
    const p = rotatePoint([2, 0], [0, 0], 90);
    expect(p[0]).toBeCloseTo(0);
    expect(p[1]).toBeCloseTo(2);
  });
});

describe('squares on a grid', () => {
  const row: Cell[] = Array.from({ length: 9 }, (_, i) => [i, 0]);
  const block: Cell[] = Array.from({ length: 9 }, (_, i) => [i % 3, Math.floor(i / 3)]);

  it('counts the outer sides', () => {
    expect(polyominoPerimeter(block)).toBe(12);
    expect(polyominoPerimeter(row)).toBe(20);
    expect(exposedEdges([[0, 0]])).toHaveLength(4);
  });

  it('knows whether squares are joined along a full side', () => {
    expect(isConnected(block)).toBe(true);
    expect(isConnected([[0, 0], [1, 1]])).toBe(false);
    expect(isConnected([])).toBe(true);
  });

  it('computes how much of a square a convex shape covers, exactly', () => {
    const triangle: Pt[] = [[0, 0], [1, 0], [0, 1]];
    expect(cellCoverage([0, 0], triangle)).toBeCloseTo(0.5);
    expect(cellCoverage([0, 0], [[-1, -1], [3, -1], [3, 3], [-1, 3]])).toBeCloseTo(1);
    expect(cellCoverage([5, 5], triangle)).toBe(0);
    // Clockwise input gives the same answer.
    expect(cellCoverage([0, 0], [...triangle].reverse())).toBeCloseTo(0.5);
  });
});

describe('numbers', () => {
  it('lists whole-number rectangles of an area, thinnest first', () => {
    expect(factorPairs(24)).toEqual([[24, 1], [12, 2], [8, 3], [6, 4]]);
    expect(factorPairs(32)).toEqual([[32, 1], [16, 2], [8, 4]]);
  });

  it('groups digits the Indian way', () => {
    expect(group(540)).toBe('540');
    expect(group(21600)).toBe('21,600');
    expect(group(100000)).toBe('1,00,000');
    expect(num(4.2426)).toBe('4.24');
    expect(num(5)).toBe('5');
  });
});

describe('View', () => {
  it('keeps proportions and centres the drawing in its box', () => {
    const v = new View(2, 1, { x: 0, y: 0, w: 100, h: 100 });
    expect(v.s).toBe(50);
    expect(v.p(0, 0)).toEqual([0, 25]);
    expect(v.p(2, 1)).toEqual([100, 75]);
    expect(v.len(2)).toBe(100);
  });
});

describe('rigidFit', () => {
  it('turns one half of a rectangle onto the other', () => {
    const move = rigidFit([[0, 0], [6, 4], [0, 4]], [[0, 0], [6, 0], [6, 4]], 0, 1);
    expect(move).not.toBeNull();
    expect(Math.abs(move?.rotate?.deg ?? 0)).toBeCloseTo(180);
  });

  it('turns about the true centre, so the piece lands exactly on the other', () => {
    const from: Pt[] = [[0, 0], [6, 4], [0, 4]];
    const to: Pt[] = [[0, 0], [6, 0], [6, 4]];
    const move = rigidFit(from, to, 0, 1);
    const c = move?.rotate?.c ?? [0, 0];
    expect(c[0]).toBeCloseTo(3);
    expect(c[1]).toBeCloseTo(2);
    const landed = from.map(p => rotatePoint(p, c, move?.rotate?.deg ?? 0));
    const same = (a: Pt, b: Pt) => Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[1] - b[1]) < 1e-6;
    expect(to.every(t => landed.some(l => same(l, t)))).toBe(true);
  });

  it('slides a piece that only needs moving', () => {
    const move = rigidFit([[0, 0], [1, 0], [0, 1]], [[5, 5], [6, 5], [5, 6]], 0, 1);
    expect(move?.rotate).toBeUndefined();
    expect(move?.translate).toEqual([5, 5]);
  });

  it('refuses triangles of different size', () => {
    expect(rigidFit([[0, 0], [1, 0], [0, 1]], [[0, 0], [2, 0], [0, 2]], 0, 1)).toBeNull();
  });
});
