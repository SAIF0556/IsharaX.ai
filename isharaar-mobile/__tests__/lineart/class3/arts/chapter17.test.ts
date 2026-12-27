import { describeChapter } from '../../_support/chapterChecks';
import { ACTOR_TOOLS, CHAPTER_17, GROUP_SIZE, GROUP_STEPS, PAIR_ROLES, STORIES, VALUES } from '@/lineart/lessons/class3/arts/ch17';

describeChapter(CHAPTER_17);

describe('the facts behind the class 3 arts chapter 17 pictures', () => {
  it('has four pair role plays of two characters each and four values', () => {
    expect(Object.keys(PAIR_ROLES)).toHaveLength(4);
    Object.values(PAIR_ROLES).forEach(roles => expect(roles).toHaveLength(2));
    expect(Object.keys(VALUES)).toEqual(['help', 'share', 'honesty', 'respect']);
  });

  it('lists the six suggested stories, a group of 5 or 6, and three steps and tools', () => {
    expect(Object.keys(STORIES)).toHaveLength(6);
    expect(GROUP_SIZE).toEqual([5, 6]);
    expect(GROUP_STEPS.map(s => s.en)).toEqual(['Prepare', 'Practise', 'Perform']);
    expect(ACTOR_TOOLS).toHaveLength(3);
  });
});
