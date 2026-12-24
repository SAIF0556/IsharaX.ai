import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_8, COLOUR_NAMES, FIRST, hasAa, MIXES, mixOf, POSTER, RED_THINGS } from '@/lineart/lessons/class2/hindi/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 2 hindi chapter 8 pictures', () => {
  it('starts with the story’s three colours and its red things (page 27)', () => {
    expect(FIRST.map(f => f.name)).toEqual(['लाल', 'पीला', 'नीला']);
    expect(RED_THINGS).toContain('टमाटर');
  });

  it('mixes the colours as the story does (page 28)', () => {
    expect(mixOf(0, 1)).toBe('नारंगी');
    expect(mixOf(1, 2)).toBe('हरा');
    expect(mixOf(2, 0)).toBe('बैंगनी');
    expect(MIXES).toHaveLength(3);
  });

  it('sorts colour names by the ा sign (page 30)', () => {
    expect(COLOUR_NAMES.filter(hasAa)).toEqual(['लाल', 'पीला', 'नीला', 'हरा', 'नारंगी']);
    expect(COLOUR_NAMES.filter(w => !hasAa(w))).toEqual(['बैंगनी', 'सफ़ेद']);
  });

  it('keeps the poster’s eleven words (pages 32 and 33)', () => {
    expect(POSTER).toHaveLength(11);
  });
});
