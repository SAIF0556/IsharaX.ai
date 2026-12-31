import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_9,
  CRANES,
  DETECTIVE,
  LINE_A,
  LINE_B,
  MY_DIGITS,
  NEIGHBOUR_NUMBERS,
  SKIPS,
  WEBS,
  WORD_NUMBERS,
  canMakeWithSlips,
  detectiveFits,
  expanded,
  isRun,
  isSameBothWays,
  isTriplet,
  marksAround,
  neighbours,
  numbersFrom,
  skipRow,
  slipsFor,
  solve,
  struckBy,
  wordNumber,
} from '@/lineart/lessons/class3/maths/ch9';
import { placeValues } from '@/lineart/gen/class3/maths/ch8to14-kit';

describeChapter(CHAPTER_9);

describe('the facts behind the class 3 maths chapter 9 lessons', () => {
  it('reads 963 and the driver tiles as the book does (p. 117-118)', () => {
    expect(placeValues(963)).toEqual({ h: 9, t: 6, o: 3 });
    expect(placeValues(632)).toEqual({ h: 6, t: 3, o: 2 });
    expect(expanded(504)).toBe('500 + 4');
    expect(expanded(700)).toBe('700');
  });

  it('keeps every number on its line and between the right marks (p. 118)', () => {
    [LINE_A, LINE_B].forEach(l => l.numbers.forEach(v => expect(v > l.min && v < l.max).toBe(true)));
    expect(marksAround(530, LINE_A.min)).toEqual([520, 540]);
    expect(marksAround(810, LINE_B.min)).toEqual([795, 815]);
  });

  it('finds the neighbouring hundreds, fifties and tens of the table (p. 119)', () => {
    expect([neighbours(468, 100), neighbours(468, 50), neighbours(468, 10)]).toEqual([
      [400, 500],
      [450, 500],
      [460, 470],
    ]);
    expect(NEIGHBOUR_NUMBERS.map(n => neighbours(n, 50))).toEqual([
      [450, 500],
      [150, 200],
      [300, 350],
      [650, 700],
      [700, 750],
      [850, 900],
    ]);
  });

  it('gives the crane steps to the worm and the fish (p. 119)', () => {
    expect(CRANES.map(c => [c.at - c.worm, c.fish - c.at])).toEqual([
      [17, 33],
      [22, 28],
    ]);
  });

  it('strikes out the Tambola numbers each clue names (p. 120)', () => {
    expect(struckBy(0)).toEqual([597]);
    expect(struckBy(1)).toEqual([574, 614]);
    expect(struckBy(2)).toEqual([599, 597, 600, 602]);
    expect(struckBy(3)).toEqual([616, 614]);
    expect(struckBy(4)).toEqual([]);
    expect(struckBy(5)).toEqual([]);
  });

  it('makes 368 four ways and the number sentences right (p. 120, 122)', () => {
    expect([300 + 60 + 8, 300 + 68, 400 - 32]).toEqual([368, 368, 368]);
    WEBS.forEach(w => w.sentences.forEach(s => expect(solve(s)).toBe(w.centre)));
  });

  it('fills the Skip and Solve boxes (p. 121)', () => {
    expect(SKIPS.map(skipRow)).toEqual([
      [450, 550, 650, 750, 850, 950],
      [880, 905, 930, 955, 980],
      [830, 860, 890, 920, 950, 980],
      [845, 860, 875, 890, 905, 920],
    ]);
  });

  it('solves the number detective clues (p. 123-124)', () => {
    expect(DETECTIVE.map(c => c.answer)).toEqual([100, 367, 400, 150, 425]);
    DETECTIVE.forEach((c, i) => expect(detectiveFits[i]?.(c.answer)).toBe(true));
    expect([789, 345, 123, 876, 321].every(isRun)).toBe(true);
    expect([353, 868].every(isSameBothWays)).toBe(true);
    expect([111, 222, 333].every(isTriplet)).toBe(true);
  });

  it('makes numbers with 6 slips (p. 125)', () => {
    expect(slipsFor(420)).toEqual([100, 100, 100, 100, 10, 10]);
    expect([600, 420, 231, 123, 6].every(canMakeWithSlips)).toBe(true);
    expect(canMakeWithSlips(500)).toBe(false);
  });

  it('lists the numbers made of 3 and 8 (p. 126)', () => {
    expect(numbersFrom(MY_DIGITS, 2)).toEqual([33, 38, 83, 88]);
    expect(numbersFrom(MY_DIGITS, 3)).toEqual([333, 338, 383, 388, 833, 838, 883, 888]);
  });

  it('reads the word numbers (p. 126-127)', () => {
    expect(WORD_NUMBERS.map(wordNumber)).toEqual([12, 14, 71, 53, 42, 56]);
  });
});
