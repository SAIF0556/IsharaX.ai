import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_1, FACTS } from '@/lineart/lessons/english/ch1';

describeChapter(CHAPTER_1);

describe('English chapter 1 facts', () => {
  it('uses the numbers of the story', () => {
    expect(FACTS).toEqual({ litres: 5, years: 6 });
  });
});
