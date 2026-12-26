import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { AMOUNTS, CHAPTER_12, GRAINY, LIQUIDS, LITTLE_MAKES, NOT_GRAINY, NOT_LIQUIDS } from '@/lineart/lessons/class2/english/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 2 english chapter 12 pictures', () => {
  it('keeps the poem\'s four little things', () => {
    expect(LITTLE_MAKES.map(([little]) => little)).toEqual(['drops of water', 'grains of sand', 'words of love', 'acts of kindness']);
  });

  it('splits page 88\'s nine words into liquids and not liquids, with a picture for each', () => {
    expect([...LIQUIDS, ...NOT_LIQUIDS].sort()).toEqual(['bread', 'carrot', 'cotton', 'juice', 'milk', 'oil', 'rice', 'salt', 'water']);
    [...LIQUIDS, ...NOT_LIQUIDS].forEach(word => expect(hasPic(word)).toBe(true));
  });

  it('matches the amount words to their things as the book does', () => {
    expect(Object.fromEntries(AMOUNTS)).toEqual({ cup: 'milk', slice: 'bread', tube: 'toothpaste', box: 'pencils', bag: 'clothes' });
  });

  it('keeps grainy and not grainy apart, with a picture for each', () => {
    GRAINY.forEach(word => expect((NOT_GRAINY as readonly string[]).includes(word)).toBe(false));
    [...GRAINY, ...NOT_GRAINY].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
