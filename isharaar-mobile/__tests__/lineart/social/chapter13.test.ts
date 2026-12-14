import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_13, CHAIR } from '@/lineart/lessons/social/ch13';

describeChapter(CHAPTER_13);

describe('social ch13 facts', () => {
  it('matches the carpenter example on page 190', () => {
    expect(CHAIR.added).toBe(400);
    expect(CHAIR.price - CHAIR.wood).toBe(CHAIR.added);
  });
});
