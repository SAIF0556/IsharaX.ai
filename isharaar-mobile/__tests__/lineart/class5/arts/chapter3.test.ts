import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_3, CONDUCTOR_DAY, EMOTICONS, MY_DAY, PUPPET_STATES, STORY_PEOPLE } from '@/lineart/lessons/class5/arts/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 5 arts chapter 3 pictures', () => {
  it('lists the seven states of page 26 where shadow puppetry lives on', () => {
    expect(PUPPET_STATES.map(s => s.en)).toEqual(['Andhra Pradesh', 'Telangana', 'Odisha', 'Tamil Nadu', 'Kerala', 'Karnataka', 'Maharashtra']);
  });
  it('types the four emoticons of page 28 and pairs each with its face', () => {
    expect(EMOTICONS.map(e => [e.keys, e.face])).toEqual([
      [':-)', 'smile'],
      [':-(', 'sad'],
      [';-)', 'wink'],
      [':-P', 'tongue'],
    ]);
  });
  it('asks about four moments of a day and storyboards a day in four frames', () => {
    expect(MY_DAY).toHaveLength(4);
    expect(CONDUCTOR_DAY).toHaveLength(4);
  });
  it('suggests five people for the storyboard, the bus conductor among them', () => {
    expect(STORY_PEOPLE).toHaveLength(5);
    expect(STORY_PEOPLE.map(p => p.en)).toContain('Bus conductor');
  });
});
