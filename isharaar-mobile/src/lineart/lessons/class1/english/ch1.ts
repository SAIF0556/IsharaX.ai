/**
 * Class 1 English (Mridang), chapter 1: Two Little Hands (दो छोटे हाथ). Book: aemr101.
 * Picture lessons. English words stay in English in both languages; the Hindi caption explains them.
 */
import { animal, ground, person, thing } from '@/lineart/gen/figures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';
import { arrow, bi, bigChild, bigFace, card, draw, firstLetterWord, pic, pointTo, tick } from '@/lineart/gen/class1/english/kit';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const w = (word: string): Bi => ({ en: word, hi: word });

/** The body counts the poem uses. */
export const BODY = { hands: 2, legs: 2, eyes: 2, ears: 2, head: 1, nose: 1, mouth: 1 } as const;

/** The phonics list (a is for ant ... z is for zebra), in the book's order. */
export const PHONICS: ReadonlyArray<readonly [string, string]> = [
  ['a', 'ant'], ['b', 'bag'], ['c', 'cat'], ['d', 'dog'], ['e', 'egg'], ['f', 'fish'], ['g', 'goat'], ['h', 'hut'], ['i', 'ice-cube'],
  ['j', 'jug'], ['k', 'kite'], ['l', 'lion'], ['m', 'mango'], ['n', 'nose'], ['o', 'orange'], ['p', 'parrot'], ['q', 'quilt'], ['r', 'rat'],
  ['s', 'sun'], ['t', 'table'], ['u', 'umbrella'], ['v', 'van'], ['w', 'well'], ['x', 'x-ray'], ['y', 'yarn'], ['z', 'zebra'],
];

/** Odd one out rows of page 14: the word whose first letter differs. */
export const ODD_ROWS: ReadonlyArray<readonly [string, string, string]> = [['bag', 'cap', 'balloon'], ['apple', 'ant', 'clock'], ['egg', 'dog', 'drum']];
export const oddOne = (row: readonly string[]): number => {
  const firsts = row.map(x => x[0]);
  return firsts.findIndex(f => firsts.filter(g => g === f).length === 1);
};

// ---------------------------------------------------------------------------------------------------
// The poem "Two Little Hands" (its meaning, shown; the claps and taps are counted, not heard).

const twoHands: Lesson = {
  id: 'c1-english-ch1-two-hands',
  section: 'poem',
  title: bi('Two little hands', 'दो छोटे हाथ'),
  steps: [
    step(
      'clap',
      bi('Two little hands clap three times. Count the claps: 1, 2, 3.', 'दो छोटे हाथ तीन बार ताली (clap) बजाते हैं। तालियाँ गिनो: 1, 2, 3।'),
      d => {
        ground(d);
        bigChild(d, 95, 196, 165, { arms: 'clap' });
        [0, 1, 2].forEach(i => {
          const t = 1 + i * 0.6;
          d.text([205, 70 + i * 42], `${i + 1}`, { size: 18, at: t, role: 'accent' });
          d.text([250, 70 + i * 42], 'clap', { size: 22, at: t + 0.1 });
        });
      },
      ['hand'],
      q(bi('How many hands clap?', 'कितने हाथ ताली बजाते हैं?'), [w(`${BODY.hands}`), w('1'), w('3')], 0, bi('We have two hands.', 'हमारे दो हाथ हैं।')),
    ),
    step(
      'tap',
      bi('Two little legs tap. The foot taps the floor three times: tap, tap, tap.', 'दो छोटे पैर। पाँव तीन बार ज़मीन थपथपाता है: tap, tap, tap।'),
      d => {
        ground(d, 170);
        draw(d, 'foot', { at: [100, 128], size: 42 });
        [0, 1, 2].forEach(i => {
          const t = 0.8 + i * 0.6;
          d.line([130 + i * 10, 176], [138 + i * 10, 186], { role: 'accent', stroke: 3, at: t, dur: 0.15 });
          d.text([250, 70 + i * 42], 'tap', { size: 22, at: t + 0.1 });
          d.text([205, 70 + i * 42], `${i + 1}`, { size: 18, at: t, role: 'accent' });
        });
      },
      ['foot'],
    ),
    step(
      'eyes',
      bi('The two eyes are wide open. The head moves side to side.', 'दोनों आँखें पूरी खुली हैं। सिर दाएँ-बाएँ (side to side) हिलता है।'),
      d => {
        bigFace(d, [160, 118], 58, { tongue: false });
        arrow(d, [150, 36], [70, 36], { at: 1.2 });
        arrow(d, [170, 36], [250, 36], { at: 1.6 });
        d.text([160, 210], 'side to side', { size: 18, at: 2 });
      },
      ['eye', 'head'],
      q(bi('How many eyes do you have?', 'तुम्हारी कितनी आँखें हैं?'), [w(`${BODY.eyes}`), w('1'), w('3')], 0, bi('We have two eyes.', 'हमारी दो आँखें हैं।')),
    ),
  ],
};

