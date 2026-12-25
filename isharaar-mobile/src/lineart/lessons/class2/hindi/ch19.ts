/**
 * Picture lessons for Class 2 Hindi, chapter 19: Out (आउट). Book: Sarangi, bhsr119.pdf.
 * The story (Barkha series), retold in our own words: on a holiday Jeet and Babli play game after game. In cricket
 * Babli hits the ball into Mohit's courtyard, and his house is locked. Babli makes a new ball from rags, paper and
 * foil, tied with twine. Jeet hits it, it flies apart, and Babli catches a rag: “Out!” Then the book's match of
 * games and their things, and lightly the starred poem खेल सन्ध्या (read only) and the friends picture.
 * Hindi words being taught stay in Hindi in both fields; the English explains. Lesson ids start with `c2-hindi-ch19-`.
 * Test: __tests__/lineart/class2/hindi/chapter19.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bat, football, foil, gilliDanda, marbles, padlock, paperSheet, racket, rag, ragBall, rope, twine, wickets } from '@/lineart/gen/class2/hindi/ch19to26-glyphs';
import { arrow, b, bubble, burst, card, handAt, hi, lab, nth, xs } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The games Jeet and Babli play, in the story's order (pages 87-88). */
export const GAMES_PLAYED = ['रस्सी कूद', 'छुपन-छुपाई', 'गिल्ली-डंडा', 'क्रिकेट'] as const;
/** What Babli's ball is made of (page 88). */
export const BALL_PARTS = ['कपड़े', 'कागज़', 'पन्नी', 'सुतली'] as const;
/** The book's match (page 92): each game and the thing it is played with. */
export const GAME_THINGS = [
  ['क्रिकेट', 'बल्ला'],
  ['बैडमिंटन', 'रैकेट'],
  ['गिल्ली-डंडा', 'दो लकड़ियाँ'],
  ['कंचा', 'काँच की गोली'],
  ['फुटबॉल', 'बड़ी गेंद'],
] as const;

const G = 196;
const KID = 96;

/**
 * A batter facing left (towards the bowler), the bat swung out level in front: the handle in the hands, the blade
 * pointing at the ball. Returns the tip of the blade, where the ball meets it.
 */
function batter(d: Draw, x: number, look: 'girl' | 'boy'): Pt {
  person(d, { at: [x, G], pose: 'hold', look, height: KID, facing: 'left' });
  const hand = handAt({ at: [x, G], pose: 'hold', height: KID, facing: 'left' });
  const size = 24;
  // Turned 90 degrees, the handle (unit y -0.6) sits 0.6 size to the right of the centre: put it in the hand.
  glyph(d, bat, { at: [hand[0] - 0.6 * size, hand[1]], size, rotate: 90 });
  return [hand[0] - 1.6 * size, hand[1]];
}

/** Jeet throwing the ball, facing right. */
function jeetThrows(d: Draw, x: number) {
  person(d, { at: [x, G], pose: 'throw', look: 'boy', height: KID, phase: 0.6 });
}

/** A low wall, a house with a locked door, and a courtyard in front of it. */
function lockedHouse(d: Draw, x: number) {
  d.rect([x - 50, 96], [x + 50, G], { role: 'ink', stroke: 3 });
  d.path([[x - 60, 98], [x, 56], [x + 60, 98]], { role: 'ink', stroke: 3 });
  d.rect([x - 16, 140], [x + 16, G], { role: 'ink', stroke: 2.5 });
  glyph(d, padlock, { at: [x, 168], size: 11 });
}

