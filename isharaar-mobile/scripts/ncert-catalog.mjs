#!/usr/bin/env node
/**
 * Writes src/features/books/ncertCatalog.json from the shared NCERT folder on Google Drive.
 *
 *   npm run ncert:catalog -- [folderId]
 *
 * The folder (and everything in it) must be shared as "Anyone with the link: Viewer". It is read through
 * Drive's public folder page, so no key or login is needed; file sizes come from the download headers.
 * Set DRIVE_API_KEY (a Google Cloud API key with the Drive API enabled) to use the Drive API instead,
 * which is steadier for a large folder. Either way it runs only on a developer's machine and nothing
 * secret goes in the app. Expected layout: <folder>/Class_6_Books/<Subject>/<book>.pdf
 * (a folder named Class_<n>_Books itself also works as the root).
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const DEFAULT_FOLDER = '1BLA-xEz7SP495Z2yqvEGZNTvYi3vyIOg';
const OUT = fileURLToPath(new URL('../src/features/books/ncertCatalog.json', import.meta.url));
const FOLDER = 'application/vnd.google-apps.folder';

const SUBJECTS = { SST: 'Social Science', Physical: 'Physical Education', vocational: 'Vocational' };
const SUFFIX = { ps: 'Preface', gl: 'Glossary', ax: 'Appendix' };
/** Language subjects are for every learner, whichever medium their school teaches in. */
const LANGUAGE_SUBJECTS = new Set(['English', 'Hindi']);

/** "Class_6_Books" -> 6, anything else -> null. */
export const classOf = name => {
  const m = /^Class_?(\d{1,2})_?Books$/i.exec(name.trim());
  return m ? Number(m[1]) : null;
};

/**
 * "fhgp106.pdf" in "Maths" -> { title: "Maths – Chapter 6", lang: "hi", medium: "hi" }; null when it is not a
 * book PDF. `lang` is the language the pages are printed in; `medium` is whose book it is ('any' for
 * the English and Hindi language books).
 */
export function describe(fileName, subject) {
  const m = /^f([eh])[a-z]{2}1([a-z0-9]{2})\.pdf$/i.exec(fileName);
  if (!m) {
    return null;
  }
  const part = m[2].toLowerCase();
  const label = /^\d\d$/.test(part) ? `Chapter ${Number(part)}` : (SUFFIX[part] ?? part);
  const lang = m[1].toLowerCase() === 'e' ? 'en' : 'hi';
  return { title: `${SUBJECTS[subject] ?? subject} – ${label}`, lang, medium: LANGUAGE_SUBJECTS.has(subject) ? 'any' : lang };
}

/** `list(folderId)` returns [{id, name, mimeType, size}]; the walk is separate so it can be tested. */
export async function buildCatalog(rootId, list, getName, sizeOf = async () => 0) {
  const classes = {};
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
  for (const [klass, id] of roots) {
    const books = [];
    for (const subject of await list(id)) {
      if (subject.mimeType !== FOLDER) {
        continue;
      }
      for (const file of await list(subject.id)) {
        const info = file.mimeType === FOLDER ? null : describe(file.name, subject.name);
        if (!info) {
          continue;
        }
        const bytes = Number(file.size) > 0 ? Number(file.size) : await sizeOf(file.id);
        if (bytes > 0) {
          books.push({ driveId: file.id, file: file.name, subject: subject.name, ...info, bytes });
        }
      }
    }
    books.sort((a, b) => a.subject.localeCompare(b.subject) || a.file.localeCompare(b.file));
    classes[String(klass)] = books.map(({ driveId, file, subject, title, lang, medium, bytes }) => ({ driveId, file, subject, title, lang, medium, bytes }));
  }
  return classes;
}

/** Lists a folder through Drive's public folder page (no key). Entries link to /drive/folders/ or /file/d/. */
async function listKeyless(id) {
  const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${id}`);
  if (!res.ok) {
    throw new Error(`Drive answered ${res.status} for a folder. Is it shared with "Anyone with the link"?`);
  }
  const html = await res.text();
  const out = [];
  const entry = /id="entry-([A-Za-z0-9_-]+)".*?<a href="([^"]+)".*?flip-entry-title">([^<]*)</gs;
  for (const m of html.matchAll(entry)) {
    out.push({ id: m[1], name: m[3].replace(/&amp;/g, '&'), mimeType: m[2].includes('/drive/folders/') ? FOLDER : 'file' });
  }
  return out;
}

/** A file's size from the download headers (the public folder page does not show it). */
async function sizeKeyless(id) {
  const res = await fetch(`https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`, { method: 'HEAD' });
  return res.ok ? Number(res.headers.get('content-length') ?? 0) : 0;
}

async function main() {
  const key = process.env.DRIVE_API_KEY;
  const root = process.argv[2] ?? DEFAULT_FOLDER;
  let classes;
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
    classes = await buildCatalog(root, list, async id => (await api(`files/${id}`, { fields: 'name' })).name);
  } else {
    // The public page does not give a folder's own name, so a root that is itself Class_<n>_Books is not
    // detected here: pass the parent folder (the default).
    classes = await buildCatalog(root, listKeyless, async () => 'shared', sizeKeyless);
  }
  if (Object.keys(classes).length === 0) {
    throw new Error('No Class_<n>_Books folder found.');
  }
  const catalog = { source: `https://drive.google.com/drive/folders/${root}`, generatedAt: new Date().toISOString(), classes };
  writeFileSync(OUT, `${JSON.stringify(catalog, null, 2)}\n`);
  for (const [klass, books] of Object.entries(classes)) {
    const mb = Math.round(books.reduce((s, b) => s + b.bytes, 0) / 1048576);
    console.log(`Class ${klass}: ${books.length} books, ${mb} MB`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(error => {
    console.error(error.message);
    process.exit(1);
  });
}
