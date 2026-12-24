/**
 * Picture lessons for Class 3 English, chapter 3: Best Friends (सबसे अच्छे दोस्त). Book: Santoor, cesa103.pdf
 * (pages 25 to 35). The story of the four shapes is retold in our own words; side counts and equal sides come from
 * the drawn points. The rhyme "What do You do?" is shown as animals doing their actions; its sound words (chirp,
 * bark, mew, roar) are written in speech bubbles, never heard. The "a" and "an" rule is shown by the first letter.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { bi, card, draw, pic, say, spread, tiles, w } from '@/lineart/gen/class3/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

// ---------------------------------------------------------------------------------------------------
// The four friends, drawn as shapes with faces.

export type ShapeName = 'circle' | 'square' | 'triangle' | 'rectangle';
export const FRIENDS: readonly ShapeName[] = ['circle', 'square', 'triangle', 'rectangle'];

/** Corners of a shape of half-size `s` centred at `c` (a circle has none). */
export function corners(kind: ShapeName, c: Pt, s: number): Pt[] {
  const [x, y] = c;
  if (kind === 'square') {
    return [[x - s, y - s], [x + s, y - s], [x + s, y + s], [x - s, y + s]];
  }
  if (kind === 'rectangle') {
    return [[x - 1.6 * s, y - 0.8 * s], [x + 1.6 * s, y - 0.8 * s], [x + 1.6 * s, y + 0.8 * s], [x - 1.6 * s, y + 0.8 * s]];
  }
  if (kind === 'triangle') {
    return [[x, y - s * 1.1], [x + s * 1.15, y + s * 0.85], [x - s * 1.15, y + s * 0.85]];
  }
  return [];
}

/** Side lengths, in order, of a shape's outline. */
export const sideLengths = (pts: readonly Pt[]): number[] => pts.map((p, i) => {
  const q2 = pts[(i + 1) % pts.length] ?? p;
  return Math.round(Math.hypot(q2[0] - p[0], q2[1] - p[1]) * 100) / 100;
});

/** A shape friend: the outline with two eyes and a smile. */
function friend(d: Draw, kind: ShapeName, c: Pt, s: number, at: number, o: { move?: { at: number; dur: number; translate: Pt }; face?: boolean } = {}): void {
  const move = o.move;
  if (kind === 'circle') {
    d.circle(c, s, { stroke: 3, at, move });
  } else {
    d.poly(corners(kind, c, s), { stroke: 3, at, move });
  }
  if (o.face === false) {
    return;
  }
  const ey = c[1] - s * (kind === 'triangle' ? -0.05 : 0.2);
  d.circle([c[0] - s * 0.3, ey], 2.5, { fill: 'ink', fillOpacity: 1, at: at + 0.3, move });
  d.circle([c[0] + s * 0.3, ey], 2.5, { fill: 'ink', fillOpacity: 1, at: at + 0.3, move });
  const my = ey + s * 0.3;
  d.path([[c[0] - s * 0.25, my], [c[0], my + s * 0.15], [c[0] + s * 0.25, my]], { stroke: 2, at: at + 0.4, move });
}

/** Little tick marks across a side (one, two...) to show sides of the same length. */
function sideTicks(d: Draw, a: Pt, b: Pt, n: number, at: number): void {
  const m: Pt = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  const ux = (b[0] - a[0]) / len;
  const uy = (b[1] - a[1]) / len;
  for (let k = 0; k < n; k++) {
    const off = (k - (n - 1) / 2) * 6;
    const cx = m[0] + ux * off;
    const cy = m[1] + uy * off;
    d.line([cx - uy * 7, cy + ux * 7], [cx + uy * 7, cy - ux * 7], { role: 'accent', stroke: 2.5, at });
  }
}

/** Numbers the sides of a polygon, outside it. */
function numberSides(d: Draw, pts: readonly Pt[], c: Pt, at: number, ticks: (i: number) => number): void {
  pts.forEach((p, i) => {
    const q2 = pts[(i + 1) % pts.length] ?? p;
    const m: Pt = [(p[0] + q2[0]) / 2, (p[1] + q2[1]) / 2];
    const dx = m[0] - c[0];
    const dy = m[1] - c[1];
    const k = 22 / (Math.hypot(dx, dy) || 1);
    const t = at + i * 0.5;
    sideTicks(d, p, q2, ticks(i), t);
    d.text([m[0] + dx * k, m[1] + dy * k + 6], String(i + 1), { size: 16, role: 'accent', at: t + 0.1 });
  });
}

