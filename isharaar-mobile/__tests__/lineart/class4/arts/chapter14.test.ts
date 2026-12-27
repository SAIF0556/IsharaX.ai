import { describeChapter } from '../../_support/chapterChecks';
import { ANIMAL_DANCES, BEATS_EACH, CHAPTER_14, FOUR_BEATS, HASTAS, NAVRATRI, PLANTING, THREE_BEATS } from '@/lineart/lessons/class4/arts/ch14';

describeChapter(CHAPTER_14);

describe('the facts behind the class 4 arts chapter 14 pictures', () => {
  it('names the three Navratri dances and their states (page 140)', () => {
    expect(NAVRATRI.map(n => `${n.name.en}/${n.state.en}`)).toEqual(['Garba/Gujarat', 'Dhunuchi/West Bengal', 'Kolata/Karnataka']);
  });
  it('keeps four-beat and three-beat phrases the right length (page 142)', () => {
    FOUR_BEATS.forEach(p => expect(p).toHaveLength(4));
    THREE_BEATS.forEach(p => expect(p).toHaveLength(3));
  });
  it('plants a tree in four actions of four beats (page 143)', () => {
    expect(BEATS_EACH).toBe(4);
    expect(PLANTING.map(p => p.syllable)).toEqual(['ta', 'dhi', 'ta', 'dhi']);
  });
  it('names the animal dances and hastas from the book (pages 146-147)', () => {
    expect(ANIMAL_DANCES.map(a => `${a.name.en}/${a.animal.en}`)).toEqual(['Pulikkali/Tiger', 'Mayilattam/Peacock', 'Purulia Chhau/Lion']);
    expect(HASTAS.find(h => h.name.en === 'Vyaghra')?.animal.en).toBe('Tiger');
    expect(HASTAS.find(h => h.name.en === 'Mayura')?.animal.en).toBe('Peacock');
  });
});
