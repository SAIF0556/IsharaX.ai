import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_19, MY_DANCE, NEIGHBOUR, NOTE_ROWS, TABLE_ROWS } from '@/lineart/lessons/class5/arts/ch19';

describeChapter(CHAPTER_19);

describe('the facts behind the class 5 arts chapter 19 pictures', () => {
  it('keeps the book’s note card and comparison table rows', () => {
    expect(NOTE_ROWS.map(r => r.en)).toEqual(['Name', 'Costume', 'Props', 'Occasion', 'Instruments']);
    expect(TABLE_ROWS.map(r => r.en)).toEqual(['Name', 'Costume', 'Main instrument', 'Props']);
  });

  it('compares Bihu with its neighbour Cheraw', () => {
    expect(MY_DANCE.region.en).toBe('Assam');
    expect(NEIGHBOUR.region.en).toBe('Mizoram');
    expect(NEIGHBOUR.props.en).toBe('Bamboo poles');
  });
});
