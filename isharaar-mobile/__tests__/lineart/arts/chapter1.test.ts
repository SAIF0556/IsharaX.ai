import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_1, FLIP_PAGES } from '@/lineart/lessons/arts/ch1';

describeChapter(CHAPTER_1);

describe('arts chapter 1 facts', () => {
  it('uses the book flip-book of 8 parts', () => {
    expect(FLIP_PAGES).toBe(8);
  });
});
