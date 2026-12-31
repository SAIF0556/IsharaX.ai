import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { A_ROWS, article, CHAPTER_1, COLOURS, PARTS, WHEELS } from '@/lineart/lessons/class2/english/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 2 english chapter 1 pictures', () => {
  it('colours the bicycle as the poem does: red bicycle, blue seat, black tyres and pedals', () => {
    expect(COLOURS).toEqual({ bicycle: 'red', seat: 'blue', tyres: 'black', pedals: 'black' });
  });

  it("names the seven parts of the book's help box", () => {
    expect(PARTS).toEqual(['seat', 'pedal', 'wheel', 'bell', 'handle', 'carrier', 'brake']);
  });

  it('gives a bicycle 2 wheels and a tricycle 3', () => {
    expect(WHEELS).toEqual({ bicycle: 2, tricycle: 3 });
  });

  it('has a picture for every word of page 4, and every word has the letter a', () => {
    A_ROWS.flat().forEach(word => {
      expect(hasPic(word)).toBe(true);
      expect(word).toContain('a');
    });
  });

  it('writes an before ant, axe and apple, and a before the rest', () => {
    expect(A_ROWS[0]?.map(article)).toEqual(['an', 'an', 'an']);
    expect([...(A_ROWS[1] ?? []), ...(A_ROWS[2] ?? [])].map(article)).toEqual(['a', 'a', 'a', 'a', 'a', 'a']);
  });
});
