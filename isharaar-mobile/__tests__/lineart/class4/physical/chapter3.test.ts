import { describeChapter } from '../../_support/chapterChecks';
import { ANULOMA_STEPS, ASANAS, CHAPTER_3, EIGHT_LIMBS, FIVE_PARTS, HAPPINESS_CHAIN, NIYAMAS, PADAHASTA_STEPS, PRACTICE, SETU_STEPS, SHAVASANA_STEPS, YAMAS } from '@/lineart/lessons/class4/physical/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 4 physical chapter 3 pictures', () => {
  it('lists the five parts of yoga in daily life and the eight limbs in order', () => {
    expect(FIVE_PARTS.map(p => p.name.en)).toEqual(['Ahara', 'Vihara', 'Achara', 'Vichara', 'Nidra']);
    expect(EIGHT_LIMBS).toHaveLength(8);
    expect(EIGHT_LIMBS[0]?.en).toBe('Yama');
    expect(EIGHT_LIMBS[7]?.en).toBe('Samadhi');
  });
  it('has five Yamas and five Niyamas, with Satya and Santosha second', () => {
    expect(YAMAS).toHaveLength(5);
    expect(NIYAMAS).toHaveLength(5);
    expect(YAMAS[1]?.en).toBe('Satya');
    expect(NIYAMAS[1]?.en).toBe('Santosha');
  });
  it('draws the ten asanas of the year, each with a lesson of its own', () => {
    expect(ASANAS).toHaveLength(10);
    const ids = CHAPTER_3.lessons.map(l => l.id);
    ['ardha-chakrasana', 'padahastasana', 'trikonasana', 'shashankasana', 'ushtrasana', 'vakrasana', 'setubandhasana', 'uttanapadasana', 'shalabhasana', 'saral-dhanurasana'].forEach(a => expect(ids).toContain(`c4-physical-ch3-${a}`));
  });
  it('leaves out the ear-canal cleaning practice', () => {
    const text = JSON.stringify(CHAPTER_3.lessons);
    expect(text).not.toMatch(/Karnarandhra|Karnarandra|कर्णरंध्र/);
  });
  it('keeps the book numbers', () => {
    expect(PRACTICE.rounds).toBe(5);
    expect(PRACTICE.shavasanaMinutes).toBe(5);
    expect(PRACTICE.lakshyamFeet).toBe(5);
    expect(PRACTICE.kandukaTeam).toBe(5);
  });
  it('has four cards in each order and six links in the happiness story', () => {
    [PADAHASTA_STEPS, SETU_STEPS, ANULOMA_STEPS, SHAVASANA_STEPS].forEach(s => expect(s).toHaveLength(4));
    expect(HAPPINESS_CHAIN).toHaveLength(6);
  });
});
