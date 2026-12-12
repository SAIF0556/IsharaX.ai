/**
 * Class 6 Social Science, chapter 1: Locating Places on the Earth (पृथ्वी पर स्थानों की स्थिति). Book: Class_6_Books/SST/fhes101.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch1-`. Test: __tests__/lineart/social/chapter1.test.ts.
 *
 * Every number in a picture or a caption (scales, directions on the town map, local times) is computed
 * from the data below; the test checks them against the answers printed in the book.
 */
import type { Draw } from '@/lineart/draw';
import { ground, person, thing } from '@/lineart/gen/figures';
import { numberLine } from '@/lineart/gen/numberline';
import {
  DIR_WORD,
  arrow,
  bi,
  clock,
  compassRose,
  directionOf,
  globe,
  globePoint,
  hm,
  latitudeLine,
  meridianLine,
  northArrow,
  type DirKey,
  type GlobeSpec,
} from '@/lineart/gen/social/ch1-geo';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Data from the book.

/** Scale: 1 cm on the town map is 500 m on the ground; India map: 2.5 cm is 500 km. */
export const TOWN_SCALE_M = 500;
export const INDIA_SCALE = { cm: 2.5, km: 500 };
export const kmPerCm = INDIA_SCALE.km / INDIA_SCALE.cm;
/** The playground of the activity: 40 m by 30 m at 1 cm = 10 m. */
export const PLAYGROUND = { long: 40, wide: 30, mPerCm: 10 };
export const playgroundCm = { long: PLAYGROUND.long / PLAYGROUND.mPerCm, wide: PLAYGROUND.wide / PLAYGROUND.mPerCm };
export const diagonalCm = Math.hypot(playgroundCm.long, playgroundCm.wide);
export const diagonalM = diagonalCm * PLAYGROUND.mPerCm;

/** Longitudes (whole degrees) of the book's examples. West is negative. */
export const PLACES = { newYork: -74, delhi: 77, tokyo: 140, ujjain: 75.8 };
export const DELHI = { lat: 29, lon: 77 };
export const BENGALURU = { lat: 13, lon: 77 };
/** India stretches over these latitudes and longitudes (about). */
export const INDIA_EXTENT = { lat: [8, 37], lon: [68, 97] };

/** The Earth turns 360 degrees in 24 hours. */
export const DEG_PER_HOUR = 360 / 24;
/** Local time (24-hour clock, hours) at a longitude when it is noon at Greenwich. */
export const localHour = (lon: number, greenwich = 12): number => greenwich + lon / DEG_PER_HOUR;
/** Porbandar and Tinsukia are about 30 degrees of longitude apart. */
export const PORBANDAR_TINSUKIA_DEG = 30;
export const porbandarTinsukiaHours = PORBANDAR_TINSUKIA_DEG / DEG_PER_HOUR;
/** IST is 5 hours 30 minutes ahead of GMT. */
export const IST_AHEAD = { h: 5, m: 30 };
export const istWhenLondonNoon = { h: 12 + IST_AHEAD.h, m: IST_AHEAD.m };
/** Time zones in some big countries; crossing Russia you change your watch zones - 1 times. */
export const ZONES = { usa: 6, russia: 11 };
export const russiaWatchChanges = ZONES.russia - 1;

/** 12-hour clock text with morning / afternoon words. */
function twelve(h24: number, m = 0): Bi {
  const h = ((h24 + 11) % 12) + 1;
  const t = hm(h, m);
  if (h24 === 12 && m === 0) {
    return bi(`${t} noon`, `${t} मध्याह्न`);
  }
  return h24 < 12 ? bi(`${t} am`, `${t} पूर्वाह्न`) : bi(`${t} pm`, `${t} अपराह्न`);
}

/** Degrees written as the book does: 74° W / 74° प. */
export function deg(v: number): Bi {
  if (v === 0 || Math.abs(v) === 180) {
    return bi(`${Math.abs(v)}°`, `${Math.abs(v)}°`);
  }
  return v < 0 ? bi(`${Math.abs(v)}° W`, `${Math.abs(v)}° प.`) : bi(`${v}° E`, `${v}° पू.`);
}
const latDeg = (v: number): Bi => (v === 0 ? bi('0°', '0°') : v > 0 ? bi(`${v}° N`, `${v}° उ.`) : bi(`${-v}° S`, `${-v}° द.`));

// ---------------------------------------------------------------------------------------------------
// The town map (our own made-up town, north at the top).

export const TOWN = {
  station: { at: [58, 70] as Pt, name: bi('Station', 'रेलवे स्टेशन') },
  lake: { at: [158, 62] as Pt, name: bi('Lake', 'झील') },
  houses: { at: [252, 62] as Pt, name: bi('Houses', 'आवासीय भवन') },
  hospital: { at: [62, 118] as Pt, name: bi('Hospital', 'चिकित्सालय') },
  park: { at: [158, 118] as Pt, name: bi('Park', 'उद्यान') },
  bank: { at: [252, 118] as Pt, name: bi('Bank', 'बैंक') },
  school: { at: [62, 168] as Pt, name: bi('School', 'विद्यालय') },
  market: { at: [158, 168] as Pt, name: bi('Market', 'बाजार') },
  museum: { at: [252, 168] as Pt, name: bi('Museum', 'संग्रहालय') },
};
type Place = keyof typeof TOWN;
export const dirFrom = (from: Place, to: Place): DirKey => directionOf(TOWN[from].at, TOWN[to].at);

const ROADS: Pt[][] = [
  [[30, 92], [290, 92]],
  [[30, 142], [290, 142]],
  [[110, 40], [110, 188]],
  [[205, 40], [205, 188]],
];

function townMap(d: Draw, at = d.t, only?: Place[]): void {
  ROADS.forEach((r, i) => d.path(r, { role: 'grid', stroke: 7, at: at + i * 0.1, dur: 0.4 }));
  (Object.keys(TOWN) as Place[])
    .filter(k => !only || only.includes(k))
    .forEach((k, i) => {
      const { at: p, name } = TOWN[k];
      const t = at + 0.4 + i * 0.12;
      if (k === 'lake') {
        d.circle([p[0], p[1] - 4], 13, { role: 'primary', fill: 'primary', fillOpacity: 0.25, stroke: 2, at: t });
      } else if (k === 'park') {
        [-12, 0, 12].forEach(dx => d.circle([p[0] + dx, p[1] - 6], 5, { role: 'primary', stroke: 2, at: t }));
      } else {
        d.rect([p[0] - 11, p[1] - 14], [p[0] + 11, p[1] + 1], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.6, at: t });
      }
      d.text([p[0], p[1] + 14], name, { size: 11, at: t + 0.1 });
    });
}

// ---------------------------------------------------------------------------------------------------
// Small helpers.

function pick(question: Bi, options: Bi[], right: Bi, why: Bi): Check {
  const answer = options.findIndex(o => o.en === right.en);
  if (answer < 0) {
    throw new Error(`The right answer ${right.en} is not among the options`);
  }
  return { question, options, answer, why };
}

const label = (d: Draw, p: Pt, text: Bi, size = 13, o: { at?: number; anchor?: 'start' | 'middle' | 'end' } = {}): void => {
  d.text(p, text, { size, ...o });
};

