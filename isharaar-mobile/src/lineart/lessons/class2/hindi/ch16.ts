/**
 * Picture lessons for Class 2 Hindi, chapter 16: The Radish (मूली). Book: Sarangi, bhsr116.pdf.
 * The story by स्नेहलता शुक्ला, retold in our own words: Nanaji sows a radish and asks it to grow strong and long. It
 * grows fat and long, but he cannot pull it out. Nani holds Nana; the two cannot. Their granddaughter (नातिन) holds
 * Nani; the three cannot. Her dog holds her; all four pull together and out comes the radish. Then the word game on
 * थामा (held on to) and the feast: what goes into radish parathas and cold lassi. Hindi words being taught stay in
 * Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch16-`.
 * Test: __tests__/lineart/class2/hindi/chapter16.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { SEG, solve, type Pose } from '@/lineart/figure/rig';
import { animal, glyph, ground, person, thing, type PersonLook } from '@/lineart/gen/figures';
import { radish } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { arrow, b, bubble, burst, card, cross, hi, lab, nth, tick, xs } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Who joins the pull, in the story's order (pages 67-68). Each one holds the one before. */
export const PULLERS = ['नाना', 'नानी', 'नातिन', 'कुत्ता'] as const;
/** How many pullers it took: the radish comes out only when all of them pull (page 68). */
export const PULLED_OUT_WITH = PULLERS.length;
/** What Nanaji asked the radish to be (page 67). */
export const WISH = ['मज़बूत', 'लंबी'] as const;
/** The feast (page 69): our lists of what radish parathas and cold lassi need. */
export const PARATHA = ['मूली', 'आटा', 'नमक', 'घी'] as const;
export const LASSI = ['दही', 'चीनी', 'पानी', 'बर्फ़'] as const;

const G = 196;
/** Leaning back, knees a little bent, both arms reaching forward and down: a pull. Hip at x 160, as the kit wants. */
const PULL: Pose = { hip: [160, 142], lean: -14, thigh: [30, -4], knee: [6, 12], shoulder: [64, 58], elbow: [0, 0] };
/** The kit figure's full height in its own units (thigh, shin, torso, neck and head). */
const KIT_HEIGHT = SEG.thigh + SEG.shin + SEG.torso + SEG.neck + 2 * SEG.headR;

/** Where a pulling person's near hand is, for a figure of `height` standing at x on the ground. */
function pullHand(x: number, height: number): Pt {
  const hand = solve(PULL).arms[0]?.hand ?? [160, 140];
  const k = height / KIT_HEIGHT;
  return [x + (hand[0] - 160) * k, G + (hand[1] - G) * k];
}

/** The radish in the ground: leaves above, root below the ground line (when `out`, the whole radish lies lifted). */
function radishAt(d: Draw, x: number, o: { out?: boolean; size?: number } = {}) {
  const size = o.size ?? 32;
  if (o.out) glyph(d, radish, { at: [x, 120], size, rotate: -30 });
  else glyph(d, radish, { at: [x, G + 0.3 * size], size });
}

const LOOK: Record<(typeof PULLERS)[number], PersonLook | 'dog'> = { नाना: 'adult', नानी: 'woman', नातिन: 'girl', कुत्ता: 'dog' };
const HEIGHT = { नाना: 118, नानी: 108, नातिन: 88 } as const;
const GAP = 42;

/** The pulling line: the first `n` pullers from the radish leftwards, each holding the one in front. Nana holds the
 * radish's long leaves, drawn from its top up to his hands. */
function pullLine(d: Draw, n: number, radishX = 270, o: { labels?: boolean; out?: boolean } = {}) {
  const nanaX = radishX - 56;
  if (!o.out) {
    const hand = pullHand(nanaX, HEIGHT.नाना);
    [-4, 0, 4].forEach(dx => d.path([[radishX + dx, G - 14], [hand[0] + dx / 2, hand[1]]], { role: 'primary', stroke: 2.5 }));
  }
  PULLERS.slice(0, n).forEach((who, i) => {
    const look = LOOK[who];
    const start = d.t + i * 0.3;
    const x = nanaX - i * GAP - (look === 'dog' ? 8 : 0);
    if (look === 'dog') animal(d, 'dog', { at: [x, G], scale: 0.7, start });
    else person(d, { at: [x, G], pose: PULL, look, height: HEIGHT[who as keyof typeof HEIGHT], start });
    if (o.labels) lab(d, [x, 222], hi(who), { size: 14, at: start });
  });
}

