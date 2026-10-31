import { describeChapter } from './_support/chapterChecks';
import { addF, cmpF, fr, fromMixed, fs, gcd, lcm, lowest, ms, sameF, subF, toDen, toMixed, type Frac } from '@/lineart/gen/fractionStrips';
import { CHAPTER_7, EX, SIXTH_PIECES, ascending, commonUnit, reduceSteps, sumAll } from '@/lineart/lessons/ch7';

describeChapter(CHAPTER_7);

const eq = (f: Frac, n: number, d: number) => expect([f.n, f.d]).toEqual([n, d]);

describe('fraction arithmetic', () => {
  it('works with whole numbers only', () => {
    expect(gcd(36, 60)).toBe(12);
    expect(lcm(4, 10)).toBe(20);
    eq(lowest(fr(16, 20)), 4, 5);
    eq(toDen(fr(3, 4), 40), 30, 40);
    expect(() => toDen(fr(1, 3), 10)).toThrow();
    expect(ms(fr(8, 3))).toBe('2 2/3');
    expect(ms(fr(4, 4))).toBe('1');
    expect(ms(fr(3, 4))).toBe('3/4');
  });
});

describe('the textbook numbers behind the chapter 7 pictures', () => {
  it('intro and 7.1: fewer sharers, bigger share', () => {
    expect(cmpF(EX.roti.two, EX.roti.four)).toBe(1); // 1/2 > 1/4
    expect(cmpF(EX.fifthNinth.b, EX.fifthNinth.a)).toBe(-1); // 1/9 < 1/5
    expect(cmpF(EX.hundredths.a, EX.hundredths.b)).toBe(1); // 1/100 > 1/200
    const order = ascending(EX.words.map(w => w.f)).map(fs);
    expect(order).toEqual(['1/4', '1/2', '3/4', '3/2', '5/2']);
  });

  it('7.2: the big chikki piece is 3/4; every sixth covers 4 of 24 squares', () => {
    eq(subF(fr(1, 1), fr(1, EX.chikkiQuarters)), 3, 4);
    const { cols, rows, parts } = EX.chikkiGrid;
    expect(SIXTH_PIECES.block).toBe((cols * rows) / parts);
    expect(SIXTH_PIECES.triangle).toBe((cols * rows) / parts);
  });

  it('7.3: counting fractional units', () => {
    expect(sameF(sumAll(Array.from({ length: 4 }, () => fr(1, 4))), fr(1, 1))).toBe(true); // 4 × 1/4 = 1
    expect(sameF(sumAll(Array.from({ length: 8 }, () => fr(1, 8))), fr(1, 1))).toBe(true); // 8 × 1/8 = 8/8 = 1
    eq(sumAll(Array.from({ length: EX.halves }, () => fr(1, 2))), 5, 2);
    expect([EX.terms.n, EX.terms.d]).toEqual([5, 6]); // 5 is the numerator, 6 the denominator
  });

  it('7.4 and 7.5: lengths beyond 1 and mixed fractions', () => {
    expect(cmpF(EX.lineHalves.black, fr(1, 1))).toBe(1);
    expect(cmpF(EX.lineBlackFifths, fr(1, 1))).toBe(1);
    EX.sortMe.forEach(f => expect(cmpF(f, fr(1, 1)) < 0).toBe(f.n < f.d));
    expect(toMixed(EX.threeHalves)).toEqual({ whole: 1, rest: fr(1, 2) }); // 3/2 = 1 + 1/2
    expect(toMixed(EX.fiveHalves)).toEqual({ whole: 2, rest: fr(1, 2) }); // 5/2 = 2 + 1/2
    expect(toMixed(EX.sevenHalves).whole).toBe(3);
    expect(toMixed(EX.fourThirds)).toEqual({ whole: 1, rest: fr(1, 3) });
    expect(ms(EX.eightThirds)).toBe('2 2/3');
    expect(ms(EX.nineHalves)).toBe('4 1/2'); // 9/2 = 4 1/2
    eq(fromMixed(EX.jaya.whole, EX.jaya.rest), 15, 4); // 3 3/4 = 15/4
  });

  it('7.6: equivalent fractions and lowest terms', () => {
    const allSame = (list: Frac[]) => list.every(f => sameF(f, list[0] ?? f));
    expect(allSame(EX.wall)).toBe(true); // 1/2 = 2/4 = 4/8
    expect(allSame(EX.thirdSixth)).toBe(true); // 1/3 = 2/6
    expect(allSame([fr(1, 2), ...EX.halfIn])).toBe(true); // 3/6, 4/8, 5/10
    expect(allSame([EX.cakes.a, EX.cakes.b])).toBe(true); // 2/5 = 4/10
    expect(allSame(EX.rotiShares)).toBe(true); // 1/2 = 2/4 = 3/6
    expect(allSame(EX.twoThirds)).toBe(true); // 2/3 = 4/6 = 6/9
    expect(toDen(fr(1, 2), 6).n).toBe(3); // three 1/6 make 1/2
    expect(toDen(fr(1, 3), 6).n).toBe(2);
    eq(toDen(fr(5, 4), 8), 10, 8); // 5/4 = 10/8
    eq(toDen(fr(4, 3), 9), 12, 9); // 4/3 = 12/9
    eq(toDen(EX.chikkiShare.a, 8), 4, 8);
    expect(cmpF(EX.chikkiShare.b, EX.chikkiShare.a)).toBe(1); // 5/8 > 1/2
    expect(cmpF(EX.sevenths.a, EX.sevenths.b)).toBe(1); // 4/7 > 4/8
    EX.moreUnits.forEach(([a, b]) => expect(cmpF(a, b)).toBe(-1));
    const [a, b] = commonUnit(EX.juice.a, EX.juice.b);
    eq(a, 15, 20);
    eq(b, 14, 20); // 3/4 = 15/20 > 7/10 = 14/20
    eq(toDen(EX.juice.a, 40), 30, 40);
    eq(toDen(EX.juice.b, 40), 28, 40);
    eq(lowest(EX.lowest), 4, 5); // 16/20 = 4/5
    expect(reduceSteps(EX.steps).map(s => [s.by, fs(s.f)])).toEqual([
      [2, '18/30'],
      [2, '9/15'],
      [3, '3/5'],
    ]);
    expect(gcd(EX.steps.n, EX.steps.d)).toBe(12);
  });

  it('7.7: comparing over a common denominator', () => {
    const [a, b] = commonUnit(EX.compare1.a, EX.compare1.b);
    eq(a, 36, 45);
    eq(b, 35, 45);
    expect(cmpF(EX.compare1.a, EX.compare1.b)).toBe(1); // 4/5 > 7/9
    const [c, d] = commonUnit(EX.compare2.a, EX.compare2.b);
    eq(c, 49, 63);
    eq(d, 51, 63);
    expect(cmpF(EX.compare2.a, EX.compare2.b)).toBe(-1); // 7/9 < 17/21
    expect(ascending(EX.ascending).map(fs)).toEqual(['2/5', '7/10', '11/15']);
  });

  it('7.8: adding and subtracting (Brahmagupta)', () => {
    eq(addF(EX.meena.meena, EX.meena.brother), 3, 4); // 1/2 + 1/4 = 3/4
    eq(subF(fr(1, 1), addF(EX.meena.meena, EX.meena.brother)), 1, 4);
    eq(addF(EX.addLike1.a, EX.addLike1.b), 3, 5); // 2/5 + 1/5 = 3/5
    const s = addF(EX.addLike2.a, EX.addLike2.b);
    eq(s, 10, 7);
    expect(ms(s)).toBe('1 3/7'); // 4/7 + 6/7 = 10/7 = 1 3/7
    eq(addF(EX.addUnlike1.a, EX.addUnlike1.b), 7, 12); // 1/4 + 1/3 = 7/12
    eq(addF(EX.addUnlike2.a, EX.addUnlike2.b), 13, 15); // 2/3 + 1/5 = 13/15
    eq(addF(EX.addUnlike3.a, EX.addUnlike3.b), 3, 6);
    eq(lowest(addF(EX.addUnlike3.a, EX.addUnlike3.b)), 1, 2); // 1/6 + 1/3 = 1/2
    eq(subF(EX.subLike.a, EX.subLike.b), 2, 7); // 6/7 − 4/7 = 2/7
    eq(subF(EX.subUnlike.a, EX.subUnlike.b), 1, 12); // 3/4 − 2/3 = 1/12
  });

  it('7.9: unit fractions that make 1, and an Egyptian fraction', () => {
    eq(sumAll(EX.threeUnits), 1, 1); // 1/2 + 1/3 + 1/6 = 1
    expect(cmpF(sumAll([fr(1, 2), fr(1, 3)]), fr(1, 1))).toBe(-1);
    expect(sameF(sumAll(EX.egyptian.parts), EX.egyptian.total)).toBe(true); // 19/24 = 1/2 + 1/6 + 1/8
  });

  it('has enough lessons and quick checks', () => {
    const lessons = CHAPTER_7.lessons;
    expect(lessons.length).toBeGreaterThanOrEqual(16);
    const withCheck = lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(withCheck * 3).toBeGreaterThanOrEqual(lessons.length);
  });
});
