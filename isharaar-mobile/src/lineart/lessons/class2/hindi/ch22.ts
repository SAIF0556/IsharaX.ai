/**
 * Picture lessons for Class 2 Hindi, chapter 22: Four Directions (चार दिशाएँ). Book: Sarangi, bhsr122.pdf.
 * The poem (from the U.P. board), its meaning in our own words: stand facing the rising sun; in front is east
 * (पूरब), behind your back west (पश्चिम), at your left hand north (उत्तर), at your right hand south (दक्षिण). Then the
 * book's circle game (who sits on your left and right, your place counted from each side), the direction cards,
 * and the words the book gives for making a story. Hindi words being taught stay in Hindi in both fields; the
 * English explains. Lesson ids start with `c2-hindi-ch22-`. Test: __tests__/lineart/class2/hindi/chapter22.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { childFromAbove, fox, hail } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { arrow, b, card, hi, lab, nth, xs } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The four directions in the poem's order (page 109), and where each lies when you face the rising sun. */
export const DIRECTIONS = ['पूरब', 'पश्चिम', 'उत्तर', 'दक्षिण'] as const;
export const WHERE = { पूरब: 'सामने', पश्चिम: 'पीछे', उत्तर: 'बाएँ', दक्षिण: 'दाएँ' } as const;
/** The circle game (page 110), played in a row: children in a row, and the place of `YOU` counted from each end. */
export const ROW = 6;
export const YOU = 2; // index from the left, 0-based
export const fromLeft = (i: number): number => i + 1;
export const fromRight = (i: number, n = ROW): number => n - i;
/** The book's words for making a story (page 110), sorted by where they are. */
export const SKY_WORDS = ['आकाश', 'बादल', 'ओले'] as const;
export const LAND_WORDS = ['जंगल', 'हाथी', 'लोमड़ी', 'पहाड़'] as const;

const G = 196;

/** The map view: a child from above at the centre, the four direction words around it. `show` picks which. */
function compass(d: Draw, c: Pt, show: ReadonlyArray<(typeof DIRECTIONS)[number]>, o: { sun?: boolean } = {}) {
  glyph(d, childFromAbove, { at: c, size: 46 });
  const spots: Record<(typeof DIRECTIONS)[number], Pt> = {
    पूरब: [c[0] + 96, c[1] + 6],
    पश्चिम: [c[0] - 96, c[1] + 6],
    उत्तर: [c[0], c[1] - 66],
    दक्षिण: [c[0], c[1] + 82],
  };
  if (o.sun) thing(d, 'sun', { at: [c[0] + 132, c[1] - 40], size: 14 });
  show.forEach((dir, i) => {
    const at = spots[dir];
    card(d, at, 76, 32, hi(dir), { size: 17, mark: true, at: d.t + i * 0.5 });
  });
}

/** The children of the circle game sitting in a row, seen from above, all facing up the picture: so each child's
 * left hand is on the picture's left. `YOU` is marked. */
function sittingRow(d: Draw, y: number) {
  xs(ROW, 46).forEach((cx, i) => glyph(d, childFromAbove, { at: [cx, y], size: 17, rotate: -90, role: i === YOU ? 'accent' : 'ink', start: d.t + i * 0.15 }));
}

const east: Lesson = {
  id: 'c2-hindi-ch22-east',
  section: 'poem',
  title: b('Face the rising sun', 'उगते सूरज की ओर'),
  steps: [
    step(
      'stand',
      b('A poem: in the morning, stand with your face towards the rising sun.', 'कविता: सुबह उगते सूरज की ओर मुँह करके खड़े हो जाओ।'),
      d => {
        d.path([[200, G], [230, 160], [260, 150], [300, G]], { role: 'grid', stroke: 2 });
        thing(d, 'sun', { at: [262, 150], size: 18 });
        person(d, { at: [110, G], pose: 'stand', look: 'boy', height: 100 });
        arrow(d, [136, 120], [196, 120], { role: 'accent', stroke: 2.5, dash: true });
        ground(d);
      },
      ['morning', 'sun'],
    ),
    step(
      'east',
      b('Right in front of you is पूरब (east): where the sun comes up.', 'ठीक सामने पूरब है: सूरज उसी ओर उगता है।'),
      d => {
        thing(d, 'sun', { at: [262, 150], size: 18 });
        person(d, { at: [110, G], pose: 'stand', look: 'boy', height: 100 });
        card(d, [262, 70], 90, 36, hi(DIRECTIONS[0]), { size: 20, mark: true });
        lab(d, [110, 222], hi(WHERE.पूरब + ' →'), { size: 16 });
        ground(d);
      },
      ['east', 'sun'],
      {
        question: b('Where does the sun rise?', 'सूरज किस दिशा में उगता है?'),
        options: DIRECTIONS.slice(0, 3).map(hi),
        answer: 0,
        why: b('The sun comes up in the east, पूरब.', 'सूरज पूरब में उगता है।'),
      },
    ),
  ],
};

