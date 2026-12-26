import { describeChapter } from '../../_support/chapterChecks';
import {
  ADD_STORIES,
  BEADS_AHEAD,
  BLOCKS,
  BLOCKS_SUB,
  CHAPTER_6,
  DALJEET,
  DIYAS,
  FRIENDS,
  GIFT,
  JYOTI,
  LINE_ADD,
  LINE_SUB,
  SKIPS,
  addColumns,
  factFamily,
  subColumns,
  tensThenOnes,
  total,
  work,
} from '@/lineart/lessons/class2/maths/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 2 maths chapter 6 pictures', () => {
  it("counts each friend's garlands and flowers as the book's table does", () => {
    expect(Object.fromEntries(Object.entries(FRIENDS).map(([k, f]) => [k, total(f)]))).toEqual({ Rohan: 12, Simran: 37, Akash: 48, Suwali: 53, Javed: 43, Zoha: 20 });
    expect(work(total(FRIENDS.Rohan), '+', total(FRIENDS.Suwali))).toBe(65);
    expect(work(total(FRIENDS.Zoha), '+', total(FRIENDS.Javed))).toBe(63);
    expect(work(total(FRIENDS.Zoha), '+', total(FRIENDS.Akash))).toBe(68);
    expect(work(total(FRIENDS.Rohan), '+', total(FRIENDS.Simran))).toBe(49);
  });

  it('adds on the ginladi and the number line, tens first', () => {
    expect(BEADS_AHEAD.start + BEADS_AHEAD.ahead).toBe(37);
    expect(tensThenOnes(57, 34)).toEqual([57, 67, 77, 87, 91]);
    expect(tensThenOnes(24, 43)).toEqual([24, 34, 44, 54, 64, 67]);
    expect(tensThenOnes(...LINE_ADD.first)).toEqual([23, 33, 37]);
    expect(LINE_ADD.missing.end - LINE_ADD.missing.start).toBe(16);
    expect([work(24, '+', 16), work(11, '+', 22), work(18, '+', 13)]).toEqual([40, 33, 31]);
  });

  it('carries a full ten of ones over to the tens', () => {
    expect(addColumns(BLOCKS.Mahi, BLOCKS.Isha)).toEqual({ ones: 1, carry: 1, tens: 6, sum: 61 });
    expect(addColumns(...BLOCKS.carry)).toEqual({ ones: 3, carry: 1, tens: 8, sum: 83 });
    expect(work(ADD_STORIES.Rahim[0], '+', ADD_STORIES.Rahim[1])).toBe(101);
    expect(work(ADD_STORIES.Simarpreet[0], '+', ADD_STORIES.Simarpreet[1])).toBe(48);
    expect(work(ADD_STORIES.fair.Sarika, '+', ADD_STORIES.fair.Manish)).toBe(91);
    expect([work(34, '+', 57), work(36, '+', 47)]).toEqual([91, 83]);
  });

  it('takes away diyas, on the number line and with blocks', () => {
    expect(work(DIYAS.made, '−', DIYAS.sold)).toBe(40);
    expect(work(DIYAS.morning, '−', DIYAS.soldByEvening)).toBe(20);
    expect(tensThenOnes(LINE_SUB.first[0], -LINE_SUB.first[1])).toEqual([19, 9, 4]);
    expect(work(LINE_SUB.check[0], '−', LINE_SUB.check[1])).toBe(11);
    expect([work(LINE_SUB.all, '−', LINE_SUB.all), work(LINE_SUB.none, '−', 0)]).toEqual([0, 14]);
    expect([work(BLOCKS_SUB.give[0], '−', BLOCKS_SUB.give[1]), work(BLOCKS_SUB.check[0], '−', BLOCKS_SUB.check[1])]).toEqual([33, 13]);
    expect([work(18, '−', 9), work(12, '−', 8), work(30, '−', 18), work(23, '−', 14), work(26, '−', 17)]).toEqual([9, 4, 12, 9, 9]);
  });

  it('opens a garland when the ones are too few (Jyoti)', () => {
    expect(subColumns(JYOTI.has, JYOTI.gives)).toEqual({ opened: true, topTens: 3, topOnes: 16, tens: 2, ones: 8, diff: 28 });
    expect(work(28, '−', 5)).toBe(23);
    expect(subColumns(...JYOTI.then)).toMatchObject({ opened: true, topTens: 4, topOnes: 14, diff: 26 });
    expect(work(73, '−', 47)).toBe(26);
  });

  it('finds the skips still needed, the fact family, the gift money and Daljeet’s slips', () => {
    expect([SKIPS.goal - SKIPS.Aman, SKIPS.goal - SKIPS.Avni]).toEqual([6, 8]);
    expect(factFamily(20, 30)).toEqual([
      [20, '+', 30, 50],
      [30, '+', 20, 50],
      [50, '−', 30, 20],
      [50, '−', 20, 30],
    ]);
    const spent = work(GIFT.wrapper, '+', GIFT.ribbons);
    expect([spent, work(GIFT.purse, '−', spent)]).toEqual([61, 17]);
    expect(DALJEET.map(q => work(q.a, q.op, q.b))).toEqual([61, 95, 18, 13]);
    expect(DALJEET.every(q => work(q.a, q.op, q.b) !== q.wrote)).toBe(true);
  });
});
