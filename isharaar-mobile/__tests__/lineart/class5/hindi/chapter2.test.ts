import { describeChapter } from '../../_support/chapterChecks';
import {
  ADJECTIVES,
  BATTISI,
  CHAPTER_2,
  FAST_DAYS,
  MARKED,
  NOUNS,
  PLAIN,
  RIDDLES,
  SEATS,
  STATUES,
  TOTAL_FAST_DAYS,
  riddleAnswer,
  withoutMarks,
} from '@/lineart/lessons/class5/hindi/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 5 hindi chapter 2 pictures', () => {
  it('has four statues, and the king fasts three days after each of the first three', () => {
    expect(STATUES).toHaveLength(4);
    expect(FAST_DAYS).toBe(3);
    expect(TOTAL_FAST_DAYS).toBe(9);
  });

  it('finds the page 17 naming and describing words', () => {
    expect(ADJECTIVES).toContain('तीसरी');
    expect(NOUNS).toContain('मूर्ति');
    expect(ADJECTIVES).toEqual(['प्राचीन', 'लंबा-चौड़ा', 'छोटी', 'सुंदर', 'तीसरी']);
  });

  it('only adds marks: the marked sentences have the same words as the plain one', () => {
    expect(withoutMarks(MARKED.join(' '))).toBe(PLAIN);
  });

  it('answers the page 20 riddles as the book prints them', () => {
    expect(RIDDLES.map(r => r.answer)).toEqual(['छाया', 'तरबूज', 'मोर', 'गन्ना', 'सूर्य']);
    expect(riddleAnswer('मालवी')).toBe('मोर');
  });

  it('lists the page 19 seats, three on the floor', () => {
    expect(SEATS.map(s => s.name)).toEqual(['चटाई', 'दरी', 'टाट पट्टी', 'मूढ़ा', 'चारपाई', 'पीढ़ा']);
    expect(SEATS.filter(s => s.floor)).toHaveLength(3);
  });

  it('counts the statues of सिंहासन बत्तीसी', () => expect(BATTISI).toBe(32));
});
