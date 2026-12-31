import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_18, GROUP_TASKS, REGIONAL, SOLO_TASKS } from '@/lineart/lessons/class4/arts/ch18';

// The book's chapter 18 is short (two activities and the year-end tasks on four pages), so it gets four lessons.
describeChapter(CHAPTER_18, { minLessons: 4 });

describe('the facts behind the class 4 arts chapter 18 pictures', () => {
  it('names the four regional dances and their states (page 175)', () => {
    expect(REGIONAL.map(r => `${r.name.en}/${r.state.en}`)).toEqual(['Chirmi/Rajasthan', 'Chham/Sikkim', 'Kommu Koya/Andhra Pradesh', 'Sammi/Punjab']);
  });
  it('keeps two solo and two group year-end tasks (page 179)', () => {
    expect(SOLO_TASKS).toHaveLength(2);
    expect(GROUP_TASKS).toHaveLength(2);
  });
});
