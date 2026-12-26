/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 2: Journey of a River (एक नदी की यात्रा).
 * Book: Our Wondrous World, eeev102.pdf / ehev102.pdf. Lesson ids start with `c5-evs-ch2-`.
 * Test: __tests__/lineart/class5/evs/chapter2.test.ts.
 *
 * The river Godavari tells its own story. Book order: the riddle, where it begins and its tributaries, the map
 * (states, rivers that join, dams, parks), Dakshina Ganga, perennial and seasonal rivers, the delta and the Coringa
 * mangroves, how it supports people, dams, pollution (dissolving, the green blanket), floods and flood safety, a river
 * running dry, and saving water.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { dam } from '@/lineart/gen/science/ch2-living';
import { bulb, factory, tap } from '@/lineart/gen/science/ch11-treasures';
import { cloudShape, rainStreaks } from '@/lineart/gen/science/ch8-water';
import { tumbler } from '@/lineart/gen/science/ch7-9-lab';
import { train } from '@/lineart/gen/social/ch7-9-kit';
import {
  arrow,
  ask,
  boat,
  cap,
  cross,
  deer,
  firstAid,
  gecko,
  label,
  mangrove,
  oval,
  paddy,
  panel,
  tick,
  tiger,
  toothbrush,
  torch,
  waterAtm,
  waterBody,
  waterLines,
} from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 21: the Godavari travels 1,465 km to the Bay of Bengal (the Hindi book prints 1456; see notes). */
export const LENGTH_KM = 1465;
export const LENGTH_TEXT = '1,465';
/** Page 21: second longest river in India, after the Ganga. */
export const RANK = 2;
/** Page 26: more than 900 dams store its water. */
export const DAMS = 900;

/** The map on page 22: states, rivers that join (tributaries), dams and protected areas. */
export const MAP = {
  start: cap('Trimbakeshwar', 'त्र्यंबकेश्वर'),
  states: [cap('Maharashtra', 'महाराष्ट्र'), cap('Telangana', 'तेलंगाना'), cap('Andhra Pradesh', 'आंध्र प्रदेश')],
  tributaries: [cap('Manjira', 'मंजीरा'), cap('Indravati', 'इंद्रावती'), cap('Sabari', 'शबरी')],
  dams: [cap('Sriram Sagar', 'श्रीराम सागर'), cap('Polavaram Dam', 'पोलवरम बाँध')],
  parks: [cap('Pench National Park', 'पेंच राष्ट्रीय उद्यान'), cap('Kawal Tiger Reserve', 'कवल बाघ अभयारण्य'), cap('Coringa Wildlife Sanctuary', 'कोरिंगा वन्यजीव अभयारण्य')],
} as const;

/** Activity 3 (page 29): sugar dissolves in water, oil does not. */
export const MIXES = [
  { name: cap('Sugar', 'चीनी'), dissolves: true },
  { name: cap('Cooking oil', 'खाने का तेल'), dissolves: false },
] as const;

/** Activity 6 (page 33): a few flood safety tips, grouped as the book groups them. */
export const FLOOD_TIPS = {
  before: [cap('Watch the local news', 'स्थानीय समाचार देखो'), cap('Pack an emergency bag', 'आपातकालीन थैला तैयार रखो'), cap('Leave before the flood', 'बाढ़ से पहले निकल जाओ')],
  during: [cap('Do not walk in flood water', 'बाढ़ के पानी में मत चलो'), cap('Go to higher ground', 'ऊँची जगह जाओ'), cap('Lead animals to safety', 'पशुओं को सुरक्षित ले जाओ')],
  after: [cap('Do not touch power lines', 'बिजली के तार मत छुओ'), cap('Go home only when safe', 'सुरक्षित होने पर ही घर जाओ'), cap('Clean everything at home', 'घर की हर चीज़ साफ़ करो')],
} as const;

/** "Do you know?" (page 35): two cities, one too dry and one too wet. */
export const CITIES = [
  { city: cap('Chennai', 'चेन्नई'), year: 2019, what: cap('Water came by train', 'ट्रेन से पानी आया') },
  { city: cap('Bengaluru', 'बेंगलुरु'), year: 2022, what: cap('Heavy rain flooded roads', 'भारी वर्षा से सड़कें डूबीं') },
] as const;

