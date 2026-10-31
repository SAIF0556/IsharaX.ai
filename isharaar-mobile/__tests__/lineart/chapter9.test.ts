import { describeChapter } from './_support/chapterChecks';
import { regularPolygon } from '@/lineart/gen/shapes';
import {
  anglesOfSymmetry,
  figureCentre,
  mirrorFigure,
  radialArms,
  sameFigure,
  symmetryAxes,
  turnFigure,
  unfoldQuarter,
  type Figure,
} from '@/lineart/gen/symmetry';
import { dist, reflectPoint } from '@/lineart/geometry';
import {
  ABCD,
  BOTH_KINDS,
  CHAPTER_9,
  CLOUD,
  DIAMETERS_WORK,
  FAN,
  FIND_SHAPES,
  FLOWER4,
  FLOWER5,
  FOUR_ARMS,
  GRID_ONE,
  GRID_QUARTER,
  HOOKED,
  INK,
  NOT_MIRROR,
  PINWHEEL,
  PUNCH,
  QUARTER_CUT,
  RECTANGLE,
  SHEET_FOLDS,
  SQUARE,
  STAR6,
  STRIP,
  THREE_EVEN,
  THREE_UNEVEN,
  TRIANGLES,
  TRIANGLE_FOLD,
  TRIANGLE_LINE_COUNTS,
  TWICE_CUT,
  WINDMILL,
  reflectedCorner,
  smallestAngleText,
  turnedCorner,
} from '@/lineart/lessons/ch9';
import type { Pt } from '@/lineart/scene';

describeChapter(CHAPTER_9);

const C: Pt = [160, 105];
const V: Pt = [160, 0];
const VB: Pt = [160, 240];
const poly = (n: number): Pt[] => regularPolygon(n, 40, 0, 0) as Pt[];
const lineCount = (f: Figure) => symmetryAxes(f).length;
const near = (a: number[], b: number[]) => {
  expect(a.length).toBe(b.length);
  a.forEach((x, i) => expect(x).toBeCloseTo(b[i] ?? NaN, 6));
};

