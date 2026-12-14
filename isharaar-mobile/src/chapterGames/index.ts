/**
 * Every chapter's games, by class, then subject, then chapter. One file per chapter:
 * `src/chapterGames/class<K>/<subject>/ch<N>.ts` exporting `CHAPTER_<N>_GAMES`. Only Class 6 has content now;
 * other classes show "coming soon".
 *
 * Each chapter file is loaded defensively: a file that throws while loading shows as a chapter with no
 * games (and is logged), and a game that cannot be played (an answer out of range, say) is dropped and
 * logged rather than shown. The tests import every chapter file directly, so such mistakes still fail the build.
 */
import { unplayableReason } from '@/chapterGames/engine';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';
import { errorField, log } from '@/lib/logger';
import { SUBJECT_IDS, type Subject } from '@/lineart/lessons/subjects';

export type { ChapterGame, ChapterGames, PlayableGame, SignMatchGame } from '@/chapterGames/types';

/** The classes the app knows about (the class picker shows them all; only some have games). */
export const GAME_CLASSES: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function loadGames(subject: Subject, chapter: number, get: () => ChapterGames): ChapterGames {
  const empty: ChapterGames = { klass: 6, subject, chapter, topicId: `class6.${subject}.${chapter}`, games: [] };
  let loaded: ChapterGames;
  try {
    loaded = get();
    if (!loaded || !Array.isArray(loaded.games)) {
      throw new Error('not a ChapterGames');
    }
  } catch (error) {
    log.error('chapter_games.load_failed', { subject, chapter, error: errorField(error) });
    return empty;
  }
  const seen = new Set<string>();
  const games = loaded.games.filter((game: ChapterGame) => {
    const reason = unplayableReason(game) ?? (seen.has(game.id) ? 'duplicate' : null);
    if (reason) {
      log.error('chapter_games.game_dropped', { subject, chapter, game: String(game?.id ?? ''), reason });
      return false;
    }
    seen.add(game.id);
    return true;
  });
  return games.length === loaded.games.length ? loaded : { ...loaded, games };
}

