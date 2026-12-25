/**
 * Picture lessons for Class 2 Hindi, chapter 13: The Pond (तालाब). Book: Sarangi, bhsr113.pdf.
 * The file opens unit 3, हरी-भरी धरती (the green earth), with a forest poster in which one child wears a hearing aid
 * and one wears glasses. Then the story by शशि सबलोक, retold in our own words: the pond called छोटा तालाब and its
 * many creatures, the tree on its bank with spider webs and birds, and the sarus cranes that come in winter and will
 * soon leave. Then the "did you know" page (the spotted dove and the kingfisher), the letter क्ष, and the closing
 * poster फूलों की दुनिया (a world of flowers). Hindi words being taught stay in Hindi in both fields; the English
 * explains. Lesson ids start with `c2-hindi-ch13-`. Test: __tests__/lineart/class2/hindi/chapter13.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { crab, crow, dove, kingfisher, parrot, sarus, sarusFlying, snake, turtle, web } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { akshars, b, blocks, card, hi, lab, letterTile, nth, partsWithLetter, tick, waves, xs } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { bee } from '@/lineart/gen/hindi/ch13-art';
import { earthworm } from '@/lineart/gen/science/ch11-treasures';
import { mosquito } from '@/lineart/gen/science/ch10-life';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The pond's name and the creatures the story lists in and near its water (page 54). */
export const POND = { name: 'छोटा तालाब', turtles: 2 } as const;
export const WATER_LIFE = ['केंचुए', 'साँप', 'केकड़े', 'मेंढक', 'कछुए'] as const;
/** The birds on the tree at the bank (page 54). */
export const BIRDS = ['कौए', 'मैना', 'तोते', 'किंगफ़िशर', 'फ़ाख्ता'] as const;
/** The season and the visitors (page 55). */
export const SEASON = { now: 'सर्दियाँ', visitors: 'सारस' } as const;
/** Words with the letter क्ष (page 57). */
export const KSHA = 'क्ष';
export const KSHA_WORDS = ['पक्षी', 'अक्षर', 'कक्षा', 'शिक्षा'] as const;

const G = 196;

/** A pond seen from the side: a wide oval of water with ripples. */
function pond(d: Draw, c: Pt = [160, 170], rx = 120, ry = 30) {
  d.poly(arc(c, rx, 0, 360, 28, ry), { role: 'primary', stroke: 3 });
  waves(d, c[1] - 4, c[0] - rx * 0.6, c[0] + rx * 0.6, 3, { role: 'primary', stroke: 2 });
}

/** A big head seen from the front, with ears; `aid` adds a hearing aid behind the right ear, `glasses` adds glasses. */
function head(d: Draw, at: Pt, o: { aid?: boolean; glasses?: boolean } = {}) {
  const [x, y] = at;
  d.circle(at, 40, { stroke: 3 });
  d.path(arc([x - 40, y], 9, 90, 270, 8), { stroke: 3 });
  d.path(arc([x + 40, y], 9, -90, 90, 8), { stroke: 3 });
  d.path([[x - 14, y + 18], [x, y + 24], [x + 14, y + 18]], { stroke: 2.5 });
  if (o.glasses) {
    d.circle([x - 15, y - 6], 11, { role: 'accent', stroke: 3 });
    d.circle([x + 15, y - 6], 11, { role: 'accent', stroke: 3 });
    d.line([x - 4, y - 6], [x + 4, y - 6], { role: 'accent', stroke: 3 });
  } else {
    d.circle([x - 14, y - 6], 3, { fill: 'ink' });
    d.circle([x + 14, y - 6], 3, { fill: 'ink' });
  }
  if (o.aid) {
    // The aid: a curved body behind the ear and a short tube into it.
    d.poly([[x + 50, y - 16], [x + 58, y - 10], [x + 58, y + 12], [x + 50, y + 16], [x + 46, y + 4]], { role: 'accent', stroke: 3, fill: 'tint' });
    d.path([[x + 50, y - 16], [x + 44, y - 20], [x + 40, y - 4]], { role: 'accent', stroke: 2.5 });
  }
}

