import { describeChapter } from '../../_support/chapterChecks';
import {
  BELLS_PRICE,
  CHANGE_GIVEN_TOTAL,
  CHAPTER_2,
  COMPARE,
  EXTRA,
  HEIGHTS,
  NOTE_GIVEN,
  OPPOSITES,
  PINEAPPLE_COST,
  RIGHT_CHANGE,
} from '@/lineart/lessons/class4/english/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 4 english chapter 2 pictures', () => {
  it('uses the story money: bells ₹10, two pineapples at ₹45, a ₹100 note, two ₹10 notes back', () => {
    expect(BELLS_PRICE).toBe(10);
    expect(PINEAPPLE_COST).toBe(90);
    expect(NOTE_GIVEN - PINEAPPLE_COST).toBe(RIGHT_CHANGE);
    expect(RIGHT_CHANGE).toBe(10);
    expect(CHANGE_GIVEN_TOTAL).toBe(20);
    expect(EXTRA).toBe(10);
  });

  it('draws Chinna, Charu and Jasmine from tall to tallest', () => {
    const hs = HEIGHTS.map(([, , h]) => h);
    expect([...hs].sort((a, b) => a - b)).toEqual(hs);
    expect(HEIGHTS.map(([n]) => n)).toEqual(['Chinna', 'Charu', 'Jasmine']);
  });

  it('keeps the book answers of the comparison blanks and the opposites', () => {
    expect(COMPARE.map(([, word, end]) => word + end)).toEqual(['taller', 'coldest', 'smaller', 'smarter', 'fastest']);
    expect(OPPOSITES.map(([, o]) => o)).toEqual(['ugly', 'punishment', 'sell', 'shouted']);
  });
});
