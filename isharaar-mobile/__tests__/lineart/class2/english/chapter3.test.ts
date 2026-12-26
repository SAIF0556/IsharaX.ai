import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { CHAPTER_3, I_ROWS, MORE_ACTIONS, POEM_ACTIONS, SWIMMERS, TREE_ANIMALS } from '@/lineart/lessons/class2/english/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 2 english chapter 3 pictures', () => {
  it("keeps the poem's six animals and actions in order", () => {
    expect(POEM_ACTIONS.map(([a]) => a)).toEqual(['leap', 'climb', 'hop', 'swim', 'trot', 'fly']);
    expect(POEM_ACTIONS.map(([, b]) => b)).toEqual(['lamb', 'cat', 'frog', 'fish', 'horse', 'bird']);
    POEM_ACTIONS.forEach(([, b]) => expect(hasPic(b)).toBe(true));
  });

  it('matches the five animals of page 24 to their actions', () => {
    expect(Object.fromEntries(MORE_ACTIONS)).toEqual({ horse: 'trots', lamb: 'leaps', snake: 'crawls', squirrel: 'runs', monkey: 'swings' });
    MORE_ACTIONS.forEach(([a]) => expect(hasPic(a)).toBe(true));
  });

  it('has a picture for every i word, the first row beginning with i', () => {
    I_ROWS.flat().forEach(word => {
      expect(hasPic(word)).toBe(true);
      expect(word).toContain('i');
    });
    I_ROWS[0]?.forEach(word => expect(word[0]).toBe('i'));
  });

  it('draws the swimmers and the tree animals', () => {
    [...SWIMMERS, ...TREE_ANIMALS].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
