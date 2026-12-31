import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_9,
  CLASS_OF,
  COMPARE,
  CRITICS_CORNERS,
  FOLK_FORMS,
  GROUP_SIZE,
  PIECE_MINUTES,
  REVIEW_POINTERS,
} from '@/lineart/lessons/class5/arts/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 5 arts chapter 9 pictures', () => {
  it('lists fourteen folk theatre forms, three each in the west, north, south and east (page 85)', () => {
    expect(FOLK_FORMS).toHaveLength(14);
    (['west', 'north', 'south', 'east'] as const).forEach(r => expect(FOLK_FORMS.filter(f => f.region === r)).toHaveLength(3));
    expect(FOLK_FORMS.find(f => f.name.en === 'Yakshagana')?.states.en).toBe('Karnataka');
    expect(FOLK_FORMS.find(f => f.name.en === 'Therukoothu')?.states.en).toBe('Tamil Nadu');
  });
  it('reviews with five pointers and six corners (pages 86-87)', () => {
    expect(REVIEW_POINTERS).toHaveLength(5);
    expect(CRITICS_CORNERS).toHaveLength(6);
  });
  it('makes groups of 3-5, about 6 in a class of 30, each with a 3-minute piece (page 87)', () => {
    expect(GROUP_SIZE).toEqual([3, 5]);
    expect(CLASS_OF).toEqual({ students: 30, groups: 6 });
    expect(PIECE_MINUTES).toBe(3);
  });
  it('compares 5 actors with 12 (page 89)', () => expect(COMPARE.actors).toEqual({ they: 5, we: 12 }));
});
