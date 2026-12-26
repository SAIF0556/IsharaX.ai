/**
 * Picture lessons for Class 5 EVS (The World Around Us), chapter 6: Some Unique Places (कुछ अनूठे स्थान).
 * Book: Our Wondrous World, eeev106.pdf / ehev106.pdf. Lesson ids start with `c5-evs-ch6-`.
 * Test: __tests__/lineart/class5/evs/chapter6.test.ts.
 *
 * Shanti's journey, in book order: the route, islands and Indira Point, buttress roots (paper-tube test), birds found
 * only on the islands, the ferry and coral reefs, sea animals, North Sentinel Island, the Sundarbans mangroves, tiger
 * masks, the Northeast, the hargila stork and the ghost pepper, living root bridges, the Western Ghats hotspot, the
 * mango survey, Silent Valley and protected areas, and Kanyakumari.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { SUBCONTINENT, place } from '@/lineart/gen/social/ch4-history-kit';
import { dam } from '@/lineart/gen/science/ch2-living';
import {
  adjutant,
  arrow,
  ask,
  badge,
  boat,
  buttressTree,
  cap,
  coral,
  cross,
  dolphin,
  faceMask,
  hornbill,
  jellyfish,
  label,
  lifeJacket,
  macaque,
  mango,
  mangrove,
  nest,
  octopus,
  panel,
  redChilli,
  seahorse,
  speech,
  starfish,
  stiltHouse,
  tick,
  tiger,
  turtle,
  waterBody,
  waterLines,
} from '@/lineart/gen/class5/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Shanti's route, in order. */
export const ROUTE = [
  cap('Andaman and Nicobar Islands', 'अंडमान और निकोबार द्वीप समूह'),
  cap('Sundarbans', 'सुंदरवन'),
  cap('Northeast India', 'पूर्वोत्तर भारत'),
  cap('Western Ghats', 'पश्चिमी घाट'),
  cap('Kanyakumari', 'कन्याकुमारी'),
] as const;

/** Let us reflect 4: sea animals and what is special about each. */
export const SEA_ANIMALS = [
  { name: cap('Starfish', 'तारा मछली'), fact: cap('Can regrow lost arms', 'टूटी भुजा फिर उगा लेती है') },
  { name: cap('Seahorse', 'समुद्री घोड़ा'), fact: cap('Swims upright', 'सीधी खड़ी तैरती है') },
  { name: cap('Octopus', 'ऑक्टोपस'), fact: cap('Eight arms, changes colour', 'आठ भुजाएँ, रंग बदलता है') },
  { name: cap('Sea turtle', 'समुद्री कछुआ'), fact: cap('Lays eggs where it hatched', 'जन्म वाले तट पर अंडे देता है') },
  { name: cap('Jellyfish', 'जेलीफ़िश'), fact: cap('Stings with tentacles', 'स्पर्शकों से डंक मारती है') },
  { name: cap('Dolphin', 'डॉल्फ़िन'), fact: cap('Breathes air, lives in groups', 'हवा में साँस, समूह में रहती है') },
] as const;

/** Page 101: the Seven Sisters (names are ours; the book asks children to name them) plus Sikkim. */
export const SEVEN_SISTERS = [
  cap('Arunachal Pradesh', 'अरुणाचल प्रदेश'),
  cap('Assam', 'असम'),
  cap('Manipur', 'मणिपुर'),
  cap('Meghalaya', 'मेघालय'),
  cap('Mizoram', 'मिज़ोरम'),
  cap('Nagaland', 'नागालैंड'),
  cap('Tripura', 'त्रिपुरा'),
] as const;

/** Page 107: kinds of mango recorded in the Western Ghats survey (more than this). */
export const MANGO_TYPES = 200;
/** Page 108: protected areas in the Western Ghats (more than this). */
export const PROTECTED_AREAS = 50;

