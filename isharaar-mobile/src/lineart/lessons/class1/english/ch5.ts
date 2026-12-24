/**
 * Picture lessons for Class 1 English, chapter 5: A Farm (एक खेत). Book: Mridang, aemr105.pdf (pages 75 to 83).
 * English words stay in English in both languages; the Hindi caption explains them. The farm song is shown
 * with each animal's call as a written word in a speech bubble; "last sound" becomes last letter.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, draw, pic, say, spread } from '@/lineart/gen/class1/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const w = (word: string): Bi => ({ en: word, hi: word });

// ---------------------------------------------------------------------------------------------------
// Pages 75 and 76: the farm song and the farm animals.

/** Each farm animal and the word for its call (the song uses cow and hen; the others continue it). */
export const CALLS: ReadonlyArray<readonly [string, string]> = [
  ['cow', 'moo-moo'],
  ['hen', 'cluck-cluck'],
  ['cat', 'miaow'],
  ['dog', 'woof-woof'],
];

/** A barn-like farm house on the left. */
function farmHouse(d: Draw, at = 0): void {
  ground(d);
  thing(d, 'house', { at: [52, 196], size: 40, start: at });
}

/** One animal of the song with its call in a bubble. */
function callScene(d: Draw, animalName: string, call: string): void {
  farmHouse(d);
  pic(d, animalName, [170, 150], animalName === 'cow' ? 46 : 34, 0.4);
  say(d, [230, 50], call, [190, 110], { at: 1.2, size: 18 });
}

const farmSong: Lesson = {
  id: 'c1-english-ch5-grandpa-farm',
  section: 'farm',
  title: bi("Grandpa's farm", 'दादाजी का खेत'),
  steps: [
    step('cow', bi('Grandpa had a farm. On the farm he had a cow. The cow says moo-moo.', 'दादाजी का एक खेत था। उस पर एक गाय (cow) थी। गाय कहती है moo-moo।'), d => callScene(d, 'cow', 'moo-moo'), ['cow', 'farm']),
    step('hen', bi('He had a hen too. The hen says cluck-cluck.', 'एक मुर्गी (hen) भी थी। मुर्गी कहती है cluck-cluck।'), d => callScene(d, 'hen', 'cluck-cluck'), ['hen']),
    step(
      'more',
      bi('More animals: the cat says miaow, the dog says woof-woof.', 'और जानवर: बिल्ली (cat) कहती है miaow, कुत्ता (dog) कहता है woof-woof।'),
      d => {
        farmHouse(d);
        pic(d, 'cat', [150, 170], 26, 0.3);
        say(d, [140, 60], 'miaow', [150, 130], { at: 0.9, size: 16 });
        pic(d, 'dog', [260, 166], 30, 1.4);
        say(d, [256, 60], 'woof-woof', [262, 124], { at: 2, size: 16 });
      },
      ['cat', 'dog'],
      q(bi('Which animal says moo?', 'कौन-सा जानवर moo कहता है?'), [w('cow'), w('hen'), w('cat')], 0, bi('The cow says moo-moo.', 'गाय (cow) moo-moo कहती है।')),
    ),
  ],
};

/** The help box on page 76. */
export const FARM_ANIMALS = ['cat', 'cow', 'goat', 'pig', 'hen', 'cock', 'sparrow'] as const;

