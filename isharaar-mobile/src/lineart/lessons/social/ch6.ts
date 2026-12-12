/**
 * Class 6 Social Science, chapter 6: The Beginnings of Indian Civilisation (भारतीय सभ्यता का प्रारंभ). Book: Class_6_Books/SST/fhes106.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch6-`. Test: __tests__/lineart/social/chapter6.test.ts.
 *
 * The book has no numbered sections, so every section's ref is "6". Lengths and years in captions come
 * from `FACTS` (the book's numbers); the chapter test checks them. Drawings are our own, never traced.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, thing, type Glyph } from '@/lineart/gen/figures';
import {
  arrow,
  bangles,
  beads,
  boat,
  box,
  bricks,
  cap,
  draw,
  label,
  mirror,
  plough,
  sealStamp,
  timeAxis,
  yearTick,
  bce,
} from '@/lineart/gen/social/ch4-history-kit';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The book's numbers, in its order. */
export const FACTS = {
  /** Mesopotamia and Egypt start (BCE). */
  mesopotamia: 4000,
  egypt: 3100,
  /** The Indus-Sarasvati civilisation, from to (BCE). */
  harappanFrom: 2600,
  harappanTo: 1900,
  /** Villages turn into towns (BCE). */
  townsFrom: 3500,
  /** First dug up at Harappa (CE). */
  harappaDug: '1920–21',
  /** Great Bath size in metres. */
  bath: { long: 12, wide: 7 },
  /** Brick wells counted at Mohenjo-daro. */
  wells: 700,
  /** Dholavira: longest reservoir, the rock-cut one, and the least number of big reservoirs (metres, count). */
  reservoir: 73,
  rockCut: 33,
  reservoirs: 6,
  /** Lothal basin in metres. */
  lothal: { long: 217, wide: 36 },
  /** The dancer figure, in cm. */
  dancerCm: 10.8,
  /** Climate change began (BCE) and the cities emptied (BCE). */
  drySince: 2200,
  declineAbout: 1900,
  /** Cities and their modern place (book's table, corrected). */
  cities: [
    { name: cap('Harappa', 'हड़प्पा'), where: cap('Punjab (Pakistan)', 'पंजाब (पाकिस्तान)') },
    { name: cap('Mohenjo-daro', 'मोहनजो-दड़ो'), where: cap('Sindh (Pakistan)', 'सिंध (पाकिस्तान)') },
    { name: cap('Dholavira', 'धौलावीरा'), where: cap('Gujarat', 'गुजरात') },
    { name: cap('Rakhigarhi', 'राखीगढ़ी'), where: cap('Haryana', 'हरियाणा') },
    { name: cap('Kalibangan', 'कालीबंगा'), where: cap('Rajasthan', 'राजस्थान') },
  ],
};

/** Years the civilisation lasted, computed from its start and end. */
export const harappanYears = FACTS.harappanFrom - FACTS.harappanTo;
/** How much longer the longest reservoir is than the rock-cut one, in metres. */
export const reservoirGap = FACTS.reservoir - FACTS.rockCut;

const SECTIONS: Section[] = [
  { id: 'civilisation', title: cap('What is a civilisation?', 'सभ्यता क्या है?'), ref: '6' },
  { id: 'villages-to-cities', title: cap('From village to city', 'गाँव से नगर'), ref: '6' },
  { id: 'city-life', title: cap('Town planning and water', 'नगर-योजना और जल प्रबंधन'), ref: '6' },
  { id: 'daily-life', title: cap('Food, trade and crafts', 'भोजन, व्यापार और शिल्प'), ref: '6' },
  { id: 'the-end', title: cap('An end or a new beginning?', 'अंत अथवा नई शुरुआत?'), ref: '6' },
];

const ck = (q: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question: q, options, answer, why });

/** A wavy river from a to b (own drawing), `dash` for a river that is gone. */
function river(d: Draw, a: Pt, b: Pt, o: { at?: number; dash?: boolean; stroke?: number; dur?: number } = {}): void {
  const pts: Pt[] = [];
  const n = 8;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const wob = i === 0 || i === n ? 0 : (i % 2 ? 5 : -5);
    pts.push([a[0] + (b[0] - a[0]) * t + wob, a[1] + (b[1] - a[1]) * t]);
  }
  d.path(pts, { role: 'primary', stroke: o.stroke ?? 3, dash: o.dash, at: o.at ?? d.t, dur: o.dur ?? 0.8 });
}

/** A piece of cloth: a rectangle with weave lines. */
const cloth: Glyph = p => {
  p.line([[-0.8, -0.6], [0.8, -0.6], [0.8, 0.6], [-0.8, 0.6]], 'ink', 2.5, true, 'tint');
  [-0.3, 0, 0.3].forEach(y => p.line([[-0.8, y], [0.8, y]], 'ink', 1.5));
  [-0.4, 0, 0.4].forEach(x => p.line([[x, -0.6], [x, 0.6]], 'ink', 1.5));
};

/** A small town: a wall with a few houses. */
function town(d: Draw, c: Pt, size: number, at: number): void {
  thing(d, 'house', { at: c, size, start: at });
}

// ---------------------------------------------------------------------------------------------------
// What is a civilisation?

const features: Lesson = {
  id: 'social-ch6-features',
  section: 'civilisation',
  title: cap('What is a civilisation?', 'सभ्यता क्या है?'),
  steps: [
    step(
      'four',
      cap(
        'A civilisation is an advanced stage of human society. It has at least these features. Here are the first four.',
        'सभ्यता मानव समाज का उन्नत चरण है। उसमें कम से कम ये विशेषताएँ होती हैं। ये पहली चार हैं।',
      ),
      d => {
        const rows: Array<[Bi, Pt]> = [
          [cap('1 Government', '1 शासन-प्रशासन'), [90, 70]],
          [cap('2 City planning', '2 नगरीकरण'), [230, 70]],
          [cap('3 Crafts', '3 शिल्प'), [90, 140]],
          [cap('4 Trade', '4 व्यापार'), [230, 140]],
        ];
        rows.forEach(([t, c], i) => box(d, c, 124, 56, t, { size: 14, at: i * 0.7, role: i % 2 ? 'primary' : 'ink' }));
      },
      ['civilization', 'trade', 'city'],
    ),
    step(
      'three',
      cap(
        'There are three more: some form of writing, ideas about life shown in art and customs, and farming that feeds the cities too.',
        'तीन और हैं: लेखन का कोई रूप, कला और रीति-रिवाजों में जीवन के विचार, और कृषि जो नगरों को भी भोजन दे।',
      ),
      d => {
        const rows: Array<[Bi, number]> = [
          [cap('5 Writing', '5 लेखन'), 56],
          [cap('6 Art and customs', '6 कला और रीति-रिवाज'), 108],
          [cap('7 Farm food for cities', '7 नगरों के लिए कृषि'), 160],
        ];
        rows.forEach(([t, y], i) => box(d, [190, y], 190, 40, t, { size: 14, at: i * 0.7, role: i === 1 ? 'primary' : 'ink' }));
        draw(d, sealStamp, [60, 56], 20, { at: 0 });
        thing(d, 'drum', { at: [60, 108], size: 18, start: 0.7 });
        draw(d, plough, [60, 160], 20, { at: 1.4 });
      },
      ['civilization', 'ancient writing', 'cultivators'],
      ck(
        cap('Which feature means giving and taking goods?', 'कौन-सी विशेषता वस्तुओं के आदान-प्रदान की है?'),
        [cap('Trade', 'व्यापार'), cap('Writing', 'लेखन'), cap('Government', 'शासन')],
        0,
        cap('Trade is the exchange of goods.', 'व्यापार में वस्तुओं का आदान-प्रदान होता है।'),
      ),
    ),
  ],
};

