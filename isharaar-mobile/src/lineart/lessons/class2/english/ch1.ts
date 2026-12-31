/**
 * Class 2 English (Mridang), chapter 1: My Bicycle (मेरी साइकिल). Book: bemr101 (pages 1 to 7).
 * Picture lessons. English words stay in English in both languages; the Hindi caption explains them.
 * The poem is retold as pictures, never recited; the bell's "trin trin" is shown as a written word and as friends
 * stepping aside. The vowel-sound page becomes a spelling page: see the letter a and the shared ending.
 */
import { front, ground } from '@/lineart/gen/figures';
import { arrow, bi, bicycle, callout, card, pic, picRow, say, spread, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The poem's colours: the bicycle is red, the seat blue, the tyres and pedals black. */
export const COLOURS = { bicycle: 'red', seat: 'blue', tyres: 'black', pedals: 'black' } as const;

/** The parts of a bicycle in the book's help box (page 5). */
export const PARTS = ['seat', 'pedal', 'wheel', 'bell', 'handle', 'carrier', 'brake'] as const;

/** Wheels of a bicycle and a tricycle ("Let us speak", page 3). */
export const WHEELS = { bicycle: 2, tricycle: 3 } as const;

/** The short-a words of page 4, row by row. */
export const A_ROWS: ReadonlyArray<readonly string[]> = [
  ['ant', 'axe', 'apple'],
  ['rat', 'cat', 'mat'],
  ['pan', 'man', 'cap'],
];

/** "an" before a word that begins with a vowel letter (this page: a), "a" before the others. */
export const article = (word: string): 'a' | 'an' => ('aeiou'.includes(word[0] ?? '') ? 'an' : 'a');

const GROUND = 186;

/** x of the tricycle glyph's three wheels in its unit box (two at the back, one in front). */
const TRIKE_WHEELS = [-0.8, -0.3, 0.52];

// ---------------------------------------------------------------------------------------------------
// The poem (pages 1 and 2).

const redBicycle: Lesson = {
  id: 'c2-english-ch1-red-bicycle',
  section: 'poem',
  title: bi('I have a red bicycle', 'मेरी लाल साइकिल'),
  steps: [
    step(
      'have',
      bi('Look at the bicycle. I have a red bicycle.', 'साइकिल देखो। I have a red bicycle. (मेरे पास लाल साइकिल है।)'),
      d => {
        ground(d, GROUND);
        const b = bicycle(d, 190, GROUND, 0.9);
        front(d, { at: [55, GROUND], pose: 'wave', look: 'girl', height: 110, start: 1 });
        callout(d, b.frame, [200, 40], 'red', { at: 1.6, size: 20 });
      },
      ['cycle', 'red'],
    ),
    step(
      'ride',
      bi('I pedal and I ride. The bicycle moves.', 'I pedal and I ride. (मैं पैडल चलाता हूँ और सवारी करता हूँ।) साइकिल आगे बढ़ती है।'),
      d => {
        ground(d, GROUND);
        bicycle(d, 100, GROUND, 0.8, { move: { at: 1.2, dur: 1.6, translate: [110, 0] } });
        arrow(d, [60, 60], [200, 60], { at: 1.2 });
        card(d, [100, 30], 'pedal', { at: 0.8, size: 18 });
        card(d, [230, 30], 'ride', { at: 2.6, size: 18 });
      },
      ['ride'],
      q(bi('What does the child have?', 'बच्चे के पास क्या है?'), [w('a red bicycle'), w('a blue bicycle'), w('a red car')], 0, bi('The poem says: I have a red bicycle.', 'कविता में है: I have a red bicycle. (लाल साइकिल)')),
    ),
  ],
};

const bell: Lesson = {
  id: 'c2-english-ch1-bell',
  section: 'poem',
  title: bi('Trin, trin goes the bell', 'घंटी: trin, trin'),
  steps: [
    step(
      'ring',
      bi('The bell is on the handle. Trin, trin goes the bell.', 'घंटी (bell) हैंडल पर है। घंटी बजती है: trin, trin।'),
      d => {
        ground(d, GROUND);
        const b = bicycle(d, 150, GROUND, 1);
        d.circle(b.bell, 12, { role: 'accent', stroke: 3, dash: true, at: 1.2 });
        [0, 1, 2].forEach(i => d.line([b.bell[0] + 14 + i * 7, b.bell[1] - 6 - i * 4], [b.bell[0] + 22 + i * 7, b.bell[1] - 12 - i * 4], { role: 'accent', stroke: 2.5, at: 1.5 + i * 0.2, dur: 0.15 }));
        say(d, [255, 40], 'trin, trin', [b.bell[0] + 20, b.bell[1] - 18], { at: 2, size: 18 });
      },
      ['bell'],
    ),
    step(
      'aside',
      bi('Friends are on the road. They see the bicycle. They move aside.', 'दोस्त सड़क पर हैं। साइकिल देखकर वे एक तरफ़ हट जाते हैं (move aside)।'),
      d => {
        d.line([16, 150], [304, 150], { role: 'grid', stroke: 2 });
        d.line([16, 210], [304, 210], { role: 'grid', stroke: 2 });
        d.text([160, 228], 'road', { size: 14, role: 'ink' });
        bicycle(d, 70, 196, 0.6, { at: 0.2, move: { at: 2.2, dur: 1.2, translate: [170, 0] } });
        front(d, { at: [190, 196], pose: 'stand', look: 'boy', height: 70, start: 0.5, move: { at: 1.2, dur: 0.8, translate: [0, -52] } });
        front(d, { at: [230, 196], pose: 'stand', look: 'girl', height: 66, start: 0.5, move: { at: 1.2, dur: 0.8, translate: [20, -52] } });
        arrow(d, [205, 186], [205, 156], { at: 1.2 });
        card(d, [90, 40], 'move aside', { at: 1.8, size: 18 });
      },
      ['move'],
      q(bi('Why do the friends move aside?', 'दोस्त एक तरफ़ क्यों हटते हैं?'), [bi('The bell rings.', 'घंटी बजती है।'), bi('It rains.', 'बारिश होती है।'), bi('A cow comes.', 'गाय आती है।')], 0, bi('The bell tells them a bicycle is coming.', 'घंटी बताती है कि साइकिल आ रही है।')),
    ),
  ],
};

const colours: Lesson = {
  id: 'c2-english-ch1-colours',
  section: 'poem',
  title: bi('Red, blue and black', 'लाल, नीला और काला'),
  steps: [
    step(
      'seat',
      bi(`The seat is ${COLOURS.seat}.`, `The seat is ${COLOURS.seat}. (सीट नीले रंग की है।)`),
      d => {
        ground(d, GROUND);
        const b = bicycle(d, 165, GROUND, 1);
        callout(d, b.seat, [95, 45], `${COLOURS.seat} seat`, { at: 1.2, size: 20 });
      },
      ['seat', 'blue'],
    ),
    step(
      'black',
      bi(`The tyres and pedals are ${COLOURS.tyres}.`, `The tyres and pedals are ${COLOURS.tyres}. (टायर और पैडल काले हैं।)`),
      d => {
        ground(d, GROUND);
        const b = bicycle(d, 165, GROUND, 1);
        d.circle(b.back, b.r + 4, { role: 'accent', stroke: 2.5, dash: true, at: 1 });
        d.circle(b.front, b.r + 4, { role: 'accent', stroke: 2.5, dash: true, at: 1.2 });
        callout(d, [b.front[0] + b.r * 0.75, b.front[1] - b.r * 0.75], [275, 60], 'tyres', { at: 1.4, size: 20 });
        callout(d, b.pedal, [165, 225], 'pedals', { at: 1.8, size: 20 });
        d.text([60, 50], COLOURS.tyres, { size: 22, at: 2.2, role: 'accent' });
      },
      ['black'],
      q(bi('What colour is the seat?', 'सीट किस रंग की है?'), [w(COLOURS.seat), w(COLOURS.tyres), w(COLOURS.bicycle)], 0, bi('The poem says: The seat is blue in colour.', 'कविता में है: सीट नीले (blue) रंग की है।')),
    ),
  ],
};

const fastSlow: Lesson = {
  id: 'c2-english-ch1-fast-slow',
  section: 'poem',
  title: bi('Sometimes fast, sometimes slow', 'कभी तेज़, कभी धीरे'),
  steps: [
    step(
      'fast',
      bi('Sometimes the bicycle goes fast. It goes far.', 'कभी साइकिल तेज़ (fast) चलती है। वह दूर जाती है।'),
      d => {
        ground(d, GROUND);
        bicycle(d, 70, GROUND, 0.6, { move: { at: 0.8, dur: 1, translate: [170, 0] } });
        [0, 1, 2].forEach(i => d.line([140, 130 + i * 14], [180, 130 + i * 14], { role: 'grid', stroke: 2, at: 1.8 + i * 0.1, dur: 0.2 }));
        card(d, [160, 40], 'fast', { at: 2, size: 22 });
      },
      ['fast'],
    ),
    step(
      'slow',
      bi('Sometimes it goes slow. It goes a little way.', 'कभी वह धीरे (slow) चलती है। वह थोड़ा ही आगे जाती है।'),
      d => {
        ground(d, GROUND);
        bicycle(d, 70, GROUND, 0.6, { move: { at: 0.8, dur: 2.5, translate: [40, 0] } });
        card(d, [200, 40], 'slow', { at: 2, size: 22 });
      },
      [],
    ),
    step(
      'track',
      bi('Fast or slow, it stays on the track.', 'तेज़ हो या धीरे, साइकिल रास्ते (track) पर रहती है।'),
      d => {
        d.line([16, 160], [304, 160], { role: 'grid', stroke: 2 });
        d.line([16, 204], [304, 204], { role: 'grid', stroke: 2 });
        bicycle(d, 70, 196, 0.6, { move: { at: 0.8, dur: 1.6, translate: [170, 0] } });
        card(d, [160, 40], 'on track', { at: 2.2, size: 20 });
      },
      ['track'],
      q(bi('Is the bicycle always fast?', 'क्या साइकिल हमेशा तेज़ चलती है?'), [bi('No. Sometimes slow.', 'नहीं। कभी धीरे।'), bi('Yes. Always fast.', 'हाँ। हमेशा तेज़।')], 0, bi('Sometimes fast, sometimes slow.', 'कभी तेज़, कभी धीरे (sometimes fast, sometimes slow)।')),
    ),
  ],
};

const airHelmet: Lesson = {
  id: 'c2-english-ch1-air-helmet',
  section: 'poem',
  title: bi('Air and a helmet', 'हवा और हेलमेट'),
  steps: [
    step(
      'air',
      bi('The tyres need some air. A pump puts air in.', 'टायरों को थोड़ी हवा (air) चाहिए। पंप से हवा भरते हैं।'),
      d => {
        ground(d, GROUND);
        const b = bicycle(d, 190, GROUND, 0.9);
        pic(d, 'pump', [50, 150], 34, 1);
        d.path([[60, 182], [110, 182], [b.back[0] - 6, b.back[1] + 10]], { role: 'grid', stroke: 2.5, at: 1.4 });
        arrow(d, [70, 60], [b.back[0] - 10, b.back[1] - 30], { at: 1.8 });
        card(d, [60, 40], 'air', { at: 1.8, size: 20 });
      },
      ['air'],
      q(bi('What does the bicycle need to keep moving?', 'साइकिल को चलते रहने के लिए क्या चाहिए?'), [w('air'), w('water'), w('milk')], 0, bi('All I need is some air: air in the tyres.', 'टायरों में हवा (air) चाहिए।')),
    ),
    step(
      'helmet',
      bi('I put on my little helmet. It keeps my head safe.', 'मैं अपना छोटा हेलमेट (helmet) पहनता हूँ। वह मेरे सिर को सुरक्षित रखता है।'),
      d => {
        ground(d, GROUND);
        front(d, { at: [110, GROUND], pose: 'stand', look: 'boy', height: 130 });
        pic(d, 'helmet', [110, 58], 17, 0.6);
        card(d, [230, 70], 'helmet', { at: 1.2, size: 20 });
        arrow(d, [190, 72], [136, 72], { at: 1.4 });
      },
      ['helmet'],
    ),
    step(
      'everywhere',
      bi('Then I go happily everywhere.', 'फिर मैं खुशी से हर जगह (everywhere) जाता हूँ।'),
      d => {
        ground(d, GROUND);
        pic(d, 'school', [60, 150], 36, 0);
        pic(d, 'tree', [270, 150], 34, 0.2);
        pic(d, 'house', [165, 150], 30, 0.4);
        arrow(d, [90, 60], [230, 60], { at: 1 });
        card(d, [160, 30], 'everywhere', { at: 1.4, size: 18 });
      },
      [],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Parts of a bicycle (page 5) and bicycle, tricycle, wheelchair (page 3).

const parts: Lesson = {
  id: 'c2-english-ch1-parts',
  section: 'parts',
  title: bi('Parts of a bicycle', 'साइकिल के हिस्से'),
  steps: [
    step(
      'seat-pedal-wheel',
      bi('seat, pedal, wheel. You sit on the seat. Your feet push the pedals.', 'seat (सीट), pedal (पैडल), wheel (पहिया)। सीट पर बैठते हैं। पैर पैडल चलाते हैं।'),
      d => {
        ground(d, GROUND);
        const b = bicycle(d, 165, GROUND, 1);
        callout(d, b.seat, [90, 45], 'seat', { at: 1.1 });
        callout(d, b.pedal, [160, 225], 'pedal', { at: 1.5 });
        callout(d, [b.back[0] - b.r * 0.7, b.back[1] + b.r * 0.7], [40, 222], 'wheel', { at: 1.9 });
      },
      ['seat', 'wheel'],
      q(bi('Where do you sit?', 'तुम कहाँ बैठते हो?'), [w('seat'), w('pedal'), w('bell')], 0, bi('We sit on the seat.', 'हम सीट (seat) पर बैठते हैं।')),
    ),
    step(
      'bell-handle-brake',
      bi('bell, handle, brake. Hold the handle. The brake stops the bicycle.', 'bell (घंटी), handle (हैंडल), brake (ब्रेक)। हैंडल पकड़ते हैं। ब्रेक साइकिल रोकता है।'),
      d => {
        ground(d, GROUND);
        const b = bicycle(d, 150, GROUND, 1);
        callout(d, b.bell, [200, 32], 'bell', { at: 1.1 });
        callout(d, b.handle, [280, 62], 'handle', { at: 1.5 });
        callout(d, b.brake, [280, 112], 'brake', { at: 1.9 });
      },
      ['bell'],
      q(bi('What stops the bicycle?', 'साइकिल को क्या रोकता है?'), [w('brake'), w('bell'), w('seat')], 0, bi('The brake stops the bicycle.', 'ब्रेक (brake) साइकिल को रोकता है।')),
    ),
    step(
      'carrier',
      bi('carrier. A bag can go on the carrier.', 'carrier (कैरियर)। कैरियर पर थैला रख सकते हैं।'),
      d => {
        ground(d, GROUND);
        const b = bicycle(d, 175, GROUND, 1);
        pic(d, 'bag', [b.carrier[0] + 10, b.carrier[1] - 16], 15, 1);
        callout(d, b.carrier, [60, 45], 'carrier', { at: 1.5 });
      },
      [],
    ),
  ],
};

const wheels: Lesson = {
  id: 'c2-english-ch1-wheels',
  section: 'parts',
  title: bi('Bicycle, tricycle, wheelchair', 'साइकिल, ट्राइसाइकिल, व्हीलचेयर'),
  steps: [
    step(
      'bicycle',
      bi(`A bicycle has ${WHEELS.bicycle} wheels. Count them.`, `साइकिल (bicycle) के ${WHEELS.bicycle} पहिए होते हैं। गिनो।`),
      d => {
        ground(d, GROUND);
        const b = bicycle(d, 160, GROUND, 1, { carrier: false });
        [b.back, b.front].forEach((c, i) => d.text([c[0], GROUND + 26], String(i + 1), { size: 22, at: 1.2 + i * 0.5, role: 'accent' }));
      },
      ['cycle', 'wheel'],
    ),
    step(
      'tricycle',
      bi(`A tricycle has ${WHEELS.tricycle} wheels. Small children ride it.`, `ट्राइसाइकिल (tricycle) के ${WHEELS.tricycle} पहिए होते हैं। छोटे बच्चे इसे चलाते हैं।`),
      d => {
        ground(d, GROUND);
        pic(d, 'tricycle', [160, GROUND - 70], 70, 0);
        TRIKE_WHEELS.forEach((x, i) => d.text([160 + x * 70, GROUND + 26], String(i + 1), { size: 22, at: 1.2 + i * 0.5, role: 'accent' }));
        d.text([160, 40], `${WHEELS.tricycle} wheels`, { size: 20, at: 2.8, role: 'accent' });
      },
      ['tricycle'],
      q(bi('How many wheels does a tricycle have?', 'ट्राइसाइकिल के कितने पहिए होते हैं?'), [2, 3, 4].map(n => w(String(n))), [2, 3, 4].indexOf(WHEELS.tricycle), bi('Tri means three: a tricycle has 3 wheels.', 'ट्राइसाइकिल के 3 पहिए होते हैं।')),
    ),
    step(
      'wheelchair',
      bi('A wheelchair helps people who cannot walk. Wheels help us move.', 'व्हीलचेयर (wheelchair) उनकी मदद करती है जो चल नहीं सकते। पहिए हमें चलने में मदद करते हैं।'),
      d => {
        ground(d, GROUND);
        pic(d, 'wheelchair', [110, 130], 56, 0);
        front(d, { at: [240, GROUND], pose: 'wave', look: 'woman', height: 110, start: 0.8 });
        card(d, [160, 30], 'wheelchair', { at: 1.4, size: 18 });
      },
      [],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The letter a (page 4): see it, and see "an" before words that begin with a.

const shortA: Lesson = {
  id: 'c2-english-ch1-short-a',
  section: 'letters',
  title: bi('Words with the letter a', 'अक्षर a वाले शब्द'),
  steps: A_ROWS.map((row, k) =>
    step(
      `row-${k + 1}`,
      k === 0
        ? bi(`${row.join(', ')}: each word begins with a.`, `${row.join(', ')}: हर शब्द a से शुरू होता है।`)
        : k === 1
          ? bi(`${row.join(', ')}: they all end with at.`, `${row.join(', ')}: सब at पर ख़त्म होते हैं।`)
          : bi(`${row.join(', ')}: look at the a in the middle.`, `${row.join(', ')}: बीच में a देखो।`),
      d => picRow(d, row, { part: k === 0 ? [0, 1] : k === 1 ? [1, 3] : [1, 2] }),
      k === 0 ? ['apple'] : [],
      k === 1
        ? q(bi('cat and mat end the same. Which other word ends with at?', 'cat, mat जैसा at पर ख़त्म होने वाला शब्द कौन-सा है?'), [w('rat'), w('pan'), w('cap')], 0, bi('r-a-t ends with at, like c-a-t.', 'r-a-t भी at पर ख़त्म होता है, जैसे c-a-t।'))
        : undefined,
    ),
  ),
};

const aAn: Lesson = {
  id: 'c2-english-ch1-a-an',
  section: 'letters',
  title: bi('a or an?', 'a या an?'),
  steps: [
    step(
      'an',
      bi('Before a word that begins with a, write an: an ant, an apple.', 'a से शुरू होने वाले शब्द से पहले an लिखते हैं: an ant, an apple।'),
      d => {
        const row = A_ROWS[0] ?? [];
        const xs = spread(row.length, 104);
        row.forEach((word, i) => {
          pic(d, word, [xs[i] ?? 0, 80], 30, i * 0.5);
          card(d, [xs[i] ?? 0, 170], `${article(word)} ${word}`, { at: i * 0.5 + 0.3, size: 17 });
        });
      },
      [],
    ),
    step(
      'a',
      bi('Other words take a: a rat, a cat, a man.', 'बाक़ी शब्दों से पहले a लिखते हैं: a rat, a cat, a man।'),
      d => {
        const row = ['rat', 'cat', 'man'];
        const xs = spread(row.length, 104);
        row.forEach((word, i) => {
          pic(d, word, [xs[i] ?? 0, 80], 30, i * 0.5);
          card(d, [xs[i] ?? 0, 170], `${article(word)} ${word}`, { at: i * 0.5 + 0.3, size: 17 });
        });
      },
      [],
      q(bi('Which is right?', 'कौन-सा सही है?'), [w(`${article('axe')} axe`), w('a axe')], 0, bi('axe begins with a, so we write an axe.', 'axe, a से शुरू होता है, इसलिए an axe।')),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 2,
  subject: 'english',
  number: 1,
  topicId: 'class2.english.1',
  title: chapterTitle(2, 'english', 1),
  sections: [
    { id: 'poem', title: bi('The poem: My Bicycle', 'कविता: मेरी साइकिल'), ref: '1' },
    { id: 'parts', title: bi('Parts and wheels', 'हिस्से और पहिए'), ref: '1' },
    { id: 'letters', title: bi('The letter a', 'अक्षर a'), ref: '1' },
  ],
  lessons: [redBicycle, bell, colours, fastSlow, airHelmet, parts, wheels, shortA, aAn],
};
