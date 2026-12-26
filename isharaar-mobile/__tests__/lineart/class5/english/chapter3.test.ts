import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_3, FRIEND_WORDS, JUMBLES, MIXES, S_OPPOSITES, SPICES, VIBGYOR, WORD_FAMILIES } from '@/lineart/lessons/class5/english/ch3';
import { hasPic } from '@/lineart/gen/class5/english/kit';

describeChapter(CHAPTER_3);

const sorted = (s: string) => Array.from(s).sort().join('');

describe('the facts behind the class 5 english chapter 3 pictures', () => {
  it('spells VIBGYOR with seven colours in order', () => {
    expect(VIBGYOR.map(([l]) => l).join('')).toBe('VIBGYOR');
    VIBGYOR.forEach(([letter, colour]) => expect(colour[0]?.toUpperCase()).toBe(letter));
  });

  it('makes every jumbled word from exactly its own letters', () => {
    expect(JUMBLES).toHaveLength(9);
    JUMBLES.forEach(([mixed, word]) => expect(sorted(mixed)).toBe(sorted(word)));
  });

  it('starts every opposite with s and keeps the book’s eleven pairs', () => {
    expect(S_OPPOSITES).toHaveLength(11);
    S_OPPOSITES.forEach(([, opposite]) => expect(opposite.startsWith('s')).toBe(true));
  });

  it('keeps each word family on one ending', () => {
    WORD_FAMILIES.forEach(([ending, words]) => words.forEach(word => expect(word.endsWith(ending)).toBe(true)));
  });

  it('has the book’s friend words, colour mixes and kitchen colours', () => {
    expect(FRIEND_WORDS.map(([a, b]) => a + b)).toContain('earthworm');
    expect(FRIEND_WORDS).toHaveLength(10);
    expect(MIXES.map(([, r]) => r)).toEqual(['purple', 'green', 'orange', 'pink', 'maroon', 'brown']);
    expect(Object.fromEntries(SPICES)).toMatchObject({ garlic: 'white', 'dry chilli': 'red' });
  });

  it('can draw the chapter’s pictures', () => {
    ['ship', 'teacup', 'watch', 'worm', 'toothbrush', 'chilli', 'garlic', 'bow', 'paintTin', 'earrings', 'chair'].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
