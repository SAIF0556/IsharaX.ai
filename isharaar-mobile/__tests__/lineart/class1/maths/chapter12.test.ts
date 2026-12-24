import { describeChapter } from '../../_support/chapterChecks';
import { cashSum, cashTotal } from '@/lineart/gen/class1/maths/pictures12';
import { CH12, CHAPTER_12 } from '@/lineart/lessons/class1/maths/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 1 maths chapter 12 pictures', () => {
  it("uses the book's prices and pays for the ball in two ways", () => {
    expect(CH12.toys.map(([, p]) => p)).toEqual([14, 15, 20, 10]);
    expect(cashTotal(CH12.ballCoins)).toBe(20);
    expect(cashTotal(CH12.ballNotes)).toBe(20);
    expect(cashTotal(CH12.riya)).toBe(10);
  });

  it('keeps the right total among the options of every adding-up step', () => {
    expect(CH12.totals.map(t => cashTotal(t.cash))).toEqual([7, 16, 19]);
    CH12.totals.forEach(t => expect(t.options).toContain(cashTotal(t.cash)));
  });

  it('makes each amount every way it shows, and puts the same money on both trays', () => {
    CH12.make.forEach(({ amount, ways }) => ways.forEach(w => expect(cashTotal(w)).toBe(amount)));
    CH12.same.forEach(([a, b]) => expect(cashTotal(a)).toBe(cashTotal(b)));
    expect(cashSum(['n10', 'c2'])).toBe('₹10 + ₹2');
  });
});