const bodyJobs: Lesson = {
  id: 'c1-english-ch1-body-jobs',
  section: 'poem',
  title: bi('What my body does', 'मेरा शरीर क्या करता है'),
  steps: [
    step(
      'look',
      bi('Eyes look around. Look at the tree, the sun and the bird.', 'आँखें चारों ओर देखती हैं (look)। पेड़, सूरज और चिड़िया को देखो।'),
      d => {
        bigFace(d, [90, 120], 50, { tongue: false });
        thing(d, 'tree', { at: [215, 196], size: 34, start: 1 });
        thing(d, 'sun', { at: [275, 50], size: 18, start: 1.4 });
        animal(d, 'bird', { at: [265, 150], scale: 0.8, start: 1.8 });
        arrow(d, [150, 100], [190, 80], { at: 0.9 });
        d.text([90, 210], 'look', { size: 20, at: 2.2, role: 'accent' });
      },
      ['eye'],
    ),
    step(
      'nose',
      bi('A nose smells and breathes. The nose smells a flower.', 'नाक सूँघती है और साँस लेती है (smell, breathe)। नाक फूल को सूँघती है।'),
      d => {
        bigFace(d, [100, 115], 50, { tongue: false });
        thing(d, 'flower', { at: [215, 118], size: 30, start: 1 });
        [0, 1, 2].forEach(i => d.path([[190 - i * 8, 100 + i * 8], [175 - i * 8, 108 + i * 8], [160 - i * 8, 102 + i * 8]], { role: 'grid', stroke: 2, at: 1.4 + i * 0.2, dur: 0.3 }));
        d.text([100, 210], 'smell', { size: 20, at: 2, role: 'accent' });
      },
      ['nose', 'flower'],
    ),
    step(
      'mouth',
      bi('A mouth eats. A mouth talks too.', 'मुँह खाता है (eat)। मुँह बात भी करता है (talk)।'),
      d => {
        bigFace(d, [100, 115], 50);
        thing(d, 'banana', { at: [220, 110], size: 24, start: 1 });
        d.text([100, 210], 'eat', { size: 20, at: 1.6, role: 'accent' });
        d.text([220, 210], 'talk', { size: 20, at: 2 });
      },
      ['mouth'],
      q(bi('What does a mouth do?', 'मुँह क्या करता है?'), [w('eat'), w('smell'), w('walk')], 0, bi('We eat with the mouth.', 'हम मुँह से खाते हैं।')),
    ),
    step(
      'mine',
      bi('Hands clap. Legs walk. Head moves. Eyes see. My body belongs to me.', 'हाथ ताली बजाते हैं, पैर चलते हैं, सिर हिलता है, आँखें देखती हैं। मेरा शरीर मेरा है।'),
      d => {
        ground(d);
        bigChild(d, 160, 196, 160, { arms: 'up', girl: true });
        d.text([60, 70], 'my body', { size: 18, at: 1.2, role: 'accent' });
      },
      ['hand', 'head'],
    ),
  ],
};

