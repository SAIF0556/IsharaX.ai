/**
 * Class 6 Science, chapter 9: Methods of Separation in Everyday Life (दैनिक जीवन में पृथक्करण विधियाँ). Book: Class_6_Books/Science/fhcu109.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch9-`. Test: __tests__/lineart/science/chapter9.test.ts.
 *
 * The book has no numbered sections; its story (Malli and Valli's journey) gives the order: hand picking,
 * threshing, winnowing, sieving, salt from sea water (evaporation), sedimentation and decantation,
 * filtration, churning and magnetic separation. The names of the methods live in `METHODS`.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, ground, person, thing } from '@/lineart/gen/figures';
import { dust } from '@/lineart/gen/science/ch8-water';
import {
  arrow,
  arcArrow,
  beaker,
  boxLabel,
  burner,
  cap,
  conicalFlask,
  cross,
  drops,
  funnel,
  grains,
  label,
  nail,
  plate,
  sieve,
  soop,
  steam,
  tick,
  tripod,
} from '@/lineart/gen/science/ch7-9-lab';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The methods of separation the chapter names (book's own Hindi terms), in the order of the chapter. */
export const METHODS = [
  { id: 'hand-picking', name: cap('hand picking', 'हस्त चयन'), mixture: cap('dal and small stones', 'दाल और कंकड़') },
  { id: 'threshing', name: cap('threshing', 'थ्रेशिंग'), mixture: cap('grain and sheaves', 'अनाज और पूले') },
  { id: 'winnowing', name: cap('winnowing', 'ओसाई'), mixture: cap('grain and husk', 'अनाज और भूसा') },
  { id: 'sieving', name: cap('sieving', 'छानना'), mixture: cap('flour and bran', 'आटा और चोकर') },
  { id: 'evaporation', name: cap('evaporation', 'वाष्पीकरण'), mixture: cap('salt in water', 'जल में नमक') },
  { id: 'decantation', name: cap('decantation', 'निस्तारण'), mixture: cap('tea and tea leaves', 'चाय और पत्तियाँ') },
  { id: 'filtration', name: cap('filtration', 'निस्यंदन'), mixture: cap('muddy water', 'मटमैला जल') },
  { id: 'churning', name: cap('churning', 'मथना'), mixture: cap('butter in curd', 'दही में मक्खन') },
  { id: 'magnetic', name: cap('magnetic separation', 'चुंबकीय पृथक्करण'), mixture: cap('nails and sawdust', 'कीलें और बुरादा') },
] as const;

/** The two reasons the book gives for separating (activity 9.6). */
export const REASONS = [cap('to remove a useless part', 'अनुपयोगी अवयव हटाना'), cap('to get two useful parts', 'दो उपयोगी अवयव पाना')] as const;

/** Whether a particle of size `p` passes a sieve whose holes are `hole` wide. */
export const passes = (p: number, hole: number): boolean => p < hole;

/** Points from plain number pairs. */
const pts = (a: number[][]): Pt[] => a as unknown as Pt[];

function pick(question: Bi, options: Bi[], right: Bi, why: Bi): Check {
  const answer = options.findIndex(o => o.en === right.en);
  if (answer < 0) {
    throw new Error(`answer ${right.en} not in options`);
  }
  return { question, options, answer, why };
}

/** A small stone (a five-sided pebble) centred at c. */
function pebble(d: Draw, c: Pt, s = 5, o: Opts = {}): void {
  const [x, y] = c;
  d.poly([[x - s, y + s * 0.6], [x - s * 0.7, y - s * 0.6], [x + s * 0.3, y - s], [x + s, y - s * 0.1], [x + s * 0.6, y + s * 0.7]], { stroke: 2, fill: 'ink', fillOpacity: 0.35, ...o });
}

/** A grain (a small open oval) centred at c. */
function grain(d: Draw, c: Pt, o: Opts = {}): void {
  d.circle(c, 2.6, { stroke: 1.8, fill: 'primary', fillOpacity: 0.3, role: 'primary', ...o, dur: 0.15 });
}

/** A light husk flake (a short curved dash) at c. */
function husk(d: Draw, c: Pt, o: Opts = {}): void {
  d.path([[c[0] - 5, c[1]], [c[0], c[1] - 3], [c[0] + 5, c[1]]], { stroke: 1.8, role: 'grid', ...o, dur: 0.15 });
}

/** A heap (a low triangle) standing on y. */
function heap(d: Draw, x: number, y: number, w: number, h: number, o: Opts = {}): void {
  d.path([[x - w / 2, y], [x, y - h], [x + w / 2, y]], { stroke: 2.5, ...o });
}

const SECTIONS: Section[] = [
  { id: 'why', title: cap('Why we separate', 'हम पृथक्करण क्यों करते हैं'), ref: '9' },
  { id: 'grain', title: cap('Grain and husk', 'अनाज और भूसी'), ref: '9' },
  { id: 'sieve', title: cap('Sieving', 'छानना'), ref: '9' },
  { id: 'salt', title: cap('Salt from sea water', 'समुद्री जल से नमक'), ref: '9' },
  { id: 'liquid', title: cap('Solid from liquid', 'द्रव से ठोस पृथक करना'), ref: '9' },
  { id: 'more', title: cap('Butter and magnets', 'मक्खन और चुंबक'), ref: '9' },
  { id: 'wrap', title: cap('Choose the method', 'विधि चुनो'), ref: '9' },
];

// ---------------------------------------------------------------------------------------------------

const why: Lesson = {
  id: 'science-ch9-why',
  section: 'why',
  title: cap('Why separate things?', 'पदार्थों को पृथक क्यों करते हैं?'),
  steps: [
    step(
      'pebbles',
      cap('Nani ji picks small stones out of rice. A mixture has two or more substances mixed together, like rice and stones.', 'नानी जी चावल से छोटे कंकड़ निकालती हैं। मिश्रण में दो या अधिक पदार्थ मिले होते हैं, जैसे चावल और कंकड़।'),
      d => {
        thing(d, 'bowl', { at: [160, 130], size: 52, start: 0 });
        grains(d, { x: 124, y: 112, w: 72, h: 24 }, 14, { at: 0.6, role: 'primary' });
        pts([[134, 118], [170, 128], [152, 112]]).forEach((p, i) => pebble(d, p, 5, { at: 1 + i * 0.2 }));
        label(d, [160, 200], cap('rice + stones = mixture', 'चावल + कंकड़ = मिश्रण'), { at: 1.8, size: 16 });
      },
      ['rice', 'mixture', 'sand'],
    ),
    step(
      'reasons',
      cap('We separate for two reasons: to remove a useless part, or to get two useful parts.', 'हम दो कारणों से पृथक करते हैं: अनुपयोगी अवयव हटाने के लिए, या दो उपयोगी अवयव पाने के लिए।'),
      d => {
        boxLabel(d, [84, 70], 130, 40, cap('1. Remove the useless', '1. अनुपयोगी हटाना'), { at: 0, size: 13 });
        boxLabel(d, [236, 70], 130, 40, cap('2. Get two useful', '2. दो उपयोगी पाना'), { at: 0.5, size: 13 });
        grains(d, { x: 58, y: 118, w: 50, h: 22 }, 8, { at: 1, role: 'primary' });
        pebble(d, [128, 130], 5, { at: 1.2 });
        arrow(d, [112, 128], [140, 160], { at: 1.4, head: 6 });
        label(d, [84, 190], cap('stones out of dal', 'दाल से कंकड़'), { at: 1.6, size: 13 });
        thing(d, 'bowl', { at: [200, 134], size: 18, start: 1.2 });
        thing(d, 'bowl', { at: [270, 134], size: 18, start: 1.5 });
        label(d, [200, 170], cap('butter', 'मक्खन'), { at: 1.9, size: 13 });
        label(d, [270, 170], cap('buttermilk', 'छाछ'), { at: 2.1, size: 13 });
        label(d, [236, 200], cap('both are used', 'दोनों काम आते हैं'), { at: 2.3, size: 13 });
      },
      ['mixture', 'butter'],
      pick(
        cap('Why does Nani remove the stones from the grain?', 'नानी अनाज से कंकड़ क्यों निकालती हैं?'),
        [cap('So the grain can be cooked and eaten', 'ताकि अनाज पकाने योग्य हो'), cap('To make the grain heavier', 'ताकि अनाज भारी हो जाए'), cap('To dissolve the stones', 'ताकि कंकड़ घुल जाएँ')],
        cap('So the grain can be cooked and eaten', 'ताकि अनाज पकाने योग्य हो'),
        cap('Stones are useless in food, so we remove them.', 'भोजन में कंकड़ बेकार हैं, इसलिए उन्हें निकालते हैं।'),
      ),
    ),
  ],
};

