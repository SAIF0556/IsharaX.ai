#!/usr/bin/env node
/**
 * Writes src/features/books/ncertCatalog.json from the shared NCERT folder on Google Drive.
 *
 *   npm run ncert:catalog -- [folderId]
 *
 * Expected layout (the folder must be shared as "Anyone with the link: Viewer"):
 *
 *   NCERT/
 *   └── Class N/
 *       └── English | Hindi/            <- the medium of study
 *           └── <Subject>/
 *               └── <Book title>/
 *                   └── chapter PDFs
 *
 * It is read through Drive's public folder page, so no key or login is needed; file sizes come from the
 * download headers. Set DRIVE_API_KEY (a Google Cloud API key with the Drive API enabled) to use the Drive
 * API instead, which is steadier for a large folder. Either way it runs only on a developer's machine and
 * nothing secret goes in the app. A folder that is itself "Class N" also works as the root (API key only).
 * Anything that is not a .pdf (cover images, .DS_Store) is ignored.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEFAULT_FOLDER = '1uX5yetaZqMjYlLksDNV8-BRnTgO5i820';
const OUT = fileURLToPath(new URL('../src/features/books/ncertCatalog.json', import.meta.url));
const FOLDER = 'application/vnd.google-apps.folder';

const SUFFIX = { ps: 'Preface', gl: 'Glossary', ax: 'Appendix' };
const MEDIA = { english: 'en', hindi: 'hi' };
/** The app stores files as books/ncert/class<N>/<subject>/<file>, and the file name must be this simple. */
const SAFE_FILE = /^[A-Za-z0-9_-]{1,40}\.pdf$/;

/** Matches `ncertCatalog.folderName` so catalog deduplication uses the exact on-phone path key. */
const folderName = subject => subject.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'books';

/** "Class 6", "Class_6_Books" -> 6, anything else -> null. */
export const classOf = name => {
  const m = /^Class[\s_]*(\d{1,2})(?:[\s_]*Books)?$/i.exec(name.trim());
  return m ? Number(m[1]) : null;
};

/** "English" -> 'en', "Hindi" -> 'hi', anything else -> null. */
export const mediumOf = name => MEDIA[name.trim().toLowerCase()] ?? null;

/**
 * "fhgp106.pdf" in the book "Ganita Prakash" -> { title: "Ganita Prakash – Chapter 6", lang: "hi" }; null when
 * it is not a usable PDF. NCERT codes are <class letter> + e|h (language of the pages) + 2-letter book + 1 + part,
 * e.g. fhgp106 (Class 6), aemr101 (Class 1). A name that does not follow the pattern is still kept, labelled by
 * its file name, and its pages are taken to be in the medium's language.
 */
export function describe(fileName, book, medium) {
  if (!SAFE_FILE.test(fileName)) {
    return null;
  }
  const m = /^[a-z]([eh])[a-z]{2}1([a-z0-9]{2})\.pdf$/i.exec(fileName);
  if (!m) {
    return { title: `${book} – ${fileName.replace(/\.pdf$/i, '')}`, lang: medium };
  }
  const part = m[2].toLowerCase();
  const label = /^\d\d$/.test(part) ? `Chapter ${Number(part)}` : (SUFFIX[part] ?? part);
  return { title: `${book} – ${label}`, lang: m[1].toLowerCase() === 'e' ? 'en' : 'hi' };
}

/**
 * `list(folderId)` returns [{id, name, mimeType, size}]; the walk is separate so it can be tested.
 * Returns { classes, skipped }: `skipped` names folders that were not understood or hold no PDF, so an
 * unfinished upload is visible instead of silently producing a short catalog.
 */