const west: Lesson = {
  id: 'c2-hindi-ch22-west',
  section: 'poem',
  title: b('Behind your back', 'पीठ के पीछे'),
  steps: [
    step(
      'west',
      b('Behind your back is पश्चिम (west).', 'तुम्हारी पीठ के पीछे पश्चिम है।'),
      d => {
        thing(d, 'sun', { at: [262, 150], size: 18 });
        person(d, { at: [160, G], pose: 'stand', look: 'boy', height: 100 });
        card(d, [262, 70], 90, 36, hi(DIRECTIONS[0]), { size: 18 });
        card(d, [56, 70], 90, 36, hi(DIRECTIONS[1]), { size: 20, mark: true, at: d.t + 0.5 });
        arrow(d, [140, 120], [90, 120], { role: 'accent', stroke: 2.5, dash: true });
        ground(d);
      },
      ['west', 'back', 'behind'],
    ),
    step(
      'sunset',
      b('In the evening the sun goes down on that side, in the पश्चिम.', 'शाम को सूरज उसी ओर, पश्चिम में डूबता है।'),
      d => {
        d.path([[20, G], [60, 164], [96, G]], { role: 'grid', stroke: 2 });
        thing(d, 'sun', { at: [58, 176], size: 16 });
        thing(d, 'house', { at: [210, G], size: 40 });
        card(d, [58, 70], 90, 36, hi(DIRECTIONS[1]), { size: 20, mark: true });
        ground(d);
      },
      ['evening', 'sun', 'west'],
      {
        question: b('Facing the rising sun, what is behind you?', 'उगते सूरज की ओर मुँह हो, तो पीछे क्या है?'),
        options: [hi('पश्चिम'), hi('पूरब'), hi('दक्षिण')],
        answer: 0,
        why: b('The east is in front, so the west is behind.', 'सामने पूरब, तो पीछे पश्चिम।'),
      },
    ),
  ],
};

const hands: Lesson = {
  id: 'c2-hindi-ch22-north-south',
  section: 'poem',
  title: b('Left hand, right hand', 'बायाँ हाथ, दायाँ हाथ'),
  steps: [
    step(
      'north',
      b('Seen from above: spread your arms. Your left hand points to उत्तर (north).', 'ऊपर से देखो: बाँहें फैलाओ। बायाँ हाथ उत्तर की ओर है।'),
      d => {
        compass(d, [150, 110], ['पूरब', 'उत्तर'], { sun: true });
        lab(d, [112, 72], hi('बायाँ'), { size: 14, role: 'accent' });
      },
      ['north', 'left'],
    ),
    step(
      'south',
      b('Your right hand points to दक्षिण (south).', 'दायाँ हाथ दक्षिण की ओर है।'),
      d => {
        compass(d, [150, 104], ['पूरब', 'उत्तर', 'दक्षिण'], { sun: true });
        lab(d, [112, 154], hi('दायाँ'), { size: 14, role: 'accent' });
      },
      ['south', 'right'],
      {
        question: b('Facing the rising sun, your right hand points to…', 'उगते सूरज की ओर मुँह हो, तो दायाँ हाथ किस ओर?'),
        options: [hi('दक्षिण'), hi('उत्तर'), hi('पश्चिम')],
        answer: 0,
        why: b('Left hand north, right hand south.', 'बायाँ हाथ उत्तर, दायाँ हाथ दक्षिण।'),
      },
    ),
  ],
};

const four: Lesson = {
  id: 'c2-hindi-ch22-four',
  section: 'poem',
  title: b('The four directions', 'चार दिशाएँ'),
  steps: [
    step(
      'all',
      b(`So there are ${DIRECTIONS.length} directions: ${DIRECTIONS.join(', ')}.`, `इस तरह ${DIRECTIONS.length} दिशाएँ होती हैं: ${DIRECTIONS.join(', ')}।`),
      d => {
        compass(d, [160, 104], DIRECTIONS, { sun: true });
      },
      ['east', 'west', 'north', 'south'],
    ),
    step(
      'cards',
      b('Make four cards and put each on the right wall of your class.', 'चार कार्ड बनाओ और कक्षा की सही दीवार पर लगाओ।'),
      d => {
        d.rect([36, 28], [284, 200], { role: 'ink', stroke: 3 });
        const spots: Pt[] = [[238, 114], [82, 114], [160, 54], [160, 174]];
        DIRECTIONS.forEach((dir, i) => card(d, nth(spots, i), 72, 28, hi(dir), { size: 15, mark: true, at: d.t + i * 0.4 }));
        glyph(d, childFromAbove, { at: [160, 115], size: 26 });
      },
      [],
      {
        question: b('How many directions are there?', 'कितनी दिशाएँ होती हैं?'),
        options: [DIRECTIONS.length, 2, 6].map(n => hi(String(n))),
        answer: 0,
        why: b('पूरब, पश्चिम, उत्तर, दक्षिण: four.', 'पूरब, पश्चिम, उत्तर, दक्षिण: चार।'),
      },
    ),
  ],
};

