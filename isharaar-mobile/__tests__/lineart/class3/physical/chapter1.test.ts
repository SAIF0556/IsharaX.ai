import { describeChapter } from '../../_support/chapterChecks';
import { CATCH_STEPS, CHAPTER_1, CONES, PICK_UP, pickUpWinner, TEAM_SIZE, THROW_PARTS, THROW_STEPS, THROW_TYPES } from '@/lineart/lessons/class3/physical/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 3 physical chapter 1 pictures', () => {
  it('throws with arms, shoulders and torso, in 4 steps, and catches in 4 steps', () => {
    expect(THROW_PARTS.map(p => p.en)).toEqual(['Arms', 'Shoulders', 'Torso']);
    expect(THROW_STEPS).toHaveLength(4);
    expect(CATCH_STEPS).toHaveLength(4);
  });
  it('shows the five ways to throw in Catch and Throw', () => expect(THROW_TYPES).toHaveLength(5));
  it('gives the win in Pick Up and Throw to the team with fewer balls', () => {
    expect(pickUpWinner(PICK_UP.endA, PICK_UP.endB)).toBe('A');
    expect(pickUpWinner(6, 2)).toBe('B');
  });
  it('uses an odd number of cones, so the knocked cones never tie', () => {
    expect(CONES.total % 2).toBe(1);
    expect(CONES.knockedA + CONES.knockedB).toBeLessThanOrEqual(CONES.total);
  });
  it('plays Hit the Target and Relay Catching in teams of five', () => expect(TEAM_SIZE).toBe(5));
});
