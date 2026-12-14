import { describeChapter } from '../_support/chapterChecks';
import { ACHAL, CHAPTER_6, LAYA_GROUPS, SWARS, TOTAL_SWARS } from '@/lineart/lessons/arts/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the chapter 6 pictures', () => {
  it('has seven swars and twelve in all, with Sa and Pa achal', () => {
    expect(SWARS).toHaveLength(7);
    expect(TOTAL_SWARS).toBe(12);
    expect(ACHAL.map(i => SWARS[i])).toEqual(['सा', 'प']);
  });
  it('names the rhythm groups of 3, 4, 5, 7 and 9 as the book does', () => {
    expect(LAYA_GROUPS.map(g => g.n)).toEqual([3, 4, 5, 7, 9]);
    LAYA_GROUPS.forEach(g => expect(g.bols).toHaveLength(g.n));
    expect(LAYA_GROUPS.map(g => g.name.hi)).toEqual(['त्र्यस्र', 'चतुरस्र', 'खंड', 'मिश्र', 'संकीर्ण']);
  });
});
