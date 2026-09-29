/** "My Words" journal (Frontend Tech Doc FE-1.13). One row per (profile, word). */
import type { SqlDb, SqlParam, SqlRow } from '@/data/db/types';

export type JournalSource = 'scan' | 'browse' | 'assignment';

export interface JournalEntry {
  wordId: string;
  firstSeen: number;
  lastSeen: number;
  source: JournalSource;
  isDifficult: boolean;
  timesViewed: number;
}

export interface JournalFilter {
  source?: JournalSource;
  difficultOnly?: boolean;
  /** Only entries first seen at or after this epoch-ms time. */
  since?: number;
}

function toEntry(row: SqlRow): JournalEntry {
  const source = row.source === 'browse' || row.source === 'assignment' ? row.source : 'scan';
  return {
    wordId: String(row.word_id),
    firstSeen: Number(row.first_seen),
    lastSeen: Number(row.last_seen),
    source,
    isDifficult: Number(row.is_difficult) === 1,
    timesViewed: Number(row.times_viewed),
  };
}

export function createJournalRepo(db: SqlDb) {
  return {
    /** Upsert on every Chain Card open. The first source is kept; views are counted. */
    async recordView(profileId: string, wordId: string, source: JournalSource, now: number): Promise<void> {
      await db.execute(
        `INSERT INTO journal(profile_id, word_id, first_seen, last_seen, source)
         VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(profile_id, word_id) DO UPDATE SET
           times_viewed = times_viewed + 1,
           last_seen = excluded.last_seen`,
        [profileId, wordId, now, now, source],
      );
    },

    async setDifficult(profileId: string, wordId: string, difficult: boolean): Promise<void> {
      await db.execute('UPDATE journal SET is_difficult = ? WHERE profile_id = ? AND word_id = ?', [
        difficult ? 1 : 0,
        profileId,
        wordId,
      ]);
    },

    async get(profileId: string, wordId: string): Promise<JournalEntry | null> {
      const { rows } = await db.execute('SELECT * FROM journal WHERE profile_id = ? AND word_id = ?', [
        profileId,
        wordId,
      ]);
      return rows[0] ? toEntry(rows[0]) : null;
    },

    async list(profileId: string, filter: JournalFilter = {}): Promise<JournalEntry[]> {
      const where = ['profile_id = ?'];
      const params: SqlParam[] = [profileId];
      if (filter.source) {
        where.push('source = ?');
        params.push(filter.source);
      }
      if (filter.difficultOnly) {
        where.push('is_difficult = 1');
      }
      if (filter.since !== undefined) {
        where.push('first_seen >= ?');
        params.push(filter.since);
      }
      const { rows } = await db.execute(
        `SELECT * FROM journal WHERE ${where.join(' AND ')} ORDER BY first_seen DESC`,
        params,
      );
      return rows.map(toEntry);
    },
  };
}

export type JournalRepo = ReturnType<typeof createJournalRepo>;
