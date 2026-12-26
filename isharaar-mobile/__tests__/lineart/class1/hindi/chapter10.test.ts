import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter, hasLetter, MATRA } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { addSign, CHAPTER_10, LETTER_WORDS, MATCH_LINES, NEW_WORDS, PAIR_FIRSTS, partnerOf, PLAYS, ROTI_STEPS } from '@/lineart/lessons/class1/hindi/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 1 hindi chapter 10 pictures', () => {
  it('keeps the poem’s plays and the word partners', () => {
    expect(PLAYS).toHaveLength(7);
    expect(PAIR_FIRSTS.map(partnerOf)).toEqual(['छुप्पी', 'झूली', 'पकड़ी', 'कूदी']);
    PAIR_FIRSTS.forEach(w => expect(PLAYS.some(p => p.name.startsWith(w))).toBe(true));
    MATCH_LINES.forEach(m => expect(PLAYS.some(p => p.name === m.play)).toBe(true));
  });

  it('marks झ छ ख where they are', () => {
    Object.entries(LETTER_WORDS).forEach(([letter, words]) =>
      words.forEach(w => {
        expect(firstLetter(w)).toBe(letter);
        expect(hasLetter(w, letter)).toBe(true);
      }),
    );
  });

  it('makes the book’s new words with ु and ू', () => {
    expect(NEW_WORDS.map(n => addSign(n.from, n.vowel))).toEqual(['फूल', 'पुल', 'पूरी', 'सुराही']);
    NEW_WORDS.forEach(n => {
      const w = addSign(n.from, n.vowel);
      expect(akshars(w)).toHaveLength(akshars(n.from).length);
      expect(akshars(w)[0]?.includes(MATRA[n.vowel])).toBe(true);
    });
  });

  it('tells the roti story in six short steps', () => {
    expect(ROTI_STEPS).toHaveLength(6);
    ROTI_STEPS.forEach(s => {
      expect(s.en.length).toBeLessThanOrEqual(30);
      expect(s.hi.length).toBeLessThanOrEqual(30);
    });
  });
});
