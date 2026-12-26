import { describeChapter } from '../../_support/chapterChecks';
import { groupsSentence, numberName } from '@/lineart/gen/class1/maths/pictures8';
import { CH8, CHAPTER_8 } from '@/lineart/lessons/class1/maths/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 1 maths chapter 8 pictures', () => {
  it("uses the book's numbers: Simran's 23 oranges and the board rows 41 to 60", () => {
    expect(CH8.simran).toBe(23);
    expect(CH8.board.rows).toEqual([51, 41]);
    expect(CH8.board.gaps.every(n => n >= 41 && n <= 60)).toBe(true);
  });

  it('writes groups of 10 that add back to the number', () => {
    [CH8.simran, ...CH8.boxes, ...CH8.garlands, ...CH8.bundles, ...CH8.big].forEach(n => {
      const s = groupsSentence(n, 'bundle').en;
      const [tens = 0] = s.split(' ').map(Number);
      const more = s.includes('+') ? Number(s.split('+ ')[1]?.split(' ')[0]) : 0;
      expect(10 * tens + more).toBe(n);
    });
  });

  it('names numbers in both languages, with a name for every number 1 to 100', () => {
    expect(numberName(21).en).toBe('Twenty-one');
    expect(numberName(45).hi).toBe('पैंतालीस');
    expect(numberName(99).hi).toBe('निन्यानवे');
    expect(numberName(100).hi).toBe('सौ');
    const names = Array.from({ length: 100 }, (_, i) => numberName(i + 1));
    names.forEach(n => {
      expect(n.en.length).toBeGreaterThan(2);
      expect(n.hi.length).toBeGreaterThan(1);
    });
    expect(new Set(names.map(n => n.hi)).size).toBe(100);
    expect(new Set(names.map(n => n.en)).size).toBe(100);
  });
});
