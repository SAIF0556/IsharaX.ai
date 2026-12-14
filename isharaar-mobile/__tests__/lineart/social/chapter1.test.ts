import { describeChapter } from '../_support/chapterChecks';
import {
  CHAPTER_1,
  DEG_PER_HOUR,
  dirFrom,
  diagonalM,
  istWhenLondonNoon,
  kmPerCm,
  localHour,
  porbandarTinsukiaHours,
  russiaWatchChanges,
} from '@/lineart/lessons/social/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the chapter 1 pictures', () => {
  it('uses the book scales', () => {
    expect(kmPerCm).toBe(200);
    expect(diagonalM).toBe(50);
  });

  it('turns 15 degrees an hour and keeps the book local times', () => {
    expect(DEG_PER_HOUR).toBe(15);
    expect(localHour(15)).toBe(13);
    expect(localHour(30)).toBe(14);
    expect(localHour(-15)).toBe(11);
    expect(localHour(-30)).toBe(10);
    expect(porbandarTinsukiaHours).toBe(2);
    expect(istWhenLondonNoon).toEqual({ h: 17, m: 30 });
    expect(russiaWatchChanges).toBe(10);
  });

  it('reads directions on the made-up town map', () => {
    expect(dirFrom('hospital', 'station')).toBe('N');
    expect(dirFrom('bank', 'museum')).toBe('S');
    expect(dirFrom('hospital', 'market')).toBe('SE');
    expect(dirFrom('houses', 'lake')).toBe('W');
  });
});
