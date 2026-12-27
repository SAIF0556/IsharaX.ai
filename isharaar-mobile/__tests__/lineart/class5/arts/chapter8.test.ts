import { describeChapter } from '../../_support/chapterChecks';
import {
  BEFORE_SHOW,
  CHAPTER_8,
  PLAY_MINUTES,
  REHEARSAL_ORDER,
  SHOW_AFTER_DAYS,
  STORY_CHOICE,
  TEAMS,
  TIMELINE,
} from '@/lineart/lessons/class5/arts/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 5 arts chapter 8 pictures', () => {
  it('chooses a story four ways and keeps the play to 5-8 minutes (page 69)', () => {
    expect(STORY_CHOICE).toHaveLength(4);
    expect(PLAY_MINUTES).toEqual([5, 8]);
  });
  it('lists seven teams (page 73)', () => expect(TEAMS).toHaveLength(7));
  it('times the example plan at 3 + 2 + 12 + 2 = 19 days, with the show 15-20 days out (page 74)', () => {
    expect(TIMELINE.map(t => t.days)).toEqual([3, 2, 12, 2]);
    expect(TIMELINE.reduce((n, t) => n + t.days, 0)).toBe(19);
    expect(SHOW_AFTER_DAYS).toEqual([15, 20]);
  });
  it('rehearses in five ordered stages (page 75)', () => {
    expect(REHEARSAL_ORDER.map(r => r.en)).toEqual(['Script reading', 'Casting', 'Scene blocking', 'Practise scene by scene', 'Full run-through']);
  });
  it('avoids four things before the show (page 80)', () => expect(BEFORE_SHOW).toHaveLength(4));
});
