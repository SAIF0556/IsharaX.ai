/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 9: Staying Healthy and Happy (स्वस्थ रहो, प्रसन्न रहो).
 * Book: Our Wondrous World, ceev109.pdf / chev109.pdf. Lesson ids start with `c3-evs-ch9-`.
 * Test: __tests__/lineart/class3/evs/chapter9.test.ts.
 *
 * Book order: clean and bright habits, the daily routine, Moyna's Dadu and the datun, making a home cleaner from peels,
 * animals keeping clean, exercise and the animal moves, skipping, Harpreet's grandmother and outdoor games, playing
 * safely and strangers, and Moyna's 24-hour circle (from "Draw"). The skipping rhyme becomes counting to 10; saying
 * "No" to a stranger can be said, signed or shown with a head shake.
 */
import type { Draw } from '@/lineart/draw';
import { monkey } from '@/lineart/gen/social/ch7-9-kit';
import { ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, arc, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  cap,
  car,
  chessBoard,
  comb,
  datun,
  label,
  named,
  peel,
  soap,
  toothbrush,
  vesselOf,
} from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** The daily routine numbers (page 110). */
export const WATER_GLASSES = '6–8';
export const SLEEP_HOURS = 8;
export const BRUSH_TIMES = 2;

/** Datun twigs (pages 111 to 112). */
export const DATUN_TREES = [cap('Neem', 'नीम'), cap('Karanj', 'करंज'), cap('Babool', 'बबूल')] as const;
export const TOO_BITTER = cap('Neem', 'नीम');

/** The home cleaner (page 112). */
export const CLEANER = { peels: '8–12', cloves: 10, vinegarCups: 2, weeks: 2, jarLitre: 0.5 } as const;

/** The animal moves (page 114). */
export const MOVES = [
  { move: cap('Walk', 'चलो'), animal: cap('Duck', 'बत्तख') },
  { move: cap('Jump', 'फुदको'), animal: cap('Frog', 'मेंढक') },
  { move: cap('Run', 'दौड़ो'), animal: cap('Cat', 'बिल्ली') },
] as const;
export const SKIPS_BEFORE_FRIEND = 10;

/** Playing places (page 117): safe or not. */
export const PLACES: { place: Bi; safe: boolean }[] = [
  { place: cap('A busy road', 'भीड़-भाड़ वाली सड़क'), safe: false },
  { place: cap('A park', 'पार्क'), safe: true },
  { place: cap('A schoolground', 'विद्यालय का मैदान'), safe: true },
  { place: cap('A roof without railings', 'बिना रेलिंग की छत'), safe: false },
  { place: cap('A construction site', 'निर्माण की जगह'), safe: false },
];

/** Moyna's day (page 120): hours for each activity, adding up to 24. */
export const MOYNA_DAY: { what: Bi; hours: number }[] = [
  { what: cap('Sleeping', 'सोना'), hours: 8 },
  { what: cap('Eating', 'खाना'), hours: 2 },
  { what: cap('Studying', 'पढ़ाई'), hours: 6 },
  { what: cap('Playing', 'खेलना'), hours: 2 },
  { what: cap('Helping parents', 'माता-पिता की मदद'), hours: 2 },
  { what: cap('Watching TV', 'टीवी देखना'), hours: 1 },
  { what: cap('Using the toilet', 'शौचालय'), hours: 1 },
  { what: cap('Other activities', 'अन्य काम'), hours: 2 },
];

