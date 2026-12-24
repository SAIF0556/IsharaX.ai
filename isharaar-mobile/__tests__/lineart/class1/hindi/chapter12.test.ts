import { describeChapter } from '../../_support/chapterChecks';
import { akshars, ending, firstLetter, hasLetter, tail } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { BOWL_GIVER, CHAPTER_12, FIND, FIRST_ROWS, JA_NAMES, LOI_GIVER, OTI_ODD, OTI_WORDS, QA, ROASTER, YA_ODD, YA_WORDS } from '@/lineart/lessons/class1/hindi/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 1 hindi chapter 12 pictures', () => {
  it('tells the story as the book does', () => {
    // "माँ ने उसे छोटी-सी लोई दे दी", "जय ने जमाल को कटोरी दी", "माँ ने जमाल की रोटी सेंक दी" (pages 70 and 71).
    expect(LOI_GIVER).toBe('माँ');
    expect(BOWL_GIVER).toBe('जय');
    expect(ROASTER).toBe('माँ');
    expect(QA.map(([, a]) => a)).toEqual(['गोल', 'कटोरी', 'लोई', 'माँ ने']);
  });

  it('picks the word with a different written ending', () => {
    OTI_WORDS.forEach(w => expect(tail(w)).toBe(tail('रोटी')));
    expect(tail(OTI_ODD)).not.toBe(tail('रोटी'));
    YA_WORDS.forEach(w => expect(ending(w)).toBe('य'));
    expect(ending(YA_ODD)).not.toBe('य');
  });

  it('has one odd word in each first-letter row', () => {
    FIRST_ROWS.forEach(row => {
      row.words.forEach(w => expect(firstLetter(w)).toBe(row.letter));
      expect(firstLetter(row.odd)).not.toBe(row.letter);
    });
    JA_NAMES.forEach(n => {
      expect(firstLetter(n)).not.toBe('ज');
      expect(hasLetter(n, 'ज')).toBe(true);
    });
  });

  it('finds the page 75 letters in the picture words', () => {
    FIND.forEach(({ word, letters }) => letters.forEach(l => expect(hasLetter(word, l)).toBe(true)));
    expect(hasLetter('पेड़', 'ड')).toBe(false);
    expect(akshars('झोपड़ी')).toEqual(['झो', 'प', 'ड़ी']);
  });
});
