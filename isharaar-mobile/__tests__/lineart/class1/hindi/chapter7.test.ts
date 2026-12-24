import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter, hasLetter } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { AL, AL_WORDS, CHAPTER_7, LETTER_WORDS, LOOK_ALIKES, MORE_AL, partsWith, STEP_WORDS } from '@/lineart/lessons/class1/hindi/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 1 hindi chapter 7 pictures', () => {
  it('counts the poem’s steps', () => {
    expect(STEP_WORDS.map(s => s.n)).toEqual([1, 2, 3]);
  });

  it('keeps the ाल family together', () => {
    [...AL_WORDS, ...MORE_AL].forEach(w => {
      expect(w.endsWith(AL)).toBe(true);
      expect(akshars(w).at(-1)).toBe('ल');
    });
    expect(new Set(AL_WORDS.map(firstLetter)).size).toBe(AL_WORDS.length);
  });

  it('marks त घ ड़ only where they are, and never in the look-alike words', () => {
    Object.entries(LETTER_WORDS).forEach(([letter, words]) =>
      words.forEach(w => {
        expect(hasLetter(w, letter)).toBe(true);
        expect(partsWith(w, letter).length).toBeGreaterThan(0);
      }),
    );
    LOOK_ALIKES.forEach(w => Object.keys(LETTER_WORDS).forEach(letter => expect(hasLetter(w, letter)).toBe(false)));
    expect(partsWith('डाल', 'ड़')).toEqual([]);
    expect(partsWith('पेड़', 'ड़')).toEqual([1]);
    expect(partsWith('घोड़ा', 'ड़')).toEqual([1]);
  });
});
