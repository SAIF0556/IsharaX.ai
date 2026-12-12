import { createSettings } from '@/data/kv/settings';
import type { LibraryTopic, LibraryVideo } from '@/data/repositories/libraryRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import { buildLibraryChoices, inMedium, matchPackWords, poolProgress, scopedCandidates, spellableWords } from '@/features/study/gamePool';
import {
  downloadedChapters,
  entriesFor,
  listSubjects,
  loadPool,
  MIN_RESTRICTED_POOL,
  poolSupports,
  readStudyScope,
  scopeLabel,
  type StudyScope,
} from '@/features/study/studyScope';
import { seededRng } from '@/features/play/rng';

function topic(id: string, nameEn: string, nameHi: string, videoCount: number): LibraryTopic {
  return { id, parentId: id.includes('.') ? id.slice(0, id.lastIndexOf('.')) : null, nameEn, nameHi, videoCount, hasChildren: false };
}
let nextId = 1;
function video(title: string, lang: 'en' | 'hi', gloss = '', variant = 1): LibraryVideo {
  const id = nextId++;
  return { id, title, lang, variant, driveId: `d${id}`, bytes: 1, inBooks: false, gloss };
}

/** A fake library.db read side: topics by parent, videos by topic id (a topic includes its sub-topics). */
function fakeLibrary(topics: LibraryTopic[], videos: Record<string, LibraryVideo[]>) {
  return {
    topics: async (parentId: string | null) => topics.filter(t => t.parentId === parentId),
    videos: async (topicId: string, offset = 0, limit = 60) => (videos[topicId] ?? []).slice(offset, offset + limit),
  };
}

const EN_SCIENCE = ['Cell', 'Tissue', 'Organ', 'Atom', 'Force', 'Energy', 'Light', 'Sound'].map(t => video(t, 'en'));
const EXTRA_SCIENCE = ['Matter', 'Wave', 'Heat', 'Mass'].map(t => video(t, 'en'));
const HI_SCIENCE = [
  video('कोशिका', 'hi', 'cell'),
  video('ऊतक', 'hi', 'tissue'),
  video('परमाणु', 'hi', 'atom'),
  video('बल', 'hi', 'force'),
  video('ऊर्जा', 'hi', 'energy'),
];
const MATHS = ['Angle', 'Triangle', 'Circle', 'Fraction', 'Ratio'].map(t => video(t, 'en'));

const TOPICS = [
  topic('class7', 'Class 7 textbooks', 'कक्षा 7 की पुस्तकें', 20),
  topic('class7.science', 'Science', 'विज्ञान', 13),
  topic('class7.maths', 'Mathematics', 'गणित', 5),
  topic('class7.empty', 'Empty', 'खाली', 0),
  topic('class7.science.1', 'Chapter 1', 'अध्याय 1', 8),
  topic('class7.science.2', 'Chapter 2', 'अध्याय 2', 5),
];
const LIB = fakeLibrary(TOPICS, {
  'class7.science': [...EN_SCIENCE, ...EXTRA_SCIENCE, ...HI_SCIENCE],
  'class7.science.1': EN_SCIENCE,
  'class7.science.2': EN_SCIENCE.slice(5),
  'class7.maths': MATHS,
});

const EN_SCOPE: StudyScope = { klass: 7, medium: 'en', subjectId: null };

describe('subjects', () => {
  it('lists the class subjects in the app language and skips empty ones', async () => {
    expect((await listSubjects(LIB, 7, 'en')).map(s => [s.id, s.name])).toEqual([
      ['science', 'Science'],
      ['maths', 'Mathematics'],
    ]);
    expect((await listSubjects(LIB, 7, 'hi')).map(s => s.name)).toEqual(['विज्ञान', 'गणित']);
  });

  it('is empty for a class the library does not have yet, or with no library', async () => {
    expect(await listSubjects(LIB, 9, 'en')).toEqual([]);
    expect(await listSubjects(null, 7, 'en')).toEqual([]);
  });

  it('labels the scope as Class N · Subject', async () => {
    const subjects = await listSubjects(LIB, 7, 'en');
    const className = (n: number) => `Class ${n}`;
    expect(scopeLabel({ ...EN_SCOPE, subjectId: 'science' }, subjects, className)).toBe('Class 7 · Science');
    expect(scopeLabel(EN_SCOPE, subjects, className)).toBe('Class 7');
  });
});

