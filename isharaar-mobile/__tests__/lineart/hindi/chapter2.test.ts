import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_2, FACTS } from '@/lineart/lessons/hindi/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the chapter 2 pictures', () => {
  it('match the memoir', () => {
    expect(FACTS).toEqual({ born: 1905, matchYear: 1933, goalsInMatch: 6, berlinYear: 1936, joinedAge: 16 });
  });
});
