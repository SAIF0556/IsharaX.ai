/**
 * Class 6 Science, chapter 12: Beyond Earth (पृथ्वी से परे). Book: Class_6_Books/Science/fhcu112.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch12-`. Test: __tests__/lineart/science/chapter12.test.ts.
 *
 * The book's facts the pictures use are the constants below (`PLANETS`, `MOON`, `HALLEY`...); the chapter
 * test checks them against the book.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, arcArrow, cap, ck, label, mark, rays, starDot } from '@/lineart/gen/science/ch10-12-draw';
import {
  BIG_DIPPER,
  LITTLE_DIPPER,
  ORION,
  POLE_STAR,
  brightStar,
  pattern,
  scatter,
  skyline,
  spiralGalaxy,
  stars,
  telescope,
} from '@/lineart/gen/science/ch12-sky';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The book's facts.

/** The eight planets in order of distance from the Sun (section 12.3). `inner` = rocky and small. */
export const PLANETS: Array<{ name: Bi; inner: boolean }> = [
  { name: cap('Mercury', 'बुध'), inner: true },
  { name: cap('Venus', 'शुक्र'), inner: true },
  { name: cap('Earth', 'पृथ्वी'), inner: true },
  { name: cap('Mars', 'मंगल'), inner: true },
  { name: cap('Jupiter', 'बृहस्पति'), inner: false },
  { name: cap('Saturn', 'शनि'), inner: false },
  { name: cap('Uranus', 'यूरेनस'), inner: false },
  { name: cap('Neptune', 'वरुण'), inner: false },
];

/** Numbers the book gives about the Earth, Sun and Moon. */
export const FACTS = {
  constellations: 88,
  sunDiameterInEarths: 100,
  sunDistanceCroreKm: 15,
  earthOrbitYears: 1,
  earthSpinHours: 24,
  moonOrbitDays: 27,
  moonDiameterFraction: { num: 1, den: 4 },
  moonDistanceKm: 384000,
  moonSatellitesOfMars: 2,
  polePointerGaps: 5,
  waitMinutes: 30,
  chandrayaan3: { day: 23, month: cap('August', 'अगस्त'), year: 2023 },
  spaceDay: cap('National Space Day', 'राष्ट्रीय अंतरिक्ष दिवस'),
} as const;

/** Halley's comet is seen every 76 years; last in 1986. */
export const HALLEY = { every: 76, last: 1986, next: 1986 + 76 };

// ---------------------------------------------------------------------------------------------------
// Sections.

