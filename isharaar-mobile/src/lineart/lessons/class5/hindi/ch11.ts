/**
 * Picture lessons for Class 5 Hindi, chapter 11: Our Temples of Art (हमारे ये कलामंदिर). Book: Veena, ehve111.pdf.
 * Nisha's trip with her aunt to the अजंता caves and the एलोरा temples, retold in our own words (the journey, the
 * caves that face the sunrise, the wall paintings and their plant colours, caves and statues cut out of the hills,
 * the कैलाश temple carved from one rock), then the book's language work (word meanings, joined words, ज्यों का
 * त्यों, phrases of wonder, a describing-word grid of our own), a simple map, Hindi numbers 21 to 40, caring for
 * our monuments and a thank-you card.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch11-`. Test: __tests__/lineart/class5/hindi/chapter11.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing, type PersonOptions } from '@/lineart/gen/figures';
import { bus, caves, kailash, monk, palm, statue, train } from '@/lineart/gen/class5/hindi/ch7to12-glyphs';
import { arrow, b, bubble, card, cellsOf, cross, face, hi, lab, letterGrid, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch7to12-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** The trip in numbers and names. */
export const TRIP = {
  holiday: 'दशहरा',
  city: 'छत्रपति संभाजीनगर',
  state: 'महाराष्ट्र',
  restHouse: 'विश्रामगृह',
  ajantaKm: 100,
  elloraKm: 40,
  caves: 29,
  temples: 30,
  yearsOld: 2000,
} as const;

/** The three faiths the एलोरा statues belong to. */
export const FAITHS = ['बौद्ध', 'हिंदू', 'जैन'] as const;

/** The book's word-meaning match (page 134). */
export const MEANINGS = [
  { word: 'शिलाखंड', meaning: 'चट्टान, पत्थर', en: 'a big block of rock' },
  { word: 'गुफा', meaning: 'कंदरा, गुहा', en: 'a cave' },
  { word: 'कुंड', meaning: 'तालाब, जलाशय', en: 'a pool of water' },
  { word: 'भिक्षु', meaning: 'संन्यासी, याचक', en: 'a monk who lives on alms' },
] as const;

/** Words made of two words joined, from the story. */
export const JOINED = [
  { word: 'विश्रामगृह', parts: ['विश्राम', 'गृह'], en: 'rest + house: a place to rest' },
  { word: 'रेलगाड़ी', parts: ['रेल', 'गाड़ी'], en: 'rail + cart: a train' },
  { word: 'कलामंदिर', parts: ['कला', 'मंदिर'], en: 'art + temple: a temple of art' },
  { word: 'शिलाखंड', parts: ['शिला', 'खंड'], en: 'rock + piece: a block of rock' },
  { word: 'कलाकृति', parts: ['कला', 'कृति'], en: 'art + work: a work of art' },
] as const;

/** Ways of saying "not changed at all". */
export const UNCHANGED = ['ज्यों का त्यों', 'जैसे का तैसा', 'वैसा का वैसा', 'बिलकुल वैसा ही'] as const;

/** Phrases of wonder, with our own meanings. */
export const WONDER = [
  { phrase: 'दंग रह जाना', en: 'so surprised you stand still', hi: 'हैरानी से ठिठक जाना' },
  { phrase: 'मन मोह लेना', en: 'to win your heart', hi: 'बहुत भा जाना' },
  { phrase: 'आँखें न हटा पाना', en: 'cannot stop looking', hi: 'देखते ही रह जाना' },
  { phrase: 'दिल को छू जाना', en: 'to move you deeply', hi: 'मन पर गहरा असर होना' },
] as const;

/** Our own describing-word grid (not the book's): eight विशेषण from the story, across and down. */
export const GRID = [
  ['स', 'जी', 'व', 'म', 'छो'],
  ['वि', 'शा', 'ल', 'नो', 'टी'],
  ['अ', 'द्भु', 'त', 'र', 'प्र'],
  ['सुं', 'द', 'र', 'म', 'सि'],
  ['ब', 'ड़ी', 'प', 'ह', 'द्ध'],
] as const;
export const HIDDEN: readonly { word: string; at: Pt; down: boolean }[] = [
  { word: 'सजीव', at: [0, 0], down: false },
  { word: 'विशाल', at: [0, 1], down: false },
  { word: 'अद्भुत', at: [0, 2], down: false },
  { word: 'सुंदर', at: [0, 3], down: false },
  { word: 'बड़ी', at: [0, 4], down: false },
  { word: 'मनोरम', at: [3, 0], down: true },
  { word: 'छोटी', at: [4, 0], down: true },
  { word: 'प्रसिद्ध', at: [4, 2], down: true },
];

/** Hindi number words from 21 to 40. */
export const NUMBERS = [
  'इक्कीस', 'बाईस', 'तेईस', 'चौबीस', 'पच्चीस', 'छब्बीस', 'सत्ताईस', 'अट्ठाईस', 'उनतीस', 'तीस',
  'इकतीस', 'बत्तीस', 'तैंतीस', 'चौंतीस', 'पैंतीस', 'छत्तीस', 'सैंतीस', 'अड़तीस', 'उनतालीस', 'चालीस',
] as const;
/** The Hindi word for a number from 21 to 40. */
export const numberWord = (n: number): string => nth(NUMBERS, n - 21);

/** What the map of अजंता shows. */
export const MAP = { river: 'वाघोरा', north: 'उत्तर', here: 'आप यहाँ हैं' } as const;

/** What harms a monument, and what keeps it safe. */
export const CARE = {
  harm: [b('touching', 'छूना'), b('scratching', 'खुरचना'), b('writing on it', 'उन पर लिखना')],
  keep: [b('looking with care', 'ध्यान से देखना'), b('keeping it clean', 'साफ़ रखना')],
} as const;

// ---------------------------------------------------------------------------------------------------
// Shared drawing helpers.

const G = 196;
const KID = 88;
const ADULT = 90;

function nisha(d: Draw, x: number, o: Partial<PersonOptions> = {}): void {
  person(d, { at: [x, G], height: KID, look: 'girl', ...o });
}

function aunt(d: Draw, x: number, o: Partial<PersonOptions> = {}): void {
  person(d, { at: [x, G], height: ADULT, look: 'woman', ...o });
}

