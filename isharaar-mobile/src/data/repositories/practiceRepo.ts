/**
 * Mirror Mode practice history (PRD Phase 4). Outcomes only: no video, no landmarks.
 * Optional practice clips live in app-private storage and expire after 30 days.
 */
import type { SqlDb } from '@/data/db/types';

export type PracticeResult = 'self_good' | 'self_retry';

export const PRACTICE_CLIP_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export interface PracticeSummary {
  good: number;
  retry: number;
}

export function createPracticeRepo(db: SqlDb) {
  return {
    async addAttempt(profileId: string, wordId: string, result: PracticeResult, now: number): Promise<void> {
      await db.execute('INSERT INTO practice_attempts(profile_id, word_id, hint_result, ts) VALUES (?, ?, ?, ?)', [
        profileId,
        wordId,
        result,
        now,
      ]);
    },

    async summary(profileId: string, wordId: string): Promise<PracticeSummary> {
      const { rows } = await db.execute(
        'SELECT hint_result, count(*) AS n FROM practice_attempts WHERE profile_id = ? AND word_id = ? GROUP BY hint_result',
        [profileId, wordId],
      );
      const count = (result: PracticeResult) => Number(rows.find(r => r.hint_result === result)?.n ?? 0);
      return { good: count('self_good'), retry: count('self_retry') };
    },

    /** Words marked "try again" more often than "good" in Mirror Mode, most recently practised first (Study Coach). */
    async wordsToRetry(profileId: string, limit: number): Promise<string[]> {
      const { rows } = await db.execute(
        `SELECT word_id,
                SUM(CASE WHEN hint_result = 'self_retry' THEN 1 ELSE 0 END) AS retry,
                SUM(CASE WHEN hint_result = 'self_good' THEN 1 ELSE 0 END) AS good,
                MAX(ts) AS last_ts
         FROM practice_attempts WHERE profile_id = ?
         GROUP BY word_id HAVING retry > good
         ORDER BY last_ts DESC LIMIT ?`,
        [profileId, limit],
      );
      return rows.map(r => String(r.word_id));
    },

    async addClip(profileId: string, wordId: string, filePath: string, now: number): Promise<void> {
      await db.execute(
        'INSERT INTO practice_clips(profile_id, word_id, file_path, ts, expires_at) VALUES (?, ?, ?, ?, ?)',
        [profileId, wordId, filePath, now, now + PRACTICE_CLIP_TTL_MS],
      );
    },

    async listClips(profileId: string, wordId: string): Promise<{ id: number; filePath: string; ts: number }[]> {
      const { rows } = await db.execute(
        'SELECT id, file_path, ts FROM practice_clips WHERE profile_id = ? AND word_id = ? ORDER BY ts DESC',
        [profileId, wordId],
      );
      return rows.map(r => ({ id: Number(r.id), filePath: String(r.file_path), ts: Number(r.ts) }));
    },

    async deleteClip(profileId: string, id: number): Promise<string | null> {
      const { rows } = await db.execute('SELECT file_path FROM practice_clips WHERE id = ? AND profile_id = ?', [
        id,
        profileId,
      ]);
      if (!rows[0]) {
        return null;
      }
      await db.execute('DELETE FROM practice_clips WHERE id = ? AND profile_id = ?', [id, profileId]);
      return String(rows[0].file_path);
    },

    /** Removes expired rows and returns their file paths, so the caller can delete the files. */
    async expireClips(now: number): Promise<string[]> {
      const { rows } = await db.execute('SELECT file_path FROM practice_clips WHERE expires_at <= ?', [now]);
      await db.execute('DELETE FROM practice_clips WHERE expires_at <= ?', [now]);
      return rows.map(r => String(r.file_path));
    },
  };
}

export type PracticeRepo = ReturnType<typeof createPracticeRepo>;