export const SECTIONS_12: Section[] = [
  { id: 'intro', title: cap('The night sky of Nubra', 'नुब्रा का रात्रि-आकाश'), ref: '12' },
  { id: 'stars', title: cap('Stars and constellations', 'तारे और तारा-मंडल'), ref: '12.1' },
  { id: 'watch', title: cap('Watching the night sky', 'रात्रि-आकाश का अवलोकन'), ref: '12.2' },
  { id: 'family', title: cap('Our solar family', 'हमारा सौर परिवार'), ref: '12.3' },
  { id: 'galaxy', title: cap('The Milky Way galaxy', 'मंदाकिनी आकाश गंगा'), ref: '12.4' },
  { id: 'universe', title: cap('The universe', 'ब्रह्माण्ड'), ref: '12.5' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures used more than once.

/** A name beside a pattern star: small text. */
function tag(d: Draw, p: Pt, text: Bi, at: number, dx = 0, dy = -10, anchor: 'start' | 'middle' | 'end' = 'middle'): void {
  d.text([p[0] + dx, p[1] + dy], text, { size: 12, at, anchor });
}

/** A planet drawn as a circle with a name under it. */
function planetBall(d: Draw, c: Pt, r: number, name: Bi, at: number, o: { ring?: boolean; line?: boolean } = {}): void {
  d.circle(c, r, { role: 'ink', stroke: 2.5, at, dur: 0.4, ...(o.line ? { fill: 'grid', fillOpacity: 0.3 } : {}) });
  if (o.ring) {
    d.path([[c[0] - r * 1.7, c[1] + r * 0.25], [c[0] + r * 1.7, c[1] - r * 0.25]], { role: 'accent', stroke: 2, at: at + 0.2, dur: 0.3 });
  }
  d.text([c[0], c[1] + r + 14], name, { size: 12, at: at + 0.3 });
}

/** The Sun: a circle with short rays. */
function sunBall(d: Draw, c: Pt, r: number, at = 0): void {
  d.circle(c, r, { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.35, at, dur: 0.5 });
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    d.line([c[0] + (r + 4) * Math.cos(a), c[1] + (r + 4) * Math.sin(a)], [c[0] + (r + 12) * Math.cos(a), c[1] + (r + 12) * Math.sin(a)], { role: 'accent', stroke: 2, at: at + 0.4, dur: 0.2 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Intro.

const nubra: Lesson = {
  id: 'science-ch12-nubra',
  section: 'intro',
  title: cap('Stargazing in Nubra', 'नुब्रा में तारे देखना'),
  steps: [
    step(
      'night',
      cap(
        'Yangdol and her twin brother Dorje live in Nubra, in Ladakh. The air is clean and there are few lights. The night sky is full of stars.',
        'यांग्डोल और उसका जुड़वाँ भाई दोरजे लद्दाख के नुब्रा में रहते हैं। वहाँ हवा साफ है और रोशनी कम है। रात का आकाश तारों से भरा है।',
      ),
      d => {
        stars(d, scatter(34, { x0: 30, y0: 56, x1: 290, y1: 126 }, 11), 2.2, 0.2, 0.05);
        skyline(d, 0.1);
        ground(d);
        person(d, { at: [120, 196], pose: 'point', look: 'girl', height: 84, start: 1.2 });
        person(d, { at: [160, 196], pose: 'point', look: 'boy', height: 88, start: 1.5 });
        label(d, [160, 38], cap('Nubra, Ladakh', 'नुब्रा, लद्दाख'), { size: 16, at: 2 });
      },
      ['star'],
    ),
    step(
      'dots',
      cap(
        'Join stars with imaginary lines, as you join dots to draw a picture. A pattern appears. Name it after something you know.',
        'तारों को काल्पनिक रेखाओं से जोड़ो, जैसे बिंदुओं को जोड़कर चित्र बनाते हैं। एक पैटर्न बनेगा। उसे किसी जानी-पहचानी चीज का नाम दो।',
      ),
      d => {
        const pts: Pt[] = [[90, 80], [140, 60], [200, 84], [226, 130], [170, 160], [110, 140]];
        pts.forEach((p, i) => starDot(d, p, 4, { at: i * 0.2 }));
        pts.forEach((p, i) => {
          const q = pts[(i + 1) % pts.length]!;
          d.line(p, q, { role: 'grid', stroke: 2, dash: true, at: 1.6 + i * 0.5, dur: 0.5 });
        });
        label(d, [160, 200], cap('a pattern: what does it look like?', 'यह पैटर्न किसके जैसा दिखता है?'), { size: 14, at: 4.8 });
      },
      ['star', 'constellation'],
    ),
    step(
      'different',
      cap(
        'Your friend joins the same stars in a different way. Her pattern, name and story are different. That is interesting!',
        'तुम्हारा दोस्त उन्हीं तारों को अलग ढंग से जोड़ता है। उसका पैटर्न, नाम और कहानी अलग हो सकते हैं। यह रोचक बात है!',
      ),
      d => {
        const base: Pt[] = [[0, 0], [36, -18], [64, 12], [30, 40], [-2, 34]];
        const panel = (ox: number, links: Array<[number, number]>, name: Bi, t0: number): void => {
          const p = base.map(b => [b[0] + ox, b[1] + 90] as Pt);
          p.forEach((s, i) => starDot(d, s, 4, { at: t0 + i * 0.1 }));
          links.forEach(([a, b], i) => d.line(p[a]!, p[b]!, { role: 'grid', stroke: 2, dash: true, at: t0 + 0.6 + i * 0.3, dur: 0.3 }));
          label(d, [ox + 30, 170], name, { size: 14, at: t0 + 2 });
        };
        panel(50, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], cap('my pattern', 'मेरा पैटर्न'), 0);
        panel(200, [[0, 1], [1, 2], [0, 3], [1, 3], [3, 4]], cap('friend’s pattern', 'दोस्त का पैटर्न'), 2.6);
        d.line([160, 60], [160, 190], { role: 'grid', stroke: 1.5, dash: true, at: 0.2 });
      },
      ['constellation'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 12.1 Stars and constellations.

const starsShine: Lesson = {
  id: 'science-ch12-stars-shine',
  section: 'stars',
  title: cap('Stars and their light', 'तारे और उनका प्रकाश'),
  steps: [
    step(
      'own-light',
      cap(
        'Stars shine with their own light. Some stars are bright and some are dim.',
        'तारे अपने प्रकाश से चमकते हैं। कुछ तारे चमकीले होते हैं और कुछ धुँधले।',
      ),
      d => {
        brightStar(d, [90, 100], 24, 0.2);
        starDot(d, [220, 100], 3, { at: 1.2 });
        label(d, [90, 150], cap('bright', 'चमकीला'), { at: 1, size: 15 });
        label(d, [220, 150], cap('dim', 'धुँधला'), { at: 1.6, size: 15 });
        label(d, [160, 44], cap('they make their own light', 'अपना प्रकाश स्वयं बनाते हैं'), { at: 2, size: 14 });
      },
      ['star'],
      ck(
        cap('How do stars shine?', 'तारे कैसे चमकते हैं?'),
        [cap('With their own light', 'अपने प्रकाश से'), cap('With light from the Moon', 'चंद्रमा के प्रकाश से'), cap('With light from lamps', 'लैंप के प्रकाश से')],
        'With their own light',
        cap('Stars make their own light.', 'तारे अपना प्रकाश स्वयं बनाते हैं।'),
      ),
    ),
    step(
      'travellers',
      cap(
        'Long ago, travellers knew star patterns. They found their way on land and sea. Even today this is a back-up way in an emergency.',
        'प्राचीन काल में यात्री तारों के पैटर्न पहचानते थे। इनसे वे सागर और धरती पर दिशा खोजते थे। आज भी आपातकाल में यह एक वैकल्पिक विधि है।',
      ),
      d => {
        stars(d, [[80, 50], [130, 40], [200, 56], [250, 44]], 3, 0, 0.1);
        brightStar(d, [200, 70], 14, 0.6);
        ground(d);
        person(d, { at: [110, 196], pose: 'point', look: 'adult', height: 100, start: 1 });
        arrow(d, [150, 150], [196, 92], { role: 'primary', dash: true, at: 1.8, dur: 0.6 });
        label(d, [90, 214], cap('find the way', 'रास्ता खोजना'), { at: 2.6, size: 14 });
      },
      ['star', 'north star pole star'],
    ),
  ],
};

const orion: Lesson = {
  id: 'science-ch12-orion',
  section: 'stars',
  title: cap('Orion and Sirius', 'ओरायन और लुब्धक'),
  steps: [
    step(
      'hunter',
      cap(
        'Orion is a constellation often seen as a hunter. The three stars in the middle are the hunter’s belt.',
        'तारा-मंडल ओरायन को प्रायः शिकारी के रूप में देखा जाता है। बीच के तीन तारे शिकारी की पेटी (बेल्ट) हैं।',
      ),
      d => {
        const end = pattern(d, ORION, 0.2, { every: 0.35 });
        d.line([126, 124], [168, 114], { role: 'accent', stroke: 3, at: end, dur: 0.4 });
        tag(d, [146, 112], cap('belt', 'पेटी'), end + 0.3, 6, 22);
        label(d, [150, 36], cap('Orion', 'ओरायन'), { at: 0.4, size: 16 });
      },
      ['orion', 'constellation'],
    ),
    step(
      'sirius',
      cap(
        'Some people see Orion fighting a bull (Taurus). His dog (Canis Major) follows him. Sirius, in Canis Major, is the brightest star in the night sky.',
        'कुछ लोग मानते हैं कि ओरायन बैल (वृष) से लड़ रहा है और कुत्ता (कैनिस मेजर) उसके पीछे चलता है। कैनिस मेजर का लुब्धक (सिरियस) रात का सबसे चमकीला तारा है।',
      ),
      d => {
        const end = pattern(d, ORION, 0, { every: 0.12, r: 3 });
        brightStar(d, [46, 140], 14, end);
        tag(d, [46, 140], cap('Sirius', 'लुब्धक'), end + 0.3, 0, -18);
        tag(d, [46, 140], cap('Canis Major', 'कैनिस मेजर'), end + 0.5, -18, 52, 'start');
        starDot(d, [244, 84], 4, { at: end + 0.2 });
        tag(d, [244, 84], cap('Taurus', 'वृष'), end + 0.5, 0, -12);
      },
      ['orion', 'constellation'],
      ck(
        cap('Which is the brightest star of the night sky?', 'रात्रि-आकाश का सबसे चमकीला तारा कौन-सा है?'),
        [cap('Sirius', 'लुब्धक'), cap('Pole Star', 'ध्रुव तारा'), cap('Orion’s belt star', 'ओरायन का पेटी तारा')],
        'Sirius',
        cap('Sirius of Canis Major is the brightest star.', 'कैनिस मेजर का लुब्धक सबसे चमकीला तारा है।'),
      ),
    ),
    step(
      'eighty-eight',
      cap(
        'Now a constellation means a region of the sky with all its stars. The whole sky is divided into 88 regions.',
        'आजकल तारा-मंडल का अर्थ है आकाश का एक क्षेत्र और उसके सभी तारे। पूरा आकाश 88 क्षेत्रों में बँटा है।',
      ),
      d => {
        const c: Pt = [160, 118];
        d.circle(c, 82, { role: 'ink', stroke: 3 });
        const cells: Pt[][] = [
          [[160, 36], [160, 200]],
          [[78, 118], [242, 118]],
          [[102, 62], [218, 174]],
          [[218, 62], [102, 174]],
        ];
        cells.forEach((l, i) => d.line(l[0]!, l[1]!, { role: 'grid', stroke: 2, dash: true, at: 0.5 + i * 0.3 }));
        stars(d, [[130, 90], [190, 80], [120, 150], [200, 150], [160, 120]], 3, 1.8, 0.1);
        label(d, [160, 22], cap('88 regions', '88 क्षेत्र'), { size: 17, at: 2.4 });
      },
      ['constellation'],
    ),
  ],
};

const dippers: Lesson = {
  id: 'science-ch12-dippers',
  section: 'stars',
  title: cap('Saptarshi and the Pole Star', 'सप्तर्षि और ध्रुव तारा'),
  steps: [
    step(
      'big-dipper',
      cap(
        'The Big Dipper has seven stars: a handle and a cup. In India it is called Saptarshi.',
        'बिग डिपर में सात तारे हैं: एक हत्था और एक कप। भारत में इसे सप्तर्षि कहते हैं।',
      ),
      d => {
        pattern(d, BIG_DIPPER, 0.2, { every: 0.35, r: 4, dx: 50, dy: -30 });
        label(d, [160, 40], cap('Big Dipper = Saptarshi', 'बिग डिपर = सप्तर्षि'), { size: 16, at: 3 });
        d.text([128, 120], cap('handle', 'हत्था'), { size: 13, at: 2.4 });
        d.text([240, 150], cap('cup', 'कप'), { size: 13, at: 2.6 });
      },
      ['ursa major', 'constellation'],
    ),
    step(
      'little-dipper',
      cap(
        'The Little Dipper is another pattern. The Pole Star (Dhruv Tara) is part of it. In the northern hemisphere the Pole Star shows north.',
        'लिटिल डिपर तारों का एक और पैटर्न है। ध्रुव तारा इसी का अंग है। उत्तरी गोलार्ध में ध्रुव तारा उत्तर दिशा बताता है।',
      ),
      d => {
        pattern(d, LITTLE_DIPPER, 0.2, { every: 0.35, r: 4 });
        brightStar(d, POLE_STAR, 12, 3);
        tag(d, POLE_STAR, cap('Pole Star', 'ध्रुव तारा'), 3.3, -6, -16, 'end');
        label(d, [240, 150], cap('Little Dipper', 'लिटिल डिपर'), { size: 14, at: 3 });
      },
      ['ursa minor', 'north star pole star'],
    ),
    step(
      'find',
      cap(
        'Join the last two stars of the Big Dipper’s cup. Extend the line about 5 times that gap. A dim star is there: the Pole Star.',
        'बिग डिपर के कप के अंतिम दो तारों को सरल रेखा से जोड़ो। इस रेखा को उनकी दूरी के लगभग 5 गुना बढ़ाओ। वहाँ एक धुँधला तारा है: ध्रुव तारा।',
      ),
      d => {
        const dx = 50;
        const dy = -30;
        const f: Pt = [BIG_DIPPER.stars[5]![0] + dx, BIG_DIPPER.stars[5]![1] + dy];
        const g: Pt = [BIG_DIPPER.stars[6]![0] + dx, BIG_DIPPER.stars[6]![1] + dy];
        const pole: Pt = [POLE_STAR[0] + dx, POLE_STAR[1] + dy];
        const end = pattern(d, BIG_DIPPER, 0, { every: 0.12, r: 4, dx, dy });
        d.line(f, g, { role: 'primary', stroke: 3, at: end, dur: 0.4 });
        d.line(g, pole, { role: 'primary', stroke: 3, dash: true, at: end + 0.4, dur: 1 });
        starDot(d, pole, 4, { at: end + 1.4 });
        tag(d, pole, cap('Pole Star', 'ध्रुव तारा'), end + 1.6, 8, -4, 'start');
        d.text([g[0] + 30, g[1] - 30], '5 ×', { size: 16, at: end + 1.2 });
      },
      ['north star pole star', 'ursa major'],
      ck(
        cap('What does the Pole Star show?', 'ध्रुव तारा क्या बताता है?'),
        [cap('North', 'उत्तर दिशा'), cap('The time', 'समय'), cap('The weather', 'मौसम')],
        'North',
        cap('It appears almost fixed in the north.', 'वह उत्तर में लगभग अचल दिखता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 12.2 Watching the night sky.

const darkSky: Lesson = {
  id: 'science-ch12-dark-sky',
  section: 'watch',
  title: cap('Light pollution', 'प्रकाश प्रदूषण'),
  steps: [
    step(
      'city-village',
      cap(
        'In a big city, lights, smoke and dust hide the sky. Only a few stars show. In a village, many stars show.',
        'बड़े नगर में रोशनी, धुआँ और धूल आकाश को ढक देते हैं। केवल कुछ तारे दिखते हैं। गाँव में बहुत से तारे दिखते हैं।',
      ),
      d => {
        d.line([160, 40], [160, 200], { role: 'grid', stroke: 1.5, dash: true });
        stars(d, [[70, 50], [120, 70]], 2.5, 0.2);
        stars(d, scatter(22, { x0: 180, y0: 48, x1: 290, y1: 130 }, 5), 2.2, 0.2, 0.05);
        [[40, 40], [64, 60], [88, 34]].forEach(([w, h], i) => d.rect([w!, 196 - 60 - (h ?? 0) / 2], [w! + 22, 196], { role: 'ink', stroke: 2.5, at: 0.5 + i * 0.2 }));
        thing(d, 'hut', { at: [232, 196], size: 24, start: 1 });
        thing(d, 'tree', { at: [274, 196], size: 20, start: 1.1 });
        ground(d);
        label(d, [80, 36], cap('city', 'नगर'), { size: 15, at: 1.4 });
        label(d, [236, 36], cap('village', 'गाँव'), { size: 15, at: 1.6 });
      },
      ['star'],
    ),
    step(
      'definition',
      cap(
        'Too much artificial light at night is called light pollution. Dark-sky reserves keep the sky dark for study.',
        'रात में अत्यधिक कृत्रिम प्रकाश को प्रकाश प्रदूषण कहते हैं। अँधेरे आकाश वाले संरक्षित क्षेत्र आकाश को अध्ययन के लिए अँधेरा रखते हैं।',
      ),
      d => {
        d.circle([110, 96], 22, { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.3, at: 0.2 });
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          d.line([110 + 30 * Math.cos(a), 96 + 30 * Math.sin(a)], [110 + 50 * Math.cos(a), 96 + 50 * Math.sin(a)], { role: 'accent', stroke: 2, at: 0.6 + i * 0.05, dur: 0.2 });
        }
        d.text([110, 170], cap('too much light', 'बहुत रोशनी'), { size: 14, at: 1.2 });
        arrow(d, [160, 96], [206, 96], { at: 1.5 });
        stars(d, [[236, 70], [262, 100], [226, 120], [270, 66]], 3, 1.9, 0.1);
        d.text([246, 170], cap('hides the stars', 'तारे छिपते हैं'), { size: 14, at: 2.4 });
      },
      [],
    ),
    step(
      'where',
      cap(
        'Best place to watch: an open, dark place. Stay away from lights, tall buildings and trees. Go with an adult, never alone. Wait about half an hour for your eyes to adjust.',
        'सबसे अच्छी जगह: खुला और अँधेरा स्थान। रोशनी, ऊँची इमारतों और पेड़ों से दूर रहो। वयस्क के साथ जाओ, अकेले नहीं। आँखों के अभ्यस्त होने के लिए लगभग आधा घंटा रुको।',
      ),
      d => {
        stars(d, scatter(18, { x0: 190, y0: 46, x1: 288, y1: 130 }, 9), 2.2, 0, 0.04);
        ground(d);
        person(d, { at: [110, 196], pose: 'point', look: 'woman', height: 112, start: 0.8 });
        person(d, { at: [160, 196], pose: 'point', look: 'girl', height: 84, start: 1 });
        label(d, [160, 36], cap('open and dark', 'खुला और अँधेरा'), { size: 15, at: 1.4 });
        label(d, [250, 150], cap('wait 30 min', '30 मिनट रुको'), { size: 14, at: 2 });
        label(d, [250, 172], cap('with an adult', 'वयस्क के साथ'), { size: 14, at: 2.4 });
      },
      [],
      ck(
        cap('Which is the best place to watch stars?', 'तारे देखने की सबसे अच्छी जगह कौन-सी है?'),
        [cap('Open and dark place', 'खुला और अँधेरा स्थान'), cap('Under a street light', 'सड़क की बत्ती के नीचे'), cap('Between tall buildings', 'ऊँची इमारतों के बीच')],
        'Open and dark place',
        cap('Less light and a wide view show more stars.', 'कम रोशनी और खुला दृश्य अधिक तारे दिखाता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 12.3 Our solar family: the Sun.

const sun: Lesson = {
  id: 'science-ch12-sun',
  section: 'family',
  title: cap('The Sun is a star', 'सूर्य एक तारा है'),
  steps: [
    step(
      'star',
      cap(
        'The Sun is a star, the nearest one to us. It is a very hot ball of gas. It gives out heat and light, the main source of energy on Earth.',
        'सूर्य एक तारा है, हमारे सबसे निकट का। यह गैसों का अत्यंत गर्म गोला है। यह ऊष्मा और प्रकाश देता है, जो पृथ्वी पर ऊर्जा का मुख्य स्रोत है।',
      ),
      d => {
        sunBall(d, [100, 118], 40, 0.2);
        arrow(d, [160, 100], [222, 100], { role: 'accent', dash: true, at: 1.2 });
        arrow(d, [160, 128], [222, 128], { role: 'accent', dash: true, at: 1.4 });
        label(d, [262, 94], cap('light', 'प्रकाश'), { size: 14, at: 1.8 });
        label(d, [262, 134], cap('heat', 'ऊष्मा'), { size: 14, at: 2 });
        label(d, [100, 190], cap('hot ball of gas', 'गैसों का गर्म गोला'), { size: 14, at: 1 });
      },
      ['sun', 'star'],
      ck(
        cap('What is the Sun?', 'सूर्य क्या है?'),
        [cap('A star', 'एक तारा'), cap('A planet', 'एक ग्रह'), cap('A moon', 'एक चंद्रमा')],
        'A star',
        cap('The Sun is the star nearest to us.', 'सूर्य हमारे सबसे निकट का तारा है।'),
      ),
    ),
    step(
      'big',
      cap(
        'The Sun is about 100 times wider than the Earth. Yet it looks small because it is very far away.',
        'व्यास में सूर्य पृथ्वी से लगभग 100 गुना बड़ा है। फिर भी वह छोटा दिखता है क्योंकि बहुत दूर है।',
      ),
      d => {
        sunBall(d, [120, 112], 58, 0.2);
        d.circle([240, 112], 3, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 1, at: 1.2 });
        label(d, [240, 138], cap('Earth', 'पृथ्वी'), { size: 14, at: 1.4 });
        label(d, [120, 200], cap('Sun: about 100 × Earth', 'सूर्य: पृथ्वी का लगभग 100 ×'), { size: 14, at: 1.8 });
      },
      ['sun', 'earth'],
    ),
    step(
      'au',
      cap(
        'The Sun is about 15 crore km from the Earth. This distance is called 1 astronomical unit (au).',
        'सूर्य पृथ्वी से लगभग 15 करोड़ किलोमीटर दूर है। यह दूरी एक खगोलीय मात्रक (au) कहलाती है।',
      ),
      d => {
        sunBall(d, [60, 110], 26, 0);
        d.circle([260, 110], 7, { role: 'primary', stroke: 2.5, at: 0.6 });
        arrow(d, [100, 150], [250, 150], { at: 1 });
        arrow(d, [250, 150], [100, 150], { at: 1.2 });
        label(d, [175, 176], cap('15 crore km = 1 au', '15 करोड़ किमी = 1 au'), { size: 15, at: 1.8 });
        label(d, [260, 90], cap('Earth', 'पृथ्वी'), { size: 14, at: 1 });
      },
      ['sun', 'earth'],
    ),
  ],
};

const farStars: Lesson = {
  id: 'science-ch12-sun-and-stars',
  section: 'family',
  title: cap('Why other stars look small', 'अन्य तारे छोटे क्यों दिखते हैं'),
  steps: [
    step(
      'near-far',
      cap(
        'Other stars are very, very far away. They look like tiny dots, though many are bigger than the Sun. The next nearest star is about 269000 au away.',
        'अन्य तारे बहुत दूर हैं, इसलिए बिंदु जैसे दिखते हैं, जबकि कई सूर्य से बड़े हैं। सूर्य के बाद सबसे निकट का तारा लगभग 269000 au दूर है।',
      ),
      d => {
        sunBall(d, [60, 118], 30, 0);
        d.circle([150, 118], 5, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 1, at: 0.6 });
        label(d, [150, 142], cap('Earth', 'पृथ्वी'), { size: 13, at: 0.8 });
        d.line([160, 118], [270, 118], { role: 'grid', stroke: 2, dash: true, at: 1, dur: 0.8 });
        starDot(d, [276, 118], 3, { at: 1.8 });
        label(d, [262, 100], cap('another star', 'अन्य तारा'), { size: 13, at: 2 });
        label(d, [160, 196], cap('269000 au', '269000 au'), { size: 15, at: 2.2 });
      },
      ['star', 'sun'],
      ck(
        cap('Why does the Sun look bigger than other stars?', 'सूर्य अन्य तारों से बड़ा क्यों दिखता है?'),
        [cap('It is much nearer', 'वह बहुत निकट है'), cap('It is the biggest star', 'वह सबसे बड़ा तारा है'), cap('It is cooler', 'वह ठंडा है')],
        'It is much nearer',
        cap('The Sun is the nearest star.', 'सूर्य हमारे सबसे निकट का तारा है।'),
      ),
    ),
    step(
      'daytime',
      cap(
        'In the day we cannot see other stars. The Sun’s bright light hides them. They are still in the sky.',
        'दिन में हम अन्य तारे नहीं देख पाते। सूर्य की तेज चमक उन्हें छिपा देती है। फिर भी वे आकाश में होते हैं।',
      ),
      d => {
        sunBall(d, [90, 80], 24, 0.2);
        [[180, 70], [230, 100], [200, 130], [260, 60]].forEach(([x, y], i) => d.circle([x!, y!], 3, { role: 'grid', stroke: 1.5, dash: true, at: 1 + i * 0.1 }));
        ground(d);
        person(d, { at: [160, 196], pose: 'point', look: 'boy', height: 90, start: 1.6 });
        label(d, [220, 170], cap('stars hidden by sunlight', 'तारे धूप से छिप गए'), { size: 13, at: 2.2 });
      },
      ['sun', 'star'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Planets.

const orbits: Lesson = {
  id: 'science-ch12-orbit-spin',
  section: 'family',
  title: cap('Going around and spinning', 'परिक्रमा और घूर्णन'),
  steps: [
    step(
      'revolve',
      cap(
        'A body going round the Sun is revolving: this is parikraman. The Earth takes about 1 year to go round the Sun once.',
        'किसी पिंड का सूर्य के चारों ओर घूमना परिक्रमण कहलाता है। पृथ्वी को सूर्य की एक परिक्रमा में लगभग 1 वर्ष लगता है।',
      ),
      d => {
        const c: Pt = [160, 118];
        d.circle(c, 70, { role: 'grid', stroke: 2, dash: true, at: 0.2, dur: 0.8 });
        sunBall(d, c, 18, 0);
        d.circle([160, 48], 8, { role: 'primary', stroke: 2.5, fill: 'primary', fillOpacity: 0.4, at: 0.8, move: { at: 1.4, dur: 5, rotate: { c, deg: 360 } } });
        label(d, [160, 214], cap('1 round = about 1 year', '1 परिक्रमा = लगभग 1 वर्ष'), { size: 14, at: 1.4 });
        label(d, [244, 70], cap('Earth', 'पृथ्वी'), { size: 13, at: 1.4 });
      },
      ['orbit', 'revolve', 'earth'],
      ck(
        cap('How long does the Earth take to go once round the Sun?', 'पृथ्वी को सूर्य की एक परिक्रमा में कितना समय लगता है?'),
        [cap('About 1 year', 'लगभग 1 वर्ष'), cap('About 24 hours', 'लगभग 24 घंटे'), cap('About 27 days', 'लगभग 27 दिन')],
        'About 1 year',
        cap('One round of the Sun takes about a year.', 'सूर्य की एक परिक्रमा में लगभग एक वर्ष लगता है।'),
      ),
    ),
    step(
      'rotate',
      cap(
        'The Earth also spins on its axis. One full spin takes about 24 hours. That is one day.',
        'पृथ्वी अपने अक्ष पर घूर्णन भी करती है। एक पूरे घूर्णन में लगभग 24 घंटे लगते हैं। यही एक दिन है।',
      ),
      d => {
        const c: Pt = [160, 118];
        d.circle(c, 52, { role: 'primary', stroke: 3, at: 0.2 });
        d.line([c[0] - 20, c[1] - 66], [c[0] + 20, c[1] + 66], { role: 'ink', stroke: 2.5, dash: true, at: 0.6 });
        d.circle([c[0] + 30, c[1] - 24], 4, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 1, move: { at: 1.2, dur: 5, rotate: { c, deg: 360 } } });
        arcArrow(d, c, 70, 70, 20, 80, { role: 'accent', at: 1.4, dur: 0.6 });
        label(d, [c[0] - 70, c[1] - 56], cap('axis', 'अक्ष'), { size: 13, at: 1 });
        label(d, [160, 214], cap('1 spin = about 24 hours = 1 day', '1 घूर्णन = लगभग 24 घंटे = 1 दिन'), { size: 14, at: 2 });
      },
      ['rotation', 'earth'],
    ),
  ],
};

const planetOrder: Lesson = {
  id: 'science-ch12-eight-planets',
  section: 'family',
  title: cap('The eight planets', 'आठ ग्रह'),
  steps: [
    step(
      'definition',
      cap(
        'A planet is a big, nearly round body that goes round the Sun. The Earth is a planet too.',
        'ग्रह एक विशाल, लगभग गोलाकार पिंड है जो सूर्य की परिक्रमा करता है। हमारी पृथ्वी भी एक ग्रह है।',
      ),
      d => {
        const c: Pt = [160, 118];
        sunBall(d, c, 22, 0);
        [[60, 0.2], [96, 0.6]].forEach(([r, t]) => d.circle(c, r!, { role: 'grid', stroke: 2, dash: true, at: t!, dur: 0.6 }));
        d.circle([c[0] + 96 * Math.cos(-0.8), c[1] + 96 * Math.sin(-0.8)], 8, { role: 'primary', stroke: 2.5, at: 1.2 });
        d.circle([c[0] + 60 * Math.cos(2.4), c[1] + 60 * Math.sin(2.4)], 6, { role: 'primary', stroke: 2.5, at: 1.4 });
        label(d, [248, 40], cap('planet', 'ग्रह'), { size: 15, at: 1.8 });
        label(d, [160, 214], cap('planets go round the Sun', 'ग्रह सूर्य की परिक्रमा करते हैं'), { size: 14, at: 2 });
      },
      ['planet', 'solar system'],
    ),
    step(
      'order',
      cap(
        'From the Sun outwards, the eight planets are: 1 Mercury, 2 Venus, 3 Earth, 4 Mars, 5 Jupiter, 6 Saturn, 7 Uranus, 8 Neptune.',
        'सूर्य से बढ़ती दूरी के क्रम में आठ ग्रह हैं: 1 बुध, 2 शुक्र, 3 पृथ्वी, 4 मंगल, 5 बृहस्पति, 6 शनि, 7 यूरेनस, 8 वरुण।',
      ),
      d => {
        const names: Array<[Bi, number]> = PLANETS.map((p, i) => [p.name, i]);
        sunBall(d, [44, 40], 16, 0);
        names.forEach(([n, i]) => {
          const col = i < 4 ? 0 : 1;
          const row = i % 4;
          const x = col === 0 ? 70 : 190;
          const y = 78 + row * 38;
          const t = 0.5 + i * 0.5;
          d.circle([x, y], 5 + (i >= 4 ? 3 : 0), { role: 'ink', stroke: 2.5, at: t });
          d.text([x + 18, y + 5], `${i + 1}`, { size: 16, role: 'accent', anchor: 'middle', at: t + 0.1 });
          d.text([x + 32, y + 5], n, { size: 14, anchor: 'start', at: t + 0.2 });
        });
        arrow(d, [66, 36], [250, 36], { dash: true, role: 'grid', at: 0.3, dur: 1.2 });
        label(d, [262, 56], cap('far', 'दूर'), { size: 13, at: 1.6 });
      },
      ['planet', 'mercury', 'venus', 'earth'],
      ck(
        cap('Which planet is third from the Sun?', 'सूर्य से तीसरा ग्रह कौन-सा है?'),
        [cap('Earth', 'पृथ्वी'), cap('Mars', 'मंगल'), cap('Venus', 'शुक्र')],
        'Earth',
        cap('The order is Mercury, Venus, Earth.', 'क्रम है बुध, शुक्र, पृथ्वी।'),
      ),
    ),
    step(
      'inner-outer',
      cap(
        'The four inner planets are small and rocky. The four outer planets are very big, made mostly of gas and ice, with rings around them.',
        'चार आंतरिक ग्रह छोटे और चट्टानी हैं। चार बाहरी ग्रह बहुत बड़े हैं, अधिकांशतः गैस और बर्फ से बने हैं, और उनके चारों ओर वलय हैं।',
      ),
      d => {
        d.line([160, 50], [160, 200], { role: 'grid', stroke: 1.5, dash: true });
        label(d, [90, 44], cap('inner: small, rocky', 'आंतरिक: छोटे, चट्टानी'), { size: 12, at: 0.2 });
        label(d, [236, 44], cap('outer: big, gas and ice', 'बाहरी: बड़े, गैस और बर्फ'), { size: 12, at: 0.2 });
        [[50, 4], [76, 6], [102, 6], [128, 5]].forEach(([x, r], i) => d.circle([x!, 120], r!, { role: 'ink', stroke: 2.5, at: 0.5 + i * 0.2 }));
        planetBall(d, [186, 120], 12, cap('Jupiter', 'बृहस्पति'), 1.5);
        planetBall(d, [232, 120], 11, cap('Saturn', 'शनि'), 1.8, { ring: true });
        planetBall(d, [276, 120], 7, cap('Uranus', 'यूरेनस'), 2.1);
      },
      ['planet', 'jupiter', 'saturn'],
    ),
  ],
};

const planetFacts: Lesson = {
  id: 'science-ch12-planet-facts',
  section: 'family',
  title: cap('Facts about planets', 'ग्रहों के बारे में'),
  steps: [
    step(
      'mars-earth',
      cap(
        'Mars is the Red Planet because its soil is red. The Earth is the Blue Planet because water covers much of it.',
        'मंगल को लाल ग्रह कहते हैं क्योंकि उसकी मृदा लाल है। पृथ्वी को नीला ग्रह कहते हैं क्योंकि उसका बड़ा भाग पानी से ढका है।',
      ),
      d => {
        d.circle([90, 112], 36, { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.35, at: 0.2 });
        d.circle([230, 112], 40, { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.35, at: 0.8 });
        label(d, [90, 170], cap('Mars: red soil', 'मंगल: लाल मृदा'), { size: 14, at: 1.4 });
        label(d, [230, 174], cap('Earth: water', 'पृथ्वी: पानी'), { size: 14, at: 1.8 });
        [[218, 100], [240, 124], [222, 126]].forEach(([x, y], i) => d.path([[x! - 8, y!], [x! - 3, y! - 3], [x! + 3, y! + 2], [x! + 8, y!]], { role: 'primary', stroke: 2, at: 1.2 + i * 0.1 }));
      },
      ['mars', 'earth'],
      ck(
        cap('Which planet is called the Red Planet?', 'किस ग्रह को लाल ग्रह कहते हैं?'),
        [cap('Mars', 'मंगल'), cap('Venus', 'शुक्र'), cap('Earth', 'पृथ्वी')],
        'Mars',
        cap('Its soil is red.', 'उसकी मृदा लाल है।'),
      ),
    ),
    step(
      'venus-hot',
      cap(
        'The farther a planet is from the Sun, the colder it usually is. But Venus is hotter than Mercury. Its air holds the heat in.',
        'ग्रह सूर्य से जितना दूर होता है, सामान्यतः उतना ठंडा होता है। पर शुक्र बुध से अधिक गरम है। उसका वायुमंडल ऊष्मा को बाहर जाने से रोकता है।',
      ),
      d => {
        sunBall(d, [44, 118], 22, 0);
        d.circle([130, 118], 12, { role: 'ink', stroke: 2.5, at: 0.5 });
        d.circle([220, 118], 16, { role: 'ink', stroke: 2.5, at: 0.8 });
        d.circle([220, 118], 24, { role: 'accent', stroke: 2, dash: true, at: 1.2 });
        label(d, [130, 160], cap('Mercury', 'बुध'), { size: 13, at: 0.8 });
        label(d, [130, 178], cap('hot', 'गरम'), { size: 13, at: 0.9 });
        label(d, [220, 160], cap('Venus', 'शुक्र'), { size: 13, at: 1.2 });
        label(d, [220, 178], cap('hotter', 'अधिक गरम'), { size: 13, at: 1.3 });
        label(d, [240, 74], cap('air traps heat', 'वायुमंडल ऊष्मा रोकता है'), { size: 12, at: 1.6 });
      },
      ['venus', 'mercury'],
    ),
    step(
      'venus-sky',
      cap(
        'Venus is the brightest planet. After the Sun and the Moon it is the brightest object in the sky. We see it at dawn in the east and at dusk in the west. It is not a star.',
        'शुक्र सबसे चमकदार ग्रह है। सूर्य और चंद्रमा के बाद वह आकाश का सबसे चमकदार पिंड है। वह भोर में पूर्व और संध्या में पश्चिम में दिखता है। वह तारा नहीं है।',
      ),
      d => {
        ground(d);
        brightStar(d, [70, 120], 14, 0.4);
        brightStar(d, [250, 120], 14, 1.2);
        label(d, [70, 160], cap('dawn: east', 'भोर: पूर्व'), { size: 13, at: 0.8 });
        label(d, [250, 160], cap('dusk: west', 'संध्या: पश्चिम'), { size: 13, at: 1.6 });
        label(d, [160, 60], cap('Venus', 'शुक्र'), { size: 17, at: 2 });
        mark(d, [160, 100], true, { at: 2.4 });
      },
      ['venus', 'planet'],
    ),
    step(
      'pluto',
      cap(
        'Pluto is smaller than our Moon. In 2006 scientists named such small bodies dwarf planets. So Pluto is not one of the eight planets.',
        'प्लूटो हमारे चंद्रमा से भी छोटा है। 2006 में वैज्ञानिकों ने ऐसे छोटे पिंडों को वामन ग्रह कहा। इसलिए प्लूटो आठ ग्रहों में नहीं है।',
      ),
      d => {
        d.circle([110, 110], 30, { role: 'ink', stroke: 3, at: 0.2 });
        d.circle([210, 110], 18, { role: 'accent', stroke: 3, at: 0.8 });
        label(d, [110, 164], cap('Moon', 'चंद्रमा'), { size: 14, at: 1.2 });
        label(d, [210, 164], cap('Pluto', 'प्लूटो'), { size: 14, at: 1.4 });
        label(d, [160, 40], cap('dwarf planet', 'वामन ग्रह'), { size: 16, at: 2 });
      },
      ['pluto', 'dwarf planet'],
      ck(
        cap('Is Pluto one of the eight planets?', 'क्या प्लूटो आठ ग्रहों में से एक है?'),
        [cap('No, it is a dwarf planet', 'नहीं, वह वामन ग्रह है'), cap('Yes, it is the ninth', 'हाँ, वह नौवाँ है')],
        'No, it is a dwarf planet',
        cap('Since 2006 Pluto is a dwarf planet.', '2006 से प्लूटो वामन ग्रह है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The Moon.

const moon: Lesson = {
  id: 'science-ch12-moon',
  section: 'family',
  title: cap('The Moon', 'चंद्रमा'),
  steps: [
    step(
      'satellite',
      cap(
        'A body that goes round a planet is a satellite. The Moon is the Earth’s natural satellite. It goes round the Earth once in about 27 days.',
        'ग्रह की परिक्रमा करने वाला पिंड उपग्रह है। चंद्रमा पृथ्वी का प्राकृतिक उपग्रह है। वह लगभग 27 दिन में पृथ्वी की एक परिक्रमा पूरी करता है।',
      ),
      d => {
        const c: Pt = [160, 118];
        d.circle(c, 62, { role: 'grid', stroke: 2, dash: true, at: 0.2, dur: 0.8 });
        d.circle(c, 22, { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.3, at: 0 });
        d.circle([160, 56], 8, { role: 'ink', stroke: 2.5, at: 0.8, move: { at: 1.4, dur: 5, rotate: { c, deg: 360 } } });
        label(d, [160, 122], cap('Earth', 'पृथ्वी'), { size: 12, at: 0.4 });
        label(d, [160, 214], cap('1 round = about 27 days', '1 परिक्रमा = लगभग 27 दिन'), { size: 14, at: 1.4 });
      },
      ['satellite', 'moon', 'orbit'],
      ck(
        cap('How long does the Moon take to go round the Earth?', 'चंद्रमा को पृथ्वी की परिक्रमा में कितना समय लगता है?'),
        [cap('About 27 days', 'लगभग 27 दिन'), cap('About 1 year', 'लगभग 1 वर्ष'), cap('About 24 hours', 'लगभग 24 घंटे')],
        'About 27 days',
        cap('The Moon takes about 27 days.', 'चंद्रमा लगभग 27 दिन लेता है।'),
      ),
    ),
    step(
      'craters',
      cap(
        'The Moon has almost no air, no water and no life. Its bowl-shaped craters were made by rocks from space and stay for a very long time.',
        'चंद्रमा पर वायुमंडल न के बराबर है, जल और जीवन भी नहीं। उसके कटोरे जैसे गर्त अंतरिक्ष से आई चट्टानों से बने और बहुत समय तक बने रहते हैं।',
      ),
      d => {
        d.circle([160, 118], 66, { role: 'ink', stroke: 3, at: 0.2 });
        [[130, 94, 12], [186, 100, 9], [160, 140, 14], [124, 142, 7], [196, 140, 6]].forEach(([x, y, r], i) => d.circle([x!, y!], r!, { role: 'grid', stroke: 2, at: 0.8 + i * 0.2 }));
        label(d, [160, 36], cap('craters', 'गर्त'), { size: 15, at: 1.8 });
        label(d, [160, 214], cap('no air · no water · no life', 'न वायु · न जल · न जीवन'), { size: 14, at: 2.2 });
      },
      ['moon'],
    ),
    step(
      'size',
      cap(
        'The Moon is about one-fourth as wide as the Earth. It is about 3,84,000 km away, our nearest neighbour in space.',
        'चंद्रमा का व्यास पृथ्वी के व्यास का लगभग एक चौथाई है। वह लगभग 3,84,000 किमी दूर है और अंतरिक्ष में हमारा निकटतम पड़ोसी है।',
      ),
      d => {
        d.circle([80, 112], 48, { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.3, at: 0.2 });
        d.circle([248, 112], 12, { role: 'ink', stroke: 3, at: 0.8 });
        label(d, [80, 176], cap('Earth', 'पृथ्वी'), { size: 14, at: 1 });
        label(d, [248, 140], cap('Moon', 'चंद्रमा'), { size: 14, at: 1.2 });
        arrow(d, [140, 112], [226, 112], { at: 1.4 });
        label(d, [184, 96], cap('3,84,000 km', '3,84,000 किमी'), { size: 13, at: 1.8 });
      },
      ['moon', 'earth'],
    ),
    step(
      'chandrayaan',
      cap(
        'India sent Chandrayaan-3 to the Moon. Its lander Vikram, carrying the rover Pragyan, landed on 23 August 2023. That day is National Space Day.',
        'भारत ने चंद्रयान-3 भेजा। उसका लैंडर विक्रम, रोवर प्रज्ञान को लेकर, 23 अगस्त 2023 को उतरा। वह दिन राष्ट्रीय अंतरिक्ष दिवस है।',
      ),
      d => {
        d.path([[26, 180], [100, 170], [160, 182], [230, 168], [294, 180]], { role: 'grid', stroke: 2.5, at: 0 });
        d.rect([108, 130], [140, 156], { role: 'ink', stroke: 3, at: 0.6 });
        d.line([108, 156], [98, 172], { role: 'ink', stroke: 3, at: 1 });
        d.line([140, 156], [150, 172], { role: 'ink', stroke: 3, at: 1 });
        d.circle([210, 164], 5, { role: 'ink', stroke: 2.5, at: 1.4 });
        d.rect([196, 148], [224, 158], { role: 'ink', stroke: 2.5, at: 1.4 });
        label(d, [124, 118], cap('lander Vikram', 'लैंडर विक्रम'), { size: 12, at: 1.6 });
        label(d, [212, 136], cap('rover Pragyan', 'रोवर प्रज्ञान'), { size: 12, at: 1.8 });
        label(d, [160, 52], cap('23 August 2023', '23 अगस्त 2023'), { size: 16, at: 2 });
        label(d, [160, 76], FACTS.spaceDay, { size: 14, at: 2.4 });
      },
      ['moon', 'spacecraft'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Asteroids and comets.

const asteroids: Lesson = {
  id: 'science-ch12-asteroids',
  section: 'family',
  title: cap('Asteroids', 'क्षुद्रग्रह'),
  steps: [
    step(
      'rocks',
      cap(
        'Asteroids are small rocky bodies with uneven shapes. Many go round the Sun between the orbits of Mars and Jupiter. This region is the asteroid belt.',
        'क्षुद्रग्रह छोटे चट्टानी पिंड हैं जिनका आकार अनियमित है। अनेक मंगल और बृहस्पति की कक्षाओं के बीच सूर्य की परिक्रमा करते हैं। यह क्षेत्र क्षुद्रग्रह पट्टी है।',
      ),
      d => {
        const c: Pt = [160, 118];
        sunBall(d, c, 14, 0);
        d.circle(c, 40, { role: 'grid', stroke: 2, dash: true, at: 0.2 });
        d.circle(c, 70, { role: 'grid', stroke: 2, dash: true, at: 0.3 });
        d.circle(c, 100, { role: 'grid', stroke: 2, dash: true, at: 0.4 });
        d.circle([c[0] + 40, c[1]], 6, { role: 'accent', stroke: 2.5, at: 0.8 });
        d.circle([c[0] - 100, c[1]], 11, { role: 'ink', stroke: 2.5, at: 0.9 });
        scatter(16, { x0: 0, y0: 0, x1: 360, y1: 1 }, 3).forEach(([a], i) => {
          const ang = (a! / 360) * 2 * Math.PI;
          const rad = 70 + ((i * 7) % 9) - 4;
          d.poly([[c[0] + rad * Math.cos(ang), c[1] + rad * Math.sin(ang) - 3], [c[0] + rad * Math.cos(ang) + 3, c[1] + rad * Math.sin(ang) + 2], [c[0] + rad * Math.cos(ang) - 3, c[1] + rad * Math.sin(ang) + 2]], { role: 'ink', stroke: 2, at: 1.2 + i * 0.05, dur: 0.2 });
        });
        label(d, [c[0] + 40, c[1] + 24], cap('Mars', 'मंगल'), { size: 12, at: 1.2 });
        label(d, [c[0] - 100, c[1] + 28], cap('Jupiter', 'बृहस्पति'), { size: 12, at: 1.2 });
        label(d, [c[0] + 20, c[1] - 78], cap('asteroid belt', 'क्षुद्रग्रह पट्टी'), { size: 13, at: 1.8 });
      },
      ['asteroid', 'asteroids'],
      ck(
        cap('Where is the asteroid belt?', 'क्षुद्रग्रह पट्टी कहाँ है?'),
        [cap('Between Mars and Jupiter', 'मंगल और बृहस्पति के बीच'), cap('Between Earth and Moon', 'पृथ्वी और चंद्रमा के बीच'), cap('Beyond Neptune', 'वरुण के पार')],
        'Between Mars and Jupiter',
        cap('The belt lies between their orbits.', 'पट्टी उनकी कक्षाओं के बीच है।'),
      ),
    ),
  ],
};

const comets: Lesson = {
  id: 'science-ch12-comets',
  section: 'family',
  title: cap('Comets', 'धूमकेतु'),
  steps: [
    step(
      'tail',
      cap(
        'A comet is a visitor with a long tail. It is made of dust, gases, rock pieces and ice. Near the Sun the frozen matter turns to vapour and makes the tail.',
        'धूमकेतु लंबी पूँछ वाला आगंतुक पिंड है। यह धूल, गैसों, पत्थर के टुकड़ों और बर्फ का बना है। सूर्य के पास जमा पदार्थ वाष्प बनकर पूँछ बनाता है।',
      ),
      d => {
        sunBall(d, [50, 70], 20, 0);
        d.circle([180, 130], 8, { role: 'ink', stroke: 3, fill: 'ink', fillOpacity: 0.3, at: 0.6 });
        ([[[174, 134], [262, 176]], [[176, 128], [266, 152]], [[182, 138], [250, 190]]] as Pt[][]).forEach((l, i) => d.line(l[0]!, l[1]!, { role: 'grid', stroke: 2.5, at: 1 + i * 0.2, dur: 0.6 }));
        label(d, [180, 108], cap('comet', 'धूमकेतु'), { size: 15, at: 1.2 });
        label(d, [250, 188], cap('tail of vapour', 'वाष्प की पूँछ'), { size: 13, at: 1.8 });
      },
      ['comets', 'sun'],
      ck(
        cap('What makes the tail of a comet?', 'धूमकेतु की पूँछ किससे बनती है?'),
        [cap('Frozen matter turning to vapour', 'जमे पदार्थ का वाष्प बनना'), cap('Smoke from a rocket', 'रॉकेट का धुआँ'), cap('Light from stars', 'तारों का प्रकाश')],
        'Frozen matter turning to vapour',
        cap('Heat near the Sun turns ice and gases to vapour.', 'सूर्य के पास की गरमी जमे पदार्थ को वाष्प बनाती है।'),
      ),
    ),
    step(
      'halley',
      cap(
        'Halley’s comet comes back every 76 years. It was last seen in 1986. So it will return in 2062.',
        'हेली धूमकेतु हर 76 वर्ष बाद दिखता है। पिछली बार यह 1986 में दिखा था। इसलिए यह 2062 में फिर दिखेगा।',
      ),
      d => {
        d.line([46, 120], [274, 120], { role: 'ink', stroke: 3, at: 0.2 });
        [[60, `${HALLEY.last}`], [260, `${HALLEY.next}`]].forEach(([x, t], i) => {
          d.circle([x as number, 120], 6, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 2, at: 0.6 + i * 0.8 });
          d.text([x as number, 150], t as string, { size: 16, at: 0.8 + i * 0.8 });
        });
        arrow(d, [66, 92], [254, 92], { role: 'primary', at: 1.2, dur: 0.8 });
        label(d, [160, 76], cap('76 years', '76 वर्ष'), { size: 16, at: 2 });
        label(d, [160, 190], cap('Halley’s comet', 'हेली धूमकेतु'), { size: 15, at: 2.4 });
      },
      ['comets'],
    ),
  ],
};

const solarFamily: Lesson = {
  id: 'science-ch12-solar-family',
  section: 'family',
  title: cap('The solar family', 'सौर परिवार'),
  steps: [
    step(
      'members',
      cap(
        'The Sun, eight planets, their moons, and many small bodies like asteroids and comets together make the solar family.',
        'सूर्य, आठ ग्रह, उनके उपग्रह तथा क्षुद्रग्रह और धूमकेतु जैसे अनेक छोटे पिंड मिलकर सौर परिवार बनाते हैं।',
      ),
      d => {
        sunBall(d, [160, 118], 30, 0);
        const items: Array<[Pt, number, Bi]> = [
          [[160, 52], 5, cap('planets', 'ग्रह')],
          [[250, 118], 5, cap('moons', 'उपग्रह')],
          [[160, 190], 5, cap('asteroids', 'क्षुद्रग्रह')],
          [[72, 118], 5, cap('comets', 'धूमकेतु')],
        ];
        items.forEach(([p, r, n], i) => {
          d.circle(p, r, { role: 'ink', stroke: 2.5, at: 0.6 + i * 0.4 });
          d.text([p[0] + (i === 1 ? 0 : 0), p[1] + (i === 0 ? -12 : 20)], n, { size: 13, at: 0.8 + i * 0.4 });
        });
        label(d, [160, 118 + 4], cap('Sun', 'सूर्य'), { size: 13, at: 0.4 });
      },
      ['solar system'],
    ),
    step(
      'reflect',
      cap(
        'The Sun is the biggest and heaviest member and the source of nearly all the energy. The planets and Moon shine by reflecting sunlight.',
        'सूर्य सौर परिवार का सबसे बड़ा और भारी सदस्य है और लगभग सारी ऊर्जा का जनक है। ग्रह और चंद्रमा सूर्य के प्रकाश को परावर्तित करके चमकते हैं।',
      ),
      d => {
        sunBall(d, [56, 110], 30, 0);
        rays(d, [100, 110], [196, 110], 3, { at: 0.8 });
        d.circle([230, 110], 22, { role: 'ink', stroke: 3, at: 1.4 });
        label(d, [230, 156], cap('planet shines by reflecting', 'परावर्तन से चमकता है'), { size: 12, at: 2 });
        label(d, [56, 164], cap('makes its own light', 'अपना प्रकाश बनाता है'), { size: 12, at: 2.2 });
      },
      ['sun', 'planet'],
      ck(
        cap('Which one makes its own light?', 'कौन अपना प्रकाश स्वयं बनाता है?'),
        [cap('The Sun', 'सूर्य'), cap('The Moon', 'चंद्रमा'), cap('The Earth', 'पृथ्वी')],
        'The Sun',
        cap('The Sun is a star. Others reflect its light.', 'सूर्य तारा है। अन्य उसका प्रकाश परावर्तित करते हैं।'),
      ),
    ),
  ],
};

const telescopes: Lesson = {
  id: 'science-ch12-telescope',
  section: 'family',
  title: cap('Telescope', 'दूरदर्शक'),
  steps: [
    step(
      'bigger',
      cap(
        'Some objects can be seen with just eyes. A binocular or a telescope makes them brighter and bigger. It also shows faint objects we cannot see otherwise.',
        'कुछ पिंड केवल आँखों से दिखते हैं। द्विनेत्री दूरबीन या दूरदर्शक उन्हें अधिक चमकदार और बड़ा दिखाता है। यह धुँधले पिंड भी दिखाता है जो आँखों से नहीं दिखते।',
      ),
      d => {
        glyph(d, telescope, { at: [90, 130], size: 52, start: 0.2 });
        arrow(d, [136, 96], [190, 66], { role: 'primary', dash: true, at: 0.8 });
        starDot(d, [210, 56], 3, { at: 1.4 });
        d.circle([260, 70], 14, { role: 'ink', stroke: 3, at: 1.8 });
        label(d, [210, 84], cap('small', 'छोटा'), { size: 12, at: 1.6 });
        label(d, [260, 104], cap('bigger', 'बड़ा'), { size: 12, at: 2 });
        label(d, [160, 200], cap('telescope', 'दूरदर्शक (टेलीस्कोप)'), { size: 15, at: 1 });
      },
      ['telescope'],
    ),
    step(
      'where',
      cap(
        'Planetariums, museums and sky-watching clubs hold night-sky programmes. There you can look at the Moon, planets and stars through a telescope.',
        'नभमंडल (प्लैनेटेरियम), संग्रहालय और खगोल संगठन रात्रि-आकाश दर्शन कार्यक्रम करते हैं। वहाँ दूरदर्शक से चंद्रमा, ग्रह और तारे देख सकते हैं।',
      ),
      d => {
        ground(d);
        glyph(d, telescope, { at: [100, 150], size: 46, start: 0.2 });
        person(d, { at: [180, 196], pose: 'point', look: 'girl', height: 84, start: 0.8 });
        person(d, { at: [220, 196], pose: 'point', look: 'boy', height: 90, start: 1.1 });
        stars(d, [[200, 50], [240, 40], [270, 66]], 3, 1.4, 0.2);
        thing(d, 'moon', { at: [140, 48], size: 14, start: 1.2 });
      },
      ['telescope', 'moon'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 12.4 and 12.5.

const milkyWay: Lesson = {
  id: 'science-ch12-milky-way',
  section: 'galaxy',
  title: cap('Milky Way galaxy', 'मंदाकिनी आकाश गंगा'),
  steps: [
    step(
      'band',
      cap(
        'On a dark night with no Moon, far from city lights, a dim band of light stretches across the sky. This is our galaxy, the Milky Way (Akash Ganga).',
        'चंद्रमा-रहित अँधेरी रात में, शहर की रोशनी से दूर, आकाश में प्रकाश की एक धुँधली पट्टी दिखती है। यह हमारी मंदाकिनी आकाश गंगा है।',
      ),
      d => {
        d.path([[30, 190], [90, 140], [160, 110], [230, 76], [290, 44]], { role: 'grid', stroke: 18, at: 0.2, dur: 1 });
        stars(d, scatter(22, { x0: 130, y0: 50, x1: 290, y1: 130 }, 21), 2, 0.8, 0.04);
        skyline(d, 0);
        label(d, [84, 96], cap('Milky Way', 'आकाश गंगा'), { size: 15, at: 2 });
      },
      ['milky way galaxy', 'galaxy'],
    ),
    step(
      'galaxy',
      cap(
        'A galaxy holds crores to billions of stars. Our solar family is a part of the Milky Way.',
        'एक मंदाकिनी में करोड़ों से अरबों तारे होते हैं। हमारा सौर परिवार आकाश गंगा का ही भाग है।',
      ),
      d => {
        spiralGalaxy(d, [160, 116], 100, 0.2, 2, 16);
        d.circle([204, 138], 3, { role: 'primary', fill: 'primary', fillOpacity: 1, stroke: 1, at: 2 });
        arrow(d, [250, 180], [210, 144], { role: 'primary', at: 2.3, dur: 0.5 });
        label(d, [258, 196], cap('our solar family', 'हमारा सौर परिवार'), { size: 12, at: 2.8 });
      },
      ['galaxy', 'solar system'],
      ck(
        cap('Our solar family is a part of…', 'हमारा सौर परिवार किसका भाग है?'),
        [cap('the Milky Way galaxy', 'मंदाकिनी आकाश गंगा'), cap('Orion', 'ओरायन'), cap('the Moon', 'चंद्रमा')],
        'the Milky Way galaxy',
        cap('We live in the Milky Way.', 'हम आकाश गंगा में रहते हैं।'),
      ),
    ),
  ],
};

const universe: Lesson = {
  id: 'science-ch12-universe',
  section: 'universe',
  title: cap('The universe', 'ब्रह्माण्ड'),
  steps: [
    step(
      'many',
      cap(
        'Beyond our galaxy there are many more galaxies. Together everything is the universe. Scientists study stars, galaxies and the universe.',
        'हमारी मंदाकिनी से परे बहुत सारी मंदाकिनियाँ हैं। सब मिलकर ब्रह्माण्ड हैं। वैज्ञानिक तारों, मंदाकिनियों और ब्रह्माण्ड का अध्ययन करते हैं।',
      ),
      d => {
        spiralGalaxy(d, [90, 100], 44, 0.2, 2, 8);
        spiralGalaxy(d, [220, 90], 36, 0.8, 2, 8);
        spiralGalaxy(d, [160, 170], 34, 1.4, 2, 8);
        stars(d, [[44, 190], [270, 170], [250, 40], [40, 46]], 2, 2, 0.1);
        label(d, [160, 42], cap('universe', 'ब्रह्माण्ड'), { size: 17, at: 2.4 });
      },
      ['universe', 'galaxy', 'cosmos'],
    ),
    step(
      'life',
      cap(
        'Planets have been found around other stars. Scientists have not found life anywhere else yet, but the search goes on.',
        'अन्य तारों की परिक्रमा करते ग्रह मिले हैं। वैज्ञानिकों को अभी तक कहीं और जीवन का प्रमाण नहीं मिला, पर खोज जारी है।',
      ),
      d => {
        starDot(d, [90, 100], 8, { at: 0.2 });
        d.circle([90, 100], 30, { role: 'grid', stroke: 2, dash: true, at: 0.5 });
        d.circle([120, 100], 5, { role: 'ink', stroke: 2.5, at: 1, move: { at: 1.2, dur: 4, rotate: { c: [90, 100], deg: 360 } } });
        label(d, [90, 150], cap('another star + planet', 'अन्य तारा और ग्रह'), { size: 12, at: 1.2 });
        d.text([240, 110], '?', { size: 40, at: 2 });
        label(d, [240, 150], cap('life elsewhere?', 'कहीं और जीवन?'), { size: 13, at: 2.2 });
      },
      ['universe'],
    ),
  ],
};

export const CHAPTER_12: Chapter = {
  subject: 'science',
  number: 12,
  topicId: 'class6.science.12',
  title: { en: 'Beyond Earth', hi: 'पृथ्वी से परे' },
  sections: SECTIONS_12,
  lessons: [
    nubra,
    starsShine,
    orion,
    dippers,
    darkSky,
    sun,
    farStars,
    orbits,
    planetOrder,
    planetFacts,
    telescopes,
    moon,
    asteroids,
    comets,
    solarFamily,
    milkyWay,
    universe,
  ],
};
