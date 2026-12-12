/**
 * Class 6 Social Science, chapter 3: Landforms and Life (स्थलरूप एवं जीवन). Book: Class_6_Books/SST/fhes103.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch3-`. Test: __tests__/lineart/social/chapter3.test.ts.
 *
 * The facts the pictures use (heights, lengths, years, shares) are data below; the test checks them against
 * the book. Every landform is drawn from our own simple profiles, never traced from the book.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animal, glyph, ground, person, thing, type Glyph } from '@/lineart/gen/figures';
import { arrow, bi, lonLat, worldMap, type WorldBox } from '@/lineart/gen/social/ch1-geo';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** The three kinds of landform. */
export const LANDFORMS = ['mountain', 'plateau', 'plain'] as const;
/** The plain is lower than 300 m above sea level. */
export const PLAIN_MAX_M = 300;
/** Six mountains of the book's figure 3.3, in metres. Everest (8848 m) is printed in the text. */
export const PEAKS = [
  { key: 'everest', name: bi('Mount Everest', 'एवरेस्ट गिरिशृंग'), m: 8848 },
  { key: 'kanchenjunga', name: bi('Kanchenjunga', 'कंचनजंगा गिरिशृंग'), m: 8586 },
  { key: 'aconcagua', name: bi('Aconcagua', 'अकोंकागुआ गिरिशृंग'), m: 6961 },
  { key: 'kilimanjaro', name: bi('Kilimanjaro', 'किलिमंजारो गिरिशृंग'), m: 5895 },
  { key: 'montblanc', name: bi('Mont Blanc', 'ब्लांक गिरिशृंग'), m: 4808 },
  { key: 'anamudi', name: bi('Anamudi', 'अनाईमुडी गिरिशृंग'), m: 2695 },
] as const;
export const highestPeak = PEAKS.reduce((a, b) => (b.m > a.m ? b : a));
/** The Tibet plateau: average height 4500 m, about 2500 km from east to west. */
export const TIBET = { avgM: 4500, lengthKm: 2500 };
/** The Ganga is about 2500 km long. */
export const GANGA_KM = 2500;
/** The Nohkalikai waterfall falls 340 m. */
export const NOHKALIKAI_M = 340;
/** The Ganga plain holds more than a quarter of India's people: about 40 crore. */
export const GANGA_PLAIN = { crore: 40, shareOf: 4 };
/** Bachendri Pal climbed Everest in 1984; Arunima Sinha in 2013, after losing a leg at 22. */
export const CLIMBERS = { bachendri: 1984, arunima: 2013, arunimaAge: 22 };
export const yearsBetweenClimbs = CLIMBERS.arunima - CLIMBERS.bachendri;
/** The five tinai of the old Tamil Sangam poems: landscape and main work. */
export const TINAI = [
  { key: 'kurinji', name: bi('Kurinji', 'कुरिंजी'), land: bi('Mountain area', 'पर्वतीय क्षेत्र'), work: bi('Hunting and gathering', 'आखेट और संग्रह करना') },
  { key: 'mullai', name: bi('Mullai', 'मुल्लाई'), land: bi('Grassland and forest', 'घास के मैदान और वन'), work: bi('Herding animals', 'पशु पालन') },
  { key: 'marudam', name: bi('Marudam', 'मरूदम'), land: bi('Fertile farm plains', 'उपजाऊ कृषि के मैदान'), work: bi('Farming', 'कृषि') },
  { key: 'neydal', name: bi('Neydal', 'नेयदल'), land: bi('Coast', 'तटीय क्षेत्र'), work: bi('Fishing and sea travel', 'मत्स्य पालन और समुद्री यात्रा') },
  { key: 'palai', name: bi('Palai', 'पालै'), land: bi('Dry, desert-like land', 'शुष्क, मरुस्थल जैसे प्रदेश'), work: bi('Wandering and fighting', 'घुमंतू और युद्धरत') },
] as const;

// ---------------------------------------------------------------------------------------------------
// Small drawing helpers.

function pick(question: Bi, options: Bi[], right: Bi, why: Bi): Check {
  const answer = options.findIndex(o => o.en === right.en);
  if (answer < 0) {
    throw new Error(`The right answer ${right.en} is not among the options`);
  }
  return { question, options, answer, why };
}

const label = (d: Draw, p: Pt, text: Bi | string, size = 13, o: Opts = {}): void => {
  d.text(p, text, { size, ...o });
};

/** A mountain: wide base, steep sides, a narrow peak. Returns the outline. */
function mountain(d: Draw, cx: number, base: number, w: number, h: number, o: Opts = {}): Pt[] {
  const pts: Pt[] = [
    [cx - w / 2, base],
    [cx - w * 0.2, base - h * 0.6],
    [cx - w * 0.06, base - h * 0.8],
    [cx, base - h],
    [cx + w * 0.07, base - h * 0.82],
    [cx + w * 0.2, base - h * 0.58],
    [cx + w / 2, base],
  ];
  d.poly(pts, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.55, ...o });
  return pts;
}

/** A hill: low, round top. */
function hill(d: Draw, cx: number, base: number, w: number, h: number, o: Opts = {}): void {
  const pts: Pt[] = Array.from({ length: 21 }, (_, i) => [cx - w / 2 + (w * i) / 20, base - h * Math.sin((Math.PI * i) / 20) ** 0.9] as Pt);
  d.poly(pts, { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.55, ...o });
}

/** A plateau: raised, flat top, steep sides. */
function plateau(d: Draw, x0: number, base: number, w: number, h: number, o: Opts = {}): void {
  d.poly(
    [
      [x0, base],
      [x0 + w * 0.1, base - h],
      [x0 + w * 0.9, base - h],
      [x0 + w, base],
    ],
    { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.55, ...o },
  );
}

/** A plain: wide, flat, low land (a gentle wave on a line). */
function plain(d: Draw, x0: number, x1: number, y: number, o: Opts = {}): void {
  const n = 16;
  const pts: Pt[] = Array.from({ length: n + 1 }, (_, i) => [x0 + ((x1 - x0) * i) / n, y - 2 * Math.sin((i / n) * Math.PI * 3)] as Pt);
  d.path(pts, { role: 'ink', stroke: 2.5, ...o });
}

/** A sand dune: a smooth hump on a line. */
function dune(d: Draw, x0: number, x1: number, y: number, h: number, o: Opts = {}): void {
  const pts: Pt[] = Array.from({ length: 13 }, (_, i) => [x0 + ((x1 - x0) * i) / 12, y - h * Math.sin((Math.PI * i) / 12)] as Pt);
  d.path(pts, { role: 'ink', stroke: 2.5, ...o });
}

/** A river as a wavy line (also not only colour: it has waves). */
function riverLine(d: Draw, a: Pt, b: Pt, o: Opts & { amp?: number } = {}): Pt[] {
  const { amp = 4, ...rest } = o;
  const n = 14;
  const pts: Pt[] = Array.from({ length: n + 1 }, (_, i) => {
    const f = i / n;
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + amp * Math.sin(f * Math.PI * 4)] as Pt;
  });
  d.path(pts, { role: 'primary', stroke: 3, ...rest });
  return pts;
}

