import { describeChapter } from '../../_support/chapterChecks';
import { LINE_KINDS, MIXES } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { CHAPTER_1, OVERLAP_STEPS, TRACE_OBJECTS, USES } from '@/lineart/lessons/class3/arts/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 3 arts chapter 1 pictures', () => {
  it('draws the eight kinds of line the book lists', () => expect(LINE_KINDS).toHaveLength(8));
  it('lists the five uses of objects on page 6', () => expect(USES.map(u => u.use.en)).toEqual(['Cook', 'Work', 'Study', 'Sleep', 'Play']));
  it('traces three objects in eight steps', () => {
    expect(TRACE_OBJECTS).toHaveLength(3);
    expect(OVERLAP_STEPS).toHaveLength(8);
  });
  it('mixes each pair of red, yellow and blue once', () => {
    expect(MIXES.map(m => [m.a, m.b].sort().join('+'))).toEqual(['red+yellow', 'blue+yellow', 'blue+red']);
  });
});
