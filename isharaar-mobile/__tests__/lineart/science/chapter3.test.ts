import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_3, PACKETS } from '@/lineart/lessons/science/ch3';

describeChapter(CHAPTER_3);

describe('science chapter 3 facts', () => {
  it('matches the numbers printed on the two packets in activity 3.9', () => {
    expect(PACKETS.chips).toEqual({ kcal: 536, fat: 35, carbs: 53, protein: 7, fibre: 4.8 });
    expect(PACKETS.gram).toEqual({ kcal: 355, fat: 6.26, carbs: 58.58, protein: 18.64, fibre: 16.8 });
  });
});
