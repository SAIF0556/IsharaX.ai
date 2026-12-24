/**
 * Every chapter's games, by class, then subject, then chapter. One file per chapter:
 * `src/chapterGames/class<K>/<subject>/ch<N>.ts` exporting `CHAPTER_<N>_GAMES`. Class 6 has content; Classes 1 to 5
 * have a stub for every chapter (shown as "coming soon" until written); Classes 7 to 10 have nothing yet.
 *
 * Each chapter file is loaded defensively: a file that throws while loading shows as a chapter with no
 * games (and is logged), and a game that cannot be played (an answer out of range, say, or an id without the
 * chapter's prefix) is dropped and logged rather than shown. The tests import every chapter file directly, so such
 * mistakes still fail the build.
 */
import { unplayableReason } from '@/chapterGames/engine';
import type { ChapterGame, ChapterGames } from '@/chapterGames/types';
import { errorField, log } from '@/lib/logger';
import { ALL_SUBJECT_IDS, chapterIdPrefix, topicIdOf, type Class6Subject, type Subject } from '@/lineart/lessons/subjects';

export type { ChapterGame, ChapterGames, PlayableGame, SignMatchGame } from '@/chapterGames/types';

/** The classes the app knows about (the class picker shows them all; only some have games). */
export const GAME_CLASSES: readonly number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function loadGames(klass: number, subject: Subject, chapter: number, get: () => ChapterGames): ChapterGames {
  const empty: ChapterGames = { klass, subject, chapter, topicId: topicIdOf(klass, subject, chapter), games: [] };
  let loaded: ChapterGames;
  try {
    loaded = get();
    if (!loaded || !Array.isArray(loaded.games)) {
      throw new Error('not a ChapterGames');
    }
  } catch (error) {
    log.error('chapter_games.load_failed', { klass, subject, chapter, error: errorField(error) });
    return empty;
  }
  const prefix = chapterIdPrefix(klass, subject, chapter);
  const seen = new Set<string>();
  const games = loaded.games.filter((game: ChapterGame) => {
    const reason = unplayableReason(game) ?? (game.id.startsWith(prefix) ? null : 'id') ?? (seen.has(game.id) ? 'duplicate' : null);
    if (reason) {
      log.error('chapter_games.game_dropped', { klass, subject, chapter, game: String(game?.id ?? ''), reason });
      return false;
    }
    seen.add(game.id);
    return true;
  });
  return games.length === loaded.games.length ? loaded : { ...loaded, games };
}