const headToes: Lesson = {
  id: 'c1-english-ch1-head-toes',
  section: 'body',
  title: bi('Head, shoulders, knees and toes', 'सिर, कंधे, घुटने और पैर की उँगलियाँ'),
  steps: [
    step(
      'top',
      bi('Touch your head. Touch your shoulders.', 'अपना सिर (head) छुओ। अपने कंधे (shoulders) छुओ।'),
      d => {
        const b = bigChild(d, 160, 200, 175);
        pointTo(d, b.head, [240, 36], 'head', { at: 1, size: 18 });
        pointTo(d, b.shoulders[1], [240, 84], 'shoulders', { at: 1.6, size: 18 });
      },
      ['head', 'shoulder'],
    ),
    step(
      'bottom',
      bi('Touch your knees. Touch your toes.', 'अपने घुटने (knees) छुओ। अपने पैर की उँगलियाँ (toes) छुओ।'),
      d => {
        const b = bigChild(d, 160, 200, 175);
        pointTo(d, b.knees[1], [240, 150], 'knees', { at: 1, size: 18 });
        pointTo(d, b.toes[1], [240, 196], 'toes', { at: 1.6, size: 18 });
      },
      ['knee'],
    ),
    step(
      'face',
      bi('Eyes, ears, mouth and nose are on your face.', 'आँखें (eyes), कान (ears), मुँह (mouth) और नाक (nose) चेहरे पर हैं।'),
      d => {
        const f = bigFace(d, [160, 118], 62);
        pointTo(d, f.eyes[0], [60, 50], 'eyes', { at: 1, size: 18 });
        pointTo(d, f.ears[1], [262, 60], 'ears', { at: 1.4, size: 18 });
        pointTo(d, f.mouth, [262, 190], 'mouth', { at: 1.8, size: 18 });
        pointTo(d, f.nose, [60, 190], 'nose', { at: 2.2, size: 18 });
      },
      ['eye', 'ear', 'mouth', 'nose'],
      q(bi('Which one is on the face?', 'इनमें से कौन चेहरे पर है?'), [w('nose'), w('knee'), w('toe')], 0, bi('The nose is on the face.', 'नाक चेहरे पर है।')),
    ),
  ],
};

const iDo: Lesson = {
  id: 'c1-english-ch1-i-do',
  section: 'body',
  title: bi('I clap with my hands', 'मैं हाथों से ताली बजाता हूँ'),
  steps: [
    step(
      'clap',
      bi('I clap with my hands.', 'I clap with my hands. (मैं अपने हाथों से ताली बजाता हूँ।)'),
      d => {
        ground(d);
        bigChild(d, 100, 196, 160, { arms: 'clap' });
        card(d, [230, 90], 'clap', { at: 1, size: 22 });
        card(d, [230, 140], 'hands', { at: 1.4, size: 22 });
      },
      ['hand'],
    ),
    step(
      'walk',
      bi('I walk with my legs.', 'I walk with my legs. (मैं अपने पैरों से चलता हूँ।)'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'walk', height: 130, look: 'girl' });
        arrow(d, [150, 186], [200, 186], { at: 1 });
        card(d, [240, 90], 'walk', { at: 1.2, size: 22 });
        card(d, [240, 140], 'legs', { at: 1.6, size: 22 });
      },
      [],
    ),
    step(
      'look-tap',
      bi('I look with my eyes. I tap with my feet.', 'I look with my eyes. I tap with my feet. (आँखों से देखता हूँ। पैरों से थपथपाता हूँ।)'),
      d => {
        bigFace(d, [80, 90], 38, { tongue: false });
        card(d, [80, 165], 'look', { at: 1, size: 20 });
        draw(d, 'foot', { at: [230, 95], size: 34, start: 1.4 });
        card(d, [230, 165], 'tap', { at: 2, size: 20 });
      },
      ['eye', 'foot'],
      q(bi('I look with my ___.', 'I look with my ___. खाली जगह में क्या आएगा?'), [w('eyes'), w('hands'), w('legs')], 0, bi('We look with our eyes.', 'हम आँखों से देखते हैं।')),
    ),
  ],
};