const fourFriends: Lesson = {
  id: 'c3-english-ch3-four-friends',
  section: 'story',
  title: bi('Four friends have a fight', 'चार दोस्तों में झगड़ा'),
  steps: [
    step('meet', bi('There are four friends: Circle, Square, Triangle and Rectangle.', 'चार दोस्त हैं: Circle (वृत्त), Square (वर्ग), Triangle (त्रिभुज) और Rectangle (आयत)।'), d => {
      const xs = spread(4, 74);
      FRIENDS.forEach((k, i) => {
        friend(d, k, [xs[i] ?? 160, 110], 26, i * 0.5);
        d.text([xs[i] ?? 160, 170], k, { size: 15, at: i * 0.5 + 0.3 });
      });
    }, ['circle', 'square', 'triangle', 'rectangle']),
    step(
      'fight',
      bi('One day they fight. Each one says, "I am the best!"', 'एक दिन उनमें झगड़ा होता है। हर कोई कहता है, "मैं सबसे अच्छा हूँ!"'),
      d => {
        const xs = spread(4, 74);
        FRIENDS.forEach((k, i) => friend(d, k, [xs[i] ?? 160, 170], 24, 0));
        say(d, [86, 46], ['I am the best!'], [50, 136], { at: 0.6 });
        say(d, [234, 92], ['No, I am the best!'], [270, 146], { at: 1.6 });
      },
      ['fight', 'best'],
      q(bi('Why are the friends fighting?', 'दोस्त क्यों झगड़ रहे हैं?'), [w('Each says it is the best.'), w('They want a ball.'), w('They are hungry.')], 0, bi('Each shape thinks it is the best.', 'हर आकृति सोचती है कि वही सबसे अच्छी है।')),
    ),
  ],
};

const SHAPE_C: Pt = [90, 110];

const circle: Lesson = {
  id: 'c3-english-ch3-circle',
  section: 'story',
  title: bi('Circle: round, with no sharp edges', 'Circle: गोल, कोई नुकीला कोना नहीं'),
  steps: [
    step('round', bi('Circle says, "I am round. I have no sharp edges." Follow the dot: it never turns a corner.', 'Circle कहता है, "मैं गोल हूँ। मेरा कोई नुकीला किनारा (sharp edge) नहीं।" बिंदु देखो: कहीं मुड़ता नहीं।'), d => {
      friend(d, 'circle', SHAPE_C, 56, 0);
      const ring: Pt[] = Array.from({ length: 33 }, (_, i) => [SHAPE_C[0] + 56 * Math.cos((i / 32) * 2 * Math.PI), SHAPE_C[1] + 56 * Math.sin((i / 32) * 2 * Math.PI)]);
      d.dot(ring, { role: 'accent', at: 0.8, dur: 2.5 });
      friend(d, 'triangle', [240, 120], 40, 1.2, { face: false });
      d.circle([240, 76], 10, { role: 'accent', dash: true, stroke: 2.5, at: 2 });
      d.text([240, 190], 'sharp edge', { size: 15, at: 2.2 });
      d.text([90, 196], 'round', { size: 16, role: 'accent', at: 1 });
    }, ['circle', 'round', 'sharp', 'edge']),
    step(
      'things',
      bi('Children draw a smiling face with a circle. A ball, the sun and a wheel are round too.', 'बच्चे circle से मुस्कुराता चेहरा बनाते हैं। गेंद, सूरज और पहिया भी गोल हैं।'),
      d => {
        const xs = spread(4, 72);
        friend(d, 'circle', [xs[0] ?? 52, 100], 26, 0);
        thing(d, 'ball', { at: [xs[1] ?? 124, 100], size: 24, start: 0.5 });
        thing(d, 'sun', { at: [xs[2] ?? 196, 100], size: 26, start: 1 });
        d.circle([xs[3] ?? 268, 100], 26, { stroke: 3, at: 1.5 });
        [0, 1, 2, 3].forEach(k => {
          const a = (k * Math.PI) / 4;
          d.line([(xs[3] ?? 268) - 26 * Math.cos(a), 100 - 26 * Math.sin(a)], [(xs[3] ?? 268) + 26 * Math.cos(a), 100 + 26 * Math.sin(a)], { stroke: 2, at: 1.6 });
        });
        ['face', 'ball', 'sun', 'wheel'].forEach((x, i) => d.text([xs[i] ?? 160, 160], x, { size: 15, at: 0.3 + i * 0.5 }));
      },
      ['smile', 'face', 'round'],
      q(bi('Which shape has no sharp edges?', 'किस आकृति का कोई नुकीला किनारा नहीं है?'), [w('circle'), w('square'), w('triangle')], 0, bi('A circle is round all the way.', 'circle पूरा गोल होता है।')),
    ),
  ],
};

