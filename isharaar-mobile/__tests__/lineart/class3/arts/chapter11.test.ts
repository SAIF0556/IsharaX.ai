import { describeChapter } from '../../_support/chapterChecks';
import { BEAT_PATTERNS, BEATS_PER_ROUND, BOLS, CHAPTER_11, DANCE_LETTERS, DANCE_ROUNDS, HAND_SHAPES } from '@/lineart/lessons/class3/arts/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 3 arts chapter 11 pictures', () => {
  it('spells DANCE with the book’s five words', () => {
    expect(DANCE_LETTERS.map(l => l.letter).join('')).toBe('DANCE');
    expect(DANCE_LETTERS.map(l => l.word.en)).toEqual(['Do', 'Actions', 'Narrate', 'Compose', 'Enjoy']);
  });

  it('has the four beat patterns of Activity 2, each four beats long', () => {
    expect(BEAT_PATTERNS.map(p => p.join(' '))).toEqual(['L R L R', 'L L R R', 'L clap R clap', 'L R clap clap']);
    BEAT_PATTERNS.forEach(p => expect(p).toHaveLength(BEATS_PER_ROUND));
  });

  it('puts one bol on each of the four beats', () => {
    expect(BOLS).toHaveLength(3);
    BOLS.forEach(b => expect(b).toHaveLength(BEATS_PER_ROUND));
    expect(BOLS[0].map(b => b.en).join(' ')).toBe('na dhin dhin na');
  });

  it('shows the six hand shapes of Activity 5 and two rounds of four beats', () => {
    expect(HAND_SHAPES).toEqual(['flower', 'snake', 'bird', 'fish', 'parrot', 'deer']);
    expect(DANCE_ROUNDS * BEATS_PER_ROUND).toBe(8);
  });
});
