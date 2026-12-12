/**
 * Class 6 Social Science, chapter 11: Grassroots Democracy – Part 2: Local Government in Rural Areas (आधारभूत लोकतंत्र — भाग 2: ग्रामीण क्षेत्रों में स्थानीय सरकार). Book: Class_6_Books/SST/fhes111.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch11-`. Test: __tests__/lineart/social/chapter11.test.ts.
 *
 * The book has no numbered sections, so every section's `ref` is the chapter number. Numbers in the
 * pictures and captions come from `FACTS` (checked against the book in the chapter test).
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, thing, type Glyph } from '@/lineart/gen/figures';
import { G, arrow, bi, box, crowd, iconLabel, label, mark, pyramid } from '@/lineart/gen/social/ch10-civics';
import { group } from '@/lineart/geometry';
import { step, type Chapter, type Check, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** Facts printed in the book, used in the pictures and captions. */
export const FACTS = {
  india: { villages: 600000, towns: 8000, citiesOver: 4000, billion: 1.4 },
  /** Two of every three people live in rural areas. */
  rural: { part: 2, of: 3 },
  laxmanpur: { houses: 200, people: 700 },
  tiers: 3,
  kamble: { year: 2017, beat: 6 },
  pawar: { padmaShri: 2020 },
  balSansad: { from: 8, to: 14, award: 2001 },
  /** One-third of the seats are reserved for women. */
  womenSeats: { part: 1, of: 3 },
  arthashastra: { yearsAgo: 2300 },
};

/** Kautilya's plan: one centre for every so many villages (book order). */
export const KAUTILYA: Array<{ villages: number; name: Bi; role: Bi }> = [
  { villages: 10, name: bi('Sangrahana', 'संग्रहण'), role: bi('sub-district', 'उप-जिला मुख्यालय') },
  { villages: 100, name: bi('Karvatika', 'करवाटिका'), role: bi('district', 'जिला मुख्यालय') },
  { villages: 400, name: bi('Dronamukha', 'द्रोणमुख'), role: bi('larger centre', 'बड़ा केंद्र') },
  { villages: 800, name: bi('Sthaniya', 'स्थानीय'), role: bi('provincial', 'प्रांतीय मुख्यालय') },
];

/** Seats reserved for women out of `seats` (one-third). */
export const womenSeats = (seats: number): number => Math.floor((seats * FACTS.womenSeats.part) / FACTS.womenSeats.of);

const cap = bi;
const chk = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

const SECTIONS: Section[] = [
  { id: 'rural-india', title: cap('India’s villages', 'भारत के गाँव'), ref: '11' },
  { id: 'panchayati-raj', title: cap('The Panchayati Raj system', 'पंचायती राज व्यवस्था'), ref: '11' },
  { id: 'gram-panchayat', title: cap('Gram Panchayat', 'ग्राम पंचायत'), ref: '11' },
  { id: 'children', title: cap('Child-friendly panchayats', 'बाल हितैषी पंचायत'), ref: '11' },
  { id: 'samiti-parishad', title: cap('Panchayat Samiti and Zila Parishad', 'पंचायत समिति और जिला परिषद'), ref: '11' },
  { id: 'arthashastra', title: cap('An old idea: the Arthashastra', 'प्राचीन विचार: अर्थशास्त्र'), ref: '11' },
  { id: 'take-part', title: cap('Taking part', 'भागीदारी'), ref: '11' },
];

/** The three tiers, top first (figure 11.1 names). */
export const TIERS: Bi[] = [cap('Zila Parishad (district)', 'जिला परिषद (जिला)'), cap('Panchayat Samiti (block)', 'पंचायत समिति (खंड)'), cap('Gram Panchayat (village)', 'ग्राम पंचायत (ग्राम)')];

// ---------------------------------------------------------------------------------------------------
// Small drawings only this chapter needs.

/** A field with rows of young crops. */
const FIELD: Glyph = p => {
  p.line([[-1, 0.9], [-0.7, -0.3], [0.7, -0.3], [1, 0.9]], 'ink', 2.5, true);
  [-0.6, -0.2, 0.2, 0.6].forEach(x => {
    p.line([[x * 0.85, -0.2], [x * 1.15, 0.85]], 'grid', 1.5);
    [0.05, 0.45].forEach(y => p.line([[x * (0.95 + y * 0.2) - 0.08, y - 0.12], [x * (0.95 + y * 0.2), y], [x * (0.95 + y * 0.2) + 0.08, y - 0.12]], 'primary', 2));
  });
};

/** A brick wall. */
const WALL: Glyph = p => {
  p.line([[-1, -0.5], [1, -0.5], [1, 0.9], [-1, 0.9]], 'ink', 2.5, true);
  [-0.15, 0.2, 0.55].forEach(y => p.line([[-1, y], [1, y]], 'ink', 1.5));
  [-0.5, 0, 0.5].forEach((x, i) => {
    p.line([[x, -0.5], [x, -0.15]], 'ink', 1.5);
    p.line([[x + (i === 2 ? -0.25 : 0.25), -0.15], [x + (i === 2 ? -0.25 : 0.25), 0.2]], 'ink', 1.5);
    p.line([[x, 0.2], [x, 0.55]], 'ink', 1.5);
  });
};

/** A lantern (night school). */
const LAMP: Glyph = p => {
  p.line([[-0.35, -0.6], [0.35, -0.6], [0.45, 0.7], [-0.45, 0.7]], 'ink', 2.5, true);
  p.line([[-0.2, -0.6], [0, -1], [0.2, -0.6]], 'ink', 2);
  p.line([[0, 0.3], [-0.12, 0.05], [0, -0.25], [0.12, 0.05]], 'accent', 2.5, true, 'accent');
};

/** A seat: a chair seen from the side. */
const SEAT: Glyph = p => {
  p.line([[-0.5, -1], [-0.5, 1]], 'ink', 3);
  p.line([[-0.5, 0.1], [0.7, 0.1], [0.7, 1]], 'ink', 3);
};

