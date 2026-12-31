import { describeChapter } from '../../_support/chapterChecks';
import { expanded, nameEn, nameHi, nearest } from '@/lineart/gen/class5/maths/ch1to8-kit';
import {
  ABOVE_SWAP,
  AMOUNTS,
  BETWEEN_SWAP,
  CHAPTER_1,
  EXPAND,
  MIRA_TABLE,
  NEAREST_TABLE,
  ORDER_ME,
  REGROUP,
  RIVER_TRIPS,
  SEQ_ADD,
  SEQ_BIG,
  SEQ_DOWN,
  STABLE_10,
  STABLE_18,
  STABLE_19,
  STABLE_20,
  VEHICLES,
  VIJAY_SUMA,
  biggestSwap,
  bookWords,
  children,
  cyclistKm,
  fewestHorses,
  firstDiff,
  horsesIn,
  nineChain,
  notesOf,
  run,
  sameRound,
  sideCounts,
  smallestSwap,
  vehiclesNeeded,
} from '@/lineart/lessons/class5/maths/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 5 maths chapter 1 pictures', () => {
  it('names numbers the way the books print them (p. 3-5)', () => {
    expect(nameEn(8045)).toBe('Eight thousand forty-five');
    expect(nameEn(20869)).toBe('Twenty thousand eight hundred sixty-nine');
    expect(nameEn(10458)).toBe('Ten thousand four hundred fifty-eight');
    expect(nameHi(20869)).toBe('बीस हजार आठ सौ उनहत्तर');
    expect(nameHi(45867)).toBe('पैंतालीस हजार आठ सौ सड़सठ');
    expect(nameHi(56491)).toBe('छप्पन हजार चार सौ इक्यानवे');
    expect(nameHi(90009)).toBe('नब्बे हजार नौ');
  });

  it('continues the patterns (p. 5)', () => {
    expect(run(SEQ_ADD)).toEqual([456, 567, 678, 789, 900]);
    expect(run(SEQ_BIG)).toEqual([1050, 2100, 3150, 4200, 5250]);
    expect(run(SEQ_DOWN, 6)).toEqual([73005, 72004, 71003, 70002, 69001, 68000]);
  });

  it('orders and compares (p. 6, 13)', () => {
    expect([...ORDER_ME].sort((a, b) => a - b)).toEqual([18926, 34407, 34740, 40347, 40473, 47340, 73404, 74430]);
    expect(9990 < 49014).toBe(true);
  });

  it('swaps digits (p. 7)', () => {
    expect(smallestSwap.value).toBe(28447);
    expect(biggestSwap.value).toBe(84247);
    expect(BETWEEN_SWAP?.value).toBe(13590);
    expect(ABOVE_SWAP?.value).toBeGreaterThan(35000);
  });

  it('finds the nearest ten, hundred and thousand (p. 7-8)', () => {
    expect([nearest(2346, 10), nearest(2346, 100), nearest(2346, 1000)]).toEqual([2350, 2300, 2000]);
    expect(NEAREST_TABLE.map(n => [nearest(n, 10), nearest(n, 100), nearest(n, 1000)])).toEqual([
      [3180, 3200, 3000],
      [4020, 4000, 4000],
      [5790, 5800, 6000],
      [8200, 8200, 8000],
    ]);
    expect(VIJAY_SUMA.filter(sameRound)).toEqual([7030, 6999]);
  });

  it('works out the travel sums (p. 9-10)', () => {
    expect(cyclistKm).toBe(60);
    expect(children).toBe(900);
    expect(VEHICLES.map(v => vehiclesNeeded(v.seats))).toEqual([450, 300, 225, 150, 90, 45, 36, 5]);
    expect(bookWords).toBe(10000);
  });

  it('solves the pastime puzzles (p. 11-13)', () => {
    expect(RIVER_TRIPS).toEqual(['sheep', null, 'lion', 'sheep', 'grass', null, 'sheep']);
    expect(nineChain(3, 7)).toEqual([36, 27, 45, 9]);
    expect(MIRA_TABLE.map(([a, b]) => firstDiff(a, b))).toEqual([36, 72, 54, 9]);
    for (let a = 1; a <= 9; a++) for (let b = 0; b < a; b++) expect(nineChain(a, b).at(-1)).toBe(9);
  });

  it('counts notes and writes expanded forms (p. 14-15)', () => {
    expect(AMOUNTS.map(a => [notesOf(a, 10), notesOf(a, 100), notesOf(a, 1000), notesOf(a, 500)])).toEqual([
      [793, 79, 7, 15],
      [6534, 653, 65, 130],
    ]);
    expect(EXPAND.map(expanded)).toEqual(['700 + 80 + 3', '8,000 + 60 + 2', '20,000 + 3,000 + 4', '70,000 + 400 + 5']);
    REGROUP.forEach(r => expect(r.parts.reduce((t, [k, v]) => t + k * v, 0)).toBe(r.n));
  });

  it('keeps 5 horses on every side of the stable (p. 15-16)', () => {
    [STABLE_20, STABLE_19, STABLE_18, STABLE_10].forEach(s => expect(sideCounts(s)).toEqual([5, 5, 5, 5]));
    expect([STABLE_20, STABLE_19, STABLE_18, STABLE_10].map(horsesIn)).toEqual([20, 19, 18, 10]);
    expect(fewestHorses(5)).toBe(10);
  });
});
