import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter, MATRA } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { BA_WORDS, BIGGEST_LEAF, CHAPTER_9, LEAF_SIZES, LU, LU_STARTS, partsWith, SENTENCES, SIGN_WORDS, STORY, U_WORDS } from '@/lineart/lessons/class1/hindi/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 1 hindi chapter 9 pictures', () => {
  it('keeps the story’s facts', () => {
    // Pages 54 to 57: a peepal tree, Nani's house, a sack of potatoes.
    expect(STORY).toEqual({ tree: 'पीपल', goingTo: 'नानी के घर', inSack: 'आलू' });
    expect(SENTENCES).toHaveLength(3);
  });

  it('has exactly one ब word, and the right उ ऊ letters and signs', () => {
    expect(BA_WORDS.filter(w => firstLetter(w) === 'ब')).toEqual(['बस्ता']);
    expect(partsWith('जलेबी', 'ब')).toEqual([2]);
    expect(firstLetter(U_WORDS.उ)).toBe('उ');
    expect(firstLetter(U_WORDS.ऊ)).toBe('ऊ');
    SIGN_WORDS.उ.forEach(w => expect(partsWith(w, MATRA['उ'])).toEqual([0]));
    SIGN_WORDS.ऊ.forEach(w => expect(partsWith(w, MATRA['ऊ'])).toEqual([0]));
  });

  it('builds the लू family', () => {
    expect(akshars('भालू')).toEqual(['भा', LU]);
    expect(LU_STARTS.map(s => s + LU)).toEqual(['कालू', 'लालू', 'तालू', 'बालू', 'शालू']);
  });

  it('points at the biggest leaf', () => {
    expect(LEAF_SIZES[BIGGEST_LEAF]).toBe(Math.max(...LEAF_SIZES));
  });
});
