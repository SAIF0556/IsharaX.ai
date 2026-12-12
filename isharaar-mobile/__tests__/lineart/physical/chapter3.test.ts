import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_3, FACTS } from '@/lineart/lessons/physical/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the physical chapter 3 pictures', () => {
  it('match the book', () => {
    expect(FACTS.court).toEqual([14, 24]);
    expect(FACTS.chain).toEqual([3, 2, 3]);
    expect(FACTS.realKho + FACTS.fakeKho).toBe(5);
    expect(FACTS.khoWays).toBe(3);
  });
});
