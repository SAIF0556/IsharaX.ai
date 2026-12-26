import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_13, DOUBLES, FACTS, FROM_TREES, JOINTS, NOT_DOUBLES, NOT_FROM_TREES, PICTURE_WORDS } from '@/lineart/lessons/class3/hindi/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 3 hindi chapter 13 pictures', () => {
  it('keeps the numbers of the book (pages 109 and 110)', () => {
    expect(FACTS).toEqual({ years: 80, km: 45, banyans: 385, allTrees: 8000, award: 2019, age: 100 });
  });

  it('gives every double-letter word its doubled pair, and none to the others', () => {
    const doubled = /([क-ह])्\1/;
    DOUBLES.forEach(([word, pair]) => {
      expect(word).toContain(pair);
      expect(pair).toMatch(doubled);
    });
    NOT_DOUBLES.forEach(word => expect(word).not.toMatch(doubled));
  });

  it('builds each joint letter from its two parts and puts it in every example', () => {
    JOINTS.forEach(([a, c, joint, examples]) => {
      expect(a + c).toBe(joint);
      examples.forEach(w => expect(w).toContain(joint));
    });
    PICTURE_WORDS.forEach(([word, , joint]) => expect(word).toContain(joint));
  });

  it('never lists a thing as both from trees and not', () => {
    const from = FROM_TREES.map(t => t[1]) as string[];
    NOT_FROM_TREES.forEach(([, h]) => expect(from).not.toContain(h));
  });
});
