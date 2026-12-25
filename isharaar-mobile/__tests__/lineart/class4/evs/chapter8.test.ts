import { describeChapter } from '../../_support/chapterChecks';
import { BEFORE_PAPER, CHAPTER_8, DYE_INGREDIENTS, DYE_PARTS, FIVE_RS, FROM_TREES, PAPER_NEEDS, RECYCLE_STEPS, TURMERIC_RESULT } from '@/lineart/lessons/class4/evs/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 4 evs chapter 8 pictures', () => {
  it('paper comes from trees, and recycled paper takes five steps', () => {
    expect(FROM_TREES).toHaveLength(4);
    expect(RECYCLE_STEPS).toHaveLength(5);
    expect(PAPER_NEEDS.map(p => p.en)).toEqual(['Many trees', 'Lots of water', 'Lots of energy']);
  });

  it('natural colours: four ingredients, turmeric gives a dull yellow, dyes come from five plant parts', () => {
    expect(DYE_INGREDIENTS.map(d => d.en)).toEqual(['Turmeric', 'Spinach', 'Beetroot', 'Henna']);
    expect([TURMERIC_RESULT.colour.en, TURMERIC_RESULT.brightness.en]).toEqual(['Yellow', 'Dull']);
    expect(DYE_PARTS.map(d => d.en)).toEqual(['Leaf', 'Flower', 'Root', 'Seed', 'Stem']);
  });

  it('writing before paper and the 5Rs follow the book', () => {
    expect(BEFORE_PAPER).toHaveLength(4);
    expect(FIVE_RS.map(f => f.r.en)).toEqual(['Refuse', 'Reduce', 'Reuse', 'Repurpose', 'Recycle']);
  });
});