const thisThese: Lesson = {
  id: 'c1-english-ch1-this-these',
  section: 'body',
  title: bi('This is my nose. These are my ears.', 'This is और These are: एक और दो'),
  steps: [
    step(
      'this',
      bi('One nose: This is my nose.', 'एक चीज़ के लिए This is: This is my nose.'),
      d => {
        const f = bigFace(d, [100, 115], 55, { tongue: false });
        arrow(d, [205, 125], [f.nose[0] + 16, f.nose[1]], { at: 1 });
        d.text([240, 70], '1', { size: 30, at: 1.2, role: 'accent' });
        d.text([160, 210], 'This is my nose.', { size: 20, at: 1.6 });
      },
      ['nose'],
    ),
    step(
      'these',
      bi('Two ears: These are my ears.', 'दो या ज़्यादा चीज़ों के लिए These are: These are my ears.'),
      d => {
        const f = bigFace(d, [160, 110], 55, { tongue: false });
        arrow(d, [60, 60], [f.ears[0][0] - 4, f.ears[0][1] - 4], { at: 1 });
        arrow(d, [260, 60], [f.ears[1][0] + 4, f.ears[1][1] - 4], { at: 1.2 });
        d.text([160, 40], '2', { size: 30, at: 1.4, role: 'accent' });
        d.text([160, 210], 'These are my ears.', { size: 20, at: 1.8 });
      },
      ['ear'],
      q(bi('___ are my hands.', '___ are my hands. (दो हाथ)'), [w('These'), w('This')], 0, bi('Two hands, so we use These are.', 'दो हाथ हैं, इसलिए These are।')),
    ),
    step(
      'what',
      bi('What is this? This is my mouth. What are these? These are my legs.', 'What is this? This is my mouth. (एक) What are these? These are my legs. (दो)'),
      d => {
        const b = bigChild(d, 80, 200, 170);
        pointTo(d, b.mouth, [150, 60], 'This is my mouth.', { at: 1, size: 15 });
        pointTo(d, b.legs[1], [150, 150], 'These are my legs.', { at: 1.6, size: 15 });
      },
      ['mouth'],
    ),
  ],
};

const faceWords: Lesson = {
  id: 'c1-english-ch1-face-words',
  section: 'body',
  title: bi('Parts of the face', 'चेहरे के अंग'),
  steps: [
    step(
      'eye-ear-nose',
      bi('Look at the face. eye, ear, nose.', 'चेहरा देखो। eye (आँख), ear (कान), nose (नाक)।'),
      d => {
        const f = bigFace(d, [150, 120], 62, { tongue: false });
        pointTo(d, f.eyes[1], [240, 50], 'eye', { at: 1, size: 20 });
        pointTo(d, f.ears[0], [70, 70], 'ear', { at: 1.4, size: 20 });
        pointTo(d, f.nose, [240, 130], 'nose', { at: 1.8, size: 20 });
      },
      ['eye', 'ear', 'nose'],
    ),
    step(
      'mouth-cheek-tongue',
      bi('mouth, cheek, tongue. The tongue is inside the mouth.', 'mouth (मुँह), cheek (गाल), tongue (जीभ)। जीभ मुँह के अंदर है।'),
      d => {
        const f = bigFace(d, [150, 115], 62);
        pointTo(d, f.mouth, [240, 180], 'mouth', { at: 1, size: 20 });
        pointTo(d, f.cheeks[0], [70, 120], 'cheek', { at: 1.4, size: 20 });
        pointTo(d, f.tongue, [70, 200], 'tongue', { at: 1.8, size: 20 });
      },
      ['mouth', 'cheek', 'tongue'],
      q(bi('Where is the tongue?', 'जीभ कहाँ है?'), [bi('in the mouth', 'मुँह में'), bi('on the head', 'सिर पर'), bi('on the hand', 'हाथ पर')], 0, bi('The tongue is inside the mouth.', 'जीभ मुँह के अंदर होती है।')),
    ),
  ],
};

