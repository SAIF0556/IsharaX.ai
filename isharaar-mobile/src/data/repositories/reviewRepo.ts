/** Spaced-repetition state and quiz history (Frontend Tech Doc FE-2.1, FE-2.3, FE-2.7). */
import type { SqlDb, SqlRow } from '@/data/db/types';
import { DAY_MS, type CardState, type ReviewResult } from '@/lib/fsrs/scheduler';

export type GameMode =
  | 'sign_picture'
  | 'print_sign'
  | 'fingerspell_catch'
  | 'odd_one_out'
  | 'memory_pairs'
  | 'build_word';

export const GAME_MODES: readonly GameMode[] = [
  'sign_picture',
  'print_sign',
  'fingerspell_catch',
  'odd_one_out',
  'memory_pairs',
  'build_word',
];

export interface AnswerRecord {
  profileId: string;
  wordId: string;
  mode: GameMode | 'library_card';
  correct: boolean;
  hinted: boolean;
  responseMs: number;
  ts: number;
}

export interface QuizAggregate {
  wordId: string;
  attempts: number;
  correct: number;
  lastTs: number;
}

/** Raw quiz_history older than this is summarised per word and deleted (PRD Phase 2). */
export const QUIZ_RETENTION_DAYS = 180;

/** A word is "mastered" once FSRS expects to remember it for three weeks. */
export const MASTERED_STABILITY_DAYS = 21;

function toCardState(row: SqlRow): CardState {
  return {
    stability: Number(row.stability),
    difficulty: Number(row.difficulty),
    dueAt: Number(row.due_at),
    lastResult: String(row.last_result) as ReviewResult,
    reps: Number(row.reps),
    lapses: Number(row.lapses),
    state: Number(row.state),
    learningSteps: Number(row.learning_steps),
    scheduledDays: Number(row.scheduled_days),
    lastReviewAt: Number(row.last_review_at),
  };
}

/** Quiz answers go to quiz_history; "do you remember this sign?" answers to library_reviews. */
async function logTo(db: Pick<SqlDb, 'execute'>, answer: AnswerRecord): Promise<void> {
  const correct = answer.correct ? 1 : 0;
  const hinted = answer.hinted ? 1 : 0;
  const responseMs = Math.max(0, Math.round(answer.responseMs));
  if (answer.mode === 'library_card') {
    await db.execute(
      'INSERT INTO library_reviews(profile_id, word_id, correct, hinted, response_ms, ts) VALUES (?, ?, ?, ?, ?, ?)',
      [answer.profileId, answer.wordId, correct, hinted, responseMs, answer.ts],
    );
    return;
  }
  // quiz_history's mode list is a CHECK constraint that released migrations cannot change.
  // "Build the word" is a fingerspelling exercise, so it is logged as one.
  const mode = answer.mode === 'build_word' ? 'fingerspell_catch' : answer.mode;
  await db.execute(
    'INSERT INTO quiz_history(profile_id, word_id, mode, correct, hinted, response_ms, ts) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [answer.profileId, answer.wordId, mode, correct, hinted, responseMs, answer.ts],
  );
}

