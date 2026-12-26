import { describeChapter } from '../../_support/chapterChecks';
import {
  ANIMALS_UP,
  BIRDS_UP,
  CHAPTER_1,
  CLOTHS_UP,
  D_ROW,
  FIND_D,
  FRUITS_UP,
  NUMBERS_UP,
  OPPOSITES,
  PAIRS_OF,
  SPELLINGS,
  STORY_PREPOSITIONS,
} from '@/lineart/lessons/class5/english/ch1';
import { hasPic } from '@/lineart/gen/class5/english/kit';

describeChapter(CHAPTER_1);

describe('the facts behind the class 5 english chapter 1 pictures', () => {
  it('puts the book’s groups in ascending order', () => {
    expect(FRUITS_UP).toEqual(['cherry', 'strawberry', 'apple', 'watermelon']);
    expect(ANIMALS_UP).toEqual(['squirrel', 'rabbit', 'ox', 'elephant']);
    expect(BIRDS_UP).toEqual(['sparrow', 'crow', 'hen', 'eagle']);
    expect(NUMBERS_UP).toEqual(['Fourteen', 'Twenty-nine', 'Forty-seven', 'Ninety-one']);
    expect(CLOTHS_UP).toEqual(['handkerchief', 'towel', 'bedsheet']);
  });

  it('can draw every word it pictures', () => {
    [...FRUITS_UP, ...ANIMALS_UP, ...PAIRS_OF].forEach(word => expect(hasPic(word)).toBe(true));
  });

  it('keeps the book’s answers: spellings, the seven box words, the crossword opposites', () => {
    SPELLINGS.forEach(([right, a, b]) => expect(new Set([right, a, b]).size).toBe(3));
    expect(SPELLINGS.map(([right]) => right)).toContain('receive');
    expect([...STORY_PREPOSITIONS].sort()).toEqual(['above', 'after', 'among', 'around', 'before', 'in', 'on']);
    expect(OPPOSITES.map(([, answer]) => answer)).toEqual(['near', 'clean', 'outside', 'dark', 'yes', 'big', 'happy', 'fast', 'cold', 'sold']);
  });

  it('hides exactly one d in the letter grid', () => {
    expect(FIND_D.join('').split('d').length - 1).toBe(1);
    expect(D_ROW).toBe(4);
  });
});
