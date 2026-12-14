// Builds the ISL video topic database from a file inventory (folder, file, ext, bytes) and the
// extracted NCERT textbooks (Classes 1-10, English and Hindi medium). The inventory is a list of names and sizes only: the videos
// themselves are never read here.

import { copyFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import Database from 'better-sqlite3';
import { createClassifier, flattenTaxonomy, primaryTopic, type FlatTopic } from './classify.ts';
import { parseVideoName } from './parse.ts';
import { chapterNames, chapterTopicId, isMultiPart, subjectTopicId, type ChapterRef } from './chapters.ts';
import { classTopic, SUBJECT_DEFS } from './taxonomy.ts';
import { loadTextbooks, type TextbookIndex } from './textbooks.ts';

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

export async function loadAiLabels(
  file: string,
  knownTopics: ReadonlySet<string>,
): Promise<Map<string, AiLabel>> {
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
  /** Videos linked to each class (distinct), and chapter topics per class and subject. */
  byClass: { class: number; videos: number; subjects: number; chapters: number }[];
  bySubject: { id: string; name: string; chapters: number; videos: number }[];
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

const csvCell = (v: string | number) =>
  /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);

/** Words that fill exercise pages ("listen", "sentence") and say nothing about a chapter's subject. */
const INSTRUCTION = new Set(
  'word words sentence sentences listen read write answer column give call noting tick circle match unit story chapter page his her she he they them their this that with from have been were what when which'.split(
    ' ',
  ),
);

/** At most this many distinct words per chapter come from the textbook text; curated lists are not capped. */
const MAX_TEXT_WORDS_PER_CHAPTER = 40;

/**
 * Which subjects a curated curriculum already covers. Their English text is not matched again
 * (the curated lists are better), except the English subject, whose chapters are only text.
 */
export function curatedRules(curriculum?: Curriculum) {
  const curated = new Set((curriculum?.subjects ?? []).map((s) => `${curriculum?.class}.${s.id}`));
  const chapters = new Set(
    (curriculum?.subjects ?? []).flatMap((s) =>
      s.chapters.map((c) => chapterTopicId(curriculum?.class ?? 0, s.id, c.n)),
    ),
  );
  return {
    skipEnglish: (klass: number, subjectId: string) =>
      curated.has(`${klass}.${subjectId}`) && subjectId !== 'english',
    /** The curated English subject is ranked among its own chapters, as it was before other classes existed. */
    ownRanking: (klass: number, subjectId: string) =>
      curated.has(`${klass}.${subjectId}`) && subjectId === 'english',
    /** A curated subject only takes the chapters its curriculum lists. */
    include: (ref: ChapterRef) => !curated.has(`${ref.klass}.${ref.subject.id}`) || chapters.has(ref.topicId),
  };
}

/**
 * The textbook half of the topic tree: class -> subject -> chapter for every class that has
 * chapters. Ids are `class{N}`, `class{N}.{subjectId}`, `class{N}.{subjectId}.{chapterNumber}`.
 * A curated curriculum (Class 6) supplies its own chapters and titles for the subjects it lists.
 */
export function buildTopicTree(
  chapters: readonly ChapterRef[],
  curriculum: Curriculum | undefined,
  firstSort: number,
): FlatTopic[] {
  const out: FlatTopic[] = [];
  const push = (t: Omit<FlatTopic, 'sort' | 'keywords'>) =>
    out.push({ ...t, sort: firstSort + out.length, keywords: [] });
  const classes = new Set(chapters.map((c) => c.klass));
  if (curriculum) classes.add(curriculum.class);
  for (const klass of [...classes].sort((a, b) => a - b)) {
    const ct = classTopic(klass);
    push({ id: ct.id, parentId: null, en: ct.en, hi: ct.hi, depth: 0 });
    if (klass === 6)
      push({
        id: 'class6.ncert',
        parentId: 'class6',
        en: 'NCERT key terms',
        hi: 'एनसीईआरटी के मुख्य शब्द',
        depth: 1,
      });
    const done = new Set<string>();
    if (curriculum && curriculum.class === klass) {
      for (const s of curriculum.subjects) {
        done.add(s.id);
        push({ id: subjectTopicId(klass, s.id), parentId: ct.id, en: s.en, hi: s.hi, depth: 1 });
        for (const c of s.chapters) {
          push({
            id: chapterTopicId(klass, s.id, c.n),
            parentId: subjectTopicId(klass, s.id),
            en: `Chapter ${c.n} · ${c.en}`,
            hi: `अध्याय ${c.n} · ${c.hi}`,
            depth: 2,
          });
        }
      }
    }
    const mine = chapters.filter((c) => c.klass === klass && !done.has(c.subject.id));
    const subjects = [...new Set(mine.map((c) => c.subject.id))].sort(
      (a, b) =>
        SUBJECT_DEFS.findIndex((d) => d.id === a) - SUBJECT_DEFS.findIndex((d) => d.id === b) ||
        a.localeCompare(b),
    );
    for (const id of subjects) {
      const refs = mine.filter((c) => c.subject.id === id).sort((a, b) => a.n - b.n);
      const subject = (refs[0] as ChapterRef).subject;
      push({ id: subjectTopicId(klass, id), parentId: ct.id, en: subject.en, hi: subject.hi, depth: 1 });
      const multi = isMultiPart(chapters, klass, id);
      for (const ref of refs) {
        const names = chapterNames(ref, multi);
        push({ id: ref.topicId, parentId: subjectTopicId(klass, id), en: names.en, hi: names.hi, depth: 2 });
      }
    }
  }
  return out;
}

export async function buildTopicDb(options: {
  inventory: readonly InventoryRow[];
  textbooks: TextbookIndex | null;
  outDir: string;
  /** AI-reviewed topics. When a headword has one, it replaces the keyword guess. */
  labels?: ReadonlyMap<string, AiLabel>;
  /** Curated chapters for one class (6). Replaces the textbook-derived chapters of its subjects. */
  curriculum?: Curriculum;
  chapterSigns?: ChapterSigns;
}): Promise<TopicStats> {
  const { inventory, textbooks, outDir, labels, curriculum, chapterSigns } = options;
  await mkdir(outDir, { recursive: true });
  const dbFile = path.join(outDir, 'isl-topics.db');
  await rm(dbFile, { force: true });

  const taxonomy = flattenTaxonomy();
  const classifier = createClassifier(taxonomy);
  const bookTopics = buildTopicTree(textbooks?.chapters ?? [], curriculum, taxonomy.length);
  const allTopics = [...taxonomy, ...bookTopics];
  const topicIds = new Set(allTopics.map((t) => t.id));
  const curatedClass = curriculum?.class ?? 0;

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
      -- basis: 0 curated list or keyword, 1 English text, 2 Hindi title in Hindi text,
      -- 3 Hindi word via a Wiktionary first-sense meaning, 4 via a looser or generated (unreviewed) meaning.
      CREATE TABLE video_topics (
        video_id INTEGER NOT NULL REFERENCES videos(id), topic_id TEXT NOT NULL REFERENCES topics(id),
        kind TEXT NOT NULL CHECK (kind IN ('lexicon','folder','textbook','ai')),
        score REAL NOT NULL, matched TEXT NOT NULL, basis INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (video_id, topic_id)
      );
      CREATE INDEX video_topics_topic ON video_topics(topic_id, score DESC);
      CREATE INDEX videos_headword ON videos(headword);
    `);
    const topicIns = db.prepare('INSERT INTO topics VALUES (?, ?, ?, ?, ?, ?)');
    const videoIns = db.prepare(
      'INSERT INTO videos (rel_path, folder, file, title, headword, gloss, lang, variant, note, bytes, drive_id, source, in_books, primary_topic) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    );
    // A second link to the same chapter keeps the better score and the better (lower) basis.
    const linkIns = db.prepare(
      `INSERT INTO video_topics (video_id, topic_id, kind, score, matched, basis) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT (video_id, topic_id) DO UPDATE SET
         kind = CASE WHEN excluded.score > score THEN excluded.kind ELSE kind END,
         matched = CASE WHEN excluded.score > score THEN excluded.matched ELSE matched END,
         score = max(score, excluded.score), basis = min(basis, excluded.basis)`,
    );

    interface Pending {
      videoId: number;
      topicId: string;
      score: number;
      matched: string;
      basis: number;
      headword: string;
      lang: string;
    }
    const pending: Pending[] = [];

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
              ...label.topics.map((topicId, n) => ({
                topicId,
                kind: 'ai' as const,
                score: 4 - n,
                matched: 'ai',
              })),
            ]
          : keywordMatches;
        const books = (textbooks?.find(parsed) ?? []).filter((b) => topicIds.has(b.topicId));
        const isNcert = top.trim() === 'NCERT 156 new';
        const primary = primaryTopic(matches, taxonomy);
        const inBook = books.length > 0 || isNcert;
        const id = Number(
          videoIns.run(
            path.posix.join(row.folder, row.file),
            row.folder,
            row.file,
            parsed.title,
            parsed.phrase || parsed.title,
            label?.gloss ?? '',
            parsed.lang,
            parsed.variant,
            parsed.note,
            row.bytes,
            row.driveId,
            source,
            inBook ? 1 : 0,
            primary,
          ).lastInsertRowid,
        );
        for (const m of matches) linkIns.run(id, m.topicId, m.kind, m.score, m.matched, 0);
        for (const b of books) {
          pending.push({
            videoId: id,
            topicId: b.topicId,
            score: b.count,
            matched: parsed.phrase || parsed.title,
            basis: b.basis,
            headword: parsed.phrase,
            lang: parsed.lang,
          });
        }
        if (isNcert) linkIns.run(id, 'class6.ncert', 'folder', 5, 'NCERT 156 new', 0);

        if (inBook) inBooks++;
        if (parsed.lang === 'hi') hindi++;
        if (matches.length > 0 || books.length > 0 || isNcert) sorted++;
        else unsorted.push([row.folder, row.file, parsed.title].map(csvCell).join(','));
      }

      // Text matches: keep each chapter to its strongest signs (all variants of a word together),
      // dropping exercise wording, then link the chapter and, as a roll-up, its subject.
      const byTopic = new Map<string, Pending[]>();
      for (const p of pending) (byTopic.get(p.topicId) ?? byTopic.set(p.topicId, []).get(p.topicId)!).push(p);
      for (const [topicId, list] of byTopic) {
        const best = new Map<string, number>();
        for (const p of list) {
          const key = `${p.lang}|${p.headword}`;
          if (p.lang === 'en' && (INSTRUCTION.has(p.headword) || p.headword.length < 4)) continue;
          best.set(key, Math.max(best.get(key) ?? 0, p.score));
        }
        const keep = new Set(
          [...best.entries()]
            .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
            .slice(0, MAX_TEXT_WORDS_PER_CHAPTER)
            .map(([k]) => k),
        );
        for (const p of list) {
          if (!keep.has(`${p.lang}|${p.headword}`)) continue;
          linkIns.run(p.videoId, topicId, 'textbook', p.score, p.matched, p.basis);
          linkIns.run(
            p.videoId,
            topicId.split('.').slice(0, 2).join('.'),
            'textbook',
            p.score,
            p.matched,
            p.basis,
          );
        }
      }
    })();

    if (curriculum && chapterSigns) {
      // Curated lists: every video that shares a listed headword joins the chapter, best first.
      const byHeadword = db.prepare('SELECT id FROM videos WHERE lower(headword) = ?');
      const markInBooks = db.prepare('UPDATE videos SET in_books = 1 WHERE id = ?');
      db.transaction(() => {
        for (const [subject, chapters] of Object.entries(chapterSigns)) {
          for (const [n, headwords] of Object.entries(chapters)) {
            headwords.forEach((headword, rank) => {
              for (const row of byHeadword.all(headword.toLowerCase()) as { id: number }[]) {
                linkIns.run(row.id, `class${curatedClass}.${subject}.${n}`, 'ai', 1000 - rank, headword, 0);
                linkIns.run(row.id, `class${curatedClass}.${subject}`, 'ai', 1000 - rank, headword, 0);
                markInBooks.run(row.id);
              }
            });
          }
        }
      })();
    }

    const counts = db
      .prepare(
        `SELECT t.id, t.name_en AS name, count(DISTINCT vt.video_id) AS videos
         FROM topics t LEFT JOIN video_topics vt ON vt.topic_id = t.id
         GROUP BY t.id ORDER BY t.sort`,
      )
      .all() as { id: string; name: string; videos: number }[];
    const isChapter = (id: string) => /^class\d+\.[^.]+\.[^.]+$/.test(id);
    const byTopic = counts.filter((r) => !isChapter(r.id));
    const bySubject = counts
      .filter((r) => /^class\d+\.[^.]+$/.test(r.id))
      .map((r) => ({
        ...r,
        chapters: counts.filter((c) => c.id.startsWith(`${r.id}.`) && isChapter(c.id)).length,
      }));
    const classVideos = db.prepare(
      "SELECT count(DISTINCT video_id) AS n FROM video_topics WHERE topic_id = ? OR topic_id LIKE ? || '.%'",
    );
    const byClass = counts
      .filter((r) => /^class\d+$/.test(r.id))
      .map((r) => ({
        class: Number(r.id.slice(5)),
        videos: (classVideos.get(r.id, r.id) as { n: number }).n,
        subjects: bySubject.filter((s) => s.id.startsWith(`${r.id}.`)).length,
        chapters: counts.filter((c) => c.id.startsWith(`${r.id}.`) && isChapter(c.id)).length,
      }));

    await writeFile(path.join(outDir, 'unsorted.csv'), `${unsorted.join('\n')}\n`);
    await writeFile(
      path.join(outDir, 'topic-counts.csv'),
      `topic,name,videos\n${byTopic.map((r) => `${r.id},${csvCell(r.name)},${r.videos}`).join('\n')}\n`,
    );
    return { videos, sorted, unsorted: videos - sorted, inBooks, hindi, byTopic, byClass, bySubject };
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
 * Copies `lib_hi_en` and `lib_meta` (the Hindi to English meanings, imported by `lemma:hi-en`) from
 * an earlier library.db, so re-exporting the topics does not lose the Hindi sign fallback. The
 * English titles are unchanged by a topic rebuild, so the pairs stay valid.
 */
function keepHindiMeanings(out: Database.Database, from: string): void {
  if (!existsSync(from)) {
    throw new Error(`--keep-from database not found: ${from}`);
  }
  out.exec(`ATTACH DATABASE '${from.replace(/'/g, "''")}' AS old`);
  try {
    const has = (t: string) =>
      out.prepare("SELECT 1 FROM old.sqlite_master WHERE type = 'table' AND name = ?").get(t) !== undefined;
    if (!has('lib_hi_en')) {
      throw new Error(`--keep-from database has no lib_hi_en table: ${from}`);
    }
    out.exec(`CREATE TABLE lib_hi_en (hindi TEXT NOT NULL, english TEXT NOT NULL, rank INTEGER NOT NULL, source TEXT NOT NULL, PRIMARY KEY (hindi, english)) WITHOUT ROWID;
      INSERT INTO lib_hi_en SELECT hindi, english, rank, source FROM old.lib_hi_en;`);
    if (has('lib_meta')) {
      out.exec(
        'CREATE TABLE lib_meta (key TEXT PRIMARY KEY, value TEXT NOT NULL); INSERT INTO lib_meta SELECT key, value FROM old.lib_meta;',
      );
    }
  } finally {
    out.exec('DETACH DATABASE old');
  }
}