/** Class 6: every subject's chapters in book order. */
export const CLASS6_GAMES: Readonly<Record<Class6Subject, readonly ChapterGames[]>> = {
  maths: [
    loadGames(6, 'maths', 1, () => require('@/chapterGames/class6/maths/ch1').CHAPTER_1_GAMES),
    loadGames(6, 'maths', 2, () => require('@/chapterGames/class6/maths/ch2').CHAPTER_2_GAMES),
    loadGames(6, 'maths', 3, () => require('@/chapterGames/class6/maths/ch3').CHAPTER_3_GAMES),
    loadGames(6, 'maths', 4, () => require('@/chapterGames/class6/maths/ch4').CHAPTER_4_GAMES),
    loadGames(6, 'maths', 5, () => require('@/chapterGames/class6/maths/ch5').CHAPTER_5_GAMES),
    loadGames(6, 'maths', 6, () => require('@/chapterGames/class6/maths/ch6').CHAPTER_6_GAMES),
    loadGames(6, 'maths', 7, () => require('@/chapterGames/class6/maths/ch7').CHAPTER_7_GAMES),
    loadGames(6, 'maths', 8, () => require('@/chapterGames/class6/maths/ch8').CHAPTER_8_GAMES),
    loadGames(6, 'maths', 9, () => require('@/chapterGames/class6/maths/ch9').CHAPTER_9_GAMES),
    loadGames(6, 'maths', 10, () => require('@/chapterGames/class6/maths/ch10').CHAPTER_10_GAMES),
  ],
  science: [
    loadGames(6, 'science', 1, () => require('@/chapterGames/class6/science/ch1').CHAPTER_1_GAMES),
    loadGames(6, 'science', 2, () => require('@/chapterGames/class6/science/ch2').CHAPTER_2_GAMES),
    loadGames(6, 'science', 3, () => require('@/chapterGames/class6/science/ch3').CHAPTER_3_GAMES),
    loadGames(6, 'science', 4, () => require('@/chapterGames/class6/science/ch4').CHAPTER_4_GAMES),
    loadGames(6, 'science', 5, () => require('@/chapterGames/class6/science/ch5').CHAPTER_5_GAMES),
    loadGames(6, 'science', 6, () => require('@/chapterGames/class6/science/ch6').CHAPTER_6_GAMES),
    loadGames(6, 'science', 7, () => require('@/chapterGames/class6/science/ch7').CHAPTER_7_GAMES),
    loadGames(6, 'science', 8, () => require('@/chapterGames/class6/science/ch8').CHAPTER_8_GAMES),
    loadGames(6, 'science', 9, () => require('@/chapterGames/class6/science/ch9').CHAPTER_9_GAMES),
    loadGames(6, 'science', 10, () => require('@/chapterGames/class6/science/ch10').CHAPTER_10_GAMES),
    loadGames(6, 'science', 11, () => require('@/chapterGames/class6/science/ch11').CHAPTER_11_GAMES),
    loadGames(6, 'science', 12, () => require('@/chapterGames/class6/science/ch12').CHAPTER_12_GAMES),
  ],
  social: [
    loadGames(6, 'social', 1, () => require('@/chapterGames/class6/social/ch1').CHAPTER_1_GAMES),
    loadGames(6, 'social', 2, () => require('@/chapterGames/class6/social/ch2').CHAPTER_2_GAMES),
    loadGames(6, 'social', 3, () => require('@/chapterGames/class6/social/ch3').CHAPTER_3_GAMES),
    loadGames(6, 'social', 4, () => require('@/chapterGames/class6/social/ch4').CHAPTER_4_GAMES),
    loadGames(6, 'social', 5, () => require('@/chapterGames/class6/social/ch5').CHAPTER_5_GAMES),
    loadGames(6, 'social', 6, () => require('@/chapterGames/class6/social/ch6').CHAPTER_6_GAMES),
    loadGames(6, 'social', 7, () => require('@/chapterGames/class6/social/ch7').CHAPTER_7_GAMES),
    loadGames(6, 'social', 8, () => require('@/chapterGames/class6/social/ch8').CHAPTER_8_GAMES),
    loadGames(6, 'social', 9, () => require('@/chapterGames/class6/social/ch9').CHAPTER_9_GAMES),
    loadGames(6, 'social', 10, () => require('@/chapterGames/class6/social/ch10').CHAPTER_10_GAMES),
    loadGames(6, 'social', 11, () => require('@/chapterGames/class6/social/ch11').CHAPTER_11_GAMES),
    loadGames(6, 'social', 12, () => require('@/chapterGames/class6/social/ch12').CHAPTER_12_GAMES),
    loadGames(6, 'social', 13, () => require('@/chapterGames/class6/social/ch13').CHAPTER_13_GAMES),
    loadGames(6, 'social', 14, () => require('@/chapterGames/class6/social/ch14').CHAPTER_14_GAMES),
  ],
  hindi: [
    loadGames(6, 'hindi', 1, () => require('@/chapterGames/class6/hindi/ch1').CHAPTER_1_GAMES),
    loadGames(6, 'hindi', 2, () => require('@/chapterGames/class6/hindi/ch2').CHAPTER_2_GAMES),
    loadGames(6, 'hindi', 3, () => require('@/chapterGames/class6/hindi/ch3').CHAPTER_3_GAMES),
    loadGames(6, 'hindi', 4, () => require('@/chapterGames/class6/hindi/ch4').CHAPTER_4_GAMES),
    loadGames(6, 'hindi', 5, () => require('@/chapterGames/class6/hindi/ch5').CHAPTER_5_GAMES),
    loadGames(6, 'hindi', 6, () => require('@/chapterGames/class6/hindi/ch6').CHAPTER_6_GAMES),
    loadGames(6, 'hindi', 7, () => require('@/chapterGames/class6/hindi/ch7').CHAPTER_7_GAMES),
    loadGames(6, 'hindi', 8, () => require('@/chapterGames/class6/hindi/ch8').CHAPTER_8_GAMES),
    loadGames(6, 'hindi', 9, () => require('@/chapterGames/class6/hindi/ch9').CHAPTER_9_GAMES),
    loadGames(6, 'hindi', 10, () => require('@/chapterGames/class6/hindi/ch10').CHAPTER_10_GAMES),
    loadGames(6, 'hindi', 11, () => require('@/chapterGames/class6/hindi/ch11').CHAPTER_11_GAMES),
    loadGames(6, 'hindi', 12, () => require('@/chapterGames/class6/hindi/ch12').CHAPTER_12_GAMES),
    loadGames(6, 'hindi', 13, () => require('@/chapterGames/class6/hindi/ch13').CHAPTER_13_GAMES),
  ],
  english: [
    loadGames(6, 'english', 1, () => require('@/chapterGames/class6/english/ch1').CHAPTER_1_GAMES),
    loadGames(6, 'english', 2, () => require('@/chapterGames/class6/english/ch2').CHAPTER_2_GAMES),
    loadGames(6, 'english', 3, () => require('@/chapterGames/class6/english/ch3').CHAPTER_3_GAMES),
    loadGames(6, 'english', 4, () => require('@/chapterGames/class6/english/ch4').CHAPTER_4_GAMES),
    loadGames(6, 'english', 5, () => require('@/chapterGames/class6/english/ch5').CHAPTER_5_GAMES),
  ],
  arts: [
    loadGames(6, 'arts', 1, () => require('@/chapterGames/class6/arts/ch1').CHAPTER_1_GAMES),
    loadGames(6, 'arts', 2, () => require('@/chapterGames/class6/arts/ch2').CHAPTER_2_GAMES),
    loadGames(6, 'arts', 3, () => require('@/chapterGames/class6/arts/ch3').CHAPTER_3_GAMES),
    loadGames(6, 'arts', 4, () => require('@/chapterGames/class6/arts/ch4').CHAPTER_4_GAMES),
    loadGames(6, 'arts', 5, () => require('@/chapterGames/class6/arts/ch5').CHAPTER_5_GAMES),
    loadGames(6, 'arts', 6, () => require('@/chapterGames/class6/arts/ch6').CHAPTER_6_GAMES),
    loadGames(6, 'arts', 7, () => require('@/chapterGames/class6/arts/ch7').CHAPTER_7_GAMES),
    loadGames(6, 'arts', 8, () => require('@/chapterGames/class6/arts/ch8').CHAPTER_8_GAMES),
    loadGames(6, 'arts', 9, () => require('@/chapterGames/class6/arts/ch9').CHAPTER_9_GAMES),
    loadGames(6, 'arts', 10, () => require('@/chapterGames/class6/arts/ch10').CHAPTER_10_GAMES),
    loadGames(6, 'arts', 11, () => require('@/chapterGames/class6/arts/ch11').CHAPTER_11_GAMES),
    loadGames(6, 'arts', 12, () => require('@/chapterGames/class6/arts/ch12').CHAPTER_12_GAMES),
    loadGames(6, 'arts', 13, () => require('@/chapterGames/class6/arts/ch13').CHAPTER_13_GAMES),
    loadGames(6, 'arts', 14, () => require('@/chapterGames/class6/arts/ch14').CHAPTER_14_GAMES),
    loadGames(6, 'arts', 15, () => require('@/chapterGames/class6/arts/ch15').CHAPTER_15_GAMES),
    loadGames(6, 'arts', 16, () => require('@/chapterGames/class6/arts/ch16').CHAPTER_16_GAMES),
    loadGames(6, 'arts', 17, () => require('@/chapterGames/class6/arts/ch17').CHAPTER_17_GAMES),
    loadGames(6, 'arts', 18, () => require('@/chapterGames/class6/arts/ch18').CHAPTER_18_GAMES),
    loadGames(6, 'arts', 19, () => require('@/chapterGames/class6/arts/ch19').CHAPTER_19_GAMES),
    loadGames(6, 'arts', 20, () => require('@/chapterGames/class6/arts/ch20').CHAPTER_20_GAMES),
    loadGames(6, 'arts', 21, () => require('@/chapterGames/class6/arts/ch21').CHAPTER_21_GAMES),
    loadGames(6, 'arts', 22, () => require('@/chapterGames/class6/arts/ch22').CHAPTER_22_GAMES),
  ],
  physical: [
    loadGames(6, 'physical', 1, () => require('@/chapterGames/class6/physical/ch1').CHAPTER_1_GAMES),
    loadGames(6, 'physical', 2, () => require('@/chapterGames/class6/physical/ch2').CHAPTER_2_GAMES),
    loadGames(6, 'physical', 3, () => require('@/chapterGames/class6/physical/ch3').CHAPTER_3_GAMES),
    loadGames(6, 'physical', 4, () => require('@/chapterGames/class6/physical/ch4').CHAPTER_4_GAMES),
    loadGames(6, 'physical', 5, () => require('@/chapterGames/class6/physical/ch5').CHAPTER_5_GAMES),
  ],
  vocational: [
    loadGames(6, 'vocational', 1, () => require('@/chapterGames/class6/vocational/ch1').CHAPTER_1_GAMES),
    loadGames(6, 'vocational', 2, () => require('@/chapterGames/class6/vocational/ch2').CHAPTER_2_GAMES),
    loadGames(6, 'vocational', 3, () => require('@/chapterGames/class6/vocational/ch3').CHAPTER_3_GAMES),
    loadGames(6, 'vocational', 4, () => require('@/chapterGames/class6/vocational/ch4').CHAPTER_4_GAMES),
    loadGames(6, 'vocational', 5, () => require('@/chapterGames/class6/vocational/ch5').CHAPTER_5_GAMES),
    loadGames(6, 'vocational', 6, () => require('@/chapterGames/class6/vocational/ch6').CHAPTER_6_GAMES),
  ],
};

