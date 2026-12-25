import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_8, findWord, FRUIT_GRID, FRUITS, IS_ARE, isAre, SALAD_STEPS } from '@/lineart/lessons/class3/english/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 3 english chapter 8 pictures', () => {
  it('hides every fruit in the word search', () => {
    expect(FRUIT_GRID.every(r => r.length === 8)).toBe(true);
    FRUITS.forEach(f => expect(findWord(FRUIT_GRID, f)).not.toBeNull());
    expect(findWord(FRUIT_GRID, 'GUAVA')?.down).toBe(true);
    expect(findWord(FRUIT_GRID, 'PEAR')?.down).toBe(true);
  });

  it('uses is for one and are for many', () => {
    expect(IS_ARE.map(r => isAre(r.count))).toEqual(['are', 'is', 'are', 'is', 'are', 'is']);
  });

  it('keeps the salad steps in order, ending with lemon', () => {
    expect(SALAD_STEPS).toHaveLength(7);
    expect(SALAD_STEPS[SALAD_STEPS.length - 1]).toContain('lemon');
  });
});
