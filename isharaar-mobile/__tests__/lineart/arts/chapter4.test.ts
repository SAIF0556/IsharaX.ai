import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_4, overStrip, SADAKO } from '@/lineart/lessons/arts/ch4';

describeChapter(CHAPTER_4);

describe('arts chapter 4 facts', () => {
  it("Sadako's numbers match the book", () => {
    expect(SADAKO.made).toBe(644);
    expect(SADAKO.goal).toBe(1000);
    expect(SADAKO.age).toBe(11);
  });
  it('weaving alternates over and under', () => {
    expect(overStrip(0, 0)).toBe(true);
    expect(overStrip(1, 0)).toBe(false);
    expect(overStrip(0, 1)).toBe(false);
  });
});
