import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_11, CLASSICAL, FOLK, GENRES, POPULAR, SAMPLES, SONGS, TRADITIONAL } from '@/lineart/lessons/class4/arts/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 4 arts chapter 11 pictures', () => {
  it('lists four genres in the book’s order (page 108)', () => {
    expect(GENRES.map(g => g.short.en)).toEqual(['Folk', 'Classical', 'Traditional', 'Popular']);
  });
  it('puts each of the four examples in a different genre (page 109)', () => {
    expect(SAMPLES.map(s => s.genre)).toEqual([CLASSICAL, POPULAR, TRADITIONAL, FOLK]);
  });
  it('keeps the National Song and the National Anthem apart (page 113)', () => {
    expect(SONGS.vande.kind.en).toBe('National Song');
    expect(SONGS.jana.kind.en).toBe('National Anthem');
  });
  it('names who made the patriotic songs (page 112)', () => {
    expect(SONGS.nanha.music.en).toBe('Naushad');
    expect(SONGS.aao.words.en).toBe('Kavi Pradeep');
  });
});
