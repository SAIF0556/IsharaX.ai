/**
 * Picture lessons for Class 2 Hindi, chapter 3: Mala’s Silver Anklet (माला की चाँदी की पायल). Book: Sarangi,
 * bhsr103.pdf. The story by ऐनी बेसंट, retold: Mala loves to scare the cat, Nani, her little brother and the postman;
 * Mother gives her silver anklets with tiny bells; now everyone knows she is coming, so nobody gets scared; she takes
 * the anklets off. Then the full stop (।) and the question mark (?), and the akshar puzzle that makes the title.
 * The anklet’s jingle is shown as moving marks and written words, never as something to hear. Hindi words being
 * taught stay in Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch3-`.
 * Test: __tests__/lineart/class2/hindi/chapter3.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, type PersonLook } from '@/lineart/gen/figures';
import { anklet, envelope, openBox, smallBox } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, arrow, b, blocks, bubble, card, face, hi, lab, nth, shake, tick } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Whom Mala scares, in the book’s order, with the word she says to each and what each does once she wears the anklets. */
export const SCARED = [
  { who: 'बिल्ली', en: 'the cat', says: 'हुश्श्श्!', then: { en: 'jumps away', hi: 'कूद गई' } },
  { who: 'नानी', en: 'Nani', says: 'हेएए!', then: { en: 'turns round', hi: 'पलट गईं' } },
  { who: 'छोटा भाई', en: 'her little brother', says: 'धप्प!', then: { en: 'runs outside', hi: 'बाहर भाग गया' } },
  { who: 'डाकिया', en: 'the postman', says: 'भऊऊ!', then: { en: 'leaves', hi: 'निकल गया' } },
] as const;
/** The gift: what Mother gives, what it is wrapped in, what it is made of. */
export const GIFT = { box: 'डिब्बी', paper: 'नीले कागज़', metal: 'चाँदी' } as const;
/** The book’s four answers to “why did Mala take the anklets off?” (page 12); the second is right. */
export const WHY_OFF = [
  { en: 'They were pricking her', hi: 'पायल चुभ रही थी' },
  { en: 'Everyone knew she was coming', hi: 'सबको उसका आना पता चलता' },
  { en: 'Everyone loved the sound', hi: 'सबको आवाज़ में मज़ा आता' },
  { en: 'One anklet was lost', hi: 'एक पायल खो गई थी' },
] as const;
export const WHY_OFF_ANSWER = 1;
/** The two sentences of the punctuation task (page 13), with the mark each needs. */
export const MARKED = [
  { words: 'क्या माला को नई पायल मिली', mark: '?' },
  { words: 'माला पायल पहनकर घूमने लगी', mark: '।' },
] as const;
/** A sentence that starts with क्या asks something, so it ends with “?”. */
export const markFor = (words: string): '?' | '।' => (words.startsWith('क्या') ? '?' : '।');
/** The words of the title the puzzle builds from akshar. */
export const TITLE_WORDS = ['माला', 'की', 'चाँदी', 'की', 'पायल'] as const;

const G = 196;

type Move = NonNullable<Parameters<typeof person>[1]['move']>;

/** Mala: a girl, small. */
function mala(d: Draw, at: Pt, o: { pose?: 'stand' | 'walk' | 'jump' | 'armsUp' | 'say'; facing?: 'left' | 'right'; height?: number; start?: number; move?: Move } = {}) {
  person(d, { at, pose: o.pose ?? 'stand', look: 'girl', height: o.height ?? 86, facing: o.facing, start: o.start, move: o.move });
}

/** Each of the four people (or the cat) Mala scares, drawn at `at`. */
function scaredOne(d: Draw, i: number, at: Pt, o: { pose?: 'stand' | 'run' | 'walk'; facing?: 'left' | 'right'; start?: number } = {}) {
  const looks: Array<PersonLook | null> = [null, 'woman', 'boy', 'adult'];
  const look = looks[i];
  if (look === null || look === undefined) {
    animal(d, 'cat', { at, scale: 0.8, action: o.pose === 'run' ? 'jump' : undefined, facing: o.facing, start: o.start });
    return;
  }
  person(d, { at, pose: o.pose ?? 'stand', look, height: look === 'boy' ? 66 : 96, facing: o.facing, start: o.start });
  if (i === 3) {
    glyph(d, envelope, { at: [at[0] + (o.facing === 'left' ? -14 : 14), at[1] - 50], size: 9, start: o.start });
  }
}

