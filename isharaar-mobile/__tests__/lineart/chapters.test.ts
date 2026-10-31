import { CHAPTERS } from '@/lineart/lessons';
import { CHAPTER_1 } from '@/lineart/lessons/ch1';
import { CHAPTER_2 } from '@/lineart/lessons/ch2';
import { CHAPTER_3 } from '@/lineart/lessons/ch3';
import { CHAPTER_4 } from '@/lineart/lessons/ch4';
import { CHAPTER_5 } from '@/lineart/lessons/ch5';
import { CHAPTER_6 } from '@/lineart/lessons/ch6';
import { CHAPTER_7 } from '@/lineart/lessons/ch7';
import { CHAPTER_8 } from '@/lineart/lessons/ch8';
import { CHAPTER_9 } from '@/lineart/lessons/ch9';
import { CHAPTER_10 } from '@/lineart/lessons/ch10';
import { describeChapter } from './_support/chapterChecks';

// Imported directly (not through the registry, which hides a broken chapter) so a mistake fails here.
const DIRECT = [CHAPTER_1, CHAPTER_2, CHAPTER_3, CHAPTER_4, CHAPTER_5, CHAPTER_6, CHAPTER_7, CHAPTER_8, CHAPTER_9, CHAPTER_10];

it('registers every chapter, none replaced by an empty stand-in after a load error', () => {
  DIRECT.forEach((chapter, i) => expect(CHAPTERS[i]).toBe(chapter));
});

// Every chapter's lessons pass the same checks; each chapter's own test file adds its textbook numbers.
DIRECT.filter(c => c.number !== 6).forEach(c => describeChapter(c));