const greenEarth: Lesson = {
  id: 'c2-hindi-ch13-green-earth',
  section: 'poster',
  title: b('हरी-भरी धरती: the green earth', 'हरी-भरी धरती'),
  steps: [
    step(
      'forest',
      b('This unit is called हरी-भरी धरती. Children play among trees and birds.', 'इस इकाई का नाम है हरी-भरी धरती। बच्चे पेड़ों और पक्षियों के बीच खेलते हैं।'),
      d => {
        [50, 140, 270].forEach((x, i) => thing(d, 'tree', { at: [x, G], size: 44 + i * 4 }));
        d.after(0.4);
        person(d, { at: [104, G], pose: 'push', look: 'girl', height: 96, facing: 'left' });
        person(d, { at: [210, G], pose: 'wave', look: 'boy', height: 96 });
        animal(d, 'bird', { at: [150, 50], scale: 0.6 });
        animal(d, 'butterfly', { at: [230, 70], scale: 0.5 });
        ground(d);
      },
      ['earth', 'green', 'forest', 'tree'],
    ),
    step(
      'aids',
      b('One child wears a hearing aid (श्रवण-यंत्र). Another wears glasses (चश्मा).', 'एक बच्चे ने श्रवण-यंत्र पहना है। दूसरे ने चश्मा पहना है।'),
      d => {
        head(d, [90, 100], { aid: true });
        lab(d, [90, 180], hi('श्रवण-यंत्र'), { size: 17 });
        d.after(0.6);
        head(d, [230, 100], { glasses: true });
        lab(d, [230, 180], hi('चश्मा'), { size: 17 });
      },
      ['hearing aid', 'spectacles', 'deaf'],
      {
        question: b('What helps a child hear better?', 'बेहतर सुनने में क्या मदद करता है?'),
        options: [hi('श्रवण-यंत्र'), hi('चश्मा'), hi('छाता')],
        answer: 0,
        why: b('A hearing aid helps hearing; glasses help seeing.', 'श्रवण-यंत्र सुनने में, चश्मा देखने में मदद करता है।'),
      },
    ),
    step(
      'keep-green',
      b('To keep the earth green, we plant trees and look after them.', 'धरती को हरा-भरा रखने के लिए हम पेड़ लगाते हैं और उनकी देखभाल करते हैं।'),
      d => {
        person(d, { at: [110, G], pose: 'hold', look: 'boy', height: 100 });
        thing(d, 'bucket', { at: [150, 150], size: 14 });
        d.after(0.5);
        thing(d, 'plant', { at: [190, G], size: 34 });
        tick(d, [250, 80], 16);
        ground(d);
      },
      ['tree', 'green'],
    ),
  ],
};

