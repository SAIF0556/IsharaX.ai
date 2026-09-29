/**
 * "Ask my teacher" flags for words that were not found (FE-1.12). Stored locally only;
 * misses are never sent to a server.
 */
import type { SqlDb } from '@/data/db/types';

export type Lang = 'en' | 'hi';

export interface Flag {
  surfaceForm: string;
  lang: Lang;
  createdAt: number;
}

export function createFlagsRepo(db: SqlDb) {
  return {
    async add(profileId: string, surfaceForm: string, lang: Lang, now: number): Promise<void> {
      await db.execute('INSERT INTO flags(profile_id, surface_form, lang, created_at) VALUES (?, ?, ?, ?)', [
        profileId,
        surfaceForm,
        lang,
        now,
      ]);
    },

    async list(profileId: string): Promise<Flag[]> {
      const { rows } = await db.execute(
        'SELECT surface_form, lang, created_at FROM flags WHERE profile_id = ? ORDER BY created_at DESC',
        [profileId],
      );
      return rows.map(row => ({
        surfaceForm: String(row.surface_form),
        lang: row.lang === 'hi' ? 'hi' : 'en',
        createdAt: Number(row.created_at),
      }));
    },
  };
}

export type FlagsRepo = ReturnType<typeof createFlagsRepo>;
