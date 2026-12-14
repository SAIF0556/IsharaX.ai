/**
 * Class 6 Science, chapter 11: Nature's Treasures (प्रकृति की अमूल्य संपदा). Book: Class_6_Books/Science/fhcu111.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch11-`. Test: __tests__/lineart/science/chapter11.test.ts.
 *
 * The book's facts the pictures use are the constants below (`AIR`, `WATER_SHARE`, `RENEWABLE`...); the
 * chapter test checks them against the book.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, cap, card, ck, label, leafyPlant, mark, rays, waves, car, hotCup } from '@/lineart/gen/science/ch10-12-draw';
import {
  arrowHead,
  bulb,
  bus,
  chair,
  chilli,
  coal,
  cycle,
  cylinder,
  earthworm,
  factory,
  firkiBlades,
  fuelPump,
  goldRock,
  handAxe,
  phone,
  solarCooker,
  solarPanel,
  stepwell,
  tank,
  tap,
  windBlades,
  windTower,
} from '@/lineart/gen/science/ch11-treasures';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The book's facts.

/** Figure 11.1: what air is made of, out of 100 squares (per cent). */
export const AIR = [
  { gas: cap('Nitrogen', 'नाइट्रोजन'), squares: 78 },
  { gas: cap('Oxygen', 'ऑक्सीजन'), squares: 21 },
  { gas: cap('Others', 'अन्य गैसें'), squares: 1 },
] as const;
export const AIR_TOTAL = AIR.reduce((s, a) => s + a.squares, 0);

/** Activity 11.2: the firki is made from a square of paper of this side (cm). */
export const FIRKI_PAPER_CM = 15;

/** About two thirds of the Earth's surface is covered by water (section 11.2). */
export const WATER_SHARE = { parts: 3, water: 2 };

/** Table 11.1: daily activities where water is wasted, in the book's order. */
export const WASTE_ACTIVITIES: Bi[] = [
  cap('Washing hands', 'हाथ धोना'),
  cap('Washing clothes', 'कपड़े धोना'),
  cap('Washing utensils', 'बर्तन धोना'),
  cap('Bathing', 'नहाना'),
  cap('Cooking', 'खाना पकाना'),
  cap('Gardening', 'बागवानी'),
  cap('Brushing teeth', 'दाँत साफ करना'),
];

/** World Water Day and Van Mahotsav (section 11.2, 11.4). */
export const DAYS = { waterDay: { day: 22, month: cap('March', 'मार्च') }, vanMahotsav: cap('July', 'जुलाई') };

/** The Chipko movement began in the 1970s in Uttarakhand. */
export const CHIPKO_DECADE = 1970;

/** Section 11.7: natural resources, renewable or not (the book's examples). */
export const RENEWABLE: Bi[] = [cap('Air', 'वायु'), cap('Water', 'जल'), cap('Forest', 'वन')];
export const NON_RENEWABLE: Bi[] = [
  cap('Minerals', 'खनिज'),
  cap('Soil', 'मृदा'),
  cap('Rocks', 'चट्टानें'),
  cap('Coal', 'कोयला'),
  cap('Petroleum', 'पेट्रोलियम'),
  cap('Natural gas', 'प्राकृतिक गैस'),
];

/** Section 11.7: things people make (man-made resources), the book's examples. */
export const MAN_MADE: Bi[] = [cap('Bulb', 'बल्ब'), cap('Furniture', 'फर्नीचर'), cap('Solar panel', 'सौर पैनल'), cap('Bicycle', 'साइकिल')];

/** Section 11.6: the fossil fuels. */
export const FOSSIL_FUELS: Bi[] = [cap('Coal', 'कोयला'), cap('Petroleum', 'पेट्रोलियम'), cap('Natural gas', 'प्राकृतिक गैस')];

// ---------------------------------------------------------------------------------------------------
// Sections.

