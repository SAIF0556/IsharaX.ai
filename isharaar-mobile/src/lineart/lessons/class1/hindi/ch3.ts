/**
 * Picture lessons for Class 1 Hindi, chapter 3: Reena’s Day (रीना का दिन). Book: Sarangi, ahsr103.pdf.
 * The story of one day (retold in our own words), the three greetings, everyone’s home (सबके घर: animals and
 * their homes), the parts of a home, and the jobs small hands can do. Hindi words stay in Hindi in both fields;
 * the English explains. Lesson ids start with `c1-hindi-ch3-`. Test: __tests__/lineart/class1/hindi/chapter3.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { burrow, comb, hollowTree, nest, owl, plate, rabbit, roti, shed, soap, squirrel, twig } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { b, bubble, card, hi, lab, nth, tick, xs } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { tap } from '@/lineart/gen/science/ch11-treasures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** Reena’s friend, and the greetings of the story. */
export const FRIEND = 'दीपा';
export const GREETINGS = { morning: 'सुप्रभात', anyTime: 'नमस्ते', night: 'शुभ रात्रि' } as const;
/** Reena’s day, in the order of the story. */
export const DAY = [
  { id: 'wake', en: 'Wakes up early', hi: 'जल्दी उठती है' },
  { id: 'bed', en: 'Makes her bed', hi: 'बिस्तर लगाती है' },
  { id: 'teeth', en: 'Cleans her teeth', hi: 'दाँत साफ़ करती है' },
  { id: 'bath', en: 'Takes a bath', hi: 'नहाती है' },
  { id: 'hair', en: 'Combs her hair', hi: 'कंघी करती है' },
  { id: 'eat', en: 'Eats पराठे', hi: 'पराठे खाती है' },
  { id: 'school', en: 'Goes to school', hi: 'स्कूल जाती है' },
  { id: 'friend', en: `Meets ${FRIEND}`, hi: `${FRIEND} से मिलती है` },
  { id: 'class', en: 'Says नमस्ते in class', hi: 'कक्षा में नमस्ते करती है' },
  { id: 'home', en: 'Washes hands at home', hi: 'घर आकर हाथ धोती है' },
  { id: 'brother', en: 'Plays with her brother', hi: 'भाई के साथ खेलती है' },
  { id: 'sleep', en: 'Goes to sleep', hi: 'सो जाती है' },
] as const;
export type DayId = (typeof DAY)[number]['id'];
/** Where each step of the day happens in the story's order (0 = first). */
export const dayIndex = (id: DayId): number => DAY.findIndex(s => s.id === id);

/** Everyone’s home (सबके घर): the animals of the picture page and where they live. */
export const HOMES = [
  { animal: 'उल्लू', en: 'owl', home: 'कोटर', homeEn: 'a tree hollow', up: true },
  { animal: 'चिड़िया', en: 'bird', home: 'घोंसला', homeEn: 'a nest', up: true },
  { animal: 'गिलहरी', en: 'squirrel', home: 'पेड़', homeEn: 'a tree', up: true },
  { animal: 'खरगोश', en: 'rabbit', home: 'बिल', homeEn: 'a burrow', up: false },
  { animal: 'गाय', en: 'cow', home: 'गोशाला', homeEn: 'a cow shed', up: false },
  { animal: 'मछली', en: 'fish', home: 'तालाब', homeEn: 'a pond', up: false },
] as const;
/** Parts of a home (from the drawing page’s word list). */
export const HOME_PARTS = ['रसोई', 'कमरा', 'बरामदा', 'आँगन', 'छत'] as const;
/** Jobs small hands do at home (the tick page). */
export const JOBS = [
  { en: 'Eat by myself', hi: 'खुद खाना' },
  { en: 'Put books away', hi: 'किताबें रखना' },
  { en: 'Clean my teeth', hi: 'दाँत साफ़ करना' },
  { en: 'Comb my hair', hi: 'बाल बनाना' },
] as const;

