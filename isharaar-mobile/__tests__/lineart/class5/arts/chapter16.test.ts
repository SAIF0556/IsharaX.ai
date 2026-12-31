import { describeChapter } from '../../_support/chapterChecks';
import { ARM_TEMPO_2, CHAPTER_16, DOUBLE_STEPS, FEET_8, JUMPS, mirror, THREE_1, WALK_BEATS } from '@/lineart/lessons/class5/arts/ch16';

describeChapter(CHAPTER_16);

describe('the facts behind the class 5 arts chapter 16 pictures', () => {
  it('doubles the steps in the same beats', () => {
    expect(DOUBLE_STEPS).toBe(WALK_BEATS * 2);
    expect(FEET_8.join('')).toBe('RLRRLRLL');
  });

  it('uses 4 notes for each arm move in tempo 2', () => {
    expect(ARM_TEMPO_2).toHaveLength(4);
    ARM_TEMPO_2.forEach(g => expect(g.notes).toHaveLength(4));
  });

  it('keeps the jump pattern and its mirror', () => {
    expect(JUMPS.map(c => c[0])).toEqual(['jump', 'stamp', 'cross', 'stamp']);
    expect(mirror(JUMPS).map(c => c[1]).join('')).toBe('LLRL');
    expect(THREE_1).toHaveLength(3);
  });
});