const holiday: Lesson = {
  id: 'c2-hindi-ch19-holiday',
  section: 'story',
  title: b('A day full of games', 'खेल ही खेल'),
  steps: [
    step(
      'holiday',
      b('No school today: a holiday! From the morning, Jeet and Babli are playing.', 'आज स्कूल की छुट्टी है। सुबह से जीत और बबली खेल रहे हैं।'),
      d => {
        thing(d, 'sun', { at: [270, 46], size: 20 });
        person(d, { at: [120, G], pose: 'wave', look: 'boy', height: KID });
        person(d, { at: [190, G], pose: 'wave', look: 'girl', height: KID, facing: 'left' });
        lab(d, [120, 222], hi('जीत'));
        lab(d, [190, 222], hi('बबली'));
        ground(d);
      },
      ['holiday', 'morning', 'play'],
    ),
    step(
      'games',
      b('First they skip rope, then play hide and seek, then gilli-danda.', 'पहले रस्सी कूदी, फिर छुपन-छुपाई खेली, फिर गिल्ली-डंडा।'),
      d => {
        const x = xs(3, 100);
        const start = d.t;
        glyph(d, rope, { at: [nth(x, 0), 100], size: 34, start });
        thing(d, 'tree', { at: [nth(x, 1) - 8, 134], size: 36, start: start + 0.6 });
        person(d, { at: [nth(x, 1) + 26, 134], pose: 'stand', look: 'girl', height: 60, facing: 'left', start: start + 0.6 });
        glyph(d, gilliDanda, { at: [nth(x, 2), 100], size: 34, start: start + 1.2 });
        x.forEach((cx, i) => {
          card(d, [cx, 168], 92, 32, hi(nth(GAMES_PLAYED, i)), { size: 15, at: start + i * 0.6 });
          lab(d, [cx, 210], String(i + 1), { size: 16, at: start + i * 0.6 });
        });
        arrow(d, [nth(x, 0) + 48, 168], [nth(x, 1) - 48, 168], { role: 'accent', stroke: 2 });
        arrow(d, [nth(x, 1) + 48, 168], [nth(x, 2) - 48, 168], { role: 'accent', stroke: 2 });
      },
      ['game', 'play'],
      {
        question: b('Which game did they play first?', 'उन्होंने सबसे पहले कौन-सा खेल खेला?'),
        options: [hi(GAMES_PLAYED[0]), hi(GAMES_PLAYED[2]), hi(GAMES_PLAYED[3])],
        answer: 0,
        why: b('Number 1 is skipping rope.', 'नंबर 1 पर रस्सी कूद है।'),
      },
    ),
  ],
};

const cricket: Lesson = {
  id: 'c2-hindi-ch19-cricket',
  section: 'story',
  title: b('The ball goes over the wall', 'गेंद आँगन में चली गई'),
  steps: [
    step(
      'bowl',
      b('Babli wants to play cricket. Jeet throws the ball. Babli swings the bat hard.', 'बबली क्रिकेट खेलना चाहती है। जीत गेंद फेंकता है। बबली ज़ोर से बल्ला घुमाती है।'),
      d => {
        jeetThrows(d, 60);
        glyph(d, wickets, { at: [272, G], size: 20, standing: true });
        const tip = batter(d, 236, 'girl');
        d.after(0.5);
        d.path([[92, 104], [140, 120], [tip[0] - 6, tip[1]]], { role: 'grid', stroke: 1.5, dash: true });
        thing(d, 'ball', { at: [tip[0] - 8, tip[1] - 2], size: 8 });
        burst(d, [tip[0] - 8, tip[1] - 2], { r: 12, from: 150, to: 270 });
        ground(d);
      },
      ['cricket', 'throw', 'bat', 'ball'],
    ),
    step(
      'locked',
      b('The ball falls in Mohit’s courtyard. His house is locked (ताला). The game stops.', 'गेंद मोहित के आँगन में गिरती है। घर पर ताला है। खेल रुक जाता है।'),
      d => {
        lockedHouse(d, 196);
        d.path([[134, G], [134, 150], [292, 150], [292, G]], { role: 'grid', stroke: 2.5 });
        thing(d, 'ball', { at: [270, 186], size: 8 });
        person(d, { at: [50, G], pose: 'stand', look: 'boy', height: KID });
        person(d, { at: [95, G], pose: 'stand', look: 'girl', height: KID });
        lab(d, [278, 132], hi('ताला'), { size: 18 });
        arrow(d, [262, 136], [212, 164], { role: 'accent', stroke: 2 });
        ground(d);
      },
      ['lock', 'ball', 'stop'],
      {
        question: b('Why did the game stop?', 'खेल क्यों रुक गया?'),
        options: [b('The ball was in a locked house', 'गेंद बंद घर में गई'), b('It began to rain', 'बारिश होने लगी'), b('Jeet got hurt', 'जीत को चोट लगी')],
        answer: 0,
        why: b('Mohit’s house was locked, so they could not get the ball.', 'मोहित के घर ताला था, गेंद नहीं मिल सकी।'),
      },
    ),
  ],
};

