import { describeChapter } from '../../_support/chapterChecks';
import { BREAD_DAYS, CHAPTER_3, GHEE_STEPS, METHODS, NEEDS, PICKLE_MONTHS, PRODUCTS, TEETH, TIFFIN_DAYS } from '@/lineart/lessons/class5/evs/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 5 evs chapter 3 pictures', () => {
  it('times the spoiled foods as the book does', () => {
    expect(TIFFIN_DAYS).toBe(3);
    expect(BREAD_DAYS).toBe(2);
    expect(PICKLE_MONTHS).toBe(2);
  });

  it('lists moisture, air and warmth as what microbes need', () => {
    expect(NEEDS.map(n => n.en)).toEqual(['Moisture', 'Air', 'Warmth']);
  });

  it('ties each way of saving food to a need it takes away', () => {
    expect(METHODS.map(m => NEEDS[m.removes]?.en)).toEqual(['Moisture', 'Air', 'Warmth', 'Air']);
  });

  it('makes ghee in four steps, ending with ghee', () => {
    expect(GHEE_STEPS).toHaveLength(4);
    expect(GHEE_STEPS[3].en).toMatch(/Ghee/);
  });

  it('orders teeth front to back with their jobs', () => {
    expect(TEETH.map(t => [t.kind, t.job.en])).toEqual([
      ['incisor', 'cut'],
      ['canine', 'tear'],
      ['premolar', 'crush'],
      ['molar', 'grind'],
    ]);
  });

  it('turns butter into ghee and juice into canned juice', () => {
    const by = (en: string) => PRODUCTS.find(p => p.item.en === en)?.product.en;
    expect(by('Butter')).toBe('Ghee');
    expect(by('Juice')).toBe('Canned juice');
    expect(by('Roti')).toBe('Khakhra');
  });
});
