import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_15,
  DEEPTI,
  FEEDS,
  FOOD_TOTAL,
  JOSEPH,
  KID_STATEMENTS,
  LEAST_WASTED,
  MOST_WASTED,
  RAMAN,
  SHEELA,
  TV_TOTAL,
  counted,
  tvCount,
} from '@/lineart/lessons/class5/maths/ch15';

describeChapter(CHAPTER_15);

describe('the facts behind the class 5 maths chapter 15 pictures', () => {
  it('TV survey of 35 friends (p. 180)', () => {
    expect(TV_TOTAL).toBe(35);
    expect(tvCount(m => m > 30)).toBe(26);
    expect(tvCount(m => m < 120)).toBe(29);
    expect(tvCount(m => m > 120)).toBe(3);
    expect(tvCount(m => m === 120) > tvCount(m => m === 30)).toBe(false);
  });

  it("Joseph Uncle's play items, 1 icon = 5 (p. 181)", () => {
    expect(counted(JOSEPH)).toEqual([40, 50, 60]);
    expect(counted(JOSEPH).reduce((a, b) => a + b, 0)).toBe(150);
  });

  it("Deepti's two-wheelers, 1 icon = 3 (p. 182)", () => {
    const [mon, wed, fri] = counted(DEEPTI);
    expect([mon, wed, fri]).toEqual([24, 12, 36]);
    expect((mon ?? 0) + (wed ?? 0) + (fri ?? 0)).toBe(72);
    expect((mon ?? 0) - (wed ?? 0)).toBe(12);
    expect((fri ?? 0) - (wed ?? 0)).toBe(24);
  });

  it('Raman and Sheela both record 24 hours; Sheela studies 2 hours more (pp. 182-183)', () => {
    expect(RAMAN.reduce((a, b) => a + b, 0)).toBe(24);
    expect(SHEELA.reduce((a, b) => a + b, 0)).toBe(24);
    expect(SHEELA[2] - RAMAN[2]).toBe(2);
    expect(RAMAN.some((h, i) => h === SHEELA[i])).toBe(false);
  });

  it('food wastage 30 kg feeds 90 children (p. 186)', () => {
    expect(FOOD_TOTAL).toBe(30);
    expect(FOOD_TOTAL * FEEDS).toBe(90);
    expect(MOST_WASTED?.food.en).toBe('Khichdi');
    expect(LEAST_WASTED?.food.en).toBe('Idli-Sambar');
  });

  it('our picture statements: T F F T F', () => {
    expect(KID_STATEMENTS.map(s => s.ok)).toEqual([true, false, false, true, false]);
  });
});
