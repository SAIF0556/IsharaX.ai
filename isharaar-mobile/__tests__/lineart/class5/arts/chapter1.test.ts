import { describeChapter } from '../../_support/chapterChecks';
import { BIKE_PARTS } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { BUS_STOP_NEEDS, CHAPTER_1, DRAW_STEPS, VISUAL_ELEMENTS, WHEEL_YEARS } from '@/lineart/lessons/class5/arts/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 5 arts chapter 1 pictures', () => {
  it('dates the first wheel, a potter’s wheel, to more than 5000 years ago (page 4)', () => expect(WHEEL_YEARS).toBe(5000));
  it('names the seven visual elements of page 6 in the book’s order', () => {
    expect(VISUAL_ELEMENTS.map(e => e.name.en)).toEqual(['Point', 'Line', 'Shape', 'Colour', 'Texture', 'Value', 'Space']);
  });
  it('draws a vehicle in six steps, ending with a road safety message', () => {
    expect(DRAW_STEPS).toHaveLength(6);
    expect(DRAW_STEPS[5]?.en).toMatch(/road safety/);
  });
  it('builds the puzzle bicycle from six parts and a bus stop with a roof, a bench and a ramp', () => {
    expect(BIKE_PARTS).toHaveLength(6);
    expect(BUS_STOP_NEEDS.map(n => n.en)).toEqual(expect.arrayContaining(['Roof', 'Bench', 'Ramp']));
  });
});