/** Three centres `gap` apart across the picture. */
function three(gap: number): [number, number, number] {
  const [a = 60, c = 160, e = 260] = xs(3, gap);
  return [a, c, e];
}

/** A painted panel on a cave wall: a double frame. */
function panel(d: Draw, p0: Pt, p1: Pt, o: { at?: number } = {}): void {
  d.rect(p0, p1, { role: 'ink', stroke: 3, fill: 'tint', at: o.at });
  d.rect([p0[0] + 5, p0[1] + 5], [p1[0] - 5, p1[1] - 5], { role: 'grid', stroke: 1.5, at: o.at });
}

/** Points on a circle arc (degrees, y down), for the river on the map. */
function arcPts(c: Pt, r: number, from: number, to: number, n = 24): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
  });
}

/** Our simple map of अजंता: the river's bend, caves along its bank, the north arrow and "you are here". */
export function ajantaMap(d: Draw, o: { ring?: boolean } = {}): void {
  d.path(arcPts([170, 40], 80, 20, 180), { role: 'primary', stroke: 3 });
  d.path(arcPts([170, 40], 96, 20, 180), { role: 'primary', stroke: 3, at: 0.1 });
  lab(d, [170, 70], hi(MAP.river), { size: 13, at: 0.3 });
  arcPts([170, 40], 116, 35, 145, 9).forEach(([x, y], i) => d.rect([x - 6, y - 6], [x + 6, y + 6], { role: 'ink', stroke: 2, fill: 'tint', at: 0.4 + i * 0.05 }));
  arrow(d, [298, 70], [298, 30], { at: 1 });
  lab(d, [298, 88], hi(MAP.north), { size: 12, at: 1 });
  d.poly([[40, 186], [45, 198], [34, 191], [46, 191], [35, 198]], { role: 'accent', stroke: 2, at: 1.2 });
  lab(d, [70, 222], hi(MAP.here), { size: 12, at: 1.2 });
  if (o.ring) {
    d.circle([298, 56], 22, { role: 'accent', stroke: 3, at: 1.6 });
    d.circle([42, 192], 22, { role: 'accent', stroke: 3, at: 1.8 });
  }
}

// ---------------------------------------------------------------------------------------------------
// The story.

const trip: Lesson = {
  id: 'c5-hindi-ch11-trip',
  section: 'story',
  title: b('A promised trip', 'वादे वाली यात्रा'),
  steps: [
    step(
      'promise',
      b('Nisha had read about the अजंता and एलोरा caves in books. Her मौसी promised to take her there in the दशहरा holidays.', 'किताबों में अजंता-एलोरा की गुफाओं के बारे में पढ़कर निशा उन्हें देखना चाहती थी। मौसी ने दशहरे की छुट्टियों का वादा किया।'),
      d => {
        ground(d);
        aunt(d, 70);
        nisha(d, 140, { pose: 'hold', holding: 'book', start: 0.2 });
        ([[170, 92], [182, 80]] as Pt[]).forEach(([x, y], i) => d.circle([x, y], 3 + i * 2, { role: 'grid', stroke: 2, at: 0.5 }));
        d.rect([196, 18], [306, 74], { role: 'grid', stroke: 2, at: 0.6 });
        glyph(d, caves, { at: [251, 70], size: 26, standing: true, start: 0.7 });
      },
      ['book', 'read', 'aunt', 'cave', 'holiday', 'dussehra'],
    ),
    step(
      'train',
      b('They went by train to छत्रपति संभाजीनगर in महाराष्ट्र. It was night when they arrived, so they slept in the station rest house.', 'रेलगाड़ी से वे महाराष्ट्र के छत्रपति संभाजीनगर पहुँचीं। रात हो चुकी थी, इसलिए स्टेशन के विश्रामगृह में ही सो गईं।'),
      d => {
        ground(d);
        thing(d, 'moon', { at: [280, 36], size: 16 });
        glyph(d, train, { at: [110, G], size: 70, standing: true, move: { at: 0, dur: 1.4, translate: [40, 0] } });
        card(d, [150, 44], 120, 36, hi('संभाजीनगर'), { size: 15, at: 1 });
      },
      ['train', 'night', 'station', 'maharashtra', 'rest', 'sleep'],
      {
        question: b('Where did they spend the night?', 'उन्होंने रात कहाँ बिताई?'),
        options: [hi('स्टेशन के विश्रामगृह में'), hi('रेलगाड़ी में'), hi('गुफा में')],
        answer: 0,
        why: b('They reached late, so they rested at the station.', 'वे देर से पहुँचीं, इसलिए स्टेशन पर ही रुकीं।'),
      },
    ),
  ],
};

const ajanta: Lesson = {
  id: 'c5-hindi-ch11-ajanta',
  section: 'story',
  title: b('On to अजंता', 'अजंता की ओर'),
  steps: [
    step(
      'bus',
      b('Very early next morning they took a bus to अजंता, about 100 kilometres away.', 'अगले दिन बड़े सवेरे वे बस से अजंता चल पड़ीं। अजंता वहाँ से लगभग सौ किलोमीटर है।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [40, 60], size: 14 });
        glyph(d, bus, { at: [100, G], size: 50, standing: true, move: { at: 0.2, dur: 1.2, translate: [60, 0] } });
        card(d, [250, 80], 110, 36, b('100 km', '100 कि.मी.'), { size: 15, at: 1 });
      },
      ['morning', 'bus', 'kilometre'],
    ),
    step(
      'view',
      b('A small river ran over big rocks. On the hill south of it, 29 caves stand in a row. They face east, so the morning sun lights them.', 'छोटी नदी में बड़े-बड़े पत्थर थे। उसके दक्षिण की पहाड़ी पर कतार में 29 गुफाएँ हैं। मुँह पूरब की ओर है, तो सुबह की धूप उन पर पड़ती है।'),
      d => {
        glyph(d, caves, { at: [140, 172], size: 70, standing: true });
        lab(d, [140, 44], b('29 caves', '29 गुफाएँ'), { size: 14, at: 0.4 });
        thing(d, 'sun', { at: [290, 60], size: 14, start: 0.6 });
        lab(d, [290, 96], b('east', 'पूरब'), { size: 12, at: 0.7 });
        arrow(d, [270, 70], [218, 110], { at: 0.8 });
        d.path([[10, 196], [60, 190], [120, 198], [180, 190], [240, 198], [310, 190]], { role: 'primary', stroke: 3, at: 1 });
        ([[70, 204], [150, 206], [230, 204]] as Pt[]).forEach(([x, y], i) => d.circle([x, y], 6, { role: 'ink', stroke: 2, fill: 'tint', at: 1.1 + i * 0.1 }));
      },
      ['river', 'rock', 'hill', 'cave', 'east', 'sun'],
      {
        question: b('Why does the morning sun fall on the caves?', 'सुबह की धूप गुफाओं पर क्यों पड़ती है?'),
        options: [b('they face east', 'मुँह पूरब की ओर है'), b('they are on top', 'वे सबसे ऊपर हैं'), b('they have lamps', 'उनमें दीये हैं')],
        answer: 0,
        why: b('The sun rises in the east, right in front of them.', 'सूरज पूरब में उगता है, ठीक उनके सामने।'),
      },
    ),
    step(
      'pool',
      b('Just below the caves lay a pool of water (कुंड), and the valley was bright with flowers.', 'गुफाओं के ठीक नीचे पानी भरा एक कुंड था, और घाटी फूलों से भरी थी।'),
      d => {
        glyph(d, caves, { at: [160, 130], size: 56, standing: true });
        d.circle([160, 170], 26, { role: 'primary', stroke: 3, at: 0.4 });
        lab(d, [160, 176], hi('कुंड'), { size: 14, at: 0.6 });
        [40, 80, 240, 280].forEach((x, i) => thing(d, 'flower', { at: [x, 196], size: 18, start: 0.8 + i * 0.1 }));
      },
      ['pool', 'water', 'flower'],
    ),
  ],
};

