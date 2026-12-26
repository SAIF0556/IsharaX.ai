import { describeChapter } from '../../_support/chapterChecks';
import { BELA_FAMILY, FAMILY_ANIMALS, FAMILY_SIZES, HOUSE_WORK, PITTHOO_FRIENDS, REST_MINUTES, CHAPTER_1 } from '@/lineart/lessons/class3/evs/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 3 evs chapter 1 pictures', () => {
  it("Bela's family: three children, four elders and Shiru the dog", () => {
    expect(BELA_FAMILY.children.map(c => c.en)).toEqual(['Bela', 'Banku', 'Bishu']);
    expect(BELA_FAMILY.elders).toHaveLength(4);
    expect(BELA_FAMILY.pet.en).toBe('Shiru');
  });

  it('names the six animals, the five kinds of work, the five friends and the 20-minute rest', () => {
    expect(FAMILY_ANIMALS).toHaveLength(6);
    expect(HOUSE_WORK).toHaveLength(5);
    expect(PITTHOO_FRIENDS).toHaveLength(5);
    expect(REST_MINUTES).toBe(20);
  });

  it('draws the big family bigger than the small one', () => {
    expect(FAMILY_SIZES.big).toBeGreaterThan(FAMILY_SIZES.small);
  });
});
