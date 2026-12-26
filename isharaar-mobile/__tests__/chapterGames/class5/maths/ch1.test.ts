import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_1_GAMES, NEXT_IN } from '@/chapterGames/class5/maths/ch1';

describeChapterGames(CHAPTER_1_GAMES);

describe('the class 5 maths chapter 1 games follow the book', () => {
  it('continues each sequence by its own jump (p. 5)', () => {
    NEXT_IN.forEach(s => {
      const by = (s.shown[1] ?? 0) - (s.shown[0] ?? 0);
      expect(s.next).toBe((s.shown.at(-1) ?? 0) + by);
    });
  });
});
