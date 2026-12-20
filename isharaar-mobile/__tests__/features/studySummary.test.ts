import { createLibraryRepo } from '@/data/repositories/libraryRepo';
import type { JournalEntry } from '@/data/repositories/journalRepo';
import type { AnswerRecord } from '@/data/repositories/reviewRepo';
import type { Category, Word } from '@/data/repositories/wordsRepo';
import {
  chapterLabel,
  loadStudyCounters,
  practiceMinutes,
  SUMMARY,
  weakTopics,
  wordsSeen,
  type SummaryContext,
  type SummaryRepos,
} from '@/features/parent/studySummary';
import { initI18n } from '@/i18n';
import { openTestDb } from '../../test/sqlite';

const DAY = 24 * 60 * 60 * 1000;
const NOW = 1_800_000_000_000;
const WEEK_AGO = NOW - 7 * DAY;

beforeAll(() => initI18n('en'));

function answer(wordId: string, correct: boolean, opts: { ts?: number; ms?: number; hinted?: boolean } = {}): AnswerRecord {
  return {
    profileId: 'p1',
    wordId,
    mode: 'sign_picture',
    correct,
    hinted: opts.hinted ?? false,
    responseMs: opts.ms ?? 5_000,
    ts: opts.ts ?? NOW - DAY,
  };
}

function entry(wordId: string, lastSeen: number): JournalEntry {
  return { wordId, firstSeen: lastSeen, lastSeen, source: 'scan', isDifficult: false, timesViewed: 1 };
}

const times = (n: number, make: (i: number) => AnswerRecord): AnswerRecord[] => Array.from({ length: n }, (_, i) => make(i));

describe('practiceMinutes', () => {
  it('sums this week\'s answer times, counting each answer for at most a minute, rounded up', () => {
    const answers = [answer('a', true, { ms: 30_000 }), answer('b', true, { ms: 10 * 60_000 }), answer('c', true, { ms: 1_000 })];
    // 30 s + 60 s (capped) + 1 s = 91 s -> 2 minutes.
    expect(practiceMinutes(answers, WEEK_AGO, NOW)).toBe(2);
  });

  it('leaves out older and future answers and negative times', () => {
    const answers = [
      answer('a', true, { ts: WEEK_AGO - 1, ms: 60_000 }),
      answer('b', true, { ts: NOW + DAY, ms: 60_000 }),
      answer('c', true, { ms: -5_000 }),
    ];
    expect(practiceMinutes(answers, WEEK_AGO, NOW)).toBe(0);
  });

  it('never says more than the weekly cap', () => {
    const answers = times(2_000, i => answer(`w${i}`, true, { ms: 60_000 }));
    expect(practiceMinutes(answers, WEEK_AGO, NOW)).toBe(SUMMARY.minutesCap);
  });
});

describe('wordsSeen', () => {
  it('counts distinct words opened or answered this week', () => {
    const journal = [entry('a', NOW - DAY), entry('b', NOW - 2 * DAY), entry('old', WEEK_AGO - DAY)];
    const answers = [answer('a', true), answer('c', false), answer('c', true), answer('older', true, { ts: WEEK_AGO - DAY })];
    expect(wordsSeen(journal, answers, WEEK_AGO)).toBe(3);
  });
});

describe('weakTopics', () => {
  const topicOf = (id: string): string | null => ({ a1: 'Animals', a2: 'Animals', b1: 'Body', s1: 'Science ch. 4', x1: 'Bad: label' })[id] ?? null;
  const since = NOW - SUMMARY.topicDays * DAY;

  it('lists topics under the threshold with enough answers, weakest first', () => {
    const answers = [
      // Animals: 1 of 4 right (25%).
      answer('a1', true),
      answer('a1', false),
      answer('a2', false),
      answer('a2', false),
      // Science ch. 4: 2 of 4 right (50%).
      ...times(4, i => answer('s1', i < 2)),
      // Body: 3 of 4 right (75%): not weak.
      ...times(4, i => answer('b1', i < 3)),
    ];
    expect(weakTopics(answers, topicOf, since)).toEqual(['Animals', 'Science ch. 4']);
  });

  it('needs enough answers, counts a hinted right answer as half, and ignores old answers', () => {
    expect(weakTopics(times(3, () => answer('a1', false)), topicOf, since)).toEqual([]);
    // 4 hinted right answers = 2 of 4 (50%).
    expect(weakTopics(times(4, () => answer('b1', true, { hinted: true })), topicOf, since)).toEqual(['Body']);
    expect(weakTopics(times(6, () => answer('a1', false, { ts: since - 1 })), topicOf, since)).toEqual([]);
  });

  it('skips words without a content topic and drops labels the server would refuse', () => {
    const answers = [...times(4, () => answer('typed-by-child', false)), ...times(4, () => answer('x1', false)), ...times(4, () => answer('s1', false))];
    expect(weakTopics(answers, topicOf, since)).toEqual(['Science ch. 4']);
  });

  it('returns at most five topics', () => {
    const many = (id: string): string => `Topic ${id}`;
    const answers = Array.from({ length: 8 }, (_, t) => times(4, () => answer(String(t), false))).flat();
    expect(weakTopics(answers, many, since)).toHaveLength(5);
  });
});