/** Class 1: every subject's chapters in book order (stubs until written). */
export const CLASS1_GAMES: Readonly<Partial<Record<Subject, readonly ChapterGames[]>>> = {
  maths: [
    loadGames(1, 'maths', 1, () => require('@/chapterGames/class1/maths/ch1').CHAPTER_1_GAMES),
    loadGames(1, 'maths', 2, () => require('@/chapterGames/class1/maths/ch2').CHAPTER_2_GAMES),
    loadGames(1, 'maths', 3, () => require('@/chapterGames/class1/maths/ch3').CHAPTER_3_GAMES),
    loadGames(1, 'maths', 4, () => require('@/chapterGames/class1/maths/ch4').CHAPTER_4_GAMES),
    loadGames(1, 'maths', 5, () => require('@/chapterGames/class1/maths/ch5').CHAPTER_5_GAMES),
    loadGames(1, 'maths', 6, () => require('@/chapterGames/class1/maths/ch6').CHAPTER_6_GAMES),
    loadGames(1, 'maths', 7, () => require('@/chapterGames/class1/maths/ch7').CHAPTER_7_GAMES),
    loadGames(1, 'maths', 8, () => require('@/chapterGames/class1/maths/ch8').CHAPTER_8_GAMES),
    loadGames(1, 'maths', 9, () => require('@/chapterGames/class1/maths/ch9').CHAPTER_9_GAMES),
    loadGames(1, 'maths', 10, () => require('@/chapterGames/class1/maths/ch10').CHAPTER_10_GAMES),
    loadGames(1, 'maths', 11, () => require('@/chapterGames/class1/maths/ch11').CHAPTER_11_GAMES),
    loadGames(1, 'maths', 12, () => require('@/chapterGames/class1/maths/ch12').CHAPTER_12_GAMES),
    loadGames(1, 'maths', 13, () => require('@/chapterGames/class1/maths/ch13').CHAPTER_13_GAMES),
  ],
  hindi: [
    loadGames(1, 'hindi', 1, () => require('@/chapterGames/class1/hindi/ch1').CHAPTER_1_GAMES),
    loadGames(1, 'hindi', 2, () => require('@/chapterGames/class1/hindi/ch2').CHAPTER_2_GAMES),
    loadGames(1, 'hindi', 3, () => require('@/chapterGames/class1/hindi/ch3').CHAPTER_3_GAMES),
    loadGames(1, 'hindi', 4, () => require('@/chapterGames/class1/hindi/ch4').CHAPTER_4_GAMES),
    loadGames(1, 'hindi', 5, () => require('@/chapterGames/class1/hindi/ch5').CHAPTER_5_GAMES),
    loadGames(1, 'hindi', 6, () => require('@/chapterGames/class1/hindi/ch6').CHAPTER_6_GAMES),
    loadGames(1, 'hindi', 7, () => require('@/chapterGames/class1/hindi/ch7').CHAPTER_7_GAMES),
    loadGames(1, 'hindi', 8, () => require('@/chapterGames/class1/hindi/ch8').CHAPTER_8_GAMES),
    loadGames(1, 'hindi', 9, () => require('@/chapterGames/class1/hindi/ch9').CHAPTER_9_GAMES),
    loadGames(1, 'hindi', 10, () => require('@/chapterGames/class1/hindi/ch10').CHAPTER_10_GAMES),
    loadGames(1, 'hindi', 11, () => require('@/chapterGames/class1/hindi/ch11').CHAPTER_11_GAMES),
    loadGames(1, 'hindi', 12, () => require('@/chapterGames/class1/hindi/ch12').CHAPTER_12_GAMES),
    loadGames(1, 'hindi', 13, () => require('@/chapterGames/class1/hindi/ch13').CHAPTER_13_GAMES),
    loadGames(1, 'hindi', 14, () => require('@/chapterGames/class1/hindi/ch14').CHAPTER_14_GAMES),
    loadGames(1, 'hindi', 15, () => require('@/chapterGames/class1/hindi/ch15').CHAPTER_15_GAMES),
    loadGames(1, 'hindi', 16, () => require('@/chapterGames/class1/hindi/ch16').CHAPTER_16_GAMES),
    loadGames(1, 'hindi', 17, () => require('@/chapterGames/class1/hindi/ch17').CHAPTER_17_GAMES),
    loadGames(1, 'hindi', 18, () => require('@/chapterGames/class1/hindi/ch18').CHAPTER_18_GAMES),
    loadGames(1, 'hindi', 19, () => require('@/chapterGames/class1/hindi/ch19').CHAPTER_19_GAMES),
  ],
  english: [
    loadGames(1, 'english', 1, () => require('@/chapterGames/class1/english/ch1').CHAPTER_1_GAMES),
    loadGames(1, 'english', 2, () => require('@/chapterGames/class1/english/ch2').CHAPTER_2_GAMES),
    loadGames(1, 'english', 3, () => require('@/chapterGames/class1/english/ch3').CHAPTER_3_GAMES),
    loadGames(1, 'english', 4, () => require('@/chapterGames/class1/english/ch4').CHAPTER_4_GAMES),
    loadGames(1, 'english', 5, () => require('@/chapterGames/class1/english/ch5').CHAPTER_5_GAMES),
    loadGames(1, 'english', 6, () => require('@/chapterGames/class1/english/ch6').CHAPTER_6_GAMES),
    loadGames(1, 'english', 7, () => require('@/chapterGames/class1/english/ch7').CHAPTER_7_GAMES),
    loadGames(1, 'english', 8, () => require('@/chapterGames/class1/english/ch8').CHAPTER_8_GAMES),
    loadGames(1, 'english', 9, () => require('@/chapterGames/class1/english/ch9').CHAPTER_9_GAMES),
  ],
};

