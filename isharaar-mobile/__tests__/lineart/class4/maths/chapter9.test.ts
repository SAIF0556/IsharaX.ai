import { describeChapter } from '../../_support/chapterChecks';
import {
  ANTS,
  ANU,
  AUTOS,
  BANDS,
  BOATS,
  BOXES,
  BUSES,
  CARTS,
  CHAPTER_9,
  COWS,
  HIBISCUS,
  JUMP,
  KULHADS,
  LILY,
  MELA,
  MONEY,
  ORDER,
  PENCILS,
  RAFTS,
  RAJU,
  SHUTTLES,
  SQUARE,
  STATEMENTS,
  STRAWBERRIES,
  TEMPOS,
  TOY_TRAIN,
  TRUCKS,
  allDigitRows,
  anuTotal,
  arrangements,
  chase,
  common,
  doubleEnds,
  evenRows,
  firstThreeDigit,
  jumpsTo,
  lands,
  onesOfRow,
  parts,
  perTray,
  pondLegs,
  takeAway,
  truthOf,
} from '@/lineart/lessons/class4/maths/ch9';

describeChapter(CHAPTER_9);

describe('class 4 maths chapter 9: the book’s answers', () => {
  it('animal jumps and common multiples (p. 128-130)', () => {
    expect(lands(JUMP.frog, 67)).toBe(false);
    expect(lands(JUMP.frog, 66)).toBe(true);
    expect(jumpsTo(JUMP.frog, 60)).toBe(20);
    expect(jumpsTo(JUMP.squirrel, 60)).toBe(15);
    expect(firstThreeDigit(JUMP.rabbit)).toBe(102);
    expect(jumpsTo(JUMP.rabbit, 102)).toBe(17);
    expect(jumpsTo(JUMP.rabbit, 48)).toBe(8);
    expect(jumpsTo(JUMP.kangaroo, 48)).toBe(6);
    expect(jumpsTo(JUMP.rabbit, 60)).toBe(10);
    expect(common(3, 4, 36)).toEqual([12, 24, 36]);
    expect(common(6, 8, 72)).toEqual([24, 48, 72]);
  });

  it('the cat catches the rat on 24 after 6 jumps', () => {
    const last = chase().at(-1);
    expect(last).toEqual({ jump: 6, cat: 24, rat: 24 });
  });

  it('Gulabo’s garden and Radha’s trays (p. 131-133)', () => {
    expect(LILY.flowers * LILY.petals).toBe(36);
    expect(HIBISCUS.seen / HIBISCUS.petals).toBe(16);
    expect(STRAWBERRIES.columns * STRAWBERRIES.perColumn).toBe(96);
    expect(perTray).toBe(18);
    expect(2 * perTray).toBe(36);
    expect(ORDER / perTray).toBe(6);
    expect(SQUARE * SQUARE).toBe(36);
    expect(arrangements(12)).toEqual([
      [1, 12],
      [2, 6],
      [3, 4],
      [4, 3],
      [6, 2],
      [12, 1],
    ]);
  });

  it('doubling and the multiplication chart (p. 133-136)', () => {
    expect([10, 51, 95, 150, 199, 425, 500].map(n => 2 * n)).toEqual([20, 102, 190, 300, 398, 850, 1000]);
    expect([46, 222, 410, 500].map(n => n / 2)).toEqual([23, 111, 205, 250]);
    expect([28, 56, 45, 17].map(n => (2 * n) % 10)).toEqual([6, 2, 0, 4]);
    expect(doubleEnds()).toEqual([0, 2, 4, 6, 8]);
    expect(evenRows()).toEqual([2, 4, 6, 8, 10]);
    expect(onesOfRow(8)).toEqual([8, 6, 4, 2, 0, 8, 6, 4, 2, 0]);
    expect([11, 12, 13].map(n => (n * 8) % 10)).toEqual([8, 6, 4]);
    expect(allDigitRows()).toEqual([1, 3, 7, 9]);
  });

  it('multiplying with tens and hundreds (p. 137-145)', () => {
    expect(parts(174)).toEqual([100, 70, 4]);
    expect(BOXES.boxes * BOXES.each).toBe(72);
    expect(CARTS.carts * CARTS.rods).toBe(184);
    expect(pondLegs).toBe(98);
    expect(AUTOS.autos * AUTOS.seats).toBe(1000);
    expect(KULHADS.boxes * KULHADS.each).toBe(1044);
    expect(PENCILS.students * PENCILS.each).toBe(930);
    expect(MELA.children * MELA.rupees).toBe(1170);
    expect(500 * 4).toBe(2000);
  });

  it('division by taking away groups (p. 140-147)', () => {
    expect([TEMPOS.quotient, TEMPOS.remainder]).toEqual([19, 1]);
    expect(TEMPOS.steps.map(s => s.used)).toEqual([30, 15, 9, 3]);
    expect([COWS.quotient, COWS.remainder]).toEqual([22, 0]);
    expect([SHUTTLES.quotient, SHUTTLES.remainder]).toEqual([12, 2]);
    expect([BOATS.quotient, BOATS.remainder]).toEqual([12, 0]);
    expect(MONEY.map(m => m.total / m.among)).toEqual([10, 300]);
    expect(TRUCKS.tyres / TRUCKS.each).toBe(10);
    expect(ANTS.legs / ANTS.each).toBe(100);
    expect(BANDS.bands / BANDS.each).toBe(200);
    expect(BUSES.children / BUSES.buses).toBe(35);
    expect(TOY_TRAIN.km * TOY_TRAIN.days).toBe(616);
    expect(takeAway(RAFTS.people, RAFTS.each, [30, 5, 2])).toMatchObject({ quotient: 37, remainder: 0 });
    expect(anuTotal).toBe(ANU.save * 6);
    expect([anuTotal, anuTotal / 6, anuTotal / 3]).toEqual([270, 45, 90]);
    expect([RAJU.tripsADay * 7, RAJU.tripsADay * 28]).toEqual([56, 224]);
  });

  it('always, sometimes or never true (p. 148)', () => {
    expect(STATEMENTS.map(s => truthOf(s.test))).toEqual(['always', 'never', 'sometimes', 'always', 'sometimes', 'never']);
  });
});
