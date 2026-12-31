import { describeChapter } from '../../_support/chapterChecks';
import { akshars } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { CHAPTER_3, GIFT, MARKED, markFor, SCARED, TITLE_WORDS, WHY_OFF, WHY_OFF_ANSWER } from '@/lineart/lessons/class2/hindi/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 2 hindi chapter 3 pictures', () => {
  it('keeps the story’s facts', () => {
    // Pages 9 to 11: the four Mala scares, in order; a small box, blue paper, silver anklets.
    expect(SCARED.map(s => s.who)).toEqual(['बिल्ली', 'नानी', 'छोटा भाई', 'डाकिया']);
    expect(GIFT).toEqual({ box: 'डिब्बी', paper: 'नीले कागज़', metal: 'चाँदी' });
  });

  it('picks the book’s right answer for why the anklets came off (page 12, answer ii)', () => {
    expect(WHY_OFF).toHaveLength(4);
    expect(WHY_OFF_ANSWER).toBe(1);
  });

  it('gives each sentence the right end mark', () => {
    MARKED.forEach(m => expect(markFor(m.words)).toBe(m.mark));
  });

  it('builds the title from the puzzle’s akshar', () => {
    expect(TITLE_WORDS.join(' ')).toBe('माला की चाँदी की पायल');
    expect(akshars('पायल')).toEqual(['पा', 'य', 'ल']);
    expect(akshars('चाँदी')).toEqual(['चाँ', 'दी']);
  });
});
