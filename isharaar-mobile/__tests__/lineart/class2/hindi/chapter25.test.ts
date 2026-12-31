import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { CHAPTER_25, GIVER, KIDS, OPPOSITES, RIDDLE_ANSWERS, STAGES, WET, crowdAt } from '@/lineart/lessons/class2/hindi/ch25';

describeChapter(CHAPTER_25);

describe('the facts behind the class 2 hindi chapter 25 pictures', () => {
  it('lists the wet things and the giver as the story does (page 116)', () => {
    expect(WET).toEqual(['बिस्तर', 'अम्मा की साड़ी', 'दादी का कंबल']);
    expect(GIVER).toBe('दयाल चाचू');
  });

  it('counts the children under each umbrella when it turned out small (pages 116 to 117)', () => {
    expect(STAGES.map(s => s.umbrella)).toEqual(['छाता', 'बड़ा छाता', 'और बड़ा छाता', 'बहुत बड़ा छाता']);
    expect(STAGES.map((_, i) => crowdAt(i))).toEqual([3, 5, 7, 10]);
    expect(KIDS).toHaveLength(10);
    expect(new Set(KIDS).size).toBe(KIDS.length);
    expect(KIDS[0]).toBe('मैं');
  });

  it('keeps the book’s eight opposite pairs (page 120) and the riddle answers (page 121)', () => {
    expect(OPPOSITES).toHaveLength(8);
    expect(new Set(OPPOSITES.flat()).size).toBe(16);
    expect(RIDDLE_ANSWERS).toEqual(['मिर्च', 'घड़ी']);
  });

  it('splits the words the games use as expected', () => {
    expect(akshars('बारिश')).toEqual(['बा', 'रि', 'श']);
    expect(akshars('कंबल')).toEqual(['कं', 'ब', 'ल']);
    expect(akshars('आसमान')).toEqual(['आ', 'स', 'मा', 'न']);
    expect(['छाता', 'छत', 'छोटा'].map(firstLetter)).toEqual(['छ', 'छ', 'छ']);
    expect(akshars('छाता')).toHaveLength(2);
    expect(akshars('सलीम')).toHaveLength(3);
  });
});
