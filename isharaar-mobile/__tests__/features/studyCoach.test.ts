import { chapterGamesOf } from '@/chapterGames';
import type { AnswerRecord } from '@/data/repositories/reviewRepo';
import type { JournalEntry } from '@/data/repositories/journalRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import {
  COACH,
  firstUnplayedGame,
  loadCoachInput,
  newJournalWords,
  pickCoachSuggestion,
  trickyWords,
  type CoachInput,
  type CoachRepos,
} from '@/features/study/studyCoach';

const DAY = 24 * 60 * 60 * 1000;
const NOW = 1_800_000_000_000;

const empty: CoachInput = { dueWordIds: [], trickyWordIds: [], newWordIds: [], mirrorWord: null, unplayedGame: null };
const game = { klass: 6, subject: 'science' as const, chapter: 4, gameId: 'science-ch4-magnet-quiz' };

function answer(wordId: string, correct: boolean, ts = NOW - DAY, hinted = false): AnswerRecord {
  return { profileId: 'p1', wordId, mode: 'sign_picture', correct, hinted, responseMs: 1000, ts };
}

function entry(wordId: string, lastSeen: number): JournalEntry {
  return { wordId, firstSeen: lastSeen, lastSeen, source: 'scan', isDifficult: false, timesViewed: 1 };
}

describe('pickCoachSuggestion (AGENT-03 Part A)', () => {
  it('suggests nothing when there is nothing to do', () => {
    expect(pickCoachSuggestion(empty)).toBeNull();
  });

  it('puts several due words first, through the daily session', () => {
    const s = pickCoachSuggestion({ ...empty, dueWordIds: ['a', 'b', 'lib:x'], trickyWordIds: ['c', 'd'], unplayedGame: game });
    expect(s).toEqual({ kind: 'review_due', count: 3, action: { screen: 'SignBack' } });
  });

  it('offers tricky starter words before new words, skipping library ids', () => {
    const s = pickCoachSuggestion({ ...empty, trickyWordIds: ['lib:z', 'c', 'd', 'c'], newWordIds: ['e', 'f', 'g'] });
    expect(s).toEqual({ kind: 'tricky_words', count: 2, action: { screen: 'SignBackWords', wordIds: ['c', 'd'] } });
  });

  it('caps the tricky set', () => {
    const ids = Array.from({ length: 20 }, (_, i) => `w${i}`);
    const s = pickCoachSuggestion({ ...empty, trickyWordIds: ids });
    expect(s?.action).toEqual({ screen: 'SignBackWords', wordIds: ids.slice(0, COACH.setSize) });
  });

  it('sends three new journal words to the scan hunt', () => {
    const s = pickCoachSuggestion({ ...empty, newWordIds: ['e', 'f', 'g', 'h'] });
    expect(s).toEqual({ kind: 'new_words', count: 3, action: { screen: 'Hunt', wordIds: ['e', 'f', 'g'] } });
  });

  it('needs a full hunt set before suggesting it', () => {
    expect(pickCoachSuggestion({ ...empty, newWordIds: ['e', 'f'] })).toBeNull();
  });

  it('suggests the mirror for a word marked "try again"', () => {
    const s = pickCoachSuggestion({ ...empty, mirrorWord: { wordId: 'w1', label: 'tree' } });
    expect(s).toEqual({ kind: 'mirror_again', count: 1, label: 'tree', action: { screen: 'Mirror', wordId: 'w1' } });
  });

  it('falls back to one or two due words, then to an unplayed chapter game', () => {
    expect(pickCoachSuggestion({ ...empty, dueWordIds: ['a'], unplayedGame: game })?.kind).toBe('review_due');
    expect(pickCoachSuggestion({ ...empty, unplayedGame: game })).toEqual({
      kind: 'chapter_game',
      count: 1,
      chapter: 4,
      action: { screen: 'ChapterGamePlay', ...game },
    });
  });
});

