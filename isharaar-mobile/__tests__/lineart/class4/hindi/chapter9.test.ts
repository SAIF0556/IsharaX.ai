import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_9,
  GROUPS,
  IDIOMS,
  JOINED,
  MADE_FROM,
  ONE_WORDS,
  PAV_GRAMS,
  PAV_IN_KILO,
  PAV_PRICE,
  STATE_SWEETS,
  TASTE_NOUNS,
  join,
  manyOf,
  priceOf,
} from '@/lineart/lessons/class4/hindi/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 4 hindi chapter 9 pictures', () => {
  it('makes the many forms of page 111', () => {
    expect(manyOf('मिठाई')).toBe('मिठाइयाँ');
    expect(manyOf('जलेबी')).toBe('जलेबियाँ');
    expect(manyOf('इमरती')).toBe('इमरतियाँ');
    expect(manyOf('रसगुल्ला')).toBe('रसगुल्ले');
    expect(manyOf('पेड़ा')).toBe('पेड़े');
    expect(manyOf('लड्डू')).toBe('लड्डू');
    expect(ONE_WORDS).toHaveLength(6);
  });

  it('joins two words into a sweet’s name, using every part the book lists', () => {
    expect(join(['रस', 'मलाई'])).toBe('रसमलाई');
    const parts = JOINED.flat();
    ['सोन', 'रस', 'कला', 'पेठा', 'जामुन', 'बालू', 'कतली', 'भोग'].forEach(p => expect(parts).toContain(p));
  });

  it('keeps the taste nouns, groups and idioms straight', () => {
    expect(TASTE_NOUNS.map(([, n]) => n)).toEqual(['मिठास', 'खटास', 'कड़वाहट']);
    MADE_FROM.forEach(m => expect(GROUPS as readonly string[]).toContain(m.group));
    expect(IDIOMS[0]?.idiom).toBe('मन में लड्डू फूटना');
    expect(STATE_SWEETS.slice(0, 2)).toEqual([
      { state: 'गोवा', sweet: 'बेबिंका' },
      { state: 'ओडिशा', sweet: 'छेना पोड़ा' },
    ]);
  });

  it('prices the jalebis of the poem: one पाव for 20', () => {
    expect(PAV_PRICE).toBe(20);
    expect(PAV_GRAMS * PAV_IN_KILO).toBe(1000);
    expect(priceOf(2)).toBe(40);
  });
});
