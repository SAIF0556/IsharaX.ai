import { describeChapter } from '../../_support/chapterChecks';
import { FAMILY, STOOL, memberBy, shortest, tallest } from '@/lineart/gen/class1/maths/pictures7';
import { CH7, CHAPTER_7 } from '@/lineart/lessons/class1/maths/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 1 maths chapter 7 pictures', () => {
  it("draws Lina's family of 6 with Father tallest and Lina shortest", () => {
    expect(FAMILY).toHaveLength(6);
    expect(tallest().key).toBe('father');
    expect(shortest().key).toBe('lina');
    expect(new Set(FAMILY.map(m => m.height)).size).toBe(FAMILY.length);
  });

  it('puts exactly one member between Mother and Father, and lifts Lina above Shanbor on the stool', () => {
    const mother = memberBy('mother').height;
    const father = memberBy('father').height;
    expect(FAMILY.filter(m => m.height > mother && m.height < father).map(m => m.key)).toEqual(['dada']);
    expect(memberBy('lina').height + STOOL).toBeGreaterThan(memberBy('shanbor').height);
  });

  it('has one clear winner in each comparison, and the friend bottle holds more', () => {
    [CH7.longest, CH7.shortest, CH7.thick, CH7.thin].forEach(xs => expect(new Set(xs).size).toBe(xs.length));
    expect(CH7.friendBottle).toBeGreaterThan(CH7.myBottle);
    expect(CH7.glasses).toBeGreaterThan(CH7.jugs);
  });
});
