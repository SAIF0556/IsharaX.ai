import { describeChapter } from '../../_support/chapterChecks';
import { CH2_GAMES, CHAPTER_2, DAMRU_STEPS, GHAR_STEPS, KABADDI_STEPS, NADAN_HITS, OG } from '@/lineart/lessons/class5/physical/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 5 physical chapter 2 pictures', () => {
  it('draws all 12 games of the chapter, OG 1 to OG 12, each as its own lesson', () => {
    expect(CH2_GAMES).toHaveLength(12);
    const titles = CHAPTER_2.lessons.map(l => l.title.en);
    for (let n = 1; n <= 12; n++) expect(titles.some(t => t.startsWith(`OG ${n}:`))).toBe(true);
    CH2_GAMES.forEach((g, i) => expect(titles).toContain(`OG ${i + 1}: ${g.en}`));
  });
  it('keeps the Jodi Baki sum right', () => {
    expect(OG.jodi.groups * OG.jodi.called + OG.jodi.left).toBe(OG.jodi.players);
  });
  it('keeps the three Nadan Panthu Kali hits and the step lists', () => {
    expect(NADAN_HITS.map(h => h.name.en)).toEqual(['Otta', 'Petta', 'Pidiyan']);
    [KABADDI_STEPS, GHAR_STEPS, DAMRU_STEPS].forEach(s => expect(s).toHaveLength(4));
    expect(OG.attakalam.seconds).toBe(30);
    expect(OG.nadan.win).toBe(10);
  });
});
