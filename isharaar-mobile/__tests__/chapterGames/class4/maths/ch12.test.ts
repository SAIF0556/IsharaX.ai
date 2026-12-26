import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_12_GAMES } from '@/chapterGames/class4/maths/ch12';
import type { FillBlankRound, OrderRound, QuizRound, TrueFalseRound } from '@/chapterGames/types';

describeChapterGames(CHAPTER_12_GAMES);

const game = (id: string) => {
  const g = CHAPTER_12_GAMES.games.find(x => x.id === id);
  if (!g) throw new Error(`missing game ${id}`);
  return g;
};
const answers = (id: string) => (game(id).rounds as Array<QuizRound | FillBlankRound>).map(r => r.options[r.answer]?.en);

describe('class 4 maths chapter 12 games: the book’s answers', () => {
  it('reads the clocks', () => {
    expect(answers('c4-maths-ch12-read-clock')).toEqual(['4:00', '5:35', '7:15', '10:45', '8:20', '8:50']);
  });
  it('fills times and dates', () => {
    expect(answers('c4-maths-ch12-time-fill')).toEqual(['9:45', '11:20 AM', '15:00', '8:00 PM', '28', '2028', 'Monday', '10:45 AM']);
  });
  it('orders Akira’s morning', () => {
    expect((game('c4-maths-ch12-order').rounds[0] as OrderRound).items.map(i => i.en)).toEqual(['leaves 8:00', 'reaches 8:15', 'assembly ends 8:30', 'dance ends 8:50']);
  });
  it('marks true and false', () => {
    expect((game('c4-maths-ch12-true-false').rounds as TrueFalseRound[]).map(r => r.isTrue)).toEqual([true, false, true, true, false, true, false, true]);
  });
});
