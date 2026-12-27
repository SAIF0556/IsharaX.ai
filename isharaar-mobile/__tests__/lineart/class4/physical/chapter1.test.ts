import { describeChapter } from '../../_support/chapterChecks';
import { BM, CATCH_STEPS, CHAPTER_1, FIVE_MOVES, KICK_STEPS, OVERHEAD_STEPS, RACQUET_RECEIVE_STEPS, RECEIVE_STEPS, STRIKE_STEPS, THROW_STEPS } from '@/lineart/lessons/class4/physical/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 4 physical chapter 1 pictures', () => {
  it('names the five main movements of the unit', () => {
    expect(FIVE_MOVES.map(m => m.en)).toEqual(['Throw', 'Catch', 'Kick', 'Receive', 'Strike']);
  });
  it('teaches each skill in the book\'s numbered steps', () => {
    [THROW_STEPS, CATCH_STEPS, OVERHEAD_STEPS, KICK_STEPS, RECEIVE_STEPS, STRIKE_STEPS].forEach(s => expect(s).toHaveLength(4));
    expect(RACQUET_RECEIVE_STEPS).toHaveLength(3);
  });
  it('keeps the team sizes and distances of the How to play boxes', () => {
    expect(BM.reverseToss).toEqual({ team: 5, gap: 1, turns: 10 });
    expect(BM.throwBack).toEqual({ team: 10, jacks: 3 });
    expect(BM.conquer.team).toBe(BM.conquer.pairs * 2);
    expect(BM.baseball.bases).toBe(4);
    expect(BM.together.hits).toBe(50);
  });
});
