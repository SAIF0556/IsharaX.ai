import { describeChapter } from '../../_support/chapterChecks';
import { cellsOf, readCells } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { CHAPTER_11, FAITHS, GRID, HIDDEN, JOINED, MAP, MEANINGS, NUMBERS, TRIP, UNCHANGED, WONDER, numberWord } from '@/lineart/lessons/class5/hindi/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 5 hindi chapter 11 pictures', () => {
  it('keeps the trip as the book tells it', () => {
    expect(TRIP.caves).toBe(29);
    expect(TRIP.temples).toBe(30);
    expect(TRIP.ajantaKm).toBe(100);
    expect(TRIP.elloraKm).toBe(40);
    expect(TRIP.yearsOld).toBe(2000);
    expect(TRIP.state).toBe('महाराष्ट्र');
    expect(FAITHS).toEqual(['बौद्ध', 'हिंदू', 'जैन']);
  });

  it('pairs the book words with their meanings', () => {
    expect(MEANINGS.map(m => m.word)).toEqual(['शिलाखंड', 'गुफा', 'कुंड', 'भिक्षु']);
    expect(MEANINGS[2].meaning).toContain('तालाब');
  });

  it('builds every joined word from its two parts', () => {
    JOINED.forEach(j => expect(j.parts.join('')).toBe(j.word));
    expect(JOINED[0].word).toBe('विश्रामगृह');
  });

  it('lists the ways to say unchanged and the wonder phrases', () => {
    expect(UNCHANGED[0]).toBe('ज्यों का त्यों');
    expect(new Set(UNCHANGED).size).toBe(4);
    expect(WONDER.map(w => w.phrase)).toContain('दंग रह जाना');
  });

  it('hides every describing word where the grid says', () => {
    expect(GRID.every(row => row.length === 5)).toBe(true);
    HIDDEN.forEach(h => expect(readCells(GRID, cellsOf(h))).toBe(h.word));
    expect(HIDDEN).toHaveLength(8);
  });

  it('counts from 21 to 40 in Hindi', () => {
    expect(NUMBERS).toHaveLength(20);
    expect(numberWord(21)).toBe('इक्कीस');
    expect(numberWord(29)).toBe('उनतीस');
    expect(numberWord(30)).toBe('तीस');
    expect(numberWord(40)).toBe('चालीस');
    expect(new Set(NUMBERS).size).toBe(20);
  });

  it('names the map parts', () => {
    expect(MAP.river).toBe('वाघोरा');
    expect(MAP.north).toBe('उत्तर');
  });
});
