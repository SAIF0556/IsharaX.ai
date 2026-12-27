import { describeChapter } from '../../_support/chapterChecks';
import {
  AUDIENCE_CHANGES,
  CHAPTER_7,
  IMITATE_FROM,
  LINES_BEFORE_PAUSE,
  MIRROR_PROPS,
  MIRROR_ROLES,
  SWITCH_ROLES,
} from '@/lineart/lessons/class4/arts/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 4 arts chapter 7 pictures', () => {
  it('imitates people, animals and objects', () => expect(IMITATE_FROM).toHaveLength(3));
  it('pairs a human with a mirror (Activity 7.1)', () => expect(MIRROR_ROLES.map(r => r.en)).toEqual(['Human', 'Mirror']));
  it('suggests two prop actions for the advanced mirror', () => expect(MIRROR_PROPS).toHaveLength(2));
  it('lets the audience add a prop, a character or a problem (Challenge 1)', () => expect(AUDIENCE_CHANGES).toHaveLength(3));
  it('pauses after 4 or 5 lines (Challenge 1)', () => expect(LINES_BEFORE_PAUSE).toEqual([4, 5]));
  it('rotates three roles in the advanced switch (Challenge 2)', () => expect(SWITCH_ROLES).toHaveLength(3));
});
