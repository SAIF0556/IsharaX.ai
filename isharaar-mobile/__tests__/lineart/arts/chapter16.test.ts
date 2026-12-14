import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_16, FACTS, RASAS } from '@/lineart/lessons/arts/ch16';

describeChapter(CHAPTER_16);

describe('the facts behind the chapter 16 pictures', () => {
  it('matches the book', () => {
    expect(RASAS).toHaveLength(FACTS.rasas);
    expect(FACTS.rasas).toBe(9);
    expect(FACTS.natyashastraChapters).toBe(36);
    expect(FACTS.natyashastraVerses).toBe(6000);
    expect(new Set(RASAS.map(r => r.face)).size).toBe(9);
  });
});
