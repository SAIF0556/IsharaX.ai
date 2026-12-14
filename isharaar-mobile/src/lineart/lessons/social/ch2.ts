/**
 * Class 6 Social Science, chapter 2: Oceans and Continents (महासागर एवं महाद्वीप). Book: Class_6_Books/SST/fhes102.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch2-`. Test: __tests__/lineart/social/chapter2.test.ts.
 *
 * The facts the pictures use (sizes in order, dates, counts) are data below; the test checks them against the
 * book. Maps are drawn from the rough outlines in gen/social/ch1-geo.ts, never traced from the book.
 */
import type { Draw } from '@/lineart/draw';
import { animal, ground, person, thing, glyph, type Glyph } from '@/lineart/gen/figures';
import { numberLine } from '@/lineart/gen/numberline';
import {
  OUTLINES,
  WORLD,
  arrow,
  bi,
  globe,
  globePoint,
  latitudeLine,
  lonLat,
  worldMap,
  type Continent,
  type GlobeSpec,
} from '@/lineart/gen/social/ch1-geo';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** About three-fourths of the Earth is water, about one-fourth is land. */
export const EARTH_PARTS = { water: 3, land: 1, of: 4 };

/**
 * The five oceans, with rough areas in million square kilometres (only their order is used: the book says
 * Pacific, Atlantic, Indian, Southern, Arctic from biggest to smallest). `at` is where the marker sits on the
 * world map (lon, lat).
 */
export const OCEANS = [
  { key: 'pacific', name: bi('Pacific', 'प्रशांत'), area: 168.7, at: [-145, -5] as [number, number] },
  { key: 'atlantic', name: bi('Atlantic', 'अटलांटिक'), area: 85.1, at: [-35, 12] as [number, number] },
  { key: 'indian', name: bi('Indian', 'हिंद'), area: 70.6, at: [75, -18] as [number, number] },
  { key: 'southern', name: bi('Southern', 'दक्षिणी'), area: 22, at: [20, -58] as [number, number] },
  { key: 'arctic', name: bi('Arctic', 'आर्कटिक'), area: 15.6, at: [0, 78] as [number, number] },
] as const;
export type OceanKey = (typeof OCEANS)[number]['key'];
export const oceansBySize: OceanKey[] = [...OCEANS].sort((a, b) => b.area - a.area).map(o => o.key);
const oceanName = (k: OceanKey): Bi => OCEANS.find(o => o.key === k)!.name;
const oceanFull = (k: OceanKey): Bi => {
  const n = oceanName(k);
  return bi(`${n.en} Ocean`, `${n.hi} महासागर`);
};

/** The seven continents with rough areas in million square kilometres; one square of the size picture is 2. */
export const CONTINENTS = [
  { key: 'asia', name: bi('Asia', 'एशिया'), area: 44.6 },
  { key: 'africa', name: bi('Africa', 'अफ्रीका'), area: 30.3 },
  { key: 'northAmerica', name: bi('North America', 'उत्तरी अमेरिका'), area: 24.7 },
  { key: 'southAmerica', name: bi('South America', 'दक्षिणी अमेरिका'), area: 17.8 },
  { key: 'antarctica', name: bi('Antarctica', 'अंटार्कटिका'), area: 14.2 },
  { key: 'europe', name: bi('Europe', 'यूरोप'), area: 10.2 },
  { key: 'australia', name: bi('Australia', 'आस्ट्रेलिया'), area: 8.6 },
] as const;
export type ContinentKey = (typeof CONTINENTS)[number]['key'];
export const SQUARE_AREA = 2;
export const squaresOf = (k: ContinentKey): number => Math.round(CONTINENTS.find(c => c.key === k)!.area / SQUARE_AREA);
export const continentsBySize: ContinentKey[] = [...CONTINENTS].sort((a, b) => b.area - a.area).map(c => c.key);
const cName = (k: ContinentKey): Bi => CONTINENTS.find(c => c.key === k)!.name;

/** Ways to count the continents (the book's table). */
export const COUNTINGS = [4, 5, 6, 7];
/** The five Olympic rings stand for five inhabited continents. */
export const OLYMPIC = [bi('Africa', 'अफ्रीका'), bi('America', 'अमेरिका'), bi('Asia', 'एशिया'), bi('Australia', 'आस्ट्रेलिया'), bi('Europe', 'यूरोप')];

/** The 2004 tsunami: India and 13 other countries were hit; more than 2 lakh people died. */
export const TSUNAMI = { day: 26, year: 2004, otherCountries: 13, deathsLakh: 2 };
export const tsunamiCountries = 1 + TSUNAMI.otherCountries;

/** India has more than 1,300 islands in two main groups. */
export const INDIA_ISLANDS = 1300;
/** India in Antarctica: the programme since 1981, the first base Dakshin Gangotri in 1983, two more later, about 40 teams. */
export const ANTARCTICA_INDIA = { programme: 1981, firstBase: 1983, laterBases: 2, teams: 40 };
export const indianBases = 1 + ANTARCTICA_INDIA.laterBases;
/** World Ocean Day: 8 June. Ocean plants make about half of the world's oxygen. */
export const OCEAN_DAY = { day: 8, month: bi('June', 'जून') };
export const OXYGEN_SHARE = { part: 1, of: 2 };

// ---------------------------------------------------------------------------------------------------
// Small drawing helpers.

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

/** A short row of wave marks (water that is not only shown by colour). */
function waves(d: Draw, x: number, y: number, n = 3, w = 14, o: { at?: number; role?: 'primary' | 'ink' | 'grid' } = {}): void {
  for (let k = 0; k < n; k++) {
    const x0 = x + k * (w + 4);
    const pts: Pt[] = Array.from({ length: 9 }, (_, i) => [x0 + (w * i) / 8, y - 3 * Math.sin((i / 8) * Math.PI * 2)] as Pt);
    d.path(pts, { role: o.role ?? 'primary', stroke: 2, at: o.at, dur: 0.25 });
  }
}

/** A numbered marker (a ring with a number). */
function marker(d: Draw, p: Pt, n: number, at?: number): void {
  d.circle(p, 8, { role: 'ink', stroke: 2, at, dur: 0.2 });
  d.text([p[0], p[1] + 4.5], String(n), { size: 12, at, dur: 0.2 });
}

/** A label joined to the point it names by a thin line. */
function tag(d: Draw, from: Pt, to: Pt, text: Bi, o: { at?: number; size?: number; anchor?: 'start' | 'middle' | 'end' } = {}): void {
  const size = o.size ?? 12;
  d.line(from, [to[0], to[1] - size * 0.35], { role: 'grid', stroke: 1, at: o.at, dur: 0.2 });
  d.text([to[0] + (o.anchor === 'end' ? -3 : o.anchor === 'start' ? 3 : 0), to[1] + (o.anchor && o.anchor !== 'middle' ? 0 : -2)], text, { size, anchor: o.anchor, at: o.at });
}

/** Land outlines seen on a globe (only the parts on the near side). */
function globeLand(d: Draw, g: GlobeSpec, names: Array<Continent | 'greenland'>, at = d.t): void {
  names.forEach((name, i) => {
    const pts = OUTLINES[name].filter(([, la]) => la > -80).map(([lo, la]) => globePoint(g, la, lo));
    const o = { role: 'ink' as const, stroke: 2, fill: 'tint' as const, fillOpacity: 0.7, at: at + i * 0.15, dur: 0.4 };
    if (pts.every(p => p.near)) {
      d.poly(pts.map(p => p.p), o);
      return;
    }
    let run: Pt[] = [];
    const flush = () => {
      if (run.length > 2) {
        d.poly(run, o);
      }
      run = [];
    };
    pts.forEach(p => (p.near ? run.push(p.p) : flush()));
    flush();
  });
}

/** The Earth seen from above a pole: rings of latitude, meridians meeting at the pole, and the land of that half. */
function polarView(d: Draw, c: Pt, r: number, north: boolean, at = d.t, grid = true): void {
  d.circle(c, r, { role: 'ink', stroke: 2.5, at, dur: 0.5 });
  if (grid) {
    [30, 60].forEach(lat => d.circle(c, (r * (90 - lat)) / 90, { role: 'grid', stroke: 1.2, at: at + 0.3, dur: 0.3 }));
    for (let lon = 0; lon < 360; lon += 30) {
      const a = (lon * Math.PI) / 180;
      d.line(c, [c[0] + r * Math.sin(a), c[1] + (north ? 1 : -1) * r * Math.cos(a)], { role: 'grid', stroke: 1, at: at + 0.4, dur: 0.3 });
    }
  }
  (Object.keys(OUTLINES) as Array<Continent | 'greenland'>).forEach((name, i) => {
    const raw = OUTLINES[name].filter(([, la]) => la > -80);
    const lat = (la: number) => (north ? la : -la);
    if (!raw.some(([, la]) => lat(la) > 0)) {
      return;
    }
    const pts = raw.map(([lo, la]) => {
      const rr = (r * (90 - Math.max(0, lat(la)))) / 90;
      const a = (lo * Math.PI) / 180;
      return [c[0] + rr * Math.sin(a), c[1] + (north ? 1 : -1) * rr * Math.cos(a)] as Pt;
    });
    d.poly(pts, { role: 'ink', stroke: 1.8, fill: 'tint', fillOpacity: 0.8, at: at + 0.6 + i * 0.1, dur: 0.4 });
  });
  d.circle(c, 2.5, { role: 'ink', fill: 'ink', at: at + 0.5, dur: 0.2 });
}

/** India, a rough outline of our own in (lon, lat). */
const INDIA: Array<[number, number]> = [
  [68.2, 23.5], [70, 20.8], [72.8, 19], [73.5, 16], [74.8, 12.8], [76.3, 9.5], [77.5, 8.1], [78.2, 9], [79.8, 10.3], [80.3, 13.1],
  [81.5, 16.3], [84.8, 19.2], [86.9, 21.3], [88.9, 21.8], [89.8, 26], [92, 25], [95, 27.2], [97, 28], [94, 29.3], [88.5, 27.9],
  [84, 28.5], [80.5, 30], [79, 31], [78, 33.2], [77, 35.5], [75.5, 36.5], [74, 34.5], [73.5, 32.2], [74.5, 30.2], [72.5, 28.5],
  [70, 27.2], [69.5, 25],
];
/** The India map box: lon 62..100, lat 37..2. */
const IN = (lon: number, lat: number): Pt => [56 + (lon - 62) * 4.7, 24 + (37 - lat) * 4.4];

