import { describeChapter } from '../../_support/chapterChecks';
import { ASANAS, BASIC_POSTURES, CHAPTER_7, MIND_GAME_EVERY, mindGameSay, OM_PARTS, OM_ROUNDS, PALMING_SECONDS } from '@/lineart/lessons/class3/physical/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 3 physical chapter 7 pictures', () => {
  it('has four basic postures, each with a Sthiti and a Vishranti', () => {
    expect(BASIC_POSTURES.map(p => p.kind.en)).toEqual(['Standing', 'Sitting', 'Prone', 'Supine']);
    expect(BASIC_POSTURES.map(p => p.vishranti.en)).toEqual(['Shithila Tadasana', 'Shithila Dandasana', 'Makarasana', 'Shavasana']);
  });
  it('teaches the five Class 3 asanas, each from a basic posture, with one lesson each', () => {
    expect(ASANAS).toHaveLength(5);
    ASANAS.forEach(a => expect(BASIC_POSTURES[a.from]).toBeDefined());
    expect(CHAPTER_7.lessons.filter(l => l.section === 'asanas')).toHaveLength(ASANAS.length);
  });
  it('feels Om low to high: tummy, chest, head, for five rounds', () => {
    expect(OM_PARTS.map(p => p.sound).join('')).toBe('AUM');
    expect(OM_PARTS.map(p => p.place)).toEqual(['lower tummy', 'chest', 'head']);
    expect(OM_ROUNDS).toBe(5);
  });
  it('palms the eyes for 10 to 15 seconds', () => expect(PALMING_SECONDS).toEqual({ min: 10, max: 15 }));
  it('says Bharat on every multiple of five in the Mind Game', () => {
    expect(MIND_GAME_EVERY).toBe(5);
    expect([4, 5, 6, 10, 15].map(mindGameSay)).toEqual(['4', 'Bharat', '6', 'Bharat', 'Bharat']);
  });
});