const paintings: Lesson = {
  id: 'c5-hindi-ch11-paintings',
  section: 'story',
  title: b('Paintings on the walls', 'दीवारों पर चित्र'),
  steps: [
    step(
      'buddha',
      b('Inside, the walls held lifelike paintings of the Buddha: leaving home to meditate, teaching monks, asking for alms.', 'अंदर दीवारों पर गौतम बुद्ध के जीते-जागते चित्र थे: तप के लिए घर छोड़ना, भिक्षुओं को उपदेश, भिक्षा माँगने जाना।'),
      d => {
        const [x0, x1, x2] = three(100);
        panel(d, [x0 - 46, 30], [x0 + 46, 150]);
        thing(d, 'house', { at: [x0 - 14, 136], size: 22, start: 0.2 });
        person(d, { at: [x0 + 24, 140], height: 50, look: 'adult', pose: 'walk', start: 0.3 });
        panel(d, [x1 - 46, 30], [x1 + 46, 150], { at: 0.5 });
        glyph(d, monk, { at: [x1, 140], size: 34, standing: true, start: 0.6 });
        panel(d, [x2 - 46, 30], [x2 + 46, 150], { at: 0.9 });
        person(d, { at: [x2, 140], height: 50, look: 'adult', pose: 'hold', holding: 'bowl', start: 1 });
        lab(d, [x0, 176], b('leaves home', 'घर छोड़ना'), { size: 13, at: 0.4 });
        lab(d, [x1, 176], b('teaches', 'उपदेश'), { size: 13, at: 0.8 });
        lab(d, [x2, 176], b('alms', 'भिक्षा'), { size: 13, at: 1.2 });
      },
      ['monk', 'wall', 'picture'],
    ),
    step(
      'wow',
      b('There were paintings of trees, animals, birds and women too. As soon as Nisha saw them, she cried, “Wow!”', 'पेड़-पौधों, पशु-पक्षियों और स्त्रियों के चित्र भी थे। उन्हें देखते ही निशा बोल उठी, “वाह!”'),
      d => {
        ground(d);
        panel(d, [16, 20], [210, 150]);
        thing(d, 'tree', { at: [50, 140], size: 30, start: 0.2 });
        animal(d, 'elephant', { at: [110, 140], scale: 0.4, start: 0.4 });
        animal(d, 'bird', { at: [176, 54], scale: 0.5, start: 0.6 });
        person(d, { at: [176, 140], height: 50, look: 'woman', start: 0.8 });
        nisha(d, 266, { pose: 'armsUp', facing: 'left', start: 1 });
        bubble(d, [268, 40], 70, 34, hi('वाह!'), [262, 92], { at: 1.3 });
      },
      ['tree', 'animals', 'birds', 'surprise'],
      {
        question: b('What did Nisha say when she saw the paintings?', 'चित्र देखते ही निशा ने क्या कहा?'),
        options: [hi('वाह!'), hi('छी!'), hi('बस!')],
        answer: 0,
        why: b('She was delighted by how beautiful they were.', 'चित्रों की सुंदरता देखकर वह खुश हो गई।'),
      },
    ),
  ],
};

const colours: Lesson = {
  id: 'c5-hindi-ch11-colours',
  section: 'story',
  title: b('Colours that last', 'पक्के रंग'),
  steps: [
    step(
      'old',
      b('Her aunt said the caves are 2000 years old, yet the colours had not faded. Nisha could hardly believe it.', 'मौसी ने बताया कि गुफाएँ दो हज़ार साल पुरानी हैं, फिर भी रंग फीके नहीं पड़े। निशा हैरान रह गई।'),
      d => {
        panel(d, [10, 30], [110, 130]);
        glyph(d, monk, { at: [60, 122], size: 34, standing: true, start: 0.2 });
        panel(d, [210, 30], [310, 130], { at: 0.6 });
        glyph(d, monk, { at: [260, 122], size: 34, standing: true, start: 0.8 });
        lab(d, [160, 92], '=', { size: 30, at: 1 });
        arrow(d, [20, 170], [300, 170], { at: 1.1 });
        lab(d, [60, 200], b('2000 years ago', '2000 साल पहले'), { size: 13, at: 1.2 });
        lab(d, [260, 200], b('today', 'आज'), { size: 13, at: 1.3 });
      },
      ['old', 'colour', 'today'],
    ),
    step(
      'plants',
      b('Back then paint was made in a special way: from leaves, herbs, flowers and other plants.', 'उस समय रंग खास ढंग से बनते थे: पत्तियों, जड़ी-बूटियों, फूलों और दूसरे पौधों से।'),
      d => {
        thing(d, 'leaf', { at: [50, 50], size: 22 });
        thing(d, 'plant', { at: [50, 130], size: 22, start: 0.2 });
        thing(d, 'flower', { at: [50, 214], size: 22, start: 0.4 });
        [50, 125, 200].forEach((y, i) => arrow(d, [80, y], [140, 125], { at: 0.6 + i * 0.1 }));
        thing(d, 'bowl', { at: [170, 130], size: 24, start: 0.9 });
        arrow(d, [205, 125], [240, 125], { at: 1.1 });
        thing(d, 'palette', { at: [275, 125], size: 26, start: 1.2 });
      },
      ['leaf', 'herbs', 'flower', 'colour', 'paint'],
      {
        question: b('What were the अजंता colours made from?', 'अजंता के रंग किससे बने थे?'),
        options: [b('leaves and flowers', 'पत्तियों और फूलों से'), b('plastic', 'प्लास्टिक से'), b('coloured paper', 'रंगीन कागज़ से')],
        answer: 0,
        why: b('They came from plants, so they lasted.', 'वे पौधों से बने थे, इसलिए टिके रहे।'),
      },
    ),
  ],
};

