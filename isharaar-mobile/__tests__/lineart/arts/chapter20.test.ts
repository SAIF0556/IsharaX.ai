import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_20, FEEDBACK_QUESTIONS, PARTS } from '@/lineart/lessons/arts/ch20';

describeChapter(CHAPTER_20);

describe('the facts behind the chapter 20 pictures', () => {
  it('matches the book', () => {
    expect(PARTS).toHaveLength(4);
    expect(FEEDBACK_QUESTIONS).toHaveLength(4);
  });
});