const newBall: Lesson = {
  id: 'c2-hindi-ch19-new-ball',
  section: 'story',
  title: b('Babli makes a ball', 'बबली की गेंद'),
  steps: [
    step(
      'collect',
      b('Babli knows how to make a ball. The two collect rags, paper and foil (पन्नी).', 'बबली को गेंद बनाना आता है। दोनों कपड़े, कागज़ और पन्नी जमा करते हैं।'),
      d => {
        const x = xs(3, 96);
        [rag, paperSheet, foil].forEach((g, i) => {
          const start = d.t + i * 0.5;
          glyph(d, g, { at: [nth(x, i), 100], size: 30, start });
          lab(d, [nth(x, i), 166], hi(nth(BALL_PARTS, i)), { size: 18, at: start });
        });
      },
      ['collect', 'cloth', 'paper'],
    ),
    step(
      'twine',
      b('Babli also brings a piece of twine (सुतली), a thick string.', 'बबली सुतली का एक टुकड़ा भी लाती है।'),
      d => {
        glyph(d, twine, { at: [160, 100], size: 44 });
        lab(d, [160, 180], hi(BALL_PARTS[3]), { size: 22 });
      },
      ['thread'],
    ),
    step(
      'tie',
      b('She presses it all into a round गोला and ties it tight with the twine. A new ball!', 'वह सबको दबाकर गोला बनाती है और सुतली से कसकर बाँध देती है। नई गेंद तैयार!'),
      d => {
        [rag, paperSheet, foil].forEach((g, i) => glyph(d, g, { at: [52, 56 + i * 56], size: 18, start: d.t }));
        d.after(0.4);
        arrow(d, [92, 112], [150, 112], { role: 'accent', stroke: 3 });
        d.after(0.3);
        glyph(d, ragBall, { at: [218, 112], size: 52 });
        lab(d, [218, 200], hi('गोला'), { size: 20 });
      },
      ['round', 'tie', 'ball'],
      {
        question: b('What did Babli tie the ball with?', 'बबली ने गोले को किससे बाँधा?'),
        options: [hi('सुतली'), hi('पन्नी'), hi('कागज़')],
        answer: 0,
        why: b('The twine (सुतली) holds it tight.', 'सुतली से गोला कसा गया।'),
      },
    ),
  ],
};

