import { describeChapter } from '../../_support/chapterChecks';
import { stepsOf } from '@/chapterGames/class4/maths/ch2';
import {
  APPLE_AT,
  BHOLU_GRID,
  CHAPTER_2,
  MOVE1,
  MOVE2,
  PATH_STEPS,
  ROUTE_A,
  ROUTE_B,
  STACKS,
  bholuAt,
  brickViews,
  placeOf,
  routeLength,
  secretFits,
  whatAt,
} from '@/lineart/lessons/class4/maths/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 4 maths chapter 2 pictures', () => {
  it('places Jagat at the third desk of the first row (p. 28)', () => {
    expect(whatAt(1, 3)).toBe('jagat');
    expect(whatAt(APPLE_AT.row, APPLE_AT.desk)).toBeUndefined();
    expect(whatAt(2, 2)).toBe('bottle');
  });

  it('follows Rani’s clues on Bholu’s grid (p. 29)', () => {
    expect(bholuAt(1, 1)).toBe('ball');
    expect(bholuAt(3, 3)).toBe('eraser');
    expect(bholuAt(1, 3)).toBe('pencil');
    expect(bholuAt(2, 2)).toBe('apple');
    expect(bholuAt(2, 3)).toBe('bottle');
    expect(BHOLU_GRID).toHaveLength(5);
  });

  it('solves the treasure hunt of p. 30', () => {
    expect(placeOf('orange')).toMatchObject({ col: MOVE1.col, row: MOVE1.row });
    expect(placeOf('cat')).toMatchObject({ col: MOVE2.col, row: MOVE2.row });
    expect(secretFits).toEqual(['mango']);
  });

  it('counts the grid steps of p. 31', () => {
    expect(PATH_STEPS).toEqual({ flower: 7, orange: 4, mango: 5 });
    expect(stepsOf('start', 'cat')).toBe(3);
    expect(stepsOf('cat', 'flower')).toBe(4);
    expect(stepsOf('car', 'orange')).toBe(6);
  });

  it('keeps the brick views and the matchbox building consistent', () => {
    expect(brickViews.top).toEqual([23, 11]);
    expect(brickViews.front[0]).toBe(brickViews.top[0]);
    expect(brickViews.side[1]).toBe(brickViews.front[1]);
    expect(STACKS.reduce((a, b) => a + b, 0)).toBe(4);
  });

  it('measures the two map routes in blocks', () => {
    expect(routeLength(ROUTE_A)).toBe(5);
    expect(routeLength(ROUTE_B)).toBe(9);
  });
});
