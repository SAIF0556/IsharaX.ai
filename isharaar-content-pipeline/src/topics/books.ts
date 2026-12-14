// Streams the NCERT textbook PDFs from the shared Drive folder: list, download one PDF, extract its
// text with `pdftotext`, delete the PDF. Only the text is kept, under `.local/textbooks` (git-ignored).
// The text is copyrighted: it stays on this machine and only topic names, ids and video links leave it.
//
// Layout of the output: <out>/class<N>/<en|hi>/<SubjectFolder>/<BookFolder>/<file>.txt
// and <out>/manifest.json (what was processed, what failed).

import { execFile } from 'node:child_process';
import { createWriteStream } from 'node:fs';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { promisify } from 'node:util';
import { convertLegacy, legacyFontFamily, parsePdfFonts } from './legacy-font.ts';

const run = promisify(execFile);
const FOLDER = 'folder';

export interface DriveEntry {
  id: string;
  name: string;
  kind: 'folder' | 'file';
}

export interface BookFile {
  klass: number;
  medium: 'en' | 'hi';
  /** Subject folder name as on Drive, e.g. "Science". */
  subject: string;
  /** Book folder name as on Drive, e.g. "Curiosity". */
  book: string;
  /** e.g. "iesc101.pdf". */
  file: string;
  driveId: string;
}

/**
 * done: usable text. empty: no text layer (scan). legacy-font: a Hindi book set in an old
 * non-Unicode font (Kruti Dev style), whose text is Latin-looking garbage; listed, never converted by guessing.
 */
export type FileStatus = 'done' | 'empty' | 'legacy-font' | 'failed';

export interface ManifestEntry extends BookFile {
  status: FileStatus;
  words: number;
  note?: string;
  /** Font check of the PDF (`pdffonts`): set once a PDF has been looked at, so it is not retried. */
  fonts?: string;
  /** Set when the text was converted from a legacy Devanagari font. */
  converted?: string;
}

export interface Manifest {
  updated: string;
  entries: Record<string, ManifestEntry>;
}

/** "Class 6", "Class_6_Books" -> 6, anything else -> null. */
export function classOf(name: string): number | null {
  const m = /^Class[\s_]*(\d{1,2})(?:[\s_]*Books)?$/i.exec(name.trim());
  return m ? Number(m[1]) : null;
}

export function mediumOf(name: string): 'en' | 'hi' | null {
  const n = name.trim().toLowerCase();
  return n === 'english' ? 'en' : n === 'hindi' ? 'hi' : null;
}

export const fileKey = (f: Pick<BookFile, 'klass' | 'medium' | 'subject' | 'book' | 'file'>) =>
  `${f.klass}/${f.medium}/${f.subject}/${f.book}/${f.file}`;

/** Where one chapter's text lives under the output folder. */
export function textPath(out: string, f: BookFile): string {
  return path.join(out, `class${f.klass}`, f.medium, f.subject, f.book, f.file.replace(/\.pdf$/i, '.txt'));
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export class DriveBlocked extends Error {}

async function withRetry<T>(fn: () => Promise<T>, tries = 5, baseMs = 2000): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await fn();
    } catch (e) {
      if (e instanceof DriveBlocked || attempt >= tries) throw e;
      await sleep(baseMs * 2 ** (attempt - 1) + Math.floor(Math.random() * 500));
    }
  }
}