export const SECTIONS_11: Section[] = [
  { id: 'intro', title: cap("At Ajji's village", 'अज्जी का गाँव'), ref: '11' },
  { id: 'air', title: cap('Air', 'वायु'), ref: '11.1' },
  { id: 'water', title: cap('Water', 'जल'), ref: '11.2' },
  { id: 'sun', title: cap('Energy from the Sun', 'सूर्य से ऊर्जा'), ref: '11.3' },
  { id: 'forest', title: cap('Forests', 'वन'), ref: '11.4' },
  { id: 'soil', title: cap('Soil, rocks and minerals', 'मृदा, चट्टानें और खनिज'), ref: '11.5' },
  { id: 'fuel', title: cap('Fossil fuels', 'जीवाश्म ईंधन'), ref: '11.6' },
  { id: 'renew', title: cap('Renewable and non-renewable', 'नवीकरणीय और अनवीकरणीय'), ref: '11.7' },
  { id: 'useful', title: cap('Our useful resources', 'हमारे उपयोगी संसाधन'), ref: '11.8' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures used more than once.

/** A hill line with a few trees (the village by the forest). */
function hills(d: Draw, at: number): void {
  d.path(
    [[16, 150], [60, 110], [100, 135], [150, 90], [200, 130], [250, 100], [304, 140]],
    { role: 'grid', stroke: 2.5, at, dur: 0.8 },
  );
}

/** Wind arrows: short dashed arrows blowing to the right. */
function wind(d: Draw, x: number, ys: number[], at: number, len = 40): void {
  ys.forEach((y, i) => arrow(d, [x, y], [x + len, y], { role: 'primary', dash: true, stroke: 2, head: 6, at: at + i * 0.2 }));
}

/** A row of icons with a label under each, spaced across the picture. */
function iconRow(d: Draw, y: number, items: Array<{ draw: (at: Pt, t: number) => void; name: Bi }>, at: number, every = 0.5, labelDy = 34): void {
  const n = items.length;
  const gap = 264 / n;
  items.forEach((it, i) => {
    const x = 28 + gap * (i + 0.5);
    const t = at + i * every;
    it.draw([x, y], t);
    label(d, [x, y + labelDy], it.name, { at: t + 0.2, size: 13 });
  });
}

/** A firki on a stick: the blades turn `turns` times from `at` for `dur` seconds. */
function firki(d: Draw, c: Pt, size: number, at: number, dur: number, turns: number): void {
  d.line([c[0], c[1]], [c[0], c[1] + size * 2.2], { role: 'ink', stroke: 3, at });
  glyph(d, firkiBlades, { at: c, size, start: at, move: { at: at + 0.6, dur, rotate: { c, deg: 360 * turns } } });
}

/** A windmill with its tower foot on `foot`; the blades turn. */
function windmill(d: Draw, foot: Pt, h: number, at: number, turnDur: number): void {
  const hub: Pt = [foot[0], foot[1] - h];
  glyph(d, windTower, { at: [foot[0], foot[1] - h / 2], size: h / 2, start: at });
  glyph(d, windBlades, { at: hub, size: h * 0.55, start: at + 0.2, move: { at: at + 0.6, dur: turnDur, rotate: { c: hub, deg: 360 } } });
}

/** A cloud with rain lines falling. */
function rainCloud(d: Draw, c: Pt, at: number): void {
  thing(d, 'cloud', { at: c, size: 26, start: at });
  for (let i = 0; i < 4; i++) {
    const x = c[0] - 18 + i * 12;
    d.line([x, c[1] + 22], [x - 4, c[1] + 36], { role: 'primary', stroke: 2, at: at + 0.3 + i * 0.1 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Intro.

const village: Lesson = {
  id: 'science-ch11-village',
  section: 'intro',
  title: cap("Ajji's village", 'अज्जी का गाँव'),
  steps: [
    step(
      'holiday',
      cap(
        'Bhumi and Surya visit Ajji (grandmother) in the holidays. Her village is near a forest of the Western Ghats. The air is fresh and cool.',
        'छुट्टियों में भूमि और सूर्या अज्जी (दादी) के घर जाते हैं। उनका गाँव पश्चिमी घाट के जंगल के किनारे है। वहाँ की हवा ताजी और ठंडी है।',
      ),
      d => {
        hills(d, 0);
        thing(d, 'sun', { at: [270, 48], size: 18, start: 0.4 });
        thing(d, 'tree', { at: [40, 196], size: 26, start: 0.6 });
        thing(d, 'tree', { at: [282, 196], size: 24, start: 0.7 });
        thing(d, 'hut', { at: [232, 196], size: 30, start: 0.9 });
        ground(d);
        person(d, { at: [100, 196], pose: 'wave', look: 'woman', height: 112, start: 1.3 });
        person(d, { at: [145, 196], pose: 'walk', look: 'girl', height: 86, start: 1.6, facing: 'left' });
        person(d, { at: [178, 196], pose: 'walk', look: 'boy', height: 90, start: 1.8, facing: 'left' });
        label(d, [100, 64], cap('Ajji', 'अज्जी'), { at: 2.2, size: 15 });
      },
      ['forest', 'air'],
    ),
    step(
      'treasures',
      cap(
        "Ajji says nature has many treasures. Fresh air, fertile soil, sunlight, water and trees. Life on Earth is not possible without them.",
        'अज्जी कहती हैं, प्रकृति में अनेक संपदाएँ हैं— शुद्ध वायु, उपजाऊ मृदा, धूप, जल और पेड़। इनके बिना पृथ्वी पर जीवन संभव नहीं है।',
      ),
      d => {
        iconRow(
          d,
          100,
          [
            { name: cap('air', 'वायु'), draw: (p, t) => wind(d, p[0] - 20, [p[1] - 14, p[1], p[1] + 14], t, 38) },
            { name: cap('water', 'जल'), draw: (p, t) => thing(d, 'water', { at: p, size: 22, start: t }) },
            { name: cap('sunlight', 'धूप'), draw: (p, t) => thing(d, 'sun', { at: p, size: 22, start: t }) },
            { name: cap('soil', 'मृदा'), draw: (p, t) => thing(d, 'plant', { at: p, size: 22, start: t }) },
            { name: cap('trees', 'पेड़'), draw: (p, t) => thing(d, 'tree', { at: [p[0], p[1] + 22], size: 22, start: t }) },
          ],
          0,
          0.6,
          44,
        );
        label(d, [160, 40], cap("Nature's treasures", 'प्रकृति की संपदाएँ'), { size: 17, at: 3.2 });
      },
      ['air', 'water', 'soil', 'sun'],
      ck(
        cap('Which is a treasure of nature?', 'इनमें से प्रकृति की संपदा कौन-सी है?'),
        [cap('A plastic toy', 'प्लास्टिक का खिलौना'), cap('Fresh air', 'शुद्ध वायु'), cap('A car', 'कार')],
        'Fresh air',
        cap('Air comes from nature. People make toys and cars.', 'वायु प्रकृति से मिलती है। खिलौने और कार मनुष्य बनाते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 11.1 Air.

const breathing: Lesson = {
  id: 'science-ch11-breathing',
  section: 'air',
  title: cap('We need oxygen', 'हमें ऑक्सीजन चाहिए'),
  steps: [
    step(
      'deep',
      cap(
        'Ajji does a breathing exercise. She breathes in deeply and breathes out slowly. Bhumi and Surya do it too.',
        'अज्जी श्वास-संबंधी व्यायाम करती हैं। वे गहरी श्वास लेती हैं और धीरे-धीरे छोड़ती हैं। भूमि और सूर्या भी ऐसा करते हैं।',
      ),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'sitCrossed', look: 'woman', height: 120 });
        front(d, { at: [180, 196], pose: 'sitCrossed', look: 'girl', height: 96, start: 0.3 });
        front(d, { at: [256, 196], pose: 'sitCrossed', look: 'boy', height: 96, start: 0.5 });
        arrow(d, [128, 76], [92, 92], { role: 'primary', at: 1.2 });
        label(d, [150, 66], cap('breathe in', 'श्वास लेना'), { at: 1.2, size: 13 });
        arrow(d, [92, 104], [128, 120], { role: 'accent', dash: true, at: 2.4 });
        label(d, [150, 134], cap('breathe out', 'श्वास छोड़ना'), { at: 2.4, size: 13 });
      },
      ['breathe', 'air', 'lungs'],
    ),
    step(
      'hold',
      cap(
        'Hold your breath. It soon feels hard. The air we breathe in has oxygen. Our body needs oxygen to work. Do not hold it till you feel unwell.',
        'श्वास रोककर देखो। जल्दी ही कठिन लगता है। श्वास में ली गई वायु में ऑक्सीजन होती है। शरीर को ऑक्सीजन चाहिए। असहज लगने तक श्वास मत रोको।',
      ),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'stand', look: 'boy', height: 116 });
        d.circle([90, 104], 15, { role: 'accent', stroke: 2, dash: true, at: 0.6 });
        label(d, [90, 64], cap('holding breath', 'श्वास रोकना'), { at: 0.8, size: 13 });
        card(d, 170, 70, 116, 70, { at: 1.4 });
        label(d, [228, 98], cap('air has', 'वायु में है'), { at: 1.6, size: 13 });
        label(d, [228, 122], cap('oxygen', 'ऑक्सीजन'), { at: 1.9, size: 17, role: 'primary' });
        arrow(d, [228, 142], [228, 176], { at: 2.4 });
        label(d, [228, 190], cap('body works', 'शरीर काम करता है'), { at: 2.6, size: 13 });
      },
      ['oxygen', 'breathe'],
      ck(
        cap('We cannot live even a few moments without…', 'हम कुछ क्षण भी किसके बिना जीवित नहीं रह सकते?'),
        [cap('Food', 'भोजन'), cap('Oxygen', 'ऑक्सीजन'), cap('Water', 'जल')],
        'Oxygen',
        cap('We can live some days without food or water, but not without oxygen.', 'भोजन या जल के बिना कुछ दिन रह सकते हैं, पर ऑक्सीजन के बिना नहीं।'),
      ),
    ),
  ],
};

/** The 100 squares of figure 11.1: which gas each square belongs to, filled row by row. */
export function airSquares(): number[] {
  const out: number[] = [];
  AIR.forEach((a, gi) => {
    for (let i = 0; i < a.squares; i++) {
      out.push(gi);
    }
  });
  return out;
}

const airMix: Lesson = {
  id: 'science-ch11-air-mix',
  section: 'air',
  title: cap('What air is made of', 'वायु का संघटन'),
  steps: [
    step(
      'hundred',
      cap(
        `Air is a mixture of gases. Here are ${AIR_TOTAL} squares. Each square is 1 part of ${AIR_TOTAL}: 1 per cent (1%).`,
        `वायु विभिन्न गैसों का मिश्रण है। यहाँ ${AIR_TOTAL} वर्ग हैं। हर वर्ग ${AIR_TOTAL} में से 1 भाग है, यानी 1 प्रतिशत (1%)।`,
      ),
      d => {
        const s = 15;
        for (let r = 0; r <= 10; r++) {
          d.line([40, 30 + r * s], [40 + 10 * s, 30 + r * s], { role: 'grid', stroke: 1.5, at: r * 0.08 });
          d.line([40 + r * s, 30], [40 + r * s, 30 + 10 * s], { role: 'grid', stroke: 1.5, at: r * 0.08 });
        }
        label(d, [250, 96], cap(`${AIR_TOTAL} squares`, `${AIR_TOTAL} वर्ग`), { at: 1.2, size: 16 });
        label(d, [250, 124], cap('= 100%', '= 100%'), { at: 1.6, size: 16 });
      },
      ['air', 'gas', 'percentage'],
    ),
    step(
      'gases',
      cap(
        `Nitrogen fills ${AIR[0].squares} squares (${AIR[0].squares}%). Oxygen fills ${AIR[1].squares} (${AIR[1].squares}%). Argon, carbon dioxide and other gases fill ${AIR[2].squares} (${AIR[2].squares}%).`,
        `नाइट्रोजन ${AIR[0].squares} वर्ग (${AIR[0].squares}%) भरती है। ऑक्सीजन ${AIR[1].squares} वर्ग (${AIR[1].squares}%)। आर्गन, कार्बन डाइऑक्साइड आदि अन्य गैसें ${AIR[2].squares} वर्ग (${AIR[2].squares}%)।`,
      ),
      d => {
        const s = 15;
        const sq = airSquares();
        sq.forEach((g, i) => {
          const x = 40 + (i % 10) * s;
          const y = 30 + Math.floor(i / 10) * s;
          const t = g === 0 ? 0.2 : g === 1 ? 2 : 3.4;
          if (g === 0) {
            d.rect([x, y], [x + s, y + s], { role: 'grid', stroke: 1, fill: 'primary', fillOpacity: 0.25, at: t, dur: 0.6 });
          } else if (g === 1) {
            d.rect([x, y], [x + s, y + s], { role: 'grid', stroke: 1, fill: 'accent', fillOpacity: 0.55, at: t, dur: 0.6 });
            d.line([x + 3, y + s - 3], [x + s - 3, y + 3], { role: 'ink', stroke: 1.5, at: t, dur: 0.6 });
          } else {
            d.rect([x, y], [x + s, y + s], { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 0.8, at: t, dur: 0.6 });
          }
        });
        // Legend: a sample square, the name and the count.
        const rows: Array<[number, number]> = [[0, 0.8], [1, 2.6], [2, 3.8]];
        rows.forEach(([g, t], k) => {
          const y = 52 + k * 48;
          const a = AIR[g as 0 | 1 | 2];
          if (g === 0) {
            d.rect([206, y - 8], [220, y + 6], { role: 'grid', stroke: 1, fill: 'primary', fillOpacity: 0.25, at: t });
          } else if (g === 1) {
            d.rect([206, y - 8], [220, y + 6], { role: 'grid', stroke: 1, fill: 'accent', fillOpacity: 0.55, at: t });
            d.line([209, y + 3], [217, y - 5], { role: 'ink', stroke: 1.5, at: t });
          } else {
            d.rect([206, y - 8], [220, y + 6], { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 0.8, at: t });
          }
          label(d, [228, y - 2], a.gas, { at: t, size: 14, anchor: 'start' });
          label(d, [228, y + 18], cap(`${a.squares}%`, `${a.squares}%`), { at: t + 0.2, size: 15, anchor: 'start' });
        });
      },
      ['nitrogen', 'oxygen', 'argon', 'carbon dioxide'],
      ck(
        cap('Which gas fills the most squares?', 'कौन-सी गैस सबसे अधिक वर्ग भरती है?'),
        AIR.map(a => a.gas),
        AIR.reduce((m, a) => (a.squares > m.squares ? a : m)).gas.en,
        cap(`Nitrogen fills ${AIR[0].squares} of ${AIR_TOTAL} squares.`, `नाइट्रोजन ${AIR_TOTAL} में से ${AIR[0].squares} वर्ग भरती है।`),
      ),
    ),
  ],
};

const windLesson: Lesson = {
  id: 'science-ch11-wind',
  section: 'air',
  title: cap('Wind and the firki', 'पवन और फिरकी'),
  steps: [
    step(
      'feel',
      cap(
        'Leaves rustle. Clothes on a rope sway. Pages of a book flutter. Moving air is called wind.',
        'पत्तियाँ सरसराती हैं। रस्सी पर कपड़े हिलते हैं। पुस्तक के पन्ने फड़फड़ाते हैं। चलती हुई वायु को पवन कहते हैं।',
      ),
      d => {
        ground(d);
        thing(d, 'tree', { at: [60, 196], size: 34 });
        d.line([130, 90], [290, 90], { role: 'ink', stroke: 2, at: 0.3 });
        d.line([130, 90], [130, 196], { role: 'ink', stroke: 2.5, at: 0.3 });
        d.line([290, 90], [290, 196], { role: 'ink', stroke: 2.5, at: 0.3 });
        [160, 210, 255].forEach((x, i) => {
          d.poly([[x - 14, 90], [x + 14, 90], [x + 20, 130], [x - 8, 128]], {
            role: 'ink',
            stroke: 2,
            fill: 'tint',
            fillOpacity: 0.4,
            at: 0.6 + i * 0.2,
            move: { at: 1.6, dur: 1.5, rotate: { c: [x, 90], deg: -14 } },
          });
        });
        wind(d, 92, [60, 150], 1.2, 30);
        wind(d, 146, [150, 172], 1.4, 110);
        label(d, [210, 56], cap('wind', 'पवन'), { at: 1.8, size: 17, role: 'primary' });
      },
      ['wind', 'air'],
    ),
    step(
      'make',
      cap(
        `Make a firki. Take a square of paper ${FIRKI_PAPER_CM} cm by ${FIRKI_PAPER_CM} cm. Cut from each corner toward the middle. Fold every other tip to the centre and pin it to a stick.`,
        `फिरकी बनाओ। ${FIRKI_PAPER_CM} cm × ${FIRKI_PAPER_CM} cm का वर्गाकार कागज लो। हर कोने से बीच की ओर काटो। एक-एक छोड़कर नोकें बीच में मोड़ो और डंडी पर पिन लगाओ।`,
      ),
      d => {
        const c: Pt = [90, 110];
        const h = 58;
        d.rect([c[0] - h, c[1] - h], [c[0] + h, c[1] + h], { role: 'ink', stroke: 2.5 });
        label(d, [c[0], c[1] + h + 18], cap(`${FIRKI_PAPER_CM} cm`, `${FIRKI_PAPER_CM} cm`), { at: 0.3, size: 13 });
        ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as Pt[]).forEach(([sx, sy], i) => {
          d.line([c[0] + sx * h, c[1] + sy * h], [c[0] + sx * 14, c[1] + sy * 14], { role: 'accent', stroke: 2, dash: true, at: 0.8 + i * 0.3 });
        });
        thing(d, 'scissors', { at: [176, 60], size: 16, start: 0.8 });
        arrow(d, [168, 110], [204, 110], { at: 2.4 });
        firki(d, [252, 96], 34, 2.8, 0.1, 0);
      },
      ['paper', 'wind'],
    ),
    step(
      'spin',
      cap(
        'Hold the firki and run, or blow on it. It turns round and round. The wind turns the firki.',
        'फिरकी पकड़कर दौड़ो या उस पर फूँक मारो। वह घूमती है। फिरकी को पवन घुमाती है।',
      ),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'run', look: 'girl', height: 100 });
        firki(d, [140, 100], 22, 0.3, 4, 4);
        wind(d, 186, [88, 104, 120], 0.6, 36);
        label(d, [210, 64], cap('wind', 'पवन'), { at: 1, size: 15, role: 'primary' });
      },
      ['wind'],
      ck(
        cap('What turns the firki?', 'फिरकी को कौन घुमाता है?'),
        [cap('The stick', 'डंडी'), cap('The wind', 'पवन'), cap('The pin', 'पिन')],
        'The wind',
        cap('Moving air, the wind, pushes the blades round.', 'चलती हुई वायु, यानी पवन, पंखों को घुमाती है।'),
      ),
    ),
    step(
      'windmill',
      cap(
        'A windmill works like a firki. Wind turns its blades. Windmills grind flour, lift water from wells and make electricity.',
        'पवनचक्की फिरकी की तरह काम करती है। पवन उसके पंखों को घुमाती है। पवनचक्की से आटा पीसा जाता है, कुएँ से पानी खींचा जाता है और बिजली बनती है।',
      ),
      d => {
        ground(d);
        windmill(d, [70, 196], 110, 0, 5);
        windmill(d, [160, 196], 96, 0.3, 5.5);
        windmill(d, [248, 196], 84, 0.6, 6);
        wind(d, 30, [40, 56], 0.8, 30);
        label(d, [160, 222], cap('a windmill farm', 'पवनचक्की फार्म'), { at: 1.4, size: 14 });
      },
      ['windmill', 'wind energy', 'electricity'],
      ck(
        cap('What can a windmill make?', 'पवनचक्की से क्या बनाया जा सकता है?'),
        [cap('Electricity', 'बिजली'), cap('Rain', 'वर्षा'), cap('Soil', 'मृदा')],
        'Electricity',
        cap('The turning blades run a machine that makes electricity.', 'घूमते पंखे एक मशीन चलाते हैं जो बिजली बनाती है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 11.2 Water.

const waterUses: Lesson = {
  id: 'science-ch11-water-uses',
  section: 'water',
  title: cap('Water and its sources', 'जल और उसके स्रोत'),
  steps: [
    step(
      'uses',
      cap(
        'We need water to drink, to cook, to bathe, to wash clothes and to clean. Water also grows crops and runs factories.',
        'हमें पीने, खाना बनाने, नहाने, कपड़े धोने और सफाई के लिए जल चाहिए। फसलें उगाने और उद्योगों में भी जल लगता है।',
      ),
      d => {
        iconRow(
          d,
          96,
          [
            { name: cap('drink', 'पीना'), draw: (p, t) => thing(d, 'glass', { at: p, size: 20, start: t }) },
            { name: cap('cook', 'खाना बनाना'), draw: (p, t) => glyph(d, hotCup, { at: p, size: 20, start: t }) },
            { name: cap('bathe', 'नहाना'), draw: (p, t) => thing(d, 'bucket', { at: p, size: 20, start: t }) },
            { name: cap('crops', 'फसलें'), draw: (p, t) => thing(d, 'plant', { at: p, size: 22, start: t }) },
            { name: cap('factory', 'उद्योग'), draw: (p, t) => glyph(d, factory, { at: p, size: 20, start: t }) },
          ],
          0,
          0.5,
          40,
        );
        [0, 1, 2, 3, 4].forEach(i => thing(d, 'drop', { at: [28 + (264 / 5) * (i + 0.5), 46], size: 8, start: 2.8 + i * 0.1 }));
      },
      ['water', 'drinking water', 'bath'],
    ),
    step(
      'two-thirds',
      cap(
        `About ${WATER_SHARE.water} of every ${WATER_SHARE.parts} parts of the Earth's surface is water. Most of it is in oceans and seas. That water is salty.`,
        `पृथ्वी की सतह का लगभग दो-तिहाई भाग जल से घिरा है। अधिकांश जल महासागरों और समुद्रों में है। यह जल नमकीन (लवणीय) है।`,
      ),
      d => {
        const x0 = 40;
        const w = 240;
        const part = w / WATER_SHARE.parts;
        for (let i = 0; i < WATER_SHARE.parts; i++) {
          const isWater = i < WATER_SHARE.water;
          d.rect([x0 + i * part, 70], [x0 + (i + 1) * part, 130], {
            role: 'ink',
            stroke: 2.5,
            fill: isWater ? 'primary' : 'tint',
            fillOpacity: isWater ? 0.3 : 0.5,
            at: 0.3 + i * 0.4,
          });
          if (isWater) {
            waves(d, x0 + i * part + 10, x0 + (i + 1) * part - 10, 100, { at: 0.6 + i * 0.4 });
          }
          label(d, [x0 + (i + 0.5) * part, 152], isWater ? cap('water', 'जल') : cap('land', 'स्थल'), { at: 0.6 + i * 0.4, size: 14 });
        }
        label(d, [x0 + part, 50], cap(`${WATER_SHARE.water} of ${WATER_SHARE.parts} parts`, `${WATER_SHARE.parts} में से ${WATER_SHARE.water} भाग`), { at: 1.8, size: 15 });
        label(d, [x0 + part, 184], cap('mostly salty sea water', 'अधिकांश नमकीन समुद्री जल'), { at: 2.6, size: 13 });
      },
      ['water', 'ocean', 'salt'],
      ck(
        cap('Why can we not drink sea water?', 'हम समुद्र का जल क्यों नहीं पी सकते?'),
        [cap('It is salty', 'यह नमकीन है'), cap('It is too cold', 'यह बहुत ठंडा है'), cap('It is too little', 'यह बहुत कम है')],
        'It is salty',
        cap('Sea water is salty. We need fresh water for drinking and farming.', 'समुद्री जल नमकीन है। पीने और खेती के लिए मृदु जल चाहिए।'),
      ),
    ),
    step(
      'fresh',
      cap(
        'Fresh water is in ice and snow, rivers, lakes, and under the ground. We get it easily from ponds, rivers, lakes and wells.',
        'मृदु (अलवणीय) जल बर्फ और हिम में, नदियों और झीलों में तथा भूमि के नीचे भू-जल के रूप में है। तालाब, नदी, झील और कुएँ से यह सहजता से मिलता है।',
      ),
      d => {
        thing(d, 'mountain', { at: [70, 120], size: 40 });
        d.path([[52, 92], [62, 86], [70, 94], [78, 86], [86, 92]], { role: 'grid', stroke: 2, at: 0.3 });
        label(d, [70, 60], cap('snow', 'हिम'), { at: 0.4, size: 13 });
        d.path([[90, 124], [130, 136], [150, 160], [200, 170]], { role: 'primary', stroke: 4, at: 0.8, dur: 0.8 });
        label(d, [130, 118], cap('river', 'नदी'), { at: 1, size: 13 });
        d.circle([242, 160], 4, { role: 'ink', stroke: 0, at: 1.4 });
        d.rect([226, 140], [258, 176], { role: 'ink', stroke: 2.5, at: 1.4 });
        d.line([226, 140], [242, 124], { role: 'ink', stroke: 2, at: 1.5 });
        d.line([258, 140], [242, 124], { role: 'ink', stroke: 2, at: 1.5 });
        label(d, [242, 112], cap('well', 'कुआँ'), { at: 1.6, size: 13 });
        ground(d, 180);
        waves(d, 50, 270, 200, { at: 2, dash: true });
        label(d, [160, 222], cap('groundwater', 'भू-जल'), { at: 2.2, size: 13 });
        d.line([242, 176], [242, 198], { role: 'ink', stroke: 2, dash: true, at: 2.3 });
      },
      ['river', 'lake', 'well', 'groundwater'],
    ),
  ],
};

const saveWater: Lesson = {
  id: 'science-ch11-save-water',
  section: 'water',
  title: cap('Do not waste water', 'जल व्यर्थ न करें'),
  steps: [
    step(
      'tap',
      cap(
        'Water is wasted when the tap runs while we brush our teeth. Close the tap. Use a mug. Get leaks fixed.',
        'दाँत साफ करते समय नल खुला रहे तो जल व्यर्थ होता है। नल बंद करो। मग का उपयोग करो। रिसाव ठीक करवाओ।',
      ),
      d => {
        d.line([160, 30], [160, 196], { role: 'grid', stroke: 1.5, dash: true });
        glyph(d, tap, { at: [80, 70], size: 30, start: 0.2 });
        for (let i = 0; i < 5; i++) {
          thing(d, 'drop', { at: [94, 104 + i * 18], size: 6, start: 0.6 + i * 0.15 });
        }
        mark(d, [80, 186], false, { at: 1.6 });
        label(d, [80, 216], cap('tap left open', 'खुला नल'), { at: 1.6, size: 13 });
        glyph(d, tap, { at: [240, 70], size: 30, start: 2 });
        thing(d, 'glass', { at: [254, 130], size: 18, start: 2.4 });
        mark(d, [240, 186], true, { at: 2.8 });
        label(d, [240, 216], cap('tap closed, use a mug', 'नल बंद, मग से'), { at: 2.8, size: 13 });
      },
      ['water', 'conservation'],
      ck(
        cap('Which saves water while brushing?', 'दाँत साफ करते समय जल कैसे बचेगा?'),
        [cap('Keep the tap running', 'नल खुला रखो'), cap('Close the tap, use a mug', 'नल बंद करो, मग लो')],
        'Close the tap, use a mug',
        cap('A closed tap wastes no water.', 'बंद नल से जल व्यर्थ नहीं होता।'),
      ),
    ),
    step(
      'polluted',
      cap(
        'People throw plastic bags and waste into rivers. Waste from homes and factories mixes with water. Polluted water is not fit for living things.',
        'लोग नदियों में प्लास्टिक थैलियाँ और कचरा फेंकते हैं। घरों और उद्योगों का अपशिष्ट जल में मिलता है। प्रदूषित जल सजीवों के उपयोग के योग्य नहीं है।',
      ),
      d => {
        glyph(d, factory, { at: [60, 112], size: 34 });
        d.path([[82, 140], [110, 140], [110, 160]], { role: 'ink', stroke: 4, at: 0.6 });
        waves(d, 30, 290, 166, { at: 0.2 });
        waves(d, 30, 290, 186, { at: 0.3 });
        ([[150, 160], [200, 172], [250, 160]] as Pt[]).forEach(([x, y], i) => {
          d.poly([[x - 9, y - 10], [x + 9, y - 10], [x + 7, y + 6], [x - 7, y + 6]], { role: 'ink', stroke: 2, dash: true, at: 1 + i * 0.3 });
        });
        d.path([[110, 162], [120, 172], [114, 182]], { role: 'accent', stroke: 3, at: 1 });
        label(d, [200, 120], cap('plastic and waste', 'प्लास्टिक और कचरा'), { at: 1.8, size: 13 });
        arrow(d, [200, 128], [200, 150], { at: 1.9 });
        label(d, [160, 216], cap('polluted water', 'प्रदूषित जल'), { at: 2.4, size: 15 });
        animal(d, 'fish', { at: [80, 182], scale: 1, start: 2.6 });
      },
      ['water pollution', 'pollution'],
    ),
    step(
      'far',
      cap(
        'Fresh water is limited. In many places people walk far to fetch drinking water. So we must save water and keep it clean.',
        'मृदु जल सीमित है। कई स्थानों पर लोग पीने का पानी लाने के लिए बहुत दूर चलते हैं। इसलिए जल का संरक्षण करें और इसे स्वच्छ रखें।',
      ),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'walk', look: 'woman', height: 110, move: { at: 0.5, dur: 3, translate: [150, 0] } });
        thing(d, 'pot', { at: [72, 76], size: 12, move: { at: 0.5, dur: 3, translate: [150, 0] } });
        thing(d, 'pot', { at: [96, 140], size: 11, move: { at: 0.5, dur: 3, translate: [150, 0] } });
        d.line([40, 214], [280, 214], { role: 'grid', stroke: 2, dash: true, at: 0.5, dur: 3 });
        label(d, [160, 40], cap('a long walk for water', 'पानी के लिए लंबी दूरी'), { at: 1, size: 14 });
        d.circle([290, 186], 8, { role: 'ink', stroke: 2.5, at: 0.2 });
      },
      ['water', 'conservation', 'drinking water'],
    ),
  ],
};

const harvest: Lesson = {
  id: 'science-ch11-harvest',
  section: 'water',
  title: cap('Rainwater harvesting', 'वर्षा जल संचयन'),
  steps: [
    step(
      'roof',
      cap(
        'Many buildings collect rainwater from the roof and store it in a tank for later. This is called rainwater harvesting.',
        'कई भवनों में छत से वर्षा का जल इकट्ठा करके टंकी में संग्रहित किया जाता है, ताकि बाद में काम आए। इसे वर्षा जल संचयन कहते हैं।',
      ),
      d => {
        ground(d);
        rainCloud(d, [110, 40], 0);
        rainCloud(d, [190, 34], 0.3);
        thing(d, 'house', { at: [130, 196], size: 56, start: 0.8 });
        d.path([[188, 100], [214, 100], [214, 150], [240, 150]], { role: 'ink', stroke: 3, at: 1.6, dur: 0.6 });
        thing(d, 'drop', { at: [214, 124], size: 6, start: 2, move: { at: 2.2, dur: 0.8, translate: [0, 22] } });
        glyph(d, tank, { at: [262, 172], size: 24, start: 2.2 });
        label(d, [262, 136], cap('tank', 'टंकी'), { at: 2.6, size: 13 });
      },
      ['rainwater harvesting', 'rain', 'water'],
      ck(
        cap('Where does the stored water come from?', 'टंकी में जल कहाँ से आता है?'),
        [cap('From the rain on the roof', 'छत पर गिरी वर्षा से'), cap('From the sea', 'समुद्र से'), cap('From a factory', 'उद्योग से')],
        'From the rain on the roof',
        cap('Rain falls on the roof and a pipe carries it to the tank.', 'वर्षा छत पर गिरती है और पाइप उसे टंकी तक ले जाता है।'),
      ),
    ),
    step(
      'bawri',
      cap(
        'In Rajasthan and Gujarat people built stepwells (bawri). They collect rain and water that seeps in from nearby lakes and rivers.',
        'राजस्थान और गुजरात में पानी की कमी के कारण बावड़ी बनाई गईं। इनमें वर्षा का जल और आस-पास की झीलों, नदियों से रिसकर आया जल इकट्ठा होता है।',
      ),
      d => {
        ground(d, 70);
        glyph(d, stepwell, { at: [160, 140], size: 80, start: 0.3 });
        rainCloud(d, [70, 30], 1);
        arrow(d, [40, 110], [96, 160], { role: 'primary', dash: true, at: 1.6 });
        arrow(d, [280, 110], [224, 160], { role: 'primary', dash: true, at: 1.8 });
        label(d, [262, 54], cap('stepwell', 'बावड़ी'), { at: 1.2, size: 15 });
        label(d, [160, 232], cap('water seeps in', 'जल रिसकर आता है'), { at: 2.2, size: 13 });
      },
      ['rainwater harvesting', 'well'],
    ),
    step(
      'day',
      cap(
        `World Water Day is on ${DAYS.waterDay.day} ${DAYS.waterDay.month.en} every year. It reminds us that water is precious.`,
        `हर वर्ष ${DAYS.waterDay.day} ${DAYS.waterDay.month.hi} को विश्व जल दिवस मनाया जाता है। यह याद दिलाता है कि जल अमूल्य है।`,
      ),
      d => {
        d.rect([100, 50], [220, 180], { role: 'ink', stroke: 3 });
        d.rect([100, 50], [220, 84], { role: 'ink', stroke: 3, fill: 'accent', fillOpacity: 0.3, at: 0.2 });
        label(d, [160, 72], DAYS.waterDay.month, { at: 0.4, size: 16 });
        label(d, [160, 142], cap(`${DAYS.waterDay.day}`, `${DAYS.waterDay.day}`), { at: 0.8, size: 40 });
        thing(d, 'drop', { at: [250, 120], size: 16, start: 1.4 });
      },
      ['water', 'day'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 11.3 Energy from the Sun.

const sunEnergy: Lesson = {
  id: 'science-ch11-sun-energy',
  section: 'sun',
  title: cap('The Sun gives energy', 'सूर्य से ऊर्जा'),
  steps: [
    step(
      'chillies',
      cap(
        "Bhumi and Surya help Ajji dry chillies in the hot sun. The Sun's heat dries them. Clothes dry in the sun too.",
        'भूमि और सूर्या कड़ी धूप में अज्जी को मिर्च सुखाने में मदद करते हैं। सूर्य की गरमी उन्हें सुखाती है। कपड़े भी धूप में सूखते हैं।',
      ),
      d => {
        thing(d, 'sun', { at: [270, 46], size: 22 });
        rays(d, [244, 70], [200, 130], 3, { at: 0.4 });
        ground(d);
        thing(d, 'mat', { at: [170, 196], size: 60, start: 0.6 });
        [130, 150, 170, 190, 210].forEach((x, i) => glyph(d, chilli, { at: [x, 184], size: 9, start: 1 + i * 0.12, rotate: i * 25 }));
        person(d, { at: [60, 196], pose: 'squat', look: 'girl', height: 96, start: 0.3 });
        label(d, [170, 150], cap('chillies drying', 'सूखती मिर्चें'), { at: 1.8, size: 13 });
      },
      ['sun', 'heat', 'chilli', 'dry'],
    ),
    step(
      'cow',
      cap(
        'A cow eats grass. Grass needs sunlight to grow. So the energy of the cow also comes from the Sun.',
        'गाय घास खाती है। घास को बढ़ने के लिए सूर्य का प्रकाश चाहिए। इसलिए गाय को ऊर्जा भी सूर्य से ही मिलती है।',
      ),
      d => {
        thing(d, 'sun', { at: [50, 56], size: 22 });
        label(d, [50, 98], cap('Sun', 'सूर्य'), { at: 0.2, size: 13 });
        arrow(d, [80, 64], [126, 64], { at: 0.6 });
        ([0, 1, 2, 3, 4] as const).forEach(i => d.path([[136 + i * 8, 80], [140 + i * 8, 52]], { role: 'primary', stroke: 2.5, at: 0.9 + i * 0.05 }));
        label(d, [152, 98], cap('grass', 'घास'), { at: 1, size: 13 });
        arrow(d, [180, 64], [222, 64], { at: 1.4 });
        animal(d, 'cow', { at: [262, 92], scale: 0.7, start: 1.6 });
        label(d, [262, 112], cap('cow', 'गाय'), { at: 1.8, size: 13 });
        label(d, [160, 160], cap('The Sun is the main source of energy', 'सूर्य ऊर्जा का मुख्य स्रोत है'), { at: 2.4, size: 14 });
      },
      ['sun', 'grass', 'cow', 'energy'],
      ck(
        cap('Where does the energy for the cow first come from?', 'गाय की ऊर्जा सबसे पहले कहाँ से आती है?'),
        [cap('The Sun', 'सूर्य'), cap('The water', 'जल'), cap('The soil', 'मृदा')],
        'The Sun',
        cap('Grass grows with sunlight and the cow eats the grass.', 'घास धूप से बढ़ती है और गाय घास खाती है।'),
      ),
    ),
    step(
      'plants',
      cap(
        'Sunlight helps plants make food. Animals eat plants. We get food from plants and animals. The Sun gives heat and light to all living things.',
        'सूर्य का प्रकाश पौधों को भोजन बनाने में मदद करता है। जंतु पौधे खाते हैं। हमें पौधों और जंतुओं से भोजन मिलता है। सूर्य सभी सजीवों को ऊष्मा और प्रकाश देता है।',
      ),
      d => {
        thing(d, 'sun', { at: [60, 52], size: 22 });
        rays(d, [84, 70], [130, 120], 3, { at: 0.4 });
        ground(d);
        leafyPlant(d, 160, 196, 80, 3, { at: 0.8 });
        label(d, [160, 96], cap('makes food', 'भोजन बनाता है'), { at: 1.4, size: 13 });
        animal(d, 'lamb', { at: [250, 196], scale: 0.9, facing: 'left', action: 'eat', start: 1.8 });
      },
      ['photosynthesis', 'sun', 'light', 'food'],
    ),
    step(
      'solar',
      cap(
        'Solar panels turn sunlight into electricity. A solar cooker cooks food. A solar water heater heats water.',
        'सौर पैनल सौर-ऊर्जा से बिजली बनाते हैं। सोलर कुकर में खाना बनता है। सौर जल ऊष्मक में जल गर्म होता है।',
      ),
      d => {
        thing(d, 'sun', { at: [160, 40], size: 20 });
        rays(d, [140, 60], [90, 100], 2, { at: 0.3 });
        rays(d, [180, 60], [230, 100], 2, { at: 0.3 });
        ground(d);
        glyph(d, solarPanel, { at: [80, 156], size: 40, start: 0.8 });
        label(d, [80, 216], cap('solar panel', 'सौर पैनल'), { at: 1.2, size: 13 });
        glyph(d, solarCooker, { at: [240, 162], size: 36, start: 1.6 });
        label(d, [240, 216], cap('solar cooker', 'सोलर कुकर'), { at: 2, size: 13 });
      },
      ['solar panel', 'solar cooker', 'solar energy'],
      ck(
        cap('What does a solar panel make from sunlight?', 'सौर पैनल धूप से क्या बनाता है?'),
        [cap('Electricity', 'बिजली'), cap('Rain', 'वर्षा'), cap('Smoke', 'धुआँ')],
        'Electricity',
        cap('Solar panels collect solar energy and make electricity.', 'सौर पैनल सौर-ऊर्जा एकत्र करके बिजली बनाते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 11.4 Forests.

const forest: Lesson = {
  id: 'science-ch11-forest',
  section: 'forest',
  title: cap('Forests', 'वन'),
  steps: [
    step(
      'dense',
      cap(
        'A forest is a large area thick with many kinds of plants. It is a home for birds, insects and wild animals. It gives them food and shelter.',
        'वन विभिन्न प्रकार के पौधों की सघन वृद्धि वाला बड़ा क्षेत्र है। यह पक्षियों, कीटों और जंगली जंतुओं का आवास है। यह उन्हें भोजन और आश्रय देता है।',
      ),
      d => {
        ground(d);
        [40, 84, 128, 172, 216, 260].forEach((x, i) => thing(d, 'tree', { at: [x, 196 - (i % 2) * 6], size: 26 + (i % 3) * 4, start: i * 0.15 }));
        animal(d, 'bird', { at: [110, 60], scale: 1.1, start: 1.2 });
        animal(d, 'bird', { at: [210, 50], scale: 1, start: 1.4 });
        animal(d, 'butterfly', { at: [150, 150], scale: 1, start: 1.6 });
        animal(d, 'elephant', { at: [270, 196], scale: 0.9, start: 1.9 });
      },
      ['forest', 'wildlife', 'biodiversity'],
    ),
    step(
      'amla',
      cap(
        "They pick up amla fruits that have fallen on the ground. In Ajji's village nobody plucks fruit from the trees. It is left for animals and birds.",
        'वे भूमि पर गिरे कुछ आँवले (नेलिकाई) इकट्ठा करते हैं। अज्जी के गाँव में पेड़ों से फल नहीं तोड़े जाते। उन्हें पशु-पक्षियों के खाने के लिए छोड़ दिया जाता है।',
      ),
      d => {
        ground(d);
        thing(d, 'tree', { at: [200, 196], size: 50 });
        ([[184, 84], [210, 74], [224, 96]] as Pt[]).forEach(([x, y], i) => d.circle([x, y], 5, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.5, at: 0.6 + i * 0.1 }));
        ([[160, 192], [178, 192]] as Pt[]).forEach(([x, y], i) => d.circle([x, y], 4, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 0.5, at: 1 + i * 0.1 }));
        person(d, { at: [110, 196], pose: 'bend', look: 'boy', height: 96, start: 1.3 });
        animal(d, 'bird', { at: [258, 70], scale: 1, facing: 'left', start: 1.8 });
        label(d, [210, 44], cap('fruit left for birds', 'फल पक्षियों के लिए'), { at: 2, size: 13 });
      },
      ['forest'],
    ),
    step(
      'products',
      cap(
        'We get many things from forests: wood, fruits, honey, medicinal plants and gum.',
        'हमें वनों से अनेक वस्तुएँ मिलती हैं— लकड़ी, फल, शहद, औषधीय पौधे और गोंद।',
      ),
      d => {
        thing(d, 'tree', { at: [160, 120], size: 34 });
        const items: Array<[Bi, Pt]> = [
          [cap('wood', 'लकड़ी'), [56, 60]],
          [cap('fruits', 'फल'), [264, 60]],
          [cap('honey', 'शहद'), [52, 168]],
          [cap('medicine', 'औषधि'), [268, 168]],
          [cap('gum', 'गोंद'), [160, 186]],
        ];
        items.forEach(([n, p], i) => {
          const from: Pt = [160 + (p[0] - 160) * 0.35, 90 + (p[1] - 90) * 0.35];
          arrow(d, from, [p[0] + (160 - p[0]) * 0.25, p[1] + (90 - p[1]) * 0.18], { at: 0.6 + i * 0.4, role: 'grid' });
          label(d, p, n, { at: 0.8 + i * 0.4, size: 15 });
        });
      },
      ['forest', 'wood', 'honey', 'medicine'],
    ),
    step(
      'cutting',
      cap(
        'People cut trees on a large scale, so forests are shrinking. Growing a new forest takes many years. We must protect forests and use them with care.',
        'बड़े पैमाने पर पेड़ों की कटाई से वन क्षेत्र लगातार कम हो रहे हैं। नया वन उगने में कई वर्ष लगते हैं। हमें वनों का संरक्षण और दायित्वपूर्ण उपयोग करना चाहिए।',
      ),
      d => {
        ground(d);
        [50, 100, 150].forEach((x, i) => thing(d, 'tree', { at: [x, 196], size: 26, start: i * 0.1 }));
        [200, 240, 280].forEach((x, i) => {
          d.rect([x - 6, 180], [x + 6, 196], { role: 'ink', stroke: 2.5, at: 0.8 + i * 0.2 });
          d.line([x - 6, 180], [x + 6, 180], { role: 'accent', stroke: 3, at: 0.9 + i * 0.2 });
        });
        label(d, [240, 150], cap('trees cut', 'कटे पेड़'), { at: 1.6, size: 14 });
        label(d, [100, 70], cap('forest', 'वन'), { at: 0.4, size: 14 });
        mark(d, [240, 120], false, { at: 2 });
      },
      ['deforestation', 'forest', 'conservation'],
      ck(
        cap('How long does a new forest take to grow?', 'नया वन उगने में कितना समय लगता है?'),
        [cap('One day', 'एक दिन'), cap('Many years', 'कई वर्ष'), cap('One week', 'एक सप्ताह')],
        'Many years',
        cap('Trees grow slowly, so a forest takes many years to come back.', 'पेड़ धीरे बढ़ते हैं, इसलिए वन को लौटने में कई वर्ष लगते हैं।'),
      ),
    ),
    step(
      'chipko',
      cap(
        `The Chipko movement began in the ${CHIPKO_DECADE}s in Uttarakhand. Local women hugged the trees to stop them from being cut.`,
        `चिपको आंदोलन ${CHIPKO_DECADE} के दशक में उत्तराखंड में शुरू हुआ। स्थानीय महिलाओं ने पेड़ों को कटने से बचाने के लिए उन्हें घेर लिया और उनसे लिपट गईं।`,
      ),
      d => {
        ground(d);
        thing(d, 'tree', { at: [160, 196], size: 46 });
        front(d, { at: [118, 196], pose: 'armsOut', look: 'woman', height: 104, start: 0.6 });
        front(d, { at: [202, 196], pose: 'armsOut', look: 'woman', height: 104, start: 0.9 });
        label(d, [160, 40], cap('Chipko: hug the trees', 'चिपको: पेड़ से लिपटो'), { at: 1.5, size: 15 });
      },
      ['forest', 'conservation', 'tree'],
    ),
    step(
      'van-mahotsav',
      cap(
        `Van Mahotsav is held across India in ${DAYS.vanMahotsav.en}. For a week people plant new trees and learn to respect forests.`,
        `वन महोत्सव पूरे देश में ${DAYS.vanMahotsav.hi} में मनाया जाता है। एक सप्ताह तक नए पौधे और पेड़ लगाए जाते हैं और वनों के सम्मान की जागरूकता फैलाई जाती है।`,
      ),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'dig', look: 'boy', height: 104 });
        thing(d, 'plant', { at: [150, 180], size: 18, start: 0.8 });
        thing(d, 'bucket', { at: [200, 182], size: 14, start: 1.1 });
        person(d, { at: [250, 196], pose: 'hold', look: 'girl', height: 96, facing: 'left', start: 1.3 });
        label(d, [160, 60], cap(`Van Mahotsav: ${DAYS.vanMahotsav.en}`, `वन महोत्सव: ${DAYS.vanMahotsav.hi}`), { at: 1.8, size: 15 });
      },
      ['tree', 'forest'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 11.5 Soil, rocks and minerals.

const soil: Lesson = {
  id: 'science-ch11-soil',
  section: 'soil',
  title: cap('Soil', 'मृदा'),
  steps: [
    step(
      'roots',
      cap(
        'Roots of plants hold the soil and stop it from being washed away. Fallen leaves rot and make the soil rich. This is recycling in nature.',
        'पौधों की जड़ें मृदा को जकड़कर रखती हैं और उसे बहने से रोकती हैं। गिरी पत्तियाँ सड़कर मृदा को पोषक तत्वों से समृद्ध करती हैं। यह प्रकृति में पुनर्चक्रण है।',
      ),
      d => {
        ground(d, 120);
        thing(d, 'tree', { at: [100, 120], size: 34 });
        ([[-30, 40], [-12, 60], [10, 64], [30, 44]] as Pt[]).forEach(([dx, dy], i) => {
          d.path([[100, 120], [100 + dx * 0.5, 120 + dy * 0.5], [100 + dx, 120 + dy]], { role: 'ink', stroke: 2.5, at: 0.6 + i * 0.15 });
        });
        label(d, [100, 206], cap('roots hold soil', 'जड़ें मृदा जकड़ती हैं'), { at: 1.2, size: 13 });
        ([[200, 112], [226, 116], [250, 110], [274, 115]] as Pt[]).forEach(([x, y], i) => thing(d, 'leaf', { at: [x, y], size: 10, start: 1.6 + i * 0.15, rotate: i * 40 }));
        arrow(d, [237, 128], [237, 158], { at: 2.4 });
        d.rect([200, 162], [276, 184], { role: 'grid', stroke: 2, fill: 'tint', fillOpacity: 0.5, at: 2.6 });
        label(d, [238, 206], cap('rich soil', 'समृद्ध मृदा'), { at: 2.8, size: 13 });
      },
      ['soil', 'soil erosion', 'humus'],
    ),
    step(
      'dig',
      cap(
        'Ajji asks them to dig the soil gently and loosen it. Air spaces help roots grow. They find pebbles, roots and earthworms. Earthworms loosen the soil.',
        'अज्जी मिट्टी को धीरे से खोदकर गाँठें ढीली करने को कहती हैं। कणों के बीच की जगह से जड़ों को हवा मिलती है। उन्हें कंकड़, जड़ें और केंचुए दिखे। केंचुए मृदा ढीली करते हैं।',
      ),
      d => {
        ground(d, 120);
        person(d, { at: [70, 120], pose: 'dig', look: 'girl', height: 90 });
        d.rect([40, 120], [290, 200], { role: 'grid', stroke: 1.5, fill: 'tint', fillOpacity: 0.35, at: 0.2 });
        glyph(d, earthworm, { at: [190, 160], size: 30, start: 0.8 });
        label(d, [190, 140], cap('earthworm', 'केंचुआ'), { at: 1, size: 13 });
        ([[110, 150], [130, 176], [250, 170], [270, 140]] as Pt[]).forEach(([x, y], i) => d.circle([x, y], 5, { role: 'ink', stroke: 2, at: 1.3 + i * 0.1 }));
        label(d, [262, 188], cap('pebbles', 'कंकड़'), { at: 1.7, size: 13 });
        d.path([[110, 120], [114, 134], [108, 142]], { role: 'ink', stroke: 2, at: 1.5 });
      },
      ['soil'],
      ck(
        cap('Who helps to loosen the soil?', 'मृदा को ढीला करने में कौन मदद करता है?'),
        [cap('Earthworms', 'केंचुए'), cap('Fish', 'मछलियाँ'), cap('Birds', 'पक्षी')],
        'Earthworms',
        cap('Earthworms turn and loosen the soil as they move.', 'केंचुए चलते हुए मृदा को उलटते-पलटते और ढीला करते हैं।'),
      ),
    ),
    step(
      'samples',
      cap(
        'Collect soil from different places. Look with your eyes and with a magnifying lens. Colours and feel differ. Wash your hands after touching soil.',
        'विभिन्न स्थानों से मृदा के नमूने लो। नग्न आँखों से और आवर्धक लेंस से देखो। रंग और बनावट अलग होती है। मृदा छूने के बाद हाथ अच्छी तरह धोओ।',
      ),
      d => {
        [70, 160, 250].forEach((x, i) => {
          thing(d, 'bowl', { at: [x, 150], size: 30, start: i * 0.3 });
          d.path([[x - 24, 146], [x - 10, 138], [x + 4, 142], [x + 22, 136]], { role: 'ink', stroke: 2, at: 0.2 + i * 0.3 });
        });
        label(d, [70, 186], cap('field', 'खेत'), { at: 1, size: 13 });
        label(d, [160, 186], cap('garden', 'बगीचा'), { at: 1.1, size: 13 });
        label(d, [250, 186], cap('roadside', 'सड़क किनारे'), { at: 1.2, size: 13 });
        d.circle([160, 80], 26, { role: 'ink', stroke: 3, at: 1.6 });
        d.line([178, 98], [206, 126], { role: 'ink', stroke: 5, at: 1.8 });
        label(d, [160, 40], cap('magnifying lens', 'आवर्धक लेंस'), { at: 2, size: 13 });
      },
      ['soil'],
    ),
    step(
      'forms',
      cap(
        'Soil forms from rocks over thousands of years. The Sun, water and living things break rocks into tiny bits. Soil is a precious treasure.',
        'मृदा का निर्माण कई हजारों वर्षों में होता है। सूर्य, जल और सजीव चट्टानों को तोड़कर छोटे कण बनाते हैं। मृदा एक अमूल्य संपदा है।',
      ),
      d => {
        d.poly([[34, 150], [50, 100], [90, 92], [104, 150]], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.4 });
        label(d, [70, 176], cap('rock', 'चट्टान'), { at: 0.2, size: 13 });
        arrow(d, [112, 124], [136, 124], { at: 0.8 });
        d.poly([[146, 150], [150, 116], [170, 110], [172, 150]], { role: 'ink', stroke: 2.5, at: 1 });
        d.poly([[176, 150], [180, 124], [196, 120], [200, 150]], { role: 'ink', stroke: 2.5, at: 1.1 });
        label(d, [173, 176], cap('pieces', 'टुकड़े'), { at: 1.2, size: 13 });
        arrow(d, [208, 124], [232, 124], { at: 1.6 });
        for (let i = 0; i < 18; i++) {
          d.circle([244 + (i % 6) * 8, 128 + Math.floor(i / 6) * 8], 2.2, { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 0.6, at: 1.8 + i * 0.02 });
        }
        label(d, [264, 176], cap('soil', 'मृदा'), { at: 2.2, size: 13 });
        thing(d, 'sun', { at: [60, 46], size: 14, start: 2.6 });
        thing(d, 'rain', { at: [160, 46], size: 18, start: 2.8 });
        glyph(d, earthworm, { at: [256, 46], size: 18, start: 3 });
        label(d, [160, 214], cap('thousands of years', 'हजारों वर्ष'), { at: 3.2, size: 14 });
      },
      ['soil formation', 'rock', 'soil'],
      ck(
        cap('Soil is made from…', 'मृदा किससे बनती है?'),
        [cap('Rocks broken down', 'टूटी हुई चट्टानें'), cap('Plastic', 'प्लास्टिक'), cap('Smoke', 'धुआँ')],
        'Rocks broken down',
        cap('Sun, water and living things break rocks into soil over a long time.', 'सूर्य, जल और सजीव लंबे समय में चट्टानों को मृदा में बदलते हैं।'),
      ),
    ),
  ],
};

const rocks: Lesson = {
  id: 'science-ch11-rocks',
  section: 'soil',
  title: cap('Rocks and minerals', 'चट्टानें और खनिज'),
  steps: [
    step(
      'uses',
      cap(
        'Rocks build houses, temples, roads and dams. Slate makes roofs. Laterite is used like bricks. Granite, sandstone and marble are important rocks.',
        'चट्टानों से घर, मंदिर, सड़क और बाँध बनते हैं। स्लेट से छत बनती है। लेटराइट का उपयोग ईंट की तरह होता है। ग्रेनाइट, बलुआ पत्थर और संगमरमर महत्वपूर्ण चट्टानें हैं।',
      ),
      d => {
        ground(d);
        thing(d, 'house', { at: [80, 196], size: 46 });
        label(d, [80, 108], cap('slate roof', 'स्लेट की छत'), { at: 0.5, size: 13 });
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 3; c++) {
            const x = 190 + c * 30 + (r % 2) * 15;
            d.rect([x, 176 - r * 18], [x + 28, 192 - r * 18], { role: 'ink', stroke: 2, fill: 'accent', fillOpacity: 0.25, at: 0.8 + (r * 3 + c) * 0.06 });
          }
        }
        label(d, [235, 92], cap('laterite bricks', 'लेटराइट की ईंटें'), { at: 1.8, size: 13 });
      },
      ['rock', 'stone', 'brick'],
    ),
    step(
      'tools',
      cap(
        'Thousands of years ago people shaped rocks into tools: a hand axe and arrowheads.',
        'हजारों वर्ष पहले मनुष्य ने चट्टानों से उपकरण बनाए— हस्त कुल्हाड़ी और तीर शीर्ष।',
      ),
      d => {
        glyph(d, handAxe, { at: [100, 110], size: 50 });
        label(d, [100, 186], cap('hand axe', 'हस्त कुल्हाड़ी'), { at: 0.6, size: 14 });
        glyph(d, arrowHead, { at: [220, 110], size: 40, start: 1 });
        label(d, [220, 186], cap('arrowhead', 'तीर शीर्ष'), { at: 1.4, size: 14 });
      },
      ['stone', 'rock'],
    ),
    step(
      'minerals',
      cap(
        'Rocks are made of minerals. Metals like aluminium, gold, copper and iron come from minerals. A mobile phone uses about a dozen minerals.',
        'चट्टानें खनिजों से बनी होती हैं। ऐलुमिनियम, सोना, ताँबा और लोहा जैसी धातुएँ खनिजों से मिलती हैं। एक मोबाइल फोन में लगभग एक दर्जन खनिज लगते हैं।',
      ),
      d => {
        glyph(d, goldRock, { at: [70, 100], size: 34 });
        label(d, [70, 150], cap('mineral', 'खनिज'), { at: 0.4, size: 13 });
        arrow(d, [110, 100], [144, 100], { at: 0.8 });
        const metals: Bi[] = [cap('aluminium', 'ऐलुमिनियम'), cap('gold', 'सोना'), cap('copper', 'ताँबा'), cap('iron', 'लोहा')];
        metals.forEach((m, i) => label(d, [196, 58 + i * 26], m, { at: 1 + i * 0.25, size: 14 }));
        glyph(d, phone, { at: [270, 110], size: 30, start: 2.4 });
        label(d, [270, 160], cap('~12 minerals', '~12 खनिज'), { at: 2.6, size: 13 });
      },
      ['minerals', 'gold', 'copper', 'iron'],
      ck(
        cap('What are rocks made of?', 'चट्टानें किससे बनी होती हैं?'),
        [cap('Minerals', 'खनिज'), cap('Leaves', 'पत्तियाँ'), cap('Plastic', 'प्लास्टिक')],
        'Minerals',
        cap('Rocks are made of minerals, and metals come from minerals.', 'चट्टानें खनिजों से बनी हैं और धातुएँ खनिजों से मिलती हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 11.6 Fossil fuels.

const fossil: Lesson = {
  id: 'science-ch11-fossil-fuels',
  section: 'fuel',
  title: cap('Fossil fuels', 'जीवाश्म ईंधन'),
  steps: [
    step(
      'station',
      cap(
        'Vehicles go to a fuel station. Most use petrol or diesel. Petrol, diesel and kerosene come from petroleum.',
        'वाहन ईंधन स्टेशन पर जाते हैं। अधिकांश वाहन पेट्रोल या डीजल लेते हैं। पेट्रोल, डीजल और मिट्टी का तेल पेट्रोलियम से मिलते हैं।',
      ),
      d => {
        ground(d);
        glyph(d, fuelPump, { at: [80, 154], size: 40 });
        label(d, [80, 98], cap('fuel station', 'ईंधन स्टेशन'), { at: 0.4, size: 13 });
        glyph(d, car, { at: [196, 176], size: 34, start: 0.8, move: { at: 1, dur: 1.2, translate: [-30, 0] } });
        glyph(d, bus, { at: [262, 168], size: 32, start: 1.4 });
        label(d, [200, 60], cap('petrol, diesel', 'पेट्रोल, डीजल'), { at: 2, size: 15 });
      },
      ['petroleum', 'diesel', 'fuel', 'vehicle'],
    ),
    step(
      'form',
      cap(
        'Long ago, plants and tiny living things were buried deep under the Earth. Over millions of years they changed into coal, petroleum and natural gas.',
        'बहुत पहले पौधे और सूक्ष्म जीव पृथ्वी के भीतर दब गए। लाखों वर्षों में वे कोयला, पेट्रोलियम और प्राकृतिक गैस में बदल गए।',
      ),
      d => {
        ground(d, 60);
        [80, 140, 200, 260].forEach((x, i) => thing(d, 'tree', { at: [x, 60], size: 14, start: i * 0.1 }));
        [92, 124, 156].forEach((y, i) => d.line([30, y], [290, y], { role: 'grid', stroke: 2, at: 0.6 + i * 0.3 }));
        label(d, [160, 80], cap('buried plants', 'दबे हुए पौधे'), { at: 0.8, size: 13 });
        label(d, [160, 110], cap('pressed for', 'लाखों वर्षों तक'), { at: 1.2, size: 13 });
        label(d, [160, 142], cap('millions of years', 'दबाव और गरमी'), { at: 1.4, size: 13 });
        glyph(d, coal, { at: [70, 186], size: 14, start: 2 });
        label(d, [70, 214], FOSSIL_FUELS[0] ?? cap('', ''), { at: 2.1, size: 13 });
        d.poly([[150, 176], [170, 176], [170, 198], [150, 198]], { role: 'ink', stroke: 2.5, fill: 'ink', fillOpacity: 0.7, at: 2.3 });
        label(d, [160, 222], FOSSIL_FUELS[1] ?? cap('', ''), { at: 2.4, size: 13 });
        d.circle([250, 186], 12, { role: 'ink', stroke: 2.5, dash: true, at: 2.6 });
        label(d, [250, 214], FOSSIL_FUELS[2] ?? cap('', ''), { at: 2.7, size: 13 });
      },
      ['fossil fuel', 'coal', 'petroleum', 'natural gas'],
      ck(
        cap('How long do fossil fuels take to form?', 'जीवाश्म ईंधन बनने में कितना समय लगता है?'),
        [cap('A few days', 'कुछ दिन'), cap('Millions of years', 'लाखों वर्ष'), cap('One year', 'एक वर्ष')],
        'Millions of years',
        cap('Buried plants and tiny organisms take millions of years to change.', 'दबे हुए पौधों और सूक्ष्म जीवों को बदलने में लाखों वर्ष लगते हैं।'),
      ),
    ),
    step(
      'uses',
      cap(
        'Natural gas cooks food and makes electricity. CNG in vehicles is cleaner than petrol or diesel. Coal is used mainly to make electricity.',
        'प्राकृतिक गैस से खाना बनता है और बिजली बनती है। वाहनों में सी.एन.जी. पेट्रोल या डीजल से अधिक स्वच्छ ईंधन है। कोयले से मुख्य रूप से बिजली बनती है।',
      ),
      d => {
        glyph(d, cylinder, { at: [60, 110], size: 34 });
        label(d, [60, 166], cap('LPG for cooking', 'खाना बनाने को एल.पी.जी.'), { at: 0.4, size: 12 });
        glyph(d, bus, { at: [160, 112], size: 38, start: 0.8 });
        label(d, [160, 166], cap('CNG bus', 'सी.एन.जी. बस'), { at: 1.1, size: 13 });
        glyph(d, coal, { at: [262, 100], size: 18, start: 1.4 });
        glyph(d, bulb, { at: [262, 136], size: 16, start: 1.7 });
        label(d, [262, 166], cap('coal: electricity', 'कोयला: बिजली'), { at: 1.9, size: 13 });
      },
      ['natural gas', 'coal', 'electricity'],
    ),
    step(
      'limited',
      cap(
        'Fossil fuels are limited and will run out. Burning them gives smoke and carbon dioxide, which pollute the air. Walk, cycle or take a bus to save fuel.',
        'जीवाश्म ईंधन सीमित हैं और समाप्त हो जाएँगे। इन्हें जलाने से धुआँ और कार्बन डाइऑक्साइड बनती है, जो वायु प्रदूषित करती है। पैदल चलो, साइकिल या बस का उपयोग करो।',
      ),
      d => {
        ground(d);
        glyph(d, car, { at: [80, 176], size: 32 });
        [0, 1, 2].forEach(i => d.circle([36 - i * 2, 168 - i * 16], 7 + i * 3, { role: 'grid', stroke: 2, dash: true, at: 0.5 + i * 0.3 }));
        label(d, [62, 104], cap('smoke', 'धुआँ'), { at: 1.2, size: 13 });
        mark(d, [120, 120], false, { at: 1.4 });
        glyph(d, cycle, { at: [200, 170], size: 26, start: 1.8 });
        person(d, { at: [270, 196], pose: 'walk', look: 'girl', height: 90, start: 2.1 });
        mark(d, [236, 100], true, { at: 2.6 });
      },
      ['fossil fuel', 'air pollution', 'smoke', 'cycle'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 11.7 Renewable and non-renewable.

const renewable: Lesson = {
  id: 'science-ch11-renewable',
  section: 'renew',
  title: cap('Natural and man-made resources', 'प्राकृतिक और मानव-निर्मित संसाधन'),
  steps: [
    step(
      'natural',
      cap(
        'Things we get from nature are natural resources: heat and light from the Sun, water from rivers, food from plants and animals.',
        'जो संसाधन हमें प्रकृति से मिलते हैं, उन्हें प्राकृतिक संसाधन कहते हैं— सूर्य से ऊष्मा और प्रकाश, नदियों से जल, पौधों और जंतुओं से भोजन।',
      ),
      d => {
        iconRow(
          d,
          100,
          [
            { name: cap('Sun', 'सूर्य'), draw: (p, t) => thing(d, 'sun', { at: p, size: 22, start: t }) },
            { name: cap('river', 'नदी'), draw: (p, t) => thing(d, 'river', { at: p, size: 22, start: t }) },
            { name: cap('plants', 'पौधे'), draw: (p, t) => thing(d, 'plant', { at: p, size: 22, start: t }) },
            { name: cap('animals', 'जंतु'), draw: (p, t) => animal(d, 'cow', { at: [p[0], p[1] + 20], scale: 0.55, start: t }) },
          ],
          0,
          0.5,
          40,
        );
        label(d, [160, 46], cap('natural resources', 'प्राकृतिक संसाधन'), { at: 2.2, size: 16 });
      },
      ['natural', 'resource', 'sun', 'water'],
    ),
    step(
      'man-made',
      cap(
        'People make useful things from natural resources: a bulb, furniture, a solar panel, a bicycle. These are man-made resources.',
        'मनुष्य प्राकृतिक संसाधनों से उपयोगी वस्तुएँ बनाते हैं— विद्युत बल्ब, फर्नीचर, सौर पैनल, साइकिल। इन्हें मानव-निर्मित संसाधन कहते हैं।',
      ),
      d => {
        iconRow(
          d,
          100,
          [
            { name: MAN_MADE[0] ?? cap('', ''), draw: (p, t) => glyph(d, bulb, { at: p, size: 20, start: t }) },
            { name: MAN_MADE[1] ?? cap('', ''), draw: (p, t) => glyph(d, chair, { at: p, size: 18, start: t }) },
            { name: MAN_MADE[2] ?? cap('', ''), draw: (p, t) => glyph(d, solarPanel, { at: p, size: 22, start: t }) },
            { name: MAN_MADE[3] ?? cap('', ''), draw: (p, t) => glyph(d, cycle, { at: p, size: 22, start: t }) },
          ],
          0,
          0.5,
          40,
        );
        label(d, [160, 46], cap('man-made resources', 'मानव-निर्मित संसाधन'), { at: 2.2, size: 16 });
      },
      ['bulb', 'furniture', 'solar panel'],
      ck(
        cap('Which is man-made?', 'इनमें से मानव-निर्मित कौन-सा है?'),
        [cap('A river', 'नदी'), cap('A bicycle', 'साइकिल'), cap('Sunlight', 'धूप')],
        'A bicycle',
        cap('People make bicycles. Rivers and sunlight come from nature.', 'साइकिल मनुष्य बनाते हैं। नदी और धूप प्रकृति से हैं।'),
      ),
    ),
  ],
};

const renewOrNot: Lesson = {
  id: 'science-ch11-renew-or-not',
  section: 'renew',
  title: cap('Renewable or non-renewable?', 'नवीकरणीय या अनवीकरणीय?'),
  steps: [
    step(
      'seeds',
      cap(
        'Ajji picks only the amla that has fallen. Birds eat the fruit and drop the seeds. New trees grow in a few years. Nature renews the forest.',
        'अज्जी केवल गिरे हुए आँवले उठाती हैं। पक्षी फल खाते हैं और उनके मल से बीज गिरते हैं। कुछ वर्षों में नए पेड़ उगते हैं। प्रकृति वन का नवीकरण कर देती है।',
      ),
      d => {
        ground(d);
        thing(d, 'tree', { at: [70, 196], size: 40 });
        animal(d, 'bird', { at: [140, 70], scale: 1.1, start: 0.6, move: { at: 1, dur: 1.4, translate: [60, 0] } });
        thing(d, 'seed', { at: [210, 100], size: 6, start: 2.2, move: { at: 2.4, dur: 0.8, translate: [0, 90] } });
        thing(d, 'plant', { at: [210, 180], size: 14, start: 3.4 });
        arrow(d, [228, 170], [252, 170], { at: 3.8 });
        thing(d, 'tree', { at: [276, 196], size: 24, start: 4 });
        label(d, [244, 214], cap('a few years', 'कुछ वर्ष'), { at: 4.2, size: 13 });
      },
      ['renewable', 'forest', 'seed'],
    ),
    step(
      'renewable',
      cap(
        `Resources that nature renews in a reasonable time are renewable: ${RENEWABLE.map(r => r.en.toLowerCase()).join(', ')}.`,
        `जिन संसाधनों का उचित समय में प्रकृति नवीकरण कर देती है, वे नवीकरणीय संसाधन हैं— ${RENEWABLE.map(r => r.hi).join(', ')}।`,
      ),
      d => {
        d.circle([160, 112], 64, { role: 'grid', stroke: 2, dash: true });
        [0, 120, 240].forEach((deg, i) => {
          const a = ((deg - 90) * Math.PI) / 180;
          const p: Pt = [160 + 64 * Math.cos(a), 112 + 64 * Math.sin(a)];
          d.circle(p, 26, { role: 'ink', stroke: 2.5, fill: 'primary', fillOpacity: 0.12, at: 0.4 + i * 0.4 });
          label(d, [p[0], p[1] + 5], RENEWABLE[i] ?? cap('', ''), { at: 0.5 + i * 0.4, size: 14 });
        });
        label(d, [160, 118], cap('renewed', 'नवीकरण'), { at: 1.8, size: 14, role: 'primary' });
      },
      ['renewable', 'air', 'water', 'forest'],
    ),
    step(
      'non-renewable',
      cap(
        'Resources that take millions of years to form and get used up are non-renewable: minerals, soil, rocks, coal, petroleum and natural gas.',
        'जिन्हें बनने में लाखों वर्ष लगते हैं और जो उपयोग के बाद क्षीण हो जाते हैं, वे अनवीकरणीय संसाधन हैं— खनिज, मृदा, चट्टानें, कोयला, पेट्रोलियम, प्राकृतिक गैस।',
      ),
      d => {
        card(d, 28, 30, 124, 170);
        card(d, 168, 30, 124, 170, { at: 0.2 });
        label(d, [90, 52], cap('Renewable', 'नवीकरणीय'), { size: 15 });
        label(d, [230, 52], cap('Non-renewable', 'अनवीकरणीय'), { size: 15, at: 0.2 });
        RENEWABLE.forEach((r, i) => label(d, [90, 90 + i * 28], r, { at: 0.6 + i * 0.25, size: 14 }));
        NON_RENEWABLE.forEach((r, i) => label(d, [230, 82 + i * 20], r, { at: 1.6 + i * 0.25, size: 13 }));
      },
      ['renewable', 'coal', 'petroleum', 'minerals'],
      ck(
        cap('Coal is…', 'कोयला है…'),
        [cap('Renewable', 'नवीकरणीय'), cap('Non-renewable', 'अनवीकरणीय')],
        NON_RENEWABLE.some(r => r.en === 'Coal') ? 'Non-renewable' : 'Renewable',
        cap('Coal takes millions of years to form and is used up.', 'कोयला बनने में लाखों वर्ष लगते हैं और यह समाप्त हो जाता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 11.8 Our useful resources.

const city: Lesson = {
  id: 'science-ch11-city',
  section: 'useful',
  title: cap('Back in the city', 'नगर में वापस'),
  steps: [
    step(
      'smoke',
      cap(
        'In the city there are few trees. The air smells of smoke from vehicles. The air is polluted. Electric vehicles give out no smoke.',
        'नगर में बहुत कम पेड़ हैं। हवा में वाहनों के धुएँ की गंध है। वायु प्रदूषित है। विद्युत वाहन धुआँ नहीं छोड़ते।',
      ),
      d => {
        ground(d);
        glyph(d, factory, { at: [60, 150], size: 40 });
        [0, 1, 2].forEach(i => d.circle([80 + i * 8, 100 - i * 18], 8 + i * 3, { role: 'grid', stroke: 2, dash: true, at: 0.4 + i * 0.3 }));
        glyph(d, car, { at: [160, 176], size: 30, start: 1 });
        [0, 1].forEach(i => d.circle([122 - i * 6, 170 - i * 14], 6 + i * 3, { role: 'grid', stroke: 2, dash: true, at: 1.3 + i * 0.3 }));
        glyph(d, car, { at: [256, 176], size: 30, start: 2 });
        d.path([[256, 150], [250, 160], [258, 160], [252, 170]], { role: 'accent', stroke: 2.5, at: 2.3 });
        label(d, [256, 126], cap('electric: no smoke', 'विद्युत: धुआँ नहीं'), { at: 2.5, size: 13 });
        label(d, [120, 60], cap('polluted air', 'प्रदूषित वायु'), { at: 1.8, size: 14 });
      },
      ['air pollution', 'vehicle', 'smoke'],
      ck(
        cap('Which vehicle gives out no smoke?', 'कौन-सा वाहन धुआँ नहीं छोड़ता?'),
        [cap('Diesel truck', 'डीजल ट्रक'), cap('Electric vehicle', 'विद्युत वाहन'), cap('Petrol car', 'पेट्रोल कार')],
        'Electric vehicle',
        cap('Electric vehicles burn no fuel, so they give out no smoke.', 'विद्युत वाहन ईंधन नहीं जलाते, इसलिए धुआँ नहीं छोड़ते।'),
      ),
    ),
    step(
      'daily',
      cap(
        'We use natural resources every day. Washing clothes uses water. Clay toys use soil. Firewood comes from the forest.',
        'हम प्रतिदिन प्राकृतिक संसाधनों का उपयोग करते हैं। कपड़े धोने में पानी, मिट्टी के खिलौनों में मृदा और जलाने की लकड़ी वन से मिलती है।',
      ),
      d => {
        const rows: Array<[Bi, Bi, (p: Pt, t: number) => void]> = [
          [cap('washing clothes', 'कपड़े धोना'), cap('water', 'पानी'), (p, t) => thing(d, 'bucket', { at: p, size: 14, start: t })],
          [cap('clay toys', 'मिट्टी के खिलौने'), cap('soil', 'मृदा'), (p, t) => thing(d, 'pot', { at: p, size: 14, start: t })],
          [cap('firewood', 'जलाने की लकड़ी'), cap('forest', 'वन'), (p, t) => thing(d, 'tree', { at: [p[0], p[1] + 14], size: 14, start: t })],
        ];
        label(d, [100, 40], cap('activity', 'गतिविधि'), { size: 14 });
        label(d, [236, 40], cap('resource', 'संसाधन'), { size: 14 });
        d.line([40, 52], [290, 52], { role: 'grid', stroke: 2 });
        rows.forEach(([a, r, icon], i) => {
          const y = 84 + i * 46;
          const t = 0.5 + i * 0.8;
          icon([50, y], t);
          label(d, [118, y + 5], a, { at: t, size: 13 });
          arrow(d, [176, y], [196, y], { at: t + 0.3 });
          label(d, [236, y + 5], r, { at: t + 0.5, size: 14, role: 'primary' });
        });
      },
      ['water', 'soil', 'wood'],
    ),
    step(
      'need',
      cap(
        'Gandhiji said: the Earth has enough for every person’s need, but not for every person’s greed. Use resources wisely and save them for the future.',
        'गाँधीजी ने कहा, पृथ्वी हर मनुष्य की आवश्यकता के लिए पर्याप्त देती है, पर लालच के लिए नहीं। संसाधनों का विवेकपूर्ण उपयोग करें और भविष्य के लिए बचाएँ।',
      ),
      d => {
        thing(d, 'globe', { at: [160, 104], size: 48 });
        thing(d, 'plant', { at: [70, 150], size: 20, start: 0.6 });
        thing(d, 'drop', { at: [250, 150], size: 14, start: 0.9 });
        label(d, [160, 190], cap('need, not greed', 'आवश्यकता, लालच नहीं'), { at: 1.4, size: 16 });
      },
      ['earth', 'conservation', 'resource'],
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  subject: 'science',
  number: 11,
  topicId: 'class6.science.11',
  title: { en: "Nature's Treasures", hi: 'प्रकृति की अमूल्य संपदा' },
  sections: SECTIONS_11,
  lessons: [village, breathing, airMix, windLesson, waterUses, saveWater, harvest, sunEnergy, forest, soil, rocks, fossil, renewable, renewOrNot, city],
};
