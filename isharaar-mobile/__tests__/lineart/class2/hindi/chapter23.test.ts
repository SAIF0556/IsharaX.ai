import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { CHAPTER_23, JUMBLED, MOON_GROWS, STORY_EVENTS } from '@/lineart/lessons/class2/hindi/ch23';

describeChapter(CHAPTER_23);

describe('the facts behind the class 2 hindi chapter 23 pictures', () => {
  it('keeps the book’s six mixed-up words (page 113) and their parts', () => {
    expect(JUMBLED.map(j => j.word)).toEqual(['रात', 'बादल', 'नमस्ते', 'मुस्करा', 'गपशप', 'अँधेरा']);
    JUMBLED.forEach(j => {
      expect(j.parts.join('')).toBe(j.word);
      expect([...j.mixed].sort()).toEqual([...j.parts].sort());
      expect(j.mixed).not.toEqual(j.parts);
    });
    // The akshar splitter agrees, except where the book keeps शप together.
    JUMBLED.filter(j => j.word !== 'गपशप').forEach(j => expect(akshars(j.word)).toEqual([...j.parts]));
  });

  it('tells the story in six steps and the moon grows from none to full', () => {
    expect(STORY_EVENTS).toHaveLength(6);
    expect([...MOON_GROWS]).toEqual([...MOON_GROWS].sort((a, b) => a - b));
    expect(MOON_GROWS[0]).toBe(-1);
    expect(MOON_GROWS[MOON_GROWS.length - 1]).toBe(1);
  });

  it('finds the first letter the sort game relies on', () => {
    expect(['चंदा', 'चेहरा', 'चाँद'].map(firstLetter)).toEqual(['च', 'च', 'च']);
    expect(akshars('चेहरा')).toHaveLength(3);
    expect(akshars('चाँद')).toHaveLength(2);
  });
});
