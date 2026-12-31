import { describeChapter } from '../../_support/chapterChecks';
import { ASHTANGA, CHAPTER_6, CLASS3_NIYAMA, CLASS3_YAMA, NIYAMAS, WASH_STEPS, WASH_TIMES, YAMAS } from '@/lineart/lessons/class3/physical/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 3 physical chapter 6 pictures', () => {
  it('names the eight parts of Ashtanga Yoga, starting with Yama and Niyama', () => {
    expect(ASHTANGA).toHaveLength(8);
    expect(ASHTANGA.slice(0, 2).map(p => p.en)).toEqual(['Yama', 'Niyama']);
    expect(ASHTANGA[7]?.en).toBe('Samadhi');
  });
  it('has five Yamas and five Niyamas; Class 3 learns Ahimsa and Shaucha', () => {
    expect(YAMAS).toHaveLength(5);
    expect(NIYAMAS).toHaveLength(5);
    expect(CLASS3_YAMA).toBe('Ahimsa');
    expect(CLASS3_NIYAMA).toBe('Shaucha');
  });
  it('washes hands at the four book times, in four steps ending with drying', () => {
    expect(WASH_TIMES).toHaveLength(4);
    expect(WASH_STEPS[0]).toBe('wet');
    expect(WASH_STEPS[WASH_STEPS.length - 1]).toBe('dry');
  });
});
