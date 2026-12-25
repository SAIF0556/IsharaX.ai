import { describeChapter } from '../../_support/chapterChecks';
import { PURSES } from '@/chapterGames/class4/maths/ch3';
import {
  CHAPTER_3,
  CHECK_NUMBERS,
  CUPS,
  MONEY_A,
  MONEY_B,
  SHIRLEY,
  SHIV,
  SHOW_36,
  TIMES2,
  coconutCount,
  cupTotal,
  evenedOut,
  evensUpTo,
  isEven,
  laddooTotal,
  madeNumbers,
  moneyTotal,
  oddsUpTo,
  pedaTotal,
  treeCount,
} from '@/lineart/lessons/class4/maths/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 4 maths chapter 3 pictures', () => {
  it('counts the coconut trees and coconuts of p. 34', () => {
    expect(treeCount).toBe(81);
    expect(coconutCount).toBe(405);
  });

  it('counts the cups and sweets of p. 34 (numbers from the book’s pictures)', () => {
    expect(CUPS).toEqual([11, 10, 9, 9, 10, 11]);
    expect(cupTotal).toBe(60);
    expect(evenedOut).toBe(10);
    expect(laddooTotal).toBe(36);
    expect(pedaTotal).toBe(39);
  });

  it('adds up the money patterns of p. 35', () => {
    expect(moneyTotal(MONEY_A)).toBe(80);
    expect(moneyTotal(MONEY_B)).toBe(104);
    expect(SHOW_36.reduce((a, b) => a + b, 0)).toBe(36);
    expect(PURSES.map(moneyTotal)).toEqual([80, 30, 32, 18, 50]);
  });

  it('keeps Shiv’s numbers even and Shirley’s odd (p. 35)', () => {
    expect(SHIV.every(isEven)).toBe(true);
    expect(SHIRLEY.some(isEven)).toBe(false);
  });

  it('answers the odd and even questions of pp. 36-38', () => {
    expect(CHECK_NUMBERS.filter(n => !isEven(n))).toEqual([415, 67, 99]);
    expect(madeNumbers).toEqual([16, 61]);
    expect(TIMES2.every(isEven)).toBe(true);
    expect([evensUpTo(100), oddsUpTo(100)]).toEqual([50, 50]);
  });
});
