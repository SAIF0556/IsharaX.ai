import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_15, FACTS } from '@/lineart/lessons/arts/ch15';

describeChapter(CHAPTER_15);

describe('the facts behind the chapter 15 pictures', () => {
  it('matches the book', () => {
    expect(FACTS.garbaState).toBe('Gujarat');
    expect(FACTS.garbaFestival).toBe('Navratri');
    expect(FACTS.tableStates).toEqual(['Kerala', 'Odisha', 'Kashmir']);
    expect(FACTS.tableColumns).toBe(5);
  });
});
