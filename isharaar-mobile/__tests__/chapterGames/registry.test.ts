/**
 * The chapter games registry. Every chapter file is imported directly (not through the registry, which
 * hides a broken file and drops unplayable games), so a file that throws, or a game the registry had to
 * drop, fails here. Each chapter's own test (__tests__/chapterGames/class6/<subject>/chN.test.ts) runs
 * `describeChapterGames` on it.
 */
import { ALL_CHAPTER_GAMES, CLASS6_GAMES, chapterGames, classHasGames, gameById, subjectsForClass } from '@/chapterGames';
import { unplayableReason } from '@/chapterGames/engine';
import { signMatchId } from '@/chapterGames/signMatch';
import { SUBJECT_IDS, chapterCount } from '@/lineart/lessons/subjects';
import { CHAPTER_1_GAMES as maths1 } from '@/chapterGames/class6/maths/ch1';
import { CHAPTER_2_GAMES as maths2 } from '@/chapterGames/class6/maths/ch2';
import { CHAPTER_3_GAMES as maths3 } from '@/chapterGames/class6/maths/ch3';
import { CHAPTER_4_GAMES as maths4 } from '@/chapterGames/class6/maths/ch4';
import { CHAPTER_5_GAMES as maths5 } from '@/chapterGames/class6/maths/ch5';
import { CHAPTER_6_GAMES as maths6 } from '@/chapterGames/class6/maths/ch6';
import { CHAPTER_7_GAMES as maths7 } from '@/chapterGames/class6/maths/ch7';
import { CHAPTER_8_GAMES as maths8 } from '@/chapterGames/class6/maths/ch8';
import { CHAPTER_9_GAMES as maths9 } from '@/chapterGames/class6/maths/ch9';
import { CHAPTER_10_GAMES as maths10 } from '@/chapterGames/class6/maths/ch10';
import { CHAPTER_1_GAMES as science1 } from '@/chapterGames/class6/science/ch1';
import { CHAPTER_2_GAMES as science2 } from '@/chapterGames/class6/science/ch2';
import { CHAPTER_3_GAMES as science3 } from '@/chapterGames/class6/science/ch3';
import { CHAPTER_4_GAMES as science4 } from '@/chapterGames/class6/science/ch4';
import { CHAPTER_5_GAMES as science5 } from '@/chapterGames/class6/science/ch5';
import { CHAPTER_6_GAMES as science6 } from '@/chapterGames/class6/science/ch6';
import { CHAPTER_7_GAMES as science7 } from '@/chapterGames/class6/science/ch7';
import { CHAPTER_8_GAMES as science8 } from '@/chapterGames/class6/science/ch8';
import { CHAPTER_9_GAMES as science9 } from '@/chapterGames/class6/science/ch9';
import { CHAPTER_10_GAMES as science10 } from '@/chapterGames/class6/science/ch10';
import { CHAPTER_11_GAMES as science11 } from '@/chapterGames/class6/science/ch11';
import { CHAPTER_12_GAMES as science12 } from '@/chapterGames/class6/science/ch12';
import { CHAPTER_1_GAMES as social1 } from '@/chapterGames/class6/social/ch1';
import { CHAPTER_2_GAMES as social2 } from '@/chapterGames/class6/social/ch2';
import { CHAPTER_3_GAMES as social3 } from '@/chapterGames/class6/social/ch3';
import { CHAPTER_4_GAMES as social4 } from '@/chapterGames/class6/social/ch4';
import { CHAPTER_5_GAMES as social5 } from '@/chapterGames/class6/social/ch5';
import { CHAPTER_6_GAMES as social6 } from '@/chapterGames/class6/social/ch6';
import { CHAPTER_7_GAMES as social7 } from '@/chapterGames/class6/social/ch7';
import { CHAPTER_8_GAMES as social8 } from '@/chapterGames/class6/social/ch8';
import { CHAPTER_9_GAMES as social9 } from '@/chapterGames/class6/social/ch9';
import { CHAPTER_10_GAMES as social10 } from '@/chapterGames/class6/social/ch10';
import { CHAPTER_11_GAMES as social11 } from '@/chapterGames/class6/social/ch11';
import { CHAPTER_12_GAMES as social12 } from '@/chapterGames/class6/social/ch12';
import { CHAPTER_13_GAMES as social13 } from '@/chapterGames/class6/social/ch13';
import { CHAPTER_14_GAMES as social14 } from '@/chapterGames/class6/social/ch14';
import { CHAPTER_1_GAMES as hindi1 } from '@/chapterGames/class6/hindi/ch1';
import { CHAPTER_2_GAMES as hindi2 } from '@/chapterGames/class6/hindi/ch2';
import { CHAPTER_3_GAMES as hindi3 } from '@/chapterGames/class6/hindi/ch3';
import { CHAPTER_4_GAMES as hindi4 } from '@/chapterGames/class6/hindi/ch4';
import { CHAPTER_5_GAMES as hindi5 } from '@/chapterGames/class6/hindi/ch5';
import { CHAPTER_6_GAMES as hindi6 } from '@/chapterGames/class6/hindi/ch6';
import { CHAPTER_7_GAMES as hindi7 } from '@/chapterGames/class6/hindi/ch7';
import { CHAPTER_8_GAMES as hindi8 } from '@/chapterGames/class6/hindi/ch8';
import { CHAPTER_9_GAMES as hindi9 } from '@/chapterGames/class6/hindi/ch9';
import { CHAPTER_10_GAMES as hindi10 } from '@/chapterGames/class6/hindi/ch10';
import { CHAPTER_11_GAMES as hindi11 } from '@/chapterGames/class6/hindi/ch11';
import { CHAPTER_12_GAMES as hindi12 } from '@/chapterGames/class6/hindi/ch12';
import { CHAPTER_13_GAMES as hindi13 } from '@/chapterGames/class6/hindi/ch13';
import { CHAPTER_1_GAMES as english1 } from '@/chapterGames/class6/english/ch1';
import { CHAPTER_2_GAMES as english2 } from '@/chapterGames/class6/english/ch2';
import { CHAPTER_3_GAMES as english3 } from '@/chapterGames/class6/english/ch3';
import { CHAPTER_4_GAMES as english4 } from '@/chapterGames/class6/english/ch4';
import { CHAPTER_5_GAMES as english5 } from '@/chapterGames/class6/english/ch5';
import { CHAPTER_1_GAMES as arts1 } from '@/chapterGames/class6/arts/ch1';
import { CHAPTER_2_GAMES as arts2 } from '@/chapterGames/class6/arts/ch2';
import { CHAPTER_3_GAMES as arts3 } from '@/chapterGames/class6/arts/ch3';
import { CHAPTER_4_GAMES as arts4 } from '@/chapterGames/class6/arts/ch4';
import { CHAPTER_5_GAMES as arts5 } from '@/chapterGames/class6/arts/ch5';
import { CHAPTER_6_GAMES as arts6 } from '@/chapterGames/class6/arts/ch6';
import { CHAPTER_7_GAMES as arts7 } from '@/chapterGames/class6/arts/ch7';
import { CHAPTER_8_GAMES as arts8 } from '@/chapterGames/class6/arts/ch8';
import { CHAPTER_9_GAMES as arts9 } from '@/chapterGames/class6/arts/ch9';
import { CHAPTER_10_GAMES as arts10 } from '@/chapterGames/class6/arts/ch10';
import { CHAPTER_11_GAMES as arts11 } from '@/chapterGames/class6/arts/ch11';
import { CHAPTER_12_GAMES as arts12 } from '@/chapterGames/class6/arts/ch12';
import { CHAPTER_13_GAMES as arts13 } from '@/chapterGames/class6/arts/ch13';
import { CHAPTER_14_GAMES as arts14 } from '@/chapterGames/class6/arts/ch14';
import { CHAPTER_15_GAMES as arts15 } from '@/chapterGames/class6/arts/ch15';
import { CHAPTER_16_GAMES as arts16 } from '@/chapterGames/class6/arts/ch16';
import { CHAPTER_17_GAMES as arts17 } from '@/chapterGames/class6/arts/ch17';
import { CHAPTER_18_GAMES as arts18 } from '@/chapterGames/class6/arts/ch18';
import { CHAPTER_19_GAMES as arts19 } from '@/chapterGames/class6/arts/ch19';
import { CHAPTER_20_GAMES as arts20 } from '@/chapterGames/class6/arts/ch20';
import { CHAPTER_21_GAMES as arts21 } from '@/chapterGames/class6/arts/ch21';
import { CHAPTER_22_GAMES as arts22 } from '@/chapterGames/class6/arts/ch22';
import { CHAPTER_1_GAMES as physical1 } from '@/chapterGames/class6/physical/ch1';
import { CHAPTER_2_GAMES as physical2 } from '@/chapterGames/class6/physical/ch2';
import { CHAPTER_3_GAMES as physical3 } from '@/chapterGames/class6/physical/ch3';
import { CHAPTER_4_GAMES as physical4 } from '@/chapterGames/class6/physical/ch4';
import { CHAPTER_5_GAMES as physical5 } from '@/chapterGames/class6/physical/ch5';
import { CHAPTER_1_GAMES as vocational1 } from '@/chapterGames/class6/vocational/ch1';
import { CHAPTER_2_GAMES as vocational2 } from '@/chapterGames/class6/vocational/ch2';
import { CHAPTER_3_GAMES as vocational3 } from '@/chapterGames/class6/vocational/ch3';
import { CHAPTER_4_GAMES as vocational4 } from '@/chapterGames/class6/vocational/ch4';
import { CHAPTER_5_GAMES as vocational5 } from '@/chapterGames/class6/vocational/ch5';
import { CHAPTER_6_GAMES as vocational6 } from '@/chapterGames/class6/vocational/ch6';