const out: Lesson = {
  id: 'c2-hindi-ch19-out',
  section: 'story',
  title: b('Out!', 'आउट!'),
  steps: [
    step(
      'hit',
      b('The game starts again. Now Babli throws, and Jeet hits the ball hard.', 'खेल फिर शुरू होता है। अब बबली गेंद फेंकती है, जीत ज़ोर से मारता है।'),
      d => {
        person(d, { at: [60, G], pose: 'throw', look: 'girl', height: KID, phase: 0.6 });
        const tip = batter(d, 236, 'boy');
        d.after(0.4);
        glyph(d, ragBall, { at: [tip[0] - 9, tip[1] - 2], size: 9 });
        burst(d, [tip[0] - 9, tip[1] - 2], { r: 13, from: 150, to: 270 });
        ground(d);
      },
      ['bat', 'ball'],
    ),
    step(
      'apart',
      b('The rag ball comes open. Bits of cloth spread out in the air.', 'कपड़े की गेंद खुल जाती है। कतरनें हवा में फैल जाती हैं।'),
      d => {
        const bits: Pt[] = [[90, 60], [150, 40], [215, 58], [120, 110], [190, 112], [255, 96]];
        bits.forEach((p, i) => glyph(d, rag, { at: p, size: 14, rotate: i * 35 - 40, start: d.t + i * 0.25 }));
        d.after(1.6);
        burst(d, [170, 80], { r: 20, from: 0, to: 330 });
        ground(d);
      },
      ['cloth'],
    ),
    step(
      'catch',
      b('Babli jumps up and catches one rag. She runs about waving it: “आउट! आउट!”', 'बबली उछलकर एक कपड़ा पकड़ लेती है। वह उसे लहराती दौड़ती है: “आउट! आउट!”'),
      d => {
        person(d, { at: [110, 184], pose: 'armsUp', look: 'girl', height: KID });
        const hand = handAt({ at: [110, 184], pose: 'armsUp', height: KID });
        glyph(d, rag, { at: [hand[0] + 4, hand[1] - 10], size: 12 });
        [-10, 0, 10].forEach(dx => d.line([110 + dx, 190], [110 + dx * 1.4, 194], { role: 'grid', stroke: 2 }));
        d.after(0.4);
        bubble(d, [236, 60], 116, 44, hi('आउट! आउट!'), [150, 100], { size: 20 });
        ground(d);
      },
      ['catch', 'jump', 'run'],
      {
        question: b('What did Babli catch?', 'बबली ने क्या पकड़ा?'),
        options: [b('A piece of cloth', 'एक कपड़ा'), b('The bat', 'बल्ला'), b('The whole ball', 'पूरी गेंद')],
        answer: 0,
        why: b('The ball came apart, so she caught one rag.', 'गेंद खुल गई थी, उसने एक कपड़ा पकड़ा।'),
      },
    ),
  ],
};

const gameThings: Lesson = {
  id: 'c2-hindi-ch19-game-things',
  section: 'words',
  title: b('Games and their things', 'खेल और उनकी चीज़ें'),
  steps: [
    step(
      'bat-racket',
      b('Each game has its own things. क्रिकेट needs a bat. बैडमिंटन needs a racket.', 'हर खेल की अपनी चीज़ें होती हैं। क्रिकेट में बल्ला, बैडमिंटन में रैकेट।'),
      d => {
        glyph(d, bat, { at: [90, 96], size: 40 });
        thing(d, 'ball', { at: [130, 128], size: 10 });
        glyph(d, racket, { at: [230, 96], size: 40 });
        lab(d, [100, 178], hi(GAME_THINGS[0][0]), { size: 18 });
        lab(d, [230, 178], hi(GAME_THINGS[1][0]), { size: 18 });
      },
      ['cricket', 'badminton', 'bat'],
    ),
    step(
      'three-more',
      b('गिल्ली-डंडा needs two sticks. कंचा needs marbles. फुटबॉल needs a big ball.', 'गिल्ली-डंडा में दो लकड़ियाँ, कंचे में काँच की गोलियाँ, फुटबॉल में बड़ी गेंद।'),
      d => {
        const x = xs(3, 100);
        [gilliDanda, marbles, football].forEach((g, i) => {
          const start = d.t + i * 0.5;
          glyph(d, g, { at: [nth(x, i), 100], size: 34, start });
          lab(d, [nth(x, i), 172], hi(nth(GAME_THINGS, i + 2)[0]), { size: 17, at: start });
        });
      },
      ['football', 'stick', 'ball'],
      {
        question: b('Which game is played with a racket?', 'रैकेट से कौन-सा खेल खेलते हैं?'),
        options: [hi('बैडमिंटन'), hi('कंचा'), hi('फुटबॉल')],
        answer: 0,
        why: b('In badminton you hit the shuttle with a racket.', 'बैडमिंटन में रैकेट से चिड़िया मारते हैं।'),
      },
    ),
  ],
};

