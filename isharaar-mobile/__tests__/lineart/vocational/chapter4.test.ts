import { describeChapter } from '../_support/chapterChecks';
import { BLOCK_GROUPS, CHAPTER_4, STORYBOARD_PARTS, TEST_ORDER } from '@/lineart/lessons/vocational/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the chapter 4 pictures', () => {
  it('lists the eight Scratch block groups of the book', () => {
    expect(BLOCK_GROUPS).toHaveLength(8);
    expect(BLOCK_GROUPS.map(g => g.hi)).toEqual(['गति', 'रूप', 'ध्वनि', 'घटना', 'नियंत्रण', 'संवेदन', 'संचालक', 'चर']);
  });

  it('keeps the storyboard parts and the test order', () => {
    expect(STORYBOARD_PARTS[0]?.en).toBe('Story name');
    expect(TEST_ORDER[0]?.en).toBe('Share');
    expect(TEST_ORDER).toHaveLength(4);
  });

  it('has quick checks in at least a third of the lessons', () => {
    const withCheck = CHAPTER_4.lessons.filter(l => l.steps.some(s => s.check));
    expect(withCheck.length * 3).toBeGreaterThanOrEqual(CHAPTER_4.lessons.length);
  });
});
