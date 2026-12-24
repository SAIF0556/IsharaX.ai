import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_11, CLOTH, COLOURS, PICNIC, arms, compare, countOf, cuts, least, most, sumOf, trick, undouble } from '@/lineart/lessons/class2/maths/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 2 maths chapter 11 pictures', () => {
  it('reads the favourite colours table', () => {
    expect(COLOURS.map(c => c.count)).toEqual([1, 3, 4, 2]);
    expect(sumOf(COLOURS)).toBe(10);
    expect(most(COLOURS).key).toBe('blue');
    expect(least(COLOURS).key).toBe('red');
    expect(compare(COLOURS, 'yellow', 'red')).toBe('more');
    expect(compare(COLOURS, 'blue', 'green')).toBe('more');
  });

  it('reads the picnic table', () => {
    expect(PICNIC.map(f => f.count)).toEqual([5, 3, 2, 2, 1]);
    expect(sumOf(PICNIC)).toBe(13);
    expect(countOf(PICNIC, 'apple')).toBe(2);
    expect(most(PICNIC).key).toBe('banana');
    expect(least(PICNIC).key).toBe('kiwi');
    expect(compare(PICNIC, 'guava', 'apple')).toBe('more');
    expect(compare(PICNIC, 'apple', 'banana')).toBe('less');
    expect(compare(PICNIC, 'orange', 'kiwi')).toBe('more');
    expect(compare(PICNIC, 'apple', 'kiwi')).toBe('more');
    expect(compare(PICNIC, 'apple', 'orange')).toBe('equal');
  });

  it('solves the puzzles', () => {
    // Think of a number ... is the number 4? For every starting number.
    for (let n = 1; n <= 20; n++) {
      expect(trick(n)[4]).toBe(4);
    }
    expect(trick(5)).toEqual([5, 10, 18, 9, 4]);
    expect(undouble(18)).toBe(9);
    expect(cuts(CLOTH)).toBe(5);
    [1, 4, 7].forEach(m => {
      const a = arms(m);
      const used = [m, ...a.pairs.flat()].sort((x, y) => x - y);
      expect(used).toEqual([1, 2, 3, 4, 5, 6, 7]);
      a.pairs.forEach(p => expect(m + p[0] + p[1]).toBe(a.total));
    });
    expect(arms(4).total).toBe(12);
    expect(arms(1).total).toBe(10);
    expect(arms(7).total).toBe(14);
  });
});
