import { describeChapter } from '../../_support/chapterChecks';
import { ANT_JOBS, BEE_JOBS, BRIDGE, CHAPTER_1, GROUPS, HELPERS, KHETALA, RIDDLES, URUKA, VAN_MAHOTSAV, VAN_MAHOTSAV_DAYS, WORKERS } from '@/lineart/lessons/class4/evs/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 4 evs chapter 1 pictures', () => {
  it('Van Mahotsav runs from 1 to 7 July: 7 days', () => {
    expect([VAN_MAHOTSAV.from, VAN_MAHOTSAV.to, VAN_MAHOTSAV.month.en]).toEqual([1, 7, 'July']);
    expect(VAN_MAHOTSAV_DAYS).toBe(7);
  });

  it('the helping hands and the celebration groups follow the book', () => {
    expect(HELPERS.map(h => h.name.en)).toEqual(['Sheela', 'Sameer', 'Babita', 'Noor']);
    expect(GROUPS.map(g => g.en)).toEqual(['Cleaning', 'Planting', 'Watering', 'Cooking']);
    expect(WORKERS.filter(w => w.printed).map(w => `${w.worker.en}:${w.tool.en}`)).toEqual(['Mason:Trowel']);
  });

  it('the Kanker bridge was built in 2024 in 2 days', () => {
    expect([BRIDGE.town.en, BRIDGE.state.en, BRIDGE.river.en]).toEqual(['Kanker', 'Chhattisgarh', 'Chinar']);
    expect([BRIDGE.year, BRIDGE.days]).toEqual([2024, 2]);
  });

  it('ants and bees each have three jobs; Uruka is on 14 January in Assam; Khetala are in Sikkim', () => {
    expect(ANT_JOBS).toHaveLength(3);
    expect(BEE_JOBS).toHaveLength(3);
    expect([URUKA.day, URUKA.month.en, URUKA.state.en, URUKA.hut.en]).toEqual([14, 'January', 'Assam', 'Bhela Ghar']);
    expect(KHETALA.state.en).toBe('Sikkim');
  });

  it('the four riddles are a bus stop, a post office, a market and a park', () => {
    expect(RIDDLES.map(r => r.en)).toEqual(['Bus stop', 'Post office', 'Market', 'Park']);
  });
});
