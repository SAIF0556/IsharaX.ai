// Builds the ISL video topic database from a file inventory (folder, file, ext, bytes) and the
// extracted Class 6 textbooks. The inventory is a list of names and sizes only: the videos
// themselves are never read here.

import { rmSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import Database from 'better-sqlite3';
import { createClassifier, flattenTaxonomy, primaryTopic, type FlatTopic } from './classify.ts';
import { parseVideoName } from './parse.ts';
import { loadTextbooks, SUBJECTS, type TextbookIndex } from './textbooks.ts';

export interface InventoryRow {
  folder: string;
  file: string;
  bytes: number;
  /** Google Drive file id; empty when the inventory was made without ids. */
  driveId: string;
}

/** One AI-reviewed headword, keyed `${lang}|${headword}` (see `labelKey`). */
export interface AiLabel {
  key: string;
  topics: readonly string[];
  /** English meaning of a Hindi title, so English search finds it. Empty for English titles. */
  gloss: string;
  skip: boolean;
}

/** The Class 6 curriculum: subjects, chapters, and which signs belong to which chapter. */
export interface Curriculum {
  class: number;
  subjects: {
    id: string;
    en: string;
    hi: string;
    book_en?: string;
    book_hi?: string;
    chapters: { n: number; en: string; hi: string; official?: boolean }[];
  }[];
}

/** subject id → chapter number → sign headwords (lower-case), most relevant first. */
export type ChapterSigns = Record<string, Record<string, string[]>>;

export async function loadCurriculum(file: string): Promise<Curriculum> {
  return JSON.parse(await readFile(file, 'utf8')) as Curriculum;
}

export async function loadChapterSigns(file: string): Promise<ChapterSigns> {
  return JSON.parse(await readFile(file, 'utf8')) as ChapterSigns;
}

export const labelKey = (lang: string, headword: string) => `${lang}|${headword}`;

export async function loadAiLabels(file: string, knownTopics: ReadonlySet<string>): Promise<Map<string, AiLabel>> {
  const raw = JSON.parse(await readFile(file, 'utf8')) as AiLabel[];
  const out = new Map<string, AiLabel>();
  for (const l of raw) {
    out.set(l.key, { ...l, topics: l.topics.filter((t) => knownTopics.has(t)).slice(0, 2) });
  }
  return out;
}

export interface TopicStats {
  videos: number;
  sorted: number;
  unsorted: number;
  inBooks: number;
  hindi: number;
  byTopic: { id: string; name: string; videos: number }[];
}

const VIDEO = /\.(mp4|m4v|mpg|mov|mkv|webm|avi)$/i;

/** Minimal CSV reader for the inventory (fields may be quoted and contain commas). */
export function parseInventory(csv: string): InventoryRow[] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  for (let i = 0; i < csv.length; i++) {
    const ch = csv[i] as string;
    if (quoted) {
      if (ch === '"' && csv[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && csv[i + 1] === '\n') i++;
      row.push(field);
      field = '';
      if (row.length > 1 || row[0] !== '') rows.push(row);
      row = [];
    } else field += ch;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  const [header, ...body] = rows;
  const col = (name: string) => (header ?? []).indexOf(name);
  const [fi, fl, by, di] = [col('folder'), col('file'), col('bytes'), col('drive_id')];
  return body.map((r) => ({
    folder: r[fi] ?? '',
    file: r[fl] ?? '',
    bytes: Number(r[by] ?? -1),
    driveId: di >= 0 ? (r[di] ?? '') : '',
  }));
}

const csvCell = (v: string | number) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));

