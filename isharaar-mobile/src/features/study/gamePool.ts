/**
 * Turns a study pool (signs from the learner's class and subject) into what each game needs, and
 * decides when a pool is too small. Pure: no database, no screen.
 */
import type { Word } from '@/data/repositories/wordsRepo';
import type { LibraryChoiceQuestion } from '@/features/play/gameEngine';
import { shuffle, type Rng } from '@/features/play/rng';
import { isSpellableText, POOL_MINIMUM, type PoolEntry, type StudyPool } from '@/features/study/studyScope';
import type { StudyMedium } from '@/features/library/studyChoice';

/**
 * A pool entry as a `Word` with no local media, so the fingerspelling games can use it. The spelled
 * text is the English word; a Hindi entry without an English gloss is not spellable and is dropped.
 */
export function entryToWord(entry: PoolEntry): Word {
  return {
    id: entry.id,
    lemmaEn: entry.english || entry.label,
    lemmaHi: entry.lang === 'hi' ? entry.label : null,
    categoryId: entry.subjectId,
    signVideo: null,
    signWebp: null,
    signDurationMs: null,
    picture: null,
    regionTag: 'standard',
  };
}

/** Pool words whose English text can be fingerspelled (one word, letters and digits only). */
export function spellableWords(pool: StudyPool): Word[] {
  return pool.entries.filter(e => isSpellableText(e.english)).map(entryToWord);
}

/** Words of the learner's medium only: in Hindi medium a word with no Hindi form is left out. */
export function inMedium<T extends Pick<Word, 'lemmaHi'>>(words: readonly T[], medium: StudyMedium | null): T[] {
  return medium === 'hi' ? words.filter(w => Boolean(w.lemmaHi)) : [...words];
}

/**
 * Installed-pack words that are also in the pool (same English word, or the same Hindi word), so the
 * picture and sign-clip games can use class words once packs carry them.
 */
export function matchPackWords(pool: StudyPool, packWords: readonly Word[]): Word[] {
  const english = new Set(pool.entries.map(e => e.english.toLowerCase()).filter(Boolean));
  const hindi = new Set(pool.entries.filter(e => e.lang === 'hi').map(e => e.label));
  return packWords.filter(w => english.has(w.lemmaEn.toLowerCase()) || (w.lemmaHi !== null && hindi.has(w.lemmaHi)));
}

/**
 * Chooses the candidates for a game that needs local media. Pool matches come first; when there are
 * fewer than the game's minimum, the learner's own words and then the starter pack are added behind
 * them (the fallback). `usedFallback` says which happened.
 */
export function scopedCandidates(
  game: keyof typeof POOL_MINIMUM,
  matched: readonly Word[],
  own: readonly Word[],
  starter: readonly Word[],
): { words: Word[]; usedFallback: boolean } {
  if (matched.length >= POOL_MINIMUM[game]) {
    return { words: [...matched], usedFallback: false };
  }
  const seen = new Set<string>();
  const words = [...matched, ...own, ...starter].filter(w => (seen.has(w.id) ? false : (seen.add(w.id), true)));
  return { words, usedFallback: true };
}

export const LIBRARY_CHOICE_OPTIONS = 4;

/** Sign-to-word questions over the pool, or [] when it has fewer than four different words. */
export function buildLibraryChoices(pool: StudyPool, count: number, rng: Rng, prefer: ReadonlySet<string> = new Set()): LibraryChoiceQuestion[] {
  const entries = pool.entries;
  if (entries.length < POOL_MINIMUM.library_choice) {
    return [];
  }
  const ordered = [...shuffle(entries.filter(e => prefer.has(e.id)), rng), ...shuffle(entries.filter(e => !prefer.has(e.id)), rng)];
  return ordered.slice(0, count).map(target => {
    // Distractors from the same subject first, never the same printed word.
    const others = entries.filter(e => e.id !== target.id && e.label.toLowerCase() !== target.label.toLowerCase());
    const sameSubject = shuffle(others.filter(e => e.subjectId === target.subjectId), rng);
    const rest = shuffle(others.filter(e => e.subjectId !== target.subjectId), rng);
    const distractors = [...sameSubject, ...rest].slice(0, LIBRARY_CHOICE_OPTIONS - 1);
    return {
      mode: 'library_choice' as const,
      wordId: target.id,
      driveId: target.driveId,
      options: shuffle([target, ...distractors], rng).map(e => ({ id: e.id, label: e.label })),
      answerId: target.id,
    };
  });
}

/**
 * How many of the pool's words the learner has mastered (the garden's flowers). A word counts when
 * its library id, or the id of the installed-pack word it matches, is mastered.
 */
export function poolProgress(pool: StudyPool, masteredIds: readonly string[], packWords: readonly Word[]): { done: number; total: number } {
  const mastered = new Set(masteredIds);
  const matched = matchPackWords(pool, packWords);
  const byEnglish = new Map(matched.map(w => [w.lemmaEn.toLowerCase(), w.id]));
  const done = pool.entries.filter(e => mastered.has(e.id) || (e.english && mastered.has(byEnglish.get(e.english.toLowerCase()) ?? ''))).length;
  return { done, total: pool.entries.length };
}
