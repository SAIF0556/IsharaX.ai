import { describeChapter } from '../../_support/chapterChecks';
import { akshars } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { CHAPTER_26, CHILD_NAMES, CLOUD_SHAPES, CYCLE, JOINED, RIDDLE_ANSWERS, SAME, THINGS, halfBlocks } from '@/lineart/lessons/class2/hindi/ch26';

describeChapter(CHAPTER_26);

describe('the facts behind the class 2 hindi chapter 26 pictures', () => {
  it('keeps the poem’s cloud shapes (page 122)', () => {
    expect(CLOUD_SHAPES).toEqual(['पेड़', 'भेड़', 'घोड़े', 'हाथी']);
  });

  it('makes the book’s seven joined words (page 125)', () => {
    expect(JOINED.map(([a, c]) => a + c)).toEqual(['मोरपंख', 'रातरानी', 'सूरजमुखी', 'नीलगाय', 'गुलाबजामुन', 'समाचारपत्र', 'सदाबहार']);
  });

  it('sorts the book’s thirteen half-letter words into six names and seven things (page 126)', () => {
    expect(CHILD_NAMES).toHaveLength(6);
    expect(THINGS).toHaveLength(7);
    [...CHILD_NAMES, ...THINGS].forEach(w => expect(halfBlocks(w).length).toBeGreaterThan(0));
    expect(halfBlocks('बादल')).toEqual([]);
    expect(halfBlocks('टिल्लू')).toEqual([1]);
  });

  it('pairs the same-meaning words and orders the rain story (page 127)', () => {
    expect(SAME.map(([a]) => a)).toEqual(['जल', 'वृक्ष', 'मेघ', 'पृथ्वी']);
    expect(CYCLE).toEqual(['गरमी', 'भाप', 'बादल', 'बूँदें', 'पानी']);
    expect(RIDDLE_ANSWERS).toEqual(['छाता', 'हवाई जहाज़']);
  });

  it('splits the words the games build as expected', () => {
    expect(akshars('बिजली')).toEqual(['बि', 'ज', 'ली']);
    expect(akshars('मक्खन')).toEqual(['म', 'क्ख', 'न']);
    expect(akshars('समाचार')).toEqual(['स', 'मा', 'चा', 'र']);
  });
});
