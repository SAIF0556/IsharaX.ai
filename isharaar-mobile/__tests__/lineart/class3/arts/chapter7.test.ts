import { describeChapter } from '../../_support/chapterChecks';
import { BODY_NUMBERS, CHAPTER_7, NOTE_ANIMALS, NOTES, TAALAS, TERMS } from '@/lineart/lessons/class3/arts/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 3 arts chapter 7 pictures', () => {
  it('numbers clap, snap, stomp and mouth sound 1 to 4 (page 46)', () => expect(BODY_NUMBERS.map(b => b.kind)).toEqual(['clap', 'snap', 'stomp', 'mouth']));
  it('gives keherva and aadi tala 8 beats and dadra 6 (pages 48, 56)', () => {
    expect(TAALAS.keherva.bols).toHaveLength(8);
    expect(TAALAS.aadi.bols).toHaveLength(8);
    expect(TAALAS.dadra.bols).toHaveLength(6);
  });
  it('has one Devanagari bol for each Roman bol', () => Object.values(TAALAS).forEach(t => expect(t.hi).toHaveLength(t.bols.length)));
  it('has seven notes, each with its Naradiya Shiksha animal (page 52)', () => {
    expect(NOTES).toHaveLength(7);
    expect(NOTE_ANIMALS.map(n => n.note)).toEqual([...NOTES]);
    expect(NOTE_ANIMALS[0].animal.en).toBe('Peacock');
    expect(NOTE_ANIMALS[6].animal.en).toBe('Elephant');
  });
  it('defines taala, laya, sam and aavartan (page 57)', () => expect(TERMS.map(t => t.word.en)).toEqual(['Taala', 'Laya', 'Sam', 'Aavartan']));
});