describe('chapterLabel', () => {
  const subjects = new Map([['class7.science', { nameEn: 'Science', nameHi: 'विज्ञान' }]]);

  it('names a chapter topic from its subject, in the plan\'s language', () => {
    expect(chapterLabel('class7.science.4', subjects, 'en')).toBe('Science ch. 4');
    expect(chapterLabel('class7.science.4', subjects, 'hi')).toBe('विज्ञान अध्याय 4');
  });

  it('gives nothing for a subject roll-up, another tree or an unknown subject', () => {
    expect(chapterLabel('class7.science', subjects, 'en')).toBeNull();
    expect(chapterLabel('daily.food', subjects, 'en')).toBeNull();
    expect(chapterLabel('class7.maths.2', subjects, 'en')).toBeNull();
  });
});

// Same shape as the library.db the content pipeline exports (src/topics/build.ts).
const LIBRARY_SCHEMA = `
CREATE TABLE lib_topics (id TEXT PRIMARY KEY, parent_id TEXT, name_en TEXT NOT NULL, name_hi TEXT NOT NULL, depth INTEGER NOT NULL, sort INTEGER NOT NULL, video_count INTEGER NOT NULL);
CREATE TABLE lib_videos (id INTEGER PRIMARY KEY, title TEXT NOT NULL, lang TEXT NOT NULL, variant INTEGER NOT NULL, drive_id TEXT NOT NULL, bytes INTEGER NOT NULL, in_books INTEGER NOT NULL, gloss TEXT NOT NULL DEFAULT '');
CREATE TABLE lib_video_topics (topic_id TEXT NOT NULL, video_id INTEGER NOT NULL, score REAL NOT NULL, PRIMARY KEY (topic_id, video_id)) WITHOUT ROWID;
`;

async function libraryFixture() {
  const db = openTestDb();
  await db.execute(LIBRARY_SCHEMA);
  const topics: [string, string | null, string, string][] = [
    ['class7', null, 'Class 7', 'कक्षा 7'],
    ['class7.science', 'class7', 'Science', 'विज्ञान'],
    ['class7.science.4', 'class7.science', 'Chapter 4 · Heat', 'अध्याय 4 · ऊष्मा'],
    ['class7.science.9', 'class7.science', 'Chapter 9 · Soil', 'अध्याय 9 · मृदा'],
    ['class6', null, 'Class 6', 'कक्षा 6'],
    ['class6.science.2', 'class6', 'Chapter 2', 'अध्याय 2'],
    ['daily', null, 'Daily life', 'रोज़'],
  ];
  for (const [i, [id, parent, en, hi]] of topics.entries()) {
    await db.execute('INSERT INTO lib_topics VALUES (?, ?, ?, ?, 0, ?, 1)', [id, parent, en, hi, i]);
  }
  for (const [id, title] of [[1, 'Heat'], [2, 'Soil'], [3, 'Bread']] as const) {
    await db.execute('INSERT INTO lib_videos VALUES (?, ?, ?, 1, ?, 1, 0, ?)', [id, title, 'en', `drive${id}`, '']);
  }
  const links: [string, number, number][] = [
    ['class7.science', 1, 5],
    ['class7.science.4', 1, 3],
    ['class7.science.9', 1, 1],
    ['class6.science.2', 1, 9],
    ['class7.science.9', 2, 2],
    ['daily', 3, 4],
  ];
  for (const [topic, video, score] of links) {
    await db.execute('INSERT INTO lib_video_topics VALUES (?, ?, ?)', [topic, video, score]);
  }
  return createLibraryRepo(db);
}

describe('libraryRepo.topicsOfDriveIds', () => {
  it('lists the topics under one class for each sign, best match first', async () => {
    const lib = await libraryFixture();
    const topics = await lib.topicsOfDriveIds(['drive1', 'drive2', 'drive3', 'unknown', 'drive1'], 'class7');
    expect(Object.fromEntries(topics)).toEqual({
      drive1: ['class7.science', 'class7.science.4', 'class7.science.9'],
      drive2: ['class7.science.9'],
    });
  });
});

