/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 3: Celebrating Festivals (त्योहार मनाएँ एक साथ).
 * Book: Our Wondrous World, ceev103.pdf / chev103.pdf. Lesson ids start with `c3-evs-ch3-`.
 * Test: __tests__/lineart/class3/evs/chapter3.test.ts.
 *
 * Book order: Festival of Flowers (Rishi's bus trip from Jammu to the hills, the road signboards activity, the walk to
 * Mama's village, the garden flowers and the tulip, haakh with rice, the tulip festival, buransh, Rishi's spring
 * festival, Vishu), spring (Mami's words and the spring poem, shown as pictures), festival food (the matching
 * activity), the school signboards (Draw activity, turned into a picture task), the Himalayas box and Sarhul.
 */
import type { Draw } from '@/lineart/draw';
import { bus } from '@/lineart/gen/science/ch11-treasures';
import { buraans } from '@/lineart/gen/science/ch2-living';
import { arrow, ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, arc, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  amaltas,
  cap,
  dish,
  hibiscus,
  label,
  marigold,
  mustard,
  named,
  peaks,
  riceAndGreens,
  roadSign,
  rose,
  sakhua,
  sprouts,
  tulip,
  type Dish,
  type RoadSign,
} from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Rishi's trip (page 34): from Jammu by bus to Mama and Mami's village near the mountains. */
export const RISHI = {
  from: cap('Jammu', 'जम्मू'),
  cousins: [cap('Chiya', 'चिया'), cap('Nonikaa', 'नोनिका')],
  mama: cap("mother's brother", 'माँ के भाई'),
  mami: cap("Mama's wife", 'मामा की पत्नी'),
} as const;

/** The six road signboards of activity 1 (page 36), drawn our own way. `no` = the name says "do not". */
export const ROAD_SIGNS: { kind: RoadSign; name: Bi; no: boolean }[] = [
  { kind: 'noParking', name: cap('No Parking', 'यहाँ वाहन खड़ा न करें'), no: true },
  { kind: 'noHorn', name: cap('No Horn Please', 'कृपया हॉर्न मत बजाएँ'), no: true },
  { kind: 'noUturn', name: cap('No U-Turn', 'यू-टर्न मना है'), no: true },
  { kind: 'speedBreaker', name: cap('Speed Breaker', 'गति अवरोधक'), no: false },
  { kind: 'menAtWork', name: cap('Men at Work', 'व्यक्ति काम पर हैं'), no: false },
  { kind: 'schoolAhead', name: cap('School Ahead', 'आगे विद्यालय है'), no: false },
];

/** The flowers Rishi knew in Mama's garden (page 37), and the new one Nonikaa named (page 38). */
export const GARDEN_FLOWERS = [cap('Rose', 'गुलाब'), cap('Marigold', 'गेंदा'), cap('Hibiscus', 'गुड़हल')] as const;
export const NEW_FLOWER = cap('Tulip', 'ट्यूलिप');

/** Activity 3 (page 41): food and festival. Only Thekua–Chhath Puja is printed; the rest are the usual pairs. */
export const FESTIVAL_FOOD: { dish: Dish; food: Bi; festival: Bi }[] = [
  { dish: 'thekua', food: cap('Thekua', 'ठेकुआ'), festival: cap('Chhath Puja', 'छठ पूजा') },
  { dish: 'pitha', food: cap('Pitha', 'पीठा'), festival: cap('Bihu', 'बिहू') },
  { dish: 'cake', food: cap('Plum cake', 'खजूर का केक'), festival: cap('Christmas', 'क्रिसमस') },
  { dish: 'gujiya', food: cap('Gujiya', 'गुजिया'), festival: cap('Holi', 'होली') },
  { dish: 'sadya', food: cap('Sadya', 'सद्या'), festival: cap('Onam', 'ओणम') },
  { dish: 'holige', food: cap('Holige', 'होलिगे'), festival: cap('Ugadi', 'उगादि') },
  { dish: 'seviyan', food: cap('Seviyan', 'सेवइयाँ'), festival: cap('Eid-ul-Fitr', 'ईद-उल-फ़ित्र') },
];

/** The seasons in the festival table (page 40). */
export const SEASONS = [cap('Spring', 'वसंत'), cap('Summer', 'ग्रीष्म'), cap('Monsoon', 'वर्षा'), cap('Winter', 'शरद')] as const;

