import { readingLines, readingOrder } from '@/features/scanner/readingOrder';

const box = (text: string, x: number, y: number, width = 40, height = 20) => ({ text, x, y, width, height });

describe('readingOrder (held camera picture)', () => {
  it('puts boxes carried over from an earlier frame back in their place', () => {
    // The tracker's order: this frame's words, then a word missing from it at the end.
    const tracked = [box('Plants', 10, 10), box('food.', 110, 12), box('They', 10, 50), box('make', 60, 11)];
    expect(readingOrder(tracked).map(b => b.text)).toEqual(['Plants', 'make', 'food.', 'They']);
  });

  it('keeps a slightly tilted line together and separate lines apart', () => {
    const tilted = [box('a', 10, 10), box('b', 60, 14), box('c', 110, 18), box('d', 10, 42), box('e', 60, 46)];
    expect(readingLines(tilted).map(line => line.map(b => b.text))).toEqual([
      ['a', 'b', 'c'],
      ['d', 'e'],
    ]);
  });

  it('reads Hindi left to right like English', () => {
    expect(readingOrder([box('है।', 120, 10), box('पौधा', 10, 10), box('हरा', 60, 10)]).map(b => b.text)).toEqual([
      'पौधा',
      'हरा',
      'है।',
    ]);
  });

  it('leaves out boxes with no size and copes with nothing', () => {
    expect(readingOrder([box('x', 0, 0, 0, 10), box('ok', 5, 5)]).map(b => b.text)).toEqual(['ok']);
    expect(readingOrder([])).toEqual([]);
  });
});
