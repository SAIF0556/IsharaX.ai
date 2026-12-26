import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { BOUGHT, CHAPTER_11, CL_WORDS, FL_WORDS, PARTS, THREW } from '@/lineart/lessons/class2/english/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 2 english chapter 11 pictures', () => {
  it('has Anju buy a bag and Farida a water bottle, then groundnuts and juice together', () => {
    expect(BOUGHT.Anju).toBe('bag');
    expect(BOUGHT.Farida).toBe('water bottle');
    expect(BOUGHT.together).toEqual(['packet of groundnuts', 'bottle of juice']);
  });

  it('has only the monkey use the dustbin at first', () => {
    expect(THREW.filter(([, , where]) => where === 'dustbin').map(([who]) => who)).toEqual(['monkey']);
  });

  it('breaks each word into parts that join back into the word', () => {
    expect(PARTS.map(p => p.join(''))).toEqual(['market', 'monkey', 'packet', 'dustbin', 'classroom', 'Anju', 'banana', 'Farida']);
  });

  it('draws every fl and cl word', () => {
    FL_WORDS.forEach(word => expect(word.startsWith('fl') && hasPic(word)).toBe(true));
    CL_WORDS.forEach(word => expect(word.startsWith('cl') && hasPic(word)).toBe(true));
    ['dustbin', 'bench', 'groundnut', 'peel', 'packet', 'juice', 'monkey'].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