/** The Himalayas box (page 43). */
export const EVEREST = { metres: 8848, country: cap('Nepal', 'नेपाल') } as const;
export const EVEREST_TEXT = `${Math.floor(EVEREST.metres / 1000)},${String(EVEREST.metres % 1000).padStart(3, '0')}`;

/** The book's fill-in-the-blank answers (page 42). */
export const FILL_INS = {
  near: cap('mountains', 'पहाड़ों'),
  roads: cap('hairpin', 'घुमावदार'),
  path: cap('mud', 'कच्ची'),
  red: cap('buransh', 'बुरांश'),
  leafy: cap('haakh', 'हाख'),
} as const;

const SECTIONS: Section[] = [
  { id: 'journey', title: cap("Rishi's journey", 'ऋषि की यात्रा'), ref: '3' },
  { id: 'signs', title: cap('Signboards', 'संकेत-पट'), ref: '3' },
  { id: 'village', title: cap("At Mama's village", 'मामा के गाँव में'), ref: '3' },
  { id: 'spring', title: cap('Spring festivals', 'वसंत के त्योहार'), ref: '3' },
  { id: 'food', title: cap('Festival food', 'त्योहारों का भोजन'), ref: '3' },
  { id: 'school', title: cap('Signs at school', 'विद्यालय के संकेत'), ref: '3' },
  { id: 'mountains', title: cap('The Himalayas and Sarhul', 'हिमालय और सरहुल'), ref: '3' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Small red-flower dots on a hillside. */
function flowerDots(d: Draw, pts: Pt[], at: number): void {
  pts.forEach((c, i) => d.circle(c, 3, { role: 'accent', fill: 'accent', fillOpacity: 0.8, stroke: 1.5, at: at + i * 0.05 }));
}

/** A signboard on a post: a frame with a picture drawn by `inside`, the name under the post. */
function board(d: Draw, x: number, name: Bi, inside: (c: Pt) => void, at: number): void {
  d.rect([x - 28, 60], [x + 28, 116], { stroke: 3, at });
  d.line([x, 116], [x, 176], { stroke: 3, at });
  d.at(at + 0.3);
  inside([x, 88]);
  label(d, [x, 198], name, { at: at + 0.5, size: 13 });
}

/** A dhol seen from the side: two drum heads, a barrel body and zigzag ropes. */
function drum(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.poly(arc([x - 28, y], 7, 0, 360, 16, 22), { stroke: 2.5, at });
  d.poly(arc([x + 28, y], 7, 0, 360, 16, 22), { stroke: 2.5, at });
  d.path([[x - 28, y - 22], [x, y - 26], [x + 28, y - 22]], { stroke: 2.5, at });
  d.path([[x - 28, y + 22], [x, y + 26], [x + 28, y + 22]], { stroke: 2.5, at });
  d.path([[x - 24, y - 22], [x - 14, y + 24], [x - 4, y - 25], [x + 6, y + 25], [x + 16, y - 24], [x + 24, y + 22]], { role: 'accent', stroke: 1.5, at: at + 0.2 });
}

/** A bare tree: trunk and branches, no leaves. */
function bareTree(d: Draw, x: number, at: number): void {
  d.line([x, 196], [x, 110], { stroke: 4, at });
  d.path([[x, 140], [x - 26, 112]], { stroke: 3, at });
  d.path([[x, 128], [x + 24, 100]], { stroke: 3, at });
  d.path([[x, 112], [x - 10, 92]], { stroke: 2.5, at });
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const journey: Lesson = {
  id: 'c3-evs-ch3-journey',
  section: 'journey',
  title: cap("Rishi's bus trip", 'ऋषि की बस यात्रा'),
  steps: [
    step(
      'rishi',
      cap('This is Rishi from Jammu. He goes with his parents to visit his Mama, Mami and cousins Chiya and Nonikaa.', 'यह जम्मू का ऋषि है। वह माता-पिता के साथ मामा, मामी और ममेरी बहनों चिया और नोनिका से मिलने जाता है।'),
      d => {
        ground(d);
        peaks(d, 196, [[236, 120, 56], [284, 80, 32]], { at: 0 });
        named(d, 52, cap('Mother', 'माँ'), { look: 'woman', height: 100, at: 0.6 });
        named(d, 104, cap('Rishi', 'ऋषि'), { look: 'boy', height: 72, at: 0.9 });
        named(d, 156, cap('Father', 'पिता'), { look: 'adult', height: 104, at: 1.2 });
        label(d, [250, 218], cap('Mountains', 'पहाड़'), { at: 1.6, size: 13 });
      },
      ['travel', 'mountain'],
    ),
    step(
      'mama',
      cap("Mama is mother's brother. Mami is Mama's wife. Chiya and Nonikaa are their daughters.", 'मामा माँ के भाई हैं। मामी मामा की पत्नी हैं। चिया और नोनिका उनकी बेटियाँ हैं।'),
      d => {
        ground(d);
        named(d, 40, cap('Mother', 'माँ'), { look: 'woman', height: 96, at: 0.2 });
        named(d, 104, cap('Mama', 'मामा'), { look: 'adult', height: 104, at: 0.6 });
        named(d, 164, cap('Mami', 'मामी'), { look: 'woman', height: 96, at: 1 });
        named(d, 224, RISHI.cousins[0], { look: 'girl', height: 66, at: 1.4 });
        named(d, 276, RISHI.cousins[1], { look: 'girl', height: 72, at: 1.6 });
        d.path([[40, 64], [40, 48], [104, 48], [104, 58]], { role: 'accent', stroke: 2.5, dash: true, at: 0.8 });
        label(d, [72, 40], cap('brother', 'भाई'), { role: 'accent', size: 13, at: 0.9 });
        d.path([[110, 58], [110, 34], [164, 34], [164, 64]], { role: 'primary', stroke: 2.5, dash: true, at: 1.2 });
        label(d, [137, 26], cap('wife', 'पत्नी'), { role: 'primary', size: 13, at: 1.3 });
      },
      ['uncle', 'aunt'],
    ),
    step(
      'hills',
      cap('They go by bus. The road has hairpin turns. Colourful flowers cover the hills, and tall trees stand far off.', 'वे बस से जाते हैं। सड़क पर घुमावदार मोड़ हैं। पहाड़ियाँ रंग-बिरंगे फूलों से ढकी हैं और दूर ऊँचे पेड़ हैं।'),
      d => {
        d.path([[50, 196], [160, 46], [270, 196]], { stroke: 3 });
        d.path([[70, 190], [200, 176], [110, 150], [200, 128], [130, 104], [180, 84]], { stroke: 2.5, at: 0.4 });
        glyph(d, bus, { at: [162, 168], size: 22, start: 1 });
        flowerDots(d, [[84, 168], [96, 154], [226, 150], [240, 174], [206, 110], [136, 128], [100, 182], [252, 188]], 1.4);
        thing(d, 'tree', { at: [24, 196], size: 20, start: 1.8 });
        thing(d, 'tree', { at: [296, 196], size: 20, start: 1.9 });
        label(d, [160, 222], cap('Hairpin turns', 'घुमावदार मोड़'), { at: 2.2 });
      },
      ['bus', 'road', 'flower'],
      ask(
        cap('Who is Mama?', 'मामा कौन हैं?'),
        RISHI.mama,
        [cap("Father's brother", 'पिता के भाई'), cap("Mother's sister", 'माँ की बहन')],
        cap("Rishi's Mama is his mother's brother.", 'ऋषि के मामा उसकी माँ के भाई हैं।'),
        1,
      ),
    ),
  ],
};

const roadSigns: Lesson = {
  id: 'c3-evs-ch3-road-signs',
  section: 'signs',
  title: cap('Road signboards', 'सड़क के संकेत-पट'),
  steps: ([true, false] as const).map((no, k) =>
    step(
      no ? 'do-not' : 'take-care',
      no
        ? cap('Some road signs tell us what not to do. In our pictures, a line across means "no".', 'कुछ संकेत बताते हैं कि क्या नहीं करना है। हमारे चित्रों में आर-पार की रेखा का अर्थ है "नहीं"।')
        : cap('Some signs warn us what is ahead: a bump in the road, people at work, or a school.', 'कुछ संकेत बताते हैं कि आगे क्या है: सड़क पर उभार, काम करते लोग या विद्यालय।'),
      d => {
        ROAD_SIGNS.filter(s => s.no === no).forEach((s, i) => {
          const y = 50 + i * 66;
          roadSign(d, s.kind, [64, y], 24, { at: 0.2 + i * 0.6 });
          label(d, [104, y + 5], s.name, { anchor: 'start', size: 15, at: 0.5 + i * 0.6 });
        });
      },
      k ? ['road', 'school', 'safe'] : ['road', 'sign'],
      k
        ? ask(
            cap('Which sign tells drivers to go slowly near children?', 'कौन-सा संकेत बच्चों के पास धीरे चलने को कहता है?'),
            cap('School Ahead', 'आगे विद्यालय है'),
            [cap('No Parking', 'वाहन खड़ा न करें'), cap('No U-Turn', 'यू-टर्न मना है')],
            cap('School Ahead means children are near, so drive slowly.', 'आगे विद्यालय है, यानी बच्चे पास हैं, धीरे चलो।'),
            0,
          )
        : undefined,
    ),
  ),
};

const village: Lesson = {
  id: 'c3-evs-ch3-village',
  section: 'village',
  title: cap("Mama's village", 'मामा का गाँव'),
  steps: [
    step(
      'road',
      cap('Mamaji meets them at the bus stop. A broad concrete road leads to a narrow mud road near the house.', 'मामाजी बस स्टैंड पर मिलते हैं। चौड़ी पक्की सड़क आगे जाकर घर के पास पतली कच्ची सड़क बन जाती है।'),
      d => {
        d.line([20, 150], [150, 150], { stroke: 3 });
        d.line([20, 196], [150, 196], { stroke: 3 });
        d.path([[150, 150], [200, 166], [250, 168]], { stroke: 2.5, dash: true, at: 0.6 });
        d.path([[150, 196], [200, 180], [250, 178]], { stroke: 2.5, dash: true, at: 0.6 });
        thing(d, 'house', { at: [282, 190], size: 30, start: 1 });
        label(d, [84, 178], cap('Concrete road', 'पक्की सड़क'), { size: 13, at: 1.2 });
        label(d, [204, 214], cap('Mud road', 'कच्ची सड़क'), { size: 13, at: 1.4, role: 'accent' });
        person(d, { at: [40, 188], look: 'adult', height: 64, pose: 'walk', start: 1.6, move: { at: 1.8, dur: 2, translate: [180, -14] } });
      },
      ['road', 'village'],
    ),
    step(
      'flowers',
      cap('A row of colourful flowers grows in their garden. Rishi knows the rose, the marigold and the hibiscus.', 'उनके बगीचे में रंग-बिरंगे फूलों की कतार है। ऋषि गुलाब, गेंदा और गुड़हल पहचानता है।'),
      d => {
        ([rose, marigold, hibiscus] as const).forEach((g, i) => {
          glyph(d, g, { at: [64 + i * 96, 110], size: 40, start: i * 0.5 });
          label(d, [64 + i * 96, 176], GARDEN_FLOWERS[i] ?? NEW_FLOWER, { at: 0.3 + i * 0.5 });
        });
      },
      ['flower', 'rose', 'garden'],
    ),
    step(
      'tulip',
      cap('One flower is new to him. Nonikaa points to it and says, "This flower is a tulip."', 'एक फूल उसके लिए नया है। नोनिका उसकी ओर इशारा करके बताती है, "यह ट्यूलिप है।"'),
      d => {
        ground(d);
        glyph(d, tulip, { at: [200, 150], size: 46 });
        named(d, 80, RISHI.cousins[1], { look: 'girl', height: 80, pose: 'point', at: 0.6 });
        label(d, [200, 218], NEW_FLOWER, { at: 1.2, size: 16, role: 'accent' });
      },
      ['flower'],
    ),
    step(
      'lunch',
      cap('Mami calls them for lunch. They eat haakh, a Kashmiri leafy vegetable, with hot rice.', 'मामी उन्हें खाने के लिए बुलाती हैं। वे गरम चावल के साथ हाख खाते हैं, जो कश्मीर की एक पत्तेदार सब्जी है।'),
      d => {
        glyph(d, riceAndGreens, { at: [160, 110], size: 80 });
        [-1, 0, 1].forEach(k => d.path([[160 + k * 18 - 30, 60], [160 + k * 18 - 26, 50], [160 + k * 18 - 30, 40]], { role: 'grid', stroke: 2, at: 0.6 }));
        label(d, [110, 180], cap('Rice', 'चावल'), { at: 1 });
        label(d, [210, 180], cap('Haakh', 'हाख'), { at: 1.2, role: 'primary' });
      },
      ['rice', 'food'],
      ask(
        cap('What is haakh?', 'हाख क्या है?'),
        cap('A leafy vegetable', 'पत्तेदार सब्जी'),
        [cap('A flower', 'एक फूल'), cap('A sweet', 'एक मिठाई')],
        cap('Haakh is a leafy vegetable eaten with hot rice.', 'हाख एक पत्तेदार सब्जी है, जिसे गरम चावल के साथ खाते हैं।'),
        2,
      ),
    ),
  ],
};

const springFestivals: Lesson = {
  id: 'c3-evs-ch3-spring-festivals',
  section: 'spring',
  title: cap('Flowers and spring festivals', 'फूल और वसंत के त्योहार'),
  steps: [
    step(
      'tulips',
      cap('At this time of the year, Kashmir has a tulip festival.', 'साल के इस समय कश्मीर में ट्यूलिप उत्सव होता है।'),
      d => {
        ground(d);
        for (let i = 0; i < 7; i++) {
          glyph(d, tulip, { at: [40 + i * 40, 168], size: 24, start: i * 0.15 });
        }
        label(d, [160, 222], cap('Tulip festival', 'ट्यूलिप उत्सव'), { at: 1.4 });
      },
      ['flower', 'festival'],
    ),
    step(
      'buransh',
      cap("Red buransh flowers bloom in spring at Rishi's place.", 'ऋषि के यहाँ वसंत में लाल बुरांश के फूल खिलते हैं।'),
      d => {
        ground(d);
        glyph(d, buraans(true), { at: [110, 130], size: 66 });
        glyph(d, buraans(false), { at: [230, 166], size: 34, start: 0.6 });
        label(d, [160, 222], cap('Buransh', 'बुरांश'), { at: 1.2, role: 'accent' });
      },
      ['flower', 'spring'],
    ),
    step(
      'doorstep',
      cap('In his spring festival, people put mustard and buransh flowers at every doorstep. Elders bless the children and give sweets.', 'उनके वसंत त्योहार में हर घर की दहलीज पर सरसों और बुरांश के फूल रखते हैं। बड़े बच्चों को आशीर्वाद और मिठाई देते हैं।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [70, 196], size: 44 });
        glyph(d, mustard, { at: [34, 184], size: 14, start: 0.6 });
        glyph(d, buraans(false), { at: [108, 188], size: 12, start: 0.8 });
        person(d, { at: [196, 196], look: 'adult', height: 100, pose: 'hold', start: 1.2 });
        person(d, { at: [250, 196], look: 'girl', height: 66, pose: 'hold', facing: 'left', start: 1.4 });
        d.circle([226, 140], 5, { role: 'accent', fill: 'accent', fillOpacity: 0.8, at: 1.8 });
      },
      ['spring', 'festival', 'sweets'],
    ),
    step(
      'vishu',
      cap('In Kerala, people celebrate Vishu. They make Vishu Kani with yellow amaltas flowers, fruits and vegetables.', 'केरल में लोग विशु मनाते हैं। वे पीले अमलतास के फूलों, फलों और सब्जियों से विशु कनि सजाते हैं।'),
      d => {
        glyph(d, amaltas, { at: [90, 90], size: 56 });
        thing(d, 'banana', { at: [200, 120], size: 20, start: 0.8 });
        thing(d, 'apple', { at: [238, 120], size: 16, start: 1 });
        thing(d, 'carrot', { at: [274, 120], size: 16, start: 1.2 });
        d.poly([[180, 136], [292, 136], [278, 156], [194, 156]], { stroke: 2.5, at: 0.6 });
        label(d, [90, 176], cap('Amaltas', 'अमलतास'), { at: 1.4, role: 'accent' });
        label(d, [236, 186], cap('Vishu Kani', 'विशु कनि'), { at: 1.6 });
      },
      ['flower', 'kerala', 'festival'],
      ask(
        cap('What colour are buransh flowers?', 'बुरांश के फूल किस रंग के होते हैं?'),
        cap('Red', 'लाल'),
        [cap('Yellow', 'पीला'), cap('Blue', 'नीला')],
        cap('Buransh are red flowers that bloom in spring.', 'बुरांश लाल फूल हैं जो वसंत में खिलते हैं।'),
        0,
      ),
    ),
  ],
};

const spring: Lesson = {
  id: 'c3-evs-ch3-spring',
  section: 'spring',
  title: cap('Spring is here', 'वसंत आया'),
  steps: [
    step(
      'after-winter',
      cap('To Mami, spring is when nature celebrates. The cold winter ends and the sun shines bright again.', 'मामी के लिए वसंत प्रकृति का त्योहार है। कड़ाके की ठंड खत्म होती है और धूप फिर खिल उठती है।'),
      d => {
        ground(d);
        bareTree(d, 70, 0);
        label(d, [70, 222], SEASONS[3], { at: 0.4 });
        arrow(d, [120, 140], [190, 140], { at: 0.8 });
        thing(d, 'sun', { at: [270, 52], size: 22, start: 1.2 });
        thing(d, 'tree', { at: [250, 196], size: 46, start: 1.4 });
        label(d, [250, 222], SEASONS[0], { at: 1.8, role: 'primary' });
      },
      ['winter', 'spring', 'sun'],
    ),
    step(
      'nature',
      cap('In spring, flowers bloom, the grass grows and trees get new leaves.', 'वसंत में फूल खिलते हैं, घास उगती है और पेड़ों पर नई पत्तियाँ आती हैं।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [80, 196], size: 56 });
        ([[60, 90], [96, 80], [74, 112], [104, 108]] as Pt[]).forEach((c, i) => thing(d, 'leaf', { at: c, size: 8, start: 0.6 + i * 0.15 }));
        for (let x = 150; x < 300; x += 14) {
          d.path([[x, 196], [x + 3, 184], [x + 6, 196]], { role: 'primary', stroke: 2, at: 1 + (x - 150) / 300 });
        }
        [170, 222, 274].forEach((x, i) => thing(d, 'flower', { at: [x, 184], size: 18, start: 1.6 + i * 0.2 }));
      },
      ['spring', 'flower', 'tree'],
    ),
    step(
      'poem',
      cap('A spring poem shows happy children everywhere, new leaves, flowers in the breeze, and squirrels and birds full of joy.', 'वसंत की एक कविता में हर ओर खुश बच्चे, नई पत्तियाँ, हवा में झूमते फूल और खुश गिलहरियाँ और पक्षी हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [40, 44], size: 18 });
        person(d, { at: [120, 196], look: 'girl', height: 76, pose: 'armsUp', start: 0.4 });
        person(d, { at: [180, 196], look: 'boy', height: 80, pose: 'jump', start: 0.6 });
        animal(d, 'bird', { at: [250, 70], scale: 0.8, start: 1 });
        animal(d, 'butterfly', { at: [80, 100], scale: 0.7, start: 1.2 });
        [236, 274].forEach((x, i) => thing(d, 'flower', { at: [x, 176], size: 18, start: 1.4 + i * 0.2 }));
      },
      ['spring', 'dance'],
      ask(
        cap('Which season comes after the harsh winter?', 'कड़ी सर्दी के बाद कौन-सा मौसम आता है?'),
        SEASONS[0],
        [SEASONS[2], SEASONS[3]],
        cap('After winter comes spring, with bright sun and new leaves.', 'सर्दी के बाद वसंत आता है, तेज धूप और नई पत्तियों के साथ।'),
        1,
      ),
    ),
  ],
};

const festivalFood: Lesson = {
  id: 'c3-evs-ch3-festival-food',
  section: 'food',
  title: cap('Food for festivals', 'त्योहारों का भोजन'),
  steps: [
    [0, 3],
    [3, 5],
    [5, 7],
  ].map(([a, b], k) =>
    step(
      ['first', 'second', 'third'][k] ?? 'first',
      [
        cap('Each festival has its special food. Thekua is made for Chhath Puja, pitha for Bihu and plum cake for Christmas.', 'हर त्योहार का खास भोजन होता है। छठ पूजा पर ठेकुआ, बिहू पर पीठा और क्रिसमस पर खजूर का केक बनता है।'),
        cap('Gujiya is made for Holi. Sadya is a big meal on a banana leaf for Onam.', 'होली पर गुजिया बनती है। ओणम पर केले के पत्ते पर सद्या भोज होता है।'),
        cap('Holige is made for Ugadi, and seviyan for Eid-ul-Fitr.', 'उगादि पर होलिगे और ईद-उल-फ़ित्र पर सेवइयाँ बनती हैं।'),
      ][k] ?? cap('', ''),
      d => {
        const list = FESTIVAL_FOOD.slice(a, b);
        list.forEach((f, i) => {
          const x = list.length === 3 ? 60 + i * 100 : 100 + i * 120;
          dish(d, f.dish, [x, 96], 56, { at: i * 0.6 });
          label(d, [x, 158], f.food, { at: 0.3 + i * 0.6, size: 15 });
          label(d, [x, 184], f.festival, { at: 0.4 + i * 0.6, size: 14, role: 'primary' });
        });
      },
      k === 0 ? ['food', 'festival', 'christmas'] : k === 1 ? ['holi', 'onam', 'food'] : ['food', 'festival'],
      k === 2
        ? ask(
            cap('Which food is made for Holi?', 'होली पर कौन-सा पकवान बनता है?'),
            cap('Gujiya', 'गुजिया'),
            [cap('Thekua', 'ठेकुआ'), cap('Sadya', 'सद्या')],
            cap('Gujiya is the special sweet for Holi.', 'गुजिया होली की खास मिठाई है।'),
            2,
          )
        : undefined,
    ),
  ),
};

const schoolSigns: Lesson = {
  id: 'c3-evs-ch3-school-signs',
  section: 'school',
  title: cap('Signs at school', 'विद्यालय के संकेत'),
  steps: [
    step(
      'library-water',
      cap('Signs help us find places at school. A book shows the library. A glass shows drinking water.', 'संकेत विद्यालय में जगह ढूँढने में मदद करते हैं। किताब का चित्र पुस्तकालय बताता है। गिलास का चित्र पीने का पानी।'),
      d => {
        board(d, 96, cap('Library', 'पुस्तकालय'), c => thing(d, 'book', { at: c, size: 18 }), 0);
        board(d, 224, cap('Drinking water', 'पीने का पानी'), c => thing(d, 'glass', { at: c, size: 18 }), 0.8);
      },
      ['library', 'drinking water', 'school'],
    ),
    step(
      'play-stairs',
      cap('A ball shows the playground. Steps show the stairs.', 'गेंद का चित्र खेल का मैदान बताता है। सीढ़ियों का चित्र सीढ़ियाँ।'),
      d => {
        board(d, 96, cap('Playground', 'खेल का मैदान'), c => thing(d, 'ball', { at: c, size: 16 }), 0);
        board(
          d,
          224,
          cap('Stairs', 'सीढ़ियाँ'),
          ([x, y]) => d.path([[x - 18, y + 16], [x - 18, y + 6], [x - 6, y + 6], [x - 6, y - 4], [x + 6, y - 4], [x + 6, y - 14], [x + 18, y - 14]], { stroke: 3 }),
          0.8,
        );
      },
      ['stairs', 'school'],
      ask(
        cap('A sign with a book shows the...', 'किताब वाला संकेत क्या बताता है?'),
        cap('Library', 'पुस्तकालय'),
        [cap('Playground', 'खेल का मैदान'), cap('Stairs', 'सीढ़ियाँ')],
        cap('Books are kept in the library.', 'किताबें पुस्तकालय में रखी जाती हैं।'),
        0,
      ),
    ),
  ],
};

const himalayas: Lesson = {
  id: 'c3-evs-ch3-himalayas',
  section: 'mountains',
  title: cap('The Himalayas', 'हिमालय'),
  steps: [
    step(
      'home-of-snow',
      cap('The Himalayas are tall mountains in the north of India. The name means "home of snow".', 'हिमालय भारत के उत्तर में ऊँचे पहाड़ हैं। इसका अर्थ है "बर्फ का घर"।'),
      d => {
        ground(d);
        peaks(d, 196, [[60, 100, 50], [130, 130, 60], [200, 110, 50], [266, 90, 50]], { at: 0 });
        label(d, [160, 222], cap('Home of snow', 'बर्फ का घर'), { at: 1.4 });
      },
      ['mountain', 'snow', 'india'],
    ),
    step(
      'everest',
      cap(`Mount Everest is the highest peak in the world. It is in Nepal. It is about ${EVEREST_TEXT} metres high.`, `माउंट एवरेस्ट दुनिया की सबसे ऊँची चोटी है। यह नेपाल में है। इसकी ऊँचाई लगभग ${EVEREST_TEXT} मीटर है।`),
      d => {
        ground(d);
        peaks(d, 196, [[70, 80, 50], [170, 150, 70], [262, 96, 50]], { at: 0 });
        d.line([170, 46], [170, 28], { stroke: 2.5, at: 0.8 });
        d.poly([[170, 28], [186, 33], [170, 38]], { role: 'accent', fill: 'accent', fillOpacity: 0.7, at: 0.8 });
        label(d, [236, 40], cap(`${EVEREST_TEXT} m`, `${EVEREST_TEXT} मीटर`), { at: 1.2, role: 'accent', size: 15 });
        label(d, [170, 222], cap('Mount Everest', 'माउंट एवरेस्ट'), { at: 1.4 });
      },
      ['mountain', 'nepal', 'height'],
      ask(
        cap('Where is Mount Everest?', 'माउंट एवरेस्ट कहाँ है?'),
        cap('In Nepal', 'नेपाल में'),
        [cap('In Kerala', 'केरल में'), cap('In Jammu', 'जम्मू में')],
        cap('Mount Everest lies in our neighbour country, Nepal.', 'माउंट एवरेस्ट हमारे पड़ोसी देश नेपाल में है।'),
        0,
      ),
    ),
  ],
};

const sarhul: Lesson = {
  id: 'c3-evs-ch3-sarhul',
  section: 'mountains',
  title: cap('Sarhul, a spring festival', 'सरहुल: वसंत का त्योहार'),
  steps: [
    step(
      'procession',
      cap('Sarhul is a spring festival in Jharkhand. People wear traditional clothes and walk together to the sakhua tree.', 'सरहुल झारखंड का वसंत त्योहार है। लोग पारंपरिक कपड़े पहनकर साथ-साथ सखुआ पेड़ तक जाते हैं।'),
      d => {
        ground(d);
        glyph(d, sakhua, { at: [272, 136], size: 60 });
        [30, 76, 122, 168].forEach((x, i) =>
          person(d, { at: [x, 196], look: i % 2 ? 'woman' : 'adult', height: 84, pose: 'walk', start: 0.4 + i * 0.2, move: { at: 1.4, dur: 1.6, translate: [24, 0] } }),
        );
        label(d, [272, 222], cap('Sakhua tree', 'सखुआ पेड़'), { at: 1.2, size: 13 });
      },
      ['jharkhand', 'festival', 'tree'],
    ),
    step(
      'offerings',
      cap('They carry fresh sprouted grains and sakhua flowers. They thank the Earth and the Sun.', 'वे ताजे अंकुरित अनाज और सखुआ के फूल ले जाते हैं। वे धरती और सूरज का धन्यवाद करते हैं।'),
      d => {
        glyph(d, sprouts, { at: [64, 110], size: 34 });
        ([[140, 100], [152, 92], [148, 112], [162, 104], [136, 116]] as Pt[]).forEach((c, i) => d.circle(c, 5, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 1.5, at: 0.4 + i * 0.1 }));
        d.circle([236, 112], 26, { role: 'primary', stroke: 3, at: 1 });
        d.poly([[218, 100], [230, 94], [240, 102], [234, 114], [222, 116]], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at: 1.1 });
        d.poly([[242, 118], [252, 114], [256, 126], [246, 130]], { role: 'primary', fill: 'primary', fillOpacity: 0.4, stroke: 2, at: 1.2 });
        thing(d, 'sun', { at: [282, 50], size: 18, start: 1.3 });
        label(d, [64, 166], cap('Sprouts', 'अंकुरित अनाज'), { at: 0.4, size: 13 });
        label(d, [150, 166], cap('Flowers', 'फूल'), { at: 0.8, size: 13 });
        label(d, [236, 166], cap('Earth', 'धरती'), { at: 1.2, size: 13 });
        label(d, [282, 88], cap('Sun', 'सूरज'), { at: 1.4, size: 13 });
      },
      ['earth', 'sun', 'flower'],
    ),
    step(
      'dance',
      cap('Then they dance together. People play drums like the dhol and the nagada.', 'फिर सब मिलकर नाचते हैं। लोग ढोल और नगाड़े जैसे वाद्य बजाते हैं।'),
      d => {
        ground(d);
        [40, 90, 140, 190].forEach((x, i) => person(d, { at: [x, 196], look: i % 2 ? 'woman' : 'adult', height: 84, pose: i % 2 ? 'armsUp' : 'jump', start: i * 0.2 }));
        drum(d, [262, 160], 1);
        label(d, [262, 210], cap('Dhol', 'ढोल'), { at: 1.4 });
      },
      ['dance', 'drum'],
      ask(
        cap('Where is Sarhul celebrated?', 'सरहुल कहाँ मनाया जाता है?'),
        cap('In Jharkhand', 'झारखंड में'),
        [cap('In Kerala', 'केरल में'), cap('In Kashmir', 'कश्मीर में')],
        cap('Sarhul is a spring festival of Jharkhand.', 'सरहुल झारखंड का वसंत त्योहार है।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 3,
  topicId: 'class3.world.3',
  title: chapterTitle(3, 'evs', 3),
  sections: SECTIONS,
  lessons: [journey, roadSigns, village, springFestivals, spring, festivalFood, schoolSigns, himalayas, sarhul],
};