const pondLife: Lesson = {
  id: 'c2-hindi-ch13-pond-life',
  section: 'story',
  title: b('The small pond', 'छोटा तालाब'),
  steps: [
    step(
      'name',
      b(`This pond’s name is ${POND.name} (the small pond). Many creatures live here.`, `इस तालाब का नाम है ${POND.name}। यहाँ बहुत-से जीव रहते हैं।`),
      d => {
        pond(d);
        d.after(0.5);
        d.line([60, 136], [60, 90], { stroke: 3 });
        card(d, [60, 74], 100, 32, hi(POND.name), { size: 15, mark: true });
        animal(d, 'fish', { at: [180, 176], scale: 0.4 });
        animal(d, 'frog', { at: [240, 150], scale: 0.5 });
      },
      ['pond', 'small', 'life'],
    ),
    step(
      'creatures',
      b(`In and by the water: earthworms, snakes, crabs, frogs and ${POND.turtles} turtles with babies.`, `पानी में और किनारे पर: केंचुए, साँप, केकड़े, मेंढक, और बच्चों के साथ ${POND.turtles} कछुए।`),
      d => {
        pond(d, [160, 190], 130, 24);
        glyph(d, earthworm, { at: [40, 120], size: 22 });
        glyph(d, snake, { at: [100, 110], size: 34 });
        glyph(d, crab, { at: [170, 120], size: 24 });
        animal(d, 'frog', { at: [226, 140], scale: 0.5 });
        d.after(0.5);
        xs(POND.turtles, 50, 160).forEach(x => glyph(d, turtle, { at: [x, 176], size: 20, standing: true }));
        glyph(d, turtle, { at: [210, 178], size: 10, standing: true });
        glyph(d, turtle, { at: [276, 178], size: 10, standing: true });
      },
      ['snake', 'frog', 'tortoise'],
      {
        question: b('How many turtles live in the pond?', 'तालाब में कितने कछुए हैं?'),
        options: [POND.turtles, 5, 10].map(n => hi(String(n))),
        answer: 0,
        why: b(`The story says ${POND.turtles} turtles, with their babies.`, `कहानी कहती है: ${POND.turtles} कछुए, अपने बच्चों के साथ।`),
      },
    ),
    step(
      'fliers',
      b('Fish? Nobody knows how many! Little fliers (उड़ाकू) like mosquitoes zip about.', 'मछलियाँ? पता नहीं कितनी! मच्छर जैसे छोटे उड़ाकू भी उड़ते हैं।'),
      d => {
        pond(d);
        [[100, 172], [150, 180], [200, 168], [230, 182]].forEach(([x, y], i) => animal(d, 'fish', { at: [x ?? 0, y ?? 0], scale: 0.35, start: d.t + i * 0.2 }));
        d.after(0.6);
        [[90, 70], [140, 50], [200, 80]].forEach(([x, y]) => glyph(d, mosquito, { at: [x ?? 0, y ?? 0], size: 14 }));
        animal(d, 'butterfly', { at: [260, 60], scale: 0.5 });
      },
      ['fish', 'mosquito', 'fly'],
    ),
  ],
};

const treeBirds: Lesson = {
  id: 'c2-hindi-ch13-tree-birds',
  section: 'story',
  title: b('The tree by the pond', 'तालाब किनारे का पेड़'),
  steps: [
    step(
      'web',
      b('A tree stands on the bank (किनारा). Spiders have made webs (जाले) on it.', 'तालाब के किनारे एक पेड़ है। उस पर मकड़ियों ने जाले बनाए हैं।'),
      d => {
        thing(d, 'tree', { at: [110, G], size: 70 });
        pond(d, [250, 186], 60, 14);
        d.after(0.5);
        glyph(d, web, { at: [90, 80], size: 22 });
        glyph(d, web, { at: [140, 104], size: 16 });
      },
      ['tree', 'spider'],
    ),
    step(
      'birds',
      b(`And birds! ${BIRDS.join(', ')} come to the tree.`, `और चिड़ियाँ! ${BIRDS.join(', ')} पेड़ पर आती हैं।`),
      d => {
        xs(BIRDS.length, 60).forEach((x, i) => {
          const at: Pt = [x, 100];
          const start = d.t + i * 0.4;
          if (i === 0) glyph(d, crow, { at, size: 24, start });
          else if (i === 1) animal(d, 'bird', { at: [x, 112], scale: 0.6, start });
          else if (i === 2) glyph(d, parrot, { at, size: 26, start });
          else if (i === 3) glyph(d, kingfisher, { at, size: 24, start });
          else glyph(d, dove, { at, size: 24, start });
          lab(d, [x, 160], hi(nth(BIRDS, i)), { size: 14, at: start });
        });
      },
      ['birds', 'parrot'],
      {
        question: b('What have spiders made on the tree?', 'मकड़ियों ने पेड़ पर क्या बनाया है?'),
        options: [hi('जाले'), hi('घोंसले'), hi('फल')],
        answer: 0,
        why: b('Spiders make webs: जाले.', 'मकड़ियाँ जाले बनाती हैं।'),
      },
    ),
  ],
};

