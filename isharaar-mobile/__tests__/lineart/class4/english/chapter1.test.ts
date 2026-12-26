import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_1, GROUP_WORDS, PLACE_ANSWERS, PLACE_WORDS } from '@/lineart/lessons/class4/english/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 4 english chapter 1 pictures', () => {
  it('teaches the eight group words of page 3 in the book order', () => {
    expect(GROUP_WORDS.map(([g]) => g)).toEqual(['bundle', 'herd', 'pack', 'bouquet', 'grove', 'swarm', 'choir', 'bunch']);
    expect(GROUP_WORDS.map(([, of]) => of)).toEqual(['sticks', 'sheep', 'wolves', 'flowers', 'trees', 'bees', 'boys', 'keys']);
  });

  it('uses each place word of page 5 once, as the book map shows', () => {
    expect(PLACE_ANSWERS.map(([, a]) => a).sort()).toEqual([...PLACE_WORDS].sort());
    expect(PLACE_ANSWERS[3]?.[1]).toBe('between');
  });

  it('has a lesson for every group word', () => {
    const steps = CHAPTER_1.lessons.filter(l => l.id.includes('group-words')).flatMap(l => l.steps.map(s => s.id));
    expect(steps).toEqual(GROUP_WORDS.map(([g]) => g));
  });
});
