import { describeChapter } from '../../_support/chapterChecks';
import { akshars, BINDI, firstLetter, VOWELS } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { BINDI_WORDS, CHAPTER_1, DA_WORDS, FAMILIES, GRID, MADE, MADE_WORDS, NA_WORDS, nextVowel, PLAY_MINUTES, STORY, WITH_BINDI } from '@/lineart/lessons/class2/hindi/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 2 hindi chapter 1 pictures', () => {
  it('keeps the story’s facts', () => {
    // Pages 2 and 3: home at two, play at five, six o'clock "in ten minutes", slippers, the playground.
    expect(STORY).toEqual({ homeAt: 2, playAt: 5, playEndsAt: 6, feelsLike: 10, brings: 'चप्पलें', goTo: 'खेल का मैदान' });
    expect(PLAY_MINUTES).toBe(60);
    expect(FAMILIES).toHaveLength(3);
  });

  it('sorts the न and द words by their first letter', () => {
    NA_WORDS.forEach(w => expect(firstLetter(w)).toBe('न'));
    DA_WORDS.forEach(w => expect(firstLetter(w)).toBe('द'));
  });

  it('makes every word from the letters and signs of the page 5 grid', () => {
    const tiles = new Set(GRID.flat());
    MADE.forEach(parts => parts.forEach(p => expect(tiles.has(p)).toBe(true)));
    expect(MADE_WORDS).toEqual(['ताला', 'चाबी', 'घर', 'बस', 'पान']);
  });

  it('has the eleven vowels of the train in order', () => {
    expect(VOWELS).toHaveLength(11);
    expect(nextVowel('इ')).toBe('ई');
    expect(nextVowel('ए')).toBe('ऐ');
  });

  it('puts each bindi on the right akshar (page 6)', () => {
    expect(WITH_BINDI).toEqual(['शंख', 'पतंग', 'बंदर', 'मंदिर', 'अंगूर']);
    BINDI_WORDS.forEach((w, i) => expect(akshars(WITH_BINDI[i] ?? '')[w.at]).toContain(BINDI));
  });
});
