import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_12, FRIENDS, NATURE_SONGS, STORY, TURTLE_I } from '@/lineart/lessons/class4/arts/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 4 arts chapter 12 pictures', () => {
  it('has four friends, and only the turtle is caught (page 117)', () => {
    expect(FRIENDS.map(f => f.name.en)).toEqual(['Deer', 'Crow', 'Turtle', 'Rat']);
    expect(FRIENDS[TURTLE_I]?.hid.en).toBe('Was caught in a sack');
  });
  it('tells the story from the hunter coming to the rat biting the sack (page 117)', () => {
    expect(STORY[0]?.en).toBe('A hunter comes');
    expect(STORY[STORY.length - 1]?.en).toBe('The rat bites the sack');
  });
  it('places the nature songs in Uttarakhand and Mizoram (pages 123 and 124)', () => {
    expect(NATURE_SONGS.kumauni.from.en).toBe('Uttarakhand');
    expect(NATURE_SONGS.mizo.from.en).toBe('Mizoram');
  });
});
