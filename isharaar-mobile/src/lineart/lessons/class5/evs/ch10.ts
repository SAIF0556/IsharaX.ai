/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 10: Earth — Our Shared Home (पृथ्वी — हम सबका साझा घर).
 * Book: Our Wondrous World, eeev110.pdf / ehev110.pdf. Lesson ids start with `c5-evs-ch10-`.
 * Test: __tests__/lineart/class5/evs/chapter10.test.ts.
 *
 * Book order: the blue planet seen from space, an address that ends in "Earth" (and DIGIPIN), nature without borders,
 * then six travel stories (rosy starlings, yoga, chilli, sugar, marigold, Indian cows in Brazil), the web of life, and
 * Vasudhaiva Kutumbakam. The Seasons' Journal pages at the end are covered by chapter 9's seasons chart.
 */
import type { Draw } from '@/lineart/draw';
import { animal, arc, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cloudShape } from '@/lineart/gen/science/ch8-water';
import {
  arrow,
  ask,
  badge,
  boat,
  cap,
  label,
  mango,
  marigold,
  panel,
  paddy,
  redChilli,
  sugarcane,
  spaceStation,
  speech,
  stamp,
  tick,
} from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Page 172: three Indian cow breeds give over three-fourths of Brazil's milk. */
export const BRAZIL_BREEDS = [cap('Gir', 'गिर'), cap('Kankrej', 'कांकरेज'), cap('Ongole', 'ओंगोल')] as const;

/** Page 166: yoga has been practised in India for more than this many years. */
export const YOGA_YEARS = 3000;

/** Page 166: the year the United Nations named 21 June the International Day of Yoga. */
export const YOGA_DAY_YEAR = 2014;

/** Page 167: chillies reached India this many years ago (from South America, with Portuguese travellers). */
export const CHILLI_YEARS_AGO = [400, 500] as const;

/** Page 163: a DIGIPIN code has this many characters. */
export const DIGIPIN_CHARS = 10;

/** Things that came to India from other lands (stories and margins). */
export const TO_INDIA = [
  { thing: cap('Chilli', 'मिर्च'), from: cap('South America', 'दक्षिण अमेरिका') },
  { thing: cap('Marigold', 'गेंदा'), from: cap('Mexico', 'मैक्सिको') },
  { thing: cap('Paper', 'कागज़'), from: cap('China', 'चीन') },
  { thing: cap('Dates and lemons', 'खजूर और नींबू'), from: cap('Arab lands', 'अरब देश') },
] as const;

/** Things that went from India to the world. */
export const FROM_INDIA = [
  { thing: cap('Yoga', 'योग'), to: cap('Most countries', 'लगभग हर देश') },
  { thing: cap('Sugar', 'चीनी'), to: cap('Many lands', 'कई देश') },
  { thing: cap('Gir, Kankrej, Ongole cows', 'गिर, कांकरेज, ओंगोल गायें'), to: cap('Brazil', 'ब्राज़ील') },
  { thing: cap('Pepper and cardamom', 'काली मिर्च और इलायची'), to: cap('Many lands', 'कई देश') },
] as const;

/** An address from the smallest place to the biggest (Activity 1, without anyone's real details). */
export const ADDRESS_LEVELS = [
  cap('House', 'घर'),
  cap('Street', 'गली'),
  cap('Village or city', 'गाँव या शहर'),
  cap('District', 'ज़िला'),
  cap('State', 'राज्य'),
  cap('Country', 'देश'),
  cap('Planet Earth', 'पृथ्वी ग्रह'),
] as const;

const SECTIONS: Section[] = [
  { id: 'planet', title: cap('The blue planet', 'नीला ग्रह'), ref: '10' },
  { id: 'stories', title: cap('Travel stories', 'यात्रा की कहानियाँ'), ref: '10' },
  { id: 'family', title: cap('One Earth, one family', 'एक पृथ्वी, एक परिवार'), ref: '10' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** The Earth from space: a round planet with rough land shapes on it. */
function planet(d: Draw, c: Pt, r: number, at = d.t): void {
  d.circle(c, r, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.2, at });
  d.poly([[c[0] - r * 0.3, c[1] - r * 0.5], [c[0] + r * 0.2, c[1] - r * 0.6], [c[0] + r * 0.3, c[1] - r * 0.1], [c[0] - r * 0.1, c[1] + r * 0.1], [c[0] - r * 0.4, c[1] - r * 0.2]], { stroke: 1.5, fill: 'tint', fillOpacity: 0.9, at: at + 0.2 });
  d.poly([[c[0] - r * 0.6, c[1] + r * 0.3], [c[0] - r * 0.3, c[1] + r * 0.35], [c[0] - r * 0.35, c[1] + r * 0.7], [c[0] - r * 0.6, c[1] + r * 0.55]], { stroke: 1.5, fill: 'tint', fillOpacity: 0.9, at: at + 0.3 });
}

/** A journey on a map-like panel: two labelled dots joined by a curved dashed path ending in an arrow. */
function journey(d: Draw, a: Pt, b: Pt, from: Bi, to: Bi, at = d.t): void {
  d.circle(a, 5, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at });
  label(d, [a[0], a[1] + 22], from, { size: 12, at });
  const mid: Pt = [(a[0] + b[0]) / 2, Math.min(a[1], b[1]) - 50];
  const pts: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * mid[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * mid[1] + t * t * b[1]] as Pt;
  });
  d.path(pts, { role: 'accent', stroke: 2, dash: true, at: at + 0.3 });
  const p11 = pts[11] ?? a;
  arrow(d, p11, b, { role: 'accent', stroke: 2, at: at + 0.9 });
  d.circle(b, 5, { role: 'ink', fill: 'ink', fillOpacity: 1, stroke: 1, at: at + 1 });
  label(d, [b[0], b[1] + 22], to, { size: 12, at: at + 1 });
}

