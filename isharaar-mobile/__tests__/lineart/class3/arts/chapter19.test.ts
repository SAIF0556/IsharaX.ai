import { describeChapter } from '../../_support/chapterChecks';
import { ACTS, CHAPTER_19, FOCUS_STEPS, RING_TOTAL, RINGS, STORY_CARDS } from '@/lineart/lessons/class3/arts/ch19';

describeChapter(CHAPTER_19);

describe('the facts behind the class 3 arts chapter 19 pictures', () => {
  it('adds the ring counts to the total', () => {
    expect(RINGS[0] + RINGS[1] + RINGS[2]).toBe(RING_TOTAL);
    expect(RING_TOTAL).toBe(12);
  });

  it('has four story cards, four focus steps and five acts in chapter order', () => {
    expect(new Set(STORY_CARDS).size).toBe(4);
    expect(FOCUS_STEPS).toHaveLength(4);
    expect(ACTS.map(a => a.act)).toEqual([1, 2, 3, 4, 5]);
    expect(ACTS.map(a => a.chapter)).toEqual([15, 16, 17, 18, 19]);
  });
});
