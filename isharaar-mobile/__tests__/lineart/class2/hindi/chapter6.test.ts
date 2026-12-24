import { describeChapter } from '../../_support/chapterChecks';
import { ANTS, BRING_MAKE, CHAPTER_6, HE_SHE, isShe, jobLine, JOBS, MARKET, SHE_COMES } from '@/lineart/lessons/class2/hindi/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 2 hindi chapter 6 pictures', () => {
  it('keeps the song’s bring-and-make chain (page 20)', () => {
    expect(BRING_MAKE.map(p => `${p.bring.hi}>${p.make.hi}`)).toEqual(['दूध>दही', 'गन्ना>शक्कर', 'शक्कर>शरबत']);
    // What the ant makes in one verse is what he brings in the next.
    expect(BRING_MAKE[1].make.hi).toBe(BRING_MAKE[2].bring.hi);
    expect(SHE_COMES.map(s => s.what)).toEqual([BRING_MAKE[1].make.hi, BRING_MAKE[2].make.hi]);
  });

  it('keeps the market list (page 21)', () => {
    expect(MARKET).toEqual(['शक्कर', 'चावल', 'रोटी', 'पानी']);
  });

  it('tells he from she by the last vowel sign', () => {
    expect(isShe(ANTS.she)).toBe(true);
    expect(isShe(ANTS.he)).toBe(false);
    HE_SHE.forEach(([he, she]) => {
      expect(isShe(he)).toBe(false);
      expect(isShe(she)).toBe(true);
    });
  });

  it('writes the jobs the way the book’s example does (page 22)', () => {
    expect(jobLine(JOBS[0])).toBe('चींटे को दूध लाना है।');
  });
});
