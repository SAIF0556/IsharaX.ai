/**
 * Class 5 English (Santoor), chapter 10: Glass Bangles (काँच की चूड़ियाँ). Book: eesa110 (pages 119 to 136).
 * Picture lessons: the bangle makers of Firozabad, Ananya's new designs, new words, words that go together,
 * capital letters and stops, the past perfect, words with the same first letter, making laddus (the listening
 * passage, given to read), crafts of India, making a rangoli and a savings account. Retold in our own words.
 * Self-assessment 2 and "books I read" are self-reports and are left out.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, markedWord, numbers, pic, say, tick, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** How a glass bangle is made (page 120). */
export const MAKING = ['heat the glass', 'shape a ring', 'add colour', 'let it cool'] as const;
/** Let us Learn A (page 124): a word and words that go with it, our own examples. */
export const LINKS: ReadonlyArray<readonly [word: string, linked: readonly string[]]> = [
  ['festival', ['joy', 'sweets', 'family']],
  ['bangle', ['glass', 'round', 'shiny']],
  ['school', ['books', 'teacher', 'friends']],
];
/** Let us Learn C (page 125): our own past perfect sentences, with the first and second action. */
export const PAST_PERFECT: ReadonlyArray<readonly [sentence: string, first: string, second: string]> = [
  ['The train had left when we reached the station.', 'had left', 'reached'],
  ['Ravi had heated the glass before he shaped it.', 'had heated', 'shaped'],
  ['The rain had stopped when we went out.', 'had stopped', 'went out'],
];
/** Let us Listen (page 127): making besan laddus, retold in order. */
export const LADDU = [
  'Roast gram flour till golden.',
  'Add ghee and sugar; stir.',
  'Let the mix cool in a bowl.',
  'Roll it into small balls.',
  'Sprinkle chopped nuts on top.',
] as const;
/** Let us Do A (page 129): crafts and where they come from. */
export const CRAFTS: ReadonlyArray<readonly [craft: string, place: string]> = [
  ['Madhubani painting', 'Bihar'],
  ['Paithani saree', 'Maharashtra'],
  ['Blue pottery', 'Jaipur, Rajasthan'],
  ['Phulkari embroidery', 'Punjab'],
];
/** Let us Explore (page 131): money saved and the interest the bank adds in a year. */
export const SAVINGS = { saved: 50, interest: 5 } as const;

const G = 200;

/** A rangoli: a square of dots, then lines joining them, then petals. */
function rangoli(d: Draw, c: Pt, upTo: 1 | 2, at: number): void {
  const s = 26;
  const pts: Pt[] = [];
  for (let r = -2; r <= 2; r++) for (let k = -2; k <= 2; k++) pts.push([c[0] + k * s, c[1] + r * s]);
  pts.forEach((p, i) => d.circle(p, 3, { stroke: 2, fill: 'ink', fillOpacity: 1, at: at + i * 0.02 }));
  if (upTo < 2) return;
  d.poly([[c[0], c[1] - 2 * s], [c[0] + 2 * s, c[1]], [c[0], c[1] + 2 * s], [c[0] - 2 * s, c[1]]], { role: 'accent', stroke: 3, at: at + 0.6 });
  d.poly([[c[0] - s, c[1] - s], [c[0] + s, c[1] - s], [c[0] + s, c[1] + s], [c[0] - s, c[1] + s]], { role: 'primary', stroke: 3, at: at + 0.9 });
  d.circle(c, s * 0.5, { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 1, at: at + 1.2 });
}

// ---------------------------------------------------------------------------------------------------
// The story.

