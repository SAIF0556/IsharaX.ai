/** Installed pack registry, chapter word lists and stories (Frontend Tech Doc FE-3.1/3.2). */
import type { SqlDb, SqlRow } from '@/data/db/types';
import type { PackUsage } from '@/features/packs/storagePolicy';

export interface InstalledPackRow extends PackUsage {
  kind: 'starter' | 'chapter';
  subject: string | null;
  chapter: number | null;
  version: number;
  manifestSha256: string;
  installedAt: number;
}

export interface StoryRow {
  packId: string;
  video: string;
  durationMs: number;
  signerId: string | null;
}

export interface PackInstallRecord {
  id: string;
  kind: 'starter' | 'chapter';
  subject: string | null;
  chapter: number | null;
  version: number;
  sizeBytes: number;
  manifestSha256: string;
  now: number;
  /** Word IDs in teaching order. */
  words: readonly string[];
  story: { video: string; durationMs: number; signerId: string | null } | null;
}

function toRow(row: SqlRow): InstalledPackRow {
  return {
    id: String(row.id),
    kind: row.kind === 'starter' ? 'starter' : 'chapter',
    subject: row.subject === null ? null : String(row.subject),
    chapter: row.chapter === null ? null : Number(row.chapter),
    version: Number(row.version),
    sizeBytes: Number(row.size_bytes),
    manifestSha256: String(row.manifest_sha256),
    installedAt: Number(row.installed_at),
    lastUsedAt: Number(row.last_used_at),
    protected: Number(row.protected) === 1,
  };
}

export function createPacksRepo(db: SqlDb) {
  return {
    async list(): Promise<InstalledPackRow[]> {
      const { rows } = await db.execute('SELECT * FROM packs ORDER BY subject, chapter, id');
      return rows.map(toRow);
    },

    async get(id: string): Promise<InstalledPackRow | null> {
      const { rows } = await db.execute('SELECT * FROM packs WHERE id = ?', [id]);
      return rows[0] ? toRow(rows[0]) : null;
    },

    /** Registers (or upgrades) a pack, its word order and its story in one transaction. */
    async register(record: PackInstallRecord): Promise<void> {
      await db.transaction(async tx => {
        await tx.execute(
          `INSERT INTO packs(id, kind, subject, chapter, version, size_bytes, manifest_sha256, installed_at, last_used_at, protected)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, EXISTS(SELECT 1 FROM assignments WHERE pack_id = ?))
           ON CONFLICT(id) DO UPDATE SET
             kind = excluded.kind, subject = excluded.subject, chapter = excluded.chapter,
             version = excluded.version, size_bytes = excluded.size_bytes,
             manifest_sha256 = excluded.manifest_sha256, installed_at = excluded.installed_at,
             protected = EXISTS(SELECT 1 FROM assignments WHERE pack_id = ?)`,
          [
            record.id,
            record.kind,
            record.subject,
            record.chapter,
            record.version,
            record.sizeBytes,
            record.manifestSha256,
            record.now,
            record.now,
            record.id,
            record.id,
          ],
        );
        await tx.execute('DELETE FROM chapter_words WHERE pack_id = ?', [record.id]);
        for (const [ord, wordId] of record.words.entries()) {
          await tx.execute('INSERT INTO chapter_words(pack_id, word_id, ord) VALUES (?, ?, ?)', [record.id, wordId, ord]);
        }
        await tx.execute('DELETE FROM stories WHERE pack_id = ?', [record.id]);
        if (record.story) {
          await tx.execute('INSERT INTO stories(pack_id, video, duration_ms, signer_id) VALUES (?, ?, ?, ?)', [
            record.id,
            record.story.video,
            record.story.durationMs,
            record.story.signerId,
          ]);
        }
      });
    },

    async remove(id: string): Promise<void> {
      await db.transaction(async tx => {
        await tx.execute('DELETE FROM chapter_words WHERE pack_id = ?', [id]);
        await tx.execute('DELETE FROM stories WHERE pack_id = ?', [id]);
        await tx.execute('DELETE FROM packs WHERE id = ?', [id]);
      });
    },

    /** Marks a pack as just used, so LRU eviction keeps what the learner opens. */
    async touch(id: string, now: number): Promise<void> {
      await db.execute('UPDATE packs SET last_used_at = MAX(last_used_at, ?) WHERE id = ?', [now, id]);
    },

    async setProtected(id: string, isProtected: boolean): Promise<void> {
      await db.execute('UPDATE packs SET protected = ? WHERE id = ?', [isProtected ? 1 : 0, id]);
    },

    async chapterWordIds(packId: string): Promise<string[]> {
      const { rows } = await db.execute('SELECT word_id FROM chapter_words WHERE pack_id = ? ORDER BY ord', [packId]);
      return rows.map(row => String(row.word_id));
    },

    async story(packId: string): Promise<StoryRow | null> {
      const { rows } = await db.execute('SELECT * FROM stories WHERE pack_id = ?', [packId]);
      const row = rows[0];
      return row
        ? { packId, video: String(row.video), durationMs: Number(row.duration_ms), signerId: row.signer_id === null ? null : String(row.signer_id) }
        : null;
    },

    async totalBytes(): Promise<number> {
      const { rows } = await db.execute("SELECT COALESCE(SUM(size_bytes), 0) AS n FROM packs WHERE kind = 'chapter'");
      return Number(rows[0]?.n ?? 0);
    },
  };
}

export type PacksRepo = ReturnType<typeof createPacksRepo>;
