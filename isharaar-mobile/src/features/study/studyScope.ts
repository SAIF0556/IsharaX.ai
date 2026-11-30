/**
 * The study scope: which words the games, the daily review and the garden draw from.
 *
 * A learner picks a class and a medium once (features/library/studyChoice). On the Play tab they also
 * pick a subject (kept per profile). The word pool is the Signs Library topic tree for that scope:
 * `class{N}` -> `class{N}.{subject}` -> `class{N}.{subject}.{chapter}`. The topic tree does not split by
 * medium; the pool keeps the videos whose language fits the medium (see `entriesFor`).
 *
 * Nothing here touches the screen. A learner with no class chosen has no pool at all (`loadPool`
 * returns null) and every screen keeps its older behaviour.
 */
import type { Book } from '@/data/repositories/booksRepo';
import type { LibraryRepo, LibraryTopic, LibraryVideo } from '@/data/repositories/libraryRepo';
import { settings, type Settings } from '@/data/kv/settings';
import { classTopicId, type StudyMedium } from '@/features/library/studyChoice';

export type AppLang = 'hi' | 'en';

export interface StudyScope {
  klass: number;
  medium: StudyMedium;
  /** Null = every subject of the class. */
  subjectId: string | null;
}

export interface Subject {
  /** Full topic id, e.g. `class7.science`. */
  topicId: string;
  /** The part after the class, e.g. `science`. */
  id: string;
  name: string;
  videoCount: number;
}

/** One sign the learner can be asked about, already in the learner's medium. */
export interface PoolEntry {
  /** `lib:<driveId>`, the id the scheduler and quiz history use for library signs. */
  id: string;
  driveId: string;
  /** What is printed: the English title (English medium) or the Hindi title (Hindi medium). */
  label: string;
  /** English word behind the sign: the title itself, or a Hindi title's gloss. May be empty. */
  english: string;
  lang: StudyMedium;
  subjectId: string;
}

export interface StudyPool {
  scope: StudyScope;
  entries: PoolEntry[];
  /** True when the pool was cut to the chapters the learner has downloaded. */
  chapterRestricted: boolean;
}

/** Most signs read from one topic, so a whole class never loads thousands of rows. */
export const POOL_PER_TOPIC = 150;
/** When a pool cut to downloaded chapters is smaller than this, every chapter of the subject is used. */
export const MIN_RESTRICTED_POOL = 8;

/**
 * The fewest pool entries each game needs before it uses the pool. Below it the game falls back to
 * the starter pack (plus the learner's own words), as it did before classes existed.
 */
export const POOL_MINIMUM = {
  /** One sign and four printed words: needs four different words. */
  library_choice: 4,
  /** One spelled word plus three look-alikes. */
  fingerspell_catch: 4,
  /** Three spellable words of 3-8 letters make a short round. */
  build_word: 3,
  /** The games below need a local picture or sign clip, so they use pool words found in the installed packs. */
  print_sign: 3,
  odd_one_out: 4,
  memory_pairs: 3,
  sign_picture: 4,
} as const;

const SPELLABLE = /^[a-z0-9]{2,12}$/;

export function isSpellableText(text: string): boolean {
  return SPELLABLE.test(text.toLowerCase());
}

type LibraryRead = Pick<LibraryRepo, 'topics' | 'videos'>;

/** The class's subjects in the app language, skipping empty ones. Empty when the class has no topics yet. */
export async function listSubjects(library: LibraryRead | null | undefined, klass: number, appLanguage: AppLang): Promise<Subject[]> {
  if (!library) {
    return [];
  }
  const root = classTopicId(klass);
  let topics: LibraryTopic[] = [];
  try {
    topics = await library.topics(root);
  } catch {
    return [];
  }
  return topics
    .filter(t => t.videoCount > 0)
    .map(t => ({
      topicId: t.id,
      id: t.id.startsWith(`${root}.`) ? t.id.slice(root.length + 1) : t.id,
      name: appLanguage === 'hi' ? t.nameHi || t.nameEn : t.nameEn,
      videoCount: t.videoCount,
    }));
}

const CHAPTER_NUMBER = /(?:chapter|ch\.?|अध्याय)\s*(\d{1,2})/i;

/**
 * Chapter numbers the learner has downloaded for a subject, from the books table: the book's folder is
 * the subject ("Mathematics") and its file name carries "Chapter 6". Null when they have none, which
 * means "all chapters".
 */
