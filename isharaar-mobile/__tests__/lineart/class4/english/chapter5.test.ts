import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_5, DESCRIBING, MANNER, NEW_WORDS, NOT_MANNER, STORY } from '@/lineart/lessons/class4/english/ch5';

describeChapter(CHAPTER_5);

describe('class 4 english ch5 facts', () => {
  it('keeps the new words of page 46', () => {
    expect(NEW_WORDS).toContain('hillock');
    expect(NEW_WORDS).toContain('recovery');
  });
  it('splits the adverb box into how-words and the rest', () => {
    expect(MANNER).toHaveLength(6);
    expect(NOT_MANNER).toHaveLength(6);
    expect(MANNER.filter(w => (NOT_MANNER as readonly string[]).includes(w))).toEqual([]);
    expect(NOT_MANNER).toContain('soon');
  });
  it('matches the five describing phrases', () => {
    expect(DESCRIBING.map(([p]) => p)).toEqual(['lush forest', 'tender grass', 'shaded spot', 'healthy food', 'speedy recovery']);
  });
  it('tells the story in five steps ending with recovery', () => {
    expect(STORY).toHaveLength(5);
    expect(STORY[4]).toMatch(/got well/);
  });
});
