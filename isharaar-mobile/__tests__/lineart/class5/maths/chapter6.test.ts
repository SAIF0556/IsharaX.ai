import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_6, COMPOST, COOP, DAYS, HALVE_DOUBLE, KNOWN, REWARD, SWAPS, WASTE, coinsOn, elevens, fives, parts, richest, rows } from '@/lineart/lessons/class5/maths/ch6';

describeChapter(CHAPTER_6);

describe('class 5 maths chapter 6 facts', () => {
  it('splits numbers by place and builds partial products', () => {
    expect(parts(268)).toEqual([200, 60, 8]);
    expect(parts(150)).toEqual([100, 50]);
    expect(rows(453, 13)).toEqual([1359, 4530]);
    expect(rows(574, 125)).toEqual([2870, 11480, 57400]);
  });

  it('order of numbers (p. 74)', () => {
    SWAPS.forEach(([a, b]) => expect(a * b).toBe(b * a));
    expect(6 * 13).toBe(78);
  });

  it('halving and doubling keeps the product (p. 77-78)', () => {
    HALVE_DOUBLE.forEach(([a, b, c, d]) => expect(a * b).toBe(c * d));
    expect([3 * 18, 22 * 5]).toEqual([54, 110]);
  });

  it('nearest multiple (p. 78-79)', () => {
    expect(4 * 20 - 4).toBe(4 * 19);
    expect(14 * 20 + 14).toBe(294);
  });

  it('waste, compost and the cooperative (p. 80-85)', () => {
    expect(WASTE.kgMonth * WASTE.months).toBe(420);
    expect(COMPOST.kg * COMPOST.rupees).toBe(3600);
    expect(COOP.villagers * COOP.cows).toBe(1072);
    expect(COOP.gir * COOP.litres).toBe(5889);
    expect(COOP.gheeRs * COOP.gheeKg).toBe(71750);
    expect(69 * 45).toBe(3105);
    expect(32 * 8).toBe(256);
  });

  it('using a known product (p. 87, 92)', () => {
    expect(KNOWN.a * KNOWN.b).toBe(391);
    expect([17 * 24, 18 * 23, 17 * 22]).toEqual([408, 414, 374]);
    expect(4489 + 67).toBe(67 * 68);
    expect(9900 - 99).toBe(99 * 99);
  });

  it('the king’s reward: the third minister gets the most', () => {
    expect(REWARD.map(r => coinsOn(r, DAYS))).toEqual([640, 6561, 78125]);
    expect(richest).toBe(2);
  });

  it('patterns (p. 90)', () => {
    expect(16 * 44).toBe(704);
    expect(8 * 88).toBe(704);
    expect(8 * 22).toBe(176);
    expect([34, 56, 78, 54, 82].map(elevens)).toEqual([374, 616, 858, 594, 902]);
    expect(fives.map(n => n * n)).toEqual([225, 625, 1225, 2025, 3025]);
  });
});
