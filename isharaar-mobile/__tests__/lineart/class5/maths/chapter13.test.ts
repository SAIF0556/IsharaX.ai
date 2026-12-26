import { describeChapter } from '../../_support/chapterChecks';
import { commonFactors, factorsOf, firstCommonMultiple, isPrime } from '@/lineart/gen/primetime';
import {
  CHAPTER_13,
  DEEKU,
  FOOD,
  FRIENDS_2,
  FRIENDS_3,
  HUNT,
  PRIMES_SHOWN,
  REACH_4,
  ROBBY,
  SORT_NUMBERS,
  STATEMENTS,
  boxMultipliers,
  commonMultiplesUpTo,
  divBin,
  jumpsKaaAkela,
  jumpsToBaloo,
} from '@/lineart/lessons/class5/maths/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 5 maths chapter 13 pictures', () => {
  it('hidden box: multipliers 1, 2, 4 (p. 164)', () => {
    expect(boxMultipliers).toEqual([1, 2, 4]);
  });

  it('factors of 15 and 12; 13 and 37 are prime (p. 164-165)', () => {
    expect(factorsOf(15)).toEqual([1, 3, 5, 15]);
    expect(factorsOf(12)).toEqual([1, 2, 3, 4, 6, 12]);
    PRIMES_SHOWN.forEach(n => expect(isPrime(n)).toBe(true));
  });

  it('common multiples: 3 and 4 first at 12; 3 and 6 at 6, 12; 4 and 6 at 12, 24 (p. 165-166)', () => {
    expect(firstCommonMultiple(3, 4)).toBe(12);
    expect(commonMultiplesUpTo(3, 6, 12)).toEqual([6, 12]);
    expect(commonMultiplesUpTo(4, 6, 24)).toEqual([12, 24]);
    expect(commonMultiplesUpTo(HUNT[0], HUNT[1], 45)).toEqual([15, 30, 45]);
  });

  it('food at 64: Robby reaches it, Deeku does not (p. 167)', () => {
    expect(FOOD % ROBBY).toBe(0);
    expect(FOOD % DEEKU).not.toBe(0);
  });

  it("Mowgli's trail (p. 168-169)", () => {
    FRIENDS_2.forEach(n => expect(n % 2).toBe(0));
    FRIENDS_3.forEach(n => expect(n % 3).toBe(0));
    expect(jumpsToBaloo).toEqual([2, 3, 6, 10, 15, 30]);
    expect(jumpsKaaAkela).toEqual([1, 7]);
  });

  it('24 and 36; 12 and 13; jumps of 4 (p. 168-169)', () => {
    expect(commonFactors(24, 36)).toEqual([1, 2, 3, 4, 6, 12]);
    expect(commonFactors(12, 13)).toEqual([1]);
    expect(REACH_4.filter(n => n % 4 === 0)).toEqual([16, 36, 48]);
  });

  it('true or false: F F T T T T (p. 169)', () => {
    expect(STATEMENTS.map(s => s.ok)).toEqual([false, false, true, true, true, true]);
  });

  it('divisibility sort (p. 170)', () => {
    const by = (b: string) => SORT_NUMBERS.filter(n => divBin(n) === b);
    expect(by('two')).toEqual([22, 38, 66, 78, 62, 84, 56]);
    expect(by('five')).toEqual([75, 45, 25, 95, 55]);
    expect(by('all')).toEqual([90, 30, 40]);
    expect(by('ten')).toEqual([]);
  });
});
