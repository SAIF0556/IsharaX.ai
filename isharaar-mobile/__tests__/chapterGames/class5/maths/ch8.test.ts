import { describeChapterGames } from '../../_support/gameChecks';
import {
  BUTTERMILK,
  CHAPTER_8_GAMES,
  COMPARE,
  GLASSES,
  GROCERY,
  JUICE,
  LANGAR,
  OIL,
  RIYA_AARAV,
  SCRAP,
  costOf,
  scrapPay,
} from '@/chapterGames/class5/maths/ch8';
import { sign } from '@/lineart/lessons/class5/maths/ch5';

describeChapterGames(CHAPTER_8_GAMES);

describe('class 5 maths chapter 8 game facts', () => {
  it('compare signs (p. 107, 109, 116)', () => {
    expect(COMPARE.map(([, a, , b]) => sign(a, b))).toEqual(['>', '=', '>', '=', '>', '<', '<', '=', '>', '>', '<']);
  });

  it('grocery bill and scrap dealer (p. 112-113)', () => {
    expect(GROCERY.map(([, g, r]) => costOf(g, r))).toEqual([750, 290, 225, 252, 240, 70]);
    expect(SCRAP.map(scrapPay)).toEqual([128, 400, 60]);
  });

  it('the gurdwara kitchen (p. 111)', () => {
    expect(LANGAR.bought - LANGAR.used + LANGAR.more).toBe(75225);
  });

  it('liquid stories (p. 118)', () => {
    expect(RIYA_AARAV.riya - RIYA_AARAV.aarav).toBe(1750);
    expect(GLASSES.n * GLASSES.each).toBe(2880);
    expect(GLASSES.n * GLASSES.each + GLASSES.left).toBe(3000);
    expect(JUICE.can / JUICE.glass).toBe(20);
    expect(JUICE.can - JUICE.served * JUICE.glass).toBe(2500);
    expect(OIL.total / OIL.cans).toBe(1200);
    expect(BUTTERMILK.each * BUTTERMILK.n).toBe(8600);
  });
});
