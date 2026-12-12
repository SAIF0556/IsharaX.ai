import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_22, LEVELS, METHODS, POINTS_PER_CRITERION } from '@/lineart/lessons/arts/ch22';

describeChapter(CHAPTER_22);

describe('the facts behind the chapter 22 pictures', () => {
  it('matches the book', () => {
    expect(LEVELS.map(l => l.n)).toEqual([1, 2, 3, 4, 5]);
    expect(LEVELS.map(l => l.gradeEn).join('')).toBe('EDCBA');
    expect(LEVELS[4].hi).toBe('उत्कृष्ट');
    expect(METHODS).toHaveLength(4);
    expect(POINTS_PER_CRITERION).toBe(5);
  });
});
