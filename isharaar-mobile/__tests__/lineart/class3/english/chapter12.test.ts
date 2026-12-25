import { describeChapter } from '../../_support/chapterChecks';
import { A_AN_WORDS, CHAPTER_12, DAYS, daysBetween, LANDING, LAUNCH, ORDINALS, positionOf, SW_WORDS } from '@/lineart/lessons/class3/english/ch12';
import { article } from '@/lineart/lessons/class3/english/ch3';

describeChapter(CHAPTER_12);

describe('the facts behind the class 3 english chapter 12 pictures', () => {
  it('counts the days from launch to landing', () => {
    expect(daysBetween(LAUNCH, LANDING)).toBe(40);
  });

  it('gives each day of the week its position', () => {
    expect(DAYS).toHaveLength(7);
    expect(ORDINALS).toHaveLength(7);
    expect(positionOf('Sunday')).toBe('first');
    expect(positionOf('Wednesday')).toBe('fourth');
    expect(positionOf('Saturday')).toBe('seventh');
  });

  it('picks a or an by the first letter', () => {
    expect(A_AN_WORDS.map(article)).toEqual(['a', 'a', 'a', 'an', 'a', 'a', 'an', 'an', 'an']);
  });

  it('starts each writing word with sw, sk, sp or st', () => {
    expect(SW_WORDS.map(x => x.slice(0, 2))).toEqual(['sw', 'sk', 'sp', 'st']);
  });
});
