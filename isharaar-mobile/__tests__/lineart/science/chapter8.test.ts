import { describeChapter } from '../_support/chapterChecks';
import { CHANGES, CHAPTER_8, FACTS, readingTimes, sameVolumeHeight } from '@/lineart/lessons/science/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the science chapter 8 pictures', () => {
  it('reads the scale at the times of table 8.2 (every 5 minutes for 30 minutes)', () => {
    expect(readingTimes(FACTS.readEveryMin, FACTS.readForMin)).toEqual([0, 5, 10, 15, 20, 25, 30]);
  });

  it('keeps the volume of water when it is poured into a wider vessel', () => {
    expect(sameVolumeHeight(44, 90, 120) * 120).toBeCloseTo(44 * 90, 6);
    expect(sameVolumeHeight(40, 80, 100)).toBe(32);
  });

  it('names the four changes of figure 8.5 as the book does', () => {
    expect(CHANGES.map(c => `${c.n}:${c.from}->${c.to}`)).toEqual(['1:solid->liquid', '2:liquid->gas', '3:liquid->solid', '4:gas->liquid']);
    expect(CHANGES.map(c => c.name.hi)).toEqual(['पिघलना', 'वाष्पित होना', 'जमना', 'संघनित होना']);
  });

  it('waits 4 to 5 hours for the pot-in-pot cooler', () => {
    expect(FACTS.coolerHours).toEqual({ from: 4, to: 5 });
  });
});