describe('trickyWords', () => {
  it('flags starter words with a low recent score, weakest first', () => {
    const history = [
      answer('a', false),
      answer('a', false),
      answer('a', true),
      answer('b', false),
      answer('b', true),
      answer('b', true),
      answer('c', false),
      answer('c', false),
      answer('c', false),
    ];
    expect(trickyWords(history, NOW)).toEqual(['c', 'a']);
  });

  it('ignores old answers, too few attempts and library signs', () => {
    const old = NOW - (COACH.recentDays + 1) * DAY;
    const history = [
      answer('a', false, old),
      answer('a', false, old),
      answer('a', false, old),
      answer('b', false),
      answer('b', false),
      answer('lib:x', false),
      answer('lib:x', false),
      answer('lib:x', false),
    ];
    expect(trickyWords(history, NOW)).toEqual([]);
  });

  it('counts a hinted right answer as half right', () => {
    const history = [answer('a', true, NOW - DAY, true), answer('a', true, NOW - DAY, true), answer('a', false)];
    expect(trickyWords(history, NOW)).toEqual(['a']);
  });
});

describe('newJournalWords', () => {
  it('keeps unreviewed starter words, newest first', () => {
    const journal = [entry('a', 1), entry('b', 3), entry('lib:x', 4), entry('c', 2)];
    expect(newJournalWords(journal, new Set(['c']))).toEqual(['b', 'a']);
  });
});

describe('firstUnplayedGame', () => {
  it('finds the first authored game without stars in the subject', () => {
    const chapters = [...chapterGamesOf(6, 'science')].sort((a, b) => a.chapter - b.chapter);
    const first = chapters.find(c => c.games.length > 0);
    expect(first).toBeDefined();
    const firstGame = first!.games[0]!;
    expect(firstUnplayedGame(6, 'science', {})).toEqual({ klass: 6, subject: 'science', chapter: first!.chapter, gameId: firstGame.id });
    const next = firstUnplayedGame(6, 'science', { [firstGame.id]: 3 });
    expect(next?.gameId).not.toBe(firstGame.id);
  });

  it('needs a known subject', () => {
    expect(firstUnplayedGame(6, null, {})).toBeNull();
    expect(firstUnplayedGame(6, 'astrology', {})).toBeNull();
    expect(firstUnplayedGame(99, 'science', {})).toBeNull();
  });
});

describe('loadCoachInput', () => {
  const word: Word = {
    id: 'w9',
    lemmaEn: 'tree',
    lemmaHi: 'पेड़',
    categoryId: null,
    signVideo: null,
    signWebp: null,
    signDurationMs: null,
    picture: null,
    regionTag: 'all',
  };

  function fakeRepos(overrides: Partial<{ due: string[]; retry: string[] }> = {}): CoachRepos {
    return {
      review: {
        listDue: jest.fn(async () => overrides.due ?? []),
        listStates: jest.fn(async () => [{ wordId: 'a' }]),
        history: jest.fn(async () => [answer('t', false), answer('t', false), answer('t', false)]),
      },
      journal: { list: jest.fn(async () => [entry('a', 1), entry('b', 2)]) },
      practice: { wordsToRetry: jest.fn(async () => overrides.retry ?? []) },
      words: { getMany: jest.fn(async () => [word]) },
    };
  }

  it('reads the history and labels the mirror word in the app language', async () => {
    const repos = fakeRepos({ due: ['d1'], retry: ['w9'] });
    const input = await loadCoachInput(repos, { profileId: 'p1', now: NOW, language: 'hi', scope: null, gameStars: {} });
    expect(input).toEqual({
      dueWordIds: ['d1'],
      trickyWordIds: ['t'],
      newWordIds: ['b'],
      mirrorWord: { wordId: 'w9', label: 'पेड़' },
      unplayedGame: null,
    });
    expect(repos.review.history).toHaveBeenCalledWith('p1', NOW - COACH.recentDays * DAY);
  });

  it('skips the word lookup when nothing needs the mirror', async () => {
    const repos = fakeRepos();
    const input = await loadCoachInput(repos, { profileId: 'p1', now: NOW, language: 'en', scope: { klass: 6, subjectId: 'science' }, gameStars: {} });
    expect(input.mirrorWord).toBeNull();
    expect(repos.words.getMany).not.toHaveBeenCalled();
    expect(input.unplayedGame?.subject).toBe('science');
  });
});
