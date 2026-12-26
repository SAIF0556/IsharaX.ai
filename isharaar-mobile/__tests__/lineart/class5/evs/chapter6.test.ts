import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_6, MANGO_TYPES, PROTECTED_AREAS, ROUTE, SEA_ANIMALS, SEVEN_SISTERS } from '@/lineart/lessons/class5/evs/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 5 evs chapter 6 pictures', () => {
  it('starts at the islands and ends at Kanyakumari', () => {
    expect(ROUTE[0].en).toMatch(/Andaman/);
    expect(ROUTE[4].en).toBe('Kanyakumari');
  });

  it('names seven sister states', () => expect(SEVEN_SISTERS).toHaveLength(7));

  it('gives each sea animal a feature', () => {
    expect(SEA_ANIMALS.find(a => a.name.en === 'Octopus')?.fact.en).toMatch(/Eight arms/);
  });

  it('keeps the survey and protected-area counts', () => {
    expect(MANGO_TYPES).toBe(200);
    expect(PROTECTED_AREAS).toBe(50);
  });
});