/** A tag: a thin line from a point to a label. */
function tag(d: Draw, from: Pt, to: Pt, text: Bi, o: { at?: number; size?: number; anchor?: 'start' | 'middle' | 'end' } = {}): void {
  const size = o.size ?? 12;
  d.line(from, to, { role: 'grid', stroke: 1, at: o.at, dur: 0.2 });
  const dx = o.anchor === 'start' ? 3 : o.anchor === 'end' ? -3 : 0;
  d.text([to[0] + dx, to[1] + (o.anchor && o.anchor !== 'middle' ? 4 : -3)], text, { size, anchor: o.anchor, at: o.at });
}

/** A little numbered marker. */
function marker(d: Draw, p: Pt, n: number, at?: number): void {
  d.circle(p, 8, { role: 'ink', stroke: 2, fill: 'tint', at, dur: 0.2 });
  d.text([p[0], p[1] + 4.5], String(n), { size: 12, at, dur: 0.2 });
}

/** A small fir tree (cone shape). */
const FIR: Glyph = p => {
  p.line([[0, 1], [0, 0.55]], 'ink', 3);
  p.line([[-0.6, 0.6], [0, -0.1], [0.6, 0.6], [-0.6, 0.6]], 'primary', 2.5);
  p.line([[-0.45, 0.1], [0, -0.55], [0.45, 0.1], [-0.45, 0.1]], 'primary', 2.5);
  p.line([[-0.28, -0.35], [0, -1], [0.28, -0.35], [-0.28, -0.35]], 'primary', 2.5);
};
/** A camel (side view, facing right). */
const CAMEL: Glyph = p => {
  p.line([[-0.85, -0.1], [-0.6, -0.55], [-0.35, -0.2], [-0.1, -0.6], [0.15, -0.2], [0.5, -0.2], [0.72, -0.8], [0.92, -0.9], [1, -0.72], [0.8, -0.62], [0.66, 0], [-0.7, 0.1], [-0.85, -0.1]], 'ink', 3);
  [-0.6, -0.35, 0.2, 0.5].forEach(x => p.line([[x, 0.05], [x, 0.95]], 'ink', 3));
};
/** A snowflake (cold). */
const FLAKE: Glyph = p => {
  [0, 60, 120].forEach(a => {
    const r = (a * Math.PI) / 180;
    p.line([[Math.cos(r), Math.sin(r)], [-Math.cos(r), -Math.sin(r)]], 'ink', 2.5);
  });
};
/** A diamond (a mineral). */
const GEM: Glyph = p => {
  p.line([[-0.8, -0.2], [-0.4, -0.8], [0.4, -0.8], [0.8, -0.2], [0, 0.9], [-0.8, -0.2]], 'accent', 3);
  p.line([[-0.8, -0.2], [0.8, -0.2]], 'accent', 2);
};
/** A lump of coal or ore. */
const ORE: Glyph = p => {
  p.line([[-0.8, 0.4], [-0.5, -0.5], [0.2, -0.8], [0.8, -0.2], [0.6, 0.6], [-0.3, 0.8], [-0.8, 0.4]], 'ink', 3, true, 'tint');
};
/** A rock falling (landslide). */
const ROCK: Glyph = p => {
  p.line([[-0.8, 0.3], [-0.6, -0.5], [0.1, -0.8], [0.8, -0.3], [0.7, 0.5], [-0.1, 0.8], [-0.8, 0.3]], 'ink', 3, true, 'tint');
};

/** A small boat. */
const BOAT: Glyph = p => {
  p.line([[-1, 0.1], [1, 0.1], [0.6, 0.7], [-0.6, 0.7], [-1, 0.1]], 'ink', 3);
  p.line([[0, 0.1], [0, -0.9]], 'ink', 3);
  p.line([[0, -0.85], [0.6, -0.05], [0, -0.05]], 'ink', 2.5, true, 'tint');
};

const ICONS = ['mountain', 'tree', 'plant', 'water', 'sun'] as const;

// ---------------------------------------------------------------------------------------------------
// Lessons: the journey and the three kinds.