const cranes: Lesson = {
  id: 'c2-hindi-ch13-cranes',
  section: 'story',
  title: b('The cranes come in winter', 'सर्दियों में सारस'),
  steps: [
    step(
      'winter',
      b(`It is ${SEASON.now} (winter). The writer comes to look at the pond every day.`, `${SEASON.now} के दिन हैं। लेखिका हर रोज़ तालाब देखने आती है।`),
      d => {
        thing(d, 'sun', { at: [270, 46], size: 16 });
        pond(d, [200, 180], 100, 20);
        person(d, { at: [60, G], pose: 'walk', look: 'woman', height: 116 });
        ground(d, G, { role: 'grid' });
      },
      ['winter', 'pond'],
    ),
    step(
      'sarus',
      b(`${SEASON.visitors} (sarus cranes) have come. The pond is busy and lively (चहल-पहल).`, `तालाब पर ${SEASON.visitors} आए हुए हैं। खूब चहल-पहल है।`),
      d => {
        pond(d, [160, 186], 140, 18);
        [90, 160, 230].forEach((x, i) => glyph(d, sarus, { at: [x, 184], size: 44, standing: true, start: d.t + i * 0.4, facing: i === 1 ? 'left' : 'right' }));
      },
      ['crane', 'busy'],
    ),
    step(
      'leave',
      b('In a few days the cranes will fly away. Then the pond will miss them.', 'कुछ दिनों बाद सारस उड़ जाएँगे। तब तालाब उन्हें बहुत याद करेगा।'),
      d => {
        pond(d, [160, 186], 140, 18);
        [0, 1].forEach(i =>
          glyph(d, sarusFlying, { at: [90 + i * 70, 130 - i * 16], size: 34, start: d.t + i * 0.3, move: { at: d.t + 0.8, dur: 1.6, translate: [80, -70] } }),
        );
      },
      ['crane', 'fly'],
      {
        question: b('Will the cranes stay at the pond for ever?', 'क्या सारस हमेशा इसी तालाब पर रहेंगे?'),
        options: [b('No, they will leave', 'नहीं, चले जाएँगे'), b('Yes, always', 'हाँ, हमेशा')],
        answer: 0,
        why: b('They come in winter and leave after a few days.', 'वे सर्दियों में आते हैं और कुछ दिनों में चले जाते हैं।'),
      },
    ),
  ],
};

const doveKingfisher: Lesson = {
  id: 'c2-hindi-ch13-dove-kingfisher',
  section: 'know',
  title: b('Two birds to know', 'दो पक्षी: फ़ाख्ता, किंगफ़िशर'),
  steps: [
    step(
      'dove',
      b('The फ़ाख्ता looks like a pigeon. It has spots, so in English it is a spotted dove.', 'फ़ाख्ता कबूतर जैसी दिखती है। इस पर चित्तियाँ होती हैं, इसलिए इसे स्पॉटेड डव कहते हैं।'),
      d => {
        glyph(d, dove, { at: [160, 110], size: 80 });
        lab(d, [160, 214], hi('फ़ाख्ता'), { size: 18 });
      },
      ['birds'],
    ),
    step(
      'kingfisher',
      b('The किंगफ़िशर has a long beak (चोंच). It likes to eat fish.', 'किंगफ़िशर की चोंच लंबी होती है। उसे मछलियाँ खाना पसंद है।'),
      d => {
        glyph(d, kingfisher, { at: [120, 100], size: 70 });
        lab(d, [120, 214], hi('किंगफ़िशर'), { size: 18 });
        d.after(0.6);
        animal(d, 'fish', { at: [250, 170], scale: 0.7 });
      },
      ['birds', 'fish'],
      {
        question: b('What does the kingfisher like to eat?', 'किंगफ़िशर को क्या खाना पसंद है?'),
        options: [hi('मछलियाँ'), hi('घास'), hi('फल')],
        answer: 0,
        why: b('With its long beak, it catches fish.', 'लंबी चोंच से वह मछली पकड़ता है।'),
      },
    ),
  ],
};

