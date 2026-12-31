import { describeChapter } from '../../_support/chapterChecks';
import { canCount, CHAPTER_11, COUNT_ITEMS, COUNT_SHOWN, hereOrThere } from '@/lineart/lessons/class3/english/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 3 english chapter 11 pictures', () => {
  it('uses here for near things and there for far things', () => {
    expect(hereOrThere(true)).toBe('here');
    expect(hereOrThere(false)).toBe('there');
  });

  it('splits the counting list into easy and too many', () => {
    expect(canCount('fingers on your right hand')).toBe(true);
    expect(canCount('stars in the sky')).toBe(false);
    expect(COUNT_ITEMS.filter(x => x.easy)).toHaveLength(4);
  });

  it('counts upwards in the counting picture', () => {
    const n = COUNT_SHOWN.map(Number);
    n.slice(1).forEach((x, i) => expect(x).toBeGreaterThan(n[i] ?? 0));
  });
});
