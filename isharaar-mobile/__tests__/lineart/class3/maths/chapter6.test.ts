import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_6,
  FLOOR_TABLE,
  GUESSES,
  ORDER_ME,
  SECRET,
  SENTENCES,
  SLIDES,
  arrangements,
  bangleTotal,
  columnOf,
  flagFor,
  floorOf,
  htoText,
  magicalChain,
  toranTotal,
} from '@/lineart/lessons/class3/maths/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 3 maths chapter 6 pictures', () => {
  it('counts the torans and bangles at the mela (p. 64-65)', () => {
    expect(toranTotal).toBe(250);
    expect(bangleTotal).toBe(280);
    expect(300 - toranTotal).toBe(50);
    expect(300 - bangleTotal).toBe(20);
  });

  it('writes numbers in more than one way (p. 67)', () => {
    expect(SENTENCES.map(s => s.n)).toEqual([235, 235, 316, 109]);
  });

  it('moves the number slider (p. 68)', () => {
    expect(SLIDES.map(s => s.from + s.by)).toEqual([286, 157, 365, 279, 310]);
  });

  it('points the flag the book’s way and finds 207 (p. 69)', () => {
    expect(GUESSES.map(flagFor)).toEqual(['right', 'left', 'right']);
    expect(flagFor(SECRET)).toBe('found');
  });

  it('runs the magical count: English ends at four, Hindi swings between two and one (p. 70)', () => {
    expect(magicalChain(235, 'en', 8)).toEqual([235, 23, 11, 6, 3, 5, 4, 4]);
    expect(magicalChain(235, 'hi', 6)).toEqual([235, 5, 2, 1, 2, 1]);
  });

  it('finds the floor and column of each house (p. 75)', () => {
    expect(FLOOR_TABLE.map(h => [floorOf(h), columnOf(h)])).toEqual([
      [1, 3],
      [6, 7],
      [10, 6],
      [15, 9],
      [19, 2],
      [23, 1],
      [24, 5],
      [32, 8],
      [37, 10],
      [39, 9],
    ]);
  });

  it('packs house 211 as 2H + 1T + 1O (p. 76)', () => {
    expect(htoText(211)).toBe('2H + 1T + 1O');
    expect(htoText(606)).toBe('6H + 0T + 6O');
  });

  it('compares and orders numbers (p. 79-81)', () => {
    expect([...ORDER_ME].sort((a, b) => a - b)).toEqual([99, 110, 207, 389, 456]);
    const made = arrangements([3, 2, 4]);
    expect(made).toHaveLength(6);
    expect(made[0]).toBe(234);
    expect(made.at(-1)).toBe(432);
  });
});