describe('word pool', () => {
  const sources = { library: LIB, appLanguage: 'en' as const };

  it('is null when the learner has no class', async () => {
    expect(await loadPool(null, sources)).toBeNull();
  });

  it('is empty, not an error, for a class or library that is missing', async () => {
    expect((await loadPool({ ...EN_SCOPE, klass: 9 }, sources))?.entries).toEqual([]);
    expect((await loadPool(EN_SCOPE, { library: null, appLanguage: 'en' }))?.entries).toEqual([]);
  });

  it('English medium keeps English titles only, across subjects or for one subject', async () => {
    const all = await loadPool(EN_SCOPE, sources);
    expect(all?.entries.map(e => e.label).sort()).toEqual([...EN_SCIENCE, ...EXTRA_SCIENCE, ...MATHS].map(v => v.title).sort());
    expect(all?.entries.every(e => e.lang === 'en' && /^[A-Za-z]+$/.test(e.label))).toBe(true);
    const science = await loadPool({ ...EN_SCOPE, subjectId: 'science' }, sources);
    expect(science?.entries).toHaveLength(12);
    expect(science?.entries.every(e => e.subjectId === 'science')).toBe(true);
  });

  it('Hindi medium keeps Hindi titles only (one script) and the English gloss as the spelling', async () => {
    const pool = await loadPool({ ...EN_SCOPE, medium: 'hi', subjectId: 'science' }, sources);
    expect(pool?.entries.map(e => e.label)).toEqual(['कोशिका', 'ऊतक', 'परमाणु', 'बल', 'ऊर्जा']);
    expect(pool?.entries.every(e => /[ऀ-ॿ]/.test(e.label))).toBe(true);
    expect(pool?.entries[0]?.english).toBe('cell');
  });

  it('forgets a remembered subject that the class does not have', async () => {
    const pool = await loadPool({ ...EN_SCOPE, subjectId: 'history' }, sources);
    expect(pool?.entries).toHaveLength(17);
  });

  it('cuts the pool to downloaded chapters when there are enough words, else uses all chapters', async () => {
    const scope = { ...EN_SCOPE, subjectId: 'science' };
    const small = await loadPool(scope, { ...sources, books: [{ folder: 'Science', fileName: 'Curiosity – Chapter 2' }] });
    // Chapter 2 has 3 words: fewer than the minimum, so every chapter is used.
    expect(3).toBeLessThan(MIN_RESTRICTED_POOL);
    expect(small?.chapterRestricted).toBe(false);
    expect(small?.entries).toHaveLength(12);
    const cut = await loadPool(scope, {
      ...sources,
      books: [
        { folder: 'Science', fileName: 'Curiosity – Chapter 1' },
        { folder: 'Science', fileName: 'Curiosity – Chapter 2' },
        { folder: 'Mathematics', fileName: 'Ganita – Chapter 5' },
      ],
    });
    expect(cut?.chapterRestricted).toBe(true);
    expect(cut?.entries).toHaveLength(8);
    expect(cut?.entries.map(e => e.label)).not.toContain('Matter');
    const one = await loadPool(scope, { ...sources, books: [{ folder: 'Science', fileName: 'Curiosity – Chapter 1' }] });
    expect(one?.chapterRestricted).toBe(true);
    expect(one?.entries).toHaveLength(8);
  });

  it('reads chapter numbers from download names, by subject folder', () => {
    const subject = { id: 'maths', name: 'Mathematics' };
    expect(
      downloadedChapters(
        [
          { folder: 'Mathematics', fileName: 'Ganita Prakash – Chapter 6' },
          { folder: 'Mathematics', fileName: 'Ganita Prakash – Chapter 2' },
          { folder: 'Science', fileName: 'Curiosity – Chapter 3' },
          { folder: 'Mathematics', fileName: 'Preface' },
        ],
        subject,
      ),
    ).toEqual([2, 6]);
    expect(downloadedChapters([{ folder: '', fileName: 'My book' }], subject)).toBeNull();
  });

  it('keeps one entry per printed word and skips alternate signs', () => {
    const entries = entriesFor([video('Cell', 'en'), video('cell', 'en'), video('Atom', 'en', '', 2)], 'en', 'science');
    expect(entries.map(e => e.label)).toEqual(['Cell']);
  });
});

describe('scope persistence per profile', () => {
  function fakeStore() {
    const map = new Map<string, string | number>();
    return createSettings({
      getString: (k: string) => (typeof map.get(k) === 'string' ? (map.get(k) as string) : undefined),
      getNumber: (k: string) => (typeof map.get(k) === 'number' ? (map.get(k) as number) : undefined),
      getBoolean: () => undefined,
      set: (k: string, v: string | number) => {
        map.set(k, v);
      },
      remove: (k: string) => {
        map.delete(k);
      },
      contains: (k: string) => map.has(k),
    } as never);
  }

  it('has no scope until a class is chosen', () => {
    expect(readStudyScope('a', 'en', fakeStore())).toBeNull();
  });

  it('remembers the subject separately for each learner', () => {
    const store = fakeStore();
    store.setStudyClass(7);
    store.setStudyMedium('hi');
    store.setPlaySubject('a', { klass: 7, subjectId: 'science' });
    store.setPlaySubject('b', { klass: 7, subjectId: 'maths' });
    expect(readStudyScope('a', 'en', store)).toEqual({ klass: 7, medium: 'hi', subjectId: 'science' });
    expect(readStudyScope('b', 'en', store)?.subjectId).toBe('maths');
    expect(readStudyScope('c', 'en', store)?.subjectId).toBeNull();
    store.setPlaySubject('a', null);
    expect(readStudyScope('a', 'en', store)?.subjectId).toBeNull();
  });

  it('ignores a subject saved for another class, and follows the app language without a medium', () => {
    const store = fakeStore();
    store.setStudyClass(8);
    store.setPlaySubject('a', { klass: 7, subjectId: 'science' });
    expect(readStudyScope('a', 'hi', store)).toEqual({ klass: 8, medium: 'hi', subjectId: null });
  });
});

