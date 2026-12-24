/**
 * The chapter games registry across every class (Class 6's own audit is registry.test.ts). Each Class 1 to 5
 * chapter file is loaded directly, so a file that throws, or a game the registry had to drop, fails here; and any
 * chapter with games must have its own test file running `describeChapterGames`.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ALL_CHAPTER_GAMES, chapterGames, chapterGamesOf, classHasGames, gameById, subjectsForClass, type ChapterGames } from '@/chapterGames';
import { unplayableReason } from '@/chapterGames/engine';
import { signMatchId } from '@/chapterGames/signMatch';
import { chapterCount, chapterIdPrefix, subjectsOfClass, topicIdOf, type Subject } from '@/lineart/lessons/subjects';

const PRIMARY = [1, 2, 3, 4, 5];
const chaptersOfClass = (k: number): Array<{ s: Subject; n: number }> =>
  subjectsOfClass(k).flatMap(s => Array.from({ length: chapterCount(k, s) }, (_, i) => ({ s, n: i + 1 })));

describe('chapter games, Classes 1 to 5', () => {
  it('lists each class\'s subjects, with every chapter of its books', () => {
    expect(subjectsForClass(1)).toEqual(['maths', 'hindi', 'english']);
    expect(subjectsForClass(2)).toEqual(['maths', 'hindi', 'english']);
    [3, 4, 5].forEach(k => expect(subjectsForClass(k)).toEqual(['maths', 'evs', 'hindi', 'english', 'arts', 'physical']));
    PRIMARY.forEach(k => {
      expect(classHasGames(k)).toBe(true);
      expect(subjectsForClass(k)).toEqual(subjectsOfClass(k));
      subjectsOfClass(k).forEach(s => expect(chapterGamesOf(k, s).map(c => c.chapter)).toEqual(chaptersOfClass(k).filter(c => c.s === s).map(c => c.n)));
    });
  });

  it('loads every chapter file as it is, wired to its class, subject, chapter and topic', () => {
    PRIMARY.forEach(k =>
      chaptersOfClass(k).forEach(({ s, n }) => {
        const direct = (require(`@/chapterGames/class${k}/${s}/ch${n}`) as Record<string, ChapterGames>)[`CHAPTER_${n}_GAMES`];
        expect(direct).toBeDefined();
        expect(chapterGames(k, s, n)).toBe(direct);
        expect(direct).toMatchObject({ klass: k, subject: s, chapter: n, topicId: topicIdOf(k, s, n) });
        direct?.games.forEach(g => expect(unplayableReason(g)).toBeNull());
      }),
    );
    expect(chapterGames(3, 'evs', 4)?.topicId).toBe('class3.world.4');
    expect(chapterGames(1, 'evs', 1)).toBeUndefined();
  });
});

describe('chapter games, every class', () => {
  it('keeps game ids unique across the app, each with its chapter\'s class-aware prefix', () => {
    const all = ALL_CHAPTER_GAMES.flatMap(c => c.games.map(g => ({ id: g.id, c })));
    expect(new Set(all.map(g => g.id)).size).toBe(all.length);
    all.forEach(({ id, c }) => {
      expect(id.startsWith(chapterIdPrefix(c.klass, c.subject, c.chapter))).toBe(true);
      expect(id).toMatch(/^[a-z0-9-]+$/);
      expect(id).not.toBe(signMatchId(c.subject, c.chapter, c.klass));
      expect(gameById(id)?.chapter).toBe(c);
    });
  });

  it('never lets two chapters share a sign game id', () => {
    const ids = ALL_CHAPTER_GAMES.map(c => signMatchId(c.subject, c.chapter, c.klass));
    expect(new Set(ids).size).toBe(ids.length);
    expect(signMatchId('science', 4)).toBe('science-ch4-signs');
    expect(signMatchId('maths', 4, 3)).toBe('c3-maths-ch4-signs');
  });

  it('has a test file for every chapter with games', () => {
    const missing = ALL_CHAPTER_GAMES.filter(c => c.games.length > 0)
      .map(c => `class${c.klass}/${c.subject}/ch${c.chapter}.test.ts`)
      .filter(file => !existsSync(join(__dirname, file)));
    expect(missing).toEqual([]);
  });
});
