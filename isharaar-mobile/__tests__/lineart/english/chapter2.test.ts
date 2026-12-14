import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_2, FACTS } from '@/lineart/lessons/english/ch2';

describeChapter(CHAPTER_2);

describe('English chapter 2 facts', () => {
  it('uses the numbers of the story', () => {
    expect(FACTS.friendsMarioKept).toBe(3);
  });
});
