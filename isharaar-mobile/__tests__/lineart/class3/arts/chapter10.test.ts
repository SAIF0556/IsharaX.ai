import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_10, LANGUAGES, ONE_LAND, REFUGE_ROUNDS, REFUGES, SONGS, STRENGTH_WISHES } from '@/lineart/lessons/class3/arts/ch10';

describeChapter(CHAPTER_10);

/** Words from the song lyrics on pages 71 to 78 that must never appear in our text (we give meanings only). */
const LYRIC_WORDS = ['khushiyaan', 'yan navam', 'dashing through', 'one-horse open', 'nafrat', 'gale lagaye', 'sabhi jan ek', 'bela gulab juhi', 'doosron ki jai', 'jhoot se'];

describe('the facts behind the class 3 arts chapter 10 pictures', () => {
  it('names the festival songs of Activities 1 to 5 in book order', () =>
    expect(SONGS.map(s => s.occasion.en)).toEqual(['Diwali', 'New Year', 'Christmas', 'Eid', 'Prayer to Buddha']));
  it('puts the New Year song in Sanskrit (page 72)', () => expect(LANGUAGES.newYear.en).toBe('Sanskrit'));
  it('has three refuges said twice (page 75)', () => {
    expect(REFUGES).toHaveLength(3);
    expect(REFUGE_ROUNDS).toBe(2);
  });
  it('sets the patriotic song in an 8-beat keherva with five flowers and five rivers (page 76)', () => {
    expect(ONE_LAND.taala.bols).toHaveLength(8);
    expect(ONE_LAND.flowers).toHaveLength(5);
    expect(ONE_LAND.rivers).toHaveLength(5);
  });
  it('lists what the strength prayer asks for (page 78)', () => expect(STRENGTH_WISHES.length).toBeGreaterThanOrEqual(5));
  it('never reproduces the lyrics', () => {
    const text = JSON.stringify(CHAPTER_10).toLowerCase();
    LYRIC_WORDS.forEach(w => expect(text).not.toContain(w));
  });
});
