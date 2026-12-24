/**
 * A complete, short chapter of picture lessons for the Classes 1 to 5 checks (and the worked example in
 * docs/line-art-authoring.md section 7): Class 3 Maths chapter 5, Fun with Shapes. Our own sentences and drawings,
 * not the book's. Test data only; the real chapter lives in src/lineart/lessons/class3/maths/ch5.ts.
 *
 * Written within the Class 1 and 2 limits (captions of at most 100 characters, 2 to 5 steps, a check in every
 * lesson), so `lessonsAsClass(1, 2)` re-labels it as Class 1 Maths chapter 2 (shapes too).
 */
import type { Draw } from '@/lineart/draw';
import { chapterIdPrefix, chapterTitle, topicIdOf } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const T = (en: string, hi: string): Bi => ({ en, hi });
const num = (n: number): Bi => ({ en: String(n), hi: String(n) });

/** A check whose answer is found by value, so the index is never typed by hand. */
function pick(question: Bi, values: number[], right: number, why: Bi): Check {
  return { question, options: values.map(num), answer: values.indexOf(right), why };
}

const TRIANGLE: Pt[] = [
  [160, 50],
  [240, 180],
  [80, 180],
];
const SQUARE: Pt[] = [
  [100, 60],
  [220, 60],
  [220, 180],
  [100, 180],
];

/** Numbers each corner of a shape, one after another, and returns how many there were. */
function countCorners(d: Draw, corners: readonly Pt[]): number {
  corners.forEach(([x, y], i) => {
    d.after(0.4);
    d.circle([x, y], 6, { role: 'accent' });
    d.text([x, y - 14], String(i + 1), { size: 16 });
  });
  return corners.length;
}

const lessons: Lesson[] = [
  {
    id: 'c3-maths-ch5-circle',
    section: 'shapes',
    title: T('A circle', 'वृत्त'),
    steps: [
      step('draw', T('Look: this shape is round.', 'देखो: यह आकृति गोल है।'), d => {
        d.circle([160, 110], 70);
      }),
      step(
        'corners',
        T('A circle has no corners.', 'वृत्त का कोई कोना नहीं होता।'),
        d => {
          d.circle([160, 110], 70);
          d.text([160, 215], T('circle', 'वृत्त'), { size: 18 });
        },
        ['circle'],
        pick(T('How many corners does a circle have?', 'वृत्त के कितने कोने हैं?'), [0, 1, 4], 0, T('It is round all the way.', 'यह पूरा गोल है।')),
      ),
    ],
  },
  {
    id: 'c3-maths-ch5-triangle',
    section: 'shapes',
    title: T('A triangle', 'त्रिभुज'),
    steps: [
      step('draw', T('Look: this shape has 3 sides.', 'देखो: इस आकृति की 3 भुजाएँ हैं।'), d => {
        d.poly(TRIANGLE);
      }),
      step(
        'count',
        T(`Count the corners: ${TRIANGLE.length}.`, `कोने गिनो: ${TRIANGLE.length}।`),
        d => {
          d.poly(TRIANGLE);
          countCorners(d, TRIANGLE);
        },
        ['triangle'],
        pick(T('How many corners does a triangle have?', 'त्रिभुज के कितने कोने हैं?'), [2, 3, 4], TRIANGLE.length, T('We counted 1, 2, 3.', 'हमने गिना: 1, 2, 3।')),
      ),
    ],
  },
  {
    id: 'c3-maths-ch5-square',
    section: 'shapes',
    title: T('A square', 'वर्ग'),
    steps: [
      step('draw', T('Look: 4 sides, all the same.', 'देखो: 4 भुजाएँ, सब बराबर।'), d => {
        d.poly(SQUARE);
      }),
      step(
        'count',
        T(`Count the corners: ${SQUARE.length}.`, `कोने गिनो: ${SQUARE.length}।`),
        d => {
          d.poly(SQUARE);
          countCorners(d, SQUARE);
        },
        ['square'],
        pick(T('How many corners does a square have?', 'वर्ग के कितने कोने हैं?'), [3, 4, 5], SQUARE.length, T('We counted 1, 2, 3, 4.', 'हमने गिना: 1, 2, 3, 4।')),
      ),
    ],
  },
  {
    id: 'c3-maths-ch5-roll',
    section: 'things',
    title: T('What rolls?', 'क्या लुढ़कता है?'),
    steps: [
      step('ball', T('A ball is round. Push it and it rolls.', 'गेंद गोल है। धक्का दो, वह लुढ़कती है।'), d => {
        d.line([20, 190], [300, 190], { role: 'grid' });
        d.circle([80, 160], 30, { move: { at: 0.6, dur: 1.5, translate: [160, 0] } });
      }),
      step(
        'box',
        T('A box has flat faces. It slides.', 'डिब्बे की सतहें सपाट हैं। वह खिसकता है।'),
        d => {
          d.line([20, 190], [300, 190], { role: 'grid' });
          d.rect([60, 130], [120, 190], { move: { at: 0.6, dur: 1.5, translate: [120, 0] } });
        },
        [],
        { question: T('Which one rolls?', 'कौन लुढ़कता है?'), options: [T('Ball', 'गेंद'), T('Box', 'डिब्बा')], answer: 0, why: T('Round things roll.', 'गोल चीज़ें लुढ़कती हैं।') },
      ),
    ],
  },
  {
    id: 'c3-maths-ch5-around',
    section: 'things',
    title: T('Shapes around us', 'आस-पास की आकृतियाँ'),
    steps: [
      step('coin', T('A coin is a circle.', 'सिक्का वृत्त जैसा है।'), d => {
        d.circle([160, 110], 40);
        d.text([160, 115], '₹1', { size: 18 });
      }),
      step(
        'window',
        T('A window is often a square.', 'खिड़की अक्सर वर्ग जैसी होती है।'),
        d => {
          d.poly(SQUARE);
          d.line([160, 60], [160, 180]);
          d.line([100, 120], [220, 120]);
        },
        ['window'],
        { question: T('A window is like a…', 'खिड़की किस जैसी है?'), options: [T('Square', 'वर्ग'), T('Circle', 'वृत्त')], answer: 0, why: T('It has 4 equal sides.', 'इसकी 4 भुजाएँ बराबर हैं।') },
      ),
    ],
  },
];

export const PRIMARY_LESSONS_FIXTURE: Chapter = {
  klass: 3,
  subject: 'maths',
  number: 5,
  topicId: 'class3.maths.5',
  title: chapterTitle(3, 'maths', 5),
  sections: [
    { id: 'shapes', title: T('Shapes', 'आकृतियाँ'), ref: '5' },
    { id: 'things', title: T('Things around us', 'आस-पास की चीज़ें'), ref: '5' },
  ],
  lessons,
};

/** The same lessons as another class's chapter: new class, number, topic, title and id prefix. */
export function lessonsAsClass(klass: number, number: number, chapter: Chapter = PRIMARY_LESSONS_FIXTURE): Chapter {
  const from = chapterIdPrefix(chapter.klass ?? 6, chapter.subject, chapter.number);
  const to = chapterIdPrefix(klass, chapter.subject, number);
  return {
    ...chapter,
    klass,
    number,
    topicId: topicIdOf(klass, chapter.subject, number),
    title: chapterTitle(klass, chapter.subject, number),
    lessons: chapter.lessons.map(l => ({ ...l, id: to + l.id.slice(from.length) })),
  };
}
