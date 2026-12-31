import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_22, DIRECTIONS, ROW, WHERE, YOU, fromLeft, fromRight } from '@/lineart/lessons/class2/hindi/ch22';

describeChapter(CHAPTER_22);

describe('the facts behind the class 2 hindi chapter 22 pictures', () => {
  it('places the four directions as the poem does', () => {
    // Page 109: facing the rising sun, east in front, west behind, north on the left, south on the right.
    expect(DIRECTIONS).toEqual(['पूरब', 'पश्चिम', 'उत्तर', 'दक्षिण']);
    expect(WHERE).toEqual({ पूरब: 'सामने', पश्चिम: 'पीछे', उत्तर: 'बाएँ', दक्षिण: 'दाएँ' });
  });

  it('counts a place from both ends of the line', () => {
    expect(fromLeft(YOU) + fromRight(YOU)).toBe(ROW + 1);
    expect(fromLeft(0)).toBe(1);
    expect(fromRight(ROW - 1)).toBe(1);
  });
});
