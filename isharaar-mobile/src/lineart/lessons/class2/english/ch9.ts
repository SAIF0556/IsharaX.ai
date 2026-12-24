/**
 * Class 2 English (Mridang), chapter 9: My Name (मेरा नाम). Book: bemr109 (pages 61 to 67).
 * Picture lessons: the little fly who forgot his name, whom he asked (the ant, the tree, the cow, the grass, a
 * leaf), how the wind made the leaf fly and the fly remembered, the new words, your own name, the animal sound
 * words, the "give me" story, and words that start with bl and pl. The story is retold, not copied.
 */
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, markedWord, pic, picRow, say, w } from '@/lineart/gen/class2/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Whom the fly asked, in the story's order. Each one sends the fly to the next. */
export const ASKED = ['ant', 'tree', 'cow', 'grass', 'leaf'] as const;

/** Why each one sends the fly on: the ant climbs the tree, the cow sleeps in its shade, eats the grass... */
export const SENDS: Readonly<Record<(typeof ASKED)[number], string>> = {
  ant: 'the tree I climb',
  tree: 'the cow sleeping in my shade',
  cow: 'the grass I eat',
  grass: 'the leaves fallen on me',
  leaf: '',
};

/** Page 64 (Let us listen B), as written sound words: which animal "says" which word. */
export const SOUND_WORDS: ReadonlyArray<readonly [string, string]> = [
  ['crow', 'caw'],
  ['sparrow', 'chirp'],
  ['lion', 'roar'],
  ['cat', 'meow'],
  ['bee', 'buzz'],
  ['duck', 'quack'],
];

/** Page 67: words that start with bl and pl. */
export const BL_WORDS = ['blue', 'black', 'blanket'] as const;
export const PL_WORDS = ['plum', 'plate', 'plant'] as const;

const G = 200;

/** The dark patch of shade on the ground under a tree. */
function shade(d: Draw, x: number, at: number): void {
  const pts = Array.from({ length: 20 }, (_, i) => [x + 75 * Math.cos((i * Math.PI) / 10), G - 2 + 7 * Math.sin((i * Math.PI) / 10)] as const);
  d.poly(pts.map(([a, b]) => [a, b]), { role: 'ink', stroke: 1, fill: 'ink', at });
}

/** The fly, hovering. */
const theFly = (d: Draw, x: number, y: number, at = 0, size = 16) => pic(d, 'fly', [x, y], size, at);

// ---------------------------------------------------------------------------------------------------
// The story (pages 61 and 62).

const forgot: Lesson = {
  id: 'c2-english-ch9-forgot',
  section: 'story',
  title: bi('The fly forgot his name', 'मक्खी अपना नाम भूल गई'),
  steps: [
    step(
      'fly',
      bi('Once there was a little fly. One day he could not remember his name!', 'एक छोटी मक्खी (fly) थी। एक दिन उसे अपना नाम (name) याद नहीं आया!'),
      d => {
        theFly(d, 120, 140, 0, 34);
        [[170, 104, 4], [186, 88, 6]].forEach(([x, y, r], i) => d.circle([x ?? 0, y ?? 0], r ?? 4, { stroke: 2, at: 0.6 + i * 0.2 }));
        say(d, [240, 60], 'my name?', [200, 82], { at: 1, size: 20 });
      },
      ['fly', 'name', 'forget'],
    ),
    step(
      'ant',
      bi('He asked an ant: Do you know my name? The ant said: I don\'t know. Ask the tree I climb.', 'उसने चींटी से नाम पूछा। चींटी बोली: पता नहीं। उस पेड़ से पूछो जिस पर मैं चढ़ती हूँ।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [270, G], size: 55 });
        pic(d, 'ant', [120, G - 12], 12, 0.3);
        theFly(d, 50, 120, 0.2);
        say(d, [70, 60], 'my name?', [52, 106], { at: 0.6 });
        say(d, [140, 140], 'Ask the tree.', [124, 182], { at: 1.4 });
        arrow(d, [160, 190], [232, 190], { at: 2 });
      },
      ['ant', 'tree', 'know'],
      q(bi('Whom did the fly ask first?', 'मक्खी ने सबसे पहले किससे पूछा?'), [w('an ant'), w('a cow'), w('a leaf')], 0, bi('First the ant; the ant sent him to the tree.', 'पहले चींटी से; चींटी ने पेड़ के पास भेजा।')),
    ),
  ],
};

