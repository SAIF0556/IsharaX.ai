import { describeChapter } from '../_support/chapterChecks';
import { BIKE_PARTS, BUILD_STEPS, CHAPTER_3, SIMPLE_MACHINES } from '@/lineart/lessons/vocational/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the chapter 3 pictures', () => {
  it('names the six simple machines of figure 3.2', () => {
    expect(SIMPLE_MACHINES).toHaveLength(6);
  });
  it('lists the fifteen bicycle parts of table 3.2', () => {
    expect(BIKE_PARTS).toHaveLength(15);
  });
  it('numbers the build steps as the book does', () => {
    expect(BUILD_STEPS).toEqual({ catapult: 3, robotArm: 4, boat: 6, rubberCar: 5, balloonCar: 4, windmill: 5 });
  });
  it('has quick checks in at least a third of the lessons', () => {
    const withCheck = CHAPTER_3.lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(withCheck * 3).toBeGreaterThanOrEqual(CHAPTER_3.lessons.length);
  });
});
