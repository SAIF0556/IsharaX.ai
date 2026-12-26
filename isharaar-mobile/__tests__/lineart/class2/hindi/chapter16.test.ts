import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_16, LASSI, PULLED_OUT_WITH, PULLERS, WISH } from '@/lineart/lessons/class2/hindi/ch16';

describeChapter(CHAPTER_16);

describe('the facts behind the class 2 hindi chapter 16 pictures', () => {
  it('keeps the order in which the pullers join', () => {
    // Pages 67-68: Nana, then Nani, then the granddaughter, then her dog.
    expect(PULLERS).toEqual(['नाना', 'नानी', 'नातिन', 'कुत्ता']);
    expect(PULLED_OUT_WITH).toBe(4);
  });

  it('keeps Nanaji’s wish and the lassi’s curd', () => {
    // Page 67: strong and long. Page 69: lassi (curd is the base; the list is ours).
    expect(WISH).toEqual(['मज़बूत', 'लंबी']);
    expect(LASSI[0]).toBe('दही');
  });
});
