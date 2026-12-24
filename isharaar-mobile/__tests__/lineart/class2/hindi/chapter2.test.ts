import { describeChapter } from '../../_support/chapterChecks';
import { akshars } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { changedPart, CHAPTER_2, ECHO_PAIRS, POEM, relativeOf, RELATIVES, SAME_PAIRS } from '@/lineart/lessons/class2/hindi/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 2 hindi chapter 2 pictures', () => {
  it('keeps the poem’s facts', () => {
    // Page 7: the child asks Papa; home is like Mother's lap; it feeds, rests and freshens a tired child.
    expect(POEM.asks).toBe('पापा');
    expect(POEM.like).toBe('माँ की गोदी');
    expect(POEM.gives).toEqual(['खाना', 'आराम', 'ताज़गी']);
  });

  it('pairs the words as the poem does', () => {
    SAME_PAIRS.forEach(p => {
      const [a, c] = p.split('-');
      expect(a).toBe(c);
    });
    ECHO_PAIRS.forEach(([a, c]) => {
      expect(akshars(a)).toHaveLength(akshars(c).length);
      expect(changedPart(a, c)).toBe(0);
    });
  });

  it('names the four relatives of the find-out page', () => {
    expect(RELATIVES.map(r => r.name)).toEqual(['मौसी', 'मामा', 'बुआ', 'चाचा']);
    expect(relativeOf('mother', 'woman')).toBe('मौसी');
    expect(relativeOf('father', 'adult')).toBe('चाचा');
  });
});