/** Two small scenes side by side: Mala scaring scared[i] (left half) and scared[j] (right half). */
function twoScares(d: Draw, i: number, j: number) {
  d.line([160, 30], [160, 200], { role: 'grid', stroke: 1.5, dash: true });
  [i, j].forEach((k, side) => {
    const x0 = side * 160;
    d.after(side * 0.8);
    scaredOne(d, k, [x0 + 110, G], { facing: 'left' });
    mala(d, [x0 + 46, G], { pose: 'armsUp' });
    bubble(d, [x0 + 66, 44], 96, 32, hi(nth(SCARED, k).says), [x0 + 52, 96], { size: 17 });
    lab(d, [x0 + 110, 222], hi(nth(SCARED, k).who), { size: 15 });
  });
  ground(d);
}

const scaring: Lesson = {
  id: 'c2-hindi-ch3-scaring',
  section: 'story',
  title: b('Mala likes to scare', 'माला सबको डराती'),
  steps: [
    step(
      'cat-nani',
      b(`Mala jumps out and scares ${SCARED[0].en}: ${SCARED[0].says} She scares ${SCARED[1].en}: ${SCARED[1].says}`, `माला अचानक आकर बिल्ली को डराती: ${SCARED[0].says} नानी को भी: ${SCARED[1].says}`),
      d => twoScares(d, 0, 1),
      ['cat', 'grandmother'],
    ),
    step(
      'brother-postman',
      b(`She scares ${SCARED[2].en}: ${SCARED[2].says} And ${SCARED[3].en}: ${SCARED[3].says}`, `छोटे भाई को डराती: ${SCARED[2].says} डाकिए को भी: ${SCARED[3].says}`),
      d => twoScares(d, 2, 3),
      ['postman'],
      {
        question: b('Whom did Mala scare?', 'माला किसे डराती थी?'),
        options: [b('The postman', 'डाकिए को'), b('The teacher', 'अध्यापिका को'), b('The cow', 'गाय को')],
        answer: 0,
        why: b('She scared the cat, Nani, her brother and the postman.', 'वह बिल्ली, नानी, छोटे भाई और डाकिए को डराती थी।'),
      },
    ),
  ],
};

const gift: Lesson = {
  id: 'c2-hindi-ch3-gift',
  section: 'story',
  title: b('A gift from Mother', 'माँ का उपहार'),
  steps: [
    step(
      'box',
      b('One day Mother gives Mala a small box (डिब्बी). It is for her!', 'एक दिन माँ ने माला को एक छोटी-सी डिब्बी दी। यह माला के लिए थी!'),
      d => {
        person(d, { at: [100, G], pose: 'hold', look: 'woman', height: 116 });
        mala(d, [210, G], { facing: 'left' });
        d.after(0.5);
        glyph(d, smallBox, { at: [150, 120], size: 14, move: { at: d.t + 0.2, dur: 0.8, translate: [30, 10] } });
        ground(d);
      },
      ['mother', 'box', 'gift'],
    ),
    step(
      'anklets',
      b('Inside, wrapped in blue paper: lovely silver anklets (पायल)!', 'डिब्बी के अंदर, नीले कागज़ में लिपटी, चाँदी की प्यारी पायल!'),
      d => {
        glyph(d, openBox, { at: [90, 130], size: 46 });
        d.path([[60, 128], [80, 112], [104, 120], [122, 108]], { role: 'primary', stroke: 2, dash: true });
        lab(d, [90, 206], b('blue paper', 'नीला कागज़'), { size: 15 });
        d.after(0.6);
        arrow(d, [148, 120], [180, 120], { role: 'accent', stroke: 2.5 });
        glyph(d, anklet, { at: [246, 116], size: 50 });
        lab(d, [246, 206], hi('चाँदी की पायल'), { size: 16 });
      },
      ['anklet', 'silver', 'paper'],
      {
        question: b('What was inside the box?', 'डिब्बी में क्या था?'),
        options: [hi('चाँदी की पायल'), hi('मिठाई'), hi('किताब')],
        answer: 0,
        why: b('Silver anklets, wrapped in blue paper.', 'नीले कागज़ में लिपटी चाँदी की पायल।'),
      },
    ),
  ],
};

