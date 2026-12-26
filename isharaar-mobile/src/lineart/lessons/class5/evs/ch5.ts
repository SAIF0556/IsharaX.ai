/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 5: Our Vibrant Country (हमारा जीवंत देश).
 * Book: Our Wondrous World, eeev105.pdf / ehev105.pdf. Lesson ids start with `c5-evs-ch5-`.
 * Test: __tests__/lineart/class5/evs/chapter5.test.ts.
 *
 * Book order: Republic Day in school and the flag, the parade, freedom and the Constitution, what a currency note
 * shows, the National Emblem and the Gir lions, national symbols, languages, garden and forest, headgear and helmets,
 * drums and music, dance forms, the spirit of togetherness, India's records, and the cultural fair project.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { G } from '@/lineart/gen/social/ch10-civics';
import { train } from '@/lineart/gen/social/ch7-9-kit';
import {
  arrow,
  ask,
  badge,
  cap,
  chakra,
  dhol,
  dustbin,
  headgear,
  jet,
  khanjira,
  label,
  lionFace,
  mango,
  mridangam,
  nagara,
  panel,
  peacock,
  rocket,
  spectacles,
  speech,
  tick,
  tiger,
  tricolour,
} from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 75: what each part of the National Flag stands for, top to bottom. */
export const FLAG = [
  { part: cap('Saffron (top)', 'केसरिया (ऊपर)'), means: cap('Strength and courage', 'शक्ति और साहस') },
  { part: cap('White (middle)', 'सफ़ेद (बीच में)'), means: cap('Peace and truth', 'शांति और सत्य') },
  { part: cap('Blue chakra', 'नीला चक्र'), means: cap('Duty (dharma)', 'कर्तव्य (धर्म)') },
  { part: cap('Green (bottom)', 'हरा (नीचे)'), means: cap('Growth and prosperity', 'वृद्धि और समृद्धि') },
] as const;

/** Page 79: India became free in 1947 and began to follow the Constitution on 26 January 1950. */
export const FREEDOM_YEAR = 1947;
export const REPUBLIC_YEAR = 1950;

/** Activity 5: one word (mango) in some languages. Tamil is the book's example; the others are ours. */
export const MANGO = [
  { lang: cap('Hindi', 'हिंदी'), word: cap('Aam', 'आम') },
  { lang: cap('Tamil', 'तमिल'), word: cap('Mampalam', 'मांपलम') },
  { lang: cap('Telugu', 'तेलुगु'), word: cap('Mamidi', 'मामिडि') },
  { lang: cap('Marathi', 'मराठी'), word: cap('Amba', 'आंबा') },
  { lang: cap('Bengali', 'बांग्ला'), word: cap('Aam', 'आम') },
] as const;

/** Activity 7: some dance forms and the states they come from (the book shows unnamed dancers; names are ours). */
export const DANCES = [
  { dance: cap('Bharatanatyam', 'भरतनाट्यम'), state: cap('Tamil Nadu', 'तमिलनाडु') },
  { dance: cap('Kathakali', 'कथकली'), state: cap('Kerala', 'केरल') },
  { dance: cap('Odissi', 'ओडिसी'), state: cap('Odisha', 'ओडिशा') },
  { dance: cap('Manipuri', 'मणिपुरी'), state: cap('Manipur', 'मणिपुर') },
] as const;

/** Margin facts. */
export const STATUE_OF_UNITY_M = 182;
export const STADIUM_SEATS = 132000;

