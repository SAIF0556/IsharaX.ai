import { describeChapter } from '../../_support/chapterChecks';
import { ATM_FULL, BUDGET, BUDGET_SPEND, CHAPTER_2, COMMUNICATION, LETTER_PATH, NAVYA_MAP, POLICE_STATION, PUBLIC_PLACES } from '@/lineart/lessons/class4/evs/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 4 evs chapter 2 pictures', () => {
  it('communication moves from drums and carvings to the internet, in the book order', () => {
    expect(COMMUNICATION.map(c => c.en)).toEqual(['Drums and rock carvings', 'Messengers and pigeons', 'Postal service', 'Telephone, radio and TV', 'Mobile phones and internet']);
  });

  it('a letter goes from the postbox through the postman and the post office', () => {
    expect(LETTER_PATH).toHaveLength(5);
    expect(LETTER_PATH[1]?.en).toBe('Drop it in the postbox');
    expect(LETTER_PATH[2]?.en).toBe('Postman takes it');
  });

  it('ATM is Automated Teller Machine; the police station example has three entries', () => {
    expect(ATM_FULL).toBe('Automated Teller Machine');
    expect(POLICE_STATION.map(p => p.en)).toEqual(['Police officers', 'Constables', 'Patrolling jeep']);
    expect(PUBLIC_PLACES.map(p => p.en)).toEqual(['Hospital', 'Bank', 'Post office', 'Police station', 'Library', 'Bus station']);
  });

  it("Navya's map: hospital north, chemist east, post office south, bakery west", () => {
    expect([NAVYA_MAP.N.en, NAVYA_MAP.E.en, NAVYA_MAP.S.en, NAVYA_MAP.W.en]).toEqual(['Hospital', 'Chemist', 'Post office', 'Bakery']);
  });

  it('the budget example adds up', () => {
    expect(BUDGET.total).toBe(100);
    expect(BUDGET_SPEND + BUDGET.save).toBe(BUDGET.total);
  });
});