// ---------------------------------------------------------------------------------------------------
// The blue planet

const bluePlanet: Lesson = {
  id: 'c5-evs-ch10-blue-planet',
  section: 'planet',
  title: cap('Earth seen from space', 'अंतरिक्ष से पृथ्वी'),
  steps: [
    step(
      'one',
      cap('Shubhanshu Shukla, the first Indian on the International Space Station, said Earth looks like one whole: from up there no borders show.', 'अंतरराष्ट्रीय अंतरिक्ष स्टेशन पहुँचने वाले पहले भारतीय शुभांशु शुक्ला ने कहा कि ऊपर से पृथ्वी एक दिखती है: कोई सीमा नहीं दिखती।'),
      d => {
        planet(d, [120, 140], 80);
        glyph(d, spaceStation, { at: [250, 50], size: 50, start: 0.6 });
        [0, 1, 2, 3, 4].forEach(i => d.circle([30 + i * 70, 30 + (i % 2) * 180], 1.5, { fill: 'ink', fillOpacity: 1, stroke: 1, at: 0.2 }));
      },
      ['earth', 'border', 'planet'],
    ),
    step(
      'rakesh',
      cap('Rakesh Sharma was the first Indian to see Earth from space. Asked how India looked, he said “Saare Jahaan Se Achcha”: the best of all.', 'राकेश शर्मा अंतरिक्ष से पृथ्वी देखने वाले पहले भारतीय थे। पूछा गया कि भारत कैसा दिखता है, तो बोले: “सारे जहाँ से अच्छा”।'),
      d => {
        planet(d, [90, 140], 60);
        person(d, { at: [230, 210], look: 'adult', height: 96, start: 0.4 });
        speech(d, [220, 36], 160, cap('Saare Jahaan Se Achcha', 'सारे जहाँ से अच्छा'), [226, 72], { at: 0.9 });
      },
      ['earth', 'first', 'country'],
      ask(
        cap('What can you NOT see on Earth from space?', 'अंतरिक्ष से पृथ्वी पर क्या नहीं दिखता?'),
        cap('Borders between countries', 'देशों के बीच सीमाएँ'),
        [cap('Land and sea', 'भूमि और समुद्र'), cap('The round shape', 'गोल आकार')],
        cap('Borders are lines people draw; nature does not show them.', 'सीमाएँ लोग खींचते हैं; प्रकृति उन्हें नहीं दिखाती।'),
        0,
      ),
    ),
    step(
      'oceans',
      cap('From far away Earth looks small and blue. Cities and villages vanish; only big land shapes and seas show. All the oceans join up.', 'दूर से पृथ्वी छोटी और नीली दिखती है। शहर और गाँव नहीं दिखते; केवल बड़े भू-भाग और समुद्र दिखते हैं। सारे महासागर आपस में जुड़े हैं।'),
      d => {
        planet(d, [160, 120], 90);
        d.path(arc([160, 120], 100, 200, 330, 14), { role: 'primary', stroke: 2, dash: true, at: 0.8 });
        label(d, [160, 226], cap('One connected ocean', 'जुड़े हुए महासागर'), { size: 13, at: 1 });
      },
      ['earth', 'ocean', 'land', 'planet'],
    ),
  ],
};

