import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_16, PEN_CAN_BE, PEN_CANNOT_BE, PENCIL_BOX_IDEAS, READY_STEPS } from '@/lineart/lessons/class3/arts/ch16';

describeChapter(CHAPTER_16);

describe('the facts behind the class 3 arts chapter 16 pictures', () => {
  it('keeps what a pen can and cannot become apart', () => {
    const can = new Set(PEN_CAN_BE.map(b => b.en));
    PEN_CANNOT_BE.forEach(b => expect(can.has(b.en)).toBe(false));
    expect(PEN_CAN_BE.map(b => b.en)).toEqual(['A toothbrush', 'A comb', 'A ladle']);
  });

  it('gives the book three ideas for the pencil box and four actions for getting ready', () => {
    expect(PENCIL_BOX_IDEAS).toHaveLength(3);
    expect(READY_STEPS).toHaveLength(4);
  });
});