const G = 196;
const reena = (d: Draw, x: number, o: { pose?: 'stand' | 'walk' | 'hold' | 'wave' | 'eat' | 'sit' | 'jump' | 'run'; facing?: 'left' | 'right'; height?: number } = {}) =>
  person(d, { at: [x, G], pose: o.pose ?? 'stand', look: 'girl', height: o.height ?? 84, facing: o.facing });

const morning: Lesson = {
  id: 'c1-hindi-ch3-morning',
  section: 'story',
  title: b('Reena’s morning', 'रीना की सुबह'),
  steps: [
    step(
      'wake',
      b('Every day रीना wakes up early. She makes her bed neatly.', 'रीना हर दिन सुबह जल्दी उठती है। वह बिस्तर ठीक से लगाती है।'),
      d => {
        thing(d, 'sun', { at: [276, 46], size: 20 });
        d.after(0.4);
        thing(d, 'bed', { at: [110, G], size: 44 });
        d.after(0.4);
        reena(d, 210, { pose: 'wave', facing: 'left' });
        ground(d);
      },
      ['morning'],
    ),
    step(
      'clean',
      b('She cleans her teeth with a नीम twig (दातुन). She takes a bath with soap (साबुन).', 'वह नीम की दातुन से दाँत साफ़ करती है। फिर साबुन से नहाती है।'),
      d => {
        reena(d, 80, { pose: 'hold' });
        glyph(d, twig, { at: [98, 124], size: 11 });
        lab(d, [80, 52], hi('दातुन'), { size: 17 });
        d.after(0.8);
        thing(d, 'bucket', { at: [216, 176], size: 20 });
        glyph(d, soap, { at: [272, 180], size: 16 });
        lab(d, [272, 150], hi('साबुन'), { size: 17 });
        ground(d);
      },
      ['tooth', 'soap', 'bath'],
      {
        question: b('What does रीना clean her teeth with?', 'रीना किससे दाँत साफ़ करती है?'),
        options: [b('A नीम twig', 'नीम की दातुन'), b('A spoon', 'चम्मच'), b('A comb', 'कंघी')],
        answer: 0,
        why: b('She uses a नीम twig (दातुन).', 'वह नीम की दातुन से दाँत साफ़ करती है।'),
      },
    ),
    step(
      'ready',
      b('She puts on clean clothes. She oils her hair and combs it.', 'वह साफ़ कपड़े पहनती है। बालों में तेल लगाकर कंघी करती है।'),
      d => {
        reena(d, 130, { pose: 'hold', height: 100 });
        d.after(0.4);
        glyph(d, comb, { at: [142, 94], size: 14, rotate: -30 });
        lab(d, [228, 80], hi('कंघी'), { size: 20 });
        ground(d);
      },
      ['comb', 'hair', 'oil', 'cloth'],
    ),
    step(
      'eat',
      b('She enjoys माँ’s पराठे and सब्ज़ी. She hugs माँ and goes to school.', 'वह माँ के बनाए पराठे और सब्ज़ी खाती है। माँ के गले लगकर स्कूल जाती है।'),
      d => {
        glyph(d, plate, { at: [70, 110], size: 40 });
        glyph(d, roti, { at: [58, 108], size: 14 });
        d.circle([86, 110], 9, { role: 'primary', stroke: 2.5, fill: 'tint' });
        lab(d, [70, 74], hi('पराठे और सब्ज़ी'), { size: 15 });
        d.after(0.8);
        person(d, { at: [176, G], pose: 'catch', look: 'woman', height: 104 });
        reena(d, 206, { facing: 'left', height: 74 });
        lab(d, [176, 48], hi('माँ'), { size: 17 });
        d.after(0.6);
        thing(d, 'school', { at: [282, G], size: 26 });
        ground(d);
      },
      ['food', 'mother', 'hug', 'school'],
      {
        question: b('What does रीना eat in the morning?', 'रीना सुबह क्या खाती है?'),
        options: [b('पराठे and सब्ज़ी', 'पराठे और सब्ज़ी'), b('खीर', 'खीर'), b('Only fruit', 'केवल फल')],
        answer: 0,
        why: b('She eats माँ’s पराठे and सब्ज़ी.', 'वह माँ के बनाए पराठे और सब्ज़ी खाती है।'),
      },
    ),
  ],
};

