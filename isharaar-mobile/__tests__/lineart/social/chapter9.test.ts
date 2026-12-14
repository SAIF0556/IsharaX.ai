import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_9, FACTS } from '@/lineart/lessons/social/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the chapter 9 pictures (book answers)', () => {
  it('keeps the book numbers', () => {
    expect(FACTS.kamalChildren).toBe(150);
    expect(FACTS.halmaYear).toBe(2019);
    expect(FACTS.floodYear).toBe(2015);
    expect(FACTS.shaliniNamed).toHaveLength(8);
  });
});
