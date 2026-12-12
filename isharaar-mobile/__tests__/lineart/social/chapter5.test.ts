import { describeChapter } from '../_support/chapterChecks';
import { ashokaYear, CHAPTER_5, FACTS } from '@/lineart/lessons/social/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the chapter 5 pictures (book)', () => {
  it('keeps the book dates', () => {
    expect(FACTS.saptaRivers).toBe(7);
    expect(ashokaYear).toBe(-250);
    expect(FACTS.constitution).toBe(1950);
    expect(FACTS.xuanzangYears).toBe(17);
    expect(FACTS.hindustanYearsAgo).toBe(1800);
  });

  it('lists the Mahabharata regions and the names table', () => {
    expect(FACTS.regions.map(r => r.old.en)).toEqual(['Kashmira', 'Kurukshetra', 'Pragjyotisha', 'Vanga', 'Kachchha', 'Kerala']);
    expect(FACTS.names.find(n => n.lang.en === 'French')?.name.en).toBe('Inde');
  });
});