const firozabad: Lesson = {
  id: 'c5-english-ch10-firozabad',
  section: 'read',
  title: bi('The bangle makers of Firozabad', 'फ़िरोज़ाबाद के चूड़ी बनाने वाले'),
  steps: [
    step(
      'town',
      bi('Firozabad in Uttar Pradesh is famous for glass bangles. Ravi’s family has made them for a very long time.', 'उत्तर प्रदेश का फ़िरोज़ाबाद काँच की चूड़ियों के लिए मशहूर है। रवि का परिवार बहुत समय से चूड़ियाँ बनाता है।'),
      d => {
        ground(d, G);
        [30, 80, 230, 280].forEach((x, i) => d.rect([x - 20, G - 50 - (i % 2) * 15], [x + 20, G], { stroke: 2.5, at: i * 0.1 }));
        front(d, { at: [155, G], height: 100, look: 'adult', start: 0.5 });
        pic(d, 'bangles', [155, 55], 30, 0.8);
        d.text([155, 225], 'Ravi', { size: 14, at: 0.9 });
      },
      ['uttar pradesh', 'bangle', 'glass'],
    ),
    step(
      'making',
      bi('Making a bangle: heat the glass in a furnace, shape it into a ring, add colour and designs, then let it cool.', 'चूड़ी बनाना: भट्ठी में काँच गरम करो, उसे गोल आकार दो, रंग और डिज़ाइन डालो, फिर ठंडा होने दो।'),
      d => {
        pic(d, 'furnace', [45, 90], 30);
        d.circle([125, 90], 22, { role: 'accent', stroke: 4, at: 0.6 });
        pic(d, 'bangles', [200, 90], 22, 1.1);
        thing(d, 'drop', { at: [275, 90], size: 14, start: 1.6 });
        MAKING.forEach((t, i) => d.text([45 + i * 77, 150], t, { size: 12, at: i * 0.5 + 0.1 }));
        numbers(d, [[45, 175], [122, 175], [199, 175], [276, 175]], 0.1, 0.5);
      },
      ['heat', 'fire', 'shape'],
    ),
    step(
      'diwali',
      bi('At Diwali, the festival of lights, many people want new bangles. The workshop works day and night.', 'दीवाली, रोशनी के त्योहार पर बहुत लोग नई चूड़ियाँ चाहते हैं। कारखाना दिन-रात काम करता है।'),
      d => {
        [40, 100, 160, 220, 280].forEach((x, i) => pic(d, 'diya', [x, 50], 14, i * 0.1));
        ground(d, G);
        [70, 130, 190, 250].forEach((x, i) => front(d, { at: [x, G], height: 70, look: i % 2 === 0 ? 'woman' : 'girl', start: 0.6 + i * 0.1 }));
        pic(d, 'bangles', [290, 160], 14, 1.1);
      },
      ['diwali', 'festival', 'lamp'],
      q(bi('Where is the glass heated?', 'काँच कहाँ गरम किया जाता है?'), [w('in a furnace'), w('in a river'), w('in the sun')], 0, bi('A furnace is a very hot oven.', 'भट्ठी बहुत गरम चूल्हा है।')),
    ),
  ],
};

