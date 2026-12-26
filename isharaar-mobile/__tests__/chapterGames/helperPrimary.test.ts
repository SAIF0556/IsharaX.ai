// The Classes 1 to 5 worked example (docs/chapter-games-authoring.md section 7) passes the checks every chapter's
// games must pass: as Class 3, and re-labelled as Class 1 under the strictest limits. A stub passes as a stub.
import { describeChapterGames, EARLY_GAME_LIMITS, GAME_LIMITS, gameLimitsFor, PRIMARY_GAME_LIMITS } from './_support/gameChecks';
import { asClass, PRIMARY_FIXTURE } from './_support/fixturePrimary';
import { CHAPTER_5_GAMES } from '@/chapterGames/class3/maths/ch5';

describeChapterGames(PRIMARY_FIXTURE);
describeChapterGames(asClass(1, 2));
describeChapterGames({ ...CHAPTER_5_GAMES, games: [] });

describe('game limits by class', () => {
  it('keeps Class 6 as it was and gives Classes 1 to 5 shorter text and fewer cards', () => {
    expect(gameLimitsFor(6)).toMatchObject(GAME_LIMITS);
    expect(gameLimitsFor(6)).toMatchObject({ maxOptions: 4, maxPairs: 5, maxOrderItems: 6, maxBins: 3, maxSortItems: 10, pictureText: 11 });
    expect(gameLimitsFor(1)).toBe(EARLY_GAME_LIMITS);
    expect(gameLimitsFor(2)).toBe(EARLY_GAME_LIMITS);
    [3, 4, 5].forEach(k => expect(gameLimitsFor(k)).toBe(PRIMARY_GAME_LIMITS));
    expect(EARLY_GAME_LIMITS).toMatchObject({ question: 80, option: 30, why: 120, maxOptions: 3 });
    [EARLY_GAME_LIMITS, PRIMARY_GAME_LIMITS].forEach(l => expect(l).toMatchObject({ minGames: 5, minKinds: 4, minRounds: 5 }));
  });
});
