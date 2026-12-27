import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_14, PATTAMMAL, PURNA_DAS, RESPONSES, SONGS, STORY } from '@/lineart/lessons/class5/arts/ch14';

describeChapter(CHAPTER_14);

describe('the facts behind the class 5 arts chapter 14 pictures', () => {
  it('lists ways to respond and the story in order', () => {
    expect(RESPONSES.length).toBeGreaterThanOrEqual(4);
    expect(STORY[0]?.music).toBe('bouncy');
    expect(STORY[2]?.music).toBe('sudden');
  });

  it('keeps the songs’ languages and poet', () => {
    expect(SONGS.aakash.language.en).toBe('Gujarati');
    expect(SONGS.kodagana.language.en).toBe('Kannada');
    expect(SONGS.kodagana.by.en).toBe('Shishunala Sharifa');
  });

  it('keeps the musicians’ dates and numbers', () => {
    expect(PATTAMMAL.born).toBe(1919);
    expect(PATTAMMAL.radioDate.en).toBe('15 August 1947');
    expect(PURNA_DAS.born).toBe(1933);
    expect(PURNA_DAS.generation).toBe(8);
    expect(PURNA_DAS.countries).toBe(168);
  });
});