const SECTIONS: Section[] = [
  { id: 'islands', title: cap('Islands of India', 'भारत के द्वीप'), ref: '6' },
  { id: 'sundarbans', title: cap('Sundarbans: home of the mangroves', 'सुंदरवन: मैंग्रोव का घर'), ref: '6' },
  { id: 'northeast', title: cap('Northeast India', 'पूर्वोत्तर भारत'), ref: '6' },
  { id: 'ghats', title: cap('Western Ghats', 'पश्चिमी घाट'), ref: '6' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

const SPOTS: Pt[] = [[232, 184], [214, 114], [252, 84], [126, 150], [152, 194]];

/** The India outline with Shanti's stops; `upTo` stops are shown and joined in order. */
function routeMap(d: Draw, upTo: number, at = d.t): void {
  d.poly(SUBCONTINENT, { stroke: 2.5, fill: 'tint', fillOpacity: 0.2, at, dur: 0.8 });
  for (let i = 0; i < upTo; i++) {
    const p = SPOTS[i] ?? [0, 0];
    const prev = SPOTS[i - 1];
    if (prev) arrow(d, prev, p, { role: 'accent', stroke: 2, at: at + 0.5 + i * 0.4 });
    badge(d, p, i + 1, { at: at + 0.6 + i * 0.4 });
  }
}

/** A small island seen from the side: a hump of land with a tree, sitting in the sea. */
function island(d: Draw, x: number, w: number, at = d.t): void {
  d.path([[x - w / 2, 170], [x - w / 4, 150], [x + w / 4, 148], [x + w / 2, 170]], { stroke: 2.5, at });
  thing(d, 'tree', { at: [x, 152], size: w * 0.3, start: at + 0.2 });
}

// ---------------------------------------------------------------------------------------------------
// Islands

const journey: Lesson = {
  id: 'c5-evs-ch6-journey',
  section: 'islands',
  title: cap('Shanti’s big journey', 'शांति की बड़ी यात्रा'),
  steps: [
    step(
      'route',
      cap('Shanti and her parents plan a long trip: the islands, the Sundarbans, the Northeast, the Western Ghats and finally Kanyakumari.', 'शांति और उसके माता-पिता लंबी यात्रा बनाते हैं: द्वीप, सुंदरवन, पूर्वोत्तर, पश्चिमी घाट और अंत में कन्याकुमारी।'),
      d => {
        routeMap(d, 5);
      },
      ['map', 'island', 'forest'],
    ),
    step(
      'island',
      cap('The southernmost tip of India is Indira Point, in the Andaman and Nicobar Islands. An island is land with water all around it.', 'भारत का सबसे दक्षिणी छोर इंदिरा पॉइंट है, जो अंडमान और निकोबार द्वीप समूह में है। द्वीप चारों ओर पानी से घिरी भूमि है।'),
      d => {
        waterBody(d, 16, 304, 168, 230);
        island(d, 90, 90);
        island(d, 220, 120, 0.4);
        label(d, [160, 40], cap('Water on all sides', 'चारों ओर पानी'), { at: 1 });
        arrow(d, [150, 50], [150, 180], { at: 1 });
      },
      ['island', 'sea'],
      ask(
        cap('What is an island?', 'द्वीप क्या है?'),
        cap('Land with water all around', 'चारों ओर पानी से घिरी भूमि'),
        [cap('A very tall hill', 'बहुत ऊँची पहाड़ी'), cap('A river’s start', 'नदी का उद्गम')],
        cap('More than a thousand islands in nearby seas belong to India.', 'भारत के आस-पास के समुद्रों में एक हज़ार से अधिक द्वीप हैं।'),
        0,
      ),
    ),
  ],
};

const roots: Lesson = {
  id: 'c5-evs-ch6-roots',
  section: 'islands',
  title: cap('Roots that hold a tree up', 'पेड़ को थामने वाली जड़ें'),
  steps: [
    step(
      'buttress',
      cap('In the island forests, some tall trees grow huge roots that spread out wide at the bottom. They hold the tree upright.', 'द्वीप के जंगलों में कुछ ऊँचे पेड़ों की बड़ी जड़ें नीचे चारों ओर फैल जाती हैं। ये पेड़ को सीधा खड़ा रखती हैं।'),
      d => {
        ground(d);
        glyph(d, buttressTree, { at: [160, 196], size: 90, standing: true });
        person(d, { at: [260, 196], look: 'girl', height: 70, facing: 'left', pose: 'point', start: 0.6 });
        label(d, [90, 224], cap('Wide roots', 'फैली जड़ें'), { at: 1 });
      },
      ['tree', 'island', 'forest'],
    ),
    step(
      'tube',
      cap('Try it: 1. roll paper into a thin tube; it falls over. 2. stick three or four paper triangles round its base; now it stands.', 'करके देखो: 1. कागज़ की पतली नली बनाओ; वह गिर जाती है। 2. उसके नीचे कागज़ के तीन-चार त्रिभुज चिपकाओ; अब वह खड़ी रहती है।'),
      d => {
        ground(d);
        badge(d, [40, 40], 1);
        d.rect([60, 186], [140, 196], { stroke: 2.5, at: 0.2 });
        cross(d, [100, 150], { at: 0.5 });
        badge(d, [180, 40], 2, { at: 0.8 });
        d.rect([224, 80], [236, 196], { stroke: 2.5, at: 0.9 });
        d.poly([[224, 196], [204, 196], [224, 160]], { role: 'accent', stroke: 2, at: 1.1 });
        d.poly([[236, 196], [256, 196], [236, 160]], { role: 'accent', stroke: 2, at: 1.2 });
        tick(d, [230, 60], { at: 1.4 });
      },
      ['paper', 'tree'],
      ask(
        cap('Why does the tube stand once triangles are added?', 'त्रिभुज लगाने पर नली क्यों खड़ी रहती है?'),
        cap('A wider base supports it', 'चौड़ा आधार उसे थामता है'),
        [cap('It gets lighter', 'वह हल्की हो जाती है'), cap('The glue is heavy', 'गोंद भारी है')],
        cap('Spreading roots work the same way for a tall tree.', 'ऊँचे पेड़ के लिए फैली जड़ें यही काम करती हैं।'),
        1,
      ),
    ),
  ],
};

const islandBirds: Lesson = {
  id: 'c5-evs-ch6-island-birds',
  section: 'islands',
  title: cap('Found only on these islands', 'केवल इन द्वीपों पर'),
  steps: [
    step(
      'birds',
      cap('The Andaman hornbill and the Andaman wood pigeon live only on these islands. So these forests are special and need our protection.', 'अंडमान धनेश और अंडमान वन कबूतर केवल इन द्वीपों पर रहते हैं। इसलिए ये जंगल ख़ास हैं और इन्हें बचाना ज़रूरी है।'),
      d => {
        glyph(d, hornbill, { at: [90, 110], size: 50 });
        label(d, [90, 190], cap('Andaman hornbill', 'अंडमान धनेश'), { size: 13, at: 0.4 });
        animal(d, 'bird', { at: [230, 110], scale: 1.8, start: 0.6 });
        label(d, [230, 190], cap('Andaman wood pigeon', 'अंडमान वन कबूतर'), { size: 13, at: 1 });
      },
      ['island', 'protect', 'forest'],
    ),
    step(
      'why',
      cap('Why only here? The sea cuts the islands off, so animals cannot easily come or go. Over a very long time, island kinds became different.', 'केवल यहीं क्यों? समुद्र द्वीपों को अलग रखता है, इसलिए जीव आसानी से आ-जा नहीं पाते। बहुत लंबे समय में द्वीप के जीव अलग बन गए।'),
      d => {
        waterBody(d, 16, 304, 150, 230);
        island(d, 230, 110);
        thing(d, 'mountain', { at: [60, 120], size: 40 });
        label(d, [60, 200], cap('Mainland', 'मुख्य भूमि'), { size: 13, at: 0.3 });
        glyph(d, hornbill, { at: [230, 100], size: 24, start: 0.6 });
        arrow(d, [90, 120], [170, 120], { at: 1 });
        cross(d, [130, 104], { at: 1.2 });
      },
      ['island', 'sea'],
      ask(
        cap('Why are some birds found only on these islands?', 'कुछ पक्षी केवल इन्हीं द्वीपों पर क्यों मिलते हैं?'),
        cap('The sea keeps them apart', 'समुद्र उन्हें अलग रखता है'),
        [cap('They dislike trees', 'उन्हें पेड़ पसंद नहीं'), cap('They cannot fly', 'वे उड़ नहीं सकते')],
        cap('Cut off by the sea, island life changed in its own way.', 'समुद्र से अलग रहकर द्वीप का जीवन अपने ढंग से बदला।'),
        2,
      ),
    ),
  ],
};

const sea: Lesson = {
  id: 'c5-evs-ch6-sea',
  section: 'islands',
  title: cap('Safe on the sea, life under it', 'समुद्र पर सुरक्षा, उसके नीचे जीवन'),
  steps: [
    step(
      'jacket',
      cap('Before boarding the ferry, everyone puts on a life jacket, even good swimmers. It keeps you floating if you fall in.', 'नाव पर चढ़ने से पहले सब जीवन रक्षक जैकेट पहनते हैं, अच्छे तैराक भी। पानी में गिरने पर यह तुम्हें तैराए रखती है।'),
      d => {
        glyph(d, lifeJacket, { at: [90, 100], size: 50 });
        label(d, [90, 180], cap('Life jacket', 'जीवन रक्षक जैकेट'), { size: 13, at: 0.3 });
        waterBody(d, 160, 304, 160, 230, { at: 0.6 });
        glyph(d, boat, { at: [232, 150], size: 50, start: 0.8 });
        tick(d, [90, 30], { at: 1.2 });
      },
      ['jacket', 'boat', 'swim', 'safe'],
    ),
    step(
      'coral',
      cap('Corals are tiny sea animals. Together they build colourful reefs that give shelter to many fish and other sea creatures.', 'प्रवाल छोटे समुद्री जीव हैं। मिलकर वे रंग-बिरंगी चट्टानें बनाते हैं, जो कई मछलियों और समुद्री जीवों को आश्रय देती हैं।'),
      d => {
        waterBody(d, 16, 304, 30, 230);
        ([[70, 200], [130, 196], [200, 200], [260, 196]] as Pt[]).forEach((c, i) => glyph(d, coral, { at: c, size: 34, standing: true, start: i * 0.2 }));
        ([[100, 110], [180, 90], [240, 130]] as Pt[]).forEach((c, i) => animal(d, 'fish', { at: c, scale: 1, start: 0.9 + i * 0.2 }));
        label(d, [160, 60], cap('Coral reef', 'प्रवाल भित्ति'), { at: 1.4 });
      },
      ['sea', 'fish'],
      ask(
        cap('How does a coral reef help fish?', 'प्रवाल भित्ति मछलियों की कैसे मदद करती है?'),
        cap('It gives them shelter', 'उन्हें आश्रय देती है'),
        [cap('It catches them', 'उन्हें पकड़ती है'), cap('It makes the sea salty', 'समुद्र को खारा करती है')],
        cap('Sea life matters for the whole Earth, just like forest life.', 'जंगल की तरह समुद्री जीवन भी पूरी पृथ्वी के लिए ज़रूरी है।'),
        0,
      ),
    ),
    step(
      'animals',
      cap('Sea animals have special features: a starfish regrows lost arms, a seahorse swims upright, an octopus changes colour, a jellyfish stings.', 'समुद्री जीवों की ख़ास बातें: तारा मछली टूटी भुजा उगाती है, समुद्री घोड़ा सीधा तैरता है, ऑक्टोपस रंग बदलता है, जेलीफ़िश डंक मारती है।'),
      d => {
        waterBody(d, 16, 304, 30, 230);
        const list: [Bi, (c: Pt, at: number) => void][] = [
          [SEA_ANIMALS[0].name, (c, at) => glyph(d, starfish, { at: c, size: 26, start: at })],
          [SEA_ANIMALS[1].name, (c, at) => glyph(d, seahorse, { at: c, size: 26, start: at })],
          [SEA_ANIMALS[2].name, (c, at) => glyph(d, octopus, { at: c, size: 26, start: at })],
          [SEA_ANIMALS[4].name, (c, at) => glyph(d, jellyfish, { at: c, size: 26, start: at })],
          [SEA_ANIMALS[5].name, (c, at) => glyph(d, dolphin, { at: c, size: 26, start: at })],
          [SEA_ANIMALS[3].name, (c, at) => glyph(d, turtle, { at: c, size: 26, start: at })],
        ];
        list.forEach(([name, draw], i) => {
          const c: Pt = [60 + (i % 3) * 100, 80 + Math.floor(i / 3) * 90];
          draw(c, i * 0.25);
          label(d, [c[0], c[1] + 42], name, { size: 12, at: i * 0.25 + 0.2 });
        });
      },
      ['sea', 'octopus', 'dolphin', 'star'],
    ),
    step(
      'sentinel',
      cap('North Sentinel Island’s people live as hunter-gatherers and want no visitors. In the 2004 tsunami, signs in nature may have warned them.', 'उत्तरी सेंटिनल द्वीप के लोग शिकारी-संग्राहक जैसे रहते हैं और मेहमान नहीं चाहते। 2004 की सुनामी में शायद प्रकृति के संकेतों ने उन्हें बचाया।'),
      d => {
        waterBody(d, 16, 304, 168, 230);
        island(d, 160, 160);
        d.path([[30, 120], [60, 100], [90, 120]], { role: 'primary', stroke: 2.5, at: 0.6 });
        animal(d, 'bird', { at: [240, 70], scale: 1, start: 0.8, move: { at: 1, dur: 1, translate: [40, -20] } });
        label(d, [160, 40], cap('Signs: wind, sea, animals', 'संकेत: हवा, समुद्र, जीव'), { size: 13, at: 1.2 });
      },
      ['island', 'wave', 'sea'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Sundarbans

const mangroves: Lesson = {
  id: 'c5-evs-ch6-mangroves',
  section: 'sundarbans',
  title: cap('The largest mangrove forest', 'सबसे बड़ा मैंग्रोव वन'),
  steps: [
    step(
      'where',
      cap('The Sundarbans is the largest mangrove forest in the world. It grows where the Ganga meets the sea, on muddy, salty land.', 'सुंदरवन विश्व का सबसे बड़ा मैंग्रोव वन है। यह वहाँ है जहाँ गंगा समुद्र से मिलती है, दलदली और खारी भूमि पर।'),
      d => {
        waterBody(d, 16, 304, 170, 230);
        ([[60, 170], [120, 170], [190, 170], [250, 170]] as Pt[]).forEach((c, i) => glyph(d, mangrove, { at: c, size: 40, standing: true, start: i * 0.2 }));
        label(d, [160, 40], cap('Muddy, salty land', 'दलदली, खारी भूमि'), { at: 1 });
      },
      ['mangrove', 'salt', 'forest'],
    ),
    step(
      'breathe',
      cap('Little stick-like roots poke up out of the water. They help mangroves breathe in the muddy salt water.', 'पानी से छोटी-छोटी डंडी जैसी जड़ें बाहर निकलती हैं। ये दलदली खारे पानी में मैंग्रोव को साँस लेने में मदद करती हैं।'),
      d => {
        waterBody(d, 16, 304, 150, 230);
        glyph(d, mangrove, { at: [100, 150], size: 60, standing: true });
        for (let i = 0; i < 9; i++) d.line([170 + i * 14, 166], [170 + i * 14, 136 - (i % 3) * 4], { stroke: 2.5, at: 0.6 + i * 0.08 });
        label(d, [226, 110], cap('Breathing roots', 'साँस लेने वाली जड़ें'), { size: 13, at: 1.4 });
      },
      ['mangrove', 'tree'],
    ),
    step(
      'hold',
      cap('Mangrove roots bind the mud, so waves cannot carry the shore away. Many families here rely on this forest for daily needs.', 'मैंग्रोव की जड़ें मिट्टी को बाँधे रखती हैं और लहरों को ज़मीन बहाने नहीं देतीं। यहाँ के बहुत-से लोग रोज़ इस वन पर निर्भर हैं।'),
      d => {
        panel(d, [16, 30], [156, 180]);
        waterLines(d, 24, 70, 130, { rows: 2 });
        glyph(d, mangrove, { at: [110, 150], size: 50, standing: true });
        tick(d, [86, 50], { at: 0.4 });
        panel(d, [164, 30], [304, 180], { at: 0.6 });
        waterLines(d, 172, 220, 130, { rows: 2, at: 0.6 });
        d.path([[230, 150], [250, 140], [270, 156], [296, 150]], { stroke: 2.5, dash: true, at: 0.8 });
        cross(d, [234, 50], { at: 1 });
        label(d, [86, 204], cap('Roots hold soil', 'जड़ें मिट्टी थामें'), { size: 13, at: 0.5 });
        label(d, [234, 204], cap('No roots: land washes', 'जड़ें नहीं: ज़मीन बहे'), { size: 13, at: 1.1 });
      },
      ['mangrove', 'wave'],
      ask(
        cap('What do mangrove roots do for the land?', 'मैंग्रोव की जड़ें भूमि के लिए क्या करती हैं?'),
        cap('Stop waves washing it away', 'लहरों से बहने से बचाती हैं'),
        [cap('Make it dry', 'उसे सूखा बनाती हैं'), cap('Make it salty', 'उसे खारा बनाती हैं')],
        cap('Roots bind the mud so waves cannot carry it off.', 'जड़ें कीचड़ को बाँधती हैं, ताकि लहरें उसे बहा न सकें।'),
        2,
      ),
    ),
  ],
};

const tigerMask: Lesson = {
  id: 'c5-evs-ch6-tiger-mask',
  section: 'sundarbans',
  title: cap('A mask on the back of the head', 'सिर के पीछे मुखौटा'),
  steps: [
    step(
      'mask',
      cap('Shanti sees people wearing a mask on the back of their heads. Tigers often attack from behind, and the face may confuse them.', 'शांति लोगों को सिर के पीछे मुखौटा पहने देखती है। बाघ अक्सर पीछे से हमला करते हैं, और यह चेहरा उन्हें भ्रमित कर सकता है।'),
      d => {
        ground(d);
        person(d, { at: [200, 196], look: 'adult', height: 110, pose: 'walk' });
        glyph(d, faceMask, { at: [184, 98], size: 14, start: 0.5 });
        glyph(d, tiger, { at: [70, 196], size: 50, standing: true, start: 0.8 });
        label(d, [200, 226], cap('Mask faces back', 'मुखौटा पीछे की ओर'), { size: 13, at: 1.2 });
      },
      ['mask', 'forest'],
      ask(
        cap('Why wear a mask on the back of the head here?', 'यहाँ सिर के पीछे मुखौटा क्यों पहनते हैं?'),
        cap('To confuse tigers', 'बाघों को भ्रमित करने'),
        [cap('For a festival', 'त्योहार के लिए'), cap('To keep warm', 'गर्मी के लिए')],
        cap('A tiger that sees a face may not attack from behind.', 'चेहरा देखकर बाघ शायद पीछे से हमला न करे।'),
        0,
      ),
    ),
    step(
      'together',
      cap('In the Sundarbans, land, water and wildlife live side by side. People have lived in balance with this forest for generations.', 'सुंदरवन में भूमि, पानी और वन्यजीव साथ-साथ रहते हैं। लोग पीढ़ियों से इस वन के साथ संतुलन में रहते आए हैं।'),
      d => {
        waterBody(d, 16, 304, 170, 230);
        glyph(d, boat, { at: [100, 166], size: 50 });
        glyph(d, mangrove, { at: [230, 170], size: 50, standing: true, start: 0.4 });
        animal(d, 'fish', { at: [180, 210], scale: 1, start: 0.8 });
        animal(d, 'bird', { at: [240, 60], scale: 1, start: 1 });
      },
      ['mangrove', 'boat', 'fish'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Northeast

const northeast: Lesson = {
  id: 'c5-evs-ch6-northeast',
  section: 'northeast',
  title: cap('The Seven Sisters and Sikkim', 'सात बहनें और सिक्किम'),
  steps: [
    step(
      'states',
      cap('Northeast India is made up of seven states called the Seven Sisters, together with Sikkim.', 'पूर्वोत्तर भारत सात राज्यों से बनता है, जिन्हें सात बहनें कहते हैं, और साथ में सिक्किम।'),
      d => {
        SEVEN_SISTERS.forEach((s, i) => label(d, [30 + (i % 2) * 140, 40 + Math.floor(i / 2) * 36], s, { anchor: 'start', size: 13, at: i * 0.15 }));
        label(d, [170, 184], cap('+ Sikkim', '+ सिक्किम'), { anchor: 'start', size: 13, at: 1.2 });
      },
      ['state', 'hill'],
      ask(
        cap('How many states are the Seven Sisters?', 'सात बहनें कितने राज्य हैं?'),
        cap('Seven', 'सात'),
        [cap('Eight', 'आठ'), cap('Five', 'पाँच')],
        cap('With Sikkim they make eight states of the Northeast.', 'सिक्किम के साथ पूर्वोत्तर में आठ राज्य हैं।'),
        1,
      ),
    ),
    step(
      'nature',
      cap('People here live close to the hills, forests and rivers. Weaving, crafts, dance and festivals are all linked to nature around them.', 'यहाँ के लोग पहाड़ों, जंगलों और नदियों के पास रहते हैं। बुनाई, शिल्प, नृत्य और त्योहार सब आस-पास की प्रकृति से जुड़े हैं।'),
      d => {
        thing(d, 'mountain', { at: [80, 130], size: 50 });
        thing(d, 'mountain', { at: [170, 124], size: 56, start: 0.2 });
        ground(d);
        glyph(d, stiltHouse, { at: [240, 196], size: 50, standing: true, start: 0.5 });
        thing(d, 'tree', { at: [60, 196], size: 40, start: 0.7 });
        label(d, [240, 226], cap('House on bamboo stilts', 'बाँस के खंभों पर घर'), { size: 12, at: 1 });
      },
      ['bamboo', 'hill', 'forest'],
    ),
  ],
};

const hargila: Lesson = {
  id: 'c5-evs-ch6-hargila',
  section: 'northeast',
  title: cap('Saving the hargila', 'हरगिला को बचाना'),
  steps: [
    step(
      'stork',
      cap('Women in Assam teach children to guard the nests of the hargila, or greater adjutant stork. With everyone’s help, their numbers are rising.', 'असम में महिलाएँ बच्चों को हरगिला (बड़ा गरुड़ सारस) के घोंसले बचाना सिखाती हैं। सबकी मदद से इनकी संख्या बढ़ रही है।'),
      d => {
        ground(d);
        glyph(d, adjutant, { at: [90, 196], size: 70, standing: true });
        glyph(d, nest, { at: [270, 40], size: 26, start: 0.4 });
        d.line([240, 54], [304, 54], { stroke: 3, at: 0.4 });
        person(d, { at: [200, 196], look: 'woman', height: 100, pose: 'point', start: 0.6 });
        person(d, { at: [260, 196], look: 'girl', height: 70, facing: 'left', start: 0.8 });
      },
      ['nest', 'protect', 'egg'],
    ),
    step(
      'nest',
      cap('Try it: build a nest from twigs, leaves and soft cotton or paper. What does a good nest need to keep eggs safe and warm?', 'करके देखो: टहनियों, पत्तियों और मुलायम रुई या कागज़ से घोंसला बनाओ। अंडों को सुरक्षित और गरम रखने के लिए अच्छे घोंसले में क्या चाहिए?'),
      d => {
        glyph(d, nest, { at: [160, 120], size: 70 });
        label(d, [60, 60], cap('Twigs', 'टहनियाँ'), { size: 13, at: 0.4 });
        label(d, [260, 60], cap('Soft lining', 'मुलायम परत'), { size: 13, at: 0.6 });
        label(d, [160, 210], cap('Strong, soft, hidden', 'मज़बूत, मुलायम, छिपा'), { at: 1 });
      },
      ['nest', 'egg'],
      ask(
        cap('Which helps a nest keep eggs safe?', 'अंडे सुरक्षित रखने में घोंसले के लिए क्या मददगार है?'),
        cap('A soft lining inside', 'अंदर मुलायम परत'),
        [cap('Sharp stones', 'नुकीले पत्थर'), cap('An open flat top', 'खुली चपटी जगह')],
        cap('Soft lining cushions eggs; a cup shape stops them rolling out.', 'मुलायम परत अंडों को बचाती है; कटोरी जैसा आकार उन्हें लुढ़कने नहीं देता।'),
        1,
      ),
    ),
    step(
      'pepper',
      cap('The bhut jolokia, or ghost pepper, is among the hottest chillies in the world. Farmers here even use it to keep elephants off crops.', 'भूत जोलोकिया दुनिया की सबसे तीखी मिर्चों में है। यहाँ के किसान इससे हाथियों को फ़सलों से दूर भी रखते हैं।'),
      d => {
        glyph(d, redChilli, { at: [80, 110], size: 50 });
        animal(d, 'elephant', { at: [240, 196], scale: 1.3, start: 0.5 });
        ground(d);
        arrow(d, [130, 150], [180, 150], { at: 0.8 });
        cross(d, [240, 110], { at: 1 });
      },
      ['chilli', 'elephant'],
    ),
  ],
};

const rootBridge: Lesson = {
  id: 'c5-evs-ch6-root-bridge',
  section: 'northeast',
  title: cap('Living root bridges', 'जीवित जड़ पुल'),
  steps: [
    step(
      'bridge',
      cap('In Meghalaya, tree roots were guided across streams until they grew strong enough to walk on. People now just look after them.', 'मेघालय में पेड़ों की जड़ों को धारा के पार ले जाया गया, जब तक वे चलने लायक मज़बूत न हो गईं। अब लोग बस उनकी देखभाल करते हैं।'),
      d => {
        waterBody(d, 90, 230, 190, 230);
        thing(d, 'tree', { at: [60, 190], size: 70 });
        thing(d, 'tree', { at: [260, 190], size: 70, start: 0.2 });
        for (let i = 0; i < 3; i++) d.path([[80, 150 + i * 6], [120, 170 + i * 4], [160, 176 + i * 3], [200, 170 + i * 4], [240, 150 + i * 6]], { stroke: 3, at: 0.6 + i * 0.2 });
        person(d, { at: [160, 172], look: 'girl', height: 50, pose: 'walk', start: 1.3 });
      },
      ['tree', 'bridge'],
    ),
    step(
      'challenge',
      cap('Root bridge challenge: join two chairs with string or sticks so that the bridge can hold a small toy.', 'जड़ पुल चुनौती: दो कुर्सियों को धागे या डंडियों से जोड़ो, ताकि पुल एक छोटे खिलौने को थाम सके।'),
      d => {
        ground(d);
        [60, 260].forEach(x => {
          d.path([[x - 20, 196], [x - 20, 120], [x + 20, 120], [x + 20, 196]], { stroke: 2.5 });
          d.line([x - 20, 150], [x + 20, 150], { stroke: 2.5 });
        });
        d.path([[80, 150], [160, 166], [240, 150]], { role: 'accent', stroke: 2.5, at: 0.5 });
        thing(d, 'ball', { at: [160, 154], size: 12, start: 1 });
      },
      ['bridge'],
      ask(
        cap('What makes a living root bridge strong?', 'जीवित जड़ पुल को क्या मज़बूत बनाता है?'),
        cap('Roots keep growing thicker', 'जड़ें मोटी होती जाती हैं'),
        [cap('Cement and iron', 'सीमेंट और लोहा'), cap('Plastic rope', 'प्लास्टिक की रस्सी')],
        cap('Living roots grow stronger each year with care.', 'देखभाल से जीवित जड़ें हर साल मज़बूत होती हैं।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Western Ghats

const ghats: Lesson = {
  id: 'c5-evs-ch6-ghats',
  section: 'ghats',
  title: cap('A hotspot of life', 'जीवन का हॉटस्पॉट'),
  steps: [
    step(
      'hills',
      cap('The Western Ghats are a long chain of forested hills along India’s west coast. Many plants and animals here live nowhere else.', 'पश्चिमी घाट भारत के पश्चिमी तट के साथ वन से ढकी पहाड़ियों की लंबी श्रृंखला है। यहाँ के कई पौधे और जीव और कहीं नहीं मिलते।'),
      d => {
        d.poly(SUBCONTINENT, { stroke: 2.5, fill: 'tint', fillOpacity: 0.2, dur: 0.8 });
        const zig: Pt[] = [];
        for (let i = 0; i <= 10; i++) zig.push([112 + i * 3 + (i % 2 ? 5 : 0), 120 + i * 7]);
        d.path(zig, { role: 'primary', stroke: 3, at: 0.6 });
        place(d, [126, 150], cap('Western Ghats', 'पश्चिमी घाट'), { anchor: 'end', dx: -14, at: 1 });
      },
      ['hill', 'forest', 'map'],
    ),
    step(
      'macaque',
      cap('The lion-tailed macaque lives only in these hills. The Indian giant squirrel is found here too.', 'शेर-पूँछ वाला मकाक केवल इन्हीं पहाड़ियों में रहता है। भारतीय विशाल गिलहरी भी यहीं मिलती है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [240, 196], size: 90 });
        glyph(d, macaque, { at: [100, 196], size: 50, standing: true, start: 0.4 });
        label(d, [100, 224], cap('Lion-tailed macaque', 'शेर-पूँछ वाला मकाक'), { size: 13, at: 0.8 });
      },
      ['monkey', 'squirrel', 'forest'],
    ),
    step(
      'rivers',
      cap('Several rivers begin in these hills, such as the Godavari, Krishna and Kaveri. Forest people depend on the hills for food and medicine.', 'कई नदियाँ इन पहाड़ियों से निकलती हैं, जैसे गोदावरी, कृष्णा और कावेरी। वनवासी लोग भोजन और औषधि के लिए इन पर निर्भर हैं।'),
      d => {
        thing(d, 'mountain', { at: [80, 120], size: 56 });
        d.path([[100, 120], [140, 150], [200, 160], [290, 180]], { role: 'primary', stroke: 3, at: 0.5 });
        label(d, [220, 140], cap('Godavari, Krishna, Kaveri', 'गोदावरी, कृष्णा, कावेरी'), { size: 13, at: 0.9 });
        thing(d, 'leaf', { at: [60, 200], size: 20, start: 1.1 });
      },
      ['river', 'hill', 'medicine'],
      ask(
        cap('Which river begins in the Western Ghats?', 'कौन-सी नदी पश्चिमी घाट से निकलती है?'),
        cap('Kaveri', 'कावेरी'),
        [cap('Ganga', 'गंगा'), cap('Brahmaputra', 'ब्रह्मपुत्र')],
        cap('The Ganga and Brahmaputra start in the Himalaya.', 'गंगा और ब्रह्मपुत्र हिमालय से निकलती हैं।'),
        1,
      ),
    ),
  ],
};

const survey: Lesson = {
  id: 'c5-evs-ch6-survey',
  section: 'ghats',
  title: cap('Counting kinds of mango', 'आम की किस्में गिनना'),
  steps: [
    step(
      'mangoes',
      cap(`Students, farmers and experts surveyed the Western Ghats and recorded over ${MANGO_TYPES} kinds of mango. Jackfruit and jamun are next.`, `विद्यार्थियों, किसानों और विशेषज्ञों ने पश्चिमी घाट में आम की ${MANGO_TYPES} से अधिक किस्में दर्ज कीं। अब कटहल और जामुन की बारी है।`),
      d => {
        ground(d);
        thing(d, 'tree', { at: [60, 196], size: 80 });
        [140, 190].forEach((x, i) => person(d, { at: [x, 196], look: i ? 'girl' : 'boy', height: 80, pose: 'hold', holding: 'book', start: 0.3 + i * 0.2 }));
        for (let i = 0; i < 6; i++) glyph(d, mango, { at: [230 + (i % 3) * 26, 70 + Math.floor(i / 3) * 34], size: 12, start: 0.8 + i * 0.1 });
        label(d, [256, 150], cap(`${MANGO_TYPES}+ kinds`, `${MANGO_TYPES}+ किस्में`), { size: 13, at: 1.5 });
      },
      ['mango', 'jackfruit', 'jamun', 'notebook'],
      ask(
        cap('How many kinds of mango did the survey find?', 'सर्वेक्षण में आम की कितनी किस्में मिलीं?'),
        cap(`More than ${MANGO_TYPES}`, `${MANGO_TYPES} से अधिक`),
        [cap('About 5', 'लगभग 5'), cap('Only one', 'केवल एक')],
        cap('One fruit can have very many local varieties.', 'एक फल की बहुत-सी स्थानीय किस्में हो सकती हैं।'),
        0,
      ),
    ),
    step(
      'your-turn',
      cap('Pick a fruit or vegetable from your state. With a teacher or elders, list how many local varieties people know.', 'अपने राज्य का कोई फल या सब्ज़ी चुनो। शिक्षक या बड़ों की मदद से उसकी स्थानीय किस्मों की सूची बनाओ।'),
      d => {
        thing(d, 'paper', { at: [110, 120], size: 70 });
        [0, 1, 2, 3].forEach(i => d.line([86, 92 + i * 16], [136, 92 + i * 16], { role: 'grid', stroke: 2, at: 0.3 + i * 0.1 }));
        thing(d, 'banana', { at: [230, 100], size: 30, start: 0.8 });
        thing(d, 'carrot', { at: [230, 160], size: 30, start: 1 });
      },
      ['notebook', 'jamun', 'mango'],
    ),
  ],
};

const silentValley: Lesson = {
  id: 'c5-evs-ch6-silent-valley',
  section: 'ghats',
  title: cap('Saving Silent Valley', 'शांत घाटी को बचाना'),
  steps: [
    step(
      'dam',
      cap('Silent Valley in Kerala is a rare rainforest. A planned dam would have flooded it, so villagers, students and scientists united to stop it.', 'केरल की शांत घाटी एक दुर्लभ वर्षावन है। वहाँ बनने वाला बाँध इसे डुबो देता। गाँववालों, विद्यार्थियों और वैज्ञानिकों ने मिलकर इसे रोका।'),
      d => {
        ground(d);
        ([[40, 196], [90, 196], [140, 196]] as Pt[]).forEach((c, i) => thing(d, 'tree', { at: c, size: 50, start: i * 0.1 }));
        glyph(d, dam, { at: [272, 160], size: 36, start: 0.4 });
        cross(d, [272, 100], { at: 0.8 });
        [176, 210].forEach((x, i) => person(d, { at: [x, 196], look: i ? 'girl' : 'adult', height: 70, pose: 'armsUp', start: 1 + i * 0.1 }));
      },
      ['forest', 'dam', 'protect', 'rain'],
    ),
    step(
      'protected',
      cap(`Protected areas are places where cutting trees and harming animals is not allowed. The Western Ghats have over ${PROTECTED_AREAS} of them.`, `संरक्षित क्षेत्रों में पेड़ काटना और जीवों को हानि पहुँचाना मना है। पश्चिमी घाट में ऐसे ${PROTECTED_AREAS} से अधिक क्षेत्र हैं।`),
      d => {
        d.rect([30, 40], [290, 200], { role: 'primary', stroke: 3, dash: true });
        thing(d, 'tree', { at: [90, 180], size: 50, start: 0.2 });
        glyph(d, tiger, { at: [200, 180], size: 40, standing: true, start: 0.4 });
        animal(d, 'elephant', { at: [140, 180], scale: 0.8, start: 0.6 });
        glyph(d, hornbill, { at: [250, 80], size: 22, start: 0.8 });
        label(d, [160, 226], cap('Protected area', 'संरक्षित क्षेत्र'), { at: 1 });
      },
      ['protect', 'forest', 'elephant'],
      ask(
        cap('What is not allowed in a protected area?', 'संरक्षित क्षेत्र में क्या मना है?'),
        cap('Cutting trees', 'पेड़ काटना'),
        [cap('Watching birds', 'पक्षी देखना'), cap('Learning about plants', 'पौधों के बारे में सीखना')],
        cap('These areas keep rare animals and healthy rivers safe.', 'ये क्षेत्र दुर्लभ जीवों और नदियों को सुरक्षित रखते हैं।'),
        0,
      ),
    ),
  ],
};

const kanyakumari: Lesson = {
  id: 'c5-evs-ch6-kanyakumari',
  section: 'ghats',
  title: cap('Journey’s end: Kanyakumari', 'यात्रा का अंत: कन्याकुमारी'),
  steps: [
    step(
      'tip',
      cap('Kanyakumari is the southern tip of the mainland, where three seas meet: the Arabian Sea, the Bay of Bengal and the Indian Ocean.', 'कन्याकुमारी मुख्य भूमि का दक्षिणी छोर है, जहाँ तीन सागर मिलते हैं: अरब सागर, बंगाल की खाड़ी और हिंद महासागर।'),
      d => {
        routeMap(d, 5);
        label(d, [60, 190], cap('Arabian Sea', 'अरब सागर'), { size: 12, at: 2.5 });
        label(d, [268, 214], cap('Bay of Bengal', 'बंगाल की खाड़ी'), { size: 12, at: 2.6 });
        label(d, [160, 226], cap('Indian Ocean', 'हिंद महासागर'), { size: 12, at: 2.7 });
      },
      ['sea', 'map'],
    ),
    step(
      'care',
      cap('Every region has its own wildlife, trees and people. Everywhere, people depend on nature, so we must learn about it and protect it.', 'हर क्षेत्र के अपने वन्यजीव, पेड़ और लोग हैं। हर जगह लोग प्रकृति पर निर्भर हैं, इसलिए हमें उसे जानना और बचाना चाहिए।'),
      d => {
        glyph(d, coral, { at: [50, 110], size: 30 });
        glyph(d, mangrove, { at: [120, 130], size: 34, standing: true, start: 0.2 });
        glyph(d, stiltHouse, { at: [200, 130], size: 34, standing: true, start: 0.4 });
        glyph(d, macaque, { at: [270, 130], size: 34, standing: true, start: 0.6 });
        speech(d, [160, 190], 180, cap('Learn, respect, protect', 'जानो, सम्मान करो, बचाओ'), [160, 150], { at: 1 });
      },
      ['protect', 'respect', 'forest'],
      ask(
        cap('What links all the places on Shanti’s trip?', 'शांति की यात्रा के सभी स्थानों में क्या समान है?'),
        cap('People depend on nature', 'लोग प्रकृति पर निर्भर हैं'),
        [cap('They are all islands', 'सभी द्वीप हैं'), cap('They have no animals', 'वहाँ जीव नहीं')],
        cap('Each place cares for nature in its own way.', 'हर जगह अपने ढंग से प्रकृति की देखभाल होती है।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 5,
  subject: 'evs',
  number: 6,
  topicId: 'class5.world.6',
  title: chapterTitle(5, 'evs', 6),
  sections: SECTIONS,
  lessons: [journey, roots, islandBirds, sea, mangroves, tigerMask, northeast, hargila, rootBridge, ghats, survey, silentValley, kanyakumari],
};