/** Class 2: every subject's chapters in book order (stubs until written). */
export const CLASS2_GAMES: Readonly<Partial<Record<Subject, readonly ChapterGames[]>>> = {
  maths: [
    loadGames(2, 'maths', 1, () => require('@/chapterGames/class2/maths/ch1').CHAPTER_1_GAMES),
    loadGames(2, 'maths', 2, () => require('@/chapterGames/class2/maths/ch2').CHAPTER_2_GAMES),
    loadGames(2, 'maths', 3, () => require('@/chapterGames/class2/maths/ch3').CHAPTER_3_GAMES),
    loadGames(2, 'maths', 4, () => require('@/chapterGames/class2/maths/ch4').CHAPTER_4_GAMES),
    loadGames(2, 'maths', 5, () => require('@/chapterGames/class2/maths/ch5').CHAPTER_5_GAMES),
    loadGames(2, 'maths', 6, () => require('@/chapterGames/class2/maths/ch6').CHAPTER_6_GAMES),
    loadGames(2, 'maths', 7, () => require('@/chapterGames/class2/maths/ch7').CHAPTER_7_GAMES),
    loadGames(2, 'maths', 8, () => require('@/chapterGames/class2/maths/ch8').CHAPTER_8_GAMES),
    loadGames(2, 'maths', 9, () => require('@/chapterGames/class2/maths/ch9').CHAPTER_9_GAMES),
    loadGames(2, 'maths', 10, () => require('@/chapterGames/class2/maths/ch10').CHAPTER_10_GAMES),
    loadGames(2, 'maths', 11, () => require('@/chapterGames/class2/maths/ch11').CHAPTER_11_GAMES),
  ],
  hindi: [
    loadGames(2, 'hindi', 1, () => require('@/chapterGames/class2/hindi/ch1').CHAPTER_1_GAMES),
    loadGames(2, 'hindi', 2, () => require('@/chapterGames/class2/hindi/ch2').CHAPTER_2_GAMES),
    loadGames(2, 'hindi', 3, () => require('@/chapterGames/class2/hindi/ch3').CHAPTER_3_GAMES),
    loadGames(2, 'hindi', 4, () => require('@/chapterGames/class2/hindi/ch4').CHAPTER_4_GAMES),
    loadGames(2, 'hindi', 5, () => require('@/chapterGames/class2/hindi/ch5').CHAPTER_5_GAMES),
    loadGames(2, 'hindi', 6, () => require('@/chapterGames/class2/hindi/ch6').CHAPTER_6_GAMES),
    loadGames(2, 'hindi', 7, () => require('@/chapterGames/class2/hindi/ch7').CHAPTER_7_GAMES),
    loadGames(2, 'hindi', 8, () => require('@/chapterGames/class2/hindi/ch8').CHAPTER_8_GAMES),
    loadGames(2, 'hindi', 9, () => require('@/chapterGames/class2/hindi/ch9').CHAPTER_9_GAMES),
    loadGames(2, 'hindi', 10, () => require('@/chapterGames/class2/hindi/ch10').CHAPTER_10_GAMES),
    loadGames(2, 'hindi', 11, () => require('@/chapterGames/class2/hindi/ch11').CHAPTER_11_GAMES),
    loadGames(2, 'hindi', 12, () => require('@/chapterGames/class2/hindi/ch12').CHAPTER_12_GAMES),
    loadGames(2, 'hindi', 13, () => require('@/chapterGames/class2/hindi/ch13').CHAPTER_13_GAMES),
    loadGames(2, 'hindi', 14, () => require('@/chapterGames/class2/hindi/ch14').CHAPTER_14_GAMES),
    loadGames(2, 'hindi', 15, () => require('@/chapterGames/class2/hindi/ch15').CHAPTER_15_GAMES),
    loadGames(2, 'hindi', 16, () => require('@/chapterGames/class2/hindi/ch16').CHAPTER_16_GAMES),
    loadGames(2, 'hindi', 17, () => require('@/chapterGames/class2/hindi/ch17').CHAPTER_17_GAMES),
    loadGames(2, 'hindi', 18, () => require('@/chapterGames/class2/hindi/ch18').CHAPTER_18_GAMES),
    loadGames(2, 'hindi', 19, () => require('@/chapterGames/class2/hindi/ch19').CHAPTER_19_GAMES),
    loadGames(2, 'hindi', 20, () => require('@/chapterGames/class2/hindi/ch20').CHAPTER_20_GAMES),
    loadGames(2, 'hindi', 21, () => require('@/chapterGames/class2/hindi/ch21').CHAPTER_21_GAMES),
    loadGames(2, 'hindi', 22, () => require('@/chapterGames/class2/hindi/ch22').CHAPTER_22_GAMES),
    loadGames(2, 'hindi', 23, () => require('@/chapterGames/class2/hindi/ch23').CHAPTER_23_GAMES),
    loadGames(2, 'hindi', 24, () => require('@/chapterGames/class2/hindi/ch24').CHAPTER_24_GAMES),
    loadGames(2, 'hindi', 25, () => require('@/chapterGames/class2/hindi/ch25').CHAPTER_25_GAMES),
    loadGames(2, 'hindi', 26, () => require('@/chapterGames/class2/hindi/ch26').CHAPTER_26_GAMES),
  ],
  english: [
    loadGames(2, 'english', 1, () => require('@/chapterGames/class2/english/ch1').CHAPTER_1_GAMES),
    loadGames(2, 'english', 2, () => require('@/chapterGames/class2/english/ch2').CHAPTER_2_GAMES),
    loadGames(2, 'english', 3, () => require('@/chapterGames/class2/english/ch3').CHAPTER_3_GAMES),
    loadGames(2, 'english', 4, () => require('@/chapterGames/class2/english/ch4').CHAPTER_4_GAMES),
    loadGames(2, 'english', 5, () => require('@/chapterGames/class2/english/ch5').CHAPTER_5_GAMES),
    loadGames(2, 'english', 6, () => require('@/chapterGames/class2/english/ch6').CHAPTER_6_GAMES),
    loadGames(2, 'english', 7, () => require('@/chapterGames/class2/english/ch7').CHAPTER_7_GAMES),
    loadGames(2, 'english', 8, () => require('@/chapterGames/class2/english/ch8').CHAPTER_8_GAMES),
    loadGames(2, 'english', 9, () => require('@/chapterGames/class2/english/ch9').CHAPTER_9_GAMES),
    loadGames(2, 'english', 10, () => require('@/chapterGames/class2/english/ch10').CHAPTER_10_GAMES),
    loadGames(2, 'english', 11, () => require('@/chapterGames/class2/english/ch11').CHAPTER_11_GAMES),
    loadGames(2, 'english', 12, () => require('@/chapterGames/class2/english/ch12').CHAPTER_12_GAMES),
    loadGames(2, 'english', 13, () => require('@/chapterGames/class2/english/ch13').CHAPTER_13_GAMES),
  ],
};

