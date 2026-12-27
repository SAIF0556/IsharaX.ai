import { describeChapter } from '../../_support/chapterChecks';
import { BEAR_STEPS, BINDI_STEPS, CH2_GAMES, CHAPTER_2, HANKY_STEPS, MARBLE_STEPS, OG, PULL_STEPS, RAID_STEPS } from '@/lineart/lessons/class4/physical/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 4 physical chapter 2 pictures', () => {
  it('draws 12 of the 13 book games, in the book order, leaving out Tekeli Bhonga (OG 4)', () => {
    expect(CH2_GAMES).toHaveLength(12);
    expect(CH2_GAMES.map(g => g.og)).toEqual([1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
  });
  it('gives every game a lesson of its own', () => {
    expect(CHAPTER_2.lessons).toHaveLength(CH2_GAMES.length + 1);
  });
  it('keeps the numbers of the How to play boxes', () => {
    expect(OG.indur).toEqual({ min: 8, max: 10 });
    expect(OG.bindi.blocks).toBe(5);
    expect(OG.bindi.exact).toBeGreaterThan(OG.bindi.close);
    expect(OG.raidSeconds).toBe(30);
    expect(OG.turaiTeam).toBe(4);
  });
  it('has four cards in each order of play', () => {
    [MARBLE_STEPS, HANKY_STEPS, BEAR_STEPS, PULL_STEPS, BINDI_STEPS, RAID_STEPS].forEach(s => expect(s).toHaveLength(4));
  });
});
