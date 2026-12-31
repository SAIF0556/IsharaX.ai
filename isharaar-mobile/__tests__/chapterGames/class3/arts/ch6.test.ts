import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_6_GAMES } from '@/chapterGames/class3/arts/ch6';

describeChapterGames(CHAPTER_6_GAMES);

describe('class 3 arts chapter 6 games', () => {
  it('never show the words of the anthem', () => {
    const text = JSON.stringify(CHAPTER_6_GAMES).toLowerCase();
    ['jana', 'gana', 'adhinayaka', 'vidhata', 'jaya he'].forEach(w => expect(text).not.toContain(w));
  });
});
