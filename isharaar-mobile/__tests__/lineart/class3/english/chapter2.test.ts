import { describeChapter } from '../../_support/chapterChecks';
import { ADD_ED, addEd, CHAPTER_2, MARKS, PAIRS, STORY_ED, STORY_ORDER, WAKE_HOUR } from '@/lineart/lessons/class3/english/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 3 english chapter 2 pictures', () => {
  it('lists the story’s ed words and adds ed to the book’s words', () => {
    STORY_ED.forEach(x => expect(x.endsWith('ed')).toBe(true));
    expect(ADD_ED.map(addEd)).toEqual(['walked', 'played', 'talked', 'asked', 'touched']);
  });

  it('keeps the six pairs of page 20', () => {
    expect(Object.fromEntries(PAIRS)).toEqual({ paper: 'pencil', chair: 'table', bat: 'ball', needle: 'thread', lock: 'key', idli: 'sambar' });
  });

  it('ends questions with ? and statements with a full stop', () => {
    MARKS.forEach(([s, m]) => expect(m).toBe(/^(What|Whose|Which|Can|May)\b/.test(s) ? '?' : '.'));
  });

  it('tells the story in order, from the puppy to the hug', () => {
    expect(STORY_ORDER[0]?.en).toMatch(/puppy/);
    expect(STORY_ORDER[STORY_ORDER.length - 1]?.en).toMatch(/hugs/);
    expect(WAKE_HOUR).toBeGreaterThan(0);
  });
});
