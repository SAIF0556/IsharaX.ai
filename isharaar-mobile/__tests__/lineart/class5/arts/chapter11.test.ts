import { describeChapter } from '../../_support/chapterChecks';
import { CHAMBA_TOWNS, CHAPTER_11, CHART, FAST_BEATS, MUSIC_WORD_ORDER, MUSIC_WORDS, SLOW_BEATS, SONGS } from '@/lineart/lessons/class5/arts/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 5 arts chapter 11 pictures', () => {
  it('follows the book’s example chart', () => {
    expect(CHART.map(c => [c.time.en, c.place.en, c.event.en, c.kind.en, c.feel.en])).toEqual([
      ['7 am', 'Bed', 'Alarm', 'Sound', 'Grumpy'],
      ['7:15 am', 'Home', 'Radio prayers', 'Music', 'Calm'],
    ]);
  });

  it('lists the seven words for describing music, in book order', () => {
    expect(MUSIC_WORD_ORDER.map(w => MUSIC_WORDS[w].name.en)).toEqual(['Pitch', 'Melody', 'Rhythm', 'Tempo', 'Harmony', 'Timbre', 'Dynamics']);
    expect(FAST_BEATS).toBe(SLOW_BEATS * 2);
  });

  it('names the songs, their languages and the hill towns', () => {
    expect(SONGS.flag.language.en).toBe('Malayalam');
    expect(SONGS.flag.by.en).toBe('Vallathol Narayana Menon');
    expect(SONGS.chamba.language.en).toBe('Himachali');
    expect(CHAMBA_TOWNS.map(t => t.en)).toEqual(['Shimla', 'Kasauli', 'Chamba']);
  });
});