export const SQUARE = corners('square', SHAPE_C, 50);
export const TRIANGLE = corners('triangle', SHAPE_C, 52);
export const RECTANGLE = corners('rectangle', [160, 100], 50);

const square: Lesson = {
  id: 'c3-english-ch3-square',
  section: 'story',
  title: bi('Square: four equal sides', 'Square: चार बराबर भुजाएँ'),
  steps: [
    step('sides', bi(`Square says, "I have ${SQUARE.length} sides. All of them are the same length." Each side has one mark.`, `Square कहता है, "मेरी ${SQUARE.length} भुजाएँ (sides) हैं। सब बराबर लंबी हैं।" हर भुजा पर एक निशान है।`), d => {
      friend(d, 'square', SHAPE_C, 50, 0);
      numberSides(d, SQUARE, SHAPE_C, 0.8, () => 1);
      d.text([240, 100], `${SQUARE.length} sides`, { size: 18, role: 'accent', at: 3 });
      d.text([240, 128], 'all equal', { size: 16, at: 3.2 });
    }, ['square', 'side', 'four']),
    step(
      'sweets',
      bi('Many sweets are square, like these pieces of barfi.', 'कई मिठाइयाँ square होती हैं, जैसे बर्फ़ी के ये टुकड़े।'),
      d => {
        d.path([[40, 180], [280, 180]], { role: 'grid', stroke: 3, at: 0 });
        spread(4, 62).forEach((x, i) => {
          d.rect([x - 24, 120], [x + 24, 168], { stroke: 3, at: 0.3 + i * 0.3 });
          d.path([[x, 128], [x + 16, 144], [x, 160], [x - 16, 144], [x, 128]], { role: 'accent', stroke: 1.5, at: 0.5 + i * 0.3 });
        });
        d.text([160, 80], 'barfi', { size: 18, role: 'accent', at: 1.8 });
      },
      ['sweets', 'square'],
      q(bi('How many sides does a square have?', 'square की कितनी भुजाएँ होती हैं?'), [3, SQUARE.length, 5].map(n => w(String(n))), 1, bi('Count: 1, 2, 3, 4. All four are equal.', 'गिनो: 1, 2, 3, 4। चारों बराबर हैं।')),
    ),
  ],
};