export async function buildCatalog(rootId, list, getName, sizeOf = async () => 0, concurrency = 1) {
  const classes = {};
  const skipped = [];
  const duplicates = [];
  const rootName = await getName(rootId);
  const roots = [];
  if (classOf(rootName) !== null) {
    roots.push([classOf(rootName), rootId]);
  } else {
    for (const child of await list(rootId)) {
      if (child.mimeType === FOLDER && classOf(child.name) !== null) {
        roots.push([classOf(child.name), child.id]);
      }
    }
  }
  const perClass = [];
  for (const [klass, id] of roots) {
    const books = [];
    const seenPaths = new Set();
    perClass.push([klass, books]);
    for (const mediumFolder of await list(id)) {
      const medium = mediumFolder.mimeType === FOLDER ? mediumOf(mediumFolder.name) : null;
      if (!medium) {
        if (mediumFolder.mimeType === FOLDER) {
          skipped.push(`Class ${klass}/${mediumFolder.name}: not "English" or "Hindi"`);
        }
        continue;
      }
      for (const subject of await list(mediumFolder.id)) {
        if (subject.mimeType !== FOLDER) {
          continue;
        }
        for (const book of await list(subject.id)) {
          if (book.mimeType !== FOLDER) {
            continue;
          }
          const where = `Class ${klass}/${mediumFolder.name}/${subject.name}/${book.name}`;
          let found = 0;
          for (const file of await list(book.id)) {
            const info = file.mimeType === FOLDER ? null : describe(file.name, book.name, medium);
            if (!info) {
              continue;
            }
            const phoneKey = `${folderName(subject.name)}/${file.name}`;
            // Two rows resolving to the same on-phone path (across books or mediums) would register twice.
            if (seenPaths.has(phoneKey)) {
              duplicates.push(`${where}/${file.name}`);
              found++;
              continue;
            }
            seenPaths.add(phoneKey);
            const row = { driveId: file.id, file: file.name, subject: subject.name, book: book.name, ...info, medium, bytes: Number(file.size) > 0 ? Number(file.size) : 0 };
            found++;
            books.push(row);
          }
          if (found === 0) {
            skipped.push(`${where}: no PDF files`);
          }
        }
      }
    }
  }
  // Sizes the folder listing did not give: fetched a few at a time (a failure throws: no partial catalog).
  const missing = perClass.flatMap(([, rows]) => rows).filter(r => r.bytes === 0);
  await pool(missing, concurrency, async row => {
    row.bytes = await sizeOf(row.driveId);
  });
  for (const [klass, rows] of perClass) {
    const books = rows.filter(r => r.bytes > 0);
    for (const dropped of rows.filter(r => r.bytes <= 0)) {
      skipped.push(`${dropped.subject}/${dropped.file}: size unknown, left out`);
    }
    books.sort((a, b) => a.medium.localeCompare(b.medium) || a.subject.localeCompare(b.subject) || a.file.localeCompare(b.file));
    classes[String(klass)] = books.map(({ driveId, file, subject, book, title, lang, medium, bytes }) => ({ driveId, file, subject, book, title, lang, medium, bytes }));
  }
  skipped.push(...duplicates.map(d => `${d}: uploaded twice, kept once`));
  return { classes, skipped };
}

/** Runs `fn` over `items` with at most `limit` in flight; the first failure rejects. */
export async function pool(items, limit, fn) {
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      await fn(items[next++]);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, worker));
}

/** Retries `fn` with growing waits (and a little jitter) on a throw; `sleep` is replaceable for tests. */
export async function withRetry(fn, { tries = 6, baseMs = 1500, sleep = ms => new Promise(r => setTimeout(r, ms)) } = {}) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (attempt >= tries) {
        throw error;
      }
      await sleep(baseMs * 2 ** (attempt - 1) + Math.floor(Math.random() * 400));
    }
  }
}

