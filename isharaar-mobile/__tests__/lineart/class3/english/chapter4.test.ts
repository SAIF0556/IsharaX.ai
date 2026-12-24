import { describeChapter } from '../../_support/chapterChecks';
import { AND_PAIRS, CHAPTER_4, count, join, PLAYERS } from '@/lineart/lessons/class3/english/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 3 english chapter 4 pictures', () => {
  it('counts the children in the playground picture', () => {
    expect(count('boy') + count('girl')).toBe(PLAYERS.length);
    expect(count('boy', 'marbles')).toBe(2);
    expect(count(undefined, 'tops')).toBe(2);
  });

  it('joins word pairs with and', () => {
    expect(join('give', 'take')).toBe('give and take');
    expect(AND_PAIRS.map(([a, b]) => join(a, b))).toContain('catch and throw');
  });
});
