/**
 * The weekly practice plan's numbers (AGENT-03 Part B): one learner's week as aggregate counts, read from
 * learner.db and the content packs. Fully offline.
 *
 * What goes out is counts and content-pack topic labels only: never a name, a profile id, a device id or a word
 * the learner typed. The profile id is used here to read the learner's own rows and is not part of the result.
 *
 * Definitions (tunable in {@link SUMMARY}):
 * - Mastered: FSRS review cards with stability of 21 days or more (reviewRepo.countMastered), i.e. signs the
 *   scheduler expects to be remembered for three weeks.
 * - Due: review cards whose due time has come (reviewRepo.listDue).
 * - Words seen (7 days): distinct words opened (My Words journal, last seen this week) or answered in a game.
 * - Practice minutes (7 days): the sum of this week's answer times, each answer counted for at most a minute,
 *   rounded up, and capped at 90 minutes a day. Watching signs between questions is not timed, so this is a
 *   floor rather than a stopwatch.
 * - Weak topics: answers of the last 30 days grouped by the word's content topic (starter-pack category, or the
 *   chapter of the learner's class in the Signs Library), with at least 4 answers and under 70% right (a hinted
 *   right answer counts half), weakest first. Labels come from the content packs only.
 * - Games played: not sent. Chapter games keep only best stars, with no date, so a weekly count would be a guess.
 */
import i18next from 'i18next';
import type { JournalRepo } from '@/data/repositories/journalRepo';
import type { LibraryRepo } from '@/data/repositories/libraryRepo';
import type { AnswerRecord, ReviewRepo } from '@/data/repositories/reviewRepo';
import type { WordsRepo } from '@/data/repositories/wordsRepo';
import { PARENT_SUMMARY_LIMITS, cleanTopicLabels, type ParentSummaryCounters } from '@/features/online/studyHelp/parentSummaryClient';
import { errorField, log } from '@/lib/logger';

const DAY_MS = 24 * 60 * 60 * 1000;

export const SUMMARY = {
  weekDays: 7,
  /** Answers looked at for weak topics: one week is often too few to tell. */
  topicDays: 30,
  /** A topic needs this many answers before it can be called weak. */
  topicMinAttempts: 4,
  /** Below this share of right answers a topic is weak. */
  topicWeakBelow: 0.7,
  /** One answer counts for at most this long: a question left open while the learner walked away is not practice. */
  answerCapMs: 60_000,
  /** The weekly estimate never says more than 90 minutes a day. */
  minutesCap: 7 * 90,
} as const;

const LIBRARY_PREFIX = 'lib:';

/** Estimated practice minutes from answer times (see the file comment). */
export function practiceMinutes(answers: readonly Pick<AnswerRecord, 'responseMs' | 'ts'>[], since: number, now: number): number {
  let ms = 0;
  for (const answer of answers) {
    if (answer.ts >= since && answer.ts <= now && Number.isFinite(answer.responseMs)) {
      ms += Math.min(SUMMARY.answerCapMs, Math.max(0, answer.responseMs));
    }
  }
  return Math.min(SUMMARY.minutesCap, Math.ceil(ms / 60_000));
}

/** Distinct words opened or answered since `since`. */
export function wordsSeen(
  journal: readonly { wordId: string; lastSeen: number }[],
  answers: readonly Pick<AnswerRecord, 'wordId' | 'ts'>[],
  since: number,
): number {
  const ids = new Set<string>();
  for (const entry of journal) {
    if (entry.lastSeen >= since) {
      ids.add(entry.wordId);
    }
  }
  for (const answer of answers) {
    if (answer.ts >= since) {
      ids.add(answer.wordId);
    }
  }
  return Math.min(PARENT_SUMMARY_LIMITS.wordsSeenMax, ids.size);
}

/**
 * Content topics with a low share of right answers, weakest first, as labels the server accepts (at most five).
 * `topicOf` names a word's topic from the content packs, or null when it has none; such words are skipped.
 */
export function weakTopics(
  answers: readonly Pick<AnswerRecord, 'wordId' | 'correct' | 'hinted' | 'ts'>[],
  topicOf: (wordId: string) => string | null,
  since: number,
): string[] {
  const tally = new Map<string, { attempts: number; correct: number }>();
  for (const answer of answers) {
    if (answer.ts < since) {
      continue;
    }
    const topic = topicOf(answer.wordId);
    if (!topic) {
      continue;
    }
    const t = tally.get(topic) ?? { attempts: 0, correct: 0 };
    t.attempts += 1;
    // A hinted right answer is half right, as in the Study Coach.
    t.correct += answer.correct ? (answer.hinted ? 0.5 : 1) : 0;
    tally.set(topic, t);
  }
  const ranked = [...tally.entries()]
    .filter(([, t]) => t.attempts >= SUMMARY.topicMinAttempts && t.correct / t.attempts < SUMMARY.topicWeakBelow)
    .sort(([a, x], [b, y]) => x.correct / x.attempts - y.correct / y.attempts || y.attempts - x.attempts || a.localeCompare(b))
    .map(([topic]) => topic);
  // Labels that fail the server's shape are dropped here, before the five are picked.
  return cleanTopicLabels(ranked);
}

const CHAPTER_TOPIC = /^class(\d+)\.([^.]+)\.(\d+)$/;

