import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_16, DOUBLED, MISSIONS, WORKERS, YAAN } from '@/lineart/lessons/class3/hindi/ch16';

describeChapter(CHAPTER_16);

describe('the facts behind the class 3 hindi chapter 16 pictures', () => {
  it('lands only चंद्रयान-3', () => {
    expect(MISSIONS.map(m => m.name)).toEqual(['चंद्रयान-1', 'चंद्रयान-2', 'चंद्रयान-3']);
    expect(MISSIONS.filter(m => m.landed).map(m => m.name)).toEqual(['चंद्रयान-3']);
  });

  it('builds each यान word from its first part', () => {
    YAAN.forEach(([first, word]) => expect(word).toBe(`${first}यान`));
  });

  it('says each doubled word twice, then कर', () => {
    DOUBLED.forEach(([w, doubledWord]) => expect(doubledWord).toBe(`${w}-${w}कर`));
  });

  it('names the five workers of page 137', () => {
    expect(WORKERS.map(w => w[0])).toEqual(['कृषक', 'सैनिक', 'शिक्षक', 'चिकित्सक', 'वैज्ञानिक']);
  });
});