const handPicking: Lesson = {
  id: 'science-ch9-hand-picking',
  section: 'grain',
  title: cap('Hand picking', 'हस्त चयन'),
  steps: [
    step(
      'pepper',
      cap('Malli takes whole black pepper out of the pulao and puts it at the edge of the plate. Picking by hand is called hand picking.', 'मल्ली पुलाव में से साबुत काली मिर्च निकालकर प्लेट के किनारे रखता है। हाथ से चुनना हस्त चयन कहलाता है।'),
      d => {
        plate(d, 130, 140, 150, { at: 0 });
        grains(d, { x: 80, y: 124, w: 100, h: 14 }, 18, { at: 0.5, role: 'primary' });
        pts([[96, 128], [150, 132]]).forEach((p, i) => d.circle(p, 4.5, { fill: 'ink', fillOpacity: 0.8, stroke: 1.5, at: 0.9 + i * 0.2, dur: 0.2 }));
        d.circle([196, 130], 4.5, { fill: 'ink', fillOpacity: 0.8, stroke: 1.5, at: 1.6, dur: 0.2 });
        arrow(d, [150, 118], [188, 118], { at: 1.4, head: 6, dash: true });
        label(d, [262, 134], cap('black pepper', 'काली मिर्च'), { at: 1.8, size: 13 });
        label(d, [150, 200], cap('hand picking', 'हस्त चयन'), { at: 2, size: 18, role: 'accent' });
      },
      ['hand picking', 'mixture'],
    ),
    step(
      'basis',
      cap('We pick by size, colour or shape. It is best when the part to remove is small in amount and easy to pick up.', 'हम आकार, रंग या आकृति के आधार पर चुनते हैं। यह तब ठीक है जब हटाने वाला भाग कम हो और आसानी से उठ सके।'),
      d => {
        const cols = [64, 160, 256];
        cols.forEach(x => d.line([x + 46, 50], [x + 46, 150], { stroke: 1.5, role: 'grid', dash: true, at: 0 }));
        // size
        grain(d, [50, 100], { at: 0.4 });
        grain(d, [66, 112], { at: 0.5 });
        grain(d, [78, 96], { at: 0.6 });
        d.circle([62, 76], 9, { fill: 'ink', fillOpacity: 0.4, stroke: 2, at: 0.8, dur: 0.2 });
        // colour
        grain(d, [146, 100], { at: 0.9 });
        grain(d, [162, 112], { at: 1 });
        grain(d, [174, 96], { at: 1.1 });
        d.circle([158, 76], 3, { fill: 'ink', fillOpacity: 1, stroke: 2, at: 1.3, dur: 0.2 });
        // shape
        grain(d, [242, 100], { at: 1.4 });
        grain(d, [258, 112], { at: 1.5 });
        grain(d, [270, 96], { at: 1.6 });
        pebble(d, [256, 76], 8, { at: 1.8 });
        label(d, [64, 175], cap('size', 'आकार'), { at: 0.8, size: 14 });
        label(d, [160, 175], cap('colour', 'रंग'), { at: 1.3, size: 14 });
        label(d, [256, 175], cap('shape', 'आकृति'), { at: 1.8, size: 14 });
        label(d, [160, 210], cap('few and easy to lift', 'कम मात्रा, आसानी से उठें'), { at: 2.4, size: 14 });
      },
      ['hand picking'],
      pick(
        cap('When is hand picking a good method?', 'हस्त चयन कब अच्छी विधि है?'),
        [cap('When only a little must be removed', 'जब हटाने वाला भाग कम हो'), cap('When the part dissolves in water', 'जब भाग जल में घुल जाए'), cap('When the part is a gas', 'जब भाग गैस हो')],
        cap('When only a little must be removed', 'जब हटाने वाला भाग कम हो'),
        cap('A little can be picked quickly; a large heap cannot.', 'थोड़ा भाग जल्दी चुना जा सकता है; बड़ा ढेर नहीं।'),
      ),
    ),
  ],
};

