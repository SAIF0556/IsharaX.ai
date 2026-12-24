import { describeChapter } from '../../_support/chapterChecks';
import { ARE_THESE, CHAPTER_6, COLOUR_NAMES, FOR_ON, FRUITS, GREEN, MANGOES, MANY, PICTURE_SENTENCES, RED, SHARERS, STALL, VEGETABLES } from '@/lineart/lessons/class1/english/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 1 english chapter 6 pictures', () => {
  it('keeps fruits and vegetables apart, and names the red and green ones', () => {
    expect(FRUITS.filter(x => (VEGETABLES as readonly string[]).includes(x))).toEqual([]);
    expect(FRUITS).toHaveLength(5);
    [...RED, ...GREEN].forEach(x => expect([...FRUITS, ...VEGETABLES]).toContain(x));
  });

  it('shares the five mangoes one each, in the song order', () => {
    expect(SHARERS).toHaveLength(MANGOES);
    expect(SHARERS[0]).toBe('traveller');
    expect(SHARERS[SHARERS.length - 1]).toBe('you and me');
  });

  it('puts for and on in their lines', () => {
    FOR_ON.forEach(([line, word]) => expect(line.split(' ')).toContain(word));
  });

  it("places the fruits on the stall as Mini's father says", () => {
    expect(Object.fromEntries(STALL)).toMatchObject({ pineapples: 'behind the apples', oranges: 'on the right of the apples', watermelon: 'on the left of the apples' });
  });

  it('makes plurals with s or es', () => {
    MANY.forEach(([one, more]) => expect([`${one}s`, `${one}es`]).toContain(more));
    expect(MANY.filter(([one, more]) => more === `${one}es`).map(([one]) => one)).toEqual(['tomato', 'potato', 'mango']);
  });

  it('keeps the colour of each name and the yes or no answers', () => {
    expect(Object.fromEntries(COLOUR_NAMES.map(([c, n]) => [n, c]))).toMatchObject({ brinjal: 'purple', radish: 'white', guava: 'green', potato: 'brown' });
    ARE_THESE.forEach(([asked, shown, yes]) => expect(asked === shown).toBe(yes));
    expect(PICTURE_SENTENCES).toHaveLength(3);
  });
});
