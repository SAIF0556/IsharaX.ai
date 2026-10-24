/** Read-only access to content packs (starter.db in Phase 1). */
import type { SqlDb, SqlRow } from '@/data/db/types';
import type { Lang } from '@/data/repositories/flagsRepo';

export interface Word {
  id: string;
  lemmaEn: string;
  lemmaHi: string | null;
  categoryId: string | null;
  signVideo: string | null;
  signWebp: string | null;
  signDurationMs: number | null;
  picture: string | null;
  regionTag: string;
}

export interface Category {
  id: string;
  labelEn: string;
  labelHi: string;
  picture: string | null;
}

export interface FingerspellClip {
  symbol: string;
  video: string;
  webp: string | null;
  durationMs: number;
}

const WORD_COLUMNS =
  'id, lemma_en, lemma_hi, category_id, sign_video, sign_webp, sign_duration_ms, picture, region_tag';
const IN_CHUNK = 400;

function str(value: unknown): string | null {
  return value === null || value === undefined ? null : String(value);
}

function num(value: unknown): number | null {
  return value === null || value === undefined ? null : Number(value);
}

function toWord(row: SqlRow): Word {
  return {
    id: String(row.id),
    lemmaEn: String(row.lemma_en),
    lemmaHi: str(row.lemma_hi),
    categoryId: str(row.category_id),
    signVideo: str(row.sign_video),
    signWebp: str(row.sign_webp),
    signDurationMs: num(row.sign_duration_ms),
    picture: str(row.picture),
    regionTag: String(row.region_tag ?? 'standard'),
  };
}

export function createWordsRepo(db: SqlDb) {
  return {
    /** Exact lemma_map lookup. Homographs return several IDs, lowest ID first. */
    async lookupSurfaceForm(lang: Lang, surfaceForm: string): Promise<string[]> {
      const { rows } = await db.execute(
        'SELECT word_id FROM lemma_map WHERE lang = ? AND surface_form = ? ORDER BY word_id',
        [lang, surfaceForm],
      );
      return rows.map(row => String(row.word_id));
    },

    async get(id: string): Promise<Word | null> {
      const { rows } = await db.execute(`SELECT ${WORD_COLUMNS} FROM words WHERE id = ?`, [id]);
      return rows[0] ? toWord(rows[0]) : null;
    },

    /** Batch fetch, preserving the order of `ids`. Unknown IDs are skipped. */
    async getMany(ids: readonly string[]): Promise<Word[]> {
      const byId = new Map<string, Word>();
      for (let i = 0; i < ids.length; i += IN_CHUNK) {
        const chunk = ids.slice(i, i + IN_CHUNK);
        const placeholders = chunk.map(() => '?').join(',');
        const { rows } = await db.execute(`SELECT ${WORD_COLUMNS} FROM words WHERE id IN (${placeholders})`, chunk);
        rows.map(toWord).forEach(w => byId.set(w.id, w));
      }
      return ids.flatMap(id => byId.get(id) ?? []);
    },

    /** Every word in the installed packs, for building distractor pools. */
    async listAll(): Promise<Word[]> {
      const { rows } = await db.execute(`SELECT ${WORD_COLUMNS} FROM words ORDER BY id`);
      return rows.map(toWord);
    },

    async listCategories(): Promise<Category[]> {
      const { rows } = await db.execute('SELECT id, label_en, label_hi, picture FROM categories ORDER BY sort');
      return rows.map(row => ({
        id: String(row.id),
        labelEn: String(row.label_en),
        labelHi: String(row.label_hi),
        picture: str(row.picture),
      }));
    },

    async listByCategory(categoryId: string): Promise<Word[]> {
      const { rows } = await db.execute(
        `SELECT ${WORD_COLUMNS} FROM words WHERE category_id = ? ORDER BY lemma_en`,
        [categoryId],
      );
      return rows.map(toWord);
    },

    /**
     * Regional alternatives for a word (FE-3.7). The `variants` table arrives with chapter
     * packs; the starter pack may not have it, which simply means "no alternatives".
     */
    async listVariants(wordId: string): Promise<Array<{ variantWordId: string; region: string }>> {
      try {
        const { rows } = await db.execute(
          'SELECT variant_word_id, region FROM variants WHERE word_id = ? ORDER BY region, variant_word_id',
          [wordId],
        );
        return rows.map(row => ({ variantWordId: String(row.variant_word_id), region: String(row.region) }));
      } catch (error) {
        if (/no such table/i.test(String((error as { message?: unknown } | null)?.message ?? error))) {
          return [];
        }
        throw error;
      }
    },

    async getFingerspellClips(symbols: readonly string[]): Promise<Map<string, FingerspellClip>> {
      const unique = [...new Set(symbols)];
      const clips = new Map<string, FingerspellClip>();
      if (unique.length === 0) {
        return clips;
      }
      const placeholders = unique.map(() => '?').join(',');
      const { rows } = await db.execute(
        `SELECT symbol, video, webp, duration_ms FROM fs_clips WHERE symbol IN (${placeholders})`,
        unique,
      );
      for (const row of rows) {
        const clip: FingerspellClip = {
          symbol: String(row.symbol),
          video: String(row.video),
          webp: str(row.webp),
          durationMs: Number(row.duration_ms),
        };
        clips.set(clip.symbol, clip);
      }
      return clips;
    },
  };
}

export type WordsRepo = ReturnType<typeof createWordsRepo>;