export function downloadedChapters(books: readonly Pick<Book, 'folder' | 'fileName'>[], subject: { id: string; name: string; nameEn?: string }): number[] | null {
  const names = [subject.id, subject.name, subject.nameEn ?? ''].map(n => n.trim().toLowerCase()).filter(Boolean);
  const numbers = new Set<number>();
  for (const book of books) {
    if (!names.includes(book.folder.trim().toLowerCase())) {
      continue;
    }
    const match = CHAPTER_NUMBER.exec(book.fileName);
    if (match) {
      numbers.add(Number(match[1]));
    }
  }
  return numbers.size > 0 ? [...numbers].sort((a, b) => a - b) : null;
}

/** The entries of one video list in the learner's medium, one per printed word. */
export function entriesFor(videos: readonly LibraryVideo[], medium: StudyMedium, subjectId: string): PoolEntry[] {
  const seen = new Set<string>();
  const out: PoolEntry[] = [];
  for (const video of videos) {
    const title = video.title.trim();
    // Hindi medium shows Hindi titles only; an English-titled sign has no Hindi word to print.
    if (!title || video.lang !== medium || video.variant > 1) {
      continue;
    }
    const key = title.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    out.push({
      id: `lib:${video.driveId}`,
      driveId: video.driveId,
      label: title,
      english: medium === 'en' ? title : video.gloss.trim(),
      lang: medium,
      subjectId,
    });
  }
  return out;
}

export interface PoolSources {
  library: LibraryRead | null | undefined;
  /** The learner's books, for restricting to downloaded chapters. Optional. */
  books?: readonly Pick<Book, 'folder' | 'fileName'>[];
  appLanguage: AppLang;
}

/**
 * The word pool for a scope, or null when the learner has no class. An unknown class, a missing
 * library.db or a subject with no topic gives an empty pool (not an error): callers fall back.
 */
export async function loadPool(scope: StudyScope | null, sources: PoolSources): Promise<StudyPool | null> {
  if (!scope) {
    return null;
  }
  const { library } = sources;
  const empty: StudyPool = { scope, entries: [], chapterRestricted: false };
  if (!library) {
    return empty;
  }
  const subjects = await listSubjects(library, scope.klass, sources.appLanguage);
  // A remembered subject this class does not have (changed class, regenerated library) means all subjects.
  const chosen = scope.subjectId && subjects.some(s => s.id === scope.subjectId) ? subjects.filter(s => s.id === scope.subjectId) : subjects;

  const read = async (restrict: boolean): Promise<PoolEntry[]> => {
    const lists = await Promise.all(
      chosen.map(async subject => {
        const chapters = restrict && sources.books ? downloadedChapters(sources.books, subject) : null;
        const topicIds = chapters ? chapters.map(n => `${subject.topicId}.${n}`) : [subject.topicId];
        const videos = (await Promise.all(topicIds.map(id => library.videos(id, 0, POOL_PER_TOPIC).catch(() => [] as LibraryVideo[])))).flat();
        return entriesFor(videos, scope.medium, subject.id);
      }),
    );
    return dedupe(lists.flat());
  };

  const hasDownloads = Boolean(sources.books?.length) && chosen.some(s => downloadedChapters(sources.books ?? [], s));
  if (hasDownloads) {
    const restricted = await read(true);
    if (restricted.length >= MIN_RESTRICTED_POOL) {
      return { scope, entries: restricted, chapterRestricted: true };
    }
  }
  return { scope, entries: await read(false), chapterRestricted: false };
}

function dedupe(entries: readonly PoolEntry[]): PoolEntry[] {
  const seen = new Set<string>();
  return entries.filter(e => {
    const key = e.label.toLowerCase();
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  });
}

/**
 * The learner's scope from their saved class, medium and (per profile) subject. Null while no class is
 * chosen. A medium that was never saved follows the app language.
 */
export function readStudyScope(profileId: string, appLanguage: AppLang, store: Pick<Settings, 'getStudyClass' | 'getStudyMedium' | 'getPlaySubject'> = settings): StudyScope | null {
  const klass = store.getStudyClass();
  if (klass === null) {
    return null;
  }
  const saved = store.getPlaySubject(profileId);
  return {
    klass,
    medium: store.getStudyMedium() ?? appLanguage,
    subjectId: saved && saved.klass === klass ? saved.subjectId : null,
  };
}

/** "Class 7 · Science", or "Class 7" for every subject. */
export function scopeLabel(scope: StudyScope, subjects: readonly Subject[], className: (klass: number) => string): string {
  const subject = scope.subjectId ? subjects.find(s => s.id === scope.subjectId) : undefined;
  return subject ? `${className(scope.klass)} · ${subject.name}` : className(scope.klass);
}

/** True when the pool has enough entries for a game's minimum. */
export const poolSupports = (pool: StudyPool | null | undefined, game: keyof typeof POOL_MINIMUM, count: number = pool?.entries.length ?? 0): boolean =>
  Boolean(pool) && count >= POOL_MINIMUM[game];