const threshing: Lesson = {
  id: 'science-ch9-threshing',
  section: 'grain',
  title: cap('Threshing', 'थ्रेशिंग'),
  steps: [
    step(
      'beat',
      cap('Farmers beat the sheaves of wheat on a big wooden log. The grains come off the stalks. This is threshing.', 'किसान गेहूँ के पूलों को लकड़ी के बड़े लट्ठे पर पीटते हैं। दाने डंठलों से अलग हो जाते हैं। यह थ्रेशिंग है।'),
      d => {
        ground(d);
        d.rect([170, 168], [270, 196], { stroke: 3, at: 0 });
        person(d, { at: [100, 196], pose: 'throw', look: 'boy', height: 110, start: 0.2 });
        [-6, -2, 2, 6].forEach((k, i) => d.line([150 + k, 100], [158 + k * 1.4, 150], { stroke: 2, at: 0.8 + i * 0.1, dur: 0.2 }));
        d.line([146, 130], [166, 130], { stroke: 2.5, at: 1.1, dur: 0.2 });
        arrow(d, [180, 110], [200, 150], { at: 1.4, head: 6 });
        pts([[210, 160], [224, 163], [238, 160], [252, 163]]).forEach((p, i) => grain(d, p, { at: 1.8 + i * 0.15 }));
        label(d, [236, 60], cap('threshing', 'थ्रेशिंग'), { at: 2.2, size: 18, role: 'accent' });
      },
      ['threshing', 'harvesting'],
    ),
    step(
      'mixed',
      cap('After threshing, the grains are still mixed in the heap of husk (bhusa). We need another method to separate them.', 'थ्रेशिंग के बाद दाने भूसे की ढेरी में मिले रहते हैं। उन्हें अलग करने के लिए दूसरी विधि चाहिए।'),
      d => {
        ground(d);
        heap(d, 160, 196, 150, 70, { at: 0 });
        grains(d, { x: 120, y: 150, w: 80, h: 36 }, 12, { at: 0.5, role: 'primary' });
        pts([[130, 175], [150, 160], [172, 178], [190, 168], [160, 186]]).forEach((p, i) => husk(d, p, { at: 0.8 + i * 0.1 }));
        label(d, [160, 100], cap('grain + husk = mixture', 'अनाज + भूसा = मिश्रण'), { at: 1.4, size: 16 });
        d.text([160, 60], '?', { size: 30, role: 'accent', at: 1.8 });
      },
      ['mixture', 'threshing'],
    ),
    step(
      'machine',
      cap('Today a machine called a thresher does threshing and winnowing together.', 'आजकल थ्रेशर नाम की मशीन थ्रेशिंग और ओसाई दोनों साथ-साथ करती है।'),
      d => {
        boxLabel(d, [160, 110], 90, 60, cap('thresher', 'थ्रेशर'), { at: 0, size: 15 });
        d.line([70, 70], [115, 90], { stroke: 3, at: 0.5 });
        arrow(d, [80, 95], [112, 105], { at: 0.6, head: 6 });
        label(d, [60, 140], cap('sheaves in', 'पूले अंदर'), { at: 0.8, size: 13 });
        arrow(d, [206, 100], [250, 76], { at: 1.2, head: 6 });
        arrow(d, [206, 124], [250, 150], { at: 1.4, head: 6 });
        label(d, [262, 60], cap('husk', 'भूसा'), { at: 1.6, size: 14 });
        label(d, [262, 170], cap('grain', 'अनाज'), { at: 1.8, size: 14 });
      },
      ['threshing', 'winnowing'],
    ),
  ],
};

const winnowing: Lesson = {
  id: 'science-ch9-winnowing',
  section: 'grain',
  title: cap('Winnowing', 'ओसाई'),
  steps: [
    step(
      'blow',
      cap('Rub roasted groundnuts between your palms, then blow gently. The light peels fly away; the heavy kernels stay.', 'भुनी मूँगफली को हथेलियों के बीच रगड़ो, फिर फूँक मारो। हल्के छिलके उड़ जाते हैं; भारी दाने रह जाते हैं।'),
      d => {
        d.path([[50, 150], [60, 168], [120, 168], [130, 150]], { stroke: 3, at: 0 });
        pts([[70, 158], [88, 160], [104, 158]]).forEach((p, i) => d.circle(p, 5, { fill: 'ink', fillOpacity: 0.4, stroke: 2, at: 0.4 + i * 0.15, dur: 0.2 }));
        arrow(d, [20, 110], [60, 110], { at: 1, head: 6 });
        label(d, [38, 90], cap('blow', 'फूँक'), { at: 1.1, size: 13 });
        pts([[170, 110], [210, 90], [250, 118], [230, 150], [276, 100]]).forEach((p, i) => husk(d, p, { at: 1.4 + i * 0.15 }));
        label(d, [96, 196], cap('heavy: kernels', 'भारी: दाने'), { at: 2, size: 14 });
        label(d, [230, 196], cap('light: peels', 'हल्के: छिलके'), { at: 2.2, size: 14 });
      },
      ['winnowing', 'wind'],
    ),
    step(
      'soop',
      cap('A farmer stands on a platform and shakes the soop in the direction of the wind. Light husk blows far; heavy grain falls close.', 'किसान ऊँचे चबूतरे पर खड़ा होकर सूप को वायु की दिशा में हिलाता है। हल्का भूसा दूर उड़ता है; भारी अनाज पास गिरता है।'),
      d => {
        ground(d);
        d.rect([40, 150], [100, 196], { stroke: 3, at: 0 });
        person(d, { at: [70, 150], pose: 'hold', look: 'boy', height: 80, start: 0.2 });
        soop(d, [128, 96], 40, { at: 0.8 });
        arrow(d, [22, 56], [90, 56], { at: 1.2, head: 7, dash: true });
        label(d, [160, 46], cap('direction of wind', 'वायु की दिशा'), { at: 1.3, size: 13 });
        heap(d, 150, 196, 40, 18, { at: 1.8 });
        heap(d, 240, 196, 50, 14, { at: 2 });
        grains(d, { x: 138, y: 184, w: 24, h: 10 }, 5, { at: 2, role: 'primary' });
        pts([[236, 186], [250, 188]]).forEach((p, i) => husk(d, p, { at: 2.2 + i * 0.1 }));
        arrow(d, [136, 110], [150, 170], { at: 1.8, head: 5 });
        arrow(d, [150, 100], [236, 170], { at: 2, head: 5, dash: true });
        label(d, [150, 218], cap('grain', 'अनाज'), { at: 2.4, size: 13 });
        label(d, [244, 218], cap('husk', 'भूसा'), { at: 2.5, size: 13 });
      },
      ['winnowing', 'wind', 'grain'],
      pick(
        cap('In winnowing, which part is carried farther by the wind?', 'ओसाई में पवन किस भाग को दूर ले जाती है?'),
        [cap('The light husk', 'हल्के भूसे को'), cap('The heavy grain', 'भारी अनाज को'), cap('Both the same', 'दोनों को एक-सा')],
        cap('The light husk', 'हल्के भूसे को'),
        cap('Wind separates the light part from the heavy part.', 'पवन हल्के भाग को भारी भाग से अलग कर देती है।'),
      ),
    ),
  ],
};

