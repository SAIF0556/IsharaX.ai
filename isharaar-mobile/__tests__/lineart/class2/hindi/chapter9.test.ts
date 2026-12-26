import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_9, colourOf, COLOURS, ODD_SETS, OWN } from '@/lineart/lessons/class2/hindi/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 2 hindi chapter 9 pictures', () => {
  it('keeps the poem’s four colours in order (page 34)', () => {
    expect(COLOURS.map(c => c.name)).toEqual(['नीला', 'पीला', 'लाल', 'हरा']);
    expect(colourOf('पका आम')).toBe('पीला');
    expect(colourOf('नाक पर फुंसी')).toBe('लाल');
  });

  it('uses own examples that the poem does not name', () => {
    [...OWN.नीला, ...OWN.पीला].forEach(w => expect(colourOf(w)).toBe(''));
  });

  it('marks the book’s odd ones out (page 35)', () => {
    expect(ODD_SETS.map(s => s.words[s.odd])).toEqual(['मछली', 'पेड़', 'घर', 'रास्ता', 'लड्डू']);
  });
});
