/**
 * The lesson registry for every Class 6 subject. Each chapter file is imported directly (not through the
 * registry, which hides a broken chapter), so a chapter that throws while loading fails here, and a chapter
 * the registry replaced with an empty stand-in is caught. Each chapter's own test
 * (__tests__/lineart/<subject>/chapterN.test.ts) runs `describeChapter` on its lessons.
 */
import { SUBJECT_CHAPTERS, SUBJECTS_INFO, chapterForTopic, chapterOfLesson, lessonById } from '@/lineart/lessons';
import { SUBJECT_IDS, chapterCount, parseTopicId, topicIdOf } from '@/lineart/lessons/subjects';
import { CHAPTER_1 as science1 } from '@/lineart/lessons/science/ch1';
import { CHAPTER_2 as science2 } from '@/lineart/lessons/science/ch2';
import { CHAPTER_3 as science3 } from '@/lineart/lessons/science/ch3';
import { CHAPTER_4 as science4 } from '@/lineart/lessons/science/ch4';
import { CHAPTER_5 as science5 } from '@/lineart/lessons/science/ch5';
import { CHAPTER_6 as science6 } from '@/lineart/lessons/science/ch6';
import { CHAPTER_7 as science7 } from '@/lineart/lessons/science/ch7';
import { CHAPTER_8 as science8 } from '@/lineart/lessons/science/ch8';
import { CHAPTER_9 as science9 } from '@/lineart/lessons/science/ch9';
import { CHAPTER_10 as science10 } from '@/lineart/lessons/science/ch10';
import { CHAPTER_11 as science11 } from '@/lineart/lessons/science/ch11';
import { CHAPTER_12 as science12 } from '@/lineart/lessons/science/ch12';
import { CHAPTER_1 as social1 } from '@/lineart/lessons/social/ch1';
import { CHAPTER_2 as social2 } from '@/lineart/lessons/social/ch2';
import { CHAPTER_3 as social3 } from '@/lineart/lessons/social/ch3';
import { CHAPTER_4 as social4 } from '@/lineart/lessons/social/ch4';
import { CHAPTER_5 as social5 } from '@/lineart/lessons/social/ch5';
import { CHAPTER_6 as social6 } from '@/lineart/lessons/social/ch6';
import { CHAPTER_7 as social7 } from '@/lineart/lessons/social/ch7';
import { CHAPTER_8 as social8 } from '@/lineart/lessons/social/ch8';
import { CHAPTER_9 as social9 } from '@/lineart/lessons/social/ch9';
import { CHAPTER_10 as social10 } from '@/lineart/lessons/social/ch10';
import { CHAPTER_11 as social11 } from '@/lineart/lessons/social/ch11';
import { CHAPTER_12 as social12 } from '@/lineart/lessons/social/ch12';
import { CHAPTER_13 as social13 } from '@/lineart/lessons/social/ch13';
import { CHAPTER_14 as social14 } from '@/lineart/lessons/social/ch14';
import { CHAPTER_1 as hindi1 } from '@/lineart/lessons/hindi/ch1';
import { CHAPTER_2 as hindi2 } from '@/lineart/lessons/hindi/ch2';
import { CHAPTER_3 as hindi3 } from '@/lineart/lessons/hindi/ch3';
import { CHAPTER_4 as hindi4 } from '@/lineart/lessons/hindi/ch4';
import { CHAPTER_5 as hindi5 } from '@/lineart/lessons/hindi/ch5';
import { CHAPTER_6 as hindi6 } from '@/lineart/lessons/hindi/ch6';
import { CHAPTER_7 as hindi7 } from '@/lineart/lessons/hindi/ch7';
import { CHAPTER_8 as hindi8 } from '@/lineart/lessons/hindi/ch8';
import { CHAPTER_9 as hindi9 } from '@/lineart/lessons/hindi/ch9';
import { CHAPTER_10 as hindi10 } from '@/lineart/lessons/hindi/ch10';
import { CHAPTER_11 as hindi11 } from '@/lineart/lessons/hindi/ch11';
import { CHAPTER_12 as hindi12 } from '@/lineart/lessons/hindi/ch12';
import { CHAPTER_13 as hindi13 } from '@/lineart/lessons/hindi/ch13';
import { CHAPTER_1 as english1 } from '@/lineart/lessons/english/ch1';
import { CHAPTER_2 as english2 } from '@/lineart/lessons/english/ch2';
import { CHAPTER_3 as english3 } from '@/lineart/lessons/english/ch3';
import { CHAPTER_4 as english4 } from '@/lineart/lessons/english/ch4';
import { CHAPTER_5 as english5 } from '@/lineart/lessons/english/ch5';
import { CHAPTER_1 as arts1 } from '@/lineart/lessons/arts/ch1';
import { CHAPTER_2 as arts2 } from '@/lineart/lessons/arts/ch2';
import { CHAPTER_3 as arts3 } from '@/lineart/lessons/arts/ch3';
import { CHAPTER_4 as arts4 } from '@/lineart/lessons/arts/ch4';
import { CHAPTER_5 as arts5 } from '@/lineart/lessons/arts/ch5';
import { CHAPTER_6 as arts6 } from '@/lineart/lessons/arts/ch6';
import { CHAPTER_7 as arts7 } from '@/lineart/lessons/arts/ch7';
import { CHAPTER_8 as arts8 } from '@/lineart/lessons/arts/ch8';
import { CHAPTER_9 as arts9 } from '@/lineart/lessons/arts/ch9';
import { CHAPTER_10 as arts10 } from '@/lineart/lessons/arts/ch10';
import { CHAPTER_11 as arts11 } from '@/lineart/lessons/arts/ch11';
import { CHAPTER_12 as arts12 } from '@/lineart/lessons/arts/ch12';
import { CHAPTER_13 as arts13 } from '@/lineart/lessons/arts/ch13';
import { CHAPTER_14 as arts14 } from '@/lineart/lessons/arts/ch14';
import { CHAPTER_15 as arts15 } from '@/lineart/lessons/arts/ch15';
import { CHAPTER_16 as arts16 } from '@/lineart/lessons/arts/ch16';
import { CHAPTER_17 as arts17 } from '@/lineart/lessons/arts/ch17';
import { CHAPTER_18 as arts18 } from '@/lineart/lessons/arts/ch18';
import { CHAPTER_19 as arts19 } from '@/lineart/lessons/arts/ch19';
import { CHAPTER_20 as arts20 } from '@/lineart/lessons/arts/ch20';
import { CHAPTER_21 as arts21 } from '@/lineart/lessons/arts/ch21';
import { CHAPTER_22 as arts22 } from '@/lineart/lessons/arts/ch22';
import { CHAPTER_1 as physical1 } from '@/lineart/lessons/physical/ch1';
import { CHAPTER_2 as physical2 } from '@/lineart/lessons/physical/ch2';
import { CHAPTER_3 as physical3 } from '@/lineart/lessons/physical/ch3';
import { CHAPTER_4 as physical4 } from '@/lineart/lessons/physical/ch4';
import { CHAPTER_5 as physical5 } from '@/lineart/lessons/physical/ch5';
import { CHAPTER_1 as vocational1 } from '@/lineart/lessons/vocational/ch1';
import { CHAPTER_2 as vocational2 } from '@/lineart/lessons/vocational/ch2';
import { CHAPTER_3 as vocational3 } from '@/lineart/lessons/vocational/ch3';
import { CHAPTER_4 as vocational4 } from '@/lineart/lessons/vocational/ch4';
import { CHAPTER_5 as vocational5 } from '@/lineart/lessons/vocational/ch5';
import { CHAPTER_6 as vocational6 } from '@/lineart/lessons/vocational/ch6';

