import { describeChapter } from '../../_support/chapterChecks';
import { NAVAGUNJARA_PARTS } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { BEING_QUESTIONS, CHAPTER_4, IDEAL_COLUMNS, IDEAL_ROWS, NAVAGUNJARA, NAVAGUNJARA_LEGS } from '@/lineart/lessons/class5/arts/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 5 arts chapter 4 pictures', () => {
  it('names the nine parts of Navagunjara in the book’s numbering (page 34)', () => {
    expect(NAVAGUNJARA.map(n => n.part)).toEqual([...NAVAGUNJARA_PARTS]);
    expect(new Set(NAVAGUNJARA.map(n => n.being.en)).size).toBe(9);
  });
  it('gives the parts to the right beings', () => {
    const being = Object.fromEntries(NAVAGUNJARA.map(n => [n.part, n.being.en]));
    expect(being).toMatchObject({ crown: 'Rooster', beak: 'Parrot', neck: 'Peacock', hump: 'Bull', belly: 'Lion', frontLeg: 'Elephant', leftHind: 'Tiger', tail: 'Snake' });
  });
  it('stands Navagunjara on three legs (page 33)', () => expect(NAVAGUNJARA_LEGS).toBe(3));
  it('builds the ideal-being table of four columns and four rows (page 35)', () => {
    expect(IDEAL_COLUMNS.map(c => c.en)).toEqual(['Person', 'Animal', 'Plant', 'Object']);
    expect(IDEAL_ROWS).toHaveLength(4);
  });
  it('lists the six questions friends ask (page 38)', () => expect(BEING_QUESTIONS).toHaveLength(6));
});