const bodyWords: Lesson = {
  id: 'c1-english-ch1-body-words',
  section: 'body',
  title: bi('Parts of the body', 'शरीर के अंग'),
  steps: [
    step(
      'head-arm-hand',
      bi('head, arm, hand. The hand is at the end of the arm.', 'head (सिर), arm (बाँह), hand (हाथ)। हाथ बाँह के आख़िर में है।'),
      d => {
        const b = bigChild(d, 150, 200, 175);
        pointTo(d, b.head, [230, 30], 'head', { at: 1, size: 20 });
        pointTo(d, b.arms[0], [60, 90], 'arm', { at: 1.4, size: 20 });
        pointTo(d, b.hands[1], [240, 130], 'hand', { at: 1.8, size: 20 });
      },
      ['head', 'arm', 'hand'],
    ),
    step(
      'leg-foot',
      bi('leg, foot. We stand on our feet.', 'leg (टाँग/पैर), foot (पाँव)। हम पाँवों पर खड़े होते हैं।'),
      d => {
        const b = bigChild(d, 150, 200, 175);
        pointTo(d, b.legs[0], [60, 140], 'leg', { at: 1, size: 20 });
        pointTo(d, b.feet[1], [240, 196], 'foot', { at: 1.4, size: 20 });
      },
      ['foot'],
      q(bi('We stand on our ___.', 'We stand on our ___. (हम किस पर खड़े होते हैं?)'), [w('feet'), w('hands'), w('ears')], 0, bi('We stand on our feet.', 'हम पाँवों पर खड़े होते हैं।')),
    ),
  ],
};

const senses: Lesson = {
  id: 'c1-english-ch1-senses',
  section: 'senses',
  title: bi('I see with my eyes', 'मैं आँखों से देखता हूँ'),
  steps: [
    step(
      'see',
      bi('Eyes. I see with my eyes.', 'Eyes (आँखें)। I see with my eyes. मैं आँखों से देखता हूँ।'),
      d => {
        const f = bigFace(d, [90, 110], 48, { tongue: false });
        d.circle(f.eyes[0], 12, { role: 'accent', stroke: 2.5, at: 1 });
        d.circle(f.eyes[1], 12, { role: 'accent', stroke: 2.5, at: 1 });
        thing(d, 'tree', { at: [215, 170], size: 30, start: 1.4 });
        animal(d, 'bird', { at: [268, 170], scale: 0.9, start: 1.6 });
        d.text([160, 210], 'I see with my eyes.', { size: 20, at: 1.8 });
      },
      ['eye'],
    ),
    step(
      'smell',
      bi('Nose. I smell with my nose.', 'Nose (नाक)। I smell with my nose. मैं नाक से सूँघता हूँ।'),
      d => {
        const f = bigFace(d, [90, 110], 48, { tongue: false });
        d.circle(f.nose, 12, { role: 'accent', stroke: 2.5, at: 1 });
        thing(d, 'flower', { at: [235, 110], size: 30, start: 1.4 });
        d.text([160, 210], 'I smell with my nose.', { size: 20, at: 1.8 });
      },
      ['nose'],
    ),
    step(
      'eat',
      bi('Mouth. I eat with my mouth.', 'Mouth (मुँह)। I eat with my mouth. मैं मुँह से खाता हूँ।'),
      d => {
        const f = bigFace(d, [90, 110], 48);
        d.circle([f.mouth[0] - 8, f.mouth[1] - 2], 14, { role: 'accent', stroke: 2.5, at: 1 });
        thing(d, 'apple', { at: [235, 110], size: 26, start: 1.4 });
        d.text([160, 210], 'I eat with my mouth.', { size: 20, at: 1.8 });
      },
      ['mouth', 'apple'],
    ),
    step(
      'feel',
      bi('Skin. I feel with my skin. The cat feels soft.', 'Skin (त्वचा)। I feel with my skin. बिल्ली छूने में मुलायम लगती है।'),
      d => {
        ground(d);
        draw(d, 'hand', { at: [100, 110], size: 40, rotate: 90 });
        animal(d, 'cat', { at: [210, 196], scale: 1.2, facing: 'left', start: 1 });
        d.text([160, 225], 'I feel with my skin.', { size: 18, at: 1.6 });
      },
      ['skin', 'cat'],
      q(bi('I smell with my ___.', 'I smell with my ___. खाली जगह भरो।'), [w('nose'), w('eyes'), w('skin')], 0, bi('The nose smells.', 'नाक सूँघती है।')),
    ),
  ],
};

