import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_8,
  FEEDBACK_POINTS,
  FOLK_FORMS,
  INSPIRATIONS,
  NATURE_CHARACTERS,
  NATURE_THEMES,
  OLYMPIC_ART_MEDALS,
  OLYMPIC_ART_YEARS,
  OPEN_AIR_YEARS,
  PASU_DANCERS,
  PUPPY_STORY,
} from '@/lineart/lessons/class4/arts/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 4 arts chapter 8 pictures', () => {
  it('finds ideas in people, animals and nature', () => expect(INSPIRATIONS.map(i => i.en)).toEqual(['People', 'Animals', 'Nature']));
  it('held plays in the open air over 2600 years ago', () => expect(OPEN_AIR_YEARS).toBe(2600));
  it('offers four nature themes and four kinds of characters', () => {
    expect(NATURE_THEMES).toHaveLength(4);
    expect(NATURE_CHARACTERS).toHaveLength(4);
  });
  it('tells the puppy story in five beats and gives four feedback points', () => {
    expect(PUPPY_STORY).toHaveLength(5);
    expect(FEEDBACK_POINTS).toHaveLength(4);
  });
  it('places Pasu Nritya in Odisha, with two dancers in one costume', () => {
    expect(FOLK_FORMS[1].place.en).toBe('Odisha');
    expect(PASU_DANCERS).toBe(2);
  });
  it('had art in the Olympics from 1912 to 1948, with over 150 medals', () => {
    expect(OLYMPIC_ART_YEARS).toEqual([1912, 1948]);
    expect(OLYMPIC_ART_MEDALS).toBe(150);
  });
});
