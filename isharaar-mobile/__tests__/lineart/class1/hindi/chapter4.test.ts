import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter, hasLetter, withMatra } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { AA_LETTERS, BAGS, BIG, backToFront, CHAPTER_4, fromBox, LA_WORDS, MADE, NAME, NINA, RA_WORDS, SHAPES, SMALL, STORY_WORDS } from '@/lineart/lessons/class1/hindi/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 1 hindi chapter 4 pictures', () => {
  it('keeps the story facts', () => {
    // "रमा और रानी दो बहनें हैं", "रमा ने अपना बस्ता उठाया। रानी ने भी एक झोला उठा लिया" (pages 16, 17).
    expect([BIG, SMALL]).toEqual(['रमा', 'रानी']);
    expect(BAGS).toEqual({ रमा: 'बस्ता', रानी: 'झोला' });
    expect(STORY_WORDS).toHaveLength(6);
  });

  it('puts र and ल where the lessons mark them', () => {
    RA_WORDS.forEach(w => expect(firstLetter(w)).toBe('र'));
    LA_WORDS.forEach(w => expect(hasLetter(w, 'ल')).toBe(true));
  });

  it('adds the आ sign to each letter', () => {
    expect(AA_LETTERS.map(l => withMatra(l, 'आ'))).toEqual(['का', 'पा', 'ना', 'मा', 'रा', 'ला']);
  });

  it('makes every word from the parts in the box', () => {
    expect(MADE).toContain('नाना');
    expect(MADE).toContain('काम');
    MADE.forEach(w => expect(fromBox(w)).toBe(true));
    expect(fromBox('चप्पल')).toBe(false);
  });

  it('solves the puzzles', () => {
    expect(backToFront(NAME)).toBe('रानी');
    expect(backToFront(NINA)).toBe(NINA.replace(/ /g, ''));
    expect(akshars(NINA.replace(/ /g, ''))).toHaveLength(5);
    expect(SHAPES).toEqual(['बिंदु', 'रेखा', 'गोला', 'चौरस']);
  });
});
