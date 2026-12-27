import { describeChapter } from '../../_support/chapterChecks';
import { CH4_GAMES, CHAPTER_4, fasterGroup, GOALS, GROUP_SIZE, HOLD_SECONDS, houseOut, PLANK_SECONDS, SHUTTLE, STATIONS, VACCINE_TAGS } from '@/lineart/lessons/class3/physical/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 3 physical chapter 4 pictures', () => {
  it('keeps the goals from the chapter introduction', () => {
    expect(GOALS).toEqual({ plank: 10, oneLegMin: 2, oneLegMax: 5, skipping: 60 });
  });
  it('builds planks up from 2 to 10 seconds', () => {
    expect(PLANK_SECONDS.start).toBeLessThan(PLANK_SECONDS.goal);
    expect(PLANK_SECONDS.goal).toBe(GOALS.plank);
  });
  it('covers the nine book games BM 19 to BM 27', () => {
    expect(CH4_GAMES).toHaveLength(9);
    expect(CHAPTER_4.lessons.filter(l => l.section !== 'goals')).toHaveLength(CH4_GAMES.length);
  });
  it('uses the book numbers for the stations, groups and shuttle teams', () => {
    expect(STATIONS).toBe(4);
    expect(HOLD_SECONDS).toBe(10);
    expect(GROUP_SIZE).toBe(4);
    expect(SHUTTLE).toEqual({ team: 4, balls: 4 });
  });
  it('puts out the players left without a hoop', () => {
    expect(houseOut(5, 4)).toBe(1);
    expect(houseOut(3, 4)).toBe(0);
  });
  it('gives the win to the group that takes less time', () => {
    expect(fasterGroup(55, 40)).toBe('vaccine');
    expect(fasterGroup(30, 40)).toBe('disease');
    expect(fasterGroup(40, 40)).toBe('tie');
  });
  it('pairs each disease tag with its own vaccine tag', () => {
    VACCINE_TAGS.forEach(t => expect(t.vaccine.en).toContain(t.disease.en));
  });
});