const DIRECT = {
  maths: [maths1, maths2, maths3, maths4, maths5, maths6, maths7, maths8, maths9, maths10],
  science: [science1, science2, science3, science4, science5, science6, science7, science8, science9, science10, science11, science12],
  social: [social1, social2, social3, social4, social5, social6, social7, social8, social9, social10, social11, social12, social13, social14],
  hindi: [hindi1, hindi2, hindi3, hindi4, hindi5, hindi6, hindi7, hindi8, hindi9, hindi10, hindi11, hindi12, hindi13],
  english: [english1, english2, english3, english4, english5],
  arts: [arts1, arts2, arts3, arts4, arts5, arts6, arts7, arts8, arts9, arts10, arts11, arts12, arts13, arts14, arts15, arts16, arts17, arts18, arts19, arts20, arts21, arts22],
  physical: [physical1, physical2, physical3, physical4, physical5],
  vocational: [vocational1, vocational2, vocational3, vocational4, vocational5, vocational6],
};

describe('chapter games registry', () => {
  it('registers every chapter file of every subject, in book order, with nothing dropped', () => {
    (Object.keys(DIRECT) as Array<keyof typeof DIRECT>).forEach(subject => {
      expect(CLASS6_GAMES[subject].length).toBe(chapterCount(subject));
      DIRECT[subject].forEach((chapter, i) => {
        expect(CLASS6_GAMES[subject][i]).toBe(chapter);
        expect(chapter.klass).toBe(6);
        expect(chapter.subject).toBe(subject);
        expect(chapter.chapter).toBe(i + 1);
        expect(chapter.topicId).toBe(`class6.${subject}.${i + 1}`);
        chapter.games.forEach(g => expect(unplayableReason(g)).toBeNull());
      });
    });
  });

  it('keeps game ids unique across the app, prefixed with (class,) subject and chapter', () => {
    const all = ALL_CHAPTER_GAMES.flatMap(c => c.games.map(g => ({ id: g.id, c })));
    expect(new Set(all.map(g => g.id)).size).toBe(all.length);
    all.forEach(({ id, c }) => {
      expect(id.startsWith(c.klass === 6 ? `${c.subject}-ch${c.chapter}-` : `c${c.klass}-${c.subject}-ch${c.chapter}-`)).toBe(true);
      expect(id).not.toBe(signMatchId(c.subject, c.chapter, c.klass));
      expect(gameById(id)?.chapter).toBe(c);
    });
  });

  it('is organised by class: Class 6 has every subject, other classes are coming soon', () => {
    expect(classHasGames(6)).toBe(true);
    expect(subjectsForClass(6)).toEqual([...SUBJECT_IDS]);
    expect(classHasGames(7)).toBe(false);
    expect(subjectsForClass(7)).toEqual([]);
    expect(chapterGames(6, 'science', 4)?.topicId).toBe('class6.science.4');
    expect(chapterGames(6, 'science', 99)).toBeUndefined();
    expect(chapterGames(7, 'science', 1)).toBeUndefined();
  });
});

describe('defensive loading', () => {
  it('shows a chapter whose file throws as having no games, and drops a game that cannot be played', () => {
    jest.isolateModules(() => {
      jest.doMock('@/chapterGames/class6/science/ch1', () => {
        throw new Error('broken chapter');
      });
      jest.doMock('@/chapterGames/class6/science/ch2', () => {
        const { FIXTURE } = require('./_support/fixture');
        const quiz = FIXTURE.games[0];
        const broken = { ...quiz, id: 'science-ch2-broken', rounds: [{ ...quiz.rounds[0], answer: 9 }] };
        const good = { ...FIXTURE.games[1], id: 'science-ch2-good' };
        return { CHAPTER_2_GAMES: { klass: 6, subject: 'science', chapter: 2, topicId: 'class6.science.2', games: [good, broken, good] } };
      });
      const registry = require('@/chapterGames');
      expect(registry.chapterGames(6, 'science', 1)).toEqual({ klass: 6, subject: 'science', chapter: 1, topicId: 'class6.science.1', games: [] });
      expect(registry.chapterGames(6, 'science', 2).games.map((g: { id: string }) => g.id)).toEqual(['science-ch2-good']);
    });
  });
});