const sieving: Lesson = {
  id: 'science-ch9-sieving',
  section: 'sieve',
  title: cap('Sieving', 'छानना (चालन)'),
  steps: [
    step(
      'flour',
      cap('Before making puri, Mami ji sieves the flour. Fine flour passes through the holes of the sieve. Bran stays on top.', 'पूरी बनाने से पहले मामी जी आटा छानती हैं। बारीक आटा चालनी के छिद्रों से निकल जाता है। चोकर ऊपर रह जाता है।'),
      d => {
        sieve(d, 160, 110, 120, { at: 0 });
        pts([[130, 104], [148, 102], [166, 104], [184, 102]]).forEach((p, i) => pebble(d, p, 4, { at: 0.5 + i * 0.1 }));
        pts([[130, 140], [150, 150], [160, 138], [172, 152], [190, 142]]).forEach((p, i) => grain(d, p, { at: 1 + i * 0.12 }));
        plate(d, 160, 190, 150, { at: 0.2 });
        label(d, [262, 100], cap('bran stays', 'चोकर रुका'), { at: 1.8, size: 13 });
        label(d, [262, 146], cap('flour falls', 'आटा नीचे'), { at: 2, size: 13 });
        label(d, [60, 60], cap('sieve (chalni)', 'चालनी'), { at: 0.4, size: 14 });
      },
      ['sieving', 'flour'],
    ),
    step(
      'holes',
      cap('The size of the holes matters. If the holes are bigger than the pieces, everything falls through and nothing is separated.', 'छिद्रों का आकार मायने रखता है। यदि छिद्र पदार्थ के कणों से बड़े हों, तो सब नीचे गिर जाएगा और पृथक्करण नहीं होगा।'),
      d => {
        d.line([160, 40], [160, 190], { stroke: 1.5, role: 'grid', dash: true, at: 0 });
        // small holes: stone stays
        sieve(d, 84, 110, 100, { at: 0.2 });
        pebble(d, [84, 100], 8, { at: 0.6 });
        grain(d, [70, 140], { at: 1 });
        grain(d, [96, 146], { at: 1.1 });
        tick(d, [84, 36], 9, { at: 1.4 });
        label(d, [84, 190], cap('small holes', 'छोटे छिद्र'), { at: 1.5, size: 13 });
        // big holes: stone falls
        d.path([[186, 96], [186, 110], [200, 110]], { stroke: 3, at: 0.2 });
        d.path([[234, 110], [274, 110], [274, 96]], { stroke: 3, at: 0.2 });
        pebble(d, [220, 100], 8, { at: 1.2, move: { at: 1.6, dur: 0.8, translate: [0, 52] } });
        cross(d, [230, 36], 9, { at: 1.4 });
        label(d, [230, 190], cap('big holes', 'बड़े छिद्र'), { at: 1.6, size: 13 });
        label(d, [230, 210], cap('nothing stays', 'कुछ नहीं रुकता'), { at: 1.7, size: 12 });
      },
      ['sieving'],
      pick(
        cap('What decides which pieces pass through a sieve?', 'किससे तय होता है कि कौन-से कण चालनी से निकलेंगे?'),
        [cap('The size of the pieces and holes', 'कणों और छिद्रों का आकार'), cap('The colour of the sieve', 'चालनी का रंग'), cap('The weight of the sieve', 'चालनी का भार')],
        cap('The size of the pieces and holes', 'कणों और छिद्रों का आकार'),
        cap('Small pieces pass through; pieces bigger than the holes stay.', 'छोटे कण निकल जाते हैं; छिद्र से बड़े कण रुक जाते हैं।'),
      ),
    ),
    step(
      'sand',
      cap('At building sites, sieves separate pebbles and stones from sand. Sieving is used when the pieces in a solid mixture differ in size.', 'निर्माण स्थलों पर चालनी रेत से कंकड़ और पत्थर अलग करती है। ठोस मिश्रण के कणों का आकार भिन्न हो तो छानना काम आता है।'),
      d => {
        ground(d);
        d.line([90, 100], [150, 150], { stroke: 3, at: 0 });
        d.line([110, 88], [170, 138], { stroke: 3, at: 0 });
        pts([[112, 92], [124, 100]]).forEach((p, i) => pebble(d, p, 6, { at: 0.6 + i * 0.2 }));
        pts([[150, 160], [156, 172], [146, 180]]).forEach((p, i) => grain(d, p, { at: 1 + i * 0.1 }));
        heap(d, 170, 196, 80, 36, { at: 1.4 });
        heap(d, 70, 196, 30, 14, { at: 1.6 });
        pebble(d, [70, 186], 5, { at: 1.7 });
        label(d, [172, 218], cap('sand', 'रेत'), { at: 2, size: 14 });
        label(d, [70, 218], cap('stones', 'कंकड़'), { at: 2.1, size: 14 });
      },
      ['sieving', 'sand'],
    ),
  ],
};

const seaSalt: Lesson = {
  id: 'science-ch9-sea-salt',
  section: 'salt',
  title: cap('Salt from sea water', 'समुद्री जल से नमक'),
  steps: [
    step(
      'pans',
      cap('Sea water is kept in shallow pits in sun and wind. In a few days the water evaporates completely and solid salt is left.', 'समुद्र का जल उथले गड्ढों में धूप और वायु के संपर्क में रखा जाता है। कुछ दिनों में जल वाष्पित हो जाता है और ठोस नमक बचता है।'),
      d => {
        thing(d, 'sun', { at: [270, 50], size: 16, start: 0 });
        d.path([[50, 130], [70, 170], [250, 170], [270, 130]], { stroke: 3, at: 0 });
        d.rect([60, 130], [260, 168], { fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 0.4, hideAt: 3 });
        d.line([56, 130], [264, 130], { role: 'primary', stroke: 2.5, at: 0.4, hideAt: 2 });
        d.line([62, 150], [258, 150], { role: 'primary', stroke: 2.5, at: 2, hideAt: 3 });
        steam(d, [140, 120], { at: 1, n: 3, h: 40 });
        grains(d, { x: 80, y: 158, w: 160, h: 8 }, 22, { at: 3, role: 'ink' });
        label(d, [160, 196], cap('water gone, salt left', 'जल उड़ गया, नमक बचा'), { at: 3.2, size: 15 });
        label(d, [64, 70], cap('sun and wind', 'धूप और वायु'), { at: 0.6, size: 13 });
      },
      ['salt', 'evaporation', 'sun', 'wind'],
      pick(
        cap('How do we get salt from sea water?', 'समुद्री जल से नमक कैसे मिलता है?'),
        [cap('Let the water evaporate in sun and wind', 'धूप और वायु में जल को वाष्पित होने दें'), cap('Pick the salt by hand', 'नमक को हाथ से चुनें'), cap('Beat the water on a log', 'जल को लट्ठे पर पीटें')],
        cap('Let the water evaporate in sun and wind', 'धूप और वायु में जल को वाष्पित होने दें'),
        cap('Water turns to vapour and goes; the solid salt stays behind.', 'जल वाष्प बनकर उड़ जाता है; ठोस नमक रह जाता है।'),
      ),
    ),
    step(
      'clean',
      cap('This salt is a mixture of salts. It is purified to get common salt for our food.', 'यह लवणों का मिश्रण होता है। इसका शोधन करके हमारे भोजन का साधारण नमक प्राप्त किया जाता है।'),
      d => {
        boxLabel(d, [70, 100], 100, 44, cap('mixed salts', 'लवणों का मिश्रण'), { at: 0, size: 12 });
        boxLabel(d, [250, 100], 100, 44, cap('common salt', 'साधारण नमक'), { at: 0.8, size: 13 });
        arrow(d, [124, 100], [196, 100], { at: 0.5, head: 8 });
        label(d, [160, 84], cap('purify', 'शोधन'), { at: 0.6, size: 13 });
        thing(d, 'bowl', { at: [250, 170], size: 20, start: 1.4 });
        grains(d, { x: 236, y: 156, w: 28, h: 6 }, 8, { at: 1.8, role: 'ink' });
      },
      ['salt'],
    ),
  ],
};

