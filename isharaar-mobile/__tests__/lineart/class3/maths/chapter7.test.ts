import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_7,
  ENVELOPES,
  MISSED,
  frogBack,
  frogForward,
  jumpOf,
  jumpSizesTo,
  lastDigitTimes5,
  onlyByOne,
  rabdiChange,
  rabdiCost,
  rabdiNotes,
  rakhiNeeds,
  rakhisFrom,
  skipLandings,
  solveEnvelopes,
  spokesFor,
  takeAway,
  wheelsFrom,
  SHELLS,
} from '@/lineart/lessons/class3/maths/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 3 maths chapter 7 pictures', () => {
  it('counts what 5 and 10 rakhis need, and how many 30 of each make (p. 84-85)', () => {
    expect(rakhiNeeds(5)).toEqual({ flowers: 5, threads: 10, beads: 20 });
    expect(rakhiNeeds(10)).toEqual({ flowers: 10, threads: 20, beads: 40 });
    expect(rakhisFrom({ flowers: 30, threads: 30, beads: 30 })).toBe(7);
  });

  it('shares by taking away again and again (p. 87-91)', () => {
    expect(takeAway(18, 9)).toEqual([9, 0]);
    expect(takeAway(20, 5)).toEqual([15, 10, 5, 0]);
    expect(takeAway(16, 4)).toHaveLength(4);
    expect(takeAway(15, 5)).toHaveLength(3);
    expect(takeAway(12, 2)).toHaveLength(6);
  });

  it('skip jumps by 3, 6 and 8 (p. 95-97)', () => {
    expect(skipLandings(3, 10).at(-1)).toBe(30);
    expect(skipLandings(3, 7).at(-1)).toBe(21);
    expect(skipLandings(6, 4).at(-1)).toBe(24);
    expect(jumpOf(MISSED)).toBe(8);
    expect(jumpSizesTo(12)).toEqual([2, 3, 4, 6]);
    expect(onlyByOne(13)).toEqual([2, 3, 5, 7, 11, 13]);
    expect(jumpSizesTo(17)).toEqual([]);
  });

  it('finds the last digit of times-5 answers (p. 99)', () => {
    expect([11, 12, 18, 23, 32, 50].map(lastDigitTimes5)).toEqual([5, 0, 0, 5, 0, 0]);
  });

  it('counts spokes and wheels (p. 101-102)', () => {
    expect([10, 20, 30, 100].map(spokesFor)).toEqual([50, 100, 150, 500]);
    expect(wheelsFrom(45)).toBe(9);
    expect(wheelsFrom(60)).toBe(12);
  });

  it('follows the frog’s jumps of 7 (p. 103)', () => {
    expect(frogForward().at(-1)).toBe(49);
    expect(frogBack()).toEqual([43, 36, 29, 22, 15, 8, 1]);
  });

  it('pays for the rabdi and makes the necklaces (p. 104-105)', () => {
    expect([rabdiCost, rabdiNotes, rabdiChange]).toEqual([375, 4, 25]);
    expect(takeAway(SHELLS.total, SHELLS.perNecklace)).toEqual([84, 56, 28, 0]);
  });

  it('solves the envelope puzzle in exactly one way (p. 106)', () => {
    expect(solveEnvelopes(ENVELOPES)).toEqual([
      [
        [1, 7],
        [3, 6],
        [4, 8],
        [2, 10],
        [5, 9],
      ],
    ]);
  });
});
