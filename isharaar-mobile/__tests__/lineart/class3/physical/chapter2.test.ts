import { describeChapter } from '../../_support/chapterChecks';
import { BOX_TEAM, CH2_GAMES, CHAPTER_2, KICK_STEPS, RECEIVE_STEPS } from '@/lineart/lessons/class3/physical/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 3 physical chapter 2 pictures', () => {
  it('kicks and receives in 4 steps each', () => {
    expect(KICK_STEPS).toHaveLength(4);
    expect(RECEIVE_STEPS).toHaveLength(4);
  });
  it('covers the six book games BM 7 to BM 12, one lesson each', () => {
    expect(CH2_GAMES).toHaveLength(6);
    expect(CHAPTER_2.lessons.filter(l => l.section === 'games')).toHaveLength(CH2_GAMES.length);
  });
  it('plays Flick in the Box in teams of four', () => expect(BOX_TEAM).toBe(4));
});
