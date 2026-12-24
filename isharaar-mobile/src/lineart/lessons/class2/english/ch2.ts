/**
 * Class 2 English (Mridang), chapter 2: Picture Reading (चित्र पठन). Book: bemr102 (pages 8 to 17).
 * Picture lessons: the picture of children at play, the story "OUT! OUT!" (Jeet, Babli and the home-made ball),
 * words with the letter e, opposites and joining with "and". English words stay in English in both languages.
 */
import { arc, front, ground, person, type FrontPose } from '@/lineart/gen/figures';
import { arrow, bi, card, pic, picRow, say, spread, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The children of the story, in the order they appear. */
export const CHILDREN = ['Jeet', 'Babli', 'Mohit'] as const;

/** What Babli made the ball from (page 12): rolled, then tied with a string. */
export const BALL_MADE_OF = ['rags', 'paper', 'wool'] as const;

/** The book's order exercise (page 13), in the story's order. */
export const STORY_ORDER = ['Jeet got ready to throw the ball.', 'Jeet threw the ball.', 'Babli hit the ball.', "The ball went into Mohit's garden.", 'They lost the ball.'] as const;

/** The short-e words of page 14, row by row. */
export const E_ROWS: ReadonlyArray<readonly string[]> = [
  ['egg', 'engine', 'elephant'],
  ['pen', 'pencil', 'bell'],
  ['kettle', 'hen', 'well'],
];

/** The opposites of page 15 (up and down is the book's example). */
export const OPPOSITES: ReadonlyArray<readonly [string, string]> = [
  ['up', 'down'],
  ['in', 'out'],
  ['open', 'closed'],
  ['fat', 'thin'],
  ['hot', 'cold'],
  ['small', 'big'],
];

const G = 196;
/** Hands over the eyes: the child who counts in hide and seek. */
const COVER_EYES: FrontPose = { arms: [[30, -160], [30, -160]], legs: [[4, 0], [4, 0]] };

/** A boy holding a bat out in front (side view, facing right unless `left`). */
function batter(d: Draw, x: number, o: { at?: number; look?: 'boy' | 'girl'; left?: boolean; swing?: number } = {}): void {
  const at = o.at ?? d.t;
  const f = o.left ? -1 : 1;
  person(d, { at: [x, G], pose: 'hold', look: o.look ?? 'boy', height: 110, start: at, facing: o.left ? 'left' : 'right' });
  glyphBat(d, [x + f * 22, 110], f, at + 0.3);
  if (o.swing !== undefined) {
    d.path([[x + f * 20, 100], [x + f * 50, 112], [x + f * 58, 140]], { role: 'grid', stroke: 2, dash: true, at: o.swing });
  }
}

/** A cricket bat held up: the handle at the bottom (in the hand), the blade above, tilted back. */
function glyphBat(d: Draw, c: Pt, f: number, at: number): void {
  pic(d, 'bat', c, 25, at, { rotate: 180 - f * 25 });
}

/** A child skipping: feet off the ground, the rope passing under the feet from hand to hand. */
function skipper(d: Draw, x: number, look: 'boy' | 'girl', at: number): void {
  front(d, { at: [x, G - 14], pose: { arms: [[30, 10], [30, 10]], legs: [[6, -10], [6, -10]] }, look, height: 100, start: at });
  d.path(arc([x, 132], 26, 0, 180, 16, 64), { role: 'accent', stroke: 2.5, at: at + 0.4 });
}

// ---------------------------------------------------------------------------------------------------
// Picture reading (pages 8 and 9).

const picturePlay: Lesson = {
  id: 'c2-english-ch2-hide-seek',
  section: 'picture',
  title: bi('Look at the picture: hide and seek', 'चित्र देखो: छुपन-छुपाई'),
  steps: [
    step(
      'count',
      bi('One child shuts her eyes at the tree. She counts: 1, 2, 3...', 'एक बच्ची पेड़ के पास आँखें बंद करती है। वह गिनती है: 1, 2, 3...'),
      d => {
        ground(d, G);
        pic(d, 'tree', [90, 136], 60, 0);
        front(d, { at: [150, G], pose: COVER_EYES, look: 'girl', height: 100, start: 0.4 });
        ['1', '2', '3'].forEach((n, i) => d.text([210 + i * 30, 70], n, { size: 22, at: 1 + i * 0.5, role: 'accent' }));
      },
      ['tree', 'numbers'],
    ),
    step(
      'hide',
      bi('The others hide: behind a bush, behind a tree.', 'बाक़ी बच्चे छुप जाते हैं: झाड़ी के पीछे, पेड़ के पीछे।'),
      d => {
        ground(d, G);
        front(d, { at: [80, G], pose: 'stand', look: 'boy', height: 90 });
        d.poly([[30, G], [40, 150], [70, 132], [110, 136], [130, 160], [134, G]], { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.35, at: 0.8 });
        pic(d, 'tree', [240, 136], 60, 0.2);
        front(d, { at: [280, G], pose: 'stand', look: 'girl', height: 90, start: 0.3 });
        card(d, [160, 40], 'hide and seek', { at: 1.4, size: 18 });
      },
      ['hide-and-seek'],
      q(bi('What game are the children playing?', 'बच्चे कौन-सा खेल खेल रहे हैं?'), [w('hide and seek'), w('bat and ball'), w('skipping')], 0, bi('One child counts. The others hide.', 'एक बच्चा गिनता है। बाक़ी छुपते हैं: hide and seek।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The story "OUT! OUT!" (pages 10 to 12).

const holiday: Lesson = {
  id: 'c2-english-ch2-holiday',
  section: 'story',
  title: bi('Jeet and Babli play', 'जीत और बबली खेलते हैं'),
  steps: [
    step(
      'skip',
      bi('It was a holiday. Jeet and Babli skipped the rope.', 'छुट्टी का दिन था। जीत और बबली ने रस्सी कूदी (skipped the rope)।'),
      d => {
        ground(d, G);
        skipper(d, 100, 'boy', 0);
        skipper(d, 230, 'girl', 0.4);
        d.text([100, 40], 'Jeet', { size: 18, at: 1.2 });
        d.text([230, 40], 'Babli', { size: 18, at: 1.4 });
      },
      ['holiday'],
    ),
    step(
      'bat-ball',
      bi('Then they played bat and ball. Jeet got ready to throw the ball.', 'फिर वे bat and ball खेले। जीत गेंद फेंकने को तैयार हुआ।'),
      d => {
        ground(d, G);
        person(d, { at: [80, G], pose: 'throw', look: 'boy', height: 110 });
        pic(d, 'ball', [62, 92], 9, 0.5);
        batter(d, 240, { look: 'girl', left: true, at: 0.6 });
        d.text([80, 40], 'Jeet', { size: 18, at: 1.2 });
        d.text([240, 40], 'Babli', { size: 18, at: 1.4 });
      },
      ['ball', 'throw'],
      q(bi('Who got ready to throw the ball?', 'गेंद फेंकने को कौन तैयार हुआ?'), [w('Jeet'), w('Babli'), w('Mohit')], 0, bi('Jeet got ready to throw the ball.', 'जीत (Jeet) गेंद फेंकने को तैयार हुआ।')),
    ),
  ],
};

const lostBall: Lesson = {
  id: 'c2-english-ch2-lost-ball',
  section: 'story',
  title: bi('The ball is lost', 'गेंद खो गई'),
  steps: [
    step(
      'hit',
      bi('Jeet threw the ball. Babli hit the ball.', 'जीत ने गेंद फेंकी। बबली ने गेंद पर बल्ला मारा (hit)।'),
      d => {
        ground(d, G);
        person(d, { at: [70, G], pose: 'throw', look: 'boy', height: 105 });
        batter(d, 230, { look: 'girl', left: true, at: 0.2, swing: 1.6 });
        pic(d, 'ball', [100, 100], 8, 0.6, { move: { at: 0.8, dur: 0.8, translate: [100, 20] } });
        arrow(d, [120, 60], [190, 60], { at: 0.8 });
        arrow(d, [190, 40], [120, 30], { at: 1.8 });
      },
      ['hit'],
    ),
    step(
      'garden',
      bi("The ball went into Mohit's garden. His house was locked.", 'गेंद मोहित के बगीचे (garden) में चली गई। उसका घर बंद (locked) था।'),
      d => {
        ground(d, G);
        d.rect([140, 150], [300, G], { role: 'grid', stroke: 2.5 });
        pic(d, 'house', [230, 106], 44, 0.2);
        pic(d, 'lock', [230, 175], 10, 0.8);
        pic(d, 'flower', [165, 168], 12, 0.4);
        pic(d, 'flower', [285, 168], 12, 0.5);
        d.path([[40, 120], [90, 50], [150, 70], [175, 140]], { role: 'accent', stroke: 2.5, dash: true, at: 1 });
        pic(d, 'ball', [175, 140], 7, 1.6);
        d.text([60, 220], "Mohit's garden", { size: 15, at: 2 });
      },
      ['garden'],
      q(bi('Where did the ball go?', 'गेंद कहाँ चली गई?'), [w("Mohit's garden"), w('the river'), w('the school')], 0, bi("The ball went into Mohit's garden.", 'गेंद मोहित के बगीचे में चली गई।')),
    ),
    step(
      'stopped',
      bi('They could not find the ball. So the game stopped.', 'उन्हें गेंद नहीं मिली। इसलिए खेल रुक गया (stopped)।'),
      d => {
        ground(d, G);
        front(d, { at: [110, G], pose: 'handsOnHips', look: 'boy', height: 100 });
        front(d, { at: [210, G], pose: 'handsOnHips', look: 'girl', height: 96, start: 0.3 });
        d.text([160, 60], '?', { size: 40, at: 1, role: 'accent' });
      },
      [],
    ),
  ],
};

const makeBall: Lesson = {
  id: 'c2-english-ch2-make-ball',
  section: 'story',
  title: bi('Babli makes a ball', 'बबली गेंद बनाती है'),
  steps: [
    step(
      'things',
      bi('Babli knew how to make a ball. They got rags, paper and wool.', 'बबली गेंद बनाना जानती थी। वे कपड़े के टुकड़े (rags), काग़ज़ (paper) और ऊन (wool) लाए।'),
      d => picRow(d, BALL_MADE_OF, { labels: [...BALL_MADE_OF], size: 32 }),
      [],
    ),
    step(
      'roll',
      bi('She rolled rags, paper and wool into a ball.', 'उसने कपड़े, काग़ज़ और ऊन को लपेटकर गेंद बनाई (rolled)।'),
      d => {
        pic(d, 'rag', [60, 70], 24, 0);
        pic(d, 'paper', [60, 130], 20, 0.2);
        pic(d, 'wool', [60, 190], 20, 0.4);
        arrow(d, [100, 130], [170, 130], { at: 1 });
        d.circle([230, 130], 40, { stroke: 3, at: 1.4 });
        d.path([[200, 110], [240, 100], [260, 130], [230, 160], [205, 140]], { role: 'grid', stroke: 2, at: 1.6 });
        card(d, [230, 40], 'rolled', { at: 2, size: 18 });
      },
      [],
    ),
    step(
      'tie',
      bi('She tied the ball with a string. They liked the new ball.', 'उसने गेंद को धागे (string) से बाँधा। उन्हें नई गेंद पसंद आई।'),
      d => {
        d.circle([160, 125], 50, { stroke: 3 });
        d.path([[110, 125], [160, 110], [210, 125]], { role: 'accent', stroke: 3, at: 0.6 });
        d.path([[160, 75], [148, 125], [160, 175]], { role: 'accent', stroke: 3, at: 0.9 });
        card(d, [160, 210], 'string', { at: 1.4, size: 18 });
      },
      ['thread'],
      q(bi('What did Babli tie the ball with?', 'बबली ने गेंद किससे बाँधी?'), [w('a string'), w('a rope'), w('a bat')], 0, bi('She tied the ball with a string.', 'उसने गेंद धागे (string) से बाँधी।')),
    ),
  ],
};

const outOut: Lesson = {
  id: 'c2-english-ch2-out-out',
  section: 'story',
  title: bi('OUT! OUT!', 'OUT! OUT! (आउट!)'),
  steps: [
    step(
      'swap',
      bi('This time Babli picked the ball. Jeet picked the bat.', 'इस बार बबली ने गेंद ली। जीत ने बल्ला (bat) लिया।'),
      d => {
        ground(d, G);
        person(d, { at: [80, G], pose: 'throw', look: 'girl', height: 105 });
        d.circle([62, 90], 8, { stroke: 2.5, at: 0.5 });
        batter(d, 240, { look: 'boy', left: true, at: 0.6 });
        d.text([80, 40], 'Babli', { size: 18, at: 1.2 });
        d.text([240, 40], 'Jeet', { size: 18, at: 1.4 });
      },
      ['bat'],
    ),
    step(
      'scatter',
      bi('Jeet hit the ball hard. The ball opened up. Pieces flew in the air!', 'जीत ने गेंद को ज़ोर से मारा। गेंद खुल गई। टुकड़े हवा में बिखर गए!'),
      d => {
        d.circle([160, 130], 22, { stroke: 3, hideAt: 1 });
        const bits: Pt[] = [[70, 60], [130, 40], [200, 50], [260, 80], [250, 170], [80, 170], [160, 200]];
        bits.forEach((p, i) => {
          d.path([[160, 130], p], { role: 'grid', stroke: 1.5, dash: true, at: 1 + i * 0.1, dur: 0.3 });
          d.poly([[p[0] - 10, p[1] - 6], [p[0] + 8, p[1] - 8], [p[0] + 10, p[1] + 6], [p[0] - 8, p[1] + 8]], { role: i % 2 ? 'accent' : 'ink', stroke: 2.5, at: 1.3 + i * 0.1 });
        });
      },
      [],
    ),
    step(
      'catch',
      bi('Babli jumped and caught a piece of rag. She shouted, "OUT! OUT!"', 'बबली ने कूदकर कपड़े का एक टुकड़ा पकड़ा। वह चिल्लाई, "OUT! OUT!"'),
      d => {
        ground(d, G);
        person(d, { at: [120, G - 16], pose: 'catch', look: 'girl', height: 110 });
        pic(d, 'rag', [160, 90], 14, 0.6);
        say(d, [240, 50], 'OUT! OUT!', [160, 76], { at: 1.2, size: 20 });
      },
      [],
      q(bi('What did Babli catch?', 'बबली ने क्या पकड़ा?'), [w('a piece of rag'), w('the bat'), w('a mango')], 0, bi('The ball opened. She caught a piece of rag.', 'गेंद खुल गई। उसने कपड़े का एक टुकड़ा पकड़ा।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The letter e (page 14), opposites (page 15) and joining with "and" (page 16).

const shortE: Lesson = {
  id: 'c2-english-ch2-short-e',
  section: 'words',
  title: bi('Words with the letter e', 'अक्षर e वाले शब्द'),
  steps: E_ROWS.map((row, k) =>
    step(
      `row-${k + 1}`,
      k === 0
        ? bi(`an ${row.join(', an ')}: these begin with e.`, `an ${row.join(', an ')}: ये e से शुरू होते हैं।`)
        : bi(`${row.join(', ')}: find the e.`, `${row.join(', ')}: e ढूँढो।`),
      d => picRow(d, row, { part: word => (k === 0 ? [0, 1] : [word.indexOf('e'), word.indexOf('e') + 1]) }),
      k === 0 ? ['egg', 'engine', 'elephant'] : k === 1 ? ['pen', 'pencil'] : ['kettle', 'hen', 'well'],
      k === 0
        ? q(bi('Which is right?', 'कौन-सा सही है?'), [w('an egg'), w('a egg')], 0, bi('egg begins with e, so we write an egg.', 'egg, e से शुरू होता है, इसलिए an egg।'))
        : k === 2
          ? q(bi('Which word has e in it?', 'किस शब्द में e है?'), [w('hen'), w('cat'), w('man')], 0, bi('h-e-n has an e in the middle.', 'h-e-n के बीच में e है।'))
          : undefined,
    ),
  ),
};

/** Draws one opposite pair: word `i` of OPPOSITES on the left (x 85) and the right (x 235). */
function oppositePair(d: Draw, pair: readonly [string, string], y: number, at: number): void {
  const [a, b] = pair;
  const left = 70;
  const right = 250;
  const drawOne = (word: string, x: number, t: number) => {
    switch (word) {
      case 'up':
        arrow(d, [x, y + 20], [x, y - 22], { at: t });
        break;
      case 'down':
        arrow(d, [x, y - 22], [x, y + 20], { at: t });
        break;
      case 'in':
      case 'out':
        pic(d, 'box', [x, y + 2], 22, t);
        d.circle(word === 'in' ? [x, y + 6] : [x + 40, y - 14], 7, { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.5, at: t + 0.3 });
        break;
      case 'open':
      case 'closed':
        d.rect([x - 16, y - 24], [x + 16, y + 24], { stroke: 3, at: t });
        if (word === 'open') {
          d.poly([[x - 16, y - 24], [x - 34, y - 18], [x - 34, y + 30], [x - 16, y + 24]], { role: 'accent', stroke: 2.5, at: t + 0.3 });
        } else {
          d.rect([x - 13, y - 21], [x + 13, y + 21], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: t + 0.3 });
        }
        break;
      case 'fat':
        d.rect([x - 22, y - 20], [x + 22, y + 20], { stroke: 3, at: t });
        d.line([x - 22, y - 12], [x + 22, y - 12], { role: 'grid', stroke: 1.5, at: t });
        break;
      case 'thin':
        d.rect([x - 22, y - 4], [x + 22, y + 4], { stroke: 3, at: t });
        break;
      case 'hot':
        pic(d, 'cup', [x, y + 4], 18, t);
        [-6, 4].forEach((dx, i) => d.path([[x + dx, y - 16], [x + dx - 4, y - 24], [x + dx + 2, y - 32]], { role: 'accent', stroke: 2, at: t + 0.3 + i * 0.1 }));
        break;
      case 'cold':
        pic(d, 'ice', [x, y], 20, t);
        break;
      case 'small':
        d.circle([x, y + 12], 8, { stroke: 3, at: t });
        break;
      case 'big':
        d.circle([x, y], 22, { stroke: 3, at: t });
        break;
    }
  };
  drawOne(a, left, at);
  d.text([left + 34, y + 8], a, { size: 17, at: at + 0.3, anchor: 'start' });
  d.text([160, y + 8], '-', { size: 17, at: at + 0.6 });
  drawOne(b, right, at + 0.6);
  d.text([right - 36, y + 8], b, { size: 17, at: at + 0.9, anchor: 'end', role: 'accent' });
}

const opposites: Lesson = {
  id: 'c2-english-ch2-opposites',
  section: 'words',
  title: bi('Opposites', 'उलटे अर्थ वाले शब्द'),
  steps: [0, 3].map((from, k) => {
    const three = OPPOSITES.slice(from, from + 3);
    return step(
      `pairs-${k + 1}`,
      bi(three.map(([a, b]) => `${a} - ${b}`).join(', '), `उलटे शब्द: ${three.map(([a, b]) => `${a} - ${b}`).join(', ')}`),
      d => three.forEach((pair, i) => oppositePair(d, pair, 50 + i * 70, i * 1.2)),
      k === 0 ? ['up', 'in', 'open'] : ['fat', 'thin', 'hot', 'cold'],
      k === 0
        ? q(bi('What is the opposite of in?', 'in का उलटा क्या है?'), [w('out'), w('up'), w('open')], 0, bi('A ball is in the box or out of the box.', 'गेंद डिब्बे के अंदर (in) या बाहर (out)।'))
        : q(bi('What is the opposite of hot?', 'hot का उलटा क्या है?'), [w('cold'), w('thin'), w('big')], 0, bi('Tea is hot. Ice is cold.', 'चाय गरम (hot) है। बर्फ़ ठंडी (cold) है।')),
    );
  }),
};

/** The book's "join with and" sentences (page 16): two sentences, one joined sentence. */
export const AND_SENTENCES: ReadonlyArray<{ two: readonly [string, string]; joined: string; pics: readonly [string, string] }> = [
  { two: ['Suresh went to school.', 'Gopal went to school.'], joined: 'Suresh and Gopal went to school.', pics: ['boy', 'boy'] },
  { two: ['I like to eat mangoes.', 'I like to eat grapes.'], joined: 'I like to eat mangoes and grapes.', pics: ['mango', 'grapes'] },
  { two: ['The cat sat on the mat.', 'The dog sat on the mat.'], joined: 'The cat and the dog sat on the mat.', pics: ['cat', 'dog'] },
];

const joinAnd: Lesson = {
  id: 'c2-english-ch2-and',
  section: 'words',
  title: bi('Join with and', 'and से जोड़ो'),
  steps: AND_SENTENCES.map((s, k) =>
    step(
      `and-${k + 1}`,
      bi(`${s.two[0]} ${s.two[1]} Together: ${s.joined}`, `दो वाक्य and से एक बनते हैं: ${s.joined}`),
      d => {
        const xs = spread(2, 170);
        s.pics.forEach((name, i) => pic(d, name, [xs[i] ?? 0, 70], 30, i * 0.4));
        card(d, [160, 70], 'and', { at: 1, size: 20, role: 'accent' });
        d.text([160, 160], s.joined, { size: s.joined.length > 30 ? 15 : 17, at: 1.4 });
      },
      [],
      k === 2 ? q(bi('The cat sat. The dog sat. Join them: The cat ___ the dog sat.', 'The cat ___ the dog sat. खाली जगह में क्या आएगा?'), [w('and'), w('or'), w('up')], 0, bi('and joins the two: the cat and the dog.', 'and दोनों को जोड़ता है: the cat and the dog।')) : undefined,
    ),
  ),
};

export const CHAPTER_2: Chapter = {
  klass: 2,
  subject: 'english',
  number: 2,
  topicId: 'class2.english.2',
  title: chapterTitle(2, 'english', 2),
  sections: [
    { id: 'picture', title: bi('Picture reading', 'चित्र पठन'), ref: '2' },
    { id: 'story', title: bi('The story: OUT! OUT!', 'कहानी: OUT! OUT!'), ref: '2' },
    { id: 'words', title: bi('Words: e, opposites, and', 'शब्द: e, उलटे शब्द, and'), ref: '2' },
  ],
  lessons: [picturePlay, holiday, lostBall, makeBall, outOut, shortE, opposites, joinAnd],
};
