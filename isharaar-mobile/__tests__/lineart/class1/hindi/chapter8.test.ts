import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter, hasLetter } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { ADVISER, cellOf, CHAPTER_8, FIND_RA, GOATS, GRID, IDIOM, MADE, PETS, partsWithRa, RA_WORDS, WILD } from '@/lineart/lessons/class1/hindi/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 1 hindi chapter 8 pictures', () => {
  it('keeps the story and the poem as the book tells them', () => {
    // Page 46: the monkey's advice; page 50: कबरी goes ahead, झबरी stays behind.
    expect(ADVISER).toBe('बंदर');
    expect(IDIOM).toBe('सिर पर पैर रखकर भागना');
    expect(GOATS).toEqual({ ahead: 'कबरी', behind: 'झबरी' });
    expect(PETS.filter(p => (WILD as readonly string[]).includes(p))).toEqual([]);
  });

  it('finds र where it is', () => {
    RA_WORDS.forEach(w => expect(firstLetter(w)).toBe('र'));
    FIND_RA.forEach(w => {
      expect(hasLetter(w, 'र')).toBe(true);
      expect(partsWithRa(w).length).toBeGreaterThan(0);
    });
    expect(partsWithRa('बकरी')).toEqual([2]);
    expect(partsWithRa('गिरगिट')).toEqual([1]);
    expect(partsWithRa('रिमझिम')).toEqual([0]);
  });

  it('makes every word from cards that are in the grid', () => {
    expect(GRID.flat()).toHaveLength(16);
    MADE.forEach(w => akshars(w).forEach(part => expect(cellOf(part)).not.toBeNull()));
    expect(cellOf('ता')).toEqual([0, 3]);
    expect(cellOf('ला')).toEqual([1, 1]);
  });
});
