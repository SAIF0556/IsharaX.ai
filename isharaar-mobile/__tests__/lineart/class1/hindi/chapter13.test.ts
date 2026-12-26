import { describeChapter } from '../../_support/chapterChecks';
import { akshars, hasVowel, tail } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { AAT_WORDS, AI_WORDS, BOTH_WORD, cellOf, CHAPTER_13, CHILDREN, E_WORDS, ELA_WORDS, HAND_HOLDER, MADE, POEM_ORDER, TOY_COUNT } from '@/lineart/lessons/class1/hindi/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 1 hindi chapter 13 pictures', () => {
  it('follows the poem', () => {
    // Verses: the chaat cart, the swing man, four toys from the toy seller, then the whole fair (pages 80 and 81).
    expect(POEM_ORDER).toEqual(['चाट', 'झूले', 'खिलौने', 'हाट']);
    expect(TOY_COUNT).toBe(4);
    expect(CHILDREN).toContain(HAND_HOLDER);
  });

  it('groups words by their written ending', () => {
    ELA_WORDS.forEach(w => expect(tail(w)).toBe('ेला'));
    AAT_WORDS.forEach(w => expect(tail(w)).toBe('ाट'));
    expect(tail('थैला')).not.toBe(tail('मेला'));
  });

  it('sorts the page 83 words by matra', () => {
    E_WORDS.forEach(w => {
      expect(hasVowel(w, 'ए')).toBe(true);
      expect(hasVowel(w, 'ऐ')).toBe(false);
    });
    AI_WORDS.forEach(w => {
      expect(hasVowel(w, 'ऐ')).toBe(true);
      expect(hasVowel(w, 'ए')).toBe(false);
    });
    expect(hasVowel(BOTH_WORD, 'ए') && hasVowel(BOTH_WORD, 'ऐ')).toBe(true);
  });

  it('makes each word from two blocks of the grid', () => {
    MADE.forEach(parts => {
      parts.forEach(p => expect(() => cellOf(p)).not.toThrow());
      expect(akshars(parts.join(''))).toEqual([...parts]);
    });
    expect(() => cellOf('क')).toThrow();
  });
});
