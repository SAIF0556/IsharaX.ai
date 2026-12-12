import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_7, CUP_LEVELS, FAMILIES, cupFraction } from '@/lineart/lessons/arts/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the chapter 7 pictures', () => {
  it('has four families of instruments', () => {
    expect(FAMILIES.map(f => f.id)).toEqual(['tat', 'avanaddh', 'sushir', 'ghan']);
  });
  it('fills the jaltarang cups with 1, 3/4, 1/2 and 1/4 cup', () => {
    expect(CUP_LEVELS).toHaveLength(4);
    expect([0, 1, 2, 3].map(cupFraction)).toEqual([1, 0.75, 0.5, 0.25]);
  });
});