/** A ruler of `cm` centimetres, `px` scene units per centimetre, starting at (x, y). */
function ruler(d: Draw, x: number, y: number, cm: number, px: number, at = d.t): void {
  d.rect([x, y], [x + cm * px, y + 16], { role: 'ink', stroke: 2, at, dur: 0.4 });
  for (let k = 0; k <= cm * 2; k++) {
    const tx = x + (k * px) / 2;
    d.line([tx, y], [tx, y + (k % 2 === 0 ? 9 : 5)], { role: 'ink', stroke: 1.5, at: at + 0.2, dur: 0.2 });
    if (k % 2 === 0) {
      d.text([tx, y + 30], String(k / 2), { size: 11, at: at + 0.3 });
    }
  }
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const mapLesson: Lesson = {
  id: 'social-ch1-town-map',
  section: 'maps',
  title: bi('A map of a small town', 'एक लघु नगर का मानचित्र'),
  steps: [
    step(
      'from-above',
      bi(
        'A map shows a place as if you look down from above. Each building becomes a small shape.',
        'मानचित्र किसी स्थान को ऐसे दिखाता है, जैसे हम उसे ऊपर से देख रहे हों। हर भवन एक छोटी आकृति बन जाता है।',
      ),
      d => {
        thing(d, 'house', { at: [70, 150], size: 34 });
        thing(d, 'school', { at: [130, 150], size: 30 });
        d.line([20, 150], [180, 150], { role: 'grid', stroke: 2 });
        d.after(0.8);
        arrow(d, [190, 100], [218, 100], { role: 'accent' });
        d.after(0.4);
        d.rect([232, 70], [262, 96], { stroke: 2, fill: 'tint', fillOpacity: 0.6 });
        d.rect([240, 110], [282, 136], { stroke: 2, fill: 'tint', fillOpacity: 0.6 });
        label(d, [247, 60], bi('house', 'घर'), 12);
        label(d, [261, 152], bi('school', 'विद्यालय'), 12);
        d.after(0.5);
        label(d, [100, 185], bi('From the side', 'सामने से'), 13);
        label(d, [255, 185], bi('From above', 'ऊपर से'), 13);
      },
      ['map'],
    ),
    step(
      'town',
      bi('Look at this town map. It shows where each place is: the station, lake, bank, school and more.', 'इस नगर का मानचित्र देखो। यह बताता है कि हर स्थान कहाँ है: रेलवे स्टेशन, झील, बैंक, विद्यालय और अन्य।'),
      d => {
        townMap(d);
        d.after(1.8);
        northArrow(d, [292, 36], { len: 22 });
      },
      ['map', 'bank', 'school', 'market'],
    ),
    step(
      'route',
      bi('You get off the train at the station. Follow the dot: go east along the road, then turn to reach the bank.', 'तुम रेलवे स्टेशन पर उतरे। बिंदु को देखो: सड़क पर पूर्व की ओर चलो, फिर मुड़कर बैंक पहुँचो।'),
      d => {
        townMap(d, 0);
        d.at(1.8);
        d.dot([[58, 92], [205, 92], [252, 92], [252, 104]], { role: 'accent', dur: 2.2, r: 6 });
        d.path([[58, 92], [205, 92], [252, 92], [252, 104]], { role: 'accent', stroke: 3, dash: true, at: 1.8, dur: 2.2 });
      },
      ['map', 'road', 'bank'],
      pick(
        bi('Which place is right next to the station on this map?', 'इस मानचित्र में रेलवे स्टेशन के सबसे पास कौन-सा स्थान है?'),
        [TOWN.hospital.name, TOWN.museum.name, TOWN.bank.name],
        TOWN.hospital.name,
        bi('The hospital is just below the station, across the road.', 'चिकित्सालय रेलवे स्टेशन के ठीक नीचे, सड़क के पार है।'),
      ),
    ),
  ],
};

const kindsLesson: Lesson = {
  id: 'social-ch1-map-kinds',
  section: 'maps',
  title: bi('Kinds of maps', 'मानचित्रों के प्रकार'),
  steps: [
    step(
      'atlas',
      bi('A map can show a village, a state, a country or the whole world. A book of maps is called an atlas.', 'मानचित्र एक गाँव, राज्य, देश या पूरे विश्व का हो सकता है। मानचित्रों की पुस्तक को एटलस (मानचित्रावली) कहते हैं।'),
      d => {
        thing(d, 'book', { at: [90, 105], size: 50 });
        d.after(0.5);
        thing(d, 'globe', { at: [215, 105], size: 42 });
        d.after(0.4);
        label(d, [90, 180], bi('Atlas', 'एटलस'), 15);
        label(d, [215, 180], bi('the world', 'पूरा विश्व'), 15);
      },
      ['atlas', 'map'],
    ),
    step(
      'three-kinds',
      bi('A physical map shows mountains and rivers. A political map shows borders and cities. A thematic map shows one kind of information.', 'भौतिक मानचित्र पर्वत और नदियाँ दिखाता है। राजनैतिक मानचित्र सीमाएँ और नगर दिखाता है। थिमैटिक मानचित्र एक विशेष सूचना देता है।'),
      d => {
        const boxes: Array<[number, Bi]> = [
          [30, bi('Physical', 'भौतिक')],
          [120, bi('Political', 'राजनैतिक')],
          [210, bi('Thematic', 'थिमैटिक')],
        ];
        boxes.forEach(([x, name], i) => {
          d.at(i * 1.4);
          d.rect([x, 50], [x + 80, 150], { role: 'grid', stroke: 2 });
          label(d, [x + 40, 172], name, 14);
        });
        d.at(0.3);
        thing(d, 'mountain', { at: [60, 100], size: 22 });
        d.path([[45, 140], [60, 125], [80, 130], [100, 112]], { role: 'primary', stroke: 3 });
        d.at(1.7);
        d.path([[160, 52], [150, 80], [172, 100], [160, 148]], { role: 'ink', stroke: 2, dash: true });
        ([[140, 75], [185, 70], [135, 125], [185, 128]] as Pt[]).forEach(p => d.circle(p, 4, { fill: 'ink' }));
        d.at(3.1);
        ([[232, 70], [262, 70], [247, 100], [277, 100], [232, 128]] as Pt[]).forEach(([x, y]) => thing(d, 'rain', { at: [x, y], size: 11 }));
      },
      ['physical map', 'political map', 'map'],
      pick(
        bi('Which map shows the borders of states?', 'किस मानचित्र में राज्यों की सीमाएँ दिखती हैं?'),
        [bi('Physical map', 'भौतिक मानचित्र'), bi('Political map', 'राजनैतिक मानचित्र'), bi('Thematic map', 'थिमैटिक मानचित्र')],
        bi('Political map', 'राजनैतिक मानचित्र'),
        bi('Political maps show countries, states, borders and cities.', 'राजनैतिक मानचित्र देश, राज्य, सीमाएँ और नगर दिखाते हैं।'),
      ),
    ),
  ],
};

const componentsLesson: Lesson = {
  id: 'social-ch1-components',
  section: 'maps',
  title: bi('Three parts of every map', 'मानचित्र के तीन घटक'),
  steps: [
    step(
      'three',
      bi('Every map has three main parts: distance, direction and symbols.', 'हर मानचित्र के तीन मुख्य घटक होते हैं: दूरी, दिशा और प्रतीक चिह्न।'),
      d => {
        ruler(d, 32, 70, 2, 30, 0);
        label(d, [62, 140], bi('Distance', 'दूरी'), 16, { at: 0.6 });
        compassRose(d, [160, 85], 26, { at: 1.2, every: 0.15, size: 12 });
        label(d, [160, 140], bi('Direction', 'दिशा'), 16, { at: 2 });
        d.at(2.4);
        d.path([[225, 70], [235, 62], [245, 70], [255, 62], [265, 70], [275, 62]], { role: 'primary', stroke: 3 });
        d.text([250, 100], 'PO', { size: 15 });
        label(d, [250, 140], bi('Symbols', 'प्रतीक चिह्न'), 16, { at: 2.8 });
      },
      ['map', 'distance', 'symbol'],
    ),
  ],
};

const scaleLesson: Lesson = {
  id: 'social-ch1-scale',
  section: 'maps',
  title: bi('Scale: a big place on a small paper', 'स्केल: छोटे कागज पर बड़ा क्षेत्र'),
  steps: [
    step(
      'one-cm',
      bi(`Each centimetre on the town map stands for ${TOWN_SCALE_M} m on the ground. So 3 cm on the map is ${3 * TOWN_SCALE_M} m.`, `नगर के मानचित्र का हर 1 सेंटीमीटर धरातल पर ${TOWN_SCALE_M} मीटर दिखाता है। तो मानचित्र के 3 सेमी = ${3 * TOWN_SCALE_M} मीटर।`),
      d => {
        ruler(d, 50, 60, 3, 70, 0);
        [0, 1, 2].forEach(k => {
          d.at(1 + k * 0.8);
          d.line([50 + k * 70, 118], [120 + k * 70, 118], { role: 'accent', stroke: 4 });
          label(d, [85 + k * 70, 140], bi(`${TOWN_SCALE_M} m`, `${TOWN_SCALE_M} मी.`), 13);
        });
        d.at(3.8);
        label(d, [160, 180], bi(`1 cm = ${TOWN_SCALE_M} m`, `1 सेमी = ${TOWN_SCALE_M} मीटर`), 17);
      },
      ['scale', 'distance', 'map'],
      pick(
        bi(`On this map 1 cm = ${TOWN_SCALE_M} m. How far is 4 cm?`, `इस मानचित्र पर 1 सेमी = ${TOWN_SCALE_M} मीटर। 4 सेमी कितनी दूरी है?`),
        [bi(`${4 * TOWN_SCALE_M} m`, `${4 * TOWN_SCALE_M} मीटर`), bi(`${TOWN_SCALE_M + 4} m`, `${TOWN_SCALE_M + 4} मीटर`), bi(`${TOWN_SCALE_M / 4} m`, `${TOWN_SCALE_M / 4} मीटर`)],
        bi(`${4 * TOWN_SCALE_M} m`, `${4 * TOWN_SCALE_M} मीटर`),
        bi(`4 times ${TOWN_SCALE_M} m is ${4 * TOWN_SCALE_M} m.`, `4 गुना ${TOWN_SCALE_M} मीटर = ${4 * TOWN_SCALE_M} मीटर।`),
      ),
    ),
    step(
      'india',
      bi(`On the India map, a ruler of ${INDIA_SCALE.cm} cm stands for ${INDIA_SCALE.km} km. So 1 cm stands for ${kmPerCm} km.`, `भारत के मानचित्र पर ${INDIA_SCALE.cm} सेमी का रूलर ${INDIA_SCALE.km} किमी दिखाता है। तो 1 सेमी = ${kmPerCm} किमी।`),
      d => {
        const px = 40;
        d.rect([60, 80], [60 + INDIA_SCALE.cm * px, 96], { stroke: 2 });
        for (let k = 0; k <= INDIA_SCALE.cm * 2; k++) {
          d.line([60 + (k * px) / 2, 80], [60 + (k * px) / 2, 88], { stroke: 1.5, at: 0.3 });
        }
        label(d, [60 + (INDIA_SCALE.cm * px) / 2, 70], bi(`${INDIA_SCALE.km} km`, `${INDIA_SCALE.km} किमी`), 15, { at: 0.6 });
        label(d, [60 + (INDIA_SCALE.cm * px) / 2, 120], bi(`${INDIA_SCALE.cm} cm`, `${INDIA_SCALE.cm} सेमी`), 14, { at: 0.8 });
        d.at(1.6);
        arrow(d, [190, 88], [215, 88], { role: 'accent' });
        d.at(2.2);
        d.rect([228, 80], [268, 96], { stroke: 2, role: 'primary' });
        label(d, [248, 70], bi(`${kmPerCm} km`, `${kmPerCm} किमी`), 15);
        label(d, [248, 120], bi('1 cm', '1 सेमी'), 14);
        d.at(3);
        label(d, [160, 170], bi(`${INDIA_SCALE.km} ÷ ${INDIA_SCALE.cm} = ${kmPerCm}`, `${INDIA_SCALE.km} ÷ ${INDIA_SCALE.cm} = ${kmPerCm}`), 17);
      },
      ['scale', 'india', 'map'],
    ),
    step(
      'playground',
      bi(`A playground is ${PLAYGROUND.long} m by ${PLAYGROUND.wide} m. At 1 cm = ${PLAYGROUND.mPerCm} m we draw ${playgroundCm.long} cm by ${playgroundCm.wide} cm. The diagonal is ${diagonalCm} cm, so ${diagonalM} m.`, `खेल-मैदान ${PLAYGROUND.long} मी × ${PLAYGROUND.wide} मी है। 1 सेमी = ${PLAYGROUND.mPerCm} मी पर यह ${playgroundCm.long} सेमी × ${playgroundCm.wide} सेमी बनेगा। विकर्ण ${diagonalCm} सेमी, यानी ${diagonalM} मी।`),
      d => {
        const px = 34;
        const x0 = 70;
        const y0 = 50;
        const w = playgroundCm.long * px;
        const h = playgroundCm.wide * px;
        d.rect([x0, y0], [x0 + w, y0 + h], { stroke: 2.5, fill: 'tint', fillOpacity: 0.4 });
        label(d, [x0 + w / 2, y0 + h + 20], bi(`${playgroundCm.long} cm`, `${playgroundCm.long} सेमी`), 14, { at: 0.5 });
        label(d, [x0 - 8, y0 + h / 2 + 5], bi(`${playgroundCm.wide} cm`, `${playgroundCm.wide} सेमी`), 14, { at: 0.5, anchor: 'end' });
        d.at(1.4);
        d.line([x0, y0 + h], [x0 + w, y0], { role: 'accent', stroke: 3, dash: true, dur: 0.8 });
        d.at(2.4);
        label(d, [x0 + w + 8, y0 + h / 2 - 8], bi(`${diagonalCm} cm`, `${diagonalCm} सेमी`), 14, { anchor: 'start' });
        label(d, [x0 + w + 8, y0 + h / 2 + 12], bi(`= ${diagonalM} m`, `= ${diagonalM} मी`), 14, { anchor: 'start' });
      },
      ['scale', 'distance'],
    ),
  ],
};

const directionsLesson: Lesson = {
  id: 'social-ch1-directions',
  section: 'maps',
  title: bi('Directions on a map', 'मानचित्र में दिशाएँ'),
  steps: [
    step(
      'four',
      bi('North is at the top. Going clockwise: east, south and west. These four are the cardinal directions.', 'शीर्ष पर उत्तर है। घड़ी की सुई की दिशा में घूमने पर पूर्व, दक्षिण और पश्चिम आते हैं। ये चार प्रधान दिशाएँ (चतुर्दिश) हैं।'),
      d => {
        compassRose(d, [160, 108], 58, { at: 0, every: 0.6, words: true, size: 15 });
        d.at(3);
        d.path(
          Array.from({ length: 19 }, (_, i) => {
            const a = ((-80 + i * 5) * Math.PI) / 180;
            return [160 + 34 * Math.cos(a), 108 + 34 * Math.sin(a)] as Pt;
          }),
          { role: 'accent', stroke: 2.5, dash: true, dur: 0.8 },
        );
      },
      ['north', 'east', 'south', 'west'],
    ),
    step(
      'eight',
      bi('Between them are the intermediate directions: north-east, south-east, south-west and north-west.', 'इनके बीच मध्यवर्ती दिशाएँ हैं: उत्तर-पूर्व, दक्षिण-पूर्व, दक्षिण-पश्चिम और उत्तर-पश्चिम।'),
      d => {
        compassRose(d, [160, 108], 60, { at: 0, every: 0.4, eight: true, size: 14 });
      },
      ['cardinal directions and intermediate directions', 'compass'],
      pick(
        bi('Which direction is between north and east?', 'उत्तर और पूर्व के बीच कौन-सी दिशा है?'),
        [DIR_WORD.NE, DIR_WORD.NW, DIR_WORD.SE],
        DIR_WORD.NE,
        bi('Half way from north to east is north-east.', 'उत्तर से पूर्व के बीच में उत्तर-पूर्व है।'),
      ),
    ),
    step(
      'north-arrow',
      bi('Most maps have an arrow marked N (उ.). It points to the north.', 'अधिकतर मानचित्रों पर ‘उ.’ लिखा एक तीर होता है। वह उत्तर दिशा दिखाता है।'),
      d => {
        d.rect([60, 40], [260, 180], { role: 'grid', stroke: 2 });
        d.path([[80, 160], [120, 120], [170, 140], [230, 70]], { role: 'primary', stroke: 3, at: 0.3 });
        d.at(1);
        northArrow(d, [230, 120], { len: 36 });
        d.at(1.8);
        d.circle([230, 108], 26, { role: 'accent', stroke: 2, dash: true });
      },
      ['north', 'map'],
    ),
  ],
};

/** Questions on the town map, answers from the map's coordinates. */
const TOWN_QUESTIONS: Array<[Place, Place]> = [
  ['hospital', 'station'],
  ['bank', 'museum'],
  ['hospital', 'market'],
  ['houses', 'lake'],
];
const dirClause = (from: Place, to: Place): Bi => {
  const k = dirFrom(from, to);
  return bi(`The ${TOWN[to].name.en.toLowerCase()} is ${DIR_WORD[k].en.toLowerCase()} of the ${TOWN[from].name.en.toLowerCase()}.`, `${TOWN[to].name.hi}, ${TOWN[from].name.hi} के ${DIR_WORD[k].hi} में है।`);
};

const townDirLesson: Lesson = {
  id: 'social-ch1-town-directions',
  section: 'maps',
  title: bi('Finding directions on the town map', 'नगर के मानचित्र पर दिशा खोजो'),
  steps: TOWN_QUESTIONS.slice(0, 3).map(([from, to], i) => {
    const right = DIR_WORD[dirFrom(from, to)];
    const wrong = (['N', 'E', 'S', 'W', 'NE', 'SE', 'SW', 'NW'] as DirKey[]).map(k => DIR_WORD[k]).filter(o => o.en !== right.en);
    const options = [right, wrong[(i * 2) % wrong.length] ?? right, wrong[(i * 2 + 3) % wrong.length] ?? right];
    return step(
      `${from}-${to}`,
      i === 0
        ? bi(`Start at the ${TOWN[from].name.en.toLowerCase()}. Look where the arrow goes. ${dirClause(from, to).en}`, `${TOWN[from].name.hi} से शुरू करो। तीर कहाँ जाता है, देखो। ${dirClause(from, to).hi}`)
        : dirClause(from, to),
      d => {
        townMap(d, 0);
        northArrow(d, [292, 36], { at: 1.5, len: 22 });
        d.at(2);
        d.circle([TOWN[from].at[0], TOWN[from].at[1] - 6], 16, { role: 'accent', stroke: 2.5, dash: true });
        d.at(2.6);
        arrow(d, [TOWN[from].at[0], TOWN[from].at[1] - 6], [TOWN[to].at[0], TOWN[to].at[1] - 6], { role: 'accent', stroke: 3, dur: 0.8 });
      },
      ['north', 'east', 'south', 'west'],
      i === 2
        ? pick(
            bi(`In which direction is the ${TOWN[to].name.en.toLowerCase()} from the ${TOWN[from].name.en.toLowerCase()}?`, `${TOWN[from].name.hi} से ${TOWN[to].name.hi} किस दिशा में है?`),
            options,
            right,
            bi(`It is lower (south) and to the right (east): ${right.en.toLowerCase()}.`, `वह नीचे (दक्षिण) और दाईं ओर (पूर्व) है: ${right.hi}।`),
          )
        : undefined,
    );
  }),
};

const SYMBOLS: Array<{ name: Bi; draw: (d: Draw, x: number, y: number) => void }> = [
  {
    name: bi('Railway line', 'रेलवे लाइन'),
    draw: (d, x, y) => {
      d.line([x - 26, y], [x + 26, y], { stroke: 2.5 });
      for (let k = -24; k <= 24; k += 8) {
        d.line([x + k, y - 5], [x + k, y + 5], { stroke: 2 });
      }
    },
  },
  {
    name: bi('Metalled road', 'पक्की सड़क'),
    draw: (d, x, y) => {
      d.line([x - 26, y - 4], [x + 26, y - 4], { stroke: 2 });
      d.line([x - 26, y + 4], [x + 26, y + 4], { stroke: 2 });
    },
  },
  {
    name: bi('Unmetalled road', 'कच्ची सड़क'),
    draw: (d, x, y) => {
      d.line([x - 26, y - 4], [x + 26, y - 4], { stroke: 2, dash: true });
      d.line([x - 26, y + 4], [x + 26, y + 4], { stroke: 2, dash: true });
    },
  },
  {
    name: bi('River', 'नदी'),
    draw: (d, x, y) => d.path([[x - 26, y], [x - 13, y - 6], [x, y], [x + 13, y + 6], [x + 26, y]], { role: 'primary', stroke: 3 }),
  },
  {
    name: bi('Well', 'कुआँ'),
    draw: (d, x, y) => d.circle([x, y], 7, { role: 'primary', stroke: 2.5 }),
  },
  {
    name: bi('Post office', 'डाकघर'),
    draw: (d, x, y) => d.text([x, y + 6], 'PO', { size: 16 }),
  },
  {
    name: bi('Temple', 'मंदिर'),
    draw: (d, x, y) => {
      d.poly([[x - 9, y + 8], [x, y - 8], [x + 9, y + 8]], { stroke: 2 });
      d.line([x, y - 8], [x, y - 16], { stroke: 2 });
      d.poly([[x, y - 16], [x + 8, y - 13], [x, y - 10]], { stroke: 1.5, fill: 'accent' });
    },
  },
  {
    name: bi('Trees', 'वृक्ष'),
    draw: (d, x, y) => [-12, 0, 12].forEach(dx => thing(d, 'tree', { at: [x + dx, y + 10], size: 9 })),
  },
];

const symbolsLesson: Lesson = {
  id: 'social-ch1-symbols',
  section: 'maps',
  title: bi('Symbols on maps', 'मानचित्र के प्रतीक चिह्न'),
  steps: [
    step(
      'why',
      bi('A big map has no room to draw every building. So map makers use small symbols instead.', 'बड़े मानचित्र पर हर भवन का चित्र बनाने की जगह नहीं होती। इसलिए मानचित्र निर्माता छोटे प्रतीक चिह्नों का उपयोग करते हैं।'),
      d => {
        thing(d, 'school', { at: [80, 120], size: 40 });
        d.after(0.8);
        arrow(d, [135, 100], [175, 100], { role: 'accent' });
        d.after(0.5);
        d.rect([205, 85], [235, 110], { stroke: 2.5 });
        d.poly([[235, 85], [250, 80], [235, 75]], { stroke: 2, fill: 'accent' });
        d.line([235, 75], [235, 85], { stroke: 2 });
        label(d, [80, 160], bi('drawing', 'चित्र'), 14);
        label(d, [225, 160], bi('symbol', 'प्रतीक चिह्न'), 14);
      },
      ['symbol', 'map'],
    ),
    step(
      'some',
      bi('Here are some symbols used on maps of India. Each has a fixed meaning.', 'भारत के मानचित्रों में उपयोग होने वाले कुछ प्रतीक चिह्न यहाँ हैं। हर चिह्न का एक तय अर्थ है।'),
      d => {
        SYMBOLS.forEach((s, i) => {
          const x = 58 + (i % 4) * 68;
          const y = 62 + Math.floor(i / 4) * 80;
          d.at(i * 0.45);
          s.draw(d, x, y);
          d.text([x, y + 32], s.name, { size: 11, at: i * 0.45 + 0.2 });
        });
      },
      ['symbol', 'river', 'well', 'post office'],
      pick(
        bi('On a map, what does a wavy line usually show?', 'मानचित्र पर लहरदार रेखा प्रायः क्या दिखाती है?'),
        [bi('A river', 'नदी'), bi('A railway line', 'रेलवे लाइन'), bi('A border', 'सीमा')],
        bi('A river', 'नदी'),
        bi('A river is drawn as a wavy line.', 'नदी को लहरदार रेखा से दिखाते हैं।'),
      ),
    ),
  ],
};

const G_BIG: GlobeSpec = { c: [160, 108], r: 76 };

const globeLesson: Lesson = {
  id: 'social-ch1-globe',
  section: 'mapping-earth',
  title: bi('Mapping the round Earth', 'पृथ्वी का मानचित्रण'),
  steps: [
    step(
      'orange',
      bi('The Earth is nearly round. Peel an orange and press the peel flat: it tears. A round surface cannot lie flat on paper.', 'पृथ्वी लगभग गोलाकार है। संतरे के छिलके को चपटा करो तो वह फट जाता है। गोल सतह कागज पर पूरी तरह समतल नहीं बनती।'),
      d => {
        d.circle([80, 105], 42, { role: 'accent', stroke: 3 });
        d.path([[80, 63], [80, 147]], { role: 'accent', stroke: 1.5, at: 0.3 });
        d.at(1.2);
        arrow(d, [132, 105], [162, 105], { role: 'ink' });
        d.at(1.8);
        [0, 1, 2, 3].forEach(k => {
          const cx = 190 + k * 28;
          d.poly([[cx, 70], [cx + 12, 105], [cx, 140], [cx - 12, 105]], { role: 'accent', stroke: 2.5, at: 1.8 + k * 0.3 });
        });
        d.at(3.2);
        [0, 1, 2].forEach(k => d.path([[204 + k * 28, 96], [210 + k * 28, 105], [204 + k * 28, 114]], { role: 'ink', stroke: 2, dash: true }));
        label(d, [80, 175], bi('orange', 'संतरा'), 14);
        label(d, [232, 175], bi('flat peel tears', 'छिलका फट जाता है'), 14);
      },
      ['orange', 'earth'],
    ),
    step(
      'globe',
      bi('A globe is round like the Earth. So it shows the Earth better than a flat map.', 'ग्लोब पृथ्वी जैसा ही गोल होता है। इसलिए वह समतल मानचित्र से बेहतर पृथ्वी को दिखाता है।'),
      d => {
        globe(d, G_BIG, { lats: [0, 30, 60, -30, -60], lons: [-60, -30, 0, 30, 60, 90, 120] });
        d.after(1.6);
        d.line([G_BIG.c[0], G_BIG.c[1] + G_BIG.r], [G_BIG.c[0], 200], { stroke: 3 });
        d.line([G_BIG.c[0] - 30, 200], [G_BIG.c[0] + 30, 200], { stroke: 3 });
      },
      ['globe', 'earth', 'globe and map'],
      pick(
        bi('Which shows the shape of the Earth best?', 'पृथ्वी का आकार सबसे अच्छी तरह कौन दिखाता है?'),
        [bi('A globe', 'ग्लोब'), bi('A flat map', 'समतल मानचित्र'), bi('A ruler', 'रूलर')],
        bi('A globe', 'ग्लोब'),
        bi('A globe is round, like the Earth.', 'ग्लोब पृथ्वी की तरह गोल है।'),
      ),
    ),
  ],
};

const CHESS_COLS: Bi[] = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((en, i) => bi(en, ['क', 'ख', 'ग', 'घ', 'ङ', 'च', 'छ', 'ज'][i] ?? en));
/** The pawn's move in the book: d2 to d4 (घ 2 to घ 4). */
export const PAWN = { col: 3, from: 2, to: 4 };
const CHESS_COL: Bi = CHESS_COLS[PAWN.col] ?? bi('d', 'घ');

const coordLesson: Lesson = {
  id: 'social-ch1-coordinates',
  section: 'mapping-earth',
  title: bi('Coordinates: two numbers find a place', 'निर्देशांक: दो संकेत, एक स्थान'),
  steps: [
    step(
      'market',
      bi('In a market with shops in straight rows: "Meet me at the 7th shop of the 5th row." Two numbers give the exact place.', 'सीधी पंक्तियों में दुकानों वाले बाजार में: “5वीं पंक्ति की 7वीं दुकान पर मिलो।” दो संख्याएँ सही स्थान बता देती हैं।'),
      d => {
        const x0 = 70;
        const y0 = 40;
        const cw = 24;
        const ch = 22;
        for (let r = 0; r < 6; r++) {
          for (let c = 0; c < 8; c++) {
            d.rect([x0 + c * cw + 2, y0 + r * ch + 2], [x0 + (c + 1) * cw - 2, y0 + (r + 1) * ch - 2], { role: 'grid', stroke: 1.5, at: 0.1 + r * 0.08, dur: 0.2 });
          }
          d.text([x0 - 12, y0 + r * ch + 16], String(r + 1), { size: 12, at: 0.6 });
        }
        for (let c = 0; c < 8; c++) {
          d.text([x0 + c * cw + cw / 2, y0 + 6 * ch + 16], String(c + 1), { size: 12, at: 0.8 });
        }
        label(d, [x0 - 12, y0 - 6], bi('row', 'पंक्ति'), 11, { at: 0.6 });
        label(d, [x0 + 8 * cw / 2, y0 + 6 * ch + 34], bi('shop', 'दुकान'), 12, { at: 0.8 });
        d.at(1.5);
        d.rect([x0, y0 + 4 * ch], [x0 + 8 * cw, y0 + 5 * ch], { role: 'primary', stroke: 2.5, dash: true });
        d.at(2.3);
        d.rect([x0 + 6 * cw, y0], [x0 + 7 * cw, y0 + 6 * ch], { role: 'accent', stroke: 2.5, dash: true });
        d.at(3.1);
        d.circle([x0 + 6.5 * cw, y0 + 4.5 * ch], 8, { role: 'ink', fill: 'accent' });
      },
      ['market', 'place'],
    ),
    step(
      'chess',
      bi('A chess board names each square with a letter and a number. The pawn moves from d2 to d4.', 'शतरंज के पटल पर हर खाने का नाम एक अक्षर और एक अंक से बनता है। प्यादा ‘घ’ 2 से ‘घ’ 4 पर गया।'),
      d => {
        const s = 17;
        const x0 = 92;
        const y0 = 30;
        for (let r = 0; r < 8; r++) {
          for (let c = 0; c < 8; c++) {
            if ((r + c) % 2 === 1) {
              d.rect([x0 + c * s, y0 + r * s], [x0 + (c + 1) * s, y0 + (r + 1) * s], { role: 'grid', fill: 'grid', fillOpacity: 0.35, noStroke: true, at: 0, dur: 0.2 });
            }
          }
        }
        d.rect([x0, y0], [x0 + 8 * s, y0 + 8 * s], { stroke: 2, at: 0 });
        CHESS_COLS.forEach((l, c) => d.text([x0 + c * s + s / 2, y0 + 8 * s + 16], l, { size: 13, at: 0.4 }));
        for (let r = 0; r < 8; r++) {
          d.text([x0 - 10, y0 + (7 - r) * s + 13], String(r + 1), { size: 12, at: 0.4 });
        }
        const cell = (col: number, row: number): Pt => [x0 + col * s + s / 2, y0 + (8 - row) * s + s / 2];
        d.at(1.2);
        d.dot([cell(PAWN.col, PAWN.from), cell(PAWN.col, PAWN.from), cell(PAWN.col, PAWN.to)], { role: 'accent', r: 6, dur: 2 });
        d.at(3.4);
        d.rect([x0 + PAWN.col * s, y0 + (8 - PAWN.to) * s], [x0 + (PAWN.col + 1) * s, y0 + (9 - PAWN.to) * s], { role: 'accent', stroke: 2.5 });
        label(d, [x0 + 8 * s + 40, 90], bi(`${CHESS_COL.en}${PAWN.from} → ${CHESS_COL.en}${PAWN.to}`, `${CHESS_COL.hi} ${PAWN.from} → ${CHESS_COL.hi} ${PAWN.to}`), 14);
      },
      ['निर्देशांक', 'चाल', 'grid'],
      pick(
        bi('How many signs name one square: a letter and…?', 'एक खाने का नाम कितने संकेतों से बनता है: एक अक्षर और…?'),
        [bi('a number', 'एक अंक'), bi('a colour', 'एक रंग'), bi('nothing more', 'कुछ नहीं')],
        bi('a number', 'एक अंक'),
        bi('A letter and a number are the two coordinates of a square.', 'अक्षर और अंक मिलकर खाने के दो निर्देशांक हैं।'),
      ),
    ),
  ],
};

const G_LAT: GlobeSpec = { c: [120, 108], r: 78, tilt: 16 };

const latitudeLesson: Lesson = {
  id: 'social-ch1-latitude',
  section: 'mapping-earth',
  title: bi('Latitude', 'अक्षांश'),
  steps: [
    step(
      'poles-equator',
      bi('Spin the globe. The top and bottom points are the North Pole and the South Pole. The equator circles the middle.', 'ग्लोब को घुमाओ। ऊपर और नीचे के बिंदु उत्तर ध्रुव और दक्षिण ध्रुव हैं। बीच में भूमध्य रेखा (विषुवत वृत्त) है।'),
      d => {
        globe(d, G_LAT, { poles: true });
        d.at(1);
        latitudeLine(d, G_LAT, 0, { role: 'accent', stroke: 3, dur: 0.8 });
        const n = globePoint(G_LAT, 90, 0).p;
        const s = globePoint(G_LAT, -90, 0).p;
        const e = globePoint(G_LAT, 0, 100).p;
        d.at(1.8);
        label(d, [n[0] + 70, n[1] + 4], bi('North Pole', 'उत्तर ध्रुव'), 13, { anchor: 'start' });
        d.line([n[0] + 6, n[1]], [n[0] + 66, n[1]], { role: 'grid', stroke: 1 });
        label(d, [s[0] + 70, s[1] + 4], bi('South Pole', 'दक्षिण ध्रुव'), 13, { anchor: 'start' });
        d.line([s[0] + 6, s[1]], [s[0] + 66, s[1]], { role: 'grid', stroke: 1 });
        label(d, [e[0] + 8, e[1] + 5], bi('Equator', 'भूमध्य रेखा'), 13, { anchor: 'start' });
      },
      ['north pole and south pole', 'equator', 'globe'],
    ),
    step(
      'parallels',
      bi('Lines of latitude run east to west, parallel to the equator. The equator is the biggest circle. They get smaller towards the poles.', 'अक्षांश रेखाएँ भूमध्य रेखा के समानांतर पूर्व से पश्चिम जाती हैं। भूमध्य रेखा सबसे बड़ा वृत्त है। ध्रुवों की ओर वृत्त छोटे होते जाते हैं।'),
      d => {
        globe(d, G_LAT, { poles: true });
        [0, 30, 60, -30, -60].forEach((la, i) => {
          d.at(0.8 + i * 0.6);
          latitudeLine(d, G_LAT, la, { role: la === 0 ? 'accent' : 'primary', stroke: la === 0 ? 3 : 2, dur: 0.5 });
          const p = globePoint(G_LAT, la, 100).p;
          label(d, [p[0] + 8, p[1] + 5], latDeg(la), 13, { anchor: 'start' });
        });
      },
      ['latitude', 'parallel', 'equator'],
    ),
    step(
      'degrees',
      bi('Latitude is measured in degrees from the equator. The equator is 0°. The poles are 90° N and 90° S.', 'अक्षांश को भूमध्य रेखा से अंशों (डिग्री) में मापते हैं। भूमध्य रेखा 0° है। ध्रुव 90° उ. और 90° द. हैं।'),
      d => {
        globe(d, G_LAT, { lats: [0, 30, 60, -30, -60], poles: true });
        const n = globePoint(G_LAT, 90, 0).p;
        const s = globePoint(G_LAT, -90, 0).p;
        const e = globePoint(G_LAT, 0, 100).p;
        d.at(1.4);
        label(d, [n[0] + 12, n[1] - 2], latDeg(90), 14, { anchor: 'start' });
        label(d, [e[0] + 8, e[1] + 5], latDeg(0), 14, { anchor: 'start' });
        label(d, [s[0] + 12, s[1] + 12], latDeg(-90), 14, { anchor: 'start' });
        d.at(2.4);
        arrow(d, [e[0] + 40, e[1] - 8], [e[0] + 40, n[1] + 10], { role: 'accent', dur: 1 });
        label(d, [e[0] + 58, (e[1] + n[1]) / 2], bi('N', 'उ.'), 14);
      },
      ['latitude', 'degree', 'north pole', 'south pole'],
      pick(
        bi('What is the latitude of the South Pole?', 'दक्षिण ध्रुव का अक्षांश क्या है?'),
        [latDeg(-90), latDeg(0), latDeg(90)],
        latDeg(-90),
        bi('Both poles are 90° from the equator; the South Pole is 90° S.', 'दोनों ध्रुव भूमध्य रेखा से 90° दूर हैं; दक्षिण ध्रुव 90° द. है।'),
      ),
    ),
    step(
      'climate',
      bi('Near the equator it is hot. Further away it is temperate. Near the poles it is cold.', 'भूमध्य रेखा के पास जलवायु गरम (उष्ण) होती है। उससे दूर शीतोष्ण होती है। ध्रुवों के पास ठंडी (शीत) होती है।'),
      d => {
        globe(d, G_LAT, { lats: [0, 30, 60, -30, -60] });
        const row = (la: number, text: Bi, at: number) => {
          const p = globePoint(G_LAT, la, 100).p;
          label(d, [p[0] + 12, p[1] + 5], text, 13, { anchor: 'start', at });
        };
        thing(d, 'sun', { at: [G_LAT.c[0], G_LAT.c[1] + 18], size: 12, start: 1 });
        row(0, bi('hot', 'उष्ण'), 1);
        row(45, bi('temperate', 'शीतोष्ण'), 1.8);
        row(-45, bi('temperate', 'शीतोष्ण'), 1.8);
        row(75, bi('cold', 'शीत'), 2.6);
        row(-75, bi('cold', 'शीत'), 2.6);
      },
      ['torrid zone tropical zone', 'frizid zone polar region', 'latitude'],
    ),
  ],
};

const G_LON: GlobeSpec = { c: [100, 104], r: 72, tilt: 14, facing: 10 };

const longitudeLesson: Lesson = {
  id: 'social-ch1-longitude',
  section: 'mapping-earth',
  title: bi('Longitude', 'देशांतर'),
  steps: [
    step(
      'meridians',
      bi('Meridians of longitude are half circles that run from one pole to the other.', 'देशांतर के याम्योत्तर अर्धवृत्त हैं, जो एक ध्रुव से दूसरे ध्रुव तक जाते हैं।'),
      d => {
        globe(d, G_LON, { poles: true });
        [-60, -30, 0, 30, 60].forEach((lo, i) => {
          d.at(0.8 + i * 0.5);
          meridianLine(d, G_LON, lo, { role: 'primary', stroke: 2, dur: 0.5 });
        });
        d.at(3.4);
        label(d, [240, 90], bi('pole to', 'ध्रुव से'), 14);
        label(d, [240, 110], bi('pole', 'ध्रुव तक'), 14);
      },
      ['longitude', 'north pole and south pole'],
    ),
    step(
      'prime',
      bi('In 1884 some countries chose the meridian through Greenwich, London, as 0°. It is called the prime meridian.', 'वर्ष 1884 में कुछ देशों ने लंदन के ग्रिनिच से जाने वाली याम्योत्तर को 0° माना। इसे प्रमुख याम्योत्तर कहते हैं।'),
      d => {
        globe(d, G_LON, { lons: [-60, -30, 30, 60], lats: [0] });
        d.at(1.4);
        meridianLine(d, G_LON, 0, { role: 'accent', stroke: 3.5, dur: 0.8 });
        const g = globePoint(G_LON, 51, 0).p;
        d.at(2.2);
        d.circle(g, 4, { fill: 'accent', role: 'ink' });
        d.line([g[0] + 5, g[1]], [190, 60], { role: 'grid', stroke: 1 });
        label(d, [195, 64], bi('Greenwich', 'ग्रिनिच'), 14, { anchor: 'start' });
        label(d, [195, 130], bi('0° = prime', '0° = प्रमुख'), 14, { anchor: 'start', at: 2.8 });
        label(d, [195, 148], bi('meridian', 'याम्योत्तर'), 14, { anchor: 'start', at: 2.8 });
      },
      ['prime meridian', 'longitude'],
    ),
    step(
      'east-west',
      bi(`Longitude goes from 0° to 180°, east (E) or west (W). New York is ${deg(PLACES.newYork).en}, Delhi ${deg(PLACES.delhi).en}, Tokyo ${deg(PLACES.tokyo).en}.`, `देशांतर 0° से 180° तक, पूर्व (पू.) या पश्चिम (प.) में होता है। न्यूयॉर्क ${deg(PLACES.newYork).hi}, दिल्ली ${deg(PLACES.delhi).hi}, टोक्यो ${deg(PLACES.tokyo).hi} पर है।`),
      d => {
        const nl = numberLine(d, { min: -180, max: 180, step: 30, x0: 36, x1: 284, y: 120, labelEvery: 2, label: v => (v === 0 ? '0°' : `${Math.abs(v)}`), size: 11, at: 0 });
        label(d, [60, 160], bi('← West', '← पश्चिम'), 13, { at: 0.8 });
        label(d, [260, 160], bi('East →', 'पूर्व →'), 13, { at: 0.8 });
        const mark = (lon: number, name: Bi, up: number, t: number) => {
          const p = nl.at(lon);
          d.circle(p, 5, { role: 'ink', fill: 'accent', at: t });
          d.line([p[0], p[1] - 6], [p[0], p[1] - up + 12], { role: 'grid', stroke: 1, at: t });
          d.text([p[0], p[1] - up], name, { size: 12, at: t + 0.1 });
          d.text([p[0], p[1] - up + 13], deg(lon), { size: 11, at: t + 0.1 });
        };
        mark(PLACES.newYork, bi('New York', 'न्यूयॉर्क'), 58, 1.4);
        mark(PLACES.delhi, bi('Delhi', 'दिल्ली'), 72, 2.2);
        mark(PLACES.tokyo, bi('Tokyo', 'टोक्यो'), 46, 3);
      },
      ['longitude', 'east', 'west', 'delhi'],
      pick(
        bi(`New York is at ${deg(PLACES.newYork).en}. Which side of the prime meridian is it?`, `न्यूयॉर्क ${deg(PLACES.newYork).hi} पर है। वह प्रमुख याम्योत्तर के किस ओर है?`),
        [bi('West', 'पश्चिम'), bi('East', 'पूर्व')],
        bi('West', 'पश्चिम'),
        bi('W (प.) means west of the prime meridian.', '‘प.’ का अर्थ है प्रमुख याम्योत्तर के पश्चिम में।'),
      ),
    ),
    step(
      'one-eighty',
      bi('180° W and 180° E are the same meridian. So we just write 180°.', '180° प. और 180° पू. एक ही देशांतर हैं। इसलिए इसे केवल 180° लिखते हैं।'),
      d => {
        d.circle([160, 110], 70, { stroke: 2.5 });
        d.circle([160, 110], 4, { fill: 'ink' });
        label(d, [160, 128], bi('North Pole', 'उत्तर ध्रुव'), 12, { at: 0.3 });
        d.line([160, 110], [160, 180], { role: 'primary', stroke: 3, at: 0.6 });
        label(d, [160, 196], bi('0°', '0°'), 14, { at: 0.8 });
        d.at(1.4);
        d.line([160, 110], [160, 40], { role: 'accent', stroke: 3.5 });
        label(d, [160, 30], bi('180°', '180°'), 15);
        d.at(2.2);
        d.path([[110, 160], [92, 110], [110, 62], [140, 45]], { role: 'ink', stroke: 2, dash: true, dur: 0.8 });
        d.path([[210, 160], [228, 110], [210, 62], [180, 45]], { role: 'ink', stroke: 2, dash: true, dur: 0.8 });
        label(d, [58, 110], bi('W', 'प.'), 14);
        label(d, [262, 110], bi('E', 'पू.'), 14);
      },
      ['longitude'],
    ),
  ],
};

const G_HEMI: GlobeSpec = { c: [160, 110], r: 70, tilt: 0, facing: 0 };

const gridLesson: Lesson = {
  id: 'social-ch1-grid',
  section: 'mapping-earth',
  title: bi('The grid and the hemispheres', 'ग्रिड और गोलार्ध'),
  steps: [
    step(
      'grid',
      bi(`Latitude and longitude together are a place's two coordinates. Delhi is at about ${DELHI.lat}° N and ${DELHI.lon}° E.`, `अक्षांश और देशांतर मिलकर किसी स्थान के दो निर्देशांक हैं। दिल्ली लगभग ${DELHI.lat}° उ. अक्षांश और ${DELHI.lon}° पू. देशांतर पर है।`),
      d => {
        const lat0 = 5;
        const lat1 = 40;
        const lon0 = 65;
        const lon1 = 100;
        const x = (lon: number) => 70 + ((lon - lon0) / (lon1 - lon0)) * 200;
        const y = (lat: number) => 30 + ((lat1 - lat) / (lat1 - lat0)) * 150;
        for (let lo = 70; lo <= 100; lo += 10) {
          d.line([x(lo), y(lat1)], [x(lo), y(lat0)], { role: 'grid', stroke: 1.5, at: 0.1 });
          d.text([x(lo), y(lat0) + 16], `${lo}°`, { size: 11, at: 0.3 });
        }
        for (let la = 10; la <= 40; la += 10) {
          d.line([x(lon0), y(la)], [x(lon1), y(la)], { role: 'grid', stroke: 1.5, at: 0.1 });
          d.text([x(lon0) - 6, y(la) + 4], latDeg(la), { size: 11, anchor: 'end', at: 0.3 });
        }
        d.at(1);
        d.line([x(DELHI.lon), y(lat0)], [x(DELHI.lon), y(DELHI.lat)], { role: 'primary', stroke: 2.5, dash: true, dur: 0.6 });
        d.at(1.7);
        d.line([x(lon0), y(DELHI.lat)], [x(DELHI.lon), y(DELHI.lat)], { role: 'accent', stroke: 2.5, dash: true, dur: 0.6 });
        d.at(2.4);
        d.circle([x(DELHI.lon), y(DELHI.lat)], 6, { role: 'ink', fill: 'accent' });
        label(d, [x(DELHI.lon) + 10, y(DELHI.lat) - 8], bi('Delhi', 'दिल्ली'), 14, { anchor: 'start' });
      },
      ['latitude', 'longitude', 'grid', 'निर्देशांक'],
    ),
    step(
      'hemispheres',
      bi('The equator cuts the Earth into the northern and southern hemispheres. The prime meridian makes the western and eastern hemispheres.', 'भूमध्य रेखा पृथ्वी को उत्तरी और दक्षिणी गोलार्ध में बाँटती है। प्रमुख याम्योत्तर पश्चिमी और पूर्वी गोलार्ध बनाती है।'),
      d => {
        globe(d, G_HEMI);
        d.at(0.8);
        d.line([90, 110], [230, 110], { role: 'accent', stroke: 3 });
        label(d, [160, 70], bi('Northern', 'उत्तरी'), 13);
        label(d, [160, 158], bi('Southern', 'दक्षिणी'), 13);
        d.at(2.2);
        d.line([160, 40], [160, 180], { role: 'primary', stroke: 3, dash: true });
        label(d, [60, 104], bi('Western', 'पश्चिमी'), 13);
        label(d, [262, 104], bi('Eastern', 'पूर्वी'), 13);
        label(d, [60, 120], bi('hemisphere', 'गोलार्ध'), 12);
        label(d, [262, 120], bi('hemisphere', 'गोलार्ध'), 12);
      },
      ['hemisphere', 'equator', 'prime meridian'],
      pick(
        bi('Which line divides the Earth into northern and southern hemispheres?', 'कौन-सी रेखा पृथ्वी को उत्तरी और दक्षिणी गोलार्ध में बाँटती है?'),
        [bi('The equator', 'भूमध्य रेखा'), bi('The prime meridian', 'प्रमुख याम्योत्तर'), bi('The date line', 'तिथि रेखा')],
        bi('The equator', 'भूमध्य रेखा'),
        bi('The equator is in the middle, between the two poles.', 'भूमध्य रेखा दोनों ध्रुवों के बीच में है।'),
      ),
    ),
    step(
      'ujjain',
      bi(`Long before Greenwich, India had its own prime meridian. It passed through Ujjayini (Ujjain), at about ${PLACES.ujjain}° E.`, `ग्रिनिच से बहुत पहले भारत की अपनी प्रमुख याम्योत्तर थी। इसे मध्य रेखा कहते थे। यह उज्जयिनी (उज्जैन) से, लगभग ${PLACES.ujjain}° पू. पर गुजरती थी।`),
      d => {
        const x = (lon: number) => 60 + ((lon - 68) / (97 - 68)) * 200;
        const y = (lat: number) => 30 + ((37 - lat) / (37 - 8)) * 150;
        const india: Array<[number, number]> = [
          [68, 23], [72, 21], [73, 16], [77, 8], [80, 13], [80, 16], [86, 20], [89, 22], [92, 22], [97, 27], [95, 29], [88, 27], [81, 30], [78, 35], [75, 36], [74, 33], [70, 28],
        ];
        d.poly(india.map(([lo, la]) => [x(lo), y(la)] as Pt), { stroke: 2, fill: 'tint', fillOpacity: 0.5, dur: 1 });
        d.at(1.2);
        d.line([x(PLACES.ujjain), y(37)], [x(PLACES.ujjain), y(8)], { role: 'accent', stroke: 3, dash: true, dur: 0.8 });
        d.at(2.2);
        d.circle([x(PLACES.ujjain), y(23.2)], 5, { role: 'ink', fill: 'accent' });
        label(d, [x(PLACES.ujjain) + 10, y(23.2) + 5], bi('Ujjain', 'उज्जैन'), 14, { anchor: 'start' });
        label(d, [x(PLACES.ujjain) + 6, y(8) + 4], deg(PLACES.ujjain), 12, { anchor: 'start' });
        label(d, [x(92), y(12)], bi('not to scale', 'पैमाने पर नहीं'), 11);
      },
      ['prime meridian', 'india', 'longitude'],
    ),
  ],
};

const TIME_LONS = [-45, -30, -15, 0, 15, 30, 45];

const timeLesson: Lesson = {
  id: 'social-ch1-local-time',
  section: 'time-zones',
  title: bi('Longitude and local time', 'देशांतर और स्थानीय समय'),
  steps: [
    step(
      'turn',
      bi(`The Earth turns once in 24 hours. One turn is 360°. So it turns ${DEG_PER_HOUR}° every hour (${DEG_PER_HOUR} × 24 = 360).`, `पृथ्वी 24 घंटे में एक चक्कर पूरा करती है। एक चक्कर 360° है। तो हर घंटे ${DEG_PER_HOUR}° (${DEG_PER_HOUR} × 24 = 360)।`),
      d => {
        thing(d, 'sun', { at: [50, 105], size: 26 });
        d.at(0.4);
        globe(d, { c: [190, 105], r: 60, tilt: 10 }, { lons: [-60, -30, 0, 30, 60] });
        d.at(1.6);
        d.path(
          Array.from({ length: 13 }, (_, i) => {
            const a = ((200 + i * 12) * Math.PI) / 180;
            return [190 + 78 * Math.cos(a), 105 + 18 * Math.sin(a) + 70] as Pt;
          }),
          { role: 'accent', stroke: 2.5, dur: 0.8 },
        );
        d.at(2.6);
        label(d, [190, 30], bi(`360° ÷ 24 = ${DEG_PER_HOUR}°`, `360° ÷ 24 = ${DEG_PER_HOUR}°`), 16);
        label(d, [190, 200], bi('west to east', 'पश्चिम से पूर्व'), 13);
      },
      ['earth', 'hour', 'degree'],
      pick(
        bi('How many degrees does the Earth turn in one hour?', 'पृथ्वी एक घंटे में कितने अंश घूमती है?'),
        [bi(`${DEG_PER_HOUR}°`, `${DEG_PER_HOUR}°`), bi('24°', '24°'), bi('360°', '360°')],
        bi(`${DEG_PER_HOUR}°`, `${DEG_PER_HOUR}°`),
        bi(`360° shared over 24 hours is ${DEG_PER_HOUR}° each hour.`, `360° को 24 घंटों में बाँटें तो हर घंटे ${DEG_PER_HOUR}°।`),
      ),
    ),
    step(
      'clocks',
      bi(`Noon at Greenwich (0°). Each ${DEG_PER_HOUR}° to the east adds one hour; each ${DEG_PER_HOUR}° to the west takes one hour away.`, `ग्रिनिच (0°) पर दोपहर 12 बजे हैं। पूर्व की ओर हर ${DEG_PER_HOUR}° पर एक घंटा जुड़ता है; पश्चिम की ओर हर ${DEG_PER_HOUR}° पर एक घंटा घटता है।`),
      d => {
        const nl = numberLine(d, { min: -45, max: 45, step: 15, x0: 46, x1: 274, y: 150, label: v => deg(v), size: 11, at: 0 });
        TIME_LONS.forEach((lon, i) => {
          const p = nl.at(lon);
          const t = 0.8 + i * 0.4;
          clock(d, [p[0], 92], 15, localHour(lon), 0, { at: t, role: lon === 0 ? 'accent' : 'ink' });
          d.text([p[0], 124], String(((localHour(lon) + 11) % 12) + 1), { size: 13, at: t + 0.3 });
        });
        label(d, [160, 50], bi('local time', 'स्थानीय समय'), 14, { at: 0.4 });
      },
      ['time', 'clock', 'longitude', 'noon'],
      pick(
        bi(`It is noon at Greenwich. What is the local time at 30° E?`, `ग्रिनिच पर दोपहर 12 बजे हैं। 30° पू. पर स्थानीय समय क्या है?`),
        [twelve(localHour(30)), twelve(localHour(-30)), twelve(localHour(15))],
        twelve(localHour(30)),
        bi(`30° E is 2 steps of ${DEG_PER_HOUR}° to the east: 2 hours later.`, `30° पू. पूर्व की ओर ${DEG_PER_HOUR}° के 2 कदम है: 2 घंटे आगे।`),
      ),
    ),
    step(
      'friends',
      bi(`Friends in Porbandar (Gujarat) and Tinsukia (Assam) talk. They are ${PORBANDAR_TINSUKIA_DEG}° apart, so local time differs by ${porbandarTinsukiaHours} hours. The sun sets first in Assam.`, `पोरबंदर (गुजरात) और तिनसुकिया (असम) के मित्र बात करते हैं। देशांतर में ${PORBANDAR_TINSUKIA_DEG}° का अंतर है, तो स्थानीय समय में ${porbandarTinsukiaHours} घंटे का अंतर। असम में सूर्य पहले डूबता है।`),
      d => {
        ground(d);
        person(d, { at: [70, 190], pose: 'say', look: 'girl', height: 96 });
        thing(d, 'sun', { at: [40, 50], size: 18 });
        label(d, [80, 72], bi('Porbandar', 'पोरबंदर'), 13);
        d.at(1);
        person(d, { at: [250, 190], pose: 'say', look: 'boy', height: 96, facing: 'left' });
        thing(d, 'moon', { at: [285, 50], size: 14 });
        label(d, [240, 72], bi('Tinsukia', 'तिनसुकिया'), 13);
        d.at(2);
        arrow(d, [120, 120], [200, 120], { role: 'accent' });
        label(d, [160, 108], bi(`${PORBANDAR_TINSUKIA_DEG}° east`, `${PORBANDAR_TINSUKIA_DEG}° पूर्व`), 13);
        label(d, [160, 142], bi(`${porbandarTinsukiaHours} hours ahead`, `${porbandarTinsukiaHours} घंटे आगे`), 13);
      },
      ['time', 'longitude'],
    ),
  ],
};

const standardLesson: Lesson = {
  id: 'social-ch1-standard-time',
  section: 'time-zones',
  title: bi('Standard time and time zones', 'मानक समय और समय क्षेत्र'),
  steps: [
    step(
      'ist',
      bi(`A country uses one standard time. Indian Standard Time (IST) is ${IST_AHEAD.h} hours ${IST_AHEAD.m} minutes ahead of Greenwich (GMT).`, `एक देश एक मानक समय अपनाता है। भारतीय मानक समय (आई.एस.टी.) ग्रिनिच (जी.एम.टी.) से ${IST_AHEAD.h} घंटे ${IST_AHEAD.m} मिनट आगे है।`),
      d => {
        clock(d, [85, 95], 40, 12, 0, { at: 0 });
        label(d, [85, 158], bi('London (GMT)', 'लंदन (जी.एम.टी.)'), 13, { at: 0.4 });
        label(d, [85, 178], twelve(12), 13, { at: 0.4 });
        d.at(1.2);
        arrow(d, [135, 95], [185, 95], { role: 'accent' });
        label(d, [160, 80], bi(`+${hm(IST_AHEAD.h, IST_AHEAD.m)}`, `+${hm(IST_AHEAD.h, IST_AHEAD.m)}`), 15);
        clock(d, [235, 95], 40, istWhenLondonNoon.h, istWhenLondonNoon.m, { at: 1.8 });
        label(d, [235, 158], bi('India (IST)', 'भारत (आई.एस.टी.)'), 13, { at: 2.2 });
        label(d, [235, 178], twelve(istWhenLondonNoon.h, istWhenLondonNoon.m), 13, { at: 2.2 });
      },
      ['time', 'clock', 'india'],
      pick(
        bi('It is 12 noon in London. What time is it in India?', 'लंदन में दोपहर 12 बजे हैं। भारत में कितने बजे हैं?'),
        [twelve(istWhenLondonNoon.h, istWhenLondonNoon.m), twelve(12 - IST_AHEAD.h, IST_AHEAD.m), twelve(12 + IST_AHEAD.h)],
        twelve(istWhenLondonNoon.h, istWhenLondonNoon.m),
        bi(`IST is ${IST_AHEAD.h} h ${IST_AHEAD.m} min ahead: 12:00 + ${hm(IST_AHEAD.h, IST_AHEAD.m)} = ${hm(istWhenLondonNoon.h, istWhenLondonNoon.m)}.`, `आई.एस.टी. ${IST_AHEAD.h} घंटे ${IST_AHEAD.m} मिनट आगे है: 12:00 + ${hm(IST_AHEAD.h, IST_AHEAD.m)} = ${hm(istWhenLondonNoon.h, istWhenLondonNoon.m)}।`),
      ),
    ),
    step(
      'zones',
      bi(`Big countries have many time zones. The USA has ${ZONES.usa}. Russia has ${ZONES.russia}: crossing it, you change your watch ${russiaWatchChanges} times.`, `बड़े देशों में कई समय क्षेत्र हैं। संयुक्त राज्य अमेरिका में ${ZONES.usa} हैं। रूस में ${ZONES.russia} हैं: उसे पार करते हुए घड़ी ${russiaWatchChanges} बार बदलनी पड़ेगी।`),
      d => {
        const x0 = 36;
        const w = 248 / ZONES.russia;
        for (let k = 0; k < ZONES.russia; k++) {
          d.rect([x0 + k * w, 70], [x0 + (k + 1) * w, 130], { role: 'grid', stroke: 1.5, fill: k % 2 ? 'tint' : undefined, fillOpacity: 0.6, at: k * 0.15, dur: 0.2 });
          d.text([x0 + k * w + w / 2, 106], String(k + 1), { size: 12, at: k * 0.15 + 0.1 });
        }
        label(d, [160, 56], bi(`Russia: ${ZONES.russia} time zones`, `रूस: ${ZONES.russia} समय क्षेत्र`), 15, { at: 0.2 });
        d.at(2);
        d.dot([[x0 + w / 2, 150], [x0 + 248 - w / 2, 150]], { role: 'accent', dur: 3 });
        for (let k = 1; k < ZONES.russia; k++) {
          d.line([x0 + k * w, 140], [x0 + k * w, 160], { role: 'accent', stroke: 2, at: 2 + (3 * k) / ZONES.russia, dur: 0.2 });
        }
        label(d, [160, 185], bi(`watch changed ${russiaWatchChanges} times`, `घड़ी ${russiaWatchChanges} बार बदली`), 14, { at: 5 });
      },
      ['time', 'clock'],
    ),
  ],
};

const SHIP = (d: Draw, x: number, y: number, t: number, dx: number): void => {
  const move = { at: t + 0.6, dur: 2, translate: [dx, 0] as Pt };
  d.poly([[x - 22, y], [x + 22, y], [x + 14, y + 12], [x - 14, y + 12]], { stroke: 2.5, at: t, move });
  d.line([x, y], [x, y - 26], { stroke: 2, at: t, move });
  d.poly([[x, y - 26], [x + 16, y - 6], [x, y - 6]], { stroke: 2, fill: 'tint', at: t, move });
};

const dateLineLesson: Lesson = {
  id: 'social-ch1-date-line',
  section: 'time-zones',
  title: bi('The International Date Line', 'अंतर्राष्ट्रीय तिथि रेखा'),
  steps: [
    step(
      'line',
      bi('Opposite the prime meridian, near 180°, is the International Date Line. The +12 and −12 time zones meet here.', 'प्रमुख याम्योत्तर के विपरीत, लगभग 180° पर, अंतर्राष्ट्रीय तिथि रेखा है। यहाँ +12 और −12 समय क्षेत्र मिलते हैं।'),
      d => {
        globe(d, { c: [160, 110], r: 72, tilt: 0, facing: 180 }, { lons: [150, 210] });
        d.at(1.2);
        d.path([[160, 38], [160, 80], [150, 100], [168, 128], [160, 182]], { role: 'accent', stroke: 3.5, dur: 1 });
        label(d, [120, 120], bi('+12', '+12'), 15, { at: 2.2 });
        label(d, [200, 120], bi('−12', '−12'), 15, { at: 2.2 });
        label(d, [160, 205], bi('about 180°, it bends', 'लगभग 180°, टेढ़ी-मेढ़ी'), 13, { at: 2.6 });
      },
      ['international date line', 'longitude'],
    ),
    step(
      'cross',
      bi('Cross it going east and you take away one day: Monday becomes Sunday. Going west you add one day: Sunday becomes Monday.', 'पूर्व की ओर जाते हुए इसे पार करो तो एक दिन घटाओ: सोमवार से रविवार। पश्चिम की ओर पार करो तो एक दिन जोड़ो: रविवार से सोमवार।'),
      d => {
        d.line([160, 30], [160, 190], { role: 'accent', stroke: 3.5, dash: true, at: 0 });
        label(d, [85, 50], bi('Monday', 'सोमवार'), 16, { at: 0.3 });
        label(d, [235, 50], bi('Sunday', 'रविवार'), 16, { at: 0.3 });
        d.line([30, 150], [290, 150], { role: 'primary', stroke: 2 });
        SHIP(d, 80, 120, 0.8, 150);
        arrow(d, [100, 180], [220, 180], { role: 'ink', at: 0.8 });
        label(d, [160, 210], bi('going east: −1 day', 'पूर्व की ओर: −1 दिन'), 14, { at: 3.4 });
      },
      ['international date line', 'day', 'monday', 'sunday'],
      pick(
        bi('A ship crosses the date line going west on Sunday. What day is it now?', 'एक जहाज रविवार को पश्चिम की ओर तिथि रेखा पार करता है। अब कौन-सा दिन है?'),
        [bi('Monday', 'सोमवार'), bi('Saturday', 'शनिवार'), bi('Sunday', 'रविवार')],
        bi('Monday', 'सोमवार'),
        bi('Going west you add one day: Sunday becomes Monday.', 'पश्चिम की ओर जाने पर एक दिन जुड़ता है: रविवार से सोमवार।'),
      ),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  subject: 'social',
  number: 1,
  topicId: 'class6.social.1',
  title: { en: 'Locating Places on the Earth', hi: 'पृथ्वी पर स्थानों की स्थिति' },
  sections: [
    { id: 'maps', title: bi('Maps and their parts', 'मानचित्र और उसके घटक'), ref: '1' },
    { id: 'mapping-earth', title: bi('Mapping the Earth', 'पृथ्वी का मानचित्रण'), ref: '1' },
    { id: 'time-zones', title: bi('Understanding time zones', 'समय क्षेत्र को समझना'), ref: '1' },
  ],
  lessons: [
    mapLesson,
    kindsLesson,
    componentsLesson,
    scaleLesson,
    directionsLesson,
    townDirLesson,
    symbolsLesson,
    globeLesson,
    coordLesson,
    latitudeLesson,
    longitudeLesson,
    gridLesson,
    timeLesson,
    standardLesson,
    dateLineLesson,
  ],
};

