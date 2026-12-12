import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_5, LENGTH, brokenLengthTenths } from '@/lineart/lessons/science/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the science chapter 5 pictures', () => {
  it('keeps the unit relations printed in the book', () => {
    expect(LENGTH.mPerKm).toBe(1000);
    expect(LENGTH.cmPerM).toBe(100);
    expect(LENGTH.mmPerCm).toBe(10);
  });

  it('computes the broken scale reading 10.4 cm - 1.0 cm = 9.4 cm', () => {
    expect(brokenLengthTenths(LENGTH.broken.start, LENGTH.broken.end)).toBe(94);
  });

  it('counts down the milestones 70 km then 60 km', () => {
    expect([...LENGTH.delhi]).toEqual([70, 60]);
  });
});