/**
 * The small database the app bundles: topic tree, one row per video (title and Drive file id
 * only, never the video), and which topics each video belongs to. Topics with no videos are left out.
 */
export function exportAppLibrary(
  topicDbFile: string,
  outFile: string,
  options: { keepFrom?: string } = {},
): LibraryExport {
  const src = new Database(topicDbFile, { readonly: true });
  let keepPath = options.keepFrom;
  let tempKeepDir: string | undefined;
  if (keepPath) {
    if (!existsSync(keepPath)) {
      src.close();
      throw new Error(`--keep-from database not found: ${keepPath}`);
    }
    if (path.resolve(keepPath) === path.resolve(outFile)) {
      tempKeepDir = mkdtempSync(path.join(tmpdir(), 'isharaar-keep-'));
      const tempKeep = path.join(tempKeepDir, 'old-library.db');
      copyFileSync(keepPath, tempKeep);
      keepPath = tempKeep;
    }
  }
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
        -- how the link was made: 0 curated, 1 English text, 2 Hindi title in Hindi text,
        -- 3 Hindi word via a Wiktionary first-sense meaning, 4 via a looser or generated (unreviewed) meaning. Added later; ignorable.
        basis INTEGER NOT NULL DEFAULT 0,
        PRIMARY KEY (topic_id, video_id)
      ) WITHOUT ROWID;
      CREATE INDEX lib_videos_title ON lib_videos(title COLLATE NOCASE);
      CREATE INDEX lib_videos_drive ON lib_videos(drive_id);
    `);

    const topics = src.prepare('SELECT * FROM topics ORDER BY sort').all() as {
      id: string;
      parent_id: string | null;
      name_en: string;
      name_hi: string;
      depth: number;
      sort: number;
    }[];
    const links = src
      .prepare(
        'SELECT topic_id, video_id, max(score) AS score, min(basis) AS basis FROM video_topics GROUP BY topic_id, video_id',
      )
      .all() as {
      topic_id: string;
      video_id: number;
      score: number;
      basis: number;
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
      .prepare(
        "SELECT id, title, lang, variant, drive_id, bytes, in_books, gloss FROM videos WHERE drive_id <> '' ORDER BY id",
      )
      .all() as {
      id: number;
      title: string;
      lang: string;
      variant: number;
      drive_id: string;
      bytes: number;
      in_books: number;
      gloss: string;
    }[];

    out.transaction(() => {
      const putTopic = out.prepare('INSERT INTO lib_topics VALUES (?, ?, ?, ?, ?, ?, ?)');
      for (const t of topics) {
        const count = all.get(t.id)?.size ?? 0;
        if (count > 0) putTopic.run(t.id, t.parent_id, t.name_en, t.name_hi, t.depth, t.sort, count);
      }
      const putVideo = out.prepare('INSERT INTO lib_videos VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
      for (const v of videos)
        putVideo.run(v.id, v.title, v.lang, v.variant, v.drive_id, v.bytes, v.in_books, v.gloss);
      const known = new Set(videos.map((v) => v.id));
      const putLink = out.prepare(
        'INSERT INTO lib_video_topics (topic_id, video_id, score, basis) VALUES (?, ?, ?, ?)',
      );
      for (const l of links) {
        if (known.has(l.video_id) && (all.get(l.topic_id)?.size ?? 0) > 0)
          putLink.run(l.topic_id, l.video_id, l.score, l.basis);
      }
      out.prepare('INSERT INTO meta VALUES (?, ?)').run('library_schema', '1');
      out.prepare('INSERT INTO meta VALUES (?, ?)').run('built', new Date().toISOString().slice(0, 10));
    })();
    if (keepPath) keepHindiMeanings(out, keepPath);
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
    if (tempKeepDir) rmSync(tempKeepDir, { recursive: true, force: true });
  }
}
