import { describeChapter } from '../../_support/chapterChecks';
import {
  BLOT,
  BUTTERFLY,
  CHAPTER_11,
  HALF_ARROW,
  HALF_HOUSE,
  MIRROR_SPOTS,
  PLANE,
  SHAPES,
  centreHole,
  complete,
  fitRound,
  fourDigitSame,
  guessNear120,
  inMirror,
  lines,
  linesOf,
  raniHoles,
  raniOutline,
  readsSameInSideMirror,
  sameDigits,
  sameInMirror,
  sides,
  squaresSeen,
  type ShapeName,
} from '@/lineart/lessons/class4/maths/ch11';

describeChapter(CHAPTER_11);

describe('class 4 maths chapter 11: symmetry worked out in code', () => {
  it('finds the lines of symmetry of the book’s shapes (p. 167, 170)', () => {
    const got = Object.fromEntries((Object.keys(SHAPES) as ShapeName[]).map(k => [k, [sides(k), linesOf(k)]]));
    expect(got).toEqual({
      square: [4, 4],
      rectangle: [4, 2],
      equal3: [3, 3],
      equal2: [3, 1],
      uneven3: [3, 0],
      kite: [4, 1],
      rhombus: [4, 2],
      slanted: [4, 0],
      trapezium: [4, 1],
      hexagon: [6, 6],
    });
    expect([lines(BLOT), lines(PLANE), lines(BUTTERFLY)]).toEqual([1, 1, 1]);
    expect([lines([complete(HALF_HOUSE)]), lines([complete(HALF_ARROW)])]).toEqual([1, 1]);
  });

  it('unfolds Rani’s cuts (p. 166)', () => {
    expect(raniOutline([0, 0]).filter(([x, y]) => x !== 0 && y !== 0)).toHaveLength(8);
    expect(raniHoles([0, 0])).toHaveLength(4);
    expect(lines([centreHole([0, 0], 1)])).toBe(4);
  });

  it('plays the mirror games (p. 168-169)', () => {
    expect(MIRROR_SPOTS.map(squaresSeen)).toEqual([1, 2, 3, 4]);
    expect(sameDigits('side')).toEqual([0, 1, 8]);
    expect(sameDigits('below')).toEqual([0, 1, 3, 8]);
    expect([sameInMirror(181, 'side'), sameInMirror(181, 'below'), sameInMirror(686, 'side'), sameInMirror(686, 'below')]).toEqual([true, true, false, false]);
    expect(inMirror(2, 'side')).toBeNull();
    expect(fourDigitSame('side')).toEqual([1001, 1111, 1881, 8008, 8118, 8888]);
    expect(fourDigitSame('below')).toHaveLength(3 * 4 * 4 * 4);
    expect([guessNear120('below'), guessNear120('side')]).toEqual([118, 111]);
    expect(['WOW', 'MOM', 'CAT', 'CAN'].map(readsSameInSideMirror)).toEqual([true, true, false, false]);
  });

  it('tiles round a point (p. 170-173)', () => {
    expect([3, 4, 5, 6, 8].map(fitRound)).toEqual([6, 4, null, 3, null]);
  });
});
