import { describeChapter } from '../../_support/chapterChecks';
import { carries, regroup } from '@/lineart/gen/class4/maths/ch8to14-kit';
import {
  ASSAM,
  BLUE,
  CHAPTER_10,
  COMPARE,
  EASY,
  ELEPHANTS,
  LEOPARDS,
  LEOPARDS_2022,
  JUICE,
  VEHICLES,
  VISITORS,
  buses,
  easyAnswer,
  guava,
  october,
  orange,
  placeSums,
  reverse,
  reverseTo,
  safeNumbers,
  sign,
  slipTotal,
  smallestThreeDigit,
  stepRow,
  taxis,
  tigersMP,
  tigersUK,
  timesInChart,
  tractors,
  winningMove,
  windowSums,
} from '@/lineart/lessons/class4/maths/ch10';

describeChapter(CHAPTER_10);

describe('class 4 maths chapter 10: the book’s answers', () => {
  it('the NIM game to 10 (p. 149-150)', () => {
    expect(safeNumbers(10)).toEqual([1, 4, 7, 10]);
    expect(safeNumbers(11)).toEqual([2, 5, 8, 11]);
    expect(safeNumbers(12)).toEqual([3, 6, 9, 12]);
    expect([6, 7, 8].map(t => winningMove(t))).toEqual([1, null, 2]);
  });

  it('the addition chart and reverse-and-add (p. 150-151)', () => {
    expect(timesInChart(9)).toBe(10);
    expect(windowSums).toEqual({ rows: [21, 23], cols: [21, 23], diagonals: [22, 22] });
    expect(BLUE).toEqual([
      [7, 8, 9],
      [8, 9, 10],
      [9, 10, 11],
    ]);
    expect(27 + reverse(27)).toBe(99);
    expect(reverseTo(55)).toEqual([14, 23, 32, 41]);
    expect(reverseTo(88)).toEqual([17, 26, 35, 44, 53, 62, 71]);
    expect(smallestThreeDigit()).toBe(110);
    expect(stepRow()).toEqual([7645, 7670, 7695, 7720, 7745]);
  });

  it('how many animals (p. 152-156)', () => {
    expect(ELEPHANTS.karnataka + ELEPHANTS.kerala).toBe(9103);
    expect(placeSums([ELEPHANTS.karnataka, ELEPHANTS.kerala])).toEqual([9, 0, 9, 13]);
    expect(carries([6049, 3054])).toEqual([0, 1, 1, 0]);
    expect(LEOPARDS.gujarat + LEOPARDS.karnataka + LEOPARDS.madhyaPradesh).toBe(4303);
    expect(placeSums([1355, 1131, 1817])).toEqual([3, 12, 9, 13]);
    expect([tigersMP, tigersUK, tigersMP + tigersUK, tigersMP + tigersUK + 444]).toEqual([785, 560, 1345, 1789]);
    expect(ASSAM.elephants - ASSAM.moreThanMeghalaya).toBe(1754);
    expect(regroup(5719, 3965)).toEqual([4, 16, 11, null]);
    expect(LEOPARDS_2022.count - LEOPARDS_2022.increase).toBe(8071);
    expect(regroup(8820, 749)).toEqual([null, 7, 11, 10]);
  });

  it('let us do (p. 157-160)', () => {
    expect(VISITORS.december - VISITORS.november).toBe(2176);
    expect(october).toBe(4828);
    expect([guava, orange]).toEqual([2107, 3364]);
    expect(JUICE.passion - JUICE.orangeLessThanPassion).toBe(orange);
    expect(guava + orange - JUICE.passion).toBe(690);
    expect([buses, tractors, taxis]).toEqual([6557, 1310, 2889]);
    expect(VEHICLES.jeeps).toBe(6304);
    expect(slipTotal('raju')).toBe(2045);
    expect(slipTotal('rani')).toBe(3578);
    expect(slipTotal('roja')).toBe(1240);
  });

  it('easy ways and comparisons (p. 162)', () => {
    expect(EASY.map(easyAnswer)).toEqual([8688, 4700, 3480, 5105, 5300, 7829, 500, 1450, 4289]);
    expect(COMPARE.map(([, , l, r]) => sign(l, r))).toEqual(['>', '<', '<', '>']);
    expect([314 - 175, 845 - 395, 354 + 168, 446 + 219]).toEqual([139, 450, 522, 665]);
  });
});