const lifelike: Lesson = {
  id: 'c5-hindi-ch11-lifelike',
  section: 'story',
  title: b('So full of life', 'जीते-जागते चित्र'),
  steps: [
    step(
      'details',
      b('Look closely: the hand gestures (मुद्रा), the feeling in the eyes, joy and sorrow on the faces, even the wrinkles.', 'हाथों की मुद्रा, आँखों के भाव, चेहरों पर सुख-दुख, यहाँ तक कि झुर्रियाँ भी: सब बारीकी से बना था।'),
      d => {
        glyph(d, palm, { at: [70, 100], size: 56 });
        lab(d, [70, 186], hi('मुद्रा'), { size: 15, at: 0.3 });
        face(d, [170, 100], 34, 1, { at: 0.6 });
        lab(d, [170, 186], hi('सुख'), { size: 15, at: 0.8 });
        face(d, [262, 100], 34, -1, { at: 1 });
        lab(d, [262, 186], hi('दुख'), { size: 15, at: 1.2 });
      },
      ['hand', 'eye', 'face', 'happy', 'sad'],
    ),
    step(
      'alive',
      b('They looked so real, it felt as if the people in them might start talking any moment.', 'ये चित्र इतने जीवंत लगते थे, मानो किसी भी पल उनमें के लोग बात करने लगेंगे।'),
      d => {
        ground(d);
        panel(d, [20, 30], [170, 180]);
        glyph(d, monk, { at: [95, 170], size: 52, standing: true, start: 0.2 });
        bubble(d, [215, 50], 60, 30, '…', [124, 86], { at: 0.8 });
        nisha(d, 260, { facing: 'left', start: 0.5 });
      },
      ['picture', 'alive'],
      {
        question: b('What does सजीव mean?', 'सजीव का क्या अर्थ है?'),
        options: [b('full of life', 'जीता-जागता'), b('very old', 'बहुत पुराना'), b('broken', 'टूटा हुआ')],
        answer: 0,
        why: b('सजीव: as if alive.', 'सजीव यानी मानो जान हो।'),
      },
    ),
  ],
};

const carved: Lesson = {
  id: 'c5-hindi-ch11-carved',
  section: 'story',
  title: b('Cut from the hills', 'पहाड़ काटकर'),
  steps: [
    step(
      'cut',
      b('Some caves were huge, some small. What amazed Nisha most: they were cut right out of the hills!', 'कुछ गुफाएँ बहुत बड़ी थीं, कुछ छोटी। निशा को सबसे ज़्यादा अचरज यह हुआ कि इन्हें पहाड़ काटकर बनाया गया था।'),
      d => {
        d.poly([[10, 196], [40, 80], [120, 40], [220, 50], [290, 100], [310, 196]], { role: 'ink', stroke: 3, fill: 'tint' });
        d.path([[70, 196], [70, 130], [90, 110], [130, 110], [150, 130], [150, 196]], { role: 'ink', stroke: 3, at: 0.4 });
        d.path([[220, 196], [220, 166], [230, 156], [250, 156], [260, 166], [260, 196]], { role: 'ink', stroke: 3, at: 0.7 });
        lab(d, [110, 90], b('big', 'बड़ी'), { size: 14, at: 0.6 });
        lab(d, [240, 140], b('small', 'छोटी'), { size: 14, at: 0.9 });
      },
      ['cave', 'big', 'small', 'hill', 'carve'],
    ),
    step(
      'statues',
      b('The statues were carved out of stone too: a block of rock slowly became a figure.', 'मूर्तियाँ भी पत्थर तराशकर बनी थीं: चट्टान का टुकड़ा धीरे-धीरे मूर्ति बन गया।'),
      d => {
        ground(d);
        d.rect([40, 96], [120, G], { role: 'ink', stroke: 3, fill: 'tint' });
        arrow(d, [140, 146], [190, 146], { at: 0.5 });
        glyph(d, statue, { at: [250, G], size: 50, standing: true, start: 0.8 });
      },
      ['stone', 'carve', 'rock'],
      {
        question: b('How were the caves made?', 'गुफाएँ कैसे बनीं?'),
        options: [b('cut out of the hill', 'पहाड़ काटकर'), b('built with bricks', 'ईंटों से चुनकर'), b('dug by a river', 'नदी ने खोदीं')],
        answer: 0,
        why: b('People carved them out of the hill itself.', 'लोगों ने पहाड़ को ही तराशकर उन्हें बनाया।'),
      },
    ),
  ],
};

