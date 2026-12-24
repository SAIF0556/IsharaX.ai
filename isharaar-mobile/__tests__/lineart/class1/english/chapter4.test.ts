import { describeChapter } from '../../_support/chapterChecks';
import {
  ABC_WORDS,
  AT_LETTERS,
  CHAPTER_4,
  CIRCLE_ROWS,
  FIRST_ROWS,
  hasP,
  HOMES,
  MATCH_ROWS,
  matching,
  MOVES,
  P_WORDS,
  SAME_START,
  SAME_START_RIGHT,
  STORY_ORDER,
  TWO_PARTS,
} from '@/lineart/lessons/class1/english/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 1 english chapter 4 pictures', () => {
  it('tells the story in four steps, sleeping first and the caps back last', () => {
    expect(STORY_ORDER).toHaveLength(4);
    expect(STORY_ORDER[0]?.en).toMatch(/slept/);
    expect(STORY_ORDER[3]?.en).toMatch(/caps back/);
  });

  it('keeps one first letter in each row of page 57', () => {
    FIRST_ROWS.forEach(row => expect(new Set(row.map(x => x[0])).size).toBe(1));
    expect(CIRCLE_ROWS.map(([l, words]) => words.filter(x => x.startsWith(l)))).toEqual([
      ['car', 'can', 'cat', 'cow'],
      ['mat', 'man', 'mango', 'mug'],
    ]);
  });

  it('lists A to Z once each', () => {
    expect(ABC_WORDS.map(x => x[0]).join('')).toBe('abcdefghijklmnopqrstuvwxyz');
  });

  it('moves the butterflies up, down, in and out, in that order', () => {
    expect(MOVES).toEqual(['up', 'down', 'in', 'out']);
  });

  it('circles the words with p and the letters that match', () => {
    expect(P_WORDS.filter(hasP)).toEqual(['put', 'cap', 'top', 'pat', 'apple', 'pink', 'tap']);
    expect(MATCH_ROWS.map(matching)).toEqual(['F', 'b', 'o', 'W']);
  });

  it('pairs words with the same first letter, and splits words in two parts', () => {
    SAME_START.forEach(([a, b]) => expect(a[0]).toBe(b[0]));
    expect([...SAME_START_RIGHT].sort()).toEqual(SAME_START.map(([, b]) => b).sort());
    expect(TWO_PARTS.map(([a, b]) => a + b)).toEqual(['monkey', 'seller', 'basket', 'donkey']);
  });

  it('makes -at words and sends each animal home', () => {
    expect(AT_LETTERS.map(l => `${l}at`)).toEqual(['Bat', 'Cat', 'Mat', 'Fat', 'Rat', 'Hat']);
    expect(Object.fromEntries(HOMES)).toEqual({ rabbit: 'burrow', spider: 'web', ant: 'anthill', bee: 'hive', lion: 'den' });
  });
});