/** The four hand-washing steps of page 9, in order. */
export const WASH_STEPS: readonly Bi[] = [
  bi('Water on your hands', 'हाथों पर पानी डालो'),
  bi('Rub soap on your hands', 'हाथों पर साबुन मलो'),
  bi('Wash between the fingers', 'उँगलियों के बीच धोओ'),
  bi('Rinse your hands again', 'हाथों को फिर से पानी से धोओ'),
];

const washHands: Lesson = {
  id: 'c1-english-ch1-wash-hands',
  section: 'wash',
  title: bi('Washing hands', 'हाथ धोना'),
  steps: [
    step(
      'water',
      bi('1. Open the tap. Put water on your hands.', '1. नल खोलो (tap)। हाथों पर पानी डालो।'),
      d => {
        draw(d, 'tap', { at: [140, 60], size: 50 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [152, 100 + i * 18], size: 6, start: 0.8 + i * 0.25 }));
        draw(d, 'hand', { at: [160, 170], size: 34, start: 0.4, rotate: 180 });
        d.text([40, 60], '1', { size: 30, at: 0.2, role: 'accent' });
      },
      ['hand'],
    ),
    step(
      'soap',
      bi('2. Rub soap on your hands.', '2. हाथों पर साबुन (soap) मलो।'),
      d => {
        draw(d, 'soap', { at: [90, 150], size: 34 });
        draw(d, 'hand', { at: [190, 110], size: 40, start: 0.6, rotate: -20 });
        draw(d, 'hand', { at: [230, 110], size: 40, start: 0.6, rotate: 20, facing: 'left' });
        d.text([40, 60], '2', { size: 30, at: 0.2, role: 'accent' });
      },
      [],
    ),
    step(
      'fingers',
      bi('3. Wash between the fingers.', '3. उँगलियों के बीच धोओ।'),
      d => {
        draw(d, 'hand', { at: [160, 120], size: 70 });
        [-0.21, 0.01, 0.22].forEach((x, i) => d.circle([160 + x * 70, 120 - 0.1 * 70], 6, { role: 'accent', stroke: 2.5, at: 1 + i * 0.4 }));
        d.text([40, 60], '3', { size: 30, at: 0.2, role: 'accent' });
      },
      [],
    ),
    step(
      'rinse',
      bi('4. Rinse your hands again. Now they are clean.', '4. हाथों को फिर से पानी से धोओ। अब हाथ साफ़ हैं।'),
      d => {
        draw(d, 'tap', { at: [140, 60], size: 50 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [152, 100 + i * 18], size: 6, start: 0.6 + i * 0.25 }));
        draw(d, 'hand', { at: [160, 170], size: 34, rotate: 180 });
        tick(d, [250, 150], 1.6);
        d.text([40, 60], '4', { size: 30, at: 0.2, role: 'accent' });
      },
      [],
      q(bi('What comes after soap?', 'साबुन के बाद क्या करते हैं?'), [WASH_STEPS[2] ?? w('?'), WASH_STEPS[0] ?? w('?')], 0, bi('After soap we wash between the fingers.', 'साबुन के बाद उँगलियों के बीच धोते हैं।')),
    ),
  ],
};

