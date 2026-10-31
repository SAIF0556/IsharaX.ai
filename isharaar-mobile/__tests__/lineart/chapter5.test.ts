import { describeChapter } from './_support/chapterChecks';
import {
  commonFactors,
  containsAll,
  coprime,
  factorsOf,
  firstCommonMultiple,
  isPrime,
  leaves,
  primeFactors,
  sieve,
  splitTree,
} from '@/lineart/gen/primetime';
import { CH5, CHAPTER_5, compositeRun, pegsTouched, perfectUpTo, solvePrimePuzzle, twinPrimes } from '@/lineart/lessons/ch5';

describeChapter(CHAPTER_5);

const sorted = (ns: number[]) => [...ns].sort((a, b) => a - b);
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

describe('the numbers behind the chapter 5 pictures', () => {
  it('has the six textbook sections and a quick check in at least a third of the lessons', () => {
    expect(CHAPTER_5.sections.map(s => s.ref)).toEqual(['5.1', '5.2', '5.3', '5.4', '5.5', '5.6']);
    const withCheck = CHAPTER_5.lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(withCheck * 3).toBeGreaterThanOrEqual(CHAPTER_5.lessons.length);
  });

  it('idli-vada: 15 first, 3, 5 and both counted up to 90 (Figure 5.1: 15 and 30 up to 30)', () => {
    expect(firstCommonMultiple(CH5.idli, CH5.vada)).toBe(15);
    expect(range(1, 30).filter(n => n % 15 === 0)).toEqual([15, 30]);
    expect(range(1, 30).filter(n => n % 3 === 0 && n % 5 !== 0)).toEqual([3, 6, 9, 12, 18, 21, 24, 27]);
    expect(range(1, 30).filter(n => n % 5 === 0 && n % 3 !== 0)).toEqual([5, 10, 20, 25]);
    expect(range(1, 90).filter(n => n % 3 === 0).length).toBe(30);
    expect(range(1, 90).filter(n => n % 5 === 0).length).toBe(18);
    expect(range(1, 90).filter(n => n % 15 === 0).length).toBe(6);
    expect(10 * firstCommonMultiple(3, 5)).toBe(150);
  });

  it('jumpy: the jump sizes that reach 24, 14 and 36, 15 and 30', () => {
    expect(factorsOf(24)).toEqual([1, 2, 3, 4, 6, 8, 12, 24]);
    expect(factorsOf(14)).toEqual([1, 2, 7, 14]);
    expect(factorsOf(36)).toEqual([1, 2, 3, 4, 6, 9, 12, 18, 36]);
    expect(commonFactors(14, 36)).toEqual([1, 2]);
    expect(36 % 7).not.toBe(0);
    expect(commonFactors(15, 30)).toEqual([1, 3, 5, 15]);
  });

  it('the 31-70 table: shaded multiples of 3, circled multiples of 4, both 36, 48, 60', () => {
    const nums = range(CH5.table.from, CH5.table.to);
    expect(nums.filter(n => n % 4 === 0)).toEqual([32, 36, 40, 44, 48, 52, 56, 60, 64, 68]);
    expect(nums.filter(n => n % 12 === 0)).toEqual([36, 48, 60]);
  });

  it('28 is perfect (factors sum to 56) and 6 is the perfect number up to 10', () => {
    expect(factorsOf(28)).toEqual([1, 2, 4, 7, 14, 28]);
    expect(factorsOf(28).reduce((a, b) => a + b, 0)).toBe(56);
    expect(perfectUpTo(10)).toEqual([6]);
  });

  it('primes and composites as printed', () => {
    expect(range(1, 20).filter(isPrime)).toEqual([2, 3, 5, 7, 11, 13, 17, 19]);
    expect(range(1, 20).filter(n => factorsOf(n).length > 2)).toEqual([4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20]);
    expect(isPrime(1)).toBe(false);
    expect(factorsOf(1)).toEqual([1]);
    expect(factorsOf(12).length).toBeGreaterThan(2);
    expect(factorsOf(7)).toEqual([1, 7]);
    expect(range(21, 30).filter(isPrime)).toEqual([23, 29]);
  });

  it('the sieve circles 2, 3, 5, 7 and leaves the 25 primes up to 100', () => {
    const s = sieve(100);
    expect(s.primes.length).toBe(25);
    expect(s.primes).toEqual(range(1, 100).filter(isPrime));
    expect(s.rounds.slice(0, 4).map(r => r.p)).toEqual([2, 3, 5, 7]);
    // After 7 nothing new is crossed out: every number left is already prime.
    expect(s.rounds.slice(4).every(r => r.crossed.length === 0)).toBe(true);
    expect(s.rounds[0]?.crossed.length).toBe(49);
  });

  it('prime facts: 2 is the only even prime, twin primes, seven composites in a row, 51', () => {
    expect(range(3, 100).filter(n => n % 2 === 0 && isPrime(n))).toEqual([]);
    expect(twinPrimes(20)).toEqual([[3, 5], [5, 7], [11, 13], [17, 19]]);
    expect(twinPrimes(100).length).toBe(8);
    expect(compositeRun(7, 100)).toEqual([90, 91, 92, 93, 94, 95, 96]);
    expect(primeFactors(51)).toEqual([3, 17]);
    expect([23, 51, 37, 26].filter(isPrime)).toEqual([23, 37]);
  });

  it('co-primes: safe pairs, first common multiples and string art', () => {
    expect(coprime(12, 26)).toBe(false);
    expect(coprime(4, 9)).toBe(true);
    expect(coprime(15, 39)).toBe(false);
    expect([[4, 15], [18, 29], [20, 55]].map(([a, b]) => coprime(a ?? 0, b ?? 0))).toEqual([true, true, false]);
    expect(firstCommonMultiple(4, 9)).toBe(36);
    expect(firstCommonMultiple(4, 6)).toBe(12);
    expect(pegsTouched(12, 4)).toBe(3);
    expect(pegsTouched(13, 3)).toBe(13);
    expect(pegsTouched(10, 7)).toBe(10);
    expect(pegsTouched(14, 6)).toBe(7);
    expect(pegsTouched(8, 7)).toBe(8);
    expect(pegsTouched(15, 10)).toBe(3);
  });

  it('prime factorisations printed in the book', () => {
    expect(sorted(leaves(splitTree(56, [4, 14])))).toEqual([2, 2, 2, 7]);
    expect(leaves(splitTree(63, [9, 7]))).toEqual([3, 3, 7]);
    expect(leaves(splitTree(63, [21, 3]))).toEqual([3, 7, 3]);
    CH5.pairs36.forEach(([a, b]) => expect(sorted(leaves(splitTree(36, [a, b])))).toEqual([2, 2, 3, 3]));
    expect(primeFactors(225)).toEqual([3, 3, 5, 5]);
    expect(primeFactors(30)).toEqual([2, 3, 5]);
    expect(leaves(splitTree(72, [12, 6]))).toEqual([2, 2, 3, 2, 3]);
    expect(primeFactors(72)).toEqual([2, 2, 2, 3, 3]);
    expect(primeFactors(84)).toEqual([2, 2, 3, 7]);
    expect(primeFactors(7)).toEqual([7]);
    expect(primeFactors(1)).toEqual([]);
  });

  it('co-prime checks and divisibility through prime factors', () => {
    expect(primeFactors(80)).toEqual([2, 2, 2, 2, 5]);
    expect(primeFactors(63)).toEqual([3, 3, 7]);
    expect(primeFactors(40)).toEqual([2, 2, 2, 5]);
    expect(primeFactors(231)).toEqual([3, 7, 11]);
    expect(primeFactors(242)).toEqual([2, 11, 11]);
    expect(primeFactors(195)).toEqual([3, 5, 13]);
    expect(CH5.coprimePairs.map(([a, b]) => coprime(a, b))).toEqual([false, true, true, true]);
    expect(primeFactors(168)).toEqual([2, 2, 2, 3, 7]);
    expect(CH5.divides.map(([a, b]) => containsAll(primeFactors(a), primeFactors(b)))).toEqual([true, false, false]);
    expect(CH5.divides.map(([a, b]) => a % b === 0)).toEqual([true, false, false]);
    expect(168 / 12).toBe(14);
  });

  it('divisibility tests on the book numbers', () => {
    expect(CH5.big % 10).toBe(0);
    expect(CH5.big % 8).toBe(0);
    expect(125 % 10).not.toBe(0);
    expect(Math.floor(398 / 5) * 5).toBe(395);
    expect(682 % 2).toBe(0);
    expect(CH5.four % 4).toBe(0);
    expect([12, 22, 14, 24, 16, 26, 18, 28].filter(n => n % 4 === 0)).toEqual([12, 24, 16, 28]);
    expect(range(330, 340).filter(n => n % 4 === 0)).toEqual([332, 336, 340]);
    expect(range(1120, 1140).filter(n => n % 8 === 0)).toEqual([1120, 1128, 1136]);
  });

  it('the prime puzzle has exactly the solution printed in the book', () => {
    const all = solvePrimePuzzle(CH5.puzzle.rows, CH5.puzzle.cols);
    expect(all).toEqual([[[5, 5, 3], [2, 3, 7], [17, 2, 3]]]);
    expect(CH5.special.filter(isPrime)).toEqual([43]);
  });
});