const journey: Lesson = {
  id: 'social-ch3-journey',
  section: 'intro',
  title: bi('A road journey', 'सड़क की एक यात्रा'),
  steps: [
    step(
      'route',
      bi(
        'Travel from Chhota Nagpur to Prayagraj, then to Almora. The land changes shape on the way.',
        'छोटा नागपुर से प्रयागराज और फिर अल्मोड़ा तक चलो। रास्ते में भूमि का रूप बदलता है।',
      ),
      d => {
        const base = 150;
        ground(d, base);
        plateau(d, 26, base, 80, 38);
        label(d, [66, 190], bi('Chhota Nagpur', 'छोटा नागपुर'), 12, { at: 0.8 });
        plain(d, 118, 196, base - 1, { at: 1.2 });
        label(d, [157, 190], bi('Prayagraj', 'प्रयागराज'), 12, { at: 1.6 });
        mountain(d, 252, base, 84, 100, { at: 2 });
        label(d, [252, 190], bi('Almora', 'अल्मोड़ा'), 12, { at: 2.4 });
        arrow(d, [30, 44], [290, 44], { at: 2.8, dur: 0.6, role: 'accent', stroke: 3 });
        label(d, [160, 32], bi('The road', 'सड़क का रास्ता'), 13, { at: 3 });
      },
      ['landscape', 'landform'],
    ),
    step(
      'three',
      bi(
        'A landform is a shape of the Earth\'s surface. It takes millions of years to form. There are three kinds.',
        'स्थलरूप पृथ्वी की सतह का एक भौतिक स्वरूप है। इसे बनने में लाखों वर्ष लगते हैं। इसके तीन प्रकार हैं।',
      ),
      d => {
        const base = 150;
        ground(d, base);
        mountain(d, 66, base, 80, 90);
        label(d, [66, 178], bi('Mountain', 'पर्वत'), 15, { at: 0.8 });
        plateau(d, 120, base, 80, 42, { at: 1 });
        label(d, [160, 178], bi('Plateau', 'पठार'), 15, { at: 1.8 });
        plain(d, 214, 294, base - 1, { at: 2 });
        label(d, [254, 178], bi('Plain', 'मैदान'), 15, { at: 2.8 });
      },
      ['landform', 'mountain', 'plateau'],
      pick(
        bi('Which is NOT one of the three landforms?', 'इनमें से कौन-सा तीन स्थलरूपों में नहीं है?'),
        [bi('Plain', 'मैदान'), bi('River', 'नदी'), bi('Plateau', 'पठार')],
        bi('River', 'नदी'),
        bi('The three landforms are mountain, plateau and plain.', 'तीन स्थलरूप हैं: पर्वत, पठार और मैदान।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Mountains.

const mountainShape: Lesson = {
  id: 'social-ch3-mountain-shape',
  section: 'mountains',
  title: bi('What a mountain looks like', 'पर्वत कैसा दिखता है'),
  steps: [
    step(
      'parts',
      bi(
        'A mountain is higher than the land around it. It has a wide base, a steep slope and a narrow peak.',
        'पर्वत आस-पास की भूमि से ऊँचा होता है। इसका आधार चौड़ा, ढलान खड़ी और शिखर सँकरा होता है।',
      ),
      d => {
        const base = 170;
        ground(d, base);
        mountain(d, 160, base, 170, 120);
        tag(d, [160, 50], [215, 36], bi('Peak', 'शिखर'), { at: 1, anchor: 'start', size: 14 });
        tag(d, [134, 100], [70, 70], bi('Steep slope', 'खड़ी ढलान'), { at: 1.5, anchor: 'end', size: 14 });
        tag(d, [230, 170], [230, 196], bi('Wide base', 'चौड़ा आधार'), { at: 2, size: 14 });
      },
      ['mountain', 'peak', 'slope'],
    ),
    step(
      'hill',
      bi(
        'A lower place with a gentle slope and a round top is a hill (pahari).',
        'कम ऊँचा स्थान, जिसकी चढ़ाई कम खड़ी और शीर्ष गोल होता है, पहाड़ी कहलाता है।',
      ),
      d => {
        const base = 168;
        ground(d, base);
        mountain(d, 100, base, 120, 120);
        label(d, [100, 194], bi('Mountain', 'पर्वत'), 15, { at: 1 });
        hill(d, 238, base, 100, 46, { at: 1.4 });
        label(d, [238, 194], bi('Hill', 'पहाड़ी'), 15, { at: 2 });
      },
      ['hill', 'mountain'],
    ),
    step(
      'snow',
      bi(
        'On very high mountains snow never melts. Lower down, snow melts in summer and the water joins the rivers.',
        'बहुत ऊँचाई पर हिम कभी नहीं पिघलती। नीचे गर्मी में हिम पिघलकर नदियों में पहुँचती है।',
      ),
      d => {
        const base = 168;
        ground(d, base);
        mountain(d, 120, base, 190, 130);
        d.line([88, 68], [152, 68], { role: 'accent', stroke: 2, dash: true, at: 1, dur: 0.4 });
        label(d, [58, 62], bi('Snow always', 'सदा हिम'), 13, { at: 1.2 });
        thing(d, 'sun', { at: [276, 40], size: 15, start: 1.6 });
        label(d, [262, 68], bi('Summer', 'ग्रीष्म ऋतु'), 12, { at: 1.8 });
        riverLine(d, [205, 166], [292, 180], { at: 2.2, dur: 0.8, amp: 3 });
        label(d, [250, 204], bi('River', 'नदी'), 14, { at: 3 });
        label(d, [258, 118], bi('Snow melts', 'हिम पिघलती है'), 12, { at: 2.2 });
      },
      ['snow', 'river', 'glacier'],
      pick(
        bi('Where does snow melt in summer?', 'ग्रीष्म ऋतु में हिम कहाँ पिघलती है?'),
        [bi('Lower down', 'नीचे की ओर'), bi('At the very top', 'सबसे ऊपर')],
        bi('Lower down', 'नीचे की ओर'),
        bi('At great height it is too cold to melt.', 'बहुत ऊँचाई पर इतनी ठंड रहती है कि हिम नहीं पिघलती।'),
      ),
    ),
  ],
};

const worldRanges: Lesson = {
  id: 'social-ch3-mountain-ranges',
  section: 'mountains',
  title: bi('Mountain ranges of the world', 'विश्व की पर्वत शृंखलाएँ'),
  steps: [
    step(
      'ranges',
      bi(
        'Most mountains are in a range: the Himalaya in Asia, the Alps in Europe, the Andes in South America.',
        'अधिकतर पर्वत शृंखला में होते हैं: एशिया में हिमालय, यूरोप में आल्प्स, दक्षिणी अमेरिका में एंडीज़।',
      ),
      d => {
        const box: WorldBox = { x: 62, y: 26, w: 196, h: 112 };
        worldMap(d, box, { at: 0, every: 0.1 });
        const spots: Array<[number, number, number]> = [
          [1, 85, 28],
          [2, 10, 46],
          [3, -68, -20],
        ];
        spots.forEach(([n, lo, la], i) => marker(d, lonLat(box, lo, la), n, 1.4 + i * 0.5));
        label(d, [40, 160], bi('1  Himalaya (Asia)', '1  हिमालय (एशिया)'), 13, { anchor: 'start', at: 2 });
        label(d, [40, 180], bi('2  Alps (Europe)', '2  आल्प्स (यूरोप)'), 13, { anchor: 'start', at: 2.4 });
        label(d, [40, 200], bi('3  Andes (South America)', '3  एंडीज़ (दक्षिणी अमेरिका)'), 13, { anchor: 'start', at: 2.8 });
      },
      ['mountain range', 'mountain'],
      pick(
        bi('Which range is in South America?', 'दक्षिणी अमेरिका में कौन-सी शृंखला है?'),
        [bi('Andes', 'एंडीज़'), bi('Alps', 'आल्प्स'), bi('Himalaya', 'हिमालय')],
        bi('Andes', 'एंडीज़'),
        bi('The Andes run along South America.', 'एंडीज़ दक्षिणी अमेरिका में फैली है।'),
      ),
    ),
  ],
};

const peaksLesson: Lesson = {
  id: 'social-ch3-peaks',
  section: 'mountains',
  title: bi('Six famous peaks', 'छह प्रसिद्ध गिरिशृंग'),
  steps: [
    step(
      'bars',
      bi(
        'Compare six peaks. Everest is the highest in the world: 8848 metres. Anamudi is the highest in South India.',
        'छह गिरिशृंगों की तुलना करो। एवरेस्ट विश्व में सबसे ऊँचा है: 8848 मीटर। अनाईमुडी दक्षिण भारत में सबसे ऊँचा है।',
      ),
      d => {
        label(d, [26, 30], bi('Height in metres', 'ऊँचाई (मीटर में)'), 12, { anchor: 'start' });
        const k = 120 / PEAKS[0].m;
        PEAKS.forEach((pk, i) => {
          const y = 42 + i * 26;
          const t = 0.3 + i * 0.35;
          label(d, [26, y + 11], pk.name, 11, { anchor: 'start', at: t });
          const x0 = 140;
          const x1 = x0 + pk.m * k;
          d.rect([x0, y], [x1, y + 16], { role: 'ink', stroke: 2, fill: pk.key === 'everest' ? 'accent' : 'tint', fillOpacity: 0.6, at: t, dur: 0.5 });
          label(d, [x1 + 5, y + 12], String(pk.m), 12, { anchor: 'start', at: t + 0.3 });
        });
      },
      ['peak', 'altitude'],
      pick(
        bi('Which of these six is the highest?', 'इन छह में सबसे ऊँचा कौन-सा है?'),
        [bi('Everest', 'एवरेस्ट'), bi('Mont Blanc', 'ब्लांक'), bi('Anamudi', 'अनाईमुडी')],
        bi('Everest', 'एवरेस्ट'),
        bi(`Everest is ${highestPeak.m} metres high.`, `एवरेस्ट ${highestPeak.m} मीटर ऊँचा है।`),
      ),
    ),
  ],
};

const youngOld: Lesson = {
  id: 'social-ch3-young-old',
  section: 'mountains',
  title: bi('Young and old mountains', 'नवीन और प्राचीन पर्वत'),
  steps: [
    step(
      'himalaya',
      bi(
        'The Himalaya are young mountains with sharp peaks. They are still growing taller today.',
        'हिमालय नवीन पर्वत हैं और इनकी चोटियाँ नुकीली हैं। आज भी इनकी ऊँचाई बढ़ रही है।',
      ),
      d => {
        const base = 170;
        ground(d, base);
        mountain(d, 110, base, 120, 110);
        mountain(d, 190, base, 130, 130, { at: 0.6 });
        arrow(d, [270, 110], [270, 56], { at: 1.4, dur: 0.6, role: 'accent', stroke: 3 });
        label(d, [270, 128], bi('Growing', 'बढ़ रहे हैं'), 12, { at: 1.8 });
        label(d, [150, 196], bi('Himalaya: young, pointed', 'हिमालय: नवीन, नुकीले'), 14, { at: 2 });
      },
      ['mountain', 'erosion'],
    ),
    step(
      'aravalli',
      bi(
        'The Aravalli range is very old. Over a long time, wearing away (erosion) made it low and round.',
        'अरावली शृंखला बहुत पुरानी है। अपरदन के कारण वह धीरे-धीरे नीची और गोल हो गई है।',
      ),
      d => {
        const base = 170;
        ground(d, base);
        hill(d, 100, base, 120, 52);
        hill(d, 190, base, 130, 62, { at: 0.5 });
        hill(d, 262, base, 80, 40, { at: 0.9 });
        label(d, [160, 196], bi('Aravalli: old, rounded', 'अरावली: प्राचीन, गोल'), 14, { at: 1.6 });
      },
      ['erosion', 'hill'],
      pick(
        bi('Which mountains are old and rounded?', 'कौन-से पर्वत प्राचीन और गोल हैं?'),
        [bi('Aravalli', 'अरावली'), bi('Himalaya', 'हिमालय')],
        bi('Aravalli', 'अरावली'),
        bi('Erosion rounded the old Aravalli.', 'अपरदन ने प्राचीन अरावली को गोल कर दिया।'),
      ),
    ),
  ],
};

const mountainNature: Lesson = {
  id: 'social-ch3-mountain-nature',
  section: 'mountains',
  title: bi('Plants and animals of mountains', 'पर्वतों के पेड़-पौधे और जीव'),
  steps: [
    step(
      'zones',
      bi(
        'On the slopes grow tall, cone-shaped trees such as pine, fir, spruce and deodar. Higher up, only grass, moss and lichen.',
        'ढलानों पर चीड़, फर, स्प्रूस और देवदार जैसे ऊँचे, शंकु के आकार के पेड़ होते हैं। और ऊपर केवल घास, मॉस और लाइकेन।',
      ),
      d => {
        const base = 176;
        ground(d, base);
        mountain(d, 160, base, 240, 110, { fillOpacity: 0.25 });
        [88, 112, 136].forEach((x, i) => glyph(d, FIR, { at: [x, base - 26 - i * 6], size: 14, start: 0.8 + i * 0.3 }));
        [232, 208, 184].forEach((x, i) => glyph(d, FIR, { at: [x, base - 26 - i * 6], size: 14, start: 1.4 + i * 0.3 }));
        d.line([138, 100], [182, 100], { role: 'accent', stroke: 2, dash: true, at: 2.2, dur: 0.4 });
        label(d, [160, 52], bi('Grass, moss, lichen', 'घास, मॉस, लाइकेन'), 13, { at: 2.4 });
        label(d, [160, 202], bi('Cone-shaped forest trees', 'शंकुधारी वृक्षों का वन'), 13, { at: 2.8 });
      },
      ['mountain', 'forest', 'tree'],
    ),
    step(
      'animals',
      bi(
        'Mountain forests, rivers and meadows shelter many animals: the yak, the snow leopard, the golden eagle, bears and more.',
        'पर्वतों के वन, नदियाँ और घास के मैदान कई जीवों को आश्रय देते हैं: याक, हिम तेंदुआ, सुनहरा गरुड़, भालू और अन्य।',
      ),
      d => {
        ground(d, 170);
        animal(d, 'cow', { at: [80, 170], scale: 0.7, start: 0.4 });
        label(d, [80, 196], bi('Yak', 'याक'), 14, { at: 1 });
        animal(d, 'cat', { at: [170, 170], scale: 1.0, start: 1.2 });
        label(d, [170, 196], bi('Snow leopard', 'हिम तेंदुआ'), 13, { at: 1.8 });
        animal(d, 'bird', { at: [250, 100], scale: 1.2, start: 2.2 });
        label(d, [250, 130], bi('Golden eagle', 'सुनहरा गरुड़'), 13, { at: 2.8 });
      },
      ['yak', 'mountain'],
    ),
  ],
};

const mountainLife: Lesson = {
  id: 'social-ch3-mountain-life',
  section: 'mountains',
  title: bi('Life in the mountains', 'पर्वतीय जीवन'),
  steps: [
    step(
      'terrace',
      bi(
        'Slopes are steep, so people cut steps into the hill and farm on them. This is terrace farming.',
        'ढलानें खड़ी होती हैं, इसलिए लोग पहाड़ काटकर सीढ़ियाँ बनाते हैं और उन पर खेती करते हैं। इसे वेदिका कृषि कहते हैं।',
      ),
      d => {
        const pts: Pt[] = [[40, 190], [40, 160], [110, 160], [110, 130], [180, 130], [180, 100], [250, 100], [250, 70], [284, 70]];
        d.path(pts, { role: 'ink', stroke: 3, dur: 1 });
        ([[75, 160], [145, 130], [215, 100], [267, 70]] as Pt[]).forEach(([x, y], i) => {
          thing(d, 'plant', { at: [x, y - 12], size: 10, start: 1.2 + i * 0.4 });
        });
        label(d, [200, 200], bi('Terrace farming', 'वेदिका (सीढ़ीदार) कृषि'), 14, { at: 3 });
      },
      ['agriculture', 'slope'],
    ),
    step(
      'work',
      bi(
        'In many mountain places people keep animals instead of farming. Tourists bring income too.',
        'कई पर्वतीय क्षेत्रों में खेती की जगह पशुपालन अधिक होता है। पर्यटक भी आय का साधन हैं।',
      ),
      d => {
        d.line([150, 40], [150, 190], { role: 'grid', stroke: 1.5, dash: true });
        ground(d, 170);
        animal(d, 'cow', { at: [60, 150], scale: 0.7, start: 0.4 });
        animal(d, 'lamb', { at: [110, 150], scale: 0.8, start: 0.8 });
        label(d, [85, 190], bi('Keeping animals', 'पशुपालन'), 13, { at: 1.2 });
        thing(d, 'bag', { at: [210, 140], size: 14, start: 1.6 });
        person(d, { at: [250, 150], pose: 'walk', look: 'adult', height: 80, start: 1.8 });
        label(d, [232, 190], bi('Tourism', 'पर्यटन'), 14, { at: 2.4 });
      },
      ['tourism', 'agriculture'],
    ),
    step(
      'hazards',
      bi(
        'Mountains also bring dangers: landslides, avalanches, flash floods, and too many tourists.',
        'पर्वतों पर कठिनाइयाँ भी हैं: भूस्खलन, हिमस्खलन, आकस्मिक बाढ़ और बहुत अधिक पर्यटक।',
      ),
      d => {
        const base = 150;
        mountain(d, 160, base, 220, 100, { fillOpacity: 0.25 });
        glyph(d, ROCK, { at: [112, 92], size: 8, start: 0.6, move: { at: 0.6, dur: 1, translate: [-20, 50] } });
        label(d, [60, 190], bi('Landslide', 'भूस्खलन'), 12, { at: 1.2 });
        [196, 206].forEach(x => d.circle([x, 76], 5, { role: 'accent', stroke: 2.5, at: 1.4, dur: 0.2, move: { at: 1.6, dur: 1, translate: [10, 36] } }));
        label(d, [160, 190], bi('Avalanche', 'हिमस्खलन'), 12, { at: 2 });
        thing(d, 'cloud', { at: [260, 60], size: 20, start: 2.4 });
        thing(d, 'rain', { at: [260, 100], size: 12, start: 2.8 });
        label(d, [262, 190], bi('Flash flood', 'आकस्मिक बाढ़'), 12, { at: 3 });
      },
      ['landslide', 'avalanche', 'flood'],
      pick(
        bi('A big rock suddenly breaks and falls. What is this?', 'एक बड़ी चट्टान अचानक टूटकर गिरती है। यह क्या है?'),
        [bi('Landslide', 'भूस्खलन'), bi('Terrace farming', 'वेदिका कृषि'), bi('Tourism', 'पर्यटन')],
        bi('Landslide', 'भूस्खलन'),
        bi('A landslide is a sudden fall of rock or soil.', 'भूस्खलन में चट्टान या मिट्टी अचानक टूटकर गिरती है।'),
      ),
    ),
  ],
};

const mountainPeople: Lesson = {
  id: 'social-ch3-mountain-people',
  section: 'mountains',
  title: bi('Respect and courage', 'श्रद्धा और साहस'),
  steps: [
    step(
      'sacred',
      bi(
        'Many people hold mountains sacred. Tibetans call Everest "Chomolungma", Nepalis call it "Sagarmatha".',
        'अनेक समुदाय पर्वतों को पवित्र मानते हैं। तिब्बती एवरेस्ट को "चोमोलंगुमा" और नेपाली "सागरमाथा" कहते हैं।',
      ),
      d => {
        const base = 160;
        ground(d, base);
        mountain(d, 160, base, 200, 110);
        label(d, [160, 28], bi('Everest has many names', 'एवरेस्ट के अनेक नाम'), 14, { at: 1 });
        tag(d, [160, 50], [90, 62], bi('Chomolungma', 'चोमोलंगुमा'), { at: 1.4, size: 13, anchor: 'end' });
        tag(d, [168, 50], [230, 62], bi('Sagarmatha', 'सागरमाथा'), { at: 2, size: 13, anchor: 'start' });
        label(d, [160, 190], bi('World\'s highest peak: 8848 m', 'विश्व का सबसे ऊँचा शिखर: 8848 मी'), 14, { at: 2.6 });
      },
      ['mountain', 'peak'],
    ),
    step(
      'climbers',
      bi(
        'Bachendri Pal was the first Indian woman on Everest (1984). Arunima Sinha climbed it in 2013 with one leg.',
        'बछेंद्री पाल 1984 में एवरेस्ट पर चढ़ने वाली पहली भारतीय महिला थीं। अरुणिमा सिन्हा ने 2013 में एक पैर से चढ़ाई की।',
      ),
      d => {
        label(d, [160, 50], bi('Summit of Everest', 'एवरेस्ट का शिखर'), 14, { at: 0.2 });
        d.line([40, 76], [280, 76], { role: 'grid', stroke: 1.5, dash: true, at: 0.3, dur: 0.4 });
        person(d, { at: [90, 160], pose: 'armsUp', look: 'woman', height: 70, start: 0.8 });
        label(d, [90, 182], bi('Bachendri Pal', 'बछेंद्री पाल'), 13, { at: 1 });
        label(d, [90, 202], String(CLIMBERS.bachendri), 15, { at: 1.2 });
        person(d, { at: [230, 160], pose: 'armsUp', look: 'woman', height: 70, start: 1.8 });
        label(d, [230, 182], bi('Arunima Sinha', 'अरुणिमा सिन्हा'), 13, { at: 2 });
        label(d, [230, 202], String(CLIMBERS.arunima), 15, { at: 2.2 });
      },
      ['climb', 'peak'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Plateaus.

const plateauLesson: Lesson = {
  id: 'social-ch3-plateau',
  section: 'plateaus',
  title: bi('What a plateau is', 'पठार क्या है'),
  steps: [
    step(
      'shape',
      bi(
        'A plateau is land raised above its surroundings. Its top is flat, and some sides are steep.',
        'पठार आस-पास की भूमि से उठा हुआ भाग है। इसकी सतह चपटी होती है और कुछ ओर खड़ी ढलान होती है।',
      ),
      d => {
        const base = 168;
        ground(d, base);
        plateau(d, 70, base, 190, 70);
        tag(d, [160, 98], [160, 60], bi('Flat top', 'चपटी सतह'), { at: 1, size: 14 });
        tag(d, [80, 130], [58, 84], bi('Steep side', 'खड़ी ढलान'), { at: 1.5, size: 13 });
        label(d, [160, 196], bi('Plateau', 'पठार'), 15, { at: 2 });
      },
      ['plateau', 'slope'],
    ),
    step(
      'tibet',
      bi(
        'The Tibet plateau is the largest and highest in the world. Its average height is 4500 m. It is called the "roof of the world".',
        'तिब्बत का पठार विश्व का सबसे बड़ा और ऊँचा पठार है। औसत ऊँचाई 4500 मीटर है। इसे "विश्व की छत" कहते हैं।',
      ),
      d => {
        const base = 176;
        ground(d, base);
        plateau(d, 60, base, 200, 110);
        d.line([280, base], [280, base - 110], { role: 'accent', stroke: 2, at: 1, dur: 0.5 });
        label(d, [284, 120], `${TIBET.avgM}`, 14, { anchor: 'start', at: 1.4 });
        label(d, [284, 136], bi('m', 'मी'), 12, { anchor: 'start', at: 1.4 });
        label(d, [160, 40], bi('Roof of the world', 'विश्व की छत'), 15, { at: 1.8 });
        label(d, [160, 202], bi('Tibet plateau', 'तिब्बत का पठार'), 14, { at: 2.2 });
      },
      ['plateau', 'altitude'],
    ),
    step(
      'deccan',
      bi(
        'The Deccan plateau of south India is one of the oldest in the world. It formed from volcano lava many lakh years ago.',
        'दक्कन का पठार विश्व के सबसे पुराने पठारों में से एक है। यह कई लाख वर्ष पहले ज्वालामुखी से बना।',
      ),
      d => {
        const base = 170;
        ground(d, base);
        mountain(d, 80, base, 90, 80, { fillOpacity: 0.2 });
        ([[78, 86], [86, 80]] as Pt[]).forEach(([x, y], i) => d.path([[x, y], [x - 4 + i * 8, y - 14]], { role: 'accent', stroke: 3, at: 0.6 + i * 0.2, dur: 0.3 }));
        label(d, [80, 196], bi('Volcano lava', 'ज्वालामुखी का लावा'), 12, { at: 1 });
        arrow(d, [136, 120], [170, 120], { at: 1.4, dur: 0.4, stroke: 2.5 });
        plateau(d, 180, base, 110, 44, { at: 1.8 });
        label(d, [235, 196], bi('Deccan plateau', 'दक्कन का पठार'), 12, { at: 2.4 });
      },
      ['plateau', 'volcano', 'lava'],
      pick(
        bi('How did the Deccan plateau form?', 'दक्कन का पठार कैसे बना?'),
        [bi('From volcano lava', 'ज्वालामुखी के लावा से'), bi('From river silt', 'नदी की गाद से')],
        bi('From volcano lava', 'ज्वालामुखी के लावा से'),
        bi('Lava from volcanoes built it long ago.', 'बहुत पहले ज्वालामुखी के लावा से यह बना।'),
      ),
    ),
  ],
};

const plateauLife: Lesson = {
  id: 'social-ch3-plateau-life',
  section: 'plateaus',
  title: bi('Life on plateaus', 'पठारों पर जीवन'),
  steps: [
    step(
      'minerals',
      bi(
        'Plateaus hold many minerals, so mining is the main work. Chhota Nagpur has iron, coal and manganese.',
        'पठारों में खनिज बहुत होते हैं, इसलिए खनन मुख्य कार्य है। छोटा नागपुर में लौह, कोयला और मैगनीज हैं।',
      ),
      d => {
        const base = 120;
        plateau(d, 50, base, 220, 50);
        d.rect([50, base], [270, 190], { role: 'grid', stroke: 1.5, at: 0.4 });
        glyph(d, ORE, { at: [100, 150], size: 10, start: 0.8 });
        glyph(d, ORE, { at: [160, 168], size: 10, start: 1 });
        glyph(d, GEM, { at: [220, 150], size: 10, start: 1.2 });
        label(d, [160, 40], bi('Mines: store of minerals', 'खनिजों का भंडार-गृह'), 14, { at: 1.6 });
        label(d, [160, 208], bi('Iron, coal, manganese', 'लौह, कोयला, मैगनीज'), 13, { at: 2 });
      },
      ['minerals', 'mining', 'plateau'],
    ),
    step(
      'soil',
      bi(
        'Many plateaus have rocky soil and are less good for farming. Lava plateaus have rich black soil and are fertile.',
        'कई पठारों की मिट्टी चट्टानी होती है, इसलिए खेती कम अनुकूल है। लावा पठारों में काली मिट्टी उपजाऊ होती है।',
      ),
      d => {
        d.line([160, 40], [160, 190], { role: 'grid', stroke: 1.5, dash: true });
        ground(d, 150);
        glyph(d, ROCK, { at: [60, 138], size: 10, start: 0.5 });
        glyph(d, ROCK, { at: [105, 140], size: 8, start: 0.7 });
        label(d, [80, 176], bi('Rocky soil', 'चट्टानी मिट्टी'), 13, { at: 1 });
        label(d, [80, 194], bi('Less fertile', 'कम उपजाऊ'), 12, { at: 1.2 });
        [200, 230, 260].forEach((x, i) => thing(d, 'plant', { at: [x, 132], size: 12, start: 1.6 + i * 0.3 }));
        label(d, [230, 176], bi('Black soil', 'काली मिट्टी'), 13, { at: 2.6 });
        label(d, [230, 194], bi('Fertile', 'उपजाऊ'), 12, { at: 2.8 });
      },
      ['soil', 'plateau'],
      pick(
        bi('Which plateau has fertile black soil?', 'किस पठार में उपजाऊ काली मिट्टी है?'),
        [bi('Lava plateau', 'लावा पठार'), bi('Rocky plateau', 'चट्टानी पठार')],
        bi('Lava plateau', 'लावा पठार'),
        bi('Lava makes rich black soil.', 'लावा से समृद्ध काली मिट्टी बनती है।'),
      ),
    ),
    step(
      'falls',
      bi(
        'Plateaus have beautiful waterfalls. The Nohkalikai waterfall at Cherrapunji falls 340 metres.',
        'पठारों में सुंदर जल प्रपात होते हैं। चेरापूँजी का नहकालीकाई जल प्रपात 340 मीटर की ऊँचाई से गिरता है।',
      ),
      d => {
        const top = 70;
        d.path([[26, top], [150, top], [150, 180], [26, 180]], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.4 });
        d.line([150, 180], [294, 180], { role: 'grid', stroke: 2 });
        riverLine(d, [26, top - 8], [150, top - 8], { at: 0.5, amp: 2 });
        [156, 164, 172].forEach((x, i) => d.line([x, top - 8], [x, 176], { role: 'primary', stroke: 3, at: 1 + i * 0.2, dur: 0.6 }));
        riverLine(d, [176, 176], [240, 176], { at: 1.8, dur: 0.4, amp: 2 });
        d.line([200, top], [200, 176], { role: 'accent', stroke: 2, at: 2, dur: 0.5 });
        label(d, [212, 120], `${NOHKALIKAI_M}`, 15, { anchor: 'start', at: 2.4 });
        label(d, [212, 138], bi('m', 'मी'), 12, { anchor: 'start', at: 2.4 });
        label(d, [90, 204], bi('Waterfall', 'जल प्रपात'), 14, { at: 2.8 });
      },
      ['waterfall', 'plateau'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Plains.

const plainLesson: Lesson = {
  id: 'social-ch3-plain',
  section: 'plains',
  title: bi('How a plain forms', 'मैदान कैसे बनता है'),
  steps: [
    step(
      'shape',
      bi(
        'A plain is wide, flat or gently rolling land. It has no high hills or deep valleys. It is not higher than 300 m.',
        'मैदान विस्तृत, सपाट या हल्का तरंगित धरातल है। उसमें ऊँची पहाड़ियाँ या गहरी घाटियाँ नहीं होतीं। ऊँचाई 300 मीटर से अधिक नहीं।',
      ),
      d => {
        const y = 140;
        plain(d, 26, 294, y);
        d.line([26, 180], [294, 180], { role: 'grid', stroke: 1.5, dash: true });
        label(d, [60, 198], bi('Sea level', 'समुद्र तल'), 13, { at: 0.8 });
        d.line([240, 180], [240, y + 2], { role: 'accent', stroke: 2, at: 1, dur: 0.4 });
        label(d, [248, 168], `${PLAIN_MAX_M}`, 14, { anchor: 'start', at: 1.4 });
        label(d, [160, 100], bi('Plain: flat and wide', 'मैदान: सपाट और विस्तृत'), 15, { at: 1.8 });
      },
      ['coastal plain', 'landform'],
    ),
    step(
      'river',
      bi(
        'Rivers from the mountains carry sand, tiny rock bits and mud (silt). They spill over flat land in floods.',
        'पर्वतों से आती नदियाँ रेत, चट्टानों के कण और गाद लाती हैं। बाढ़ में वे समतल भूमि पर फैलती हैं।',
      ),
      d => {
        const base = 150;
        ground(d, base);
        mountain(d, 70, base, 100, 100, { fillOpacity: 0.2 });
        riverLine(d, [92, 120], [290, 160], { at: 0.6, dur: 1, amp: 4 });
        ([[130, 134], [160, 140], [190, 148]] as Pt[]).forEach(([x, y], i) => d.circle([x, y], 2.5, { role: 'ink', fill: 'ink', at: 1.6 + i * 0.3, dur: 0.2 }));
        label(d, [200, 120], bi('Silt', 'तलछट (गाद)'), 13, { at: 2.4 });
        label(d, [200, 196], bi('River from the mountains', 'पर्वतों से आती नदी'), 13, { at: 2.8 });
      },
      ['river', 'silt', 'flood'],
    ),
    step(
      'fertile',
      bi(
        'The river leaves silt on the plain. This makes the soil fertile, good for all kinds of crops.',
        'नदी तलछट को मैदान में जमा कर देती है। इससे मिट्टी उपजाऊ बनती है और हर प्रकार की फसल उगती है।',
      ),
      d => {
        ground(d, 150);
        ([[60, 140], [100, 142], [140, 140], [180, 142], [220, 140], [260, 142]] as Pt[]).forEach(([x, y], i) => d.circle([x, y], 2.5, { role: 'ink', fill: 'ink', at: 0.2 + i * 0.1, dur: 0.2 }));
        label(d, [160, 176], bi('Silt makes soil fertile', 'तलछट मिट्टी को उपजाऊ बनाती है'), 14, { at: 1 });
        [70, 120, 170, 220, 270].forEach((x, i) => thing(d, 'plant', { at: [x, 128], size: 12, start: 1.6 + i * 0.3 }));
      },
      ['soil', 'crop', 'agriculture'],
      pick(
        bi('What makes plain soil fertile?', 'मैदान की मिट्टी को क्या उपजाऊ बनाता है?'),
        [bi('Silt from rivers', 'नदियों की गाद'), bi('Snow', 'हिम'), bi('Rocks', 'चट्टानें')],
        bi('Silt from rivers', 'नदियों की गाद'),
        bi('Rivers leave silt on the plain.', 'नदियाँ मैदान में गाद जमा करती हैं।'),
      ),
    ),
  ],
};

const plainLife: Lesson = {
  id: 'social-ch3-plain-life',
  section: 'plains',
  title: bi('Life on the plains', 'मैदानी जीवन'),
  steps: [
    step(
      'people',
      bi(
        'More than a quarter of India\'s people, about 40 crore, live in the Ganga plain.',
        'भारत की एक-चौथाई से अधिक जनसंख्या, लगभग 40 करोड़, गंगा के मैदान में रहती है।',
      ),
      d => {
        d.rect([60, 40], [220, 140], { role: 'ink', stroke: 2.5, dur: 0.6 });
        d.rect([60, 40], [100, 140], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.5, at: 0.8, dur: 0.5 });
        d.line([100, 40], [100, 140], { role: 'ink', stroke: 2, at: 0.8, dur: 0.3 });
        d.line([140, 40], [140, 140], { role: 'grid', stroke: 1, at: 0.6, dur: 0.3 });
        d.line([180, 40], [180, 140], { role: 'grid', stroke: 1, at: 0.6, dur: 0.3 });
        label(d, [240, 94], bi('1 of 4 parts', '4 में से 1 भाग'), 13, { anchor: 'start', at: 1.4 });
        label(d, [160, 172], bi('About 40 crore people', 'लगभग 40 करोड़ लोग'), 15, { at: 1.8 });
        label(d, [160, 194], bi('live in the Ganga plain', 'गंगा के मैदान में रहते हैं'), 14, { at: 2.2 });
      },
      [ 'landform'],
    ),
    step(
      'work',
      bi(
        'People farm and fish. They grow rice, wheat, maize, millets, and cotton and jute.',
        'लोग खेती और मत्स्य पालन करते हैं। वे चावल, गेहूँ, मक्का, मोटे अनाज, कपास और जूट उगाते हैं।',
      ),
      d => {
        ground(d, 150);
        [60, 100, 140].forEach((x, i) => thing(d, 'plant', { at: [x, 128], size: 12, start: 0.4 + i * 0.3 }));
        label(d, [100, 176], bi('Crops: rice, wheat, maize', 'फसलें: चावल, गेहूँ, मक्का'), 12, { at: 1.4 });
        animal(d, 'fish', { at: [230, 100], scale: 0.9, start: 1.8 });
        riverLine(d, [190, 130], [290, 130], { at: 1.6, dur: 0.6, amp: 3 });
        label(d, [240, 176], bi('Fishing', 'मत्स्य पालन'), 13, { at: 2.4 });
      },
      ['crop', 'rice', 'fishing'],
    ),
    step(
      'water',
      bi(
        'Farms get water from rain, from canals and from pumps. Pumping too much lowers the water under the ground.',
        'खेतों को जल वर्षा, नहरों और पंप से मिलता है। बहुत अधिक पंप चलाने से भूमिगत जलस्तर गिरता है।',
      ),
      d => {
        ground(d, 130);
        thing(d, 'cloud', { at: [60, 50], size: 20 });
        thing(d, 'rain', { at: [60, 84], size: 12, start: 0.4 });
        label(d, [60, 112], bi('Rain', 'वर्षा'), 13, { at: 0.8 });
        riverLine(d, [110, 126], [210, 126], { at: 1, dur: 0.6, amp: 2 });
        label(d, [160, 112], bi('Canal', 'नहर'), 13, { at: 1.4 });
        thing(d, 'bucket', { at: [260, 112], size: 12, start: 1.8 });
        label(d, [260, 94], bi('Pump', 'पंप'), 13, { at: 2 });
        d.line([260, 130], [260, 178], { role: 'primary', stroke: 3, at: 2.2, dur: 0.5 });
        arrow(d, [290, 150], [290, 180], { at: 2.8, dur: 0.4, role: 'accent', stroke: 2.5 });
        label(d, [200, 198], bi('Water under the ground is falling', 'भूमिगत जलस्तर गिर रहा है'), 13, { at: 3 });
      },
      ['irrigation', 'canal'],
      pick(
        bi('What can happen if too much water is pumped out?', 'बहुत अधिक पानी निकालने पर क्या हो सकता है?'),
        [bi('Ground water level falls', 'भूमिगत जलस्तर गिरता है'), bi('The river grows', 'नदी बड़ी हो जाती है')],
        bi('Ground water level falls', 'भूमिगत जलस्तर गिरता है'),
        bi('Irrigation raised crops but lowered ground water.', 'सिंचाई से उपज बढ़ी, पर भूमिगत जल घटा।'),
      ),
    ),
    step(
      'river',
      bi(
        'The plain slopes gently, so boats can move easily on the river. Where rivers meet (a sangam) is a sacred place.',
        'मैदान में हल्की ढलान होती है, इसलिए नदी में नौका चलाना सरल है। नदियों का संगम पवित्र स्थल माना जाता है।',
      ),
      d => {
        riverLine(d, [20, 140], [150, 140], { at: 0.2, dur: 0.6, amp: 3 });
        riverLine(d, [30, 70], [150, 140], { at: 0.6, dur: 0.6, amp: 3 });
        riverLine(d, [150, 140], [300, 160], { at: 1.2, dur: 0.6, amp: 3 });
        glyph(d, BOAT, { at: [230, 138], size: 18, start: 2 });
        label(d, [150, 122], bi('Sangam', 'संगम'), 14, { at: 1.8 });
        label(d, [230, 190], bi('Boat travel', 'नौका यात्रा'), 14, { at: 2.4 });
      },
      ['boat', 'river', 'pilgrim'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Deserts and the five tinai.

const desertLesson: Lesson = {
  id: 'social-ch3-desert',
  section: 'more',
  title: bi('Deserts', 'मरुस्थल'),
  steps: [
    step(
      'kinds',
      bi(
        'Deserts get very little rain. Some are hot, like the Sahara and the Thar. Some are cold, like the Gobi.',
        'मरुस्थलों में कभी-कभी वर्षा होती है। कुछ गर्म हैं, जैसे सहारा और थार। कुछ ठंडे हैं, जैसे गोबी।',
      ),
      d => {
        d.line([160, 40], [160, 190], { role: 'grid', stroke: 1.5, dash: true });
        ground(d, 150);
        thing(d, 'sun', { at: [70, 60], size: 16 });
        label(d, [80, 176], bi('Hot: Sahara, Thar', 'गर्म: सहारा, थार'), 13, { at: 0.8 });
        glyph(d, FLAKE, { at: [230, 62], size: 14, start: 1.2 });
        label(d, [236, 176], bi('Cold: Gobi', 'ठंडा: गोबी'), 13, { at: 1.6 });
        dune(d, 30, 100, 150, 20, { at: 0.4 });
        dune(d, 190, 270, 150, 20, { at: 1 });
      },
      ['desert', 'sand'],
      pick(
        bi('Which desert is cold?', 'कौन-सा मरुस्थल ठंडा है?'),
        [bi('Gobi', 'गोबी'), bi('Sahara', 'सहारा'), bi('Thar', 'थार')],
        bi('Gobi', 'गोबी'),
        bi('The Gobi in Asia is cold. Not all deserts are hot.', 'एशिया का गोबी ठंडा है। सभी मरुस्थल गर्म नहीं होते।'),
      ),
    ),
    step(
      'adapt',
      bi(
        'Plants and animals of the desert are special. People have learnt to live there, and sing folk songs and tell old stories.',
        'मरुस्थल के पेड़-पौधे और जीव विलक्षण होते हैं। लोगों ने वहाँ रहना सीखा है और वे लोक गीत और दंत कथाएँ सँजोते हैं।',
      ),
      d => {
        ground(d, 160);
        dune(d, 20, 130, 160, 26);
        glyph(d, CAMEL, { at: [190, 128], size: 34, start: 0.6 });
        label(d, [190, 196], bi('Camel', 'ऊँट'), 14, { at: 1.4 });
        person(d, { at: [260, 160], pose: 'say', look: 'woman', height: 80, start: 1.6 });
        label(d, [262, 196], bi('Folk songs', 'लोक गीत'), 13, { at: 2.4 });
      },
      ['desert', 'camel'],
    ),
  ],
};

const tinaiLesson: Lesson = {
  id: 'social-ch3-tinai',
  section: 'more',
  title: bi('The five tinai', 'पाँच टिनै'),
  steps: [
    step(
      'first',
      bi(
        'Old Tamil Sangam poems named five landscapes (tinai). Each has main work: hills, grassland and farm plains.',
        'प्राचीन तमिल संगम कविता में पाँच टिनै हैं। हर एक का मुख्य व्यवसाय है: पर्वत, घास के मैदान और कृषि के मैदान।',
      ),
      d => tinaiRows(d, [0, 1, 2]),
      ['landscape'],
    ),
    step(
      'second',
      bi(
        'The other two: the coast, where people fish and sail, and dry desert-like land, where people wander.',
        'बाकी दो: तट, जहाँ लोग मछली पकड़ते और समुद्री यात्रा करते हैं, और शुष्क मरुस्थल जैसा प्रदेश, जहाँ लोग घुमंतू हैं।',
      ),
      d => tinaiRows(d, [3, 4]),
      ['landscape', 'fishing'],
      pick(
        bi('What is the main work in Marudam, the farm plains?', 'मरूदम, उपजाऊ मैदानों का मुख्य व्यवसाय क्या है?'),
        [bi('Farming', 'कृषि'), bi('Fishing and sea travel', 'मत्स्य पालन और समुद्री यात्रा'), bi('Herding animals', 'पशु पालन')],
        TINAI[2].work,
        bi('Marudam is fertile plain land, so people farm.', 'मरूदम उपजाऊ मैदान है, इसलिए लोग कृषि करते हैं।'),
      ),
    ),
  ],
};

/** Rows of the tinai table: an icon, the name and landscape, then the main work. */
function tinaiRows(d: Draw, which: number[]): void {
  which.forEach((idx, r) => {
    const y = 60 + r * 56;
    const t = r * 0.6;
    const tn = TINAI[idx];
    if (!tn) {
      return;
    }
    const icon = ICONS[idx] ?? 'sun';
    if (icon === 'mountain') {
      thing(d, icon, { at: [44, y + 18], size: 18, start: t });
    } else if (icon === 'tree') {
      thing(d, icon, { at: [44, y + 20], size: 18, start: t });
    } else if (icon === 'plant') {
      thing(d, icon, { at: [44, y + 10], size: 16, start: t });
    } else {
      thing(d, icon, { at: [44, y + 4], size: 16, start: t });
    }
    label(d, [76, y - 4], bi(`${tn.name.en}: ${tn.land.en}`, `${tn.name.hi}: ${tn.land.hi}`), 13, { anchor: 'start', at: t });
    label(d, [76, y + 16], tn.work, 13, { anchor: 'start', at: t + 0.3, role: 'accent' });
  });
}

const summary: Lesson = {
  id: 'social-ch3-summary',
  section: 'more',
  title: bi('Landforms and work', 'स्थलरूप और व्यवसाय'),
  steps: [
    step(
      'match',
      bi(
        'Each landform gives people chances and brings hard times. People adapt to where they live.',
        'हर स्थलरूप अवसर भी देता है और चुनौतियाँ भी लाता है। लोग जहाँ रहते हैं, उसके अनुसार स्वयं को ढाल लेते हैं।',
      ),
      d => {
        const base = 120;
        ground(d, base);
        mountain(d, 60, base, 80, 70);
        plateau(d, 120, base, 80, 36, { at: 0.4 });
        plain(d, 220, 296, base - 1, { at: 0.8 });
        label(d, [60, 144], bi('Mountain', 'पर्वत'), 14, { at: 1.2 });
        label(d, [60, 162], bi('Tourism', 'पर्यटन'), 12, { at: 1.4 });
        label(d, [160, 144], bi('Plateau', 'पठार'), 14, { at: 1.8 });
        label(d, [160, 162], bi('Mining', 'खनन'), 12, { at: 2 });
        label(d, [258, 144], bi('Plain', 'मैदान'), 14, { at: 2.4 });
        label(d, [258, 162], bi('Farming', 'कृषि'), 12, { at: 2.6 });
      },
      ['landform', 'agriculture', 'tourism'],
      pick(
        bi('Mining is the main work on which landform?', 'किस स्थलरूप पर खनन मुख्य कार्य है?'),
        [bi('Plateau', 'पठार'), bi('Plain', 'मैदान')],
        bi('Plateau', 'पठार'),
        bi('Plateaus are rich in minerals.', 'पठार खनिजों से भरपूर होते हैं।'),
      ),
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  subject: 'social',
  number: 3,
  topicId: 'class6.social.3',
  title: { en: 'Landforms and Life', hi: 'स्थलरूप एवं जीवन' },
  sections: [
    { id: 'intro', title: bi('Landforms', 'स्थलरूप'), ref: '3' },
    { id: 'mountains', title: bi('Mountains', 'पर्वत'), ref: '3' },
    { id: 'plateaus', title: bi('Plateaus', 'पठार'), ref: '3' },
    { id: 'plains', title: bi('Plains', 'मैदान'), ref: '3' },
    { id: 'more', title: bi('Deserts and the five tinai', 'मरुस्थल और पाँच टिनै'), ref: '3' },
  ],
  lessons: [
    journey,
    mountainShape,
    worldRanges,
    peaksLesson,
    youngOld,
    mountainNature,
    mountainLife,
    mountainPeople,
    plateauLesson,
    plateauLife,
    plainLesson,
    plainLife,
    desertLesson,
    tinaiLesson,
    summary,
  ],
};