describe('the symmetry behind the chapter 9 pictures', () => {
  it('a shape equals its reflection in a line of symmetry, and not in a line that is not one', () => {
    expect(sameFigure([TRIANGLE_FOLD], mirrorFigure([TRIANGLE_FOLD], V, VB))).toBe(true);
    expect(sameFigure([NOT_MIRROR], mirrorFigure([NOT_MIRROR], V, VB))).toBe(false);
    symmetryAxes([SQUARE]).forEach(([a, b]) => expect(sameFigure([SQUARE], mirrorFigure([SQUARE], a, b))).toBe(true));
    // The butterfly and the ink blot are made symmetrical by reflecting one half in the fold.
    const blot = [...INK, ...mirrorFigure(INK, V, VB)];
    expect(sameFigure(blot, mirrorFigure(blot, V, VB))).toBe(true);
  });

  it('the flower and pinwheel repeat; the cloud has no symmetry at all', () => {
    near(anglesOfSymmetry(FLOWER4, C), [90, 180, 270, 360]);
    expect(lineCount(FLOWER4)).toBe(4);
    expect(anglesOfSymmetry(PINWHEEL, C)).toHaveLength(6);
    expect(lineCount(PINWHEEL)).toBe(0);
    expect(lineCount([CLOUD])).toBe(0);
    expect(anglesOfSymmetry([CLOUD])).toEqual([360]);
  });

  it('Figure it out 2: the kite and the equal-armed L have one line, the others none', () => {
    const f = (pts: Array<[number, number]>): Figure => [pts.map(p => [p[0], p[1]] as Pt)];
    expect(lineCount(f(FIND_SHAPES.kite))).toBe(1);
    expect(lineCount(f(FIND_SHAPES.ell))).toBe(1);
    expect(lineCount(f(FIND_SHAPES.trapezium))).toBe(0);
    expect(lineCount(f(FIND_SHAPES.scalene))).toBe(0);
  });

  it('a square has 4 lines (the diagonals among them); a rectangle that is not a square has 2', () => {
    expect(lineCount([SQUARE])).toBe(4);
    expect(lineCount([RECTANGLE])).toBe(2);
    const [a, , c] = RECTANGLE as [Pt, Pt, Pt, Pt];
    expect(sameFigure([RECTANGLE], mirrorFigure([RECTANGLE], a, c))).toBe(false);
    expect(lineCount(FLOWER5)).toBe(5);
    expect(lineCount([STAR6])).toBe(6);
  });

  it('reflecting square ABCD: vertical, diagonal AC and horizontal lines (as printed)', () => {
    expect(['A', 'B', 'C', 'D'].map(n => reflectedCorner(n, [160, 0], [160, 1]))).toEqual(['B', 'A', 'D', 'C']);
    expect(['A', 'B', 'C', 'D'].map(n => reflectedCorner(n, ABCD[0] as Pt, ABCD[2] as Pt))).toEqual(['A', 'D', 'C', 'B']);
    expect(['A', 'B', 'C', 'D'].map(n => reflectedCorner(n, [0, 100], [1, 100]))).toEqual(['D', 'C', 'B', 'A']);
  });

  it('fold twice and cut once gives exactly the two folds as lines of symmetry', () => {
    expect(lineCount([TWICE_CUT])).toBe(2);
    expect(TWICE_CUT).toHaveLength(unfoldQuarter([0, 0], QUARTER_CUT).length);
  });

  it('the punched holes: only the diagonal fold takes one hole onto the other', () => {
    const other = reflectPoint(PUNCH.hole, [90, 32], [230, 172]);
    const fits = SHEET_FOLDS.filter(f => dist(reflectPoint(PUNCH.hole, f.a, f.b), other) < 1e-6);
    expect(fits.map(f => f.name.en)).toEqual(['diagonal']);
  });

  it('Figure it out 6 and 8: a regular polygon has as many lines of symmetry as sides', () => {
    [3, 4, 5, 6, 7, 8, 12].forEach(n => {
      expect(lineCount([poly(n)])).toBe(n);
      expect(anglesOfSymmetry([poly(n)])).toHaveLength(n);
    });
  });

  it('Figure it out 9: triangles have 0, 1 or 3 lines, never exactly 2', () => {
    expect(lineCount([TRIANGLES.isosceles])).toBe(1);
    expect(lineCount([TRIANGLES.equilateral])).toBe(3);
    expect(lineCount([TRIANGLES.scalene])).toBe(0);
    expect(TRIANGLE_LINE_COUNTS).toEqual([0, 1, 3]);
  });

  it('completing on the grid: the finished figures have the lines of symmetry asked for', () => {
    const key = (c: readonly [number, number]) => `${c[0]},${c[1]}`;
    const one = new Set([...GRID_ONE, ...GRID_ONE.map(([c, r]) => [7 - c, r] as const)].map(key));
    expect(one.size).toBe(2 * GRID_ONE.length);
    const four = new Set(
      GRID_QUARTER.flatMap(([c, r]) => [[c, r], [7 - c, r], [c, 7 - r], [7 - c, 7 - r]] as const).map(key),
    );
    expect(four.size).toBe(4 * GRID_QUARTER.length);
  });

  it('9.2: the windmill has no line of symmetry and angles 90°, 180°, 270°, 360°', () => {
    expect(lineCount(WINDMILL)).toBe(0);
    near(anglesOfSymmetry(WINDMILL, C), [90, 180, 270, 360]);
    expect(sameFigure(WINDMILL, turnFigure(WINDMILL, C, 45))).toBe(false);
  });

  it('turning square ABCD 90°: A to B, B to C, C to D, D to A; 4 angles of symmetry', () => {
    expect(['A', 'B', 'C', 'D'].map(n => turnedCorner(n, 90))).toEqual(['B', 'C', 'D', 'A']);
    near(anglesOfSymmetry([ABCD], [160, 100]), [90, 180, 270, 360]);
  });

  it('the strip example: only 360° (no rotational symmetry)', () => {
    near(anglesOfSymmetry([STRIP], [160, 106]), [360]);
  });

  it('radial arms: 4 arms 90° apart, the hooked version, 3 arms uneven and at 120°', () => {
    near(anglesOfSymmetry([FOUR_ARMS], C), [90, 180, 270, 360]);
    near(anglesOfSymmetry(HOOKED, C), [180, 360]);
    near(anglesOfSymmetry([THREE_UNEVEN], C), [360]);
    near(anglesOfSymmetry([THREE_EVEN], C), [120, 240, 360]);
  });

  it('5, 6 and 7 arms: 72°, 60° and 51 3/7° (a mixed fraction)', () => {
    const arms = (n: number) => [radialArms(C, Array.from({ length: n }, (_, i) => 90 + (360 * i) / n), 60, 12)];
    expect(anglesOfSymmetry(arms(5), C)[0]).toBeCloseTo(72, 6);
    expect(anglesOfSymmetry(arms(6), C)[0]).toBeCloseTo(60, 6);
    expect(anglesOfSymmetry(arms(7), C)[0]).toBeCloseTo(360 / 7, 6);
    expect(smallestAngleText(7)).toBe('51 3/7°');
    expect(smallestAngleText(5)).toBe('72°');
  });

  it('every angle of symmetry is a multiple of the smallest, and the smallest divides 360', () => {
    [2, 3, 4, 5, 6].forEach(n => {
      const as = anglesOfSymmetry([radialArms(C, Array.from({ length: n }, (_, i) => 90 + (360 * i) / n), 60, 12)], C);
      const least = as[0] ?? 0;
      as.forEach(a => expect(Math.abs(a / least - Math.round(a / least))).toBeLessThan(1e-6));
      expect(as[as.length - 1]).toBeCloseTo(360, 6);
      expect(360 / least).toBeCloseTo(n, 6);
    });
  });

  it('a circle: every diameter is a line of symmetry; the fan turns by 120°', () => {
    expect(DIAMETERS_WORK).toBe(true);
    near(anglesOfSymmetry(FAN, C), [120, 240, 360]);
  });

  it('both kinds: triangle (line, no turn), windmill (turn, no line), rectangle (both)', () => {
    const facts = BOTH_KINDS.map(k => {
      const f = k.make([100, 100]);
      return [lineCount(f), anglesOfSymmetry(f, figureCentre(f)).length];
    });
    expect(facts).toEqual([
      [1, 1],
      [0, 4],
      [2, 2],
    ]);
  });
});