/** Class 3: every subject's chapters in book order (stubs until written). */
export const CLASS3_GAMES: Readonly<Partial<Record<Subject, readonly ChapterGames[]>>> = {
  maths: [
    loadGames(3, 'maths', 1, () => require('@/chapterGames/class3/maths/ch1').CHAPTER_1_GAMES),
    loadGames(3, 'maths', 2, () => require('@/chapterGames/class3/maths/ch2').CHAPTER_2_GAMES),
    loadGames(3, 'maths', 3, () => require('@/chapterGames/class3/maths/ch3').CHAPTER_3_GAMES),
    loadGames(3, 'maths', 4, () => require('@/chapterGames/class3/maths/ch4').CHAPTER_4_GAMES),
    loadGames(3, 'maths', 5, () => require('@/chapterGames/class3/maths/ch5').CHAPTER_5_GAMES),
    loadGames(3, 'maths', 6, () => require('@/chapterGames/class3/maths/ch6').CHAPTER_6_GAMES),
    loadGames(3, 'maths', 7, () => require('@/chapterGames/class3/maths/ch7').CHAPTER_7_GAMES),
    loadGames(3, 'maths', 8, () => require('@/chapterGames/class3/maths/ch8').CHAPTER_8_GAMES),
    loadGames(3, 'maths', 9, () => require('@/chapterGames/class3/maths/ch9').CHAPTER_9_GAMES),
    loadGames(3, 'maths', 10, () => require('@/chapterGames/class3/maths/ch10').CHAPTER_10_GAMES),
    loadGames(3, 'maths', 11, () => require('@/chapterGames/class3/maths/ch11').CHAPTER_11_GAMES),
    loadGames(3, 'maths', 12, () => require('@/chapterGames/class3/maths/ch12').CHAPTER_12_GAMES),
    loadGames(3, 'maths', 13, () => require('@/chapterGames/class3/maths/ch13').CHAPTER_13_GAMES),
    loadGames(3, 'maths', 14, () => require('@/chapterGames/class3/maths/ch14').CHAPTER_14_GAMES),
  ],
  evs: [
    loadGames(3, 'evs', 1, () => require('@/chapterGames/class3/evs/ch1').CHAPTER_1_GAMES),
    loadGames(3, 'evs', 2, () => require('@/chapterGames/class3/evs/ch2').CHAPTER_2_GAMES),
    loadGames(3, 'evs', 3, () => require('@/chapterGames/class3/evs/ch3').CHAPTER_3_GAMES),
    loadGames(3, 'evs', 4, () => require('@/chapterGames/class3/evs/ch4').CHAPTER_4_GAMES),
    loadGames(3, 'evs', 5, () => require('@/chapterGames/class3/evs/ch5').CHAPTER_5_GAMES),
    loadGames(3, 'evs', 6, () => require('@/chapterGames/class3/evs/ch6').CHAPTER_6_GAMES),
    loadGames(3, 'evs', 7, () => require('@/chapterGames/class3/evs/ch7').CHAPTER_7_GAMES),
    loadGames(3, 'evs', 8, () => require('@/chapterGames/class3/evs/ch8').CHAPTER_8_GAMES),
    loadGames(3, 'evs', 9, () => require('@/chapterGames/class3/evs/ch9').CHAPTER_9_GAMES),
    loadGames(3, 'evs', 10, () => require('@/chapterGames/class3/evs/ch10').CHAPTER_10_GAMES),
    loadGames(3, 'evs', 11, () => require('@/chapterGames/class3/evs/ch11').CHAPTER_11_GAMES),
    loadGames(3, 'evs', 12, () => require('@/chapterGames/class3/evs/ch12').CHAPTER_12_GAMES),
  ],
  hindi: [
    loadGames(3, 'hindi', 1, () => require('@/chapterGames/class3/hindi/ch1').CHAPTER_1_GAMES),
    loadGames(3, 'hindi', 2, () => require('@/chapterGames/class3/hindi/ch2').CHAPTER_2_GAMES),
    loadGames(3, 'hindi', 3, () => require('@/chapterGames/class3/hindi/ch3').CHAPTER_3_GAMES),
    loadGames(3, 'hindi', 4, () => require('@/chapterGames/class3/hindi/ch4').CHAPTER_4_GAMES),
    loadGames(3, 'hindi', 5, () => require('@/chapterGames/class3/hindi/ch5').CHAPTER_5_GAMES),
    loadGames(3, 'hindi', 6, () => require('@/chapterGames/class3/hindi/ch6').CHAPTER_6_GAMES),
    loadGames(3, 'hindi', 7, () => require('@/chapterGames/class3/hindi/ch7').CHAPTER_7_GAMES),
    loadGames(3, 'hindi', 8, () => require('@/chapterGames/class3/hindi/ch8').CHAPTER_8_GAMES),
    loadGames(3, 'hindi', 9, () => require('@/chapterGames/class3/hindi/ch9').CHAPTER_9_GAMES),
    loadGames(3, 'hindi', 10, () => require('@/chapterGames/class3/hindi/ch10').CHAPTER_10_GAMES),
    loadGames(3, 'hindi', 11, () => require('@/chapterGames/class3/hindi/ch11').CHAPTER_11_GAMES),
    loadGames(3, 'hindi', 12, () => require('@/chapterGames/class3/hindi/ch12').CHAPTER_12_GAMES),
    loadGames(3, 'hindi', 13, () => require('@/chapterGames/class3/hindi/ch13').CHAPTER_13_GAMES),
    loadGames(3, 'hindi', 14, () => require('@/chapterGames/class3/hindi/ch14').CHAPTER_14_GAMES),
    loadGames(3, 'hindi', 15, () => require('@/chapterGames/class3/hindi/ch15').CHAPTER_15_GAMES),
    loadGames(3, 'hindi', 16, () => require('@/chapterGames/class3/hindi/ch16').CHAPTER_16_GAMES),
    loadGames(3, 'hindi', 17, () => require('@/chapterGames/class3/hindi/ch17').CHAPTER_17_GAMES),
    loadGames(3, 'hindi', 18, () => require('@/chapterGames/class3/hindi/ch18').CHAPTER_18_GAMES),
  ],
  english: [
    loadGames(3, 'english', 1, () => require('@/chapterGames/class3/english/ch1').CHAPTER_1_GAMES),
    loadGames(3, 'english', 2, () => require('@/chapterGames/class3/english/ch2').CHAPTER_2_GAMES),
    loadGames(3, 'english', 3, () => require('@/chapterGames/class3/english/ch3').CHAPTER_3_GAMES),
    loadGames(3, 'english', 4, () => require('@/chapterGames/class3/english/ch4').CHAPTER_4_GAMES),
    loadGames(3, 'english', 5, () => require('@/chapterGames/class3/english/ch5').CHAPTER_5_GAMES),
    loadGames(3, 'english', 6, () => require('@/chapterGames/class3/english/ch6').CHAPTER_6_GAMES),
    loadGames(3, 'english', 7, () => require('@/chapterGames/class3/english/ch7').CHAPTER_7_GAMES),
    loadGames(3, 'english', 8, () => require('@/chapterGames/class3/english/ch8').CHAPTER_8_GAMES),
    loadGames(3, 'english', 9, () => require('@/chapterGames/class3/english/ch9').CHAPTER_9_GAMES),
    loadGames(3, 'english', 10, () => require('@/chapterGames/class3/english/ch10').CHAPTER_10_GAMES),
    loadGames(3, 'english', 11, () => require('@/chapterGames/class3/english/ch11').CHAPTER_11_GAMES),
    loadGames(3, 'english', 12, () => require('@/chapterGames/class3/english/ch12').CHAPTER_12_GAMES),
  ],
  arts: [
    loadGames(3, 'arts', 1, () => require('@/chapterGames/class3/arts/ch1').CHAPTER_1_GAMES),
    loadGames(3, 'arts', 2, () => require('@/chapterGames/class3/arts/ch2').CHAPTER_2_GAMES),
    loadGames(3, 'arts', 3, () => require('@/chapterGames/class3/arts/ch3').CHAPTER_3_GAMES),
    loadGames(3, 'arts', 4, () => require('@/chapterGames/class3/arts/ch4').CHAPTER_4_GAMES),
    loadGames(3, 'arts', 5, () => require('@/chapterGames/class3/arts/ch5').CHAPTER_5_GAMES),
    loadGames(3, 'arts', 6, () => require('@/chapterGames/class3/arts/ch6').CHAPTER_6_GAMES),
    loadGames(3, 'arts', 7, () => require('@/chapterGames/class3/arts/ch7').CHAPTER_7_GAMES),
    loadGames(3, 'arts', 8, () => require('@/chapterGames/class3/arts/ch8').CHAPTER_8_GAMES),
    loadGames(3, 'arts', 9, () => require('@/chapterGames/class3/arts/ch9').CHAPTER_9_GAMES),
    loadGames(3, 'arts', 10, () => require('@/chapterGames/class3/arts/ch10').CHAPTER_10_GAMES),
    loadGames(3, 'arts', 11, () => require('@/chapterGames/class3/arts/ch11').CHAPTER_11_GAMES),
    loadGames(3, 'arts', 12, () => require('@/chapterGames/class3/arts/ch12').CHAPTER_12_GAMES),
    loadGames(3, 'arts', 13, () => require('@/chapterGames/class3/arts/ch13').CHAPTER_13_GAMES),
    loadGames(3, 'arts', 14, () => require('@/chapterGames/class3/arts/ch14').CHAPTER_14_GAMES),
    loadGames(3, 'arts', 15, () => require('@/chapterGames/class3/arts/ch15').CHAPTER_15_GAMES),
    loadGames(3, 'arts', 16, () => require('@/chapterGames/class3/arts/ch16').CHAPTER_16_GAMES),
    loadGames(3, 'arts', 17, () => require('@/chapterGames/class3/arts/ch17').CHAPTER_17_GAMES),
    loadGames(3, 'arts', 18, () => require('@/chapterGames/class3/arts/ch18').CHAPTER_18_GAMES),
    loadGames(3, 'arts', 19, () => require('@/chapterGames/class3/arts/ch19').CHAPTER_19_GAMES),
    loadGames(3, 'arts', 20, () => require('@/chapterGames/class3/arts/ch20').CHAPTER_20_GAMES),
  ],
  physical: [
    loadGames(3, 'physical', 1, () => require('@/chapterGames/class3/physical/ch1').CHAPTER_1_GAMES),
    loadGames(3, 'physical', 2, () => require('@/chapterGames/class3/physical/ch2').CHAPTER_2_GAMES),
    loadGames(3, 'physical', 3, () => require('@/chapterGames/class3/physical/ch3').CHAPTER_3_GAMES),
    loadGames(3, 'physical', 4, () => require('@/chapterGames/class3/physical/ch4').CHAPTER_4_GAMES),
    loadGames(3, 'physical', 5, () => require('@/chapterGames/class3/physical/ch5').CHAPTER_5_GAMES),
    loadGames(3, 'physical', 6, () => require('@/chapterGames/class3/physical/ch6').CHAPTER_6_GAMES),
    loadGames(3, 'physical', 7, () => require('@/chapterGames/class3/physical/ch7').CHAPTER_7_GAMES),
  ],
};