const SECTIONS: Section[] = [
  { id: 'clean', title: cap('Clean and bright', 'साफ और चमकदार'), ref: '9' },
  { id: 'datun', title: cap('Datun and a home cleaner', 'दातून और घर का क्लीनर'), ref: '9' },
  { id: 'play', title: cap('Play and exercise', 'खेल और व्यायाम'), ref: '9' },
  { id: 'safe', title: cap('Playing safely', 'सुरक्षित खेल'), ref: '9' },
  { id: 'day', title: cap("Moyna's day", 'मोयना का दिन'), ref: '9' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A tick (safe) or a cross (not safe) at c. */
function mark(d: Draw, c: Pt, ok: boolean, at = d.t): void {
  const [x, y] = c;
  if (ok) d.path([[x - 8, y], [x - 2, y + 7], [x + 10, y - 8]], { role: 'primary', stroke: 4, at });
  else {
    d.line([x - 8, y - 8], [x + 8, y + 8], { role: 'accent', stroke: 4, at });
    d.line([x + 8, y - 8], [x - 8, y + 8], { role: 'accent', stroke: 4, at });
  }
}

/** A speech box with text over a person's head; reads as text, no sound needed. */
function says(d: Draw, c: Pt, text: Bi, at = d.t, w = 120): void {
  d.rect([c[0] - w / 2, c[1] - 16], [c[0] + w / 2, c[1] + 12], { stroke: 2, fill: 'tint', fillOpacity: 0.6, at });
  label(d, [c[0], c[1] + 4], text, { at, size: 12 });
}

const FILLS = ['primary', 'accent', 'glow', 'grid', 'primary', 'accent', 'ink', 'tint'] as const;
const OPACITY = [0.6, 0.6, 0.9, 0.9, 0.25, 0.25, 0.2, 0.9];

// ---------------------------------------------------------------------------------------------------
// Lessons.

const clean: Lesson = {
  id: 'c3-evs-ch9-clean',
  section: 'clean',
  title: cap('Clean and bright', 'साफ और चमकदार'),
  steps: [
    step(
      'habits',
      cap('Simple habits keep our bodies clean and free from disease. They keep our bodies and minds healthy and happy.', 'कुछ सरल आदतें हमारे शरीर को साफ और रोगों से दूर रखती हैं। ये शरीर और मन को स्वस्थ और प्रसन्न रखती हैं।'),
      d => {
        ground(d);
        named(d, 160, cap('Healthy and happy', 'स्वस्थ और प्रसन्न'), { look: 'girl', height: 100, pose: 'armsUp' });
      },
      ['happy'],
    ),
    step(
      'check',
      cap('Ask yourself: Did I brush my teeth? Did I take a shower? Did I comb my hair? Did I wash my hands with soap?', 'खुद से पूछो: क्या मैंने दाँत साफ किए? क्या नहाया? क्या बाल बनाए? क्या साबुन से हाथ धोए?'),
      d => {
        glyph(d, toothbrush, { at: [50, 100], size: 30 });
        d.line([130, 60], [130, 80], { stroke: 3 });
        d.poly([[116, 80], [144, 80], [138, 88], [122, 88]], { stroke: 2.5, fill: 'tint', at: 0.3 });
        [118, 126, 134, 142].forEach((x, i) => d.line([x, 96], [x - 2, 118], { role: 'primary', stroke: 2, dash: true, at: 0.5 + i * 0.05 }));
        glyph(d, comb, { at: [200, 100], size: 26, start: 0.6 });
        glyph(d, soap, { at: [272, 104], size: 24, start: 0.9 });
        (
          [
            [cap('Brush', 'दाँत साफ'), 50],
            [cap('Shower', 'नहाना'), 130],
            [cap('Comb', 'बाल बनाना'), 200],
            [cap('Soap', 'साबुन'), 272],
          ] as [Bi, number][]
        ).forEach(([t, x], i) => label(d, [x, 160], t, { at: i * 0.3 + 0.2, size: 13 }));
        label(d, [160, 210], cap('Nails trimmed and clean?', 'नाखून कटे और साफ?'), { at: 1.4, size: 13, role: 'accent' });
      },
      ['shower', 'comb', 'soap', 'hands'],
      ask(
        cap('What should we use to wash our hands?', 'हाथ किससे धोने चाहिए?'),
        cap('Soap and water', 'साबुन और पानी'),
        [cap('Only a cloth', 'केवल कपड़ा'), cap('Sand', 'रेत')],
        cap('We wash our hands with soap to keep them clean.', 'हाथ साफ रखने के लिए हम साबुन से धोते हैं।'),
        0,
      ),
    ),
  ],
};

const routine: Lesson = {
  id: 'c3-evs-ch9-routine',
  section: 'clean',
  title: cap('My daily routine', 'मेरी दिनचर्या'),
  steps: [
    step(
      'day',
      cap(`Every day: drink ${WATER_GLASSES} glasses of water, eat food, play outside and sleep well for at least ${SLEEP_HOURS} hours.`, `रोज: ${WATER_GLASSES} गिलास पानी पियो, खाना खाओ, बाहर खेलो और कम से कम ${SLEEP_HOURS} घंटे अच्छी नींद लो।`),
      d => {
        [0, 1, 2, 3, 4, 5].forEach(i => thing(d, 'glass', { at: [30 + i * 22, 90], size: 10, start: i * 0.1 }));
        label(d, [85, 130], cap(`${WATER_GLASSES} glasses`, `${WATER_GLASSES} गिलास`), { at: 0.6, size: 13 });
        thing(d, 'bed', { at: [240, 120], size: 40, start: 0.8 });
        thing(d, 'moon', { at: [290, 50], size: 14, start: 0.9 });
        label(d, [240, 150], cap(`${SLEEP_HOURS} hours`, `${SLEEP_HOURS} घंटे`), { at: 1.1, size: 13 });
        thing(d, 'ball', { at: [160, 200], size: 12, start: 1.3 });
        label(d, [160, 230], cap('Play outside', 'बाहर खेलो'), { at: 1.4, size: 13 });
      },
      ['water', 'sleep', 'play'],
    ),
    step(
      'teeth',
      cap(`Brush your teeth ${BRUSH_TIMES} times a day: after you wake up and before you go to bed. Rinse your mouth after eating.`, `दाँत दिन में ${BRUSH_TIMES} बार साफ करो: सुबह उठकर और रात को सोने से पहले। खाने के बाद कुल्ला करो।`),
      d => {
        thing(d, 'sun', { at: [80, 60], size: 22 });
        thing(d, 'moon', { at: [240, 60], size: 20, start: 0.5 });
        glyph(d, toothbrush, { at: [80, 130], size: 34, start: 0.3 });
        glyph(d, toothbrush, { at: [240, 130], size: 34, start: 0.8 });
        label(d, [80, 180], cap('Morning', 'सुबह'), { at: 0.4, size: 13 });
        label(d, [240, 180], cap('Night', 'रात'), { at: 0.9, size: 13 });
      },
      ['day'],
    ),
    step(
      'hands',
      cap('Wash your hands with soap after using the toilet and after coming home from outdoors.', 'शौचालय के बाद और बाहर से घर आने पर साबुन से हाथ धोओ।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [70, 196], size: 46 });
        named(d, 190, cap('Wash hands', 'हाथ धोओ'), { look: 'boy', height: 90, pose: 'hold' });
        glyph(d, soap, { at: [220, 132], size: 14, start: 0.5 });
        [0, 1, 2].forEach(i => d.line([230, 144 + i * 12], [230, 150 + i * 12], { role: 'primary', stroke: 3, at: 0.8 + i * 0.1 }));
      },
      ['hands', 'soap', 'water'],
      ask(
        cap('How many times a day should you brush your teeth?', 'दिन में कितनी बार दाँत साफ करने चाहिए?'),
        cap(`${BRUSH_TIMES}`, `${BRUSH_TIMES}`),
        [cap('0', '0'), cap('5', '5')],
        cap('Brush once after waking up and once before bed.', 'एक बार सुबह उठकर और एक बार सोने से पहले।'),
        1,
      ),
    ),
  ],
};

const datunLesson: Lesson = {
  id: 'c3-evs-ch9-datun',
  section: 'datun',
  title: cap("Dadu's datun", 'दादू की दातून'),
  steps: [
    step(
      'dadu',
      cap("Moyna's Dadu cleans his teeth with twigs from a neem or babool tree. \"Why don't you use a toothbrush?\" asks Moyna.", 'मोयना के दादू नीम या बबूल की टहनी से दाँत साफ करते हैं। "आप टूथब्रश क्यों नहीं लेते?" मोयना पूछती है।'),
      d => {
        ground(d);
        named(d, 100, cap('Dadu', 'दादू'), { look: 'adult', height: 104, pose: 'hold' });
        glyph(d, datun, { at: [140, 124], size: 16, start: 0.4 });
        named(d, 230, cap('Moyna', 'मोयना'), { look: 'girl', height: 80, facing: 'left', at: 0.6 });
      },
      ['grandfather', 'tree'],
    ),
    step(
      'chew',
      cap('Every day he gets a fresh twig. He chews it into a brush. It cleans food from between his teeth and massages his gums.', 'रोज वे एक ताजी टहनी लेते हैं। उसे चबाकर ब्रश बनाते हैं। इससे दाँतों में फँसा खाना निकलता है और मसूड़ों की मालिश होती है।'),
      d => {
        glyph(d, datun, { at: [160, 110], size: 100 });
        label(d, [250, 160], cap('Brush end', 'ब्रश वाला सिरा'), { at: 0.6, size: 13 });
        label(d, [160, 190], cap('Datun', 'दातून'), { at: 0.3, role: 'accent' });
      },
      ['tree'],
    ),
    step(
      'taste',
      cap('Moyna tries both. The neem twig is too bitter. The babool twig tastes better.', 'मोयना दोनों आज़माती है। नीम की दातून बहुत कड़वी है। बबूल की दातून का स्वाद ठीक है।'),
      d => {
        glyph(d, datun, { at: [80, 100], size: 50 });
        glyph(d, datun, { at: [240, 100], size: 50, start: 0.5 });
        label(d, [80, 150], cap('Neem: too bitter', 'नीम: बहुत कड़वी'), { at: 0.3, size: 13, role: 'accent' });
        label(d, [240, 150], cap('Babool: better', 'बबूल: ठीक'), { at: 0.8, size: 13, role: 'primary' });
      },
      ['bitter', 'tree'],
    ),
    step(
      'tradition',
      cap('Brushing teeth comes from the Indian datun habit: twigs of neem, karanj and babool.', 'दाँत ब्रश करने का तरीका भारत की दातून परंपरा से आया है: नीम, करंज और बबूल की टहनियाँ।'),
      d => {
        DATUN_TREES.forEach((t, i) => {
          const x = 60 + i * 100;
          glyph(d, datun, { at: [x, 110], size: 36, start: i * 0.4, rotate: -30 });
          label(d, [x, 166], t, { at: i * 0.4 + 0.2, size: 14 });
        });
      },
      ['tree'],
      ask(
        cap('Which twig did Moyna find too bitter?', 'मोयना को कौन-सी दातून बहुत कड़वी लगी?'),
        TOO_BITTER,
        [cap('Babool', 'बबूल'), cap('Mango', 'आम')],
        cap('Neem was too bitter; babool tasted better.', 'नीम बहुत कड़वी थी; बबूल ठीक लगी।'),
        2,
      ),
    ),
  ],
};

const cleaner: Lesson = {
  id: 'c3-evs-ch9-cleaner',
  section: 'datun',
  title: cap('A home cleaner from peels', 'छिलकों से सफाई का घोल'),
  steps: [
    step(
      'need',
      cap(`You need peels of ${CLEANER.peels} oranges or lemons, ${CLEANER.cloves} cloves or 2–3 bay leaves (if you like), and ${CLEANER.vinegarCups} cups of white vinegar.`, `चाहिए: ${CLEANER.peels} संतरों या नींबुओं के छिलके, ${CLEANER.cloves} लौंग या 2–3 तेजपत्ते (चाहो तो), और ${CLEANER.vinegarCups} प्याले सफेद सिरका।`),
      d => {
        glyph(d, peel, { at: [60, 110], size: 34 });
        ([[160, 100], [172, 112], [150, 116], [166, 124]] as Pt[]).forEach((c, i) => d.line(c, [c[0] + 4, c[1] - 10], { stroke: 3, role: 'accent', at: 0.4 + i * 0.1 }));
        glyph(d, vesselOf('glass'), { at: [260, 140], size: 34, standing: true, start: 0.8 });
        label(d, [60, 170], cap('Peels', 'छिलके'), { at: 0.2, size: 13 });
        label(d, [160, 170], cap('Cloves', 'लौंग'), { at: 0.6, size: 13 });
        label(d, [260, 170], cap('Vinegar', 'सिरका'), { at: 1, size: 13 });
      },
      ['orange', 'lemon'],
    ),
    step(
      'wait',
      cap(`Put everything in a half-litre clear jar and close the lid. Keep it in the sun for about ${CLEANER.weeks} weeks. Shake it sometimes.`, `सब कुछ आधा लीटर के पारदर्शी डिब्बे में डालकर ढक्कन बंद करो। लगभग ${CLEANER.weeks} हफ्ते धूप में रखो। बीच-बीच में हिलाओ।`),
      d => {
        thing(d, 'sun', { at: [260, 50], size: 24 });
        d.rect([110, 90], [190, 190], { stroke: 3, fill: 'tint', fillOpacity: 0.4 });
        d.rect([104, 80], [196, 92], { stroke: 3, fill: 'accent', fillOpacity: 0.5 });
        ([[130, 160], [160, 150], [175, 172], [140, 130]] as Pt[]).forEach((c, i) => glyph(d, peel, { at: c, size: 12, start: 0.3 + i * 0.1 }));
        label(d, [150, 220], cap(`${CLEANER.weeks} weeks`, `${CLEANER.weeks} हफ्ते`), { at: 0.8, role: 'accent' });
      },
      ['sun'],
    ),
    step(
      'use',
      cap('Strain the liquid. Mix one cup of it in a bucket of water. Clean floors and bathrooms with it.', 'घोल को छान लो। एक प्याला घोल एक बाल्टी पानी में मिलाओ। इससे फर्श और बाथरूम साफ करो।'),
      d => {
        ground(d);
        glyph(d, vesselOf('bucket'), { at: [110, 196], size: 34, standing: true });
        label(d, [110, 222], cap('1 cup + 1 bucket', '1 प्याला + 1 बाल्टी'), { at: 0.4, size: 13 });
        person(d, { at: [230, 196], look: 'woman', height: 90, pose: 'bend', start: 0.6 });
        label(d, [240, 222], cap('Clean floor', 'साफ फर्श'), { at: 1, size: 13 });
      },
      ['bucket', 'floor'],
      ask(
        cap('How long does the jar stay in the sun?', 'डिब्बा कितने समय धूप में रहता है?'),
        cap('About two weeks', 'लगभग दो हफ्ते'),
        [cap('One hour', 'एक घंटा'), cap('One year', 'एक साल')],
        cap('Keep it in the sun for about two weeks, then strain it.', 'लगभग दो हफ्ते धूप में रखो, फिर छान लो।'),
        0,
      ),
    ),
  ],
};

const animalsClean: Lesson = {
  id: 'c3-evs-ch9-animals',
  section: 'datun',
  title: cap('Animals keep clean too', 'जानवर भी साफ रहते हैं'),
  steps: [
    step(
      'monkeys',
      cap('Monkeys sit and groom each other. This keeps their bodies free from insects.', 'बंदर बैठकर एक-दूसरे को साफ करते हैं। इससे उनके शरीर पर कीड़े नहीं रहते।'),
      d => {
        ground(d);
        glyph(d, monkey, { at: [120, 160], size: 40 });
        glyph(d, monkey, { at: [200, 160], size: 40, start: 0.4 });
        label(d, [160, 222], cap('Grooming', 'सफाई'), { at: 0.8, size: 13 });
      },
      ['monkey'],
    ),
    step(
      'birds',
      cap('Birds use their beaks to clean their feathers. Watch how animals near you keep clean.', 'पक्षी अपनी चोंच से अपने पंख साफ करते हैं। देखो, आस-पास के जीव कैसे साफ रहते हैं।'),
      d => {
        ground(d);
        animal(d, 'bird', { at: [160, 150], scale: 2 });
        label(d, [160, 222], cap('Cleaning feathers', 'पंख साफ करना'), { at: 0.6, size: 13 });
      },
      ['birds'],
      ask(
        cap('How do birds clean their feathers?', 'पक्षी अपने पंख कैसे साफ करते हैं?'),
        cap('With their beaks', 'अपनी चोंच से'),
        [cap('With soap', 'साबुन से'), cap('With a comb', 'कंघी से')],
        cap('Birds use their beaks to clean their feathers.', 'पक्षी अपनी चोंच से पंख साफ करते हैं।'),
        0,
      ),
    ),
  ],
};

const exercise: Lesson = {
  id: 'c3-evs-ch9-exercise',
  section: 'play',
  title: cap('Exercise is good', 'व्यायाम अच्छा है'),
  steps: [
    step(
      'breathe',
      cap('After running fast you breathe faster and deeper. Your cheeks may turn red. You feel warm and start to sweat.', 'तेज दौड़ने के बाद साँस तेज और गहरी चलती है। गाल थोड़े लाल हो सकते हैं। गर्मी लगती है और पसीना आता है।'),
      d => {
        ground(d);
        person(d, { at: [120, 196], look: 'boy', height: 96, pose: 'run' });
        person(d, { at: [220, 196], look: 'girl', height: 90, pose: 'run', phase: 0.6, start: 0.3 });
        label(d, [160, 40], cap('Fast breathing, warm, sweaty', 'तेज साँस, गर्मी, पसीना'), { at: 0.8, size: 13, role: 'accent' });
      },
      ['run', 'exercise'],
    ),
    step(
      'heart',
      cap('Exercise makes our heart work harder and better. Exercise is good for the body.', 'व्यायाम से हमारा दिल ज्यादा और बेहतर काम करता है। व्यायाम शरीर के लिए अच्छा है।'),
      d => {
        d.poly([...arc([140, 100], 24, 180, 360, 10), ...arc([184, 100], 24, 180, 360, 10), [162, 170]], { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 3, move: { at: 0.4, dur: 0.4, translate: [0, -4] } });
        label(d, [162, 210], cap('Heart', 'दिल'), { at: 0.6 });
      },
      ['exercise'],
    ),
    step(
      'moves',
      cap('Try these moves: walk like a duck, jump like a frog, run like a cat. Which do you like best?', 'ये करके देखो: बत्तख की तरह चलो, मेंढक की तरह फुदको, बिल्ली की तरह दौड़ो। कौन-सा सबसे अच्छा लगा?'),
      d => {
        ground(d);
        animal(d, 'bird', { at: [60, 180], scale: 0.9 });
        animal(d, 'frog', { at: [160, 180], scale: 0.9, start: 0.4 });
        animal(d, 'cat', { at: [260, 196], scale: 0.8, start: 0.8 });
        MOVES.forEach((m, i) => label(d, [60 + i * 100, 222], cap(`${m.move.en} like a ${m.animal.en.toLowerCase()}`, `${m.animal.hi} की तरह ${m.move.hi}`), { at: 0.2 + i * 0.4, size: 12 }));
      },
      ['duck', 'frog', 'cat', 'jump'],
      ask(
        cap('What happens after you run fast?', 'तेज दौड़ने के बाद क्या होता है?'),
        cap('You breathe faster', 'साँस तेज चलती है'),
        [cap('You feel cold', 'ठंड लगती है'), cap('You fall asleep', 'नींद आ जाती है')],
        cap('Running makes you breathe faster and deeper, and you feel warm.', 'दौड़ने से साँस तेज और गहरी चलती है और गर्मी लगती है।'),
        0,
      ),
    ),
  ],
};

const skipping: Lesson = {
  id: 'c3-evs-ch9-skip',
  section: 'play',
  title: cap('Skip and play', 'रस्सी कूदो, खेलो'),
  steps: [
    step(
      'count',
      cap('Take a skipping rope. Count as you jump. Who can jump the most times?', 'कूदने की रस्सी लो। कूदते समय गिनो। कौन सबसे ज्यादा बार कूद सकता है?'),
      d => {
        ground(d);
        person(d, { at: [120, 186], look: 'girl', height: 90, pose: 'jump' });
        d.path(arc([120, 140], 52, 0, 180, 14, 60), { role: 'accent', stroke: 2.5, at: 0.3 });
        [1, 2, 3, 4, 5].forEach(n => label(d, [200 + ((n - 1) % 5) * 22, 90], cap(`${n}`, `${n}`), { at: 0.4 + n * 0.25, size: 16, role: 'accent' }));
      },
      ['jump', 'play'],
    ),
    step(
      'join',
      cap(`After you skip ${SKIPS_BEFORE_FRIEND} times, a friend jumps in with you!`, `${SKIPS_BEFORE_FRIEND} बार कूदने के बाद एक दोस्त भी तुम्हारे साथ कूदने आ जाए!`),
      d => {
        ground(d);
        person(d, { at: [140, 186], look: 'girl', height: 90, pose: 'jump' });
        person(d, { at: [260, 196], look: 'boy', height: 86, pose: 'run', facing: 'left', start: 0.8, move: { at: 1, dur: 1, translate: [-80, 0] } });
        d.path(arc([150, 140], 60, 0, 180, 14, 60), { role: 'accent', stroke: 2.5, at: 0.3 });
        label(d, [60, 60], cap(`${SKIPS_BEFORE_FRIEND}!`, `${SKIPS_BEFORE_FRIEND}!`), { at: 0.6, size: 22, role: 'accent' });
      },
      ['jump', 'friend'],
    ),
    step(
      'grandmother',
      cap("Harpreet's grandmother has pain in her knees. She still walks around the house a little and loves to play chess with Harpreet.", 'हरप्रीत की दादी के घुटनों में दर्द है। फिर भी वे घर में थोड़ा चलती हैं और हरप्रीत के साथ शतरंज खेलना पसंद करती हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], look: 'woman', height: 96, pose: 'sit' });
        glyph(d, chessBoard, { at: [160, 150], size: 22, start: 0.4 });
        person(d, { at: [240, 196], look: 'boy', height: 76, pose: 'sit', facing: 'left', start: 0.6 });
        label(d, [70, 222], cap('Grandmother', 'दादी'), { at: 0.2, size: 13 });
        label(d, [250, 222], cap('Harpreet', 'हरप्रीत'), { at: 0.8, size: 13 });
        label(d, [160, 60], cap('Mind and body active', 'मन और शरीर सक्रिय'), { at: 1.2, size: 13, role: 'accent' });
      },
      ['grandmother', 'game'],
    ),
    step(
      'games',
      cap('Which games do you play outside? Cricket, football, kabaddi, kho-kho, hockey and tennis are some.', 'तुम बाहर कौन-से खेल खेलते हो? क्रिकेट, फुटबॉल, कबड्डी, खो-खो, हॉकी और टेनिस कुछ खेल हैं।'),
      d => {
        ground(d);
        thing(d, 'ball', { at: [60, 180], size: 14 });
        d.line([90, 196], [120, 130], { stroke: 5, role: 'accent', at: 0.3 });
        thing(d, 'goal', { at: [220, 196], size: 40, start: 0.6 });
        label(d, [90, 222], cap('Cricket', 'क्रिकेट'), { at: 0.4, size: 13 });
        label(d, [220, 222], cap('Football', 'फुटबॉल'), { at: 0.8, size: 13 });
      },
      ['cricket', 'football', 'kabaddi', 'hockey'],
      ask(
        cap("What does Harpreet's grandmother love to play?", 'हरप्रीत की दादी को क्या खेलना पसंद है?'),
        cap('Chess', 'शतरंज'),
        [cap('Football', 'फुटबॉल'), cap('Kabaddi', 'कबड्डी')],
        cap('Her knees hurt, so she plays chess and walks a little.', 'घुटनों में दर्द है, इसलिए वे शतरंज खेलती हैं और थोड़ा चलती हैं।'),
        0,
      ),
    ),
  ],
};

const safe: Lesson = {
  id: 'c3-evs-ch9-safe',
  section: 'safe',
  title: cap('Playing safely', 'सुरक्षित खेल'),
  steps: [
    step(
      'places',
      cap('Is it a safe place to play? A park and a schoolground are safe. A busy road, a roof without railings and a building site are not.', 'क्या यह खेलने की सुरक्षित जगह है? पार्क और विद्यालय का मैदान सुरक्षित हैं। सड़क, बिना रेलिंग की छत और निर्माण की जगह नहीं।'),
      d => {
        const spots: Pt[] = [[60, 70], [160, 70], [260, 70], [85, 170], [235, 170]];
        PLACES.forEach((p, i) => {
          const [x, y] = spots[i] ?? [160, 120];
          d.rect([x - 44, y - 40], [x + 44, y + 22], { stroke: 2, role: 'grid', at: i * 0.3 });
          mark(d, [x, y - 10], p.safe, i * 0.3 + 0.2);
          label(d, [x, y + 40], p.place, { at: i * 0.3 + 0.1, size: 12 });
        });
      },
      ['safe', 'park', 'road', 'roof'],
    ),
    step(
      'strangers',
      cap('There may be strangers in public places. Do not talk to them unless you are with an adult you trust.', 'सार्वजनिक जगहों पर अनजान लोग हो सकते हैं। किसी भरोसेमंद बड़े के साथ हुए बिना उनसे बात मत करो।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], look: 'adult', height: 96 });
        says(d, [96, 36], cap('Have some sweets.', 'कुछ मिठाई लो।'), 0.3);
        named(d, 230, cap('No, thank you.', 'नहीं, धन्यवाद।'), { look: 'girl', height: 84, facing: 'left', at: 0.6 });
        says(d, [236, 70], cap('No!', 'नहीं!'), 1, 60);
      },
      ['sweets', 'no', 'thank you'],
    ),
    step(
      'car',
      cap('A stranger says, "Get in the car." Say or sign "No, I know my way home." Never go with a stranger.', 'अनजान व्यक्ति कहता है, "गाड़ी में बैठो।" कहो या इशारे से बताओ, "नहीं, मुझे घर का रास्ता पता है।" अनजान के साथ कभी मत जाओ।'),
      d => {
        ground(d);
        glyph(d, car, { at: [80, 196], size: 50, standing: true });
        named(d, 240, cap('No!', 'नहीं!'), { look: 'boy', height: 86, facing: 'left', at: 0.5 });
        says(d, [240, 60], cap('I know my way home.', 'मुझे रास्ता पता है।'), 0.9, 130);
      },
      ['car', 'no'],
      ask(
        cap('Which place is safe for playing?', 'खेलने के लिए कौन-सी जगह सुरक्षित है?'),
        cap('A park', 'पार्क'),
        [cap('A busy road', 'भीड़ वाली सड़क'), cap('A building site', 'निर्माण की जगह')],
        cap('Parks and schoolgrounds are safe; busy roads and building sites are not.', 'पार्क और मैदान सुरक्षित हैं; सड़क और निर्माण की जगह नहीं।'),
        0,
      ),
    ),
  ],
};

const day: Lesson = {
  id: 'c3-evs-ch9-day',
  section: 'day',
  title: cap("Moyna's 24 hours", 'मोयना के 24 घंटे'),
  steps: [
    step(
      'circle',
      cap("A day has 24 hours. Moyna draws a circle with 24 slices, one for each hour. Each colour is one activity.", 'एक दिन में 24 घंटे होते हैं। मोयना 24 टुकड़ों वाला गोला बनाती है, हर घंटे का एक टुकड़ा। हर रंग एक काम है।'),
      d => {
        const c: Pt = [90, 120];
        let a = -90;
        MOYNA_DAY.forEach((m, i) => {
          const a1 = a + m.hours * 15;
          d.poly([c, ...arc(c, 76, a, a1, Math.max(2, m.hours * 2))], { stroke: 2, role: 'ink', fill: FILLS[i] ?? 'tint', fillOpacity: OPACITY[i] ?? 0.4, at: i * 0.2 });
          a = a1;
          const y = 34 + i * 24;
          d.rect([176, y - 10], [188, y + 2], { stroke: 1.5, fill: FILLS[i] ?? 'tint', fillOpacity: OPACITY[i] ?? 0.4, at: i * 0.2 });
          label(d, [196, y], cap(`${m.what.en} ${m.hours}`, `${m.what.hi} ${m.hours}`), { at: i * 0.2, size: 12, anchor: 'start' });
        });
      },
      ['hour', 'day', 'sleep'],
    ),
    step(
      'sleep',
      cap('Moyna sleeps 8 hours, studies 6 hours, and plays outside for 2 hours. Sleeping takes the biggest slice!', 'मोयना 8 घंटे सोती है, 6 घंटे पढ़ती है और 2 घंटे बाहर खेलती है। सोने का टुकड़ा सबसे बड़ा है!'),
      d => {
        const c: Pt = [160, 120];
        d.circle(c, 80, { stroke: 2, role: 'grid' });
        d.poly([c, ...arc(c, 80, -90, 30, 16)], { stroke: 2.5, fill: 'primary', fillOpacity: 0.5 });
        label(d, [196, 100], cap('Sleep 8', 'सोना 8'), { at: 0.4, size: 14 });
        label(d, [160, 222], cap('8 of 24 hours', '24 में से 8 घंटे'), { at: 0.8, role: 'accent' });
      },
      ['sleep', 'hour', 'study'],
      ask(
        cap('How many hours does Moyna sleep?', 'मोयना कितने घंटे सोती है?'),
        cap('8', '8'),
        [cap('2', '2'), cap('24', '24')],
        cap('She sleeps 8 of the 24 hours in a day.', 'वह दिन के 24 में से 8 घंटे सोती है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 9,
  topicId: 'class3.world.9',
  title: chapterTitle(3, 'evs', 9),
  sections: SECTIONS,
  lessons: [clean, routine, datunLesson, cleaner, animalsClean, exercise, skipping, safe, day],
};
