import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_8, FACTS } from '@/lineart/lessons/social/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the chapter 8 pictures (book answers)', () => {
  it('keeps the book numbers', () => {
    expect(FACTS.communities).toBe(4635);
    expect(FACTS.languages).toBe(325);
    expect(FACTS.scripts).toBe(25);
    expect(FACTS.worldSharePercent).toBe(18);
  });
});
