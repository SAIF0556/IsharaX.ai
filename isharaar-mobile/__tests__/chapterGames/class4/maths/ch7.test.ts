import { describeChapterGames } from '../../_support/gameChecks';
import { BALANCE_ROUNDS, CHAPTER_7_GAMES, addRegroups, subRegroups } from '@/chapterGames/class4/maths/ch7';
import { balanceOf } from '@/lineart/lessons/class4/maths/ch7';

describeChapterGames(CHAPTER_7_GAMES);

describe('class 4 maths chapter 7 game facts', () => {
  it('gives the book’s balances for its first bills', () => {
    expect(BALANCE_ROUNDS.slice(0, 3).map(balanceOf)).toEqual([15, 65, 351]);
  });

  it('sorts the regrouping cards correctly', () => {
    expect([addRegroups(24, 28), addRegroups(438, 476), addRegroups(654, 95)]).toEqual([true, true, true]);
    expect([addRegroups(32, 47), addRegroups(435, 462), addRegroups(700, 289)]).toEqual([false, false, false]);
    expect([subRegroups(83, 46), subRegroups(763, 437), subRegroups(310, 179)]).toEqual([true, true, true]);
    expect([subRegroups(438, 215), subRegroups(345, 123), subRegroups(879, 53)]).toEqual([false, false, false]);
  });
});
