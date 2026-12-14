import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_21, ELEMENTS, GROUP, PANCHA, SLIP_CATEGORIES } from '@/lineart/lessons/arts/ch21';

describeChapter(CHAPTER_21);

describe('the facts behind the chapter 21 pictures', () => {
  it('matches the book', () => {
    expect(PANCHA).toHaveLength(5);
    expect(SLIP_CATEGORIES).toHaveLength(5);
    expect(ELEMENTS.dance.en).toHaveLength(3);
    expect(ELEMENTS.visual.en).toContain('texture');
    expect([GROUP.min, GROUP.max]).toEqual([10, 12]);
  });
});
