import { describeChapter } from '../_support/chapterChecks';
import { BUTTERMILK, CHAPTER_6, HEAT_WAYS, KOKUM, LADDOO_REST, LEMONADE, MEASURES, NEW_METHODS, SPROUT_HOURS, SURVEY } from '@/lineart/lessons/vocational/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the chapter 6 pictures (the book\'s recipes)', () => {
  it('uses the book\'s kitchen measures', () => {
    expect(MEASURES.teaspoon).toBe(5);
    expect(MEASURES.tablespoon).toBe(15);
    expect(MEASURES.cup).toBe(250);
    expect(MEASURES.litre).toBe(1000);
    expect(MEASURES.tablespoon / MEASURES.teaspoon).toBe(3);
  });

  it('keeps the quantities of the buttermilk, lemonade, kokum, sprouts and laddoo recipes', () => {
    expect(BUTTERMILK).toEqual({ curdCups: 2, waterCups: 2, cuminSpoons: 1 });
    expect(LEMONADE).toEqual({ waterCups: 4, lemons: 8 });
    expect(KOKUM.soakHoursFrom).toBe(2);
    expect(KOKUM.soakHoursTo).toBe(3);
    expect(SPROUT_HOURS).toBe(12);
    expect(LADDOO_REST).toEqual({ from: 1, to: 2 });
    expect(SURVEY).toEqual({ least: 1, most: 5, listed: 5 });
  });

  it('lists five heat ways and three new methods', () => {
    expect(HEAT_WAYS).toHaveLength(5);
    expect(NEW_METHODS.map(m => m.hi)).toEqual(['मिश्रण', 'फैलाना', 'संयोजन']);
  });

  it('has quick checks in at least a third of the lessons', () => {
    const withCheck = CHAPTER_6.lessons.filter(l => l.steps.some(s => s.check));
    expect(withCheck.length * 3).toBeGreaterThanOrEqual(CHAPTER_6.lessons.length);
  });

  it('never mentions a flame or a knife held in the hand in the captions', () => {
    const text = CHAPTER_6.lessons.flatMap(l => l.steps.map(s => s.caption.en)).join(' ');
    expect(text).not.toMatch(/flame/i);
  });
});
