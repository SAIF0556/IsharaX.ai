import { describeChapter } from '../../_support/chapterChecks';
import { ACTIVITIES, CHAPTER_6, GRAIN_HELPERS, GRAIN_JOURNEY, HABITS, MINDFUL_STEPS, NO_SLEEP, SLEEP_FEELINGS, THANKS_FESTIVALS } from '@/lineart/lessons/class4/evs/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 4 evs chapter 6 pictures', () => {
  it('the grain goes from sowing to eating, helped by water, soil, sunlight, farmers and sellers', () => {
    expect(GRAIN_JOURNEY[0].en).toBe('Sow the seeds');
    expect(GRAIN_JOURNEY[5].en).toBe('Eat it');
    expect(GRAIN_HELPERS.nature.map(n => n.en)).toEqual(['Water', 'Soil', 'Sunlight']);
    expect(GRAIN_HELPERS.people.map(n => n.en)).toEqual(['Farmers', 'Sellers']);
  });

  it('five festivals thank nature for food', () => {
    expect(THANKS_FESTIVALS.map(f => f.en)).toEqual(['Makar Sankranti', 'Akshay Tritiya', 'Raja Utsav', 'Onam', 'Lohri']);
  });

  it('mindful eating has six steps; four activities keep us strong', () => {
    expect(MINDFUL_STEPS).toHaveLength(6);
    expect(ACTIVITIES.map(a => a.en)).toEqual(['Running', 'Jumping', 'Cycling', 'Skipping']);
  });

  it('sleep feelings, the cost of too little sleep and the daily habits follow the book', () => {
    expect(SLEEP_FEELINGS.map(s => s.en)).toEqual(['Felt fresh', 'Lazy', 'Sleepy']);
    expect(NO_SLEEP.map(s => s.en)).toEqual(['Tired', 'Sleepy', 'Irritable']);
    expect(HABITS).toHaveLength(7);
  });
});
