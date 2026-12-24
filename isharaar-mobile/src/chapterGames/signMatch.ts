/**
 * The sign game of a chapter ("Which word is this sign?"), built from the chapter's Signs Library topic.
 * Nobody writes it: it is offered for any chapter whose topic has at least `SIGN_MATCH_MIN` signs in the
 * learner's medium (Hindi medium: Hindi-titled signs only; English medium: English titles; never mixed,
 * docs/class-aware-learning.md section 5). Deterministic for a given list of signs.
 */
import { signMatchTitle } from '@/chapterGames/titles';
import type { SignMatchGame, Subject } from '@/chapterGames/types';
import type { LibraryRepo, LibraryVideo } from '@/data/repositories/libraryRepo';
import { seededRng } from '@/features/play/rng';
import { buildLibraryChoices } from '@/features/study/gamePool';
import { entriesFor, POOL_MINIMUM, POOL_PER_TOPIC, type PoolEntry } from '@/features/study/studyScope';
import { hashString } from '@/chapterGames/engine';
import { chapterIdPrefix } from '@/lineart/lessons/subjects';

/** Fewest different signs (four printed choices need four words). */
export const SIGN_MATCH_MIN = POOL_MINIMUM.library_choice;
/** Most rounds in one play. */
export const SIGN_MATCH_ROUNDS = 8;

/**
 * The stars key of a chapter's sign game: the chapter's id prefix + `signs` (`science-ch4-signs` in Class 6,
 * `c3-maths-ch4-signs` in Class 3). `klass` defaults to 6.
 */
export const signMatchId = (subject: Subject, chapter: number, klass = 6): string => `${chapterIdPrefix(klass, subject, chapter)}signs`;

/** The game for these signs, or null when there are too few. `klass` defaults to 6. */
export function buildSignMatch(subject: Subject, chapter: number, entries: readonly PoolEntry[], klass = 6): SignMatchGame | null {
  if (entries.length < SIGN_MATCH_MIN) {
    return null;
  }
  const id = signMatchId(subject, chapter, klass);
  const pool = { scope: { klass, medium: entries[0]?.lang ?? 'en', subjectId: subject }, entries: [...entries], chapterRestricted: false };
  const questions = buildLibraryChoices(pool, Math.min(SIGN_MATCH_ROUNDS, entries.length), seededRng(hashString(id)));
  if (questions.length === 0) {
    return null;
  }
  return {
    id,
    kind: 'sign_match',
    title: signMatchTitle,
    rounds: questions.map(q => ({ wordId: q.wordId, driveId: q.driveId, options: q.options, answerId: q.answerId })),
  };
}

/** The topic's signs in the medium (one per printed word). Empty when the library is missing or unreadable. */
export async function loadChapterSigns(
  library: Pick<LibraryRepo, 'videos'> | null | undefined,
  topicId: string,
  medium: 'hi' | 'en',
  subject: Subject,
): Promise<PoolEntry[]> {
  if (!library) {
    return [];
  }
  let videos: LibraryVideo[] = [];
  try {
    videos = await library.videos(topicId, 0, POOL_PER_TOPIC);
  } catch {
    return [];
  }
  return entriesFor(videos, medium, subject);
}
