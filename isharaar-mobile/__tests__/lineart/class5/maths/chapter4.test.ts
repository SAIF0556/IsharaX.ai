import { describeChapter } from '../../_support/chapterChecks';
import {
  CERTS,
  CHAPTER_4,
  CONSEC_ASKS,
  CORRIDOR,
  EVEN_LIST,
  GROUPS,
  MAHESH,
  ROADS,
  SEA,
  coinWays,
  complement,
  councilSpend,
  fewestSwaps,
  highest,
  lowest,
  maryLeft,
  palsBetween,
  pikuWay,
  quickSum,
  run,
  swapped,
  torchOn,
  tripTotal,
  truckLoaded,
} from '@/lineart/lessons/class5/maths/ch4';

describeChapter(CHAPTER_4);

const sum = (xs: readonly number[]) => xs.reduce((s, x) => s + x, 0);

describe('class 5 maths chapter 4 facts', () => {
  it('making sums equal (p. 42): fewest swaps 1, 1, 2, 2', () => {
    expect(GROUPS.map(([a, b]) => [sum(a), sum(b)])).toEqual([
      [19, 21],
      [39, 47],
      [68, 76],
      [314, 330],
    ]);
    expect(GROUPS.map(([a, b]) => fewestSwaps(a, b)?.length)).toEqual([1, 1, 2, 2]);
    const [a, b] = GROUPS[1]!;
    const [na, nb] = swapped(a, b, [5, 9]);
    expect(sum(na)).toBe(sum(nb));
    const [xa, xb] = swapped(a, b, [5, 11]);
    expect(sum(xa)).not.toBe(sum(xb));
  });

  it('sums printed in the book', () => {
    expect(28 + 75).toBe(103);
    expect(65 - 18).toBe(47);
    expect(CORRIDOR.fromSrinagar + CORRIDOR.fromKanniyakumari).toBe(3717);
    expect(MAHESH.fuelToll + MAHESH.other).toBe(60780);
    expect(SEA.total - SEA.toCochin).toBe(1617);
    expect(ROADS.talonSagres - ROADS.cairoCape).toBe(4922);
    expect(tripTotal).toBe(3915);
  });

  it('consecutive sums (p. 46)', () => {
    for (const [s, c] of CONSEC_ASKS) expect(quickSum(s, c)).toBe(sum(run(s, c)));
    expect(CONSEC_ASKS.map(([s, c]) => quickSum(s, c))).toEqual([204, 102, 250, 1437]);
  });

  it('money and loads (p. 50-51)', () => {
    expect(maryLeft).toBe(10245);
    expect(councilSpend).toBe(68878);
    expect(truckLoaded).toBe(6525);
  });

  it('quick sums (p. 51-52)', () => {
    expect(pikuWay(32, 100)).toBe(68);
    for (const [n, t] of [
      [59, 100],
      [877, 1000],
      [666, 1000],
      [4103, 10000],
      [5555, 10000],
    ] as const)
      expect(pikuWay(n, t)).toBe(complement(n, t));
  });

  it('palindromes, even and odd, torch, coins (p. 53-55)', () => {
    expect(palsBetween(100, 200)).toEqual([101, 111, 121, 131, 141, 151, 161, 171, 181, 191]);
    expect(palsBetween(900, 1200)).toEqual([909, 919, 929, 939, 949, 959, 969, 979, 989, 999, 1001, 1111]);
    expect(palsBetween(25000, 27000)).toHaveLength(20);
    expect(EVEN_LIST.filter(n => n % 2 === 0)).toEqual([498, 724, 100, 846, 222]);
    expect(torchOn(23)).toBe(true);
    expect(coinWays().every(([f, t, o]) => 5 * f + 2 * t + o === 38)).toBe(true);
    expect(coinWays()).toContainEqual([5, 6, 1]);
  });

  it('tables (p. 55-56)', () => {
    expect(highest.m - lowest.m).toBe(3206);
    expect(8586 - 5642).toBe(2944);
    expect(CERTS.map(c => c.printed - c.came)).toEqual([121, -222, 889]);
  });
});
