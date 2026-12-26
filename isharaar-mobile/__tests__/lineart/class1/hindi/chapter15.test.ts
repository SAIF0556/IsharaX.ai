import { describeChapter } from '../../_support/chapterChecks';
import { akshars, ending, firstLetter, hasVowel } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { AEN_WORDS, AI_START, AU_PICTURES, CHAPTER_15, E_START, FIRST_ROWS, MA_WORDS, NAME_PICTURES, O_PICTURES, OLI_WORDS } from '@/lineart/lessons/class1/hindi/ch15';

describeChapter(CHAPTER_15);

describe('the facts behind the class 1 hindi chapter 15 pictures', () => {
  it('groups the poem words by their written ending', () => {
    OLI_WORDS.forEach(w => expect(ending(w)).toBe('ली'));
    AEN_WORDS.forEach(w => expect(ending(w)).toBe('एँ'));
    expect(akshars('मनाएँ')).toEqual(['म', 'ना', 'एँ']);
  });

  it('has one odd word in each first-letter row', () => {
    FIRST_ROWS.forEach(row => {
      row.words.forEach(w => expect(firstLetter(w)).toBe(row.letter));
      expect(firstLetter(row.odd)).not.toBe(row.letter);
    });
  });

  it('starts the page 89 words with ए and ऐ', () => {
    E_START.forEach(w => expect(w.startsWith('ए')).toBe(true));
    AI_START.forEach(w => expect(w.startsWith('ऐ')).toBe(true));
  });

  it('sorts the page 90 pictures by ो and ौ', () => {
    O_PICTURES.forEach(w => {
      expect(hasVowel(w, 'ओ')).toBe(true);
      expect(hasVowel(w, 'औ')).toBe(false);
    });
    AU_PICTURES.forEach(w => {
      expect(hasVowel(w, 'औ')).toBe(true);
      expect(hasVowel(w, 'ओ')).toBe(false);
    });
    NAME_PICTURES.forEach(w => expect(hasVowel(w, 'ओ') || hasVowel(w, 'औ')).toBe(true));
    expect(akshars('हथौड़ा')).toEqual(['ह', 'थौ', 'ड़ा']);
  });

  it('starts every twister food with म', () => {
    MA_WORDS.forEach(w => expect(firstLetter(w)).toBe('म'));
  });
});
