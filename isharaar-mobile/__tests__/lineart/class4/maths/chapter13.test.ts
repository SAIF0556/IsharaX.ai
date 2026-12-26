import { describeChapter } from '../../_support/chapterChecks';
import {
  BANANAS,
  BUSES,
  CHAPTER_13,
  PATTERN,
  PAYERS,
  RICE,
  T15,
  T5,
  TEMPO,
  TOY_TRAIN,
  VANDE,
  boats,
  changeFor,
  divideChain,
  doubleHalf,
  partProducts,
  piecesFor,
  quick,
  school,
} from '@/lineart/lessons/class4/maths/ch13';

describeChapter(CHAPTER_13);

const total = (g: number[][]) => g.flat().reduce((a, b) => a + b, 0);

describe('class 4 maths chapter 13: the book’s answers, worked out in code', () => {
  it('splits and doubles (p. 185-188)', () => {
    expect(T15).toEqual([15, 30, 45, 60, 75, 90, 105, 120, 135, 150]);
    expect(T15.map((v, i) => v - (T5[i] ?? 0))).toEqual([10, 20, 30, 40, 50, 60, 70, 80, 90, 100]);
    expect([doubleHalf(3, 14), doubleHalf(6, 14)]).toEqual([42, 84]);
  });

  it('multiplies by tens and hundreds (p. 188-194)', () => {
    expect([TEMPO.vans * TEMPO.seats, BUSES.buses * BUSES.seats]).toEqual([260, 240]);
    expect([24 * 40, 13 * 30, 50 * 60, 43 * 60, 70 * 80]).toEqual([960, 390, 3000, 2580, 5600]);
    expect([11 * 100, 27 * 100, 11 * 200, 22 * 200]).toEqual([1100, 2700, 2200, 4400]);
  });

  it('works the museum problems (p. 190-197)', () => {
    expect(partProducts([10, 5], [10, 4])).toEqual([
      [100, 40],
      [50, 20],
    ]);
    expect(total(partProducts([10, 5], [10, 4]))).toBe(TOY_TRAIN.coaches * TOY_TRAIN.seats);
    expect(TOY_TRAIN.coaches * TOY_TRAIN.seats).toBe(210);
    expect(school.rows).toEqual([
      [10, 140, 184],
      [10, 140, 44],
      [1, 14, 30],
      [2, 28, 2],
    ]);
    expect([school.quotient, school.remainder]).toEqual([23, 2]);
    expect(total(partProducts([60, 4], [100, 50, 2]))).toBe(VANDE.flights * VANDE.people);
    expect(VANDE.flights * VANDE.people).toBe(9728);
    expect([boats.quotient, boats.remainder]).toEqual([15, 0]);
    expect(divideChain(125, 15, [5, 3])).toMatchObject({ quotient: 8, remainder: 5 });
  });

  it('divides by 10 and 100 (p. 197-198)', () => {
    expect(RICE.map(r => r.kg / r.sack)).toEqual([6, 60, 6]);
    expect(BANANAS.bananas / BANANAS.bunch).toBe(87);
  });

  it('counts Chinnu’s and friends’ coins (p. 201)', () => {
    expect(PAYERS.map(p => piecesFor(p.unit))).toEqual([4, 15, 38, 150, 375]);
    expect(PAYERS.filter(p => changeFor(p.unit) === 0).map(p => p.name.en)).toEqual(['Munna', 'Chinnu', 'Sansu']);
    expect(PATTERN.map(([a, b]) => a * b)).toEqual([156, 154, 169, 132]);
    expect(PATTERN.map(([a, b]) => quick(a, b))).toEqual([156, 154, 169, 132]);
  });
});