const sow: Lesson = {
  id: 'c2-hindi-ch16-sow',
  section: 'story',
  title: b('Nanaji sows a radish', 'नानाजी ने मूली बोई'),
  steps: [
    step(
      'sow',
      b('Nanaji (grandfather) sows a radish (मूली) seed in his garden.', 'नानाजी बगीचे में मूली का बीज बोते हैं।'),
      d => {
        person(d, { at: [130, G], pose: 'bend', look: 'adult', height: 118 });
        d.after(0.5);
        thing(d, 'seed', { at: [190, 190], size: 8 });
        ground(d);
      },
      ['grandfather', 'seed', 'garden'],
    ),
    step(
      'wish',
      b(`He says to it: “Grow, radish! Be ${WISH[0]} (strong) and ${WISH[1]} (long).”`, `वह कहते हैं: “उगो मूली! ${WISH[0]} बनो, ${WISH[1]} बनो।”`),
      d => {
        person(d, { at: [100, G], pose: 'say', look: 'adult', height: 118 });
        glyph(d, radish, { at: [220, G + 0.3 * 16], size: 16 });
        d.after(0.4);
        bubble(d, [180, 60], 150, 44, hi('उगो, मूली!'), [130, 96], { size: 20 });
        ground(d);
      },
      ['grow', 'long', 'radish'],
      {
        question: b('What did Nanaji want the radish to be?', 'नानाजी ने मूली से क्या बनने को कहा?'),
        options: [b('Strong and long', 'मज़बूत और लंबी'), b('Small and round', 'छोटी और गोल')],
        answer: 0,
        why: b('“Be strong and long,” he said.', 'उन्होंने कहा: मज़बूत बनो, लंबी हो।'),
      },
    ),
  ],
};

const nanaPulls: Lesson = {
  id: 'c2-hindi-ch16-nana-pulls',
  section: 'story',
  title: b('Nana pulls alone', 'नाना अकेले खींचते हैं'),
  steps: [
    step(
      'grew',
      b('The radish grows fat and long, deep under the ground.', 'मूली मोटी और लंबी उग आती है, ज़मीन में गहरी।'),
      d => {
        d.rect([0, 110], [320, 240], { role: 'grid', stroke: 0, fill: 'tint' });
        d.path([[0, 110], [320, 110]], { role: 'grid', stroke: 3 });
        glyph(d, radish, { at: [160, 110 + 0.3 * 90], size: 90 });
      },
      ['radish', 'long', 'big'],
    ),
    step(
      'alone',
      b('Nana pulls with all his strength. The radish will not come out.', 'नाना पूरा ज़ोर लगाकर खींचते हैं। मूली बाहर नहीं आती।'),
      d => {
        radishAt(d, 270);
        pullLine(d, 1);
        d.after(0.6);
        cross(d, [270, 60], 14);
        ground(d);
      },
      ['pull', 'grandfather'],
      {
        question: b('Can Nana pull the radish out alone?', 'क्या नाना अकेले मूली निकाल पाए?'),
        options: [b('No', 'नहीं'), b('Yes', 'हाँ')],
        answer: 0,
        why: b('He pulled and pulled, but it stayed in.', 'खूब खींचा, फिर भी मूली नहीं निकली।'),
      },
    ),
  ],
};

const naniHelps: Lesson = {
  id: 'c2-hindi-ch16-nani-helps',
  section: 'story',
  title: b('Nani comes to help', 'नानी मदद को आती हैं'),
  steps: [
    step(
      'call',
      b('Nana calls Nani (grandmother). She holds Nana; Nana holds the radish.', 'नाना नानी को बुलाते हैं। नानी नाना को पकड़ती हैं, नाना मूली को।'),
      d => {
        radishAt(d, 270);
        pullLine(d, 2, 270, { labels: true });
        ground(d);
      },
      ['grandmother', 'help'],
    ),
    step(
      'still',
      b('Both pull hard. Still the radish stays in!', 'दोनों पूरा ज़ोर लगाते हैं। फिर भी मूली नहीं निकलती!'),
      d => {
        radishAt(d, 270);
        pullLine(d, 2);
        d.after(0.6);
        cross(d, [270, 60], 14);
        ground(d);
      },
      ['pull'],
      {
        question: b('Whom does Nani hold?', 'नानी किसे थामती हैं?'),
        options: [hi('नाना को'), hi('मूली को'), hi('कुत्ते को')],
        answer: 0,
        why: b('Nani holds Nana, and Nana holds the radish.', 'नानी पीछे से नाना को पकड़ती हैं, और नाना मूली को।'),
      },
    ),
  ],
};

const natinDog: Lesson = {
  id: 'c2-hindi-ch16-natin-dog',
  section: 'story',
  title: b('Everyone pulls together', 'सबने मिलकर खींचा'),
  steps: [
    step(
      'natin',
      b('Nani calls their granddaughter, the नातिन. Three pull, but the radish stays in.', 'नानी नातिन को बुलाती हैं। तीनों खींचते हैं, पर मूली नहीं निकलती।'),
      d => {
        radishAt(d, 270);
        pullLine(d, 3, 270, { labels: true });
        d.after(0.6);
        cross(d, [270, 60], 14);
        ground(d);
      },
      ['granddaughter', 'pull'],
    ),
    step(
      'dog',
      b('The girl calls her dog. All four pull together, and out comes the radish!', 'नातिन अपने कुत्ते को बुलाती है। चारों मिलकर खींचते हैं, और मूली बाहर!'),
      d => {
        pullLine(d, 4, 270, { labels: true, out: true });
        d.after(0.4);
        radishAt(d, 262, { out: true, size: 50 });
        burst(d, [262, 120], { r: 36 });
        ground(d);
      },
      ['dog', 'together'],
      {
        question: b('How many pulled when the radish came out?', 'मूली निकली तब कितने खींच रहे थे?'),
        options: [PULLED_OUT_WITH, 2, 3].map(n => hi(String(n))),
        answer: 0,
        why: b('Nana, Nani, the girl and the dog: four together.', 'नाना, नानी, नातिन और कुत्ता: चारों मिलकर।'),
      },
    ),
  ],
};