/** A small village: a hut, a house and a tree. */
function village(d: Draw, x: number, y: number, s: number, at: number): void {
  thing(d, 'hut', { at: [x - s * 0.9, y], size: s * 0.7, start: at });
  thing(d, 'house', { at: [x + s * 0.2, y], size: s * 0.6, start: at + 0.15 });
  thing(d, 'tree', { at: [x + s * 1.1, y], size: s * 0.55, start: at + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// Rural India.

const F = FACTS.india;
const villages: Lesson = {
  id: 'social-ch11-villages',
  section: 'rural-india',
  title: cap('India: villages, towns and cities', 'भारत: गाँव, कस्बे और नगर'),
  steps: [
    step(
      'count',
      cap(
        `India has about ${group(F.villages)} villages, ${group(F.towns)} towns and more than ${group(F.citiesOver)} cities.`,
        `भारत में लगभग ${group(F.villages)} गाँव, ${group(F.towns)} कस्बे और ${group(F.citiesOver)} से अधिक नगर हैं।`,
      ),
      d => {
        village(d, 62, 120, 30, 0);
        label(d, [62, 146], group(F.villages), { size: 18, at: 0.6, role: 'primary' });
        label(d, [62, 172], cap('villages', 'गाँव'), { size: 15, at: 0.7 });
        thing(d, 'house', { at: [148, 120], size: 20, start: 1.2 });
        thing(d, 'school', { at: [178, 120], size: 16, start: 1.35 });
        label(d, [163, 146], group(F.towns), { size: 18, at: 1.6, role: 'primary' });
        label(d, [163, 172], cap('towns', 'कस्बे'), { size: 15, at: 1.7 });
        glyph(d, G.city, { at: [258, 92], size: 30, start: 2.2 });
        label(d, [258, 146], `${group(F.citiesOver)}+`, { size: 18, at: 2.6, role: 'primary' });
        label(d, [258, 172], cap('cities', 'नगर'), { size: 15, at: 2.7 });
      },
      ['village', 'india'],
    ),
    step(
      'two-thirds',
      cap(
        `About ${F.billion} billion people live in India. Of every ${FACTS.rural.of} people, ${FACTS.rural.part} live in rural areas (villages).`,
        `भारत की जनसंख्या लगभग ${F.billion} अरब है। हर ${FACTS.rural.of} में से ${FACTS.rural.part} लोग ग्रामीण क्षेत्रों (गाँवों) में रहते हैं।`,
      ),
      d => {
        d.rect([34, 40], [196, 196], { role: 'primary', stroke: 2.5, dash: true, at: 0 });
        label(d, [115, 56], cap('Village', 'गाँव'), { size: 16, at: 0.2, role: 'primary' });
        d.rect([214, 40], [290, 196], { role: 'ink', stroke: 2, at: 0.3 });
        label(d, [252, 56], cap('Town or city', 'नगर'), { size: 13, at: 0.5, width: 70 });
        const xs = [78, 152, 252];
        xs.forEach((x, i) => front(d, { at: [x, 190], pose: 'stand', look: i === 1 ? 'woman' : 'adult', height: 96, start: 0.9 + i * 0.4 }));
        label(d, [115, 212], `${FACTS.rural.part}`, { size: 20, at: 2.4, role: 'primary' });
        label(d, [252, 212], `${FACTS.rural.of - FACTS.rural.part}`, { size: 20, at: 2.6 });
      },
      ['rural areas', 'population', 'fraction'],
      chk(
        cap(`Out of every ${FACTS.rural.of} people in India, how many live in villages?`, `भारत में हर ${FACTS.rural.of} लोगों में से कितने गाँवों में रहते हैं?`),
        [cap(String(FACTS.rural.part), String(FACTS.rural.part)), cap(String(FACTS.rural.of - FACTS.rural.part), String(FACTS.rural.of - FACTS.rural.part)), cap(String(FACTS.rural.of), String(FACTS.rural.of))],
        0,
        cap('Two-thirds of the people live in rural areas.', 'दो-तिहाई लोग ग्रामीण क्षेत्रों में रहते हैं।'),
      ),
    ),
  ],
};

const L = FACTS.laxmanpur;
const laxmanpur: Lesson = {
  id: 'social-ch11-laxmanpur',
  section: 'rural-india',
  title: cap('A village called Laxmanpur', 'लक्ष्मणपुर गाँव'),
  steps: [
    step(
      'village',
      cap(
        `Laxmanpur is a small village in the Himalayan foothills. It has ${L.houses} houses and about ${L.people} people. Most are farmers.`,
        `लक्ष्मणपुर हिमालय की तराई में एक छोटा-सा गाँव है। इसमें ${L.houses} घर हैं और लगभग ${L.people} लोग रहते हैं। अधिकांश किसान हैं।`,
      ),
      d => {
        thing(d, 'mountain', { at: [90, 110], size: 50, start: 0, role: 'grid' });
        thing(d, 'mountain', { at: [200, 110], size: 60, start: 0.2, role: 'grid' });
        ground(d);
        village(d, 70, 196, 34, 0.8);
        glyph(d, FIELD, { at: [200, 172], size: 30, start: 1.6 });
        animal(d, 'cow', { at: [266, 196], scale: 0.8, facing: 'left', start: 2.2 });
        label(d, [160, 32], cap(`${L.houses} houses, ${L.people} people`, `${L.houses} घर, ${L.people} लोग`), { size: 16, at: 2.8, role: 'primary' });
      },
      ['village', 'farmer', 'cow'],
    ),
    step(
      'needs',
      cap(
        'What does the village need? Water for the fields, repair of the main road after heavy rain, and care of the primary school.',
        'गाँव को क्या चाहिए? खेतों के लिए पानी, भारी वर्षा से खराब मुख्य सड़क की मरम्मत और प्राथमिक विद्यालय का रख-रखाव।',
      ),
      d => {
        thing(d, 'drop', { at: [62, 82], size: 22, start: 0 });
        glyph(d, FIELD, { at: [62, 136], size: 26, start: 0.3 });
        label(d, [62, 186], cap('Water', 'पानी'), { size: 15, at: 0.6 });
        glyph(d, G.road, { at: [160, 112], size: 34, start: 1.2 });
        mark(d, [160, 112], false, { at: 1.8, r: 9 });
        label(d, [160, 186], cap('Road', 'सड़क'), { size: 15, at: 2 });
        thing(d, 'school', { at: [258, 150], size: 34, start: 2.6 });
        label(d, [258, 186], cap('School', 'विद्यालय'), { size: 15, at: 3 });
      },
      ['water', 'road', 'school'],
    ),
    step(
      'capital',
      cap(
        'Can villagers go to the state or national capital for every problem? No. They need a government close to them.',
        'क्या ग्रामवासी हर समस्या के लिए राज्य या राष्ट्र की राजधानी जा सकते हैं? नहीं। उन्हें अपने निकट शासन चाहिए।',
      ),
      d => {
        ground(d);
        village(d, 64, 196, 30, 0);
        crowd(d, [128], { height: 70, at: 0.4 });
        arrow(d, [150, 150], [226, 150], { at: 0.9, dash: true });
        glyph(d, G.assembly, { at: [262, 150], size: 30, start: 1.3 });
        label(d, [262, 104], cap('Capital', 'राजधानी'), { size: 14, at: 1.6 });
        label(d, [188, 132], cap('far', 'दूर'), { size: 14, at: 1.4 });
        mark(d, [188, 70], false, { at: 2.2, r: 12 });
      },
      ['village', 'state government'],
      chk(
        cap('Should villagers go to the capital for every small problem?', 'क्या ग्रामवासी हर छोटी समस्या के लिए राजधानी जाएँ?'),
        [cap('No, the panchayat helps nearby', 'नहीं, पास की पंचायत मदद करती है'), cap('Yes, always', 'हाँ, हमेशा')],
        0,
        cap('Local government in the village solves local problems.', 'गाँव की स्थानीय सरकार स्थानीय समस्याएँ सुलझाती है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Panchayati Raj.

const panchayat: Lesson = {
  id: 'social-ch11-panchayat',
  section: 'panchayati-raj',
  title: cap('The panchayat: self-government', 'पंचायत: स्व-शासन'),
  steps: [
    step(
      'council',
      cap(
        'Every village in India has a local government called the panchayat. We can call it a village council.',
        'भारत के हर गाँव में ‘पंचायत’ नाम की स्थानीय शासन व्यवस्था है। इसे ग्रामीण परिषद कह सकते हैं।',
      ),
      d => {
        ground(d);
        d.path([[60, 120], [160, 70], [260, 120]], { role: 'ink', stroke: 3, at: 0 });
        d.line([70, 120], [250, 120], { role: 'ink', stroke: 2, at: 0.3 });
        thing(d, 'tree', { at: [160, 196], size: 34, start: 0.2, role: 'grid' });
        [80, 120, 200, 240].forEach((x, i) => front(d, { at: [x, 196], pose: 'sitCrossed', look: i % 2 ? 'woman' : 'adult', height: 60, start: 0.8 + i * 0.25 }));
        label(d, [160, 46], cap('Panchayat', 'पंचायत'), { size: 20, at: 2, role: 'primary' });
      },
      ['panchayat', 'village'],
    ),
    step(
      'close',
      cap(
        'The panchayat brings governance close to the people. Villagers take part in decisions. So it is a form of self-government.',
        'पंचायत शासन को लोगों के समीप लाती है। ग्रामीण निर्णयों में भाग लेते हैं। इसलिए यह स्व-शासन का एक रूप है।',
      ),
      d => {
        ground(d);
        crowd(d, [44, 80, 116], { height: 70 });
        box(d, [80, 60], 120, 32, cap('Our village', 'हमारा गाँव'), { at: 0.6 });
        arrow(d, [142, 150], [186, 150], { at: 1.2, both: true });
        glyph(d, G.office, { at: [240, 150], size: 34, start: 1.4 });
        box(d, [240, 60], 100, 32, cap('Panchayat', 'पंचायत'), { at: 1.8, role: 'primary' });
      },
      ['panchayat raj', 'decentralise'],
    ),
    step(
      'role',
      cap(
        'The panchayat solves local problems, moves development work ahead, and brings the benefits of government schemes to people.',
        'पंचायत स्थानीय समस्याएँ हल करती है, विकास कार्य आगे बढ़ाती है और सरकारी योजनाओं का लाभ जनसाधारण तक पहुँचाती है।',
      ),
      d => {
        glyph(d, G.office, { at: [160, 66], size: 30, start: 0 });
        const items: Array<[Pt, Bi]> = [
          [[62, 150], cap('Solve problems', 'समस्या हल')],
          [[160, 192], cap('Development', 'विकास कार्य')],
          [[258, 150], cap('Scheme benefits', 'योजनाओं का लाभ')],
        ];
        items.forEach(([p, t], i) => {
          arrow(d, [160 + (p[0] - 160) * 0.25, 104], [p[0], p[1] - 22], { at: 0.8 + i * 0.7 });
          box(d, p, 84, 34, t, { at: 1.1 + i * 0.7 });
        });
      },
      ['panchayat', 'village'],
      chk(
        cap('Why is the panchayat called self-government?', 'पंचायत को स्व-शासन क्यों कहते हैं?'),
        [cap('Villagers take part in decisions', 'ग्रामीण निर्णयों में भाग लेते हैं'), cap('A king rules the village', 'गाँव पर राजा शासन करता है'), cap('Only the capital decides', 'केवल राजधानी निर्णय लेती है')],
        0,
        cap('People of the village run their own affairs.', 'गाँव के लोग अपने मामले स्वयं चलाते हैं।'),
      ),
    ),
  ],
};

const tiers: Lesson = {
  id: 'social-ch11-three-tiers',
  section: 'panchayati-raj',
  title: cap('Three tiers', 'त्रिस्तरीय प्रणाली'),
  steps: [
    step(
      'pyramid',
      cap(
        `Panchayati Raj works at ${FACTS.tiers} levels, from low to high: village, block and district. It is a three-tier system.`,
        `पंचायती राज ${FACTS.tiers} स्तरों पर, निम्न से उच्च तक, कार्य करता है: ग्राम, खंड और जिला। यह ‘त्रिस्तरीय’ प्रणाली है।`,
      ),
      d => {
        pyramid(d, TIERS, { top: 30, base: 200, baseW: 290, topW: 150, every: 0.9, size: 15 });
      },
      ['panchayat raj', 'district', 'tehsil taluka block', 'village'],
      chk(
        cap('Which level of Panchayati Raj is closest to the people?', 'पंचायती राज का कौन-सा स्तर लोगों के सबसे निकट है?'),
        [TIERS[2]!, TIERS[1]!, TIERS[0]!],
        0,
        cap('The Gram Panchayat is at the base, in the village itself.', 'ग्राम पंचायत आधार पर है, गाँव में ही।'),
      ),
    ),
    step(
      'names',
      cap(
        'The names differ by state. The block level may be a Panchayat Samiti or Mandal Parishad. The district level is a Zila Panchayat or Zila Parishad.',
        'नाम राज्यों में अलग हैं। खंड स्तर पर पंचायत समिति या मंडल परिषद। जिला स्तर पर जिला पंचायत या जिला परिषद।',
      ),
      d => {
        box(d, [160, 52], 230, 40, cap('District', 'जिला स्तर'), { sub: cap('Zila Panchayat / Zila Parishad', 'जिला पंचायत / जिला परिषद'), at: 0 });
        box(d, [160, 118], 230, 40, cap('Block', 'खंड स्तर'), { sub: cap('Panchayat Samiti / Mandal Parishad', 'पंचायत समिति / मंडल परिषद'), at: 1 });
        box(d, [160, 184], 230, 40, cap('Village', 'ग्राम स्तर'), { sub: cap('Gram Panchayat', 'ग्राम पंचायत / ग्राम परिषद'), at: 2, role: 'primary' });
        arrow(d, [160, 162], [160, 140], { at: 2.6 });
        arrow(d, [160, 96], [160, 74], { at: 2.9 });
      },
      ['janpad panchayat or panchayat samiti', 'district'],
    ),
  ],
};

const WORKS: Array<[Bi, (d: Draw, c: Pt, at: number) => void]> = [
  [cap('Farming', 'कृषि'), (d, c, at) => glyph(d, FIELD, { at: c, size: 20, start: at })],
  [cap('Housing', 'आवास'), (d, c, at) => thing(d, 'house', { at: [c[0], c[1] + 18], size: 18, start: at })],
  [cap('Roads', 'सड़कें'), (d, c, at) => glyph(d, G.road, { at: c, size: 20, start: at })],
  [cap('Water', 'जल संसाधन'), (d, c, at) => thing(d, 'water', { at: c, size: 20, start: at })],
  [cap('Education', 'शिक्षा'), (d, c, at) => thing(d, 'book', { at: c, size: 18, start: at })],
  [cap('Health', 'स्वास्थ्य'), (d, c, at) => glyph(d, G.hospital, { at: c, size: 20, start: at })],
  [cap('Welfare', 'सामाजिक कल्याण'), (d, c, at) => glyph(d, G.hand, { at: c, size: 18, start: at })],
  [cap('Culture', 'सांस्कृतिक'), (d, c, at) => thing(d, 'drum', { at: c, size: 18, start: at })],
];

const works: Lesson = {
  id: 'social-ch11-works',
  section: 'panchayati-raj',
  title: cap('What the panchayats look after', 'पंचायतें क्या देखती हैं'),
  steps: [
    step(
      'all',
      cap(
        'Together the three tiers look after farming, housing, roads, water, education, health, social welfare and cultural activities.',
        'तीनों स्तर मिलकर कृषि, आवास, सड़कें, जल संसाधन, शिक्षा, स्वास्थ्य, सामाजिक कल्याण और सांस्कृतिक गतिविधियाँ देखते हैं।',
      ),
      d => {
        WORKS.forEach(([name, draw], i) => {
          const c: Pt = [52 + (i % 4) * 72, 66 + Math.floor(i / 4) * 92];
          const at = i * 0.45;
          draw(d, c, at);
          label(d, [c[0], c[1] + 36], name, { size: 13, at: at + 0.2, width: 68 });
        });
      },
      ['agriculture', 'road', 'education', 'health'],
      chk(
        cap('Which of these is a panchayat’s work?', 'इनमें से पंचायत का कार्य कौन-सा है?'),
        [cap('Village roads', 'गाँव की सड़कें'), cap('Defence of India', 'भारत की रक्षा'), cap('Printing money', 'मुद्रा छापना')],
        0,
        cap('Roads, water and schools are local work. Defence and money are the union’s.', 'सड़क, पानी, विद्यालय स्थानीय कार्य हैं। रक्षा और मुद्रा संघ के कार्य हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Gram Panchayat.

const gramSabha: Lesson = {
  id: 'social-ch11-gram-sabha',
  section: 'gram-panchayat',
  title: cap('Gram Sabha and Gram Panchayat', 'ग्राम सभा और ग्राम पंचायत'),
  steps: [
    step(
      'sabha',
      cap(
        'The Gram Sabha is all the adults of the village who are listed as voters. Women and men discuss and decide on matters of their area.',
        'ग्राम सभा गाँव के उन वयस्कों का समूह है जो मतदाता के रूप में नामांकित हैं। स्त्री और पुरुष अपने क्षेत्र के मामलों पर विचार-विमर्श कर निर्णय लेते हैं।',
      ),
      d => {
        ground(d);
        crowd(d, [48, 80, 112, 144, 176, 208, 240, 272], { height: 74, looks: ['adult', 'woman'] });
        d.rect([28, 104], [292, 204], { role: 'primary', stroke: 2.5, dash: true, at: 1.4 });
        label(d, [160, 60], cap('Gram Sabha', 'ग्राम सभा'), { size: 20, at: 1.8, role: 'primary' });
        label(d, [160, 86], cap('all adult voters', 'सभी वयस्क मतदाता'), { size: 14, at: 2.1 });
      },
      ['gram sabha', 'voter'],
    ),
    step(
      'elect',
      cap('The Gram Sabha directly elects the members of the Gram Panchayat.', 'ग्राम सभा सीधे ग्राम पंचायत के सदस्यों को चुनती है।'),
      d => {
        crowd(d, [40, 72, 104], { y: 200, height: 60, looks: ['adult', 'woman'] });
        label(d, [72, 118], cap('Gram Sabha', 'ग्राम सभा'), { size: 14, at: 0.3 });
        iconLabel(d, G.ballot, [160, 146], 22, cap('Vote', 'मतदान'), { at: 0.8 });
        arrow(d, [120, 160], [138, 152], { at: 0.6 });
        arrow(d, [184, 146], [206, 146], { at: 1.3 });
        crowd(d, [226, 262], { y: 200, height: 60, at: 1.6, looks: ['woman', 'adult'] });
        d.rect([206, 120], [290, 206], { role: 'primary', stroke: 2.5, at: 2 });
        label(d, [248, 100], cap('Gram Panchayat', 'ग्राम पंचायत'), { size: 14, at: 2.2, role: 'primary', width: 100 });
      },
      ['gram sabha', 'election', 'panch or members of panchayat or ward member'],
      chk(
        cap('Who elects the members of the Gram Panchayat?', 'ग्राम पंचायत के सदस्यों को कौन चुनता है?'),
        [cap('The Gram Sabha', 'ग्राम सभा'), cap('The Zila Parishad', 'जिला परिषद'), cap('The patwari', 'पटवारी')],
        0,
        cap('The adult voters of the village elect them directly.', 'गाँव के वयस्क मतदाता उन्हें सीधे चुनते हैं।'),
      ),
    ),
  ],
};

const sarpanch: Lesson = {
  id: 'social-ch11-sarpanch',
  section: 'gram-panchayat',
  title: cap('The sarpanch', 'सरपंच'),
  steps: [
    step(
      'head',
      cap('Each Gram Panchayat chooses a head, called the sarpanch or pradhan.', 'हर ग्राम पंचायत एक प्रमुख या अध्यक्ष चुनती है, जिसे ‘सरपंच’ या ‘प्रधान’ कहते हैं।'),
      d => {
        ground(d);
        [48, 92, 228, 272].forEach((x, i) => front(d, { at: [x, 196], pose: 'stand', look: i % 2 ? 'woman' : 'adult', height: 84, start: i * 0.2 }));
        front(d, { at: [160, 196], pose: 'namaste', look: 'woman', height: 104, start: 1 });
        d.circle([160, 112], 46, { role: 'accent', stroke: 3, dash: true, at: 1.6 });
        label(d, [160, 40], cap('Sarpanch / Pradhan', 'सरपंच / प्रधान'), { size: 18, at: 2, role: 'primary', width: 220 });
      },
      ['sarpanch', 'panchayat president sarpanch'],
    ),
    step(
      'women',
      cap('Over the years more and more women have become sarpanch.', 'गत वर्षों में अधिक से अधिक महिलाएँ सरपंच बनी हैं।'),
      d => {
        ground(d);
        [64, 128, 192, 256].forEach((x, i) => front(d, { at: [x, 196], pose: i === 3 ? 'wave' : 'stand', look: 'woman', height: 96, start: i * 0.5 }));
        arrow(d, [48, 70], [272, 70], { at: 2.2 });
        label(d, [160, 46], cap('More women sarpanch', 'अधिक महिला सरपंच'), { size: 16, at: 2.6, role: 'primary' });
      },
      ['sarpanch', 'woman female'],
    ),
  ],
};

const K = FACTS.kamble;
const modelSarpanch: Lesson = {
  id: 'social-ch11-model-sarpanch',
  section: 'gram-panchayat',
  title: cap('Model sarpanches', 'आदर्श सरपंच'),
  steps: [
    step(
      'kamble',
      cap(
        `In ${K.year}, Dnyaneshwar Kamble, a transgender person, became sarpanch of Tarangfal village in Maharashtra. Kamble beat ${K.beat} other candidates.`,
        `${K.year} में महाराष्ट्र के तरंगफल गाँव के किन्नर दयानेश्वर कांबले सरपंच चुने गए। कांबले ने ${K.beat} अन्य उम्मीदवारों को हराया।`,
      ),
      d => {
        ground(d);
        const n = K.beat + 1;
        Array.from({ length: n }, (_, i) => i).forEach(i => {
          const x = 44 + i * 38;
          front(d, { at: [x, 196], pose: i === 3 ? 'armsUp' : 'stand', look: i % 2 ? 'adult' : 'woman', height: i === 3 ? 92 : 72, start: i * 0.2 });
        });
        mark(d, [158, 70], true, { at: 2, r: 12 });
        label(d, [160, 40], cap(`${n} candidates, 1 winner`, `${n} उम्मीदवार, 1 विजेता`), { size: 16, at: 2.3, role: 'primary' });
      },
      ['sarpanch', 'candidate', 'election'],
      chk(
        cap(`Kamble beat ${K.beat} other candidates. How many candidates were there in all?`, `कांबले ने ${K.beat} अन्य उम्मीदवारों को हराया। कुल कितने उम्मीदवार थे?`),
        [cap(String(K.beat + 1), String(K.beat + 1)), cap(String(K.beat), String(K.beat)), cap(String(K.beat - 1), String(K.beat - 1))],
        0,
        cap(`${K.beat} others and Kamble make ${K.beat + 1}.`, `${K.beat} अन्य और कांबले मिलकर ${K.beat + 1}।`),
      ),
    ),
    step(
      'motto',
      cap('Kamble’s motto is ‘Lok seva, gram seva’: serving the village is serving the people.', 'कांबले का आदर्श वाक्य है — ‘लोक सेवा, ग्राम सेवा’, यानी गाँव की सेवा, जनता की सेवा है।'),
      d => {
        box(d, [160, 60], 230, 44, cap('Lok seva, gram seva', 'लोक सेवा, ग्राम सेवा'), { at: 0, role: 'primary', size: 18 });
        ground(d);
        village(d, 80, 196, 30, 0.8);
        crowd(d, [200, 236, 272], { height: 70, at: 1.4, pose: 'namaste' });
      },
      ['आदर्श वाक्य', 'village'],
    ),
    step(
      'vandana',
      cap(
        'Vandana Bahadur Maida of the Bhil community became the first woman sarpanch of Khankhandvi village in Madhya Pradesh.',
        'मध्य प्रदेश के खानखांडवी गाँव से भील समुदाय की वंदना बहादुर मैदा गाँव की पहली महिला सरपंच बनीं।',
      ),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'wave', look: 'woman', height: 108 });
        label(d, [80, 62], cap('First woman sarpanch', 'पहली महिला सरपंच'), { size: 14, at: 0.6, role: 'primary', width: 120 });
        crowd(d, [176, 212, 248, 284 - 6], { height: 66, at: 1.2, looks: ['woman'] });
        box(d, [226, 70], 120, 30, cap('Meeting', 'सभा की बैठक'), { at: 1.8 });
      },
      ['sarpanch', 'woman female'],
    ),
    step(
      'issues',
      cap('She got the village women to come to the meetings. She took up education and sanitation.', 'उन्होंने गाँव की महिलाओं को सभा की बैठकों में आने के लिए प्रेरित किया और शिक्षा एवं स्वच्छता जैसी समस्याएँ उठाईं।'),
      d => {
        thing(d, 'book', { at: [96, 100], size: 34, start: 0 });
        label(d, [96, 160], cap('Education', 'शिक्षा'), { size: 16, at: 0.4 });
        glyph(d, G.bin, { at: [224, 100], size: 34, start: 1 });
        label(d, [224, 160], cap('Sanitation', 'स्वच्छता'), { size: 16, at: 1.4 });
      },
      ['education', 'cleanliness'],
    ),
  ],
};

const hiwareBazar: Lesson = {
  id: 'social-ch11-hiware-bazar',
  section: 'gram-panchayat',
  title: cap('Hiware Bazar turns green', 'हरा-भरा हिवरे बाजार'),
  steps: [
    step(
      'drought',
      cap('Hiware Bazar, a village in Maharashtra, often had droughts. Its farms gave little crop.', 'महाराष्ट्र का गाँव हिवरे बाजार बार-बार सूखे से प्रभावित था। खेतों में उपज कम होती थी।'),
      d => {
        thing(d, 'sun', { at: [262, 52], size: 22, start: 0 });
        ground(d);
        d.path([[40, 196], [70, 182], [110, 192], [150, 180], [200, 190], [250, 182], [290, 196]], { role: 'grid', stroke: 2, at: 0.6 });
        [80, 140, 200].forEach((x, i) => d.path([[x - 8, 172], [x, 160], [x + 4, 172]], { role: 'ink', stroke: 2, at: 1 + i * 0.3 }));
        [70, 130, 190, 240].forEach((x, i) => d.line([x, 120], [x + 14, 134], { role: 'grid', stroke: 2, at: 2 + i * 0.1 }));
        label(d, [140, 60], cap('Drought', 'सूखा'), { size: 20, at: 2.4, role: 'accent' });
      },
      ['drought', 'village'],
    ),
    step(
      'work',
      cap('Sarpanch Popatrao Pawar started rainwater harvesting, water conservation and planting lakhs of trees, with the villagers’ help.', 'सरपंच पोपटराव पवार ने ग्रामवासियों के सहयोग से वर्षा जल-संचयन, जल-संरक्षण और लाखों पेड़ लगाने का कार्य शुरू किया।'),
      d => {
        thing(d, 'rain', { at: [80, 80], size: 30, start: 0 });
        ground(d);
        d.path([[48, 160], [56, 190], [104, 190], [112, 160]], { role: 'ink', stroke: 2.5, at: 0.9 });
        d.line([54, 172], [106, 172], { role: 'primary', stroke: 2, dash: true, at: 1.3 });
        label(d, [80, 214], cap('Save rain', 'जल-संचयन'), { size: 13, at: 1.5 });
        [178, 222, 266].forEach((x, i) => thing(d, 'tree', { at: [x, 196], size: 18, start: 2 + i * 0.4 }));
        label(d, [222, 214], cap('Plant trees', 'पेड़ लगाना'), { size: 13, at: 3.6 });
      },
      ['rain', 'water', 'tree'],
    ),
    step(
      'green',
      cap(`In a few years the village became green and prosperous. Popatrao Pawar got the Padma Shri in ${FACTS.pawar.padmaShri}.`, `कुछ ही वर्षों में गाँव हरा-भरा और समृद्ध बन गया। पोपटराव पवार को ${FACTS.pawar.padmaShri} में पद्म श्री से सम्मानित किया गया।`),
      d => {
        ground(d);
        [50, 110].forEach((x, i) => thing(d, 'tree', { at: [x, 196], size: 26, start: i * 0.3 }));
        glyph(d, FIELD, { at: [190, 172], size: 30, start: 0.6 });
        front(d, { at: [268, 196], pose: 'armsUp', look: 'adult', height: 96, start: 1.2 });
        label(d, [160, 52], cap(`Padma Shri, ${FACTS.pawar.padmaShri}`, `पद्म श्री, ${FACTS.pawar.padmaShri}`), { size: 18, at: 1.8, role: 'primary' });
      },
      ['tree', 'agriculture'],
      chk(
        cap('What made Hiware Bazar green?', 'हिवरे बाजार किससे हरा-भरा बना?'),
        [cap('Saving rainwater and planting trees', 'वर्षा जल-संचयन और पेड़ लगाने से'), cap('Cutting more trees', 'और पेड़ काटने से'), cap('Leaving the village', 'गाँव छोड़ने से')],
        0,
        cap('Water work and trees, with the villagers’ help, ended the drought’s harm.', 'ग्रामवासियों के सहयोग से जल-कार्य और पेड़ों ने सूखे का असर दूर किया।'),
      ),
    ),
  ],
};

const helpers: Lesson = {
  id: 'social-ch11-secretary-patwari',
  section: 'gram-panchayat',
  title: cap('Panchayat secretary and patwari', 'पंचायत सचिव और पटवारी'),
  steps: [
    step(
      'secretary',
      cap('A panchayat secretary helps the Gram Panchayat. The secretary arranges meetings and keeps the records.', 'ग्राम पंचायत की सहायता के लिए एक पंचायत सचिव होता है। वह बैठकों का आयोजन और अभिलेखों का रख-रखाव करता है।'),
      d => {
        ground(d);
        thing(d, 'table', { at: [180, 196], size: 46, start: 0 });
        front(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 104, start: 0.4 });
        thing(d, 'book', { at: [160, 128], size: 16, start: 1 });
        thing(d, 'paper', { at: [204, 128], size: 16, start: 1.3 });
        label(d, [100, 44], cap('Secretary', 'पंचायत सचिव'), { size: 16, at: 1.6, role: 'primary' });
        label(d, [190, 84], cap('Records', 'अभिलेख'), { size: 15, at: 1.9 });
      },
      ['secretary', 'record', 'meeting'],
    ),
    step(
      'patwari',
      cap('An officer called the patwari keeps the village land records. Some keep maps that are generations old.', 'पटवारी नाम का अधिकारी गाँव के भू-अभिलेखों का रख-रखाव करता है। कई के पास पीढ़ियों पुराने मानचित्र भी होते हैं।'),
      d => {
        ground(d);
        front(d, { at: [74, 196], pose: 'stand', look: 'adult', height: 104 });
        label(d, [74, 44], cap('Patwari', 'पटवारी'), { size: 16, at: 0.4, role: 'primary' });
        glyph(d, G.map, { at: [204, 104], size: 54, start: 0.9 });
        label(d, [204, 180], cap('Old land map', 'पुराना भू-मानचित्र'), { size: 15, at: 1.6 });
      },
      ['patwari', 'land records', 'map'],
      chk(
        cap('Who keeps the land records of the village?', 'गाँव के भू-अभिलेख कौन रखता है?'),
        [cap('The patwari', 'पटवारी'), cap('The Gram Sabha', 'ग्राम सभा'), cap('The school', 'विद्यालय')],
        0,
        cap('The patwari looks after land records and old maps.', 'पटवारी भू-अभिलेख और पुराने मानचित्र रखता है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Children.

const balPanchayat: Lesson = {
  id: 'social-ch11-bal-panchayat',
  section: 'children',
  title: cap('Children have a say', 'बच्चों की भी बात'),
  steps: [
    step(
      'listen',
      cap('Panchayats must listen to all villagers, children too. In a child-friendly panchayat, children give their views on matters about them.', 'पंचायत को सब ग्रामवासियों की बात सुननी होती है, बच्चों की भी। बाल हितैषी पंचायत में बच्चे अपने मामलों पर राय रखते हैं।'),
      d => {
        ground(d);
        crowd(d, [52, 92, 132], { height: 70, looks: ['boy', 'girl'], pose: 'wave' });
        box(d, [92, 60], 140, 34, cap('Bal Sabha', 'बाल सभा'), { at: 0.6, role: 'primary' });
        arrow(d, [160, 150], [204, 150], { at: 1.2 });
        crowd(d, [232, 272], { height: 100, at: 1.5, looks: ['adult', 'woman'] });
        label(d, [252, 70], cap('Elders listen', 'बड़े सुनते हैं'), { size: 14, at: 2, width: 100 });
      },
      ['बाल', 'panchayat'],
    ),
    step(
      'maharashtra',
      cap('Some bal panchayats in Maharashtra worked to end child labour and child marriage. They ask parents to send children back to school.', 'महाराष्ट्र में कुछ बाल पंचायतों ने बाल-श्रम और बाल-विवाह को समाप्त करने पर कार्य किया। वे अभिभावकों से बच्चों को पुनः विद्यालय भेजने को कहते हैं।'),
      d => {
        ground(d);
        front(d, { at: [60, 196], pose: 'stand', look: 'girl', height: 80 });
        thing(d, 'basket', { at: [92, 150], size: 14, start: 0.3 });
        mark(d, [76, 70], false, { at: 0.8, r: 12 });
        arrow(d, [118, 150], [176, 150], { at: 1.4 });
        thing(d, 'school', { at: [258, 196], size: 32, start: 1.8 });
        front(d, { at: [200, 196], pose: 'wave', look: 'girl', height: 80, start: 2.2 });
        mark(d, [258, 70], true, { at: 2.8, r: 12 });
      },
      ['child labour', 'child marriage', 'school'],
      chk(
        cap('What did some bal panchayats work to end?', 'कुछ बाल पंचायतों ने किसे समाप्त करने पर कार्य किया?'),
        [cap('Child labour and child marriage', 'बाल-श्रम और बाल-विवाह'), cap('Schools', 'विद्यालयों'), cap('Festivals', 'त्योहारों')],
        0,
        cap('They want children in school, not at work or married young.', 'वे चाहते हैं कि बच्चे विद्यालय जाएँ, काम पर नहीं, और कम आयु में विवाह न हो।'),
      ),
    ),
  ],
};

const sikkim: Lesson = {
  id: 'social-ch11-sikkim',
  section: 'children',
  title: cap('A child-friendly panchayat in Sikkim', 'सिक्किम की बाल हितैषी पंचायत'),
  steps: [
    step(
      'walls',
      cap('In West Sikkim, the Sangkhu Radhu Khandu Gram Panchayat built boundary walls around schools to keep children safe.', 'पश्चिमी सिक्किम में सांगखू राधू खांडू ग्राम पंचायत ने बच्चों की सुरक्षा के लिए विद्यालयों के परिसर की दीवारें बनवाईं।'),
      d => {
        thing(d, 'mountain', { at: [160, 120], size: 70, start: 0, role: 'grid' });
        ground(d);
        thing(d, 'school', { at: [160, 196], size: 40, start: 0.5 });
        glyph(d, WALL, { at: [72, 170], size: 34, start: 1.2 });
        glyph(d, WALL, { at: [248, 170], size: 34, start: 1.5 });
        label(d, [160, 214], cap('School wall', 'परिसर की दीवार'), { size: 14, at: 2 });
      },
      ['sikkim', 'school', 'wall'],
    ),
    step(
      'meal',
      cap('It built kitchens in schools, so children get a clean mid-day meal at school.', 'उसने विद्यालयों में रसोईघर बनवाए ताकि बच्चों को विद्यालय में ही सफाई से बना मध्याह्न भोजन मिल सके।'),
      d => {
        ground(d);
        thing(d, 'pot', { at: [70, 150], size: 26, start: 0 });
        label(d, [70, 196 - 10 + 24], cap('Kitchen', 'रसोईघर'), { size: 14, at: 0.4 });
        arrow(d, [104, 150], [140, 150], { at: 0.8 });
        thing(d, 'bowl', { at: [176, 160], size: 18, start: 1.1 });
        front(d, { at: [240, 196], pose: 'sitCrossed', look: 'girl', height: 70, start: 1.4 });
        thing(d, 'bowl', { at: [270, 176], size: 12, start: 1.7 });
        label(d, [200, 70], cap('Mid-day meal', 'मध्याह्न भोजन'), { size: 16, at: 2, role: 'primary' });
      },
      ['kitchen', 'food', 'school'],
      chk(
        cap('Why were kitchens built in the schools?', 'विद्यालयों में रसोईघर क्यों बनवाए गए?'),
        [cap('For a clean mid-day meal', 'साफ मध्याह्न भोजन के लिए'), cap('To sell food', 'भोजन बेचने के लिए'), cap('To close the school', 'विद्यालय बंद करने के लिए')],
        0,
        cap('So children eat a clean meal at school.', 'ताकि बच्चे विद्यालय में साफ भोजन खाएँ।'),
      ),
    ),
  ],
};

const B = FACTS.balSansad;
const balSansad: Lesson = {
  id: 'social-ch11-bal-sansad',
  section: 'children',
  title: cap('Bal Sansad in Rajasthan', 'राजस्थान की बाल संसद'),
  steps: [
    step(
      'night',
      cap(`The Bal Sansad of the Barefoot College helps village children in Rajasthan. Children of ${B.from} to ${B.to} years learn in night schools.`, `‘बेयरफुट कॉलेज’ की ‘बाल संसद’ राजस्थान के गाँवों के बच्चों को सशक्त बनाती है। ${B.from}–${B.to} वर्ष के बच्चे रात्रि विद्यालय में सीखते हैं।`),
      d => {
        thing(d, 'moon', { at: [262, 50], size: 18, start: 0 });
        thing(d, 'star', { at: [210, 40], size: 8, start: 0.2 });
        ground(d);
        glyph(d, LAMP, { at: [160, 150], size: 24, start: 0.5 });
        crowd(d, [64, 104, 216, 256], { height: 70, at: 1, pose: 'sitCrossed', looks: ['girl', 'boy'] });
        label(d, [160, 84], cap(`${B.from}–${B.to} years`, `${B.from}–${B.to} वर्ष`), { size: 18, at: 1.8, role: 'primary' });
      },
      ['rajasthan', 'child', 'education'],
    ),
    step(
      'elections',
      cap('Their ‘sansad’ holds elections like the real ones, with voter ID cards. The elected children form a cabinet (mantrimandal).', 'उनकी ‘संसद’ मतदाता पहचान-पत्र सहित चुनाव की सब औपचारिक प्रक्रियाएँ अपनाती है। निर्वाचित प्रतिनिधि ‘मंत्रिमंडल’ बनाते हैं।'),
      d => {
        ground(d);
        d.rect([36, 64], [96, 104], { role: 'ink', stroke: 2, at: 0 });
        d.circle([52, 84], 8, { role: 'ink', stroke: 2, at: 0.2 });
        d.line([66, 78], [88, 78], { role: 'grid', stroke: 2, at: 0.3 });
        d.line([66, 90], [88, 90], { role: 'grid', stroke: 2, at: 0.35 });
        label(d, [66, 122], cap('Voter ID', 'पहचान-पत्र'), { size: 13, at: 0.5 });
        iconLabel(d, G.ballot, [160, 84], 26, cap('Vote', 'मतदान'), { at: 1 });
        crowd(d, [222, 254, 286 - 6], { height: 60, at: 1.8, looks: ['girl', 'boy'] });
        label(d, [250, 118], cap('Cabinet', 'मंत्रिमंडल'), { size: 14, at: 2.4, role: 'primary' });
        crowd(d, [60, 110, 160], { height: 54, at: 0.6, looks: ['boy', 'girl'] });
      },
      ['election', 'voter', 'minister'],
      chk(
        cap('Children of what age take part in the Bal Sansad?', 'बाल संसद में किस आयु के बच्चे भाग लेते हैं?'),
        [cap(`${B.from}–${B.to} years`, `${B.from}–${B.to} वर्ष`), cap('18 years and above', '18 वर्ष से अधिक'), cap('Below 5 years', '5 वर्ष से कम')],
        0,
        cap(`The book says ${B.from} to ${B.to} years.`, `पुस्तक में ${B.from} से ${B.to} वर्ष लिखा है।`),
      ),
    ),
    step(
      'award',
      cap(`The cabinet checks the school’s management. The children won many awards, such as the World Children’s Honorary Award in ${B.award}.`, `मंत्रिमंडल विद्यालय प्रबंधन का निरीक्षण करता है। बाल संसद को वर्ष ${B.award} में वर्ल्ड चिल्ड्रन ऑनरेरी अवार्ड सहित कई पुरस्कार मिले।`),
      d => {
        ground(d);
        thing(d, 'school', { at: [86, 196], size: 40 });
        crowd(d, [176, 216, 256], { height: 80, at: 0.8, pose: 'armsUp', looks: ['girl', 'boy'] });
        glyph(d, G.certificate, { at: [216, 66], size: 28, start: 1.6 });
        label(d, [120, 50], String(B.award), { size: 20, at: 2, role: 'primary' });
      },
      ['school', 'child'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Panchayat Samiti and Zila Parishad.

const samiti: Lesson = {
  id: 'social-ch11-samiti-parishad',
  section: 'samiti-parishad',
  title: cap('Block and district levels', 'खंड और जिला स्तर'),
  steps: [
    step(
      'link',
      cap('At the block level, the Panchayat Samiti is the link between the Gram Panchayats and the Zila Parishad.', 'खंड स्तर पर पंचायत समिति, ग्राम पंचायत और जिला परिषद के बीच की कड़ी है।'),
      d => {
        box(d, [160, 46], 170, 36, TIERS[0]!, { at: 0 });
        box(d, [160, 118], 170, 36, TIERS[1]!, { at: 0.8, role: 'primary', shade: true });
        [60, 160, 260].forEach((x, i) => box(d, [x, 190], 88, 34, cap('Gram Panchayat', 'ग्राम पंचायत'), { at: 1.6 + i * 0.3 }));
        [60, 160, 260].forEach((x, i) => arrow(d, [x, 172], [160 + (x - 160) * 0.3, 138], { at: 2.6 + i * 0.2 }));
        arrow(d, [160, 100], [160, 66], { at: 3.4 });
      },
      ['janpad panchayat or panchayat samiti', 'district', 'tehsil taluka block'],
    ),
    step(
      'members',
      cap('Local people elect their members. Sarpanches of the area and the local MLA may also be members.', 'इन संस्थाओं के सदस्य स्थानीय लोगों द्वारा चुने जाते हैं। क्षेत्र के सरपंच और स्थानीय विधायक भी सदस्य हो सकते हैं।'),
      d => {
        ground(d);
        crowd(d, [40, 76, 112], { height: 66, looks: ['adult', 'woman'] });
        label(d, [76, 108], cap('Elected', 'निर्वाचित'), { size: 14, at: 0.5 });
        front(d, { at: [180, 196], pose: 'stand', look: 'woman', height: 84, start: 1 });
        label(d, [180, 92], cap('Sarpanch', 'सरपंच'), { size: 14, at: 1.3 });
        front(d, { at: [256, 196], pose: 'stand', look: 'adult', height: 84, start: 1.6 });
        label(d, [256, 92], cap('MLA', 'विधायक'), { size: 14, at: 1.9 });
        d.rect([26, 60], [294, 206], { role: 'primary', stroke: 2, dash: true, at: 2.3 });
        label(d, [160, 44], cap('Panchayat Samiti', 'पंचायत समिति'), { size: 16, at: 2.5, role: 'primary' });
      },
      ['sarpanch', 'election'],
    ),
    step(
      'plans',
      cap('The Panchayat Samiti collects the development plans of all Gram Panchayats and sends them on to the district or state level.', 'पंचायत समिति सभी ग्राम पंचायतों की विकास योजनाएँ एकत्रित करके उन्हें क्रमशः जिला या राज्य स्तर पर प्रस्तुत करती है।'),
      d => {
        [56, 116, 176].forEach((x, i) => {
          thing(d, 'paper', { at: [x, 190], size: 16, start: i * 0.3 });
          arrow(d, [x, 170], [x + (116 - x) * 0.6, 136], { at: 0.9 + i * 0.15 });
        });
        box(d, [116, 116], 150, 32, TIERS[1]!, { at: 1.4, role: 'primary' });
        arrow(d, [194, 116], [228, 80], { at: 2.2 });
        box(d, [250, 60], 90, 34, cap('District / State', 'जिला / राज्य'), { at: 2.6 });
      },
      ['plan', 'district', 'state government'],
      chk(
        cap('What does the Panchayat Samiti do with the Gram Panchayats’ plans?', 'पंचायत समिति ग्राम पंचायतों की योजनाओं का क्या करती है?'),
        [cap('Collects them and sends them up', 'एकत्र करके ऊपर भेजती है'), cap('Throws them away', 'फेंक देती है'), cap('Keeps them secret', 'छिपाकर रखती है')],
        0,
        cap('It gathers the plans and presents them at the district or state level.', 'वह योजनाएँ एकत्र कर जिला या राज्य स्तर पर प्रस्तुत करती है।'),
      ),
    ),
    step(
      'roads',
      cap('It helps get funds for schemes like the Pradhan Mantri Gram Sadak Yojana, which builds all-weather roads in villages.', 'वह प्रधानमंत्री ग्राम सड़क योजना जैसी योजनाओं के लिए धनराशि दिलाने में मदद करती है, जिससे गाँवों में बारहमासी सड़कें बनती हैं।'),
      d => {
        thing(d, 'rain', { at: [80, 54], size: 22, start: 0 });
        thing(d, 'sun', { at: [240, 54], size: 18, start: 0.3 });
        ground(d);
        village(d, 60, 196, 26, 0.6);
        d.poly([[110, 196], [290, 196], [290, 176], [110, 176]], { role: 'ink', stroke: 2.5, at: 1.2 });
        d.line([118, 186], [284, 186], { role: 'grid', stroke: 2, dash: true, at: 1.6 });
        label(d, [200, 150], cap('All-weather road', 'बारहमासी सड़क'), { size: 15, at: 2, role: 'primary' });
      },
      ['road', 'village'],
    ),
  ],
};

const SEATS = 12;
const reservation: Lesson = {
  id: 'social-ch11-reservation',
  section: 'samiti-parishad',
  title: cap('Seats for everyone', 'सबके लिए स्थान'),
  steps: [
    step(
      'deprived',
      cap('All three levels have special rules so that deprived groups, such as Scheduled Castes and Scheduled Tribes, are heard.', 'तीनों स्तरों पर विशेष नियम हैं ताकि अनुसूचित जाति और अनुसूचित जनजाति जैसे वंचित वर्गों की समस्याएँ सुनी जा सकें।'),
      d => {
        ground(d);
        crowd(d, [52, 92, 132, 172], { height: 76, pose: 'wave', looks: ['adult', 'woman'] });
        arrow(d, [196, 140], [228, 140], { at: 1.2 });
        glyph(d, G.office, { at: [262, 150], size: 30, start: 1.5 });
        label(d, [160, 52], cap('Every voice is heard', 'सबकी बात सुनी जाए'), { size: 16, at: 2, role: 'primary' });
      },
      ['reservation', 'scheduled caste', 'scheduled tribes'],
    ),
    step(
      'women',
      cap(`One-third of the seats are reserved for women. Of ${SEATS} seats, ${womenSeats(SEATS)} are for women.`, `इन संस्थाओं में एक-तिहाई सीटें महिलाओं के लिए आरक्षित हैं। ${SEATS} सीटों में से ${womenSeats(SEATS)} महिलाओं के लिए हैं।`),
      d => {
        const w = womenSeats(SEATS);
        Array.from({ length: SEATS }, (_, i) => i).forEach(i => {
          const c: Pt = [52 + (i % 6) * 43, 76 + Math.floor(i / 6) * 76];
          const women = i % 3 === 0;
          glyph(d, SEAT, { at: c, size: 16, start: i * 0.15, role: women ? 'primary' : 'ink' });
          if (women) {
            d.rect([c[0] - 21, c[1] - 21], [c[0] + 21, c[1] + 21], { role: 'primary', stroke: 2.5, dash: true, at: 2 + i * 0.05 });
            label(d, [c[0], c[1] + 32], cap('W', 'म'), { size: 13, at: 2.2, role: 'primary' });
          }
        });
        label(d, [160, 214], cap(`${w} of ${SEATS} seats: women`, `${SEATS} में से ${w} सीटें: महिलाएँ`), { size: 15, at: 3, role: 'primary' });
      },
      ['reservation', 'woman female'],
      chk(
        cap(`A panchayat has ${SEATS} seats. How many are reserved for women?`, `एक पंचायत में ${SEATS} सीटें हैं। कितनी महिलाओं के लिए आरक्षित हैं?`),
        [cap(String(womenSeats(SEATS)), String(womenSeats(SEATS))), cap(String(SEATS / 2), String(SEATS / 2)), cap(String(SEATS / 3 - 1), String(SEATS / 3 - 1))],
        0,
        cap(`One-third of ${SEATS} is ${womenSeats(SEATS)}.`, `${SEATS} का एक-तिहाई ${womenSeats(SEATS)} है।`),
      ),
    ),
    step(
      'states',
      cap('The shape of Panchayati Raj differs from state to state, because states make the rules. But the aim is the same: villagers take part.', 'पंचायती राज संस्थाओं का गठन राज्य-दर-राज्य भिन्न है, क्योंकि उन पर राज्यों का अधिकार है। पर लक्ष्य समान है: ग्रामवासियों की भागीदारी।'),
      d => {
        const NAMES = [cap('State A', 'राज्य क'), cap('State B', 'राज्य ख'), cap('State C', 'राज्य ग')];
        [70, 160, 250].forEach((x, i) => {
          const bw = 64 + i * 8;
          const tw = 14 + i * 10;
          d.poly([[x - tw / 2, 56], [x + tw / 2, 56], [x + bw / 2, 140], [x - bw / 2, 140]], { role: 'ink', stroke: 2, at: i * 0.8 });
          [84, 112].forEach((y, j) => {
            const w = tw + ((bw - tw) * (y - 56)) / 84;
            d.line([x - w / 2, y], [x + w / 2, y], { role: 'ink', stroke: 1.5, at: i * 0.8 + 0.2 + j * 0.1 });
          });
          label(d, [x, 156], NAMES[i]!, { size: 14, at: i * 0.8 + 0.4 });
        });
        label(d, [160, 194], cap('Different shapes, same aim', 'अलग गठन, एक लक्ष्य'), { size: 16, at: 2.6, role: 'primary' });
      },
      ['panchayat raj', 'state government'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Arthashastra.

const arthashastra: Lesson = {
  id: 'social-ch11-arthashastra',
  section: 'arthashastra',
  title: cap('Kautilya’s plan of villages', 'कौटिल्य की प्रशासनिक योजना'),
  steps: [
    step(
      'book',
      cap(`The Arthashastra is an old book on governance. Kautilya (also called Chanakya) wrote it about ${FACTS.arthashastra.yearsAgo} years ago.`, `‘अर्थशास्त्र’ शासन पर एक प्राचीन ग्रंथ है। इसे लगभग ${FACTS.arthashastra.yearsAgo} वर्ष पहले ‘कौटिल्य’ (चाणक्य) ने लिखा था।`),
      d => {
        thing(d, 'book', { at: [100, 110], size: 50, start: 0 });
        label(d, [100, 180], cap('Arthashastra', 'अर्थशास्त्र'), { size: 18, at: 0.8, role: 'primary' });
        front(d, { at: [236, 196], pose: 'sitCrossed', look: 'adult', height: 100, start: 1.2 });
        label(d, [236, 70], cap('Kautilya', 'कौटिल्य'), { size: 16, at: 1.8 });
      },
      ['history', 'book', 'king'],
    ),
    step(
      'plan',
      cap('Kautilya said: set up a centre for every 10, 100, 400 and 800 villages. It is like our levels today.', 'कौटिल्य ने कहा: हर 10, 100, 400 और 800 गाँवों पर एक केंद्र स्थापित करो। यह आज के स्तरों जैसा है।'),
      d => {
        const max = KAUTILYA[KAUTILYA.length - 1]!.villages;
        KAUTILYA.forEach((k, i) => {
          const y = 52 + i * 44;
          const w = Math.max(10, (k.villages / max) * 150);
          d.rect([128, y - 13], [128 + w, y + 13], { role: i === 1 ? 'primary' : 'ink', stroke: 2, at: i * 0.9, fill: 'tint', fillOpacity: 0.12 });
          label(d, [74, y], k.name, { size: 15, at: i * 0.9 + 0.2, width: 96 });
          d.text([128 + w + 6, y + 5], String(k.villages), { size: 15, at: i * 0.9 + 0.3, anchor: 'start', role: 'primary' });
        });
        label(d, [200, 222], cap('villages for each centre', 'हर केंद्र के गाँव'), { size: 13, at: 3.8 });
      },
      ['history', 'village', 'district'],
      chk(
        cap('In Kautilya’s plan, a karvatika (district centre) was for how many villages?', 'कौटिल्य की योजना में ‘करवाटिका’ (जिला मुख्यालय) कितने गाँवों पर थी?'),
        KAUTILYA.map(k => cap(String(k.villages), String(k.villages))).slice(0, 3),
        1,
        cap('One karvatika for every 100 villages.', 'हर 100 गाँवों पर एक करवाटिका।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Taking part.

const takePart: Lesson = {
  id: 'social-ch11-take-part',
  section: 'take-part',
  title: cap('You can take part', 'तुम भी भाग ले सकते हो'),
  steps: [
    step(
      'letter',
      cap('Plastic bags lie by the village road. You can write a letter to the sarpanch about it.', 'गाँव की सड़क के किनारे प्लास्टिक की थैलियाँ पड़ी हैं। तुम इस पर सरपंच को पत्र लिख सकते हो।'),
      d => {
        ground(d);
        glyph(d, G.road, { at: [80, 172], size: 30, start: 0 });
        [60, 92, 112].forEach((x, i) => d.poly([[x - 6, 186 - (i % 2) * 6], [x + 6, 186 - (i % 2) * 6], [x + 4, 196], [x - 4, 196]], { role: 'accent', stroke: 2, at: 0.6 + i * 0.2 }));
        writer(d, 160, 1.2);
        thing(d, 'paper', { at: [196, 120], size: 14, start: 1.6 });
        arrow(d, [214, 120], [236, 120], { at: 2 });
        front(d, { at: [266, 196], pose: 'namaste', look: 'woman', height: 96, start: 2.3 });
        label(d, [266, 70], cap('Sarpanch', 'सरपंच'), { size: 14, at: 2.6 });
      },
      ['letter', 'plastic', 'sarpanch'],
    ),
    step(
      'crossing',
      cap('The school is on a highway and crossing is hard. The panchayat can help, for example with a zebra crossing.', 'विद्यालय राजमार्ग पर है और सड़क पार करना कठिन है। पंचायत मदद कर सकती है, जैसे ज़ेबरा क्रॉसिंग बनवाकर।'),
      d => {
        d.rect([30, 104], [290, 164], { role: 'ink', stroke: 2.5, at: 0 });
        d.line([34, 134], [286, 134], { role: 'grid', stroke: 2, dash: true, at: 0.3 });
        [140, 156, 172, 188].forEach((x, i) => d.rect([x, 108], [x + 8, 160], { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 0.5, at: 1 + i * 0.2 }));
        thing(d, 'school', { at: [164, 96], size: 24, start: 0.6 });
        glyph(d, G.car, { at: [66, 134], size: 18, start: 1.8 });
        crowd(d, [124, 210], { y: 206, height: 34, at: 2.2, looks: ['boy', 'girl'] });
        label(d, [258, 44], cap('Zebra crossing', 'ज़ेबरा क्रॉसिंग'), { size: 13, at: 2.6, width: 90 });
      },
      ['zebra crossing', 'highway', 'school'],
    ),
    step(
      'both',
      cap('In Panchayati Raj, democracy works in two ways: people take part directly, and they elect representatives.', 'पंचायती राज में लोकतंत्र दो तरह से कार्य करता है: जनता की प्रत्यक्ष भागीदारी से और निर्वाचित प्रतिनिधियों द्वारा।'),
      d => {
        box(d, [86, 54], 130, 34, cap('Take part directly', 'प्रत्यक्ष भागीदारी'), { at: 0, role: 'primary' });
        box(d, [234, 54], 130, 34, cap('Elect representatives', 'निर्वाचित प्रतिनिधि'), { at: 0.8 });
        ground(d);
        crowd(d, [46, 86, 126], { height: 70, at: 1.4, pose: 'wave' });
        iconLabel(d, G.ballot, [234, 140], 28, cap('Vote', 'मतदान'), { at: 2 });
      },
      ['democracy', 'vote', 'citizen'],
      chk(
        cap('Which two ways does democracy work in Panchayati Raj?', 'पंचायती राज में लोकतंत्र किन दो तरीकों से कार्य करता है?'),
        [cap('Taking part and electing', 'भागीदारी और चुनाव'), cap('Only a king', 'केवल राजा'), cap('Only courts', 'केवल न्यायालय')],
        0,
        cap('People take part directly and through elected members.', 'जनता सीधे भाग लेती है और चुने गए सदस्यों द्वारा भी।'),
      ),
    ),
  ],
};

/** A child with a pencil (writing a letter). */
function writer(d: Draw, x: number, at: number): void {
  front(d, { at: [x, 196], pose: 'stand', look: 'girl', height: 80, start: at });
  thing(d, 'pencil', { at: [x + 18, 150], size: 12, start: at + 0.2 });
}

export const CHAPTER_11: Chapter = {
  subject: 'social',
  number: 11,
  topicId: 'class6.social.11',
  title: { en: 'Grassroots Democracy – Part 2: Local Government in Rural Areas', hi: 'आधारभूत लोकतंत्र — भाग 2: ग्रामीण क्षेत्रों में स्थानीय सरकार' },
  sections: SECTIONS,
  lessons: [
    villages,
    laxmanpur,
    panchayat,
    tiers,
    works,
    gramSabha,
    sarpanch,
    modelSarpanch,
    hiwareBazar,
    helpers,
    balPanchayat,
    sikkim,
    balSansad,
    samiti,
    reservation,
    arthashastra,
    takePart,
  ],
};