const address: Lesson = {
  id: 'c5-evs-ch10-address',
  section: 'planet',
  title: cap('An address that ends in Earth', 'पृथ्वी तक पूरा पता'),
  steps: [
    step(
      'levels',
      cap('Every address grows from small to big: house, street, village or city, district, state, country, and finally the planet Earth.', 'हर पता छोटे से बड़े की ओर बढ़ता है: घर, गली, गाँव या शहर, ज़िला, राज्य, देश, और आख़िर में पृथ्वी ग्रह।'),
      d => {
        ADDRESS_LEVELS.forEach((lv, i) => {
          const w = 60 + i * 34;
          const h = 20 + i * 28;
          d.rect([160 - w / 2, 222 - h], [160 + w / 2, 222], { stroke: 1.5, fill: i === 6 ? 'primary' : 'tint', fillOpacity: 0.08 + i * 0.02, at: i * 0.2 });
          label(d, [160, 236 - h], lv, { size: 12, at: i * 0.2 + 0.1 });
        });
      },
      ['address', 'city', 'state', 'country'],
    ),
    step(
      'digipin',
      cap(`DIGIPIN gives every small spot in India its own ${DIGIPIN_CHARS}-character code. It helps postmen, ambulances and deliveries find a place quickly.`, `डिजिपिन भारत के हर छोटे स्थान को ${DIGIPIN_CHARS} अक्षरों का अपना कोड देता है। इससे डाकिया, एंबुलेंस और सामान पहुँचाने वाले जल्दी पहुँचते हैं।`),
      d => {
        thing(d, 'house', { at: [70, 150], size: 50 });
        d.rect([140, 90], [300, 130], { stroke: 2, fill: 'tint', fillOpacity: 0.4, at: 0.4 });
        label(d, [220, 116], 'ABC-DEF-GHIJ', { size: 14, at: 0.6 });
        label(d, [220, 160], cap('10-character code', '10 अक्षरों का कोड'), { size: 12, at: 0.8 });
        arrow(d, [140, 110], [100, 130], { at: 1 });
      },
      ['address', 'city'],
      ask(
        cap('What comes last in a full address?', 'पूरे पते में सबसे आख़िर में क्या आता है?'),
        cap('The planet Earth', 'पृथ्वी ग्रह'),
        [cap('The house number', 'मकान नंबर'), cap('The street', 'गली')],
        cap('We all share the biggest address: Earth.', 'सबसे बड़ा पता हम सबका एक है: पृथ्वी।'),
        0,
      ),
    ),
  ],
};

