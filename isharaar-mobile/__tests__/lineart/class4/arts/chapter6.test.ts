import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_6,
  COSTUME_PARTS,
  IMAGINATION_WAYS,
  OBJECT_SCENE_STEPS,
  PANCHATANTRA_GROUP,
  PLAN_MINUTES,
  SCENE_POINTS,
  STORY_YEARS_AGO,
  THEMES,
} from '@/lineart/lessons/class4/arts/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 4 arts chapter 6 pictures', () => {
  it('sets the Chitrapur play about 500 years ago', () => expect(STORY_YEARS_AGO).toBe(500));
  it('makes the costume from three kinds of natural things', () => expect(COSTUME_PARTS).toHaveLength(3));
  it('plays the Panchatantra exercise in groups of five (Activity 6.1)', () => expect(PANCHATANTRA_GROUP).toBe(5));
  it('adds children to the object scene one at a time (Activity 6.2)', () => expect(OBJECT_SCENE_STEPS).toHaveLength(4));
  it('names two ways imagination works in theatre', () => expect(IMAGINATION_WAYS).toHaveLength(2));
  it('gives four points for visualising a scene (Activity 6.3)', () => expect(SCENE_POINTS).toHaveLength(4));
  it('lists five broad themes and five minutes to plan', () => {
    expect(THEMES.map(t => t.en)).toEqual(['Fear', 'Anger', 'Nature', 'School', 'Travel']);
    expect(PLAN_MINUTES).toBe(5);
  });
});
