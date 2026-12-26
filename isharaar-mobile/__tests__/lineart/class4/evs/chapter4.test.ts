import { describeChapter } from '../../_support/chapterChecks';
import { CARE, CHAPTER_4, DYE_BOIL, DYE_STEPS, FROM_NATURE, JENU_KURUBA, NATURE_FESTIVALS, PALASH, STORAGE, TUMRI } from '@/lineart/lessons/class4/evs/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 4 evs chapter 4 pictures', () => {
  it('Palash is the flame of the forest and Kesuda in Gujarat', () => {
    expect([PALASH.nickname.en, PALASH.gujarat.en]).toEqual(['Flame of the forest', 'Kesuda']);
  });

  it('the dye: collect, boil, strain, soak, dry; 1 to 2 litres for 30 to 60 minutes', () => {
    expect(DYE_STEPS).toHaveLength(5);
    expect(DYE_STEPS[2]?.en).toBe('Strain out the plant parts');
    expect([DYE_BOIL.litresFrom, DYE_BOIL.litresTo, DYE_BOIL.minFrom, DYE_BOIL.minTo]).toEqual([1, 2, 30, 60]);
  });

  it('grain is kept safe with neem leaves and cow dung; the tumri is from Uttarakhand', () => {
    expect(STORAGE.map(s => s.holder.en)).toEqual(['Earthen pot', 'Bamboo basket']);
    expect([TUMRI.name.en, TUMRI.state.en]).toEqual(['Tumri', 'Uttarakhand']);
    expect([JENU_KURUBA.state.en, JENU_KURUBA.jenu.en]).toEqual(['Karnataka', 'Honey']);
  });

  it('the three nature festivals follow the book table', () => {
    expect(NATURE_FESTIVALS.map(f => `${f.festival.en}:${f.with.en}:${f.activity.en}`)).toEqual([
      'Vat Purnima:Banyan tree:Worship',
      'Hari Jiroti:Fruit trees:Planting',
      'Kaziranga Elephant Festival:Elephant:Awareness drive',
    ]);
  });

  it('six ways to care, and three things from nature', () => {
    expect(CARE).toHaveLength(6);
    expect(FROM_NATURE.map(f => f.item.en)).toEqual(['Fruits', 'Cotton', 'Neem']);
  });
});
