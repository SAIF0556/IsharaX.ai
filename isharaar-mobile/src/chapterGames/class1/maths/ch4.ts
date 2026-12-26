/**
 * Chapter games for Class 1 Maths, chapter 4: Making 10 (Numbers 10 to 20) (10 बनाएँ (10 से 20 तक की संख्याएँ)).
 * Book: Joyful Mathematics, aejm104.pdf / ahjm104.pdf.
 *
 * Dots seen at a glance, numbers 11 to 20 in ten frames, making 10, pairs of 10, biggest to smallest, and less or
 * more than 10. The picture rounds draw exactly the number that the answer names.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillNumber, nearNumbers, numberQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { dotCardPicture, ladybirdPicture, twoFramesPicture } from '@/lineart/gen/class1/maths/pictures4';

/** Quick-look rounds: bugs with dots, then dot cards. */
export const DOT_ROUNDS: readonly { n: number; kind: 'bug' | 'card' }[] = [
  { n: 3, kind: 'bug' },
  { n: 6, kind: 'bug' },
  { n: 5, kind: 'bug' },
  { n: 7, kind: 'card' },
  { n: 4, kind: 'card' },
  { n: 9, kind: 'card' },
];
/** Two ten frames for each of these (the book's 14, 19 and 16 first). */
export const FRAME_ROUNDS: readonly number[] = [14, 19, 16, 12, 18];
export const MAKE_TEN_FROM: readonly number[] = [6, 3, 8, 5, 1];
/** Match rounds: the left numbers; each pairs with 10 minus itself. No number is on both sides. */
export const PAIR_ROUNDS: readonly (readonly number[])[] = [
  [1, 2, 3, 4],
  [6, 7, 8, 9],
  [2, 3, 6, 9],
  [0, 3, 4, 8],
  [1, 2, 6, 7],
];
/** Order rounds, biggest first (the book's 20, 16, 13, 9 among them). */
export const DOWN_ROUNDS: readonly (readonly number[])[] = [
  [20, 16, 13, 9],
  [19, 14, 11, 6],
  [18, 15, 12, 8],
  [17, 13, 10, 4],
  [20, 12, 7, 0],
];
export const TEN_SORT_ROUNDS: readonly (readonly number[])[] = [
  [3, 14, 9, 18, 0, 12],
  [11, 6, 19, 2, 15],
  [8, 13, 1, 20, 7],
  [16, 4, 12, 9, 17, 5],
  [0, 20, 6, 11, 3],
];

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 4,
  topicId: 'class1.maths.4',
  games: [
    {
      id: 'c1-maths-ch4-quick-look',
      kind: 'quiz',
      title: bi('Quick look', 'एक नज़र'),
      intro: bi('How many dots? Try to see it without counting.', 'कितने बिंदु? बिना गिने देखने की कोशिश करो।'),
      rounds: DOT_ROUNDS.map((r, i) =>
        numberQuiz(
          bi('How many dots?', 'कितने बिंदु हैं?'),
          r.n,
          nearNumbers(r.n, i, 1),
          r.kind === 'bug' ? bi(`The bug has ${r.n} dots.`, `कीड़े पर ${r.n} बिंदु हैं।`) : bi(`The card has ${r.n} dots.`, `कार्ड पर ${r.n} बिंदु हैं।`),
          picture(d => (r.kind === 'bug' ? ladybirdPicture(d, r.n) : dotCardPicture(d, r.n))),
        ),
      ),
    },
    {
      id: 'c1-maths-ch4-ten-frames',
      kind: 'quiz',
      title: bi('Ten and more', 'दस और आगे'),
      intro: bi('One frame holds 10. Count on from 10.', 'एक फ़्रेम में 10 आते हैं। 10 से आगे गिनो।'),
      rounds: FRAME_ROUNDS.map((n, i) =>
        numberQuiz(
          bi('What number do the frames show?', 'फ़्रेम कौन-सी संख्या दिखाते हैं?'),
          n,
          nearNumbers(n, i, 11, 20),
          bi(`A full frame is 10. 10 and ${n - 10} is ${n}.`, `भरा फ़्रेम 10 है। 10 और ${n - 10} मिलकर ${n}।`),
          picture(d => twoFramesPicture(d, n, { label: false })),
        ),
      ),
    },
    {
      id: 'c1-maths-ch4-make-ten',
      kind: 'fill_blank',
      title: bi('Make 10', '10 बनाओ'),
      intro: bi('Find the number that makes 10.', 'वह संख्या ढूँढ़ो जो 10 बनाती है।'),
      rounds: MAKE_TEN_FROM.map((n, i) =>
        fillNumber(
          bi(`${n} and ___ make 10.`, `${n} और ___ मिलकर 10 बनाते हैं।`),
          10 - n,
          nearNumbers(10 - n, i + 1, 0, 10),
          bi(`Count on from ${n} to 10: ${10 - n} steps.`, `${n} से 10 तक आगे गिनो: ${10 - n} कदम।`),
        ),
      ),
    },
    {
      id: 'c1-maths-ch4-pairs-of-ten',
      kind: 'match',
      title: bi('Pairs of 10', '10 के जोड़े'),
      intro: bi('Join two numbers that make 10.', 'वे दो संख्याएँ मिलाओ जो मिलकर 10 बनाती हैं।'),
      rounds: PAIR_ROUNDS.map(r => ({
        prompt: bi('Join the numbers that make 10.', '10 बनाने वाली संख्याएँ मिलाओ।'),
        pairs: r.map(n => ({ left: bi(String(n), String(n)), right: bi(String(10 - n), String(10 - n)) })),
        why: bi(r.map(n => `${n} + ${10 - n}`).join(', ') + ': each makes 10.', r.map(n => `${n} + ${10 - n}`).join(', ') + ': हर जोड़ा 10।'),
      })),
    },
    {
      id: 'c1-maths-ch4-big-to-small',
      kind: 'order',
      title: bi('Biggest to smallest', 'सबसे बड़ी से सबसे छोटी'),
      intro: bi('Put the biggest number first.', 'सबसे बड़ी संख्या पहले रखो।'),
      rounds: DOWN_ROUNDS.map(r => ({
        prompt: bi('Biggest first, smallest last.', 'सबसे बड़ी पहले, सबसे छोटी आख़िर में।'),
        items: r.map(n => bi(String(n), String(n))),
        why: bi(`Count back: ${r.join(', ')}.`, `उल्टा गिनो: ${r.join(', ')}।`),
      })),
    },
    {
      id: 'c1-maths-ch4-less-more-10',
      kind: 'sort',
      title: bi('Less or more than 10', '10 से कम या अधिक'),
      intro: bi('Put each number in the right box.', 'हर संख्या सही डिब्बे में रखो।'),
      rounds: TEN_SORT_ROUNDS.map(r => ({
        prompt: bi('Is it less than 10 or more than 10?', 'यह 10 से कम है या 10 से अधिक?'),
        bins: [bi('Less than 10', '10 से कम'), bi('More than 10', '10 से अधिक')],
        items: r.map(n => ({ text: bi(String(n), String(n)), bin: n < 10 ? 0 : 1 })),
        why: bi('0 to 9 come before 10. 11 to 20 come after it.', '0 से 9 तक 10 से पहले आते हैं। 11 से 20 तक बाद में।'),
      })),
    },
  ],
};