/** Lists a folder through Drive's public folder page (no key). Entries link to /drive/folders/ or /file/d/. */
async function listKeyless(id) {
  const html = await withRetry(async () => {
    const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${id}`);
    if (!res.ok) {
      throw new Error(`Drive answered ${res.status} for a folder. Is it shared with "Anyone with the link"?`);
    }
    return res.text();
  });
  const out = [];
  const entry = /id="entry-([A-Za-z0-9_-]+)".*?<a href="([^"]+)".*?flip-entry-title">([^<]*)</gs;
  for (const m of html.matchAll(entry)) {
    out.push({ id: m[1], name: m[3].replace(/&amp;/g, '&'), mimeType: m[2].includes('/drive/folders/') ? FOLDER : 'file' });
  }
  return out;
}

/** A file's size from the download headers (the public folder page does not show it). */
async function sizeKeyless(id) {
  const known = sizeCache[id];
  if (known > 0) {
    return known;
  }
  const bytes = await withRetry(async () => {
    const res = await fetch(`https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`, { method: 'HEAD' });
    if (!res.ok) {
      throw new Error(`Drive answered ${res.status} for file ${id}`);
    }
    return Number(res.headers.get('content-length') ?? 0);
  });
  sizeCache[id] = bytes;
  if (++sinceSave % 25 === 0) {
    saveCache();
  }
  return bytes;
}

/** Sizes already fetched survive a stopped run (and the previous catalog counts), so a retry resumes. */
const CACHE = process.env.NCERT_SIZE_CACHE ?? join(tmpdir(), 'ncert-sizes.json');
const sizeCache = {};
let sinceSave = 0;
function saveCache() {
  writeFileSync(CACHE, JSON.stringify(sizeCache));
}
function loadCache() {
  try {
    if (existsSync(CACHE)) {
      Object.assign(sizeCache, JSON.parse(readFileSync(CACHE, 'utf8')));
    }
    const old = JSON.parse(readFileSync(OUT, 'utf8'));
    for (const rows of Object.values(old.classes ?? {})) {
      for (const r of rows) {
        sizeCache[r.driveId] ??= r.bytes;
      }
    }
  } catch {
    // no cache yet: fine
  }
}

async function main() {
  const key = process.env.DRIVE_API_KEY;
  const root = process.argv[2] ?? DEFAULT_FOLDER;
  let result;
  if (key) {
    const api = async (path, params) => {
      const res = await fetch(`https://www.googleapis.com/drive/v3/${path}?${new URLSearchParams({ ...params, key })}`);
      if (!res.ok) {
        throw new Error(`Drive answered ${res.status}. Is the folder shared with "Anyone with the link"?`);
      }
      return res.json();
    };
    const list = async id => {
      const out = [];
      let pageToken;
      do {
        const page = await api('files', {
          q: `'${id}' in parents and trashed = false`,
          fields: 'nextPageToken, files(id, name, mimeType, size)',
          pageSize: '1000',
          ...(pageToken ? { pageToken } : {}),
        });
        out.push(...page.files);
        pageToken = page.nextPageToken;
      } while (pageToken);
      return out;
    };
    result = await buildCatalog(root, list, async id => (await api(`files/${id}`, { fields: 'name' })).name, async () => 0, 1);
  } else {
    // The public page does not give a folder's own name, so a root that is itself "Class N" is not
    // detected here: pass the parent folder (the default).
    loadCache();
    try {
      result = await buildCatalog(root, listKeyless, async () => 'shared', sizeKeyless, Number(process.env.NCERT_CONCURRENCY ?? 6));
    } finally {
      saveCache();
    }
  }
  const { classes, skipped } = result;
  if (Object.keys(classes).length === 0) {
    throw new Error('No "Class N" folder found.');
  }
  const catalog = { source: `https://drive.google.com/drive/folders/${root}`, generatedAt: new Date().toISOString(), classes };
  writeFileSync(OUT, `${JSON.stringify(catalog, null, 2)}\n`);
  for (const [klass, books] of Object.entries(classes)) {
    const mb = Math.round(books.reduce((s, b) => s + b.bytes, 0) / 1048576);
    const hi = books.filter(b => b.medium === 'hi').length;
    console.log(`Class ${klass}: ${books.length} books (${books.length - hi} English medium, ${hi} Hindi medium), ${mb} MB`);
  }
  for (const line of skipped) {
    console.warn(`skipped: ${line}`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(error.message);
    process.exit(1);
  });
}
