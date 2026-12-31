import { describeChapter } from '../../_support/chapterChecks';
import { cmpF, fr, fs, ms, sameF } from '@/lineart/gen/fractionStrips';
import {
  ANTS,
  BOXES,
  CHAPTER_2,
  COMPARISONS,
  DADAJI_FOURTHS,
  FOURTHS,
  HALVES,
  HALVES_2,
  LESS_THAN_ONE,
  MORE_THAN_ONE,
  PAIRS,
  THIRDS,
  TWO_FIFTHS,
  WALL,
  WHOLES,
  antsLength,
  fits,
  fourthsDayTotal,
  isHalf,
  radhikaAfter,
  ramanAfter,
  ramanShare,
  totalOf,
} from '@/lineart/lessons/class5/maths/ch2';

describeChapter(CHAPTER_2);

describe('class 5 maths chapter 2 facts', () => {
  it('equivalent fractions of 1/3 and 2/5 (p. 20-21)', () => {
    expect(THIRDS.map(fs)).toEqual(['1/3', '2/6', '3/9', '4/12']);
    expect(THIRDS.every(f => sameF(f, fr(1, 3)))).toBe(true);
    expect(TWO_FIFTHS.map(fs)).toEqual(['2/5', '4/10', '20/50', '40/100']);
    expect(WALL.every(dd => sameF(fr(dd / 2, dd), fr(1, 2)))).toBe(true);
  });

  it('kit questions (p. 19)', () => {
    expect(fits(6, 3)).toBe(2);
    expect(fits(8, 4)).toBe(2);
    expect(fits(8, 2)).toBe(4);
    expect([2, 3, 4, 6].map(b => fits(12, b))).toEqual([6, 4, 3, 2]);
    for (const w of WHOLES) {
      const t = totalOf(w);
      expect(t.n).toBe(t.d);
    }
  });

  it('tick and box exercises (p. 22)', () => {
    expect(PAIRS.map(([a, b]) => sameF(a, b))).toEqual([false, true, true, false]);
    for (const b of BOXES) expect(sameF(b.a, b.b)).toBe(true);
    expect(BOXES.map(b => (b.missing === 'n' ? b.b.n : b.b.d))).toEqual([4, 12, 14, 45]);
  });

  it('who ate more (p. 22-30)', () => {
    expect(COMPARISONS).toEqual({ chikki: 1, paratha: -1, one: -1, half: 1 });
    expect(MORE_THAN_ONE.every(f => cmpF(f, fr(1, 1)) > 0)).toBe(true);
    expect(LESS_THAN_ONE.every(f => cmpF(f, fr(1, 1)) < 0)).toBe(true);
    expect([fr(4, 8), fr(3, 6), fr(5, 10), fr(8, 16), fr(7, 14)].every(isHalf)).toBe(true);
    expect(isHalf(fr(5, 12))).toBe(false);
  });

  it('parathas in halves and fourths (p. 24-27)', () => {
    expect(ms(fr(5, 2))).toBe('2 1/2');
    expect(HALVES.map(p => ms(fr(p.pieces, 2)))).toEqual(['2 1/2', '3', '3 1/2']);
    expect(HALVES_2.map(p => ms(fr(p.pieces, 2)))).toEqual(['3', '3 1/2', '2 1/2']);
    expect(ms(fr(DADAJI_FOURTHS, 4))).toBe('2 1/4');
    expect(FOURTHS.map(p => ms(fr(p.pieces, 4)))).toEqual(['1 3/4', '1 2/4', '2', '2 2/4', '3']);
    expect(fourthsDayTotal).toEqual({ n: 52, d: 4 });
    expect(ms(fourthsDayTotal)).toBe('13');
  });

  it('pizza and ants (p. 27-31)', () => {
    expect(fs(ramanShare)).toBe('3/3');
    expect(ms(radhikaAfter)).toBe('1 1/3');
    expect(fs(ramanAfter)).toBe('2/3');
    expect(ANTS.count).toBe(16);
    expect(ms(antsLength)).toBe('4');
  });
});