const saltActivity: Lesson = {
  id: 'science-ch9-salt-activity',
  section: 'salt',
  title: cap('Getting salt back from a solution', 'विलयन से नमक वापस पाना'),
  steps: [
    step(
      'paper',
      cap('Stir salt into water until it dissolves. Put drops on dark paper. After drying, white marks appear. You can feel the salt.', 'जल में नमक घोलो। गहरे कागज पर बूँदें डालो। सूखने पर सफेद निशान दिखते हैं। छूकर नमक महसूस होता है।'),
      d => {
        d.rect([34, 70], [140, 150], { fill: 'ink', fillOpacity: 0.75, stroke: 2.5, at: 0 });
        d.rect([180, 70], [286, 150], { fill: 'ink', fillOpacity: 0.75, stroke: 2.5, at: 0 });
        pts([[60, 96], [90, 120], [114, 94]]).forEach((p, i) => d.circle(p, 7, { role: 'primary', fill: 'primary', fillOpacity: 0.5, stroke: 2, at: 0.6 + i * 0.2, dur: 0.2 }));
        pts([[206, 96], [236, 120], [260, 94]]).forEach((p, i) => {
          d.path([[p[0] - 6, p[1]], [p[0] + 6, p[1]]], { stroke: 2, role: 'glow', at: 1.8 + i * 0.2, dur: 0.15 });
          d.path([[p[0], p[1] - 6], [p[0], p[1] + 6]], { stroke: 2, role: 'glow', at: 1.8 + i * 0.2, dur: 0.15 });
          d.path([[p[0] - 4, p[1] - 4], [p[0] + 4, p[1] + 4]], { stroke: 2, role: 'glow', at: 1.8 + i * 0.2, dur: 0.15 });
        });
        arrow(d, [148, 110], [172, 110], { at: 1.4, head: 6 });
        label(d, [87, 176], cap('before drying', 'सूखने से पहले'), { at: 1, size: 13 });
        label(d, [233, 176], cap('after drying: salt', 'सूखने के बाद: नमक'), { at: 2.4, size: 13 });
      },
      ['salt', 'solution', 'dissolve'],
    ),
    step(
      'heat',
      cap('Teacher heats the salt solution in a dish. The water boils away. After cooling, white salt is left in the dish. Be careful with heat.', 'शिक्षक डिश में नमक का विलयन गरम करते हैं। जल उबलकर उड़ जाता है। ठंडा होने पर डिश में सफेद नमक बचता है। गरमी से सावधान रहो।'),
      d => {
        burner(d, 120, 200, { at: 0 });
        tripod(d, 120, 156, 200, 90, { at: 0.2 });
        d.path([[84, 140], [94, 154], [146, 154], [156, 140]], { stroke: 3, at: 0.4 });
        d.line([88, 146], [152, 146], { role: 'primary', stroke: 2.5, at: 0.6, hideAt: 2.4 });
        steam(d, [120, 120], { at: 1, n: 3, h: 40 });
        grains(d, { x: 100, y: 146, w: 40, h: 4 }, 10, { at: 2.6, role: 'ink' });
        label(d, [236, 100], cap('water goes as vapour', 'जल वाष्प बनकर उड़ा'), { at: 1.4, size: 13 });
        label(d, [236, 150], cap('salt is left', 'नमक बचा'), { at: 2.8, size: 14 });
        arrow(d, [190, 150], [152, 148], { at: 2.8, head: 6 });
        label(d, [236, 200], cap('careful: hot!', 'सावधान: गरम!'), { at: 3, size: 14, role: 'accent' });
      },
      ['evaporation', 'salt', 'heater'],
      pick(
        cap('What is left in the dish when the water has boiled away?', 'जल उबलकर उड़ जाने पर डिश में क्या बचता है?'),
        [cap('The salt', 'नमक'), cap('Nothing', 'कुछ नहीं'), cap('Sand', 'रेत')],
        cap('The salt', 'नमक'),
        cap('Only the water evaporates; the dissolved salt stays.', 'केवल जल वाष्पित होता है; घुला नमक रह जाता है।'),
      ),
    ),
    step(
      'both',
      cap('Can we get both salt and water? Yes. If the vapour is cooled, it turns back into water drops: this is condensation.', 'क्या नमक और जल दोनों मिल सकते हैं? हाँ। यदि वाष्प को ठंडा करें, तो वह फिर जल की बूँदें बन जाती है: यह संघनन है।'),
      d => {
        burner(d, 100, 210, { at: 0 });
        d.path([[68, 176], [78, 192], [122, 192], [132, 176]], { stroke: 3, at: 0.2 });
        steam(d, [100, 162], { at: 0.8, n: 2, gap: 16, h: 40 });
        d.line([60, 104], [180, 104], { stroke: 3.5, at: 1.4 });
        label(d, [236, 100], cap('cold lid', 'ठंडा ढक्कन'), { at: 1.5, size: 13 });
        drops(d, [[90, 114], [120, 114], [150, 114]], { at: 1.8 });
        arrow(d, [150, 124], [160, 146], { at: 2.4, head: 5 });
        label(d, [236, 150], cap('water drops: condensation', 'जल की बूँदें: संघनन'), { at: 2.4, size: 12 });
        label(d, [236, 190], cap('salt stays in dish', 'नमक डिश में'), { at: 2.8, size: 12 });
      },
      ['condensation', 'evaporation'],
    ),
  ],
};

/** A pot tilted clockwise by `deg` about its foot, its lip (the right top corner) pouring; returns the lip. */
function tiltedPot(d: Draw, foot: Pt, deg: number, at: number): Pt {
  const a = (deg * Math.PI) / 180;
  const R = ([x, y]: Pt): Pt => [foot[0] + x * Math.cos(a) - y * Math.sin(a), foot[1] + x * Math.sin(a) + y * Math.cos(a)];
  d.path([R([-22, -50]), R([-22, 0]), R([22, 0]), R([22, -50])], { stroke: 3, at, dur: 0.4 });
  return R([22, -50]);
}