/** A foot with the anklet on it, and the bells shaking. */
function footWithAnklet(d: Draw, at: Pt, s = 40) {
  const [x, y] = at;
  // The leg comes down to the ankle; the foot points right.
  d.path([[x - s * 0.18, y - s * 1.3], [x - s * 0.2, y - s * 0.1], [x - s * 0.1, y], [x + s * 0.95, y], [x + s * 0.9, y - s * 0.18], [x + s * 0.3, y - s * 0.3], [x + s * 0.18, y - s * 0.45], [x + s * 0.18, y - s * 1.3]], { role: 'ink', stroke: 3 });
  const ay = y - s * 0.55;
  const ring = Array.from({ length: 17 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    return [x + s * 0.3 * Math.cos(a), ay + s * 0.09 * Math.sin(a)] as Pt;
  });
  d.path(ring, { role: 'accent', stroke: 2.5, at: d.t + 0.3 });
  [-0.24, -0.08, 0.08, 0.24].forEach(k => d.circle([x + s * k, ay + s * 0.16], s * 0.05, { role: 'accent', stroke: 2, at: d.t + 0.4 }));
}

const bells: Lesson = {
  id: 'c2-hindi-ch3-bells',
  section: 'story',
  title: b('Tiny bells on the anklets', 'पायल के घुँघरू'),
  steps: [
    step(
      'wears',
      b('Mala wears them and walks all over the house. The tiny bells (घुँघरू) shake: छिक-छिक-छम.', 'माला पायल पहनकर पूरे घर में घूमती है। छोटे-छोटे घुँघरू हिलते हैं: छिक-छिक-छम।'),
      d => {
        footWithAnklet(d, [96, 190], 100);
        d.after(0.6);
        shake(d, [96, 140], { r: 40 });
        d.after(0.4);
        card(d, [236, 90], 130, 40, hi('छिक-छिक-छम'), { size: 18, mark: true });
      },
      ['anklet', 'bell', 'walk'],
    ),
    step(
      'everyone-knows',
      b('The bells ring at every step. Now everyone knows Mala is coming.', 'हर कदम पर घुँघरू बजते हैं। अब सबको पता चल जाता है कि माला आ रही है।'),
      d => {
        mala(d, [60, G], { pose: 'walk' });
        shake(d, [60, 188], { r: 12 });
        d.after(0.4);
        [0, 1, 2].forEach(k => d.path(Array.from({ length: 7 }, (_, i) => [100 + k * 14 + Math.sin(i) * 3, 120 + i * 10] as Pt), { role: 'accent', stroke: 2, at: d.t + k * 0.2 }));
        d.after(0.8);
        animal(d, 'cat', { at: [190, G], scale: 0.7, facing: 'left' });
        person(d, { at: [270, G], pose: 'stand', look: 'woman', height: 96, facing: 'left' });
        [[190, 120], [270, 56]].forEach(([x, y]) => lab(d, [x ?? 0, y ?? 0], '!', { size: 26, role: 'accent' }));
        ground(d);
      },
      ['bell', 'know'],
      {
        question: b('How does everyone know Mala is coming?', 'सबको माला के आने का पता कैसे चलता है?'),
        options: [b('Her anklet bells ring', 'पायल के घुँघरू बजते हैं'), b('She calls out to them', 'वह उन्हें बुलाती है')],
        answer: 0,
        why: b('The bells ring at every step she takes.', 'उसके हर कदम पर घुँघरू बजते हैं।'),
      },
    ),
  ],
};

