/**
 * Class 2 English (Mridang), chapter 5: Come Back Soon (जल्दी लौट आना). Book: bemr105 (pages 37 to 41).
 * Picture lessons: the poem's ways to travel (bus, train, boat, plane, taxi, car, a rocket to the moon), near and far,
 * the action rhyme turned into actions to copy, land, air and water vehicles, a train window to talk about, and the
 * u words. The poem is retold, not copied.
 */
import { front, ground, person } from '@/lineart/gen/figures';
import { bi, card, pic, picRow, say, spread, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** The poem's ways to travel, in its order. */
export const POEM_VEHICLES = ['bus', 'train', 'boat', 'plane', 'taxi', 'car', 'rocket'] as const;

/** "Make a list" (page 40): the fifteen vehicles by the surface they move on. */
export const BY_SURFACE: Readonly<Record<'land' | 'air' | 'water', readonly string[]>> = {
  land: ['bus', 'car', 'train', 'jeep', 'bicycle', 'truck', 'cart', 'taxi', 'tractor'],
  air: ['aeroplane', 'helicopter'],
  water: ['ship', 'boat', 'yacht', 'raft'],
};

/** The action rhyme (page 39), as actions to copy. */
export const ACTIONS = ['stop', 'stand', 'sit', 'raise your hand', 'jump', 'run'] as const;

/** The short-u words of page 41, row by row. */
export const U_ROWS: ReadonlyArray<readonly string[]> = [
  ['umbrella', 'truck', 'duck'],
  ['jug', 'mug', 'cup'],
  ['bus', 'rug', 'hut'],
];

const G = 196;

/** A road along the ground. */
function road(d: Draw, at = 0): void {
  d.line([0, G], [320, G], { stroke: 2, at });
  d.line([0, G + 18], [320, G + 18], { stroke: 2, at });
  [20, 100, 180, 260].forEach(x => d.line([x, G + 9], [x + 40, G + 9], { role: 'grid', stroke: 2, at }));
}

/** A vehicle driving across from the left. */
function drive(d: Draw, name: string, y: number, size: number, at: number, dx = 150): void {
  pic(d, name, [70, y], size, at, { move: { at: at + 0.4, dur: 1.6, translate: [dx, 0] } });
}

// ---------------------------------------------------------------------------------------------------
// The poem (pages 37 and 38).

const busTrain: Lesson = {
  id: 'c2-english-ch5-bus-train',
  section: 'poem',
  title: bi('Take a bus or a train', 'बस या रेल से जाओ'),
  steps: [
    step(
      'bus',
      bi('You can take a bus on the road.', 'तुम सड़क पर बस (bus) से जा सकते हो।'),
      d => {
        road(d);
        drive(d, 'bus', G - 40, 40, 0.2);
        card(d, [160, 40], 'bus', { at: 1.4, size: 20 });
      },
      ['bus'],
    ),
    step(
      'train',
      bi('Or take a train on the rails.', 'या पटरी पर रेल (train) से।'),
      d => {
        d.line([0, G], [320, G], { stroke: 2 });
        d.line([0, G + 8], [320, G + 8], { stroke: 2 });
        for (let x = 10; x < 320; x += 24) {
          d.line([x, G - 2], [x, G + 10], { role: 'grid', stroke: 3 });
        }
        drive(d, 'train', G - 40, 40, 0.2);
        card(d, [160, 40], 'train', { at: 1.4, size: 20 });
      },
      ['train'],
      q(bi('Which one runs on rails?', 'पटरी पर कौन चलती है?'), [w('train'), w('boat'), w('plane')], 0, bi('A train runs on rails.', 'रेल (train) पटरी पर चलती है।')),
    ),
    step(
      'taxi-car',
      bi('Take a taxi. Take a car.', 'टैक्सी (taxi) से जाओ। कार (car) से जाओ।'),
      d => {
        road(d);
        drive(d, 'taxi', G - 34, 34, 0.2, 40);
        pic(d, 'car', [240, G - 34], 34, 0.8);
        d.text([110, 120], 'taxi', { size: 18, at: 1.4 });
        d.text([240, 120], 'car', { size: 18, at: 1.6 });
      },
      ['taxi', 'car'],
    ),
  ],
};

const boatPlane: Lesson = {
  id: 'c2-english-ch5-boat-plane',
  section: 'poem',
  title: bi('Take a boat or a plane', 'नाव या हवाई जहाज़ से जाओ'),
  steps: [
    step(
      'boat',
      bi('Take a boat on the water.', 'पानी पर नाव (boat) से जाओ।'),
      d => {
        drive(d, 'boat', 140, 44, 0.2, 140);
        card(d, [160, 40], 'boat', { at: 1.4, size: 20 });
      },
      ['boat'],
    ),
    step(
      'plane',
      bi('Or take a plane in the sky.', 'या आसमान में हवाई जहाज़ (plane) से।'),
      d => {
        pic(d, 'cloud', [250, 60], 22, 0);
        pic(d, 'plane', [70, 150], 40, 0.3, { move: { at: 0.8, dur: 1.6, translate: [150, -60] } });
        card(d, [80, 40], 'plane', { at: 1.6, size: 20 });
      },
      ['aeroplane'],
      q(bi('Which one goes in the sky?', 'आसमान में कौन जाता है?'), [w('plane'), w('bus'), w('boat')], 0, bi('A plane flies in the sky.', 'हवाई जहाज़ (plane) आसमान में उड़ता है।')),
    ),
  ],
};

const nearFar: Lesson = {
  id: 'c2-english-ch5-near-far',
  section: 'poem',
  title: bi('Near or far', 'पास या दूर'),
  steps: [
    step(
      'near-far',
      bi('Maybe near, maybe far. The house is near. The mountain is far.', 'शायद पास, शायद दूर। घर पास (near) है। पहाड़ दूर (far) है।'),
      d => {
        ground(d, G);
        front(d, { at: [40, G], pose: 'stand', look: 'girl', height: 90 });
        pic(d, 'house', [110, G - 40], 40, 0.4);
        pic(d, 'mountain', [260, G - 34], 34, 0.8, { role: 'grid' });
        d.text([110, 60], 'near', { size: 20, at: 1.2, role: 'accent' });
        d.text([260, 60], 'far', { size: 20, at: 1.5, role: 'accent' });
      },
      ['far', 'mountain'],
      q(bi('The mountain is ___.', 'पहाड़ ___ है।'), [w('far'), w('near')], 0, bi('It looks small because it is far.', 'वह छोटा दिखता है क्योंकि वह दूर (far) है।')),
    ),
    step(
      'near-far-go',
      bi('Near: walk or take a bicycle. Far: take a train or a plane.', 'पास जाना हो तो पैदल या साइकिल। दूर जाना हो तो रेल या हवाई जहाज़।'),
      d => {
        d.line([160, 30], [160, 220], { role: 'grid', stroke: 2 });
        d.text([80, 34], 'near', { size: 20, role: 'accent' });
        d.text([240, 34], 'far', { size: 20, role: 'accent', at: 0.2 });
        pic(d, 'bicycle', [80, 90], 30, 0.4);
        person(d, { at: [80, 210], pose: 'walk', look: 'boy', height: 70, start: 0.6 });
        pic(d, 'train', [240, 90], 30, 0.8);
        pic(d, 'plane', [240, 170], 34, 1);
      },
      ['cycle', 'walk'],
    ),
  ],
};

const rocket: Lesson = {
  id: 'c2-english-ch5-rocket',
  section: 'poem',
  title: bi('A rocket to the moon', 'चाँद तक रॉकेट'),
  steps: [
    step(
      'rocket',
      bi('Take a rocket to the moon!', 'रॉकेट (rocket) से चाँद (moon) तक जाओ!'),
      d => {
        [[40, 40], [120, 70], [280, 150], [30, 170], [200, 30]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 1.5, { stroke: 2, at: i * 0.1 }));
        pic(d, 'moon', [260, 50], 30, 0.2);
        pic(d, 'rocket', [90, 190], 36, 0.5, { move: { at: 1, dur: 1.6, translate: [130, -110], rotate: { c: [90, 190], deg: 45 } } });
      },
      ['rocket', 'moon'],
    ),
    step(
      'come-back',
      bi('But be sure to come back soon.', 'पर जल्दी लौट आना (come back soon)।'),
      d => {
        ground(d, G);
        pic(d, 'moon', [280, 50], 26, 0);
        pic(d, 'house', [60, G - 40], 40, 0.2);
        front(d, { at: [170, G], pose: 'wave', look: 'woman', height: 120, start: 0.4 });
        say(d, [150, 36], 'Come back soon!', [166, 70], { at: 1, size: 15 });
      },
      ['soon'],
      q(bi('What does the poem ask you to do?', 'कविता तुम्हें क्या करने को कहती है?'), [w('come back soon'), w('stay on the moon')], 0, bi('Go near or far, but come back soon.', 'कहीं भी जाओ, पर जल्दी लौट आना।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The action rhyme (page 39) and the train window (page 38).

/** One action of the rhyme: a child doing it and the word on a card. */
function actionStep(d: Draw, a: string, b: string, at = 0): void {
  ground(d, G);
  const draw = (word: string, x: number, t: number): void => {
    if (word === 'sit') {
      person(d, { at: [x, G], pose: 'sit', look: 'girl', height: 110, start: t });
    } else if (word === 'run') {
      person(d, { at: [x, G], pose: 'run', look: 'boy', height: 110, start: t, phase: 0.25 });
    } else if (word === 'jump') {
      front(d, { at: [x, G - 20], pose: 'star', look: 'boy', height: 110, start: t });
    } else if (word === 'raise your hand') {
      front(d, { at: [x, G], pose: { arms: [[14, 4], [168, 0]], legs: [[4, 0], [4, 0]] }, look: 'girl', height: 110, start: t });
    } else if (word === 'stop') {
      front(d, { at: [x, G], pose: { arms: [[14, 4], [80, -90]], legs: [[4, 0], [4, 0]] }, look: 'girl', height: 110, start: t });
    } else {
      front(d, { at: [x, G], pose: 'stand', look: 'boy', height: 110, start: t });
    }
    card(d, [x, 36], word, { at: t + 0.6, size: word.length > 6 ? 15 : 18 });
  };
  draw(a, 90, at);
  draw(b, 230, at + 1);
}

const everybody: Lesson = {
  id: 'c2-english-ch5-everybody',
  section: 'actions',
  title: bi('Everybody, do it!', 'सब लोग, ऐसा करो!'),
  steps: [
    step('stop-stand', bi('Read the word, then do it: stop. Stand.', 'शब्द पढ़ो, फिर करो: stop (रुको)। stand (खड़े हो जाओ)।'), d => actionStep(d, 'stop', 'stand'), ['stop', 'stand']),
    step('sit-hand', bi('Sit. Raise your hand.', 'sit (बैठो)। raise your hand (हाथ ऊपर उठाओ)।'), d => actionStep(d, 'sit', 'raise your hand'), ['sit']),
    step(
      'jump-run',
      bi('Jump. Run. Then everybody stop. What fun!', 'jump (कूदो)। run (दौड़ो)। फिर सब रुक जाओ। कितना मज़ा!'),
      d => actionStep(d, 'jump', 'run'),
      ['jump', 'run'],
      q(bi('The card says sit. What do you do?', 'कार्ड पर sit लिखा है। तुम क्या करोगे?'), [bi('I sit down.', 'मैं बैठ जाऊँगा।'), bi('I run.', 'मैं दौड़ूँगा।')], 0, bi('sit means sit down.', 'sit का मतलब है बैठ जाना।')),
    ),
  ],
};

const trainWindow: Lesson = {
  id: 'c2-english-ch5-window',
  section: 'actions',
  title: bi('From the train window', 'रेल की खिड़की से'),
  steps: [
    step(
      'window',
      bi('Have you gone by bus or train? Look out of the window. What do you see?', 'क्या तुम बस या रेल से गए हो? खिड़की से बाहर देखो। क्या दिखता है?'),
      d => {
        d.rect([40, 30], [280, 200], { stroke: 4 });
        d.line([160, 30], [160, 200], { stroke: 3 });
        d.line([40, 160], [280, 160], { role: 'primary', stroke: 2, at: 0.3 });
        pic(d, 'tree', [124, 100], 30, 0.5, { move: { at: 1, dur: 2, translate: [-40, 0] } });
        pic(d, 'cow', [240, 140], 22, 0.8, { move: { at: 1, dur: 2, translate: [-40, 0] } });
        pic(d, 'sun', [230, 60], 16, 0.6);
      },
      ['train', 'window'],
    ),
    step(
      'say',
      bi('Tell your friend: I saw trees, a cow and the sun.', 'दोस्त को बताओ: I saw trees, a cow and the sun.'),
      d => {
        picRow(d, ['tree', 'cow', 'sun'], { size: 26, y: 80 });
        d.text([160, 200], 'I saw trees, a cow and the sun.', { size: 16, at: 1.8 });
      },
      ['tree', 'cow', 'sun'],
      q(bi('What can you see from a train window?', 'रेल की खिड़की से क्या दिख सकता है?'), [w('trees and fields'), w('the inside of a cupboard')], 0, bi('Trees, fields, rivers and animals go past.', 'पेड़, खेत, नदियाँ और जानवर पीछे छूटते दिखते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Land, air and water (page 40) and the letter u (page 41).

const surfaces: Lesson = {
  id: 'c2-english-ch5-land-air-water',
  section: 'vehicles',
  title: bi('Land, air or water?', 'ज़मीन, हवा या पानी?'),
  steps: [
    step(
      'land',
      bi('On land: bus, car, train, jeep, bicycle, truck, cart, taxi, tractor.', 'ज़मीन (land) पर: bus, car, train, jeep, bicycle, truck, cart, taxi, tractor।'),
      d => {
        d.text([160, 30], 'land', { size: 22, role: 'accent' });
        const rows = [BY_SURFACE.land.slice(0, 5), BY_SURFACE.land.slice(5)];
        rows.forEach((row, r) => {
          const xs = spread(row.length, 62);
          row.forEach((name, i) => {
            pic(d, name, [xs[i] ?? 0, 60 + r * 90], 22, 0.2 + (r * 5 + i) * 0.2);
            d.text([xs[i] ?? 0, 120 + r * 90], name, { size: 13, at: 0.4 + (r * 5 + i) * 0.2 });
          });
        });
      },
      ['bus', 'truck', 'tractor'],
    ),
    step(
      'air',
      bi('In the air: aeroplane, helicopter.', 'हवा (air) में: aeroplane, helicopter।'),
      d => {
        d.text([160, 30], 'air', { size: 22, role: 'accent' });
        pic(d, 'cloud', [160, 200], 20, 0);
        picRow(d, ['plane', 'helicopter'], { labels: ['aeroplane', 'helicopter'], size: 36, step: 150, y: 100, at: 0.3 });
      },
      ['aeroplane', 'helicopter'],
    ),
    step(
      'water',
      bi('On water: ship, boat, yacht, raft.', 'पानी (water) पर: ship, boat, yacht, raft।'),
      d => {
        d.text([160, 30], 'water', { size: 22, role: 'accent' });
        picRow(d, BY_SURFACE.water, { size: 28, y: 100, at: 0.3 });
      },
      ['ship', 'boat'],
      q(bi('Where does a raft go?', 'बेड़ा (raft) कहाँ चलता है?'), [w('on water'), w('on land'), w('in the air')], 0, bi('A raft floats on water.', 'raft पानी पर तैरता है।')),
    ),
  ],
};

const shortU: Lesson = {
  id: 'c2-english-ch5-short-u',
  section: 'letters',
  title: bi('Words with the letter u', 'अक्षर u वाले शब्द'),
  steps: U_ROWS.map((row, k) =>
    step(
      `row-${k + 1}`,
      k === 0
        ? bi(`an umbrella, a truck, a duck: find the u.`, `an umbrella, a truck, a duck: u ढूँढो।`)
        : bi(`a ${row.join(', a ')}: find the u.`, `a ${row.join(', a ')}: u ढूँढो।`),
      d => picRow(d, row, { part: word => [word.indexOf('u'), word.indexOf('u') + 1] }),
      k === 0 ? ['umbrella', 'truck', 'duck'] : k === 1 ? ['cup'] : ['bus'],
      k === 0
        ? q(bi('Which is right?', 'कौन-सा सही है?'), [w('an umbrella'), w('a umbrella')], 0, bi('umbrella begins with u, so we write an umbrella.', 'umbrella, u से शुरू होता है, इसलिए an umbrella।'))
        : k === 1
          ? q(bi('Which word ends with ug?', 'किस शब्द के अंत में ug है?'), [w('mug'), w('cup'), w('hut')], 0, bi('m-u-g ends with ug, like jug.', 'm-u-g के अंत में ug है, jug की तरह।'))
          : undefined,
    ),
  ),
};

export const CHAPTER_5: Chapter = {
  klass: 2,
  subject: 'english',
  number: 5,
  topicId: 'class2.english.5',
  title: chapterTitle(2, 'english', 5),
  sections: [
    { id: 'poem', title: bi('The poem: Come Back Soon', 'कविता: जल्दी लौट आना'), ref: '5' },
    { id: 'actions', title: bi('Do it and talk about it', 'करो और बताओ'), ref: '5' },
    { id: 'vehicles', title: bi('Land, air and water', 'ज़मीन, हवा और पानी'), ref: '5' },
    { id: 'letters', title: bi('The letter u', 'अक्षर u'), ref: '5' },
  ],
  lessons: [busTrain, boatPlane, nearFar, rocket, everybody, trainWindow, surfaces, shortU],
};