const settle: Lesson = {
  id: 'science-ch9-settle',
  section: 'liquid',
  title: cap('Sedimentation and decantation', 'अवसादन और निस्तारण'),
  steps: [
    step(
      'sediment',
      cap('Leave the pot of tea still for a while. The heavy tea leaves, which do not dissolve, collect at the bottom. This is sedimentation.', 'चाय के बर्तन को कुछ देर स्थिर छोड़ो। भारी, न घुलने वाली चाय की पत्तियाँ तली में जमा हो जाती हैं। यह अवसादन है।'),
      d => {
        beaker(d, { x: 110, y: 180, w: 80, h: 100, level: 0.8, at: 0 });
        grains(d, { x: 80, y: 90, w: 60, h: 70 }, 8, { at: 0.6, role: 'ink' });
        arrow(d, [110, 100], [110, 160], { at: 1, head: 6, dash: true });
        beaker(d, { x: 230, y: 180, w: 80, h: 100, level: 0.8, at: 1.4 });
        grains(d, { x: 200, y: 168, w: 60, h: 8 }, 9, { at: 2, role: 'ink' });
        label(d, [110, 204], cap('stirred', 'हिलाया हुआ'), { at: 1, size: 12 });
        label(d, [230, 204], cap('settled', 'जमा हुआ'), { at: 2.2, size: 12 });
        label(d, [230, 62], cap('leaves at bottom', 'पत्तियाँ तली में'), { at: 2.4, size: 12 });
      },
      ['sedimentation and decantation', 'tea'],
    ),
    step(
      'pour',
      cap('Now tilt the pot and slowly pour the tea into a cup. The leaves stay behind. Pouring off the liquid like this is decantation.', 'अब बर्तन को तिरछा करके चाय धीरे-धीरे कप में उड़ेलो। पत्तियाँ पीछे रह जाती हैं। इस प्रकार द्रव निकालना निस्तारण है।'),
      d => {
        const lip = tiltedPot(d, [80, 140], 60, 0);
        grains(d, { x: 80, y: 122, w: 14, h: 10 }, 5, { at: 0.4, role: 'ink' });
        d.path([lip, [lip[0] + 26, lip[1] + 14], [200, 172]], { role: 'primary', stroke: 3, at: 1, dur: 0.5 });
        d.path([[186, 160], [192, 196], [228, 196], [234, 160]], { stroke: 3, at: 0.8 });
        d.rect([192, 180], [228, 195], { fill: 'primary', fillOpacity: 0.25, noStroke: true, at: 1.6 });
        label(d, [210, 216], cap('cup', 'कप'), { at: 1.8, size: 13 });
        label(d, [100, 196], cap('leaves stay', 'पत्तियाँ रुकीं'), { at: 1.6, size: 13 });
        label(d, [236, 90], cap('decantation', 'निस्तारण'), { at: 2, size: 18, role: 'accent' });
      },
      ['sedimentation and decantation', 'tea'],
      pick(
        cap('What is decantation?', 'निस्तारण क्या है?'),
        [cap('Tilting and pouring off the liquid', 'बर्तन तिरछा कर द्रव निकालना'), cap('Blowing away the light part', 'हल्के भाग को उड़ाना'), cap('Heating until water goes', 'जल उड़ने तक गरम करना')],
        cap('Tilting and pouring off the liquid', 'बर्तन तिरछा कर द्रव निकालना'),
        cap('The heavy settled part stays in the vessel.', 'तली में जमा भारी भाग बर्तन में रह जाता है।'),
      ),
    ),
    step(
      'limit',
      cap('But a few leaves may still reach your mouth. Decantation does not separate the leaves completely. Oil and water can also be separated this way.', 'फिर भी कुछ पत्तियाँ मुँह में आ सकती हैं। निस्तारण से पत्तियाँ पूरी तरह अलग नहीं होतीं। तेल और जल भी इसी विधि से अलग होते हैं।'),
      d => {
        beaker(d, { x: 100, y: 190, w: 80, h: 100, level: 0.6, at: 0 });
        d.line([60, 144], [140, 144], { stroke: 2, dash: true, at: 0.4 });
        label(d, [100, 128], cap('oil (on top)', 'तेल (ऊपर)'), { at: 0.6, size: 13 });
        label(d, [100, 176], cap('water (below)', 'जल (नीचे)'), { at: 0.8, size: 13 });
        arrow(d, [160, 150], [214, 150], { at: 1.2, head: 8 });
        label(d, [236, 120], cap('pour off the top', 'ऊपर वाला उड़ेलो'), { at: 1.4, size: 12 });
        label(d, [236, 188], cap('not all leaves leave', 'पूरी तरह नहीं'), { at: 1.8, size: 12 });
      },
      ['oil', 'sedimentation and decantation'],
    ),
  ],
};

const filtration: Lesson = {
  id: 'science-ch9-filtration',
  section: 'liquid',
  title: cap('Filtration', 'निस्यंदन'),
  steps: [
    step(
      'strainer',
      cap('Dada ji pours tea through a tea strainer. All the tea leaves stay in the strainer. Separating by a filter like this is filtration.', 'दादा जी चाय को चाय की चालनी से छानते हैं। सारी पत्तियाँ चालनी में रह जाती हैं। इस प्रकार छानकर अलग करना निस्यंदन है।'),
      d => {
        d.path([[110, 150], [116, 196], [204, 196], [210, 150]], { stroke: 3, at: 0 });
        sieve(d, 160, 130, 76, { at: 0.3 });
        grains(d, { x: 130, y: 118, w: 60, h: 8 }, 7, { at: 0.8, role: 'ink' });
        drops(d, [[150, 146], [162, 152], [172, 146]], { at: 1.2 });
        d.rect([118, 176], [202, 195], { fill: 'primary', fillOpacity: 0.25, noStroke: true, at: 1.8 });
        label(d, [60, 100], cap('leaves stay', 'पत्तियाँ रुकीं'), { at: 1.6, size: 13 });
        label(d, [262, 100], cap('tea passes', 'चाय निकली'), { at: 1.8, size: 13 });
        label(d, [160, 218], cap('filtration', 'निस्यंदन'), { at: 2.2, size: 16, role: 'accent' });
      },
      ['filtration', 'filter', 'tea'],
    ),
    step(
      'cloth',
      cap('Muddy water can be filtered through a piece of cloth. The cloth has tiny holes between its threads. Mud stays; water passes.', 'मटमैले जल को कपड़े से छान सकते हैं। कपड़े के धागों के बीच छोटे छिद्र होते हैं। मिट्टी रुकती है; जल निकलता है।'),
      d => {
        d.line([90, 120], [230, 120], { stroke: 2.5, dash: true, at: 0 });
        label(d, [262, 124], cap('cloth', 'कपड़ा'), { at: 0.2, size: 13 });
        grains(d, { x: 110, y: 90, w: 100, h: 24 }, 12, { at: 0.6, role: 'ink' });
        label(d, [64, 100], cap('mud', 'मिट्टी'), { at: 0.8, size: 13 });
        pts([[130, 140], [160, 150], [190, 140]]).forEach((p, i) => d.circle(p, 4, { role: 'primary', fill: 'primary', fillOpacity: 0.5, stroke: 1.5, at: 1.2 + i * 0.2, dur: 0.2 }));
        label(d, [160, 190], cap('clearer water', 'अपेक्षाकृत स्वच्छ जल'), { at: 1.8, size: 14 });
      },
      ['filtration', 'filter'],
    ),
    step(
      'cone',
      cap('Filter paper has even smaller holes. Fold it in half, in half again, then open it into a cone.', 'फिल्टर-पत्र में और भी छोटे छिद्र होते हैं। उसे आधा मोड़ो, फिर आधा मोड़ो, फिर खोलकर शंकु (कोन) बनाओ।'),
      d => {
        d.circle([52, 110], 26, { stroke: 2.5, at: 0 });
        label(d, [52, 160], cap('paper', 'पत्र'), { at: 0.2, size: 12 });
        arrow(d, [84, 110], [102, 110], { at: 0.6, head: 5 });
        d.poly([...arc([126, 110], 24, 180, 360, 12)], { stroke: 2.5, at: 0.8 });
        label(d, [126, 160], cap('fold 1', 'तह 1'), { at: 1, size: 12 });
        arrow(d, [150, 110], [166, 110], { at: 1.2, head: 5 });
        d.poly([[176, 110], [176, 86], ...arc([176, 110], 24, 270, 360, 8)], { stroke: 2.5, at: 1.4 });
        label(d, [188, 160], cap('fold 2', 'तह 2'), { at: 1.6, size: 12 });
        arrow(d, [210, 110], [228, 110], { at: 1.8, head: 5 });
        d.poly([[236, 84], [286, 84], [261, 130]], { stroke: 2.5, fill: 'tint', fillOpacity: 0.5, at: 2 });
        label(d, [261, 160], cap('cone', 'शंकु (कोन)'), { at: 2.2, size: 12 });
      },
      ['filter', 'blotting papter filter paper'],
    ),
    step(
      'setup',
      cap('Put the cone in a funnel on a flask and pour in muddy water. Mud stays on the paper as residue. Clear water, the filtrate, collects in the flask.', 'कोन को कीप में रखो, कीप को फ्लास्क पर रखो और मटमैला जल डालो। मिट्टी अवशेष बनकर पत्र पर रहती है। स्वच्छ निस्यंद फ्लास्क में आता है।'),
      d => {
        conicalFlask(d, 160, 206, 70, 64, { at: 0 });
        const top = funnel(d, 160, 136, 60, { at: 0.3 });
        d.poly([[138, top + 2], [182, top + 2], [160, 130]], { stroke: 2, role: 'grid', fill: 'tint', fillOpacity: 0.5, at: 0.6 });
        grains(d, { x: 146, y: 108, w: 28, h: 10 }, 6, { at: 1, role: 'ink' });
        drops(d, [[160, 150], [160, 164]], { at: 1.4, every: 0.3 });
        d.rect([136, 192], [184, 205], { fill: 'primary', fillOpacity: 0.25, noStroke: true, at: 1.8 });
        label(d, [60, 70], cap('muddy water', 'मटमैला जल'), { at: 0.8, size: 13 });
        arrow(d, [90, 76], [136, 96], { at: 0.9, head: 5 });
        label(d, [60, 130], cap('funnel', 'कीप'), { at: 0.5, size: 13 });
        arrow(d, [84, 126], [130, 116], { at: 0.6, head: 5 });
        label(d, [262, 96], cap('residue: mud', 'अवशेष: मिट्टी'), { at: 1.2, size: 13 });
        arrow(d, [212, 100], [180, 110], { at: 1.3, head: 5 });
        label(d, [262, 190], cap('filtrate: clear water', 'निस्यंद: स्वच्छ जल'), { at: 2, size: 12 });
      },
      ['filtration', 'filter', 'water'],
      pick(
        cap('What does the choice of a filter depend on?', 'निस्यंदक का चुनाव किस पर निर्भर करता है?'),
        [cap('The size of the particles to separate', 'पृथक किए जाने वाले कणों का आकार'), cap('The colour of the liquid', 'द्रव का रंग'), cap('The time of day', 'दिन का समय')],
        cap('The size of the particles to separate', 'पृथक किए जाने वाले कणों का आकार'),
        cap('Cloth, cotton, charcoal and sand all work as filters for different particle sizes.', 'कपड़ा, कपास, चारकोल, रेत भिन्न कण-आकारों के लिए निस्यंदक हैं।'),
      ),
    ),
  ],
};

