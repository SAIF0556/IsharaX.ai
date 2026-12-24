import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_1,
  COUNTS,
  FVE_TABLE,
  LEANING,
  LETTERS,
  MATCHSTICKS_FOR_2,
  MODELS,
  PENTAGON,
  QUTUB,
  RIGHT_TRAPEZIUM,
  RIDDLES,
  angleKind,
  boatAngles,
  boxNet,
  countKind,
  cornerAngle,
  diameterOf,
  fvRule,
  letterAngle,
  opposite,
  touching,
  towerTotal,
} from '@/lineart/lessons/class4/maths/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 4 maths chapter 1 pictures', () => {
  it('uses the Qutub Minar facts (p. 2)', () => {
    expect(QUTUB).toEqual({ storeys: 5, stairs: 379 });
  });

  it('opens a box into a net of 6 faces (p. 3)', () => {
    expect(boxNet(1, 0, 0)).toHaveLength(6);
  });

  it('fills the faces, corners and edges table, and F + V − E is 2 (p. 4)', () => {
    expect(FVE_TABLE.map(s => [COUNTS[s].faces, COUNTS[s].corners, COUNTS[s].edges])).toEqual([
      [6, 8, 12],
      [6, 8, 12],
      [4, 4, 6],
      [5, 5, 8],
      [5, 6, 9],
    ]);
    FVE_TABLE.forEach(s => expect(fvRule(s)).toBe(2));
  });

  it('sorts solids by flat faces and straight edges as the book’s columns do (p. 4)', () => {
    expect(COUNTS.cone.flat).toBe(1);
    expect(COUNTS.cylinder.flat).toBe(2);
    expect(COUNTS.triPyramid.flat).toBe(4);
    expect(COUNTS.sqPyramid.flat).toBe(5);
    expect(COUNTS.triPrism.flat).toBe(5);
    expect(COUNTS.cube.flat).toBe(6);
    expect(COUNTS.hexPrism.flat).toBe(8);
    expect([COUNTS.triPyramid.edges, COUNTS.sqPyramid.edges, COUNTS.triPrism.edges, COUNTS.cube.edges]).toEqual([6, 8, 9, 12]);
  });

  it('pairs opposite faces of a die and finds the faces next to 1 (p. 5)', () => {
    expect([1, 2, 3].map(opposite)).toEqual([6, 5, 4]);
    expect(touching(1)).toEqual([2, 3, 4, 5]);
  });

  it('answers the riddles of p. 8', () => {
    expect(RIDDLES.map(r => r.solid)).toEqual(['sqPyramid', 'cylinder', 'triPrism']);
    expect(COUNTS.cone).toMatchObject({ flat: 1, curved: 1, edges: 1 });
    expect(COUNTS.sphere).toMatchObject({ curved: 1, edges: 0, corners: 0 });
  });

  it('counts our own cube tower and boat', () => {
    expect(towerTotal).toBe(14);
    expect(boatAngles).toBe(7);
  });

  it('names the angles of the letters and the pushed rectangle (pp. 12, 14)', () => {
    expect(LETTERS.map(l => angleKind(letterAngle(l.pts)))).toEqual(['acute', 'right', 'obtuse']);
    expect([countKind(LEANING, 'right'), countKind(LEANING, 'acute'), countKind(LEANING, 'obtuse')]).toEqual([0, 2, 2]);
  });

  it('finds 2 right, 1 acute and 1 obtuse angle, and no right angle in a pentagon (pp. 16, 23)', () => {
    expect([countKind(RIGHT_TRAPEZIUM, 'right'), countKind(RIGHT_TRAPEZIUM, 'acute'), countKind(RIGHT_TRAPEZIUM, 'obtuse')]).toEqual([2, 1, 1]);
    expect(Math.round(cornerAngle(PENTAGON, 0))).toBe(108);
    expect(countKind(PENTAGON, 'obtuse')).toBe(5);
  });

  it('makes the diameter twice the radius (p. 18)', () => {
    expect(diameterOf(3)).toBe(6);
  });

  it('solves the matchstick and straw puzzles (p. 21-22)', () => {
    expect(MATCHSTICKS_FOR_2).toBe(5);
    expect(MODELS.map(m => [m.straws, m.balls])).toEqual([
      [12, 8],
      [9, 6],
      [8, 5],
      [6, 4],
    ]);
  });
});
