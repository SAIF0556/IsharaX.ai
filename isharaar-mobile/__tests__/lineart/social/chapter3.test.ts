import { describeChapter } from '../_support/chapterChecks';
import {
  CHAPTER_3,
  CLIMBERS,
  GANGA_PLAIN,
  LANDFORMS,
  PEAKS,
  PLAIN_MAX_M,
  TIBET,
  TINAI,
  highestPeak,
  yearsBetweenClimbs,
} from '@/lineart/lessons/social/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the chapter 3 pictures', () => {
  it('keeps the three landforms and the book numbers', () => {
    expect(LANDFORMS).toEqual(['mountain', 'plateau', 'plain']);
    expect(PLAIN_MAX_M).toBe(300);
    expect(TIBET).toEqual({ avgM: 4500, lengthKm: 2500 });
    expect(GANGA_PLAIN).toEqual({ crore: 40, shareOf: 4 });
  });

  it('puts Everest first at 8848 m and Anamudi last', () => {
    expect(highestPeak.key).toBe('everest');
    expect(highestPeak.m).toBe(8848);
    const heights = PEAKS.map(p => p.m);
    expect([...heights].sort((a, b) => b - a)).toEqual(heights);
    expect(PEAKS[5].key).toBe('anamudi');
  });

  it('keeps the climbers and the five tinai', () => {
    expect(CLIMBERS.bachendri).toBe(1984);
    expect(yearsBetweenClimbs).toBe(29);
    expect(TINAI).toHaveLength(5);
    expect(TINAI[2].work.en).toBe('Farming');
  });
});