describe('loadStudyCounters', () => {
  const words: Word[] = [
    { id: 'cat', lemmaEn: 'cat', lemmaHi: 'बिल्ली', categoryId: 'animals', signVideo: null, signWebp: null, signDurationMs: null, picture: null, regionTag: 'standard' },
    { id: 'hand', lemmaEn: 'hand', lemmaHi: 'हाथ', categoryId: 'body', signVideo: null, signWebp: null, signDurationMs: null, picture: null, regionTag: 'standard' },
  ];
  const categories: Category[] = [
    { id: 'animals', labelEn: 'Animals', labelHi: 'जानवर', picture: null },
    { id: 'body', labelEn: 'Body', labelHi: 'शरीर', picture: null },
  ];
  const history = [
    ...times(4, i => answer('cat', i === 0, { ms: 30_000 })),
    ...times(4, () => answer('lib:drive1', false, { ms: 30_000 })),
    ...times(4, () => answer('hand', true, { ts: NOW - 20 * DAY })),
  ];

  async function fakeRepos(overrides: Partial<SummaryRepos> = {}) {
    const review = {
      countMastered: jest.fn(async () => 14),
      listDue: jest.fn(async () => ['a', 'b', 'c', 'd', 'e']),
      history: jest.fn(async (_p: string, since = 0) => history.filter(a => a.ts >= since)),
    };
    const repos: SummaryRepos = {
      review,
      journal: { list: jest.fn(async () => [entry('dog', NOW - DAY), entry('cat', NOW - DAY)]) },
      words: { getMany: jest.fn(async (ids: readonly string[]) => words.filter(w => ids.includes(w.id))), listCategories: jest.fn(async () => categories) },
      library: await libraryFixture(),
      ...overrides,
    };
    return { repos, review };
  }

  const ctx: SummaryContext = { profileId: 'p1', now: NOW, lang: 'en', klass: 7, medium: 'hi' };

  it('builds the counters for one learner, with content-pack topics and no personal details', async () => {
    const { repos, review } = await fakeRepos();
    const counters = await loadStudyCounters(repos, ctx);
    expect(counters).toEqual({
      grade: 7,
      medium: 'hi',
      masteredCount: 14,
      dueCount: 5,
      // cat, dog (journal) and lib:drive1 (answered); hand was answered three weeks ago.
      wordsSeen7d: 3,
      // 8 answers of 30 s this week.
      practiceMinutes7d: 4,
      // lib:drive1 is named by its best chapter (not the subject roll-up); Body is 100% right.
      weakTopics: ['Science ch. 4', 'Animals'],
    });
    expect(review.countMastered).toHaveBeenCalledWith('p1');
    expect(JSON.stringify(counters)).not.toContain('p1');
  });

  it('names topics in Hindi for a Hindi plan', async () => {
    const { repos } = await fakeRepos();
    expect((await loadStudyCounters(repos, { ...ctx, lang: 'hi' })).weakTopics).toEqual(['विज्ञान अध्याय 4', 'जानवर']);
  });

  it('leaves out class and medium when none is chosen, and library chapters without a class', async () => {
    const { repos } = await fakeRepos();
    const counters = await loadStudyCounters(repos, { ...ctx, klass: null, medium: null });
    expect(counters.grade).toBeUndefined();
    expect(counters.medium).toBeUndefined();
    expect(counters.weakTopics).toEqual(['Animals']);
  });

  it('still makes the counts when the topic lookup fails or there is no library', async () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    const broken = await fakeRepos({
      words: { getMany: jest.fn(async () => Promise.reject(new Error('no content db'))), listCategories: jest.fn(async () => categories) },
    });
    const counters = await loadStudyCounters(broken.repos, ctx);
    expect(counters).toMatchObject({ masteredCount: 14, dueCount: 5, weakTopics: [] });
    expect(warn).toHaveBeenCalledWith('[warn] parent_summary.topics_failed', expect.anything());
    warn.mockRestore();

    const noLibrary = await fakeRepos({ library: null });
    expect((await loadStudyCounters(noLibrary.repos, ctx)).weakTopics).toEqual(['Animals']);
  });

  it('rejects when the learner\'s own history cannot be read', async () => {
    const { repos } = await fakeRepos();
    repos.review.countMastered = jest.fn(async () => Promise.reject(new Error('locked')));
    await expect(loadStudyCounters(repos, ctx)).rejects.toThrow('locked');
  });
});
