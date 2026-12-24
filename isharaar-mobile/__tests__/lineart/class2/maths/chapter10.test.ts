import { describeChapter } from '../../_support/chapterChecks';
import {
  BASKETS,
  CHAPTER_10,
  FRIEND,
  POPPED,
  RUPAL,
  STORIES,
  SUMS,
  TICKETS,
  WAY_54,
  WAY_54_B,
  WAY_85,
  YOUR_FAIR,
  balance,
  best,
  coinsForRupee,
  cost,
  spent,
  toWin,
  total,
  won,
} from '@/lineart/lessons/class2/maths/ch10';

describeChapter(CHAPTER_10);

const sum = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0);

describe('the facts behind the class 2 maths chapter 10 pictures', () => {
  it("works out Rupal's rides, her friend's counting up and the tickets", () => {
    expect(sum(RUPAL.rides)).toBe(45);
    expect(spent(RUPAL.given, sum(RUPAL.rides))).toBe(5);
    // 8 + 20 = 28, 28 + 20 = 48, 48 + 2 = 50: she spent 42.
    expect(FRIEND.left + sum(FRIEND.spends)).toBe(FRIEND.given);
    expect(sum(FRIEND.spends)).toBe(42);
    expect(spent(FRIEND.given, FRIEND.left)).toBe(42);
    expect(spent(YOUR_FAIR.given, YOUR_FAIR.left)).toBe(37);
    expect(TICKETS.twenty.price * TICKETS.twenty.count).toBe(40);
    expect(TICKETS.ten.money / TICKETS.ten.price).toBe(3);
    expect(TICKETS.fifteen.price * TICKETS.fifteen.count).toBe(30);
  });

  it('makes a rupee from paise coins', () => {
    expect(coinsForRupee(50)).toBe(2);
    expect(coinsForRupee(25)).toBe(4);
    expect(coinsForRupee(20)).toBe(5);
  });

  it("adds up Matru's balloon prizes", () => {
    expect(POPPED.map(won)).toEqual([3, 24, 11, 30]);
    expect(won(toWin(17))).toBe(17);
    expect(toWin(17)).toEqual(['yellow', 'blue', 'red']);
    expect(won(toWin(22))).toBe(22);
    expect(won(toWin(31))).toBe(31);
    expect(won(best(3))).toBe(35);
    expect(won(best(4))).toBe(37);
  });

  it('pays amounts in different ways', () => {
    expect(total(WAY_54)).toBe(54);
    expect(total(WAY_54_B)).toBe(54);
    expect(total(WAY_85)).toBe(85);
    expect(total({ 50: 1, 20: 1, 10: 1 })).not.toBe(85);
    expect(total({ 50: 1, 20: 1, 5: 1, 2: 1 })).not.toBe(85);
  });

  it('fills the Let us Buy table and the money stories', () => {
    expect(BASKETS.map(b => cost(b.items))).toEqual([43, 40, 95]);
    expect(BASKETS.map(b => sum(b.have))).toEqual([30, 55, 40]);
    expect(BASKETS.map(balance)).toEqual([-13, 15, -55]);
    expect(SUMS.map(sum)).toEqual([50, 42, 97, 57]);
    expect(sum(STORIES.jayant)).toBe(65);
    expect(sum(STORIES.kanika)).toBe(57);
    expect(sum(STORIES.vivek)).toBe(90);
    expect(STORIES.ajay[0] - STORIES.ajay[1]).toBe(10);
  });
});