const thama: Lesson = {
  id: 'c2-hindi-ch16-thama',
  section: 'words',
  title: b('The word थामा', 'शब्द थामा'),
  steps: [
    step(
      'meaning',
      b('थामा means “held on to”. Each one held on to the one in front.', 'थामा का अर्थ है पकड़ा। हर एक ने आगे वाले को पकड़ा।'),
      d => {
        person(d, { at: [120, G], pose: 'hold', look: 'girl', height: 100 });
        person(d, { at: [180, G], pose: 'stand', look: 'woman', height: 112, facing: 'left' });
        d.after(0.5);
        d.circle([152, 128], 12, { role: 'accent', stroke: 2.5, dash: true });
        lab(d, [150, 40], hi('थामा = पकड़ा'), { size: 22 });
        ground(d);
      },
      ['hold'],
    ),
    step(
      'chain',
      b('Who held whom? कुत्ता → नातिन → नानी → नाना → मूली.', 'किसने किसे थामा? कुत्ता → नातिन → नानी → नाना → मूली।'),
      d => {
        const chain = [...[...PULLERS].reverse(), 'मूली'];
        xs(chain.length, 62).forEach((x, i) => {
          const start = d.t + i * 0.4;
          card(d, [x, 120], 54, 40, hi(nth(chain, i)), { size: 15, mark: i === chain.length - 1, at: start });
          if (i > 0) arrow(d, [x - 46, 120], [x - 30, 120], { role: 'accent', stroke: 2.5, at: start });
        });
      },
      ['hold', 'together'],
      {
        question: b('Whom did the नातिन hold?', 'नातिन ने किसे थामा?'),
        options: [hi('नानी को'), hi('नाना को'), hi('कुत्ते को')],
        answer: 0,
        why: b('The girl held Nani; the dog held the girl.', 'नातिन ने नानी को थामा; कुत्ते ने नातिन को।'),
      },
    ),
  ],
};

const feast: Lesson = {
  id: 'c2-hindi-ch16-feast',
  section: 'think',
  title: b('A radish feast', 'मूली की दावत'),
  steps: [
    step(
      'paratha',
      b(`Nanaji invites the village to a feast. Hot radish parathas need ${PARATHA.join(', ')}.`, `नानाजी ने गाँव को दावत दी। मूली के गरम पराँठों के लिए: ${PARATHA.join(', ')}।`),
      d => {
        xs(PARATHA.length, 76).forEach((x, i) => card(d, [x, 60], 68, 36, nth(PARATHA, i), { size: 16, at: d.t + i * 0.3 }));
        d.after(0.4);
        d.circle([160, 160], 44, { role: 'accent', stroke: 3, fill: 'tint' });
        d.circle([160, 160], 30, { role: 'accent', stroke: 1.5, dash: true });
        lab(d, [160, 222], hi('पराँठा'), { size: 16 });
      },
      ['radish', 'flour', 'salt', 'food'],
    ),
    step(
      'lassi',
      b(`Cold lassi needs ${LASSI.join(', ')}. Everyone eats and drinks together.`, `ठंडी लस्सी के लिए: ${LASSI.join(', ')}। सब मिलकर खाते-पीते हैं।`),
      d => {
        xs(LASSI.length, 76).forEach((x, i) => card(d, [x, 60], 68, 36, nth(LASSI, i), { size: 16, at: d.t + i * 0.3 }));
        d.after(0.4);
        thing(d, 'glass', { at: [160, 160], size: 40 });
        lab(d, [160, 222], hi('लस्सी'), { size: 16 });
        tick(d, [230, 140], 14);
      },
      ['curd', 'sugar', 'eat'],
      {
        question: b('Which one goes into lassi?', 'लस्सी में क्या डलता है?'),
        options: [hi('दही'), hi('आटा'), hi('मूली')],
        answer: 0,
        why: b('Lassi is made from curd (दही).', 'लस्सी दही से बनती है।'),
      },
    ),
  ],
};

export const CHAPTER_16: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 16,
  topicId: 'class2.hindi.16',
  title: chapterTitle(2, 'hindi', 16),
  sections: [
    { id: 'story', title: b('Read together: मूली', 'मिलकर पढ़िए: मूली'), ref: '16' },
    { id: 'words', title: b('Word game', 'शब्दों का खेल'), ref: '16' },
    { id: 'think', title: b('Think and tell', 'सोचिए और बताइए'), ref: '16' },
  ],
  lessons: [sow, nanaPulls, naniHelps, natinDog, thama, feast],
};
