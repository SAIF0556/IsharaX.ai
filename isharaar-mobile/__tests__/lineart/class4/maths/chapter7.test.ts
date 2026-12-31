import { describeChapter } from '../../_support/chapterChecks';
import {
  BASKETS,
  BILLS,
  BOOKS,
  CHAPTER_7,
  DIFFS,
  DOLLS,
  EACH_PAYS,
  KESU,
  KIDS,
  MANGOES,
  QUICK,
  RAMI,
  SUMS,
  balanceOf,
  costOf,
  pagesOf,
  triangleFor,
} from '@/lineart/lessons/class4/maths/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 4 maths chapter 7 pictures', () => {
  it('prices Sapan Dada’s baskets (pp. 96-97)', () => {
    expect(BASKETS.map(costOf)).toEqual([190, 115, 69, 68, 176, 138]);
  });

  it('finds Udaya Didi’s balances (p. 98)', () => {
    expect(BILLS.map(balanceOf)).toEqual([37, 15, 0, 65, 351, 75, 120]);
  });

  it('solves the orange puzzle (p. 99)', () => {
    expect(EACH_PAYS).toBe(42);
    expect(KIDS.map(k => k.note - EACH_PAYS)).toEqual([8, 58, 158, 458]);
  });

  it('adds and subtracts as the book does (pp. 100-104)', () => {
    expect(SUMS.map(s => s.a + s.b)).toEqual([52, 914, 54, 310]);
    expect(DIFFS.map(s => s.a - s.b)).toEqual([37, 223, 131]);
    expect(MANGOES.thisYear - MANGOES.lastYear).toBe(263);
    expect(DOLLS.made - DOLLS.sold).toBe(108);
  });

  it('answers the library questions (p. 105)', () => {
    expect(RAMI - KESU).toBe(20);
    expect(BOOKS[5].pages - 23).toBe(105);
    expect(pagesOf(0, 1, 2, 3, 4, 5) - pagesOf(0, 3) - 50).toBe(434);
  });

  it('keeps the quick ways right (p. 107)', () => {
    expect(QUICK.map(r => r.answer)).toEqual([410 - 12, 811 + 99, 945 - 19, 675 + 5, 326 + 25, 204 - 10]);
  });

  it('fills the triangle with 1 to 6 (p. 99)', () => {
    [9, 10, 12].forEach(sum => {
      const t = triangleFor(sum);
      expect(t).toBeDefined();
      const [a, b, c, ab, bc, ca] = t ?? [];
      expect([(a ?? 0) + (ab ?? 0) + (b ?? 0), (b ?? 0) + (bc ?? 0) + (c ?? 0), (c ?? 0) + (ca ?? 0) + (a ?? 0)]).toEqual([sum, sum, sum]);
      expect([...(t ?? [])].sort()).toEqual([1, 2, 3, 4, 5, 6]);
    });
  });
});
