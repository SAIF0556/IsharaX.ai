import { describeChapter } from '../../_support/chapterChecks';
import { firstLetter, hasLetter } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { CHAPTER_18, FIRST_WORDS, INSIDE_WORDS, LETTERS, LOVES, YVS } from '@/lineart/lessons/class1/hindi/ch18';

describeChapter(CHAPTER_18);

describe('the facts behind the class 1 hindi chapter 18 pictures', () => {
  it('lists what the child loves in the order of the piece', () => {
    expect(LOVES[0]).toEqual(['हवा', 'सूरज', 'बारिश']);
    expect(LOVES[5]).toEqual(['माँ', 'बापू', 'भाई', 'बहन']);
  });

  it('starts every page 100 word with ख, फ or ध', () => {
    FIRST_WORDS.forEach(w => expect(LETTERS as readonly string[]).toContain(firstLetter(w)));
    INSIDE_WORDS.forEach(({ word, letter }) => {
      expect(hasLetter(word, letter)).toBe(true);
      expect(firstLetter(word)).not.toBe(letter);
    });
  });

  it('shows each page 102 letter in its word', () => {
    YVS.forEach(({ word, letter }) => expect(hasLetter(word, letter)).toBe(true));
  });
});
