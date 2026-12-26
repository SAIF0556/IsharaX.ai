import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_3, DAY, dayIndex, FRIEND, GREETINGS, HOME_PARTS, HOMES, JOBS } from '@/lineart/lessons/class1/hindi/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 1 hindi chapter 3 pictures', () => {
  it('keeps the order of Reena’s day', () => {
    // Pages 11 and 12: up early, bed, teeth, bath, comb, eat, school, friend, class, home, brother, sleep.
    expect(dayIndex('wake')).toBe(0);
    expect(dayIndex('teeth')).toBeLessThan(dayIndex('bath'));
    expect(dayIndex('eat')).toBeLessThan(dayIndex('school'));
    expect(dayIndex('friend')).toBeLessThan(dayIndex('class'));
    expect(dayIndex('home')).toBeLessThan(dayIndex('brother'));
    expect(dayIndex('sleep')).toBe(DAY.length - 1);
    expect(new Set(DAY.map(s => s.id)).size).toBe(DAY.length);
  });

  it('has the friend and the greetings of the story', () => {
    expect(FRIEND).toBe('दीपा');
    expect(GREETINGS).toEqual({ morning: 'सुप्रभात', anyTime: 'नमस्ते', night: 'शुभ रात्रि' });
  });

  it('gives every animal of the homes page one home', () => {
    expect(HOMES).toHaveLength(6);
    expect(new Set(HOMES.map(h => h.home)).size).toBe(6);
    expect(HOMES.filter(h => h.up).map(h => h.en)).toEqual(['owl', 'bird', 'squirrel']);
  });

  it('lists the home words and the four jobs', () => {
    expect(HOME_PARTS).toEqual(['रसोई', 'कमरा', 'बरामदा', 'आँगन', 'छत']);
    expect(JOBS).toHaveLength(4);
  });
});
