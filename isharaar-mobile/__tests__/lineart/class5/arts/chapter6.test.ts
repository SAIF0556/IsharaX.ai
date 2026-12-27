import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_6,
  GROUP_SIZE,
  PLACE_SETS,
  SCENE_QUESTIONS,
  SCENE_TRAITS,
  STAGE_DONTS,
  STAGE_DOS,
  TIME_PERIODS,
  TIMES_OF_DAY,
  YOUNG_HEROES,
} from '@/lineart/lessons/class5/arts/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 5 arts chapter 6 pictures', () => {
  it('names four young heroes from old stories (page 54)', () => {
    expect(YOUNG_HEROES.map(h => h.en)).toEqual(['Nachiketa', 'Dhruva', 'Lava', 'Kusha']);
  });
  it('gives three traits of a scene and three questions it answers (pages 55 and 57)', () => {
    expect(SCENE_TRAITS).toHaveLength(3);
    expect(SCENE_QUESTIONS.map(q => q.en)).toEqual(['Where?', 'When?', 'Who?']);
  });
  it('lists three stage dos and three don’ts (page 56)', () => {
    expect(STAGE_DOS).toHaveLength(3);
    expect(STAGE_DONTS).toHaveLength(3);
  });
  it('shows a house, an office and a vegetable market with sets (pages 57-58)', () => {
    expect(PLACE_SETS.map(p => p.place.en)).toEqual(['House', 'Office', 'Vegetable market']);
    expect(GROUP_SIZE).toEqual([6, 7]);
  });
  it('shows time at two levels (page 59)', () => {
    expect(TIME_PERIODS).toHaveLength(3);
    expect(TIMES_OF_DAY.map(t => t.en)).toEqual(['Morning', 'Evening', 'Night']);
  });
});
