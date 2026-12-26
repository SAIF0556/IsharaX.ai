import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter, nth, reverseAkshars } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { CHAPTER_1, COUNTING, DA_INSIDE, DA_WORDS, DIWAKAR_AGE, FAMILY, MA_WORDS, MAZE_PATH, MAZE_ROUTE, NA_WORDS, PAIRS, turnsOf } from '@/lineart/lessons/class1/hindi/ch1';

describeChapter(CHAPTER_1);

describe('the akshar helpers', () => {
  it('splits words into the blocks a child sees', () => {
    expect(akshars('दादा')).toEqual(['दा', 'दा']);
    expect(akshars('दनादन')).toEqual(['द', 'ना', 'द', 'न']);
    expect(akshars('अप्पू')).toEqual(['अ', 'प्पू']);
    expect(akshars('चाँद')).toEqual(['चाँ', 'द']);
    expect(akshars('स्कूल')).toEqual(['स्कू', 'ल']);
    expect(akshars('पेड़')).toEqual(['पे', 'ड़']);
  });

  it('finds the first letter and reads words back to front', () => {
    expect(firstLetter('दिवाकर')).toBe('द');
    expect(firstLetter('ड़ाल')).toBe('ड़');
    expect(reverseAkshars('नीरा')).toBe('रानी');
  });
});

describe('the facts behind the class 1 hindi chapter 1 pictures', () => {
  it('has the family of the story', () => {
    // "मीना के परिवार में सात लोग हैं" and "दिवाकर तीन साल का है" (page 2).
    expect(FAMILY).toHaveLength(7);
    expect(DIWAKAR_AGE).toBe(3);
    expect(COUNTING).toEqual(['एक', 'दो', 'तीन', 'चार']);
  });

  it('sorts the words by their letters as the lessons say', () => {
    DA_WORDS.forEach(w => expect(firstLetter(w)).toBe('द'));
    MA_WORDS.forEach(w => expect(firstLetter(w)).toBe('म'));
    NA_WORDS.forEach(w => expect(firstLetter(w)).toBe('न'));
    DA_INSIDE.forEach(w => {
      expect(firstLetter(w)).not.toBe('द');
      expect(w).toContain('द');
    });
    PAIRS.forEach(([he, she]) => {
      expect(he.endsWith('ा')).toBe(true);
      expect(she.endsWith('ी')).toBe(true);
      expect(akshars(he)[0]).toBe(akshars(she)[0]);
    });
  });

  it('has a maze path that moves one cell at a time', () => {
    MAZE_PATH.slice(1).forEach(([c, r], i) => {
      const [pc, pr] = nth(MAZE_PATH, i);
      expect(Math.abs(c - pc) + Math.abs(r - pr)).toBe(1);
    });
    expect(turnsOf(MAZE_ROUTE)).toBe(6);
  });
});
