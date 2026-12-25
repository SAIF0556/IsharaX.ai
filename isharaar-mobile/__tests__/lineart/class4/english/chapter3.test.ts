import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_3, LOOK_ORDER, NEW_WORDS, NOUNS, RECIPE, RULES } from '@/lineart/lessons/class4/english/ch3';

describeChapter(CHAPTER_3);

describe('class 4 english ch3 facts', () => {
  it('looks right, left, then right again before crossing', () => {
    expect(LOOK_ORDER).toEqual(['right', 'left', 'right']);
  });
  it('keeps the six rules in the book order', () => {
    expect(RULES).toHaveLength(6);
    expect(RULES[0]).toBe('zebra crossing');
    expect(RULES[5]).toBe('be alert');
  });
  it('lists the four new words', () => {
    expect(NEW_WORDS).toEqual(['pedestrian', 'footpath', 'reflective', 'distract']);
  });
  it('marks countable and uncountable nouns', () => {
    const uncountable = NOUNS.filter(([, c]) => !c).map(([w]) => w);
    expect(uncountable).toEqual(['curd', 'mashed potatoes', 'lemonade', 'flour', 'tomato ketchup', 'coffee']);
    expect(RECIPE.filter(([, c]) => !c).map(([w]) => w)).toEqual(['milk', 'sugar', 'honey']);
  });
});