const nobodyScared: Lesson = {
  id: 'c2-hindi-ch3-nobody-scared',
  section: 'story',
  title: b('Nobody gets scared now', 'अब कोई नहीं डरता'),
  steps: [
    step(
      'cat-nani',
      b(`Before Mala can scare them, ${SCARED[0].en} ${SCARED[0].then.en} and Nani ${SCARED[1].then.en}.`, `माला के डराने से पहले ही बिल्ली ${SCARED[0].then.hi} और नानी ${SCARED[1].then.hi}।`),
      d => {
        mala(d, [56, G], { pose: 'walk' });
        shake(d, [56, 188], { r: 12 });
        d.after(0.4);
        animal(d, 'cat', { at: [150, G], scale: 0.7, action: 'jump', move: { at: d.t + 0.2, dur: 0.8, translate: [40, -20] } });
        d.after(0.8);
        person(d, { at: [262, G], pose: 'stand', look: 'woman', height: 96, facing: 'right', hideAt: d.t + 0.4 });
        person(d, { at: [262, G], pose: 'stand', look: 'woman', height: 96, facing: 'left', start: d.t + 0.4 });
        ground(d);
      },
      ['cat', 'jump', 'grandmother'],
    ),
    step(
      'brother-postman',
      b(`Her little brother ${SCARED[2].then.en}. The postman ${SCARED[3].then.en}. Mala cannot scare anyone!`, `छोटा भाई ${SCARED[2].then.hi}। डाकिया ${SCARED[3].then.hi}। माला किसी को डरा नहीं पाती!`),
      d => {
        mala(d, [56, G]);
        bubble(d, [80, 54], 54, 48, '', [64, 100]);
        face(d, [80, 54], 15, -1, { role: 'ink', stroke: 2 });
        d.after(0.4);
        scaredOne(d, 2, [150, G], { pose: 'run', facing: 'right' });
        scaredOne(d, 3, [250, G], { pose: 'walk', facing: 'right' });
        d.after(0.3);
        [176, 284].forEach(x => arrow(d, [x, 120], [x + 24, 120], { role: 'accent', stroke: 2.5 }));
        ground(d);
      },
      ['postman', 'run'],
      {
        question: b('What did the cat do when Mala came?', 'माला के आने पर बिल्ली ने क्या किया?'),
        options: [b('Jumped away', 'कूद गई'), b('Went to sleep', 'सो गई'), b('Sat still', 'चुपचाप बैठी रही')],
        answer: 0,
        why: b('The cat knew she was coming and jumped away first.', 'बिल्ली को पता चल गया, तो वह पहले ही कूद गई।'),
      },
    ),
  ],
};

const takesOff: Lesson = {
  id: 'c2-hindi-ch3-takes-off',
  section: 'story',
  title: b('Mala takes them off', 'माला ने पायल उतार दी'),
  steps: [
    step(
      'think',
      b('Now Mala cannot scare anyone. What will she do?', 'अब माला किसी को डरा नहीं पाती। वह क्या करेगी?'),
      d => {
        mala(d, [120, G], { height: 100 });
        d.after(0.5);
        bubble(d, [150, 50], 60, 40, '?', [128, 88], { size: 24 });
        glyph(d, anklet, { at: [120, 186], size: 12 });
        ground(d);
      },
      ['question'],
    ),
    step(
      'off',
      b('She takes off her silver anklets! Now nobody knows when she comes.', 'उसने अपनी चाँदी की पायल उतार दी! अब किसी को उसके आने का पता नहीं चलता।'),
      d => {
        glyph(d, anklet, { at: [44, 184], size: 18 });
        glyph(d, anklet, { at: [92, 184], size: 18 });
        person(d, { at: [290, G], pose: 'stand', look: 'woman', height: 96, facing: 'left' });
        d.after(0.6);
        mala(d, [150, G], { pose: 'walk', move: { at: d.t, dur: 1.4, translate: [60, 0] } });
        d.after(1.4);
        bubble(d, [180, 44], 90, 32, hi(nth(SCARED, 1).says), [206, 92], { size: 17 });
        ground(d);
      },
      ['silver', 'anklet'],
      {
        question: b('Why did Mala take off the anklets?', 'माला ने पायल क्यों उतार दी?'),
        options: [0, 1, 3].map(i => b(nth(WHY_OFF, i).en, nth(WHY_OFF, i).hi)),
        answer: [0, 1, 3].indexOf(WHY_OFF_ANSWER),
        why: b('The bells told everyone she was coming.', 'घुँघरू सबको बता देते थे कि माला आ रही है।'),
      },
    ),
  ],
};

const marks: Lesson = {
  id: 'c2-hindi-ch3-marks',
  section: 'words',
  title: b('The full stop and the question mark', 'पूर्ण विराम और प्रश्नचिह्न'),
  steps: [
    step(
      'stop',
      b('A sentence that tells something ends with । (पूर्ण विराम).', 'जो वाक्य कुछ बताता है, उसके अंत में । (पूर्ण विराम) लगता है।'),
      d => {
        const m = nth(MARKED, 1);
        card(d, [146, 90], 250, 44, m.words, { size: 17 });
        d.after(0.6);
        card(d, [290, 90], 34, 44, m.mark, { size: 26, mark: true });
        lab(d, [160, 170], b('full stop', 'पूर्ण विराम'), { size: 18 });
        arrow(d, [230, 162], [282, 120], { role: 'accent', stroke: 2.5 });
      },
      ['विराम चिह्न', 'stop'],
    ),
    step(
      'question',
      b('A sentence that asks something ends with ? (प्रश्नचिह्न). It often starts with क्या.', 'जो वाक्य कुछ पूछता है, उसके अंत में ? लगता है। ऐसा वाक्य अक्सर क्या से शुरू होता है।'),
      d => {
        const m = nth(MARKED, 0);
        card(d, [146, 90], 250, 44, m.words, { size: 17 });
        d.after(0.6);
        card(d, [290, 90], 34, 44, m.mark, { size: 26, mark: true });
        d.circle([82, 92], 18, { role: 'accent', stroke: 2.5, dash: true });
        lab(d, [160, 170], b('question mark', 'प्रश्नचिह्न'), { size: 18 });
        arrow(d, [230, 162], [282, 120], { role: 'accent', stroke: 2.5 });
      },
      ['question', 'विराम चिह्न'],
      {
        question: b('Which mark ends a question?', 'प्रश्न वाले वाक्य के अंत में कौन-सा चिह्न लगता है?'),
        options: [hi('?'), hi('।')],
        answer: 0,
        why: b('A question ends with ?. A telling sentence ends with ।.', 'प्रश्न के अंत में ? और बताने वाले वाक्य के अंत में । लगता है।'),
      },
    ),
  ],
};

