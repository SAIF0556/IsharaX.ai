import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_14, FACTS, THEMES } from '@/lineart/lessons/arts/ch14';

describeChapter(CHAPTER_14);

describe('chapter 14 facts', () => {
  it('matches the book', () => {
    expect(THEMES).toHaveLength(5);
    expect(FACTS.activities).toBe(6);
  });
});
