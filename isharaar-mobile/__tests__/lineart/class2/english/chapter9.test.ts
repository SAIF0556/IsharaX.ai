import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { ASKED, BL_WORDS, CHAPTER_9, PL_WORDS, SENDS, SOUND_WORDS } from '@/lineart/lessons/class2/english/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 2 english chapter 9 pictures', () => {
  it('asks the ant, the tree, the cow, the grass and a leaf, in that order', () => {
    expect(ASKED).toEqual(['ant', 'tree', 'cow', 'grass', 'leaf']);
    ASKED.forEach(a => expect(hasPic(a)).toBe(true));
  });

  it('sends the fly on to the next one each time', () => {
    ASKED.slice(0, -1).forEach((who, i) => {
      const next = ASKED[i + 1] ?? '';
      expect(SENDS[who]).toContain(next === 'leaf' ? 'leaves' : next);
    });
  });

  it('pairs each animal with its sound word, with a picture for each', () => {
    expect(Object.fromEntries(SOUND_WORDS)).toEqual({ crow: 'caw', sparrow: 'chirp', lion: 'roar', cat: 'meow', bee: 'buzz', duck: 'quack' });
    SOUND_WORDS.forEach(([a]) => expect(hasPic(a)).toBe(true));
  });

  it('keeps bl and pl words apart', () => {
    BL_WORDS.forEach(word => expect(word.startsWith('bl')).toBe(true));
    PL_WORDS.forEach(word => {
      expect(word.startsWith('pl')).toBe(true);
      expect(hasPic(word)).toBe(true);
    });
  });
});