const when: Lesson = {
  id: 'social-ch6-when',
  section: 'civilisation',
  title: cap('When did civilisations begin?', 'सभ्यताओं का आरंभ कब हुआ?'),
  steps: [
    step(
      'first',
      cap(
        'Civilisations began at different times. Mesopotamia was first, about 6,000 years ago. Egypt began some centuries later.',
        'सभ्यताओं का आरंभ अलग-अलग समय पर हुआ। मेसोपोटामिया लगभग 6,000 वर्ष पहले शुरू हुई। मिस्र कुछ शताब्दियों बाद शुरू हुई।',
      ),
      d => {
        const ax = timeAxis(d, { min: -4500, max: -1500, x0: 36, x1: 286, y: 140 });
        yearTick(d, ax, -FACTS.mesopotamia, bce(FACTS.mesopotamia), { event: cap('Mesopotamia', 'मेसोपोटामिया'), eventDy: 34, at: 0.8, size: 12 });
        yearTick(d, ax, -FACTS.egypt, bce(FACTS.egypt), { up: true, event: cap('Egypt', 'मिस्र'), eventDy: 34, at: 1.8, size: 12 });
      },
      ['egyptian civilization', 'ancient civilization', 'bronze age'],
      ck(
        cap('Which civilisation began first?', 'कौन-सी सभ्यता पहले शुरू हुई?'),
        [cap('Mesopotamia', 'मेसोपोटामिया'), cap('Egypt', 'मिस्र')],
        0,
        cap('Mesopotamia began about 4000 BCE, before Egypt.', 'मेसोपोटामिया लगभग 4000 सा.सं.पू. में शुरू हुई, मिस्र से पहले।'),
      ),
    ),
    step(
      'india',
      cap(
        `In India the Indus-Sarasvati civilisation lasted from ${FACTS.harappanFrom} to ${FACTS.harappanTo} BCE. It is one of the oldest in the world.`,
        `भारत में सिंधु-सरस्वती सभ्यता ${FACTS.harappanFrom} से ${FACTS.harappanTo} सा.सं.पू. तक रही। यह विश्व की सबसे पुरानी सभ्यताओं में से एक है।`,
      ),
      d => {
        const ax = timeAxis(d, { min: -4500, max: -1500, x0: 36, x1: 286, y: 150 });
        yearTick(d, ax, -FACTS.mesopotamia, bce(FACTS.mesopotamia), { at: 0 });
        yearTick(d, ax, -FACTS.egypt, bce(FACTS.egypt), { at: 0.2, up: true });
        const x0 = ax.x(-FACTS.harappanFrom);
        const x1 = ax.x(-FACTS.harappanTo);
        d.rect([x0, 110], [x1, 138], { role: 'primary', fill: 'primary', fillOpacity: 0.3, stroke: 3, at: 0.8, dur: 0.6 });
        label(d, [(x0 + x1) / 2, 98], cap('Indus-Sarasvati', 'सिंधु-सरस्वती'), { size: 13, role: 'primary', at: 1.4 });
        label(d, [(x0 + x1) / 2, 186], cap(`${FACTS.harappanFrom} to ${FACTS.harappanTo} BCE`, `${FACTS.harappanFrom} से ${FACTS.harappanTo} सा.सं.पू.`), { size: 13, anchor: 'middle', at: 1.6 });
      },
      ['indus valley civilization', 'ancient civilization'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// From village to city

const land: Lesson = {
  id: 'social-ch6-rivers',
  section: 'villages-to-cities',
  title: cap('Rivers and plains', 'नदियाँ और मैदान'),
  steps: [
    step(
      'indus',
      cap(
        'The great plains of Punjab and Sindh are watered by the Indus and its tributaries. The rivers made the land fertile for farming.',
        'पंजाब और सिंध के विशाल मैदानों को सिंधु नदी और उसकी सहायक नदियाँ सींचती हैं। नदियों ने भूमि को खेती के लिए उपजाऊ बनाया।',
      ),
      d => {
        d.path([[60, 40], [80, 28], [100, 42], [120, 30], [140, 44]], { stroke: 2.5, dur: 0.5 });
        label(d, [200, 40], cap('Mountains', 'पर्वत'), { size: 13, at: 0.3 });
        river(d, [100, 50], [140, 172], { at: 0.6 });
        ([[60, 80], [64, 112], [72, 140]] as Pt[]).forEach(([x, y], i) => {
          d.line([x, y], [x + 36 + i * 4, y + 10 + i * 6], { role: 'primary', stroke: 2, at: 1.2 + i * 0.2, dur: 0.3 });
        });
        label(d, [30, 198], cap('Tributaries', 'सहायक नदियाँ'), { size: 12, anchor: 'start', at: 1.6 });
        label(d, [168, 112], cap('Indus', 'सिंधु'), { size: 14, role: 'primary', anchor: 'start', at: 1.8 });
        thing(d, 'plant', { at: [220, 130], size: 12, start: 2.2 });
        thing(d, 'plant', { at: [250, 130], size: 12, start: 2.4 });
        label(d, [235, 160], cap('Fertile plains', 'उपजाऊ मैदान'), { size: 13, at: 2.6 });
        d.path([[110, 178], [130, 184], [150, 178], [170, 184], [190, 178]], { role: 'primary', stroke: 2, at: 3, dur: 0.4 });
        label(d, [150, 206], cap('Sea', 'सागर'), { size: 12, at: 3.3 });
      },
      ['river', 'pakistan', 'village'],
    ),
    step(
      'sarasvati',
      cap(
        'To the east, another river, the Sarasvati, once flowed through Haryana, Punjab, Rajasthan and Gujarat. Today we see only a dashed line of it.',
        'पूर्व में एक और नदी, सरस्वती, कभी हरियाणा, पंजाब, राजस्थान और गुजरात से बहती थी। आज उसकी केवल बिंदु-रेखा दिखती है।',
      ),
      d => {
        d.path([[60, 40], [80, 28], [100, 42], [120, 30], [140, 44], [200, 34], [260, 44]], { stroke: 2.5, dur: 0.4 });
        river(d, [100, 50], [140, 170], { at: 0.3 });
        label(d, [90, 190], cap('Indus', 'सिंधु'), { size: 14, role: 'primary', at: 0.9 });
        river(d, [230, 50], [215, 170], { at: 1.2, dash: true });
        label(d, [230, 190], cap('Sarasvati', 'सरस्वती'), { size: 14, role: 'accent', at: 1.9 });
        label(d, [160, 110], cap('plains', 'मैदान'), { size: 13, at: 2.2 });
      },
      ['saraswati', 'river', 'gujarat'],
    ),
    step(
      'grow',
      cap(
        `From ${FACTS.townsFrom} BCE the villages grew into towns. About ${FACTS.harappanFrom} BCE, as trade grew, towns became big cities.`,
        `${FACTS.townsFrom} सा.सं.पू. से गाँव नगरों में बदलने लगे। लगभग ${FACTS.harappanFrom} सा.सं.पू. में व्यापार बढ़ने से नगर महानगर बन गए।`,
      ),
      d => {
        const ax = timeAxis(d, { min: -3800, max: -2000, x0: 36, x1: 286, y: 150 });
        yearTick(d, ax, -FACTS.townsFrom, bce(FACTS.townsFrom), { at: 0.2 });
        yearTick(d, ax, -FACTS.harappanFrom, bce(FACTS.harappanFrom), { at: 1.4 });
        town(d, [ax.x(-FACTS.townsFrom), 100], 14, 0.6);
        label(d, [ax.x(-FACTS.townsFrom), 56], cap('Village to town', 'गाँव से नगर'), { size: 12, at: 0.9 });
        [-24, 0, 24].forEach((dx, i) => town(d, [ax.x(-FACTS.harappanFrom) + dx - 4, 96 - (i % 2) * 6], 12, 1.8 + i * 0.2));
        label(d, [ax.x(-FACTS.harappanFrom) - 4, 56], cap('Big cities', 'महानगर'), { size: 12, role: 'primary', at: 2.4 });
      },
      ['town', 'village', 'trade'],
      ck(
        cap('About when did towns become big cities?', 'नगर लगभग कब महानगर बने?'),
        [cap('2600 BCE', '2600 सा.सं.पू.'), cap('3500 BCE', '3500 सा.सं.पू.'), cap('1900 BCE', '1900 सा.सं.पू.')],
        0,
        cap('Growing trade made big cities about 2600 BCE.', 'बढ़ते व्यापार से लगभग 2600 सा.सं.पू. में महानगर बने।'),
      ),
    ),
  ],
};

const names: Lesson = {
  id: 'social-ch6-names',
  section: 'villages-to-cities',
  title: cap('Many names, one civilisation', 'एक सभ्यता, कई नाम'),
  steps: [
    step(
      'three',
      cap(
        'Archaeologists gave it three names: Indus, Harappan, or Indus-Sarasvati. All three mean the same civilisation. Its people are Harappans.',
        'पुरातत्ववेत्ताओं ने इसे तीन नाम दिए: सिंधु, हड़प्पा, अथवा सिंधु-सरस्वती सभ्यता। तीनों एक ही सभ्यता हैं। इसके निवासी हड़प्पावासी हैं।',
      ),
      d => {
        box(d, [160, 50], 210, 36, cap('Indus civilisation', 'सिंधु सभ्यता'), { size: 14, at: 0 });
        box(d, [160, 100], 210, 36, cap('Harappan civilisation', 'हड़प्पा सभ्यता'), { size: 14, at: 0.6, role: 'primary' });
        box(d, [160, 150], 210, 36, cap('Indus-Sarasvati civilisation', 'सिंधु-सरस्वती सभ्यता'), { size: 13, at: 1.2 });
        label(d, [160, 200], cap('Same civilisation, three names', 'एक ही सभ्यता, तीन नाम'), { size: 13, role: 'accent', at: 1.9 });
      },
      ['archaeologist', 'indus valley civilization'],
    ),
    step(
      'why-harappa',
      cap(
        `Why Harappans? About a hundred years ago, in ${FACTS.harappaDug}, Harappa was the first city of this civilisation to be dug up.`,
        `हड़प्पावासी क्यों? लगभग सौ वर्ष पहले, ${FACTS.harappaDug} में, हड़प्पा इस सभ्यता का पहला खुदाई में मिला नगर था।`,
      ),
      d => {
        thing(d, 'house', { at: [90, 130], size: 30 });
        label(d, [90, 176], cap('Harappa', 'हड़प्पा'), { size: 14, role: 'primary', at: 0.4 });
        d.line([60, 150], [120, 150], { role: 'accent', stroke: 2, dash: true, at: 0.6 });
        arrow(d, [140, 120], [200, 120], { at: 1 });
        label(d, [250, 106], cap('First city', 'पहला नगर'), { size: 14, at: 1.5 });
        label(d, [250, 126], cap('dug up', 'खुदाई में मिला'), { size: 14, at: 1.7 });
        label(d, [250, 150], cap('1920–21', '1920–21'), { size: 16, role: 'accent', at: 2 });
      },
      ['excavate', 'archaeologist', 'pakistan'],
      ck(
        cap('Why are its people called Harappans?', 'इसके निवासियों को हड़प्पावासी क्यों कहते हैं?'),
        [cap('Harappa was dug up first', 'हड़प्पा की खुदाई पहले हुई'), cap('A king was called Harappa', 'एक राजा का नाम हड़प्पा था'), cap('It was the biggest city', 'वह सबसे बड़ा नगर था')],
        0,
        cap('Harappa was the first city dug up, in 1920–21.', 'हड़प्पा 1920–21 में खुदाई में मिलने वाला पहला नगर था।'),
      ),
    ),
    step(
      'valley',
      cap(
        'At first it was called the Indus Valley civilisation. Now we know it spread far beyond the Indus, so the book does not say "valley".',
        'पहले इसे सिंधु घाटी की सभ्यता कहा गया। अब पता है कि यह सिंधु से बहुत आगे फैली थी, इसलिए पुस्तक में ‘घाटी’ शब्द नहीं है।',
      ),
      d => {
        river(d, [110, 40], [110, 190], { at: 0 });
        label(d, [120, 118], cap('Indus', 'सिंधु'), { size: 13, role: 'primary', anchor: 'start', at: 0.6 });
        d.circle([110, 120], 38, { stroke: 2.5, at: 0.9, dur: 0.5 });
        label(d, [110, 202], cap('Early idea: valley', 'पहले: घाटी'), { size: 12, at: 1.3 });
        d.circle([200, 112], 78, { stroke: 3, dash: true, role: 'accent', at: 1.6, dur: 0.8 });
        ([[190, 60], [230, 100], [210, 150], [170, 160], [240, 140]] as Pt[]).forEach(([x, y], i) => d.circle([x, y], 3.5, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 2.2 + i * 0.15, dur: 0.15 }));
        label(d, [262, 202], cap('Now: far wider', 'अब: बहुत दूर तक'), { size: 12, role: 'accent', at: 3 });
      },
      ['indus valley civilization', 'settlement'],
    ),
  ],
};

const sites: Lesson = {
  id: 'social-ch6-cities',
  section: 'villages-to-cities',
  title: cap('Harappan cities today', 'हड़प्पा के नगर आज'),
  steps: [
    step(
      'pakistan',
      cap(
        'Harappa and Mohenjo-daro were the first two cities found. Today both are in Pakistan. Harappa is in Punjab and Mohenjo-daro in Sindh.',
        'हड़प्पा और मोहनजो-दड़ो पहले खोजे गए दो नगर हैं। आज दोनों पाकिस्तान में हैं। हड़प्पा पंजाब में और मोहनजो-दड़ो सिंध में है।',
      ),
      d => {
        FACTS.cities.slice(0, 2).forEach((c, i) => {
          const y = 80 + i * 70;
          box(d, [82, y], 118, 40, c.name, { size: 14, at: i * 1.2, role: 'primary' });
          arrow(d, [146, y], [186, y], { at: i * 1.2 + 0.5 });
          box(d, [240, y], 96, 40, c.where, { size: 12, at: i * 1.2 + 0.9 });
        });
      },
      ['mohenjodaro', 'pakistan', 'excavate'],
    ),
    step(
      'india',
      cap(
        'Other big cities are in India: Dholavira in Gujarat, Rakhigarhi in Haryana, Kalibangan in Rajasthan.',
        'भारत में भी बड़े नगर हैं: गुजरात में धौलावीरा, हरियाणा में राखीगढ़ी, राजस्थान में कालीबंगा।',
      ),
      d => {
        FACTS.cities.slice(2).forEach((c, i) => {
          const y = 58 + i * 58;
          box(d, [82, y], 118, 40, c.name, { size: 14, at: i * 1.1, role: 'primary' });
          arrow(d, [146, y], [186, y], { at: i * 1.1 + 0.5 });
          box(d, [240, y], 96, 40, c.where, { size: 13, at: i * 1.1 + 0.8 });
        });
      },
      ['gujarat', 'city', 'rann of kutch'],
      ck(
        cap('In which state is Dholavira?', 'धौलावीरा किस राज्य में है?'),
        [cap('Gujarat', 'गुजरात'), cap('Haryana', 'हरियाणा'), cap('Rajasthan', 'राजस्थान')],
        0,
        cap('Dholavira is in Gujarat; Rakhigarhi is in Haryana.', 'धौलावीरा गुजरात में है; राखीगढ़ी हरियाणा में है।'),
      ),
    ),
    step(
      'sarasvati-sites',
      cap(
        'Many sites lie along the Sarasvati too. Today it is a seasonal river. It is called Ghaggar in India and Hakra in Pakistan, and it flows only in the rains.',
        'सरस्वती के किनारे भी कई स्थल मिले हैं। आज यह मौसमी नदी है। भारत में इसे घग्गर, पाकिस्तान में हाकरा कहते हैं। यह केवल वर्षा ऋतु में बहती है।',
      ),
      d => {
        river(d, [60, 120], [260, 120], { dash: true, at: 0 });
        label(d, [90, 100], cap('Ghaggar (India)', 'घग्गर (भारत)'), { size: 13, at: 0.8 });
        label(d, [230, 100], cap('Hakra (Pakistan)', 'हाकरा (पाकिस्तान)'), { size: 13, at: 1.1 });
        thing(d, 'rain', { at: [160, 66], size: 24, start: 1.6 });
        label(d, [160, 170], cap('Flows only in the rainy season', 'केवल वर्षा ऋतु में बहती है'), { size: 13, role: 'accent', at: 2.4 });
      },
      ['saraswati', 'river', 'flood'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Town planning and water

const planning: Lesson = {
  id: 'social-ch6-planning',
  section: 'city-life',
  title: cap('A planned city', 'सुनियोजित नगर'),
  steps: [
    step(
      'parts',
      cap(
        'Most cities had a strong wall around them. They had two parts: the Upper Town, where the elite probably lived, and the Lower Town for ordinary people.',
        'अधिकांश नगरों के चारों ओर मजबूत दीवार थी। उनके दो भाग थे: ऊपरी नगर, जहाँ संभवत: अभिजात वर्ग रहता था, और निचला नगर, जहाँ साधारण लोग रहते थे।',
      ),
      d => {
        d.rect([40, 40], [280, 190], { stroke: 3, dash: true, at: 0, dur: 0.8 });
        label(d, [160, 32], cap('Wall around the city', 'नगर के चारों ओर दीवार'), { size: 12, at: 0.7 });
        d.rect([56, 56], [150, 100], { stroke: 3, fill: 'tint', fillOpacity: 0.3, at: 1, dur: 0.5, role: 'primary' });
        label(d, [103, 82], cap('Upper Town', 'ऊपरी नगर'), { size: 13, role: 'primary', at: 1.4 });
        d.rect([56, 110], [264, 180], { stroke: 2.5, at: 1.8, dur: 0.5 });
        label(d, [160, 150], cap('Lower Town', 'निचला नगर'), { size: 14, at: 2.2 });
      },
      ['fort', 'citadel', 'lower town', 'city'],
      ck(
        cap('Who probably lived in the Upper Town?', 'ऊपरी नगर में संभवत: कौन रहते थे?'),
        [cap('The elite', 'अभिजात वर्ग'), cap('Ordinary people', 'साधारण लोग')],
        0,
        cap('The elite probably lived in the Upper Town.', 'ऊपरी नगर में संभवत: अभिजात वर्ग रहता था।'),
      ),
    ),
    step(
      'roads',
      cap(
        'The roads were wide. They usually ran in the four directions, north, south, east and west.',
        'सड़कें चौड़ी थीं। वे सामान्यत: चारों दिशाओं, उत्तर, दक्षिण, पूर्व और पश्चिम की ओर जाती थीं।',
      ),
      d => {
        d.rect([60, 50], [260, 180], { stroke: 2.5, at: 0, dur: 0.5 });
        d.line([160, 50], [160, 180], { stroke: 6, role: 'primary', at: 0.5, dur: 0.5 });
        d.line([60, 115], [260, 115], { stroke: 6, role: 'primary', at: 0.9, dur: 0.5 });
        label(d, [160, 40], cap('North', 'उत्तर'), { size: 13, at: 1.4 });
        label(d, [160, 202], cap('South', 'दक्षिण'), { size: 13, at: 1.5 });
        label(d, [34, 120], cap('West', 'पश्चिम'), { size: 12, at: 1.6 });
        label(d, [288, 120], cap('East', 'पूर्व'), { size: 12, at: 1.7 });
        label(d, [210, 90], cap('Wide roads', 'चौड़ी सड़कें'), { size: 13, role: 'accent', at: 2 });
      },
      ['city', 'town', 'settlement'],
    ),
    step(
      'houses',
      cap(
        'Houses were of many sizes, but big and small houses were built with equal care. They were made mostly of bricks.',
        'घर अनेक आकार के थे, पर बड़े और छोटे घर एक-सी गुणवत्ता से बने थे। वे अधिकतर ईंटों से बने थे।',
      ),
      d => {
        ground(d);
        thing(d, 'house', { at: [90, 150], size: 46, start: 0 });
        thing(d, 'house', { at: [210, 160], size: 28, start: 0.6 });
        draw(d, bricks, [160, 90], 20, { at: 1.2 });
        label(d, [160, 62], cap('Bricks', 'ईंटें'), { size: 13, at: 1.4 });
        label(d, [90, 212], cap('Big house', 'बड़ा घर'), { size: 13, at: 1.6 });
        label(d, [210, 212], cap('Small house', 'छोटा घर'), { size: 13, at: 1.8 });
      },
      ['settlement', 'city'],
    ),
  ],
};

const bath: Lesson = {
  id: 'social-ch6-great-bath',
  section: 'city-life',
  title: cap('The Great Bath', 'महास्नानागार'),
  steps: [
    step(
      'plan',
      cap(
        `At Mohenjo-daro stands the famous Great Bath, ${FACTS.bath.long} by ${FACTS.bath.wide} metres. Small rooms are all around it. One room has a well.`,
        `मोहनजो-दड़ो में प्रसिद्ध महास्नानागार है, ${FACTS.bath.long}×${FACTS.bath.wide} मीटर का। उसके चारों ओर छोटे कमरे हैं। एक कमरे में कुआँ है।`,
      ),
      d => {
        const w = FACTS.bath.long * 12;
        const h = FACTS.bath.wide * 12;
        const x0 = 160 - w / 2;
        const y0 = 100 - h / 2;
        d.rect([x0, y0], [x0 + w, y0 + h], { stroke: 3, fill: 'tint', fillOpacity: 0.3, role: 'primary', at: 0, dur: 0.6 });
        label(d, [160, 104], cap('Bath', 'स्नानागार'), { size: 14, role: 'primary', at: 0.6 });
        d.line([x0, y0 + h + 14], [x0 + w, y0 + h + 14], { stroke: 2, at: 0.9, dur: 0.4 });
        label(d, [160, y0 + h + 32], cap(`${FACTS.bath.long} m`, `${FACTS.bath.long} मीटर`), { size: 13, at: 1.2 });
        d.line([x0 - 14, y0], [x0 - 14, y0 + h], { stroke: 2, at: 1.4, dur: 0.4 });
        label(d, [x0 - 20, y0 + h / 2 + 4], cap(`${FACTS.bath.wide} m`, `${FACTS.bath.wide} मी`), { size: 12, anchor: 'end', at: 1.7 });
        [0, 1, 2].forEach(i => d.rect([x0 + 8 + i * 50, y0 - 24], [x0 + 50 + i * 50, y0 - 2], { stroke: 2, at: 2 + i * 0.2, dur: 0.3 }));
        d.circle([x0 + w - 24, y0 - 13], 8, { stroke: 2.5, role: 'accent', at: 2.7, dur: 0.3 });
        label(d, [x0 + w - 24, y0 - 32], cap('Well', 'कुआँ'), { size: 12, role: 'accent', at: 3 });
      },
      ['the great bath', 'mohenjodaro', 'stepwell'],
    ),
    step(
      'water',
      cap(
        'The top bricks had a waterproof layer of natural bitumen. A drain at one corner let the water out. Then fresh water filled it again.',
        'ऊपर की ईंटों पर जलरोधक परत, प्राकृतिक बिटुमन, चढ़ी थी। एक कोने की नाली से पानी निकाला जाता था। फिर स्वच्छ पानी भरा जाता था।',
      ),
      d => {
        d.rect([90, 70], [230, 140], { stroke: 3, at: 0, dur: 0.5 });
        d.line([94, 74], [226, 74], { stroke: 5, role: 'accent', at: 0.6, dur: 0.5 });
        label(d, [160, 62], cap('Bitumen layer', 'बिटुमन की परत'), { size: 12, role: 'accent', at: 1 });
        draw(d, bricks, [160, 108], 18, { at: 1.2 });
        d.line([230, 135], [270, 135], { stroke: 3, role: 'primary', at: 1.8, dur: 0.4 });
        arrow(d, [250, 135], [276, 150], { role: 'primary', at: 2.1 });
        label(d, [250, 172], cap('Drain', 'नाली'), { size: 13, role: 'primary', at: 2.5 });
        label(d, [160, 168], cap('Clean water fills it', 'स्वच्छ पानी भरा जाता था'), { size: 12, at: 2.8 });
      },
      ['the great bath', 'drought', 'canal'],
    ),
    step(
      'why',
      cap(
        'Why was it built? Experts suggest three ideas. The first, a bath for all people, is no longer accepted, because most houses had their own bathrooms.',
        'यह क्यों बना? विशेषज्ञ तीन विचार देते हैं। पहला, सब लोगों के लिए स्नानागार, अब मान्य नहीं, क्योंकि अधिकांश घरों में अपना स्नानागार था।',
      ),
      d => {
        const ideas: Array<[Bi, number]> = [
          [cap('Public bath', 'सार्वजनिक स्नान'), 60],
          [cap('Royal family only', 'केवल राजसी परिवार'), 110],
          [cap('Religious use', 'धार्मिक कार्य'), 160],
        ];
        ideas.forEach(([t, y], i) => box(d, [150, y], 170, 36, t, { size: 14, at: i * 0.6, role: i === 0 ? 'grid' : 'ink' }));
        d.line([248, 52], [264, 68], { role: 'accent', stroke: 4, at: 2, dur: 0.3 });
        d.line([248, 68], [264, 52], { role: 'accent', stroke: 4, at: 2.3, dur: 0.3 });
        label(d, [276, 90], cap('No', 'नहीं'), { size: 13, role: 'accent', at: 2.6 });
      },
      ['the great bath', 'archaeologist'],
      ck(
        cap('Why is the "public bath" idea not accepted now?', '‘सार्वजनिक स्नान’ का विचार अब मान्य क्यों नहीं?'),
        [cap('Most houses had bathrooms', 'अधिकांश घरों में स्नानागार थे'), cap('It was too small', 'वह बहुत छोटा था'), cap('It had no water', 'उसमें पानी नहीं था')],
        0,
        cap('Most houses of the city had their own bathrooms.', 'नगर के अधिकांश घरों में अपने स्नानागार थे।'),
      ),
    ),
  ],
};

const water: Lesson = {
  id: 'social-ch6-water',
  section: 'city-life',
  title: cap('Water management', 'जल प्रबंधन'),
  steps: [
    step(
      'drains',
      cap(
        'Harappans valued cleanliness. Houses had bathrooms. Used water ran into drains that usually lay under the streets.',
        'हड़प्पावासी स्वच्छता को महत्व देते थे। घरों में स्नानागार थे। उपयोग किया पानी सड़कों के नीचे की नालियों में बहता था।',
      ),
      d => {
        thing(d, 'house', { at: [90, 120], size: 34, start: 0 });
        d.line([30, 150], [290, 150], { stroke: 3, at: 0.5, dur: 0.5 });
        label(d, [210, 140], cap('Street', 'सड़क'), { size: 13, at: 1 });
        d.line([60, 170], [270, 170], { stroke: 3, dash: true, role: 'primary', at: 1.2, dur: 0.6 });
        arrow(d, [180, 170], [250, 170], { role: 'primary', at: 1.8 });
        label(d, [160, 196], cap('Drain under the street', 'सड़क के नीचे नाली'), { size: 13, role: 'primary', at: 2.2 });
      },
      ['canal', 'city', 'flood'],
    ),
    step(
      'wells',
      cap(
        `People drew water from brick wells. About ${FACTS.wells} brick wells were counted at Mohenjo-daro. They were looked after for centuries.`,
        `लोग ईंटों के कुओं से पानी निकालते थे। मोहनजो-दड़ो में ईंटों के लगभग ${FACTS.wells} कुएँ गिने गए। सदियों तक उनकी देखभाल हुई।`,
      ),
      d => {
        for (let r = 0; r < 4; r++) {
          for (let c = 0; c < 7; c++) {
            d.circle([62 + c * 32, 58 + r * 30], 8, { stroke: 2, at: (r * 7 + c) * 0.06, dur: 0.2, role: (r + c) % 3 === 0 ? 'primary' : 'ink' });
          }
        }
        label(d, [160, 192], cap(`About ${FACTS.wells} wells`, `लगभग ${FACTS.wells} कुएँ`), { size: 15, role: 'accent', at: 2 });
      },
      ['mohenjodaro', 'stepwell', 'city'],
    ),
    step(
      'dholavira',
      cap(
        `Dholavira had at least ${FACTS.reservoirs} huge reservoirs. The longest was ${FACTS.reservoir} metres. One cut in rock was ${FACTS.rockCut} metres.`,
        `धौलावीरा में कम से कम ${FACTS.reservoirs} विशाल जलाशय थे। सबसे लंबा ${FACTS.reservoir} मीटर का था। चट्टान काटकर बना एक ${FACTS.rockCut} मीटर का था।`,
      ),
      d => {
        const k = 2.6;
        d.rect([40, 60], [40 + FACTS.reservoir * k, 92], { stroke: 3, role: 'primary', fill: 'primary', fillOpacity: 0.25, at: 0, dur: 0.7 });
        label(d, [40 + (FACTS.reservoir * k) / 2, 82], cap(`Longest: ${FACTS.reservoir} m`, `सबसे लंबा: ${FACTS.reservoir} मीटर`), { size: 14, role: 'primary', at: 0.8 });
        d.rect([40, 120], [40 + FACTS.rockCut * k, 152], { stroke: 3, at: 1.2, dur: 0.5 });
        label(d, [40 + FACTS.rockCut * k + 8, 142], cap(`Rock-cut: ${FACTS.rockCut} m`, `चट्टान काटकर: ${FACTS.rockCut} मीटर`), { size: 13, anchor: 'start', at: 1.8 });
        label(d, [160, 190], cap('Joined by underground drains', 'भूमिगत नालियों से जुड़े'), { size: 13, role: 'accent', at: 2.3 });
      },
      ['gujarat', 'rann of kutch', 'baoli', 'dam'],
      ck(
        cap('How long was the longest reservoir at Dholavira?', 'धौलावीरा का सबसे लंबा जलाशय कितना लंबा था?'),
        [cap(`${FACTS.reservoir} m`, `${FACTS.reservoir} मीटर`), cap(`${FACTS.rockCut} m`, `${FACTS.rockCut} मीटर`), cap(`${FACTS.lothal.long} m`, `${FACTS.lothal.long} मीटर`)],
        0,
        cap(`The longest reservoir was ${FACTS.reservoir} metres.`, `सबसे लंबा जलाशय ${FACTS.reservoir} मीटर का था।`),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Food, trade and crafts

const food: Lesson = {
  id: 'social-ch6-food',
  section: 'daily-life',
  title: cap('What did Harappans eat?', 'हड़प्पावासी क्या खाते थे?'),
  steps: [
    step(
      'crops',
      cap(
        'Harappans grew barley, wheat, millets, pulses and many vegetables, and sometimes rice. Rivers kept the land fertile.',
        'हड़प्पावासी जौ, गेहूँ, मोटे अनाज, दलहन और अनेक सब्जियाँ उगाते थे, और कभी-कभी धान भी। नदियाँ भूमि को उपजाऊ रखती थीं।',
      ),
      d => {
        thing(d, 'plant', { at: [160, 90], size: 24 });
        const items: Array<[Bi, Pt]> = [
          [cap('Wheat', 'गेहूँ'), [64, 60]],
          [cap('Barley', 'जौ'), [64, 124]],
          [cap('Pulses', 'दलहन'), [256, 60]],
          [cap('Vegetables', 'सब्जियाँ'), [256, 124]],
        ];
        items.forEach(([t, c], i) => {
          label(d, c, t, { size: 14, at: 0.4 + i * 0.4 });
          arrow(d, [c[0] + (c[0] < 160 ? 28 : -28), c[1] - 4], [c[0] < 160 ? 124 : 196, 90], { at: 0.6 + i * 0.4, role: 'grid', stroke: 1.5 });
        });
        label(d, [160, 190], cap('Rice: sometimes', 'धान: कभी-कभी'), { size: 13, role: 'accent', at: 2.4 });
      },
      ['cultivators', 'village', 'flood'],
    ),
    step(
      'cotton',
      cap(
        'They were the first in Eurasia to grow cotton, for weaving cloth. They made ploughs too, and some are still used by farmers today.',
        'यूरेशिया में कपास उगाने वाले वे सबसे पहले थे, कपड़ा बुनने के लिए। उन्होंने हल भी बनाए, कुछ आज भी किसान उपयोग करते हैं।',
      ),
      d => {
        thing(d, 'plant', { at: [70, 110], size: 22 });
        label(d, [70, 160], cap('Cotton', 'कपास'), { size: 14, at: 0.5 });
        arrow(d, [104, 110], [150, 110], { at: 0.8 });
        draw(d, cloth, [180, 108], 24, { at: 1.2 });
        label(d, [180, 160], cap('Cloth', 'कपड़ा'), { size: 14, at: 1.6 });
        draw(d, plough, [262, 108], 24, { at: 2 });
        label(d, [262, 160], cap('Plough', 'हल'), { size: 14, role: 'accent', at: 2.3 });
      },
      ['cultivators', 'village', 'neolithic'],
      ck(
        cap('What did Harappans grow to weave cloth?', 'कपड़ा बुनने के लिए हड़प्पावासी क्या उगाते थे?'),
        [cap('Cotton', 'कपास'), cap('Barley', 'जौ'), cap('Pulses', 'दलहन')],
        0,
        cap('They were first in Eurasia to grow cotton.', 'यूरेशिया में वे सबसे पहले कपास उगाते थे।'),
      ),
    ),
    step(
      'animals',
      cap(
        'They kept animals for meat and caught fish. Tests on cooking pots found milk products, turmeric, ginger and banana. Their food was varied.',
        'वे मांस के लिए पशु पालते और मछली पकड़ते थे। पात्रों की जाँच में दूध के उत्पाद, हल्दी, अदरक और केला मिले। उनका भोजन विविध था।',
      ),
      d => {
        ground(d);
        animal(d, 'cow', { at: [80, 196], scale: 0.7, facing: 'right', start: 0 });
        animal(d, 'fish', { at: [160, 120], scale: 0.7, start: 0.6 });
        thing(d, 'banana', { at: [240, 160], size: 18, start: 1.2 });
        label(d, [80, 120], cap('Milk', 'दूध'), { size: 13, at: 0.4 });
        label(d, [160, 160], cap('Fish', 'मछली'), { size: 13, at: 0.9 });
        label(d, [240, 120], cap('Banana, ginger', 'केला, अदरक'), { size: 12, at: 1.5 });
        label(d, [240, 138], cap('turmeric', 'हल्दी'), { size: 12, at: 1.7 });
      },
      ['cultivators', 'village'],
    ),
  ],
};

const trade: Lesson = {
  id: 'social-ch6-trade',
  section: 'daily-life',
  title: cap('Busy trade', 'सक्रिय व्यापार'),
  steps: [
    step(
      'goods',
      cap(
        'Harappans traded in jewellery, wood, cotton and everyday goods. Their favourite jewels were red carnelian beads, with holes for thread, and shell bangles.',
        'हड़प्पावासी आभूषण, लकड़ी, कपास और दैनिक वस्तुओं का व्यापार करते थे। प्रिय आभूषण थे लाल कार्नेलियन के मोती, धागे के छेद सहित, और शंख की चूड़ियाँ।',
      ),
      d => {
        draw(d, beads, [90, 100], 34, { at: 0 });
        label(d, [90, 156], cap('Carnelian beads', 'कार्नेलियन के मोती'), { size: 13, at: 0.8 });
        draw(d, bangles, [230, 100], 34, { at: 1.2 });
        label(d, [230, 156], cap('Shell bangles', 'शंख की चूड़ियाँ'), { size: 13, at: 2 });
      },
      ['trade', 'barter', 'artifact'],
    ),
    step(
      'routes',
      cap(
        'They traded by land routes, by rivers and by sea. This was India\'s first big sea activity. Many Harappan towns lay on the coasts of Gujarat and Sindh.',
        'वे स्थल मार्ग, नदियों और समुद्र से व्यापार करते थे। यह भारत की पहली बड़ी समुद्री गतिविधि थी। गुजरात और सिंध के तट पर कई हड़प्पाई बस्तियाँ थीं।',
      ),
      d => {
        d.line([40, 60], [280, 60], { stroke: 3, dash: true, at: 0, dur: 0.6 });
        label(d, [160, 46], cap('Land routes', 'स्थल मार्ग'), { size: 13, at: 0.6 });
        river(d, [40, 110], [280, 110], { at: 1 });
        label(d, [160, 96], cap('Rivers', 'नदियाँ'), { size: 13, role: 'primary', at: 1.6 });
        draw(d, boat, [100, 160], 22, { at: 2 });
        d.path([[150, 168], [165, 162], [180, 168], [195, 162], [210, 168]], { role: 'primary', stroke: 2, at: 2.3, dur: 0.4 });
        label(d, [160, 200], cap('Sea routes', 'समुद्री मार्ग'), { size: 13, role: 'accent', at: 2.7 });
      },
      ['trade', 'port', 'gujarat'],
    ),
    step(
      'lothal',
      cap(
        `At Lothal in Gujarat a huge basin was found, ${FACTS.lothal.long} metres long and ${FACTS.lothal.wide} wide. It was probably a harbour where boats loaded goods.`,
        `गुजरात के लोथल में एक विशाल बेसिन मिला, ${FACTS.lothal.long} मीटर लंबा और ${FACTS.lothal.wide} मीटर चौड़ा। संभवत: यह बंदरगाह था, जहाँ नावों से माल चढ़ता-उतरता था।`,
      ),
      d => {
        const w = 200;
        const h = (w * FACTS.lothal.wide) / FACTS.lothal.long;
        d.rect([60, 90], [60 + w, 90 + h], { stroke: 3, role: 'primary', fill: 'primary', fillOpacity: 0.2, at: 0, dur: 0.7 });
        label(d, [160, 84], cap(`${FACTS.lothal.long} m`, `${FACTS.lothal.long} मीटर`), { size: 13, at: 0.8 });
        label(d, [160, 90 + h + 20], cap(`${FACTS.lothal.wide} m wide`, `${FACTS.lothal.wide} मीटर चौड़ा`), { size: 13, at: 1.1 });
        draw(d, boat, [120, 90 + h / 2], 8, { at: 1.5 });
        draw(d, boat, [200, 90 + h / 2], 8, { at: 1.8 });
        label(d, [160, 58], cap('Lothal harbour', 'लोथल का बंदरगाह'), { size: 14, role: 'accent', at: 2.2 });
      },
      ['dockyard', 'port', 'gujarat'],
      ck(
        cap('What was the Lothal basin probably used for?', 'लोथल का बेसिन संभवत: किसलिए था?'),
        [cap('A harbour for boats', 'नावों का बंदरगाह'), cap('A farm', 'खेत'), cap('A road', 'सड़क')],
        0,
        cap('Boats loaded and unloaded goods there.', 'वहाँ नावों से माल चढ़ाया-उतारा जाता था।'),
      ),
    ),
    step(
      'seals',
      cap(
        'Traders used small seals, only a few centimetres wide, made of soft steatite stone that was heated to harden it. They show animals and signs of writing.',
        'व्यापारी छोटी मुहरें उपयोग करते थे, केवल कुछ सेंटीमीटर की, स्टीएटाइट नामक मुलायम पत्थर की, जिसे गरम कर कठोर बनाया जाता था। उन पर पशु और लेखन-संकेत हैं।',
      ),
      d => {
        draw(d, sealStamp, [100, 100], 50, { at: 0 });
        label(d, [100, 176], cap('A seal', 'मुहर'), { size: 14, at: 0.8 });
        label(d, [236, 70], cap('Animal picture', 'पशु का चित्र'), { size: 13, at: 1.2 });
        label(d, [236, 100], cap('Signs of writing', 'लेखन-संकेत'), { size: 13, at: 1.6 });
        label(d, [236, 130], cap('Not yet read', 'अभी पढ़े नहीं गए'), { size: 13, role: 'accent', at: 2 });
      },
      ['ancient writing', 'artifact', 'trade'],
    ),
  ],
};

const crafts: Lesson = {
  id: 'social-ch6-crafts',
  section: 'daily-life',
  title: cap('Crafts and everyday things', 'शिल्प और दैनिक वस्तुएँ'),
  steps: [
    step(
      'bronze',
      cap(
        'Harappans were skilled with soft copper. Mixing tin into copper makes bronze, which is harder. They made tools and pots of bronze.',
        'हड़प्पावासी मुलायम तांबे की कलाकारी में कुशल थे। तांबे में टिन मिलाने से कांस्य बनता है, जो कठोर होता है। उन्होंने कांसे के उपकरण और बर्तन बनाए।',
      ),
      d => {
        box(d, [60, 100], 80, 44, cap('Copper', 'तांबा'), { size: 14, at: 0 });
        label(d, [112, 106], '+', { size: 22, at: 0.5 });
        box(d, [164, 100], 80, 44, cap('Tin', 'टिन'), { size: 14, at: 0.8 });
        label(d, [216, 106], '=', { size: 22, at: 1.3 });
        box(d, [262, 100], 80, 44, cap('Bronze', 'कांस्य'), { size: 14, at: 1.6, role: 'accent' });
        label(d, [262, 150], cap('Harder', 'अधिक कठोर'), { size: 13, role: 'accent', at: 2.2 });
      },
      ['bronze age', 'artifact'],
      ck(
        cap('Copper mixed with tin makes...', 'तांबे में टिन मिलाने से बनता है...'),
        [cap('Bronze', 'कांस्य'), cap('Iron', 'लोहा'), cap('Gold', 'सोना')],
        0,
        cap('Copper and tin make bronze, which is harder.', 'तांबा और टिन मिलकर कांस्य बनाते हैं, जो कठोर है।'),
      ),
    ),
    step(
      'things',
      cap(
        'Diggers found many everyday things at Dholavira: a bronze mirror, a clay pot, stone weights, a bronze chisel, a stone game board and a clay whistle.',
        'खुदाई में धौलावीरा से दैनिक वस्तुएँ मिलीं: कांस्य दर्पण, मिट्टी का पात्र, तौलने के पत्थर, कांस्य छैनी, पत्थर का खेल-बोर्ड और मिट्टी की सीटी।',
      ),
      d => {
        draw(d, mirror, [80, 70], 26, { at: 0 });
        label(d, [80, 118], cap('Bronze mirror', 'कांस्य दर्पण'), { size: 12, at: 0.4 });
        thing(d, 'pot', { at: [160, 72], size: 22, start: 0.6 });
        label(d, [160, 118], cap('Clay pot', 'मिट्टी का पात्र'), { size: 12, at: 1 });
        thing(d, 'whistle', { at: [240, 72], size: 22, start: 1.2 });
        label(d, [240, 118], cap('Clay whistle', 'मिट्टी की सीटी'), { size: 12, at: 1.6 });
        d.rect([60, 150], [120, 180], { stroke: 2.5, at: 2, dur: 0.4 });
        [0, 1, 2].forEach(i => d.line([60 + (i + 1) * 15, 150], [60 + (i + 1) * 15, 180], { stroke: 1.5, at: 2.2, dur: 0.2 }));
        label(d, [90, 200], cap('Game board', 'खेल-बोर्ड'), { size: 12, at: 2.4 });
        d.rect([170, 160], [190, 176], { stroke: 2.5, at: 2.6, dur: 0.3 });
        d.rect([200, 160], [226, 176], { stroke: 2.5, at: 2.7, dur: 0.3 });
        label(d, [198, 200], cap('Stone weights', 'तौलने के पत्थर'), { size: 12, at: 2.9 });
      },
      ['artifact', 'archaeologist', 'trade'],
    ),
  ],
};

const culture: Lesson = {
  id: 'social-ch6-culture',
  section: 'daily-life',
  title: cap('Art and ideas', 'कला और विचार'),
  steps: [
    step(
      'figures',
      cap(
        'Small statues tell us about their life. A bronze "dancer", only 10.8 cm tall, wears bangles up her arm. A clay figure sits in the namaste pose.',
        'छोटी मूर्तियाँ उनके जीवन के बारे में बताती हैं। कांसे की ‘नर्तकी’ केवल 10.8 सेमी ऊँची है और बाँह भर चूड़ियाँ पहने है। मिट्टी की एक मूर्ति नमस्ते की मुद्रा में बैठी है।',
      ),
      d => {
        front(d, { at: [100, 190], pose: 'handsOnHips', height: 110, start: 0 });
        label(d, [100, 210], cap('Dancer', 'नर्तकी'), { size: 13, at: 0.6 });
        front(d, { at: [220, 190], pose: 'namaste', height: 110, start: 0.8 });
        label(d, [220, 210], cap('Namaste figure', 'नमस्ते की मूर्ति'), { size: 13, at: 1.4 });
      },
      ['artifact', 'archaeologist', 'excavate'],
    ),
    step(
      'crow',
      cap(
        'A pot from Lothal shows the story of the thirsty crow. The crow finds a clever way to drink. People have remembered this story for over 4,000 years.',
        'लोथल के एक पात्र पर प्यासे कौए की कहानी बनी है। कौआ पानी पीने का चतुर तरीका निकालता है। लोग इस कहानी को 4,000 से अधिक वर्षों से याद रखते हैं।',
      ),
      d => {
        thing(d, 'pot', { at: [170, 130], size: 34, start: 0 });
        [0, 1, 2].forEach(i => d.circle([160 + i * 10, 150 - i * 2], 4, { stroke: 2, at: 0.8 + i * 0.3, dur: 0.2 }));
        animal(d, 'bird', { at: [90, 150], scale: 0.7, facing: 'right', start: 0.4 });
        label(d, [90, 190], cap('Thirsty crow', 'प्यासा कौआ'), { size: 13, at: 1.4 });
        label(d, [200, 190], cap('Pebbles raise the water', 'कंकड़ से पानी ऊपर'), { size: 12, role: 'accent', at: 1.8 });
      },
      ['gujarat', 'artifact'],
      ck(
        cap('Which story is shown on a Lothal pot?', 'लोथल के पात्र पर कौन-सी कहानी बनी है?'),
        [cap('The thirsty crow', 'प्यासा कौआ'), cap('The clever fox', 'चतुर लोमड़ी'), cap('The lion and the mouse', 'शेर और चूहा')],
        0,
        cap('The pot shows the thirsty crow finding a way to drink.', 'पात्र पर प्यासे कौए का पानी पीने का तरीका बना है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The end

const ending: Lesson = {
  id: 'social-ch6-decline',
  section: 'the-end',
  title: cap('An end or a new beginning?', 'अंत अथवा नई शुरुआत?'),
  steps: [
    step(
      'timeline',
      cap(
        `Rain began to fall less from ${FACTS.drySince} BCE. About ${FACTS.declineAbout} BCE the cities began to empty, one after another.`,
        `${FACTS.drySince} सा.सं.पू. से वर्षा कम होने लगी। लगभग ${FACTS.declineAbout} सा.सं.पू. में नगर एक-एक कर खाली होने लगे।`,
      ),
      d => {
        const ax = timeAxis(d, { min: -2800, max: -1700, x0: 36, x1: 286, y: 140 });
        yearTick(d, ax, -FACTS.harappanFrom, bce(FACTS.harappanFrom), { event: cap('Big cities', 'महानगर'), at: 0.2 });
        yearTick(d, ax, -FACTS.drySince, bce(FACTS.drySince), { up: true, event: cap('Less rain', 'कम वर्षा'), eventDy: 26, at: 1, role: 'accent' });
        yearTick(d, ax, -FACTS.declineAbout, bce(FACTS.declineAbout), { event: cap('Cities empty', 'नगर खाली'), at: 1.8, eventDy: 34 });
      },
      ['climate change', 'drought', 'civilization'],
    ),
    step(
      'reasons',
      cap(
        'Two reasons are agreed today. Less rain and dry weather made farming hard. And the middle of the Sarasvati dried up, so Kalibangan and Banawali were suddenly left.',
        'आज दो कारणों पर सहमति है। वर्षा की कमी और शुष्कता से खेती कठिन हुई। और सरस्वती का मध्य भाग सूख गया, इसलिए कालीबंगा और बनावली अचानक छोड़ दिए गए।',
      ),
      d => {
        thing(d, 'cloud', { at: [90, 70], size: 26, start: 0 });
        d.line([60, 50], [120, 92], { role: 'accent', stroke: 3, at: 0.6, dur: 0.3 });
        label(d, [90, 118], cap('Less rain', 'कम वर्षा'), { size: 13, at: 0.9 });
        river(d, [230, 50], [230, 110], { at: 1.4, dash: true });
        label(d, [230, 130], cap('Sarasvati dried', 'सरस्वती सूखी'), { size: 13, at: 2 });
        label(d, [160, 176], cap('Farming got harder', 'खेती कठिन हुई'), { size: 14, role: 'accent', at: 2.6 });
      },
      ['drought', 'climate change', 'saraswati'],
      ck(
        cap('Which is a reason agreed today for the decline?', 'पतन का आज मान्य कारण कौन-सा है?'),
        [cap('Less rain and a dry river', 'कम वर्षा और सूखी नदी'), cap('A big war', 'बड़ा युद्ध'), cap('An army attack', 'सेना का आक्रमण')],
        0,
        cap('No signs of war were found. Less rain and a dry river fit the facts.', 'युद्ध के कोई निशान नहीं मिले। कम वर्षा और सूखी नदी प्रमाणों से मेल खाती हैं।'),
      ),
    ),
    step(
      'peace',
      cap(
        'No signs of war or invasion are found. Harappans never kept an army or weapons of war. It seems to be a peaceful civilisation.',
        'युद्ध या आक्रमण के कोई निशान नहीं मिलते। हड़प्पावासियों ने कभी सेना या युद्ध के हथियार नहीं रखे। यह शांतिपूर्ण सभ्यता प्रतीत होती है।',
      ),
      d => {
        d.circle([160, 85], 40, { stroke: 4, role: 'accent', at: 0, dur: 0.6 });
        d.line([132, 57], [188, 113], { stroke: 4, role: 'accent', at: 0.6, dur: 0.4 });
        label(d, [160, 156], cap('War', 'युद्ध'), { size: 18, at: 1 });
        label(d, [160, 192], cap('No sign of war found', 'युद्ध का कोई निशान नहीं'), { size: 14, at: 1.5 });
      },
      ['civilization'],
    ),
    step(
      'villages',
      cap(
        'People went back to village life, where food and water are easier to find. The culture and skills of Harappa lived on in the next stage of Indian civilisation.',
        'लोग ग्रामीण जीवन में लौट गए, जहाँ भोजन और जल सहज मिलते हैं। हड़प्पा की संस्कृति और तकनीक भारतीय सभ्यता के अगले चरण में बची रही।',
      ),
      d => {
        town(d, [70, 120], 22, 0);
        label(d, [70, 160], cap('City', 'नगर'), { size: 13, at: 0.3 });
        arrow(d, [110, 110], [150, 110], { at: 0.6 });
        [0, 1, 2].forEach(i => thing(d, 'hut', { at: [190 + i * 40, 118 - (i % 2) * 10], size: 14, start: 1 + i * 0.3 }));
        label(d, [230, 160], cap('Many small villages', 'अनेक छोटे गाँव'), { size: 13, role: 'primary', at: 2 });
      },
      ['village', 'settlement', 'cultivators'],
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  subject: 'social',
  number: 6,
  topicId: 'class6.social.6',
  title: { en: 'The Beginnings of Indian Civilisation', hi: 'भारतीय सभ्यता का प्रारंभ' },
  sections: SECTIONS,
  lessons: [features, when, land, names, sites, planning, bath, water, food, trade, crafts, culture, ending],
};
