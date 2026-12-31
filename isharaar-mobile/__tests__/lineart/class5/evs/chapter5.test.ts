import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_5, DANCES, FLAG, FREEDOM_YEAR, MANGO, REPUBLIC_YEAR, STATUE_OF_UNITY_M } from '@/lineart/lessons/class5/evs/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 5 evs chapter 5 pictures', () => {
  it('reads the flag from saffron at the top to green at the bottom', () => {
    expect(FLAG[0].part.en).toMatch(/Saffron/);
    expect(FLAG[3].part.en).toMatch(/Green/);
    expect(FLAG[1].means.en).toBe('Peace and truth');
  });

  it('puts freedom before the Constitution', () => {
    expect(FREEDOM_YEAR).toBe(1947);
    expect(REPUBLIC_YEAR).toBe(1950);
  });

  it('keeps the book example for mango in Tamil', () => {
    expect(MANGO.find(m => m.lang.en === 'Tamil')?.word.en).toBe('Mampalam');
  });

  it('pairs Kathakali with Kerala', () => {
    expect(DANCES.find(x => x.dance.en === 'Kathakali')?.state.en).toBe('Kerala');
  });

  it('gives the Statue of Unity height in metres', () => expect(STATUE_OF_UNITY_M).toBe(182));
});
