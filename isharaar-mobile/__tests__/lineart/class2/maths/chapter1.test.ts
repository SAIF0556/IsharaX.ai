import { describeChapter } from '../../_support/chapterChecks';
import {
  BLOCK_TABLE,
  CHAPTER_1,
  CHIKOOS,
  FESTIVALS,
  MATCH_CHIKOOS,
  ORANGES,
  STRIPS_70,
  WHO_AM_I,
  make,
  onesOf,
  raceOrder,
  tensOf,
  weekdayOf,
} from '@/lineart/lessons/class2/maths/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 2 maths chapter 1 pictures', () => {
  it('puts the chikoos in trays of ten as the book does', () => {
    expect(CHIKOOS.map(n => [tensOf(n), onesOf(n)])).toEqual([
      [2, 5],
      [4, 3],
      [3, 5],
      [5, 8],
    ]);
    expect(MATCH_CHIKOOS.map(tensOf)).toEqual([8, 7, 5, 2]);
  });

  it('fills the table of ten strips and units', () => {
    expect(BLOCK_TABLE.map(n => [tensOf(n), onesOf(n)])).toEqual([
      [2, 4],
      [3, 6],
      [7, 2],
      [6, 9],
      [4, 6],
    ]);
    expect(make(3, 4)).toBe(34);
    expect(make(3, 1)).toBe(31);
    expect(make(9, 3)).toBe(93);
    expect(STRIPS_70 * 10 + (10 - STRIPS_70) * 10).toBe(100);
  });

  it('compares the oranges: more tens is more; same tens, more ones is more', () => {
    expect(ORANGES.suraj > ORANGES.other).toBe(true);
    expect(ORANGES.sameTens > ORANGES.suraj).toBe(true);
    expect(tensOf(ORANGES.suraj)).toBe(4);
  });

  it('answers the "Who am I?" riddles', () => {
    expect(WHO_AM_I).toEqual({ largest: 99, largestNoRepeat: 98, smallest: 10, smallestRepeated: 11, smallestThreeTens: 30, largestTwoOnes: 92 });
  });

  it('reads the August 2023 calendar like the book', () => {
    // Tuesday is day 2.
    expect(weekdayOf(1)).toBe(2);
    expect(weekdayOf(FESTIVALS.independence)).toBe(2);
    expect(weekdayOf(FESTIVALS.onam)).toBe(2);
    expect(weekdayOf(FESTIVALS.rakhi)).toBe(3);
  });

  it('orders the boats by their distance from the finish line', () => {
    expect(raceOrder()).toEqual(['B', 'D', 'C', 'A', 'E']);
  });
});
