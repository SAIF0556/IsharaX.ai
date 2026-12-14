import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_5, SEAL_STEPS } from '@/lineart/lessons/arts/ch5';

describeChapter(CHAPTER_5);

describe('arts chapter 5 facts', () => {
  it('making a seal has four steps', () => {
    expect(SEAL_STEPS).toBe(4);
  });
});
