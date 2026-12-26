/**
 * Picture lessons for Class 3 English, chapter 5: Talking Toys (बोलने वाले खिलौने). Book: Santoor, cesa105.pdf.
 * The story is retold in our own words; who bought which toy comes from one list (BUYERS). The toys' sound words
 * (Zoom, Trin trin) are written in bubbles. The listening poem "My Top" becomes a spinning top with its colours named
 * in words (role colours change with the theme, so a colour is never shown by ink alone). Plurals come from a rule.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, draw, pic, say, spread, w } from '@/lineart/gen/class3/english/kit';
import type { G3Name } from '@/lineart/gen/class3/english/glyphs';
import { clock } from '@/lineart/lessons/class3/english/ch2';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

// ---------------------------------------------------------------------------------------------------
// The story.

export const OPENS_AT = 9;

/** Who came to the shop and what they bought (null: they only looked). */
export const BUYERS: ReadonlyArray<{ who: string; bought: string | null }> = [
  { who: 'two girls passing by', bought: null },
  { who: 'a girl with her father', bought: 'Snakes and Ladders' },
  { who: 'a boy with his mother', bought: 'toy train' },
  { who: 'one of two girls', bought: 'marbles' },
  { who: 'the other girl', bought: 'aeroplane' },
  { who: 'the girl with long hair', bought: 'elephant' },
  { who: 'the boy with the red cap', bought: 'spinning top' },
  { who: 'the boy in the blue shirt', bought: 'dancing dolls' },
];
export const SOLD = BUYERS.flatMap(b => (b.bought ? [b.bought] : []));
export const boughtBy = (who: string): string | null => BUYERS.find(b => b.who === who)?.bought ?? null;

/** The shop's racks with toys on them. */
function racks(d: Draw, at: number, toys: readonly G3Name[] = ['doll', 'train', 'aeroplane', 'phone', 'top', 'boardGame']): void {
  [100, 170].forEach(y => d.line([30, y], [290, y], { stroke: 3, at }));
  const xs = spread(3, 90);
  toys.forEach((t, i) => {
    const y = i < 3 ? 76 : 146;
    draw(d, t, { at: [xs[i % 3] ?? 160, y], size: 20, start: at + 0.3 + i * 0.2 });
  });
}

function shopFront(d: Draw, at: number): void {
  ground(d);
  d.rect([30, 50], [290, 196], { stroke: 3, at });
  d.path(Array.from({ length: 14 }, (_, i) => [30 + i * 20, i % 2 ? 66 : 50] as Pt), { role: 'accent', stroke: 2.5, at: at + 0.2 });
  d.text([160, 40], 'TOY SHOP', { size: 16, role: 'accent', at: at + 0.3 });
  d.rect([46, 90], [180, 160], { stroke: 2.5, at: at + 0.3 });
  d.rect([210, 96], [270, 196], { stroke: 2.5, at: at + 0.3 });
}

const toyShop: Lesson = {
  id: 'c3-english-ch5-toy-shop',
  section: 'story',
  title: bi('The toy shop opens', 'खिलौनों की दुकान खुलती है'),
  steps: [
    step('market', bi(`It is a holiday, and the market is busy. The toy shop opens at ${OPENS_AT} in the morning.`, `छुट्टी का दिन है और बाज़ार में भीड़ है। खिलौनों की दुकान सुबह ${OPENS_AT} बजे खुलती है।`), d => {
      shopFront(d, 0);
      clock(d, [113, 125], 28, OPENS_AT, 0.6);
      d.text([240, 86], 'OPEN', { size: 14, role: 'accent', at: 1.2 });
      [60, 160].forEach((x, i) => person(d, { at: [x, 196], pose: 'walk', look: i ? 'woman' : 'adult', height: 70, start: 1.4, move: { at: 1.6, dur: 2, translate: [40, 0] } }));
    }, ['holiday', 'market', 'shop']),
    step(
      'toys',
      bi('Inside there are dolls, trains, aeroplanes, a phone, tops and board games. Each toy hopes someone will buy it.', 'अंदर गुड़िया, रेलगाड़ी, हवाई जहाज़, फ़ोन, लट्टू और बोर्ड गेम हैं। हर खिलौना चाहता है कि कोई उसे खरीदे।'),
      d => {
        racks(d, 0);
        d.text([160, 214], 'Who will buy me?', { size: 16, role: 'accent', at: 2 });
      },
      ['toy', 'train', 'aeroplane'],
      q(bi('When does the toy shop open?', 'खिलौनों की दुकान कब खुलती है?'), [w(`${OPENS_AT} a.m.`), w('5 p.m.'), w('at night')], 0, bi(`It opens at ${OPENS_AT} in the morning.`, `वह सुबह ${OPENS_AT} बजे खुलती है।`)),
    ),
  ],
};