/** Class 4: every subject's chapters in book order (stubs until written). */
export const CLASS4_GAMES: Readonly<Partial<Record<Subject, readonly ChapterGames[]>>> = {
  maths: [
    loadGames(4, 'maths', 1, () => require('@/chapterGames/class4/maths/ch1').CHAPTER_1_GAMES),
    loadGames(4, 'maths', 2, () => require('@/chapterGames/class4/maths/ch2').CHAPTER_2_GAMES),
    loadGames(4, 'maths', 3, () => require('@/chapterGames/class4/maths/ch3').CHAPTER_3_GAMES),
    loadGames(4, 'maths', 4, () => require('@/chapterGames/class4/maths/ch4').CHAPTER_4_GAMES),
    loadGames(4, 'maths', 5, () => require('@/chapterGames/class4/maths/ch5').CHAPTER_5_GAMES),
    loadGames(4, 'maths', 6, () => require('@/chapterGames/class4/maths/ch6').CHAPTER_6_GAMES),
    loadGames(4, 'maths', 7, () => require('@/chapterGames/class4/maths/ch7').CHAPTER_7_GAMES),
    loadGames(4, 'maths', 8, () => require('@/chapterGames/class4/maths/ch8').CHAPTER_8_GAMES),
    loadGames(4, 'maths', 9, () => require('@/chapterGames/class4/maths/ch9').CHAPTER_9_GAMES),
    loadGames(4, 'maths', 10, () => require('@/chapterGames/class4/maths/ch10').CHAPTER_10_GAMES),
    loadGames(4, 'maths', 11, () => require('@/chapterGames/class4/maths/ch11').CHAPTER_11_GAMES),
    loadGames(4, 'maths', 12, () => require('@/chapterGames/class4/maths/ch12').CHAPTER_12_GAMES),
    loadGames(4, 'maths', 13, () => require('@/chapterGames/class4/maths/ch13').CHAPTER_13_GAMES),
    loadGames(4, 'maths', 14, () => require('@/chapterGames/class4/maths/ch14').CHAPTER_14_GAMES),
  ],
  evs: [
    loadGames(4, 'evs', 1, () => require('@/chapterGames/class4/evs/ch1').CHAPTER_1_GAMES),
    loadGames(4, 'evs', 2, () => require('@/chapterGames/class4/evs/ch2').CHAPTER_2_GAMES),
    loadGames(4, 'evs', 3, () => require('@/chapterGames/class4/evs/ch3').CHAPTER_3_GAMES),
    loadGames(4, 'evs', 4, () => require('@/chapterGames/class4/evs/ch4').CHAPTER_4_GAMES),
    loadGames(4, 'evs', 5, () => require('@/chapterGames/class4/evs/ch5').CHAPTER_5_GAMES),
    loadGames(4, 'evs', 6, () => require('@/chapterGames/class4/evs/ch6').CHAPTER_6_GAMES),
    loadGames(4, 'evs', 7, () => require('@/chapterGames/class4/evs/ch7').CHAPTER_7_GAMES),
    loadGames(4, 'evs', 8, () => require('@/chapterGames/class4/evs/ch8').CHAPTER_8_GAMES),
    loadGames(4, 'evs', 9, () => require('@/chapterGames/class4/evs/ch9').CHAPTER_9_GAMES),
    loadGames(4, 'evs', 10, () => require('@/chapterGames/class4/evs/ch10').CHAPTER_10_GAMES),
  ],
  hindi: [
    loadGames(4, 'hindi', 1, () => require('@/chapterGames/class4/hindi/ch1').CHAPTER_1_GAMES),
    loadGames(4, 'hindi', 2, () => require('@/chapterGames/class4/hindi/ch2').CHAPTER_2_GAMES),
    loadGames(4, 'hindi', 3, () => require('@/chapterGames/class4/hindi/ch3').CHAPTER_3_GAMES),
    loadGames(4, 'hindi', 4, () => require('@/chapterGames/class4/hindi/ch4').CHAPTER_4_GAMES),
    loadGames(4, 'hindi', 5, () => require('@/chapterGames/class4/hindi/ch5').CHAPTER_5_GAMES),
    loadGames(4, 'hindi', 6, () => require('@/chapterGames/class4/hindi/ch6').CHAPTER_6_GAMES),
    loadGames(4, 'hindi', 7, () => require('@/chapterGames/class4/hindi/ch7').CHAPTER_7_GAMES),
    loadGames(4, 'hindi', 8, () => require('@/chapterGames/class4/hindi/ch8').CHAPTER_8_GAMES),
    loadGames(4, 'hindi', 9, () => require('@/chapterGames/class4/hindi/ch9').CHAPTER_9_GAMES),
    loadGames(4, 'hindi', 10, () => require('@/chapterGames/class4/hindi/ch10').CHAPTER_10_GAMES),
    loadGames(4, 'hindi', 11, () => require('@/chapterGames/class4/hindi/ch11').CHAPTER_11_GAMES),
    loadGames(4, 'hindi', 12, () => require('@/chapterGames/class4/hindi/ch12').CHAPTER_12_GAMES),
    loadGames(4, 'hindi', 13, () => require('@/chapterGames/class4/hindi/ch13').CHAPTER_13_GAMES),
  ],
  english: [
    loadGames(4, 'english', 1, () => require('@/chapterGames/class4/english/ch1').CHAPTER_1_GAMES),
    loadGames(4, 'english', 2, () => require('@/chapterGames/class4/english/ch2').CHAPTER_2_GAMES),
    loadGames(4, 'english', 3, () => require('@/chapterGames/class4/english/ch3').CHAPTER_3_GAMES),
    loadGames(4, 'english', 4, () => require('@/chapterGames/class4/english/ch4').CHAPTER_4_GAMES),
    loadGames(4, 'english', 5, () => require('@/chapterGames/class4/english/ch5').CHAPTER_5_GAMES),
    loadGames(4, 'english', 6, () => require('@/chapterGames/class4/english/ch6').CHAPTER_6_GAMES),
    loadGames(4, 'english', 7, () => require('@/chapterGames/class4/english/ch7').CHAPTER_7_GAMES),
    loadGames(4, 'english', 8, () => require('@/chapterGames/class4/english/ch8').CHAPTER_8_GAMES),
    loadGames(4, 'english', 9, () => require('@/chapterGames/class4/english/ch9').CHAPTER_9_GAMES),
    loadGames(4, 'english', 10, () => require('@/chapterGames/class4/english/ch10').CHAPTER_10_GAMES),
    loadGames(4, 'english', 11, () => require('@/chapterGames/class4/english/ch11').CHAPTER_11_GAMES),
    loadGames(4, 'english', 12, () => require('@/chapterGames/class4/english/ch12').CHAPTER_12_GAMES),
  ],
  arts: [
    loadGames(4, 'arts', 1, () => require('@/chapterGames/class4/arts/ch1').CHAPTER_1_GAMES),
    loadGames(4, 'arts', 2, () => require('@/chapterGames/class4/arts/ch2').CHAPTER_2_GAMES),
    loadGames(4, 'arts', 3, () => require('@/chapterGames/class4/arts/ch3').CHAPTER_3_GAMES),
    loadGames(4, 'arts', 4, () => require('@/chapterGames/class4/arts/ch4').CHAPTER_4_GAMES),
    loadGames(4, 'arts', 5, () => require('@/chapterGames/class4/arts/ch5').CHAPTER_5_GAMES),
    loadGames(4, 'arts', 6, () => require('@/chapterGames/class4/arts/ch6').CHAPTER_6_GAMES),
    loadGames(4, 'arts', 7, () => require('@/chapterGames/class4/arts/ch7').CHAPTER_7_GAMES),
    loadGames(4, 'arts', 8, () => require('@/chapterGames/class4/arts/ch8').CHAPTER_8_GAMES),
    loadGames(4, 'arts', 9, () => require('@/chapterGames/class4/arts/ch9').CHAPTER_9_GAMES),
    loadGames(4, 'arts', 10, () => require('@/chapterGames/class4/arts/ch10').CHAPTER_10_GAMES),
    loadGames(4, 'arts', 11, () => require('@/chapterGames/class4/arts/ch11').CHAPTER_11_GAMES),
    loadGames(4, 'arts', 12, () => require('@/chapterGames/class4/arts/ch12').CHAPTER_12_GAMES),
    loadGames(4, 'arts', 13, () => require('@/chapterGames/class4/arts/ch13').CHAPTER_13_GAMES),
    loadGames(4, 'arts', 14, () => require('@/chapterGames/class4/arts/ch14').CHAPTER_14_GAMES),
    loadGames(4, 'arts', 15, () => require('@/chapterGames/class4/arts/ch15').CHAPTER_15_GAMES),
    loadGames(4, 'arts', 16, () => require('@/chapterGames/class4/arts/ch16').CHAPTER_16_GAMES),
    loadGames(4, 'arts', 17, () => require('@/chapterGames/class4/arts/ch17').CHAPTER_17_GAMES),
    loadGames(4, 'arts', 18, () => require('@/chapterGames/class4/arts/ch18').CHAPTER_18_GAMES),
  ],
  physical: [
    loadGames(4, 'physical', 1, () => require('@/chapterGames/class4/physical/ch1').CHAPTER_1_GAMES),
    loadGames(4, 'physical', 2, () => require('@/chapterGames/class4/physical/ch2').CHAPTER_2_GAMES),
    loadGames(4, 'physical', 3, () => require('@/chapterGames/class4/physical/ch3').CHAPTER_3_GAMES),
  ],
};

