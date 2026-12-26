import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { CHAIN, CHAPTER_7, countLetter, LETTER_SETS, NEW_WORDS, PAIRS, SH_WORDS } from '@/lineart/lessons/class2/english/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 2 english chapter 7 pictures', () => {
  it('chains the poem from the town down to the flowers, with on only for the basket on the bed', () => {
    expect(CHAIN.map(([outer]) => outer)).toEqual(['town', 'street', 'house', 'room', 'bed', 'basket']);
    expect(CHAIN.filter(([, joiner]) => joiner === 'on')).toEqual([['bed', 'on', 'basket']]);
  });

  it('forms each word from exactly its letters and uses it in the sentence', () => {
    LETTER_SETS.forEach(([letters, word, sentence]) => {
      expect([...letters].sort().join('')).toBe([...word].sort().join(''));
      expect(sentence).toContain(word);
      expect(hasPic(word)).toBe(true);
    });
  });

  it("keeps page 50's five word pairs", () => {
    expect(PAIRS.map(([a]) => a)).toEqual(['fan', 'wall', 'house', 'lane', 'skin']);
  });

  it('counts five e and one u in the new words', () => {
    expect(countLetter(NEW_WORDS, 'e')).toBe(5);
    expect(countLetter(NEW_WORDS, 'u')).toBe(1);
  });

  it('has a picture for every sh word', () => {
    SH_WORDS.forEach(word => {
      expect(word.startsWith('sh')).toBe(true);
      expect(hasPic(word)).toBe(true);
    });
  });
});
