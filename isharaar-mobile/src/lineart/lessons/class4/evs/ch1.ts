/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 1: Living Together (मिलकर साथ रहना).
 * Book: Our Wondrous World, deev101.pdf / dhev101.pdf. Lesson ids start with `c4-evs-ch1-`.
 * Test: __tests__/lineart/class4/evs/chapter1.test.ts.
 *
 * Book order: Chandan's village, people and places that connect us, public places, the Van Mahotsav plan, helping
 * hands (Sheela, Sameer, Babita, Noor), workers and their tools, the celebration, the community bridge in Kanker,
 * ant and bee communities, sharing a meal, Uruka and Khetala, the school team, and the place riddles (the rhymes
 * are retold as picture clues; their sound words are left out).
 */
import type { Draw } from '@/lineart/draw';
import { truck } from '@/lineart/gen/science/ch3-food';
import { bus } from '@/lineart/gen/science/ch11-treasures';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  antHill,
  arrow,
  ask,
  bamboo,
  bee,
  bench,
  bhelaGhar,
  bigPot,
  bridge,
  broom,
  building,
  busStop,
  cap,
  cross,
  dayStrip,
  envelope,
  grainStalk,
  hammer,
  hive,
  label,
  labelled,
  leafPlate,
  letterBox,
  microphone,
  named,
  panel,
  pliers,
  riverBand,
  sack,
  sapling,
  saw,
  sickle,
  slide,
  speech,
  stall,
  stone,
  streetLight,
  swing,
  trowel,
  wateringCan,
  wideBanyan,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Van Mahotsav, the Tree Planting Festival: every year in the rainy season, 1 July to 7 July (page 6). */
export const VAN_MAHOTSAV = { from: 1, to: 7, month: cap('July', 'जुलाई') } as const;
export const VAN_MAHOTSAV_DAYS = VAN_MAHOTSAV.to - VAN_MAHOTSAV.from + 1;

/** Helping Hands (pages 6-7): who offered to do what. */
export const HELPERS = [
  { name: cap('Sheela', 'शीला'), job: cap('Says the park needs repairs', 'उद्यान की मरम्मत की बात करती है') },
  { name: cap('Sameer', 'समीर'), job: cap('Fixes the benches', 'बेंच ठीक करता है') },
  { name: cap('Babita', 'बबिता'), job: cap('Repairs the street light', 'प्रकाश स्तंभ ठीक करती है') },
  { name: cap('Noor', 'नूर'), job: cap('Brings saplings', 'पौधे लाता है') },
] as const;

/** The groups at the celebration (page 9). */
export const GROUPS = [cap('Cleaning', 'सफाई'), cap('Planting', 'पौधे लगाना'), cap('Watering', 'पानी देना'), cap('Cooking', 'खाना बनाना')] as const;

/** Workers and tools (page 8). Only the mason row is printed; the other four are named from the pictures. */
export const WORKERS = [
  { worker: cap('Mason', 'मिस्त्री'), tool: cap('Trowel', 'कन्नी'), printed: true },
  { worker: cap('Carpenter', 'बढ़ई'), tool: cap('Saw', 'आरी'), printed: false },
  { worker: cap('Gardener', 'माली'), tool: cap('Watering can', 'झारा'), printed: false },
  { worker: cap('Sweeper', 'सफाई कर्मी'), tool: cap('Broom', 'झाड़ू'), printed: false },
  { worker: cap('Electrician', 'बिजली मिस्त्री'), tool: cap('Pliers', 'प्लास'), printed: false },
] as const;

/** The community bridge (page 9). */
export const BRIDGE = { town: cap('Kanker', 'कांकेर'), state: cap('Chhattisgarh', 'छत्तीसगढ़'), river: cap('Chinar', 'चिनार'), year: 2024, days: 2 } as const;

/** Ant and bee communities (page 10). */
export const ANT_JOBS = [cap('Collect food', 'भोजन इकट्ठा करना'), cap('Look after babies', 'बच्चे सँभालना'), cap('Protect the home', 'घर की रक्षा')] as const;
export const BEE_JOBS = [cap('Gather food', 'भोजन जुटाना'), cap('Protect the young', 'बच्चों की रक्षा'), cap('Build hives', 'छत्ते बनाना')] as const;

/** Uruka (page 12) and Khetala (page 13). */
export const URUKA = { day: 14, month: cap('January', 'जनवरी'), state: cap('Assam', 'असम'), hut: cap('Bhela Ghar', 'भेला घर') } as const;
export const KHETALA = { state: cap('Sikkim', 'सिक्किम'), name: cap('Khetala', 'खेताला') } as const;

/** The riddles' answers (pages 14-15), in the book's order. */
export const RIDDLES = [cap('Bus stop', 'बस स्टैंड'), cap('Post office', 'डाकघर'), cap('Market', 'बाज़ार'), cap('Park', 'उद्यान')] as const;