const atSchool: Lesson = {
  id: 'c1-hindi-ch3-at-school',
  section: 'story',
  title: b('At school', 'स्कूल में'),
  steps: [
    step(
      'deepa',
      b(`On the way, रीना meets her friend ${FRIEND}. They both say ${GREETINGS.morning} (good morning).`, `रास्ते में रीना अपनी सहेली ${FRIEND} से मिलती है। दोनों एक-दूसरे से ${GREETINGS.morning} कहती हैं।`),
      d => {
        reena(d, 100, { pose: 'wave' });
        person(d, { at: [220, G], pose: 'wave', look: 'girl', height: 84, facing: 'left' });
        lab(d, [100, 222], hi('रीना'), { size: 16 });
        lab(d, [220, 222], hi(FRIEND), { size: 16 });
        ground(d);
        d.after(0.6);
        bubble(d, [160, 50], 120, 36, hi(GREETINGS.morning), [130, 84]);
        thing(d, 'sun', { at: [284, 36], size: 14 });
      },
      ['friend', 'good morning'],
    ),
    step(
      'teacher',
      b(`After prayer the teacher comes in. All stand and say ${GREETINGS.anyTime}. She smiles: ${GREETINGS.anyTime}!`, `प्रार्थना के बाद अध्यापिका आती हैं। सब खड़े होकर ${GREETINGS.anyTime} करते हैं। वे भी मुस्कुराकर ${GREETINGS.anyTime} करती हैं।`),
      d => {
        front(d, { at: [250, G], pose: 'namaste', height: 120 });
        lab(d, [250, 50], b('Teacher', 'अध्यापिका'), { size: 16 });
        d.after(0.6);
        xs(3, 52, 100).forEach((x, i) => front(d, { at: [x, G], pose: 'namaste', height: 76, start: d.t + i * 0.25 }));
        ground(d);
        d.after(0.8);
        bubble(d, [100, 62], 110, 34, hi(GREETINGS.anyTime), [100, 96]);
      },
      ['teacher', 'namaste', 'prayer', 'stand'],
      {
        question: b('What do the children say to the teacher?', 'बच्चे अध्यापिका से क्या कहते हैं?'),
        options: [hi(GREETINGS.anyTime), hi(GREETINGS.night)],
        answer: 0,
        why: b(`They stand up and say ${GREETINGS.anyTime}.`, `वे खड़े होकर ${GREETINGS.anyTime} करते हैं।`),
      },
    ),
    step(
      'study-play',
      b('रीना studies with care. She plays with her friends, and is a little naughty too!', 'रीना मन लगाकर पढ़ाई करती है। वह सहेलियों के साथ खेलती है और थोड़ी शरारत भी करती है।'),
      d => {
        thing(d, 'table', { at: [80, G], size: 30 });
        thing(d, 'book', { at: [80, 150], size: 14 });
        person(d, { at: [40, G], pose: 'sit', look: 'girl', height: 76 });
        d.after(0.8);
        person(d, { at: [200, G], pose: 'run', look: 'girl', height: 80 });
        person(d, { at: [270, G], pose: 'jump', look: 'girl', height: 80, facing: 'left' });
        ground(d);
      },
      ['study', 'play', 'friend'],
    ),
  ],
};