const net: Lesson = {
  id: 'science-ch9-net',
  section: 'liquid',
  title: cap('A fishing net and clean water', 'मछली का जाल और स्वच्छ जल'),
  steps: [
    step(
      'net',
      cap('A fishing net lets water flow out and keeps fish. It works like filtration. Malli is shocked to see plastic bags and bottles in the net too.', 'मछली पकड़ने का जाल जल को निकलने देता है और मछलियों को रोकता है। यह निस्यंदन जैसा है। जाल में प्लास्टिक की थैलियाँ और बोतलें देखकर मल्ली स्तब्ध है।'),
      d => {
        for (let k = 0; k <= 4; k++) {
          d.line([90 + k * 35, 60], [90 + k * 35, 160], { stroke: 1.5, role: 'grid', at: 0.2 + k * 0.1 });
          d.line([90, 60 + k * 25], [230, 60 + k * 25], { stroke: 1.5, role: 'grid', at: 0.2 + k * 0.1 });
        }
        thing(d, 'bottle', { at: [125, 140], size: 10, start: 1 });
        thing(d, 'bag', { at: [195, 136], size: 10, start: 1.2 });
        label(d, [160, 112], cap('fish', 'मछली'), { at: 1.4, size: 13 });
        drops(d, [[110, 180], [160, 186], [210, 180]], { at: 1.8 });
        label(d, [268, 90], cap('water flows out', 'जल बहता है'), { at: 2, size: 12 });
        label(d, [160, 214], cap('plastic harms rivers', 'प्लास्टिक से नदियाँ प्रदूषित'), { at: 2.4, size: 13 });
      },
      ['water', 'filtration'],
    ),
  ],
};

const churning: Lesson = {
  id: 'science-ch9-churning',
  section: 'more',
  title: cap('Churning', 'मथना'),
  steps: [
    step(
      'churn',
      cap('Curd is churned with a big churner (mathni) to get butter. This is churning.', 'दही को बड़ी मथनी से मथकर मक्खन निकाला जाता है। इसे मथना कहते हैं।'),
      d => {
        d.path([[110, 90], [118, 190], [202, 190], [210, 90]], { stroke: 3, at: 0 });
        d.rect([114, 120], [206, 189], { fill: 'tint', fillOpacity: 0.6, noStroke: true, at: 0.3 });
        d.line([160, 50], [160, 170], { stroke: 4, at: 0.6 });
        d.line([140, 170], [180, 170], { stroke: 3, at: 0.8 });
        arcArrow(d, [160, 96], 36, 200, 340, { at: 1.2 });
        label(d, [262, 150], cap('curd', 'दही'), { at: 0.5, size: 14 });
        label(d, [60, 70], cap('churning', 'मथना'), { at: 1.4, size: 18, role: 'accent' });
      },
      ['churning', 'curd'],
    ),
    step(
      'float',
      cap('Butter is light, so it floats on top. The buttermilk (chhachh) stays below.', 'मक्खन हल्का होता है, इसलिए ऊपर तैरता है। छाछ नीचे रह जाती है।'),
      d => {
        d.path([[110, 90], [118, 190], [202, 190], [210, 90]], { stroke: 3, at: 0 });
        d.rect([114, 130], [206, 189], { fill: 'primary', fillOpacity: 0.2, noStroke: true, at: 0.3 });
        d.line([114, 130], [206, 130], { stroke: 2, at: 0.3 });
        pts([[140, 124], [160, 120], [180, 124]]).forEach((p, i) => d.circle(p, 10, { fill: 'accent', fillOpacity: 0.35, role: 'accent', stroke: 2.5, at: 0.8 + i * 0.2, dur: 0.3 }));
        label(d, [60, 118], cap('butter (top)', 'मक्खन (ऊपर)'), { at: 1.4, size: 13 });
        label(d, [268, 170], cap('buttermilk (below)', 'छाछ (नीचे)'), { at: 1.6, size: 13 });
        arrow(d, [100, 124], [112, 124], { at: 1.5, head: 5 });
      },
      ['butter', 'churning', 'milk'],
      pick(
        cap('Why does butter come to the top when churned?', 'मथने पर मक्खन ऊपर क्यों आता है?'),
        [cap('Butter is light', 'मक्खन हल्का होता है'), cap('Butter is heavy', 'मक्खन भारी होता है'), cap('Butter dissolves', 'मक्खन घुल जाता है')],
        cap('Butter is light', 'मक्खन हल्का होता है'),
        cap('A light part floats; the heavier buttermilk stays down.', 'हल्का भाग तैरता है; भारी छाछ नीचे रहती है।'),
      ),
    ),
  ],
};