const SECTIONS: Section[] = [
  { id: 'begin', title: cap('Where I begin, where I flow', 'कहाँ से मेरा उद्गम है, कहाँ मैं बहती हूँ'), ref: '2' },
  { id: 'life', title: cap('The life I hold', 'मुझमें पलता जीवन'), ref: '2' },
  { id: 'support', title: cap('How I support lives', 'मैं जीवन को कैसे पोषित करती हूँ'), ref: '2' },
  { id: 'pollution', title: cap('What pollutes me', 'मुझे क्या प्रदूषित करता है'), ref: '2' },
  { id: 'flood', title: cap('When a river floods', 'जब नदी बाढ़ लाती है'), ref: '2' },
  { id: 'dry', title: cap('When a river runs dry', 'जब नदी सूख जाती है'), ref: '2' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** The Godavari main line on our sketch map, from its start (left) to the Bay of Bengal (right). */
const MAIN: Pt[] = [
  [36, 96],
  [80, 112],
  [130, 120],
  [180, 118],
  [230, 128],
  [262, 140],
];

/** Our own sketch of the Godavari (not the book's map). `parts` picks what to add on top of the river. */
function godavariMap(d: Draw, parts: { states?: boolean; rivers?: boolean; dams?: boolean; parks?: boolean }, at = d.t): void {
  d.path(MAIN, { role: 'primary', stroke: 4, at, dur: 1 });
  [[262, 140, 300, 128], [262, 140, 300, 150], [262, 140, 290, 166]].forEach(([x0, y0, x1, y1]) => d.line([x0 ?? 0, y0 ?? 0], [x1 ?? 0, y1 ?? 0], { role: 'primary', stroke: 2, at: at + 0.8 }));
  d.circle([36, 96], 5, { role: 'accent', fill: 'accent', fillOpacity: 1, at });
  label(d, [44, 82], MAP.start, { size: 12, at, anchor: 'start' });
  label(d, [262, 222], cap('Bay of Bengal', 'बंगाल की खाड़ी'), { size: 12, at: at + 0.8 });
  waterLines(d, 240, 304, 200, { rows: 1, at: at + 0.8 });
  if (parts.states) {
    label(d, [64, 150], MAP.states[0], { size: 13, at: at + 1.2 });
    label(d, [150, 160], MAP.states[1], { size: 13, at: at + 1.5 });
    label(d, [196, 178], MAP.states[2], { size: 13, at: at + 1.8 });
  }
  if (parts.rivers) {
    d.path([[60, 196], [90, 160], [112, 118]], { role: 'primary', stroke: 2.5, at: at + 1.2 });
    label(d, [52, 214], MAP.tributaries[0], { size: 12, at: at + 1.4 });
    d.path([[176, 30], [170, 70], [180, 118]], { role: 'primary', stroke: 2.5, at: at + 1.6 });
    label(d, [176, 22], MAP.tributaries[1], { size: 12, at: at + 1.8 });
    d.path([[262, 36], [244, 80], [236, 130]], { role: 'primary', stroke: 2.5, at: at + 2 });
    label(d, [266, 28], MAP.tributaries[2], { size: 12, at: at + 2.2 });
  }
  if (parts.dams) {
    [100, 246].forEach((x, i) => {
      const y = i === 0 ? 116 : 133;
      d.line([x, y - 12], [x, y + 12], { stroke: 5, at: at + 1.2 + i * 0.4 });
    });
    label(d, [96, 150], MAP.dams[0], { size: 12, at: at + 1.4 });
    label(d, [248, 108], MAP.dams[1], { size: 12, at: at + 1.8 });
  }
  if (parts.parks) {
    label(d, [100, 30], MAP.parks[0], { size: 12, at: at + 1 });
    glyph(d, tiger, { at: [200, 104], size: 16, standing: true, start: at + 1.2 });
    label(d, [200, 70], MAP.parks[1], { size: 12, at: at + 1.4 });
    glyph(d, mangrove, { at: [280, 120], size: 14, standing: true, start: at + 1.8 });
    label(d, [200, 166], MAP.parks[2], { size: 12, at: at + 2 });
  }
}

/** A river seen from above as two banks with water between, from x0 to x1 around y, `w` wide. */
function riverBand(d: Draw, x0: number, x1: number, y: number, w: number, at = d.t): void {
  d.rect([x0, y - w / 2], [x1, y + w / 2], { role: 'primary', fill: 'primary', fillOpacity: 0.12, noStroke: true, at });
  d.line([x0, y - w / 2], [x1, y - w / 2], { stroke: 2.5, at });
  d.line([x0, y + w / 2], [x1, y + w / 2], { stroke: 2.5, at });
  waterLines(d, x0 + 6, x1 - 6, y - 3, { rows: 1, at });
}

/** A simple house standing on y at x. */
function house(d: Draw, x: number, y: number, s: number, at = d.t): void {
  d.rect([x - s, y - s * 1.2], [x + s, y], { stroke: 2.5, at });
  d.path([[x - s - 4, y - s * 1.2], [x, y - s * 2], [x + s + 4, y - s * 1.2]], { stroke: 2.5, at });
  d.rect([x - s * 0.3, y - s * 0.7], [x + s * 0.3, y], { stroke: 2, at });
}

// ---------------------------------------------------------------------------------------------------
// Where I begin, where I flow

const riddle: Lesson = {
  id: 'c5-evs-ch2-riddle',
  section: 'begin',
  title: cap('Who am I?', 'मैं कौन हूँ?'),
  steps: [
    step(
      'clues',
      cap('A riddle: I travel far with no feet. I pass fields and forests by day and night. I give water to people and plants.', 'एक पहेली: बिना पैरों के मैं दूर तक जाती हूँ। दिन-रात खेतों और जंगलों से गुज़रती हूँ। लोगों और पौधों को पानी देती हूँ।'),
      d => {
        thing(d, 'mountain', { at: [50, 120], size: 34 });
        d.path([[60, 96], [100, 130], [150, 120], [200, 150], [250, 140], [300, 160]], { role: 'primary', stroke: 4, at: 0.6, dur: 1.4 });
        [120, 150].forEach((x, i) => thing(d, 'tree', { at: [x, 104], size: 14, start: 1.4 + i * 0.2 }));
        glyph(d, paddy, { at: [230, 196], size: 20, standing: true, start: 2 });
        thing(d, 'moon', { at: [270, 40], size: 14, start: 2.4 });
        label(d, [160, 226], '?', { size: 28, at: 2.8 });
      },
      ['river', 'journey'],
    ),
    step(
      'river',
      cap('I flow from the mountains to the sea. Who am I? I am a river, and my name is Godavari.', 'मैं पहाड़ों से सागर तक बहती हूँ। मैं कौन हूँ? मैं एक नदी हूँ, और मेरा नाम गोदावरी है।'),
      d => {
        thing(d, 'mountain', { at: [50, 110], size: 34 });
        d.path([[60, 90], [110, 120], [170, 112], [230, 136], [270, 150]], { role: 'primary', stroke: 5 });
        waterBody(d, 240, 304, 160, 204, { at: 0.6 });
        label(d, [272, 196], cap('Sea', 'सागर'), { size: 13, at: 0.8 });
        label(d, [160, 60], cap('Godavari', 'गोदावरी'), { size: 18, at: 1.2 });
      },
      ['river', 'sea'],
      ask(
        cap('What has no feet but travels from mountain to sea?', 'किसके पैर नहीं, फिर भी वह पहाड़ से सागर तक जाती है?'),
        cap('A river', 'नदी'),
        [cap('A train', 'रेलगाड़ी'), cap('A cloud', 'बादल')],
        cap('A river flows all the way from the mountains to the sea.', 'नदी पहाड़ों से सागर तक बहती जाती है।'),
        1,
      ),
    ),
  ],
};

const source: Lesson = {
  id: 'c5-evs-ch2-source',
  section: 'begin',
  title: cap('Where the Godavari begins', 'गोदावरी कहाँ से शुरू होती है'),
  steps: [
    step(
      'start',
      cap('I am born at Trimbakeshwar in Maharashtra, up in the hills of the Western Ghats. There I am only a small stream.', 'मेरा जन्म महाराष्ट्र में त्र्यंबकेश्वर में, पश्चिमी घाट की पहाड़ियों पर होता है। वहाँ मैं बस एक छोटी धारा हूँ।'),
      d => {
        d.path([[20, 200], [70, 80], [110, 50], [150, 90], [200, 200]], { stroke: 2.5 });
        d.path([[110, 60], [116, 100], [108, 140], [120, 196]], { role: 'primary', stroke: 2, at: 0.8 });
        label(d, [240, 60], cap('Western Ghats', 'पश्चिमी घाट'), { at: 0.4 });
        label(d, [240, 120], MAP.start, { at: 1, size: 13 });
        arrow(d, [196, 116], [122, 80], { at: 1.2, role: 'accent' });
      },
      ['river', 'mountain'],
    ),
    step(
      'join',
      cap('Rainwater and other streams join me as I go. They make me wide and strong. The streams that join a river are its tributaries.', 'आगे बढ़ते हुए वर्षा का पानी और दूसरी धाराएँ मुझसे मिलती हैं। वे मुझे चौड़ी और बलवान बनाती हैं। मिलने वाली धाराएँ नदी की उपनदियाँ हैं।'),
      d => {
        d.poly([[20, 120], [100, 116], [200, 108], [300, 100], [300, 140], [200, 136], [100, 128], [20, 124]], { role: 'primary', fill: 'primary', fillOpacity: 0.2, stroke: 2.5 });
        d.path([[90, 30], [96, 70], [100, 117]], { role: 'primary', stroke: 2.5, at: 0.6 });
        d.path([[170, 200], [176, 160], [180, 134]], { role: 'primary', stroke: 2.5, at: 1 });
        d.path([[250, 30], [246, 70], [240, 104]], { role: 'primary', stroke: 2.5, at: 1.4 });
        label(d, [160, 40], cap('Tributaries', 'उपनदियाँ'), { at: 1.8 });
        arrow(d, [130, 44], [100, 60], { at: 1.8 });
        arrow(d, [190, 44], [240, 56], { at: 1.8 });
      },
      ['river', 'rain'],
    ),
    step(
      'length',
      cap(`I travel ${LENGTH_TEXT} km to reach the Bay of Bengal. Only the Ganga is longer than me in India.`, `बंगाल की खाड़ी तक पहुँचने के लिए मैं ${LENGTH_TEXT} किलोमीटर चलती हूँ। भारत में केवल गंगा मुझसे लंबी है।`),
      d => {
        d.line([30, 90], [290, 90], { role: 'primary', stroke: 6 });
        label(d, [160, 76], cap('Ganga', 'गंगा'), { at: 0.3 });
        d.line([30, 150], [30 + 260 * 0.6, 150], { role: 'primary', stroke: 6, at: 0.8 });
        label(d, [108, 136], cap(`Godavari: ${LENGTH_TEXT} km`, `गोदावरी: ${LENGTH_TEXT} किमी`), { at: 1.1 });
        label(d, [300, 96], '1', { size: 16, at: 0.3, anchor: 'end' });
        label(d, [210, 156], String(RANK), { size: 16, at: 1.1 });
      },
      ['river', 'journey'],
      ask(
        cap('Which river in India is longer than the Godavari?', 'भारत में कौन-सी नदी गोदावरी से लंबी है?'),
        cap('The Ganga', 'गंगा'),
        [cap('The Narmada', 'नर्मदा'), cap('The Luni', 'लूणी')],
        cap('The Godavari is the second longest. The Ganga is the longest.', 'गोदावरी दूसरी सबसे लंबी है। गंगा सबसे लंबी है।'),
        2,
      ),
    ),
  ],
};

const map: Lesson = {
  id: 'c5-evs-ch2-map',
  section: 'begin',
  title: cap('The Godavari on a map', 'मानचित्र में गोदावरी'),
  steps: [
    step('states', cap('From Maharashtra I flow through Telangana and Andhra Pradesh. Then I meet the Bay of Bengal.', 'महाराष्ट्र से मैं तेलंगाना और आंध्र प्रदेश से होकर बहती हूँ। फिर मैं बंगाल की खाड़ी में मिलती हूँ।'), d => godavariMap(d, { states: true }), ['river', 'map']),
    step(
      'rivers-dams',
      cap('The Manjira, Indravati and Sabari join me. Big dams like Sriram Sagar and Polavaram hold back my water.', 'मंजीरा, इंद्रावती और शबरी मुझसे मिलती हैं। श्रीराम सागर और पोलवरम जैसे बड़े बाँध मेरा पानी रोकते हैं।'),
      d => {
        godavariMap(d, { rivers: true }, 0);
        [100, 246].forEach((x, i) => d.line([x, (i === 0 ? 116 : 133) - 12], [x, (i === 0 ? 116 : 133) + 12], { stroke: 5, at: 2.6 + i * 0.3 }));
        label(d, [74, 134], cap('Dam', 'बाँध'), { size: 12, at: 2.8 });
      },
      ['river', 'dam'],
      ask(
        cap('Which of these rivers joins the Godavari?', 'इनमें से कौन-सी नदी गोदावरी से मिलती है?'),
        MAP.tributaries[1],
        [cap('Narmada', 'नर्मदा'), cap('Luni', 'लूणी')],
        cap('The Indravati is a tributary. It flows in from the north.', 'इंद्रावती उपनदी है। यह उत्तर की ओर से आकर मिलती है।'),
        0,
      ),
    ),
    step(
      'parks',
      cap('Near me are Pench National Park, Kawal Tiger Reserve and Coringa Wildlife Sanctuary, where animals are kept safe.', 'मेरे पास पेंच राष्ट्रीय उद्यान, कवल बाघ अभयारण्य और कोरिंगा वन्यजीव अभयारण्य हैं, जहाँ जीव सुरक्षित रहते हैं।'),
      d => godavariMap(d, { parks: true }),
      ['national park', 'wildlife', 'sanctuary'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The life I hold

const lifeHeld: Lesson = {
  id: 'c5-evs-ch2-perennial',
  section: 'life',
  title: cap('A river that flows all year', 'वर्ष भर बहने वाली नदी'),
  steps: [
    step(
      'sacred',
      cap('I flow through southern India and people call me Dakshina Ganga. In Nashik, many come to dip in my water at the Godavari Pushkaram.', 'मैं दक्षिण भारत से बहती हूँ, इसलिए लोग मुझे दक्षिण गंगा कहते हैं। नासिक में गोदावरी पुष्करम पर बहुत लोग मुझमें डुबकी लगाने आते हैं।'),
      d => {
        d.line([16, 150], [180, 150], { stroke: 2.5 });
        waterBody(d, 180, 304, 160, 204, { at: 0 });
        [50, 100, 150].forEach((x, i) => person(d, { at: [x, 150], look: i === 1 ? 'woman' : i === 0 ? 'adult' : 'girl', height: 80, pose: 'stand', start: 0.3 + i * 0.2 }));
        label(d, [160, 40], cap('Dakshina Ganga', 'दक्षिण गंगा'), { at: 1 });
      },
      ['river', 'people'],
    ),
    step(
      'perennial',
      cap('I never stop flowing, in any month, so I am a perennial river. Rivers that flow only when the rains come are seasonal rivers.', 'मैं किसी भी महीने बहना बंद नहीं करती, इसलिए मैं बारहमासी नदी हूँ। जो नदियाँ केवल वर्षा आने पर बहती हैं, वे मौसमी नदियाँ हैं।'),
      d => {
        panel(d, [16, 30], [156, 180]);
        riverBand(d, 24, 148, 110, 40, 0.2);
        label(d, [86, 204], cap('Perennial', 'बारहमासी'), { at: 0.4 });
        thing(d, 'sun', { at: [130, 50], size: 12, start: 0.6 });
        panel(d, [164, 30], [304, 180], { at: 1 });
        d.line([172, 90], [296, 90], { stroke: 2.5, at: 1 });
        d.line([172, 130], [296, 130], { stroke: 2.5, at: 1 });
        d.path([[190, 100], [200, 112], [196, 122]], { role: 'grid', stroke: 2, at: 1.2 });
        d.path([[240, 96], [250, 108], [262, 104], [270, 120]], { role: 'grid', stroke: 2, at: 1.2 });
        thing(d, 'sun', { at: [278, 50], size: 12, start: 1.2 });
        label(d, [234, 204], cap('Seasonal (dry now)', 'मौसमी (अभी सूखी)'), { at: 1.4, size: 13 });
      },
      ['river', 'dry', 'rain'],
      ask(
        cap('A river flows only in the rainy season. What kind of river is it?', 'एक नदी केवल वर्षा ऋतु में बहती है। वह कैसी नदी है?'),
        cap('Seasonal', 'मौसमी'),
        [cap('Perennial', 'बारहमासी'), cap('Frozen', 'जमी हुई')],
        cap('A seasonal river gets water only when it rains.', 'मौसमी नदी में पानी केवल वर्षा के समय आता है।'),
        1,
      ),
    ),
    step(
      'forest',
      cap('I pass rich forests. Tigers, barking deer and the Indian golden gecko live there. Famous red sandalwood trees grow there.', 'मैं घने जंगलों से गुज़रती हूँ। वहाँ बाघ, भौंकने वाला हिरण और भारतीय सुनहरी छिपकली रहते हैं। वहाँ प्रसिद्ध लाल चंदन के पेड़ उगते हैं।'),
      d => {
        ground(d);
        glyph(d, tiger, { at: [70, 196], size: 44, standing: true });
        glyph(d, deer, { at: [170, 196], size: 36, standing: true, start: 0.5 });
        thing(d, 'tree', { at: [260, 196], size: 34, start: 1 });
        glyph(d, gecko, { at: [260, 136], size: 16, start: 1.4 });
        label(d, [70, 216], cap('Tiger', 'बाघ'), { size: 13, at: 0.3 });
        label(d, [170, 216], cap('Barking deer', 'भौंकने वाला हिरण'), { size: 13, at: 0.8 });
        label(d, [260, 216], cap('Gecko', 'छिपकली'), { size: 13, at: 1.6 });
      },
      ['forest', 'deer', 'wildlife'],
    ),
  ],
};

const delta: Lesson = {
  id: 'c5-evs-ch2-delta',
  section: 'life',
  title: cap('Where the river meets the sea', 'जहाँ नदी सागर से मिलती है'),
  steps: [
    step(
      'delta',
      cap('Near the sea I split into many small streams. This fan of streams is called a delta.', 'सागर के पास मैं बहुत-सी छोटी धाराओं में बँट जाती हूँ। धाराओं के इस पंखे को डेल्टा कहते हैं।'),
      d => {
        d.path([[20, 110], [100, 112], [150, 112]], { role: 'primary', stroke: 6 });
        [[300, 40], [300, 90], [300, 135], [300, 180]].forEach(([x, y], i) => d.path([[150, 112], [220, ((y ?? 0) + 112) / 2], [x ?? 0, y ?? 0]], { role: 'primary', stroke: 2.5, at: 0.6 + i * 0.25 }));
        label(d, [80, 92], cap('River', 'नदी'), { size: 13 });
        label(d, [230, 226], cap('Delta', 'डेल्टा'), { at: 1.8 });
      },
      ['delta', 'river', 'sea'],
    ),
    step(
      'mangrove',
      cap('Here my freshwater mixes with the salty sea. Mangrove trees grow in this water. My journey ends at the Coringa mangrove forest.', 'यहाँ मेरा मीठा पानी समुद्र के खारे पानी से मिलता है। इस पानी में मैंग्रोव पेड़ उगते हैं। कोरिंगा मैंग्रोव वन में मेरी यात्रा पूरी होती है।'),
      d => {
        waterBody(d, 16, 304, 150, 204, { at: 0 });
        [60, 130, 200].forEach((x, i) => glyph(d, mangrove, { at: [x, 176], size: 34, standing: true, start: 0.3 + i * 0.3 }));
        label(d, [90, 226], cap('Freshwater', 'मीठा पानी'), { size: 13, at: 1.2 });
        label(d, [260, 226], cap('Salty sea', 'खारा समुद्र'), { size: 13, at: 1.2 });
        arrow(d, [140, 222], [196, 222], { at: 1.4 });
      },
      ['mangrove', 'sea', 'forest'],
      ask(
        cap('What do we call the fan of small streams near the sea?', 'सागर के पास छोटी धाराओं के पंखे को क्या कहते हैं?'),
        cap('A delta', 'डेल्टा'),
        [cap('A dam', 'बाँध'), cap('A tributary', 'उपनदी')],
        cap('At the delta the river spreads out before it meets the sea.', 'डेल्टा पर नदी सागर में मिलने से पहले फैल जाती है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// How I support lives

const support: Lesson = {
  id: 'c5-evs-ch2-support',
  section: 'support',
  title: cap('How a river helps people', 'नदी लोगों की कैसे मदद करती है'),
  steps: [
    step(
      'homes',
      cap('Long ago, people built their homes near rivers. Even today my water reaches homes, schools and fields in towns and villages.', 'बहुत पहले से लोग नदियों के पास घर बनाते आए हैं। आज भी मेरा पानी शहरों और गाँवों के घरों, विद्यालयों और खेतों तक पहुँचता है।'),
      d => {
        riverBand(d, 16, 304, 60, 36, 0);
        house(d, 70, 196, 20, 0.5);
        thing(d, 'school', { at: [160, 196], size: 30, start: 0.8 });
        glyph(d, paddy, { at: [260, 196], size: 26, standing: true, start: 1.1 });
        [70, 160, 260].forEach((x, i) => arrow(d, [x, 84], [x, 134], { role: 'primary', at: 1.4 + i * 0.2 }));
      },
      ['river', 'village', 'school'],
    ),
    step(
      'uses',
      cap('People use my water to drink, cook and wash. Farmers grow food with it. Factories use it to make things.', 'लोग मेरे पानी से पीते, खाना बनाते और धोते हैं। किसान इससे अनाज उगाते हैं। कारख़ाने इससे चीज़ें बनाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [50, 196], look: 'girl', height: 90, pose: 'hold', holding: 'glass' });
        thing(d, 'bucket', { at: [120, 180], size: 20, start: 0.4 });
        person(d, { at: [190, 196], look: 'adult', height: 92, pose: 'dig', start: 0.8 });
        glyph(d, factory, { at: [270, 196], size: 34, standing: true, start: 1.2 });
        label(d, [85, 220], cap('Drink, wash', 'पीना, धोना'), { size: 13, at: 0.6 });
        label(d, [190, 220], cap('Farm', 'खेती'), { size: 13, at: 1 });
        label(d, [270, 220], cap('Factory', 'कारख़ाना'), { size: 13, at: 1.4 });
      },
      ['drink', 'cook', 'farmer', 'factory'],
    ),
    step(
      'livelihoods',
      cap('Canals and pipes carry my water far. Many earn a living from me: fishing, boating and showing visitors nature without harm.', 'नहरें और पाइप मेरा पानी दूर तक ले जाते हैं। बहुत लोग मुझसे रोज़ी कमाते हैं: मछली पकड़ना, नाव चलाना और प्रकृति को बिना नुकसान दिखाना।'),
      d => {
        waterBody(d, 16, 304, 120, 204, { at: 0 });
        glyph(d, boat, { at: [100, 116], size: 40, start: 0.3 });
        person(d, { at: [104, 116], look: 'adult', height: 50, pose: 'sit', start: 0.6 });
        animal(d, 'fish', { at: [200, 170], scale: 0.9, start: 1 });
        d.path([[230, 120], [230, 60], [290, 60]], { stroke: 3, at: 1.4 });
        label(d, [262, 48], cap('Canal', 'नहर'), { size: 13, at: 1.6 });
      },
      ['boat', 'fish', 'canal'],
      ask(
        cap('Which of these is NOT a way a river helps people?', 'इनमें से कौन-सा नदी से मदद का तरीका नहीं है?'),
        cap('Making it dirty', 'उसे गंदा करना'),
        [cap('Water for crops', 'फ़सल के लिए पानी'), cap('Fishing', 'मछली पकड़ना')],
        cap('Rivers give water and work. Making them dirty only harms everyone.', 'नदी पानी और रोज़ी देती है। उसे गंदा करने से सबका नुकसान है।'),
        2,
      ),
    ),
  ],
};

const dams: Lesson = {
  id: 'c5-evs-ch2-dams',
  section: 'support',
  title: cap('Dams: storing river water', 'बाँध: नदी का पानी रोकना'),
  steps: [
    step(
      'wall',
      cap('Think of a dam as a huge wall built across a river. Water piles up behind it in a big lake called a reservoir.', 'बाँध को नदी के आर-पार बनी एक विशाल दीवार समझो। उसके पीछे पानी एक बड़ी झील में भरता जाता है, जिसे जलाशय कहते हैं।'),
      d => {
        d.path([[16, 200], [180, 200]], { stroke: 2.5 });
        d.rect([16, 80], [170, 200], { role: 'primary', fill: 'primary', fillOpacity: 0.15, noStroke: true, at: 0.6 });
        waterLines(d, 20, 166, 80, { rows: 1, at: 0.6 });
        glyph(d, dam, { at: [196, 140], size: 40, start: 0 });
        d.rect([236, 186], [304, 200], { role: 'primary', fill: 'primary', fillOpacity: 0.15, noStroke: true, at: 1 });
        waterLines(d, 238, 302, 186, { rows: 1, at: 1 });
        label(d, [90, 60], cap('Reservoir', 'जलाशय'), { at: 1.2 });
        label(d, [196, 60], cap('Dam', 'बाँध'), { at: 0.4 });
      },
      ['dam', 'wall', 'water'],
    ),
    step(
      'uses',
      cap(`More than ${DAMS} dams store my water. It is used in dry months to drink, to grow crops and to make electricity.`, `${DAMS} से ज़्यादा बाँध मेरा पानी रोकते हैं। सूखे महीनों में यह पीने, फ़सल उगाने और बिजली बनाने के काम आता है।`),
      d => {
        glyph(d, dam, { at: [70, 130], size: 44 });
        arrow(d, [120, 130], [170, 70], { at: 0.6 });
        arrow(d, [120, 130], [170, 130], { at: 0.8 });
        arrow(d, [120, 130], [170, 190], { at: 1 });
        thing(d, 'glass', { at: [200, 66], size: 18, start: 0.8 });
        glyph(d, paddy, { at: [200, 146], size: 18, standing: true, start: 1 });
        glyph(d, bulb, { at: [200, 192], size: 16, start: 1.2 });
        label(d, [260, 72], cap('Drinking', 'पीना'), { size: 13, at: 1 });
        label(d, [260, 136], cap('Crops', 'फ़सल'), { size: 13, at: 1.2 });
        label(d, [262, 198], cap('Electricity', 'बिजली'), { size: 13, at: 1.4 });
      },
      ['dam', 'crops', 'electricity'],
    ),
    step(
      'cost',
      cap('But the reservoir floods land that was home to people and animals. They must leave and live somewhere else. So never waste water.', 'पर जलाशय उस ज़मीन को डुबो देता है जहाँ लोग और जीव रहते थे। उन्हें घर छोड़कर कहीं और रहना पड़ता है। इसलिए पानी कभी बर्बाद मत करो।'),
      d => {
        house(d, 80, 190, 18, 0);
        thing(d, 'tree', { at: [150, 190], size: 22, start: 0 });
        d.rect([16, 110], [200, 196], { role: 'primary', fill: 'primary', fillOpacity: 0.25, noStroke: true, at: 1 });
        waterLines(d, 20, 196, 110, { rows: 1, at: 1 });
        glyph(d, dam, { at: [228, 150], size: 34, start: 0 });
        d.line([250, 110], [304, 110], { stroke: 2.5, at: 1.6 });
        person(d, { at: [276, 110], look: 'adult', height: 70, pose: 'walk', start: 1.8 });
        arrow(d, [250, 26], [300, 26], { at: 2, role: 'accent' });
      },
      ['dam', 'flood', 'people'],
      ask(
        cap('What is the water behind a dam called?', 'बाँध के पीछे जमा पानी को क्या कहते हैं?'),
        cap('A reservoir', 'जलाशय'),
        [cap('A delta', 'डेल्टा'), cap('A stream', 'धारा')],
        cap('A dam holds water back in a big lake called a reservoir.', 'बाँध पानी को एक बड़ी झील में रोकता है, जिसे जलाशय कहते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// What pollutes me

const pollution: Lesson = {
  id: 'c5-evs-ch2-pollution',
  section: 'pollution',
  title: cap('What makes a river dirty', 'नदी को गंदा क्या करता है'),
  steps: [
    step(
      'waste',
      cap('Homes and factories near my banks throw waste, plastic and dirty water into me. Then I look and smell bad.', 'मेरे किनारे के घर और कारख़ाने मुझमें कचरा, प्लास्टिक और गंदा पानी डालते हैं। तब मैं गंदी दिखती हूँ और बदबू आती है।'),
      d => {
        waterBody(d, 16, 304, 130, 204, { at: 0 });
        glyph(d, factory, { at: [70, 124], size: 34, standing: true });
        d.path([[90, 112], [110, 140], [130, 160]], { role: 'ink', stroke: 3, dash: true, at: 0.6 });
        thing(d, 'bottle', { at: [200, 150], size: 14, rotate: 70, start: 1 });
        d.poly([[240, 170], [262, 160], [270, 180], [248, 186]], { stroke: 2, at: 1.2 });
        cross(d, [250, 80], { at: 1.6 });
      },
      ['waste', 'plastic', 'pollution', 'factory'],
    ),
    step(
      'harm',
      cap('Dirty river water can make people sick. Fish, turtles and birds living in my water cannot escape it. Slowly they vanish.', 'गंदा पानी लोगों को बीमार कर सकता है। मुझमें रहने वाली मछलियाँ, कछुए और पक्षी इससे बच नहीं पाते। धीरे-धीरे वे ग़ायब हो जाते हैं।'),
      d => {
        waterBody(d, 16, 304, 120, 204, { at: 0 });
        animal(d, 'fish', { at: [100, 170], scale: 1, dash: true });
        animal(d, 'bird', { at: [220, 100], scale: 1, dash: true, start: 0.4 });
        label(d, [160, 60], cap('Sick and disappearing', 'बीमार और ख़त्म होते'), { at: 1 });
      },
      ['sick', 'fish', 'pollution'],
    ),
    step(
      'less-waste',
      cap('You can help. Make less waste. Use things that do not harm nature, like a cloth bag. Keep waste out of rivers.', 'तुम मदद कर सकते हो। कम कचरा बनाओ। प्रकृति को नुकसान न पहुँचाने वाली चीज़ें, जैसे कपड़े का थैला, काम में लो। कचरा नदी में मत डालो।'),
      d => {
        thing(d, 'bag', { at: [90, 120], size: 40 });
        tick(d, [90, 60], { at: 0.6 });
        label(d, [90, 196], cap('Cloth bag', 'कपड़े का थैला'), { at: 0.6 });
        thing(d, 'bottle', { at: [230, 120], size: 30, start: 0.8 });
        cross(d, [230, 60], { at: 1.2 });
        label(d, [230, 196], cap('Plastic', 'प्लास्टिक'), { at: 1.2 });
      },
      ['waste', 'plastic', 'bag'],
      ask(
        cap('What happens to fish when a river gets dirty?', 'नदी गंदी होने पर मछलियों का क्या होता है?'),
        cap('They slowly disappear', 'वे धीरे-धीरे ख़त्म होती हैं'),
        [cap('They grow bigger', 'वे बड़ी हो जाती हैं'), cap('Nothing happens', 'कुछ नहीं होता')],
        cap('Fish cannot leave the river, so dirty water harms them.', 'मछलियाँ नदी छोड़ नहीं सकतीं, इसलिए गंदा पानी उन्हें नुकसान पहुँचाता है।'),
        0,
      ),
    ),
  ],
};

const dissolve: Lesson = {
  id: 'c5-evs-ch2-dissolve',
  section: 'pollution',
  title: cap('Things that mix in water', 'पानी में घुलने वाली चीज़ें'),
  steps: [
    step(
      'stir',
      cap('Take two glasses of water. Stir a spoon of sugar into one. Stir a spoon of cooking oil into the other.', 'पानी के दो गिलास लो। एक में एक चम्मच चीनी घोलो। दूसरे में एक चम्मच खाने का तेल मिलाओ।'),
      d => {
        tumbler(d, { x: 100, y: 180, w: 70, h: 110, level: 0.75 });
        tumbler(d, { x: 220, y: 180, w: 70, h: 110, level: 0.75 });
        thing(d, 'spoon', { at: [110, 70], size: 26, rotate: 20, start: 0.6 });
        thing(d, 'spoon', { at: [230, 70], size: 26, rotate: 20, start: 1 });
        label(d, [100, 206], MIXES[0].name, { at: 0.6 });
        label(d, [220, 206], MIXES[1].name, { at: 1 });
      },
      ['sugar', 'oil', 'glass'],
    ),
    step(
      'see',
      cap('The sugar disappears and the water stays clear. The oil does not mix. It floats on top in a layer and drops.', 'चीनी घुलकर दिखना बंद हो जाती है और पानी साफ़ रहता है। तेल नहीं घुलता। वह ऊपर परत और बूँदों में तैरता है।'),
      d => {
        tumbler(d, { x: 100, y: 180, w: 70, h: 110, level: 0.75 });
        tumbler(d, { x: 220, y: 180, w: 70, h: 110, level: 0.75 });
        d.rect([188, 94], [252, 104], { role: 'accent', fill: 'accent', fillOpacity: 0.5, noStroke: true, at: 0.6 });
        [[206, 120], [230, 132], [214, 146]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 4, { role: 'accent', stroke: 2, at: 0.8 + i * 0.15 }));
        tick(d, [100, 60], { at: 1.2 });
        cross(d, [220, 60], { at: 1.4 });
        label(d, [100, 206], cap('Dissolves', 'घुल जाती है'), { at: 1.2 });
        label(d, [220, 206], cap('Does not dissolve', 'नहीं घुलता'), { at: 1.4 });
      },
      ['dissolve', 'sugar', 'oil'],
      ask(
        cap('Which glass looks clear after stirring?', 'घोलने के बाद कौन-सा गिलास साफ़ दिखता है?'),
        cap('The sugar water', 'चीनी वाला पानी'),
        [cap('The oil water', 'तेल वाला पानी'), cap('Neither glass', 'कोई नहीं')],
        cap('Sugar dissolves in water. Oil does not, so it stays in drops.', 'चीनी पानी में घुल जाती है। तेल नहीं घुलता, इसलिए बूँदें बनी रहती हैं।'),
        0,
      ),
    ),
    step(
      'hidden',
      cap('Harmful things like chemicals and soapy water can also dissolve and hide. Clear-looking river water may still be unsafe.', 'रसायन और साबुन वाले पानी जैसी हानिकारक चीज़ें भी घुलकर छिप सकती हैं। साफ़ दिखने वाला नदी का पानी भी असुरक्षित हो सकता है।'),
      d => {
        tumbler(d, { x: 160, y: 190, w: 90, h: 140, level: 0.8 });
        label(d, [160, 30], '?', { size: 28, at: 0.6 });
        [[140, 140], [176, 120], [160, 168]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 3, { role: 'grid', stroke: 1.5, dash: true, at: 1 + i * 0.2 }));
        label(d, [260, 130], cap('Looks clear', 'साफ़ दिखता है'), { size: 13, at: 1.4 });
      },
      ['water', 'safe'],
    ),
  ],
};

const greenBlanket: Lesson = {
  id: 'c5-evs-ch2-green-blanket',
  section: 'pollution',
  title: cap('The green blanket', 'हरित आवरण'),
  steps: [
    step(
      'fertiliser',
      cap('Fertilisers from farms can wash into a river. They make water plants grow very fast.', 'खेतों के उर्वरक बहकर नदी में आ सकते हैं। इनसे जलीय पौधे बहुत तेज़ी से बढ़ते हैं।'),
      d => {
        ground(d, 110, { at: 0 });
        glyph(d, paddy, { at: [60, 110], size: 24, standing: true });
        rainStreaks(d, { x: 30, y: 30, w: 80, h: 30 }, 4, { at: 0.3 });
        arrow(d, [100, 118], [160, 150], { role: 'accent', at: 0.8 });
        waterBody(d, 150, 304, 140, 204, { at: 0 });
        [180, 220, 260].forEach((x, i) => d.poly(oval([x, 142], 14, 5), { role: 'primary', fill: 'primary', fillOpacity: 0.5, stroke: 1.5, at: 1.2 + i * 0.2 }));
      },
      ['crops', 'river'],
    ),
    step(
      'cover',
      cap('Soon the plants cover the whole surface like a green blanket. Fish find it hard to breathe, and the water is unsafe to drink.', 'जल्दी ही पौधे पूरी सतह को हरी चादर की तरह ढक लेते हैं। मछलियों को साँस लेने में कठिनाई होती है, और पानी पीने लायक नहीं रहता।'),
      d => {
        panel(d, [16, 40], [156, 190]);
        waterBody(d, 22, 150, 90, 184, { at: 0 });
        animal(d, 'fish', { at: [86, 146], scale: 0.9, start: 0.2 });
        label(d, [86, 214], cap('Clean river', 'स्वच्छ नदी'), { size: 13, at: 0.3 });
        panel(d, [164, 40], [304, 190], { at: 0.6 });
        waterBody(d, 170, 298, 90, 184, { at: 0.6 });
        for (let x = 176; x < 296; x += 16) d.poly(oval([x, 92], 9, 5), { role: 'primary', fill: 'primary', fillOpacity: 0.6, stroke: 1.5, at: 0.8 + (x - 176) / 200 });
        animal(d, 'fish', { at: [234, 150], scale: 0.9, dash: true, start: 1.6 });
        label(d, [234, 214], cap('Green blanket', 'हरित आवरण'), { size: 13, at: 1 });
      },
      ['river', 'fish', 'pollution'],
      ask(
        cap('Why do fish suffer under the green blanket?', 'हरित आवरण के नीचे मछलियों को कष्ट क्यों होता है?'),
        cap('It is hard to breathe', 'साँस लेना कठिन होता है'),
        [cap('The water is too cold', 'पानी बहुत ठंडा है'), cap('There is too much food', 'बहुत ज़्यादा भोजन है')],
        cap('The thick plant cover chokes the life under it.', 'पौधों की मोटी परत नीचे के जीवन का दम घोंट देती है।'),
        0,
      ),
    ),
    step(
      'helpers',
      cap('Many people now work to keep waste out of rivers. The Namami Gange programme helps clean the river Ganga.', 'अब बहुत लोग नदियों से कचरा दूर रखने का काम कर रहे हैं। नमामि गंगे कार्यक्रम गंगा नदी को स्वच्छ करने में मदद करता है।'),
      d => {
        d.line([16, 150], [170, 150], { stroke: 2.5 });
        waterBody(d, 170, 304, 160, 204, { at: 0 });
        [60, 120].forEach((x, i) => person(d, { at: [x, 150], look: i ? 'girl' : 'boy', height: 76, pose: 'bend', start: 0.3 + i * 0.3 }));
        thing(d, 'basket', { at: [156, 138], size: 14, start: 1 });
        animal(d, 'fish', { at: [240, 180], scale: 0.9, start: 1.4 });
        label(d, [160, 50], cap('Namami Gange', 'नमामि गंगे'), { at: 1.2 });
      },
      ['river', 'waste'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Floods

const flood: Lesson = {
  id: 'c5-evs-ch2-flood',
  section: 'flood',
  title: cap('When a river floods', 'जब नदी में बाढ़ आती है'),
  steps: [
    step(
      'overflow',
      cap('After very heavy rain I grow wide, deep and fast. I spill over my banks and cover houses, fields and roads.', 'बहुत भारी वर्षा के बाद मैं चौड़ी, गहरी और तेज़ हो जाती हूँ। मैं किनारे लाँघकर घरों, खेतों और सड़कों को ढक लेती हूँ।'),
      d => {
        cloudShape(d, [160, 46], 110);
        rainStreaks(d, { x: 100, y: 68, w: 120, h: 30 }, 6, { at: 0.3 });
        d.path([[16, 140], [90, 140], [100, 200], [220, 200], [230, 140], [304, 140]], { stroke: 2.5, at: 0 });
        house(d, 270, 140, 16, 0);
        d.rect([100, 170], [220, 200], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 0, hideAt: 1.2 });
        d.rect([16, 120], [304, 200], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 1.2 });
        waterLines(d, 20, 300, 120, { rows: 1, at: 1.2 });
        label(d, [160, 226], cap('Water over the banks', 'किनारों के ऊपर पानी'), { size: 13, at: 1.6 });
      },
      ['flood', 'rain', 'river'],
    ),
    step(
      'trees',
      cap('Trees slow down rainwater and help the soil soak it up. With no trees, water rushes over the land and causes floods.', 'पेड़ वर्षा के पानी को धीमा करते हैं और मिट्टी को उसे सोखने में मदद करते हैं। पेड़ न हों तो पानी तेज़ी से बहकर बाढ़ लाता है।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        d.line([24, 150], [148, 150], { stroke: 2.5 });
        [50, 90, 128].forEach((x, i) => thing(d, 'tree', { at: [x, 150], size: 18, start: 0.2 + i * 0.1 }));
        [50, 90, 128].forEach((x, i) => arrow(d, [x, 154], [x, 182], { role: 'primary', at: 0.8 + i * 0.1 }));
        label(d, [86, 214], cap('Trees: soaks in', 'पेड़: पानी सोखा'), { size: 13, at: 1 });
        panel(d, [164, 30], [304, 190], { at: 1.2 });
        d.line([172, 110], [296, 160], { stroke: 2.5, at: 1.2 });
        rainStreaks(d, { x: 180, y: 50, w: 100, h: 30 }, 5, { at: 1.4 });
        arrow(d, [190, 106], [290, 146], { role: 'accent', stroke: 4, at: 1.8 });
        label(d, [234, 214], cap('No trees: runs off', 'पेड़ नहीं: बह गया'), { size: 13, at: 2 });
      },
      ['tree', 'soil', 'flood'],
      ask(
        cap('How do trees help stop floods?', 'पेड़ बाढ़ रोकने में कैसे मदद करते हैं?'),
        cap('They slow down rainwater', 'वे वर्षा का पानी धीमा करते हैं'),
        [cap('They make more rain', 'वे ज़्यादा वर्षा लाते हैं'), cap('They block rivers', 'वे नदियाँ रोकते हैं')],
        cap('Slow water has time to soak into the soil.', 'धीमे पानी को मिट्टी में समाने का समय मिलता है।'),
        0,
      ),
    ),
    step(
      'effects',
      cap('A flood brings many problems: dirty water, broken roads, lost crops, no electricity, illness, damaged homes and closed schools.', 'बाढ़ बहुत-सी परेशानियाँ लाती है: गंदा पानी, टूटी सड़कें, नष्ट फ़सलें, बिजली नहीं, बीमारी, टूटे घर और बंद विद्यालय।'),
      d => {
        const items: [Bi, (dd: Draw, c: Pt, at: number) => void][] = [
          [cap('Roads', 'सड़कें'), (dd, c, at) => dd.path([[c[0] - 22, c[1]], [c[0] - 4, c[1]], [c[0] + 4, c[1] - 8], [c[0] + 22, c[1] - 8]], { stroke: 3, at })],
          [cap('Crops', 'फ़सलें'), (dd, c, at) => glyph(dd, paddy, { at: [c[0], c[1] + 10], size: 16, standing: true, start: at })],
          [cap('Homes', 'घर'), (dd, c, at) => house(dd, c[0], c[1] + 10, 12, at)],
          [cap('Schools', 'विद्यालय'), (dd, c, at) => thing(dd, 'school', { at: [c[0], c[1] + 12], size: 20, start: at })],
        ];
        items.forEach(([name, draw], i) => {
          const c: Pt = [50 + i * 74, 110];
          draw(d, c, i * 0.4);
          cross(d, [c[0] + 18, c[1] - 30], { at: i * 0.4 + 0.3 });
          label(d, [c[0], 160], name, { size: 13, at: i * 0.4 + 0.2 });
        });
      },
      ['flood', 'road', 'school'],
    ),
  ],
};

const floodSafety: Lesson = {
  id: 'c5-evs-ch2-flood-safety',
  section: 'flood',
  title: cap('Staying safe in a flood', 'बाढ़ में सुरक्षित रहना'),
  steps: [
    step(
      'before',
      cap('Before a flood: watch the local news. Pack an emergency bag with food, medicines and a torch. Leave early if told to.', 'बाढ़ से पहले: स्थानीय समाचार देखो। भोजन, दवाइयों और टॉर्च वाला आपातकालीन थैला तैयार रखो। कहा जाए तो जल्दी निकलो।'),
      d => {
        thing(d, 'bag', { at: [160, 120], size: 50 });
        glyph(d, torch, { at: [60, 90], size: 24, start: 0.5 });
        glyph(d, firstAid, { at: [60, 160], size: 22, start: 0.8 });
        thing(d, 'banana', { at: [260, 100], size: 20, start: 1.1 });
        thing(d, 'bottle', { at: [260, 160], size: 22, start: 1.3 });
        label(d, [160, 210], cap('Emergency bag', 'आपातकालीन थैला'), { at: 1.6 });
      },
      ['bag', 'medicine', 'torch', 'news'],
    ),
    step(
      'during',
      cap('During a flood: do not walk or drive in flood water. Go to higher ground. Untie cattle and lead them to a safer place.', 'बाढ़ के समय: बाढ़ के पानी में मत चलो, न गाड़ी चलाओ। ऊँची जगह जाओ। पशुओं को खोलकर सुरक्षित जगह ले जाओ।'),
      d => {
        d.path([[16, 200], [160, 200], [220, 120], [304, 120]], { stroke: 2.5 });
        d.rect([16, 160], [190, 200], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true });
        waterLines(d, 20, 186, 160, { rows: 1 });
        person(d, { at: [70, 196], look: 'boy', height: 60, pose: 'walk', dash: true, start: 0.3 });
        cross(d, [70, 112], { at: 0.6 });
        person(d, { at: [240, 120], look: 'girl', height: 76, start: 1 });
        animal(d, 'cow', { at: [282, 120], scale: 1.1, start: 1.3 });
        tick(d, [260, 30], { at: 1.6 });
        label(d, [260, 226], cap('Higher ground', 'ऊँची जगह'), { size: 13, at: 1.6 });
      },
      ['flood', 'safe', 'cattle'],
      ask(
        cap('Where should you go during a flood?', 'बाढ़ के समय तुम्हें कहाँ जाना चाहिए?'),
        cap('To higher ground', 'ऊँची जगह पर'),
        [cap('Into the flood water', 'बाढ़ के पानी में'), cap('To the river bank', 'नदी के किनारे')],
        cap('Flood water is deep and fast. High ground keeps you dry and safe.', 'बाढ़ का पानी गहरा और तेज़ होता है। ऊँची जगह पर तुम सुरक्षित रहते हो।'),
        1,
      ),
    ),
    step(
      'after',
      cap('After a flood: do not touch power lines. Go home only when it is declared safe. Clean and disinfect things at home.', 'बाढ़ के बाद: बिजली के तार मत छुओ। सुरक्षित घोषित होने पर ही घर जाओ। घर की चीज़ें साफ़ और कीटाणुरहित करो।'),
      d => {
        d.line([60, 40], [60, 200], { stroke: 3 });
        d.path([[60, 50], [120, 70], [150, 130]], { stroke: 2.5, at: 0.3 });
        cross(d, [150, 150], { at: 0.8 });
        label(d, [90, 226], cap('Power line', 'बिजली का तार'), { size: 13, at: 0.8 });
        house(d, 240, 190, 26, 1.2);
        tick(d, [240, 110], { at: 1.8 });
        label(d, [240, 226], cap('Safe to return', 'लौटना सुरक्षित'), { size: 13, at: 1.8 });
      },
      ['electricity', 'safe'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// When a river runs dry

const runDry: Lesson = {
  id: 'c5-evs-ch2-dry',
  section: 'dry',
  title: cap('When a river runs dry', 'जब नदी सूख जाती है'),
  steps: [
    step(
      'cracks',
      cap('Think of a day with no water at home. When a river stays dry for a long time, families may have to move away. Animals suffer too.', 'सोचो, घर में एक दिन पानी न हो। जब नदी बहुत समय तक सूखी रहती है, तो परिवारों को घर छोड़ना पड़ सकता है। पशु भी कष्ट पाते हैं।'),
      d => {
        thing(d, 'sun', { at: [270, 40], size: 22 });
        d.line([16, 150], [304, 150], { stroke: 2.5 });
        [[40, 160, 70, 180], [90, 156, 110, 186], [150, 162, 180, 176], [210, 156, 230, 190], [260, 160, 290, 178]].forEach(([a, b, c, e], i) => d.path([[a ?? 0, b ?? 0], [((a ?? 0) + (c ?? 0)) / 2, (e ?? 0) - 8], [c ?? 0, e ?? 0]], { role: 'grid', stroke: 2, at: 0.3 + i * 0.1 }));
        person(d, { at: [100, 150], look: 'woman', height: 80, pose: 'walk', start: 1 });
        thing(d, 'pot', { at: [114, 64], size: 10, start: 1.2 });
        animal(d, 'cow', { at: [200, 150], scale: 1, start: 1.4 });
      },
      ['dry', 'river', 'village'],
    ),
    step(
      'cities',
      cap('In 2019, Chennai ran out of stored water, and trains brought water from other districts. In 2022, heavy rain flooded Bengaluru.', '2019 में चेन्नई के जलाशय सूख गए, और दूसरे ज़िलों से ट्रेनों से पानी आया। 2022 में भारी वर्षा से बेंगलुरु में बाढ़ आई।'),
      d => {
        train(d, 140, 110, 2);
        thing(d, 'drop', { at: [62, 64], size: 10, start: 0.4 });
        thing(d, 'drop', { at: [112, 64], size: 10, start: 0.5 });
        label(d, [90, 136], cap(`${CITIES[0].city.en} ${CITIES[0].year}`, `${CITIES[0].city.hi} ${CITIES[0].year}`), { size: 13, at: 0.6 });
        cloudShape(d, [250, 60], 80, { at: 1 });
        rainStreaks(d, { x: 214, y: 80, w: 72, h: 30 }, 5, { at: 1.2 });
        d.rect([200, 150], [300, 180], { role: 'primary', fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 1.4 });
        waterLines(d, 204, 296, 150, { rows: 1, at: 1.4 });
        label(d, [250, 206], cap(`${CITIES[1].city.en} ${CITIES[1].year}`, `${CITIES[1].city.hi} ${CITIES[1].year}`), { size: 13, at: 1.6 });
      },
      ['train', 'city', 'flood'],
      ask(
        cap('How did Chennai get water in 2019?', '2019 में चेन्नई को पानी कैसे मिला?'),
        cap('By special trains', 'विशेष ट्रेनों से'),
        [cap('From its full reservoirs', 'भरे जलाशयों से'), cap('From the sea', 'समुद्र से')],
        cap('Its reservoirs had dried up, so trains brought water.', 'इसके जलाशय सूख गए थे, इसलिए ट्रेनें पानी लाईं।'),
        0,
      ),
    ),
    step(
      'atm',
      cap('Some towns have water ATMs. Drop a coin or tap a card, and the machine fills your bottle with clean water.', 'कुछ शहरों में जल ए.टी.एम. होते हैं। सिक्का डालो या कार्ड लगाओ, तो मशीन तुम्हारी बोतल में साफ़ पानी भर देती है।'),
      d => {
        ground(d);
        glyph(d, waterAtm, { at: [140, 196], size: 50, standing: true });
        person(d, { at: [230, 196], look: 'boy', height: 90, pose: 'hold', facing: 'left', holding: 'bottle', start: 0.6 });
        label(d, [140, 40], cap('Water ATM', 'जल ए.टी.एम.'), { at: 0.4 });
      },
      ['water', 'drink'],
    ),
  ],
};

const saveWater: Lesson = {
  id: 'c5-evs-ch2-save-water',
  section: 'dry',
  title: cap('Every drop counts', 'हर बूँद क़ीमती है'),
  steps: [
    step(
      'brush',
      cap('Close the tap when you brush your teeth, and open it only to rinse. Clean water is too precious to waste.', 'दाँत साफ़ करते समय नल बंद रखो, केवल कुल्ला करने के लिए खोलो। साफ़ पानी इतना क़ीमती है कि उसे बर्बाद नहीं करना चाहिए।'),
      d => {
        glyph(d, tap, { at: [110, 80], size: 50 });
        tick(d, [160, 120], { at: 0.6 });
        glyph(d, toothbrush, { at: [220, 150], size: 46, start: 0.4 });
        label(d, [130, 200], cap('Tap off', 'नल बंद'), { at: 0.8 });
      },
      ['tap', 'water'],
    ),
    step(
      'leak',
      cap('Ask an adult to fix a leaking tap. A few drops every second add up to a lot of water.', 'टपकते नल को किसी बड़े की मदद से ठीक कराओ। हर पल की कुछ बूँदें मिलकर बहुत सारा पानी बन जाती हैं।'),
      d => {
        glyph(d, tap, { at: [100, 70], size: 44 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [124, 100], size: 6, start: 0.3 + i * 0.5, move: { at: 0.4 + i * 0.5, dur: 0.5, translate: [0, 70] }, hideAt: i < 2 ? 0.9 + i * 0.5 : undefined }));
        thing(d, 'drop', { at: [124, 104], size: 6, start: 0 });
        thing(d, 'bucket', { at: [124, 186], size: 24, start: 0 });
        person(d, { at: [230, 196], look: 'adult', height: 100, pose: 'hold', facing: 'left', start: 1.8 });
      },
      ['tap', 'water'],
    ),
    step(
      'reuse',
      cap('Water left after washing fruits and vegetables is still clean. Use it to water the plants.', 'फल और सब्ज़ियाँ धोने के बाद बचा पानी साफ़ होता है। उससे पौधों को पानी दो।'),
      d => {
        ground(d);
        thing(d, 'bowl', { at: [90, 120], size: 34 });
        thing(d, 'apple', { at: [80, 104], size: 12, start: 0.3 });
        arrow(d, [130, 130], [190, 160], { role: 'primary', at: 0.8 });
        thing(d, 'plant', { at: [230, 196], size: 30, start: 1.2 });
      },
      ['water', 'tree'],
      ask(
        cap('What can you do with water left from washing vegetables?', 'सब्ज़ियाँ धोने के बाद बचे पानी का क्या करोगे?'),
        cap('Water the plants', 'पौधों में डालूँगा'),
        [cap('Pour it down the drain', 'नाली में बहा दूँगा'), cap('Leave the tap open', 'नल खुला छोड़ूँगा')],
        cap('That water is still clean, so plants can use it.', 'वह पानी अब भी साफ़ है, पौधे उसे काम में ले सकते हैं।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 2,
  topicId: 'class5.world.2',
  title: chapterTitle(5, 'evs', 2),
  sections: SECTIONS,
  lessons: [riddle, source, map, lifeHeld, delta, support, dams, pollution, dissolve, greenBlanket, flood, floodSafety, runDry, saveWater],
};
