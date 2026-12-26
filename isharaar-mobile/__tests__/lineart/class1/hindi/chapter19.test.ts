import { describeChapter } from '../../_support/chapterChecks';
import { ending, hasLetter, tail } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { CHAPTER_19, GARDEN, HOUSE_LETTERS, HOUSE_WORDS, RHYMES, house } from '@/lineart/lessons/class1/hindi/ch19';

describeChapter(CHAPTER_19);

describe('the facts behind the class 1 hindi chapter 19 pictures', () => {
  it('pairs words whose written endings match', () => {
    RHYMES.forEach(([a, b]) => expect(tail(a)).toBe(tail(b)));
  });

  it('ends the garden words like the animal that eats them', () => {
    GARDEN.forEach(g => expect(ending(g.ate)).toBe(ending(g.saw)));
    expect(ending(GARDEN[0].near, 2)).toBe(ending(GARDEN[0].saw, 2));
  });

  it('puts every page 110 word in at least one letter house, and धनुष in two', () => {
    HOUSE_WORDS.forEach(w => expect(HOUSE_LETTERS.some(l => hasLetter(w, l))).toBe(true));
    expect(HOUSE_LETTERS.filter(l => house(l).includes('धनुष'))).toEqual(['ध', 'ष']);
    expect(HOUSE_LETTERS.map(l => house(l).length).reduce((a, n) => a + n, 0)).toBe(HOUSE_WORDS.length + 1);
  });
});
