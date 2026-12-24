import { describeChapter } from '../../_support/chapterChecks';
import { BIRDS, CALLS, CHAPTER_5, COLOUR_ANSWERS, FARM_ANIMALS, JAGGU, JUNGLE, LAST_WORDS, lastLetter, NEAR_HOME, NEW_WORDS } from '@/lineart/lessons/class1/english/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 1 english chapter 5 pictures', () => {
  it('gives the song animals their calls', () => {
    expect(Object.fromEntries(CALLS)).toMatchObject({ cow: 'moo-moo', hen: 'cluck-cluck' });
  });

  it('keeps the help box and the new words of the book', () => {
    expect(FARM_ANIMALS).toEqual(['cat', 'cow', 'goat', 'pig', 'hen', 'cock', 'sparrow']);
    expect(NEW_WORDS).toHaveLength(10);
  });

  it("follows Jaggu's story in order", () => {
    expect(JAGGU.map(([who]) => who)).toEqual(['dog', 'cats', 'cow', 'rat', 'monkeys', 'snakes']);
    expect(Object.fromEntries(BIRDS)).toMatchObject({ crow: 'black', pigeon: 'grey', sparrow: 'small' });
    expect(COLOUR_ANSWERS.map(([name]) => name)).toEqual(['parrot', 'crow', 'rat', 'peacock']);
  });

  it('keeps jungle animals apart from the animals near us', () => {
    expect(JUNGLE.filter(x => (NEAR_HOME as readonly string[]).includes(x))).toEqual([]);
  });

  it('finds the last letters of page 81', () => {
    expect(LAST_WORDS.map(lastLetter).join('')).toBe('tpmnl');
  });
});