export function createReviewRepo(db: SqlDb) {
  return {
    async getState(profileId: string, wordId: string): Promise<CardState | null> {
      const { rows } = await db.execute('SELECT * FROM review_state WHERE profile_id = ? AND word_id = ?', [
        profileId,
        wordId,
      ]);
      return rows[0] ? toCardState(rows[0]) : null;
    },

    /** Every reviewed word for the profile, due soonest first. */
    async listStates(profileId: string): Promise<Array<{ wordId: string; state: CardState }>> {
      const { rows } = await db.execute('SELECT * FROM review_state WHERE profile_id = ? ORDER BY due_at', [profileId]);
      return rows.map(row => ({ wordId: String(row.word_id), state: toCardState(row) }));
    },

    /** Words due at `now`, most overdue first. The UI never shows how overdue they are. */
    async listDue(profileId: string, now: number, limit: number): Promise<string[]> {
      const { rows } = await db.execute(
        'SELECT word_id FROM review_state WHERE profile_id = ? AND due_at <= ? ORDER BY due_at LIMIT ?',
        [profileId, now, limit],
      );
      return rows.map(row => String(row.word_id));
    },

    async countMastered(profileId: string): Promise<number> {
      const { rows } = await db.execute(
        'SELECT COUNT(*) AS n FROM review_state WHERE profile_id = ? AND state = 2 AND stability >= ?',
        [profileId, MASTERED_STABILITY_DAYS],
      );
      return Number(rows[0]?.n ?? 0);
    },

    async masteredWordIds(profileId: string): Promise<string[]> {
      const { rows } = await db.execute(
        'SELECT word_id FROM review_state WHERE profile_id = ? AND state = 2 AND stability >= ? ORDER BY last_review_at',
        [profileId, MASTERED_STABILITY_DAYS],
      );
      return rows.map(row => String(row.word_id));
    },

    /** Logs an answer that does not move the schedule (practice on a word that is not due). */
    async logAnswer(answer: AnswerRecord): Promise<void> {
      await logTo(db, answer);
    },

    /** Logs the answer and stores the next card state atomically. */
    async recordAnswer(answer: AnswerRecord, next: CardState): Promise<void> {
      await db.transaction(async tx => {
        await logTo(tx, answer);
        await tx.execute(
          `INSERT INTO review_state(profile_id, word_id, stability, difficulty, due_at, last_result, reps, lapses,
                                    state, learning_steps, scheduled_days, last_review_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(profile_id, word_id) DO UPDATE SET
             stability = excluded.stability, difficulty = excluded.difficulty, due_at = excluded.due_at,
             last_result = excluded.last_result, reps = excluded.reps, lapses = excluded.lapses,
             state = excluded.state, learning_steps = excluded.learning_steps,
             scheduled_days = excluded.scheduled_days, last_review_at = excluded.last_review_at`,
          [
            answer.profileId,
            answer.wordId,
            next.stability,
            next.difficulty,
            next.dueAt,
            next.lastResult,
            next.reps,
            next.lapses,
            next.state,
            next.learningSteps,
            next.scheduledDays,
            next.lastReviewAt,
          ],
        );
      });
    },

    async history(profileId: string, since = 0): Promise<AnswerRecord[]> {
      const { rows } = await db.execute(
        'SELECT * FROM quiz_history WHERE profile_id = ? AND ts >= ? ORDER BY ts, id',
        [profileId, since],
      );
      return rows.map(row => ({
        profileId: String(row.profile_id),
        wordId: String(row.word_id),
        mode: String(row.mode) as GameMode,
        correct: Number(row.correct) === 1,
        hinted: Number(row.hinted) === 1,
        responseMs: Number(row.response_ms),
        ts: Number(row.ts),
      }));
    },

    async aggregates(profileId: string): Promise<QuizAggregate[]> {
      const { rows } = await db.execute('SELECT * FROM quiz_agg WHERE profile_id = ? ORDER BY word_id', [profileId]);
      return rows.map(row => ({
        wordId: String(row.word_id),
        attempts: Number(row.attempts),
        correct: Number(row.correct),
        lastTs: Number(row.last_ts),
      }));
    },

    /**
     * FE-2.7 retention job: fold raw answers older than 180 days into per-word aggregates and
     * delete them in ONE transaction, so a crash can neither lose nor double-count history.
     * Returns the number of raw rows removed.
     */
    async summariseOldHistory(now: number): Promise<number> {
      const cutoff = now - QUIZ_RETENTION_DAYS * DAY_MS;
      let removed = 0;
      await db.transaction(async tx => {
        await tx.execute(
          `INSERT INTO quiz_agg(profile_id, word_id, attempts, correct, last_ts)
           SELECT profile_id, word_id, COUNT(*), SUM(correct), MAX(ts)
           FROM quiz_history WHERE ts < ? GROUP BY profile_id, word_id
           ON CONFLICT(profile_id, word_id) DO UPDATE SET
             attempts = attempts + excluded.attempts,
             correct = correct + excluded.correct,
             last_ts = MAX(last_ts, excluded.last_ts)`,
          [cutoff],
        );
        const result = await tx.execute('DELETE FROM quiz_history WHERE ts < ?', [cutoff]);
        removed = result.rowsAffected;
        await tx.execute(
          `INSERT INTO quiz_agg(profile_id, word_id, attempts, correct, last_ts)
           SELECT profile_id, word_id, COUNT(*), SUM(correct), MAX(ts)
           FROM library_reviews WHERE ts < ? GROUP BY profile_id, word_id
           ON CONFLICT(profile_id, word_id) DO UPDATE SET
             attempts = attempts + excluded.attempts,
             correct = correct + excluded.correct,
             last_ts = MAX(last_ts, excluded.last_ts)`,
          [cutoff],
        );
        const library = await tx.execute('DELETE FROM library_reviews WHERE ts < ?', [cutoff]);
        removed += library.rowsAffected;
      });
      return removed;
    },
  };
}

export type ReviewRepo = ReturnType<typeof createReviewRepo>;