const firstVisitors: Lesson = {
  id: 'c3-english-ch5-first-visitors',
  section: 'story',
  title: bi('Who will buy a toy?', 'खिलौना कौन खरीदेगा?'),
  steps: [
    step('pass-by', bi('Two girls walk past. They only look in through the window and go on. "Oh, no!" cry the toys.', 'दो लड़कियाँ पास से गुज़रती हैं। वे खिड़की से झाँककर आगे बढ़ जाती हैं। "अरे, नहीं!" खिलौने कहते हैं।'), d => {
      shopFront(d, 0);
      draw(d, 'doll', { at: [80, 128], size: 22, start: 0.4 });
      draw(d, 'train', { at: [145, 136], size: 22, start: 0.5 });
      [0, 1].forEach(i => person(d, { at: [30 + i * 32, 196], pose: 'walk', look: 'girl', height: 84, start: 0.6, move: { at: 1, dur: 1.8, translate: [220, 0] } }));
      say(d, [100, 212], ['Oh, no!'], [96, 160], { at: 2.6, size: 13 });
    }, ['girl', 'window']),
    step(
      'board-game',
      bi('A girl, her little brother and their father stop at the door. The girl picks a board game: Snakes and Ladders.', 'एक लड़की, उसका छोटा भाई और उनके पिता दरवाज़े पर रुकते हैं। लड़की एक बोर्ड गेम चुनती है: साँप-सीढ़ी।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'stand', look: 'adult', height: 130, start: 0 });
        front(d, { at: [110, 196], pose: 'wave', look: 'girl', height: 96, start: 0.2 });
        front(d, { at: [150, 196], pose: 'stand', look: 'boy', height: 70, start: 0.3 });
        draw(d, 'boardGame', { at: [240, 110], size: 40, start: 0.8 });
        d.text([240, 176], 'Snakes and Ladders', { size: 13, role: 'accent', at: 1.2 });
      },
      ['father', 'girl', 'boy'],
      q(bi('What does the girl choose?', 'लड़की क्या चुनती है?'), [w('Snakes and Ladders'), w('a doll'), w('a toy train')], 0, bi('She points at the board games and picks Snakes and Ladders.', 'वह बोर्ड गेम की ओर इशारा करके साँप-सीढ़ी चुनती है।')),
    ),
  ],
};

const train: Lesson = {
  id: 'c3-english-ch5-train',
  section: 'story',
  title: bi('Aayi, I want that train!', 'आई, मुझे वह रेलगाड़ी चाहिए!'),
  steps: [
    step('hope', bi('A woman and her son come in. The toys are excited. The doll and the elephant each hope to be picked.', 'एक महिला और उसका बेटा अंदर आते हैं। खिलौने उत्साहित हैं। गुड़िया और हाथी दोनों चाहते हैं कि उन्हें चुना जाए।'), d => {
      racks(d, 0, ['doll', 'train', 'top']);
      pic(d, 'elephant', [70, 160], 22, 0.4);
      say(d, [70, 30], ['Pick me!'], [70, 56], { at: 1, size: 13 });
      say(d, [150, 128], ['Choose me!'], [90, 150], { at: 1.8, size: 13 });
    }, ['excited', 'elephant']),
    step('namaste', bi('The shopkeeper says "Namaste" and asks how he can help. The woman says she wants a toy for her son.', 'दुकानदार "नमस्ते" कहकर पूछता है कि वह क्या मदद करे। महिला कहती है कि उसे बेटे के लिए खिलौना चाहिए।'), d => {
      ground(d);
      d.rect([190, 140], [236, 196], { stroke: 3, at: 0 });
      draw(d, 'doll', { at: [213, 126], size: 14, start: 0.1 });
      front(d, { at: [272, 196], pose: 'namaste', look: 'adult', height: 124, start: 0.2 });
      front(d, { at: [80, 196], pose: 'namaste', look: 'woman', height: 124, start: 0.5 });
      front(d, { at: [130, 196], pose: 'stand', look: 'boy', height: 76, start: 0.6 });
      say(d, [230, 30], ['Namaste!', 'How may I help?'], [262, 60], { at: 1, size: 13 });
    }, ['namaste', 'shopkeeper', 'mother', 'son']),
    step(
      'train',
      bi('The boy points at the Vande Bharat train. "Aayi, I want that one!" Aayi means mother. She buys it, and he is happy.', 'लड़का वंदे भारत रेलगाड़ी की ओर इशारा करता है। "आई, मुझे वह चाहिए!" आई यानी माँ। माँ उसे खरीद देती है, वह खुश है।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'point', look: 'boy', height: 90, start: 0 });
        draw(d, 'train', { at: [230, 120], size: 46, start: 0.5 });
        d.text([230, 176], 'Vande Bharat train', { size: 14, role: 'accent', at: 1 });
        say(d, [100, 50], ['Aayi, I want that!'], [100, 80], { at: 1.4, size: 13 });
      },
      ['train', 'happy', 'mother'],
      q(bi('Which toy does the little boy want?', 'छोटा लड़का कौन-सा खिलौना चाहता है?'), [w('the toy train'), w('the marbles'), w('the doll')], 0, bi('He points at the Vande Bharat toy train.', 'वह वंदे भारत खिलौना रेलगाड़ी की ओर इशारा करता है।')),
    ),
  ],
};