const lettersAF: Lesson = {
  id: 'c1-english-ch1-letters-a-f',
  section: 'letters',
  title: bi('Letters A to F', 'अक्षर A से F'),
  steps: [
    step(
      'big-small',
      bi('Every letter has a capital form and a small form. A is capital. a is small.', 'हर अक्षर के दो रूप हैं: capital (बड़ा) और small (छोटा)। A capital है, a small है।'),
      d => {
        d.text([100, 125], 'A', { size: 80, at: 0.3 });
        d.text([220, 125], 'a', { size: 80, at: 0.9 });
        d.text([100, 175], 'capital', { size: 18, at: 1.4, role: 'accent' });
        d.text([220, 175], 'small', { size: 18, at: 1.8, role: 'accent' });
      },
    ),
    step(
      'six',
      bi('Aa Bb Cc Dd Ee Ff. Look at each pair: capital and small.', 'Aa Bb Cc Dd Ee Ff: हर जोड़ी में capital और small अक्षर है।'),
      d => {
        ['Aa', 'Bb', 'Cc', 'Dd', 'Ee', 'Ff'].forEach((pair, i) => card(d, [70 + (i % 3) * 90, 80 + Math.floor(i / 3) * 80], pair, { size: 32, w: 76, h: 58, at: 0.3 + i * 0.4 }));
      },
      [],
      q(bi('Which one is small b?', 'small b कौन-सा है?'), [w('b'), w('B'), w('d')], 0, bi('b is the small form of B. d is a different letter.', 'b, B का small रूप है। d अलग अक्षर है।')),
    ),
  ],
};

/** One step of three letters, each with its picture and word (from PHONICS). */
const phonicsStep = (from: number, check?: Check) => {
  const trio = PHONICS.slice(from, from + 3);
  const said = trio.map(([l, word]) => `${l} is for ${word}`).join('. ');
  return step(
    trio.map(([l]) => l).join(''),
    bi(`${said}.`, `${said}. हर चित्र का नाम इसी अक्षर से शुरू होता है।`),
    d =>
      trio.forEach(([l, word], i) => {
        const x = 160 + (i - (trio.length - 1) / 2) * 100;
        card(d, [x, 40], l, { size: 30, w: 52, h: 46, at: i * 0.8 });
        pic(d, word, [x, 118], 30, i * 0.8 + 0.3);
        d.text([x, 192], word, { size: 18, at: i * 0.8 + 0.6 });
      }),
    [],
    check,
  );
};

/** A check: which of these words starts with `letter`? (the options are the PHONICS words at `idx`). */
const startsWith = (letter: string, idx: number[]): Check => {
  const words = idx.map(i => PHONICS[i]?.[1] ?? '');
  return q(bi(`Which word starts with ${letter}?`, `कौन-सा शब्द ${letter} से शुरू होता है?`), words.map(w), words.findIndex(x => x.startsWith(letter)), bi(`${words.find(x => x.startsWith(letter))} starts with ${letter}.`, `${words.find(x => x.startsWith(letter))} का पहला अक्षर ${letter} है।`));
};

const phonics1: Lesson = { id: 'c1-english-ch1-a-to-i', section: 'letters', title: bi('a is for ant: a to i', 'a is for ant: a से i'), steps: [phonicsStep(0), phonicsStep(3), phonicsStep(6, startsWith('g', [7, 6, 8]))] };
const phonics2: Lesson = { id: 'c1-english-ch1-j-to-r', section: 'letters', title: bi('j is for jug: j to r', 'j is for jug: j से r'), steps: [phonicsStep(9), phonicsStep(12), phonicsStep(15, startsWith('q', [17, 16, 15]))] };
const phonics3: Lesson = { id: 'c1-english-ch1-s-to-z', section: 'letters', title: bi('s is for sun: s to z', 's is for sun: s से z'), steps: [phonicsStep(18), phonicsStep(21), phonicsStep(24, startsWith('y', [25, 24]))] };

