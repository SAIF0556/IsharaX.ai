import { describeChapter } from '../../_support/chapterChecks';
import { akshars } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { CHAPTER_15, FLAG, GRID, GRID_WORDS, MEANINGS, RHYMES } from '@/lineart/lessons/class3/hindi/ch15';

describeChapter(CHAPTER_15);

describe('the facts behind the class 3 hindi chapter 15 pictures', () => {
  it('pairs only words that end with the same akshar', () => {
    RHYMES.forEach(([a, c]) => expect(akshars(a).slice(-1)).toEqual(akshars(c).slice(-1)));
  });

  it('finds every poem word in the grid at its cells', () => {
    GRID_WORDS.forEach(([word, cells]) => {
      expect(cells.map(([c, r]) => GRID[r]?.[c] ?? '').join('')).toBe(word);
    });
  });

  it('gives each word two different meanings', () => {
    MEANINGS.forEach(([, a, c]) => expect(a[1]).not.toBe(c[1]));
  });

  it('draws the flag with three bands and a 24-spoke wheel', () => {
    expect(FLAG.bands.map(x => x[1])).toEqual(['केसरिया', 'सफ़ेद', 'हरा']);
    expect(FLAG.spokes).toBe(24);
  });
});
