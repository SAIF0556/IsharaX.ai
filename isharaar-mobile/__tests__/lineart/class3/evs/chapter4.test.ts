import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_4, DALS, FRIENDS, GRAINS, JAMUN_STAGES, KINDS, PARTS, SMELLY_LEAVES } from '@/lineart/lessons/class3/evs/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 3 evs chapter 4 pictures', () => {
  it('Gopu, Simmi and Raj; the jamun goes white flowers, green, red, purple', () => {
    expect(FRIENDS.map(f => f.en)).toEqual(['Gopu', 'Simmi', 'Raj']);
    expect(JAMUN_STAGES.map(s => s.en)).toEqual(['White', 'Green', 'Red', 'Purple']);
  });

  it("keeps the book's examples for each kind of plant", () => {
    expect(KINDS.tree.examples).toHaveLength(8);
    expect(KINDS.shrub.examples.map(e => e.en)).toContain('Tulsi');
    expect(KINDS.herb.examples.map(e => e.en)).toEqual(['Mint', 'Tomato', 'Coriander', 'Mustard']);
    expect(KINDS.climber.examples.map(e => e.en)).toContain('Money plant');
    expect(KINDS.creeper.examples.map(e => e.en)).toEqual(['Watermelon', 'Pumpkin']);
  });

  it('four dals from shrubs, five grains from grasses, six plant parts, five smelly leaves', () => {
    expect(DALS).toHaveLength(4);
    expect(GRAINS).toHaveLength(5);
    expect(PARTS.map(p => p.en)).toEqual(['Roots', 'Stem', 'Leaf', 'Flower', 'Fruit', 'Seed']);
    expect(SMELLY_LEAVES).toHaveLength(5);
  });
});
