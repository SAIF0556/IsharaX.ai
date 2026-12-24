import { describeChapter } from '../../_support/chapterChecks';
import {
  BASKETS,
  CHAPTER_5,
  DESCRIBED,
  DOING_WORDS,
  FRUIT_RIDDLES,
  MANGO_KINDS,
  NAMING_WORDS,
  PLANTING_TOOLS,
  SOWING_STEPS,
  STONE_FRUITS,
  YEARS_TO_FRUIT,
  basketOf,
} from '@/lineart/lessons/class3/hindi/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 3 hindi chapter 5 pictures', () => {
  it('keeps पिताजी’s four or five years (page 35)', () => {
    expect(YEARS_TO_FRUIT).toEqual({ min: 4, max: 5 });
  });

  it('sows in eight steps, digging before the stone and water last (page 39)', () => {
    expect(SOWING_STEPS).toHaveLength(8);
    const at = (word: string) => SOWING_STEPS.findIndex(([, h]) => h.includes(word));
    expect(at('खोदा')).toBeLessThan(at('खाद'));
    expect(at('खाद')).toBeLessThan(at('गुठली'));
    expect(at('गुठली')).toBeLessThan(at('पानी डाला'));
  });

  it('puts every word of the page 40 list in exactly one basket', () => {
    const all = Object.values(BASKETS).flat();
    expect(all).toHaveLength(18);
    expect(new Set(all).size).toBe(18);
    expect(basketOf('मूली')).toBe('सब्ज़ी');
    expect(basketOf('मकई')).toBe('अनाज');
    expect(basketOf('लीची')).toBe('फल');
  });

  it('keeps the word lists apart', () => {
    expect(DESCRIBED).toHaveLength(6);
    STONE_FRUITS.with.forEach(f => expect(STONE_FRUITS.without as readonly string[]).not.toContain(f));
    DOING_WORDS.forEach(w => expect(w.endsWith('ना')).toBe(true));
    expect(NAMING_WORDS).toContain('सौरभ');
    PLANTING_TOOLS.useful.forEach(t => expect(PLANTING_TOOLS.notUseful as readonly string[]).not.toContain(t));
    expect(MANGO_KINDS.slice(0, 3)).toEqual(['दशहरी', 'सिंदूरी', 'चौसा']);
    expect(FRUIT_RIDDLES).toEqual(['अनार', 'तरबूज']);
  });
});