const chain: Lesson = {
  id: 'c2-english-ch9-asking',
  section: 'story',
  title: bi('The tree, the cow, the grass', 'पेड़, गाय, घास'),
  steps: [
    step(
      'tree',
      bi('The tree said: I don\'t know. Ask the cow sleeping in my shade.', 'पेड़ बोला: पता नहीं। उस गाय से पूछो जो मेरी छाया (shade) में सो रही है।'),
      d => {
        ground(d, G);
        shade(d, 110, 0.3);
        thing(d, 'tree', { at: [100, G], size: 80 });
        pic(d, 'cow', [140, G - 22], 22, 0.6);
        d.text([190, G - 40], 'z z', { size: 16, at: 1 });
        theFly(d, 280, 50, 0.2);
        say(d, [250, 110], 'Ask the cow.', [160, 90], { at: 1.2 });
      },
      ['tree', 'cow', 'sleep'],
    ),
    step(
      'cow',
      bi('The cow said: I don\'t know. Ask the grass I eat.', 'गाय बोली: पता नहीं। उस घास (grass) से पूछो जो मैं खाती हूँ।'),
      d => {
        ground(d, G);
        pic(d, 'cow', [120, G - 30], 30);
        pic(d, 'grass', [230, G - 20], 20, 0.4);
        theFly(d, 60, 70, 0.2);
        say(d, [200, 90], 'Ask the grass.', [150, 140], { at: 1 });
      },
      ['cow', 'grass', 'eat'],
    ),
    step(
      'grass',
      bi('The grass said: I don\'t know. Ask the leaves fallen on me.', 'घास बोली: पता नहीं। उन पत्तों (leaves) से पूछो जो मुझ पर गिरे हैं।'),
      d => {
        ground(d, G);
        pic(d, 'grass', [160, G - 30], 30);
        thing(d, 'leaf', { at: [118, G - 6], size: 10, start: 0.4 });
        thing(d, 'leaf', { at: [204, G - 6], size: 10, start: 0.6 });
        theFly(d, 70, 80, 0.2);
        say(d, [210, 80], 'Ask the leaves.', [170, 140], { at: 1 });
      },
      ['grass', 'leaf'],
      q(bi('What does the cow eat?', 'गाय क्या खाती है?'), [w('grass'), w('leaves'), w('ants')], 0, bi('The cow said: ask the grass I eat.', 'गाय बोली: उस घास से पूछो जो मैं खाती हूँ।')),
    ),
  ],
};

const remembered: Lesson = {
  id: 'c2-english-ch9-remembered',
  section: 'story',
  title: bi('The wind blew', 'हवा चली'),
  steps: [
    step(
      'wind',
      bi('The fly asked a leaf. The leaf was about to answer when the wind blew.', 'मक्खी ने एक पत्ते से पूछा। पत्ता जवाब देने ही वाला था कि हवा (wind) चली।'),
      d => {
        ground(d, G);
        pic(d, 'grass', [200, G - 20], 20);
        thing(d, 'leaf', { at: [236, G - 7], size: 12 });
        theFly(d, 270, 110, 0.2);
        [70, 100, 130].forEach((y, i) => d.path([[20, y], [60, y - 8], [100, y], [140, y - 8]], { role: 'grid', stroke: 3, at: 0.8 + i * 0.2 }));
        card(d, [80, 40], 'wind', { at: 1.2, size: 18 });
      },
      ['wind', 'leaf'],
    ),
    step(
      'leaf-flies',
      bi('The leaf began to fly!', 'पत्ता उड़ने (fly) लगा!'),
      d => {
        ground(d, G);
        pic(d, 'grass', [200, G - 20], 20);
        [70, 100, 130].forEach(y => d.path([[20, y], [60, y - 8], [100, y], [140, y - 8]], { role: 'grid', stroke: 3 }));
        thing(d, 'leaf', { at: [236, G - 7], size: 12, start: 0, move: { at: 0.6, dur: 2, translate: [-60, -140], rotate: { c: [236, G - 7], deg: 200 } } });
        theFly(d, 270, 110);
      },
      ['leaf', 'fly'],
    ),
    step(
      'name',
      bi('Seeing this, the fly remembered: My name is Fly!', 'यह देखकर मक्खी को याद आ गया: मेरा नाम Fly है!'),
      d => {
        theFly(d, 100, 150, 0, 30);
        thing(d, 'leaf', { at: [60, 60], size: 12 });
        say(d, [200, 70], 'My name is Fly!', [130, 130], { at: 0.6, size: 20 });
        card(d, [210, 180], 'fly', { at: 1.4, size: 22 });
      },
      ['fly', 'remember', 'happy'],
      q(bi('How did the fly remember his name?', 'मक्खी को अपना नाम कैसे याद आया?'), [bi('He saw the leaf fly.', 'उसने पत्ते को उड़ते देखा।'), bi('The cow told him.', 'गाय ने बताया।'), bi('The ant told him.', 'चींटी ने बताया।')], 0, bi('The leaf could fly, and his name is Fly.', 'पत्ता उड़ा (fly), और उसका नाम Fly है।')),
    ),
  ],
};