const evening: Lesson = {
  id: 'c1-hindi-ch3-evening',
  section: 'story',
  title: b('Evening and night', 'शाम और रात'),
  steps: [
    step(
      'home',
      b('At home, रीना washes her hands and face. She tells her family all about school.', 'घर आकर रीना हाथ-मुँह धोती है। फिर स्कूल की सब बातें परिवार को बताती है।'),
      d => {
        glyph(d, tap, { at: [80, 70], size: 22 });
        [0, 1, 2].forEach(k => thing(d, 'drop', { at: [92, 90 + k * 14], size: 4, start: d.t + k * 0.2 }));
        reena(d, 70);
        d.after(0.8);
        person(d, { at: [200, G], pose: 'stand', look: 'woman', height: 100, facing: 'left' });
        person(d, { at: [250, G], pose: 'stand', look: 'adult', height: 108, facing: 'left' });
        reena(d, 150, { pose: 'wave' });
        bubble(d, [150, 46], 90, 30, b('School!', 'स्कूल में...'), [150, 76]);
        ground(d);
      },
      ['wash', 'hand', 'face', 'family'],
    ),
    step(
      'brother',
      b('She plays with her dear little brother.', 'वह अपने प्यारे छोटे भाई के साथ खेलती है।'),
      d => {
        reena(d, 110, { pose: 'wave' });
        person(d, { at: [200, G], pose: 'jump', look: 'boy', height: 58, facing: 'left' });
        thing(d, 'ball', { at: [156, 120], size: 10 });
        ground(d);
      },
      ['younger brother', 'play'],
    ),
    step(
      'night',
      b(`At night रीना soon feels sleepy. दादी lovingly says ${GREETINGS.night} (good night) and puts her to sleep.`, `रात को रीना को जल्दी नींद आ जाती है। दादी प्यार से ${GREETINGS.night} कहकर उसे सुला देती हैं।`),
      d => {
        thing(d, 'moon', { at: [270, 40], size: 16 });
        thing(d, 'star', { at: [220, 30], size: 6 });
        d.after(0.4);
        thing(d, 'bed', { at: [100, G], size: 44 });
        person(d, { at: [142, 166], pose: 'stand', look: 'girl', height: 64, rotate: -90 });
        d.after(0.6);
        person(d, { at: [250, G], pose: 'stand', look: 'woman', height: 104, facing: 'left' });
        lab(d, [250, 222], hi('दादी'), { size: 17 });
        bubble(d, [176, 70], 104, 30, hi(GREETINGS.night), [236, 100]);
        ground(d);
      },
      ['night', 'sleep', 'good night', 'grandmother'],
      {
        question: b('What does दादी say at night?', 'दादी रात को क्या कहती हैं?'),
        options: [hi(GREETINGS.night), hi(GREETINGS.morning), hi(GREETINGS.anyTime)],
        answer: 0,
        why: b(`At night we say ${GREETINGS.night}.`, `रात को ${GREETINGS.night} कहते हैं।`),
      },
    ),
  ],
};

const greetings: Lesson = {
  id: 'c1-hindi-ch3-greetings',
  section: 'greet',
  title: b('Ways to greet', 'अभिवादन'),
  steps: [
    step(
      'when',
      b(`${GREETINGS.morning} in the morning. ${GREETINGS.anyTime} to greet anyone, any time. ${GREETINGS.night} at night.`, `सुबह ${GREETINGS.morning}। किसी से भी मिलें तो ${GREETINGS.anyTime}। रात को ${GREETINGS.night}।`),
      d => {
        const x = xs(3, 100);
        thing(d, 'sun', { at: [nth(x, 0), 80], size: 26 });
        d.after(0.3);
        front(d, { at: [nth(x, 1), 130], pose: 'namaste', height: 92 });
        d.after(0.3);
        thing(d, 'moon', { at: [nth(x, 2), 80], size: 24 });
        thing(d, 'star', { at: [nth(x, 2) + 30, 56], size: 6 });
        d.after(0.4);
        [GREETINGS.morning, GREETINGS.anyTime, GREETINGS.night].forEach((g, i) => card(d, [nth(x, i), 176], 92, 34, hi(g), { size: 18, mark: true, at: d.t + i * 0.3 }));
      },
      ['good morning', 'namaste', 'good night'],
      {
        question: b('What do we say at night?', 'रात को क्या कहते हैं?'),
        options: [hi(GREETINGS.night), hi(GREETINGS.morning)],
        answer: 0,
        why: b(`${GREETINGS.night} means good night.`, `${GREETINGS.night} रात को कहते हैं।`),
      },
    ),
    step(
      'guest',
      b(`When a guest comes home, we greet them with ${GREETINGS.anyTime} and a smile.`, `जब घर पर कोई मेहमान आते हैं, तो हम मुस्कुराकर ${GREETINGS.anyTime} करते हैं।`),
      d => {
        thing(d, 'house', { at: [80, G], size: 54 });
        d.after(0.4);
        person(d, { at: [210, G], pose: 'walk', look: 'adult', height: 108, facing: 'left' });
        front(d, { at: [146, G], pose: 'namaste', height: 74 });
        lab(d, [210, 60], b('Guest', 'मेहमान'), { size: 16 });
        ground(d);
      },
      ['guest', 'welcome', 'namaste'],
    ),
  ],
};