const SECTIONS: Section[] = [
  { id: 'village', title: cap('A tour around my village', 'मेरे गाँव की सैर'), ref: '1' },
  { id: 'van-mahotsav', title: cap('Van Mahotsav', 'वन महोत्सव'), ref: '1' },
  { id: 'helping', title: cap('Helping hands', 'समुदाय में सहयोग'), ref: '1' },
  { id: 'bridge', title: cap('Communities work together', 'समुदाय मिलकर काम करते हैं'), ref: '1' },
  { id: 'feast', title: cap('Sharing a meal', 'मिल-जुलकर खाना'), ref: '1' },
  { id: 'school', title: cap('Our school, our team', 'हमारा विद्यालय, हमारा समूह'), ref: '1' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A brick wall from x0 to x1, standing on y, `rows` rows high. */
function brickWall(d: Draw, x0: number, x1: number, y: number, rows: number, at = d.t): void {
  for (let r = 0; r < rows; r++) {
    const yy = y - (r + 1) * 12;
    const off = r % 2 === 0 ? 0 : 12;
    for (let x = x0 + off - (off ? 24 : 0); x < x1; x += 24) {
      const a = Math.max(x0, x);
      const b = Math.min(x1, x + 24);
      if (b - a > 4) {
        d.rect([a, yy], [b, yy + 12], { stroke: 1.5, role: 'accent', at: at + r * 0.1 });
      }
    }
  }
}

/** A calendar page with a big day number and the month under it. */
function calendarPage(d: Draw, c: Pt, day: number, month: Bi, at = d.t): void {
  d.rect([c[0] - 40, c[1] - 46], [c[0] + 40, c[1] + 46], { stroke: 2.5, at });
  d.rect([c[0] - 40, c[1] - 46], [c[0] + 40, c[1] - 26], { stroke: 2, role: 'accent', fill: 'accent', fillOpacity: 0.3, at });
  d.text([c[0], c[1] + 14], String(day), { size: 34, at: at + 0.2 });
  d.text([c[0], c[1] + 36], month, { size: 13, at: at + 0.3 });
}

/** A pit cut into the ground at x (ground line y). */
function pit(d: Draw, x: number, y: number, filled: boolean, at = d.t): void {
  d.line([16, y], [x - 34, y], { role: 'grid', stroke: 2, at });
  d.line([x + 34, y], [304, y], { role: 'grid', stroke: 2, at });
  d.path([[x - 34, y], [x - 26, y + 44], [x + 26, y + 44], [x + 34, y]], { stroke: 2.5, at, fill: filled ? 'grid' : undefined, fillOpacity: filled ? 0.5 : undefined });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const village: Lesson = {
  id: 'c4-evs-ch1-village',
  section: 'village',
  title: cap("Chandan's village", 'चंदन का गाँव'),
  steps: [
    step(
      'chandan',
      cap('This is Chandan. He lives in a beautiful village.', 'यह चंदन है। वह एक सुंदर गाँव में रहता है।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [52, 196], size: 32 });
        thing(d, 'hut', { at: [118, 196], size: 24, start: 0.3 });
        thing(d, 'tree', { at: [288, 196], size: 24, start: 0.5 });
        animal(d, 'cow', { at: [236, 196], scale: 0.7, start: 0.7, facing: 'left' });
        named(d, 176, cap('Chandan', 'चंदन'), { at: 0.9, height: 88 });
        thing(d, 'sun', { at: [40, 40], size: 16, start: 0.2 });
      },
      ['village'],
    ),
    step(
      'kabaddi',
      cap('A big playground is near his house. After school, Chandan plays kabaddi there with his friends.', 'उसके घर के पास एक बड़ा खेल का मैदान है। विद्यालय के बाद चंदन वहाँ मित्रों के साथ कबड्डी खेलता है।'),
      d => {
        d.rect([24, 120], [296, 200], { stroke: 2, role: 'grid' });
        d.line([160, 120], [160, 200], { stroke: 2, role: 'grid', dash: true });
        person(d, { at: [110, 196], look: 'boy', height: 72, pose: 'run', start: 0.4 });
        person(d, { at: [200, 196], look: 'girl', height: 72, pose: 'catch', facing: 'left', start: 0.6 });
        person(d, { at: [250, 196], look: 'boy', height: 72, pose: 'catch', facing: 'left', start: 0.8 });
        label(d, [160, 70], cap('Kabaddi', 'कबड्डी'), { size: 18, at: 1.1 });
        label(d, [160, 222], cap('Playground', 'खेल का मैदान'), { at: 1.3 });
      },
      ['play', 'friend'],
    ),
    step(
      'banyan',
      cap('A big banyan tree stands at the corner. The elders sit under it and talk with each other.', 'मैदान के कोने पर एक बड़ा बरगद का पेड़ है। बड़े-बुजुर्ग उसके नीचे बैठकर आपस में बातें करते हैं।'),
      d => {
        ground(d);
        glyph(d, wideBanyan, { at: [160, 196], size: 74, standing: true });
        person(d, { at: [114, 196], look: 'adult', height: 66, pose: 'sit', start: 0.6 });
        person(d, { at: [206, 196], look: 'woman', height: 66, pose: 'sit', facing: 'left', start: 0.8 });
        label(d, [160, 22], cap('Banyan tree', 'बरगद का पेड़'), { at: 1.1 });
        label(d, [160, 222], cap('Elders', 'बड़े-बुजुर्ग'), { at: 1.3 });
      },
      ['tree', 'people'],
      ask(
        cap('Where do the elders meet to talk?', 'बड़े-बुजुर्ग बातें करने कहाँ मिलते हैं?'),
        cap('Under the banyan tree', 'बरगद के पेड़ के नीचे'),
        [cap('In the river', 'नदी में'), cap('On the bus', 'बस में')],
        cap('Chandan says the elders gather under the big banyan tree.', 'चंदन बताता है कि बुजुर्ग बड़े बरगद के नीचे इकट्ठा होते हैं।'),
        1,
      ),
    ),
  ],
};

const places: Lesson = {
  id: 'c4-evs-ch1-places',
  section: 'village',
  title: cap('People and places help us', 'लोग और स्थान हमारी मदद करते हैं'),
  steps: [
    step(
      'shop',
      cap('A shopkeeper sells food, clothes and things we need every day.', 'दुकानदार खाने का सामान, कपड़े और रोज़ की ज़रूरत की चीज़ें बेचता है।'),
      d => {
        ground(d);
        stall(d, 110, 196, 130, { goods: 'veg' });
        named(d, 206, cap('Shopkeeper', 'दुकानदार'), { look: 'adult', facing: 'left', at: 0.6 });
        named(d, 284, cap('Buyer', 'ग्राहक'), { look: 'girl', facing: 'left', height: 70, at: 0.9 });
      },
      ['shop', 'food'],
    ),
    step(
      'road',
      cap('A road joins people who live in different places. Goods move easily on it.', 'सड़क अलग-अलग जगहों पर रहने वाले लोगों को जोड़ती है। इस पर सामान आसानी से आता-जाता है।'),
      d => {
        thing(d, 'house', { at: [44, 150], size: 24 });
        thing(d, 'house', { at: [276, 150], size: 24 });
        d.line([16, 160], [304, 160], { stroke: 2.5 });
        d.line([16, 200], [304, 200], { stroke: 2.5 });
        d.line([24, 180], [296, 180], { stroke: 2, role: 'grid', dash: true });
        glyph(d, truck, { at: [90, 176], size: 24, start: 0.5, move: { at: 1, dur: 2, translate: [130, 0] } });
        label(d, [160, 226], cap('Road', 'सड़क'), { at: 0.4 });
      },
      ['road', 'goods'],
    ),
    step(
      'health-police',
      cap('The health centre treats people who are ill. The police keep us safe.', 'स्वास्थ्य केंद्र में बीमार लोगों का इलाज होता है। पुलिस हमें सुरक्षित रखती है।'),
      d => {
        ground(d);
        building(d, 92, 120, 86, cap('Health centre', 'स्वास्थ्य केंद्र'), { mark: 'plus' });
        building(d, 238, 100, 76, cap('Police', 'पुलिस'), { mark: 'star', at: 0.8 });
      },
      ['hospital', 'police'],
      ask(
        cap('Where do people go when they are ill?', 'बीमार होने पर लोग कहाँ जाते हैं?'),
        cap('Health centre', 'स्वास्थ्य केंद्र'),
        [cap('Road', 'सड़क'), cap('Shop', 'दुकान')],
        cap('The health centre gives treatment for illness.', 'स्वास्थ्य केंद्र में बीमारी का इलाज होता है।'),
        2,
      ),
    ),
    step(
      'public',
      cap('Schools, markets, playgrounds and roads are public places. Everyone uses them.', 'विद्यालय, बाज़ार, खेल के मैदान और सड़कें सार्वजनिक स्थान हैं। सब इनका उपयोग करते हैं।'),
      d => {
        const xs = [50, 123, 197, 270];
        xs.forEach((x, i) => panel(d, [x - 34, 60], [x + 34, 160], { at: i * 0.3 }));
        thing(d, 'school', { at: [50, 146], size: 24 });
        stall(d, 123, 150, 44, { at: 0.3, goods: 'fruit' });
        swing(d, 197, { y: 150, h: 70, w: 28, at: 0.6 });
        d.line([248, 150], [262, 70], { stroke: 2, at: 0.9 });
        d.line([292, 150], [278, 70], { stroke: 2, at: 0.9 });
        d.line([270, 146], [270, 76], { stroke: 1.5, role: 'grid', dash: true, at: 0.9 });
        [cap('School', 'विद्यालय'), cap('Market', 'बाज़ार'), cap('Playground', 'मैदान'), cap('Road', 'सड़क')].forEach((t, i) => label(d, [xs[i] ?? 0, 182], t, { size: 13, at: 0.2 + i * 0.3 }));
      },
      ['school', 'market', 'road'],
    ),
  ],
};

const vanMahotsav: Lesson = {
  id: 'c4-evs-ch1-van-mahotsav',
  section: 'van-mahotsav',
  title: cap('Getting ready for Van Mahotsav', 'वन महोत्सव की तैयारी'),
  steps: [
    step(
      'plan',
      cap('Van Mahotsav is coming. John wants to clean the park near the school and plant trees.', 'वन महोत्सव आने वाला है। जॉन विद्यालय के पास का उद्यान साफ करना और पेड़ लगाना चाहता है।'),
      d => {
        ground(d);
        named(d, 70, cap('John', 'जॉन'));
        named(d, 160, cap('Chandan', 'चंदन'), { at: 0.2 });
        named(d, 250, cap('Mallika', 'मल्लिका'), { look: 'girl', facing: 'left', at: 0.4 });
        speech(d, [110, 48], 150, cap('Clean the park!', 'उद्यान साफ करें!'), [76, 100], { at: 0.8 });
        speech(d, [210, 78], 130, cap('Plant trees!', 'पेड़ लगाएँ!'), [160, 102], { at: 1.3 });
      },
      ['park', 'cleanliness', 'tree'],
    ),
    step(
      'air',
      cap("Mallika's grandmother walks in the park every morning. Trees will give her better air.", 'मल्लिका की दादी हर सुबह उद्यान में टहलती हैं। पेड़ों से उन्हें अच्छी हवा मिलेगी।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [44, 44], size: 18 });
        thing(d, 'tree', { at: [236, 196], size: 34, start: 0.3 });
        thing(d, 'tree', { at: [288, 196], size: 26, start: 0.4 });
        named(d, 120, cap('Grandmother', 'दादी'), { look: 'woman', pose: 'walk', at: 0.6, height: 86 });
        [70, 90, 110].forEach((y, i) => d.path([[200 - i * 6, y], [176 - i * 6, y + 4], [156 - i * 6, y]], { role: 'primary', stroke: 2, at: 1.2 + i * 0.2 }));
      },
      ['grandmother', 'morning', 'air'],
    ),
    step(
      'invite',
      cap('Chandan says they should invite their families too.', 'चंदन कहता है कि अपने परिवार वालों को भी बुलाएँ।'),
      d => {
        ground(d);
        named(d, 64, cap('Chandan', 'चंदन'), { pose: 'wave' });
        speech(d, [96, 60], 90, cap('Come!', 'आइए!'), [74, 102], { at: 0.4 });
        person(d, { at: [176, 196], look: 'adult', height: 96, pose: 'walk', facing: 'left', start: 0.8 });
        person(d, { at: [226, 196], look: 'woman', height: 92, pose: 'walk', facing: 'left', start: 1 });
        person(d, { at: [272, 196], look: 'girl', height: 66, pose: 'walk', facing: 'left', start: 1.2 });
        label(d, [226, 222], cap('Family', 'परिवार'), { at: 1.4 });
      },
      ['family', 'come'],
    ),
    step(
      'dates',
      cap('Van Mahotsav is the Tree Planting Festival. Every year it is held in the rainy season, from 1 to 7 July.', 'वन महोत्सव को वृक्षारोपण महोत्सव भी कहते हैं। यह हर साल वर्षा ऋतु में 1 से 7 जुलाई तक मनाया जाता है।'),
      d => {
        thing(d, 'rain', { at: [160, 36], size: 22 });
        label(d, [160, 84], VAN_MAHOTSAV.month, { size: 16, at: 0.3 });
        const w = 30;
        const x0 = 160 - (VAN_MAHOTSAV_DAYS * (w + 4) - 4) / 2;
        dayStrip(d, x0, 96, VAN_MAHOTSAV.from, VAN_MAHOTSAV.to, { at: 0.5, w });
        ground(d);
        [60, 110, 160, 210, 260].forEach((x, i) => sapling(d, x, 26, { at: 2.2 + i * 0.15 }));
      },
      ['tree', 'rain', 'festival'],
      ask(
        cap('For how many days is Van Mahotsav held?', 'वन महोत्सव कितने दिन मनाया जाता है?'),
        cap(String(VAN_MAHOTSAV_DAYS), String(VAN_MAHOTSAV_DAYS)),
        [VAN_MAHOTSAV_DAYS - 2, VAN_MAHOTSAV_DAYS + 3].map(n => cap(String(n), String(n))),
        cap(`From ${VAN_MAHOTSAV.from} July to ${VAN_MAHOTSAV.to} July is ${VAN_MAHOTSAV_DAYS} days.`, `${VAN_MAHOTSAV.from} से ${VAN_MAHOTSAV.to} जुलाई तक ${VAN_MAHOTSAV_DAYS} दिन होते हैं।`),
        1,
      ),
    ),
  ],
};

const helping: Lesson = {
  id: 'c4-evs-ch1-helping-hands',
  section: 'helping',
  title: cap('Helping hands', 'मदद के हाथ'),
  steps: [
    step(
      'gather',
      cap('Parents and villagers join in. They meet under the big banyan tree to plan the festival.', 'माता-पिता और गाँव वाले भी साथ आते हैं। वे बड़े बरगद के नीचे उत्सव की योजना बनाते हैं।'),
      d => {
        ground(d);
        glyph(d, wideBanyan, { at: [160, 196], size: 74, standing: true });
        person(d, { at: [40, 196], look: 'woman', height: 84, start: 0.5 });
        person(d, { at: [114, 196], look: 'adult', height: 66, pose: 'sit', start: 0.7 });
        person(d, { at: [206, 196], look: 'adult', height: 66, pose: 'sit', facing: 'left', start: 0.9 });
        person(d, { at: [282, 196], look: 'woman', height: 84, facing: 'left', start: 1.1 });
        label(d, [160, 222], cap('Planning together', 'मिलकर योजना'), { at: 1.4 });
      },
      ['together', 'people'],
    ),
    step(
      'sameer',
      cap('Sheela says the park needs repairs. Sameer fixes the benches with wood and nails.', 'शीला कहती है कि उद्यान को मरम्मत चाहिए। समीर लकड़ी और कीलों से बेंच ठीक करता है।'),
      d => {
        ground(d);
        named(d, 54, cap('Sheela', 'शीला'), { look: 'woman' });
        named(d, 136, cap('Sameer', 'समीर'), { look: 'adult', pose: 'bend', at: 0.5 });
        glyph(d, bench, { at: [254, 196], size: 40, standing: true, start: 0.8 });
        glyph(d, hammer, { at: [200, 136], size: 16, start: 1.1 });
      },
      ['bench', 'wood'],
    ),
    step(
      'babita',
      cap('Babita repairs the street light next to the park.', 'बबिता उद्यान के पास वाली गली का प्रकाश स्तंभ ठीक करती है।'),
      d => {
        ground(d);
        named(d, 100, cap('Babita', 'बबिता'), { look: 'woman', pose: 'point' });
        glyph(d, streetLight(false), { at: [210, 196], size: 80, standing: true, hideAt: 1.4 });
        glyph(d, streetLight(true), { at: [210, 196], size: 80, standing: true, start: 1.4 });
        label(d, [236, 222], cap('Street light', 'प्रकाश स्तंभ'), { at: 0.4 });
      },
      ['light', 'repair'],
    ),
    step(
      'noor',
      cap('Noor brings saplings from his plant nursery. They plant them along the edge of the park.', 'नूर अपनी पौधशाला से पौधे लाता है। वे उन्हें उद्यान के किनारों पर लगाते हैं।'),
      d => {
        ground(d);
        named(d, 56, cap('Noor', 'नूर'), { look: 'adult' });
        d.line([110, 168], [300, 168], { stroke: 2, role: 'grid', dash: true, at: 0.3 });
        [130, 170, 210, 250, 290].forEach((x, i) => sapling(d, x, 26, { at: 0.6 + i * 0.3 }));
        label(d, [210, 222], cap('Saplings', 'पौधे'), { at: 2.2 });
      },
      ['tree', 'garden'],
      ask(
        cap('Who repairs the street light?', 'प्रकाश स्तंभ कौन ठीक करता है?'),
        cap('Babita', 'बबिता'),
        [cap('Sameer', 'समीर'), cap('Noor', 'नूर')],
        cap('Babita offered to fix the street light beside the park.', 'बबिता ने उद्यान के पास का प्रकाश स्तंभ ठीक करने को कहा।'),
        2,
      ),
    ),
  ],
};

const workers: Lesson = {
  id: 'c4-evs-ch1-workers',
  section: 'helping',
  title: cap('Workers and their tools', 'काम करने वाले और उनके औज़ार'),
  steps: [
    step(
      'mason',
      cap('A mason mends walls with bricks and cement. The tool is a trowel.', 'मिस्त्री ईंट और सीमेंट से दीवार की मरम्मत करता है। उसका औज़ार कन्नी है।'),
      d => {
        ground(d);
        brickWall(d, 30, 150, 196, 6);
        named(d, 200, cap('Mason', 'मिस्त्री'), { look: 'adult', pose: 'push', facing: 'left', at: 0.8 });
        labelled(d, trowel, [270, 110], 22, cap('Trowel', 'कन्नी'), { start: 1.2 });
      },
      ['mason', 'tool'],
    ),
    step(
      'tools',
      cap('Many people help to keep a park nice. Each one uses a tool.', 'उद्यान को सुंदर रखने में कई लोग मदद करते हैं। हर कोई एक औज़ार इस्तेमाल करता है।'),
      d => {
        const g = [saw, wateringCan, broom, pliers];
        const spots: Pt[] = [
          [86, 52],
          [234, 52],
          [86, 144],
          [234, 144],
        ];
        WORKERS.slice(1).forEach((w, i) => {
          const p = spots[i] ?? [160, 120];
          labelled(d, g[i] ?? saw, p, 28, cap(`${w.worker.en}: ${w.tool.en}`, `${w.worker.hi}: ${w.tool.hi}`), { start: i * 0.4, textSize: 13 });
        });
      },
      ['carpenter', 'gardener', 'electrician', 'broom'],
      ask(
        cap('Which tool does a gardener use?', 'माली कौन-सा औज़ार इस्तेमाल करता है?'),
        cap('Watering can', 'झारा'),
        [cap('Saw', 'आरी'), cap('Pliers', 'प्लास')],
        cap('A gardener waters the plants with a watering can.', 'माली झारे से पौधों को पानी देता है।'),
        1,
      ),
    ),
  ],
};

const celebrate: Lesson = {
  id: 'c4-evs-ch1-celebrate',
  section: 'helping',
  title: cap('Celebrating Van Mahotsav', 'वन महोत्सव का आयोजन'),
  steps: [
    step(
      'mic',
      cap('Families gather in the park. Mallika uses a microphone to make announcements.', 'परिवार उद्यान में इकट्ठा होते हैं। मल्लिका माइक से घोषणाएँ करती है।'),
      d => {
        ground(d);
        d.rect([60, 24], [260, 52], { stroke: 2, role: 'accent' });
        label(d, [160, 44], cap('Van Mahotsav', 'वन महोत्सव'), { size: 16, at: 0.2 });
        named(d, 80, cap('Mallika', 'मल्लिका'), { look: 'girl', pose: 'hold', at: 0.5 });
        glyph(d, microphone, { at: [106, 126], size: 16, start: 0.8 });
        [190, 230, 270].forEach((x, i) => person(d, { at: [x, 196], look: i === 1 ? 'woman' : i === 2 ? 'boy' : 'adult', height: i === 2 ? 66 : 88, facing: 'left', start: 1 + i * 0.2 }));
        label(d, [230, 222], cap('Families', 'परिवार'), { at: 1.6 });
      },
      ['family', 'park'],
    ),
    step(
      'groups',
      cap('Groups are made for cleaning, planting saplings, watering and cooking.', 'सफाई, पौधे लगाने, पानी देने और खाना बनाने के लिए समूह बनाए जाते हैं।'),
      d => {
        const xs = [48, 124, 200, 276];
        xs.forEach((x, i) => panel(d, [x - 34, 70], [x + 34, 160], { at: i * 0.3 }));
        glyph(d, broom, { at: [48, 112], size: 22, start: 0.1 });
        sapling(d, 124, 34, { at: 0.4, y: 140 });
        glyph(d, wateringCan, { at: [200, 112], size: 22, start: 0.7 });
        glyph(d, bigPot, { at: [276, 112], size: 22, start: 1 });
        GROUPS.forEach((g, i) => label(d, [xs[i] ?? 0, 182], g, { size: 12, at: 0.2 + i * 0.3 }));
      },
      ['cleanliness', 'cook', 'tree'],
    ),
    step(
      'park',
      cap('Everyone works together. Now the park has new saplings, clean paths and painted walls.', 'सब मिलकर काम करते हैं। अब उद्यान में नए पौधे, साफ रास्ते और रंगी हुई दीवारें हैं।'),
      d => {
        d.rect([20, 70], [300, 120], { stroke: 2.5, fill: 'accent', fillOpacity: 0.2 });
        [60, 120, 180, 240].forEach((x, i) => d.circle([x, 95], 10, { role: 'primary', stroke: 2, at: 0.3 + i * 0.1 }));
        d.path([[130, 236], [150, 120]], { stroke: 2, at: 0.6 });
        d.path([[190, 236], [170, 120]], { stroke: 2, at: 0.6 });
        [44, 88, 232, 276].forEach((x, i) => sapling(d, x, 30, { at: 1 + i * 0.2, y: 180 }));
        label(d, [160, 60], cap('Painted wall', 'रंगी हुई दीवार'), { size: 13, at: 0.4 });
        label(d, [66, 212], cap('Saplings', 'पौधे'), { size: 13, at: 1.8 });
        label(d, [254, 212], cap('Clean path', 'साफ रास्ता'), { size: 13, at: 1.9 });
      },
      ['park', 'beautiful'],
      ask(
        cap('Which of these was the job of a group?', 'इनमें से कौन-सा काम एक समूह का था?'),
        cap('Cooking', 'खाना बनाना'),
        [cap('Selling toys', 'खिलौने बेचना'), cap('Driving buses', 'बस चलाना')],
        cap('Groups were made for cleaning, planting, watering and cooking.', 'सफाई, पौधे लगाने, पानी देने और खाना बनाने के समूह बने।'),
        0,
      ),
    ),
  ],
};

const bridgeLesson: Lesson = {
  id: 'c4-evs-ch1-bridge',
  section: 'bridge',
  title: cap('A bridge built by everyone', 'सबने मिलकर बनाया पुल'),
  steps: [
    step(
      'flood',
      cap(`In ${BRIDGE.town.en}, ${BRIDGE.state.en}, the ${BRIDGE.river.en} river often overflows in the rainy season.`, `${BRIDGE.state.hi} के ${BRIDGE.town.hi} में बरसात में ${BRIDGE.river.hi} नदी अक्सर उफान पर होती है।`),
      d => {
        d.line([16, 140], [90, 140], { stroke: 2.5 });
        d.line([230, 140], [304, 140], { stroke: 2.5 });
        d.path([[90, 140], [100, 210]], { stroke: 2.5 });
        d.path([[230, 140], [220, 210]], { stroke: 2.5 });
        riverBand(d, 96, 224, 144, 206, { rows: 4, at: 0.3 });
        thing(d, 'rain', { at: [160, 50], size: 26, start: 0.8 });
        label(d, [160, 228], cap(`${BRIDGE.river.en} river`, `${BRIDGE.river.hi} नदी`), { at: 0.6 });
      },
      ['river', 'rain'],
    ),
    step(
      'stuck',
      cap('Goods and vehicles cannot cross. Reaching school and hospital becomes very hard.', 'सामान और वाहन नदी पार नहीं कर पाते। विद्यालय और चिकित्सालय पहुँचना बहुत कठिन हो जाता है।'),
      d => {
        d.line([16, 140], [90, 140], { stroke: 2.5 });
        d.line([230, 140], [304, 140], { stroke: 2.5 });
        riverBand(d, 96, 224, 144, 206, { rows: 4 });
        person(d, { at: [56, 140], look: 'girl', height: 70, start: 0.3 });
        thing(d, 'school', { at: [270, 140], size: 28, start: 0.5 });
        cross(d, [160, 110], { at: 1 });
        label(d, [270, 160], cap('School', 'विद्यालय'), { size: 13, at: 0.7 });
      },
      ['school', 'hospital'],
    ),
    step(
      'build',
      cap(`In ${BRIDGE.year}, the whole community built a strong bridge with bamboo and stones. It took just ${BRIDGE.days} days.`, `${BRIDGE.year} में पूरे समुदाय ने बाँस और पत्थरों से एक मज़बूत पुल बनाया। इसमें केवल ${BRIDGE.days} दिन लगे।`),
      d => {
        d.line([16, 140], [90, 140], { stroke: 2.5 });
        d.line([230, 140], [304, 140], { stroke: 2.5 });
        riverBand(d, 96, 224, 150, 206, { rows: 3 });
        glyph(d, bamboo, { at: [30, 110], size: 28, start: 0.2 });
        glyph(d, stone, { at: [290, 124], size: 14, start: 0.3 });
        person(d, { at: [60, 140], look: 'adult', height: 66, pose: 'push', start: 0.4 });
        person(d, { at: [262, 140], look: 'woman', height: 66, pose: 'push', facing: 'left', start: 0.5 });
        bridge(d, 84, 236, 140, 212, { at: 1 });
        label(d, [160, 40], cap(`${BRIDGE.days} days`, `${BRIDGE.days} दिन`), { size: 18, at: 1.8 });
      },
      ['bridge', 'bamboo', 'community'],
    ),
    step(
      'cross',
      cap('Now students reach their schools, and villagers cross the river easily.', 'अब विद्यार्थी विद्यालय पहुँच जाते हैं और गाँव वाले आसानी से नदी पार करते हैं।'),
      d => {
        d.line([16, 140], [90, 140], { stroke: 2.5 });
        d.line([230, 140], [304, 140], { stroke: 2.5 });
        riverBand(d, 96, 224, 150, 206, { rows: 3 });
        bridge(d, 84, 236, 140, 212);
        thing(d, 'school', { at: [278, 140], size: 22, start: 0.2 });
        person(d, { at: [50, 134], look: 'girl', height: 64, pose: 'walk', start: 0.5, move: { at: 0.8, dur: 2.2, translate: [160, 0] } });
      },
      ['bridge', 'school'],
      ask(
        cap('How many days did the community take to build the bridge?', 'समुदाय ने पुल कितने दिनों में बनाया?'),
        cap(String(BRIDGE.days), String(BRIDGE.days)),
        [BRIDGE.days * 10, BRIDGE.days + 5].map(n => cap(String(n), String(n))),
        cap(`They built it in just ${BRIDGE.days} days, working together.`, `सबने मिलकर इसे केवल ${BRIDGE.days} दिनों में बनाया।`),
        0,
      ),
    ),
  ],
};

const antsBees: Lesson = {
  id: 'c4-evs-ch1-ants-bees',
  section: 'bridge',
  title: cap('Ants and bees work together', 'चींटियाँ और मधुमक्खियाँ मिलकर काम करती हैं'),
  steps: [
    step(
      'colony',
      cap('Ants live together in a colony, like a community. Each ant does its own job.', 'चींटियाँ झुंड में साथ रहती हैं, एक समुदाय की तरह। हर चींटी अपना काम करती है।'),
      d => {
        antHill(d, 160, 110);
        [44, 100, 220, 276].forEach((x, i) => animal(d, 'ant', { at: [x, 110], scale: 0.9, start: 0.6 + i * 0.15, facing: x > 160 ? 'left' : 'right' }));
        label(d, [160, 212], cap('Inside an ant hill', 'चींटियों के घर के अंदर'), { at: 1.3 });
      },
      ['ant', 'community'],
    ),
    step(
      'jobs',
      cap('Some ants collect food. Some look after the babies. Some protect their home.', 'कुछ चींटियाँ भोजन इकट्ठा करती हैं। कुछ बच्चे सँभालती हैं। कुछ घर की रक्षा करती हैं।'),
      d => {
        const rooms = antHill(d, 160, 96);
        const [food, babies] = rooms;
        if (food && babies) {
          [-7, 7].forEach(dx => d.circle([food[0] + dx, food[1] + 2], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 0.4 }));
          [-7, 7].forEach(dx => d.circle([babies[0] + dx, babies[1]], 5, { stroke: 2, at: 0.8 }));
          label(d, [food[0] + 6, food[1] + 42], ANT_JOBS[0], { size: 13, at: 0.5 });
          label(d, [babies[0] - 6, babies[1] + 42], ANT_JOBS[1], { size: 13, at: 0.9 });
        }
        animal(d, 'ant', { at: [100, 96], scale: 0.9, start: 1.2 });
        animal(d, 'ant', { at: [220, 96], scale: 0.9, start: 1.2, facing: 'left' });
        label(d, [160, 40], ANT_JOBS[2], { size: 13, at: 1.3 });
      },
      ['ant', 'food'],
    ),
    step(
      'bees',
      cap('Bees also work as a community. They gather food, protect the young ones and build hives.', 'मधुमक्खियाँ भी समुदाय की तरह काम करती हैं। वे भोजन जुटाती हैं, बच्चों की रक्षा करती हैं और छत्ते बनाती हैं।'),
      d => {
        labelled(d, hive, [96, 96], 50, cap('Hive', 'छत्ता'));
        thing(d, 'flower', { at: [250, 160], size: 26, start: 0.6 });
        glyph(d, bee, { at: [160, 80], size: 10, start: 0.8 });
        glyph(d, bee, { at: [244, 116], size: 10, start: 1, move: { at: 1.2, dur: 1, translate: [0, 10] } });
        label(d, [250, 214], cap('Flower', 'फूल'), { at: 0.8 });
      },
      ['honey', 'insect'],
      ask(
        cap('What do some ants in a colony do?', 'झुंड में कुछ चींटियाँ क्या करती हैं?'),
        cap('Protect the home', 'घर की रक्षा'),
        [cap('Build bridges', 'पुल बनाना'), cap('Plant trees', 'पेड़ लगाना')],
        cap('Some ants collect food, some care for babies and some protect the home.', 'कुछ चींटियाँ भोजन लाती हैं, कुछ बच्चे सँभालती हैं, कुछ घर की रक्षा करती हैं।'),
        1,
      ),
    ),
  ],
};

const feast: Lesson = {
  id: 'c4-evs-ch1-feast',
  section: 'feast',
  title: cap('A community feast', 'सामुदायिक भोज'),
  steps: [
    step(
      'bring',
      cap('After planting, it is time to eat. The villagers bring vegetables and cereals for a community feast.', 'पौधे लगाने के बाद भोजन का समय है। गाँव वाले सामुदायिक भोज के लिए सब्ज़ियाँ और अनाज लाते हैं।'),
      d => {
        ground(d);
        glyph(d, bigPot, { at: [160, 150], size: 40 });
        glyph(d, sack, { at: [52, 168], size: 26, start: 0.5 });
        [236, 256, 276, 246, 266].forEach((x, i) => d.circle([x, i < 3 ? 186 : 170], 9, { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at: 0.8 + i * 0.1 }));
        label(d, [52, 222], cap('Cereals', 'अनाज'), { at: 0.6 });
        label(d, [258, 222], cap('Vegetables', 'सब्ज़ियाँ'), { at: 1 });
      },
      ['food', 'cook', 'vegetables'],
    ),
    step(
      'serve',
      cap('Everyone sits together. Children hand out banana leaves, and volunteers serve the food.', 'सब साथ बैठते हैं। बच्चे केले के पत्ते बाँटते हैं और स्वयंसेवक भोजन परोसते हैं।'),
      d => {
        ground(d);
        [50, 120, 190].forEach((x, i) => {
          front(d, { at: [x, 180], pose: 'sitCrossed', look: i === 1 ? 'woman' : 'boy', height: 80, start: i * 0.2 });
          glyph(d, leafPlate, { at: [x, 200], size: 22, start: 0.8 + i * 0.2 });
        });
        person(d, { at: [268, 196], look: 'adult', height: 96, pose: 'hold', facing: 'left', start: 1.4 });
        label(d, [268, 222], cap('Volunteer', 'स्वयंसेवक'), { size: 13, at: 1.6 });
      },
      ['food', 'together'],
    ),
    step(
      'pit',
      cap('After the feast, the used leaves are put into a pit.', 'भोज के बाद इस्तेमाल हुए पत्ते एक गड्ढे में डाल दिए जाते हैं।'),
      d => {
        pit(d, 160, 150, false);
        [146, 160, 174].forEach((x, i) => glyph(d, leafPlate, { at: [x, 70], size: 12, start: 0.4 + i * 0.2, move: { at: 1 + i * 0.3, dur: 0.8, translate: [0, 116 - i * 10] } }));
        label(d, [160, 222], cap('Pit', 'गड्ढा'), { at: 0.3 });
      },
      ['leaf'],
    ),
    step(
      'manure',
      cap('Leaves buried in a pit become manure. Manure makes the soil better.', 'गड्ढे में दबे पत्ते खाद बन जाते हैं। खाद मिट्टी को बेहतर बनाती है।'),
      d => {
        pit(d, 120, 160, true);
        label(d, [120, 226], cap('Manure', 'खाद'), { at: 0.4 });
        arrow(d, [170, 176], [220, 176], { at: 0.8 });
        sapling(d, 260, 50, { at: 1.2, y: 160 });
        label(d, [260, 190], cap('Better soil', 'बेहतर मिट्टी'), { size: 13, at: 1.5 });
      },
      ['manure', 'soil'],
      ask(
        cap('What do the buried leaves become?', 'दबे हुए पत्ते क्या बन जाते हैं?'),
        cap('Manure', 'खाद'),
        [cap('Plastic', 'प्लास्टिक'), cap('Stones', 'पत्थर')],
        cap('Leaves buried in a pit turn into manure for the soil.', 'गड्ढे में दबे पत्ते मिट्टी के लिए खाद बन जाते हैं।'),
        2,
      ),
    ),
  ],
};

const together: Lesson = {
  id: 'c4-evs-ch1-together',
  section: 'feast',
  title: cap('Working together across India', 'भारत में मिलकर काम'),
  steps: [
    step(
      'uruka',
      cap(`Uruka is the first day of Magh Bihu in ${URUKA.state.en}. It falls on ${URUKA.day} ${URUKA.month.en}.`, `उरुका ${URUKA.state.hi} में माघ बिहू का पहला दिन है। यह ${URUKA.day} ${URUKA.month.hi} को होता है।`),
      d => {
        calendarPage(d, [110, 110], URUKA.day, URUKA.month);
        label(d, [240, 100], cap('Uruka', 'उरुका'), { size: 18, at: 0.6 });
        label(d, [240, 130], URUKA.state, { size: 15, at: 0.8 });
      },
      ['festival'],
    ),
    step(
      'bhela-ghar',
      cap('People build a hut of bamboo and hay called Bhela Ghar. Then they cook, eat and dance together.', "लोग बाँस और सूखी घास से 'भेला घर' नाम की झोंपड़ी बनाते हैं। फिर साथ पकाते, खाते और नाचते हैं।"),
      d => {
        ground(d);
        labelled(d, bhelaGhar, [86, 196], 70, URUKA.hut, { standing: true, gap: 22 });
        front(d, { at: [200, 196], pose: 'armsUp', look: 'girl', height: 90, start: 0.8 });
        front(d, { at: [260, 196], pose: 'wave', look: 'boy', height: 90, start: 1 });
      },
      ['bamboo', 'together'],
    ),
    step(
      'khetala',
      cap(`In ${KHETALA.state.en}, people help each other at harvest time. Farming experts who help are called ${KHETALA.name.en}.`, `${KHETALA.state.hi} में फसल कटाई के समय लोग एक-दूसरे की मदद करते हैं। कृषि के जानकारों को '${KHETALA.name.hi}' कहते हैं।`),
      d => {
        ground(d);
        [24, 44, 64, 276, 296].forEach((x, i) => glyph(d, grainStalk, { at: [x, 196], size: 24, standing: true, start: i * 0.08 }));
        person(d, { at: [96, 196], look: 'adult', height: 90, pose: 'bend', start: 0.6 });
        person(d, { at: [186, 196], look: 'woman', height: 90, pose: 'bend', start: 0.8 });
        glyph(d, sickle, { at: [146, 182], size: 12, start: 1 });
        label(d, [160, 60], KHETALA.name, { size: 18, at: 1.2 });
      },
      ['help', 'farmer', 'crop'],
      ask(
        cap('In Sikkim, what are the farming experts who help at harvest called?', 'सिक्किम में फसल कटाई में मदद करने वाले कृषि जानकार क्या कहलाते हैं?'),
        KHETALA.name,
        [URUKA.hut, cap('Uruka', 'उरुका')],
        cap('In Sikkim, these farming experts are called Khetala.', 'सिक्किम में इन कृषि जानकारों को खेताला कहते हैं।'),
        2,
      ),
    ),
  ],
};

const schoolTeam: Lesson = {
  id: 'c4-evs-ch1-school-team',
  section: 'school',
  title: cap('Caring together', 'मिलकर देखभाल'),
  steps: [
    step(
      'care',
      cap('The park looks beautiful now. The children decide to take care of it from now on.', 'उद्यान अब सुंदर दिखता है। बच्चे तय करते हैं कि अब से वे इसकी देखभाल करेंगे।'),
      d => {
        ground(d);
        swing(d, 80);
        slide(d, 170, { at: 0.3 });
        person(d, { at: [80, 162], look: 'girl', height: 54, pose: 'sit', start: 0.6 });
        person(d, { at: [290, 196], look: 'boy', height: 70, pose: 'wave', facing: 'left', start: 0.9 });
        glyph(d, wateringCan, { at: [270, 150], size: 12, start: 1.1 });
        sapling(d, 140, 30, { at: 1.2 });
      },
      ['park', 'together'],
    ),
    step(
      'team',
      cap('Our school is a team too. A teacher helps students learn new things. A bus driver brings them to school.', 'हमारा विद्यालय भी एक समूह है। शिक्षक विद्यार्थियों को नई बातें सिखाते हैं। बस चालक उन्हें विद्यालय लाते हैं।'),
      d => {
        ground(d);
        thing(d, 'school', { at: [160, 140], size: 40 });
        named(d, 58, cap('Teacher', 'शिक्षक'), { look: 'woman', pose: 'point', at: 0.5 });
        glyph(d, bus, { at: [256, 172], size: 40, start: 0.8 });
        label(d, [256, 222], cap('Bus driver', 'बस चालक'), { at: 1 });
      },
      ['teacher', 'school', 'driver'],
      ask(
        cap('Who helps students learn new things?', 'विद्यार्थियों को नई बातें सीखने में कौन मदद करता है?'),
        cap('A teacher', 'शिक्षक'),
        [cap('A bus driver', 'बस चालक'), cap('A shopkeeper', 'दुकानदार')],
        cap('A teacher helps students learn new things.', 'शिक्षक विद्यार्थियों को नया सीखने में मदद करते हैं।'),
        0,
      ),
    ),
    step(
      'activities',
      cap('Small groups can plant trees, hold a cleanliness drive, or make a leaf plate from nature.', 'छोटे समूह पेड़ लगा सकते हैं, स्वच्छता अभियान चला सकते हैं, या प्रकृति से पत्तों की थाली बना सकते हैं।'),
      d => {
        const xs = [60, 160, 260];
        xs.forEach((x, i) => panel(d, [x - 44, 60], [x + 44, 160], { at: i * 0.3 }));
        sapling(d, 60, 44, { y: 146 });
        glyph(d, broom, { at: [160, 110], size: 28, start: 0.3 });
        glyph(d, leafPlate, { at: [260, 110], size: 34, start: 0.6 });
        [cap('Plant trees', 'वृक्षारोपण'), cap('Clean up', 'स्वच्छता'), cap('Leaf plate', 'पत्तों की थाली')].forEach((t, i) => label(d, [xs[i] ?? 0, 184], t, { size: 13, at: 0.2 + i * 0.3 }));
      },
      ['cleanliness', 'tree'],
    ),
  ],
};

const riddles: Lesson = {
  id: 'c4-evs-ch1-riddles',
  section: 'school',
  title: cap('Guess the place', 'स्थान पहचानो'),
  steps: [
    step(
      'bus-stop',
      cap('Riddle 1: people wait here for a ride, and buses come and go. It is a bus stop.', 'पहेली 1: यहाँ लोग सवारी का इंतज़ार करते हैं, बसें आती-जाती हैं। यह बस स्टैंड है।'),
      d => {
        ground(d);
        busStop(d, 110);
        person(d, { at: [94, 196], look: 'woman', height: 78, start: 0.5 });
        person(d, { at: [124, 196], look: 'boy', height: 60, start: 0.6 });
        glyph(d, bus, { at: [270, 170], size: 34, start: 0.9, move: { at: 1.2, dur: 1, translate: [-40, 0] } });
        label(d, [160, 226], RIDDLES[0], { at: 1.5 });
      },
      ['bus stop'],
    ),
    step(
      'post',
      cap('Riddle 2: letters, stamps and parcels wait here. You drop your letter in. It is a post office.', 'पहेली 2: यहाँ चिट्ठियाँ, टिकट और पार्सल रहते हैं। तुम अपनी चिट्ठी यहाँ डालते हो। यह डाकघर है।'),
      d => {
        ground(d);
        building(d, 110, 130, 90, RIDDLES[1]);
        glyph(d, letterBox, { at: [230, 196], size: 34, standing: true, start: 0.6 });
        glyph(d, envelope, { at: [282, 110], size: 16, start: 0.9, move: { at: 1.2, dur: 0.8, translate: [-52, 6] } });
      },
      ['post office', 'letter'],
    ),
    step(
      'market',
      cap('Riddle 3: people shop and meet here. Fruits and vegetables are sold. It is a market.', 'पहेली 3: यहाँ लोग खरीदारी करते और मिलते हैं। फल-सब्ज़ियाँ बिकती हैं। यह बाज़ार है।'),
      d => {
        ground(d);
        stall(d, 80, 196, 100, { goods: 'fruit' });
        stall(d, 230, 196, 100, { goods: 'veg', at: 0.3 });
        person(d, { at: [154, 196], look: 'woman', height: 84, start: 0.7 });
        label(d, [160, 226], RIDDLES[2], { at: 1 });
      },
      ['market', 'fruits'],
    ),
    step(
      'park',
      cap('Riddle 4: you run and play here on swings and slides. It is a park.', 'पहेली 4: यहाँ तुम झूलों और फिसल-पट्टी पर खेलते-दौड़ते हो। यह उद्यान है।'),
      d => {
        ground(d);
        swing(d, 80);
        slide(d, 170, { at: 0.3 });
        person(d, { at: [80, 162], look: 'boy', height: 54, pose: 'sit', start: 0.6 });
        person(d, { at: [278, 196], look: 'girl', height: 66, pose: 'run', facing: 'left', start: 0.8 });
        label(d, [160, 226], RIDDLES[3], { at: 1 });
      },
      ['park', 'play'],
      ask(
        cap('Where do you drop a letter?', 'चिट्ठी कहाँ डालते हैं?'),
        RIDDLES[1],
        [RIDDLES[0], RIDDLES[2]],
        cap('The post office keeps letters, stamps and parcels.', 'डाकघर में चिट्ठियाँ, टिकट और पार्सल रहते हैं।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 1,
  topicId: 'class4.world.1',
  title: chapterTitle(4, 'evs', 1),
  sections: SECTIONS,
  lessons: [village, places, vanMahotsav, helping, workers, celebrate, bridgeLesson, antsBees, feast, together, schoolTeam, riddles],
};
