import { describeChapter } from '../../_support/chapterChecks';
import {
  AFTERNOON,
  BIGGEST_SUM,
  BROUGHT,
  CHAPTER_12,
  COMPARE,
  EQUAL_PAIRS,
  EQUATIONS,
  ESTIMATES,
  GRID_SUMS,
  GROCERIES,
  HAD,
  HUNDREDS_IN_500,
  KISHAN_PROBLEMS,
  MORNING,
  ORDERED,
  PACKED,
  REENA_NOTE,
  RICE,
  SAME_VALUE,
  SHIREEN,
  SHOP,
  SMALLEST_DIFFERENCE,
  SNAKES,
  SUGAR,
  countUp,
  inGrid,
  loopStops,
  milkBottlePrice,
  nearestHundred,
  needsExchange,
  pomegranatePrice,
  run,
  shireenAfter,
  toffeePrice,
  total,
} from '@/lineart/lessons/class3/maths/ch12';

describeChapter(CHAPTER_12);

const sum = (m: readonly number[]) => m.reduce((a, b) => a + b, 0);

describe('the facts behind the class 3 maths chapter 12 lessons', () => {
  it('runs the number snakes from the opening page (p. 150)', () => {
    expect(run(334, 2, 3)).toEqual([334, 336, 338]);
    expect(SNAKES.map(s => run(s.from, s.by, 3)[1])).toEqual([336, 380, 382, 240, 351, 297, 322]);
  });

  it("works out Kishan's sapling sums (p. 151-154)", () => {
    expect(HAD + BROUGHT).toBe(416);
    expect(ORDERED - PACKED).toBe(155);
    expect(KISHAN_PROBLEMS.map(p => total(p.terms))).toEqual([393, 389, 234]);
    expect([total([234, 156]), total([356, -138]), total([305, -210])]).toEqual([390, 218, 95]);
  });

  it('knows which sums need a swap of tens or hundreds', () => {
    expect([needsExchange([364, 52]), needsExchange([230, -75]), needsExchange([456, -63]), needsExchange([309, 80]), needsExchange([405, 23])]).toEqual([
      true,
      true,
      true,
      false,
      false,
    ]);
  });

  it('solves the number grid questions (p. 155) and notes 428 is off the grid', () => {
    expect(GRID_SUMS.map(total)).toEqual([466, 500, 525, 428, 518, 479]);
    expect(GRID_SUMS.map(t => inGrid(total(t)))).toEqual([true, true, true, false, true, true]);
  });

  it('prices the money examples (p. 157-159)', () => {
    expect(toffeePrice).toBe(1);
    expect([milkBottlePrice, pomegranatePrice]).toEqual([50, 20]);
    SAME_VALUE.forEach(([a, b]) => expect(sum(a)).toBe(sum(b)));
    SHOP.forEach(s => s.ways.forEach(w => expect(sum(w)).toBe(s.price)));
    expect(HUNDREDS_IN_500).toBe(5);
  });

  it("answers Peter uncle's problems (p. 160-162)", () => {
    expect(AFTERNOON - MORNING).toBe(291);
    expect(countUp(MORNING, AFTERNOON)).toEqual([465, 470, 500, 700, 756]);
    expect(RICE + SUGAR).toBe(855);
    expect([total([650, 250]), REENA_NOTE - GROCERIES, shireenAfter(SHIREEN.weeks), total([250, 125, 350])]).toEqual([900, 291, 550, 725]);
  });

  it('estimates to the nearest hundred, either by rounding first or after (p. 162)', () => {
    expect(ESTIMATES.map(t => nearestHundred(total(t)))).toEqual([200, 100, 300, 400, 100, 200, 900]);
    expect(ESTIMATES.map(t => total(t.map(nearestHundred)))).toEqual([200, 100, 300, 400, 100, 200, 900]);
  });

  it('compares rows and finds equal pairs (p. 163)', () => {
    expect(COMPARE.map(([l, r]) => (total(l) > total(r) ? 'left' : 'right'))).toEqual(['right', 'left', 'right', 'left', 'left']);
    expect(EQUAL_PAIRS.map(([l, r]) => [total(l), total(r)])).toEqual([
      [616, 616],
      [415, 415],
      [400, 400],
    ]);
    expect(loopStops()).toEqual([120, 123, 130, 127, 120]);
  });

  it('finds the biggest sum and smallest difference with cards 0 to 5, and solves the equations (p. 164)', () => {
    expect([BIGGEST_SUM, SMALLEST_DIFFERENCE]).toEqual([951, 47]);
    expect(EQUATIONS.map(total)).toEqual([274, 461, 1000, 518, 563, 297]);
  });
});