/** Animal glyphs of the homes page. */
const ANIMAL_ART: Record<(typeof HOMES)[number]['en'], (d: Draw, at: Pt) => void> = {
  owl: (d, at) => glyph(d, owl, { at, size: 18, standing: true }),
  bird: (d, at) => animal(d, 'bird', { at, scale: 0.8 }),
  squirrel: (d, at) => glyph(d, squirrel, { at, size: 18, standing: true }),
  rabbit: (d, at) => glyph(d, rabbit, { at, size: 18, standing: true }),
  cow: (d, at) => animal(d, 'cow', { at, scale: 0.7 }),
  fish: (d, at) => animal(d, 'fish', { at, scale: 0.9 }),
};
/** Where each animal stands in the column on the right, and where its home is on the left. */
const animalSpot = (i: number): Pt => [266, 70 + (i % 3) * 60];

const treeHomes: Lesson = {
  id: 'c1-hindi-ch3-animal-homes',
  section: 'homes',
  title: b('Everyone’s home', 'सबके घर'),
  steps: [
    step(
      'up',
      b('In a tree: the owl lives in a hollow (कोटर), the bird in a nest (घोंसला), the squirrel on the tree.', 'पेड़ पर: उल्लू कोटर में, चिड़िया घोंसले में और गिलहरी पेड़ पर रहती है।'),
      d => {
        glyph(d, hollowTree, { at: [90, 206], size: 80, standing: true });
        glyph(d, nest, { at: [138, 116], size: 14 });
        ground(d, 206);
        d.after(0.6);
        // Owl to the hollow (low), bird to the nest, squirrel to the crown (high): the owl's row is the lowest.
        const homes: Pt[] = [[104, 150], [150, 112], [124, 70]];
        HOMES.filter(h => h.up).forEach((h, i) => {
          const [x, y] = animalSpot(2 - i);
          ANIMAL_ART[h.en](d, [x, y + 16]);
          lab(d, [x, y + 34], hi(h.animal), { size: 14 });
          d.line([x - 26, y], nth(homes, i), { role: 'accent', stroke: 2, dash: true, at: d.t + 0.4 + i * 0.5 });
        });
      },
      ['owl', 'birds', 'nest', 'squirrel', 'tree'],
      {
        question: b('Where does the bird live?', 'चिड़िया कहाँ रहती है?'),
        options: [hi('घोंसला'), hi('बिल'), hi('तालाब')],
        answer: 0,
        why: b('The bird lives in a nest (घोंसला).', 'चिड़िया घोंसले में रहती है।'),
      },
    ),
    step(
      'down',
      b('The rabbit lives in a burrow (बिल), the cow in a shed (गोशाला), the fish in a pond (तालाब).', 'खरगोश बिल में, गाय गोशाला में और मछली तालाब में रहती है।'),
      d => {
        glyph(d, burrow, { at: [70, 70], size: 30 });
        glyph(d, shed, { at: [80, 170], size: 34, standing: true });
        d.line([30, 170], [130, 170], { role: 'grid', stroke: 2 });
        d.path(arc([95, 218], 70, 0, 360, 24, 14), { role: 'primary', stroke: 2.5, fill: 'tint' });
        d.after(0.6);
        const homes: Pt[] = [[90, 82], [120, 150], [150, 218]];
        HOMES.filter(h => !h.up).forEach((h, i) => {
          const [x, y] = animalSpot(i);
          ANIMAL_ART[h.en](d, [x, y + 16]);
          lab(d, [x, y + 34], hi(h.animal), { size: 14 });
          d.line([x - 34, y], nth(homes, i), { role: 'accent', stroke: 2, dash: true, at: d.t + 0.4 + i * 0.5 });
        });
      },
      ['cow', 'fish', 'pond'],
      {
        question: b('Where does the fish live?', 'मछली कहाँ रहती है?'),
        options: [hi('तालाब'), hi('घोंसला'), hi('बिल')],
        answer: 0,
        why: b('The fish lives in water, in a pond.', 'मछली पानी में, तालाब में रहती है।'),
      },
    ),
  ],
};