export async function buildTopicDb(options: {
  inventory: readonly InventoryRow[];
  textbooks: TextbookIndex | null;
  outDir: string;
  /** AI-reviewed topics. When a headword has one, it replaces the keyword guess. */
  labels?: ReadonlyMap<string, AiLabel>;
  /** Curated chapters for the class-and-medium navigation. Replaces the textbook-derived chapters. */
  curriculum?: Curriculum;
  chapterSigns?: ChapterSigns;
}): Promise<TopicStats> {
  const { inventory, textbooks, outDir, labels, curriculum, chapterSigns } = options;
  await mkdir(outDir, { recursive: true });
  const dbFile = path.join(outDir, 'isl-topics.db');
  await rm(dbFile, { force: true });

  const taxonomy = flattenTaxonomy();
  const classifier = createClassifier(taxonomy);

  // Class 6 tree: subject → chapter, plus the 156 NCERT key terms the dictionary already groups.
  const class6: FlatTopic[] = [];
  const push = (t: Omit<FlatTopic, 'sort' | 'keywords'>) =>
    class6.push({ ...t, sort: taxonomy.length + class6.length, keywords: [] });
  push({ id: 'class6', parentId: null, en: 'Class 6 textbooks', hi: 'कक्षा 6 की पुस्तकें', depth: 0 });
  push({ id: 'class6.ncert', parentId: 'class6', en: 'NCERT key terms', hi: 'एनसीईआरटी के मुख्य शब्द', depth: 1 });
  if (curriculum) {
    for (const s of curriculum.subjects) {
      push({ id: `class6.${s.id}`, parentId: 'class6', en: s.en, hi: s.hi, depth: 1 });
      for (const c of s.chapters) {
        push({
          id: `class6.${s.id}.${c.n}`,
          parentId: `class6.${s.id}`,
          en: `Chapter ${c.n} · ${c.en}`,
          hi: `अध्याय ${c.n} · ${c.hi}`,
          depth: 2,
        });
      }
    }
  } else {
    for (const s of SUBJECTS) {
      push({ id: `class6.${s.id}`, parentId: 'class6', en: s.en, hi: s.hi, depth: 1 });
      for (const c of (textbooks?.chapters ?? []).filter((c) => c.subject.id === s.id)) {
        const label = c.number && c.number > 0 ? `Chapter ${c.number}` : 'Introduction';
        push({ id: `class6.${s.id}.${c.file}`, parentId: `class6.${s.id}`, en: `${s.en}: ${label}`, hi: `${s.hi}: ${label}`, depth: 2 });
      }
    }
  }
  const allTopics = [...taxonomy, ...class6];

  const db = new Database(dbFile);
  const unsorted: string[] = ['folder,file,title'];
  let sorted = 0;
  let inBooks = 0;
  let hindi = 0;
  let videos = 0;
  try {
    db.exec(`
      CREATE TABLE topics (
        id TEXT PRIMARY KEY, parent_id TEXT REFERENCES topics(id),
        name_en TEXT NOT NULL, name_hi TEXT NOT NULL, depth INTEGER NOT NULL, sort INTEGER NOT NULL
      );
      CREATE TABLE videos (
        id INTEGER PRIMARY KEY, rel_path TEXT NOT NULL UNIQUE, folder TEXT NOT NULL, file TEXT NOT NULL,
        title TEXT NOT NULL, headword TEXT NOT NULL, gloss TEXT NOT NULL DEFAULT '', lang TEXT NOT NULL, variant INTEGER NOT NULL,
        note TEXT, bytes INTEGER NOT NULL, drive_id TEXT NOT NULL, source TEXT NOT NULL,
        in_books INTEGER NOT NULL, primary_topic TEXT REFERENCES topics(id)
      );
      CREATE TABLE video_topics (
        video_id INTEGER NOT NULL REFERENCES videos(id), topic_id TEXT NOT NULL REFERENCES topics(id),
        kind TEXT NOT NULL CHECK (kind IN ('lexicon','folder','textbook','ai')),
        score REAL NOT NULL, matched TEXT NOT NULL,
        PRIMARY KEY (video_id, topic_id)
      );
      CREATE INDEX video_topics_topic ON video_topics(topic_id, score DESC);
      CREATE INDEX videos_headword ON videos(headword);
    `);
    const topicIns = db.prepare('INSERT INTO topics VALUES (?, ?, ?, ?, ?, ?)');
    const videoIns = db.prepare(
      'INSERT INTO videos (rel_path, folder, file, title, headword, gloss, lang, variant, note, bytes, drive_id, source, in_books, primary_topic) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    );
    const linkIns = db.prepare('INSERT OR REPLACE INTO video_topics VALUES (?, ?, ?, ?, ?)');

    db.transaction(() => {
      for (const t of allTopics) topicIns.run(t.id, t.parentId, t.en, t.hi, t.depth, t.sort);
      for (const row of inventory) {
        if (!VIDEO.test(row.file)) continue;
        videos++;
        const parsed = parseVideoName(row.file);
        const segments = row.folder === '.' ? [] : row.folder.split('/');
        const top = segments[0] ?? '';
        const source = top.trim().startsWith('New 2500') ? (segments[1] ?? top).trim() : top.trim() || 'root';
        const keywordMatches = classifier.classify(parsed, top);
        const label = labels?.get(labelKey(parsed.lang, parsed.phrase || parsed.title));
        // A reviewed headword keeps only its reviewed topics (plus a themed folder's topic). The
        // keyword guess is what the review corrects, so it is dropped rather than merged.
        const matches = label
          ? [
              ...keywordMatches.filter((m) => m.kind === 'folder'),
              ...label.topics.map((topicId, n) => ({ topicId, kind: 'ai' as const, score: 4 - n, matched: 'ai' })),
            ]
          : keywordMatches;
        const books = textbooks?.find(parsed) ?? [];
        const isNcert = top.trim() === 'NCERT 156 new';

        // With a curated curriculum only the English book is matched from its text (its chapters are
        // English); the Hindi-medium books are covered by the curated sign lists instead, because
        // matching English signs against Hindi text would only produce noise.
        const textbookLinks = books.flatMap((b) => {
          if (curriculum) {
            const n = /(\d{2})$/.exec(b.chapter.file);
            const chapter = n ? Number(n[1]) : 0;
            const exists = curriculum.subjects.find((s) => s.id === b.chapter.subject.id)?.chapters.some((c) => c.n === chapter);
            return b.chapter.subject.id === 'english' && exists
              ? [{ topicId: `class6.english.${chapter}`, score: b.count, matched: parsed.phrase }]
              : [];
          }
          return [{ topicId: `class6.${b.chapter.subject.id}.${b.chapter.file}`, score: b.count, matched: parsed.phrase }];
        });
        const primary = primaryTopic(matches, taxonomy);
        const inBook = textbookLinks.length > 0 || isNcert;
        const id = Number(
          videoIns.run(
            path.posix.join(row.folder, row.file), row.folder, row.file, parsed.title, parsed.phrase || parsed.title, label?.gloss ?? '',
            parsed.lang, parsed.variant, parsed.note, row.bytes, row.driveId, source, inBook ? 1 : 0, primary,
          ).lastInsertRowid,
        );
        for (const m of matches) linkIns.run(id, m.topicId, m.kind, m.score, m.matched);
        for (const b of textbookLinks) {
          linkIns.run(id, b.topicId, 'textbook', b.score, b.matched);
          // Also file it under the subject itself, so "Class 6 → Science" lists every chapter's words.
          linkIns.run(id, b.topicId.split('.').slice(0, 2).join('.'), 'textbook', b.score, b.matched);
        }
        if (isNcert) linkIns.run(id, 'class6.ncert', 'folder', 5, 'NCERT 156 new');

        if (inBook) inBooks++;
        if (parsed.lang === 'hi') hindi++;
        if (matches.length > 0 || books.length > 0 || isNcert) sorted++;
        else unsorted.push([row.folder, row.file, parsed.title].map(csvCell).join(','));
      }
    })();

    if (curriculum) {
      // English chapters are matched from their own text, which is full of exercise wording
      // ("word", "sentence", "listen") and pronouns. Drop those and keep each chapter to its top signs.
      const instruction = new Set(
        'word words sentence sentences listen read write answer column give call noting tick circle match unit story chapter page his her she he they them their this that with from have been were what when which'.split(' '),
      );
      for (const subject of curriculum.subjects.filter((s) => s.id === 'english')) {
        for (const c of subject.chapters) {
          const topic = `class6.${subject.id}.${c.n}`;
          const rows = db
            .prepare(
              `SELECT vt.video_id AS id, lower(v.headword) AS headword FROM video_topics vt JOIN videos v ON v.id = vt.video_id
               WHERE vt.topic_id = ? ORDER BY vt.score DESC, v.id`,
            )
            .all(topic) as { id: number; headword: string }[];
          const keep = new Set<string>();
          const drop = db.prepare('DELETE FROM video_topics WHERE video_id = ? AND topic_id IN (?, ?)');
          for (const row of rows) {
            if (instruction.has(row.headword) || row.headword.length < 4 || keep.size >= 40) {
              if (!keep.has(row.headword)) drop.run(row.id, topic, `class6.${subject.id}`);
            } else keep.add(row.headword);
          }
        }
      }
    }

    if (curriculum && chapterSigns) {
      // Curated lists: every video that shares a listed headword joins the chapter, best first.
      const byHeadword = db.prepare('SELECT id FROM videos WHERE lower(headword) = ?');
      const link = db.prepare('INSERT OR REPLACE INTO video_topics VALUES (?, ?, ?, ?, ?)');
      const markInBooks = db.prepare('UPDATE videos SET in_books = 1 WHERE id = ?');
      db.transaction(() => {
        for (const [subject, chapters] of Object.entries(chapterSigns)) {
          for (const [n, headwords] of Object.entries(chapters)) {
            headwords.forEach((headword, rank) => {
              for (const row of byHeadword.all(headword.toLowerCase()) as { id: number }[]) {
                link.run(row.id, `class6.${subject}.${n}`, 'ai', 1000 - rank, headword);
                link.run(row.id, `class6.${subject}`, 'ai', 1000 - rank, headword);
                markInBooks.run(row.id);
              }
            });
          }
        }
      })();
    }

    const byTopic = (
      db
        .prepare(
          `SELECT t.id, t.name_en AS name, count(DISTINCT vt.video_id) AS videos
           FROM topics t LEFT JOIN video_topics vt ON vt.topic_id = t.id
           GROUP BY t.id ORDER BY t.sort`,
        )
        .all() as { id: string; name: string; videos: number }[]
    ).filter((r) => !r.id.startsWith('class6.') || r.id.split('.').length < 3);

    await writeFile(path.join(outDir, 'unsorted.csv'), `${unsorted.join('\n')}\n`);
    await writeFile(
      path.join(outDir, 'topic-counts.csv'),
      `topic,name,videos\n${byTopic.map((r) => `${r.id},${csvCell(r.name)},${r.videos}`).join('\n')}\n`,
    );
    return { videos, sorted, unsorted: videos - sorted, inBooks, hindi, byTopic };
  } finally {
    db.close();
  }
}

export async function loadInventory(file: string): Promise<InventoryRow[]> {
  return parseInventory(await readFile(file, 'utf8'));
}

export { loadTextbooks };

export interface LibraryExport {
  topics: number;
  videos: number;
  links: number;
  bytes: number;
}

/**
 * The small database the app bundles: topic tree, one row per video (title and Drive file id
 * only, never the video), and which topics each video belongs to. Topics with no videos are left out.
 */
export function exportAppLibrary(topicDbFile: string, outFile: string): LibraryExport {
  const src = new Database(topicDbFile, { readonly: true });
  rmSync(outFile, { force: true });
  const out = new Database(outFile);
  try {
    out.pragma('journal_mode = DELETE');
    out.exec(`
      CREATE TABLE meta (key TEXT PRIMARY KEY, value TEXT NOT NULL);
      CREATE TABLE lib_topics (
        id TEXT PRIMARY KEY, parent_id TEXT, name_en TEXT NOT NULL, name_hi TEXT NOT NULL,
        depth INTEGER NOT NULL, sort INTEGER NOT NULL, video_count INTEGER NOT NULL
      );
      CREATE TABLE lib_videos (
        id INTEGER PRIMARY KEY, title TEXT NOT NULL, lang TEXT NOT NULL, variant INTEGER NOT NULL,
        drive_id TEXT NOT NULL, bytes INTEGER NOT NULL, in_books INTEGER NOT NULL, gloss TEXT NOT NULL DEFAULT ''
      );
      CREATE TABLE lib_video_topics (
        topic_id TEXT NOT NULL, video_id INTEGER NOT NULL, score REAL NOT NULL,
        PRIMARY KEY (topic_id, video_id)
      ) WITHOUT ROWID;
      CREATE INDEX lib_videos_title ON lib_videos(title COLLATE NOCASE);
    `);

    const topics = src.prepare('SELECT * FROM topics ORDER BY sort').all() as {
      id: string; parent_id: string | null; name_en: string; name_hi: string; depth: number; sort: number;
    }[];
    const links = src.prepare('SELECT topic_id, video_id, max(score) AS score FROM video_topics GROUP BY topic_id, video_id').all() as {
      topic_id: string; video_id: number; score: number;
    }[];

    // A topic lists its own videos and everything under its sub-topics, so "Science" is never empty.
    const children = new Map<string | null, string[]>();
    for (const t of topics) children.set(t.parent_id, [...(children.get(t.parent_id) ?? []), t.id]);
    const own = new Map<string, Set<number>>();
    for (const l of links) own.set(l.topic_id, (own.get(l.topic_id) ?? new Set()).add(l.video_id));
    const all = new Map<string, Set<number>>();
    const collect = (id: string): Set<number> => {
      const set = new Set(own.get(id) ?? []);
      for (const c of children.get(id) ?? []) for (const v of collect(c)) set.add(v);
      all.set(id, set);
      return set;
    };
    for (const root of children.get(null) ?? []) collect(root);

    const videos = src
      .prepare('SELECT id, title, lang, variant, drive_id, bytes, in_books, gloss FROM videos WHERE drive_id <> \'\' ORDER BY id')
      .all() as { id: number; title: string; lang: string; variant: number; drive_id: string; bytes: number; in_books: number; gloss: string }[];

    out.transaction(() => {
      const putTopic = out.prepare('INSERT INTO lib_topics VALUES (?, ?, ?, ?, ?, ?, ?)');
      for (const t of topics) {
        const count = all.get(t.id)?.size ?? 0;
        if (count > 0) putTopic.run(t.id, t.parent_id, t.name_en, t.name_hi, t.depth, t.sort, count);
      }
      const putVideo = out.prepare('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
      for (const v of videos) putVideo.run(v.id, v.title, v.lang, v.variant, v.drive_id, v.bytes, v.in_books, v.gloss);
      const known = new Set(videos.map((v) => v.id));
      const putLink = out.prepare('INSERT INTO lib_video_topics VALUES (?, ?, ?)');
      for (const l of links) {
        if (known.has(l.video_id) && (all.get(l.topic_id)?.size ?? 0) > 0) putLink.run(l.topic_id, l.video_id, l.score);
      }
      out.prepare('INSERT INTO meta VALUES (?, ?)').run('library_schema', '1');
      out.prepare('INSERT INTO meta VALUES (?, ?)').run('built', new Date().toISOString().slice(0, 10));
    })();
    out.exec('VACUUM');
    const count = (sql: string) => (out.prepare(sql).get() as { n: number }).n;
    return {
      topics: count('SELECT count(*) AS n FROM lib_topics'),
      videos: count('SELECT count(*) AS n FROM lib_videos'),
      links: count('SELECT count(*) AS n FROM lib_video_topics'),
      bytes: 0,
    };
  } finally {
    src.close();
    out.close();
  }
}