function indiaMap(d: Draw, at = d.t, o: { islands?: boolean } = {}): void {
  d.poly(INDIA.map(([lo, la]) => IN(lo, la)), { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.7, at, dur: 0.8 });
  label(d, IN(78, 23), bi('India', 'भारत'), 15, { at: at + 0.5 });
  if (o.islands) {
    [10, 11, 12].forEach((la, i) => d.circle(IN(72.6 + (i % 2) * 0.6, la), 2.5, { role: 'ink', fill: 'ink', at: at + 0.8, dur: 0.2 }));
    [7, 8.5, 10, 11.5, 13].forEach(la => d.circle(IN(92.8, la), 2.5, { role: 'ink', fill: 'ink', at: at + 0.9, dur: 0.2 }));
  }
}

/** A small whale (side view, facing right). */
const WHALE: Glyph = p => {
  p.line([[-1, -0.1], [-0.6, -0.45], [0.2, -0.5], [0.8, -0.3], [1, 0.05], [0.8, 0.35], [0.1, 0.45], [-0.6, 0.35], [-1, -0.1]], 'ink', 3);
  p.line([[-1, -0.1], [-1.25, -0.5], [-1.1, -0.1], [-1.25, 0.3], [-1, -0.1]], 'ink', 3);
  p.ring([0.55, -0.12], 0.06, 'ink', 2, true);
  p.line([[0.3, -0.55], [0.25, -0.85], [0.1, -0.95]], 'primary', 2);
  p.line([[0.3, -0.55], [0.35, -0.85], [0.5, -0.95]], 'primary', 2);
};
/** A sailing ship. */
const SHIP: Glyph = p => {
  p.line([[-1, 0.3], [1, 0.3], [0.7, 0.75], [-0.75, 0.75], [-1, 0.3]], 'ink', 3);
  p.line([[0, 0.3], [0, -1]], 'ink', 3);
  p.line([[0, -0.9], [0.65, 0.15], [0, 0.15]], 'ink', 2.5, true, 'tint');
  p.line([[0, -0.75], [-0.55, 0.15], [0, 0.15]], 'ink', 2.5, true, 'tint');
};
/** A tall seaweed. */
const WEED: Glyph = p => {
  p.line([[0, 1], [-0.25, 0.6], [0.2, 0.2], [-0.2, -0.2], [0.15, -0.6], [-0.1, -1]], 'primary', 3);
  p.line([[-0.25, 0.6], [-0.6, 0.45]], 'primary', 2.5);
  p.line([[0.2, 0.2], [0.55, 0.05]], 'primary', 2.5);
  p.line([[-0.2, -0.2], [-0.55, -0.35]], 'primary', 2.5);
};
/** A penguin standing. */
const PENGUIN: Glyph = p => {
  p.line([[0, -0.6], [0.45, -0.2], [0.5, 0.5], [0.25, 0.95], [-0.25, 0.95], [-0.5, 0.5], [-0.45, -0.2], [0, -0.6]], 'ink', 3);
  p.ring([0, -0.75], 0.25, 'ink', 3);
  p.line([[0.22, -0.78], [0.5, -0.7], [0.22, -0.65]], 'accent', 2.5);
  p.line([[-0.15, -0.15], [0.15, -0.15], [0.25, 0.5], [0, 0.8], [-0.25, 0.5], [-0.15, -0.15]], 'grid', 2);
};
/** A siren tower that warns of a tsunami. */
const SIREN: Glyph = p => {
  p.line([[-0.3, 1], [0, -0.5], [0.3, 1]], 'ink', 3);
  p.line([[-0.15, 0.4], [0.15, 0.4]], 'ink', 2);
  p.line([[-0.25, -0.5], [0.25, -0.5], [0.25, -0.8], [-0.25, -0.8], [-0.25, -0.5]], 'ink', 3, true, 'tint');
  [0.45, 0.7].forEach(r => {
    p.line([[r, -0.95], [r + 0.15, -0.65], [r, -0.35]], 'accent', 2.5);
    p.line([[-r, -0.95], [-r - 0.15, -0.65], [-r, -0.35]], 'accent', 2.5);
  });
};

// ---------------------------------------------------------------------------------------------------
// Lessons: the blue planet.

const G_SPACE: GlobeSpec = { c: [160, 108], r: 80, tilt: -12, facing: 75 };

const bluePlanet: Lesson = {
  id: 'social-ch2-blue-planet',
  section: 'blue-planet',
  title: bi('The blue planet', 'नीला ग्रह'),
  steps: [
    step(
      'from-space',
      bi('Look at the Earth from space. Most of it is water. So it looks blue, and people call it the blue planet.', 'अंतरिक्ष से पृथ्वी को देखो। इसका अधिकांश भाग जल है। इसलिए यह नीली दिखती है और इसे ‘नीला ग्रह’ कहते हैं।'),
      d => {
        globe(d, G_SPACE);
        globeLand(d, G_SPACE, ['africa', 'asia', 'europe', 'australia', 'antarctica'], 0.6);
        d.at(2);
        waves(d, 120, 128, 2, 12);
        waves(d, 190, 150, 2, 12);
        d.at(2.6);
        tag(d, [148, 132], [62, 186], bi('water', 'जल'), { size: 14 });
        tag(d, [122, 92], [52, 40], bi('land', 'भूमि'), { size: 14 });
      },
      ['earth', 'water', 'blue'],
    ),
    step(
      'quarters',
      bi('About three-fourths of the Earth is water. Only about one-fourth is land.', 'पृथ्वी का लगभग तीन-चौथाई भाग जल से घिरा है। केवल लगभग एक-चौथाई भाग भूमि है।'),
      d => {
        const c: Pt = [110, 112];
        const r = 66;
        d.circle(c, r, { stroke: 2.5 });
        d.line([c[0] - r, c[1]], [c[0] + r, c[1]], { stroke: 2, at: 0.4 });
        d.line([c[0], c[1] - r], [c[0], c[1] + r], { stroke: 2, at: 0.4 });
        d.at(1);
        d.poly([c, [c[0] + r, c[1]], ...Array.from({ length: 10 }, (_, i) => {
          const a = (-(i + 1) * 9 * Math.PI) / 180;
          return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
        })], { role: 'ink', stroke: 2, fill: 'tint', fillOpacity: 0.9 });
        label(d, [c[0] + 30, c[1] - 24], bi('land', 'भूमि'), 13);
        d.at(1.8);
        waves(d, c[0] - 52, c[1] - 26, 2, 12);
        waves(d, c[0] - 52, c[1] + 30, 2, 12);
        waves(d, c[0] + 12, c[1] + 30, 2, 12);
        d.at(2.6);
        label(d, [250, 80], bi(`water ${EARTH_PARTS.water}/${EARTH_PARTS.of}`, `जल ${EARTH_PARTS.water}/${EARTH_PARTS.of}`), 16);
        label(d, [250, 130], bi(`land ${EARTH_PARTS.land}/${EARTH_PARTS.of}`, `भूमि ${EARTH_PARTS.land}/${EARTH_PARTS.of}`), 16);
      },
      ['water', 'land', 'earth'],
      pick(
        bi('About how much of the Earth is water?', 'पृथ्वी का लगभग कितना भाग जल है?'),
        [bi(`${EARTH_PARTS.water}/${EARTH_PARTS.of}`, `${EARTH_PARTS.water}/${EARTH_PARTS.of}`), bi(`${EARTH_PARTS.land}/${EARTH_PARTS.of}`, `${EARTH_PARTS.land}/${EARTH_PARTS.of}`), bi('1/2', '1/2')],
        bi(`${EARTH_PARTS.water}/${EARTH_PARTS.of}`, `${EARTH_PARTS.water}/${EARTH_PARTS.of}`),
        bi('Three of the four parts are water.', 'चार भागों में से तीन भाग जल हैं।'),
      ),
    ),
    step(
      'words',
      bi('The biggest bodies of water are called oceans. A very big, unbroken stretch of land is called a continent.', 'सबसे बड़ी जलराशियों को ‘महासागर’ कहते हैं। भूमि के एक बड़े निरंतर विस्तार को ‘महाद्वीप’ कहते हैं।'),
      d => {
        d.rect([28, 50], [148, 150], { role: 'grid', stroke: 2 });
        [70, 95, 120].forEach((y, i) => waves(d, 40, y, 5, 14, { at: 0.3 + i * 0.2 }));
        label(d, [88, 175], bi('Ocean', 'महासागर'), 16, { at: 0.8 });
        d.at(1.6);
        d.poly([[180, 60], [240, 50], [290, 75], [280, 130], [240, 150], [190, 135], [172, 100]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.7 });
        thing(d, 'mountain', { at: [215, 105], size: 16 });
        thing(d, 'tree', { at: [258, 120], size: 12 });
        label(d, [232, 175], bi('Continent', 'महाद्वीप'), 16, { at: 2.4 });
      },
      ['ocean', 'continent', 'landmass'],
    ),
  ],
};

const G_HALVES: GlobeSpec = { c: [110, 112], r: 76, tilt: 14, facing: 20 };