const SECTIONS: Section[] = [
  { id: 'day', title: cap('A special day in school', 'विद्यालय में एक विशेष दिवस'), ref: '5' },
  { id: 'symbols', title: cap('Notes and symbols', 'नोट और प्रतीक'), ref: '5' },
  { id: 'culture', title: cap('Our vibrant culture', 'हमारी जीवंत संस्कृति'), ref: '5' },
  { id: 'together', title: cap('Spirit of togetherness', 'एकजुटता की भावना'), ref: '5' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A flag on a pole standing on y at x. */
function flagPole(d: Draw, x: number, y: number, h: number, at = d.t): void {
  d.line([x, y], [x, y - h], { stroke: 3, at });
  tricolour(d, [x, y - h], [x + h * 0.45, y - h + h * 0.3], { at: at + 0.3 });
}

/** A currency note from a (top left) of width w: value, a portrait, a see-through window and a language panel. */
function note(d: Draw, a: Pt, w: number, at = d.t): void {
  const h = w * 0.48;
  d.rect(a, [a[0] + w, a[1] + h], { stroke: 2.5, fill: 'tint', fillOpacity: 0.4, at });
  d.text([a[0] + 26, a[1] + 22], '₹10', { size: 14, at });
  d.circle([a[0] + w * 0.62, a[1] + h * 0.5], h * 0.28, { stroke: 2, at: at + 0.2 });
  glyph(d, spectacles, { at: [a[0] + w * 0.62, a[1] + h * 0.47], size: h * 0.12, start: at + 0.3 });
  d.circle([a[0] + w * 0.25, a[1] + h * 0.58], h * 0.2, { stroke: 1.5, dash: true, role: 'grid', at: at + 0.4 });
  for (let i = 0; i < 4; i++) d.line([a[0] + w * 0.84, a[1] + 14 + i * 9], [a[0] + w - 8, a[1] + 14 + i * 9], { role: 'grid', stroke: 2, at: at + 0.5 });
}

/** A labelled dancer: a person in a dance pose with the dance and state written under. */
function dancer(d: Draw, x: number, name: Bi, state: Bi, at: number, pose: 'armsUp' | 'wave' | 'point' | 'jump', look: 'boy' | 'girl'): void {
  person(d, { at: [x, 170], look, height: 80, pose, start: at });
  label(d, [x, 192], name, { size: 12, at: at + 0.2 });
  label(d, [x, 210], state, { size: 12, at: at + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// A special day in school

const republicDay: Lesson = {
  id: 'c5-evs-ch5-republic-day',
  section: 'day',
  title: cap('Republic Day in school', 'विद्यालय में गणतंत्र दिवस'),
  steps: [
    step(
      'hoist',
      cap('On 26 January, children stand in lines round the flagpole. The head teacher pulls the rope and the folded flag opens out.', '26 जनवरी को बच्चे ध्वज-स्तंभ के चारों ओर पंक्तियों में खड़े होते हैं। प्रधानाध्यापक डोरी खींचते हैं और समेटा ध्वज खुल जाता है।'),
      d => {
        ground(d);
        flagPole(d, 160, 196, 150, 0.8);
        person(d, { at: [130, 196], look: 'adult', height: 100, pose: 'hold', start: 0.2 });
        [40, 70, 240, 270].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', height: 70, start: 0.3 + i * 0.1 }));
        ([[100, 194], [200, 194], [215, 194]] as Pt[]).forEach((c, i) => thing(d, 'flower', { at: c, size: 10, start: 0.4 + i * 0.1 }));
      },
      ['flag', 'republic', 'school'],
    ),
    step(
      'colours',
      cap('Each part of the flag has a meaning: saffron for strength and courage, white for peace and truth, the chakra for duty, green for growth.', 'ध्वज के हर भाग का अर्थ है: केसरिया शक्ति और साहस, सफ़ेद शांति और सत्य, चक्र कर्तव्य, और हरा वृद्धि दर्शाता है।'),
      d => {
        tricolour(d, [24, 40], [134, 190]);
        FLAG.forEach((f, i) => {
          const y = [65, 105, 135, 175][i] ?? 0;
          d.line([138, y - 4], [158, y - 4], { role: 'grid', stroke: 1.5, at: 0.4 + i * 0.3 });
          label(d, [162, y - 8], f.part, { anchor: 'start', size: 12, at: 0.4 + i * 0.3 });
          label(d, [162, y + 6], f.means, { anchor: 'start', size: 12, at: 0.5 + i * 0.3 });
        });
      },
      ['flag', 'strength', 'truth', 'green'],
      ask(
        cap('What does the white band of the flag stand for?', 'ध्वज की सफ़ेद पट्टी किसका प्रतीक है?'),
        cap('Peace and truth', 'शांति और सत्य'),
        [cap('Growth', 'वृद्धि'), cap('Courage', 'साहस')],
        cap('Saffron is for strength and courage; green is for growth and prosperity.', 'केसरिया शक्ति और साहस का, हरा वृद्धि और समृद्धि का प्रतीक है।'),
        1,
      ),
    ),
    step(
      'anthem',
      cap('All stand straight for the National Anthem. It names mountains like the Vindhyas and the Himalaya, and rivers like the Ganga and Yamuna.', 'राष्ट्रगान के समय सब सीधे खड़े होते हैं। इसमें विंध्य और हिमाचल जैसे पर्वत और गंगा, यमुना जैसी नदियों के नाम आते हैं।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        thing(d, 'mountain', { at: [86, 110], size: 60 });
        label(d, [86, 214], cap('Vindhya, Himalaya', 'विंध्य, हिमाचल'), { size: 13, at: 0.3 });
        panel(d, [164, 30], [304, 190], { at: 0.6 });
        thing(d, 'river', { at: [234, 110], size: 60, start: 0.6 });
        label(d, [234, 214], cap('Ganga, Yamuna', 'गंगा, यमुना'), { size: 13, at: 0.9 });
      },
      ['mountain', 'river', 'proud'],
    ),
  ],
};

const parade: Lesson = {
  id: 'c5-evs-ch5-parade',
  section: 'day',
  title: cap('The parade in New Delhi', 'नई दिल्ली की परेड'),
  steps: [
    step(
      'forces',
      cap('On Republic Day, a big parade takes place in New Delhi. The Army, Navy and Air Force march past, and fighter jets fly overhead.', 'गणतंत्र दिवस पर नई दिल्ली में बड़ी परेड होती है। थल सेना, नौसेना और वायु सेना कदम मिलाकर चलती हैं, और लड़ाकू विमान ऊपर उड़ते हैं।'),
      d => {
        ([[80, 50], [150, 36], [220, 50]] as Pt[]).forEach((c, i) => glyph(d, jet, { at: c, size: 22, start: i * 0.2, move: { at: 0.6, dur: 1.4, translate: [40, 0] } }));
        ground(d);
        [70, 120, 170, 220, 270].forEach((x, i) => person(d, { at: [x, 196], look: 'adult', height: 90, pose: 'walk', phase: i % 2 ? 0.5 : 0, start: 0.8 + i * 0.1 }));
      },
      ['parade', 'army', 'navy', 'jet'],
    ),
    step(
      'tableaux',
      cap('Each state sends a tableau: a decorated float that shows something special about that state, like a festival, a craft or a dance.', 'हर राज्य एक झाँकी भेजता है: सजी हुई गाड़ी, जो उस राज्य की कोई ख़ास बात दिखाती है, जैसे कोई त्योहार, शिल्प या नृत्य।'),
      d => {
        ground(d);
        d.rect([50, 140], [270, 182], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5 });
        [80, 140, 200, 250].forEach(x => d.circle([x, 188], 8, { stroke: 2.5 }));
        person(d, { at: [110, 140], look: 'girl', height: 60, pose: 'armsUp', start: 0.4 });
        glyph(d, peacock, { at: [210, 140], size: 34, standing: true, start: 0.7 });
        label(d, [160, 166], cap('State tableau', 'राज्य की झाँकी'), { size: 13, at: 1 });
      },
      ['parade', 'state', 'festival'],
      ask(
        cap('What is a state tableau?', 'राज्य की झाँकी क्या है?'),
        cap('A decorated float', 'सजी हुई गाड़ी'),
        [cap('A fighter jet', 'लड़ाकू विमान'), cap('A school rule', 'विद्यालय का नियम')],
        cap('It shows something special about one state.', 'यह किसी राज्य की ख़ास बात दिखाती है।'),
        0,
      ),
    ),
  ],
};

const constitution: Lesson = {
  id: 'c5-evs-ch5-constitution',
  section: 'day',
  title: cap('Why 26 January?', '26 जनवरी ही क्यों?'),
  steps: [
    step(
      'free',
      cap(`India became free on 15 August ${FREEDOM_YEAR}. Before that, we could not make our own decisions. Many brave people worked hard for freedom.`, `भारत 15 अगस्त ${FREEDOM_YEAR} को स्वतंत्र हुआ। उससे पहले हम अपने निर्णय ख़ुद नहीं ले सकते थे। बहुत-से वीर लोगों ने आज़ादी के लिए संघर्ष किया।`),
      d => {
        flagPole(d, 140, 200, 150);
        ground(d, 200);
        label(d, [160, 226], cap(`15 August ${FREEDOM_YEAR}`, `15 अगस्त ${FREEDOM_YEAR}`), { at: 0.8 });
      },
      ['freedom', 'india', 'flag'],
    ),
    step(
      'rules',
      cap('Priya asks: now that we are free, can everyone do as they like? The teacher says a country, like a school, needs rules to keep all safe.', 'प्रिया पूछती है: आज़ाद हैं तो क्या हर कोई मनमानी कर सकता है? शिक्षिका कहती हैं कि विद्यालय की तरह देश को भी सबकी सुरक्षा के लिए नियम चाहिए।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], look: 'girl', height: 90, pose: 'say' });
        person(d, { at: [230, 196], look: 'woman', height: 104, facing: 'left', pose: 'point', start: 0.5 });
        speech(d, [90, 60], 130, cap('No rules at all?', 'कोई नियम नहीं?'), [92, 96], { at: 0.3 });
        speech(d, [225, 30], 150, cap('Rules keep us safe', 'नियम हमें सुरक्षित रखते हैं'), [228, 76], { at: 0.9 });
      },
      ['rule', 'safe', 'teacher'],
    ),
    step(
      'book',
      cap(`On 26 January ${REPUBLIC_YEAR}, India began to follow the Constitution, a special book of rules. So we celebrate Republic Day on that date.`, `26 जनवरी ${REPUBLIC_YEAR} को भारत ने संविधान, यानी नियमों की विशेष पुस्तक, को अपनाया। इसलिए हम उस दिन गणतंत्र दिवस मनाते हैं।`),
      d => {
        label(d, [70, 60], cap(String(FREEDOM_YEAR), String(FREEDOM_YEAR)), { size: 16 });
        label(d, [70, 80], cap('Freedom', 'स्वतंत्रता'), { size: 13 });
        arrow(d, [110, 64], [200, 64], { at: 0.4 });
        label(d, [250, 60], cap(String(REPUBLIC_YEAR), String(REPUBLIC_YEAR)), { size: 16, at: 0.6 });
        label(d, [250, 80], cap('Constitution', 'संविधान'), { size: 13, at: 0.6 });
        thing(d, 'book', { at: [160, 160], size: 60, start: 1 });
      },
      ['constitution', 'republic', 'rule'],
      ask(
        cap('Why is Republic Day on 26 January?', 'गणतंत्र दिवस 26 जनवरी को क्यों है?'),
        cap('The Constitution began then', 'उस दिन संविधान लागू हुआ'),
        [cap('India became free then', 'उस दिन आज़ादी मिली'), cap('It is a harvest day', 'यह फ़सल का दिन है')],
        cap(`Freedom came on 15 August ${FREEDOM_YEAR}; the Constitution on 26 January ${REPUBLIC_YEAR}.`, `आज़ादी 15 अगस्त ${FREEDOM_YEAR} को मिली; संविधान 26 जनवरी ${REPUBLIC_YEAR} को लागू हुआ।`),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Notes and symbols

const currency: Lesson = {
  id: 'c5-evs-ch5-currency',
  section: 'symbols',
  title: cap('India on a currency note', 'मुद्रा नोट पर भारत'),
  steps: [
    step(
      'look',
      cap('Look closely at a note. You can find its value and colour, a monument, symbols, and its value written in many Indian languages.', 'किसी नोट को ध्यान से देखो। उसमें उसका मूल्य, रंग, कोई स्मारक, प्रतीक, और कई भारतीय भाषाओं में लिखा मूल्य मिलता है।'),
      d => {
        note(d, [40, 50], 240);
        label(d, [66, 196], cap('Value', 'मूल्य'), { size: 12, at: 1 });
        d.line([66, 184], [66, 80], { role: 'grid', stroke: 1.5, at: 1 });
        label(d, [262, 196], cap('Languages', 'भाषाएँ'), { size: 12, at: 1.2 });
        d.line([262, 184], [262, 98], { role: 'grid', stroke: 1.5, at: 1.2 });
      },
      ['language', 'symbol'],
    ),
    step(
      'light',
      cap('Every note shows Mahatma Gandhi. Hold it up to the light and a second, smaller picture of him appears in a clear patch.', 'हर नोट पर महात्मा गांधी का चित्र है। उसे रोशनी की ओर पकड़ो, तो एक साफ़ हिस्से में उनका दूसरा, छोटा चित्र दिखता है।'),
      d => {
        thing(d, 'sun', { at: [280, 40], size: 20 });
        note(d, [40, 70], 200, 0.2);
        d.circle([90, 126], 12, { role: 'accent', stroke: 2.5, at: 1 });
        arrow(d, [90, 200], [90, 150], { at: 1.2 });
        label(d, [90, 222], cap('Hidden picture', 'छिपा चित्र'), { size: 13, at: 1.2 });
      },
      ['light', 'see'],
    ),
    step(
      'glasses',
      cap('Tiny round spectacles on the note are the symbol of the Swachh Bharat Abhiyan. Gandhi ji wanted everyone to keep their surroundings clean.', 'नोट पर छोटा गोल चश्मा स्वच्छ भारत अभियान का प्रतीक है। गांधीजी चाहते थे कि हर कोई अपना आस-पास साफ़ रखे।'),
      d => {
        glyph(d, spectacles, { at: [160, 90], size: 60 });
        label(d, [160, 160], cap('Swachh Bharat', 'स्वच्छ भारत'), { size: 16, at: 0.6 });
        glyph(d, dustbin('primary'), { at: [80, 220], size: 26, standing: true, start: 1 });
        thing(d, 'bucket', { at: [240, 200], size: 24, start: 1.1 });
      },
      ['spectacles', 'symbol'],
    ),
    step(
      'touch',
      cap('Some notes have raised prints. People who cannot see well can feel the marks with their fingers to tell one note from another.', 'कुछ नोटों पर उभरी छपाई होती है। जो ठीक से देख नहीं पाते, वे उँगलियों से निशान छूकर नोट पहचान सकते हैं।'),
      d => {
        note(d, [60, 50], 200);
        ([[86, 128], [86, 138], [86, 148]] as Pt[]).forEach((c, i) => d.circle(c, 3, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.5 + i * 0.1 }));
        arrow(d, [150, 196], [96, 150], { at: 0.9 });
        label(d, [210, 206], cap('Feel the marks', 'निशान छुओ'), { at: 1.1 });
      },
      ['touch', 'feel'],
      ask(
        cap('How do raised prints help?', 'उभरी छपाई कैसे मदद करती है?'),
        cap('Notes can be told apart by touch', 'छूकर नोट पहचाने जाते हैं'),
        [cap('Notes become heavier', 'नोट भारी हो जाते हैं'), cap('Notes shine at night', 'नोट रात में चमकते हैं')],
        cap('People with low vision feel the marks to know the note.', 'कम देखने वाले लोग निशान छूकर नोट पहचानते हैं।'),
        0,
      ),
    ),
  ],
};

const emblem: Lesson = {
  id: 'c5-evs-ch5-emblem',
  section: 'symbols',
  title: cap('The National Emblem', 'राष्ट्रीय प्रतीक'),
  steps: [
    step(
      'lions',
      cap('The National Emblem shows three lions on a round base, with the Ashoka Chakra below them. It stands for strength, courage and confidence.', 'राष्ट्रीय प्रतीक में गोल आधार पर तीन शेर हैं, और उनके नीचे अशोक चक्र है। यह शक्ति, साहस और आत्मविश्वास दर्शाता है।'),
      d => {
        [110, 160, 210].forEach((x, i) => glyph(d, lionFace, { at: [x, 90], size: 26, start: i * 0.2 }));
        d.rect([90, 122], [230, 150], { stroke: 2.5, at: 0.6 });
        glyph(d, chakra, { at: [160, 136], size: 11, start: 0.8 });
        label(d, [160, 190], cap('Strength, courage, confidence', 'शक्ति, साहस, आत्मविश्वास'), { at: 1.1 });
      },
      ['lion', 'symbol', 'strength'],
    ),
    step(
      'gir',
      cap('Lions once roamed much of India. About 150 years ago only a few dozen were left. Now several hundred live in the Gir forests of Gujarat.', 'कभी शेर भारत के बड़े भाग में घूमते थे। लगभग 150 वर्ष पहले कुछ दर्जन ही बचे थे। आज गुजरात के गिर वनों में कई सौ शेर रहते हैं।'),
      d => {
        panel(d, [16, 30], [156, 180]);
        for (let i = 0; i < 4; i++) glyph(d, lionFace, { at: [56 + (i % 2) * 60, 80 + Math.floor(i / 2) * 50], size: 14, start: i * 0.1 });
        label(d, [86, 204], cap('Then: a few dozen', 'तब: कुछ दर्जन'), { size: 13, at: 0.4 });
        panel(d, [164, 30], [304, 180], { at: 0.8 });
        for (let i = 0; i < 12; i++) glyph(d, lionFace, { at: [186 + (i % 4) * 32, 60 + Math.floor(i / 4) * 44], size: 12, start: 0.9 + i * 0.05 });
        label(d, [234, 204], cap('Now: several hundred', 'अब: कई सौ'), { size: 13, at: 1.6 });
      },
      ['lion', 'forest'],
      ask(
        cap('Where do wild lions live in India today?', 'आज भारत में जंगली शेर कहाँ रहते हैं?'),
        cap('Gir forests, Gujarat', 'गिर वन, गुजरात'),
        [cap('Every forest', 'हर जंगल'), cap('Only in zoos', 'केवल चिड़ियाघर')],
        cap('Careful protection helped their numbers grow again.', 'सावधानी से बचाने पर उनकी संख्या फिर बढ़ी।'),
        2,
      ),
    ),
    step(
      'design',
      cap('Design an emblem for your school. Choose a symbol, a few words, shapes and colours that carry your school’s message.', 'अपने विद्यालय का प्रतीक बनाओ। ऐसे चिह्न, शब्द, आकार और रंग चुनो जो विद्यालय का संदेश दें।'),
      d => {
        d.poly([[100, 30], [220, 30], [220, 120], [160, 180], [100, 120]], { stroke: 3 });
        thing(d, 'book', { at: [160, 70], size: 34, start: 0.4 });
        thing(d, 'plant', { at: [160, 140], size: 30, start: 0.7 });
        label(d, [160, 214], cap('Learn and grow', 'सीखो और बढ़ो'), { at: 1 });
      },
      ['symbol', 'school'],
    ),
  ],
};

const symbols: Lesson = {
  id: 'c5-evs-ch5-symbols',
  section: 'symbols',
  title: cap('National animal and bird', 'राष्ट्रीय पशु और पक्षी'),
  steps: [
    step(
      'tiger',
      cap('Riddle: I wear orange with bold black stripes and walk in deep, old forests. Who am I? The tiger, our national animal.', 'पहेली: मैं काली धारियों वाला नारंगी कोट पहनता हूँ और घने, पुराने जंगलों में घूमता हूँ। मैं कौन? बाघ, हमारा राष्ट्रीय पशु।'),
      d => {
        ground(d);
        ([[40, 196], [280, 196]] as Pt[]).forEach((c, i) => thing(d, 'tree', { at: c, size: 50, start: i * 0.1 }));
        glyph(d, tiger, { at: [160, 196], size: 60, standing: true, start: 0.4 });
        label(d, [160, 226], cap('National animal', 'राष्ट्रीय पशु'), { at: 1 });
      },
      ['forest', 'orange', 'strength'],
    ),
    step(
      'peacock',
      cap('Riddle: I dance in the rain, with bright green and blue feathers and a crown on my head. Who am I? The peacock, our national bird.', 'पहेली: मैं बारिश में नाचता हूँ, मेरे चमकीले हरे-नीले पंख हैं और सिर पर मुकुट है। मैं कौन? मोर, हमारा राष्ट्रीय पक्षी।'),
      d => {
        ground(d);
        thing(d, 'cloud', { at: [70, 46], size: 30 });
        ([[56, 76], [76, 80], [96, 76]] as Pt[]).forEach(([x, y], i) => d.line([x, y], [x - 4, y + 16], { role: 'primary', stroke: 2.5, at: 0.2 + i * 0.1 }));
        glyph(d, peacock, { at: [180, 196], size: 80, standing: true, start: 0.4 });
        label(d, [180, 226], cap('National bird', 'राष्ट्रीय पक्षी'), { at: 1 });
      },
      ['peacock', 'green', 'blue'],
      ask(
        cap('Which is India’s national bird?', 'भारत का राष्ट्रीय पक्षी कौन-सा है?'),
        cap('Peacock', 'मोर'),
        [cap('Sparrow', 'गौरैया'), cap('Parrot', 'तोता')],
        cap('The peacock has a crown and spreads its tail when it dances.', 'मोर के सिर पर मुकुट है और नाचते समय वह पूँछ फैलाता है।'),
        1,
      ),
    ),
    step(
      'state',
      cap('Every state has its own symbols too: a state animal, bird, tree and flower. Find out your state’s symbols with your teacher.', 'हर राज्य के भी अपने प्रतीक हैं: राज्य पशु, पक्षी, पेड़ और फूल। शिक्षक की मदद से अपने राज्य के प्रतीक पता करो।'),
      d => {
        const items: [Bi, (c: Pt, at: number) => void][] = [
          [cap('Animal', 'पशु'), (c, at) => animal(d, 'elephant', { at: [c[0], c[1] + 20], scale: 0.9, start: at })],
          [cap('Bird', 'पक्षी'), (c, at) => animal(d, 'bird', { at: c, scale: 1.2, start: at })],
          [cap('Tree', 'पेड़'), (c, at) => thing(d, 'tree', { at: [c[0], c[1] + 24], size: 36, start: at })],
          [cap('Flower', 'फूल'), (c, at) => thing(d, 'flower', { at: c, size: 22, start: at })],
        ];
        items.forEach(([name, draw], i) => {
          const c: Pt = [50 + i * 74, 110];
          draw(c, i * 0.3);
          label(d, [c[0], 170], name, { at: i * 0.3 + 0.2 });
        });
        label(d, [160, 210], cap('State symbols: ?', 'राज्य के प्रतीक: ?'), { at: 1.4 });
      },
      ['state', 'symbol', 'flower', 'tree'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Our vibrant culture

const languages: Lesson = {
  id: 'c5-evs-ch5-languages',
  section: 'culture',
  title: cap('Many languages', 'अनेक भाषाएँ'),
  steps: [
    step(
      'thousand',
      cap('More than a thousand languages are used across India. Each one has its own history and its own stories.', 'भारत में एक हज़ार से भी ज़्यादा भाषाएँ प्रयोग होती हैं। हर भाषा का अपना इतिहास और अपनी कहानियाँ हैं।'),
      d => {
        const words: Bi[] = [cap('Namaste', 'नमस्ते'), cap('Vanakkam', 'वणक्कम'), cap('Nomoskar', 'नमोस्कार'), cap('Namaskara', 'नमस्कार'), cap('Sat Sri Akal', 'सत श्री अकाल')];
        ([[70, 50], [240, 50], [70, 120], [240, 120], [160, 86]] as Pt[]).forEach((c, i) => speech(d, c, 110, words[i] ?? cap('', ''), [c[0], c[1] + 30], { at: i * 0.2 }));
        label(d, [160, 200], cap('1000+ languages', '1000+ भाषाएँ'), { size: 16, at: 1.2 });
      },
      ['language', 'india'],
    ),
    step(
      'mango',
      cap('One fruit, many names. A mango is aam in Hindi, mampalam in Tamil, mamidi in Telugu and amba in Marathi.', 'एक फल, कई नाम। हिंदी में आम, तमिल में मांपलम, तेलुगु में मामिडि और मराठी में आंबा।'),
      d => {
        glyph(d, mango, { at: [160, 120], size: 40 });
        const spots: Pt[] = [[60, 50], [260, 50], [60, 190], [260, 190], [160, 210]];
        MANGO.forEach((m, i) => {
          const c = spots[i] ?? [0, 0];
          label(d, [c[0], c[1] - 8], m.lang, { size: 12, at: 0.4 + i * 0.3 });
          label(d, [c[0], c[1] + 10], m.word, { size: 15, at: 0.5 + i * 0.3 });
        });
      },
      ['mango', 'language'],
      ask(
        cap('What is a mango called in Tamil?', 'तमिल में आम को क्या कहते हैं?'),
        cap('Mampalam', 'मांपलम'),
        [cap('Amba', 'आंबा'), cap('Mamidi', 'मामिडि')],
        cap('Amba is Marathi and mamidi is Telugu.', 'आंबा मराठी है और मामिडि तेलुगु।'),
        2,
      ),
    ),
    step(
      'sign',
      cap('Indian Sign Language is a language of India too, used by Deaf people. Apps can also help us read and learn other languages.', 'भारतीय सांकेतिक भाषा भी भारत की एक भाषा है, जिसे बधिर लोग प्रयोग करते हैं। ऐप भी दूसरी भाषाएँ सीखने में मदद करते हैं।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], look: 'girl', height: 96, pose: 'wave' });
        person(d, { at: [180, 196], look: 'boy', height: 96, pose: 'wave', facing: 'left', start: 0.3 });
        glyph(d, G.phone, { at: [270, 120], size: 34, start: 0.8 });
      },
      ['sign', 'deaf', 'language', 'phone'],
    ),
  ],
};

const gardenForest: Lesson = {
  id: 'c5-evs-ch5-garden-forest',
  section: 'culture',
  title: cap('Garden and forest', 'उपवन और वन'),
  steps: [
    step(
      'compare',
      cap('A garden often has few kinds of plants and needs constant watering and care. A forest has many kinds of plants, animals, birds and insects.', 'उपवन में अक्सर कम प्रकार के पौधे होते हैं और उसे हमेशा पानी और देखभाल चाहिए। वन में अनेक प्रकार के पौधे, पशु, पक्षी और कीट होते हैं।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        [46, 86, 126].forEach((x, i) => thing(d, 'flower', { at: [x, 160], size: 20, start: i * 0.1 }));
        thing(d, 'bucket', { at: [86, 80], size: 26, start: 0.3 });
        label(d, [86, 214], cap('Garden', 'उपवन'), { at: 0.4 });
        panel(d, [164, 30], [304, 190], { at: 0.6 });
        ([[190, 180], [234, 170], [280, 180]] as Pt[]).forEach((c, i) => thing(d, 'tree', { at: c, size: 40 + i * 4, start: 0.6 + i * 0.1 }));
        animal(d, 'bird', { at: [214, 60], scale: 0.9, start: 1 });
        animal(d, 'butterfly', { at: [270, 70], scale: 0.9, start: 1.1 });
        label(d, [234, 214], cap('Forest', 'वन'), { at: 1.2 });
      },
      ['garden', 'forest', 'different'],
    ),
    step(
      'stronger',
      cap('In a forest, the many different living things help it care for itself and grow stronger. Diversity makes our country strong in the same way.', 'वन में सभी अलग-अलग जीव उसे अपनी देखभाल करने और मज़बूत बनने में मदद करते हैं। इसी तरह विविधता हमारे देश को मज़बूत बनाती है।'),
      d => {
        ground(d);
        ([[40, 196], [100, 196], [220, 196], [280, 196]] as Pt[]).forEach((c, i) => thing(d, 'tree', { at: c, size: 50 + (i % 2) * 14, start: i * 0.15 }));
        animal(d, 'elephant', { at: [160, 196], scale: 1, start: 0.8 });
        animal(d, 'bird', { at: [230, 70], scale: 1, start: 1 });
      },
      ['forest', 'different', 'together'],
      ask(
        cap('Which one looks after itself better?', 'कौन अपनी देखभाल बेहतर करता है?'),
        cap('A forest with many kinds of life', 'अनेक जीवों वाला वन'),
        [cap('A garden of one plant', 'एक पौधे वाला उपवन'), cap('Both the same', 'दोनों एक-से')],
        cap('Many different living things support each other.', 'अनेक अलग-अलग जीव एक-दूसरे का साथ देते हैं।'),
        0,
      ),
    ),
  ],
};

const headgearLesson: Lesson = {
  id: 'c5-evs-ch5-headgear',
  section: 'culture',
  title: cap('What we wear on our heads', 'सिर पर क्या पहनते हैं'),
  steps: [
    step(
      'kinds',
      cap('A bright saafa or pagri is worn by men in Rajasthan; a topi is worn in Himachal Pradesh. What is on your head can hint at your home.', 'राजस्थान में पुरुष रंग-बिरंगा साफ़ा या पगड़ी पहनते हैं। हिमाचल प्रदेश में लोग टोपी पहनते हैं। सिर का पहनावा बताता है कि कोई कहाँ से है।'),
      d => {
        glyph(d, headgear('pagri'), { at: [90, 110], size: 56 });
        label(d, [90, 196], cap('Pagri: Rajasthan', 'पगड़ी: राजस्थान'), { size: 13, at: 0.4 });
        glyph(d, headgear('topi'), { at: [230, 110], size: 56, start: 0.6 });
        label(d, [230, 196], cap('Topi: Himachal', 'टोपी: हिमाचल'), { size: 13, at: 1 });
      },
      ['turban', 'cap', 'state'],
    ),
    step(
      'meaning',
      cap('Headgear can also tell what someone believes or does for work. It is a sign of tradition and honour at weddings and on special days.', 'सिर का पहनावा किसी की आस्था या काम भी बता सकता है। शादियों और ख़ास अवसरों पर यह परंपरा और सम्मान का प्रतीक है।'),
      d => {
        glyph(d, headgear('pagri'), { at: [70, 110], size: 50 });
        glyph(d, headgear('topi'), { at: [160, 110], size: 50, start: 0.3 });
        glyph(d, headgear('hardhat'), { at: [250, 110], size: 50, start: 0.6 });
        label(d, [70, 186], cap('Wedding', 'शादी'), { size: 13, at: 0.2 });
        label(d, [160, 186], cap('Festival', 'त्योहार'), { size: 13, at: 0.5 });
        label(d, [250, 186], cap('Work', 'काम'), { size: 13, at: 0.8 });
      },
      ['wedding', 'turban', 'culture'],
    ),
    step(
      'helmets',
      cap('Some headgear protects. Soldiers, builders and miners wear helmets at work. Riders of scooters, motorbikes and cycles need helmets too.', 'कुछ पहनावे सुरक्षा देते हैं। सैनिक, निर्माण-कर्मी और खनिक काम पर हेलमेट पहनते हैं। स्कूटर, मोटरसाइकिल और साइकिल सवारों को भी हेलमेट चाहिए।'),
      d => {
        glyph(d, headgear('hardhat'), { at: [80, 100], size: 50 });
        label(d, [80, 180], cap('Builder', 'निर्माण-कर्मी'), { size: 13, at: 0.4 });
        glyph(d, headgear('helmet'), { at: [240, 100], size: 50, start: 0.6 });
        label(d, [240, 180], cap('Rider', 'सवार'), { size: 13, at: 1 });
        tick(d, [160, 100], { at: 1.2 });
      },
      ['helmet', 'cycle', 'soldier'],
      ask(
        cap('Why do riders of two-wheelers wear helmets?', 'दोपहिया चलाने वाले हेलमेट क्यों पहनते हैं?'),
        cap('To protect the head', 'सिर की रक्षा के लिए'),
        [cap('To look taller', 'लंबा दिखने के लिए'), cap('To keep warm only', 'केवल गर्मी के लिए')],
        cap('A helmet helps prevent serious head injuries. It is the law on two-wheelers.', 'हेलमेट सिर की गंभीर चोटों से बचाता है। दोपहिया पर यह ज़रूरी है।'),
        1,
      ),
    ),
  ],
};

const drums: Lesson = {
  id: 'c5-evs-ch5-drums',
  section: 'culture',
  title: cap('Drums of India', 'भारत के ढोल'),
  steps: [
    step(
      'shapes',
      cap('Drums look different in different parts of India. Their shape depends on local customs and on the materials found nearby.', 'भारत के अलग-अलग भागों में ढोल अलग दिखते हैं। उनका आकार स्थानीय परंपराओं और आस-पास मिलने वाली सामग्री पर निर्भर करता है।'),
      d => {
        const list: [Bi, (c: Pt, at: number) => void][] = [
          [cap('Dhol', 'ढोल'), (c, at) => glyph(d, dhol, { at: c, size: 30, start: at })],
          [cap('Mridangam', 'मृदंग'), (c, at) => glyph(d, mridangam, { at: c, size: 30, start: at })],
          [cap('Tabla', 'तबला'), (c, at) => thing(d, 'tabla', { at: c, size: 30, start: at })],
          [cap('Nagara', 'नगाड़ा'), (c, at) => glyph(d, nagara, { at: c, size: 30, start: at })],
          [cap('Khanjira', 'खंजीरा'), (c, at) => glyph(d, khanjira, { at: c, size: 24, start: at })],
          [cap('Dholak', 'ढोलक'), (c, at) => thing(d, 'drum', { at: c, size: 26, start: at })],
        ];
        list.forEach(([name, draw], i) => {
          const c: Pt = [60 + (i % 3) * 100, 60 + Math.floor(i / 3) * 100];
          draw(c, i * 0.25);
          label(d, [c[0], c[1] + 46], name, { size: 13, at: i * 0.25 + 0.2 });
        });
      },
      ['drum', 'different'],
    ),
    step(
      'feel',
      cap('A drumbeat makes the drum, the floor and the air shake. Put your hand on a drum or on the floor and you can feel each beat.', 'ढोल की थाप से ढोल, फ़र्श और हवा काँपते हैं। ढोल या फ़र्श पर हाथ रखो, तो हर थाप महसूस होती है।'),
      d => {
        ground(d);
        glyph(d, dhol, { at: [110, 150], size: 40 });
        person(d, { at: [50, 196], look: 'boy', height: 90, pose: 'hold', start: 0.2 });
        [0, 1, 2].forEach(i => d.path([[164 + i * 14, 130], [170 + i * 14, 150], [164 + i * 14, 170]], { role: 'accent', stroke: 2, at: 0.6 + i * 0.2 }));
        person(d, { at: [250, 196], look: 'girl', height: 90, pose: 'squat', facing: 'left', start: 1 });
        label(d, [160, 226], cap('Feel the beat', 'थाप महसूस करो'), { at: 1.4 });
      },
      ['drum', 'feel', 'touch'],
      ask(
        cap('How can you feel a drumbeat?', 'ढोल की थाप कैसे महसूस कर सकते हो?'),
        cap('Hand on the drum or floor', 'ढोल या फ़र्श पर हाथ रखकर'),
        [cap('By closing your eyes', 'आँखें बंद करके'), cap('You cannot', 'नहीं कर सकते')],
        cap('Each beat makes things shake, and our hands can feel it.', 'हर थाप से चीज़ें काँपती हैं, जिसे हाथ महसूस करते हैं।'),
        0,
      ),
    ),
    step(
      'music',
      cap('Different kinds of music use different instruments: the mridangam in Carnatic music, the sitar and shehnai in Hindustani music.', 'अलग संगीत में अलग वाद्य बजते हैं: कर्नाटक संगीत में मृदंग, हिंदुस्तानी संगीत में सितार और शहनाई।'),
      d => {
        panel(d, [16, 30], [156, 180]);
        glyph(d, mridangam, { at: [86, 100], size: 44 });
        label(d, [86, 204], cap('Carnatic', 'कर्नाटक'), { at: 0.4 });
        panel(d, [164, 30], [304, 180], { at: 0.6 });
        thing(d, 'sitar', { at: [210, 100], size: 40, start: 0.6 });
        thing(d, 'flute', { at: [270, 100], size: 30, start: 0.8 });
        label(d, [234, 204], cap('Hindustani', 'हिंदुस्तानी'), { at: 1 });
      },
      ['music', 'drum'],
    ),
  ],
};

const dances: Lesson = {
  id: 'c5-evs-ch5-dances',
  section: 'culture',
  title: cap('Dances from many states', 'अनेक राज्यों के नृत्य'),
  steps: [
    step(
      'why',
      cap('Dance and music are ways to celebrate, to pray, to tell stories and to bring people together.', 'नृत्य और संगीत उत्सव मनाने, प्रार्थना करने, कहानियाँ सुनाने और लोगों को साथ लाने के तरीक़े हैं।'),
      d => {
        ground(d);
        [70, 130, 190, 250].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', height: 90, pose: i % 2 ? 'armsUp' : 'wave', start: i * 0.2 }));
        thing(d, 'diya', { at: [160, 50], size: 20, start: 1 });
      },
      ['dance', 'music', 'together'],
    ),
    step(
      'states',
      cap('Many dance forms began in particular states: Bharatanatyam in Tamil Nadu, Kathakali in Kerala, Odissi in Odisha, Manipuri in Manipur.', 'कई नृत्य शैलियाँ ख़ास राज्यों से आईं: तमिलनाडु से भरतनाट्यम, केरल से कथकली, ओडिशा से ओडिसी, मणिपुर से मणिपुरी।'),
      d => {
        const poses = ['armsUp', 'point', 'wave', 'armsUp'] as const;
        const looks = ['girl', 'boy', 'girl', 'girl'] as const;
        DANCES.forEach((x, i) => dancer(d, 46 + i * 76, x.dance, x.state, i * 0.4, poses[i] ?? 'armsUp', looks[i] ?? 'girl'));
      },
      ['dance', 'state'],
      ask(
        cap('Which state does Kathakali come from?', 'कथकली किस राज्य से है?'),
        cap('Kerala', 'केरल'),
        [cap('Odisha', 'ओडिशा'), cap('Manipur', 'मणिपुर')],
        cap('Kathakali is from Kerala; Odissi is from Odisha.', 'कथकली केरल से है; ओडिसी ओडिशा से।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Spirit of togetherness

const together: Lesson = {
  id: 'c5-evs-ch5-together',
  section: 'together',
  title: cap('Many threads, one cloth', 'अनेक धागे, एक वस्त्र'),
  steps: [
    step(
      'threads',
      cap('India has many languages, religions, clothes and traditions. Like threads woven into one strong cloth, we live together and help each other.', 'भारत में अनेक भाषाएँ, धर्म, पहनावे और परंपराएँ हैं। एक मज़बूत कपड़े में बुने धागों की तरह हम साथ रहते और एक-दूसरे की मदद करते हैं।'),
      d => {
        const roles = ['accent', 'primary', 'ink', 'accent', 'primary'] as const;
        roles.forEach((r, i) => d.line([30, 50 + i * 12], [120, 50 + i * 12], { role: r, stroke: 3, at: i * 0.1 }));
        arrow(d, [130, 75], [170, 75], { at: 0.6 });
        for (let i = 0; i < 6; i++) d.line([190 + i * 18, 40], [190 + i * 18, 110], { role: roles[i % 5] ?? 'ink', stroke: 3, at: 0.8 + i * 0.05 });
        for (let j = 0; j < 4; j++) d.line([182, 50 + j * 16], [290, 50 + j * 16], { role: roles[(j + 2) % 5] ?? 'ink', stroke: 3, at: 1.1 + j * 0.05 });
        label(d, [75, 140], cap('Many threads', 'अनेक धागे'), { at: 0.4 });
        label(d, [236, 140], cap('One strong cloth', 'एक मज़बूत वस्त्र'), { at: 1.3 });
        ground(d);
        [100, 160, 220].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'girl' : 'boy', height: 46, start: 1.5 + i * 0.1 }));
      },
      ['thread', 'cloth', 'together'],
    ),
    step(
      'old-new',
      cap('We keep old practices like ayurveda, yoga and meditation, and add new ones: rockets, farm technology, fast trains and paying with a click.', 'हम आयुर्वेद, योग और ध्यान जैसी पुरानी परंपराएँ रखते हैं और नई चीज़ें जोड़ते हैं: रॉकेट, खेती की तकनीक, तेज़ ट्रेनें और क्लिक से भुगतान।'),
      d => {
        panel(d, [16, 30], [130, 190]);
        person(d, { at: [73, 160], look: 'girl', height: 70, pose: 'sit' });
        label(d, [73, 212], cap('Yoga', 'योग'), { at: 0.3 });
        panel(d, [140, 30], [304, 190], { at: 0.6 });
        glyph(d, rocket, { at: [166, 170], size: 40, standing: true, start: 0.7 });
        train(d, 236, 170, 1, { at: 0.9 });
        glyph(d, G.phone, { at: [282, 70], size: 22, start: 1.1 });
        label(d, [222, 212], cap('New ideas', 'नए विचार'), { at: 1.2 });
      },
      ['yoga', 'rocket', 'train', 'phone'],
      ask(
        cap('What do new inventions do to old practices?', 'नई खोजें पुरानी परंपराओं के साथ क्या करती हैं?'),
        cap('Add new colours to them', 'उनमें नए रंग भरती हैं'),
        [cap('Replace them fully', 'उन्हें पूरा हटा देती हैं'), cap('Have no link', 'कोई संबंध नहीं')],
        cap('Old and new live side by side.', 'पुराना और नया साथ-साथ चलते हैं।'),
        0,
      ),
    ),
  ],
};

const records: Lesson = {
  id: 'c5-evs-ch5-records',
  section: 'together',
  title: cap('India in numbers', 'आँकड़ों में भारत'),
  steps: [
    step(
      'statue',
      cap(`The Statue of Unity in Gujarat is ${STATUE_OF_UNITY_M} metres tall, the tallest statue in the world.`, `गुजरात में एकता की प्रतिमा ${STATUE_OF_UNITY_M} मीटर ऊँची है, विश्व की सबसे ऊँची प्रतिमा।`),
      d => {
        ground(d, 210);
        person(d, { at: [140, 210], look: 'adult', height: 160 });
        thing(d, 'tree', { at: [230, 210], size: 24, start: 0.4 });
        d.line([60, 210], [60, 30], { role: 'accent', stroke: 2, at: 0.8 });
        label(d, [60, 22], cap(`${STATUE_OF_UNITY_M} m`, `${STATUE_OF_UNITY_M} मीटर`), { size: 13, at: 0.9 });
      },
      ['india', 'proud'],
    ),
    step(
      'firsts',
      cap('India is the world’s largest democracy, with the largest postal network. People pay by phone with UPI, and Aadhaar gives a digital ID.', 'भारत विश्व का सबसे बड़ा लोकतंत्र है, जहाँ सबसे बड़ा डाक नेटवर्क है। लोग UPI से फ़ोन द्वारा भुगतान करते हैं और आधार डिजिटल पहचान देता है।'),
      d => {
        glyph(d, G.phone, { at: [80, 100], size: 40 });
        label(d, [80, 170], cap('Pay by phone', 'फ़ोन से भुगतान'), { size: 13, at: 0.3 });
        d.rect([190, 70], [290, 130], { stroke: 2.5, at: 0.6 });
        d.circle([215, 100], 14, { stroke: 2, at: 0.7 });
        [0, 1, 2].forEach(i => d.line([240, 88 + i * 12], [278, 88 + i * 12], { role: 'grid', stroke: 2, at: 0.8 }));
        label(d, [240, 170], cap('Digital ID', 'डिजिटल पहचान'), { size: 13, at: 0.9 });
      },
      ['india', 'phone'],
      ask(
        cap('Which is the world’s largest democracy?', 'विश्व का सबसे बड़ा लोकतंत्र कौन-सा है?'),
        cap('India', 'भारत'),
        [cap('A village', 'एक गाँव'), cap('A school', 'एक विद्यालय')],
        cap('Hundreds of millions of people in India vote.', 'भारत में करोड़ों लोग मतदान करते हैं।'),
        0,
      ),
    ),
  ],
};

const fair: Lesson = {
  id: 'c5-evs-ch5-fair',
  section: 'together',
  title: cap('A cultural fair in class', 'कक्षा में सांस्कृतिक मेला'),
  steps: [
    step(
      'plan',
      cap('Plan a fair: 1. form groups, 2. give each group a state, 3. find out its dress, food, festivals, languages and dances.', 'मेले की योजना: 1. समूह बनाओ, 2. हर समूह को एक राज्य दो, 3. उसका पहनावा, भोजन, त्योहार, भाषाएँ और नृत्य पता करो।'),
      d => {
        badge(d, [40, 50], 1);
        [80, 110, 140].forEach((x, i) => person(d, { at: [x, 76], look: i % 2 ? 'girl' : 'boy', height: 40, start: 0.1 + i * 0.1 }));
        badge(d, [40, 120], 2, { at: 0.5 });
        d.rect([70, 102], [170, 136], { stroke: 2, at: 0.6 });
        label(d, [120, 124], cap('Kerala', 'केरल'), { size: 13, at: 0.6 });
        badge(d, [40, 190], 3, { at: 1 });
        thing(d, 'bowl', { at: [90, 190], size: 20, start: 1.1 });
        thing(d, 'diya', { at: [140, 190], size: 18, start: 1.2 });
        person(d, { at: [190, 212], look: 'girl', height: 40, pose: 'armsUp', start: 1.3 });
      },
      ['state', 'food', 'festival', 'dance'],
    ),
    step(
      'booths',
      cap('4. set up a booth for each state, 5. take turns visiting other booths, 6. sit in a circle and share what is special and what is common.', '4. हर राज्य का स्टॉल लगाओ, 5. बारी-बारी से दूसरे स्टॉल देखो, 6. घेरे में बैठकर बताओ कि क्या ख़ास है और क्या एक जैसा।'),
      d => {
        badge(d, [30, 30], 4);
        [50, 140, 230].forEach((x, i) => {
          d.rect([x, 60], [x + 60, 105], { stroke: 2, at: 0.1 + i * 0.1 });
          d.poly([[x - 6, 60], [x + 30, 42], [x + 66, 60]], { role: 'accent', stroke: 2, at: 0.1 + i * 0.1 });
        });
        badge(d, [30, 140], 5, { at: 0.6 });
        arrow(d, [70, 140], [250, 140], { at: 0.7 });
        badge(d, [30, 200], 6, { at: 1 });
        for (let i = 0; i < 6; i++) d.circle([160 + 40 * Math.cos(i * 1.047), 196 + 14 * Math.sin(i * 1.047)], 6, { stroke: 2, at: 1.1 + i * 0.05 });
      },
      ['culture', 'fair', 'same', 'different'],
      ask(
        cap('What do we talk about after the fair?', 'मेले के बाद किस बारे में बात करते हैं?'),
        cap('What is special and what is shared', 'क्या ख़ास है और क्या साझा'),
        [cap('Who won', 'कौन जीता'), cap('Nothing', 'कुछ नहीं')],
        cap('Every state is different, and we share common values.', 'हर राज्य अलग है, और हमारे मूल्य साझा हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 5,
  topicId: 'class5.world.5',
  title: chapterTitle(5, 'evs', 5),
  sections: SECTIONS,
  lessons: [republicDay, parade, constitution, currency, emblem, symbols, languages, gardenForest, headgearLesson, drums, dances, together, records, fair],
};
