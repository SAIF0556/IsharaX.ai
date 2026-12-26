import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_9,
  FLOWERS,
  GIFTS,
  HINDU_MONTHS,
  HOLIDAYS,
  MARKED,
  MARKED_PARTS,
  MARKS,
  MONTH,
  MOTHER_WORD,
  MOTHER_WORDS,
  SEASON_FESTIVALS,
  SUN_PARTS,
  UNMARKED,
  withoutMarks,
} from '@/lineart/lessons/class3/hindi/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 3 hindi chapter 9 pictures', () => {
  it('starts the Hindu year with चैत्र', () => {
    expect(HINDU_MONTHS[0]).toBe(MONTH);
    expect(MONTH).toBe('चैत्र');
  });

  it('keeps the two flowers and their colours', () => {
    expect(FLOWERS.map(f => [f.name, f.colour])).toEqual([
      ['बुरांस', 'लाल'],
      ['फ्योंली', 'पीला'],
    ]);
    expect(GIFTS).toEqual(['चावल', 'गुड़', 'पैसे']);
  });

  it('only adds marks to the passage, and uses each of the three marks', () => {
    expect(withoutMarks(MARKED)).toBe(UNMARKED);
    expect(MARKED_PARTS.join(' ')).toBe(MARKED);
    MARKS.forEach(m => expect(MARKED).toContain(m.mark));
    expect(MARKED.endsWith('?')).toBe(true);
    expect([...MARKED].filter(c => c === '।')).toHaveLength(2);
    expect([...MARKED].filter(c => c === ',')).toHaveLength(1);
  });

  it('puts फूलदेई in spring and has three seasonal holidays', () => {
    expect(SEASON_FESTIVALS[0].season).toBe('वसंत');
    expect(SEASON_FESTIVALS[0].festivals).toContain('फूलदेई');
    expect(SEASON_FESTIVALS.find(s => s.season === 'शरद')?.festivals).toContain('दशहरा');
    expect(HOLIDAYS).toHaveLength(3);
  });

  it('lists इजा among the words for mother, and builds सूरजमुखी', () => {
    expect(MOTHER_WORDS).toContain(MOTHER_WORD);
    expect(new Set(MOTHER_WORDS).size).toBe(MOTHER_WORDS.length);
    expect(SUN_PARTS.join('')).toBe('सूरजमुखी');
  });
});
