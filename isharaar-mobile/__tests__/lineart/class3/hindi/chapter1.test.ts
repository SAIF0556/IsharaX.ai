import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter, hasLetter } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { ANIMAL_RIDDLE, CAUSATIVE, CHAPTER_1, MEANINGS, PA_WORDS, RA, RA_RHA_PAIRS, RHA, SA_WORDS, SWEET_RIDDLE, TEACHERS, lessonOf } from '@/lineart/lessons/class3/hindi/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 3 hindi chapter 1 pictures', () => {
  it('follows the poem and the book’s matching task (pages 1 and 3)', () => {
    expect(TEACHERS.map(t => t.who)).toEqual(['फूल', 'भौंरा', 'तरु', 'हवा', 'दूध-पानी', 'सूरज', 'लता', 'दीपक', 'पृथ्वी', 'जलधारा', 'धुआँ']);
    expect(lessonOf('सूरज')).toBe('जगना-जगाना');
    expect(lessonOf('फूल')).toBe('हँसना');
    expect(lessonOf('दीपक')).toBe('अँधेरा हरना');
    expect(lessonOf('तरु')).toBe('शीश झुकाना');
  });

  it('keeps the page 6 word list', () => {
    expect(Object.fromEntries(MEANINGS)).toEqual({ तरु: 'पेड़', शीश: 'सिर', पृथ्वी: 'धरती', हरना: 'दूर करना', पथ: 'रास्ता' });
  });

  it('makes the "someone else" word from the "myself" word with ाना', () => {
    CAUSATIVE.forEach(([own, other]) => {
      expect(own.endsWith('ना')).toBe(true);
      expect(other.endsWith('ाना')).toBe(true);
    });
  });

  it('sorts the poem words by first letter (page 7)', () => {
    SA_WORDS.forEach(w => expect(firstLetter(w)).toBe('स'));
    PA_WORDS.forEach(w => expect(firstLetter(w)).toBe('प'));
    expect(firstLetter('दीपक')).not.toBe('प');
    expect(hasLetter('दीपक', 'प')).toBe(true);
  });

  it('pairs a ड़ word with a ढ़ word (page 7)', () => {
    RA_RHA_PAIRS.forEach(([ra, rha]) => {
      expect(hasLetter(ra, RA)).toBe(true);
      expect(hasLetter(ra, RHA)).toBe(false);
      expect(hasLetter(rha, RHA)).toBe(true);
      expect(hasLetter(rha, RA)).toBe(false);
    });
    expect(akshars('चढ़ाई')).toEqual(['च', 'ढ़ा', 'ई']);
  });

  it('answers the riddles (page 8)', () => {
    expect(SWEET_RIDDLE.answer).toBe(`${SWEET_RIDDLE.flower} ${SWEET_RIDDLE.fruit}`);
    expect(ANIMAL_RIDDLE).toBe('चूहा');
  });
});
