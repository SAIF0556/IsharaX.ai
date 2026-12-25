import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_11_GAMES } from '@/chapterGames/class4/maths/ch11';
import type { FillBlankRound, QuizRound, SortRound, TrueFalseRound } from '@/chapterGames/types';

describeChapterGames(CHAPTER_11_GAMES);

const game = (id: string) => {
  const g = CHAPTER_11_GAMES.games.find(x => x.id === id);
  if (!g) throw new Error(`missing game ${id}`);
  return g;
};
const answers = (id: string) => (game(id).rounds as Array<QuizRound | FillBlankRound>).map(r => r.options[r.answer]?.en);

describe('class 4 maths chapter 11 games: the book’s answers', () => {
  it('counts lines of symmetry', () => {
    expect(answers('c4-maths-ch11-lines-quiz')).toEqual(['4', '2', '3', '1', '0', '6', '1']);
  });
  it('solves the mirror and fold puzzles', () => {
    expect(answers('c4-maths-ch11-mirror-fill')).toEqual(['1', '4', '4', '3', '6', '6', '6']);
    expect(answers('c4-maths-ch11-mirror-quiz')).toEqual(['2', '3', '1', '118', '111']);
  });
  it('sorts by the mirror', () => {
    const first = game('c4-maths-ch11-sort').rounds[0] as SortRound;
    expect(first.items.filter(i => i.bin === 0).map(i => i.text.en)).toEqual(['181', '808', '11', '1001']);
    const words = game('c4-maths-ch11-sort').rounds[1] as SortRound;
    expect(words.items.filter(i => i.bin === 0).map(i => i.text.en)).toEqual(['WOW', 'MOM', 'TOT']);
  });
  it('marks true and false', () => {
    expect((game('c4-maths-ch11-true-false').rounds as TrueFalseRound[]).map(r => r.isTrue)).toEqual([false, true, true, false, false, false, true]);
  });
});