const ellora: Lesson = {
  id: 'c5-hindi-ch11-ellora',
  section: 'story',
  title: b('On to एलोरा', 'एलोरा की ओर'),
  steps: [
    step(
      'go',
      b('After a night back in संभाजीनगर, they took a bus the next day to एलोरा, about 40 kilometres away.', 'रात संभाजीनगर में बिताकर अगले दिन वे बस से एलोरा गईं, जो वहाँ से लगभग चालीस किलोमीटर है।'),
      d => {
        d.circle([160, 120], 7, { role: 'ink', stroke: 3, fill: 'ink' });
        lab(d, [160, 148], hi('संभाजीनगर'), { size: 13 });
        d.circle([60, 40], 7, { role: 'accent', stroke: 3, at: 0.3 });
        lab(d, [60, 24], hi('अजंता'), { size: 13, at: 0.3 });
        d.line([66, 45], [154, 115], { role: 'grid', stroke: 2, dash: true, at: 0.4 });
        lab(d, [90, 96], b('100 km', '100 कि.मी.'), { size: 12, at: 0.5 });
        d.circle([260, 180], 7, { role: 'accent', stroke: 3, at: 0.8 });
        lab(d, [260, 210], hi('एलोरा'), { size: 13, at: 0.8 });
        d.line([166, 124], [254, 176], { role: 'grid', stroke: 2, dash: true, at: 0.9 });
        lab(d, [236, 136], b('40 km', '40 कि.मी.'), { size: 12, at: 1 });
      },
      ['bus', 'kilometre', 'map'],
    ),
    step(
      'temples',
      b('At एलोरा about 30 temples are cut out of the hills. Their statues belong to three faiths: बौद्ध, हिंदू and जैन.', 'एलोरा में पहाड़ काटकर लगभग तीस मंदिर बने हैं। इनकी मूर्तियाँ तीन धर्मों से जुड़ी हैं: बौद्ध, हिंदू और जैन।'),
      d => {
        xs(3, 96).forEach((x, i) => {
          glyph(d, statue, { at: [x, 170], size: 46, standing: true, start: i * 0.4 });
          lab(d, [x, 200], hi(nth(FAITHS, i)), { size: 15, at: i * 0.4 + 0.2 });
        });
      },
      ['temple', 'religion', 'hill'],
      {
        question: b('The एलोरा statues belong to which faiths?', 'एलोरा की मूर्तियाँ किन धर्मों से जुड़ी हैं?'),
        options: [hi('बौद्ध, हिंदू, जैन'), b('only बौद्ध', 'केवल बौद्ध'), b('only हिंदू', 'केवल हिंदू')],
        answer: 0,
        why: b('Some are बौद्ध, some हिंदू, some जैन.', 'कुछ बौद्ध, कुछ हिंदू और कुछ जैन धर्म से हैं।'),
      },
    ),
  ],
};

