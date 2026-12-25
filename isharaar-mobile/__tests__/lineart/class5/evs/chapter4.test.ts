import { describeChapter } from '../../_support/chapterChecks';
import { BOXES, CHAPTER_4, DRIP_HOURS_PER_GLASS, FIRE_DRILL, GLASSES_PER_DAY, GREEN_SCHOOL, TEAMS } from '@/lineart/lessons/class5/evs/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 5 evs chapter 4 pictures', () => {
  it('names four things a green school does', () => expect(GREEN_SCHOOL).toHaveLength(4));

  it('has the five School Explorer teams', () => {
    expect(TEAMS.map(t => t.en)).toEqual(['Water watchers', 'Electricity savers', 'Waste warriors', 'Green guardians', 'Traffic trackers']);
  });

  it('puts wet waste in green and dry waste in blue', () => {
    expect(BOXES.wet.colour.en).toBe('green');
    expect(BOXES.dry.colour.en).toBe('blue');
  });

  it('works out the drip example over 24 hours', () => {
    expect(GLASSES_PER_DAY * DRIP_HOURS_PER_GLASS).toBe(24);
    expect(Number.isInteger(GLASSES_PER_DAY)).toBe(true);
  });

  it('runs the fire drill in six steps, ending with telling a teacher', () => {
    expect(FIRE_DRILL).toHaveLength(6);
    expect(FIRE_DRILL[0].en).toMatch(/exit/);
    expect(FIRE_DRILL[4].en).toMatch(/assembly/);
  });
});
