import { describeChapter } from './_support/chapterChecks';
import {
  ALL_ONES,
  CANNOT_MAKE,
  CHAPTER_3,
  COLLATZ_STARTS,
  DIGIT_SUM_14,
  DIGITS_FACTS,
  FIVE_DIGIT_PALINDROMES,
  GAME_21,
  GAME_22,
  GAME_99,
  KAPREKAR,
  KAPREKAR_3,
  MADE_3400,
  MADE_38800,
  MOST_TWOS,
  NEXT_PALINDROME,
  OPERATIONS,
  PALINDROMES,
  PALINDROMES_123,
  PATTERN_A,
  PATTERN_C,
  PRATIBHA,
  PUZZLE,
  SECTIONS_6,
  SEQUENCES,
  SEVENS,
  SUBTRACT_EXAMPLE,
  SUPERCELL_ROWS,
  SWAP_GRID,
  SWAPS,
  TABLE_1,
  ZERO_ONE_TWO,
  END_CAN_SAY_TWO,
  patternTotal,
  sequenceValues,
} from '@/lineart/lessons/ch3';
import {
  collatz,
  countWithDigits,
  digitSum,
  gridNeighbours,
  gridSupercells,
  isPalindrome,
  kaprekarSteps,
  reverseAddChain,
  rowSupercells,
  smallestWithDigitSum,
  largestWithDigitSum,
  tallerNeighbours,
} from '@/lineart/gen/numberplay';

describeChapter(CHAPTER_3);

const sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);

describe('the numbers behind the chapter 3 pictures', () => {
  it('3.1: taller neighbours', () => {
    expect(END_CAN_SAY_TWO).toBe(false);
    expect(ZERO_ONE_TWO && tallerNeighbours(ZERO_ONE_TWO)).toEqual([0, 1, 2, 1, 0]);
    expect(ALL_ONES).toBeNull();
    expect(MOST_TWOS.count).toBe(2);
  });

  it('3.2: the book coloured cells are supercells (626 > 577, 345; 198 > 109; 8632 > its four neighbours)', () => {
    expect(rowSupercells(SUPERCELL_ROWS.first).map(i => SUPERCELL_ROWS.first[i])).toEqual([79, 29, 34]);
    expect(rowSupercells(SUPERCELL_ROWS.second).map(i => SUPERCELL_ROWS.second[i])).toEqual([626, 790, 198]);
    expect(rowSupercells(SUPERCELL_ROWS.exercise).map(i => SUPERCELL_ROWS.exercise[i])).toEqual([6828, 9435, 8000]);
    expect(gridNeighbours(TABLE_1, 2, 1).sort((a, b) => a - b)).toEqual([1944, 4580, 4795, 8280]);
    const cells = gridSupercells(TABLE_1).map(([r, c]) => TABLE_1[r]?.[c]);
    expect(cells).toEqual(expect.arrayContaining([7500, 9870, 8632, 6034]));
    // The book colours four; by its own rule 5785 (bigger than 4580 and 1944) is a supercell too.
    expect(cells).toContain(5785);
    expect(gridSupercells(SWAP_GRID)).toHaveLength(1);
    expect(SWAPS).toEqual([{ r: 1, c: 1, from: 62871, to: 12876 }]);
  });

  it('3.3: the number line sequences', () => {
    expect(sequenceValues(SEQUENCES.a).filter((_, i) => SEQUENCES.a.known.includes(i))).toEqual([2010, 2020]);
    expect(sequenceValues(SEQUENCES.b).filter((_, i) => SEQUENCES.b.known.includes(i))).toEqual([9996, 9997]);
    expect(sequenceValues(SEQUENCES.c).filter((_, i) => SEQUENCES.c.known.includes(i))).toEqual([15077, 15078, 15083]);
    expect(sequenceValues(SEQUENCES.d).filter((_, i) => SEQUENCES.d.known.includes(i))).toEqual([86705, 87705]);
  });

  it('3.4: digits', () => {
    expect([1, 2, 3, 4, 5].map(countWithDigits)).toEqual([9, 90, 900, 9000, 90000]);
    DIGIT_SUM_14.forEach(n => expect(digitSum(n)).toBe(14));
    expect(smallestWithDigitSum(14)).toBe(59);
    expect(largestWithDigitSum(14, 5)).toBe(95000);
    expect(SEVENS).toEqual({ to100: 20, to1000: 300 });
  });

  it('3.5: palindromes', () => {
    PALINDROMES.forEach(n => expect(isPalindrome(n)).toBe(true));
    expect(PALINDROMES_123).toHaveLength(9);
    expect(PALINDROMES_123).toEqual(expect.arrayContaining([121, 313, 222]));
    expect(reverseAddChain(34)).toEqual([77]);
    expect(reverseAddChain(29)).toEqual([121]);
    expect(reverseAddChain(48)).toEqual([132, 363]);
    expect(reverseAddChain(76)).toEqual([143, 484]);
    expect(PUZZLE).toEqual([12421]);
  });

  it('3.6: Kaprekar', () => {
    expect(KAPREKAR.slice(0, 3)).toEqual([
      { a: 8632, b: 2368, c: 6264 },
      { a: 6642, b: 2466, c: 4176 },
      { a: 7641, b: 1467, c: 6174 },
    ]);
    expect(KAPREKAR_3[KAPREKAR_3.length - 1]?.c).toBe(495);
    expect(kaprekarSteps(5683)).toBe(7);
  });

  it('3.7: clock, calendar, largest and smallest', () => {
    expect(NEXT_PALINDROME).toEqual({ minutes: 70, time: [11, 11] });
    expect(isPalindrome('11022011')).toBe(true);
    expect(PRATIBHA).toEqual({ largest: 7432, smallest: 2347 });
    expect(PRATIBHA.largest - PRATIBHA.smallest).toBe(5085);
    expect(PRATIBHA.largest + PRATIBHA.smallest).toBe(9779);
    expect(FIVE_DIGIT_PALINDROMES.largest + FIVE_DIGIT_PALINDROMES.smallest).toBe(110000);
  });

  it('3.8: mental math and operations', () => {
    expect(sum(MADE_38800)).toBe(38800);
    expect(sum(MADE_3400)).toBe(3400);
    expect(CANNOT_MAKE).toEqual([1000]);
    expect(SUBTRACT_EXAMPLE.start + sum(SUBTRACT_EXAMPLE.moves)).toBe(39800);
    expect(sum(OPERATIONS.add)).toBe(36895);
    expect((OPERATIONS.sub[0] ?? 0) - (OPERATIONS.sub[1] ?? 0)).toBe(24405);
    expect(DIGITS_FACTS.largestFourPlusTwo).toBe(10098);
  });

  it('3.9: pattern sums', () => {
    expect(patternTotal(PATTERN_A)).toBe(980);
    expect(patternTotal(PATTERN_C)).toBe(2048);
  });

  it('3.10: the book Collatz sequences', () => {
    expect(COLLATZ_STARTS.map(collatz)).toEqual([
      [12, 6, 3, 10, 5, 16, 8, 4, 2, 1],
      [17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1],
      [21, 64, 32, 16, 8, 4, 2, 1],
      [22, 11, 34, 17, 52, 26, 13, 40, 20, 10, 5, 16, 8, 4, 2, 1],
    ]);
  });

  it('3.11 and 3.12: estimation and games', () => {
    expect(sum(SECTIONS_6)).toBe(96);
    expect(GAME_21).toEqual([1, 5, 9, 13, 17, 21]);
    expect(GAME_99[0]).toBe(3);
    expect(GAME_22[0]).toBe(2);
  });
});
