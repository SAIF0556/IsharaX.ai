import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_2, CITIES, DAMS, FLOOD_TIPS, LENGTH_KM, LENGTH_TEXT, MAP, MIXES, RANK } from '@/lineart/lessons/class5/evs/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 5 evs chapter 2 pictures', () => {
  it('makes the Godavari 1,465 km long, second after the Ganga', () => {
    expect(LENGTH_KM).toBe(1465);
    expect(LENGTH_TEXT).toBe(LENGTH_KM.toLocaleString('en-IN'));
    expect(RANK).toBe(2);
  });

  it('starts at Trimbakeshwar and names three states, three tributaries, two dams and three parks', () => {
    expect(MAP.start.en).toBe('Trimbakeshwar');
    expect(MAP.states.map(s => s.en)).toEqual(['Maharashtra', 'Telangana', 'Andhra Pradesh']);
    expect(MAP.tributaries.map(t => t.en)).toEqual(['Manjira', 'Indravati', 'Sabari']);
    expect(MAP.dams).toHaveLength(2);
    expect(MAP.parks).toHaveLength(3);
  });

  it('counts more than 900 dams', () => expect(DAMS).toBe(900));

  it('dissolves sugar but not oil', () => {
    expect(MIXES.filter(m => m.dissolves).map(m => m.name.en)).toEqual(['Sugar']);
  });

  it('groups flood tips before, during and after', () => {
    expect(Object.keys(FLOOD_TIPS)).toEqual(['before', 'during', 'after']);
  });

  it('dates the Chennai water trains to 2019 and the Bengaluru floods to 2022', () => {
    expect(CITIES.map(c => [c.city.en, c.year])).toEqual([
      ['Chennai', 2019],
      ['Bengaluru', 2022],
    ]);
  });
});