/** Letter sounds of page 13: three words for each of a to e. */
export const FIRST_LETTER: ReadonlyArray<readonly [string, readonly string[]]> = [
  ['a', ['axe', 'ant', 'arm']],
  ['b', ['bag', 'bee', 'boy']],
  ['c', ['cart', 'cap', 'cat']],
  ['d', ['den', 'door', 'dog']],
  ['e', ['egg', 'ear', 'elephant']],
];

const firstLetter: Lesson = {
  id: 'c1-english-ch1-first-letter',
  section: 'sounds',
  title: bi('Words that start the same', 'एक ही अक्षर से शुरू होने वाले शब्द'),
  steps: FIRST_LETTER.map(([letter, words], k) =>
    step(
      letter,
      bi(`${words.join(', ')}: all start with ${letter}.`, `${words.join(', ')}: सब ${letter} से शुरू होते हैं।`),
      d => {
        card(d, [160, 36], letter, { size: 30, w: 52, h: 46, at: 0 });
        words.forEach((word, i) => {
          const x = 60 + i * 100;
          pic(d, word, [x, 112], 28, 0.5 + i * 0.6);
          firstLetterWord(d, [x, 190], word, { size: 20, at: 0.8 + i * 0.6 });
        });
      },
      [],
      k === 2 ? q(bi('cart, cap, cat. What is the first letter?', 'cart, cap, cat: पहला अक्षर कौन-सा है?'), [w('c'), w('a'), w('t')], 0, bi('All three start with c.', 'तीनों c से शुरू होते हैं।')) : undefined,
    ),
  ),
};

const oddOneOut: Lesson = {
  id: 'c1-english-ch1-odd-one',
  section: 'sounds',
  title: bi('Find the odd one out', 'अलग वाला ढूँढो'),
  steps: ODD_ROWS.map((row, k) => {
    const odd = oddOne(row);
    const same = row.find((_, i) => i !== odd)?.[0] ?? '';
    return step(
      `row-${k + 1}`,
      bi(`${row.join(', ')}. Two start with ${same}. ${row[odd]} is the odd one out.`, `${row.join(', ')}: दो शब्द ${same} से शुरू होते हैं। ${row[odd]} अलग है।`),
      d => {
        row.forEach((word, i) => {
          const x = 60 + i * 100;
          pic(d, word, [x, 95], 30, i * 0.5);
          d.text([x, 165], word, { size: 20, at: 0.3 + i * 0.5 });
          d.text([x, 200], word[0] ?? '', { size: 24, at: 1.8, role: i === odd ? 'accent' : 'ink' });
        });
        const x = 60 + odd * 100;
        d.circle([x, 192], 18, { role: 'accent', stroke: 3, dash: true, at: 2.4 });
      },
      [],
      q(bi('Which one starts with a different letter?', 'कौन-सा शब्द अलग अक्षर से शुरू होता है?'), row.map(w), odd, bi(`${row[odd]} starts with ${row[odd]?.[0]}; the others start with ${same}.`, `${row[odd]} ${row[odd]?.[0]} से शुरू होता है; बाकी ${same} से।`)),
    );
  }),
};

export const CHAPTER_1: Chapter = {
  klass: 1,
  subject: 'english',
  number: 1,
  topicId: 'class1.english.1',
  title: chapterTitle(1, 'english', 1),
  sections: [
    { id: 'poem', title: bi('Two Little Hands', 'दो छोटे हाथ'), ref: '1' },
    { id: 'body', title: bi('Parts of the body', 'शरीर के अंग'), ref: '1' },
    { id: 'senses', title: bi('I see with my eyes', 'मैं आँखों से देखता हूँ'), ref: '1' },
    { id: 'wash', title: bi('Washing hands', 'हाथ धोना'), ref: '1' },
    { id: 'letters', title: bi('Letters a to z', 'अक्षर a से z'), ref: '1' },
    { id: 'sounds', title: bi('First letters', 'पहला अक्षर'), ref: '1' },
  ],
  lessons: [twoHands, bodyJobs, headToes, iDo, thisThese, faceWords, bodyWords, senses, washHands, lettersAF, phonics1, phonics2, phonics3, firstLetter, oddOneOut],
};