/** Class 6: every subject's chapters in book order. */
export const CLASS6_GAMES: Readonly<Record<Subject, readonly ChapterGames[]>> = {
  maths: [
    loadGames('maths', 1, () => require('@/chapterGames/class6/maths/ch1').CHAPTER_1_GAMES),
    loadGames('maths', 2, () => require('@/chapterGames/class6/maths/ch2').CHAPTER_2_GAMES),
    loadGames('maths', 3, () => require('@/chapterGames/class6/maths/ch3').CHAPTER_3_GAMES),
    loadGames('maths', 4, () => require('@/chapterGames/class6/maths/ch4').CHAPTER_4_GAMES),
    loadGames('maths', 5, () => require('@/chapterGames/class6/maths/ch5').CHAPTER_5_GAMES),
    loadGames('maths', 6, () => require('@/chapterGames/class6/maths/ch6').CHAPTER_6_GAMES),
    loadGames('maths', 7, () => require('@/chapterGames/class6/maths/ch7').CHAPTER_7_GAMES),
    loadGames('maths', 8, () => require('@/chapterGames/class6/maths/ch8').CHAPTER_8_GAMES),
    loadGames('maths', 9, () => require('@/chapterGames/class6/maths/ch9').CHAPTER_9_GAMES),
    loadGames('maths', 10, () => require('@/chapterGames/class6/maths/ch10').CHAPTER_10_GAMES),
  ],
  science: [
    loadGames('science', 1, () => require('@/chapterGames/class6/science/ch1').CHAPTER_1_GAMES),
    loadGames('science', 2, () => require('@/chapterGames/class6/science/ch2').CHAPTER_2_GAMES),
    loadGames('science', 3, () => require('@/chapterGames/class6/science/ch3').CHAPTER_3_GAMES),
    loadGames('science', 4, () => require('@/chapterGames/class6/science/ch4').CHAPTER_4_GAMES),
    loadGames('science', 5, () => require('@/chapterGames/class6/science/ch5').CHAPTER_5_GAMES),
    loadGames('science', 6, () => require('@/chapterGames/class6/science/ch6').CHAPTER_6_GAMES),
    loadGames('science', 7, () => require('@/chapterGames/class6/science/ch7').CHAPTER_7_GAMES),
    loadGames('science', 8, () => require('@/chapterGames/class6/science/ch8').CHAPTER_8_GAMES),
    loadGames('science', 9, () => require('@/chapterGames/class6/science/ch9').CHAPTER_9_GAMES),
    loadGames('science', 10, () => require('@/chapterGames/class6/science/ch10').CHAPTER_10_GAMES),
    loadGames('science', 11, () => require('@/chapterGames/class6/science/ch11').CHAPTER_11_GAMES),
    loadGames('science', 12, () => require('@/chapterGames/class6/science/ch12').CHAPTER_12_GAMES),
  ],
  social: [
    loadGames('social', 1, () => require('@/chapterGames/class6/social/ch1').CHAPTER_1_GAMES),
    loadGames('social', 2, () => require('@/chapterGames/class6/social/ch2').CHAPTER_2_GAMES),
    loadGames('social', 3, () => require('@/chapterGames/class6/social/ch3').CHAPTER_3_GAMES),
    loadGames('social', 4, () => require('@/chapterGames/class6/social/ch4').CHAPTER_4_GAMES),
    loadGames('social', 5, () => require('@/chapterGames/class6/social/ch5').CHAPTER_5_GAMES),
    loadGames('social', 6, () => require('@/chapterGames/class6/social/ch6').CHAPTER_6_GAMES),
    loadGames('social', 7, () => require('@/chapterGames/class6/social/ch7').CHAPTER_7_GAMES),
    loadGames('social', 8, () => require('@/chapterGames/class6/social/ch8').CHAPTER_8_GAMES),
    loadGames('social', 9, () => require('@/chapterGames/class6/social/ch9').CHAPTER_9_GAMES),
    loadGames('social', 10, () => require('@/chapterGames/class6/social/ch10').CHAPTER_10_GAMES),
    loadGames('social', 11, () => require('@/chapterGames/class6/social/ch11').CHAPTER_11_GAMES),
    loadGames('social', 12, () => require('@/chapterGames/class6/social/ch12').CHAPTER_12_GAMES),
    loadGames('social', 13, () => require('@/chapterGames/class6/social/ch13').CHAPTER_13_GAMES),
    loadGames('social', 14, () => require('@/chapterGames/class6/social/ch14').CHAPTER_14_GAMES),
  ],
  hindi: [
    loadGames('hindi', 1, () => require('@/chapterGames/class6/hindi/ch1').CHAPTER_1_GAMES),
    loadGames('hindi', 2, () => require('@/chapterGames/class6/hindi/ch2').CHAPTER_2_GAMES),
    loadGames('hindi', 3, () => require('@/chapterGames/class6/hindi/ch3').CHAPTER_3_GAMES),
    loadGames('hindi', 4, () => require('@/chapterGames/class6/hindi/ch4').CHAPTER_4_GAMES),
    loadGames('hindi', 5, () => require('@/chapterGames/class6/hindi/ch5').CHAPTER_5_GAMES),
    loadGames('hindi', 6, () => require('@/chapterGames/class6/hindi/ch6').CHAPTER_6_GAMES),
    loadGames('hindi', 7, () => require('@/chapterGames/class6/hindi/ch7').CHAPTER_7_GAMES),
    loadGames('hindi', 8, () => require('@/chapterGames/class6/hindi/ch8').CHAPTER_8_GAMES),
    loadGames('hindi', 9, () => require('@/chapterGames/class6/hindi/ch9').CHAPTER_9_GAMES),
    loadGames('hindi', 10, () => require('@/chapterGames/class6/hindi/ch10').CHAPTER_10_GAMES),
    loadGames('hindi', 11, () => require('@/chapterGames/class6/hindi/ch11').CHAPTER_11_GAMES),
    loadGames('hindi', 12, () => require('@/chapterGames/class6/hindi/ch12').CHAPTER_12_GAMES),
    loadGames('hindi', 13, () => require('@/chapterGames/class6/hindi/ch13').CHAPTER_13_GAMES),
  ],
  english: [
    loadGames('english', 1, () => require('@/chapterGames/class6/english/ch1').CHAPTER_1_GAMES),
    loadGames('english', 2, () => require('@/chapterGames/class6/english/ch2').CHAPTER_2_GAMES),
    loadGames('english', 3, () => require('@/chapterGames/class6/english/ch3').CHAPTER_3_GAMES),
    loadGames('english', 4, () => require('@/chapterGames/class6/english/ch4').CHAPTER_4_GAMES),
    loadGames('english', 5, () => require('@/chapterGames/class6/english/ch5').CHAPTER_5_GAMES),
  ],
  arts: [
    loadGames('arts', 1, () => require('@/chapterGames/class6/arts/ch1').CHAPTER_1_GAMES),
    loadGames('arts', 2, () => require('@/chapterGames/class6/arts/ch2').CHAPTER_2_GAMES),
    loadGames('arts', 3, () => require('@/chapterGames/class6/arts/ch3').CHAPTER_3_GAMES),
    loadGames('arts', 4, () => require('@/chapterGames/class6/arts/ch4').CHAPTER_4_GAMES),
    loadGames('arts', 5, () => require('@/chapterGames/class6/arts/ch5').CHAPTER_5_GAMES),
    loadGames('arts', 6, () => require('@/chapterGames/class6/arts/ch6').CHAPTER_6_GAMES),
    loadGames('arts', 7, () => require('@/chapterGames/class6/arts/ch7').CHAPTER_7_GAMES),
    loadGames('arts', 8, () => require('@/chapterGames/class6/arts/ch8').CHAPTER_8_GAMES),
    loadGames('arts', 9, () => require('@/chapterGames/class6/arts/ch9').CHAPTER_9_GAMES),
    loadGames('arts', 10, () => require('@/chapterGames/class6/arts/ch10').CHAPTER_10_GAMES),
    loadGames('arts', 11, () => require('@/chapterGames/class6/arts/ch11').CHAPTER_11_GAMES),
    loadGames('arts', 12, () => require('@/chapterGames/class6/arts/ch12').CHAPTER_12_GAMES),
    loadGames('arts', 13, () => require('@/chapterGames/class6/arts/ch13').CHAPTER_13_GAMES),
    loadGames('arts', 14, () => require('@/chapterGames/class6/arts/ch14').CHAPTER_14_GAMES),
    loadGames('arts', 15, () => require('@/chapterGames/class6/arts/ch15').CHAPTER_15_GAMES),
    loadGames('arts', 16, () => require('@/chapterGames/class6/arts/ch16').CHAPTER_16_GAMES),
    loadGames('arts', 17, () => require('@/chapterGames/class6/arts/ch17').CHAPTER_17_GAMES),
    loadGames('arts', 18, () => require('@/chapterGames/class6/arts/ch18').CHAPTER_18_GAMES),
    loadGames('arts', 19, () => require('@/chapterGames/class6/arts/ch19').CHAPTER_19_GAMES),
    loadGames('arts', 20, () => require('@/chapterGames/class6/arts/ch20').CHAPTER_20_GAMES),
    loadGames('arts', 21, () => require('@/chapterGames/class6/arts/ch21').CHAPTER_21_GAMES),
    loadGames('arts', 22, () => require('@/chapterGames/class6/arts/ch22').CHAPTER_22_GAMES),
  ],
  physical: [
    loadGames('physical', 1, () => require('@/chapterGames/class6/physical/ch1').CHAPTER_1_GAMES),
    loadGames('physical', 2, () => require('@/chapterGames/class6/physical/ch2').CHAPTER_2_GAMES),
    loadGames('physical', 3, () => require('@/chapterGames/class6/physical/ch3').CHAPTER_3_GAMES),
    loadGames('physical', 4, () => require('@/chapterGames/class6/physical/ch4').CHAPTER_4_GAMES),
    loadGames('physical', 5, () => require('@/chapterGames/class6/physical/ch5').CHAPTER_5_GAMES),
  ],
  vocational: [
    loadGames('vocational', 1, () => require('@/chapterGames/class6/vocational/ch1').CHAPTER_1_GAMES),
    loadGames('vocational', 2, () => require('@/chapterGames/class6/vocational/ch2').CHAPTER_2_GAMES),
    loadGames('vocational', 3, () => require('@/chapterGames/class6/vocational/ch3').CHAPTER_3_GAMES),
    loadGames('vocational', 4, () => require('@/chapterGames/class6/vocational/ch4').CHAPTER_4_GAMES),
    loadGames('vocational', 5, () => require('@/chapterGames/class6/vocational/ch5').CHAPTER_5_GAMES),
    loadGames('vocational', 6, () => require('@/chapterGames/class6/vocational/ch6').CHAPTER_6_GAMES),
  ],
};