const magnetic: Lesson = {
  id: 'science-ch9-magnetic',
  section: 'more',
  title: cap('Magnetic separation', 'चुंबकीय पृथक्करण'),
  steps: [
    step(
      'nails',
      cap('A carpenter drops iron nails into wood sawdust. Picking them by hand would take long.', 'एक बढ़ई की लोहे की कीलें लकड़ी के बुरादे में गिर गई हैं। हाथ से निकालने में बहुत समय लगेगा।'),
      d => {
        ground(d);
        heap(d, 160, 196, 180, 50, { at: 0 });
        dust(d, { x: 90, y: 160, w: 140, h: 30 }, 30, { at: 0.3 });
        pts([[130, 176], [160, 170], [190, 178]]).forEach((p, i) => nail(d, p, 16, 70 + i * 40, { at: 0.8 + i * 0.2 }));
        label(d, [160, 112], cap('nails + sawdust', 'कीलें + बुरादा'), { at: 1.6, size: 15 });
      },
      ['nail', 'iron', 'mixture'],
    ),
    step(
      'magnet',
      cap('Move a magnet over the sawdust. All the iron nails jump to the magnet and stick. Wood is not magnetic, so it stays.', 'चुंबक को बुरादे पर घुमाओ। सारी लोहे की कीलें चुंबक से चिपक जाती हैं। लकड़ी अचुंबकीय है, इसलिए बुरादा रहता है।'),
      d => {
        ground(d);
        heap(d, 160, 196, 180, 40, { at: 0 });
        thing(d, 'magnet', { at: [160, 84], size: 28, start: 0.4 });
        pts([[146, 116], [160, 120], [174, 116]]).forEach((p, i) => nail(d, p, 14, 180, { at: 1 + i * 0.2 }));
        arrow(d, [160, 168], [160, 134], { at: 0.8, head: 6, dash: true });
        label(d, [262, 70], cap('magnet', 'चुंबक'), { at: 1.4, size: 14 });
        label(d, [262, 210], cap('sawdust stays', 'बुरादा रहा'), { at: 1.8, size: 13 });
      },
      ['magnet', 'nail', 'iron'],
      pick(
        cap('Which things does a magnet pull out of sawdust?', 'चुंबक बुरादे में से क्या खींचता है?'),
        [cap('Iron nails', 'लोहे की कीलें'), cap('Wood pieces', 'लकड़ी के टुकड़े'), cap('Nothing', 'कुछ नहीं')],
        cap('Iron nails', 'लोहे की कीलें'),
        cap('Iron is a magnetic material; wood is not.', 'लोहा चुंबकीय पदार्थ है; लकड़ी नहीं।'),
      ),
    ),
    step(
      'crane',
      cap('Recyclers use a crane with a big magnet to lift scrap iron from a heap of waste. The iron can be recycled and used again.', 'पुनर्चक्रणकर्ता क्रेन में लगे बड़े चुंबक से कचरे के ढेर से लोहे की कतरनें उठाते हैं। लोहे का पुनर्चक्रण करके पुनः उपयोग होता है।'),
      d => {
        ground(d);
        d.line([60, 196], [60, 50], { stroke: 4, at: 0 });
        d.line([60, 50], [200, 50], { stroke: 4, at: 0.3 });
        d.line([180, 50], [180, 90], { stroke: 2.5, at: 0.6 });
        thing(d, 'magnet', { at: [180, 108], size: 22, start: 0.8 });
        pts([[168, 132], [180, 138], [192, 132]]).forEach((p, i) => nail(d, p, 12, 180, { at: 1.2 + i * 0.2 }));
        heap(d, 240, 196, 100, 40, { at: 1.4 });
        label(d, [240, 218], cap('scrap heap', 'कचरे का ढेर'), { at: 1.8, size: 13 });
        label(d, [112, 178], cap('scrap iron', 'लोहे की कतरनें'), { at: 1.8, size: 13 });
      },
      ['magnet', 'iron'],
    ),
  ],
};

const choose: Lesson = {
  id: 'science-ch9-choose',
  section: 'wrap',
  title: cap('Which method to use?', 'कौन-सी विधि अपनाएँ?'),
  steps: [
    step(
      'solids',
      cap('Match each mixture of solids with its method.', 'ठोसों के हर मिश्रण को उसकी विधि से मिलाओ।'),
      d => {
        const rows: Array<[Bi, Bi]> = [
          [cap('dal + small stones', 'दाल + कंकड़'), cap('hand picking', 'हस्त चयन')],
          [cap('grain + light husk', 'अनाज + हल्का भूसा'), cap('winnowing', 'ओसाई')],
          [cap('flour + bran', 'आटा + चोकर'), cap('sieving', 'छानना')],
          [cap('nails + sawdust', 'कीलें + बुरादा'), cap('magnet', 'चुंबक')],
        ];
        rows.forEach(([a, b], i) => {
          const y = 50 + i * 40;
          label(d, [84, y], a, { at: i * 0.5, size: 13 });
          arrow(d, [150, y - 4], [178, y - 4], { at: i * 0.5 + 0.2, head: 6 });
          label(d, [244, y], b, { at: i * 0.5 + 0.3, size: 13 });
        });
      },
      ['mixture', 'hand picking', 'winnowing', 'sieving'],
    ),
    step(
      'liquids',
      cap('Match each mixture with a liquid in it to its method.', 'द्रव वाले हर मिश्रण को उसकी विधि से मिलाओ।'),
      d => {
        const rows: Array<[Bi, Bi]> = [
          [cap('salt in water', 'जल में नमक'), cap('evaporation', 'वाष्पीकरण')],
          [cap('muddy water', 'मटमैला जल'), cap('filtration', 'निस्यंदन')],
          [cap('oil + water', 'तेल + जल'), cap('decantation', 'निस्तारण')],
          [cap('butter in curd', 'दही में मक्खन'), cap('churning', 'मथना')],
        ];
        rows.forEach(([a, b], i) => {
          const y = 50 + i * 40;
          label(d, [84, y], a, { at: i * 0.5, size: 13 });
          arrow(d, [150, y - 4], [178, y - 4], { at: i * 0.5 + 0.2, head: 6 });
          label(d, [244, y], b, { at: i * 0.5 + 0.3, size: 13 });
        });
      },
      ['mixture', 'evaporation', 'filtration', 'churning'],
      pick(
        cap('Which method gets salt out of a salt solution?', 'नमक के विलयन से नमक किस विधि से मिलता है?'),
        [cap('Evaporation', 'वाष्पीकरण'), cap('Sieving', 'छानना'), cap('Winnowing', 'ओसाई')],
        cap('Evaporation', 'वाष्पीकरण'),
        cap('The water evaporates and the salt stays.', 'जल वाष्पित हो जाता है और नमक बचता है।'),
      ),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  subject: 'science',
  number: 9,
  topicId: 'class6.science.9',
  title: { en: 'Methods of Separation in Everyday Life', hi: 'दैनिक जीवन में पृथक्करण विधियाँ' },
  sections: SECTIONS,
  lessons: [why, handPicking, threshing, winnowing, sieving, seaSalt, saltActivity, settle, filtration, net, churning, magnetic, choose],
};