const noBorders: Lesson = {
  id: 'c5-evs-ch10-no-borders',
  section: 'planet',
  title: cap('Nature has no borders', 'प्रकृति की कोई सीमा नहीं'),
  steps: [
    step(
      'move',
      cap('Air, water, clouds, seeds and animals cross from country to country freely. A border line on a map does not stop them.', 'हवा, पानी, बादल, बीज और जीव एक देश से दूसरे देश में आज़ादी से जाते हैं। नक्शे की सीमा-रेखा उन्हें नहीं रोकती।'),
      d => {
        d.line([160, 30], [160, 220], { role: 'grid', stroke: 2, dash: true });
        cloudShape(d, [110, 60], 60, { move: { at: 0.4, dur: 2, translate: [100, 0] } });
        animal(d, 'bird', { at: [90, 120], scale: 1, start: 0.2, move: { at: 0.6, dur: 2, translate: [140, -10] } });
        d.path([[30, 200], [100, 190], [160, 200], [230, 190], [300, 200]], { role: 'primary', stroke: 3, at: 0.3 });
        thing(d, 'seed', { at: [120, 160], size: 10, start: 0.5, move: { at: 0.8, dur: 2, translate: [90, 0] } });
      },
      ['border', 'water', 'cloud', 'seed'],
    ),
    step(
      'people',
      cap('People are linked too. Our clothes, food and toys may come from far away. Ideas, music, stories and inventions travel and are shared.', 'लोग भी जुड़े हैं। हमारे कपड़े, भोजन और खिलौने दूर से आ सकते हैं। विचार, संगीत, कहानियाँ और आविष्कार यात्रा करते और बँटते हैं।'),
      d => {
        planet(d, [160, 120], 50);
        const items: [Pt, string][] = [[[60, 50], 'ball'], [[260, 50], 'book'], [[60, 190], 'banana'], [[260, 190], 'drum']];
        items.forEach(([c, n], i) => {
          thing(d, n as 'ball', { at: c, size: 26, start: 0.3 + i * 0.2 });
          arrow(d, c, [c[0] + (160 - c[0]) * 0.5, c[1] + (120 - c[1]) * 0.5], { stroke: 1.5, at: 0.4 + i * 0.2 });
        });
      },
      ['share', 'travel', 'food', 'toy'],
      ask(
        cap('What does “nature has no boundaries” mean?', '“प्रकृति की कोई सीमा नहीं” का क्या अर्थ है?'),
        cap('Air, water and animals move freely', 'हवा, पानी, जीव आज़ादी से घूमते हैं'),
        [cap('Nature has no rules', 'प्रकृति के नियम नहीं'), cap('Animals stay in one country', 'जीव एक ही देश में रहते हैं')],
        cap('A cloud or a bird does not stop at a map line.', 'बादल या पक्षी नक्शे की रेखा पर नहीं रुकते।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Travel stories

const starlings: Lesson = {
  id: 'c5-evs-ch10-starlings',
  section: 'stories',
  title: cap('The travelling birds', 'यात्री पक्षी'),
  steps: [
    step(
      'fly',
      cap('Every winter, flocks of pink-and-black rosy starlings fly thousands of kilometres from southern Russia and Mongolia to warm India.', 'हर सर्दी में गुलाबी-काली गुलाबी मैना के झुंड दक्षिणी रूस और मंगोलिया से हज़ारों किलोमीटर उड़कर गरम भारत आते हैं।'),
      d => {
        journey(d, [80, 80], [230, 180], cap('Russia, Mongolia', 'रूस, मंगोलिया'), cap('India', 'भारत'));
        [0, 1, 2].forEach(i => animal(d, 'bird', { at: [140 + i * 22, 60 + i * 8], scale: 0.6, start: 0.5 + i * 0.1 }));
      },
      ['winter', 'travel', 'country'],
    ),
    step(
      'help',
      cap('In India they eat locusts and grasshoppers, the pests that harm crops. So a small visiting bird ends up helping our farmers.', 'भारत में वे टिड्डियाँ और टिड्डे खाती हैं, जो फ़सलों को नुकसान पहुँचाते हैं। इस तरह एक छोटा मेहमान पक्षी हमारे किसानों की मदद करता है।'),
      d => {
        ground(d);
        glyph(d, paddy, { at: [80, 196], size: 50, standing: true });
        glyph(d, paddy, { at: [140, 196], size: 50, standing: true, start: 0.1 });
        animal(d, 'bird', { at: [220, 120], scale: 1.1, start: 0.4 });
        d.line([180, 150], [196, 140], { role: 'primary', stroke: 3, at: 0.6 });
        person(d, { at: [280, 196], look: 'adult', height: 96, facing: 'left', start: 0.8 });
        tick(d, [280, 60], { at: 1.1 });
        label(d, [190, 176], cap('Locust', 'टिड्डी'), { size: 12, at: 0.7 });
      },
      ['farmer', 'insect', 'crop'],
      ask(
        cap('How do rosy starlings help farmers?', 'गुलाबी मैना किसानों की मदद कैसे करती है?'),
        cap('They eat crop pests', 'फ़सल के कीड़े खाती है'),
        [cap('They plant seeds', 'बीज बोती है'), cap('They bring rain', 'बारिश लाती है')],
        cap('Fewer locusts and grasshoppers means healthier crops.', 'कम टिड्डियाँ यानी स्वस्थ फ़सल।'),
        0,
      ),
    ),
  ],
};

const yoga: Lesson = {
  id: 'c5-evs-ch10-yoga',
  section: 'stories',
  title: cap('Yoga, India’s gift', 'योग, भारत का उपहार'),
  steps: [
    step(
      'old',
      cap(`People in India have done yoga for over ${YOGA_YEARS} years to keep body and mind healthy and calm. Travellers and teachers carried it abroad.`, `भारत में लोग ${YOGA_YEARS} से अधिक वर्षों से तन-मन को स्वस्थ और शांत रखने के लिए योग करते आए हैं। यात्री और शिक्षक इसे विदेश ले गए।`),
      d => {
        ground(d);
        person(d, { at: [100, 196], look: 'woman', height: 110, pose: 'armsUp' });
        person(d, { at: [210, 196], look: 'boy', height: 80, pose: 'bend', start: 0.4 });
        label(d, [160, 40], cap(`${YOGA_YEARS}+ years`, `${YOGA_YEARS}+ वर्ष`), { size: 14, at: 0.8 });
      },
      ['yoga', 'health'],
    ),
    step(
      'day',
      cap(`In ${YOGA_DAY_YEAR} the United Nations named 21 June the International Day of Yoga. Now millions around the world do yoga together on that day.`, `${YOGA_DAY_YEAR} में संयुक्त राष्ट्र ने 21 जून को अंतरराष्ट्रीय योग दिवस घोषित किया। अब उस दिन दुनिया भर में लाखों लोग साथ योग करते हैं।`),
      d => {
        d.circle([160, 120], 55, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.15 });
        [0, 1, 2, 3, 4, 5].forEach(i => {
          const a = (i * 60 - 90) * (Math.PI / 180);
          person(d, { at: [160 + 95 * Math.cos(a), 128 + 90 * Math.sin(a)], look: i % 2 === 0 ? 'girl' : 'boy', height: 36, pose: 'armsUp', start: 0.3 + i * 0.1 });
        });
        label(d, [160, 126], cap('21 June', '21 जून'), { size: 15, at: 1 });
      },
      ['yoga', 'country', 'share'],
      ask(
        cap('When is International Day of Yoga?', 'अंतरराष्ट्रीय योग दिवस कब है?'),
        cap('21 June', '21 जून'),
        [cap('15 August', '15 अगस्त'), cap('26 January', '26 जनवरी')],
        cap(`The United Nations chose this day in ${YOGA_DAY_YEAR}.`, `संयुक्त राष्ट्र ने ${YOGA_DAY_YEAR} में यह दिन चुना।`),
        0,
      ),
    ),
  ],
};

const chilli: Lesson = {
  id: 'c5-evs-ch10-chilli',
  section: 'stories',
  title: cap('How chilli came to India', 'मिर्च भारत कैसे आई'),
  steps: [
    step(
      'journey',
      cap(`Chilli plants once grew only in South America. About ${CHILLI_YEARS_AGO[0]} to ${CHILLI_YEARS_AGO[1]} years ago, travellers from Portugal brought them to India by ship.`, `मिर्च के पौधे पहले केवल दक्षिण अमेरिका में थे। लगभग ${CHILLI_YEARS_AGO[0]} से ${CHILLI_YEARS_AGO[1]} वर्ष पहले पुर्तगाली यात्री उन्हें जहाज़ से भारत लाए।`),
      d => {
        journey(d, [60, 170], [250, 130], cap('South America', 'दक्षिण अमेरिका'), cap('India', 'भारत'));
        glyph(d, boat, { at: [155, 70], size: 34, start: 0.6 });
        glyph(d, redChilli, { at: [60, 120], size: 24, start: 0.2 });
      },
      ['chilli', 'ship', 'travel'],
    ),
    step(
      'kitchen',
      cap('Before chilli, Indian cooks used black pepper for heat. Now our food seems unthinkable without chilli. Potatoes and tomatoes travelled too.', 'मिर्च आने से पहले भारतीय रसोइए तीखेपन के लिए काली मिर्च डालते थे। अब मिर्च के बिना भोजन सोचना मुश्किल है। आलू और टमाटर भी ऐसे ही आए।'),
      d => {
        panel(d, [16, 30], [156, 190]);
        [0, 1, 2, 3, 4].forEach(i => d.circle([60 + (i % 3) * 20, 100 + Math.floor(i / 3) * 20], 6, { fill: 'ink', fillOpacity: 0.8, stroke: 1, at: i * 0.1 }));
        label(d, [86, 214], cap('Before: pepper', 'पहले: काली मिर्च'), { size: 12, at: 0.5 });
        panel(d, [164, 30], [304, 190], { at: 0.7 });
        glyph(d, redChilli, { at: [234, 110], size: 40, start: 0.8 });
        label(d, [234, 214], cap('Now: chilli', 'अब: मिर्च'), { size: 12, at: 1 });
      },
      ['chilli', 'pepper', 'food'],
      ask(
        cap('What did Indian cooks use before chilli came?', 'मिर्च आने से पहले भारतीय रसोइए क्या डालते थे?'),
        cap('Black pepper', 'काली मिर्च'),
        [cap('Sugar', 'चीनी'), cap('Marigold', 'गेंदा')],
        cap('Pepper grows in India; chilli came from South America.', 'काली मिर्च भारत में उगती है; मिर्च दक्षिण अमेरिका से आई।'),
        0,
      ),
    ),
  ],
};

const sugar: Lesson = {
  id: 'c5-evs-ch10-sugar',
  section: 'stories',
  title: cap('The sweet story of sugar', 'चीनी की मीठी कहानी'),
  steps: [
    step(
      'jaggery',
      cap('Long ago the world sweetened food with honey. India first learnt to boil sugarcane juice into jaggery, and later turned jaggery into sugar.', 'बहुत पहले दुनिया शहद से भोजन मीठा करती थी। भारत में लोगों ने पहले गन्ने के रस से गुड़ बनाना सीखा, फिर उससे चीनी बनाई।'),
      d => {
        badge(d, [30, 40], 1);
        glyph(d, sugarcane, { at: [70, 190], size: 50, standing: true });
        arrow(d, [110, 140], [140, 140], { at: 0.4 });
        badge(d, [150, 40], 2, { at: 0.5 });
        d.rect([150, 120], [190, 160], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.5, at: 0.6 });
        label(d, [170, 180], cap('Jaggery', 'गुड़'), { size: 12, at: 0.7 });
        arrow(d, [200, 140], [230, 140], { at: 0.9 });
        badge(d, [260, 40], 3, { at: 1 });
        [0, 1, 2, 3, 4, 5].forEach(i => d.rect([244 + (i % 3) * 12, 128 + Math.floor(i / 3) * 12], [252 + (i % 3) * 12, 136 + Math.floor(i / 3) * 12], { stroke: 1.5, fill: 'tint', fillOpacity: 0.9, at: 1.1 }));
        label(d, [262, 180], cap('Sugar', 'चीनी'), { size: 12, at: 1.2 });
      },
      ['sugar', 'honey', 'sweet'],
    ),
    step(
      'spread',
      cap('This know-how spread across the world through trade and travel. Rice, mangoes and bananas from India also found new homes far away.', 'यह कला व्यापार और यात्रा से दुनिया भर में फैली। भारत के चावल, आम और केले भी दूर देशों में पहुँचे।'),
      d => {
        planet(d, [160, 120], 50);
        const spots: Pt[] = [[60, 60], [260, 60], [160, 214]];
        spots.forEach((c, i) => arrow(d, [160 + (c[0] - 160) * 0.35, 120 + (c[1] - 120) * 0.35], [c[0] + (160 - c[0]) * 0.25, c[1] + (120 - c[1]) * 0.25], { stroke: 1.5, at: 0.3 + i * 0.2 }));
        thing(d, 'bowl', { at: spots[0] ?? [0, 0], size: 22, start: 0.4 });
        glyph(d, mango, { at: spots[1] ?? [0, 0], size: 22, start: 0.6 });
        thing(d, 'banana', { at: spots[2] ?? [0, 0], size: 22, start: 0.8 });
        label(d, [60, 96], cap('Rice', 'चावल'), { size: 12, at: 0.5 });
        label(d, [260, 96], cap('Mango', 'आम'), { size: 12, at: 0.7 });
        label(d, [230, 218], cap('Banana', 'केला'), { size: 12, at: 0.9 });
      },
      ['rice', 'mango', 'banana', 'trade'],
      ask(
        cap('Where was jaggery first made from sugarcane?', 'गन्ने से गुड़ सबसे पहले कहाँ बना?'),
        cap('In India', 'भारत में'),
        [cap('In Mexico', 'मैक्सिको में'), cap('In Brazil', 'ब्राज़ील में')],
        cap('Sugar-making then travelled from India to other lands.', 'फिर चीनी बनाने की कला भारत से दूसरे देशों में गई।'),
        0,
      ),
    ),
  ],
};

const marigoldLesson: Lesson = {
  id: 'c5-evs-ch10-marigold',
  section: 'stories',
  title: cap('The marigold from Mexico', 'मैक्सिको का गेंदा'),
  steps: [
    step(
      'mexico',
      cap('The marigold first grew in Mexico, where it is a special festival flower. It travelled the world and found a new home in India.', 'गेंदा सबसे पहले मैक्सिको में उगा, जहाँ यह त्योहारों का ख़ास फूल है। यह दुनिया घूमकर भारत में नया घर पा गया।'),
      d => {
        journey(d, [50, 160], [260, 140], cap('Mexico', 'मैक्सिको'), cap('India', 'भारत'));
        glyph(d, marigold, { at: [150, 70], size: 40, start: 0.5 });
      },
      ['flower', 'festival', 'travel'],
    ),
    step(
      'india',
      cap('Today marigolds fill Indian temples, homes, weddings and Diwali. Their warm orange and yellow suit our celebrations.', 'आज गेंदे भारत के मंदिरों, घरों, शादियों और दिवाली में दिखते हैं। इनके गरम नारंगी-पीले रंग हमारे उत्सवों को भाते हैं।'),
      d => {
        d.path(Array.from({ length: 9 }, (_, i) => [40 + i * 30, 60 + 30 * Math.sin((i / 8) * Math.PI)] as Pt), { role: 'primary', stroke: 1.5 });
        [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach(i => glyph(d, marigold, { at: [40 + i * 30, 54 + 30 * Math.sin((i / 8) * Math.PI)], size: 12, start: 0.2 + i * 0.08 }));
        thing(d, 'diya', { at: [160, 190], size: 30, start: 1 });
      },
      ['flower', 'temple', 'wedding', 'festival'],
      ask(
        cap('Where did the marigold first grow?', 'गेंदा सबसे पहले कहाँ उगा?'),
        cap('Mexico', 'मैक्सिको'),
        [cap('China', 'चीन'), cap('Brazil', 'ब्राज़ील')],
        cap('Both Mexico and India use it in festivals.', 'मैक्सिको और भारत दोनों में यह त्योहारों में लगता है।'),
        0,
      ),
    ),
  ],
};

const cows: Lesson = {
  id: 'c5-evs-ch10-cows',
  section: 'stories',
  title: cap('The cows that went to Brazil', 'ब्राज़ील गईं गायें'),
  steps: [
    step(
      'ship',
      cap('Portuguese traders once shipped a few Indian cows across the ocean to Brazil. Sturdy and rich in milk, they handled its climate easily.', 'पुर्तगाली व्यापारी कुछ भारतीय गायें जहाज़ से ब्राज़ील ले गए। मज़बूत और ख़ूब दूध देने वाली ये गायें वहाँ के मौसम में आराम से रह गईं।'),
      d => {
        journey(d, [260, 150], [60, 170], cap('India', 'भारत'), cap('Brazil', 'ब्राज़ील'));
        animal(d, 'cow', { at: [160, 90], scale: 0.9, start: 0.5 });
      },
      ['cow', 'milk', 'ship', 'trade'],
    ),
    step(
      'milk',
      cap('The herds grew and grew. Today Gir, Kankrej and Ongole cows give more than 3/4 of all milk in Brazil, and appear on its stamps and coins.', 'झुंड बढ़ते गए। आज ब्राज़ील का 3/4 से अधिक दूध गिर, कांकरेज और ओंगोल गायें देती हैं; ये वहाँ के टिकटों और सिक्कों पर भी हैं।'),
      d => {
        BRAZIL_BREEDS.forEach((b, i) => {
          stamp(d, 20 + i * 100, 40, 80, 100, { at: i * 0.3 });
          animal(d, 'cow', { at: [60 + i * 100, 116], scale: 0.5, start: i * 0.3 + 0.1 });
          label(d, [60 + i * 100, 166], b, { size: 13, at: i * 0.3 + 0.2 });
        });
        label(d, [160, 210], cap('3/4 of Brazil’s milk', 'ब्राज़ील का 3/4 दूध'), { size: 13, at: 1.2 });
      },
      ['cow', 'milk', 'coin'],
      ask(
        cap('Which of these is an Indian cow breed in Brazil?', 'इनमें से ब्राज़ील में कौन-सी भारतीय गाय की नस्ल है?'),
        cap('Gir', 'गिर'),
        [cap('Marigold', 'गेंदा'), cap('Rosy starling', 'गुलाबी मैना')],
        cap('Gir, Kankrej and Ongole give most of Brazil’s milk.', 'गिर, कांकरेज और ओंगोल ब्राज़ील का अधिकतर दूध देती हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// One Earth, one family

const twoWays: Lesson = {
  id: 'c5-evs-ch10-two-ways',
  section: 'family',
  title: cap('Into India and out of India', 'भारत में आया, भारत से गया'),
  steps: [
    step(
      'in',
      cap('Into India came chilli from South America, marigold from Mexico, paper from China, and dates and lemons with Arab traders.', 'भारत में आईं: दक्षिण अमेरिका से मिर्च, मैक्सिको से गेंदा, चीन से कागज़, और अरब व्यापारियों के साथ खजूर और नींबू।'),
      d => {
        label(d, [160, 30], cap('From there, into India', 'वहाँ से भारत में'), { size: 13 });
        TO_INDIA.forEach((t, i) => {
          const y = 70 + i * 44;
          label(d, [80, y + 5], t.from, { size: 12, at: i * 0.3 });
          arrow(d, [145, y], [180, y], { at: i * 0.3 + 0.1 });
          label(d, [245, y + 5], t.thing, { size: 13, at: i * 0.3 + 0.2 });
        });
      },
      ['chilli', 'flower', 'paper', 'trade'],
    ),
    step(
      'out',
      cap('Out of India went yoga, sugar, strong cows to Brazil, and spices like pepper and cardamom that traders called “black gold”.', 'भारत से गए: योग, चीनी, ब्राज़ील तक मज़बूत गायें, और काली मिर्च व इलायची जैसे मसाले, जिन्हें व्यापारी “काला सोना” कहते थे।'),
      d => {
        label(d, [160, 30], cap('From India, out to the world', 'भारत से दुनिया में'), { size: 13 });
        FROM_INDIA.forEach((t, i) => {
          const y = 70 + i * 44;
          label(d, [86, y + 5], t.thing, { size: 12, at: i * 0.3 });
          arrow(d, [166, y], [196, y], { at: i * 0.3 + 0.1 });
          label(d, [254, y + 5], t.to, { size: 12, at: i * 0.3 + 0.2 });
        });
      },
      ['yoga', 'sugar', 'cow', 'pepper'],
      ask(
        cap('Which one travelled FROM India to the world?', 'इनमें से कौन भारत से दुनिया में गया?'),
        cap('Yoga', 'योग'),
        [cap('Chilli', 'मिर्च'), cap('Marigold', 'गेंदा')],
        cap('Chilli and marigold came into India; yoga went out.', 'मिर्च और गेंदा भारत में आए; योग बाहर गया।'),
        0,
      ),
    ),
  ],
};

const web: Lesson = {
  id: 'c5-evs-ch10-web',
  section: 'family',
  title: cap('The web of life', 'जीवन का जाल'),
  steps: [
    step(
      'connected',
      cap('A bird crossing continents, a seed in a new land, yoga everywhere: these stories show people, animals, plants and ideas are all connected.', 'महाद्वीप पार करता पक्षी, नई धरती में बीज, हर कोने में योग: ये कहानियाँ दिखाती हैं कि लोग, जीव, पौधे और विचार सब जुड़े हैं।'),
      d => {
        const nodes: Pt[] = [[160, 40], [270, 100], [240, 200], [80, 200], [50, 100]];
        nodes.forEach((a, i) => nodes.forEach((b, j) => { if (j > i) d.line(a, b, { role: 'grid', stroke: 1.2, at: 0.8 }); }));
        animal(d, 'bird', { at: nodes[0] ?? [0, 0], scale: 0.8 });
        thing(d, 'seed', { at: nodes[1] ?? [0, 0], size: 12, start: 0.1 });
        person(d, { at: [240, 220], look: 'girl', height: 40, pose: 'armsUp', start: 0.2 });
        animal(d, 'cow', { at: [80, 214], scale: 0.5, start: 0.3 });
        glyph(d, marigold, { at: nodes[4] ?? [0, 0], size: 18, start: 0.4 });
      },
      ['share', 'travel', 'earth'],
    ),
    step(
      'living',
      cap('Think of Earth as a living web, not just rock and sea. Along its threads we travel, mix, pick up ideas from one another and grow.', 'पृथ्वी केवल भूमि और पानी नहीं है। यह एक जीवित जाल है जहाँ हम यात्रा करते, घुलते-मिलते, एक-दूसरे से सीखते और साथ बढ़ते हैं।'),
      d => {
        planet(d, [160, 120], 70);
        d.path(arc([160, 120], 95, 0, 340, 24), { role: 'accent', stroke: 2, dash: true, at: 0.6 });
        arrow(d, [249, 88], [255, 104], { role: 'accent', stroke: 2, at: 1 });
      },
      ['earth', 'share', 'travel'],
      ask(
        cap('What is the big idea behind all six stories?', 'सभी छह कहानियों का बड़ा विचार क्या है?'),
        cap('We are all connected', 'हम सब जुड़े हैं'),
        [cap('Every country is alone', 'हर देश अकेला है'), cap('Only birds travel', 'केवल पक्षी यात्रा करते हैं')],
        cap('Birds, plants, food and ideas cross the world and link us.', 'पक्षी, पौधे, भोजन और विचार दुनिया पार कर हमें जोड़ते हैं।'),
        0,
      ),
    ),
  ],
};

const family: Lesson = {
  id: 'c5-evs-ch10-family',
  section: 'family',
  title: cap('Vasudhaiva Kutumbakam', 'वसुधैव कुटुम्बकम्'),
  steps: [
    step(
      'meaning',
      cap('An old Indian saying, Vasudhaiva Kutumbakam, means the world is one family. People, animals, trees, rivers, air and sky all belong to it.', 'भारत की पुरानी कहावत वसुधैव कुटुम्बकम् का अर्थ है कि दुनिया एक परिवार है। लोग, जीव, पेड़, नदियाँ, हवा और आसमान, सब इसके सदस्य हैं।'),
      d => {
        planet(d, [160, 110], 50);
        person(d, { at: [60, 210], look: 'adult', height: 70, start: 0.2 });
        person(d, { at: [110, 210], look: 'girl', height: 50, start: 0.3 });
        animal(d, 'cow', { at: [190, 206], scale: 0.6, start: 0.4 });
        thing(d, 'tree', { at: [270, 190], size: 40, start: 0.5 });
        label(d, [160, 40], cap('One family', 'एक परिवार'), { size: 15, at: 0.8 });
      },
      ['family', 'earth', 'share'],
    ),
    step(
      'care',
      cap('Earth is the only planet we know with life. Caring for it means caring for each other, for others and for the future.', 'पृथ्वी अकेला ऐसा ग्रह है जिस पर हम जीवन जानते हैं। इसकी देखभाल करना एक-दूसरे की, दूसरों की और भविष्य की देखभाल करना है।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], look: 'girl', height: 90, pose: 'bend' });
        thing(d, 'plant', { at: [120, 186], size: 24, start: 0.3 });
        thing(d, 'bucket', { at: [150, 188], size: 20, start: 0.4 });
        planet(d, [240, 100], 50, 0.6);
        tick(d, [240, 30], { at: 1 });
      },
      ['earth', 'protect', 'family'],
      ask(
        cap('What does Vasudhaiva Kutumbakam mean?', 'वसुधैव कुटुम्बकम् का क्या अर्थ है?'),
        cap('The world is one family', 'दुनिया एक परिवार है'),
        [cap('Each country for itself', 'हर देश अपने लिए'), cap('Only people matter', 'केवल लोग मायने रखते हैं')],
        cap('Everyone and everything on Earth shares one home.', 'पृथ्वी पर सब एक ही घर साझा करते हैं।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 10,
  topicId: 'class5.world.10',
  title: chapterTitle(5, 'evs', 10),
  sections: SECTIONS,
  lessons: [bluePlanet, address, noBorders, starlings, yoga, chilli, sugar, marigoldLesson, cows, twoWays, web, family],
};
