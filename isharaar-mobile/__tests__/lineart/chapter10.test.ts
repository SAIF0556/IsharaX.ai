import { describeChapter } from './_support/chapterChecks';
import { par, plus, tokenAdd, tokenSubtract } from '@/lineart/gen/integers';
import { signed } from '@/lineart/gen/numberline';
import {
  BANK,
  BANK_TRY,
  BIG,
  CHAPTER_10,
  FLOORS,
  FLOOR_NAMES,
  GRID_1,
  GRID_2,
  GURMEET,
  INVERSE_BOTTOM,
  INVERSE_TOP,
  LEH,
  LIFT_SUMS,
  MAGIC,
  MAGIC_AGAIN,
  MAGIC_PICKS,
  MINE,
  SEQUENCE,
  SUB_AS_ADD,
  UNMARKED,
  WALKS,
  WHICH_BUTTON,
  balances,
  borderSums,
  floorOf,
  magicSum,
  sequenceTerms,
} from '@/lineart/lessons/ch10';

describeChapter(CHAPTER_10);

/** Every way to pick one number per row and column of a 4 x 4 grid. */
function permutations(n: number): number[][] {
  if (n === 1) {
    return [[0]];
  }
  return permutations(n - 1).flatMap(p => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)]));
}

describe('the numbers behind the chapter 10 pictures', () => {
  it('writes signs the way the book does, with a true minus sign', () => {
    expect(plus(3)).toBe('+3');
    expect(plus(-3)).toBe('−3');
    expect(plus(0)).toBe('0');
    expect(par(-7)).toBe('(−7)');
    expect(signed(-5)).toBe('−5');
  });

  it("Bela's building: six floors up, five down, named as in the book", () => {
    expect(FLOORS.max).toBe(6);
    expect(-FLOORS.min).toBe(5);
    expect(Object.keys(FLOOR_NAMES)).toHaveLength(FLOORS.max - FLOORS.min + 1);
    expect(floorOf('Welcome hall')).toBe(0);
    expect(floorOf('Food court')).toBe(1);
    expect(floorOf('Art centre')).toBe(2);
    expect(floorOf('Books centre')).toBe(3);
    expect(floorOf('Sports centre')).toBe(5);
    expect(floorOf('Toy store')).toBe(-1);
    expect(floorOf('Video games')).toBe(-2);
  });

  it('start floor + movement = target floor', () => {
    expect(LIFT_SUMS.map(s => s.start + s.move)).toEqual([3, -1, -5, 1]);
    expect(GURMEET.moves[0] + GURMEET.moves[1]).toBe(-1);
    expect(4 + -3 + -2).toBe(-1);
    // Find out 2: a to g.
    expect([1 + 4, 4 + 1, 4 + -3, -1 + 2, -1 + 1, 0 + 2, 0 + -2]).toEqual([5, 5, 1, 1, 0, 2, -2]);
  });

  it('additive inverses pair up to 0', () => {
    INVERSE_TOP.forEach(v => expect(INVERSE_BOTTOM.filter(w => v + w === 0)).toHaveLength(1));
    expect(3 + -3).toBe(0);
    expect(-2 + 2).toBe(0);
  });

  it('target floor − start floor = movement', () => {
    expect(WHICH_BUTTON.map(w => w.target - w.start)).toEqual([3, 1, -4, 4]);
  });

  it('the mine examples', () => {
    expect(MINE.adds.map(a => a.start + a.move)).toEqual([100, -145]);
    expect(MINE.subs.map(s => s.target - s.start)).toEqual([90, -130]);
    expect(MINE.missing.target - MINE.missing.start).toBe(-240);
    expect(BIG.target - BIG.start).toBe(2200);
    expect(BIG.target + -BIG.start).toBe(2200);
    expect(105 - -55).toBe(160);
  });

  it('walking on the number line', () => {
    expect(WALKS.map(w => w.target - w.start)).toEqual([4, -6, -5, 2]);
    expect(-5 < -3 && -3 < -2 && 2 < 5).toBe(true);
  });

  it('the unmarked number line', () => {
    expect(UNMARKED.add.start + UNMARKED.add.move).toBe(25);
    expect(UNMARKED.sub.target - UNMARKED.sub.start).toBe(-350);
    expect(UNMARKED.tryIt.start + UNMARKED.tryIt.move).toBe(-155);
  });

  it('subtracting is adding the additive inverse', () => {
    SUB_AS_ADD.forEach(([a, b]) => expect(a - b).toBe(a + -b));
    expect(-3 - 2).toBe(-3 + -2);
    expect(-3 - 2).toBe(-5);
  });

  it('tokens: adding by removing zero pairs', () => {
    expect(tokenAdd(5, -3)).toEqual({ positives: 5, negatives: 3, zeroPairs: 3, result: 2 });
    expect(tokenAdd(5, -8).result).toBe(-3);
    expect(tokenAdd(5, -7).result).toBe(-2);
    [[6, 4], [-3, -2], [5, -7], [-2, 6]].forEach(([a = 0, b = 0]) => expect(tokenAdd(a, b).result).toBe(a + b));
  });

  it('tokens: subtracting, adding zero pairs when needed', () => {
    expect(tokenSubtract(5, 4).result).toBe(1);
    expect(tokenSubtract(-7, -5).result).toBe(-2);
    expect(tokenSubtract(5, 6)).toMatchObject({ zeroPairs: 1, result: -1 });
    expect(tokenSubtract(4, -6)).toMatchObject({ zeroPairs: 6, result: 10, left: { positives: 10, negatives: 0 } });
    expect(tokenSubtract(-3, 5)).toMatchObject({ zeroPairs: 5, result: -8 });
    expect(tokenSubtract(3, 8).result).toBe(-5);
    for (let a = -9; a <= 9; a++) {
      for (let b = -9; b <= 9; b++) {
        expect(tokenSubtract(a, b).result).toBe(a - b);
        expect(tokenAdd(a, b).result).toBe(a + b);
      }
    }
  });

  it('the bank account', () => {
    expect(balances(BANK.open, BANK.changes)).toEqual([100, 160, 130, -20, 180]);
    expect(balances(0, BANK_TRY).at(-1)).toBe(-30);
  });

  it('Leh temperatures: the coldest is −4°C', () => {
    expect(Math.min(...LEH)).toBe(-4);
    expect(LEH.filter(v => v < 0)).toEqual([-2, -4]);
  });

  it('border sums: 0 for the first grid, −3 for the second', () => {
    expect(borderSums(GRID_1)).toEqual([0, 0, 0, 0]);
    expect(borderSums(GRID_2)).toEqual([-3, -3, -3, -3]);
  });

  it('the number grid: the book picks −1, 9, −7, −2 (sum −1), and every choice gives −1', () => {
    expect(MAGIC_PICKS.map(([r, c]) => MAGIC[r]?.[c])).toEqual([-1, 9, -7, -2]);
    expect(magicSum(MAGIC_PICKS)).toBe(-1);
    expect(magicSum(MAGIC_AGAIN)).toBe(-1);
    permutations(4).forEach(cols => expect(magicSum(cols.map((c, r) => [r, c] as const))).toBe(-1));
  });

  it('the sequence −40, −34, −28, −22 continues −16, −10, −4', () => {
    expect(sequenceTerms(SEQUENCE.shown + SEQUENCE.more)).toEqual([-40, -34, -28, -22, -16, -10, -4]);
  });

  it("Brahmagupta's examples", () => {
    expect([2 + 3, -2 + -3, -5 + 3, 2 + -3, -3 + 5, 2 + -2, -2 + 0]).toEqual([5, -5, -2, -1, 2, 0, -2]);
    expect([3 - 2, 2 - 3, 2 - -3, 0 - -2]).toEqual([1, -1, 5, 2]);
  });

  it('has enough quick checks and the planned size', () => {
    const lessons = CHAPTER_10.lessons;
    expect(lessons.length).toBeGreaterThanOrEqual(16);
    const withCheck = lessons.filter(l => l.steps.some(s => s.check));
    expect(withCheck.length * 3).toBeGreaterThanOrEqual(lessons.length);
  });
});
