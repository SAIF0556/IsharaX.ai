import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_14, PEACOCK_BEATS, PEACOCK_MOVES, PERFORM, SEASON_MOVES } from '@/lineart/lessons/class3/arts/ch14';

describeChapter(CHAPTER_14);

describe('the facts behind the class 3 arts chapter 14 pictures', () => {
  it('dances the peacock in three moves and four beats', () => {
    expect(PEACOCK_MOVES).toHaveLength(3);
    expect(PEACOCK_BEATS).toBe(4);
  });

  it('keeps the four seasons in the book order', () => {
    expect(SEASON_MOVES.map(s => s.season.en)).toEqual(['Summer', 'Winter', 'Monsoon', 'Spring']);
  });

  it('counts one dancer for a solo, two for a duet and more for a group', () => {
    expect(PERFORM.solo.people).toBe(1);
    expect(PERFORM.duet.people).toBe(2);
    expect(PERFORM.group.people).toBeGreaterThan(2);
  });
});