const leftRight: Lesson = {
  id: 'c2-hindi-ch22-left-right',
  section: 'game',
  title: b('Your place from the left and right', 'बाएँ से, दाएँ से'),
  steps: [
    step(
      'neighbours',
      b('Seen from above, friends sit in a row. Who is on your left, who on your right?', 'ऊपर से देखो: दोस्त कतार में बैठे हैं। तुम्हारे बाईं ओर कौन, दाईं ओर कौन?'),
      d => {
        sittingRow(d, 120);
        const x = xs(ROW, 46);
        lab(d, [nth(x, YOU), 178], b('you', 'तुम'), { size: 16, role: 'accent' });
        lab(d, [nth(x, YOU - 1), 60], b('left', 'बाएँ'), { size: 15 });
        lab(d, [nth(x, YOU + 1), 60], b('right', 'दाएँ'), { size: 15 });
      },
      ['friend', 'left', 'right'],
    ),
    step(
      'count',
      b(`Count from the left: you are number ${fromLeft(YOU)}. From the right: number ${fromRight(YOU)}.`, `बाएँ से गिनो: तुम ${fromLeft(YOU)} नंबर पर। दाएँ से गिनो: ${fromRight(YOU)} नंबर पर।`),
      d => {
        const x = xs(ROW, 46);
        sittingRow(d, 124);
        x.forEach((cx, i) => {
          lab(d, [cx, 84], String(fromLeft(i)), { size: 16, at: d.t + 0.3 + i * 0.25 });
          lab(d, [cx, 178], String(fromRight(i)), { size: 16, role: 'accent', at: d.t + 2 + i * 0.25 });
        });
        lab(d, [44, 52], b('from left →', 'बाएँ से →'), { size: 13 });
        lab(d, [272, 222], b('← from right', '← दाएँ से'), { size: 13, role: 'accent' });
      },
      ['first'],
      {
        question: b(`In a line of ${ROW}, you are number ${fromLeft(YOU)} from the left. From the right?`, `${ROW} की कतार में तुम बाएँ से ${fromLeft(YOU)} नंबर पर हो। दाएँ से?`),
        options: [fromRight(YOU), fromLeft(YOU), ROW].map(n => hi(String(n))),
        answer: 0,
        why: b('Count again from the other end.', 'दूसरी ओर से फिर से गिनो।'),
      },
    ),
  ],
};

const storyWords: Lesson = {
  id: 'c2-hindi-ch22-story-words',
  section: 'talk',
  title: b('Words to make a story', 'कहानी बनाने के शब्द'),
  steps: [
    step(
      'sky',
      b('The book gives words to make a story. Some are in the sky: आकाश, बादल, ओले (hail).', 'कहानी बनाने के शब्द। कुछ आकाश के हैं: आकाश, बादल, ओले।'),
      d => {
        const x = xs(3, 96);
        thing(d, 'sun', { at: [nth(x, 0), 96], size: 18 });
        thing(d, 'cloud', { at: [nth(x, 1), 96], size: 30, start: d.t + 0.4 });
        glyph(d, hail, { at: [nth(x, 2), 96], size: 30, start: d.t + 0.8 });
        SKY_WORDS.forEach((w, i) => lab(d, [nth(x, i), 168], hi(w), { size: 18, at: d.t + i * 0.4 }));
      },
      ['cloud'],
    ),
    step(
      'land',
      b('Some are on the land: जंगल, हाथी, लोमड़ी, पहाड़.', 'कुछ धरती के हैं: जंगल, हाथी, लोमड़ी, पहाड़।'),
      d => {
        const x = xs(4, 74);
        thing(d, 'tree', { at: [nth(x, 0), 150], size: 24 });
        animal(d, 'elephant', { at: [nth(x, 1), 150], scale: 1, start: d.t + 0.3 });
        glyph(d, fox, { at: [nth(x, 2), 150], size: 22, standing: true, start: d.t + 0.6 });
        thing(d, 'mountain', { at: [nth(x, 3), 150], size: 28, start: d.t + 0.9 });
        LAND_WORDS.forEach((w, i) => lab(d, [nth(x, i), 184], hi(w), { size: 16, at: d.t + i * 0.3 }));
      },
      ['forest', 'elephant', 'fox'],
      {
        question: b('Which word names something in the sky?', 'कौन-सा शब्द आकाश की चीज़ का है?'),
        options: [hi('बादल'), hi('हाथी'), hi('जंगल')],
        answer: 0,
        why: b('Clouds float in the sky.', 'बादल आकाश में होते हैं।'),
      },
    ),
  ],
};

export const CHAPTER_22: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 22,
  topicId: 'class2.hindi.22',
  title: chapterTitle(2, 'hindi', 22),
  sections: [
    { id: 'poem', title: b('A poem to enjoy', 'आनंदमयी कविता'), ref: '22' },
    { id: 'talk', title: b('For talking', 'बातचीत के लिए'), ref: '22' },
    { id: 'game', title: b('Play and learn', 'खेल-खेल में'), ref: '22' },
  ],
  lessons: [east, west, hands, four, storyWords, leftRight],
};
