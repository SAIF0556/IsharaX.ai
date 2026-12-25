import { describeChapter } from '../../_support/chapterChecks';
import { hasLetter } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { CHAIN, CHAPTER_17, CROAK, KIDS, LETTERS } from '@/lineart/lessons/class2/hindi/ch17';

describeChapter(CHAPTER_17);

describe('the facts behind the class 2 hindi chapter 17 pictures', () => {
  it('keeps the story’s chain in order', () => {
    // Pages 70-71: cow needs grass, grass needs water, river needs rain, clouds wait for the frogs.
    expect(CHAIN.map(c => c.who)).toEqual(['गाय', 'घास', 'नदी', 'बादल']);
    expect(CHAIN.map(c => c.needs)).toEqual(['घास', 'पानी', 'बरसात', 'मेंढक']);
    // The cow needs grass, so the grass is asked next.
    expect(CHAIN[1]?.who).toBe(CHAIN[0]?.needs);
    expect(CROAK).toBe('टर्र-टर्र');
    expect(KIDS).toEqual({ boy: 'सोमारू', girl: 'कमली' });
  });

  it('pairs each word-game letter with a word written with it', () => {
    // Page 73: मेंढक, डमरू, घड़ी, बादाम.
    LETTERS.forEach(l => expect(hasLetter(l.word, l.letter)).toBe(true));
    // ड़ is not a plain ड, and ड is not ड़.
    expect(hasLetter('घड़ी', 'ड')).toBe(false);
    expect(hasLetter('डमरू', 'ड़')).toBe(false);
  });
});