/**
 * "Science ch. 4" for the Signs Library topic `class7.science.4`, from the subject's own name in library.db.
 * Null for any other topic id or an unknown subject.
 */
export function chapterLabel(topicId: string, subjects: ReadonlyMap<string, { nameEn: string; nameHi: string }>, lang: 'en' | 'hi'): string | null {
  const match = CHAPTER_TOPIC.exec(topicId);
  if (!match) {
    return null;
  }
  const subject = subjects.get(`class${match[1]}.${match[2]}`);
  const name = (lang === 'hi' && subject?.nameHi.trim() ? subject.nameHi : subject?.nameEn ?? '').trim();
  return name ? i18next.getFixedT(lang)('parentSummary.chapterTopic', { subject: name, chapter: Number(match[3]) }) : null;
}

/** The local repositories the loader reads: a subset of `repos()`, so tests pass fakes. */
export interface SummaryRepos {
  review: Pick<ReviewRepo, 'countMastered' | 'listDue' | 'history'>;
  journal: Pick<JournalRepo, 'list'>;
  words: Pick<WordsRepo, 'getMany' | 'listCategories'>;
  /** Null when library.db is not on this phone. */
  library: Pick<LibraryRepo, 'topics' | 'topicsOfDriveIds'> | null;
}

export interface SummaryContext {
  /** Whose rows to read. Never part of the result. */
  profileId: string;
  now: number;
  /** The language the summary (and so the topic labels) is written in. */
  lang: 'en' | 'hi';
  /** The learner's class of study, when chosen. */
  klass: number | null;
  /** The learner's medium of study, when chosen. */
  medium: 'en' | 'hi' | null;
}

/** Names the content topic of each answered word: starter-pack category, or the chapter in the learner's class. */
async function loadTopicNames(repos: SummaryRepos, wordIds: readonly string[], ctx: SummaryContext): Promise<Map<string, string>> {
  const names = new Map<string, string>();
  const unique = [...new Set(wordIds)];
  const starterIds = unique.filter(id => !id.startsWith(LIBRARY_PREFIX));
  if (starterIds.length > 0) {
    const [words, categories] = await Promise.all([repos.words.getMany(starterIds), repos.words.listCategories()]);
    const label = new Map(categories.map(c => [c.id, ctx.lang === 'hi' && c.labelHi.trim() ? c.labelHi : c.labelEn]));
    for (const word of words) {
      const name = word.categoryId ? label.get(word.categoryId) : undefined;
      if (name) {
        names.set(word.id, name);
      }
    }
  }
  const driveIds = unique.filter(id => id.startsWith(LIBRARY_PREFIX)).map(id => id.slice(LIBRARY_PREFIX.length));
  if (driveIds.length > 0 && repos.library && ctx.klass !== null) {
    const root = `class${ctx.klass}`;
    const [subjects, topics] = await Promise.all([repos.library.topics(root), repos.library.topicsOfDriveIds(driveIds, root)]);
    const byId = new Map(subjects.map(s => [s.id, s]));
    for (const [driveId, topicIds] of topics) {
      // Best match first; a sign is also linked to its subject as a roll-up, which has no chapter.
      for (const topicId of topicIds) {
        const name = chapterLabel(topicId, byId, ctx.lang);
        if (name) {
          names.set(`${LIBRARY_PREFIX}${driveId}`, name);
          break;
        }
      }
    }
  }
  return names;
}

/** Reads one learner's week from learner.db and the content packs. Rejects only when the core counts cannot be read. */
export async function loadStudyCounters(repos: SummaryRepos, ctx: SummaryContext): Promise<ParentSummaryCounters> {
  const weekSince = ctx.now - SUMMARY.weekDays * DAY_MS;
  const topicSince = ctx.now - SUMMARY.topicDays * DAY_MS;
  const [masteredCount, due, answers, journal] = await Promise.all([
    repos.review.countMastered(ctx.profileId),
    repos.review.listDue(ctx.profileId, ctx.now, PARENT_SUMMARY_LIMITS.countMax),
    repos.review.history(ctx.profileId, Math.min(weekSince, topicSince)),
    repos.journal.list(ctx.profileId),
  ]);

  let topics: string[] = [];
  try {
    const names = await loadTopicNames(repos, answers.filter(a => a.ts >= topicSince).map(a => a.wordId), ctx);
    topics = weakTopics(answers, id => names.get(id) ?? null, topicSince);
  } catch (error) {
    // Topics are a nicety: the plan is still made from the counts.
    log.warn('parent_summary.topics_failed', { error: errorField(error) });
  }

  const counters: ParentSummaryCounters = {
    masteredCount: Math.min(PARENT_SUMMARY_LIMITS.countMax, masteredCount),
    dueCount: Math.min(PARENT_SUMMARY_LIMITS.countMax, due.length),
    wordsSeen7d: wordsSeen(journal, answers, weekSince),
    practiceMinutes7d: practiceMinutes(answers, weekSince, ctx.now),
    weakTopics: topics,
  };
  if (ctx.klass !== null && Number.isInteger(ctx.klass) && ctx.klass >= 1 && ctx.klass <= 12) {
    counters.grade = ctx.klass;
  }
  if (ctx.medium) {
    counters.medium = ctx.medium;
  }
  return counters;
}
