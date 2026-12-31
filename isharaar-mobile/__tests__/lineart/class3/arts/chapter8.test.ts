import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_8, ODIA_CYCLE, SONGS, SYLLABLES } from '@/lineart/lessons/class3/arts/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 3 arts chapter 8 pictures', () => {
  it('has songs in Odia, Kashmiri, Konkani and Tamil (pages 59-63)', () => expect(SONGS.map(s => s.language.en)).toEqual(['Odia', 'Kashmiri', 'Konkani', 'Tamil']));
  it('keeps the Odia song in a four-beat cycle (page 59)', () => expect(ODIA_CYCLE).toBe(4));
  it('gives four syllables to each count, in both scripts', () =>
    Object.values(SYLLABLES).forEach(s => {
      expect(s.en).toHaveLength(4);
      expect(s.hi).toHaveLength(4);
    }));
});