const DIRECT = {
  science: [science1, science2, science3, science4, science5, science6, science7, science8, science9, science10, science11, science12],
  social: [social1, social2, social3, social4, social5, social6, social7, social8, social9, social10, social11, social12, social13, social14],
  hindi: [hindi1, hindi2, hindi3, hindi4, hindi5, hindi6, hindi7, hindi8, hindi9, hindi10, hindi11, hindi12, hindi13],
  english: [english1, english2, english3, english4, english5],
  arts: [arts1, arts2, arts3, arts4, arts5, arts6, arts7, arts8, arts9, arts10, arts11, arts12, arts13, arts14, arts15, arts16, arts17, arts18, arts19, arts20, arts21, arts22],
  physical: [physical1, physical2, physical3, physical4, physical5],
  vocational: [vocational1, vocational2, vocational3, vocational4, vocational5, vocational6],
};

describe('every subject\'s chapters', () => {
  it('registers each chapter file, none replaced by an empty stand-in after a load error', () => {
    (Object.keys(DIRECT) as Array<keyof typeof DIRECT>).forEach(subject => {
      expect(SUBJECT_CHAPTERS[subject].length).toBe(DIRECT[subject].length);
      DIRECT[subject].forEach((chapter, i) => expect(SUBJECT_CHAPTERS[subject][i]).toBe(chapter));
    });
  });

  it('has one chapter per book chapter, numbered in order, each tied to its own Signs Library topic', () => {
    SUBJECT_IDS.forEach(subject => {
      const chapters = SUBJECT_CHAPTERS[subject];
      expect(chapters.length).toBe(chapterCount(subject));
      chapters.forEach((c, i) => {
        expect(c.subject).toBe(subject);
        expect(c.number).toBe(i + 1);
        expect(c.topicId).toBe(topicIdOf(subject, i + 1));
        expect(parseTopicId(c.topicId)).toEqual({ klass: 6, subject, chapter: i + 1 });
        expect(c.title.en.trim()).not.toBe('');
        expect(c.title.hi).toMatch(/[\u0900-\u097F]/);
      });
    });
    expect(Object.keys(SUBJECTS_INFO).sort()).toEqual([...SUBJECT_IDS].sort());
  });

  it('keeps lesson ids unique across all subjects, with the subject prefix outside Maths', () => {
    const all = SUBJECT_IDS.flatMap(s => SUBJECT_CHAPTERS[s].flatMap(c => c.lessons.map(l => ({ id: l.id, s, n: c.number }))));
    expect(new Set(all.map(l => l.id)).size).toBe(all.length);
    all.filter(l => l.s !== 'maths').forEach(l => expect(l.id.startsWith(`${l.s}-ch${l.n}-`)).toBe(true));
    all.forEach(l => {
      expect(lessonById(l.id)?.id).toBe(l.id);
      expect(chapterOfLesson(l.id)?.subject).toBe(l.s);
    });
  });

  it('opens picture lessons from a Signs Library topic only for chapters that have some', () => {
    SUBJECT_IDS.forEach(subject =>
      SUBJECT_CHAPTERS[subject].forEach(c => {
        const found = chapterForTopic(c.topicId);
        if (c.lessons.length > 0) {
          expect(found).toBe(c);
        } else {
          expect(found).toBeUndefined();
        }
      }),
    );
  });
});

it('shows a chapter whose file throws as "coming soon" (no lessons) instead of crashing', () => {
  jest.isolateModules(() => {
    jest.doMock('@/lineart/lessons/science/ch3', () => {
      throw new Error('broken chapter');
    });
    const registry = require('@/lineart/lessons');
    const chapter = registry.chapterByNumber(3, 'science');
    expect(chapter).toMatchObject({ subject: 'science', number: 3, topicId: 'class6.science.3', lessons: [] });
    expect(chapter.title.en).toBe('Mindful Eating: A Path to a Healthy Body');
  });
});