const myHome: Lesson = {
  id: 'c1-hindi-ch3-my-home',
  section: 'home',
  title: b('Parts of a home', 'घर के हिस्से'),
  steps: [
    step(
      'inside',
      b('Inside a home: we sleep in a कमरा (room) and cook in the रसोई (kitchen). On top is the छत (roof).', 'घर के अंदर: कमरे में सोते हैं, रसोई में खाना बनता है। सबसे ऊपर छत है।'),
      d => {
        d.line([14, 74], [306, 74], { role: 'ink', stroke: 5 });
        lab(d, [160, 60], hi('छत'), { size: 18, role: 'primary' });
        d.after(0.4);
        d.rect([20, 74], [300, 200], { role: 'ink', stroke: 3 });
        d.line([160, 74], [160, 200], { role: 'ink', stroke: 3 });
        d.after(0.4);
        thing(d, 'bed', { at: [90, 200], size: 34 });
        card(d, [90, 102], 74, 30, hi('कमरा'), { size: 17 });
        d.after(0.6);
        d.path([[200, 200], [200, 176], [260, 176], [260, 200]], { role: 'ink', stroke: 3 });
        thing(d, 'pot', { at: [230, 160], size: 13 });
        [216, 230, 244].forEach((x, k) => d.path([[x - 4, 176], [x, 166], [x + 4, 176]], { role: 'accent', stroke: 2, at: d.t + k * 0.15 }));
        card(d, [230, 102], 74, 30, hi('रसोई'), { size: 17 });
      },
      ['room', 'kitchen', 'roof'],
    ),
    step(
      'outside',
      b('A बरामदा (veranda) has a roof but no walls. An आँगन (courtyard) is open to the sky.', 'बरामदे पर छत होती है, दीवारें नहीं। आँगन खुला होता है, ऊपर आसमान दिखता है।'),
      d => {
        d.line([14, 96], [150, 96], { role: 'ink', stroke: 4 });
        [26, 84, 140].forEach(x => d.line([x, 96], [x, 200], { role: 'ink', stroke: 3 }));
        card(d, [84, 70], 86, 30, hi('बरामदा'), { size: 17 });
        d.after(0.6);
        d.path([[176, 200], [176, 150], [304, 150], [304, 200]], { role: 'grid', stroke: 3 });
        thing(d, 'plant', { at: [240, 176], size: 18 });
        thing(d, 'pot', { at: [240, 192], size: 10 });
        thing(d, 'sun', { at: [282, 44], size: 14 });
        card(d, [240, 110], 74, 30, hi('आँगन'), { size: 17 });
        ground(d, 200);
      },
      [],
      {
        question: b('Where is food cooked?', 'खाना कहाँ बनता है?'),
        options: [hi('रसोई'), hi('छत'), hi('आँगन')],
        answer: 0,
        why: b('Food is cooked in the रसोई (kitchen).', 'खाना रसोई में बनता है।'),
      },
    ),
  ],
};