const farmAnimals: Lesson = {
  id: 'c1-english-ch5-farm-animals',
  section: 'farm',
  title: bi('Animals on the farm', 'खेत के जानवर'),
  steps: [
    step('four', bi('cat, cow, goat, pig: animals on the farm.', 'cat (बिल्ली), cow (गाय), goat (बकरी), pig (सूअर): खेत के जानवर।'), d => {
      ground(d);
      const words = FARM_ANIMALS.slice(0, 4);
      spread(4, 76).forEach((x, i) => {
        const word = words[i] ?? 'cat';
        pic(d, word, [x, 150], word === 'cow' ? 32 : 26, i * 0.5);
        d.text([x, 220], word, { size: 16, at: i * 0.5 + 0.3 });
      });
    }, ['cat', 'cow', 'goat']),
    step('three', bi('hen, cock, sparrow: birds on the farm.', 'hen (मुर्गी), cock (मुर्गा), sparrow (गौरैया): खेत के पक्षी।'), d => {
      ground(d);
      const words = FARM_ANIMALS.slice(4);
      spread(3, 96).forEach((x, i) => {
        const word = words[i] ?? 'hen';
        pic(d, word, [x, 156], word === 'sparrow' ? 30 : 32, i * 0.5);
        d.text([x, 220], word, { size: 16, at: i * 0.5 + 0.3 });
      });
    }, ['hen', 'sparrow']),
    step(
      'which',
      bi('Which one is the pig?', 'इनमें सूअर (pig) कौन-सा है?'),
      d => {
        ground(d);
        ['goat', 'pig', 'cow'].forEach((word, i) => pic(d, word, [70 + i * 90, 150], word === 'cow' ? 32 : 28, i * 0.4));
        d.text([160, 50], '?', { size: 40, at: 1.4, role: 'accent' });
        d.rect([118, 108], [202, 204], { role: 'accent', dash: true, stroke: 3, at: 2.4 });
      },
      [],
      q(bi('Which one is the pig?', 'इनमें pig कौन-सा है?'), [bi('the middle one', 'बीच वाला'), bi('the first one', 'पहला'), bi('the last one', 'आख़िरी')], 0, bi('goat, pig, cow: the pig is in the middle.', 'goat, pig, cow: pig (सूअर) बीच में है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Pages 77 to 80: Jaggu shows us the animals and birds near his house (in our own words and pictures).

/** Where each animal is in Jaggu's story, in the story's order. */
export const JAGGU: ReadonlyArray<readonly [string, string]> = [
  ['dog', 'near the gate'],
  ['cats', 'in the verandah'],
  ['cow', 'eats grass'],
  ['rat', 'very small'],
  ['monkeys', 'in the trees'],
  ['snakes', 'in the field'],
];

const jagguHome: Lesson = {
  id: 'c1-english-ch5-jaggu-home',
  section: 'jaggu',
  title: bi('Jaggu and his animals', 'जग्गू और उसके जानवर'),
  steps: [
    step('jaggu', bi('My name is Jaggu. I live in Nagpur. Come with me!', 'मेरा नाम जग्गू है। मैं नागपुर में रहता हूँ। मेरे साथ आओ!'), d => {
      ground(d);
      front(d, { at: [100, 196], pose: 'wave', look: 'boy', height: 110 });
      draw(d, 'verandah', { at: [240, 196], size: 60, start: 0.6 });
      say(d, [100, 40], 'I am Jaggu.', [100, 64], { at: 1.2, size: 15 });
    }, []),
    step(
      'dog',
      bi('This is a dog. It lives near the gate.', 'यह कुत्ता (dog) है। यह गेट (gate) के पास रहता है।'),
      d => {
        ground(d);
        draw(d, 'gate', { at: [200, 196], size: 50, start: 0 });
        pic(d, 'dog', [100, 166], 30, 0.6);
        d.text([160, 226], 'near the gate', { size: 16, at: 1.4, role: 'accent' });
      },
      ['dog', 'gate'],
      q(bi('Where does the dog live?', 'कुत्ता कहाँ रहता है?'), [w('near the gate'), w('in the field'), w('in the trees')], 0, bi('Jaggu says the dog lives near the gate.', 'जग्गू कहता है कि कुत्ता गेट के पास रहता है।')),
    ),
    step('cats', bi('These are cats. They jump up and down in the verandah.', 'ये बिल्लियाँ (cats) हैं। वे बरामदे (verandah) में ऊपर-नीचे कूदती हैं।'), d => {
      ground(d);
      draw(d, 'verandah', { at: [160, 196], size: 80, start: 0 });
      animal(d, 'cat', { at: [110, 186], scale: 0.7, action: 'jump', start: 0.6 });
      animal(d, 'cat', { at: [210, 186], scale: 0.7, action: 'jump', start: 0.9, time: 0.4, facing: 'left' });
    }, ['cat']),
    step('cow', bi('This is a cow. It eats grass.', 'यह गाय (cow) है। यह घास (grass) खाती है।'), d => {
      ground(d);
      animal(d, 'cow', { at: [130, 196], scale: 2.2, action: 'eat', start: 0 });
      draw(d, 'grass', { at: [212, 196], size: 24, start: 0.6 });
      draw(d, 'grass', { at: [270, 196], size: 20, start: 0.8 });
    }, ['cow', 'grass']),
  ],
};

const jagguField: Lesson = {
  id: 'c1-english-ch5-jaggu-field',
  section: 'jaggu',
  title: bi('The rat, the monkeys, the snakes', 'चूहा, बंदर और साँप'),
  steps: [
    step(
      'rat',
      bi('This is a rat. The rat is very small. The cat chases the rat.', 'यह चूहा (rat) है। चूहा बहुत छोटा है। बिल्ली चूहे का पीछा करती है।'),
      d => {
        ground(d);
        draw(d, 'rat', { at: [140, 196], size: 14, start: 0, move: { at: 1, dur: 2, translate: [130, 0] } });
        animal(d, 'cat', { at: [50, 196], scale: 1.1, action: 'run', start: 0.4, move: { at: 1, dur: 2, translate: [110, 0] } });
        d.text([250, 90], 'very small', { size: 18, at: 3.2, role: 'accent' });
        arrow(d, [264, 100], [270, 168], { at: 3.4, role: 'accent' });
      },
      ['rat', 'small'],
      q(bi('Who chases the rat?', 'चूहे का पीछा कौन करता है?'), [w('the cat'), w('the cow'), w('the dog')], 0, bi('The cat chases the rat.', 'बिल्ली (cat) चूहे का पीछा करती है।')),
    ),
    step('monkeys', bi('These are monkeys. They swing and jump in the trees.', 'ये बंदर (monkeys) हैं। वे पेड़ों पर झूलते और कूदते हैं।'), d => {
      ground(d);
      thing(d, 'tree', { at: [80, 196], size: 70, start: 0 });
      thing(d, 'tree', { at: [240, 196], size: 70, start: 0.2 });
      draw(d, 'monkey', { at: [100, 110], size: 18, start: 0.6, move: { at: 1.2, dur: 1, translate: [110, -10] } });
      draw(d, 'monkey', { at: [240, 120], size: 18, start: 0.8 });
    }, ['monkey', 'tree']),
    step(
      'snakes',
      bi('There is a field near the house. It has a few snakes. Walk carefully!', 'घर के पास एक खेत (field) है। उसमें कुछ साँप हैं। ध्यान से चलो!'),
      d => {
        draw(d, 'field', { at: [160, 196], size: 110, start: 0 });
        draw(d, 'snake', { at: [120, 160], size: 20, start: 0.8 });
        draw(d, 'snake', { at: [200, 184], size: 20, start: 1 });
        d.text([160, 50], 'Walk carefully!', { size: 18, at: 1.6, role: 'accent' });
      },
      ['snake', 'careful'],
      q(bi('Why must we walk carefully in the field?', 'खेत में ध्यान से क्यों चलना है?'), [w('there are snakes'), w('it is dark'), w('it is a road')], 0, bi('A few snakes live in the field.', 'खेत में कुछ साँप रहते हैं।')),
    ),
  ],
};

/** Page 80: the birds near Jaggu's house and what the book says about each. */
export const BIRDS: ReadonlyArray<readonly [string, string]> = [
  ['crow', 'black'],
  ['pigeon', 'grey'],
  ['sparrow', 'small'],
  ['parrot', 'green, red beak'],
  ['peacock', 'many colours'],
];

/** A bird by name, standing on `foot`. */
function bird(d: Draw, name: string, foot: Pt, size: number, at: number): void {
  pic(d, name, [foot[0], foot[1] - size], size, at);
}

const birds: Lesson = {
  id: 'c1-english-ch5-birds',
  section: 'jaggu',
  title: bi('Birds near the house', 'घर के पास के पक्षी'),
  steps: [
    step(
      'crow-pigeon',
      bi('This is a crow. It is black. This is a pigeon. It is grey.', 'यह कौआ (crow) है, काला (black)। यह कबूतर (pigeon) है, स्लेटी (grey)।'),
      d => {
        ground(d);
        bird(d, 'crow', [90, 180], 40, 0);
        d.text([90, 214], 'crow: black', { size: 16, at: 0.6 });
        bird(d, 'pigeon', [230, 180], 40, 1);
        d.text([230, 214], 'pigeon: grey', { size: 16, at: 1.6 });
      },
      ['crow', 'pigeon'],
      q(bi('What colour is a crow?', 'कौआ किस रंग का होता है?'), [w('black'), w('green'), w('grey')], 0, bi('A crow is black.', 'कौआ काला (black) होता है।')),
    ),
    step(
      'sparrow-parrot',
      bi('This is a sparrow. It is small. A parrot is green and has a red beak.', 'गौरैया (sparrow) छोटी है। तोता (parrot) हरा है, उसकी चोंच (beak) लाल है।'),
      d => {
        ground(d);
        bird(d, 'sparrow', [90, 180], 40, 0);
        d.text([90, 214], 'sparrow: small', { size: 16, at: 0.6 });
        bird(d, 'parrot', [230, 180], 40, 1);
        d.text([230, 214], 'parrot: green', { size: 16, at: 1.6 });
        arrow(d, [290, 80], [252, 108], { at: 2.2, role: 'accent' });
        d.text([292, 72], 'red beak', { size: 14, at: 2.2, role: 'accent' });
      },
      ['sparrow', 'parrot'],
      q(bi('Which bird has a red beak?', 'किस पक्षी की चोंच लाल है?'), [w('parrot'), w('crow'), w('sparrow')], 0, bi('A parrot is green with a red beak.', 'तोता हरा है और उसकी चोंच लाल है।')),
    ),
    step(
      'peacock',
      bi('This is a peacock. It has many colours. Jaggu loves animals and birds.', 'यह मोर (peacock) है। इसमें कई रंग हैं। जग्गू को जानवर और पक्षी पसंद हैं।'),
      d => {
        ground(d);
        bird(d, 'peacock', [170, 190], 80, 0);
        d.text([160, 222], 'peacock: many colours', { size: 16, at: 1 });
      },
      ['peacock'],
      q(bi('Which bird has many colours?', 'किस पक्षी में कई रंग हैं?'), [w('peacock'), w('crow'), w('pigeon')], 0, bi('The peacock has many colours.', 'मोर (peacock) में कई रंग होते हैं।')),
    ),
  ],
};

/** Page 80: the new words. */
export const NEW_WORDS = ['verandah', 'cow', 'rat', 'sparrow', 'crow', 'pigeon', 'snake', 'field', 'peacock', 'beak'] as const;

const newWords: Lesson = {
  id: 'c1-english-ch5-new-words',
  section: 'jaggu',
  title: bi('New words', 'नए शब्द: verandah, beak'),
  steps: [0, 5].map((from, k) =>
    step(
      k ? 'words-2' : 'words-1',
      bi(`New words: ${NEW_WORDS.slice(from, from + 5).join(', ')}.`, `नए शब्द: ${NEW_WORDS.slice(from, from + 5).join(', ')}।`),
      d => {
        spread(5, 62).forEach((x, i) => {
          const word = NEW_WORDS[from + i] ?? 'cow';
          pic(d, word, [x, 100], 24, i * 0.5);
          d.text([x, 160], word, { size: 13, at: i * 0.5 + 0.3 });
        });
      },
      [],
      k
        ? q(bi('Which word is the mouth of a bird?', 'पक्षी के मुँह को क्या कहते हैं?'), [w('beak'), w('field'), w('snake')], 0, bi('A bird eats with its beak.', 'पक्षी चोंच (beak) से खाता है।'))
        : q(bi('Which word is a part of a house?', 'घर का हिस्सा कौन-सा है?'), [w('verandah'), w('sparrow'), w('crow')], 0, bi('A verandah is an open part of a house.', 'verandah (बरामदा) घर का खुला हिस्सा है।')),
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Pages 81 and 82: jungle animals, last letters and colours.

export const JUNGLE = ['tiger', 'lion', 'elephant'] as const;
export const NEAR_HOME = ['cow', 'dog', 'cat', 'hen'] as const;

const jungle: Lesson = {
  id: 'c1-english-ch5-jungle',
  section: 'speak',
  title: bi('Animals of the jungle', 'जंगल के जानवर'),
  steps: [
    step('jungle', bi('Some animals live in the jungle: tiger, lion, elephant.', 'कुछ जानवर जंगल में रहते हैं: tiger (बाघ), lion (शेर), elephant (हाथी)।'), d => {
      ground(d);
      [30, 290].forEach(x => draw(d, 'grass', { at: [x, 196], size: 22, start: 0 }));
      spread(3, 90).forEach((x, i) => {
        const word = JUNGLE[i] ?? 'lion';
        pic(d, word, [x, 150], word === 'elephant' ? 40 : 30, 0.4 + i * 0.5);
        d.text([x, 220], word, { size: 16, at: 0.6 + i * 0.5 });
      });
    }, ['tiger', 'lion', 'elephant', 'jungle']),
    step(
      'home-jungle',
      bi('cow, dog, cat, hen live near us. tiger, lion, elephant live in the jungle.', 'cow, dog, cat, hen हमारे पास रहते हैं। tiger, lion, elephant जंगल में।'),
      d => {
        d.line([160, 20], [160, 220], { role: 'grid', stroke: 2 });
        d.text([80, 30], 'near us', { size: 16, role: 'accent' });
        d.text([240, 30], 'jungle', { size: 16, role: 'accent' });
        NEAR_HOME.forEach((word, i) => pic(d, word, [50 + (i % 2) * 64, 82 + Math.floor(i / 2) * 82], 22, 0.3 + i * 0.3));
        JUNGLE.forEach((word, i) => pic(d, word, [210 + (i % 2) * 64, 82 + Math.floor(i / 2) * 82], 22, 1.6 + i * 0.3));
      },
      [],
      q(bi('Which animal lives in the jungle?', 'कौन-सा जानवर जंगल में रहता है?'), [w('tiger'), w('hen'), w('cow')], 0, bi('A tiger lives in the jungle.', 'बाघ (tiger) जंगल में रहता है।')),
    ),
  ],
};

/** Page 81: words and their last letters. */
export const LAST_WORDS = ['rat', 'cap', 'jam', 'pen', 'bell'] as const;
export const lastLetter = (word: string): string => word.charAt(word.length - 1);

/** A word with its last letter in the accent colour. */
function lastWord(d: Draw, c: Pt, word: string, at: number, size = 20): void {
  const edge = c[0] + word.length * size * 0.2;
  d.text([edge, c[1]], word.slice(0, -1), { size, at, anchor: 'end' });
  d.text([edge, c[1]], lastLetter(word), { size, at: at + 0.2, anchor: 'start', role: 'accent' });
}

const lastLetters: Lesson = {
  id: 'c1-english-ch5-last-letter',
  section: 'speak',
  title: bi('The last letter', 'आख़िरी अक्षर'),
  steps: [
    [0, 1, 2],
    [3, 4],
  ].map((idx, k) =>
    step(
      k ? 'pen-bell' : 'rat-cap-jam',
      bi(`${idx.map(i => `${LAST_WORDS[i]} ends with ${lastLetter(LAST_WORDS[i] ?? '')}`).join(', ')}.`, `${idx.map(i => `${LAST_WORDS[i]} का आख़िरी अक्षर ${lastLetter(LAST_WORDS[i] ?? '')}`).join(', ')}।`),
      d => {
        spread(idx.length, 100).forEach((x, j) => {
          const word = LAST_WORDS[idx[j] ?? 0] ?? 'rat';
          const at = j * 0.8;
          pic(d, word, [x, 80], 28, at);
          lastWord(d, [x, 150], word, at + 0.3);
          card(d, [x, 196], lastLetter(word), { size: 20, w: 36, h: 32, at: at + 0.6, role: 'accent' });
        });
      },
      [],
      k
        ? q(bi('What is the last letter of pen?', 'pen का आख़िरी अक्षर कौन-सा है?'), [w('n'), w('p'), w('e')], 0, bi('p-e-n: the last letter is n.', 'p-e-n: आख़िरी अक्षर n है।'))
        : q(bi('What is the last letter of rat?', 'rat का आख़िरी अक्षर कौन-सा है?'), [w('t'), w('r'), w('a')], 0, bi('r-a-t: the last letter is t.', 'r-a-t: आख़िरी अक्षर t है।')),
    ),
  ),
};

/** Page 82: asking about colours, in pairs. */
export const COLOUR_ANSWERS: ReadonlyArray<readonly [string, string, string]> = [
  ['parrot', 'A parrot is green.', 'तोता हरा है।'],
  ['crow', 'A crow is black.', 'कौआ काला है।'],
  ['rat', 'A rat is grey.', 'चूहा स्लेटी है।'],
  ['peacock', 'It has many colours!', 'मोर में कई रंग हैं।'],
];

const colourChecks: ReadonlyArray<Check | undefined> = [
  undefined,
  q(bi('A crow is ...', 'कौआ (crow) ... है।'), [w('black'), w('green'), w('red')], 0, bi('A crow is black.', 'कौआ काला (black) होता है।')),
  undefined,
  q(bi('What is the colour of a peacock?', 'मोर का रंग क्या है?'), [w('many colours'), w('only black'), w('only grey')], 0, bi('A peacock has many colours.', 'मोर में कई रंग होते हैं।')),
];

const talkColours: Lesson = {
  id: 'c1-english-ch5-colours',
  section: 'speak',
  title: bi('What is the colour of a parrot?', 'तोते का रंग क्या है?'),
  steps: COLOUR_ANSWERS.map(([name, answer, meaning], k) =>
    step(
      name,
      bi(`What is the colour of a ${name}? ${answer}`, `${name} का रंग क्या है? ${answer} (${meaning})`),
      d => {
        ground(d);
        front(d, { at: [40, 196], pose: 'stand', look: 'girl', height: 90 });
        front(d, { at: [280, 196], pose: 'stand', look: 'boy', height: 90, start: 0.2 });
        say(d, [130, 36], `What colour is a ${name}?`, [56, 92], { at: 0.6, size: 14, w: 180 });
        pic(d, name, [160, 160], 26, 1.4);
        say(d, [196, 100], answer, [266, 100], { at: 2.2, size: 14, w: 150 });
      },
      [],
      colourChecks[k],
    ),
  ),
};

// ---------------------------------------------------------------------------------------------------
// Page 83: where are the elephants? in, on, behind (our own picture).

export const PLACES = ['in', 'on', 'behind'] as const;

const elephants: Lesson = {
  id: 'c1-english-ch5-elephants',
  section: 'fun',
  title: bi('Where are the elephants?', 'हाथी कहाँ हैं?'),
  steps: [
    step('in', bi('An elephant is in the water.', 'एक हाथी पानी में (in the water) है।'), d => {
      ground(d);
      animal(d, 'elephant', { at: [160, 196], scale: 2.4, start: 0 });
      d.rect([40, 168], [280, 196], { role: 'primary', stroke: 0.5, fill: 'primary', fillOpacity: 0.25, at: 0.8 });
      d.path([[40, 168], [280, 168]], { role: 'primary', stroke: 3, at: 0.8 });
      [60, 120, 200, 260].forEach((x, i) => d.path([[x - 14, 180], [x, 174], [x + 14, 180]], { role: 'primary', stroke: 2, at: 1 + i * 0.1 }));
      d.text([160, 224], 'in the water', { size: 18, at: 1.6, role: 'accent' });
    }, ['in', 'water']),
    step('on', bi('A bird is on the elephant.', 'एक चिड़िया हाथी के ऊपर (on) है।'), d => {
      ground(d);
      animal(d, 'elephant', { at: [160, 196], scale: 2.4, start: 0 });
      animal(d, 'bird', { at: [150, 112], scale: 0.9, start: 0.8 });
      arrow(d, [240, 60], [170, 104], { at: 1.4, role: 'accent' });
      d.text([250, 50], 'on', { size: 20, at: 1.4, role: 'accent' });
    }, ['on', 'bird']),
    step(
      'behind',
      bi('An elephant is behind the wall. We see only the top of it.', 'एक हाथी दीवार के पीछे (behind) है। हमें बस उसका ऊपरी हिस्सा दिखता है।'),
      d => {
        ground(d);
        animal(d, 'elephant', { at: [170, 196], scale: 2.2, start: 0 });
        d.rect([70, 150], [260, 196], { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.6 });
        [165, 180].forEach(y => d.line([70, y], [260, y], { role: 'grid', stroke: 2, at: 0.8 }));
        d.text([160, 224], 'behind the wall', { size: 18, at: 1.6, role: 'accent' });
      },
      ['behind'],
      q(bi('The wall is in front. The elephant is ...', 'दीवार आगे है। हाथी दीवार के ...'), [w('behind'), w('on'), w('in')], 0, bi('At the back of the wall is behind.', 'दीवार के पीछे: behind।')),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 1,
  subject: 'english',
  number: 5,
  topicId: 'class1.english.5',
  title: chapterTitle(1, 'english', 5),
  sections: [
    { id: 'farm', title: bi("Grandpa's farm", 'दादाजी का खेत'), ref: '5' },
    { id: 'jaggu', title: bi('Animals and birds', 'जानवर और पक्षी'), ref: '5' },
    { id: 'speak', title: bi('Jungle, letters, colours', 'जंगल, अक्षर, रंग'), ref: '5' },
    { id: 'fun', title: bi('Fun time', 'मज़े का समय'), ref: '5' },
  ],
  lessons: [farmSong, farmAnimals, jagguHome, jagguField, birds, newWords, jungle, lastLetters, talkColours, elephants],
};
