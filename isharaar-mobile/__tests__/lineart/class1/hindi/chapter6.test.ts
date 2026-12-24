import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter, hasLetter, MATRA } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { BALL_DOTS, CHAPTER_6, EVENTS, FISH_DOTS, FRIENDS, HIDDEN_COUNT, I_WORDS, II_WORDS, LETTER_WORDS, partsWith, TREE, withoutI, withoutII } from '@/lineart/lessons/class1/hindi/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 1 hindi chapter 6 pictures', () => {
  it('keeps the story as the book tells it', () => {
    // Pages 34 to 36: an elephant and a goat; a ber tree by a pond; a baby bird falls; the elephant saves both.
    expect(FRIENDS.map(f => f.name)).toEqual(['हाथी', 'बकरी', 'चिड़िया']);
    expect(TREE).toBe('बेर');
    expect(EVENTS).toHaveLength(6);
    EVENTS.forEach(e => {
      expect(e.en.length).toBeLessThanOrEqual(30);
      expect(e.hi.length).toBeLessThanOrEqual(30);
    });
    expect(HIDDEN_COUNT).toBe(5);
  });

  it('builds the words of the sign exercise', () => {
    expect(II_WORDS.map(withoutII)).toEqual(['बकर', 'हाथ', 'चींट']);
    II_WORDS.forEach(w => expect(withoutII(w) + MATRA['ई']).toBe(w));
    expect(I_WORDS.map(withoutI)).toEqual(['ततली', 'गलहरी', 'मठाई']);
    I_WORDS.forEach(w => {
      expect(partsWith(w, MATRA['इ'])).toEqual([0]);
      expect(firstLetter(withoutI(w))).toBe(firstLetter(w));
    });
  });

  it('marks the letters where they are', () => {
    Object.entries(LETTER_WORDS).forEach(([letter, words]) =>
      words.forEach(w => {
        expect(hasLetter(w, letter)).toBe(true);
        expect(partsWith(w, letter).length).toBeGreaterThan(0);
      }),
    );
    expect(akshars('हाथी')).toHaveLength(2);
    expect(akshars('बकरी')).toHaveLength(3);
    expect(akshars('चिड़िया')).toHaveLength(3);
  });

  it('keeps the dots inside the picture and in a sensible order', () => {
    [...FISH_DOTS, ...BALL_DOTS].forEach(([x, y]) => {
      expect(x).toBeGreaterThanOrEqual(20);
      expect(x).toBeLessThanOrEqual(300);
      expect(y).toBeGreaterThanOrEqual(30);
      expect(y).toBeLessThanOrEqual(200);
    });
    expect(BALL_DOTS).toHaveLength(12);
  });
});
