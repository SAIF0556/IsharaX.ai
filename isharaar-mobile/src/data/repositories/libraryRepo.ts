/**
 * Signs Library: topics and videos from the bundled library.db. The index holds titles and
 * Google Drive file ids only; the videos themselves stream from Drive or come from the offline
 * cache (features/library).
 */
import type { SqlDb, SqlRow } from '@/data/db/types';

export interface LibraryTopic {
  id: string;
  parentId: string | null;
  nameEn: string;
  nameHi: string;
  videoCount: number;
  hasChildren: boolean;
}

export interface LibraryVideo {
  id: number;
  title: string;
  lang: 'en' | 'hi';
  /** 1 for the first sign of a word, 2+ for alternate signs. */
  variant: number;
  driveId: string;
  bytes: number;
  inBooks: boolean;
  /** English meaning of a Hindi title, so English search finds it. Empty for English titles. */
  gloss: string;
}

export const LIBRARY_PAGE = 60;

const VIDEO_COLUMNS = 'v.id, v.title, v.lang, v.variant, v.drive_id, v.bytes, v.in_books, v.gloss';

function toTopic(row: SqlRow): LibraryTopic {
  return {
    id: String(row.id),
    parentId: row.parent_id === null ? null : String(row.parent_id),
    nameEn: String(row.name_en),
    nameHi: String(row.name_hi),
    videoCount: Number(row.video_count),
    hasChildren: Number(row.child_count) > 0,
  };
}

function toVideo(row: SqlRow): LibraryVideo {
  return {
    id: Number(row.id),
    title: String(row.title),
    lang: row.lang === 'hi' ? 'hi' : 'en',
    variant: Number(row.variant),
    driveId: String(row.drive_id),
    bytes: Number(row.bytes),
    inBooks: Number(row.in_books) === 1,
    gloss: String(row.gloss ?? ''),
  };
}

/** Escapes LIKE wildcards so a learner typing "100%" searches for exactly that. */
export function likePattern(text: string): string {
  return `%${text.replace(/[\\%_]/g, m => `\\${m}`)}%`;
}

