import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_11, FACTS } from '@/lineart/lessons/arts/ch11';

describeChapter(CHAPTER_11);

describe('chapter 11 facts', () => {
  it('matches the book', () => {
    expect(FACTS.tagoreNobelYear).toBe(1913);
  });
});