/** Where each akshar bubble sits in the puzzle picture (our own layout). */
const BUBBLES: Record<string, Pt> = { मा: [40, 60], ला: [110, 40], चाँ: [190, 56], दी: [262, 40], पा: [64, 150], य: [150, 136], ल: [236, 150] };

const puzzle: Lesson = {
  id: 'c2-hindi-ch3-puzzle',
  section: 'words',
  title: b('The akshar puzzle', 'अक्षर जोड़ो पहेली'),
  steps: [
    step(
      'join',
      b('Join the akshar with lines: मा + ला = माला, चाँ + दी = चाँदी, पा + य + ल = पायल.', 'रेखा खींचकर अक्षर जोड़ो: मा + ला = माला, चाँ + दी = चाँदी, पा + य + ल = पायल।'),
      d => {
        Object.entries(BUBBLES).forEach(([a, at], i) => {
          d.circle(at, 20, { role: 'grid', stroke: 2, at: d.t + i * 0.1 });
          lab(d, [at[0], at[1] + 7], a, { size: 19, at: d.t + i * 0.1 });
        });
        d.after(1);
        ['माला', 'चाँदी', 'पायल'].forEach(w => {
          const pts = akshars(w).map(a => BUBBLES[a] ?? [0, 0]);
          pts.slice(1).forEach((p, k) => {
            const q = nth(pts, k);
            const len = Math.hypot(p[0] - q[0], p[1] - q[1]);
            const ux = (p[0] - q[0]) / len;
            const uy = (p[1] - q[1]) / len;
            arrow(d, [q[0] + ux * 22, q[1] + uy * 22], [p[0] - ux * 22, p[1] - uy * 22], { role: 'accent', stroke: 2.5 });
          });
          d.after(0.6);
        });
        lab(d, [160, 214], hi('माला · चाँदी · पायल'), { size: 17 });
      },
      ['anklet'],
    ),
    step(
      'title',
      b(`Put the words together: ${TITLE_WORDS.join(' ')}.`, `शब्दों को जोड़ो: ${TITLE_WORDS.join(' ')}।`),
      d => {
        TITLE_WORDS.forEach((w, i) => {
          card(d, [44 + i * 58, 80], 54, 40, w, { size: 17, at: d.t + i * 0.4 });
        });
        d.after(2.2);
        blocks(d, [160, 170], 'पायल', { w: 48, h: 44, size: 24, mark: [0, 1, 2] });
        tick(d, [250, 170], 12);
      },
      ['silver', 'anklet'],
      {
        question: b('Which akshar make पायल?', 'पायल किन अक्षरों से बनता है?'),
        options: [hi(akshars('पायल').join(' + ')), hi('पा + ल + य'), hi('प + या + ल')],
        answer: 0,
        why: b(`${akshars('पायल').join(' + ')} = पायल.`, `${akshars('पायल').join(' + ')} = पायल।`),
      },
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 3,
  topicId: 'class2.hindi.3',
  title: chapterTitle(2, 'hindi', 3),
  sections: [
    { id: 'story', title: b('Story: Mala’s Silver Anklet', 'कहानी: माला की चाँदी की पायल'), ref: '3' },
    { id: 'words', title: b('Marks and words', 'चिह्न और शब्द'), ref: '3' },
  ],
  lessons: [scaring, gift, bells, nobodyScared, takesOff, marks, puzzle],
};
