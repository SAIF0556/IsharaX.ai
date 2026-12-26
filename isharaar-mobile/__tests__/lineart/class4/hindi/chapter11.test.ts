import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_11,
  CRAWLERS,
  DOWN_M,
  IDIOMS,
  LINES,
  MARKS,
  PRIZE_COINS,
  TREE_M,
  UP_M,
  VILLAGE_WORDS,
  daysToTop,
  mornings,
  standardOf,
} from '@/lineart/lessons/class4/hindi/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 4 hindi chapter 11 pictures', () => {
  it('quotes only single lines of the poem, never all eight', () => {
    expect(LINES.length).toBeLessThan(8);
    expect(LINES.map(l => l.who)).toEqual(['कुत्ता', 'भैंस', 'चिड़िया', 'साँप', 'धन्नू शाह']);
    LINES.forEach(l => expect(l.line.split(' ').length).toBeLessThanOrEqual(5));
  });

  it('turns the village forms into everyday Hindi', () => {
    expect(standardOf('खोदत')).toBe('खोदता');
    expect(standardOf('पीबत')).toBe('पीता');
    expect(standardOf('भागत')).toBe('भागता');
    expect(standardOf('देखत')).toBe('देखता');
    expect(VILLAGE_WORDS.map(standardOf)).toHaveLength(6);
  });

  it('solves the monkey puzzle of page 138: day 6', () => {
    expect(daysToTop(TREE_M, UP_M, DOWN_M)).toBe(6);
    expect(mornings(TREE_M, UP_M, DOWN_M)).toEqual([0, 1, 2, 3, 4, 5]);
    expect(daysToTop(5, 5, 4)).toBe(1);
  });

  it('keeps the other chapter facts', () => {
    expect(PRIZE_COINS).toBe(100);
    expect(IDIOMS).toHaveLength(4);
    expect(MARKS.map(m => m.mark)).toEqual(['?', '!', ',', '।']);
    expect(CRAWLERS).toContain('साँप');
  });
});
