import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_1, CHAINS, GLASS_ML, GROUNDS, LANDFORMS, PARTS, PLACES, RIVERS, SPOON_ML, SUN_DAYS } from '@/lineart/lessons/class5/evs/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 5 evs chapter 1 pictures', () => {
  it('compares all water to a 200 ml glass and freshwater to a 5 ml spoon', () => {
    expect(GLASS_ML).toBe(200);
    expect(SPOON_ML).toBe(5);
    expect(PARTS).toBe(40);
  });

  it('leaves water in the sun for three days', () => expect(SUN_DAYS).toBe(3));

  it('lets only the green lawn soak in the rain', () => {
    expect(GROUNDS.filter(g => g.soaks).map(g => g.name.en)).toEqual(['Green lawn']);
  });

  it('sends the Godavari and Ganga to the Bay of Bengal and the Narmada to the Arabian Sea', () => {
    const table = RIVERS.filter(r => r.inTable);
    expect(table.map(r => [r.name.en, r.sea])).toEqual([
      ['Godavari', 'bay'],
      ['Narmada', 'arabian'],
      ['Ganga', 'bay'],
    ]);
  });

  it('labels the ten landforms of the picture', () => expect(LANDFORMS).toHaveLength(10));

  it('places the boxed facts in their states', () => {
    expect(PLACES.map(p => p.state.en)).toEqual(['Jammu and Kashmir', 'Gujarat', 'Rajasthan', 'Manipur', 'Maharashtra']);
  });

  it('draws two food chains, the first ending with the pond heron', () => {
    expect(CHAINS[0]?.map(c => c.en)).toEqual(['Small fish', 'Big fish', 'Pond heron']);
    expect(CHAINS[1]).toHaveLength(4);
  });
});