const moreBuyers: Lesson = {
  id: 'c3-english-ch5-more-buyers',
  section: 'story',
  title: bi('More children, more toys', 'और बच्चे, और खिलौने'),
  steps: [
    step('plane-phone', bi('Two girls come in. "Zoom! They will want to fly me," says the aeroplane. "Trin trin! They will play with me," thinks the phone.', 'दो लड़कियाँ आती हैं। "ज़ूम! ये मुझे उड़ाना चाहेंगी," हवाई जहाज़ कहता है। "ट्रिन ट्रिन! ये मुझसे खेलेंगी," फ़ोन सोचता है।'), d => {
      draw(d, 'aeroplane', { at: [80, 130], size: 40, start: 0 });
      draw(d, 'phone', { at: [240, 140], size: 34, start: 0.3 });
      say(d, [80, 56], ['Zoom!'], [80, 100], { at: 0.8 });
      say(d, [240, 66], ['Trin trin!'], [240, 100], { at: 1.6 });
      d.line([20, 196], [300, 196], { stroke: 3, at: 0 });
    }, ['aeroplane', 'phone']),
    step('girls-buy', bi('One girl buys a bag of marbles. The other girl buys the aeroplane.', 'एक लड़की कंचे खरीदती है। दूसरी लड़की हवाई जहाज़ खरीदती है।'), d => {
      ground(d);
      front(d, { at: [60, 196], pose: 'stand', look: 'girl', height: 100, start: 0 });
      front(d, { at: [190, 196], pose: 'stand', look: 'girl', height: 100, start: 0.2 });
      [[-10, 0], [0, -8], [10, 0], [0, 8]].forEach(([dx, dy], i) => d.circle([120 + (dx ?? 0), 130 + (dy ?? 0)], 6, { role: 'accent', stroke: 2, at: 0.6 + i * 0.1 }));
      d.text([120, 160], 'marbles', { size: 14, at: 1 });
      draw(d, 'aeroplane', { at: [255, 124], size: 30, start: 1.2 });
      d.text([255, 160], 'aeroplane', { size: 14, at: 1.4 });
    }, ['girl', 'aeroplane']),
    step('group', bi('Then a group of children comes in. The girl with long hair takes the elephant. The boy in a red cap takes a spinning top.', 'फिर बच्चों का एक समूह आता है। लंबे बालों वाली लड़की हाथी लेती है। लाल टोपी वाला लड़का लट्टू लेता है।'), d => {
      ground(d);
      front(d, { at: [70, 196], pose: 'stand', look: 'girl', height: 100, start: 0 });
      d.path([[60, 104], [52, 150]], { stroke: 2.5, at: 0.2 });
      d.path([[80, 104], [88, 150]], { stroke: 2.5, at: 0.2 });
      pic(d, 'elephant', [130, 170], 20, 0.5);
      front(d, { at: [210, 196], pose: 'stand', look: 'boy', height: 100, start: 0.8 });
      d.path([[196, 96], [224, 96], [232, 100]], { stroke: 5, at: 1 });
      d.text([210, 70], 'red cap', { size: 13, role: 'accent', at: 1.1 });
      draw(d, 'top', { at: [270, 178], size: 16, start: 1.3 });
      d.text([70, 70], 'long hair', { size: 13, role: 'accent', at: 0.3 });
    }, ['elephant', 'spinning top', 'red', 'cap']),
    step(
      'dolls',
      bi('The boy in a blue shirt likes the dancing dolls. The children pay for their toys and leave the shop happily.', 'नीली कमीज़ वाले लड़के को नाचती गुड़िया पसंद आती हैं। बच्चे खिलौने खरीदकर ख़ुशी-ख़ुशी दुकान से जाते हैं।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'stand', look: 'boy', height: 100, start: 0 });
        d.text([80, 70], 'blue shirt', { size: 13, role: 'accent', at: 0.3 });
        [170, 210, 250].forEach((x, i) => {
          draw(d, 'doll', { at: [x, 150], size: 22, start: 0.6 + i * 0.2, move: { at: 1.6, dur: 0.8, rotate: { c: [x, 172], deg: i % 2 ? -12 : 12 } } });
        });
        d.text([210, 216], 'dancing dolls', { size: 14, at: 1.4 });
      },
      ['blue', 'shirt', 'dance', 'happy'],
      q(bi('Who takes the spinning top?', 'लट्टू कौन लेता है?'), [w('the boy with the red cap'), w('the girl with long hair'), w('the boy in the blue shirt')], 0, bi(`The boy with the red cap takes the ${boughtBy('the boy with the red cap') ?? ''}.`, 'लाल टोपी वाला लड़का लट्टू लेता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Picture glossary and new words.

const toyNames: Lesson = {
  id: 'c3-english-ch5-toy-names',
  section: 'words',
  title: bi('Toys from many places', 'कई जगहों के खिलौने'),
  steps: [
    step('names', bi('A doll, a soft toy elephant and the Vande Bharat train. Vande Bharat is a fast Indian train.', 'गुड़िया, मुलायम खिलौना हाथी और वंदे भारत रेलगाड़ी। वंदे भारत भारत की एक तेज़ रेलगाड़ी है।'), d => {
      draw(d, 'doll', { at: [60, 100], size: 34, start: 0 });
      pic(d, 'elephant', [160, 130], 30, 0.5);
      draw(d, 'train', { at: [260, 110], size: 40, start: 1 });
      [['doll'], ['soft toy', 'elephant'], ['Vande Bharat', 'train']].forEach((lines, i) => lines.forEach((t, k) => d.text([[60, 160, 260][i] ?? 160, 180 + k * 18], t, { size: 14, at: 0.3 + i * 0.5 })));
    }, ['soft', 'elephant', 'train']),
    step(
      'places',
      bi('Channapatna toys are bright wooden toys from Karnataka. Kondapalli dancing dolls are made in Andhra Pradesh.', 'चन्नपटना खिलौने कर्नाटक के चमकीले लकड़ी के खिलौने हैं। कोंडापल्ली की नाचती गुड़िया आंध्र प्रदेश में बनती हैं।'),
      d => {
        draw(d, 'top', { at: [60, 100], size: 24, start: 0 });
        draw(d, 'train', { at: [130, 104], size: 28, start: 0.3 });
        d.text([95, 160], 'Channapatna toys', { size: 14, at: 0.6 });
        [210, 250, 290].forEach((x, i) => draw(d, 'doll', { at: [x, 100], size: 24, start: 1 + i * 0.2 }));
        d.text([250, 160], 'Kondapalli dolls', { size: 14, at: 1.6 });
      },
      ['toy'],
      q(bi('Which toy is soft?', 'कौन-सा खिलौना मुलायम है?'), [w('the toy elephant'), w('the wooden top'), w('the toy train')], 0, bi('The book shows a soft toy elephant.', 'किताब में मुलायम खिलौना हाथी है।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c3-english-ch5-new-words',
  section: 'words',
  title: bi('New words: displayed, excitement, eagerly', 'नए शब्द: displayed, excitement, eagerly'),
  steps: [
    step('displayed', bi('displayed: put out so that people can see it. The board games are displayed in the shop window.', 'displayed: लोगों को दिखाने के लिए रखा हुआ। बोर्ड गेम दुकान की खिड़की में रखे (displayed) हैं।'), d => {
      d.rect([60, 50], [260, 180], { stroke: 3, at: 0 });
      d.line([60, 150], [260, 150], { stroke: 2, at: 0.2 });
      [110, 210].forEach((x, i) => draw(d, 'boardGame', { at: [x, 115], size: 30, start: 0.4 + i * 0.3 }));
      front(d, { at: [160, 236], pose: 'stand', look: 'girl', height: 50, start: 1 });
    }, ['window']),
    step(
      'eagerly',
      bi('excitement: a happy, can’t-wait feeling. eagerly: wanting something very much. The toys look at the girls eagerly.', 'excitement: ख़ुशी और बेसब्री का भाव। eagerly: किसी चीज़ को बहुत चाहते हुए। खिलौने लड़कियों को बड़ी उम्मीद से देखते हैं।'),
      d => {
        racks(d, 0, ['doll', 'phone', 'aeroplane']);
        [70, 160, 250].forEach((x, i) => d.text([x, 128], '!', { size: 20, role: 'accent', at: 1 + i * 0.2 }));
        [140, 180].forEach((x, i) => front(d, { at: [x, 236], pose: 'stand', look: 'girl', height: 54, start: 1.6 + i * 0.2 }));
      },
      ['excited'],
      q(bi('The children waited ___ for the bus. They wanted it to come soon.', 'बच्चे बस का ___ इंतज़ार कर रहे थे। वे चाहते थे कि बस जल्दी आए।'), [w('eagerly'), w('displayed'), w('sadly')], 0, bi('eagerly means wanting something very much.', 'eagerly यानी किसी चीज़ को बहुत चाहना।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Describing words and plurals.

export const DESCRIBED: ReadonlyArray<readonly [string, string]> = [
  ['happy', 'boy'],
  ['pretty', 'doll'],
  ['blue', 'frock'],
  ['red', 'cap'],
];
export const HELP_BOX = ['brown', 'clean', 'cold', 'white', 'cotton', 'large'] as const;
/** One sensible describing word from the help box for each naming word. */
export const HELP_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['clean', 'food'],
  ['cotton', 'kurta'],
  ['cold', 'water'],
  ['white', 'paper'],
  ['large', 'tree'],
];

function describe(d: Draw, y: number, adj: string, noun: string, at: number): void {
  card(d, [100, y], adj, { size: 17, role: 'accent', at, w: 96 });
  card(d, [224, y], noun, { size: 17, at: at + 0.3, w: 96 });
  arrow(d, [150, y], [174, y], { at: at + 0.5 });
}

const describing: Lesson = {
  id: 'c3-english-ch5-describing',
  section: 'grammar',
  title: bi('Words that tell more', 'और बताने वाले शब्द'),
  steps: [
    step('idea', bi('Naming words: boy, doll, frock, cap. A describing word tells more: happy says how the boy feels; pretty says how the doll looks.', 'नाम वाले शब्द: boy, doll, frock, cap। विशेषण और बताता है: happy बताता है लड़का कैसा महसूस करता है; pretty बताता है गुड़िया कैसी दिखती है।'), d => {
      DESCRIBED.forEach(([a, n], i) => describe(d, 40 + i * 54, a, n, i * 0.8));
    }, ['happy', 'boy']),
    step(
      'help-box',
      bi(`Use the help box: ${HELP_PAIRS.map(([a, n]) => `${a} ${n}`).join(', ')}.`, `सहायता बॉक्स से: ${HELP_PAIRS.map(([a, n]) => `${a} ${n}`).join(', ')}।`),
      d => {
        HELP_PAIRS.forEach(([a, n], i) => describe(d, 34 + i * 44, a, n, i * 0.6));
      },
      ['clean', 'cotton', 'cold', 'white'],
      q(bi('Which word tells more about kurta?', 'kurta के बारे में कौन-सा शब्द और बताता है?'), [w('cotton'), w('water'), w('tree')], 0, bi('A kurta can be made of cotton.', 'कुर्ता सूती (cotton) हो सकता है।')),
    ),
  ],
};

/** The plural the book teaches: add es after s, x, ch, sh or o; otherwise add s. */
export function plural(word: string): string {
  return /(s|x|ch|sh|o)$/.test(word) ? `${word}es` : `${word}s`;
}
export const ADD_S = ['cat', 'cup', 'doll', 'shop', 'train'] as const;
export const ADD_ES = ['box', 'class', 'bus', 'pouch', 'brush', 'mango'] as const;

function pluralRows(d: Draw, list: readonly string[], at: number): void {
  list.forEach((word, i) => {
    const y = 30 + i * (list.length > 5 ? 34 : 40);
    d.text([110, y + 6], word, { size: 17, at: at + i * 0.4 });
    arrow(d, [150, y], [180, y], { at: at + i * 0.4 + 0.1 });
    const p = plural(word);
    d.text([250, y + 6], word, { size: 17, anchor: 'end', at: at + i * 0.4 + 0.2 });
    d.text([250, y + 6], p.slice(word.length), { size: 17, anchor: 'start', role: 'accent', at: at + i * 0.4 + 0.3 });
  });
}

const plurals: Lesson = {
  id: 'c3-english-ch5-plurals',
  section: 'grammar',
  title: bi('One and many: s and es', 'एक और अनेक: s और es'),
  steps: [
    step('one-many', bi('For more than one, put s at the end: toy becomes toys, and boy becomes boys.', 'एक से ज़्यादा के लिए अंत में s लगाओ: toy से toys, boy से boys।'), d => {
      draw(d, 'doll', { at: [70, 100], size: 30, start: 0 });
      d.text([70, 170], '1 toy', { size: 17, at: 0.3 });
      [190, 230, 270].forEach((x, i) => draw(d, i === 1 ? 'top' : 'doll', { at: [x, 100], size: 26, start: 0.8 + i * 0.2 }));
      d.text([230, 170], `3 ${plural('toy')}`, { size: 17, role: 'accent', at: 1.6 });
    }, ['toy', 'boy']),
    step('add-s', bi(`Add s: ${ADD_S.map(plural).join(', ')}.`, `s जोड़ो: ${ADD_S.map(plural).join(', ')}।`), d => pluralRows(d, ADD_S, 0), ['cat', 'cup', 'shop']),
    step(
      'add-es',
      bi(`Words that end in s, x, ch, sh or o often take es: ${ADD_ES.map(plural).join(', ')}.`, `s, x, ch, sh या o पर ख़त्म होने वाले शब्दों में अक्सर es लगता है: ${ADD_ES.map(plural).join(', ')}।`),
      d => pluralRows(d, ADD_ES, 0),
      ['box', 'class', 'bus', 'mango'],
      q(bi('What is the plural of bus?', 'bus का बहुवचन क्या है?'), [w(plural('bus')), w('buss'), w('bus')], 0, bi('bus ends in s, so we add es.', 'bus, s पर ख़त्म होता है, इसलिए es लगाते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The listening poem "My Top", shown: a top with four colours that goes round and round.

export const TOP_COLOURS = ['red', 'green', 'yellow', 'brown'] as const;
export const NOT_IN_POEM = ['pink', 'blue', 'white', 'purple'] as const;

const myTop: Lesson = {
  id: 'c3-english-ch5-my-top',
  section: 'rhyme',
  title: bi('Poem: My Top', 'कविता: मेरा लट्टू'),
  steps: [
    step('colours', bi(`A child has a top with four colours: ${TOP_COLOURS.join(', ')}. It goes round and round.`, `एक बच्चे के लट्टू में चार रंग हैं: ${TOP_COLOURS.join(', ')}। वह गोल-गोल घूमता है।`), d => {
      // A big top in four bands, each band named (the ink cannot show the colour itself).
      const half = (y: number) => (60 * (200 - y)) / 120;
      d.poly([[50, 80], [170, 80], [110, 200]], { stroke: 3, fill: 'tint', at: 0 });
      d.rect([102, 62], [118, 80], { stroke: 3, at: 0 });
      [110, 140, 170].forEach(y => d.line([110 - half(y), y], [110 + half(y), y], { stroke: 2, at: 0.3 }));
      TOP_COLOURS.forEach((c, i) => {
        const y = [95, 125, 155, 180][i] ?? 100;
        d.line([110 + half(y) - 14, y], [222, y], { role: 'grid', stroke: 1.5, at: 0.8 + i * 0.4 });
        d.text([230, y + 6], c, { size: 17, anchor: 'start', at: 0.8 + i * 0.4 });
      });
      const ring: Pt[] = Array.from({ length: 19 }, (_, i) => [110 + 70 * Math.cos(Math.PI * (0.1 + (i / 18) * 1.5)), 204 + 12 * Math.sin(Math.PI * (0.1 + (i / 18) * 1.5))]);
      d.path(ring, { role: 'accent', stroke: 2.5, at: 2.6 });
      arrow(d, ring[ring.length - 2] ?? [110, 192], ring[ring.length - 1] ?? [110, 192], { at: 3 });
      d.text([110, 234], 'round and round', { size: 14, role: 'accent', at: 2.6 });
    }, ['round', 'spinning top', 'red', 'green', 'yellow', 'brown']),
    step(
      'jump',
      bi('The child plays with the top every day. While it spins, the child jumps around too.', 'बच्चा रोज़ लट्टू से खेलता है। जब वह घूमता है, बच्चा भी आसपास कूदता है।'),
      d => {
        ground(d);
        draw(d, 'top', { at: [200, 178], size: 18, start: 0 });
        d.path([[172, 168], [166, 178], [172, 188]], { role: 'accent', stroke: 2, at: 0.3 });
        d.path([[228, 168], [234, 178], [228, 188]], { role: 'accent', stroke: 2, at: 0.3 });
        person(d, { at: [90, 196], pose: 'jump', look: 'boy', height: 100, start: 0.6, move: { at: 1, dur: 0.6, translate: [0, -20] } });
      },
      ['jump', 'play'],
      q(bi('Which colour is NOT in the poem?', 'कौन-सा रंग कविता में नहीं है?'), [w('blue'), w('red'), w('green'), w('brown')], 0, bi(`The top is ${TOP_COLOURS.join(', ')}. Blue is not there.`, `लट्टू ${TOP_COLOURS.join(', ')} है। blue नहीं है।`)),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Writing: how the mother bird made a kite; and a bird drawn from the letter B.

export const KITE_PARTS = ['onion peel', 'palm leaf blades', 'gum from a tree', 'spider web thread'] as const;

function bird(d: Draw, c: Pt, s: number, at: number, baby = false): void {
  d.circle(c, s, { stroke: 3, fill: 'tint', at });
  d.circle([c[0] + s * 0.9, c[1] - s * 0.8], s * 0.55, { stroke: 3, at });
  d.poly([[c[0] + s * 1.4, c[1] - s * 0.9], [c[0] + s * 1.85, c[1] - s * 0.75], [c[0] + s * 1.4, c[1] - s * 0.6]], { role: 'accent', stroke: 2, at: at + 0.1 });
  d.circle([c[0] + s * 1.05, c[1] - s * 0.9], 2, { fill: 'ink', fillOpacity: 1, at: at + 0.1 });
  d.path([[c[0] - s, c[1]], [c[0] - s * 1.6, c[1] - s * 0.3], [c[0] - s * 1.5, c[1] + s * 0.2]], { stroke: 2.5, at });
  if (!baby) {
    d.path([[c[0] - s * 0.4, c[1] - s * 0.2], [c[0] + s * 0.1, c[1] + s * 0.3], [c[0] + s * 0.5, c[1] - s * 0.1]], { stroke: 2, at: at + 0.2 });
  }
}

function kiteShape(d: Draw, c: Pt, s: number, at: number, o: { frame?: boolean; tail?: boolean } = {}): void {
  d.poly([[c[0], c[1] - s], [c[0] + s * 0.7, c[1]], [c[0], c[1] + s], [c[0] - s * 0.7, c[1]]], { stroke: 3, fill: 'tint', at });
  if (o.frame) {
    d.line([c[0], c[1] - s], [c[0], c[1] + s], { role: 'accent', stroke: 2.5, at: at + 0.3 });
    d.line([c[0] - s * 0.7, c[1]], [c[0] + s * 0.7, c[1]], { role: 'accent', stroke: 2.5, at: at + 0.5 });
  }
  if (o.tail) {
    d.path([[c[0], c[1] + s], [c[0] + 8, c[1] + s + 12], [c[0] - 6, c[1] + s + 22], [c[0] + 6, c[1] + s + 32]], { stroke: 2, at: at + 0.6 });
  }
}

const birdKite: Lesson = {
  id: 'c3-english-ch5-bird-kite',
  section: 'writing',
  title: bi('How the mother bird made a kite', 'माँ चिड़िया ने पतंग कैसे बनाई'),
  steps: [
    step('peel', bi('A baby bird wants to fly a kite. The mother bird brings thin peel from onions to make it.', 'एक चिड़िया का बच्चा पतंग उड़ाना चाहता है। माँ चिड़िया उसके लिए प्याज़ के पतले छिलके लाती है।'), d => {
      ground(d);
      bird(d, [70, 160], 20, 0);
      bird(d, [140, 178], 11, 0.3, true);
      thing(d, 'kite', { at: [140, 120], size: 14, start: 0.5, dash: true });
      d.circle([240, 160], 28, { stroke: 3, at: 0.8 });
      d.path([[240, 132], [236, 116], [244, 116], [240, 132]], { stroke: 2, at: 0.9 });
      d.path([[214, 150], [228, 140], [250, 138]], { role: 'accent', stroke: 2, at: 1 });
      d.text([240, 220], 'onion peel', { size: 14, at: 1.2 });
    }, ['baby', 'kite', 'onion']),
    step('frame', bi('Then she takes thin leaf blades from a palm tree for the frame, and sticks them on with gum from a tree.', 'फिर वह ढाँचे के लिए ताड़ के पेड़ की पतली पत्तियाँ लेती है और पेड़ के गोंद से उन्हें चिपकाती है।'), d => {
      kiteShape(d, [160, 110], 70, 0, { frame: true });
      d.text([260, 110], 'palm leaf', { size: 14, role: 'accent', at: 0.6 });
      d.text([160, 214], 'gum from a tree', { size: 14, at: 1 });
    }, ['palm tree', 'leaf']),
    step(
      'fly',
      bi('Next, she ties on a thread from a spider web. Finally, the little bird flies its kite!', 'इसके बाद वह मकड़ी के जाले का धागा बाँधती है। आख़िर में छोटी चिड़िया अपनी पतंग उड़ाती है!'),
      d => {
        ground(d);
        bird(d, [80, 170], 14, 0, true);
        d.path([[100, 160], [180, 120], [240, 80]], { stroke: 1.5, at: 0.4 });
        kiteShape(d, [252, 56], 26, 0.6, { frame: true, tail: true });
        d.text([150, 100], 'spider web thread', { size: 13, role: 'accent', at: 0.8 });
      },
      ['spider', 'thread', 'kite'],
      q(bi('What did the mother bird use for the kite paper?', 'माँ चिड़िया ने पतंग के काग़ज़ के लिए क्या लिया?'), [w('onion peel'), w('a newspaper'), w('a leaf of grass')], 0, bi('She brought thin peel from onions.', 'वह प्याज़ के पतले छिलके लाई।')),
    ),
  ],
};

/** The capital B the bird is drawn on: a straight back and two bumps. */
const B = { x: 120, top: 40, mid: 112, bottom: 190 };
function letterB(d: Draw, at: number, role: 'ink' | 'grid' = 'ink'): void {
  const { x, top, mid, bottom } = B;
  const bump = (y0: number, y1: number, r: number): Pt[] =>
    Array.from({ length: 13 }, (_, i) => {
      const a = -Math.PI / 2 + (i / 12) * Math.PI;
      return [x + 30 + r * Math.cos(a), (y0 + y1) / 2 + ((y1 - y0) / 2) * Math.sin(a)] as Pt;
    });
  d.line([x, top], [x, bottom], { role, stroke: 4, at });
  d.path([[x, top], ...bump(top, mid, 40), [x, mid]], { role, stroke: 4, at: at + 0.3 });
  d.path([[x, mid], ...bump(mid, bottom, 52), [x, bottom]], { role, stroke: 4, at: at + 0.6 });
}

const bBird: Lesson = {
  id: 'c3-english-ch5-b-bird',
  section: 'writing',
  title: bi('Draw a bird from the letter B', 'B अक्षर से चिड़िया बनाओ'),
  steps: [
    step('b', bi('Write a big capital B.', 'एक बड़ा capital B लिखो।'), d => letterB(d, 0), ['letter']),
    step('beak-eye', bi('Draw a sleeping v (>) on the top bump for the beak. Draw a circle with a dot in the upper loop for the eye.', 'चोंच के लिए ऊपर के उभार पर लेटा v (>) बनाओ। आँख के लिए ऊपर के घेरे में बिंदु वाला गोला बनाओ।'), d => {
      letterB(d, 0, 'grid');
      d.path([[188, 64], [214, 76], [188, 88]], { role: 'accent', stroke: 3, at: 0.4 });
      d.circle([160, 72], 9, { stroke: 3, at: 1 });
      d.circle([160, 72], 2.5, { fill: 'ink', fillOpacity: 1, at: 1.2 });
    }, ['eye']),
    step('wing-tail', bi('Draw a w in the lower loop for the wing. Add a tail at the back.', 'नीचे के घेरे में पंख के लिए w बनाओ। पीछे पूँछ बनाओ।'), d => {
      letterB(d, 0, 'grid');
      d.path([[188, 64], [214, 76], [188, 88]], { stroke: 3, at: 0 });
      d.circle([160, 72], 9, { stroke: 3, at: 0 });
      d.circle([160, 72], 2.5, { fill: 'ink', fillOpacity: 1, at: 0 });
      d.path([[140, 140], [152, 166], [164, 146], [176, 166], [188, 140]], { role: 'accent', stroke: 3, at: 0.4 });
      d.path([[120, 170], [80, 200], [96, 176], [70, 180], [120, 150]], { role: 'accent', stroke: 3, at: 1.2 });
    }, ['wing']),
    step(
      'feet-branch',
      bi('Finish with two feet and a branch under them. Then colour your bird!', 'आख़िर में दो पैर और उनके नीचे एक डाल बनाओ। फिर चिड़िया में रंग भरो!'),
      d => {
        letterB(d, 0);
        d.path([[188, 64], [214, 76], [188, 88]], { stroke: 3, at: 0 });
        d.circle([160, 72], 9, { stroke: 3, at: 0 });
      d.circle([160, 72], 2.5, { fill: 'ink', fillOpacity: 1, at: 0 });
        d.path([[140, 140], [152, 166], [164, 146], [176, 166], [188, 140]], { stroke: 3, at: 0 });
        d.path([[120, 170], [80, 200], [96, 176], [70, 180], [120, 150]], { stroke: 3, at: 0 });
        d.path([[140, 190], [136, 214]], { role: 'accent', stroke: 3, at: 0.4 });
        d.path([[170, 188], [174, 214]], { role: 'accent', stroke: 3, at: 0.5 });
        d.line([60, 216], [260, 216], { stroke: 5, at: 0.8 });
        d.line([220, 216], [244, 200], { stroke: 3, at: 1 });
        thing(d, 'leaf', { at: [252, 194], size: 10, start: 1.1 });
      },
      ['branch'],
      q(bi('Which letter makes the bird’s body?', 'चिड़िया का शरीर किस अक्षर से बनता है?'), [w('B'), w('O'), w('W')], 0, bi('The two loops of B become the head and the body.', 'B के दो घेरे सिर और शरीर बनते हैं।')),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 3,
  subject: 'english',
  number: 5,
  topicId: 'class3.english.5',
  title: chapterTitle(3, 'english', 5),
  sections: [
    { id: 'story', title: bi('The story: the toy shop', 'कहानी: खिलौनों की दुकान'), ref: '5' },
    { id: 'words', title: bi('Toy names and new words', 'खिलौनों के नाम और नए शब्द'), ref: '5' },
    { id: 'grammar', title: bi('Describing words and plurals', 'विशेषण और बहुवचन'), ref: '5' },
    { id: 'rhyme', title: bi('Poem: My Top', 'कविता: मेरा लट्टू'), ref: '5' },
    { id: 'writing', title: bi('Let us write and draw', 'आओ लिखें और बनाएँ'), ref: '5' },
  ],
  lessons: [toyShop, firstVisitors, train, moreBuyers, toyNames, newWords, describing, plurals, myTop, birdKite, bBird],
};

