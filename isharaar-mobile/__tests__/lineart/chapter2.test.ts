import { describeChapter } from './_support/chapterChecks';
import {
  AOB_READ,
  BOOK_POSITIONS,
  CHAPTER_2,
  DIVIDES_360,
  FOLDS,
  FULL_TURN,
  GAME1,
  GAME2,
  KAL,
  MISREAD,
  RIGHT,
  STRAIGHT,
  TER,
  TOS,
  TO_SORT,
  acuteAngles,
  acuteFigure,
  anglesNamed,
  bet,
  clockAngle,
  fitsRiddle,
  kindOf,
  largestAcuteSpokes,
  linesThrough,
  score,
  set,
  shortestPath,
  spokeAngle,
} from '@/lineart/lessons/ch2';

describeChapter(CHAPTER_2);

describe('the numbers behind the chapter 2 pictures', () => {
  it('has a section for every textbook section 2.1 to 2.11, in order', () => {
    expect(CHAPTER_2.sections.map(s => s.ref)).toEqual(['2.1', '2.2', '2.3', '2.4', '2.5', '2.6', '2.7', '2.8', '2.9', '2.10', '2.11']);
    const checks = CHAPTER_2.lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(checks * 3).toBeGreaterThanOrEqual(CHAPTER_2.lessons.length);
  });

  it('2.2: the straight path is the shortest', () => {
    expect(shortestPath()).toBe(2);
  });

  it('2.5: 3 points give 3 lines and 3 angles; 4 points give 6 lines and 12 angles', () => {
    expect([linesThrough(3), anglesNamed(3)]).toEqual([3, 3]);
    expect([linesThrough(4), anglesNamed(4)]).toEqual([6, 12]);
    expect(linesThrough(5)).toBe(10);
  });

  it('2.5: the book cover turns more in each position', () => {
    BOOK_POSITIONS.forEach((deg, i) => i > 0 && expect(deg).toBeGreaterThan(BOOK_POSITIONS[i - 1] ?? 0));
    expect(BOOK_POSITIONS[BOOK_POSITIONS.length - 1]).toBe(STRAIGHT);
  });

  it('2.8 exercise 4: acute angles in the triangle pattern grow by 9', () => {
    const counts = [1, 2, 3, 4].map(k => acuteAngles(acuteFigure(k)).length);
    expect(counts).toEqual([3, 12, 21, 30]);
  });

  it('2.9: full turn 360°, straight 180°, right 90°; 360 divides by 1-10 except 7, and 12 and 24', () => {
    expect([FULL_TURN, STRAIGHT, RIGHT]).toEqual([360, 180, 90]);
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10].filter(DIVIDES_360)).toEqual([1, 2, 3, 4, 5, 6, 8, 9, 10]);
    expect(DIVIDES_360(12) && DIVIDES_360(24)).toBe(true);
  });

  it('2.9: protractor readings (∠KAL = 30°, ∠TOS from 20 and 55) and the inner/outer scales', () => {
    expect(KAL).toBe(30);
    expect([TOS.t, TOS.s, TOS.s - TOS.t]).toEqual([20, 55, 35]);
    expect(STRAIGHT - MISREAD).toBe(145);
    expect(kindOf(AOB_READ)).toBe('acute');
  });

  it('2.9: paper protractor folds 180°, 90°, 45° (and 135°), 22.5°', () => {
    expect([...FOLDS]).toEqual([180, 90, 45, 22.5]);
    expect(STRAIGHT - FOLDS[2]).toBe(135);
    expect([1, 3, 5, 7].map(k => k * FOLDS[3])).toEqual([22.5, 67.5, 112.5, 157.5]);
  });

  it('2.9: clock hands make 30° at 1, 60° at 2, 120° at 4 and 180° at 6', () => {
    expect([1, 2, 4, 6].map(clockAngle)).toEqual([30, 60, 120, 180]);
  });

  it('2.10: ∠TIN games score the gap (10 and 9)', () => {
    expect(score(GAME1.target, GAME1.guess)).toBe(10);
    expect(score(GAME2.target, GAME2.drawn)).toBe(9);
  });

  it('2.11: kinds of angles, ∠BET and ∠SET, the Ashoka Chakra and the riddle', () => {
    expect(TO_SORT.map(kindOf)).toEqual(['obtuse', 'acute', 'reflex', 'acute', 'acute']);
    expect([kindOf(90), kindOf(180), kindOf(360)]).toEqual(['right', 'straight', 'full']);
    expect(TER).toBe(80);
    expect([bet(), set()]).toEqual([100, 10]);
    expect(spokeAngle()).toBe(15);
    expect(largestAcuteSpokes()).toBe(75);
    expect([15, 18, 19, 20, 22, 22.5, 25].filter(fitsRiddle)).toEqual([19, 20, 22]);
  });
});
