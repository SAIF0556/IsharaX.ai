import { describeChapter } from '../../_support/chapterChecks';
import {
  ANIMALS,
  BIG_LOADS,
  CHAPTER_8,
  CUP,
  CUP_FILLS,
  DROPPER,
  ERASER,
  ERASER_LOADS,
  KG,
  LITRE,
  MIRABAI,
  OIL_ORDERS,
  PACKS,
  PARTS,
  SWEET_ORDERS,
  cansFor,
  dripDay,
  dripWeek,
  halfPumpkin,
  heaviestBag,
  howMany,
  loadTilt,
  loadTotal,
} from '@/lineart/lessons/class4/maths/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 4 maths chapter 8 pictures', () => {
  it('orders the animals and the bags (p. 115, 120)', () => {
    expect(ANIMALS.map(a => a.en)).toEqual(['elephant', 'giraffe', 'dog', 'squirrel']);
    expect(heaviestBag.kg).toBe(10);
  });

  it('weighs half the pumpkin (p. 115)', () => {
    expect(halfPumpkin).toBe(500);
  });

  it('makes 1 kg from packets (p. 116-117)', () => {
    expect(PACKS.map(p => howMany(KG, p))).toEqual([2, 4, 10]);
    expect(howMany(500, 250)).toBe(2);
  });

  it('tips the balance the right way (p. 118)', () => {
    expect(loadTotal('soap')).toBe(1200);
    expect(loadTilt('soap')).toBeLessThan(0);
    expect(loadTotal('tea')).toBe(750);
    expect(loadTilt('tea')).toBeGreaterThan(0);
    expect(loadTilt('chocolate')).toBe(0);
    expect(loadTotal('haldi')).toBe(300);
  });

  it('weighs things in erasers of 10 g (p. 119)', () => {
    expect(ERASER_LOADS.map(l => howMany(l.g, ERASER))).toEqual([5, 10, 25]);
  });

  it('packs 1 kg of kaju katli and 1 l of oil (p. 119, 125)', () => {
    expect(SWEET_ORDERS.map(o => howMany(KG, o.g))).toEqual([2, 4, 10, 20]);
    expect(OIL_ORDERS.map(o => howMany(LITRE, o.ml))).toEqual([2, 5, 10, 20]);
  });

  it('counts 1 kg packets and 5 kg bags (p. 121)', () => {
    expect(BIG_LOADS.map(w => howMany(w, 1))).toEqual([10, 20, 50, 25]);
    expect(BIG_LOADS.map(w => howMany(w, 5))).toEqual([2, 4, 10, 5]);
    expect(MIRABAI.lifted).toBe(202);
  });

  it('fills a litre and its parts (p. 123-124)', () => {
    expect([500, 250, 100].map(p => howMany(LITRE, p))).toEqual([2, 4, 10]);
    expect(PARTS.map(p => howMany(p.whole, p.part))).toEqual([2, 3, 5, 8]);
    expect(CUP_FILLS.map(v => howMany(v, CUP))).toEqual([10, 25, 50, 100]);
    expect(howMany(CUP, DROPPER)).toBe(10);
  });

  it('measures milk with cans and counts a dripping tap (p. 127)', () => {
    expect(cansFor(750)).toEqual([500, 200, 50]);
    expect(cansFor(300)).toEqual([200, 100]);
    expect(dripDay).toBe(2400);
    expect(dripWeek).toBe(16800);
  });
});