/** Class 5: every subject's chapters in book order (stubs until written). */
export const CLASS5_GAMES: Readonly<Partial<Record<Subject, readonly ChapterGames[]>>> = {
  maths: [
    loadGames(5, 'maths', 1, () => require('@/chapterGames/class5/maths/ch1').CHAPTER_1_GAMES),
    loadGames(5, 'maths', 2, () => require('@/chapterGames/class5/maths/ch2').CHAPTER_2_GAMES),
    loadGames(5, 'maths', 3, () => require('@/chapterGames/class5/maths/ch3').CHAPTER_3_GAMES),
    loadGames(5, 'maths', 4, () => require('@/chapterGames/class5/maths/ch4').CHAPTER_4_GAMES),
    loadGames(5, 'maths', 5, () => require('@/chapterGames/class5/maths/ch5').CHAPTER_5_GAMES),
    loadGames(5, 'maths', 6, () => require('@/chapterGames/class5/maths/ch6').CHAPTER_6_GAMES),
    loadGames(5, 'maths', 7, () => require('@/chapterGames/class5/maths/ch7').CHAPTER_7_GAMES),
    loadGames(5, 'maths', 8, () => require('@/chapterGames/class5/maths/ch8').CHAPTER_8_GAMES),
    loadGames(5, 'maths', 9, () => require('@/chapterGames/class5/maths/ch9').CHAPTER_9_GAMES),
    loadGames(5, 'maths', 10, () => require('@/chapterGames/class5/maths/ch10').CHAPTER_10_GAMES),
    loadGames(5, 'maths', 11, () => require('@/chapterGames/class5/maths/ch11').CHAPTER_11_GAMES),
    loadGames(5, 'maths', 12, () => require('@/chapterGames/class5/maths/ch12').CHAPTER_12_GAMES),
    loadGames(5, 'maths', 13, () => require('@/chapterGames/class5/maths/ch13').CHAPTER_13_GAMES),
    loadGames(5, 'maths', 14, () => require('@/chapterGames/class5/maths/ch14').CHAPTER_14_GAMES),
    loadGames(5, 'maths', 15, () => require('@/chapterGames/class5/maths/ch15').CHAPTER_15_GAMES),
  ],
  evs: [
    loadGames(5, 'evs', 1, () => require('@/chapterGames/class5/evs/ch1').CHAPTER_1_GAMES),
    loadGames(5, 'evs', 2, () => require('@/chapterGames/class5/evs/ch2').CHAPTER_2_GAMES),
    loadGames(5, 'evs', 3, () => require('@/chapterGames/class5/evs/ch3').CHAPTER_3_GAMES),
    loadGames(5, 'evs', 4, () => require('@/chapterGames/class5/evs/ch4').CHAPTER_4_GAMES),
    loadGames(5, 'evs', 5, () => require('@/chapterGames/class5/evs/ch5').CHAPTER_5_GAMES),
    loadGames(5, 'evs', 6, () => require('@/chapterGames/class5/evs/ch6').CHAPTER_6_GAMES),
    loadGames(5, 'evs', 7, () => require('@/chapterGames/class5/evs/ch7').CHAPTER_7_GAMES),
    loadGames(5, 'evs', 8, () => require('@/chapterGames/class5/evs/ch8').CHAPTER_8_GAMES),
    loadGames(5, 'evs', 9, () => require('@/chapterGames/class5/evs/ch9').CHAPTER_9_GAMES),
    loadGames(5, 'evs', 10, () => require('@/chapterGames/class5/evs/ch10').CHAPTER_10_GAMES),
  ],
  hindi: [
    loadGames(5, 'hindi', 1, () => require('@/chapterGames/class5/hindi/ch1').CHAPTER_1_GAMES),
    loadGames(5, 'hindi', 2, () => require('@/chapterGames/class5/hindi/ch2').CHAPTER_2_GAMES),
    loadGames(5, 'hindi', 3, () => require('@/chapterGames/class5/hindi/ch3').CHAPTER_3_GAMES),
    loadGames(5, 'hindi', 4, () => require('@/chapterGames/class5/hindi/ch4').CHAPTER_4_GAMES),
    loadGames(5, 'hindi', 5, () => require('@/chapterGames/class5/hindi/ch5').CHAPTER_5_GAMES),
    loadGames(5, 'hindi', 6, () => require('@/chapterGames/class5/hindi/ch6').CHAPTER_6_GAMES),
    loadGames(5, 'hindi', 7, () => require('@/chapterGames/class5/hindi/ch7').CHAPTER_7_GAMES),
    loadGames(5, 'hindi', 8, () => require('@/chapterGames/class5/hindi/ch8').CHAPTER_8_GAMES),
    loadGames(5, 'hindi', 9, () => require('@/chapterGames/class5/hindi/ch9').CHAPTER_9_GAMES),
    loadGames(5, 'hindi', 10, () => require('@/chapterGames/class5/hindi/ch10').CHAPTER_10_GAMES),
    loadGames(5, 'hindi', 11, () => require('@/chapterGames/class5/hindi/ch11').CHAPTER_11_GAMES),
    loadGames(5, 'hindi', 12, () => require('@/chapterGames/class5/hindi/ch12').CHAPTER_12_GAMES),
  ],
  english: [
    loadGames(5, 'english', 1, () => require('@/chapterGames/class5/english/ch1').CHAPTER_1_GAMES),
    loadGames(5, 'english', 2, () => require('@/chapterGames/class5/english/ch2').CHAPTER_2_GAMES),
    loadGames(5, 'english', 3, () => require('@/chapterGames/class5/english/ch3').CHAPTER_3_GAMES),
    loadGames(5, 'english', 4, () => require('@/chapterGames/class5/english/ch4').CHAPTER_4_GAMES),
    loadGames(5, 'english', 5, () => require('@/chapterGames/class5/english/ch5').CHAPTER_5_GAMES),
    loadGames(5, 'english', 6, () => require('@/chapterGames/class5/english/ch6').CHAPTER_6_GAMES),
    loadGames(5, 'english', 7, () => require('@/chapterGames/class5/english/ch7').CHAPTER_7_GAMES),
    loadGames(5, 'english', 8, () => require('@/chapterGames/class5/english/ch8').CHAPTER_8_GAMES),
    loadGames(5, 'english', 9, () => require('@/chapterGames/class5/english/ch9').CHAPTER_9_GAMES),
    loadGames(5, 'english', 10, () => require('@/chapterGames/class5/english/ch10').CHAPTER_10_GAMES),
  ],
  arts: [
    loadGames(5, 'arts', 1, () => require('@/chapterGames/class5/arts/ch1').CHAPTER_1_GAMES),
    loadGames(5, 'arts', 2, () => require('@/chapterGames/class5/arts/ch2').CHAPTER_2_GAMES),
    loadGames(5, 'arts', 3, () => require('@/chapterGames/class5/arts/ch3').CHAPTER_3_GAMES),
    loadGames(5, 'arts', 4, () => require('@/chapterGames/class5/arts/ch4').CHAPTER_4_GAMES),
    loadGames(5, 'arts', 5, () => require('@/chapterGames/class5/arts/ch5').CHAPTER_5_GAMES),
    loadGames(5, 'arts', 6, () => require('@/chapterGames/class5/arts/ch6').CHAPTER_6_GAMES),
    loadGames(5, 'arts', 7, () => require('@/chapterGames/class5/arts/ch7').CHAPTER_7_GAMES),
    loadGames(5, 'arts', 8, () => require('@/chapterGames/class5/arts/ch8').CHAPTER_8_GAMES),
    loadGames(5, 'arts', 9, () => require('@/chapterGames/class5/arts/ch9').CHAPTER_9_GAMES),
    loadGames(5, 'arts', 10, () => require('@/chapterGames/class5/arts/ch10').CHAPTER_10_GAMES),
    loadGames(5, 'arts', 11, () => require('@/chapterGames/class5/arts/ch11').CHAPTER_11_GAMES),
    loadGames(5, 'arts', 12, () => require('@/chapterGames/class5/arts/ch12').CHAPTER_12_GAMES),
    loadGames(5, 'arts', 13, () => require('@/chapterGames/class5/arts/ch13').CHAPTER_13_GAMES),
    loadGames(5, 'arts', 14, () => require('@/chapterGames/class5/arts/ch14').CHAPTER_14_GAMES),
    loadGames(5, 'arts', 15, () => require('@/chapterGames/class5/arts/ch15').CHAPTER_15_GAMES),
    loadGames(5, 'arts', 16, () => require('@/chapterGames/class5/arts/ch16').CHAPTER_16_GAMES),
    loadGames(5, 'arts', 17, () => require('@/chapterGames/class5/arts/ch17').CHAPTER_17_GAMES),
    loadGames(5, 'arts', 18, () => require('@/chapterGames/class5/arts/ch18').CHAPTER_18_GAMES),
    loadGames(5, 'arts', 19, () => require('@/chapterGames/class5/arts/ch19').CHAPTER_19_GAMES),
  ],
  physical: [
    loadGames(5, 'physical', 1, () => require('@/chapterGames/class5/physical/ch1').CHAPTER_1_GAMES),
    loadGames(5, 'physical', 2, () => require('@/chapterGames/class5/physical/ch2').CHAPTER_2_GAMES),
    loadGames(5, 'physical', 3, () => require('@/chapterGames/class5/physical/ch3').CHAPTER_3_GAMES),
  ],
};

