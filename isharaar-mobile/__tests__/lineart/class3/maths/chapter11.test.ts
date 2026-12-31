import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_11,
  DAAL_PER_KG,
  GLASSES_PER_LITRE,
  LEAST_MILK,
  MOST_MILK,
  MUGS_PER_LITRE,
  TEA_PER_KG,
  compareMilk,
  heavyBall,
  ladlesFor,
} from '@/lineart/lessons/class3/maths/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 3 maths chapter 11 lessons', () => {
  it('finds who drank the most and the least milk, and fills the more/less blanks (p. 140-141)', () => {
    expect([MOST_MILK, LEAST_MILK]).toEqual(['Ritu', 'Nita']);
    expect([compareMilk('Nita', 'Monu'), compareMilk('Monu', 'Nita'), compareMilk('Ritu', 'Nita')]).toEqual(['less', 'more', 'more']);
  });

  it('answers the lemonade questions from the pictures (p. 142)', () => {
    expect(ladlesFor(1)).toBe(4);
    expect(ladlesFor(4)).toBe(16);
    expect(ladlesFor(2)).toBe(8);
  });

  it('makes a mug half a litre and a glass a quarter litre (p. 144)', () => {
    expect([MUGS_PER_LITRE, GLASSES_PER_LITRE]).toEqual([2, 4]);
  });

  it('makes a daal packet half a kilogram and a tea packet a quarter (p. 148)', () => {
    expect([DAAL_PER_KG, TEA_PER_KG]).toEqual([2, 4]);
  });

  it('finds the heavy ball with one weighing (p. 149)', () => {
    expect([heavyBall('left'), heavyBall('right'), heavyBall('level')]).toEqual(['A', 'B', 'C']);
  });
});
