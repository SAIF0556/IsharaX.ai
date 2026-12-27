import { describeChapter } from '../../_support/chapterChecks';
import { akkad, ASANAS, CHAPTER_3, MUDRAS, PATHS, PRACTICE, PREP, STUDENT_QUALITIES, TRATAKA_STEPS } from '@/lineart/lessons/class5/physical/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 5 physical chapter 3 pictures', () => {
  it('keeps the three paths, five student qualities and nine preparatory practices', () => {
    expect(PATHS.map(p => p.name.en)).toEqual(['Karma Yoga', 'Gyana Yoga', 'Bhakti Yoga']);
    expect(STUDENT_QUALITIES).toHaveLength(5);
    expect(PREP).toHaveLength(9);
  });
  it('gives each of the twelve new asanas its own lesson', () => {
    expect(ASANAS).toHaveLength(12);
    const titles = CHAPTER_3.lessons.map(l => l.title.en);
    ASANAS.forEach(a => {
      const base = a.name.en.replace(' (variation)', '');
      expect(titles.some(t => t.startsWith(base))).toBe(true);
    });
  });
  it('keeps the mudra fingers apart (0 index, 1 middle, 2 ring, 3 little)', () => {
    expect(MUDRAS.map(m => [...m.touch])).toEqual([[2, 3], [1, 2], [2]]);
  });
  it('keeps the book numbers and the trataka steps', () => {
    expect(PRACTICE.prepRounds).toBe(10);
    expect(PRACTICE.pranayamaRounds).toBe(5);
    expect(PRACTICE.strawInSecs).toBe(4);
    expect(PRACTICE.mudraMinutes).toBe(5);
    expect(PRACTICE.roars).toBe(5);
    expect(TRATAKA_STEPS).toHaveLength(4);
  });
  it('plays Akkad Bakkad by the book', () => {
    const seq = Array.from({ length: 20 }, (_, i) => akkad(i + 1));
    expect(seq.slice(0, 6)).toEqual(['1', '2', 'Akkad', '4', 'Bakkad', 'Akkad']);
    expect(seq[14]).toBe('Akkad Bakkad');
    expect(seq[19]).toBe('Bakkad');
  });
});
