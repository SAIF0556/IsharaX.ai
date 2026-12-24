import { describeChapter } from '../../_support/chapterChecks';
import { AFTER_RAIN, CATERPILLAR_ORDER, CHAPTER_5, ON_TOP, SOIL_PARTS, SPOT, SUMA_MINUTES, USES } from '@/lineart/lessons/class3/evs/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 3 evs chapter 5 pictures', () => {
  it('soil is made of broken rocks, old leaves, roots and stems, and insects', () => {
    expect(SOIL_PARTS).toHaveLength(4);
    expect(ON_TOP.map(a => a.en)).toEqual(['Ants', 'Termites', 'Small beetles', 'Grasshoppers']);
    expect(AFTER_RAIN.map(a => a.en)).toEqual(['Earthworms', 'Millipedes']);
  });

  it('animals use plants for food (camel, monkey, sunbird, caterpillar) and for homes and rest', () => {
    expect(USES.filter(u => u.food).map(u => u.animal.en)).toEqual(['Camel', 'Monkey', 'Sunbird', 'Caterpillar']);
    expect(USES.filter(u => !u.food).map(u => u.animal.en)).toEqual(['Owl', 'Crow', 'Tailorbird', 'Bat']);
  });

  it("Suma watches for 10 minutes; the caterpillar's five changes end with flying away", () => {
    expect(SUMA_MINUTES).toBe(10);
    expect(CATERPILLAR_ORDER).toHaveLength(5);
    expect(CATERPILLAR_ORDER[4]?.en).toBe('It flies away gently');
    expect(SPOT).toHaveLength(4);
  });
});
