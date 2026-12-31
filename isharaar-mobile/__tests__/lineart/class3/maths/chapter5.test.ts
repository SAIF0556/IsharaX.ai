import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_5,
  CORNER_SHAPES,
  MATCHBOX,
  WOODEN_BOX,
  curvedCount,
  differentFaces,
  joinedSquares,
  netFaces,
  rectanglesInBar,
  shapeKey,
  smallTriangles,
  squareCorners,
  squaresInGrid,
  sticksForSquares,
  straightCount,
} from '@/lineart/lessons/class3/maths/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 3 maths chapter 5 pictures', () => {
  it('counts curved and straight shapes in the rangoli (p. 45)', () => {
    expect(curvedCount).toBe(1);
    expect(straightCount).toBe(3);
  });

  it('opens a box into 6 rectangular faces (p. 46)', () => {
    expect(netFaces(50, 34, 26, 0, 0)).toHaveLength(6);
  });

  it('traces 3 different rectangles from a matchbox and 2 shapes from the square-ended box (p. 47)', () => {
    expect(differentFaces(MATCHBOX)).toBe(3);
    expect(differentFaces(WOODEN_BOX)).toBe(2);
  });

  it('counts rectangles in a bar and squares in a grid (p. 50-51)', () => {
    expect(rectanglesInBar(2)).toBe(3);
    expect(rectanglesInBar(3)).toBe(6);
    expect(squaresInGrid(2)).toBe(5);
  });

  it('finds 1, 2 and 5 shapes made of 2, 3 and 4 squares, all different (p. 53)', () => {
    expect([2, 3, 4].map(n => joinedSquares(n).length)).toEqual([1, 2, 5]);
    joinedSquares(4).forEach(s => expect(s).toHaveLength(4));
    expect(new Set(joinedSquares(4).map(shapeKey)).size).toBe(5);
  });

  it('marks square corners by measuring, not by hand (p. 55)', () => {
    expect(CORNER_SHAPES.map(s => squareCorners(s.poly).length)).toEqual([4, 2, 1, 0]);
  });

  it('needs 10 matchsticks for 3 squares in a row (p. 56)', () => {
    expect(sticksForSquares(3)).toBe(10);
    expect(sticksForSquares(2)).toBe(7);
  });

  it('grows rows of small triangles: 1, 4, 9 (p. 61)', () => {
    expect([1, 2, 3].map(smallTriangles)).toEqual([1, 4, 9]);
  });
});
