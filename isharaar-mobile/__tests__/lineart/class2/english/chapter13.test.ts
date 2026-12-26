import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { CHAPTER_13, FESTIVALS, FRUIT_TREES, JUMBLED, KIDS } from '@/lineart/lessons/class2/english/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 2 english chapter 13 pictures', () => {
  it('keeps the twelve children with the states and languages the book gives', () => {
    expect(KIDS).toHaveLength(12);
    const lang = Object.fromEntries(KIDS.filter(k => k.language).map(k => [k.state, k.language]));
    expect(lang).toEqual({
      'Tamil Nadu': 'Tamil',
      Gujarat: 'Gujarati',
      Bengal: 'Bengali',
      Maharashtra: 'Marathi',
      Punjab: 'Punjabi',
      Manipur: 'Manipuri',
      Karnataka: 'Kannada',
      'Andhra Pradesh': 'Telugu',
      Odisha: 'Odia',
      Kerala: 'Malayalam',
    });
    KIDS.forEach(k => expect(hasPic(k.thing)).toBe(true));
  });

  it('unjumbles each set of letters into its language', () => {
    JUMBLED.forEach(([mixed, word]) => expect([...mixed].sort().join('')).toBe([...word].sort().join('')));
  });

  it('puts each fruit on its own tree', () => {
    FRUIT_TREES.forEach(([fruit, tree]) => expect(tree.startsWith(fruit === 'grapes' ? 'grape' : fruit)).toBe(true));
  });

  it('keeps the four festivals of pages 106 and 107', () => {
    expect(FESTIVALS.map(([name]) => name)).toEqual(['Phool Dei', 'Sharad Poornima', 'Aadi Perukku', 'Pang Lhabsol']);
  });
});