function pw(id: string, en: string, hi: string | null): Word {
  return { id, lemmaEn: en, lemmaHi: hi, categoryId: 'c', signVideo: `m/${id}.mp4`, signWebp: null, signDurationMs: 1, picture: `m/${id}.webp`, regionTag: 'standard' };
}

describe('game pools', () => {
  it('lists minimums per game and supports them by pool size', async () => {
    const pool = (await loadPool(EN_SCOPE, { library: LIB, appLanguage: 'en' }))!;
    expect(poolSupports(pool, 'library_choice')).toBe(true);
    expect(poolSupports({ ...pool, entries: pool.entries.slice(0, 3) }, 'library_choice')).toBe(false);
    expect(poolSupports(null, 'build_word')).toBe(false);
  });

  it('builds fingerspelling words from English titles and skips Hindi entries with no gloss', async () => {
    const hi = (await loadPool({ ...EN_SCOPE, medium: 'hi' }, { library: fakeLibrary(TOPICS, { 'class7.science': [video('बल', 'hi', ''), video('ऊर्जा', 'hi', 'energy')], 'class7.maths': [] }), appLanguage: 'en' }))!;
    expect(spellableWords(hi).map(w => w.lemmaEn)).toEqual(['energy']);
    const en = (await loadPool(EN_SCOPE, { library: LIB, appLanguage: 'en' }))!;
    expect(spellableWords(en).length).toBe(17);
  });

  it('sign-to-word questions have four different printed words in one script', async () => {
    const hi = (await loadPool({ ...EN_SCOPE, medium: 'hi', subjectId: 'science' }, { library: LIB, appLanguage: 'en' }))!;
    const questions = buildLibraryChoices(hi, 5, seededRng(2));
    expect(questions).toHaveLength(5);
    for (const q of questions) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options.map(o => o.label)).size).toBe(4);
      expect(q.options.some(o => o.id === q.answerId)).toBe(true);
      expect(q.options.every(o => /[ऀ-ॿ]/.test(o.label))).toBe(true);
    }
  });

  it('builds no sign-to-word questions from a pool below the minimum', async () => {
    const pool = (await loadPool({ ...EN_SCOPE, subjectId: 'maths' }, { library: fakeLibrary(TOPICS, { 'class7.maths': MATHS.slice(0, 3) }), appLanguage: 'en' }))!;
    expect(buildLibraryChoices(pool, 5, seededRng(1))).toEqual([]);
  });

  it('matches installed-pack words to the pool, and falls back to the learner and starter words when too few match', async () => {
    const pool = (await loadPool(EN_SCOPE, { library: LIB, appLanguage: 'en' }))!;
    const packs = [pw('w1', 'cell', 'कोशिका'), pw('w2', 'dog', 'कुत्ता'), pw('w3', 'atom', null), pw('w4', 'tree', 'पेड़')];
    const matched = matchPackWords(pool, packs);
    expect(matched.map(w => w.id)).toEqual(['w1', 'w3']);
    const own = [pw('w2', 'dog', 'कुत्ता')];
    const fallback = scopedCandidates('print_sign', matched, own, packs);
    expect(fallback.usedFallback).toBe(true);
    expect(fallback.words.map(w => w.id)).toEqual(['w1', 'w3', 'w2', 'w4']);
    const enough = scopedCandidates('print_sign', [pw('a', 'a', null), pw('b', 'b', null), pw('c', 'c', null)], own, packs);
    expect(enough.usedFallback).toBe(false);
    expect(enough.words).toHaveLength(3);
  });

  it('keeps only words with a Hindi form in Hindi medium', () => {
    expect(inMedium([pw('a', 'a', 'अ'), pw('b', 'b', null)], 'hi').map(w => w.id)).toEqual(['a']);
    expect(inMedium([pw('a', 'a', 'अ'), pw('b', 'b', null)], 'en')).toHaveLength(2);
  });

  it('counts the pool words the learner has mastered, by library id or matching pack word', async () => {
    const pool = (await loadPool({ ...EN_SCOPE, subjectId: 'science' }, { library: LIB, appLanguage: 'en' }))!;
    const cellId = pool.entries.find(e => e.label === 'Cell')!.id;
    expect(poolProgress(pool, [cellId, 'x'], [])).toEqual({ done: 1, total: 12 });
    expect(poolProgress(pool, ['w_atom'], [pw('w_atom', 'atom', null)])).toEqual({ done: 1, total: 12 });
  });
});