const BY_CLASS: Readonly<Record<number, Readonly<Record<Subject, readonly ChapterGames[]>>>> = { 6: CLASS6_GAMES };

/** True when a class has any chapter entries at all (its subjects can be listed). */
export const classHasGames = (klass: number): boolean => Boolean(BY_CLASS[klass]);

/** The subjects of a class, in the usual order; empty for a class with no content yet. */
export const subjectsForClass = (klass: number): Subject[] => {
  const byClass = BY_CLASS[klass];
  return byClass ? SUBJECT_IDS.filter(s => (byClass[s]?.length ?? 0) > 0) : [];
};

/** A subject's chapters (with or without games yet) in a class. */
export const chapterGamesOf = (klass: number, subject: Subject): readonly ChapterGames[] => BY_CLASS[klass]?.[subject] ?? [];

/** One chapter's games. */
export const chapterGames = (klass: number, subject: Subject, chapter: number): ChapterGames | undefined =>
  chapterGamesOf(klass, subject).find(c => c.chapter === chapter);

/** Every chapter of every class, for tests and lookups. */
export const ALL_CHAPTER_GAMES: readonly ChapterGames[] = Object.values(BY_CLASS).flatMap(byClass => SUBJECT_IDS.flatMap(s => byClass[s] ?? []));

/** An authored game by id, with its chapter. */
export function gameById(id: string): { chapter: ChapterGames; game: ChapterGame } | undefined {
  for (const chapter of ALL_CHAPTER_GAMES) {
    const game = chapter.games.find(g => g.id === id);
    if (game) {
      return { chapter, game };
    }
  }
  return undefined;
}
