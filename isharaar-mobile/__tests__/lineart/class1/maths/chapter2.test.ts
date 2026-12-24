import { describeChapter } from '../../_support/chapterChecks';
import { FAMILIES, familyOf, THINGS } from '@/lineart/gen/class1/maths/pictures2';
import { CHAPTER_2 } from '@/lineart/lessons/class1/maths/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 1 maths chapter 2 pictures', () => {
  it('puts each thing in one shape family only, as the book matches them', () => {
    expect(familyOf('watermelon')).toBe('ball');
    expect(familyOf('iceCream')).toBe('cap');
    expect(familyOf('bottle')).toBe('glass');
    expect(familyOf('pencilBox')).toBe('box');
    const all = Object.values(FAMILIES).flatMap(f => f.members);
    expect(new Set(all).size).toBe(all.length);
  });

  it('rolls round things, slides flat ones, and lets a bottle and a glass do both', () => {
    expect(THINGS.ball.moves).toBe('rolls');
    expect(THINGS.dholak.moves).toBe('rolls');
    expect(THINGS.book.moves).toBe('slides');
    expect(THINGS.striker.moves).toBe('slides');
    expect(THINGS.bottle.moves).toBe('both');
    expect(THINGS.glass.moves).toBe('both');
  });
});
