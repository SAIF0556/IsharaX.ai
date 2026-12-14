import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_13, FACTS, MATRAS } from '@/lineart/lessons/arts/ch13';

describeChapter(CHAPTER_13);

describe('chapter 13 facts', () => {
  it('matches the book', () => {
    expect(FACTS.sattraActions).toBe(64);
    expect(MATRAS.map(([a, b]) => a + b)).toEqual([4, 5, 6, 6, 7]);
  });
});
