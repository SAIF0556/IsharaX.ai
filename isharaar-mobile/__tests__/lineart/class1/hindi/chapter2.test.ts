import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { A_PICTURES, APPU_WORDS, CHAPTER_2, COUNT_WORDS, FISH, GHA_WORDS, KHADI, NOT_A_PICTURES, SWAPS, TWICE, withParts } from '@/lineart/lessons/class1/hindi/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 1 hindi chapter 2 pictures', () => {
  it('keeps the poem facts', () => {
    // "दोनों ही पहना करते हैं, बिल्कुल भूरी खादी" (page 8).
    expect(KHADI).toEqual({ cloth: 'खादी', colour: 'भूरी' });
  });

  it('swaps only the first letter for नाना and नानी', () => {
    SWAPS.forEach(([from, to]) => {
      expect(firstLetter(from)).toBe('द');
      expect(firstLetter(to)).toBe('न');
      expect(to).toBe(from.replace(/द/g, 'न'));
    });
  });

  it('has words with the same part two times', () => {
    TWICE.forEach(w => {
      const [a, b] = akshars(w);
      expect(akshars(w)).toHaveLength(2);
      expect(a).toBe(b);
    });
  });

  it('starts the quick-say words with अ and घ', () => {
    APPU_WORDS.forEach(w => expect(firstLetter(w)).toBe('अ'));
    GHA_WORDS.forEach(w => expect(firstLetter(w)).toBe('घ'));
  });

  it('counts the parts of the word-game words', () => {
    expect(COUNT_WORDS).toHaveLength(10);
    expect(withParts(2)).toEqual(['दादा', 'दादी', 'नानी', 'नाना', 'मामा', 'मामी']);
    expect(withParts(3)).toEqual(['अपना', 'अनार', 'नमन']);
    expect(withParts(4)).toEqual(['दनादन']);
  });

  it('has four fish and the अ pictures of the book', () => {
    expect(FISH).toBe(4);
    A_PICTURES.forEach(w => expect(firstLetter(w)).toBe('अ'));
    NOT_A_PICTURES.forEach(w => expect(firstLetter(w)).not.toBe('अ'));
  });
});
