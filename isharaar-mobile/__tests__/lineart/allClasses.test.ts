/**
 * The Class 1 to 5 curriculum and the picture lessons registry across every class (Class 6's own audit is
 * subjects.test.ts). Book data is checked against the NCERT catalog the app downloads from; each Class 1 to 5
 * chapter file is loaded directly, so a file that throws fails here; lesson ids are unique across every class; and
 * any chapter with lessons must have its own test file running `describeChapter`.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { ncertBooks, ncertPath } from '@/features/books/ncertCatalog';
import {
  ALL_CLASS_CHAPTERS,
  chapterForBook,
  chapterForTopic,
  chapterOfLesson,
  classChapter,
  classChapters,
  classOfChapter,
  lessonById,
  subjectOfTopic,
  type Chapter,
} from '@/lineart/lessons';
import {
  ALL_SUBJECT_IDS,
  bookOf,
  chapterCount,
  chapterIdPrefix,
  chapterTitle,
  CURRICULUM_CLASSES,
  isSubject,
  parseTopicId,
  subjectForCode,
  subjectName,
  subjectsOfClass,
  SUBJECT_IDS,
  topicIdOf,
  type Subject,
} from '@/lineart/lessons/subjects';

const PRIMARY = [1, 2, 3, 4, 5];
const DEVANAGARI = /[\u0900-\u097F]/;
const FILE = /^([a-e])([eh])([a-z]{2})1(\d\d)\.pdf$/;
const chaptersOfClass = (k: number): Array<{ s: Subject; n: number }> =>
  subjectsOfClass(k).flatMap(s => Array.from({ length: chapterCount(k, s) }, (_, i) => ({ s, n: i + 1 })));

describe('the Class 1 to 5 books', () => {
  it('has maths, hindi and english in Classes 1 and 2, and EVS, arts and physical education from Class 3', () => {
    expect(subjectsOfClass(1)).toEqual(['maths', 'hindi', 'english']);
    expect(subjectsOfClass(2)).toEqual(['maths', 'hindi', 'english']);
    [3, 4, 5].forEach(k => expect(subjectsOfClass(k)).toEqual(['maths', 'evs', 'hindi', 'english', 'arts', 'physical']));
    expect(subjectsOfClass(6)).toEqual([...SUBJECT_IDS]);
    expect(CURRICULUM_CLASSES).toEqual([1, 2, 3, 4, 5, 6]);
    expect(isSubject('evs')).toBe(true);
    expect(subjectName('evs')).toEqual({ en: 'The World Around Us', hi: 'हमारे आसपास की दुनिया' });
    ALL_SUBJECT_IDS.forEach(s => expect(DEVANAGARI.test(subjectName(s).hi)).toBe(true));
  });

  it('has exactly the chapters of the NCERT catalog, with the same book codes and download names', () => {
    PRIMARY.forEach(k => {
      const seen = new Map<Subject, Set<number>>();
      ncertBooks(k).forEach(b => {
        const m = FILE.exec(b.file);
        if (!m) {
          return; // prelims and extras (…1ps, …1wc) are not chapters
        }
        const subject = subjectForCode(m[3] ?? '', k);
        expect(subject).toBeDefined();
        const s = subject as Subject;
        seen.set(s, (seen.get(s) ?? new Set()).add(Number(m[4])));
        if (b.book) {
          expect(bookOf(k, s)?.downloadNames).toContain(b.book);
        }
      });
      expect([...seen.keys()].sort()).toEqual(subjectsOfClass(k).sort());
      seen.forEach((numbers, s) => {
        expect(chapterCount(k, s)).toBe(numbers.size);
        expect([...numbers].sort((a, b) => a - b)).toEqual(Array.from({ length: numbers.size }, (_, i) => i + 1));
      });
    });
    expect(PRIMARY.reduce((sum, k) => sum + chaptersOfClass(k).length, 0)).toBe(313);
  });

  it('titles every chapter in both languages, with Hindi in the Hindi title', () => {
    PRIMARY.forEach(k =>
      chaptersOfClass(k).forEach(({ s, n }) => {
        const title = chapterTitle(k, s, n);
        ['en', 'hi'].forEach(lang => {
          const text = title[lang as 'en' | 'hi'];
          expect(text.trim()).toBe(text);
          expect(text).not.toMatch(/\s{2}|^Chapter \d|^अध्याय \d/);
        });
        expect(DEVANAGARI.test(title.hi)).toBe(true);
      }),
    );
    expect(chapterTitle(3, 'maths', 99)).toEqual({ en: 'Chapter 99', hi: 'अध्याय 99' });
    expect(chapterTitle(1, 'evs', 1)).toEqual({ en: 'Chapter 1', hi: 'अध्याय 1' });
  });

  it('names Signs Library topics class<K>.<subject>.<N>, with EVS under the library\'s own key, world', () => {
    expect(topicIdOf(3, 'maths', 4)).toBe('class3.maths.4');
    expect(topicIdOf(4, 'evs', 2)).toBe('class4.world.2');
    expect(topicIdOf('science', 4)).toBe('class6.science.4');
    expect(parseTopicId('class4.world.2')).toEqual({ klass: 4, subject: 'evs', chapter: 2 });
    expect(parseTopicId('class4.evs.2')).toBeUndefined();
    PRIMARY.forEach(k => chaptersOfClass(k).forEach(({ s, n }) => expect(parseTopicId(topicIdOf(k, s, n))).toEqual({ klass: k, subject: s, chapter: n })));
    expect(chapterIdPrefix(3, 'maths', 4)).toBe('c3-maths-ch4-');
    expect(chapterIdPrefix(6, 'science', 4)).toBe('science-ch4-');
  });

  it('finds a book\'s chapter from its file in either medium, and never one of a class without lessons', () => {
    const found = (filePath: string, fileName = 'x') => {
      const c = chapterForBook({ filePath, fileName });
      return c ? `${classOfChapter(c)}.${c.subject}.${c.number}` : undefined;
    };
    expect(found('books/ncert/class3/mathematics/chmm104.pdf')).toBe('3.maths.4');
    expect(found('books/ncert/class3/mathematics/cemm104.pdf')).toBe('3.maths.4');
    expect(found('books/ncert/class1/hindi/ahsr119.pdf')).toBe('1.hindi.19');
    expect(found('books/ncert/class5/the-world-around-us/ehev110.pdf')).toBe('5.evs.10');
    expect(found('books/ncert/class4/physical-education-and-well-being/deky1wc.pdf')).toBeUndefined();
    expect(found('books/ncert/class3/mathematics/cemm1ps.pdf')).toBeUndefined();
    expect(found('books/ncert/class3/mathematics/cemm199.pdf')).toBeUndefined();
    expect(found('books/ncert-abc.pdf', 'Santoor – Chapter 2')).toBeUndefined();
    expect(found('books/ncert/class4/english/x.pdf', 'Santoor – Chapter 2')).toBe('4.english.2');
    expect(found('books/ncert/class4/mathematics/x.pdf', 'Math-Mela – Chapter 3')).toBe('4.maths.3');
    for (const k of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
      for (const b of ncertBooks(k)) {
        const c = chapterForBook({ filePath: ncertPath(k, b), fileName: b.title });
        const m = /^[a-z][eh]([a-z]{2})1(\d\d)\.pdf$/.exec(b.file);
        if (k > 6 || !m) {
          expect(c).toBeUndefined();
        } else {
          expect(c && classOfChapter(c)).toBe(k);
          expect(c?.number).toBe(Number(m[2]));
          expect(c?.subject).toBe(subjectForCode(m[1] ?? '', k));
        }
      }
    }
  });
});

describe('picture lessons, Classes 1 to 5', () => {
  it('loads every chapter file as it is, wired to its class, subject, number, topic and title', () => {
    PRIMARY.forEach(k => {
      subjectsOfClass(k).forEach(s => expect(classChapters(k, s).length).toBe(chapterCount(k, s)));
      chaptersOfClass(k).forEach(({ s, n }) => {
        const direct = (require(`@/lineart/lessons/class${k}/${s}/ch${n}`) as Record<string, Chapter>)[`CHAPTER_${n}`];
        expect(direct).toBeDefined();
        expect(classChapter(k, s, n)).toBe(direct);
        expect(direct).toMatchObject({ klass: k, subject: s, number: n, topicId: topicIdOf(k, s, n), title: chapterTitle(k, s, n) });
      });
    });
  });

  it('opens lessons from a Signs Library topic of any class that has them', () => {
    expect(subjectOfTopic('class3.maths.4')).toBe('maths');
    expect(subjectOfTopic('class4.world.2')).toBe('evs');
    expect(subjectOfTopic('class6.science.4')).toBe('science');
    expect(subjectOfTopic('class7.science.1')).toBeUndefined();
    ALL_CLASS_CHAPTERS.forEach(c => expect(chapterForTopic(c.topicId)).toBe(c.lessons.length > 0 ? c : undefined));
  });
});

describe('picture lessons, every class', () => {
  it('keeps lesson ids unique across the app, Classes 1 to 5 with their class-aware prefix', () => {
    const all = ALL_CLASS_CHAPTERS.flatMap(c => c.lessons.map(l => ({ id: l.id, c })));
    expect(new Set(all.map(l => l.id)).size).toBe(all.length);
    all.forEach(({ id, c }) => {
      if (classOfChapter(c) !== 6) {
        expect(id.startsWith(chapterIdPrefix(classOfChapter(c), c.subject, c.number))).toBe(true);
      }
      expect(lessonById(id)?.id).toBe(id);
      expect(chapterOfLesson(id)).toBe(c);
    });
  });

  it('has a test file for every Class 1 to 5 chapter with lessons', () => {
    const missing = ALL_CLASS_CHAPTERS.filter(c => classOfChapter(c) !== 6 && c.lessons.length > 0)
      .map(c => `class${classOfChapter(c)}/${c.subject}/chapter${c.number}.test.ts`)
      .filter(file => !existsSync(join(__dirname, file)));
    expect(missing).toEqual([]);
  });
});
