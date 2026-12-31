import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_1, GALLERY, HIDE_STEPS, PANCHA, STORY_EVENTS, YEARS_AGO } from '@/lineart/lessons/class4/arts/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 4 arts chapter 1 pictures', () => {
  it('Pancha means five and the stories are in five groups (page 1)', () => expect(PANCHA).toBe(5));
  it('the Panchatantra is more than 2000 years old (page 1)', () => expect(YEARS_AGO).toBe(2000));
  it('retells the story in six events', () => expect(STORY_EVENTS).toHaveLength(6));
  it('places the instruments in the printed gallery answers (page 10)', () =>
    expect(GALLERY.map(g => [g.name.en, g.picture])).toEqual([
      ['Tanpura', 4],
      ['Dhak', 6],
      ['Ghatam', 5],
      ['Singa', 1],
    ]));
  it('plays visual hide-and-seek in six steps (pages 13 and 14)', () => expect(HIDE_STEPS).toHaveLength(6));
});
