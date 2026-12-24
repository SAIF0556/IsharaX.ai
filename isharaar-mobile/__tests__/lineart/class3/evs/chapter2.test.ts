import { describeChapter } from '../../_support/chapterChecks';
import { BUS_NUMBER, CHAPTER_2, CLOSER_HOUSE, KUMBH, SKETCH, TICKET_TOTAL, TICKETS, toParade } from '@/lineart/lessons/class3/evs/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 3 evs chapter 2 pictures', () => {
  it('bus 401 and five full plus four half tickets: nine people', () => {
    expect(BUS_NUMBER).toBe(401);
    expect(TICKETS).toEqual({ full: 5, half: 4 });
    expect(TICKET_TOTAL).toBe(9);
  });

  it('the Kumbh Mela: every 12 years, four cities and four rivers', () => {
    expect(KUMBH.years).toBe(12);
    expect(KUMBH.cities.map(c => c.en)).toEqual(['Haridwar', 'Prayagraj', 'Nashik', 'Ujjain']);
    expect(KUMBH.rivers).toHaveLength(4);
  });

  it("our sketch map puts Nita and Radha's house closer to the parade ground", () => {
    expect(CLOSER_HOUSE).toBe(2);
    expect(toParade(SKETCH.above[2].x)).toBeLessThan(toParade(SKETCH.above[0].x));
  });
});
