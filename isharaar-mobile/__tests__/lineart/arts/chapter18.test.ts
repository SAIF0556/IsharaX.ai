import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_18, FACTS } from '@/lineart/lessons/arts/ch18';

describeChapter(CHAPTER_18);

describe('the facts behind the chapter 18 pictures', () => {
  it('matches the book', () => {
    expect(FACTS.parsiFirst).toBe(1853);
    expect(FACTS.gadag).toBe(1874);
    expect(FACTS.surabhi).toBe(1885);
    expect(FACTS.surabhiYears).toBe(138);
    expect(FACTS.declineReasons).toBe(4);
  });
});
