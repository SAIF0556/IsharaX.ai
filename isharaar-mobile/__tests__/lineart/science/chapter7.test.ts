import { describeChapter } from '../_support/chapterChecks';
import { average, CHAPTER_7, FACTS, highest, leastCount, normalDay, SAMPLE, toKelvin } from '@/lineart/lessons/science/ch7';

describeChapter(CHAPTER_7);

describe('the numbers behind the science chapter 7 pictures', () => {
  it('converts Celsius to kelvin as the book does', () => {
    expect(toKelvin(FACTS.normalC)).toBeCloseTo(310.15, 2);
    expect(toKelvin(0)).toBeCloseTo(273.15, 2);
  });

  it('finds the smallest reading of a thermometer (figure 7.3 b and exercise 12)', () => {
    expect(leastCount(FACTS.leastCount.span, FACTS.leastCount.parts)).toBe(1);
    expect(leastCount(FACTS.exercise12.span, FACTS.exercise12.parts)).toBe(2);
  });

  it('reads table 7.4 (Vaishnavi) like the book', () => {
    const peak = highest(FACTS.vaishnavi);
    expect(peak).toEqual({ v: 40.0, day: 0, time: 4 });
    expect(normalDay(FACTS.vaishnavi)).toBe(2);
  });

  it('keeps the illustration average at the normal temperature', () => {
    expect(average(SAMPLE)).toBe(FACTS.normalC);
  });

  it('has the range of the laboratory thermometer of figure 7.3 (a)', () => {
    expect(FACTS.labRange).toEqual({ min: -10, max: 110 });
  });
});
