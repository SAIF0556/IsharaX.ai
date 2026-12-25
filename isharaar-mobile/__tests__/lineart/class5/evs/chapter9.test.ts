import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_9, CHART_PERIODS, CHART_THEMES, FESTIVALS, FESTIVAL_COUNT, SEASONS, WATER_SHARE } from '@/lineart/lessons/class5/evs/ch9';

describeChapter(CHAPTER_9);

describe('Class 5 EVS chapter 9 facts', () => {
  it('names six seasons in order, starting with Vasanta and ending with Shishir', () => {
    expect(SEASONS).toHaveLength(6);
    expect(SEASONS[0].name.en).toBe('Vasanta');
    expect(SEASONS[2].en.en).toBe('Monsoon');
    expect(SEASONS[5].name.en).toBe('Shishir');
  });
  it('builds a 4 by 5 seasons chart', () => {
    expect(CHART_PERIODS).toHaveLength(4);
    expect(CHART_THEMES).toHaveLength(5);
  });
  it('matches festivals to seasons as the book does', () => {
    expect(FESTIVALS[0].season.en).toBe('Winter');
    expect(FESTIVALS[1].festival.en).toBe('Holi');
    expect(FESTIVALS[1].season.en).toContain('Spring');
  });
  it('keeps the book numbers', () => {
    expect(WATER_SHARE).toBe(0.75);
    expect(FESTIVAL_COUNT).toBe(1000);
  });
});