export function createLibraryRepo(db: SqlDb) {
  return {
    /** Sub-topics of `parentId`, or the top level when null. */
    async topics(parentId: string | null): Promise<LibraryTopic[]> {
      const { rows } = await db.execute(
        `SELECT t.*, (SELECT count(*) FROM lib_topics c WHERE c.parent_id = t.id) AS child_count
         FROM lib_topics t WHERE t.parent_id IS ? ORDER BY t.sort`,
        [parentId],
      );
      return rows.map(toTopic);
    },

    async topic(id: string): Promise<LibraryTopic | null> {
      const { rows } = await db.execute(
        `SELECT t.*, (SELECT count(*) FROM lib_topics c WHERE c.parent_id = t.id) AS child_count
         FROM lib_topics t WHERE t.id = ?`,
        [id],
      );
      return rows[0] ? toTopic(rows[0]) : null;
    },

    /** Videos of a topic (including its sub-topics): textbook words first, then best match, then A–Z. */
    async videos(topicId: string, offset = 0, limit = LIBRARY_PAGE): Promise<LibraryVideo[]> {
      const { rows } = await db.execute(
        `WITH RECURSIVE tree(id) AS (
           SELECT id FROM lib_topics WHERE id = ?
           UNION ALL SELECT t.id FROM lib_topics t JOIN tree ON t.parent_id = tree.id
         )
         SELECT ${VIDEO_COLUMNS}
         FROM lib_videos v
         JOIN (SELECT video_id, max(score) AS score FROM lib_video_topics
               WHERE topic_id IN (SELECT id FROM tree) GROUP BY video_id) m ON m.video_id = v.id
         ORDER BY v.in_books DESC, m.score DESC, v.title COLLATE NOCASE, v.variant
         LIMIT ? OFFSET ?`,
        [topicId, limit, offset],
      );
      return rows.map(toVideo);
    },

    /** Total size of a topic's videos, for the "save offline" confirmation. */
    async topicBytes(topicId: string): Promise<{ videos: number; bytes: number }> {
      const { rows } = await db.execute(
        `WITH RECURSIVE tree(id) AS (
           SELECT id FROM lib_topics WHERE id = ?
           UNION ALL SELECT t.id FROM lib_topics t JOIN tree ON t.parent_id = tree.id
         )
         SELECT count(*) AS n, coalesce(sum(v.bytes), 0) AS bytes FROM lib_videos v
         WHERE v.id IN (SELECT video_id FROM lib_video_topics WHERE topic_id IN (SELECT id FROM tree))`,
        [topicId],
      );
      return { videos: Number(rows[0]?.n ?? 0), bytes: Number(rows[0]?.bytes ?? 0) };
    },

    /** Drive ids of every video in a topic, for saving the whole topic offline. */
    async topicDriveIds(topicId: string): Promise<string[]> {
      const { rows } = await db.execute(
        `WITH RECURSIVE tree(id) AS (
           SELECT id FROM lib_topics WHERE id = ?
           UNION ALL SELECT t.id FROM lib_topics t JOIN tree ON t.parent_id = tree.id
         )
         SELECT v.drive_id FROM lib_videos v
         WHERE v.id IN (SELECT video_id FROM lib_video_topics WHERE topic_id IN (SELECT id FROM tree))
         ORDER BY v.in_books DESC, v.title COLLATE NOCASE`,
        [topicId],
      );
      return rows.map(r => String(r.drive_id));
    },

    async search(text: string, offset = 0, limit = LIBRARY_PAGE): Promise<LibraryVideo[]> {
      const query = text.trim();
      if (query.length === 0) {
        return [];
      }
      const { rows } = await db.execute(
        `SELECT ${VIDEO_COLUMNS} FROM lib_videos v
         WHERE v.title LIKE ? ESCAPE '\\' OR v.gloss LIKE ? ESCAPE '\\'
         ORDER BY (v.title LIKE ? ESCAPE '\\') DESC, v.in_books DESC, length(v.title), v.title COLLATE NOCASE
         LIMIT ? OFFSET ?`,
        [likePattern(query), likePattern(query), `${query.replace(/[\\%_]/g, m => `\\${m}`)}%`, limit, offset],
      );
      return rows.map(toVideo);
    },

    /** Every sign whose title starts with a letter (English A–Z), or a Hindi/other title for '#'. */
    async byLetter(letter: string, offset = 0, limit = LIBRARY_PAGE): Promise<LibraryVideo[]> {
      const isLetter = /^[A-Za-z]$/.test(letter);
      const { rows } = await db.execute(
        isLetter
          ? `SELECT ${VIDEO_COLUMNS} FROM lib_videos v WHERE v.title LIKE ? ORDER BY v.title COLLATE NOCASE, v.variant LIMIT ? OFFSET ?`
          : `SELECT ${VIDEO_COLUMNS} FROM lib_videos v WHERE v.title NOT GLOB '[A-Za-z]*' ORDER BY v.title COLLATE NOCASE, v.variant LIMIT ? OFFSET ?`,
        isLetter ? [`${letter}%`, limit, offset] : [limit, offset],
      );
      return rows.map(toVideo);
    },

    /**
     * Signs whose lower-cased title is one of `keys`, for highlighting a book page: one entry per
     * title, with every sign for it (alternates after the first). Chunked for SQLite's variable limit.
     */
    async byLowerTitles(keys: readonly string[]): Promise<Map<string, LibraryVideo[]>> {
      const out = new Map<string, LibraryVideo[]>();
      for (let i = 0; i < keys.length; i += 400) {
        const chunk = keys.slice(i, i + 400);
        const { rows } = await db.execute(
          `SELECT ${VIDEO_COLUMNS}, lower(v.title) AS lkey FROM lib_videos v
           WHERE v.title COLLATE NOCASE IN (${chunk.map(() => '?').join(',')}) ORDER BY v.title, v.variant`,
          chunk,
        );
        for (const row of rows) {
          const key = String(row.lkey);
          out.set(key, [...(out.get(key) ?? []), toVideo(row)]);
        }
      }
      return out;
    },

    /**
     * English meanings for Hindi words or short phrases (lib_hi_en: Wiktionary and generated, kept only
     * when the meaning is the title of an English sign; best-ranked source wins). Empty if this library.db predates the table. Chunked like byLowerTitles.
     */
    async hindiMeanings(forms: readonly string[]): Promise<Map<string, string>> {
      const out = new Map<string, string>();
      for (let i = 0; i < forms.length; i += 400) {
        const chunk = forms.slice(i, i + 400);
        try {
          const { rows } = await db.execute(
            `SELECT hindi, english FROM lib_hi_en WHERE hindi IN (${chunk.map(() => '?').join(',')}) ORDER BY rank DESC`,
            chunk,
          );
          // Worst rank first, so the best-ranked meaning is the one left in the map.
          rows.forEach(r => out.set(String(r.hindi), String(r.english)));
        } catch {
          return out;
        }
      }
      return out;
    },

    /** Signs whose title is exactly one of `titles` (any case): e.g. the praise signs. */
    async byTitles(titles: readonly string[]): Promise<LibraryVideo[]> {
      if (titles.length === 0) {
        return [];
      }
      const lowered = titles.map(t => t.toLowerCase());
      const { rows } = await db.execute(
        `SELECT ${VIDEO_COLUMNS} FROM lib_videos v WHERE v.title COLLATE NOCASE IN (${lowered.map(() => '?').join(',')}) AND v.variant = 1 ORDER BY v.title`,
        lowered,
      );
      return rows.map(toVideo);
    },

    /** Looks signs up by Drive id (the stable key My Words and reviews use). Unknown ids are skipped. */
    async byDriveIds(driveIds: readonly string[]): Promise<LibraryVideo[]> {
      const out: LibraryVideo[] = [];
      const unique = [...new Set(driveIds)];
      for (let i = 0; i < unique.length; i += 400) {
        const chunk = unique.slice(i, i + 400);
        const { rows } = await db.execute(
          `SELECT ${VIDEO_COLUMNS} FROM lib_videos v WHERE v.drive_id IN (${chunk.map(() => '?').join(',')}) ORDER BY v.variant`,
          chunk,
        );
        out.push(...rows.map(toVideo));
      }
      return out;
    },

    /**
     * The topics under `rootTopicId` (e.g. `class7`) that each sign belongs to, keyed by Drive id, best match
     * first. Used to name a learner's answers by chapter (weekly practice plan). Unknown ids are left out.
     */
    async topicsOfDriveIds(driveIds: readonly string[], rootTopicId: string): Promise<Map<string, string[]>> {
      const out = new Map<string, string[]>();
      const unique = [...new Set(driveIds)];
      const under = `${rootTopicId.replace(/[\\%_]/g, m => `\\${m}`)}.%`;
      for (let i = 0; i < unique.length; i += 400) {
        const chunk = unique.slice(i, i + 400);
        const { rows } = await db.execute(
          `SELECT v.drive_id, vt.topic_id, max(vt.score) AS score
           FROM lib_videos v JOIN lib_video_topics vt ON vt.video_id = v.id
           WHERE v.drive_id IN (${chunk.map(() => '?').join(',')}) AND vt.topic_id LIKE ? ESCAPE '\\'
           GROUP BY v.drive_id, vt.topic_id
           ORDER BY score DESC, vt.topic_id`,
          [...chunk, under],
        );
        for (const row of rows) {
          const driveId = String(row.drive_id);
          const topics = out.get(driveId) ?? [];
          topics.push(String(row.topic_id));
          out.set(driveId, topics);
        }
      }
      return out;
    },

    async video(id: number): Promise<LibraryVideo | null> {
      const { rows } = await db.execute(`SELECT ${VIDEO_COLUMNS} FROM lib_videos v WHERE v.id = ?`, [id]);
      return rows[0] ? toVideo(rows[0]) : null;
    },

    /** Other signs for the same word (alternate signs), so the player can offer them. */
    async variantsOf(id: number): Promise<LibraryVideo[]> {
      const { rows } = await db.execute(
        `SELECT ${VIDEO_COLUMNS} FROM lib_videos v
         WHERE v.id <> ? AND v.title COLLATE NOCASE = (SELECT title FROM lib_videos WHERE id = ?)
         ORDER BY v.variant`,
        [id, id],
      );
      return rows.map(toVideo);
    },

    async counts(): Promise<{ videos: number }> {
      const { rows } = await db.execute('SELECT count(*) AS n FROM lib_videos');
      return { videos: Number(rows[0]?.n ?? 0) };
    },
  };
}

export type LibraryRepo = ReturnType<typeof createLibraryRepo>;
