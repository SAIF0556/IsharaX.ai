import { describeChapter } from '../../_support/chapterChecks';
import {
  BACK,
  CHAPTER_3,
  DIAGONAL,
  JUMPS,
  JUST_BEFORE_TENS,
  STRIP,
  blocksIn,
  common,
  land,
  lands,
  skip,
  stepsBack,
  windowAt,
} from '@/lineart/lessons/class2/maths/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 2 maths chapter 3 pictures', () => {
  it('moves the animals along the number strip like the book', () => {
    expect(STRIP.butterfly.flower - STRIP.butterfly.start).toBe(6);
    expect(STRIP.bee.red - STRIP.bee.start).toBe(5);
    expect(STRIP.bee.yellow - STRIP.bee.red).toBe(5);
    expect(land(STRIP.squirrel.start, STRIP.squirrel.moves)).toBe(95);
    expect(land(STRIP.frog.start, STRIP.frog.moves)).toBe(60);
  });

  it('completes the forward and backward patterns', () => {
    expect(skip(1, 3, 7)).toEqual([1, 4, 7, 10, 13, 16, 19]);
    expect(skip(40, 5, 8)).toEqual([40, 45, 50, 55, 60, 65, 70, 75]);
    expect(skip(50, 10, 5)).toEqual([50, 60, 70, 80, 90]);
    expect(BACK.threes).toEqual([40, 37, 34, 31, 28]);
    expect(BACK.fives).toEqual([70, 65, 60, 55, 50]);
    expect(BACK.tens).toEqual([100, 90, 80, 70, 60]);
    expect(BACK.twenties).toEqual([100, 80, 60, 40, 20]);
  });

  it('answers "Jump and find": yes, yes, yes, no, no', () => {
    expect(JUMPS.map(j => lands(j.start, j.by, j.target))).toEqual([true, true, true, false, false]);
  });

  it('answers "Let us Talk"', () => {
    expect(lands(20, 1, 19)).toBe(false);
    expect(lands(10, 2, 43)).toBe(false);
    expect(stepsBack(20, 1)).toBe(20);
    expect(stepsBack(20, 2)).toBe(10);
  });

  it('finds the number chart patterns and common numbers', () => {
    expect(JUST_BEFORE_TENS).toEqual([9, 19, 29, 39, 49, 59, 69, 79, 89, 99]);
    expect(DIAGONAL).toEqual([1, 12, 23, 34, 45, 56, 67, 78, 89, 100]);
    expect(common([2, 5])).toEqual([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]);
    expect(common([2, 3, 5])).toEqual([30, 60, 90]);
    expect(common([5, 7])).toEqual([35, 70]);
  });

  it("reads Lakshanya's number window on 28", () => {
    expect(windowAt(28)).toEqual({ above: 18, below: 38, left: 27, right: 29 });
  });

  it('extends the growing block patterns', () => {
    expect([1, 2, 3, 4].map(n => blocksIn('stairs', n))).toEqual([1, 3, 6, 10]);
    expect([1, 2, 3, 4].map(n => blocksIn('square', n))).toEqual([1, 4, 9, 16]);
    expect([1, 2, 3].map(n => blocksIn('twoRows', n))).toEqual([5, 8, 11]);
  });
});