const triangle: Lesson = {
  id: 'c3-english-ch3-triangle',
  section: 'story',
  title: bi('Triangle: three sides', 'Triangle: तीन भुजाएँ'),
  steps: [
    step('sides', bi(`Triangle says, "Look at me! I have ${TRIANGLE.length} sides."`, `Triangle कहता है, "मुझे देखो! मेरी ${TRIANGLE.length} भुजाएँ हैं।"`), d => {
      friend(d, 'triangle', SHAPE_C, 52, 0);
      numberSides(d, TRIANGLE, SHAPE_C, 0.8, () => 0);
      d.text([240, 110], `${TRIANGLE.length} sides`, { size: 18, role: 'accent', at: 2.6 });
    }, ['triangle', 'side']),
    step(
      'things',
      bi('Children draw mountains with triangles. A samosa is a triangle snack.', 'बच्चे triangle से पहाड़ बनाते हैं। समोसा triangle जैसा नाश्ता है।'),
      d => {
        ground(d, 170);
        thing(d, 'mountain', { at: [90, 170], size: 60, start: 0 });
        d.poly([[230, 110], [276, 168], [184, 168]], { stroke: 3, at: 1 });
        d.path([[230, 110], [222, 150], [204, 168]], { role: 'grid', stroke: 1.5, at: 1.3 });
        d.text([90, 200], 'mountains', { size: 15, at: 0.6 });
        d.text([230, 200], 'samosa', { size: 15, at: 1.6 });
      },
      ['mountain', 'triangle'],
      q(bi('How many sides does a triangle have?', 'triangle की कितनी भुजाएँ होती हैं?'), [2, TRIANGLE.length, 4].map(n => w(String(n))), 1, bi('Tri means three. Count the sides: 1, 2, 3.', 'भुजाएँ गिनो: 1, 2, 3।')),
    ),
  ],
};

const rectangle: Lesson = {
  id: 'c3-english-ch3-rectangle',
  section: 'story',
  title: bi('Rectangle: two long and two short sides', 'Rectangle: दो लंबी और दो छोटी भुजाएँ'),
  steps: [
    step('sides', bi('Rectangle has 4 sides. Two are long and the same. Two are short and the same.', 'Rectangle की 4 भुजाएँ हैं। दो लंबी और बराबर हैं। दो छोटी और बराबर हैं।'), d => {
      friend(d, 'rectangle', [160, 100], 50, 0);
      numberSides(d, RECTANGLE, [160, 100], 0.8, i => (i % 2 === 0 ? 2 : 1));
      d.text([90, 200], 'long: 1 and 3', { size: 15, at: 3 });
      d.text([230, 200], 'short: 2 and 4', { size: 15, at: 3.2 });
    }, ['rectangle', 'side']),
    step(
      'things',
      bi('Biscuits, chocolate bars and books are often rectangles.', 'बिस्कुट, चॉकलेट और किताबें अक्सर rectangle होती हैं।'),
      d => {
        d.rect([30, 80], [110, 130], { stroke: 3, at: 0 });
        [[50, 95], [70, 95], [90, 95], [50, 115], [70, 115], [90, 115]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 2.5, { fill: 'ink', fillOpacity: 1, at: 0.2 + i * 0.05 }));
        d.rect([130, 75], [200, 135], { stroke: 3, at: 0.8 });
        [152, 176].forEach(x => d.line([x, 75], [x, 135], { stroke: 1.5, at: 1 }));
        d.line([130, 105], [200, 105], { stroke: 1.5, at: 1 });
        thing(d, 'book', { at: [255, 105], size: 30, start: 1.4 });
        ['biscuit', 'chocolate', 'book'].forEach((x, i) => d.text([[70, 165, 255][i] ?? 160, 170], x, { size: 15, at: 0.4 + i * 0.6 }));
      },
      ['biscuit', 'chocolate'],
      q(bi('How many long sides does a rectangle have?', 'rectangle की कितनी लंबी भुजाएँ होती हैं?'), [w('1'), w('2'), w('4')], 1, bi('Two sides are long. Two are short.', 'दो भुजाएँ लंबी हैं, दो छोटी।')),
    ),
  ],
};

/** The house the friends build together: which shape, where, and its size. */
export const HOUSE: ReadonlyArray<{ kind: ShapeName; c: Pt; s: number }> = [
  { kind: 'square', c: [160, 150], s: 40 },
  { kind: 'triangle', c: [160, 86], s: 40 },
  { kind: 'rectangle', c: [146, 168], s: 12 },
  { kind: 'circle', c: [176, 136], s: 9 },
];

