import { describeChapter } from '../../_support/chapterChecks';
import { ADD_ES, ADD_S, BUYERS, CHAPTER_5, plural, SOLD, TOP_COLOURS } from '@/lineart/lessons/class3/english/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 3 english chapter 5 pictures', () => {
  it('makes the plurals of the book', () => {
    expect(ADD_S.map(plural)).toEqual(['cats', 'cups', 'dolls', 'shops', 'trains']);
    expect(ADD_ES.map(plural)).toEqual(['boxes', 'classes', 'buses', 'pouches', 'brushes', 'mangoes']);
    expect(plural('toy')).toBe('toys');
  });

  it('keeps who bought what', () => {
    expect(BUYERS[0]?.bought).toBeNull();
    expect(SOLD).toEqual(['Snakes and Ladders', 'toy train', 'marbles', 'aeroplane', 'elephant', 'spinning top', 'dancing dolls']);
  });

  it('names the four colours of the top', () => {
    expect(TOP_COLOURS).toEqual(['red', 'green', 'yellow', 'brown']);
  });
});