/** Where job i of the tick page stands: a 2 x 2 grid. */
const jobSpot = (i: number): Pt => [i % 2 ? 236 : 84, i < 2 ? 98 : 196];
/** One job of the tick page, drawn at its spot with its name under it. */
const job = (d: Draw, i: number) => {
  const [x, y] = jobSpot(i);
  if (i === 0) {
    person(d, { at: [x, y], pose: 'eat', look: 'girl', height: 64 });
  } else if (i === 1) {
    d.rect([x + 14, y - 46], [x + 40, y], { role: 'ink', stroke: 2.5 });
    [0, 1, 2].forEach(k => d.line([x + 19 + k * 8, y - 36], [x + 19 + k * 8, y - 18], { role: 'accent', stroke: 4 }));
    person(d, { at: [x - 6, y], pose: 'hold', look: 'boy', height: 64, holding: 'book' });
  } else if (i === 2) {
    person(d, { at: [x, y], pose: 'hold', look: 'boy', height: 64 });
    glyph(d, twig, { at: [x + 14, y - 52], size: 9 });
  } else {
    person(d, { at: [x, y], pose: 'hold', look: 'girl', height: 64 });
    glyph(d, comb, { at: [x + 10, y - 64], size: 10, rotate: -30 });
  }
  d.line([x - 60, y], [x + 60, y], { role: 'grid', stroke: 2 });
  lab(d, [x, y + 16], b(nth(JOBS, i).en, nth(JOBS, i).hi), { size: 14 });
};

const smallHands: Lesson = {
  id: 'c1-hindi-ch3-small-hands',
  section: 'help',
  title: b('Small hands, big jobs', 'छोटे हाथ, बड़े काम'),
  steps: [
    step(
      'jobs',
      b('My hands are small, but they can do big jobs. Which of these do you do?', 'हाथ छोटे हैं, पर काम बड़े-बड़े कर सकते हैं। इनमें से तुम कौन-से काम करते हो?'),
      d => {
        JOBS.forEach((_, i) => {
          job(d, i);
          d.after(0.5);
        });
      },
      ['help', 'work', 'hand'],
    ),
    step(
      'ticks',
      b('Tick the jobs you do. Every job you do helps your family.', 'जो काम तुम करते हो, उन पर सही का निशान लगाओ। हर काम से परिवार की मदद होती है।'),
      d => {
        JOBS.forEach((_, i) => job(d, i));
        d.after(0.6);
        JOBS.forEach((_, i) => tick(d, [jobSpot(i)[0] + 52, jobSpot(i)[1] - 30], 10, { at: d.t + i * 0.3 }));
      },
      ['help', 'family'],
      {
        question: b('Which job keeps your teeth clean?', 'किस काम से दाँत साफ़ रहते हैं?'),
        options: [b(nth(JOBS, 2).en, nth(JOBS, 2).hi), b(nth(JOBS, 3).en, nth(JOBS, 3).hi), b(nth(JOBS, 1).en, nth(JOBS, 1).hi)],
        answer: 0,
        why: b('Cleaning your teeth keeps them clean.', 'दाँत साफ़ करने से दाँत साफ़ रहते हैं।'),
      },
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 1,
  subject: 'hindi',
  number: 3,
  topicId: 'class1.hindi.3',
  title: chapterTitle(1, 'hindi', 3),
  sections: [
    { id: 'story', title: b('Story: Reena’s day', 'कहानी: रीना का दिन'), ref: '3' },
    { id: 'greet', title: b('Greetings', 'अभिवादन'), ref: '3' },
    { id: 'homes', title: b('Everyone’s home', 'सबके घर'), ref: '3' },
    { id: 'home', title: b('My home', 'मेरा घर'), ref: '3' },
    { id: 'help', title: b('Small hands', 'छोटे हाथ'), ref: '3' },
  ],
  lessons: [morning, atSchool, evening, greetings, treeHomes, myHome, smallHands],
};