const star: Lesson = {
  id: 'c3-english-ch3-star',
  section: 'story',
  title: bi('The wise star', 'समझदार तारा'),
  steps: [
    step('ask', bi('They cannot decide who is best. They ask the first one they meet: a star.', 'वे तय (decide) नहीं कर पाते कि कौन सबसे अच्छा है। वे सबसे पहले मिलने वाले से पूछते हैं: एक तारा (star)।'), d => {
      thing(d, 'star', { at: [160, 60], size: 34, start: 0 });
      d.circle([150, 56], 2.5, { fill: 'ink', fillOpacity: 1, at: 0.3 });
      d.circle([170, 56], 2.5, { fill: 'ink', fillOpacity: 1, at: 0.3 });
      spread(4, 74).forEach((x, i) => friend(d, FRIENDS[i] ?? 'circle', [x, 170], 24, 0.6 + i * 0.2));
      d.text([160, 124], '?', { size: 28, role: 'accent', at: 1.6 });
    }, ['star', 'decide']),
    step('together', bi('The star says, "Why fight? Together you can make beautiful pictures." Look: they make a house.', 'तारा कहता है, "झगड़ा क्यों? साथ मिलकर तुम सुंदर चित्र बना सकते हो।" देखो: वे मिलकर घर बनाते हैं।'), d => {
      const from: Pt[] = [[52, 188], [266, 190], [40, 50], [280, 50]];
      HOUSE.forEach((h, i) => {
        const f = from[i] ?? [40, 200];
        friend(d, h.kind, f, h.s, 0.2 * i, { face: false, move: { at: 1 + i * 0.8, dur: 0.8, translate: [h.c[0] - f[0], h.c[1] - f[1]] } });
      });
      d.text([160, 226], 'a house', { size: 16, role: 'accent', at: 4.4 });
    }, ['together', 'picture', 'beautiful']),
    step(
      'forever',
      bi('The friends stop fighting. They make a tree and a train too. They stay best friends forever.', 'दोस्त झगड़ना बंद करते हैं। वे पेड़ और रेलगाड़ी भी बनाते हैं। वे हमेशा पक्के दोस्त रहते हैं।'),
      d => {
        d.poly(corners('triangle', [70, 90], 40), { role: 'primary', stroke: 3, at: 0 });
        d.rect([62, 124], [78, 170], { stroke: 3, at: 0.3 });
        [[150, 120], [205, 120], [260, 120]].forEach(([x, y], i) => {
          d.rect([(x ?? 0) - 24, (y ?? 0) - 18], [(x ?? 0) + 24, (y ?? 0) + 18], { stroke: 3, at: 0.8 + i * 0.3 });
          d.circle([(x ?? 0) - 12, (y ?? 0) + 26], 8, { stroke: 2.5, at: 1 + i * 0.3 });
          d.circle([(x ?? 0) + 12, (y ?? 0) + 26], 8, { stroke: 2.5, at: 1 + i * 0.3 });
        });
        d.text([70, 196], 'tree', { size: 15, at: 0.5 });
        d.text([205, 186], 'train', { size: 15, at: 2 });
      },
      ['tree', 'train', 'friend'],
      q(bi('What do the friends learn?', 'दोस्त क्या सीखते हैं?'), [w('Together we can make wonders.'), w('Circle is the best.'), w('Fighting is good.')], 0, bi('The star shows them that working together is best.', 'तारा उन्हें दिखाता है कि मिलकर काम करना सबसे अच्छा है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 31 and 32: "a" and "an".

export const VOWELS = ['a', 'e', 'i', 'o', 'u'] as const;
/** "an" before a word that starts with a vowel letter, "a" before the others (the book's words). */
export const article = (word: string): 'a' | 'an' => ((VOWELS as readonly string[]).includes(word.charAt(0)) ? 'an' : 'a');
export const A_WORDS = ['dog', 'cow', 'sparrow'] as const;
export const AN_WORDS = ['eagle', 'umbrella', 'icecream'] as const;
export const MIXED = ['hen', 'egg', 'orange', 'banana'] as const;
const shown = (word: string): string => (word === 'icecream' ? 'ice-cream' : word);

function articleRow(d: Draw, list: readonly string[], at: number): void {
  const xs = spread(list.length, list.length > 3 ? 74 : 96);
  list.forEach((word, i) => {
    const x = xs[i] ?? 160;
    pic(d, word, [x, 104], 26, at + i * 0.6);
    const art = article(word);
    d.text([x, 162], art, { size: 20, role: art === 'an' ? 'accent' : 'ink', at: at + i * 0.6 + 0.3 });
    d.text([x, 188], shown(word), { size: 16, at: at + i * 0.6 + 0.4 });
  });
}

const aAn: Lesson = {
  id: 'c3-english-ch3-a-an',
  section: 'grammar',
  title: bi('a or an?', 'a या an?'),
  steps: [
    step('vowels', bi('a, e, i, o and u are vowels. The other letters are consonants.', 'a, e, i, o, u स्वर (vowels) हैं। बाकी अक्षर व्यंजन (consonants) हैं।'), d => {
      tiles(d, [160, 70], VOWELS.join(''), { tile: 40, mark: [0, 1, 2, 3, 4], at: 0, every: 0.3 });
      d.text([160, 124], 'vowels', { size: 18, role: 'accent', at: 1.8 });
      tiles(d, [160, 176], 'bcdfg', { tile: 30, at: 2.2 });
      d.text([160, 220], 'consonants', { size: 16, at: 3 });
    }, ['vowel', 'consonant']),
    step('a', bi('Use a before a word that starts with a consonant: a dog, a cow, a sparrow.', 'व्यंजन से शुरू होने वाले शब्द से पहले a लगाओ: a dog, a cow, a sparrow।'), d => articleRow(d, A_WORDS, 0), ['dog', 'cow', 'sparrow']),
    step('an', bi('Use an before a word that starts with a vowel: an eagle, an umbrella, an ice-cream.', 'स्वर से शुरू होने वाले शब्द से पहले an लगाओ: an eagle, an umbrella, an ice-cream।'), d => articleRow(d, AN_WORDS, 0), ['eagle', 'umbrella', 'ice cream']),
    step(
      'mixed',
      bi('A brown hen laid an egg. Look at the first letter of each word.', 'A brown hen laid an egg. हर शब्द का पहला अक्षर देखो।'),
      d => articleRow(d, MIXED, 0),
      ['hen', 'egg', 'orange'],
      q(bi('Which goes before orange?', 'orange से पहले क्या आएगा?'), [w('a'), w('an')], ['a', 'an'].indexOf(article('orange')), bi('orange starts with o, a vowel. So we say an orange.', 'orange, o (स्वर) से शुरू होता है। इसलिए an orange।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Page 33: write about your friend (the book's frame, with an example).

export const MY_FRIEND = { name: 'Rani', age: 8, colour: 'blue', game: 'kho-kho' } as const;

const myFriend: Lesson = {
  id: 'c3-english-ch3-my-friend',
  section: 'writing',
  title: bi('Writing about my friend', 'अपने दोस्त के बारे में लिखना'),
  steps: [
    step('name', bi(`My friend’s name is ${MY_FRIEND.name}. She is a girl. She is ${MY_FRIEND.age} years old.`, `मेरी दोस्त का नाम ${MY_FRIEND.name} है। वह लड़की है। वह ${MY_FRIEND.age} साल की है। (She = लड़की के लिए)`), d => {
      ground(d);
      front(d, { at: [80, 196], pose: 'wave', look: 'girl', height: 120, start: 0 });
      card(d, [210, 70], MY_FRIEND.name, { size: 20, at: 0.6, role: 'accent' });
      d.text([210, 120], `${MY_FRIEND.age} years old`, { size: 17, at: 1.2 });
      d.text([210, 150], 'She is a girl.', { size: 16, at: 1.6 });
    }, ['friend', 'name', 'age']),
    step(
      'likes',
      bi(`Her favourite colour is ${MY_FRIEND.colour}. She likes to play ${MY_FRIEND.game}. I love my friend.`, `उसका मनपसंद रंग ${MY_FRIEND.colour} है। उसे ${MY_FRIEND.game} खेलना पसंद है। मुझे अपनी दोस्त से प्यार है।`),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'stand', look: 'girl', height: 120, start: 0 });
        draw(d, 'crayon', { at: [210, 70], size: 22, start: 0.4 });
        d.text([210, 108], MY_FRIEND.colour, { size: 17, at: 0.6 });
        front(d, { at: [210, 196], pose: 'armsOut', look: 'boy', height: 70, start: 1 });
        d.text([210, 222], MY_FRIEND.game, { size: 16, at: 1.4 });
      },
      ['colour', 'play'],
      q(bi('For a girl we write ___ likes to play.', 'लड़की के लिए हम क्या लिखते हैं: ___ likes to play?'), [w('She'), w('He')], 0, bi('She is for a girl. He is for a boy.', 'She लड़की के लिए, He लड़के के लिए।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 34 and 35: the rhyme "What do You do?", shown as animals doing things.

export const RHYME: ReadonlyArray<{ who: string; does: string }> = [
  { who: 'birds', does: 'chirp and sing' },
  { who: 'monkeys', does: 'jump and swing' },
  { who: 'dogs', does: 'run and bark' },
  { who: 'cats', does: 'mew in the dark' },
  { who: 'elephants', does: 'raise their trunks' },
  { who: 'lions', does: 'roar and hunt' },
];
const RHYME_PIC: Record<string, string> = { birds: 'bird', monkeys: 'monkey', dogs: 'dog', cats: 'cat', elephants: 'elephant', lions: 'lion' };

function rhymePair(d: Draw, k: number): void {
  [0, 1].forEach(j => {
    const r = RHYME[k + j];
    if (!r) {
      return;
    }
    const x = j === 0 ? 85 : 235;
    const word = RHYME_PIC[r.who] ?? 'bird';
    pic(d, word, [x, word === 'bird' ? 90 : 110], word === 'elephant' ? 36 : 30, j * 1.2, { move: r.who === 'monkeys' ? { at: 1.6, dur: 0.6, translate: [0, -20] } : undefined });
    d.text([x, 170], `We are ${r.who}.`, { size: 15, at: j * 1.2 + 0.3 });
    d.text([x, 194], `We ${r.does}.`, { size: 15, role: 'accent', at: j * 1.2 + 0.6 });
  });
}

const rhyme: Lesson = {
  id: 'c3-english-ch3-what-do-you-do',
  section: 'rhyme',
  title: bi('Rhyme: What do you do?', 'कविता: तुम क्या करते हो?'),
  steps: [
    step('birds', bi('"Who are you? What do you do?" Birds chirp and sing. Monkeys jump and swing.', '"तुम कौन हो? क्या करते हो?" पक्षी (birds) चहचहाते हैं। बंदर (monkeys) कूदते और झूलते हैं।'), d => rhymePair(d, 0), ['birds', 'monkey', 'jump', 'swing']),
    step('dogs', bi('Dogs run and bark. Cats mew in the dark.', 'कुत्ते (dogs) दौड़ते और भौंकते हैं। बिल्लियाँ (cats) अँधेरे में म्याऊँ करती हैं।'), d => rhymePair(d, 2), ['dog', 'cat', 'run']),
    step(
      'big',
      bi('Elephants raise their trunks. Lions roar and hunt.', 'हाथी (elephants) अपनी सूँड़ उठाते हैं। शेर (lions) दहाड़ते और शिकार करते हैं।'),
      d => rhymePair(d, 4),
      ['elephant', 'trunk', 'lion'],
      q(bi('What do monkeys do in the rhyme?', 'कविता में बंदर क्या करते हैं?'), [w('jump and swing'), w('raise their trunks'), w('mew in the dark')], 0, bi('Monkeys jump and swing on trees.', 'बंदर पेड़ों पर कूदते और झूलते हैं।')),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 3,
  subject: 'english',
  number: 3,
  topicId: 'class3.english.3',
  title: chapterTitle(3, 'english', 3),
  sections: [
    { id: 'story', title: bi('The story: four shape friends', 'कहानी: चार आकृति-दोस्त'), ref: '3' },
    { id: 'grammar', title: bi('a and an', 'a और an'), ref: '3' },
    { id: 'writing', title: bi('My friend', 'मेरा दोस्त'), ref: '3' },
    { id: 'rhyme', title: bi('Fun with words: What do you do?', 'शब्दों का मज़ा: तुम क्या करते हो?'), ref: '3' },
  ],
  lessons: [fourFriends, circle, square, triangle, rectangle, star, aAn, myFriend, rhyme],
};

