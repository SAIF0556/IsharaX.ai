import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_3,
  ESTIMATES,
  LESS_MORE,
  MAKE_100,
  ORANGES,
  PETALS,
  SNAKES,
  START_96,
  STONES,
  boardCell,
  dieToReach,
  fromActions,
  hto,
  nearest,
  numberNameBi,
  partner,
  potSays,
} from '@/lineart/lessons/class3/maths/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 3 maths chapter 3 pictures', () => {
  it('lays the board out row by row, 100 at the top left (p. 17)', () => {
    expect(boardCell(1)[0]).toBeLessThan(boardCell(10)[0]);
    expect(boardCell(11)[0]).toBe(boardCell(10)[0]);
    expect(boardCell(100)[0]).toBe(boardCell(1)[0]);
    expect(SNAKES[0]).toEqual({ head: 25, tail: 2 });
    expect(dieToReach(START_96, SNAKES[1]?.head ?? 0)).toBe(3);
  });

  it('answers the talking pot (p. 18)', () => {
    expect([42, 39, 63, 89, 99].map(potSays)).toEqual([43, 40, 64, 90, 100]);
  });

  it('makes 100 in pairs (pp. 19-20)', () => {
    [...MAKE_100, ...PETALS].forEach(([a, b]) => expect(a + b).toBe(100));
    expect(partner(65)).toBe(35);
    expect(partner(45)).toBe(55);
  });

  it('reads hundreds, tens and ones and names (pp. 21-24)', () => {
    expect(hto(123)).toEqual({ h: 1, t: 2, o: 3 });
    expect(hto(104)).toEqual({ h: 1, t: 0, o: 4 });
    expect(numberNameBi(101)).toEqual({ en: 'one hundred and one', hi: 'एक सौ एक' });
    expect(numberNameBi(153)).toEqual({ en: 'one hundred and fifty-three', hi: 'एक सौ तिरपन' });
    expect(fromActions(1, 2, 3)).toBe(123);
    expect(fromActions(1, 4, 2)).toBe(142);
  });

  it('orders the stones and counts on (pp. 25-27)', () => {
    expect([...STONES].sort((a, b) => a - b)).toEqual([...STONES]);
    expect(LESS_MORE.map(n => [n - 1, n + 1])).toEqual([
      [159, 161],
      [128, 130],
      [186, 188],
      [133, 135],
      [157, 159],
    ]);
    expect(nearest(ORANGES, ESTIMATES)).toBe(20);
  });
});
