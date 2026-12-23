/**
 * Scans the learner saved from the scanner ("My scans" in Books), migration 011.
 *
 * A camera scan keeps only its recognised words and their boxes, never the picture. A photo scan
 * keeps a private copy of the learner's own photo (`imagePath`, relative to the private files
 * directory) and its words, so it reopens without OCR. Every read and write is scoped to the
 * profile: one learner can never open another learner's scan.
 */
import type { SqlDb, SqlRow } from '@/data/db/types';
import type { PageWord } from '@/data/repositories/booksRepo';
import type { ScanScript } from '@/lib/lemmatiser/script';

export type SavedScanKind = 'photo' | 'camera';

/** A saved scan as listed, without its words. */
export interface SavedScanSummary {
  id: string;
  profileId: string;
  kind: SavedScanKind;
  /** `scans/<uuid>.jpg` for a photo scan; null for a camera scan, which keeps no picture. */
  imagePath: string | null;
  title: string;
  createdAt: number;
  lastOpenedAt: number;
}

export interface SavedScan extends SavedScanSummary {
  /** The page's size: the photo's pixels, or the camera preview's dp. The words use the same space. */
  width: number;
  height: number;
  script: ScanScript;
  /** In reading order. Null when the saved words cannot be read back (a photo can be read again). */
  words: PageWord[] | null;
}

export interface NewSavedScan {
  id: string;
  profileId: string;
  kind: SavedScanKind;
  imagePath: string | null;
  width: number;
  height: number;
  script: ScanScript;
  words: readonly PageWord[];
  title: string;
  now: number;
}

export interface ScanWords {
  width: number;
  height: number;
  script: ScanScript;
  words: readonly PageWord[];
}

export const MAX_SCAN_TITLE = 60;

/** Trimmed, one line, at most MAX_SCAN_TITLE characters; null when nothing is left. */
export function cleanScanTitle(title: string): string | null {
  const clean = title.replace(/\s+/g, ' ').trim().slice(0, MAX_SCAN_TITLE).trim();
  return clean.length > 0 ? clean : null;
}

function toSummary(row: SqlRow): SavedScanSummary {
  return {
    id: String(row.id),
    profileId: String(row.profile_id),
    kind: row.kind === 'photo' ? 'photo' : 'camera',
    imagePath: typeof row.image_path === 'string' ? row.image_path : null,
    title: String(row.title),
    createdAt: Number(row.created_at),
    lastOpenedAt: Number(row.last_opened_at),
  };
}

function parseWords(json: unknown): PageWord[] | null {
  try {
    const value: unknown = JSON.parse(String(json));
    if (!Array.isArray(value)) {
      return null;
    }
    const words: PageWord[] = [];
    for (const item of value) {
      const w = item as Partial<Record<keyof PageWord, unknown>>;
      if (
        typeof w.text !== 'string' ||
        typeof w.x !== 'number' ||
        typeof w.y !== 'number' ||
        typeof w.width !== 'number' ||
        typeof w.height !== 'number'
      ) {
        return null;
      }
      words.push({ text: w.text, x: w.x, y: w.y, width: w.width, height: w.height });
    }
    return words;
  } catch {
    return null;
  }
}

/** Only the fields a page needs, so nothing else ever reaches the database. */
function wordsJson(words: readonly PageWord[]): string {
  return JSON.stringify(words.map(({ text, x, y, width, height }) => ({ text, x, y, width, height })));
}

export function createSavedScansRepo(db: SqlDb) {
  return {
    async create(scan: NewSavedScan): Promise<void> {
      await db.execute(
        `INSERT INTO saved_scans(id, profile_id, kind, image_path, width, height, script, words_json, title, created_at, last_opened_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          scan.id,
          scan.profileId,
          scan.kind,
          scan.kind === 'photo' ? scan.imagePath : null,
          scan.width,
          scan.height,
          scan.script,
          wordsJson(scan.words),
          cleanScanTitle(scan.title) ?? scan.id.slice(0, 8),
          scan.now,
          scan.now,
        ],
      );
    },

    /** The learner's scans, most recently opened (or saved) first. */
    async list(profileId: string): Promise<SavedScanSummary[]> {
      const { rows } = await db.execute(
        `SELECT id, profile_id, kind, image_path, title, created_at, last_opened_at FROM saved_scans
         WHERE profile_id = ? ORDER BY last_opened_at DESC, created_at DESC`,
        [profileId],
      );
      return rows.map(toSummary);
    },

    async get(profileId: string, id: string): Promise<SavedScan | null> {
      const { rows } = await db.execute('SELECT * FROM saved_scans WHERE profile_id = ? AND id = ?', [profileId, id]);
      const row = rows[0];
      if (!row) {
        return null;
      }
      return {
        ...toSummary(row),
        width: Number(row.width),
        height: Number(row.height),
        script: row.script === 'devanagari' ? 'devanagari' : 'latin',
        words: parseWords(row.words_json),
      };
    },

    /** New words for a scan, e.g. a photo read again in the other script. */
    async setWords(profileId: string, id: string, value: ScanWords): Promise<void> {
      await db.execute(
        'UPDATE saved_scans SET width = ?, height = ?, script = ?, words_json = ? WHERE profile_id = ? AND id = ?',
        [value.width, value.height, value.script, wordsJson(value.words), profileId, id],
      );
    },

    /** Returns false (and changes nothing) when the new title is empty. */
    async rename(profileId: string, id: string, title: string): Promise<boolean> {
      const clean = cleanScanTitle(title);
      if (!clean) {
        return false;
      }
      await db.execute('UPDATE saved_scans SET title = ? WHERE profile_id = ? AND id = ?', [clean, profileId, id]);
      return true;
    },

    async markOpened(profileId: string, id: string, now: number): Promise<void> {
      await db.execute('UPDATE saved_scans SET last_opened_at = ? WHERE profile_id = ? AND id = ?', [now, profileId, id]);
    },

    /** Deletes the scan; returns its photo's path (if any) so the caller can delete the file. */
    async remove(profileId: string, id: string): Promise<{ imagePath: string | null } | null> {
      const { rows } = await db.execute('SELECT image_path FROM saved_scans WHERE profile_id = ? AND id = ?', [profileId, id]);
      const row = rows[0];
      if (!row) {
        return null;
      }
      await db.execute('DELETE FROM saved_scans WHERE profile_id = ? AND id = ?', [profileId, id]);
      return { imagePath: typeof row.image_path === 'string' ? row.image_path : null };
    },
  };
}

export type SavedScansRepo = ReturnType<typeof createSavedScansRepo>;
