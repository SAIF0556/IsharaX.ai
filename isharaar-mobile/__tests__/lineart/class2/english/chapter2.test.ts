import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { AND_SENTENCES, BALL_MADE_OF, CHAPTER_2, CHILDREN, E_ROWS, OPPOSITES, STORY_ORDER } from '@/lineart/lessons/class2/english/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 2 english chapter 2 pictures', () => {
  it('names the children of the story and what the ball was made of', () => {
    expect(CHILDREN).toEqual(['Jeet', 'Babli', 'Mohit']);
    expect(BALL_MADE_OF).toEqual(['rags', 'paper', 'wool']);
  });

  it("orders the book's five sentences: throw, hit, garden, lost", () => {
    expect(STORY_ORDER).toHaveLength(5);
    expect(STORY_ORDER.indexOf('Jeet threw the ball.')).toBeLessThan(STORY_ORDER.indexOf('Babli hit the ball.'));
    expect(STORY_ORDER[4]).toBe('They lost the ball.');
  });

  it('has a picture for every word of page 14, each with an e', () => {
    E_ROWS.flat().forEach(word => {
      expect(hasPic(word)).toBe(true);
      expect(word).toContain('e');
    });
    E_ROWS[0]?.forEach(word => expect(word[0]).toBe('e'));
  });

  it("pairs the book's six opposites, up and down first", () => {
    expect(OPPOSITES.map(([a]) => a)).toEqual(['up', 'in', 'open', 'fat', 'hot', 'small']);
    expect(OPPOSITES[0]).toEqual(['up', 'down']);
  });

  it('joins each pair of sentences with and', () => {
    AND_SENTENCES.forEach(s => {
      expect(s.joined).toContain(' and ');
      s.pics.forEach(p => expect(hasPic(p)).toBe(true));
    });
  });
});