const ananya: Lesson = {
  id: 'c5-english-ch10-ananya',
  section: 'read',
  title: bi('Ananya’s new designs', 'अनन्या के नए डिज़ाइन'),
  steps: [
    step(
      'idea',
      bi('Ravi’s daughter Ananya has finished school. She wants to add modern designs. Ravi worries about the old craft.', 'रवि की बेटी अनन्या ने स्कूल पूरा कर लिया है। वह आधुनिक डिज़ाइन जोड़ना चाहती है। रवि पुरानी कला को लेकर चिंतित है।'),
      d => {
        ground(d, G);
        front(d, { at: [80, G], height: 100, look: 'adult' });
        d.text([80, 70], '?', { size: 26, role: 'accent', at: 0.4 });
        front(d, { at: [220, G], height: 90, look: 'girl', pose: 'wave', start: 0.6 });
        say(d, [240, 45], 'New designs!', [228, 100], { at: 0.9 });
        d.text([220, 225], 'Ananya', { size: 14, at: 1 });
      },
      ['daughter', 'father'],
    ),
    step(
      'collection',
      bi('She mixes old and new: small flowers and neat shapes. Ravi soon likes them. They make a special Diwali set.', 'वह पुराने और नए को मिलाती है: छोटे फूल और सुंदर आकार। रवि को जल्द पसंद आते हैं। वे दीवाली का खास सेट बनाते हैं।'),
      d => {
        d.circle([90, 110], 50, { stroke: 4 });
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          d.circle([90 + 50 * Math.cos(a), 110 + 50 * Math.sin(a)], 6, { role: 'primary', stroke: 2.5, at: 0.3 + i * 0.1 });
        }
        d.text([90, 190], 'flowers', { size: 14, at: 0.9 });
        d.circle([230, 110], 50, { stroke: 4, at: 1 });
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const [x, y] = [230 + 50 * Math.cos(a), 110 + 50 * Math.sin(a)];
          d.poly([[x, y - 7], [x + 7, y], [x, y + 7], [x - 7, y]], { role: 'accent', stroke: 2.5, at: 1.2 + i * 0.1 });
        }
        d.text([230, 190], 'shapes', { size: 14, at: 1.8 });
      },
      ['flower', 'shape', 'colour'],
    ),
    step(
      'success',
      bi('The new bangles sell well. More artisans get work, and so do people who pack and carry the bangles.', 'नई चूड़ियाँ खूब बिकती हैं। ज़्यादा कारीगरों को काम मिलता है, और पैक करने व ढोने वालों को भी।'),
      d => {
        ground(d, G);
        [40, 90, 140].forEach((x, i) => front(d, { at: [x, G], height: 70, look: 'adult', start: i * 0.15 }));
        d.rect([180, 150], [230, 190], { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.6 });
        d.line([180, 150], [230, 190], { role: 'grid', stroke: 1.5, at: 0.7 });
        d.rect([240, 140], [310, 185], { stroke: 3, at: 0.9 });
        [255, 295].forEach(x => d.circle([x, 190], 9, { stroke: 3, at: 1 }));
        tick(d, [160, 60], 1.3);
        d.text([90, 225], 'artisans', { size: 13, at: 0.5 });
        d.text([270, 225], 'packing, transport', { size: 12, at: 1.1 });
      },
      ['work', 'job', 'proud'],
      q(bi('How did the new bangles help the town?', 'नई चूड़ियों से शहर को क्या फ़ायदा हुआ?'), [w('more people got work'), w('the shop closed'), w('prices fell')], 0, bi('Artisans, packers and drivers got work.', 'कारीगरों, पैकरों और ड्राइवरों को काम मिला।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c5-english-ch10-new-words',
  section: 'words',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step(
      'artisans',
      bi('artisans: skilled people who make things by hand. furnace: a very hot oven. clinking: glass gently knocking glass.', 'artisans = हाथ से चीज़ें बनाने वाले कुशल कारीगर। furnace = बहुत गरम भट्ठी। clinking = काँच से काँच का हल्का टकराना।'),
      d => {
        front(d, { at: [60, G], height: 90, look: 'woman' });
        d.text([60, 225], 'artisan', { size: 14, at: 0.2 });
        pic(d, 'furnace', [160, 140], 40, 0.4);
        d.text([160, 225], 'furnace', { size: 14, at: 0.6 });
        pic(d, 'bangles', [260, 130], 26, 0.8);
        [[230, 95], [290, 95], [260, 85]].forEach(([x, y], i) => d.line([x ?? 0, y ?? 0], [(x ?? 0) + (i - 1) * 6, (y ?? 0) - 12], { role: 'accent', stroke: 2, at: 1 + i * 0.1 }));
        d.text([260, 225], 'clinking', { size: 14, at: 1.2 });
      },
      ['fire', 'glass'],
    ),
    step(
      'patterns',
      bi('floral patterns: designs made of flowers. elements: the small parts that make up a whole design.', 'floral patterns = फूलों वाले डिज़ाइन। elements = छोटे हिस्से जिनसे पूरा डिज़ाइन बनता है।'),
      d => {
        [50, 100, 150].forEach((x, i) => pic(d, 'flower', [x, 90], 18, i * 0.2));
        d.text([100, 150], 'floral', { size: 15, at: 0.6 });
        d.circle([250, 70], 12, { stroke: 3, at: 0.8 });
        d.poly([[235, 120], [250, 100], [265, 120]], { stroke: 3, at: 0.9 });
        d.line([230, 135], [270, 135], { stroke: 3, at: 1 });
        d.text([250, 165], 'elements', { size: 15, at: 1.1 });
      },
      ['flower', 'shape'],
      q(bi('Who are artisans?', 'artisans कौन होते हैं?'), [w('skilled hand-workers'), w('shop owners'), w('bank workers')], 0, bi('They make things by hand with skill.', 'वे कुशलता से हाथ से चीज़ें बनाते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn.

const links: Lesson = {
  id: 'c5-english-ch10-links',
  section: 'learn',
  title: bi('Words that go together', 'साथ जाने वाले शब्द'),
  steps: LINKS.slice(0, 2).map(([word, linked], k) =>
    step(
      word,
      bi(`${word}: ${linked.join(', ')}. These words come to mind when we think of ${word}.`, `${word} सोचते ही ये शब्द याद आते हैं: ${linked.join(', ')}।`),
      d => {
        card(d, [160, 120], word, { size: 18, role: 'accent' });
        linked.forEach((t, i) => {
          const a = (i / linked.length) * Math.PI * 2 - Math.PI / 2;
          const p: Pt = [160 + 110 * Math.cos(a), 120 + 80 * Math.sin(a)];
          d.line([160 + 50 * Math.cos(a), 120 + 30 * Math.sin(a)], [p[0] - 20 * Math.cos(a), p[1] - 14 * Math.sin(a)], { role: 'grid', stroke: 2, at: 0.3 + i * 0.3 });
          d.text([p[0], p[1] + 6], t, { size: 17, at: 0.4 + i * 0.3 });
        });
      },
      [['festival', 'sweet', 'family'], ['bangle', 'glass']][k],
      k === 1 ? q(bi('Which word goes best with school?', 'school के साथ कौन-सा शब्द सबसे अच्छा जाता है?'), [w('teacher'), w('furnace'), w('saree')], 0, bi('Teachers work in schools.', 'शिक्षक स्कूल में पढ़ाते हैं।')) : undefined,
    ),
  ),
};

const punctuation: Lesson = {
  id: 'c5-english-ch10-punctuation',
  section: 'learn',
  title: bi('Capital letters and stops', 'बड़े अक्षर और विराम चिह्न'),
  steps: [
    step(
      'capitals',
      bi('A sentence starts with a capital letter. Names of people, places and festivals do too: Ravi, Firozabad, Diwali.', 'वाक्य बड़े अक्षर से शुरू होता है। लोगों, जगहों और त्योहारों के नाम भी: Ravi, Firozabad, Diwali।'),
      d => {
        ['Ravi', 'Firozabad', 'Diwali'].forEach((word, i) => markedWord(d, [160, 50 + i * 50], word, 0, 1, { size: 26, at: i * 0.4 }));
        d.text([160, 210], 'capital first letter', { size: 15, role: 'accent', at: 1.4 });
      },
      ['diwali'],
    ),
    step(
      'marks',
      bi('A telling sentence ends with a full stop (.). An asking sentence ends with a question mark (?). Lists use commas (,).', 'बताने वाला वाक्य पूर्ण विराम (.) पर, पूछने वाला वाक्य प्रश्न चिह्न (?) पर खत्म होता है। सूची में अल्पविराम (,)।'),
      d => {
        d.text([20, 60], 'The bangles are new.', { size: 18, anchor: 'start' });
        d.text([20, 120], 'Did they sell well?', { size: 18, anchor: 'start', at: 0.6 });
        d.text([20, 180], 'red, green, gold', { size: 18, anchor: 'start', at: 1.2 });
        d.text([280, 60], '.', { size: 30, role: 'accent', at: 0.4 });
        d.text([280, 125], '?', { size: 30, role: 'accent', at: 0.8 });
        d.text([280, 185], ',', { size: 30, role: 'accent', at: 1.4 });
      },
      ['question'],
      q(bi('Which is written correctly?', 'कौन-सा सही लिखा है?'), [w('did ravi like it'), w('Did Ravi like it?'), w('Did ravi like it.')], 1, bi('Capital D, capital R, and a question mark.', 'बड़ा D, बड़ा R और प्रश्न चिह्न।')),
    ),
  ],
};

const pastPerfect: Lesson = {
  id: 'c5-english-ch10-past-perfect',
  section: 'learn',
  title: bi('Which happened first? had + verb', 'पहले क्या हुआ? had + क्रिया'),
  steps: [
    step(
      'timeline',
      bi('Ananya had finished school before she joined the workshop. had finished shows the action that happened first.', 'अनन्या ने कारखाने आने से पहले स्कूल पूरा कर लिया था। had finished पहले हुआ काम दिखाता है।'),
      d => {
        d.line([30, 120], [290, 120], { stroke: 3 });
        arrow(d, [270, 120], [295, 120], { at: 0.1 });
        d.circle([90, 120], 8, { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.3 });
        d.text([90, 95], 'first', { size: 15, role: 'accent', at: 0.4 });
        d.text([90, 155], 'had finished', { size: 15, at: 0.5 });
        d.text([90, 175], 'school', { size: 15, at: 0.5 });
        d.circle([230, 120], 8, { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.9 });
        d.text([230, 95], 'then', { size: 15, at: 1 });
        d.text([230, 155], 'joined the', { size: 15, at: 1.1 });
        d.text([230, 175], 'workshop', { size: 15, at: 1.1 });
      },
      ['school', 'work'],
    ),
    step(
      'examples',
      bi('The train had left when we reached the station. First the train left; then we reached. The had part came first.', 'The train had left when we reached the station. पहले ट्रेन गई, फिर हम पहुँचे। had वाला काम पहले हुआ।'),
      d => {
        PAST_PERFECT.forEach(([sentence, first], i) => {
          const y = 45 + i * 60;
          const at = sentence.indexOf(first);
          markedWord(d, [160, y], sentence, at, at + first.length, { size: 14, at: i * 0.5 });
          d.text([160, y + 22], `first: ${first}`, { size: 13, role: 'accent', at: i * 0.5 + 0.2 });
        });
      },
      ['school'],
      q(bi('The rain had stopped when we went out. What happened first?', 'The rain had stopped when we went out. पहले क्या हुआ?'), [w('we went out'), w('the rain stopped'), w('both at once')], 1, bi('had stopped came first.', 'had stopped पहले हुआ।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Speak, read, do and explore.

const sameLetter: Lesson = {
  id: 'c5-english-ch10-same-letter',
  section: 'speak',
  title: bi('Words with the same first letter', 'एक ही पहले अक्षर वाले शब्द'),
  steps: [
    step(
      'lines',
      bi('In these lines, many words start with the same letter: Big bright bangles. Six shiny shells. Tiny turtles take turns.', 'इन पंक्तियों में कई शब्द एक ही अक्षर से शुरू होते हैं: Big bright bangles. Six shiny shells. Tiny turtles take turns.'),
      d => {
        [['Big', 'bright', 'bangles'], ['Six', 'shiny', 'shells'], ['Tiny', 'turtles', 'take', 'turns']].forEach((words, r) => {
          const y = 50 + r * 60;
          let x = 30;
          words.forEach((word, i) => {
            markedWord(d, [x + (word.length * 11) / 2, y], word, 0, 1, { size: 22, at: r * 0.6 + i * 0.1 });
            x += word.length * 11 + 16;
          });
        });
      },
      ['bangle'],
    ),
    step(
      'make',
      bi('Make your own: pick a letter, then find words that start with it. g: green glass glows.', 'अपनी पंक्ति बनाओ: एक अक्षर चुनो और उससे शुरू होने वाले शब्द ढूँढो। g: green glass glows।'),
      d => {
        card(d, [60, 100], 'g', { size: 30, w: 60, h: 60, role: 'accent' });
        arrow(d, [100, 100], [130, 100], { at: 0.4 });
        ['green', 'glass', 'glows'].forEach((word, i) => markedWord(d, [200, 60 + i * 40], word, 0, 1, { size: 22, at: 0.6 + i * 0.3 }));
      },
      ['glass'],
      q(bi('Which line has words with the same first letter?', 'किस पंक्ति में शब्द एक ही अक्षर से शुरू होते हैं?'), [w('Pretty pink pots'), w('A red book'), w('The tall tree')], 0, bi('p, p, p.', 'p, p, p।')),
    ),
  ],
};

const laddu: Lesson = {
  id: 'c5-english-ch10-laddu',
  section: 'listen',
  title: bi('Making besan laddus', 'बेसन के लड्डू बनाना'),
  steps: [
    step(
      'cook',
      bi('A family makes laddus. First, mother roasts gram flour till golden. Then father adds ghee and sugar and stirs.', 'एक परिवार लड्डू बनाता है। पहले माँ बेसन सुनहरा होने तक भूनती है। फिर पिता घी और चीनी डालकर चलाते हैं।'),
      d => {
        d.path([[30, 120], [130, 120], [120, 150], [40, 150], [30, 120]], { stroke: 3 });
        d.line([130, 125], [170, 115], { stroke: 4 });
        d.path(Array.from({ length: 6 }, (_, k): Pt => [45 + k * 14, 128 + (k % 2) * 4]), { role: 'accent', stroke: 2.5, at: 0.3 });
        d.text([80, 180], 'roast', { size: 15, at: 0.4 });
        pic(d, 'bowl', [240, 130], 30, 0.8);
        d.path([[220, 100], [260, 70]], { stroke: 3, at: 1 });
        d.text([240, 180], 'add and stir', { size: 15, at: 1.1 });
        numbers(d, [[80, 70], [240, 40]], 0.2, 0.8);
      },
      ['flour', 'sugar', 'cook'],
    ),
    step(
      'roll',
      bi('The mix cools in a bowl. The children roll it into small balls and sprinkle chopped nuts on top.', 'मिश्रण कटोरे में ठंडा होता है। बच्चे उसे छोटे गोल लड्डू बनाकर ऊपर कटे मेवे डालते हैं।'),
      d => {
        [[90, 120], [130, 120], [110, 90], [170, 120], [150, 90]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 16, { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 1, at: i * 0.2 }));
        [[86, 112], [96, 124], [128, 114], [112, 84], [166, 116], [152, 86]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 2, { stroke: 1.5, fill: 'ink', fillOpacity: 1, at: 1.2 + i * 0.05 }));
        front(d, { at: [260, G], height: 80, look: 'girl', start: 0.6 });
        d.text([130, 180], 'roll and decorate', { size: 15, at: 1.4 });
      },
      ['ball', 'nut', 'sweet'],
      q(bi('What do the children do?', 'बच्चे क्या करते हैं?'), [w('roast the flour'), w('roll balls and add nuts'), w('add ghee')], 1, bi('They shape and decorate the laddus.', 'वे लड्डू बनाते और सजाते हैं।')),
    ),
  ],
};

const crafts: Lesson = {
  id: 'c5-english-ch10-crafts',
  section: 'do',
  title: bi('Crafts of India', 'भारत की कलाएँ'),
  steps: [
    step(
      'places',
      bi('Firozabad makes glass bangles. Madhubani painting comes from Bihar, and Paithani sarees from Maharashtra.', 'फ़िरोज़ाबाद काँच की चूड़ियाँ बनाता है। मधुबनी चित्रकला बिहार से और पैठणी साड़ी महाराष्ट्र से आती है।'),
      d => {
        [['Glass bangles', 'Uttar Pradesh'], ...CRAFTS.slice(0, 2)].forEach(([craft, place], i) => {
          const y = 50 + i * 60;
          d.text([20, y], craft ?? '', { size: 16, anchor: 'start', at: i * 0.4 });
          d.text([300, y], place ?? '', { size: 16, anchor: 'end', role: 'accent', at: i * 0.4 + 0.2 });
          d.line([20, y + 12], [300, y + 12], { role: 'grid', stroke: 1, at: i * 0.4 + 0.1 });
        });
      },
      ['uttar pradesh', 'bihar', 'maharashtra'],
    ),
    step(
      'more',
      bi('Blue pottery is famous in Jaipur, Rajasthan. Phulkari is bright flower embroidery from Punjab.', 'नीली मिट्टी के बर्तन (blue pottery) जयपुर, राजस्थान के प्रसिद्ध हैं। फुलकारी पंजाब की चमकीली फूलों वाली कढ़ाई है।'),
      d => {
        CRAFTS.slice(2).forEach(([craft, place], i) => {
          const y = 50 + i * 60;
          d.text([20, y], craft, { size: 16, anchor: 'start', at: i * 0.4 });
          d.text([300, y], place, { size: 16, anchor: 'end', role: 'accent', at: i * 0.4 + 0.2 });
          d.line([20, y + 12], [300, y + 12], { role: 'grid', stroke: 1, at: i * 0.4 + 0.1 });
        });
        pic(d, 'pot', [100, 195], 20, 1);
        pic(d, 'flower', [220, 195], 20, 1.2);
      },
      ['rajasthan', 'punjab', 'flower'],
      q(bi('Where does Madhubani painting come from?', 'मधुबनी चित्रकला कहाँ से है?'), [w('Bihar'), w('Punjab'), w('Kerala')], 0, bi('Madhubani is in Bihar.', 'मधुबनी बिहार में है।')),
    ),
  ],
};

const rangoliLesson: Lesson = {
  id: 'c5-english-ch10-rangoli',
  section: 'do',
  title: bi('Make a rangoli', 'रंगोली बनाओ'),
  steps: [
    step(
      'dots',
      bi('Step 1: draw a square of dots, five across and five down, evenly spaced.', 'पहला कदम: बिंदुओं का एक चौकोर बनाओ, पाँच आड़े और पाँच खड़े, बराबर दूरी पर।'),
      d => {
        rangoli(d, [160, 115], 1, 0);
        d.text([160, 215], '5 x 5 dots', { size: 15, at: 0.8 });
      },
      ['shape'],
    ),
    step(
      'join',
      bi('Step 2: join the dots with lines to make shapes, add a flower in the middle, then fill in colours.', 'दूसरा कदम: बिंदुओं को रेखाओं से जोड़कर आकार बनाओ, बीच में फूल बनाओ, फिर रंग भरो।'),
      d => {
        rangoli(d, [160, 115], 2, 0);
      },
      ['shape', 'colour', 'diwali'],
      q(bi('What do we draw first for this rangoli?', 'इस रंगोली में पहले क्या बनाते हैं?'), [w('dots'), w('colours'), w('a flower')], 0, bi('Dots first, then lines, then colours.', 'पहले बिंदु, फिर रेखाएँ, फिर रंग।')),
    ),
  ],
};

const bank: Lesson = {
  id: 'c5-english-ch10-bank',
  section: 'explore',
  title: bi('A savings account', 'बचत खाता'),
  steps: [
    step(
      'safe',
      bi('A bank account is a safe place for money, like a gullak (piggy bank). You can put money in or take it out.', 'बैंक खाता पैसे रखने की सुरक्षित जगह है, गुल्लक की तरह। तुम पैसे जमा कर सकते हो या निकाल सकते हो।'),
      d => {
        pic(d, 'gullak', [80, 110], 40);
        d.text([80, 190], 'gullak', { size: 15, at: 0.3 });
        d.text([160, 115], '=', { size: 26, role: 'accent', at: 0.5 });
        d.poly([[200, 80], [250, 50], [300, 80]], { stroke: 3, at: 0.7 });
        d.rect([205, 80], [295, 160], { stroke: 3, at: 0.8 });
        [220, 250, 280].forEach(x => d.line([x, 90], [x, 155], { stroke: 3, at: 0.9 }));
        d.text([250, 190], 'bank', { size: 15, at: 1 });
      },
      ['bank'],
    ),
    step(
      'interest',
      bi(`Save Rs ${SAVINGS.saved} with the bank for one year, and it gives you Rs ${SAVINGS.interest} extra. That extra is interest.`, `बचत खाते में ${SAVINGS.saved} रुपये रखो। एक साल बाद बैंक ${SAVINGS.interest} रुपये जोड़ता है। इस अतिरिक्त पैसे को ब्याज (interest) कहते हैं।`),
      d => {
        card(d, [70, 100], `Rs ${SAVINGS.saved}`, { size: 20, w: 90 });
        arrow(d, [120, 100], [160, 100], { at: 0.4 });
        d.text([140, 85], '1 year', { size: 13, at: 0.5 });
        card(d, [230, 100], `Rs ${SAVINGS.saved + SAVINGS.interest}`, { size: 20, w: 100, role: 'accent', at: 0.8 });
        d.text([230, 160], `+ Rs ${SAVINGS.interest} interest`, { size: 15, role: 'accent', at: 1.1 });
      },
      ['bank', 'interest', 'birthday'],
      q(bi('What is the extra money the bank adds called?', 'बैंक जो अतिरिक्त पैसा जोड़ता है, उसे क्या कहते हैं?'), [w('interest'), w('a gift'), w('a fine')], 0, bi('Interest is a reward for saving.', 'ब्याज बचत का इनाम है।')),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 5,
  subject: 'english',
  number: 10,
  topicId: 'class5.english.10',
  title: chapterTitle(5, 'english', 10),
  sections: [
    { id: 'read', title: bi('Let us Read: Glass Bangles', 'पढ़ें: Glass Bangles'), ref: '10' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '10' },
    { id: 'learn', title: bi('Let us Learn', 'आओ सीखें'), ref: '10' },
    { id: 'speak', title: bi('Same first letters', 'एक जैसे पहले अक्षर'), ref: '10' },
    { id: 'listen', title: bi('Read: making laddus', 'पढ़ें: लड्डू बनाना'), ref: '10' },
    { id: 'do', title: bi('Let us Do', 'आओ करें'), ref: '10' },
    { id: 'explore', title: bi('Let us Explore', 'जानें'), ref: '10' },
  ],
  lessons: [firozabad, ananya, newWords, links, punctuation, pastPerfect, sameLetter, laddu, crafts, rangoliLesson, bank],
};
