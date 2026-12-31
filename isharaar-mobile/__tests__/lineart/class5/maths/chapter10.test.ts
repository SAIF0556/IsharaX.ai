import { describeChapter } from '../../_support/chapterChecks';
import {
  BOOK_LETTERS,
  CHAPTER_10,
  DESIGNS,
  EIGHT,
  FIRKI,
  PRINT_A,
  PRINT_B,
  SQ_TRI,
  TURN_LETTERS,
  TWO_BY_TWO,
  cellsFigure,
  digitInfo,
  letterFig,
  lineKinds,
  numberRows,
  smallestTurn,
} from '@/lineart/lessons/class5/maths/ch10';
import { anglesOfSymmetry, symmetryAxes } from '@/lineart/gen/symmetry';

describeChapter(CHAPTER_10);

describe('the facts behind the class 5 maths chapter 10 pictures', () => {
  it('E N X T K V O: horizontal E K X O, vertical X T V O, both X O, none N (p. 136)', () => {
    const k = (ch: string) => lineKinds(letterFig(ch));
    expect(BOOK_LETTERS.filter(ch => k(ch).horizontal)).toEqual(['E', 'X', 'K', 'O']);
    expect(BOOK_LETTERS.filter(ch => k(ch).vertical)).toEqual(['X', 'T', 'V', 'O']);
    expect(BOOK_LETTERS.filter(ch => k(ch).count === 0)).toEqual(['N']);
    expect(k('A').vertical && !k('A').horizontal).toBe(true);
    expect(k('H').count).toBe(2);
  });

  it('the firki looks the same after 1/4, 1/2, 3/4 and a full turn, with no line of symmetry (p. 137)', () => {
    expect(anglesOfSymmetry(FIRKI, [160, 100])).toEqual([90, 180, 270, 360]);
    expect(symmetryAxes(FIRKI)).toHaveLength(0);
  });

  it('H, I and X look the same after a half turn; Y does not (p. 138)', () => {
    expect(TURN_LETTERS.map(ch => smallestTurn(letterFig(ch)))).toEqual([180, 180, 180, 360]);
  });

  it('digits: reflection 0 1 3 8, rotational 0 1 8 (p. 138)', () => {
    expect(digitInfo.filter(x => x.reflection).map(x => x.k)).toEqual([0, 1, 3, 8]);
    expect(digitInfo.filter(x => x.rotational).map(x => x.k)).toEqual([0, 1, 8]);
    ['11', '1001'].forEach(num => {
      const f = cellsFigure(numberRows(num));
      expect(lineKinds(f).count).toBe(2);
      expect(smallestTurn(f)).toBe(180);
    });
  });

  it('designs: none, then a half turn, then a quarter turn (p. 139)', () => {
    expect(DESIGNS.map(smallestTurn)).toEqual([360, 180, 90]);
    expect(symmetryAxes(DESIGNS[2] ?? [])).toHaveLength(4);
  });

  it('shaded squares (p. 139)', () => {
    expect(anglesOfSymmetry(TWO_BY_TWO, [160, 100])).toEqual([180, 360]);
    expect(anglesOfSymmetry(EIGHT.shaded, [160, 105])).toEqual([90, 180, 270, 360]);
    expect(symmetryAxes(EIGHT.shaded)).toHaveLength(0);
    expect([symmetryAxes(SQ_TRI.both).length, smallestTurn(SQ_TRI.both)]).toEqual([4, 90]);
    expect([symmetryAxes(SQ_TRI.reflection).length, smallestTurn(SQ_TRI.reflection)]).toEqual([1, 360]);
    expect([symmetryAxes(SQ_TRI.rotational).length, smallestTurn(SQ_TRI.rotational)]).toEqual([0, 90]);
  });

  it('block prints: A and B look the same after every 1/4 turn (p. 141)', () => {
    expect(smallestTurn(PRINT_A)).toBe(90);
    expect(smallestTurn(PRINT_B)).toBe(90);
    expect(symmetryAxes(PRINT_A)).toHaveLength(0);
    expect(symmetryAxes(PRINT_B)).toHaveLength(4);
  });
});
