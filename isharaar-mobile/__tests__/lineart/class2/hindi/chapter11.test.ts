import { describeChapter } from '../../_support/chapterChecks';
import { akshars } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { ASKED, CHAPTER_11, colourOf, CULPRIT, JOJO, PUZZLE } from '@/lineart/lessons/class2/hindi/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 2 hindi chapter 11 pictures', () => {
  it('keeps whom Jojo asked, in order, and what each said', () => {
    // Pages 40-42: cloud (white), sun (yellow), crow (black), balloon (red), grass (green).
    expect(ASKED.map(a => a.who)).toEqual(['बादल', 'सूरज', 'कौआ', 'गुब्बारा', 'घास']);
    expect(colourOf('कौआ')).toBe('काला');
    expect(colourOf('घास')).toBe('हरी');
    expect(JOJO).toEqual({ colour: 'सफ़ेद', spots: 'बैंगनी' });
    expect(CULPRIT).toBe('जामुन का पेड़');
  });

  it('hides each colour word in its puzzle row', () => {
    PUZZLE.forEach(p => {
      const n = akshars(p.word).length;
      expect(p.row.slice(p.from, p.from + n).join('')).toBe(p.word);
    });
  });
});
