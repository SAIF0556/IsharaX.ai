import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_5, E_TO_A, FROG_TOAD, LIFE_CYCLE, SEQUENCE, WORD_ORDER } from '@/lineart/lessons/class5/english/ch5';
import { hasPic } from '@/lineart/gen/class5/english/kit';

describeChapter(CHAPTER_5);

const sorted = (words: readonly string[]) => [...words].sort().join(' ');

describe('the facts behind the class 5 english chapter 5 pictures', () => {
  it('orders the frog’s life from eggs to frog', () => {
    expect(LIFE_CYCLE).toEqual(['eggs', 'tadpole', 'froglet', 'frog']);
  });

  it('changes only e to a in each pair', () => {
    expect(E_TO_A).toHaveLength(5);
    E_TO_A.forEach(([e, a]) => expect(e.replace('e', 'a')).toBe(a));
  });

  it('builds each sentence from exactly its mixed words', () => {
    WORD_ORDER.forEach(([mixed, sentence]) => expect(sorted(sentence.split(' '))).toBe(sorted(mixed)));
  });

  it('keeps the five sequence words and the frog and toad facts', () => {
    expect(SEQUENCE).toEqual(['First', 'Then', 'Next', 'After that', 'Lastly']);
    expect(FROG_TOAD.toad.skin).toContain('dry');
    expect(FROG_TOAD.frog.skin).toContain('moist');
  });

  it('can draw the chapter’s pictures', () => {
    ['frog', 'fish', 'snake', 'dolphin', 'octopus', 'starfish', 'jellyfish', 'puffer', 'seahorse', 'letter'].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
