import { describeChapter } from '../../_support/chapterChecks';
import { firstLetter, hasLetter, MATRA } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { CHAPTER_5, I_WORD, IDEA, II_WORD, LETTER_WORDS, OFFERS, partsWith, SIGN_WORDS, SONG_ANIMALS } from '@/lineart/lessons/class1/hindi/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 1 hindi chapter 5 pictures', () => {
  it('keeps who offered what, in the story order', () => {
    // Pages 29 and 30: bear honey, rabbit carrot, big ant jaggery, elephant sugarcane, squirrel mango.
    expect(OFFERS.map(o => `${o.who}:${o.food}`)).toEqual(['भालू:शहद', 'खरगोश:गाजर', 'चींटा:गुड़', 'हाथी:गन्ना', 'गिलहरी:आम']);
    expect(IDEA).toEqual({ who: 'बिल्ली', place: 'हलवाई की दुकान' });
    expect(SONG_ANIMALS[0]).toBe('मुर्गा');
  });

  it('marks the letters where they are', () => {
    Object.entries(LETTER_WORDS).forEach(([letter, words]) => words.forEach(w => expect(hasLetter(w, letter)).toBe(true)));
    expect(firstLetter(I_WORD)).toBe('इ');
    expect(firstLetter(II_WORD)).toBe('ई');
  });

  it('finds the parts with the signs ि and ी', () => {
    expect(partsWith('मिठाई', MATRA['इ'])).toEqual([0]);
    expect(partsWith('गिलहरी', MATRA['इ'])).toEqual([0]);
    expect(partsWith('गिलहरी', MATRA['ई'])).toEqual([3]);
    expect(partsWith('बिल्ली', MATRA['ई'])).toEqual([1]);
    SIGN_WORDS.forEach(w => expect(partsWith(w, MATRA['इ']).length + partsWith(w, MATRA['ई']).length).toBeGreaterThan(0));
  });
});
