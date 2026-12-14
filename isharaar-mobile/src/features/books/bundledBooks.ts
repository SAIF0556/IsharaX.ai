/**
 * Textbooks that ship inside the app (today: the Class 6 Maths book, ten chapters and the preface).
 * The first time a learner opens Books, each bundled PDF is copied into the app's private storage and
 * added to My Books, so there is something to read before any download. A book the learner deletes
 * is not added again; a book added to the app in a later version is.
 *
 * The PDFs are not in git (NCERT material): scripts/install-bundled-books.sh copies them into
 * android/app/src/main/assets/books/ for a build.
 */
import type { BooksRepo } from '@/data/repositories/booksRepo';

export interface BundledNative {
  listBundledBooks(): Promise<ReadonlyArray<string>>;
  installBundledBook(name: string): Promise<{ path: string; pageCount: number; sizeBytes: number }>;
}

export interface BundledDeps {
  native: BundledNative;
  repo: Pick<BooksRepo, 'list' | 'create' | 'setLang'>;
  done: { get(profileId: string): string[]; set(profileId: string, names: readonly string[]): void };
  newId(): string;
  now(): number;
}

const SUBJECTS: Record<string, string> = {
  gp: 'Maths',
  cu: 'Science',
  es: 'Social Science',
  ml: 'Hindi',
  pr: 'English',
  kr: 'Arts',
  ky: 'Physical Education',
  kb: 'Vocational',
};
const PART: Record<string, string> = { ps: 'Preface', gl: 'Glossary', ax: 'Appendix' };

/** "fhgp106.pdf" -> "Maths – Chapter 6", Hindi medium. NCERT codes: f + e|h (medium) + subject + 1 + part. */
export function bundledBookInfo(fileName: string): { title: string; lang: 'en' | 'hi' } {
  const m = /^f([eh])([a-z]{2})1([a-z0-9]{2})\.pdf$/i.exec(fileName);
  if (!m) {
    return { title: fileName.replace(/\.pdf$/i, ''), lang: 'hi' };
  }
  const subject = SUBJECTS[(m[2] ?? '').toLowerCase()] ?? (m[2] ?? '').toUpperCase();
  const part = (m[3] ?? '').toLowerCase();
  const label = /^\d\d$/.test(part) ? `Chapter ${Number(part)}` : (PART[part] ?? part);
  return { title: `${subject} – ${label}`, lang: (m[1] ?? 'h').toLowerCase() === 'e' ? 'en' : 'hi' };
}

const running = new Map<string, Promise<number>>();

/** Adds the bundled books this profile has not had yet. Returns how many were added. */
export function installBundledBooks(profileId: string, deps: BundledDeps): Promise<number> {
  const existing = running.get(profileId);
  if (existing) {
    return existing;
  }
  const run = runInstall(profileId, deps).finally(() => running.delete(profileId));
  running.set(profileId, run);
  return run;
}

async function runInstall(profileId: string, deps: BundledDeps): Promise<number> {
  const names = await deps.native.listBundledBooks();
  const done = new Set(deps.done.get(profileId));
  // Newest first in My Books: add the last chapter first so Chapter 1 ends up on top.
  const todo = [...names].filter(n => !done.has(n)).sort().reverse();
  if (todo.length === 0) {
    return 0;
  }
  const have = new Set((await deps.repo.list(profileId)).map(b => b.filePath));
  const start = deps.now();
  let added = 0;
  for (const [i, name] of todo.entries()) {
    try {
      const info = await deps.native.installBundledBook(name);
      const liveHave = new Set((await deps.repo.list(profileId)).map(b => b.filePath));
      if (!have.has(info.path) && !liveHave.has(info.path)) {
        have.add(info.path);
        const book = bundledBookInfo(name);
        const id = deps.newId();
        await deps.repo.create({
          id,
          profileId,
          fileName: book.title,
          folder: book.title.split(' – ')[0]?.trim() ?? '',
          filePath: info.path,
          pageCount: info.pageCount,
          sizeBytes: info.sizeBytes,
          lang: book.lang === 'en' ? 'en' : 'other',
          now: start + i,
        });
        if (book.lang === 'hi') {
          await deps.repo.setLang(profileId, id, 'hi');
        }
        added++;
      }
      done.add(name);
      deps.done.set(profileId, [...done]);
    } catch {
      // Leave it unmarked: it is tried again the next time Books opens.
    }
  }
  return added;
}
