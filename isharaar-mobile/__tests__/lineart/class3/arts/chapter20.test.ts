import { describeChapter } from '../../_support/chapterChecks';
import { ABHINAYA, ABHINAYA_YEARS_AGO, ART_FORMS, BANSURI_NEEDS, BANSURI_STEPS, CHAPTER_20, GROUP, LINKS } from '@/lineart/lessons/class3/arts/ch20';

describeChapter(CHAPTER_20);

describe('the facts behind the class 3 arts chapter 20 pictures', () => {
  it('names the four arts, the four links and the four parts of acting', () => {
    expect(ART_FORMS).toHaveLength(4);
    expect(LINKS.map(l => l.name.en)).toEqual(['Swara', 'Laya', 'Bhava', 'Taala']);
    expect(ABHINAYA.map(a => a.name.en)).toEqual(['Angika', 'Vaachika', 'Aahaarya', 'Saatvika']);
    expect(ABHINAYA_YEARS_AGO).toBe(1000);
  });

  it('keeps the paper bansuri list and steps, and groups of 4 to 5', () => {
    expect(BANSURI_NEEDS).toHaveLength(4);
    expect(BANSURI_STEPS[0].en).toMatch(/^Draw/);
    expect(BANSURI_STEPS[3].en).toMatch(/holes/);
    expect(GROUP).toEqual([4, 5]);
  });
});
