import { describeChapter } from '../../_support/chapterChecks';
import { ANIMAL_SPEEDS, BASIC_MOVES, CAVE_STEPS, CHAPTER_5, GROUP_SIZES, RECALL } from '@/lineart/lessons/class4/arts/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 4 arts chapter 5 pictures', () => {
  it('recalls three ideas from last year (unit opener)', () => expect(RECALL).toHaveLength(3));
  it('suggests six basic Ram says moves (Activity 5.1)', () => expect(BASIC_MOVES).toHaveLength(6));
  it('makes shapes in groups of four to six (Activity 5.1)', () => expect(GROUP_SIZES).toEqual([4, 5, 6]));
  it('has a slow sloth and a fast dog (Activity 5.2)', () =>
    expect(ANIMAL_SPEEDS.map(a => [a.animal.en, a.speed.en])).toEqual([
      ['Sloth', 'Slow'],
      ['Dog', 'Fast'],
    ]));
  it('ends the cave exercise by running (Activity 5.2)', () => expect(CAVE_STEPS[CAVE_STEPS.length - 1]?.en).toBe('Run!'));
});
