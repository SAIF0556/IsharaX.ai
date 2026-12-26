import { describeChapter } from '../../_support/chapterChecks';
import { BEATBOX, CHAPTER_10, CUP_BEATS, CUP_PATTERN, GROUP_SIZES, SONG_PARTS, SONGS } from '@/lineart/lessons/class5/arts/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 5 arts chapter 10 pictures', () => {
  it('names the two songs with their languages', () => {
    expect(SONGS.prayer.language.en).toBe('Hindi');
    expect(SONGS.sea.name.en).toBe('Mi Dolkara');
    expect(SONGS.sea.language.en).toBe('Marathi');
  });

  it('counts solo, duet and trio as 1, 2 and 3 people', () => {
    expect(GROUP_SIZES.map(g => [g.name.en, g.n])).toEqual([
      ['Solo', 1],
      ['Duet', 2],
      ['Trio', 3],
    ]);
    expect(SONG_PARTS).toBeGreaterThanOrEqual(3);
    expect(SONG_PARTS).toBeLessThanOrEqual(4);
  });

  it('keeps the cup pattern to eight beats and the beatbox pattern to B T C T', () => {
    expect(CUP_PATTERN).toHaveLength(CUP_BEATS);
    expect(CUP_BEATS).toBe(8);
    expect(BEATBOX.join(' ')).toBe('B T C T');
  });
});