const kailashTemple: Lesson = {
  id: 'c5-hindi-ch11-kailash',
  section: 'story',
  title: b('The कैलाश temple', 'कैलाश मंदिर'),
  steps: [
    step(
      'carve',
      b('The famous कैलाश temple was carved out of one single tall rock, working from the top downwards.', 'प्रसिद्ध कैलाश मंदिर एक ही ऊँची चट्टान को ऊपर से नीचे की ओर तराशकर बनाया गया है।'),
      d => {
        d.rect([60, 40], [240, G], { role: 'grid', stroke: 2, dash: true });
        glyph(d, kailash, { at: [150, G], size: 78, standing: true, start: 0.6 });
        arrow(d, [280, 50], [280, 170], { at: 0.3 });
        lab(d, [280, 30], b('top down', 'ऊपर से नीचे'), { size: 12, at: 0.3 });
      },
      ['temple', 'rock', 'carve'],
    ),
    step(
      'proud',
      b('“Amazing!” said Nisha. “Even so long ago, our land had art this fine.” She felt proud, and kept thinking of it at home.', 'निशा बोली, “अद्भुत! इतने पुराने समय में भी हमारे यहाँ ऐसी कला थी!” उसे गर्व हुआ। घर लौटकर भी वह उन्हें याद करती रही।'),
      d => {
        ground(d);
        glyph(d, kailash, { at: [230, G], size: 60, standing: true });
        nisha(d, 90, { pose: 'armsUp' });
        bubble(d, [90, 40], 90, 34, hi('अद्भुत!'), [92, 96], { at: 0.6 });
      },
      ['proud', 'art', 'india'],
      {
        question: b('How was the कैलाश temple made?', 'कैलाश मंदिर कैसे बना?'),
        options: [hi('एक चट्टान से, ऊपर से नीचे'), b('with bricks', 'ईंटों से'), b('with wood', 'लकड़ी से')],
        answer: 0,
        why: b('One rock, carved from the top downwards.', 'एक चट्टान, ऊपर से नीचे तराशी गई।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Language.

const meanings: Lesson = {
  id: 'c5-hindi-ch11-meanings',
  section: 'language',
  title: b('Words and meanings', 'शब्द और अर्थ'),
  steps: [
    step(
      'words',
      b('Four words from the story, each with words of the same meaning.', 'पाठ के चार शब्द, और उनके मिलते-जुलते अर्थ।'),
      d => {
        MEANINGS.forEach((m, i) => {
          const y = 36 + i * 52;
          card(d, [70, y], 110, 38, hi(m.word), { size: 16, at: i * 0.3 });
          arrow(d, [130, y], [160, y], { at: i * 0.3 + 0.1 });
          card(d, [240, y], 150, 38, hi(m.meaning), { size: 15, mark: true, at: i * 0.3 + 0.2 });
        });
      },
      ['word', 'rock', 'cave', 'pool', 'monk'],
    ),
    step(
      'see',
      b('Here they are as pictures: शिलाखंड, गुफा, कुंड and भिक्षु.', 'चित्रों में: शिलाखंड, गुफा, कुंड और भिक्षु।'),
      d => {
        d.poly([[40, 100], [50, 60], [90, 44], [120, 70], [118, 100]], { role: 'ink', stroke: 3, fill: 'tint' });
        lab(d, [80, 124], hi('शिलाखंड'), { size: 14 });
        glyph(d, caves, { at: [240, 100], size: 44, standing: true, start: 0.3 });
        lab(d, [240, 124], hi('गुफा'), { size: 14, at: 0.3 });
        d.circle([80, 176], 26, { role: 'primary', stroke: 3, at: 0.6 });
        lab(d, [80, 226], hi('कुंड'), { size: 14, at: 0.6 });
        glyph(d, monk, { at: [240, 200], size: 32, standing: true, start: 0.9 });
        lab(d, [240, 226], hi('भिक्षु'), { size: 14, at: 0.9 });
      },
      ['rock', 'cave', 'pool', 'monk'],
      {
        question: b('What is a कुंड?', 'कुंड क्या है?'),
        options: [b('a pool of water', 'पानी का तालाब'), b('a hill', 'पहाड़ी'), b('a monk', 'संन्यासी')],
        answer: 0,
        why: b('कुंड: तालाब, जलाशय.', 'कुंड यानी तालाब, जलाशय।'),
      },
    ),
  ],
};

const joined: Lesson = {
  id: 'c5-hindi-ch11-joined',
  section: 'language',
  title: b('Two words in one', 'दो शब्दों का मेल'),
  steps: [
    step(
      'rest-house',
      b('विश्रामगृह joins two words: विश्राम (rest) and गृह (house). So it is a place to rest.', 'विश्रामगृह दो शब्दों से बना है: विश्राम (आराम) और गृह (घर)। यानी आराम करने की जगह।'),
      d => {
        card(d, [70, 50], 110, 40, hi('विश्राम'), { size: 17 });
        lab(d, [160, 58], '+', { size: 26, at: 0.3 });
        card(d, [250, 50], 110, 40, hi('गृह'), { size: 17, at: 0.4 });
        lab(d, [70, 100], b('rest', 'आराम'), { size: 13, at: 0.5 });
        thing(d, 'house', { at: [250, 130], size: 26, start: 0.6 });
        arrow(d, [160, 120], [160, 160], { at: 0.9 });
        card(d, [160, 190], 150, 42, hi('विश्रामगृह'), { size: 18, mark: true, at: 1.1 });
      },
      ['rest', 'word'],
    ),
    step(
      'more',
      b('More joined words from the story: रेलगाड़ी, कलामंदिर, शिलाखंड and कलाकृति.', 'पाठ में और जुड़े शब्द: रेलगाड़ी, कलामंदिर, शिलाखंड और कलाकृति।'),
      d => {
        JOINED.slice(1).forEach((j, i) => {
          const y = 34 + i * 54;
          card(d, [50, y], 76, 36, hi(nth(j.parts, 0)), { size: 15, at: i * 0.3 });
          lab(d, [98, y + 6], '+', { size: 18, at: i * 0.3 });
          card(d, [146, y], 76, 36, hi(nth(j.parts, 1)), { size: 15, at: i * 0.3 + 0.1 });
          lab(d, [194, y + 6], '=', { size: 18, at: i * 0.3 + 0.1 });
          card(d, [258, y], 110, 36, hi(j.word), { size: 15, mark: true, at: i * 0.3 + 0.2 });
        });
      },
      ['word', 'train', 'art', 'temple'],
      {
        question: b('कलामंदिर is made of which two words?', 'कलामंदिर किन दो शब्दों से बना है?'),
        options: [hi('कला + मंदिर'), hi('कल + मंदिर'), hi('काला + मंदिर')],
        answer: 0,
        why: b('कला (art) + मंदिर (temple): a temple of art.', 'कला + मंदिर = कला का मंदिर।'),
      },
    ),
  ],
};

const unchanged: Lesson = {
  id: 'c5-hindi-ch11-unchanged',
  section: 'language',
  title: b('Just as it was', 'ज्यों का त्यों'),
  steps: [
    step(
      'meaning',
      b('ज्यों का त्यों means not changed at all. After 2000 years the colours were still ज्यों के त्यों.', 'ज्यों का त्यों यानी बिलकुल न बदलना। दो हज़ार साल बाद भी रंग ज्यों के त्यों थे।'),
      d => {
        panel(d, [20, 40], [130, 150]);
        thing(d, 'flower', { at: [75, 112], size: 22, start: 0.2 });
        panel(d, [190, 40], [300, 150], { at: 0.5 });
        thing(d, 'flower', { at: [245, 112], size: 22, start: 0.7 });
        lab(d, [160, 104], '=', { size: 30, at: 0.9 });
        lab(d, [75, 184], b('then', 'तब'), { size: 14, at: 1 });
        lab(d, [245, 184], b('now', 'अब'), { size: 14, at: 1.1 });
      },
      ['same', 'change', 'old'],
    ),
    step(
      'same',
      b('These mean the same: जैसे का तैसा, वैसा का वैसा, बिलकुल वैसा ही. Each one says: just as it was.', 'इन सबका भी यही अर्थ है: जैसे का तैसा, वैसा का वैसा, बिलकुल वैसा ही।'),
      d => {
        UNCHANGED.forEach((u, i) => {
          card(d, [160, 32 + i * 54], 180, 38, hi(u), { size: 16, mark: i === 0, at: i * 0.3 });
          if (i > 0) {
            lab(d, [40, 38 + i * 54], '=', { size: 20, at: i * 0.3 });
          }
        });
      },
      ['same'],
      {
        question: b('What does वैसा का वैसा mean?', 'वैसा का वैसा का क्या अर्थ है?'),
        options: [b('just as it was', 'जैसा था वैसा ही'), b('all broken', 'टूटा-फूटा'), b('brand new', 'बिलकुल नया')],
        answer: 0,
        why: b('It is one more way to say ज्यों का त्यों.', 'यह भी ज्यों का त्यों जैसा ही है।'),
      },
    ),
  ],
};

const wonder: Lesson = {
  id: 'c5-hindi-ch11-wonder',
  section: 'language',
  title: b('Words of wonder', 'अचरज के शब्द'),
  steps: [
    step(
      'struck',
      b('दंग रह जाना: so surprised you stand still. मन मोह लेना: to win your heart. At अजंता, Nisha felt both.', 'दंग रह जाना यानी हैरानी से ठिठक जाना। मन मोह लेना यानी बहुत भा जाना। अजंता में निशा के साथ दोनों हुए।'),
      d => {
        face(d, [90, 90], 40, 2);
        card(d, [90, 180], 140, 38, hi(nth(WONDER, 0).phrase), { size: 15, at: 0.3 });
        face(d, [240, 90], 40, 1, { at: 0.6 });
        card(d, [240, 180], 140, 38, hi(nth(WONDER, 1).phrase), { size: 15, at: 0.9 });
      },
      ['surprise', 'happy'],
    ),
    step(
      'looking',
      b('आँखें न हटा पाना: you cannot stop looking. दिल को छू जाना: it moves you deeply.', 'आँखें न हटा पाना यानी देखते ही रह जाना। दिल को छू जाना यानी मन पर गहरा असर होना।'),
      d => {
        ground(d);
        nisha(d, 70);
        panel(d, [170, 40], [300, 170], { at: 0.2 });
        glyph(d, monk, { at: [235, 162], size: 44, standing: true, start: 0.3 });
        d.line([84, 116], [168, 90], { role: 'accent', stroke: 2, dash: true, at: 0.6 });
        d.line([84, 116], [168, 130], { role: 'accent', stroke: 2, dash: true, at: 0.6 });
      },
      ['eye', 'picture'],
      {
        question: b('You cannot stop looking at a painting. Which phrase fits?', 'तुम किसी चित्र से नज़र नहीं हटा पा रहे। कौन-सा वाक्यांश ठीक है?'),
        options: [hi('आँखें न हटा पाना'), hi('मुँह फेर लेना'), hi('आँखें बंद करना')],
        answer: 0,
        why: b('That is exactly what it says.', 'इसका यही अर्थ है।'),
      },
    ),
  ],
};

const describing: Lesson = {
  id: 'c5-hindi-ch11-describing',
  section: 'language',
  title: b('Find the describing words', 'विशेषण खोजो'),
  steps: [
    step(
      'find',
      b('Eight describing words (विशेषण) from the story hide in these boxes, across and down. Can you find them?', 'इन खानों में पाठ के आठ विशेषण छिपे हैं, बाएँ से दाएँ और ऊपर से नीचे। ढूँढ़ो!'),
      d => {
        letterGrid(d, [60, 16], 42, GRID);
      },
      ['adjective'],
    ),
    step(
      'across',
      b('Across: सजीव, विशाल, अद्भुत, सुंदर, बड़ी.', 'बाएँ से दाएँ: सजीव, विशाल, अद्भुत, सुंदर, बड़ी।'),
      d => {
        letterGrid(d, [60, 16], 42, GRID, { mark: HIDDEN.filter(h => !h.down).flatMap(cellsOf), every: 0.08 });
      },
      ['adjective'],
    ),
    step(
      'down',
      b('Down: मनोरम, छोटी, प्रसिद्ध. Each tells more about a noun, as in विशाल मूर्ति.', 'ऊपर से नीचे: मनोरम, छोटी, प्रसिद्ध। विशेषण संज्ञा की विशेषता बताता है, जैसे विशाल मूर्ति।'),
      d => {
        letterGrid(d, [60, 16], 42, GRID, { mark: HIDDEN.filter(h => h.down).flatMap(cellsOf), every: 0.1 });
      },
      ['adjective', 'noun'],
      {
        question: b('Which word is a विशेषण?', 'इनमें विशेषण कौन-सा है?'),
        options: [hi('सुंदर'), hi('गुफा'), hi('देखना')],
        answer: 0,
        why: b('सुंदर describes: सुंदर चित्र.', 'सुंदर विशेषता बताता है: सुंदर चित्र।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More: a map, numbers, our monuments, a thank-you card.

const map: Lesson = {
  id: 'c5-hindi-ch11-map',
  section: 'more',
  title: b('Reading a map', 'मानचित्र पढ़ो'),
  steps: [
    step(
      'from-above',
      b('A map shows a place from above. Here the river वाघोरा bends, and the caves sit in a row along its bank.', 'मानचित्र जगह को ऊपर से दिखाता है। यहाँ वाघोरा नदी मुड़ती है, और उसके किनारे कतार में गुफाएँ हैं।'),
      d => {
        ajantaMap(d);
      },
      ['map', 'river', 'cave'],
    ),
    step(
      'signs',
      b('The arrow points उत्तर (north). The star with “आप यहाँ हैं” (you are here) shows where you stand.', 'तीर उत्तर दिशा दिखाता है। तारा और “आप यहाँ हैं” बताते हैं कि आप अभी कहाँ खड़े हैं।'),
      d => {
        ajantaMap(d, { ring: true });
      },
      ['map', 'north'],
      {
        question: b('What does “आप यहाँ हैं” tell you?', '“आप यहाँ हैं” क्या बताता है?'),
        options: [b('where you stand now', 'आप अभी कहाँ हैं'), b('where the river ends', 'नदी कहाँ खत्म होती है'), b('how old the caves are', 'गुफाएँ कितनी पुरानी हैं')],
        answer: 0,
        why: b('It marks your own spot on the map.', 'यह मानचित्र पर आपकी जगह दिखाता है।'),
      },
    ),
  ],
};

const counting: Lesson = {
  id: 'c5-hindi-ch11-numbers',
  section: 'more',
  title: b('Hindi numbers 21 to 40', 'इक्कीस से चालीस'),
  steps: [
    step(
      'count',
      b('Hindi number words from 21 to 40. For example इक्कीस is 21, तीस is 30 and चालीस is 40.', '21 से 40 तक की हिंदी गिनती। जैसे इक्कीस यानी 21, तीस यानी 30 और चालीस यानी 40।'),
      d => {
        NUMBERS.forEach((w, i) => {
          const x = 34 + (i % 5) * 63;
          const y = 14 + Math.floor(i / 5) * 54;
          d.rect([x - 30, y], [x + 30, y + 50], { role: i % 10 === 9 ? 'accent' : 'grid', stroke: 1.5, at: i * 0.05 });
          d.text([x, y + 20], String(21 + i), { size: 15, role: 'ink', at: i * 0.05 });
          d.text([x, y + 42], w, { size: 12, role: 'ink', at: i * 0.05 });
        });
      },
      ['number'],
    ),
    step(
      'in-story',
      b('Numbers in the story: अजंता has उनतीस (29) caves, एलोरा about तीस (30) temples, 40 km from the city.', 'पाठ की संख्याएँ: अजंता में उनतीस (29) गुफाएँ, एलोरा में लगभग तीस (30) मंदिर, शहर से चालीस (40) कि.मी.।'),
      d => {
        const [x0, x1, x2] = three(100);
        glyph(d, caves, { at: [x0, 110], size: 40, standing: true });
        glyph(d, kailash, { at: [x1, 110], size: 40, standing: true, start: 0.4 });
        glyph(d, bus, { at: [x2, 110], size: 40, standing: true, start: 0.8 });
        card(d, [x0, 150], 86, 34, hi(numberWord(TRIP.caves)), { size: 15, mark: true, at: 0.2 });
        card(d, [x1, 150], 86, 34, hi(numberWord(TRIP.temples)), { size: 15, mark: true, at: 0.6 });
        card(d, [x2, 150], 86, 34, hi(numberWord(TRIP.elloraKm)), { size: 15, mark: true, at: 1 });
        lab(d, [x0, 196], '29', { size: 16, at: 0.3 });
        lab(d, [x1, 196], '30', { size: 16, at: 0.7 });
        lab(d, [x2, 196], '40', { size: 16, at: 1.1 });
      },
      ['number', 'cave', 'temple', 'kilometre'],
      {
        question: b('उनतीस is which number?', 'उनतीस कौन-सी संख्या है?'),
        options: [hi('29'), hi('19'), hi('39')],
        answer: 0,
        why: b('उनतीस is one less than तीस (30).', 'उनतीस यानी तीस से एक कम।'),
      },
    ),
  ],
};

const heritage: Lesson = {
  id: 'c5-hindi-ch11-heritage',
  section: 'more',
  title: b('Our heritage', 'हमारी धरोहर'),
  steps: [
    step(
      'harm',
      b('Our monuments are our country’s pride. Touching, scratching or writing on their walls harms them.', 'हमारे स्मारक देश की शान हैं। उन्हें छूने, दीवारें खुरचने या उन पर लिखने से उन्हें नुकसान होता है।'),
      d => {
        xs(3, 100).forEach((x, i) => {
          d.rect([x - 44, 40], [x + 44, 150], { role: 'ink', stroke: 3, fill: 'tint', at: i * 0.4 });
          lab(d, [x, 180], nth(CARE.harm, i), { size: 12, at: i * 0.4 + 0.1 });
          cross(d, [x + 32, 52], 9, { at: i * 0.4 + 0.3 });
        });
        const [x0, x1, x2] = three(100);
        glyph(d, palm, { at: [x0, 100], size: 34, start: 0.2 });
        [0, 1, 2].forEach(k => d.line([x1 - 24, 80 + k * 14], [x1 + 18, 100 + k * 14], { role: 'ink', stroke: 1.5, at: 0.6 }));
        thing(d, 'pencil', { at: [x1 + 18, 120], size: 22, start: 0.6 });
        lab(d, [x2 - 6, 96], 'A+B', { size: 16, at: 1 });
        thing(d, 'pencil', { at: [x2 + 14, 122], size: 22, start: 1 });
      },
      ['monument', 'touch', 'scratch', 'write', 'proud'],
    ),
    step(
      'care',
      b('So when we visit, we look with care and keep the place clean, so it stays beautiful for everyone.', 'इसलिए घूमने जाएँ तो ध्यान से देखें और जगह साफ़ रखें, ताकि वह सबके लिए सुंदर बनी रहे।'),
      d => {
        ground(d);
        glyph(d, statue, { at: [220, G], size: 56, standing: true });
        nisha(d, 90, { start: 0.3 });
        tick(d, [150, 50], 14, { at: 0.8 });
      },
      ['visit', 'careful', 'beautiful'],
      {
        question: b('What must we NOT do at a monument?', 'स्मारक पर हमें क्या नहीं करना चाहिए?'),
        options: [b('scratch the walls', 'दीवारें खुरचना'), b('look carefully', 'ध्यान से देखना'), b('keep it clean', 'साफ़ रखना')],
        answer: 0,
        why: b('Scratching spoils it for ever.', 'खुरचने से वह हमेशा के लिए खराब होता है।'),
      },
    ),
  ],
};

const thanks: Lesson = {
  id: 'c5-hindi-ch11-thanks',
  section: 'more',
  title: b('A thank-you card', 'धन्यवाद कार्ड'),
  steps: [
    step(
      'card',
      b('Nisha wrote her aunt a thank-you card. It opens with प्रिय मौसी जी, says thank you, and closes with आपकी निशा.', 'निशा ने मौसी को धन्यवाद कार्ड लिखा। शुरू में ‘प्रिय मौसी जी’, फिर धन्यवाद, और अंत में ‘आपकी निशा’।'),
      d => {
        d.rect([60, 16], [260, 220], { role: 'accent', stroke: 3, fill: 'tint' });
        lab(d, [120, 50], hi('प्रिय मौसी जी,'), { size: 16, at: 0.3 });
        lab(d, [160, 110], hi('धन्यवाद!'), { size: 22, at: 0.6 });
        [136, 156].forEach((y, i) => d.line([86, y], [234, y], { role: 'grid', stroke: 1.5, at: 0.8 + i * 0.1 }));
        lab(d, [200, 190], hi('आपकी निशा'), { size: 15, at: 1.1 });
      },
      ['card', 'thank you', 'aunt'],
    ),
    step(
      'which-word',
      b('पूज्य (respected) is for an elder; प्रिय (dear) for someone close. A girl signs आपकी, a boy आपका.', 'पूज्य बड़ों के लिए, प्रिय अपने प्यारों के लिए। लड़की ‘आपकी’ लिखती है, लड़का ‘आपका’।'),
      d => {
        ground(d);
        person(d, { at: [50, G], height: ADULT, look: 'adult' });
        card(d, [50, 28], 70, 32, hi('पूज्य'), { size: 15, mark: true, at: 0.2 });
        person(d, { at: [125, G], height: 70, look: 'boy', start: 0.4 });
        card(d, [125, 28], 70, 32, hi('प्रिय'), { size: 15, mark: true, at: 0.5 });
        nisha(d, 205, { start: 0.8 });
        card(d, [205, 28], 70, 32, hi('आपकी'), { size: 15, at: 0.9 });
        person(d, { at: [280, G], height: KID, look: 'boy', start: 1.1 });
        card(d, [280, 28], 70, 32, hi('आपका'), { size: 15, at: 1.2 });
      },
      ['card', 'respect', 'girl', 'boy'],
      {
        question: b('You write to your grandfather. How do you begin?', 'दादा जी को कार्ड लिखना है। शुरुआत कैसे करोगे?'),
        options: [hi('पूज्य दादा जी'), hi('अरे दादा'), hi('सुनो दादा')],
        answer: 0,
        why: b('पूज्य shows respect for an elder.', 'पूज्य से बड़ों के लिए आदर दिखता है।'),
      },
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 11,
  topicId: 'class5.hindi.11',
  title: chapterTitle(5, 'hindi', 11),
  sections: [
    { id: 'story', title: b('The story', 'कहानी'), ref: '11' },
    { id: 'language', title: b('Language', 'भाषा की बात'), ref: '11' },
    { id: 'more', title: b('Map, numbers and more', 'मानचित्र, गिनती और भी'), ref: '11' },
  ],
  lessons: [trip, ajanta, paintings, colours, lifelike, carved, ellora, kailashTemple, meanings, joined, unchanged, wonder, describing, map, counting, heritage, thanks],
};
