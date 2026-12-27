import { describeChapter } from '../../_support/chapterChecks';
import { ANTHEM, CHAPTER_6, DRUMS, SOUND_MAKERS, STAND_STEPS } from '@/lineart/lessons/class3/arts/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 3 arts chapter 6 pictures', () => {
  it('names the composer and the language (page 43)', () => {
    expect(ANTHEM.composer.en).toBe('Rabindranath Tagore');
    expect(ANTHEM.language.en).toBe('Bangla');
  });
  it('lasts a little under a minute', () => expect(ANTHEM.seconds).toBe(52));
  it('starts by standing up and ends by waiting', () => {
    expect(STAND_STEPS[0].en).toBe('Stand up');
    expect(STAND_STEPS[3].en).toBe('Wait until it ends');
  });
  it('names the four instruments of page 44', () => expect(DRUMS.map(x => x.name.en)).toEqual(['Damru', 'Pakhavaj', 'Dhol', 'Manjeera']));
  it('lists six things that make sounds', () => expect(SOUND_MAKERS).toHaveLength(6));
  it('never shows the words of the anthem', () => {
    const text = JSON.stringify(CHAPTER_6).toLowerCase();
    ['jana', 'gana', 'adhinayaka', 'vidhata', 'jaya he'].forEach(w => expect(text).not.toContain(w));
  });
});
