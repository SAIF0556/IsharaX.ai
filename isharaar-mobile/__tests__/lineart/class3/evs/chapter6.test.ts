import { describeChapter } from '../../_support/chapterChecks';
import { ACTS, ANIMALS_HELP_PLANTS, ANT_FOOD_GAP_FEET, ANT_FOODS, CHAPTER_6, LEGS, MANGO_TREE_HOME, MILK_FROM, PLANT_USES, WAGTAILS } from '@/lineart/lessons/class3/evs/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 3 evs chapter 6 pictures', () => {
  it('plants give seven things, and the mango tree is home to birds, squirrels and monkeys', () => {
    expect(PLANT_USES.map(u => u.en)).toEqual(['Shade', 'Shelter for animals', 'Wood', 'Medicine', 'Fibre', 'Fruit', 'Fresh air']);
    expect(MANGO_TREE_HOME.map(a => a.en)).toEqual(['Birds', 'Squirrels', 'Monkeys']);
  });

  it('milk comes from cows, buffaloes and goats; animals spread seeds and make soil fertile', () => {
    expect(MILK_FROM.map(a => a.en)).toEqual(['Cows', 'Buffaloes', 'Goats']);
    expect(ANIMALS_HELP_PLANTS).toHaveLength(2);
  });

  it('the ants get three kinds of food, one foot apart', () => {
    expect(ANT_FOODS.map(f => f.kind.en)).toEqual(['Sweet', 'Fried', 'Cooked']);
    expect(ANT_FOOD_GAP_FEET).toBe(1);
  });

  it('Gopa acts a frog and Sukhiya a peepal tree; legs go 2, 4, 6, 8', () => {
    expect(ACTS.map(a => `${a.actor.en}:${a.card.en}`)).toEqual(['Gopa:Frog', 'Sukhiya:Peepal tree']);
    expect(LEGS.map(l => l.legs)).toEqual([2, 4, 6, 8]);
  });

  it('the Grey Wagtails come to Valparai in Tamil Nadu from the mountains', () => {
    expect(WAGTAILS.town.en).toBe('Valparai');
    expect(WAGTAILS.state.en).toBe('Tamil Nadu');
    expect(WAGTAILS.from.en).toBe('The mountains');
  });
});
