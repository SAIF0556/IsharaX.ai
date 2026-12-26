import { describeChapter } from '../../_support/chapterChecks';
import { BALLOONS_PER_TEAM, BODY_PARTS, CH3_GAMES, CHAPTER_3, scoopsBeforeMiss, SQUARES, STICK_STEPS, STRIKE_STEPS } from '@/lineart/lessons/class3/physical/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 3 physical chapter 3 pictures', () => {
  it('strikes in 4 steps and receives with a stick in 2', () => {
    expect(STRIKE_STEPS).toHaveLength(4);
    expect(STICK_STEPS).toHaveLength(2);
  });
  it('covers the six book games BM 13 to BM 18, one lesson each', () => {
    expect(CH3_GAMES).toHaveLength(6);
    expect(CHAPTER_3.lessons.filter(l => l.section === 'games')).toHaveLength(CH3_GAMES.length);
  });
  it('plays Strike the Balloon with five balloons a team and shows five body parts', () => {
    expect(BALLOONS_PER_TEAM).toBe(5);
    expect(BODY_PARTS.map(p => p.en)).toEqual(['Head', 'Shoulder', 'Chest', 'Hand', 'Thigh']);
  });
  it('counts scoops until the first miss', () => {
    expect(scoopsBeforeMiss([true, true, false, true])).toBe(2);
    expect(scoopsBeforeMiss([false])).toBe(0);
    expect(scoopsBeforeMiss(Array.from({ length: SQUARES }, () => true))).toBe(SQUARES);
  });
});
