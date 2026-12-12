import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_3, GROUP_STEPS } from '@/lineart/lessons/arts/ch3';

describeChapter(CHAPTER_3);

describe('arts chapter 3 facts', () => {
  it('the group portrait lesson follows the book steps', () => {
    const l = CHAPTER_3.lessons.find(x => x.id === 'arts-ch3-group-portrait');
    expect(l?.steps.map(s => s.id)).toEqual([...GROUP_STEPS]);
  });
});
