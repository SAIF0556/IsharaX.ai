import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_12, DANCES, NAVARASA } from '@/lineart/lessons/arts/ch12';

describeChapter(CHAPTER_12);

describe('chapter 12 facts', () => {
  it('has 8 classical dances and 9 rasas as the book says', () => {
    expect(DANCES).toHaveLength(8);
    expect(NAVARASA).toHaveLength(9);
  });
});
