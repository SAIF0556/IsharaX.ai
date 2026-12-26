import { describeChapter } from '../../_support/chapterChecks';
import { CHAINS, CHAPTER_20, COUNT_TO, FOUND, FOUND_BY_JEET, firstOf, lastLetter } from '@/lineart/lessons/class2/hindi/ch20';

describeChapter(CHAPTER_20);

describe('the facts behind the class 2 hindi chapter 20 pictures', () => {
  it('counts to a hundred and finds four children', () => {
    // Page 96: Jeet counts to सौ. Pages 97-99: Mohit, Babli, Maria and Simran are found; Nazia finds Jeet.
    expect(COUNT_TO).toBe(100);
    expect(FOUND.map(([who]) => who)).toEqual(['मोहित', 'बबली', 'मारिया', 'सिमरन']);
    expect(FOUND_BY_JEET).toBe(4);
  });

  it('builds every word chain by last and first letter', () => {
    // Page 102 starts खेल, लड्डू, डफली; the rest of each chain is ours.
    expect(CHAINS[0].slice(0, 3)).toEqual(['खेल', 'लड्डू', 'डफली']);
    CHAINS.forEach(chain => {
      chain.slice(1).forEach((word, i) => expect(firstOf(word)).toBe(lastLetter(chain[i] ?? '')));
    });
  });
});