const evening: Lesson = {
  id: 'c2-hindi-ch19-evening',
  section: 'poem',
  title: b('Play in the evening', 'शाम का खेल'),
  steps: [
    step(
      'play',
      b('A poem to read: in the evening friends go out. They run, jump and play kabaddi.', 'कविता: शाम को दोस्त खेलने जाते हैं। दौड़ते, उछलते, कबड्डी खेलते हैं।'),
      d => {
        thing(d, 'sun', { at: [292, 182], size: 12 });
        person(d, { at: [80, G], pose: 'run', look: 'boy', height: 88 });
        person(d, { at: [160, G], pose: 'jump', look: 'girl', height: 88 });
        person(d, { at: [235, G], pose: 'run', look: 'girl', height: 88, facing: 'left' });
        ground(d);
      },
      ['evening', 'friend', 'kabaddi', 'run'],
    ),
    step(
      'home',
      b('When it gets dark, they go home. “We will play again tomorrow!”', 'अँधेरा होने लगता है तो सब घर लौटते हैं। “कल फिर खेलेंगे!”'),
      d => {
        d.rect([0, 0], [320, 120], { role: 'grid', stroke: 0, fill: 'tint' });
        thing(d, 'moon', { at: [60, 44], size: 16 });
        thing(d, 'house', { at: [250, G], size: 40 });
        person(d, { at: [120, G], pose: 'walk', look: 'boy', height: 84 });
        person(d, { at: [165, G], pose: 'walk', look: 'girl', height: 84 });
        d.after(0.4);
        bubble(d, [150, 50], 140, 40, hi('कल फिर खेलेंगे!'), [142, 96], { size: 17 });
        ground(d);
      },
      ['dark', 'tomorrow', 'play'],
      {
        question: b('When do the friends go home?', 'दोस्त घर कब लौटते हैं?'),
        options: [b('When it gets dark', 'अँधेरा होने पर'), b('In the morning', 'सुबह'), b('At noon', 'दोपहर में')],
        answer: 0,
        why: b('Night was coming, so they went back home.', 'अँधेरा होने लगा, तो वे घर लौट आए।'),
      },
    ),
    step(
      'friends',
      b('Friends also have fun together: one plays the tabla, two dance.', 'दोस्त मिलकर मज़ा करते हैं: एक तबला बजाता है, दो नाचते हैं।'),
      d => {
        front(d, { at: [70, G], pose: 'sitCrossed', look: 'boy', height: 84 });
        thing(d, 'tabla', { at: [70, 178], size: 18 });
        front(d, { at: [160, G], pose: 'armsUp', look: 'girl', height: 96 });
        front(d, { at: [245, G], pose: 'oneLeg', look: 'boy', height: 96 });
        ground(d);
      },
      ['friend', 'dance', 'tabla', 'together'],
      {
        question: b('What does one friend play?', 'एक दोस्त क्या बजाता है?'),
        options: [hi('तबला'), hi('बल्ला'), hi('गेंद')],
        answer: 0,
        why: b('Look: a tabla on the left.', 'देखो: बाईं ओर तबला है।'),
      },
    ),
  ],
};

export const CHAPTER_19: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 19,
  topicId: 'class2.hindi.19',
  title: chapterTitle(2, 'hindi', 19),
  sections: [
    { id: 'story', title: b('Read together: आउट', 'मिलकर पढ़िए: आउट'), ref: '19' },
    { id: 'words', title: b('Games and things', 'खेलों की चीज़ें'), ref: '19' },
    { id: 'poem', title: b('Read together: खेल सन्ध्या', 'मिलकर पढ़िए: खेल सन्ध्या'), ref: '19' },
  ],
  lessons: [holiday, cricket, newBall, out, gameThings, evening],
};

