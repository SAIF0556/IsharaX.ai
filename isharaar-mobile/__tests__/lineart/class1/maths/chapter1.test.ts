import { describeChapter } from '../../_support/chapterChecks';
import { BOGIES_AFTER_RED, BOGIES_BEFORE_RED, BUTTONS, CHILD_TRAIN, FLAG_BANDS, RACK, SORT_KINDS, TRAIN } from '@/lineart/gen/class1/maths/pictures1';
import { CHAPTER_1 } from '@/lineart/lessons/class1/maths/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 1 maths chapter 1 pictures', () => {
  it('draws the book train: an engine and 5 bogies, 2 before the red bogie and 2 after it', () => {
    expect(TRAIN.bogies).toBe(5);
    expect(BOGIES_BEFORE_RED).toBe(2);
    expect(BOGIES_AFTER_RED).toBe(2);
  });

  it('has the flag bands top to bottom: saffron, white, green', () => {
    expect(FLAG_BANDS.map(b => b.word.en)).toEqual(['saffron', 'white', 'green']);
  });

  it('puts no one before the first child and Meera after', () => {
    expect(CHILD_TRAIN.map(c => c.name.en).indexOf('Meera')).toBe(1);
  });

  it('sorts the same buttons two ways, and every group adds up to all the buttons', () => {
    const round = BUTTONS.filter(b => b.shape === 'round').length;
    const twoHoles = BUTTONS.filter(b => b.holes === 2).length;
    expect(round).toBeGreaterThan(0);
    expect(round).toBeLessThan(BUTTONS.length);
    expect(twoHoles).toBeGreaterThan(0);
    expect(twoHoles).toBeLessThan(BUTTONS.length);
    expect(round).not.toBe(twoHoles);
  });

  it('sorts three kinds of things into three groups, and fills the rack as the project asks', () => {
    expect(SORT_KINDS).toHaveLength(3);
    expect(RACK).toEqual({ top: 1, bottom: 2 });
  });
});