const BY_CLASS: Readonly<Record<number, Readonly<Partial<Record<Subject, readonly ChapterGames[]>>>>> = {
  1: CLASS1_GAMES,
  2: CLASS2_GAMES,
  3: CLASS3_GAMES,
  4: CLASS4_GAMES,
  5: CLASS5_GAMES,
  6: CLASS6_GAMES,
};

/** True when a class has any chapter entries at all (its subjects can be listed). */
export const classHasGames = (klass: number): boolean => Boolean(BY_CLASS[klass]);

/** The subjects of a class, in the usual order; empty for a class with no content yet. */
export const subjectsForClass = (klass: number): Subject[] => {
  const byClass = BY_CLASS[klass];
  return byClass ? ALL_SUBJECT_IDS.filter(s => (byClass[s]?.length ?? 0) > 0) : [];
};

/** A subject's chapters (with or without games yet) in a class. */
export const chapterGamesOf = (klass: number, subject: Subject): readonly ChapterGames[] => BY_CLASS[klass]?.[subject] ?? [];

/** One chapter's games. */
export const chapterGames = (klass: number, subject: Subject, chapter: number): ChapterGames | undefined =>
  chapterGamesOf(klass, subject).find(c => c.chapter === chapter);

/** Every chapter of every class, for tests and lookups. */
export const ALL_CHAPTER_GAMES: readonly ChapterGames[] = Object.values(BY_CLASS).flatMap(byClass => ALL_SUBJECT_IDS.flatMap(s => byClass[s] ?? []));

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
