import { describeChapter } from '../../_support/chapterChecks';
import { CH10, CHAPTER_10, dayTimes } from '@/lineart/lessons/class1/maths/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 1 maths chapter 10 pictures', () => {
  it("keeps Pihu's day in order from morning to night", () => {
    const order = ['morning', 'afternoon', 'evening', 'night'];
    const ranks = dayTimes().map(t => order.indexOf(t));
    ranks.forEach((r, i) => i > 0 && expect(r).toBeGreaterThanOrEqual(ranks[i - 1] ?? 0));
    expect(CH10.day[0]).toBe('wake');
    expect(CH10.day[CH10.day.length - 1]).toBe('sleep');
  });

  it('makes cooking longer than eating and the tank longer than washing hands', () => {
    expect(CH10.minutes.cook).toBeGreaterThan(CH10.minutes.eat);
    expect(CH10.minutes.fillTank).toBeGreaterThan(CH10.minutes.washHands);
  });
});
