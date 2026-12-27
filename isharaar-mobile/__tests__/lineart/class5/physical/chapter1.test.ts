import { describeChapter } from '../../_support/chapterChecks';
import { BM, CATCH_STEPS, CHAPTER_1, COUNT_REP, FIVE_MOVES, KICK_STEPS, MOVE_CARDS, OVERHEAD_STEPS, RECEIVE_STEPS, STRIKE_STEPS, THROW_STEPS } from '@/lineart/lessons/class5/physical/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 5 physical chapter 1 pictures', () => {
  it('names the five key movements', () => {
    expect(FIVE_MOVES.map(m => m.en)).toEqual(['Throw', 'Catch', 'Kick', 'Receive', 'Strike']);
  });
  it('draws every BM game of the unit (BM 1 to 24) as its own lesson', () => {
    const titles = CHAPTER_1.lessons.map(l => l.title.en);
    for (let n = 1; n <= 24; n++) expect(titles.some(t => t.startsWith(`BM ${n}:`))).toBe(true);
  });
  it('counts Count and Rep down from 9 to 1', () => {
    expect(COUNT_REP.map(c => c.n)).toEqual([9, 8, 7, 6, 5, 4, 3, 2, 1]);
  });
  it('keeps the skill steps and the numbers of the How to play boxes', () => {
    expect(THROW_STEPS).toHaveLength(5);
    expect(CATCH_STEPS).toHaveLength(5);
    expect(STRIKE_STEPS).toHaveLength(5);
    [OVERHEAD_STEPS, KICK_STEPS, RECEIVE_STEPS].forEach(s => expect(s).toHaveLength(4));
    expect(MOVE_CARDS).toHaveLength(6);
    expect(BM.hush.holdSecs).toBe(3);
    expect(BM.hand.small).toBeGreaterThan(BM.hand.big);
    expect(BM.goals).toEqual({ boat: 20, tBalance: 20, jacks: 60 });
    expect(BM.circuit.sitUps).toBe(10);
  });
});
