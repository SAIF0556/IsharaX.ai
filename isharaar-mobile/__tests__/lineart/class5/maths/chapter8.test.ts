import { describeChapter } from '../../_support/chapterChecks';
import {
  ANU,
  CHAPTER_8,
  DEV,
  FRUITS,
  GOLDSMITH,
  KG_PER_QUINTAL,
  KG_PER_TONNE,
  KING,
  LADDER,
  MUSKAAN,
  NUTS,
  ORNAMENT,
  PUMP,
  RAMIZ,
  RATHNA,
  RICE_MEAL,
  SACKS,
  SAM,
  SAND,
  SHRENU,
  SHRENU_2,
  SUGAR,
  TOMATO,
  gMg,
  heaviestFirst,
  kgG,
  kingWeight,
  lMl,
  pumpTotal,
  two,
} from '@/lineart/lessons/class5/maths/ch8';

describeChapter(CHAPTER_8);

describe('class 5 maths chapter 8 facts', () => {
  it('writes amounts in big and small units', () => {
    expect(kgG(4250).en).toBe('4 kg 250 g');
    expect(kgG(750).hi).toBe('750 ग्राम');
    expect(kgG(42000).en).toBe('42 kg');
    expect(gMg(4100).en).toBe('4 g 100 mg');
    expect(lMl(5300).hi).toBe('5 लीटर 300 मि.ली.');
    expect(two(50, 'q', 'kg', 100).en).toBe('50 kg');
  });

  it('Anu’s list: three weights are in the wrong unit (p. 104)', () => {
    expect(ANU.filter(a => !a.ok).map(a => a.g)).toEqual([40, 30, 50]);
  });

  it('the book’s printed conversions (p. 105-108)', () => {
    expect(SHRENU).toBe(3500);
    expect(SHRENU_2).toBe(2250);
    expect(SUGAR.right).toBe(5050);
    expect(ORNAMENT).toBe(4100);
    expect(GOLDSMITH).toBe(10500);
  });

  it('Harpreet’s fruit, heaviest first (p. 107)', () => {
    expect(heaviestFirst().map(f => f.name.en)).toEqual(['Watermelon', 'Mangoes', 'Pineapple', 'Apples']);
    expect(Math.min(...FRUITS.map(f => f.g))).toBe(1250);
  });

  it('from tiny to big, and tonnes (p. 109-110)', () => {
    expect(LADDER.map(([, n]) => n)).toEqual([1000, 1000, 100, 10]);
    expect(5000 / KG_PER_QUINTAL).toBe(50);
    expect(5000 / KG_PER_TONNE).toBe(5);
    expect(9000 / KG_PER_QUINTAL).toBe(90);
    expect(KG_PER_QUINTAL * 10).toBe(KG_PER_TONNE);
  });

  it('the king’s weight (p. 109)', () => {
    expect(kingWeight(KING.now)).toBe(80);
    expect(kingWeight(KING.last)).toBe(78);
    expect(kingWeight(KING.now) - kingWeight(KING.last)).toBe(2);
  });

  it('the book’s printed sums and products (p. 110-112)', () => {
    expect(kgG(RATHNA.daily + RATHNA.pongal).en).toBe('4 kg 250 g');
    expect(RATHNA.daily - RATHNA.pongal).toBe(750);
    expect(kgG(SACKS.n * SACKS.each).en).toBe('42 kg');
    expect(kgG(NUTS.total / NUTS.boxes).en).toBe('1 kg 200 g');
    expect(kgG(SAND.sack - SAND.used).en).toBe('5 kg 500 g');
    expect(RICE_MEAL.g * (RICE_MEAL.more / RICE_MEAL.people)).toBe(1000);
    expect(TOMATO.rupees * (TOMATO.more / TOMATO.kg)).toBe(146);
  });

  it('litres and millilitres (p. 113-117)', () => {
    expect(RAMIZ.bottle * RAMIZ.n).toBe(1000);
    expect(MUSKAAN.day / MUSKAAN.bottle).toBe(6);
    expect(DEV.daily + DEV.sunday).toBe(1500);
    expect(PUMP.map(v => v.n * v.each)).toEqual([1500, 1800, 500, 96, 125]);
    expect(pumpTotal()).toBe(4021);
    expect(lMl(SAM.tina + SAM.more).en).toBe('5 l 300 ml');
    expect(lMl(SAM.gauge - SAM.tina - SAM.more).en).toBe('3 l 700 ml');
  });
});