const hemispheres: Lesson = {
  id: 'social-ch2-hemispheres',
  section: 'blue-planet',
  title: bi('Land and water in the two halves', 'दोनों गोलार्धों में जल और भूमि'),
  steps: [
    step(
      'halves',
      bi('The equator cuts the Earth into two halves: the northern hemisphere and the southern hemisphere.', 'भूमध्य रेखा पृथ्वी को दो भागों में बाँटती है: उत्तरी गोलार्ध और दक्षिणी गोलार्ध।'),
      d => {
        globe(d, G_HALVES);
        d.at(0.8);
        latitudeLine(d, G_HALVES, 0, { role: 'accent', stroke: 3.5, dur: 0.8 });
        const eq = globePoint(G_HALVES, 0, 95).p;
        d.at(1.8);
        tag(d, [eq[0] - 6, eq[1]], [236, eq[1] + 4], bi('equator', 'भूमध्य रेखा'), { size: 13, anchor: 'start' });
        d.at(2.6);
        tag(d, [150, 70], [236, 56], bi('northern', 'उत्तरी'), { size: 14, anchor: 'start' });
        label(d, [239, 74], bi('hemisphere', 'गोलार्ध'), 14, { anchor: 'start' });
        d.at(3.2);
        tag(d, [150, 156], [236, 162], bi('southern', 'दक्षिणी'), { size: 14, anchor: 'start' });
        label(d, [239, 180], bi('hemisphere', 'गोलार्ध'), 14, { anchor: 'start' });
      },
      ['equator', 'hemisphere'],
    ),
    step(
      'polar',
      bi('Look at the Earth from above each pole. The northern half has much more land. The southern half has more water.', 'पृथ्वी को दोनों ध्रुवों के ऊपर से देखो। उत्तरी गोलार्ध में भूमि बहुत अधिक है। दक्षिणी गोलार्ध में जल अधिक है।'),
      d => {
        polarView(d, [86, 104], 64, true, 0, false);
        polarView(d, [234, 104], 64, false, 1.6, false);
        d.at(3.2);
        label(d, [86, 190], bi('Northern', 'उत्तरी गोलार्ध'), 14);
        label(d, [234, 190], bi('Southern', 'दक्षिणी गोलार्ध'), 14);
      },
      ['north pole', 'south pole', 'hemisphere', 'land'],
      pick(
        bi('Which hemisphere has more land?', 'किस गोलार्ध में भूमि अधिक है?'),
        [bi('Northern', 'उत्तरी'), bi('Southern', 'दक्षिणी')],
        bi('Northern', 'उत्तरी'),
        bi('Most continents lie north of the equator.', 'अधिकतर महाद्वीप भूमध्य रेखा के उत्तर में हैं।'),
      ),
    ),
    step(
      'lines',
      bi('On these round maps the circles are latitudes. The lines that meet at the pole are meridians of longitude.', 'इन गोल मानचित्रों में वृत्त अक्षांश हैं। ध्रुव पर मिलने वाली रेखाएँ देशांतर की याम्योत्तर हैं।'),
      d => {
        polarView(d, [100, 108], 76, true, 0, true);
        d.at(2);
        d.circle([100, 108], (76 * 60) / 90, { role: 'accent', stroke: 3, dur: 0.5 });
        tag(d, [150, 108 - (76 * 60) / 90 + 10], [200, 50], bi('latitude', 'अक्षांश'), { size: 14, anchor: 'start' });
        d.at(3);
        d.line([100, 108], [100 + 76 * Math.sin(Math.PI / 2), 108], { role: 'accent', stroke: 3, dash: true, dur: 0.5 });
        tag(d, [160, 108], [200, 140], bi('meridian', 'याम्योत्तर'), { size: 14, anchor: 'start' });
        d.at(3.8);
        tag(d, [102, 106], [200, 182], bi('North Pole', 'उत्तर ध्रुव'), { size: 14, anchor: 'start' });
      },
      ['latitude', 'longitude', 'north pole'],
      pick(
        bi('What are the lines that meet at the poles?', 'ध्रुवों पर मिलने वाली रेखाएँ क्या हैं?'),
        [bi('Meridians of longitude', 'देशांतर की याम्योत्तर'), bi('Latitudes', 'अक्षांश'), bi('The equator', 'भूमध्य रेखा')],
        bi('Meridians of longitude', 'देशांतर की याम्योत्तर'),
        bi('Meridians run from one pole to the other.', 'याम्योत्तर एक ध्रुव से दूसरे ध्रुव तक जाती हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Oceans.

const saltyWater: Lesson = {
  id: 'social-ch2-salty-water',
  section: 'oceans',
  title: bi('Salty water and fresh water', 'लवणीय जल और अलवणीय जल'),
  steps: [
    step(
      'salty',
      bi('Most of the water on Earth is in the oceans. Ocean water is salty. People and most land animals cannot drink it.', 'पृथ्वी का अधिकांश जल महासागरों में है। यह जल लवणीय (खारा) है। मानव और अधिकतर स्थलीय जीव इसे नहीं पी सकते।'),
      d => {
        d.path([[30, 60], [30, 160], [200, 160], [200, 60]], { stroke: 2.5 });
        [80, 105, 130].forEach((y, i) => waves(d, 40, y, 8, 14, { at: 0.3 + i * 0.2 }));
        label(d, [115, 185], bi('ocean: salty', 'महासागर: लवणीय'), 14, { at: 0.9 });
        d.at(1.8);
        thing(d, 'glass', { at: [258, 130], size: 20 });
        label(d, [258, 185], bi('fresh water', 'अलवणीय जल'), 14);
        d.at(2.6);
        d.line([228, 60], [288, 100], { role: 'accent', stroke: 3 });
        d.line([288, 60], [228, 100], { role: 'accent', stroke: 3 });
        label(d, [258, 50], bi('sea water', 'समुद्री जल'), 12);
      },
      ['salt', 'ocean', 'water'],
    ),
    step(
      'fresh',
      bi('Fresh water is only a very small share. It is in glaciers, rivers, lakes, the air and under the ground.', 'अलवणीय (पेय) जल बहुत थोड़ा है। यह हिमनद, नदियों, झीलों, वायुमंडल और भूमिगत जल के रूप में है।'),
      d => {
        const xs = [52, 112, 172, 232, 286] as [number, number, number, number, number];
        d.at(0);
        thing(d, 'mountain', { at: [xs[0], 120], size: 24 });
        d.path([[xs[0] - 10, 92], [xs[0], 84], [xs[0] + 10, 92]], { role: 'primary', stroke: 3, dash: true });
        label(d, [xs[0], 150], bi('glacier', 'हिमनद'), 12);
        d.at(0.8);
        thing(d, 'river', { at: [xs[1], 100], size: 22 });
        label(d, [xs[1], 150], bi('river', 'नदी'), 12);
        d.at(1.6);
        d.path(Array.from({ length: 25 }, (_, i) => [xs[2] + 22 * Math.cos((i * Math.PI) / 12), 104 + 11 * Math.sin((i * Math.PI) / 12)] as Pt), { stroke: 2.5 });
        waves(d, xs[2] - 14, 105, 2, 10);
        label(d, [xs[2], 150], bi('lake', 'झील'), 12);
        d.at(2.4);
        thing(d, 'cloud', { at: [xs[3], 98], size: 22 });
        label(d, [xs[3], 150], bi('air', 'वायुमंडल'), 12);
        d.at(3.2);
        d.line([xs[4] - 20, 92], [xs[4] + 12, 92], { stroke: 2.5 });
        waves(d, xs[4] - 18, 116, 2, 10);
        label(d, [xs[4] - 4, 150], bi('ground', 'भूमिगत'), 12);
      },
      ['freshwater', 'glacier', 'river', 'lake'],
      pick(
        bi('Which of these has fresh water?', 'इनमें से किसमें अलवणीय जल है?'),
        [bi('A river', 'नदी'), bi('The ocean', 'महासागर'), bi('The Arabian Sea', 'अरब सागर')],
        bi('A river', 'नदी'),
        bi('Oceans and seas are salty. Rivers have fresh water.', 'महासागर और सागर खारे हैं। नदियों में अलवणीय जल है।'),
      ),
    ),
    step(
      'save',
      bi('There is a lot of water, but little of it is fresh. So we hear of water shortage. We must save water.', 'जल बहुत है, पर अलवणीय जल थोड़ा है। इसलिए ‘जल संकट’ की बात होती है। हमें जल बचाना चाहिए।'),
      d => {
        ground(d, 180);
        thing(d, 'house', { at: [90, 180], size: 50 });
        d.at(0.8);
        [60, 100, 140, 200, 240].forEach((x, i) => thing(d, 'drop', { at: [x, 40 + (i % 2) * 14], size: 7, start: 0.8 + i * 0.15 }));
        d.at(1.8);
        d.path([[140, 124], [176, 124], [176, 150]], { role: 'ink', stroke: 3 });
        thing(d, 'bucket', { at: [178, 164], size: 15 });
        d.at(2.6);
        person(d, { at: [250, 180], pose: 'point', look: 'girl', height: 96, facing: 'left' });
        label(d, [178, 205], bi('rain water saved', 'वर्षा जल का संग्रह'), 13, { at: 3 });
      },
      ['drinking water', 'water', 'rain'],
    ),
  ],
};

/** Where the oceans' markers sit. */
const oceanAt = (k: OceanKey): Pt => {
  const o = OCEANS.find(x => x.key === k)!;
  return lonLat(WORLD, o.at[0], o.at[1]);
};

function oceanKey(d: Draw, at: number): void {
  OCEANS.forEach((o, i) => {
    const x = 34 + (i % 3) * 96;
    const y = i < 3 ? 204 : 224;
    marker(d, [x + 6, y - 4], i + 1, at + i * 0.2);
    d.text([x + 18, y], o.name, { size: 13, anchor: 'start', at: at + i * 0.2 });
  });
}

const fiveOceans: Lesson = {
  id: 'social-ch2-five-oceans',
  section: 'oceans',
  title: bi('The five oceans', 'पाँच महासागर'),
  steps: [
    step(
      'map',
      bi('The world map shows five oceans: Pacific, Atlantic, Indian, Southern (or Antarctic) and Arctic. Find each number.', 'विश्व के मानचित्र में पाँच महासागर हैं: प्रशांत, अटलांटिक, हिंद, दक्षिणी (या अंटार्कटिक) और आर्कटिक। हर संख्या खोजो।'),
      d => {
        worldMap(d, WORLD, { at: 0 });
        OCEANS.forEach((o, i) => marker(d, oceanAt(o.key), i + 1, 1.8 + i * 0.4));
        marker(d, lonLat(WORLD, 165, 15), 1, 1.8);
        oceanKey(d, 4);
      },
      ['ocean', 'map'],
    ),
    step(
      'joined',
      bi('The oceans are joined to each other. People drew their borders. Sea water flows from one ocean into another.', 'सभी महासागर आपस में जुड़े हुए हैं। उनकी सीमाएँ मानव ने बनाई हैं। समुद्री जल एक महासागर से दूसरे में बहता रहता है।'),
      d => {
        worldMap(d, WORLD, { at: 0, every: 0.05 });
        d.at(1.4);
        const a = lonLat(WORLD, -60, -60);
        const b = lonLat(WORLD, 20, -60);
        const c = lonLat(WORLD, 100, -55);
        const e = lonLat(WORLD, 150, -50);
        d.dot([a, b, c, e], { role: 'accent', dur: 3, r: 5 });
        d.path([a, b, c, e], { role: 'accent', stroke: 2.5, dash: true, dur: 3 });
        d.at(4.6);
        const f = lonLat(WORLD, -30, 10);
        const g = lonLat(WORLD, -20, 60);
        const h = lonLat(WORLD, 0, 78);
        d.dot([f, g, h], { role: 'accent', dur: 2, r: 5 });
        d.path([f, g, h], { role: 'accent', stroke: 2.5, dash: true, dur: 2 });
      },
      ['ocean', 'water'],
      pick(
        bi('Are the oceans cut off from each other?', 'क्या महासागर एक-दूसरे से अलग हैं?'),
        [bi('No, they are all joined', 'नहीं, सब जुड़े हैं'), bi('Yes, land divides them', 'हाँ, भूमि उन्हें बाँटती है')],
        bi('No, they are all joined', 'नहीं, सब जुड़े हैं'),
        bi('Sea water flows from one ocean into another.', 'समुद्री जल एक महासागर से दूसरे में बहता है।'),
      ),
    ),
    step(
      'sizes',
      bi('The Pacific is the biggest ocean. Then come the Atlantic, the Indian and the Southern Ocean. The Arctic is the smallest.', 'प्रशांत महासागर सबसे बड़ा है। फिर अटलांटिक, हिंद और दक्षिणी महासागर आते हैं। आर्कटिक सबसे छोटा है।'),
      d => {
        const max = Math.max(...OCEANS.map(o => o.area));
        oceansBySize.forEach((k, i) => {
          const o = OCEANS.find(x => x.key === k)!;
          const y = 46 + i * 34;
          const w = (o.area / max) * 180;
          d.at(i * 0.6);
          d.text([104, y + 5], o.name, { size: 14, anchor: 'end' });
          d.rect([112, y - 9], [112 + w, y + 9], { stroke: 2, fill: i === 0 ? 'accent' : 'primary', fillOpacity: 0.5, dur: 0.5 });
          d.text([118 + w, y + 5], String(i + 1), { size: 13, anchor: 'start' });
        });
        label(d, [200, 222], bi('1 = biggest, 5 = smallest', '1 = सबसे बड़ा, 5 = सबसे छोटा'), 13, { at: 3.4 });
      },
      ['ocean', 'big', 'small'],
      pick(
        bi('Which ocean is the smallest?', 'सबसे छोटा महासागर कौन-सा है?'),
        [oceanFull('arctic'), oceanFull('indian'), oceanFull('southern')],
        oceanFull(oceansBySize[oceansBySize.length - 1] as OceanKey),
        bi('The Arctic Ocean is the last and shortest bar.', 'आर्कटिक महासागर की पट्टी सबसे छोटी है।'),
      ),
    ),
  ],
};

const indiaSeas: Lesson = {
  id: 'social-ch2-india-seas',
  section: 'oceans',
  title: bi('The Indian Ocean and India', 'हिंद महासागर और भारत'),
  steps: [
    step(
      'neighbours',
      bi('The Indian Ocean has Asia to its north, Africa to its west, Australia to its east and the Southern Ocean to its south.', 'हिंद महासागर के उत्तर में एशिया, पश्चिम में अफ्रीका, पूर्व में आस्ट्रेलिया और दक्षिण में दक्षिणी महासागर है।'),
      d => {
        d.rect([96, 72], [224, 148], { role: 'grid', stroke: 2 });
        waves(d, 118, 96, 5, 12);
        label(d, [160, 120], bi('Indian Ocean', 'हिंद महासागर'), 14, { at: 0.4 });
        const sides: Array<[Pt, Pt, Bi]> = [
          [[160, 70], [160, 40], bi('Asia (north)', 'एशिया (उत्तर)')],
          [[94, 110], [64, 110], bi('Africa (west)', 'अफ्रीका (पश्चिम)')],
          [[226, 110], [256, 110], bi('Australia (east)', 'आस्ट्रेलिया (पूर्व)')],
          [[160, 150], [160, 178], bi('Southern Ocean (south)', 'दक्षिणी महासागर (दक्षिण)')],
        ];
        sides.forEach(([a, b, t], i) => {
          d.at(1 + i * 0.7);
          arrow(d, a, b, { role: 'accent', stroke: 2 });
          const horizontal = a[1] === b[1];
          if (horizontal) {
            label(d, [b[0], b[1] + (i === 1 ? 26 : 26)], t, 13);
          } else {
            label(d, [b[0], b[1] + (b[1] < a[1] ? -10 : 20)], t, 13);
          }
        });
      },
      ['asia', 'africa', 'australia', 'ocean'],
    ),
    step(
      'two-seas',
      bi('Near India the Indian Ocean has two parts: the Arabian Sea in the west and the Bay of Bengal in the east.', 'भारत के दोनों ओर हिंद महासागर के दो भाग हैं: पश्चिम में अरब सागर और पूर्व में बंगाल की खाड़ी।'),
      d => {
        indiaMap(d, 0);
        d.at(1.4);
        label(d, IN(66.5, 15), bi('Arabian', 'अरब'), 13);
        label(d, IN(66.5, 12), bi('Sea', 'सागर'), 13);
        waves(d, IN(64.5, 9)[0], IN(64.5, 9)[1], 2, 10);
        d.at(2.4);
        label(d, IN(89, 17), bi('Bay of', 'बंगाल की'), 13);
        label(d, IN(89, 14), bi('Bengal', 'खाड़ी'), 13);
        waves(d, IN(86, 11)[0], IN(86, 11)[1], 2, 10);
        d.at(3.4);
        label(d, IN(81, 4), bi('Indian Ocean', 'हिंद महासागर'), 14);
        d.at(4);
        d.text([IN(97, 20)[0], IN(97, 20)[1]], bi('E', 'पू.'), { size: 13 });
        d.text([IN(63, 20)[0], IN(63, 20)[1]], bi('W', 'प.'), { size: 13 });
      },
      ['india', 'sea', 'bay'],
      pick(
        bi('Which sea is to the west of India?', 'भारत के पश्चिम में कौन-सा सागर है?'),
        [bi('Arabian Sea', 'अरब सागर'), bi('Bay of Bengal', 'बंगाल की खाड़ी'), bi('Arctic Ocean', 'आर्कटिक महासागर')],
        bi('Arabian Sea', 'अरब सागर'),
        bi('The Arabian Sea is on the west; the Bay of Bengal is on the east.', 'अरब सागर पश्चिम में और बंगाल की खाड़ी पूर्व में है।'),
      ),
    ),
  ],
};

const seaLife: Lesson = {
  id: 'social-ch2-sea-life',
  section: 'oceans',
  title: bi('Life in the oceans', 'महासागरों में जीवन'),
  steps: [
    step(
      'layers',
      bi('Life is found in every part of the ocean, from the sunny surface down to the dark depths.', 'समुद्र के हर भाग में जीवन है: सूर्य की रोशनी वाली सतह से लेकर अंधेरी गहराइयों तक।'),
      d => {
        thing(d, 'sun', { at: [276, 34], size: 16 });
        waves(d, 30, 56, 13, 14);
        d.at(0.6);
        d.line([28, 126], [292, 126], { role: 'grid', stroke: 1.5, dash: true });
        d.line([28, 184], [292, 184], { stroke: 2.5 });
        label(d, [60, 76], bi('sunny', 'रोशनी'), 13, { anchor: 'start' });
        label(d, [60, 144], bi('dark', 'अंधेरा'), 13, { anchor: 'start' });
        d.at(1.2);
        animal(d, 'fish', { at: [150, 90], scale: 0.7 });
        animal(d, 'fish', { at: [230, 104], scale: 0.5, facing: 'left' });
        d.at(2);
        glyph(d, WHALE, { at: [200, 152], size: 30 });
        d.at(2.8);
        [60, 110, 262].forEach(x => glyph(d, WEED, { at: [x, 166], size: 16 }));
      },
      ['ocean', 'fish', 'whale'],
    ),
    step(
      'plants-animals',
      bi('Sea plants include small plants, algae and seaweeds. Sea animals include fish, dolphins, whales and sharks.', 'समुद्री वनस्पति जगत में छोटे पौधे, शैवाल और समुद्री घास हैं। समुद्री प्राणि जगत में मछलियाँ, डॉल्फिन, ह्वेल और शार्क हैं।'),
      d => {
        d.line([160, 40], [160, 190], { role: 'grid', stroke: 1.5 });
        label(d, [86, 44], bi('Sea plants', 'समुद्री वनस्पति'), 15);
        label(d, [236, 44], bi('Sea animals', 'समुद्री जीव-जंतु'), 15);
        d.at(0.8);
        glyph(d, WEED, { at: [60, 110], size: 26 });
        glyph(d, WEED, { at: [110, 116], size: 20 });
        label(d, [86, 168], bi('algae, seaweed', 'शैवाल, समुद्री घास'), 13);
        d.at(1.8);
        animal(d, 'fish', { at: [206, 96], scale: 0.6 });
        glyph(d, WHALE, { at: [252, 130], size: 26 });
        label(d, [236, 178], bi('fish, whale', 'मछली, ह्वेल'), 13);
      },
      ['algae', 'fish', 'dolphin', 'shark'],
      pick(
        bi('Algae belong to which group?', 'शैवाल किस समूह में आते हैं?'),
        [bi('Sea plants', 'समुद्री वनस्पति'), bi('Sea animals', 'समुद्री जीव-जंतु')],
        bi('Sea plants', 'समुद्री वनस्पति'),
        bi('Algae and seaweeds are sea plants.', 'शैवाल और समुद्री घास समुद्री पौधे हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Oceans and disasters.

const rainStorms: Lesson = {
  id: 'social-ch2-rain-storms',
  section: 'disasters',
  title: bi('Rain and storms from the oceans', 'महासागरों से वर्षा और तूफान'),
  steps: [
    step(
      'monsoon',
      bi('Clouds form over the oceans and bring rain to the continents. India\'s monsoon rain comes from the oceans.', 'महासागरों के ऊपर बादल बनते हैं और महाद्वीपों पर वर्षा लाते हैं। भारत की मानसूनी वर्षा महासागरों से आती है।'),
      d => {
        d.line([28, 170], [140, 170], { role: 'grid', stroke: 1 });
        waves(d, 34, 172, 6, 14);
        label(d, [84, 200], bi('ocean', 'महासागर'), 14);
        ground(d, 170, { at: 0 });
        d.line([150, 170], [292, 170], { stroke: 2.5 });
        label(d, [230, 200], bi('land', 'भूमि'), 14);
        d.at(0.8);
        [60, 100].forEach(x => arrow(d, [x, 150], [x, 110], { role: 'primary', stroke: 2 }));
        d.at(1.6);
        thing(d, 'cloud', { at: [84, 80], size: 26, move: { at: 2.4, dur: 1.6, translate: [130, 0] } });
        d.at(4.2);
        thing(d, 'rain', { at: [214, 120], size: 22 });
        thing(d, 'plant', { at: [250, 156], size: 14 });
        thing(d, 'plant', { at: [276, 156], size: 14 });
      },
      ['cloud', 'rain', 'monsoon', 'ocean'],
    ),
    step(
      'cyclone',
      bi('Oceans also give rise to storms. A cyclone brings very strong winds and heavy rain. It damages coasts far and wide.', 'महासागर तूफानों को भी जन्म देते हैं। चक्रवात में बहुत तेज़ हवाएँ और भारी वर्षा होती है। यह तटीय क्षेत्रों को क्षति पहुँचाता है।'),
      d => {
        const c: Pt = [100, 90];
        const spiral = (sgn: number): Pt[] =>
          Array.from({ length: 40 }, (_, i) => {
            const a = (i / 39) * Math.PI * 3.2 + (sgn > 0 ? 0 : Math.PI);
            const r = 6 + i * 1.2;
            return [c[0] + r * Math.cos(a), c[1] + r * 0.7 * Math.sin(a)] as Pt;
          });
        d.path(spiral(1), { role: 'ink', stroke: 2.5, dur: 1.2 });
        d.path(spiral(-1), { role: 'ink', stroke: 2.5, dur: 1.2 });
        waves(d, 30, 170, 6, 14, { at: 0.4 });
        d.line([190, 170], [292, 170], { stroke: 2.5 });
        d.at(1.6);
        [70, 95, 120].forEach(y => arrow(d, [160, y], [200, y + 6], { role: 'accent', stroke: 2 }));
        d.at(2.4);
        glyph(d, p => {
          p.line([[0, 1], [0.15, 0.2], [0.4, -0.5], [0.75, -0.9]], 'ink', 3);
          p.line([[0.4, -0.5], [0.95, -0.6]], 'primary', 3);
          p.line([[0.6, -0.75], [1, -1]], 'primary', 3);
        }, { at: [244, 140], size: 30 });
        thing(d, 'rain', { at: [270, 60], size: 18 });
        label(d, [100, 200], bi('cyclone', 'चक्रवात'), 14, { at: 3 });
        label(d, [244, 200], bi('coast', 'तट'), 14, { at: 3 });
      },
      ['cyclone', 'storm', 'rain'],
      pick(
        bi('What does a cyclone bring?', 'चक्रवात क्या लाता है?'),
        [bi('Strong winds and heavy rain', 'तेज़ हवाएँ और भारी वर्षा'), bi('Snow on the plains', 'मैदानों पर हिम'), bi('A dry, calm day', 'सूखा, शांत दिन')],
        bi('Strong winds and heavy rain', 'तेज़ हवाएँ और भारी वर्षा'),
        bi('A cyclone is a storm with very strong winds and heavy rain.', 'चक्रवात तेज़ हवाओं और भारी वर्षा वाला तूफान है।'),
      ),
    ),
  ],
};

const tsunami: Lesson = {
  id: 'social-ch2-tsunami',
  section: 'disasters',
  title: bi('Tsunami', 'सुनामी'),
  steps: [
    step(
      'cause',
      bi('A tsunami is a giant, powerful wave. It starts when an earthquake or a volcano shakes the ocean floor.', 'सुनामी विशाल और शक्तिशाली तरंगें हैं। ये महासागर तल में भूकंप या ज्वालामुखी के फटने से आती हैं।'),
      d => {
        d.path([[28, 190], [120, 190], [128, 180], [136, 192], [144, 182], [220, 182], [292, 120]], { stroke: 2.5 });
        d.line([28, 90], [250, 90], { role: 'grid', stroke: 1.5 });
        label(d, [60, 210], bi('ocean floor', 'महासागर तल'), 13);
        d.at(0.8);
        [0, 1, 2].forEach(k => d.path([[124 + k * 4, 172 - k * 10], [132 + k * 4, 166 - k * 10], [128 + k * 4, 160 - k * 10]], { role: 'accent', stroke: 2.5, at: 0.8 + k * 0.2 }));
        label(d, [132, 140], bi('earthquake', 'भूकंप'), 13, { at: 1.4 });
        d.at(2.2);
        const wave = (x: number, h: number): Pt[] => Array.from({ length: 13 }, (_, i) => [x - 30 + i * 5, 90 - h * Math.exp(-(((i - 6) / 3) ** 2))] as Pt);
        d.path(wave(140, 12), { role: 'primary', stroke: 3, hideAt: 3.4 });
        d.at(3.4);
        d.path(wave(200, 30), { role: 'primary', stroke: 3.5, hideAt: 4.6 });
        d.at(4.6);
        d.path(wave(250, 50), { role: 'primary', stroke: 4 });
        thing(d, 'house', { at: [282, 118], size: 12 });
        label(d, [200, 30], bi('tsunami', 'सुनामी'), 15);
      },
      ['tsunami', 'earthquake', 'volcano'],
    ),
    step(
      '2004',
      bi(`On ${TSUNAMI.day} December ${TSUNAMI.year} an earthquake near Indonesia caused a tsunami. India and ${TSUNAMI.otherCountries} other countries were hit.`, `${TSUNAMI.day} दिसंबर ${TSUNAMI.year} को इंडोनेशिया में आए भूकंप से सुनामी आई। भारत और ${TSUNAMI.otherCountries} अन्य देश इससे प्रभावित हुए।`),
      d => {
        indiaMap(d, 0, { islands: true });
        d.at(1);
        const src = IN(96, 4);
        d.circle(src, 6, { role: 'accent', stroke: 3 });
        label(d, [src[0] + 2, src[1] + 22], bi('Indonesia', 'इंडोनेशिया'), 12);
        d.at(1.8);
        arrow(d, [src[0] - 6, src[1] - 6], IN(92.8, 9), { role: 'accent', stroke: 2 });
        arrow(d, [src[0] - 8, src[1] - 2], IN(80.6, 11.5), { role: 'accent', stroke: 2 });
        arrow(d, [src[0] - 8, src[1] + 2], IN(77, 7.5), { role: 'accent', stroke: 2 });
        d.at(3.2);
        label(d, [244, 44], bi(`${TSUNAMI.day} Dec ${TSUNAMI.year}`, `${TSUNAMI.day} दिसंबर ${TSUNAMI.year}`), 14);
      },
      ['tsunami', 'india', 'earthquake'],
      pick(
        bi(`India and ${TSUNAMI.otherCountries} other countries were hit. How many countries in all?`, `भारत और ${TSUNAMI.otherCountries} अन्य देश प्रभावित हुए। कुल कितने देश?`),
        [bi(String(tsunamiCountries), String(tsunamiCountries)), bi(String(TSUNAMI.otherCountries), String(TSUNAMI.otherCountries)), bi('2', '2')],
        bi(String(tsunamiCountries), String(tsunamiCountries)),
        bi(`India plus ${TSUNAMI.otherCountries} more makes ${tsunamiCountries}.`, `भारत और ${TSUNAMI.otherCountries} देश मिलाकर ${tsunamiCountries} देश।`),
      ),
    ),
    step(
      'warning',
      bi('A tsunami can be predicted before it reaches the coast. Countries work together on a warning system, so people can move to safety.', 'सुनामी के तट से टकराने से पहले उसका अनुमान लग सकता है। देश मिलकर ‘पूर्व चेतावनी प्रणाली’ चलाते हैं, ताकि लोग सुरक्षित जगह जा सकें।'),
      d => {
        ground(d, 190);
        waves(d, 28, 186, 3, 14);
        glyph(d, SIREN, { at: [100, 150], size: 40 });
        d.at(1.2);
        person(d, { at: [170, 190], pose: 'run', look: 'woman', height: 84 });
        person(d, { at: [200, 190], pose: 'run', look: 'boy', height: 64 });
        d.at(2);
        d.path([[226, 190], [292, 120]], { stroke: 2.5 });
        arrow(d, [214, 160], [262, 120], { role: 'accent', stroke: 2 });
        label(d, [270, 104], bi('high ground', 'ऊँची जगह'), 13, { at: 2.6 });
      },
      ['tsunami', 'disaster management', 'disaster'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Continents.

const CONT_LABELS: Array<{ key: ContinentKey | 'greenlandNo'; at: [number, number]; to?: [number, number]; text: Bi }> = [
  { key: 'northAmerica', at: [-104, 50], text: bi('N. America', 'उ. अमेरिका') },
  { key: 'southAmerica', at: [-62, -14], to: [-125, -32], text: bi('S. America', 'द. अमेरिका') },
  { key: 'europe', at: [18, 52], to: [-15, 75], text: bi('Europe', 'यूरोप') },
  { key: 'asia', at: [100, 52], text: bi('Asia', 'एशिया') },
  { key: 'africa', at: [20, 8], text: bi('Africa', 'अफ्रीका') },
  { key: 'australia', at: [134, -26], to: [150, -50], text: bi('Australia', 'आस्ट्रेलिया') },
  { key: 'antarctica', at: [-10, -77], text: bi('Antarctica', 'अंटार्कटिका') },
];

const sevenContinents: Lesson = {
  id: 'social-ch2-seven-continents',
  section: 'continents',
  title: bi('The seven continents', 'सात महाद्वीप'),
  steps: [
    step(
      'map',
      bi('Most people count seven continents: Asia, Africa, North America, South America, Antarctica, Europe and Australia.', 'प्रायः सात महाद्वीप गिने जाते हैं: एशिया, अफ्रीका, उत्तरी अमेरिका, दक्षिणी अमेरिका, अंटार्कटिका, यूरोप और आस्ट्रेलिया।'),
      d => {
        worldMap(d, WORLD, { at: 0, every: 0.1 });
        CONT_LABELS.forEach((l, i) => {
          const p = lonLat(WORLD, l.at[0], l.at[1]);
          d.at(1.6 + i * 0.5);
          if (l.to) {
            const q = lonLat(WORLD, l.to[0], l.to[1]);
            tag(d, p, [q[0], q[1] + 4], l.text, { size: 11 });
          } else {
            d.text([p[0], p[1] + 4], l.text, { size: 11 });
          }
        });
      },
      ['continents', 'asia', 'africa', 'europe'],
    ),
    step(
      'counting',
      bi('Continents can be counted in other ways too. North and South America are one landmass. Europe and Asia together are called Eurasia.', 'महाद्वीपों को अन्य तरह से भी गिना जा सकता है। उत्तरी और दक्षिणी अमेरिका एक ही भूखंड हैं। यूरोप और एशिया को मिलाकर यूरेशिया कहते हैं।'),
      d => {
        worldMap(d, WORLD, { at: 0, every: 0.05 });
        d.at(1.4);
        d.path(Array.from({ length: 31 }, (_, i) => {
          const a = (i / 30) * Math.PI * 2;
          const c = lonLat(WORLD, -90, 15);
          return [c[0] + 42 * Math.cos(a), c[1] + 72 * Math.sin(a)] as Pt;
        }), { role: 'accent', stroke: 2.5, dash: true, dur: 1 });
        label(d, [lonLat(WORLD, -90, 15)[0], 30], bi('America', 'अमेरिका'), 13, { at: 2 });
        d.at(2.8);
        d.path(Array.from({ length: 31 }, (_, i) => {
          const a = (i / 30) * Math.PI * 2;
          const c = lonLat(WORLD, 75, 50);
          return [c[0] + 82 * Math.cos(a), c[1] + 36 * Math.sin(a)] as Pt;
        }), { role: 'accent', stroke: 2.5, dash: true, dur: 1 });
        label(d, [lonLat(WORLD, 95, 40)[0], 106], bi('Eurasia', 'यूरेशिया'), 14, { at: 3.6 });
      },
      ['continents', 'landmass', 'europe', 'asia'],
      pick(
        bi('Europe and Asia together are called…', 'यूरोप और एशिया को मिलाकर क्या कहते हैं?'),
        [bi('Eurasia', 'यूरेशिया'), bi('Australia', 'आस्ट्रेलिया'), bi('Antarctica', 'अंटार्कटिका')],
        bi('Eurasia', 'यूरेशिया'),
        bi('Europe + Asia = Eurasia: one big landmass.', 'यूरोप + एशिया = यूरेशिया: एक बड़ा भूखंड।'),
      ),
    ),
    step(
      'olympic',
      bi('The five Olympic rings stand for the five continents where people live: Africa, America, Asia, Australia and Europe.', 'ओलंपिक के पाँच छल्ले पाँच बसे हुए महाद्वीपों के प्रतीक हैं: अफ्रीका, अमेरिका, एशिया, आस्ट्रेलिया और यूरोप।'),
      d => {
        const centres: Pt[] = [[90, 80], [160, 80], [230, 80], [125, 110], [195, 110]];
        centres.forEach((c, i) => d.circle(c, 30, { role: i % 2 ? 'accent' : 'ink', stroke: 4, at: i * 0.4, dur: 0.4 }));
        d.at(2.4);
        OLYMPIC.forEach((n, i) => label(d, [40 + i * 60, i % 2 ? 190 : 172], n, 13, { at: 2.4 + i * 0.3 }));
      },
      ['continents', 'africa', 'asia', 'europe'],
      pick(
        bi('Which continent has no Olympic ring?', 'किस महाद्वीप के लिए ओलंपिक छल्ला नहीं है?'),
        [cName('antarctica'), cName('africa'), cName('asia')],
        cName('antarctica'),
        bi('No people live in Antarctica for good; it is very cold.', 'अंटार्कटिका बहुत ठंडा है; वहाँ लोग स्थायी रूप से नहीं बसे।'),
      ),
    ),
  ],
};

/** Square blocks for the size picture: where each continent's block starts and how many columns it has. */
const BLOCKS: Record<ContinentKey, { x: number; y: number; cols: number }> = {
  northAmerica: { x: 26, y: 52, cols: 6 },
  europe: { x: 132, y: 52, cols: 3 },
  asia: { x: 200, y: 52, cols: 6 },
  southAmerica: { x: 56, y: 118, cols: 3 },
  africa: { x: 132, y: 118, cols: 4 },
  australia: { x: 236, y: 140, cols: 2 },
  antarctica: { x: 111, y: 188, cols: 7 },
};
const SQ = 13;

const continentSizes: Lesson = {
  id: 'social-ch2-continent-sizes',
  section: 'continents',
  title: bi('Big and small continents', 'बड़े और छोटे महाद्वीप'),
  steps: [
    step(
      'squares',
      bi('Each square stands for the same area. Asia has the most squares, so it is the biggest. Australia has the fewest.', 'हर वर्ग बराबर क्षेत्र दिखाता है। एशिया में सबसे अधिक वर्ग हैं, वह सबसे बड़ा है। आस्ट्रेलिया में सबसे कम वर्ग हैं।'),
      d => {
        (Object.keys(BLOCKS) as ContinentKey[]).forEach((k, i) => {
          const b = BLOCKS[k];
          const n = squaresOf(k);
          const at = i * 0.6;
          for (let s = 0; s < n; s++) {
            const x = b.x + (s % b.cols) * SQ;
            const y = b.y + Math.floor(s / b.cols) * SQ;
            d.rect([x, y], [x + SQ, y + SQ], { role: 'ink', stroke: 1.2, fill: 'tint', fillOpacity: 0.8, at: at + s * 0.01, dur: 0.2 });
          }
          const w = Math.min(n, b.cols) * SQ;
          const below = k === 'antarctica';
          const y = below ? b.y + SQ + 16 : b.y - 6;
          d.text([b.x + w / 2, y], bi(`${cName(k).en} ${n}`, `${cName(k).hi} ${n}`), { size: 11, at: at + 0.2 });
        });
      },
      ['continents', 'asia', 'australia'],
      pick(
        bi('Which continent has the fewest squares?', 'किस महाद्वीप में सबसे कम वर्ग हैं?'),
        [cName('australia'), cName('europe'), cName('antarctica')],
        cName(continentsBySize[continentsBySize.length - 1] as ContinentKey),
        bi(`Australia has only ${squaresOf('australia')} squares: it is the smallest continent.`, `आस्ट्रेलिया में केवल ${squaresOf('australia')} वर्ग हैं: यह सबसे छोटा महाद्वीप है।`),
      ),
    ),
    step(
      'order',
      bi('From biggest to smallest: Asia, Africa, North America, South America, Antarctica, Europe, Australia.', 'सबसे बड़े से सबसे छोटे तक: एशिया, अफ्रीका, उत्तरी अमेरिका, दक्षिणी अमेरिका, अंटार्कटिका, यूरोप, आस्ट्रेलिया।'),
      d => {
        const max = squaresOf(continentsBySize[0] as ContinentKey);
        continentsBySize.forEach((k, i) => {
          const y = 36 + i * 24;
          const n = squaresOf(k);
          const w = (n / max) * 150;
          d.at(i * 0.45);
          d.text([124, y + 5], cName(k), { size: 13, anchor: 'end' });
          d.rect([132, y - 8], [132 + w, y + 8], { stroke: 2, fill: i === 0 ? 'accent' : 'primary', fillOpacity: 0.5, dur: 0.4 });
          d.text([138 + w, y + 5], String(n), { size: 12, anchor: 'start' });
        });
      },
      ['continents', 'big', 'small'],
      pick(
        bi('Which is bigger: Africa or North America?', 'कौन बड़ा है: अफ्रीका या उत्तरी अमेरिका?'),
        [cName('africa'), cName('northAmerica')],
        squaresOf('africa') > squaresOf('northAmerica') ? cName('africa') : cName('northAmerica'),
        bi(`Africa has ${squaresOf('africa')} squares; North America has ${squaresOf('northAmerica')}.`, `अफ्रीका के ${squaresOf('africa')} वर्ग हैं; उत्तरी अमेरिका के ${squaresOf('northAmerica')}।`),
      ),
    ),
  ],
};

const GREENLAND_BOX = { x: 80, y: 30, w: 220, h: 170 };

const islands: Lesson = {
  id: 'social-ch2-islands',
  section: 'continents',
  title: bi('Islands', 'द्वीप'),
  steps: [
    step(
      'island',
      bi('Land with water all around it is an island. Continents also have water all around, but they are too big to be called islands.', 'चारों ओर जल से घिरे भूखंड को द्वीप कहते हैं। महाद्वीप भी जल से घिरे हैं, पर बहुत बड़े होने के कारण उन्हें द्वीप नहीं कहते।'),
      d => {
        [70, 100, 130, 160].forEach((y, i) => waves(d, 40, y, 2, 12, { at: i * 0.1 }));
        [70, 100, 130, 160].forEach((y, i) => waves(d, 222, y, 2, 12, { at: i * 0.1 }));
        d.at(0.6);
        d.poly([[120, 120], [140, 92], [175, 88], [200, 110], [192, 140], [155, 150], [126, 142]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8 });
        thing(d, 'tree', { at: [162, 130], size: 12 });
        waves(d, 130, 64, 3, 12, { at: 1 });
        waves(d, 130, 176, 3, 12, { at: 1 });
        d.at(1.8);
        ([[160, 82], [204, 120], [160, 156], [116, 120]] as Pt[]).forEach(([x, y], i) => {
          const dx = x - 160;
          const dy = y - 120;
          arrow(d, [x + dx * 0.6, y + dy * 0.6], [x, y], { role: 'accent', stroke: 2, at: 1.8 + i * 0.3 });
        });
        label(d, [160, 210], bi('island', 'द्वीप'), 16, { at: 3.2 });
      },
      ['island', 'water', 'continent'],
    ),
    step(
      'greenland',
      bi('Greenland is the largest island in the world. It is as big as India\'s 10 largest states put together.', 'विश्व का सबसे बड़ा द्वीप ग्रीनलैंड है। उसका आकार भारत के 10 सबसे बड़े राज्यों के कुल क्षेत्रफल जितना है।'),
      d => {
        const box = GREENLAND_BOX;
        const pts = OUTLINES.greenland;
        const lons = pts.map(p => p[0]);
        const lats = pts.map(p => p[1]);
        const [lo0, lo1, la0, la1] = [Math.min(...lons), Math.max(...lons), Math.min(...lats), Math.max(...lats)];
        const s = Math.min(box.w / (lo1 - lo0) / 1.4, box.h / (la1 - la0));
        const proj = ([lo, la]: [number, number]): Pt => [box.x + 40 + (lo - lo0) * s * 0.7, box.y + (la1 - la) * s];
        d.poly(pts.map(proj), { stroke: 2.5, fill: 'tint', fillOpacity: 0.8, dur: 1 });
        label(d, [proj([-42, 72])[0], proj([-42, 72])[1]], bi('Greenland', 'ग्रीनलैंड'), 14, { at: 1 });
        d.at(1.8);
        Array.from({ length: 10 }, (_, i) => i).forEach(i => d.rect([30 + (i % 2) * 22, 60 + Math.floor(i / 2) * 22], [48 + (i % 2) * 22, 78 + Math.floor(i / 2) * 22], { stroke: 1.5, fill: 'primary', fillOpacity: 0.3, at: 1.8 + i * 0.15, dur: 0.2 }));
        label(d, [52, 190], bi('10 states', '10 राज्य'), 13, { at: 3.4 });
        label(d, [130, 200], bi('=', '='), 18, { at: 3.6 });
      },
      ['island', 'india'],
    ),
    step(
      'india-islands',
      bi(`India has more than ${INDIA_ISLANDS.toLocaleString('en-IN')} islands. Two main groups: Andaman and Nicobar in the Bay of Bengal, and Lakshadweep in the Arabian Sea.`, `भारत में 1,300 से अधिक द्वीप हैं। दो मुख्य द्वीप समूह: बंगाल की खाड़ी में अंडमान और निकोबार, और अरब सागर में लक्षद्वीप।`),
      d => {
        indiaMap(d, 0, { islands: true });
        d.at(1.4);
        tag(d, IN(73.2, 11), [IN(66, 6)[0], IN(66, 6)[1]], bi('Lakshadweep', 'लक्षद्वीप'), { size: 12 });
        d.at(2.4);
        tag(d, IN(92.4, 11), [IN(93, 18)[0] + 4, IN(93, 18)[1]], bi('Andaman and', 'अंडमान और'), { size: 12 });
        label(d, [IN(93, 18)[0] + 4, IN(93, 18)[1] + 14], bi('Nicobar', 'निकोबार'), 12);
      },
      ['island', 'archipelago', 'india'],
      pick(
        bi('Where are the Lakshadweep islands?', 'लक्षद्वीप द्वीप समूह कहाँ है?'),
        [bi('Arabian Sea', 'अरब सागर'), bi('Bay of Bengal', 'बंगाल की खाड़ी'), bi('Pacific Ocean', 'प्रशांत महासागर')],
        bi('Arabian Sea', 'अरब सागर'),
        bi('Lakshadweep lies west of India, in the Arabian Sea.', 'लक्षद्वीप भारत के पश्चिम में, अरब सागर में है।'),
      ),
    ),
  ],
};

const antarctica: Lesson = {
  id: 'social-ch2-antarctica',
  section: 'continents',
  title: bi('India in Antarctica', 'अंटार्कटिका में भारत'),
  steps: [
    step(
      'cold',
      bi('Antarctica is a continent with a very cold, harsh climate. Most of it is covered with ice.', 'अंटार्कटिका ऐसा महाद्वीप है जहाँ की जलवायु बहुत ठंडी और कठोर है। इसका अधिकांश भाग हिम से ढका है।'),
      d => {
        polarView(d, [96, 110], 70, false, 0, false);
        label(d, [96, 202], bi('Antarctica', 'अंटार्कटिका'), 14, { at: 1.2 });
        d.at(1.6);
        d.path([[180, 170], [196, 120], [214, 140], [236, 96], [262, 136], [292, 150], [292, 170]], { stroke: 2.5 });
        d.path([[196, 120], [206, 132], [214, 140]], { role: 'primary', stroke: 2, dash: true });
        d.path([[236, 96], [246, 112], [256, 126]], { role: 'primary', stroke: 2, dash: true });
        d.line([180, 170], [292, 170], { stroke: 2 });
        glyph(d, PENGUIN, { at: [214, 154], size: 13, standing: false });
        glyph(d, PENGUIN, { at: [240, 156], size: 11 });
        label(d, [236, 202], bi('ice and cold', 'हिम और ठंड'), 14, { at: 2.4 });
      },
      ['antarctica', 'cold', 'snow'],
    ),
    step(
      'research',
      bi(`India has explored Antarctica since ${ANTARCTICA_INDIA.programme}. In ${ANTARCTICA_INDIA.firstBase} it set up its first base, Dakshin Gangotri. Two more were set up later.`, `भारत ${ANTARCTICA_INDIA.programme} से अंटार्कटिका में अन्वेषण कर रहा है। ${ANTARCTICA_INDIA.firstBase} में पहला बेस स्टेशन ‘दक्षिण गंगोत्री’ बना। बाद में दो और बने।`),
      d => {
        const nl = numberLine(d, { min: 1980, max: 1985, x0: 50, x1: 270, y: 150, size: 13, at: 0 });
        d.at(1);
        d.circle(nl.at(ANTARCTICA_INDIA.programme), 6, { role: 'accent', fill: 'accent' });
        label(d, [nl.at(ANTARCTICA_INDIA.programme)[0], 120], bi('programme starts', 'कार्यक्रम शुरू'), 13);
        d.at(2);
        d.circle(nl.at(ANTARCTICA_INDIA.firstBase), 6, { role: 'ink', fill: 'ink' });
        d.rect([nl.at(ANTARCTICA_INDIA.firstBase)[0] - 16, 72], [nl.at(ANTARCTICA_INDIA.firstBase)[0] + 16, 92], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8 });
        d.line([nl.at(ANTARCTICA_INDIA.firstBase)[0], 72], [nl.at(ANTARCTICA_INDIA.firstBase)[0], 56], { stroke: 2 });
        d.path([[nl.at(ANTARCTICA_INDIA.firstBase)[0], 56], [nl.at(ANTARCTICA_INDIA.firstBase)[0] + 14, 61], [nl.at(ANTARCTICA_INDIA.firstBase)[0], 66]], { role: 'accent', stroke: 2 });
        label(d, [nl.at(ANTARCTICA_INDIA.firstBase)[0], 116], bi('Dakshin Gangotri', 'दक्षिण गंगोत्री'), 13);
      },
      ['antarctica', 'india', 'base', 'research'],
      pick(
        bi('What was India\'s first base in Antarctica called?', 'अंटार्कटिका में भारत के पहले बेस स्टेशन का नाम क्या था?'),
        [bi('Dakshin Gangotri', 'दक्षिण गंगोत्री'), bi('Lakshadweep', 'लक्षद्वीप'), bi('Greenland', 'ग्रीनलैंड')],
        bi('Dakshin Gangotri', 'दक्षिण गंगोत्री'),
        bi(`It was set up in ${ANTARCTICA_INDIA.firstBase}.`, `यह ${ANTARCTICA_INDIA.firstBase} में बना।`),
      ),
    ),
    step(
      'scientists',
      bi(`About ${ANTARCTICA_INDIA.teams} teams of Indian scientists have studied the climate there. Their home even has a library and a post office.`, `लगभग ${ANTARCTICA_INDIA.teams} भारतीय वैज्ञानिक दलों ने वहाँ जलवायु पर शोध किया है। उनके आवास में पुस्तकालय और डाकघर भी है।`),
      d => {
        ground(d, 186);
        d.rect([150, 106], [284, 186], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5 });
        d.path([[144, 108], [217, 70], [290, 108]], { stroke: 2.5 });
        d.at(0.8);
        person(d, { at: [80, 186], pose: 'hold', look: 'woman', height: 100, holding: 'book' });
        d.at(1.6);
        thing(d, 'book', { at: [184, 140], size: 14 });
        label(d, [184, 172], bi('library', 'पुस्तकालय'), 12);
        d.at(2.4);
        d.rect([232, 128], [262, 148], { stroke: 2 });
        d.path([[232, 128], [247, 140], [262, 128]], { stroke: 2 });
        label(d, [247, 172], bi('post office', 'डाकघर'), 12);
      },
      ['scientist', 'library', 'post office', 'climate'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Oceans and life.

const oceansLife: Lesson = {
  id: 'social-ch2-oceans-and-life',
  section: 'ocean-life',
  title: bi('Why oceans matter to us', 'महासागर हमारे लिए क्यों ज़रूरी हैं'),
  steps: [
    step(
      'rain',
      bi('Rain on the continents comes from the oceans. Without oceans there would be no rain, and the Earth would become a desert.', 'महाद्वीपों पर वर्षा महासागरों से होती है। महासागरों के बिना वर्षा नहीं होगी और पृथ्वी मरुस्थल बन जाएगी।'),
      d => {
        waves(d, 30, 120, 5, 14);
        thing(d, 'cloud', { at: [80, 70], size: 22 });
        thing(d, 'rain', { at: [80, 100], size: 14 });
        label(d, [80, 160], bi('with oceans', 'महासागर हों तो'), 13);
        thing(d, 'plant', { at: [124, 110], size: 12 });
        d.at(1.6);
        d.line([160, 40], [160, 180], { role: 'grid', stroke: 1.5 });
        d.at(2);
        thing(d, 'sun', { at: [236, 60], size: 18 });
        d.path([[180, 124], [200, 116], [222, 124], [244, 114], [270, 124], [290, 118]], { stroke: 2.5 });
        [196, 236, 274].forEach(x => d.path([[x, 128], [x + 4, 136], [x - 2, 142]], { role: 'grid', stroke: 1.5 }));
        label(d, [236, 160], bi('no oceans: desert', 'न हों तो: मरुस्थल'), 13);
      },
      ['rain', 'ocean', 'desert'],
    ),
    step(
      'lungs',
      bi('Ocean plants make about half of the world\'s oxygen. So oceans are called the lungs of the Earth.', 'दुनिया-भर की लगभग आधी ऑक्सीजन महासागर का वनस्पति जगत बनाता है। इसलिए महासागरों को ‘पृथ्वी के फेफड़े’ कहते हैं।'),
      d => {
        const c: Pt = [100, 112];
        const r = 60;
        d.circle(c, r, { stroke: 2.5 });
        d.line([c[0], c[1] - r], [c[0], c[1] + r], { stroke: 2, at: 0.4 });
        d.at(1);
        d.poly([[c[0], c[1] - r], ...Array.from({ length: 19 }, (_, i) => {
          const a = ((-90 - i * 10) * Math.PI) / 180;
          return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
        })], { role: 'ink', stroke: 2, fill: 'primary', fillOpacity: 0.35 });
        glyph(d, WEED, { at: [72, 112], size: 20 });
        label(d, [100, 196], bi(`oxygen: ${OXYGEN_SHARE.part}/${OXYGEN_SHARE.of} from oceans`, `ऑक्सीजन: ${OXYGEN_SHARE.part}/${OXYGEN_SHARE.of} महासागर से`), 13, { at: 1.6 });
        d.at(2.4);
        glyph(d, p => {
          p.line([[-0.1, -1], [-0.1, -0.3], [-0.5, -0.5], [-0.9, 0], [-0.8, 0.8], [-0.3, 0.9], [-0.1, 0.4], [-0.1, -0.3]], 'ink', 3);
          p.line([[0.1, -1], [0.1, -0.3], [0.5, -0.5], [0.9, 0], [0.8, 0.8], [0.3, 0.9], [0.1, 0.4], [0.1, -0.3]], 'ink', 3);
        }, { at: [240, 104], size: 40 });
        label(d, [240, 172], bi('lungs of the Earth', 'पृथ्वी के फेफड़े'), 14, { at: 3 });
      },
      ['oxygen', 'lungs', 'ocean'],
      pick(
        bi('How much of the world\'s oxygen do ocean plants make?', 'महासागर के पौधे विश्व की कितनी ऑक्सीजन बनाते हैं?'),
        [bi('About half', 'लगभग आधी'), bi('Almost none', 'लगभग कुछ नहीं'), bi('All of it', 'पूरी')],
        bi('About half', 'लगभग आधी'),
        bi('About half of the oxygen comes from ocean plants.', 'लगभग आधी ऑक्सीजन महासागर के पौधों से आती है।'),
      ),
    ),
    step(
      'people',
      bi('Since early times people have used the seas to travel, to trade goods and to catch fish for food.', 'आरंभ से ही लोगों ने महासागरों में यात्रा की, सामान का व्यापार किया और भोजन के लिए मछली पकड़ी।'),
      d => {
        waves(d, 30, 150, 13, 14);
        glyph(d, SHIP, { at: [90, 118], size: 34, move: { at: 1, dur: 3, translate: [60, 0] } });
        d.at(1.2);
        d.rect([60, 132], [80, 144], { stroke: 2, fill: 'accent', fillOpacity: 0.4, move: { at: 1, dur: 3, translate: [60, 0] } });
        d.at(2.4);
        animal(d, 'fish', { at: [230, 190], scale: 0.5 });
        animal(d, 'fish', { at: [270, 200], scale: 0.4, facing: 'left' });
        label(d, [90, 206], bi('travel and trade', 'यात्रा और व्यापार'), 13, { at: 3 });
        label(d, [250, 222], bi('fishing', 'मछली पकड़ना'), 13, { at: 3 });
      },
      ['ship', 'trade', 'fishing', 'travel'],
    ),
  ],
};

const saveOceans: Lesson = {
  id: 'social-ch2-save-oceans',
  section: 'ocean-life',
  title: bi('Saving the oceans', 'महासागरों को बचाना'),
  steps: [
    step(
      'ocean-day',
      bi(`The United Nations named ${OCEAN_DAY.day} ${OCEAN_DAY.month.en} World Ocean Day. Oceans give us food and medicine.`, `संयुक्त राष्ट्र ने ${OCEAN_DAY.day} ${OCEAN_DAY.month.hi} को ‘विश्व महासागर दिवस’ घोषित किया है। महासागर हमें भोजन और औषधि देते हैं।`),
      d => {
        d.rect([60, 50], [160, 170], { stroke: 2.5 });
        d.rect([60, 50], [160, 80], { stroke: 2.5, fill: 'accent', fillOpacity: 0.3 });
        label(d, [110, 72], OCEAN_DAY.month, 16);
        d.text([110, 140], String(OCEAN_DAY.day), { size: 44 });
        d.at(1.4);
        waves(d, 190, 90, 4, 14);
        animal(d, 'fish', { at: [236, 136], scale: 0.6 });
        label(d, [236, 186], bi('World Ocean Day', 'विश्व महासागर दिवस'), 13, { at: 2 });
      },
      ['ocean', 'june', 'food', 'medicine'],
    ),
    step(
      'plastic',
      bi('Every year people throw lakhs of tonnes of plastic into the sea. It puts sea animals in danger. Catching too many fish also harms sea life.', 'हम हर वर्ष लाखों टन प्लास्टिक कचरा समुद्र में फेंकते हैं। इससे समुद्री जीव संकट में पड़ते हैं। अधिक मछली पकड़ना भी समुद्री जीवन को हानि पहुँचाता है।'),
      d => {
        waves(d, 30, 60, 13, 14);
        thing(d, 'bottle', { at: [90, 100], size: 18, rotate: 70 });
        thing(d, 'bag', { at: [150, 130], size: 16 });
        d.at(1.2);
        animal(d, 'fish', { at: [230, 140], scale: 0.6, facing: 'left' });
        d.at(2);
        d.line([200, 110], [262, 170], { role: 'accent', stroke: 3 });
        d.line([262, 110], [200, 170], { role: 'accent', stroke: 3 });
        label(d, [160, 200], bi('plastic waste harms sea life', 'प्लास्टिक कचरा समुद्री जीवन को हानि'), 13, { at: 2.6 });
      },
      ['plastic', 'pollution', 'waste', 'fish'],
      pick(
        bi('What puts sea animals in danger?', 'समुद्री जीवों को संकट में क्या डालता है?'),
        [bi('Plastic waste', 'प्लास्टिक कचरा'), bi('Sunlight', 'सूर्य की रोशनी'), bi('Seaweed', 'समुद्री घास')],
        bi('Plastic waste', 'प्लास्टिक कचरा'),
        bi('Plastic thrown into the sea harms sea animals.', 'समुद्र में फेंका प्लास्टिक समुद्री जीवों को हानि पहुँचाता है।'),
      ),
    ),
    step(
      'together',
      bi('Saving the oceans is the duty of all of us, for the future of the Earth and of people.', 'पृथ्वी और मानवता के भविष्य के लिए महासागरों को बचाना हम सभी का सामूहिक दायित्व है।'),
      d => {
        ground(d, 190);
        waves(d, 210, 186, 5, 14);
        person(d, { at: [70, 190], pose: 'bend', look: 'girl', height: 90 });
        person(d, { at: [140, 190], pose: 'hold', look: 'boy', height: 90, holding: 'bag' });
        d.at(1.4);
        thing(d, 'bottle', { at: [100, 184], size: 8, rotate: 80 });
        label(d, [160, 40], bi('Clean the beach', 'तट की सफाई'), 15, { at: 2 });
      },
      ['ocean', 'beach', 'pollution'],
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  subject: 'social',
  number: 2,
  topicId: 'class6.social.2',
  title: { en: 'Oceans and Continents', hi: 'महासागर एवं महाद्वीप' },
  sections: [
    { id: 'blue-planet', title: bi('Land and water on the Earth', 'पृथ्वी पर जल एवं भूमि का वितरण'), ref: '2' },
    { id: 'oceans', title: bi('Oceans', 'महासागर'), ref: '2' },
    { id: 'disasters', title: bi('Oceans and disasters', 'महासागर और आपदाएँ'), ref: '2' },
    { id: 'continents', title: bi('Continents and islands', 'महाद्वीप और द्वीप'), ref: '2' },
    { id: 'ocean-life', title: bi('Oceans and life', 'महासागर और जीवन'), ref: '2' },
  ],
  lessons: [
    bluePlanet,
    hemispheres,
    saltyWater,
    fiveOceans,
    indiaSeas,
    seaLife,
    rainStorms,
    tsunami,
    sevenContinents,
    continentSizes,
    islands,
    antarctica,
    oceansLife,
    saveOceans,
  ],
};