export async function listFolder(id: string): Promise<DriveEntry[]> {
  const html = await withRetry(async () => {
    const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${id}`);
    if (res.status === 429) throw new DriveBlocked('Drive answered 429 (rate limited)');
    if (!res.ok) throw new Error(`Drive answered ${res.status} for folder ${id}`);
    return res.text();
  });
  const out: DriveEntry[] = [];
  const entry = /id="entry-([A-Za-z0-9_-]+)".*?<a href="([^"]+)".*?flip-entry-title">([^<]*)</gs;
  for (const m of html.matchAll(entry)) {
    out.push({
      id: m[1] as string,
      name: (m[3] as string).replace(/&amp;/g, '&'),
      kind: (m[2] as string).includes('/drive/folders/') ? FOLDER : 'file',
    });
  }
  return out;
}

/** Walks NCERT/Class N/English|Hindi/<Subject>/<Book>/ and returns every PDF. Folders that do not fit are reported. */
export async function crawl(
  rootId: string,
  only?: ReadonlySet<number>,
): Promise<{ files: BookFile[]; skipped: string[] }> {
  const files: BookFile[] = [];
  const skipped: string[] = [];
  for (const cls of await listFolder(rootId)) {
    const klass = cls.kind === FOLDER ? classOf(cls.name) : null;
    if (klass === null || (only && !only.has(klass))) continue;
    for (const med of await listFolder(cls.id)) {
      const medium = med.kind === FOLDER ? mediumOf(med.name) : null;
      if (!medium) {
        if (med.kind === FOLDER) skipped.push(`Class ${klass}/${med.name}: not English or Hindi`);
        continue;
      }
      for (const subject of (await listFolder(med.id)).filter((e) => e.kind === FOLDER)) {
        for (const book of (await listFolder(subject.id)).filter((e) => e.kind === FOLDER)) {
          const pdfs = (await listFolder(book.id)).filter(
            (e) => e.kind === 'file' && /^[A-Za-z0-9_-]{1,40}\.pdf$/.test(e.name),
          );
          if (pdfs.length === 0)
            skipped.push(`Class ${klass}/${med.name}/${subject.name}/${book.name}: no PDF files`);
          for (const p of pdfs)
            files.push({
              klass,
              medium,
              subject: subject.name,
              book: book.name,
              file: p.name,
              driveId: p.id,
            });
          await sleep(150);
        }
      }
    }
  }
  return { files, skipped };
}

async function download(id: string, dest: string): Promise<void> {
  await withRetry(async () => {
    const res = await fetch(
      `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`,
    );
    if (res.status === 429 || res.status === 403) throw new DriveBlocked(`Drive answered ${res.status}`);
    if (!res.ok || !res.body) throw new Error(`Drive answered ${res.status} for file ${id}`);
    const type = res.headers.get('content-type') ?? '';
    if (type.includes('text/html'))
      throw new DriveBlocked('Drive sent a web page instead of the PDF (quota or confirmation page)');
    await pipeline(Readable.fromWeb(res.body as never), createWriteStream(dest));
  });
}

/** Extracted text → word count (Latin and Devanagari runs). */
export function countWords(text: string): number {
  return (text.match(/[A-Za-z]+|[ऀ-ॿ]+/g) ?? []).length;
}

/** Share of Devanagari words among the words of a Hindi-medium chapter. Legacy-font books are near 0. */
export function devanagariShare(text: string): number {
  const deva = (text.match(/[ऀ-ॿ]+/g) ?? []).length;
  const latin = (text.match(/[A-Za-z]+/g) ?? []).length;
  return deva + latin === 0 ? 0 : deva / (deva + latin);
}

export const LEGACY_FONT_NOTE =
  'Hindi text is in a legacy (non-Unicode) font: extracted characters are not Devanagari; not converted';

/** A PDF whose text layer is empty or nearly so is a scan: it is listed, never guessed at. */
export const MIN_WORDS = 40;

export async function loadManifest(file: string): Promise<Manifest> {
  try {
    return JSON.parse(await readFile(file, 'utf8')) as Manifest;
  } catch {
    return { updated: '', entries: {} };
  }
}

export async function extractAll(options: {
  files: readonly BookFile[];
  out: string;
  concurrency: number;
  pdftotext?: string;
  onProgress?: (done: number, total: number, last: ManifestEntry) => void;
  /** Re-run entries that failed earlier. */
  retryFailed?: boolean;
}): Promise<{ manifest: Manifest; processed: number; skipped: number; blocked: string | null }> {
  const { files, out, concurrency, onProgress } = options;
  const bin = options.pdftotext ?? '/opt/homebrew/bin/pdftotext';
  const manifestFile = path.join(out, 'manifest.json');
  const tmp = path.join(out, '_tmp');
  await mkdir(tmp, { recursive: true });
  const manifest = await loadManifest(manifestFile);
  // Chapters extracted before the legacy-font check existed are re-checked from their saved text.
  for (const e of Object.values(manifest.entries)) {
    if (e.status !== 'done' || e.medium !== 'hi') continue;
    const txt = textPath(out, e);
    const text = await readFile(txt, 'utf8').catch(() => '');
    if (text && devanagariShare(text) < 0.3) {
      await rm(txt, { force: true });
      manifest.entries[fileKey(e)] = { ...e, status: 'legacy-font', note: LEGACY_FONT_NOTE };
    }
  }
  const todo = files.filter((f) => {
    const e = manifest.entries[fileKey(f)];
    return (
      !e ||
      (e.status === 'failed' && options.retryFailed !== false) ||
      (e.status === 'legacy-font' && e.fonts === undefined)
    );
  });
  let next = 0;
  let done = 0;
  let blocked: string | null = null;
  let sinceSave = 0;
  const save = async () => {
    manifest.updated = new Date().toISOString();
    await writeFile(`${manifestFile}.tmp`, JSON.stringify(manifest, null, 1));
    await rename(`${manifestFile}.tmp`, manifestFile);
  };
  const worker = async (n: number) => {
    while (!blocked) {
      const f = todo[next++];
      if (!f) return;
      const pdf = path.join(tmp, `${n}-${f.driveId}.pdf`);
      let entry: ManifestEntry;
      try {
        await download(f.driveId, pdf);
        const txt = textPath(out, f);
        await mkdir(path.dirname(txt), { recursive: true });
        await run(bin, ['-enc', 'UTF-8', pdf, txt], { timeout: 120_000 });
        let converted: string | undefined;
        let fontList = '';
        let raw = await readFile(txt, 'utf8');
        if (f.medium === 'hi' && devanagariShare(raw) < 0.3) {
          // Looks like legacy-font text: decide from the PDF's own font names, never from the text alone.
          const names = parsePdfFonts(
            (await run(path.join(path.dirname(bin), 'pdffonts'), [pdf], { timeout: 60_000 })).stdout,
          );
          fontList = [...new Set(names)].slice(0, 6).join(', ');
          const family = legacyFontFamily(names);
          if (family) {
            raw = convertLegacy(raw, family);
            await writeFile(txt, raw);
            converted = family;
          }
        }
        const words = countWords(raw);
        if (words < MIN_WORDS) {
          await rm(txt, { force: true });
          entry = {
            ...f,
            status: 'empty',
            words,
            note: 'no usable text layer (scan or image-only); not guessed',
          };
        } else if (f.medium === 'hi' && devanagariShare(raw) < 0.3) {
          await rm(txt, { force: true });
          entry = {
            ...f,
            status: 'legacy-font',
            words,
            note: `${LEGACY_FONT_NOTE}; fonts: ${fontList || 'unknown'}`,
            fonts: fontList,
          };
        } else
          entry = {
            ...f,
            status: 'done',
            words,
            ...(converted
              ? { converted, fonts: fontList, note: `converted from legacy font (${converted}), unreviewed` }
              : {}),
          };
      } catch (e) {
        if (e instanceof DriveBlocked) {
          blocked = e.message;
          await rm(pdf, { force: true });
          return;
        }
        entry = { ...f, status: 'failed', words: 0, note: (e as Error).message.slice(0, 200) };
      }
      await rm(pdf, { force: true });
      manifest.entries[fileKey(f)] = entry;
      done++;
      onProgress?.(done, todo.length, entry);
      if (++sinceSave % 10 === 0) await save();
      await sleep(300);
    }
  };
  try {
    await Promise.all(Array.from({ length: Math.max(1, concurrency) }, (_, i) => worker(i)));
  } finally {
    await save();
  }
  return { manifest, processed: done, skipped: files.length - todo.length, blocked };
}
