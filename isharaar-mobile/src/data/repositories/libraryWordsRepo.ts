/**
 * Library signs in the learner's own words (the Signs Library counterpart of the journal).
 * One row per (profile, sign). Reviews of these signs use the word id `lib:<driveId>`.
 */
import type { SqlDb, SqlParam, SqlRow } from '@/data/db/types';

export const LIBRARY_WORD_PREFIX = 'lib:';

export const libraryWordId = (driveId: string): string => `${LIBRARY_WORD_PREFIX}${driveId}`;

export function driveIdOf(wordId: string): string | null {
  return wordId.startsWith(LIBRARY_WORD_PREFIX) ? wordId.slice(LIBRARY_WORD_PREFIX.length) : null;
}

export interface LibraryWordEntry {
  driveId: string;
  title: string;
  gloss: string;
  firstSeen: number;
  lastSeen: number;
  isDifficult: boolean;
  timesViewed: number;
}

export interface LibraryWordFilter {
  difficultOnly?: boolean;
  /** Only entries first seen at or after this epoch-ms time. */
  since?: number;
}

function toEntry(row: SqlRow): LibraryWordEntry {
  return {
    driveId: String(row.drive_id),
    title: String(row.title),
    gloss: String(row.gloss),
    firstSeen: Number(row.first_seen),
    lastSeen: Number(row.last_seen),
    isDifficult: Number(row.is_difficult) === 1,
    timesViewed: Number(row.times_viewed),
  };
}

export function createLibraryWordsRepo(db: SqlDb) {
  return {
    /** Upsert on every open of a sign. The first time is kept; views are counted. */
    async recordView(
      profileId: string,
      sign: { driveId: string; title: string; gloss: string },
      now: number,
    ): Promise<void> {
      await db.execute(
        `INSERT INTO library_words(profile_id, drive_id, title, gloss, first_seen, last_seen)
         VALUES (?, ?, ?, ?, ?, ?)
         ON CONFLICT(profile_id, drive_id) DO UPDATE SET
           times_viewed = times_viewed + 1, last_seen = excluded.last_seen,
           title = excluded.title, gloss = excluded.gloss`,
        [profileId, sign.driveId, sign.title, sign.gloss, now, now],
      );
    },

    async setDifficult(profileId: string, driveId: string, difficult: boolean): Promise<void> {
      await db.execute('UPDATE library_words SET is_difficult = ? WHERE profile_id = ? AND drive_id = ?', [
        difficult ? 1 : 0,
        profileId,
        driveId,
      ]);
    },

    async get(profileId: string, driveId: string): Promise<LibraryWordEntry | null> {
      const { rows } = await db.execute('SELECT * FROM library_words WHERE profile_id = ? AND drive_id = ?', [
        profileId,
        driveId,
      ]);
      return rows[0] ? toEntry(rows[0]) : null;
    },

    async list(profileId: string, filter: LibraryWordFilter = {}): Promise<LibraryWordEntry[]> {
      const where = ['profile_id = ?'];
      const params: SqlParam[] = [profileId];
      if (filter.difficultOnly) {
        where.push('is_difficult = 1');
      }
      if (filter.since !== undefined) {
        where.push('first_seen >= ?');
        params.push(filter.since);
      }
      const { rows } = await db.execute(
        `SELECT * FROM library_words WHERE ${where.join(' AND ')} ORDER BY first_seen DESC`,
        params,
      );
      return rows.map(toEntry);
    },
  };
}

export type LibraryWordsRepo = ReturnType<typeof createLibraryWordsRepo>;
