import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { CHAPTER_4, EYE_CARE, GAME, O_ROWS, PEOPLE } from '@/lineart/lessons/class2/english/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 2 english chapter 4 pictures', () => {
  it('names Onshangla and Ava, her mother', () => {
    expect(PEOPLE).toEqual({ child: 'Onshangla', mother: 'Ava' });
  });

  it("keeps Ava's game in order: rose by smell, the bell, orange juice by taste", () => {
    expect(GAME.map(g => g.thing)).toEqual(['rose', 'bell', 'orange juice']);
    expect(GAME[0]?.how).toBe('smell');
    expect(GAME[2]?.how).toBe('taste');
  });

  it('marks four habits good for the eyes and three not good', () => {
    expect(EYE_CARE.filter(e => e.good)).toHaveLength(4);
    expect(EYE_CARE.filter(e => !e.good).map(e => e.text)).toEqual(['sit very close to the TV', 'stare at the sun', 'play long on the mobile']);
  });

  it('has a picture for every o word, the first row beginning with o and the last ending with ock', () => {
    O_ROWS.flat().forEach(word => {
      expect(hasPic(word)).toBe(true);
      expect(word).toContain('o');
    });
    O_ROWS[0]?.forEach(word => expect(word[0]).toBe('o'));
    O_ROWS[2]?.forEach(word => expect(word.endsWith('ock')).toBe(true));
  });
});
