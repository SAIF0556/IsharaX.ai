import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class4/english/kit';
import { BODY_WORDS, CHAPTER_11, CROSSWORD, JOINERS, PACKED, STORY_MATCH } from '@/lineart/lessons/class4/english/ch11';

describeChapter(CHAPTER_11);

describe('class 4 english ch11 facts', () => {
  it('keeps the story facts', () => {
    expect(PACKED).toContain('apples');
    expect(STORY_MATCH.find(([k]) => k === 'the tallest mountain')?.[1]).toBe('Mount Everest');
  });
  it('writes crossword answers in capitals with no spaces', () => {
    for (const [, answer] of CROSSWORD) expect(answer).toMatch(/^[A-Z]+$/);
    expect(new Set(CROSSWORD.map(([, a]) => a)).size).toBe(CROSSWORD.length);
  });
  it('uses each joining word once in its own example', () => {
    for (const [word, , example] of JOINERS) expect(example.split(` ${word} `)).toHaveLength(2);
  });
  it('lists nine body-part words and draws the new glyphs', () => {
    expect(BODY_WORDS).toHaveLength(9);
    for (const name of ['yak', 'snowman', 'santoor']) expect(hasPic(name)).toBe(true);
  });
});