const ksha: Lesson = {
  id: 'c2-hindi-ch13-ksha',
  section: 'letters',
  title: b('The letter क्ष', 'अक्षर क्ष'),
  steps: [
    step(
      'letter',
      b('Meet the letter क्ष. It is क and ष joined together.', 'यह अक्षर क्ष है। यह क और ष को जोड़कर बनता है।'),
      d => {
        letterTile(d, [160, 80], KSHA, { side: 90 });
        d.after(0.6);
        lab(d, [160, 190], hi('क् + ष = क्ष'), { size: 26 });
      },
      ['letter'],
    ),
    step(
      'words',
      b(`Find क्ष in ${KSHA_WORDS.join(', ')}.`, `इन शब्दों में क्ष खोजो: ${KSHA_WORDS.join(', ')}।`),
      d => {
        KSHA_WORDS.forEach((w, i) => {
          const x = i % 2 === 0 ? 86 : 234;
          const y = i < 2 ? 70 : 160;
          blocks(d, [x, y], w, { w: 44, h: 44, size: 22, mark: partsWithLetter(w, KSHA), at: d.t + i * 0.6 });
        });
      },
      ['letter', 'class', 'education', 'birds'],
      {
        question: b('Which word has क्ष in it?', 'किस शब्द में क्ष है?'),
        options: ['पक्षी', 'पत्ती', 'पंखा'].map(hi),
        answer: ['पक्षी', 'पत्ती', 'पंखा'].findIndex(w => partsWithLetter(w, KSHA).length > 0),
        why: b('पक्षी = प + क्षी. पत्ती and पंखा have no क्ष.', 'पक्षी = प + क्षी। पत्ती और पंखा में क्ष नहीं है।'),
      },
    ),
  ],
};

const flowers: Lesson = {
  id: 'c2-hindi-ch13-flowers',
  section: 'flowers',
  title: b('फूलों की दुनिया: a world of flowers', 'फूलों की दुनिया'),
  steps: [
    step(
      'world',
      b('Flowers of many colours and shapes bloom. Bees and butterflies visit them.', 'तरह-तरह के रंग-बिरंगे फूल खिले हैं। मधुमक्खियाँ और तितलियाँ उन पर आती हैं।'),
      d => {
        xs(4, 70).forEach((x, i) => thing(d, 'flower', { at: [x, 150 - (i % 2) * 20], size: 30, start: d.t + i * 0.3 }));
        d.after(0.5);
        glyph(d, bee, { at: [110, 50], size: 26 });
        animal(d, 'butterfly', { at: [230, 46], scale: 0.6 });
      },
      ['flower', 'butterfly'],
    ),
    step(
      'look',
      b('Look at flowers on the plant. Let them stay; do not pluck them.', 'फूलों को पौधे पर ही देखो। उन्हें मत तोड़ो, खिलने दो।'),
      d => {
        person(d, { at: [100, G], pose: 'point', look: 'girl', height: 100 });
        thing(d, 'plant', { at: [200, G], size: 30 });
        thing(d, 'flower', { at: [200, 118], size: 22 });
        d.after(0.6);
        tick(d, [262, 90], 16);
        ground(d);
      },
      ['flower', 'see'],
      {
        question: b('Who comes to visit the flowers?', 'फूलों पर कौन आता है?'),
        options: [hi('तितली'), hi('मछली'), hi('केकड़ा')],
        answer: 0,
        why: b('Butterflies and bees visit flowers.', 'तितलियाँ और मधुमक्खियाँ फूलों पर आती हैं।'),
      },
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 13,
  topicId: 'class2.hindi.13',
  title: chapterTitle(2, 'hindi', 13),
  sections: [
    { id: 'poster', title: b('Poster: हरी-भरी धरती', 'चित्र: हरी-भरी धरती'), ref: '13' },
    { id: 'story', title: b('Story: तालाब', 'कहानी: तालाब'), ref: '13' },
    { id: 'know', title: b('Did you know?', 'क्या आप जानते हैं?'), ref: '13' },
    { id: 'letters', title: b('The letter क्ष', 'अक्षर क्ष'), ref: '13' },
    { id: 'flowers', title: b('Poster: फूलों की दुनिया', 'चित्र: फूलों की दुनिया'), ref: '13' },
  ],
  lessons: [greenEarth, pondLife, treeBirds, cranes, doveKingfisher, ksha, flowers],
};

/** How many akshar each क्ष word has (for the test: क्ष makes one block with its matra). */
export const kshaBlocks = (w: string): number => akshars(w).length;