const whoAsked: Lesson = {
  id: 'c2-english-ch9-chain',
  section: 'story',
  title: bi('Who sent the fly where?', 'किसने मक्खी को कहाँ भेजा?'),
  steps: [
    step(
      'row',
      bi('ant, then tree, then cow, then grass, then leaf.', 'चींटी, फिर पेड़, फिर गाय, फिर घास, फिर पत्ता।'),
      d => {
        const xs = picRow(d, ASKED, { size: 20, step: 62, y: 100, every: 0.4 });
        xs.slice(0, -1).forEach((x, i) => arrow(d, [x + 20, 70], [(xs[i + 1] ?? 0) - 20, 70], { at: 0.3 + i * 0.4 }));
      },
      ['ant', 'tree', 'cow', 'grass', 'leaf'],
    ),
    step(
      'why',
      bi('Each one sends the fly on: the ant climbs the tree, the cow eats the grass.', 'हर कोई मक्खी को आगे भेजता है: चींटी पेड़ पर चढ़ती है, गाय घास खाती है।'),
      d => {
        pic(d, 'ant', [60, 48], 12);
        d.text([190, 58], 'climbs the tree', { size: 18, at: 0.3 });
        pic(d, 'cow', [60, 112], 18, 0.6);
        d.text([190, 126], 'eats the grass', { size: 18, at: 0.9 });
        pic(d, 'tree', [60, 185], 20, 1.2);
        d.text([190, 200], 'gives shade to the cow', { size: 16, at: 1.5 });
      },
      ['climb', 'eat'],
      q(bi('Who came just after the cow?', 'गाय के ठीक बाद कौन आया?'), [w('the grass'), w('the ant'), w('the tree')], 0, bi('ant, tree, cow, grass, leaf.', 'चींटी, पेड़, गाय, घास, पत्ता।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c2-english-ch9-new-words',
  section: 'words',
  title: bi('New words: little, shade, wind', 'नए शब्द: little, shade, wind'),
  steps: [
    step(
      'little',
      bi('little: very small. The fly is little; the cow is big.', 'little: बहुत छोटा। मक्खी छोटी है; गाय बड़ी है।'),
      d => {
        ground(d, G);
        pic(d, 'fly', [80, G - 30], 10);
        d.text([80, G + 26], 'little', { size: 18, at: 0.4 });
        pic(d, 'cow', [220, G - 50], 50, 0.6);
        d.text([220, G + 26], 'big', { size: 18, at: 1 });
      },
      ['big'],
    ),
    step(
      'shade',
      bi('shade: the cool dark place under a tree, where the sun does not reach.', 'shade: छाया, पेड़ के नीचे की ठंडी जगह जहाँ धूप नहीं पहुँचती।'),
      d => {
        ground(d, G);
        thing(d, 'sun', { at: [40, 40], size: 18 });
        shade(d, 200, 0.6);
        thing(d, 'tree', { at: [190, G], size: 80 });
        card(d, [70, 150], 'shade', { at: 1, size: 18 });
        arrow(d, [100, 160], [140, G - 4], { at: 1.2 });
      },
      ['tree', 'sun'],
    ),
    step(
      'remember',
      bi('remember: to bring back to the mind. forget is the opposite.', 'remember: याद आना। forget (भूलना) इसका उल्टा है।'),
      d => {
        card(d, [90, 80], 'forget', { size: 20 });
        d.text([90, 130], '?', { size: 40, role: 'accent', at: 0.3 });
        card(d, [230, 80], 'remember', { size: 20, at: 0.8 });
        pic(d, 'fly', [230, 140], 16, 1.1);
      },
      ['remember', 'forget'],
      q(bi('Which word means "very small"?', 'किस शब्द का मतलब "बहुत छोटा" है?'), [w('little'), w('shade'), w('wind')], 0, bi('A little fly: a very small fly.', 'little fly: बहुत छोटी मक्खी।')),
    ),
  ],
};

const yourName: Lesson = {
  id: 'c2-english-ch9-your-name',
  section: 'words',
  title: bi('Your name', 'तुम्हारा नाम'),
  steps: [
    step(
      'ask',
      bi('If you forget your name, ask a grown-up you know: mother, father, teacher.', 'अगर तुम अपना नाम भूल जाओ, तो किसी जान-पहचान वाले बड़े से पूछो: माँ, पिता, शिक्षक।'),
      d => {
        ground(d, G);
        front(d, { at: [70, G], look: 'boy', height: 90 });
        front(d, { at: [170, G], look: 'woman', height: 130, start: 0.4 });
        front(d, { at: [260, G], look: 'adult', height: 135, start: 0.6 });
        say(d, [90, 40], 'my name?', [72, 96], { at: 0.9 });
      },
      ['mother', 'teacher', 'name'],
    ),
    step(
      'card',
      bi('Show your name: write it, fingerspell it, or use your name sign.', 'अपना नाम बताओ: लिखकर, उँगलियों से वर्तनी (fingerspell) करके, या अपने नाम के संकेत (name sign) से।'),
      d => {
        card(d, [160, 60], 'My name is ______.', { size: 20, w: 240 });
        pic(d, 'hand', [100, 160], 30, 0.6);
        pic(d, 'pen', [220, 160], 26, 0.9);
      },
      ['name', 'hand'],
      q(bi('Finish: My name ___ Fly.', 'पूरा करो: My name ___ Fly.'), [w('is'), w('am'), w('are')], 0, bi('My name is Fly. My name is ___.', 'My name is ... (मेरा नाम ... है)।')),
    ),
  ],
};

const sounds: Lesson = {
  id: 'c2-english-ch9-sound-words',
  section: 'words',
  title: bi('Sound words', 'आवाज़ के शब्द'),
  steps: [
    step(
      'birds',
      bi('English has words for animal sounds. A crow: caw. A sparrow: chirp. A duck: quack.', 'अंग्रेज़ी में जानवरों की आवाज़ के शब्द होते हैं। कौआ: caw। गौरैया: chirp। बत्तख: quack।'),
      d => picRow(d, ['crow', 'sparrow', 'duck'], { labels: ['caw', 'chirp', 'quack'], size: 28, y: 90 }),
      ['sparrow', 'duck', 'birds'],
    ),
    step(
      'animals',
      bi('A lion: roar. A cat: meow. A bee: buzz.', 'शेर: roar। बिल्ली: meow। मधुमक्खी: buzz।'),
      d => picRow(d, ['lion', 'cat', 'bee'], { labels: ['roar', 'meow', 'buzz'], size: 28, y: 90 }),
      ['lion', 'cat'],
      q(bi('Which animal goes "quack"?', 'कौन-सा जानवर "quack" करता है?'), [w('a duck'), w('a lion'), w('a bee')], 0, bi('A duck says quack.', 'बत्तख quack करती है।')),
    ),
  ],
};

const giveMe: Lesson = {
  id: 'c2-english-ch9-give-me',
  section: 'words',
  title: bi('Give me some milk', 'मुझे थोड़ा दूध दो'),
  steps: [
    step(
      'ask',
      bi('A cat said to a cow: Please give me some milk.', 'एक बिल्ली ने गाय से कहा: कृपया मुझे थोड़ा दूध (milk) दो।'),
      d => {
        ground(d, G);
        animal(d, 'cat', { at: [80, G], scale: 0.8, facing: 'right' });
        pic(d, 'cow', [220, G - 40], 40, 0.2, { facing: 'left' });
        say(d, [110, 70], 'Please give me milk.', [86, 160], { at: 0.6 });
      },
      ['cat', 'cow', 'milk', 'give'],
    ),
    step(
      'what',
      bi('The cow asked: What will you give me? Grass? Water? The cat had none.', 'गाय ने पूछा: तुम मुझे क्या दोगी? घास? पानी? बिल्ली के पास कुछ नहीं था।'),
      d => {
        ground(d, G);
        animal(d, 'cat', { at: [80, G], scale: 0.8, facing: 'right' });
        pic(d, 'cow', [220, G - 40], 40, 0, { facing: 'left' });
        say(d, [200, 60], 'What will you give me?', [230, 120], { at: 0.3 });
        pic(d, 'grass', [120, 110], 14, 0.9);
        pic(d, 'water', [170, 110], 14, 1.1);
      },
      ['grass', 'water'],
    ),
    step(
      'thanks',
      bi('The cat said: I will say Thank you! So the cow gave her milk.', 'बिल्ली बोली: मैं धन्यवाद (Thank you) कहूँगी! तो गाय ने उसे दूध दिया।'),
      d => {
        ground(d, G);
        animal(d, 'cat', { at: [80, G], scale: 0.8, facing: 'right' });
        pic(d, 'cow', [220, G - 40], 40, 0, { facing: 'left' });
        say(d, [100, 70], 'Thank you!', [86, 160], { at: 0.3 });
        pic(d, 'milk', [140, G - 16], 16, 1);
      },
      ['thank you', 'milk'],
      q(bi('What did the cat give the cow?', 'बिल्ली ने गाय को क्या दिया?'), [bi('a thank you', 'धन्यवाद (thank you)'), w('some grass'), w('some water')], 0, bi('She had no grass or water, so she said thank you.', 'घास-पानी नहीं था, तो उसने धन्यवाद कहा।')),
    ),
  ],
};

const blPl: Lesson = {
  id: 'c2-english-ch9-bl-pl',
  section: 'words',
  title: bi('Words with bl and pl', 'bl और pl वाले शब्द'),
  steps: [
    step(
      'bl',
      bi('blue, black, blanket: they start with bl.', 'blue, black, blanket: इनके शुरू में bl है।'),
      d => {
        BL_WORDS.forEach((word, i) => markedWord(d, [60 + i * 100, 50], word, 0, 2, { size: 22, at: i * 0.3 }));
        pic(d, 'blanket', [160, 150], 50, 1);
      },
      ['blue', 'black', 'blanket'],
    ),
    step('pl', bi('plum, plate, plant: they start with pl.', 'plum, plate, plant: इनके शुरू में pl है।'), d => picRow(d, PL_WORDS, { part: [0, 2], size: 30 }), ['plum', 'plate', 'plant']),
    step(
      'sentence',
      bi('Make a sentence: I eat a plum from a plate.', 'वाक्य बनाओ: I eat a plum from a plate. (मैं प्लेट से आलूबुखारा खाता हूँ।)'),
      d => {
        pic(d, 'plate', [160, 120], 70);
        pic(d, 'plum', [160, 120], 22, 0.6);
        d.text([160, 210], 'I eat a plum from a plate.', { size: 18, at: 1 });
      },
      ['plum', 'plate', 'eat'],
      q(bi('Which word starts with pl?', 'किस शब्द के शुरू में pl है?'), [w('plant'), w('blue'), w('black')], 0, bi('p-l-a-n-t starts with pl.', 'p-l-a-n-t के शुरू में pl है।')),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 2,
  subject: 'english',
  number: 9,
  topicId: 'class2.english.9',
  title: chapterTitle(2, 'english', 9),
  sections: [
    { id: 'story', title: bi('The story: My Name', 'कहानी: मेरा नाम'), ref: '9' },
    { id: 'words', title: bi('Words and sentences', 'शब्द और वाक्य'), ref: '9' },
  ],
  lessons: [forgot, chain, remembered, whoAsked, newWords, yourName, sounds, giveMe, blPl],
};
