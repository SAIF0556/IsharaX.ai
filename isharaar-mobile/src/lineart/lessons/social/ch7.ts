/**
 * Class 6 Social Science, chapter 7: India's Cultural Roots (भारत की सांस्कृतिक जड़ें). Book: Class_6_Books/SST/fhes107.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch7-`. Test: __tests__/lineart/social/chapter7.test.ts.
 *
 * The book has no numbered sections, so every section's ref is "7". The stories (Shvetaketu, Nachiketa,
 * Gargi, the monkey king, Rohineya) are retold in a sentence or two per picture; nothing is quoted at length.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { numberLine } from '@/lineart/gen/numberline';
import {
  arrow,
  banyan,
  boxLabel,
  bubble,
  cap,
  cave,
  chariot,
  cloth,
  crossOut,
  crown,
  fire,
  hub,
  label,
  link,
  monkey,
  pick,
  scroll,
  seedOpen,
  tick,
} from '@/lineart/gen/social/ch7-9-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The book's facts that pictures and checks use. */
export const FACTS = {
  vedas: [cap('Rigveda', 'ऋग्वेद'), cap('Yajurveda', 'यजुर्वेद'), cap('Samaveda', 'सामवेद'), cap('Atharvaveda', 'अथर्ववेद')],
  /** Generations over which the hymns were passed on by mouth. */
  generations: [100, 200] as const,
  unescoYear: 2008,
  /** The Rigveda lists more than this many janas. */
  janas: 30,
  /** Years Shvetaketu spent at the gurukul. */
  gurukulYears: 12,
  buddhaBirth: -560,
  buddhaSights: 29,
  mahaviraLeaves: 30,
  mahaviraSearch: 12,
  tribes2011: 705,
  tribalMillions: 104,
  todaPeaks: 30,
  /** Timeline of the book (page 108): years, BCE negative; "1 CE" is drawn at 0. */
  timeline: { min: -1500, max: 500, step: 500 },
};

/** Mahavira's age when he gained knowledge. */
export const mahaviraKnowledgeAge = FACTS.mahaviraLeaves + FACTS.mahaviraSearch;

const SECTIONS = [
  { id: 'roots', title: cap('Many roots, one tree', 'अनेक जड़ें, एक वृक्ष'), ref: '7' },
  { id: 'vedas', title: cap('The Vedas and Vedic culture', 'वेद और वैदिक संस्कृति'), ref: '7' },
  { id: 'buddhism', title: cap('Buddhism', 'बौद्ध मत'), ref: '7' },
  { id: 'jainism', title: cap('Jainism', 'जैन मत'), ref: '7' },
  { id: 'many-schools', title: cap('Many schools, shared ideas', 'अनेक मत, समान संकल्पनाएँ'), ref: '7' },
  { id: 'folk-tribal', title: cap('Folk and tribal roots', 'लोक और जनजातीय जड़ें'), ref: '7' },
];

// ---------------------------------------------------------------------------------------------------
// Small drawing helpers for this chapter.

const BRANCHES: Array<{ p: Pt; t: Bi }> = [
  { p: [62, 106], t: cap('Art', 'कला') },
  { p: [92, 70], t: cap('Literature', 'साहित्य') },
  { p: [126, 40], t: cap('Science', 'विज्ञान') },
  { p: [196, 40], t: cap('Medicine', 'चिकित्सा') },
  { p: [230, 70], t: cap('Governance', 'शासन') },
  { p: [258, 106], t: cap('Religion', 'धर्म') },
];

/** The chapter's tree: roots, one trunk, many branches. */
function cultureTree(d: Draw, o: { labels?: boolean; roots?: Bi; trunk?: Bi } = {}): void {
  const gy = 170;
  d.line([36, gy], [284, gy], { role: 'grid', stroke: 2, at: 0 });
  d.poly([[150, gy], [153, 120], [167, 120], [170, gy]], { role: 'ink', stroke: 3, at: 0.1, dur: 0.6 });
  ([[96, 204], [132, 210], [188, 210], [224, 204]] as Pt[]).forEach((r, i) => {
    d.path([[160, gy], [(160 + r[0]) / 2, gy + 14], r], { role: 'accent', stroke: 3, at: 0.5 + i * 0.1, dur: 0.4 });
  });
  BRANCHES.forEach((b, i) => {
    d.line([160, 124], [b.p[0], b.p[1] + 12], { role: 'primary', stroke: 3, at: 0.9 + i * 0.1, dur: 0.4 });
  });
  if (o.labels) {
    BRANCHES.forEach((b, i) => boxLabel(d, b.p, b.t, { size: 12, at: 1.8 + i * 0.35 }));
  } else {
    BRANCHES.forEach((b, i) => d.circle(b.p, 8, { role: 'primary', fill: 'primary', fillOpacity: 0.3, at: 1.6 + i * 0.1 }));
  }
  if (o.trunk) {
    boxLabel(d, [112, 146], o.trunk, { size: 12, at: 4.2, role: 'primary', fill: 'tint' });
    arrow(d, [138, 146], [148, 146], { at: 4.4, role: 'primary', stroke: 2 });
  }
  if (o.roots) {
    boxLabel(d, [264, 196], o.roots, { size: 12, at: 4.2, role: 'accent' });
  }
}

/** A row of small people, left to right. */
function people(d: Draw, xs: readonly number[], o: { y?: number; height?: number; at?: number; every?: number; pose?: 'stand' | 'walk' | 'say' | 'wave' } = {}): void {
  xs.forEach((x, i) =>
    person(d, { at: [x, o.y ?? 196], pose: o.pose ?? 'stand', look: i % 2 ? 'girl' : 'boy', height: o.height ?? 60, start: (o.at ?? d.t) + i * (o.every ?? 0.2) }),
  );
}

const sitting = (d: Draw, x: number, h = 70, at?: number, look: 'boy' | 'girl' | 'adult' | 'woman' = 'boy'): void => {
  front(d, { at: [x, 196], pose: 'sitCrossed', height: h, start: at, look });
};

const crowned = (d: Draw, x: number, h: number, at: number, facing: 'left' | 'right' = 'right', pose: 'stand' | 'say' | 'point' | 'wave' = 'stand'): void => {
  person(d, { at: [x, 196], pose, look: 'adult', height: h, start: at, facing });
  glyph(d, crown, { at: [x + (facing === 'left' ? 4 : -4), 196 - h * 1.25 - 6], size: 10, start: at + 0.3 });
};

// ---------------------------------------------------------------------------------------------------
// Lessons.

const tree: Lesson = {
  id: 'social-ch7-tree',
  section: 'roots',
  title: cap('Culture is like a tree', 'संस्कृति एक वृक्ष जैसी'),
  steps: [
    step(
      'tree',
      cap(
        'Indian culture is thousands of years old. It is like an ancient tree: many roots, one trunk, many branches.',
        'भारतीय संस्कृति हजारों वर्ष पुरानी है। यह एक प्राचीन वृक्ष जैसी है: अनेक जड़ें, एक तना, अनेक शाखाएँ।',
      ),
      d => cultureTree(d),
      ['tree', 'branch', 'cultural heritage'],
    ),
    step(
      'branches',
      cap(
        'Look at the branches: art, literature, science, medicine, governance, religion. All grow from the same trunk.',
        'शाखाएँ देखो: कला, साहित्य, विज्ञान, चिकित्सा, शासन, धर्म। सभी एक ही तने से निकलती हैं।',
      ),
      d => cultureTree(d, { labels: true }),
      ['branch', 'science'],
    ),
    step(
      'roots',
      cap(
        'The roots feed the trunk. Some roots of Indian culture go back to the Harappan (Sindhu-Sarasvati) civilisation.',
        'जड़ें तने को पोषण देती हैं। भारतीय संस्कृति की कुछ जड़ें हड़प्पा (सिंधु-सरस्वती) सभ्यता तक जाती हैं।',
      ),
      d => cultureTree(d, { labels: true, roots: cap('Harappa', 'हड़प्पा'), trunk: cap('trunk', 'तना') }),
      ['tree', 'traditions'],
      pick(
        cap('What feeds the trunk of the tree?', 'वृक्ष के तने को पोषण कौन देता है?'),
        [cap('The roots', 'जड़ें'), cap('The branches', 'शाखाएँ'), cap('The leaves', 'पत्तियाँ')],
        cap('The roots', 'जड़ें'),
        cap('The book says the roots feed one common trunk.', 'पुस्तक कहती है: जड़ें एक सामान्य तने को पोषण देती हैं।'),
      ),
    ),
  ],
};

const vedas: Lesson = {
  id: 'social-ch7-vedas',
  section: 'vedas',
  title: cap('What are the Vedas?', 'वेद क्या हैं?'),
  steps: [
    step(
      'word',
      cap("The word 'Veda' comes from 'vid'. 'Vid' means knowledge, as in the word 'vidya'.", "'वेद' शब्द 'विद्' से आया है। 'विद्' का अर्थ है ज्ञान, जैसे 'विद्या' में।"),
      d => {
        const a = boxLabel(d, [70, 110], cap('vid', 'विद्'), { size: 20, at: 0.2 });
        const b = boxLabel(d, [160, 110], cap('knowledge', 'ज्ञान'), { size: 20, at: 1.2, role: 'primary' });
        const c = boxLabel(d, [255, 110], cap('Veda', 'वेद'), { size: 20, at: 2.2 });
        link(d, a, b, { at: 0.8 });
        link(d, b, c, { at: 1.8 });
        thing(d, 'book', { at: [160, 170], size: 20, start: 2.8 });
      },
      ['vedas', 'knowledge'],
    ),
    step(
      'four',
      cap(
        'There are four Vedas: Rigveda, Yajurveda, Samaveda and Atharvaveda. They are the oldest texts of India.',
        'चार वेद हैं: ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद। ये भारत के सबसे प्राचीन ग्रंथ हैं।',
      ),
      d => {
        FACTS.vedas.forEach((v, i) => {
          const x = 52 + i * 72;
          glyph(d, scroll, { at: [x, 100], size: 26, start: 0.2 + i * 0.6 });
          label(d, [x, i % 2 ? 164 : 140], v, { size: 13, at: 0.5 + i * 0.6 });
        });
        label(d, [160, 196], cap('4 Vedas', '4 वेद'), { size: 18, at: 3, role: 'primary' });
      },
      ['rigveda', 'yajur veda', 'sama veda', 'atharva veda'],
      pick(
        cap('How many Vedas are there?', 'वेद कितने हैं?'),
        [String(FACTS.vedas.length - 1), String(FACTS.vedas.length), String(FACTS.vedas.length + 2)].map(s => cap(s, s)),
        cap(String(FACTS.vedas.length), String(FACTS.vedas.length)),
        cap('Rigveda, Yajurveda, Samaveda and Atharvaveda: four Vedas.', 'ऋग्वेद, यजुर्वेद, सामवेद और अथर्ववेद: चार वेद।'),
      ),
    ),
  ],
};

const oral: Lesson = {
  id: 'social-ch7-oral',
  section: 'vedas',
  title: cap('Learned by heart', 'मौखिक परंपरा'),
  steps: [
    step(
      'recite',
      cap(
        'The Vedas have thousands of hymns (richas). They were not written down. A teacher said them aloud and students learned them by heart.',
        'वेदों में हजारों ऋचाएँ हैं। ये लिखी नहीं गई थीं। गुरु इन्हें बोलते थे और शिष्य इन्हें याद करते थे।',
      ),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'adult', height: 110, start: 0.2 });
        sitting(d, 190, 72, 0.6);
        sitting(d, 250, 72, 0.8, 'girl');
        bubble(d, [140, 60], cap('hymn...', 'ऋचा...'), [100, 98], { at: 1.4, size: 16 });
        bubble(d, [235, 72], cap('hymn...', 'ऋचा...'), [220, 112], { at: 2.6, size: 16 });
      },
      ['hymn', 'vedas', 'teacher', 'disciple'],
    ),
    step(
      'generations',
      cap(
        'The hymns passed from one generation to the next for 100 to 200 generations, almost without change.',
        'ये ऋचाएँ 100 से 200 पीढ़ियों तक एक पीढ़ी से अगली पीढ़ी को, लगभग बिना बदले, पहुँचीं।',
      ),
      d => {
        ground(d);
        const xs = [44, 102, 160, 218, 276];
        xs.forEach((x, i) => {
          person(d, { at: [x, 196], pose: 'say', look: i % 2 ? 'woman' : 'adult', height: 80, start: i * 0.6 });
          if (i < xs.length - 1) {
            arrow(d, [x + 14, 100], [(xs[i + 1] ?? 0) - 14, 100], { at: i * 0.6 + 0.4, role: 'primary' });
          }
        });
        label(d, [160, 52], cap(`${FACTS.generations[0]} to ${FACTS.generations[1]} generations`, `${FACTS.generations[0]} से ${FACTS.generations[1]} पीढ़ियाँ`), { size: 16, at: 3.2, role: 'primary' });
      },
      ['vedas', 'traditions'],
      pick(
        cap('How were the Vedic hymns kept for so long?', 'वैदिक ऋचाएँ इतने समय तक कैसे बचीं?'),
        [cap('Learned by heart, said aloud', 'याद करके, बोलकर'), cap('Written on palm leaves', 'ताड़-पत्र पर लिखकर'), cap('Carved on stone', 'पत्थर पर खोदकर')],
        cap('Learned by heart, said aloud', 'याद करके, बोलकर'),
        cap('They were not written; they were passed on by mouth.', 'ये लिखी नहीं गईं; ये मौखिक रूप से आगे पहुँचीं।'),
      ),
    ),
    step(
      'unesco',
      cap(
        `In ${FACTS.unescoYear}, UNESCO honoured this careful way of reciting the Vedas as a heritage of all humanity.`,
        `${FACTS.unescoYear} में यूनेस्को ने वेद-पाठ की इस परंपरा को मानवता की अमूर्त विरासत के रूप में मान्यता दी।`,
      ),
      d => {
        thing(d, 'globe', { at: [90, 110], size: 40, start: 0.2 });
        thing(d, 'star', { at: [200, 90], size: 26, start: 0.8 });
        label(d, [220, 140], cap(String(FACTS.unescoYear), String(FACTS.unescoYear)), { size: 22, at: 1.2, role: 'primary' });
        label(d, [220, 172], cap('UNESCO', 'यूनेस्को'), { size: 16, at: 1.6 });
      },
      ['cultural heritage', 'विरासत'],
    ),
  ],
};

const DEVAS: Array<{ p: Pt; t: Bi }> = [
  { p: [60, 50], t: cap('Indra', 'इंद्र') },
  { p: [130, 40], t: cap('Agni', 'अग्नि') },
  { p: [200, 40], t: cap('Varuna', 'वरुण') },
  { p: [266, 50], t: cap('Usha', 'उषा') },
];

const oneTruth: Lesson = {
  id: 'social-ch7-one-truth',
  section: 'vedas',
  title: cap('Truth is one', 'सत्य एक है'),
  steps: [
    step(
      'rishis',
      cap(
        'Rishis and rishikas made the hymns in an early form of Sanskrit. The hymns speak to devas like Indra, Agni, Varuna and Usha.',
        'ऋषियों और ऋषिकाओं ने संस्कृत के प्रारंभिक रूप में ऋचाएँ रचीं। ये इंद्र, अग्नि, वरुण, उषा जैसे देवों को संबोधित हैं।',
      ),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'say', look: 'adult', height: 100, start: 0.2 });
        person(d, { at: [210, 196], pose: 'say', look: 'woman', height: 96, facing: 'left', start: 0.5 });
        label(d, [110, 212], cap('rishi', 'ऋषि'), { size: 13, at: 0.8 });
        label(d, [210, 212], cap('rishika', 'ऋषिका'), { size: 13, at: 0.9 });
        DEVAS.forEach((g, i) => boxLabel(d, g.p, g.t, { size: 13, at: 1.4 + i * 0.4 }));
      },
      ['hymn', 'deity'],
    ),
    step(
      'one',
      cap(
        "A famous hymn says 'ekam sat vipra bahudha vadanti': the truth is one, but the wise give it many names.",
        "एक प्रसिद्ध ऋचा कहती है 'एकं सत् विप्रा बहुधा वदन्ति': परम सत्य एक ही है, मनीषी इसे अनेक नाम देते हैं।",
      ),
      d => {
        hub(d, [160, 120], cap('One truth', 'एक सत्य'), [
          { p: [62, 54], t: cap('Indra', 'इंद्र') },
          { p: [258, 54], t: cap('Agni', 'अग्नि') },
          { p: [62, 186], t: cap('Varuna', 'वरुण') },
          { p: [258, 186], t: cap('Usha', 'उषा') },
        ], { outward: false, at: 0.2 });
      },
      ['truth', 'rigveda'],
      pick(
        cap("What does 'ekam sat...' say?", "'एकं सत्...' क्या कहता है?"),
        [cap('Truth is one, with many names', 'सत्य एक है, नाम अनेक'), cap('There are many truths', 'सत्य अनेक हैं'), cap('Only Agni is true', 'केवल अग्नि सत्य हैं')],
        cap('Truth is one, with many names', 'सत्य एक है, नाम अनेक'),
        cap('The wise call the one truth by many names.', 'मनीषी एक ही सत्य को अनेक नाम देते हैं।'),
      ),
    ),
    step(
      'together',
      cap(
        "The last hymns of the Rigveda ask for unity: 'Let us walk together, speak together; let our minds be one.'",
        "ऋग्वेद के अंतिम मंत्र एकता का आह्वान करते हैं: 'साथ मिलकर चलें, साथ मिलकर बोलें, एक हो हमारा मन।'",
      ),
      d => {
        ground(d);
        [60, 120, 180, 240].forEach((x, i) => person(d, { at: [x, 196], pose: 'walk', phase: i * 0.25, look: i % 2 ? 'woman' : 'adult', height: 96, start: i * 0.3 }));
        label(d, [160, 60], cap('Walk together', 'साथ मिलकर चलें'), { size: 18, at: 1.6, role: 'primary' });
      },
      ['rigveda', 'prayer'],
    ),
  ],
};

const society: Lesson = {
  id: 'social-ch7-vedic-society',
  section: 'vedas',
  title: cap('Vedic society', 'वैदिक समाज'),
  steps: [
    step(
      'janas',
      cap(
        `Early Vedic society was made of janas: large groups of people. The Rigveda names more than ${FACTS.janas}, like Bharata, Puru and Kuru.`,
        `प्रारंभिक वैदिक समाज जनों (लोगों के बड़े समूह) में बँटा था। ऋग्वेद में ${FACTS.janas} से अधिक जनों के नाम हैं, जैसे भरत, पुरु, कुरु।`,
      ),
      d => {
        ground(d);
        [cap('Bharata', 'भरत'), cap('Puru', 'पुरु'), cap('Kuru', 'कुरु')].forEach((n, g) => {
          const cx = 66 + g * 94;
          people(d, [cx - 22, cx, cx + 22], { height: 56, at: 0.3 + g * 0.8 });
          d.circle([cx, 166], 44, { role: 'grid', stroke: 2, dash: true, at: 0.6 + g * 0.8 });
          boxLabel(d, [cx, 104], n, { size: 14, at: 0.9 + g * 0.8 });
        });
        label(d, [160, 46], cap(`More than ${FACTS.janas} janas`, `${FACTS.janas} से अधिक जन`), { size: 16, at: 3, role: 'primary' });
      },
      ['rigveda', 'community'],
      pick(
        cap('What was a jana?', 'जन क्या था?'),
        [cap('A large group of people', 'लोगों का बड़ा समूह'), cap('A king', 'एक राजा'), cap('A hymn', 'एक ऋचा')],
        cap('A large group of people', 'लोगों का बड़ा समूह'),
        cap('A jana means a large group of people.', 'जन का अर्थ है लोगों का बड़ा समूह।'),
      ),
    ),
    step(
      'sabha',
      cap(
        'Little is known about how janas were ruled. The Vedas use the words raja (ruler), sabha and samiti. Sabha and samiti mean people meeting together.',
        'जनों का शासन कैसे चलता था, यह कम ज्ञात है। वेदों में राजा, सभा और समिति शब्द हैं। सभा और समिति सामूहिकता बताते हैं।',
      ),
      d => {
        ground(d);
        crowned(d, 60, 100, 0.2);
        label(d, [60, 214], cap('raja', 'राजा'), { size: 13, at: 0.6 });
        [150, 196, 242].forEach((x, i) => sitting(d, x, 62, 1 + i * 0.2, i === 1 ? 'woman' : 'adult'));
        d.rect([118, 116], [274, 204], { role: 'primary', dash: true, stroke: 2, at: 1.8 });
        label(d, [196, 100], cap('sabha / samiti', 'सभा / समिति'), { size: 15, at: 2.2, role: 'primary' });
      },
      ['king', 'community'],
    ),
    step(
      'work',
      cap(
        'Vedic texts name many kinds of work: farmer, weaver, potter, carpenter, healer, dancer, barber and priest.',
        'वैदिक ग्रंथों में अनेक व्यवसाय हैं: किसान, बुनकर, कुम्हार, बढ़ई, शिल्पकार, आरोग्यकर्ता, नर्तक, नाई, पुजारी।',
      ),
      d => {
        ground(d);
        person(d, { at: [52, 196], pose: 'dig', look: 'adult', height: 84, start: 0.2 });
        label(d, [52, 214], cap('farmer', 'किसान'), { size: 13, at: 0.5 });
        glyph(d, cloth, { at: [122, 150], size: 26, start: 0.9 });
        person(d, { at: [122, 196], pose: 'hold', look: 'woman', height: 80, start: 0.8 });
        label(d, [126, 214], cap('weaver', 'बुनकर'), { size: 13, at: 1.1 });
        person(d, { at: [190, 196], pose: 'squat', look: 'adult', height: 84, start: 1.4 });
        thing(d, 'pot', { at: [218, 180], size: 14, start: 1.6 });
        label(d, [200, 214], cap('potter', 'कुम्हार'), { size: 13, at: 1.7 });
        front(d, { at: [270, 196], pose: 'armsOut', height: 84, start: 2, look: 'girl' });
        label(d, [270, 214], cap('dancer', 'नर्तकी'), { size: 13, at: 2.3 });
      },
      ['farmer', 'weaver', 'carpenter', 'barber'],
    ),
  ],
};

const TL = FACTS.timeline;
const yearLabel = (v: number): Bi => (v < 0 ? cap(`${-v}`, `${-v}`) : cap(v === 0 ? '1' : `${v}`, v === 0 ? '1' : `${v}`));
const era = (v: number): Bi => (v < 0 ? cap('BCE', 'सा.सं.पू.') : cap('CE', 'सा.सं.'));

function timelineBase(d: Draw): ReturnType<typeof numberLine> {
  const nl = numberLine(d, { min: TL.min, max: TL.max, step: TL.step, x0: 40, x1: 280, y: 120, size: 13, label: yearLabel, at: 0 });
  for (let v = TL.min; v <= TL.max; v += TL.step) {
    label(d, [nl.at(v)[0], 160], era(v), { size: 11, at: 0.5 });
  }
  return nl;
}

const timeline: Lesson = {
  id: 'social-ch7-timeline',
  section: 'vedas',
  title: cap('A timeline of ideas', 'विचारों की समयरेखा'),
  steps: [
    step(
      'line',
      cap(
        'Look at the timeline. Years before 1 CE are BCE (सा.सं.पू.). A bigger BCE number is older. CE (सा.सं.) years count up from 1.',
        'समयरेखा देखो। 1 सा.सं. से पहले के वर्ष सा.सं.पू. हैं। सा.सं.पू. में बड़ी संख्या अधिक पुरानी है। सा.सं. के वर्ष 1 से आगे बढ़ते हैं।',
      ),
      d => {
        const nl = timelineBase(d);
        arrow(d, [nl.at(-250)[0], 60], [nl.at(-1250)[0], 60], { at: 1.4, role: 'accent' });
        label(d, [nl.at(-750)[0], 46], cap('older', 'अधिक पुराना'), { size: 13, at: 1.8 });
        arrow(d, [nl.at(100)[0], 60], [nl.at(450)[0], 60], { at: 2.2, role: 'primary' });
        label(d, [nl.at(275)[0], 46], cap('later', 'बाद में'), { size: 13, at: 2.5 });
      },
      ['timeline'],
      pick(
        cap('Which year is older?', 'कौन-सा वर्ष अधिक पुराना है?'),
        [cap('1000 BCE', '1000 सा.सं.पू.'), cap('500 BCE', '500 सा.सं.पू.')],
        -1000 < -500 ? cap('1000 BCE', '1000 सा.सं.पू.') : cap('500 BCE', '500 सा.सं.पू.'),
        cap('In BCE, the bigger number is further back in time.', 'सा.सं.पू. में बड़ी संख्या अधिक पुराने समय की है।'),
      ),
    ),
    step(
      'upanishads',
      cap(
        'The Upanishads were made in the first millennium BCE. Vedic schools of thought came after. Dashed parts mean the dates are not sure.',
        'उपनिषद् प्रथम सहस्राब्दी सा.सं.पू. में रचे गए। वैदिक दर्शन बाद में आए। टूटी रेखा का अर्थ है: तिथि निश्चित नहीं।',
      ),
      d => {
        const nl = timelineBase(d);
        const bar = (from: number, to: number, y: number, dash: boolean, at: number) =>
          d.line([nl.at(from)[0], y], [nl.at(to)[0], y], { role: 'primary', stroke: 5, dash, at, dur: 0.6 });
        bar(-1300, -1000, 186, true, 1);
        bar(-1000, -600, 186, false, 1.4);
        bar(-600, -350, 186, true, 1.8);
        label(d, [nl.at(-800)[0], 204], cap('Upanishads', 'उपनिषद्'), { size: 13, at: 2 });
        d.line([nl.at(-350)[0], 76], [nl.at(450)[0], 76], { role: 'accent', stroke: 5, dash: true, at: 2.6, dur: 0.8 });
        label(d, [nl.at(50)[0], 60], cap('Vedic schools', 'वैदिक दर्शन'), { size: 13, at: 3.2 });
      },
      ['timeline', 'vedas'],
    ),
    step(
      'buddha',
      cap(
        'The Buddha and Mahavira were born in the 6th century BCE. This book takes about 560 BCE as the Buddha’s birth year.',
        'बुद्ध और महावीर का जन्म छठी शताब्दी सा.सं.पू. में हुआ। यह पुस्तक बुद्ध का अनुमानित जन्म वर्ष 560 सा.सं.पू. मानती है।',
      ),
      d => {
        const nl = timelineBase(d);
        const x = nl.at(FACTS.buddhaBirth)[0];
        arrow(d, [x, 66], [x, 110], { at: 1, role: 'accent', stroke: 3 });
        label(d, [x, 52], cap('Buddha and Mahavira born', 'बुद्ध और महावीर का जन्म'), { size: 13, at: 1.4 });
      },
      ['gautam buddha', 'mahavir', 'timeline'],
    ),
  ],
};

const upanishads: Lesson = {
  id: 'social-ch7-upanishads',
  section: 'vedas',
  title: cap('Ideas of the Upanishads', 'उपनिषदों के विचार'),
  steps: [
    step(
      'yajna',
      cap(
        'Vedic people made rituals such as yajna for the devas. Daily rituals were prayers and offerings to Agni, the deva of fire.',
        'वैदिक संस्कृति में यज्ञ जैसे अनुष्ठान बने। दैनिक अनुष्ठान प्रार्थना और अग्नि देव को आहुति के रूप में होते थे।',
      ),
      d => {
        ground(d);
        glyph(d, fire, { at: [160, 168], size: 30, start: 0.2 });
        sitting(d, 80, 74, 0.8, 'adult');
        sitting(d, 240, 74, 1, 'woman');
        label(d, [160, 116], cap('Agni', 'अग्नि'), { size: 16, at: 1.4, role: 'accent' });
      },
      ['ritual', 'fire', 'prayer'],
    ),
    step(
      'karma',
      cap(
        'The Upanishads bring new ideas: karma (our actions and their results) and punarjanma (being born again and again).',
        'उपनिषदों में नई संकल्पनाएँ हैं: कर्म (हमारे कर्म और कर्म-फल) और पुनर्जन्म (बार-बार जन्म लेना)।',
      ),
      d => {
        const a = boxLabel(d, [70, 80], cap('action', 'कर्म'), { size: 16, at: 0.2 });
        const b = boxLabel(d, [70, 170], cap('result', 'कर्म-फल'), { size: 16, at: 1, role: 'primary' });
        link(d, a, b, { at: 0.6 });
        const c: Pt = [222, 125];
        d.path(Array.from({ length: 25 }, (_, i) => {
          const t = (-80 + (i * 300) / 24) * (Math.PI / 180);
          return [c[0] + 52 * Math.cos(t), c[1] + 52 * Math.sin(t)] as Pt;
        }), { role: 'accent', stroke: 3, at: 1.6, dur: 1 });
        arrow(d, [c[0] + 30, c[1] - 43], [c[0] + 12, c[1] - 51], { at: 2.5, role: 'accent' });
        label(d, c, cap('rebirth', 'पुनर्जन्म'), { size: 15, at: 2.2 });
      },
      ['karma', 'पुनर्जन्म'],
      pick(
        cap('What does punarjanma mean?', 'पुनर्जन्म का क्या अर्थ है?'),
        [cap('Being born again and again', 'बार-बार जन्म लेना'), cap('An offering to Agni', 'अग्नि को आहुति'), cap('A large group of people', 'लोगों का बड़ा समूह')],
        cap('Being born again and again', 'बार-बार जन्म लेना'),
        cap('Punarjanma means rebirth: being born again and again.', 'पुनर्जन्म का अर्थ है बार-बार जन्म लेना।'),
      ),
    ),
    step(
      'brahman',
      cap(
        "Vedanta says everything is one divine essence: human life, nature and the universe. It is called 'Brahman' (not the deva Brahma).",
        "वेदांत के अनुसार सब कुछ — मानव जीवन, प्रकृति और ब्रह्मांड — एक दैवी तत्व है, जिसे 'ब्रह्म' कहते हैं (ब्रह्मा देव से भिन्न)।",
      ),
      d => {
        const out = hub(d, [160, 124], cap('Brahman', 'ब्रह्म'), [
          { p: [62, 196], t: cap('human life', 'मानव जीवन') },
          { p: [160, 50], t: cap('nature', 'प्रकृति') },
          { p: [258, 196], t: cap('universe', 'ब्रह्मांड') },
        ], { at: 0.2 });
        front(d, { at: [62, (out[0]?.y0 ?? 100) - 4], pose: 'stand', height: 44, start: 1.2 });
        thing(d, 'tree', { at: [218, 74], size: 18, start: 1.6 });
        thing(d, 'star', { at: [262, 150], size: 14, start: 2 });
        thing(d, 'moon', { at: [230, 152], size: 10, start: 2.1 });
      },
      ['ब्रह्मांड', 'hinduism'],
    ),
    step(
      'sayings',
      cap(
        "Two famous sayings: 'Aham brahmasmi' — I am Brahman. 'Tat tvam asi' — you are That. The atman (self) in every being is Brahman too.",
        "दो प्रसिद्ध मंत्र: 'अहम् ब्रह्मास्मि' — मैं ब्रह्म हूँ। 'तत् त्वम् असि' — वह ब्रह्म तुम ही हो। हर जीव का आत्मन् भी ब्रह्म ही है।",
      ),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'say', height: 90, start: 0.2 });
        bubble(d, [180, 62], cap('Aham brahmasmi', 'अहम् ब्रह्मास्मि'), [90, 110], { size: 15, at: 0.6 });
        person(d, { at: [262, 196], pose: 'point', look: 'girl', height: 90, facing: 'left', start: 1.6 });
        bubble(d, [180, 112], cap('Tat tvam asi', 'तत् त्वम् असि'), [242, 126], { size: 15, at: 2 });
      },
      ['scripture'],
    ),
    step(
      'all-happy',
      cap(
        "Everything is connected. A prayer begins 'Sarve bhavantu sukhinah': may all beings be happy and free from illness and sorrow.",
        "सब कुछ आपस में जुड़ा है। एक प्रार्थना 'सर्वे भवन्तु सुखिनः' से आरंभ होती है: सभी जीव सुखी रहें, रोग और दुख से मुक्त हों।",
      ),
      d => {
        ground(d);
        person(d, { at: [56, 196], pose: 'wave', look: 'girl', height: 86, start: 0.2 });
        animal(d, 'cow', { at: [130, 196], scale: 1.1, start: 0.5 });
        thing(d, 'plant', { at: [190, 176], size: 20, start: 0.8 });
        person(d, { at: [254, 196], pose: 'wave', look: 'adult', height: 92, facing: 'left', start: 1.1 });
        animal(d, 'bird', { at: [160, 90], scale: 0.8, start: 1.3 });
        label(d, [160, 46], cap('May all be happy', 'सर्वे भवन्तु सुखिनः'), { size: 17, at: 1.8, role: 'primary' });
      },
      ['prayer', 'animals'],
    ),
  ],
};

const yoga: Lesson = {
  id: 'social-ch7-yoga',
  section: 'vedas',
  title: cap('Yoga and Hindu thought', 'योग और हिंदू दर्शन'),
  steps: [
    step(
      'yoga',
      cap(
        'Early in the first millennium BCE, other schools grew from the Vedas. One was yoga. It made many methods to know Brahman within oneself.',
        'प्रथम सहस्राब्दी सा.सं.पू. के आरंभ में वेदों से अन्य दर्शन बने। इनमें एक था योग। इसने अपनी चेतना में ब्रह्म को जानने की अनेक विधियाँ दीं।',
      ),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: 'sitCrossed', height: 110, start: 0.2 });
        label(d, [160, 52], cap('yoga', 'योग'), { size: 22, at: 1, role: 'primary' });
      },
      ['yoga', 'meditation'],
    ),
    step(
      'hindu',
      cap(
        "Vedanta, yoga and other schools together made the basic ideas that we today call 'Hindu philosophy' (Hindu darshan).",
        "वेदांत, योग और अन्य दर्शनों से मिलकर कुछ आधारभूत विचार बने, जिन्हें आज हम 'हिंदू दर्शन' कहते हैं।",
      ),
      d => {
        const goal = boxLabel(d, [160, 180], cap('Hindu philosophy', 'हिंदू दर्शन'), { size: 17, at: 2, role: 'primary', stroke: 3 });
        [cap('Vedanta', 'वेदांत'), cap('Yoga', 'योग'), cap('other schools', 'अन्य दर्शन')].forEach((t, i) => {
          const b = boxLabel(d, [64 + i * 96, 70], t, { size: 14, at: 0.2 + i * 0.4 });
          link(d, b, goal, { at: 1.5 + i * 0.15, role: 'accent' });
        });
      },
      ['hinduism', 'yoga'],
      pick(
        cap('Which school grew from the Vedas?', 'कौन-सा दर्शन वेदों से विकसित हुआ?'),
        [cap('Yoga', 'योग'), cap('Buddhism', 'बौद्ध मत'), cap('Jainism', 'जैन मत')],
        cap('Yoga', 'योग'),
        cap('Yoga grew from the Vedas; Buddhism and Jainism did not accept the Vedas.', 'योग वेदों से बना; बौद्ध और जैन मत ने वेदों की प्रभुता नहीं मानी।'),
      ),
    ),
  ],
};

const shvetaketu: Lesson = {
  id: 'social-ch7-shvetaketu',
  section: 'vedas',
  title: cap('Shvetaketu and the seed', 'श्वेतकेतु और बीज'),
  steps: [
    step(
      'gurukul',
      cap(
        `Rishi Uddalaka Aruni sent his son Shvetaketu to a gurukul to study the Vedas. After ${FACTS.gurukulYears} years he came back, very proud of his learning.`,
        `ऋषि उद्दालक आरुणि ने पुत्र श्वेतकेतु को वेद पढ़ने गुरुकुल भेजा। ${FACTS.gurukulYears} वर्ष बाद वह लौटा, पर अपने ज्ञान पर अहंकारी हो गया था।`,
      ),
      d => {
        ground(d);
        person(d, { at: [60, 196], pose: 'wave', look: 'adult', height: 104, start: 0.2 });
        person(d, { at: [140, 196], pose: 'walk', height: 84, start: 0.6, move: { at: 1, dur: 1.4, translate: [60, 0] } });
        thing(d, 'hut', { at: [262, 196], size: 34, start: 0.4 });
        label(d, [262, 108], cap('gurukul', 'गुरुकुल'), { size: 14, at: 0.8 });
        boxLabel(d, [170, 60], cap(`${FACTS.gurukulYears} years`, `${FACTS.gurukulYears} वर्ष`), { size: 16, at: 2.6, role: 'primary' });
      },
      ['vedas', 'education'],
    ),
    step(
      'seed',
      cap(
        'Uddalaka broke open a seed of a banyan fruit. It looked empty inside. Yet a whole banyan tree is hidden in it.',
        'उद्दालक ने बरगद के फल का बीज खोला। वह अंदर से खाली दिखा। फिर भी उसमें पूरे बरगद वृक्ष का भावी रूप छिपा है।',
      ),
      d => {
        ground(d);
        glyph(d, seedOpen, { at: [70, 120], size: 34, start: 0.2 });
        label(d, [70, 164], cap('looks empty', 'खाली दिखता'), { size: 13, at: 0.8 });
        arrow(d, [118, 120], [168, 120], { at: 1.4, role: 'accent' });
        glyph(d, banyan, { at: [236, 196], size: 58, standing: true, start: 2, dur: 0.9 });
      },
      ['seed', 'banyan', 'tree'],
      pick(
        cap('What is hidden in the tiny banyan seed?', 'बरगद के छोटे बीज में क्या छिपा है?'),
        [cap('A whole banyan tree', 'पूरा बरगद वृक्ष'), cap('Nothing at all', 'कुछ भी नहीं'), cap('Water', 'पानी')],
        cap('A whole banyan tree', 'पूरा बरगद वृक्ष'),
        cap('Like Brahman, it is unseen but present everywhere.', 'ब्रह्म की तरह, यह दिखता नहीं पर हर जगह है।'),
      ),
    ),
    step(
      'clay',
      cap(
        "From one clay we make many kinds of pots. So everything around us comes from one essence, Brahman. 'You are That, Shvetaketu.'",
        "एक ही मिट्टी से अलग-अलग बर्तन बनते हैं। वैसे ही सब कुछ एक तत्व — ब्रह्म — से बना है। 'तुम वही हो, श्वेतकेतु।'",
      ),
      d => {
        d.circle([70, 120], 30, { role: 'accent', fill: 'accent', fillOpacity: 0.3, stroke: 3, at: 0.2 });
        label(d, [70, 172], cap('clay', 'मिट्टी'), { size: 14, at: 0.5 });
        const pots: Array<['pot' | 'bowl' | 'diya', Pt]> = [['pot', [240, 56]], ['bowl', [240, 120]], ['diya', [240, 184]]];
        pots.forEach(([n, p], i) => {
          arrow(d, [106, 120], [p[0] - 34, p[1]], { at: 1 + i * 0.5, role: 'primary' });
          thing(d, n, { at: p, size: 20, start: 1.4 + i * 0.5 });
        });
      },
      ['truth'],
    ),
  ],
};

const nachiketa: Lesson = {
  id: 'social-ch7-nachiketa',
  section: 'vedas',
  title: cap("Nachiketa's question", 'नचिकेता की ज्ञान पिपासा'),
  steps: [
    step(
      'gift',
      cap(
        "A father was giving away all his wealth at a yajna. His son Nachiketa kept asking him, 'To which deva will you give me?'",
        "एक पिता यज्ञ में अपनी सारी संपत्ति दान दे रहे थे। उनका पुत्र नचिकेता बार-बार पूछता रहा, 'मुझे किस देवता को अर्पित करेंगे?'",
      ),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'hold', look: 'adult', height: 104, start: 0.2 });
        animal(d, 'cow', { at: [140, 196], scale: 1, start: 0.5 });
        person(d, { at: [248, 196], pose: 'say', height: 80, facing: 'left', start: 1 });
        bubble(d, [214, 70], cap('And me?', 'और मुझे?'), [240, 112], { size: 16, at: 1.4 });
      },
      ['question', 'father'],
    ),
    step(
      'yama',
      cap(
        "Angry, the father said, 'I give you to Yama, the god of death.' So Nachiketa set out for Yama's world.",
        "पिता क्रोधित होकर बोले, 'मैं तुम्हें यम (मृत्यु के देवता) को अर्पित करता हूँ।' तब नचिकेता यमलोक की ओर चल पड़ा।",
      ),
      d => {
        ground(d);
        person(d, { at: [64, 196], pose: 'point', look: 'adult', height: 104, start: 0.2 });
        bubble(d, [140, 40], cap('To Yama!', 'यम को!'), [90, 64], { size: 16, at: 0.6 });
        person(d, { at: [150, 196], pose: 'walk', height: 80, start: 1.2, move: { at: 1.6, dur: 1.4, translate: [70, 0] } });
        d.rect([252, 106], [290, 196], { role: 'ink', stroke: 3, at: 1 });
        label(d, [266, 92], cap("Yama's world", 'यमलोक'), { size: 13, at: 1.2 });
      },
      ['father', 'travel'],
    ),
    step(
      'atman',
      cap(
        'After a long wait, Nachiketa asked Yama what happens after death. Yama taught him about the atman: it is never born and never dies.',
        'लंबी प्रतीक्षा के बाद नचिकेता ने यम से पूछा कि मृत्यु के बाद क्या होता है। यम ने आत्मा के बारे में बताया: न जन्म, न मृत्यु; यह अमर है।',
      ),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', height: 84, start: 0.2 });
        crowned(d, 236, 110, 0.6, 'left', 'say');
        bubble(d, [84, 80], cap('After death?', 'मृत्यु के बाद?'), [90, 104], { size: 14, at: 1 });
        bubble(d, [168, 30], cap('The atman never dies', 'आत्मा अमर है'), [214, 56], { size: 14, at: 2.2 });
      },
      ['question', 'truth'],
      pick(
        cap('What did Yama teach about the atman?', 'यम ने आत्मा के बारे में क्या बताया?'),
        [cap('It is never born, never dies', 'न जन्म होता है, न मृत्यु'), cap('It dies with the body', 'यह शरीर के साथ मरती है'), cap('Only kings have it', 'यह केवल राजाओं में है')],
        cap('It is never born, never dies', 'न जन्म होता है, न मृत्यु'),
        cap('Yama said the atman lives in all beings and is undying.', 'यम ने बताया: आत्मा सभी जीवों में है और अमर है।'),
      ),
    ),
  ],
};

const gargi: Lesson = {
  id: 'social-ch7-gargi',
  section: 'vedas',
  title: cap('Gargi asks questions', 'गार्गी और याज्ञवल्क्य'),
  steps: [
    step(
      'court',
      cap(
        'King Janaka offered a prize to the winner of a debate. The famous rishi Yajnavalkya came and beat many scholars.',
        'राजा जनक ने शास्त्रार्थ के विजेता को पुरस्कार देने की घोषणा की। प्रसिद्ध ऋषि याज्ञवल्क्य ने अनेक विद्वानों को पराजित किया।',
      ),
      d => {
        ground(d);
        crowned(d, 50, 104, 0.2, 'right');
        label(d, [50, 214], cap('Janaka', 'जनक'), { size: 13, at: 0.5 });
        person(d, { at: [140, 196], pose: 'say', look: 'adult', height: 104, start: 0.8 });
        label(d, [140, 214], cap('Yajnavalkya', 'याज्ञवल्क्य'), { size: 13, at: 1.1 });
        [220, 270].forEach((x, i) => person(d, { at: [x, 196], pose: 'stand', look: 'adult', height: 96, facing: 'left', start: 1.4 + i * 0.3 }));
        [220, 270].forEach((x, i) => crossOut(d, [x, 50], 10, { at: 2.4 + i * 0.3 }));
      },
      ['king'],
    ),
    step(
      'gargi',
      cap(
        'Then Gargi, a rishika, asked him many questions about the world and about Brahman. In the end he explained how Brahman makes everything.',
        'तब गार्गी (एक ऋषिका) ने विश्व के स्वरूप और ब्रह्म पर अनेक प्रश्न पूछे। अंत में याज्ञवल्क्य ने समझाया कि ब्रह्म ही सब कुछ बनाता है।',
      ),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'say', look: 'woman', height: 100, start: 0.2 });
        label(d, [90, 214], cap('Gargi', 'गार्गी'), { size: 13, at: 0.4 });
        person(d, { at: [236, 196], pose: 'stand', look: 'adult', height: 104, facing: 'left', start: 0.4 });
        ([[130, 70], [160, 46], [186, 80]] as Pt[]).forEach((p, i) => label(d, p, cap('?', '?'), { size: 24, at: 1 + i * 0.4, role: 'accent' }));
      },
      ['question'],
      pick(
        cap('Who asked Yajnavalkya many questions?', 'याज्ञवल्क्य से अनेक प्रश्न किसने पूछे?'),
        [cap('Gargi', 'गार्गी'), cap('King Janaka', 'राजा जनक'), cap('Nachiketa', 'नचिकेता')],
        cap('Gargi', 'गार्गी'),
        cap('Gargi, a rishika, questioned him about the world and Brahman.', 'ऋषिका गार्गी ने विश्व और ब्रह्म पर प्रश्न पूछे।'),
      ),
    ),
    step(
      'ask',
      cap(
        'Many Upanishad stories show that asking questions matters, whether a woman, a man or a child asks them.',
        'उपनिषदों की कई कथाएँ बताती हैं कि प्रश्न पूछना महत्वपूर्ण है, चाहे प्रश्न किसी महिला, पुरुष या बच्चे ने पूछा हो।',
      ),
      d => {
        ground(d);
        const who: Array<[number, 'woman' | 'adult' | 'boy', Bi]> = [[70, 'woman', cap('woman', 'महिला')], [160, 'adult', cap('man', 'पुरुष')], [250, 'boy', cap('child', 'बच्चा')]];
        who.forEach(([x, look, t], i) => {
          person(d, { at: [x, 196], pose: 'armsUp', look, height: look === 'boy' ? 80 : 100, start: i * 0.5 });
          label(d, [x, 214], t, { size: 13, at: 0.3 + i * 0.5 });
          label(d, [x + 22, 70], cap('?', '?'), { size: 26, at: 0.5 + i * 0.5, role: 'accent' });
        });
      },
      ['question'],
    ),
  ],
};

const buddhaLife: Lesson = {
  id: 'social-ch7-buddha-life',
  section: 'buddhism',
  title: cap('The life of the Buddha', 'बुद्ध का जीवन'),
  steps: [
    step(
      'born',
      cap(
        'About 2,500 years ago, Prince Siddhartha Gautama was born in Lumbini (now in Nepal). He grew up safe in a palace.',
        'लगभग ढाई हजार वर्ष पहले राजकुमार सिद्धार्थ गौतम का जन्म लुंबिनी (वर्तमान नेपाल) में हुआ। वे राजमहल में सुरक्षित बड़े हुए।',
      ),
      d => {
        ground(d);
        thing(d, 'house', { at: [110, 196], size: 56, start: 0.2 });
        glyph(d, crown, { at: [110, 70], size: 16, start: 0.8 });
        person(d, { at: [220, 196], pose: 'stand', height: 90, start: 1.2 });
        label(d, [220, 214], cap('Siddhartha', 'सिद्धार्थ'), { size: 13, at: 1.4 });
        label(d, [230, 60], cap('Lumbini (Nepal)', 'लुंबिनी (नेपाल)'), { size: 14, at: 1.8, role: 'primary' });
      },
      ['gautam buddha', 'nepal'],
    ),
    step(
      'sights',
      cap(
        `At ${FACTS.buddhaSights}, he rode out in a chariot. For the first time he saw an old man, a sick man and a dead body. He also saw a calm, happy sannyasi.`,
        `${FACTS.buddhaSights} वर्ष की आयु में वे रथ पर नगर घूमने निकले। पहली बार उन्होंने एक वृद्ध, एक रोगी और एक शव देखा। एक शांत, प्रसन्न संन्यासी भी देखा।`,
      ),
      d => {
        ground(d);
        glyph(d, chariot, { at: [46, 172], size: 20, start: 0.2 });
        person(d, { at: [42, 160], pose: 'stand', height: 44, start: 0.3 });
        const sights: Array<[number, Bi]> = [[100, cap('old', 'वृद्ध')], [170, cap('sick', 'रोगी')], [224, cap('dead', 'शव')], [278, cap('sannyasi', 'संन्यासी')]];
        person(d, { at: [106, 196], pose: 'bend', look: 'adult', height: 62, start: 1, facing: 'left' });
        thing(d, 'bed', { at: [170, 184], size: 20, start: 1.6 });
        person(d, { at: [170, 186], pose: 'stand', height: 40, rotate: -90, start: 1.7 });
        d.rect([204, 176], [244, 190], { role: 'ink', stroke: 2.5, at: 2.2 });
        front(d, { at: [278, 196], pose: 'namaste', height: 70, start: 2.8 });
        sights.forEach(([x, t], i) => label(d, [x, 214], t, { size: 12, at: 1.2 + i * 0.6 }));
        label(d, [160, 60], cap(`age ${FACTS.buddhaSights}`, `आयु ${FACTS.buddhaSights} वर्ष`), { size: 16, at: 3.4, role: 'primary' });
      },
      ['gautam buddha'],
      pick(
        cap('How old was Siddhartha when he saw these four sights?', 'ये चार दृश्य देखते समय सिद्धार्थ की आयु कितनी थी?'),
        [12, FACTS.buddhaSights, 30, 42].map(n => cap(`${n} years`, `${n} वर्ष`)),
        cap(`${FACTS.buddhaSights} years`, `${FACTS.buddhaSights} वर्ष`),
        cap(`He was ${FACTS.buddhaSights} when he rode out in the chariot.`, `रथ पर निकलते समय वे ${FACTS.buddhaSights} वर्ष के थे।`),
      ),
    ),
    step(
      'leave',
      cap(
        'He left the palace life, his wife and his son. He walked like a sannyasi, met other seekers, and searched for the root cause of suffering.',
        'उन्होंने राजसी जीवन, पत्नी और बेटे को त्याग दिया। संन्यासी की तरह पैदल चलकर उन्होंने मानव जीवन में दुखों का मूल कारण खोजा।',
      ),
      d => {
        ground(d);
        thing(d, 'house', { at: [60, 196], size: 40, start: 0.2 });
        person(d, { at: [120, 196], pose: 'walk', height: 92, start: 0.6, move: { at: 1, dur: 2, translate: [130, 0] } });
        arrow(d, [130, 80], [260, 80], { at: 1.2, role: 'accent', dash: true });
      },
      ['asceticism', 'travel'],
    ),
    step(
      'bodhgaya',
      cap(
        "At Bodh Gaya (Bihar) he meditated for many days under a peepal tree and gained knowledge. He became the Buddha: 'the awakened one'.",
        "बोधगया (बिहार) में पीपल के वृक्ष के नीचे कई दिन ध्यान करने के बाद उन्हें ज्ञान प्राप्त हुआ। वे बुद्ध कहलाए: 'जागृत' व्यक्ति।",
      ),
      d => {
        ground(d);
        glyph(d, banyan, { at: [136, 196], size: 78, standing: true, start: 0.2 });
        front(d, { at: [258, 196], pose: 'sitCrossed', height: 76, start: 1 });
        label(d, [136, 214], cap('Bodh Gaya (Bihar)', 'बोधगया (बिहार)'), { size: 13, at: 1.4 });
        label(d, [258, 112], cap('awakened', 'जागृत'), { size: 14, at: 2.4, role: 'primary' });
      },
      ['meditation', 'gautam buddha', 'bihar'],
    ),
  ],
};

const buddhaTeaching: Lesson = {
  id: 'social-ch7-buddha-teaching',
  section: 'buddhism',
  title: cap("The Buddha's teaching", 'बुद्ध के उपदेश'),
  steps: [
    step(
      'causes',
      cap(
        "The Buddha found that 'avidya' (ignorance) and 'moha' (attachment) cause human suffering. He taught a way to remove both.",
        "बुद्ध ने अनुभव किया कि 'अविद्या' और 'मोह' मानवीय कष्ट के स्रोत हैं। उन्होंने इन्हें दूर करने की विधि बताई।",
      ),
      d => {
        const a = boxLabel(d, [80, 70], cap('avidya: ignorance', 'अविद्या'), { size: 14, at: 0.2 });
        const b = boxLabel(d, [240, 70], cap('moha: attachment', 'मोह'), { size: 14, at: 0.6 });
        const c = boxLabel(d, [160, 170], cap('suffering', 'दुख'), { size: 18, at: 1.4, role: 'accent', stroke: 3 });
        link(d, a, c, { at: 1 });
        link(d, b, c, { at: 1.1 });
      },
      ['gautam buddha', 'buddhism buddhist'],
      pick(
        cap('What causes suffering, said the Buddha?', 'बुद्ध के अनुसार दुख का कारण क्या है?'),
        [cap('Ignorance and attachment', 'अविद्या और मोह'), cap('Rain and sun', 'वर्षा और धूप'), cap('Too many books', 'अधिक पुस्तकें')],
        cap('Ignorance and attachment', 'अविद्या और मोह'),
        cap('Avidya and moha are the sources of suffering.', 'अविद्या और मोह मानवीय कष्ट के स्रोत हैं।'),
      ),
    ),
    step(
      'ahimsa',
      cap(
        "His teaching holds 'ahimsa': not hurting or harming anyone. He also asked for firm inner discipline.",
        "उनके उपदेशों में 'अहिंसा' है: चोट या नुकसान नहीं पहुँचाना। उन्होंने आंतरिक अनुशासन पर भी बल दिया।",
      ),
      d => {
        ground(d);
        front(d, { at: [90, 196], pose: 'namaste', height: 100, start: 0.2 });
        animal(d, 'ant', { at: [170, 196], scale: 1.3, start: 0.6 });
        animal(d, 'snail', { at: [240, 196], scale: 1.3, start: 0.8 });
        label(d, [160, 56], cap('ahimsa: do no harm', 'अहिंसा: चोट न पहुँचाना'), { size: 16, at: 1.4, role: 'primary' });
      },
      ['ahimsa'],
    ),
    step(
      'pure',
      cap(
        "He said water cannot make a person pure, though many bathe in a holy river. A person is pure when truth and dharma live in them.",
        "बुद्ध ने कहा: पवित्र नदी में स्नान से व्यक्ति शुद्ध नहीं होता। शुद्ध वह है जिसमें सत्य और धर्म निवास करते हैं।",
      ),
      d => {
        thing(d, 'water', { at: [90, 170], size: 50, start: 0.2 });
        person(d, { at: [90, 176], pose: 'stand', height: 76, start: 0.4 });
        crossOut(d, [90, 80], 14, { at: 1.2 });
        front(d, { at: [236, 196], pose: 'namaste', height: 100, start: 1.6 });
        boxLabel(d, [236, 66], cap('truth + dharma', 'सत्य + धर्म'), { size: 15, at: 2.2, role: 'primary' });
        tick(d, [286, 100], 9, { at: 2.6 });
      },
      ['truth', 'water', 'river'],
      pick(
        cap('Who is pure, in the Buddha’s words?', 'बुद्ध के अनुसार शुद्ध कौन है?'),
        [cap('One with truth and dharma', 'जिसमें सत्य और धर्म हो'), cap('One who bathes in a river', 'जो नदी में स्नान करे')],
        cap('One with truth and dharma', 'जिसमें सत्य और धर्म हो'),
        cap('Water cannot make a person pure; truth and dharma do.', 'जल से नहीं, सत्य और धर्म से व्यक्ति शुद्ध होता है।'),
      ),
    ),
    step(
      'self',
      cap(
        'He also said: winning over yourself is a bigger victory than winning over thousands of people on a battlefield.',
        'उन्होंने यह भी कहा: युद्ध में हजारों लोगों पर विजय से बड़ी उपलब्धि स्वयं पर विजय पाना है।',
      ),
      d => {
        ground(d);
        [40, 70, 100].forEach((x, i) => person(d, { at: [x, 196], pose: 'push', look: 'adult', height: 70, start: i * 0.15, dash: true }));
        label(d, [70, 104], cap('battle', 'युद्ध'), { size: 13, at: 0.6 });
        front(d, { at: [226, 196], pose: 'sitCrossed', height: 96, start: 1.2 });
        boxLabel(d, [226, 70], cap('win over self', 'स्वयं पर विजय'), { size: 15, at: 1.8, role: 'primary' });
        label(d, [150, 140], cap('<', '<'), { size: 26, at: 2.6, role: 'accent' });
      },
      ['gautam buddha'],
    ),
    step(
      'sangha',
      cap(
        'The Buddha set up the sangha: a community of bhikkhus (monks), and later bhikkhunis (nuns). They spread his teaching across India and Asia.',
        'बुद्ध ने संघ की स्थापना की: भिक्षुओं (और आगे चलकर भिक्षुणियों) का समुदाय। इन्होंने उनके उपदेश भारत और एशिया में फैलाए।',
      ),
      d => {
        ground(d);
        [60, 110, 160, 210, 260].forEach((x, i) => front(d, { at: [x, 196], pose: i === 2 ? 'namaste' : 'stand', look: i === 3 ? 'woman' : undefined, height: 84, start: i * 0.3 }));
        boxLabel(d, [160, 60], cap('sangha', 'संघ'), { size: 18, at: 1.8, role: 'primary' });
      },
      ['monk', 'nun', 'buddhism buddhist', 'monastery'],
    ),
  ],
};

const RIVER_Y = 150;

const jataka: Lesson = {
  id: 'social-ch7-jataka',
  section: 'buddhism',
  title: cap('The monkey king (a Jataka tale)', 'वानर-राज (जातक कथा)'),
  steps: [
    step(
      'fruit',
      cap(
        'Jataka tales tell of the Buddha’s earlier lives. In one, he was king of the monkeys. One ripe fruit from their tree fell into the river.',
        'जातक कथाएँ बुद्ध के पूर्व जन्मों की कहानियाँ हैं। एक कथा में वे वानरों के राजा थे। उनके वृक्ष का एक पका फल नदी में गिर गया।',
      ),
      d => {
        thing(d, 'water', { at: [200, RIVER_Y + 20], size: 50, start: 0 });
        glyph(d, banyan, { at: [80, 196], size: 62, standing: true, start: 0.2 });
        glyph(d, monkey, { at: [60, 120], size: 14, start: 0.8 });
        glyph(d, monkey, { at: [106, 112], size: 14, start: 1 });
        d.circle([120, 96], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.8, at: 1.6, move: { at: 2.2, dur: 1.8, translate: [100, 70] } });
        label(d, [230, 60], cap('fruit falls', 'फल गिरा'), { size: 14, at: 3 });
      },
      ['monkey', 'tree', 'river'],
    ),
    step(
      'king',
      cap(
        'The fruit floated to a king’s palace. He loved its taste and sent soldiers to find the tree. They found it and attacked the monkeys.',
        'फल बहकर राजमहल पहुँचा। राजा को उसका स्वाद बहुत भाया। उसने सैनिकों से वृक्ष खोजने को कहा। उन्होंने वानरों पर हमला किया।',
      ),
      d => {
        ground(d);
        crowned(d, 60, 104, 0.2, 'right', 'point');
        d.circle([96, 104], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.8, at: 0.4 });
        [160, 210, 260].forEach((x, i) => person(d, { at: [x, 196], pose: 'walk', phase: i * 0.3, look: 'adult', height: 90, start: 1 + i * 0.3 }));
        label(d, [210, 70], cap('soldiers', 'सैनिक'), { size: 14, at: 2 });
      },
      ['king', 'soldier'],
    ),
    step(
      'bridge',
      cap(
        'The monkey king held a tree on the far bank and made his body a bridge. His monkeys crossed to safety, but he was badly hurt and died.',
        'वानर-राज ने दूसरे किनारे के पेड़ को पकड़ा और अपने शरीर को पुल बना दिया। वानर नदी पार कर बच गए, पर वानर-राज घायल होकर मर गए।',
      ),
      d => {
        d.line([40, RIVER_Y + 10], [100, RIVER_Y + 10], { role: 'ink', stroke: 3, at: 0 });
        d.line([220, RIVER_Y + 10], [290, RIVER_Y + 10], { role: 'ink', stroke: 3, at: 0 });
        thing(d, 'water', { at: [160, RIVER_Y + 34], size: 46, start: 0.1 });
        thing(d, 'tree', { at: [256, RIVER_Y + 10], size: 30, start: 0.3 });
        d.path([[96, RIVER_Y - 2], [160, RIVER_Y - 12], [240, RIVER_Y - 30]], { role: 'accent', stroke: 6, at: 0.8, dur: 0.8 });
        label(d, [120, 64], cap('a bridge of his body', 'शरीर का पुल'), { size: 14, at: 1.2, role: 'accent' });
        [0, 1, 2].forEach(i =>
          glyph(d, monkey, { at: [70, RIVER_Y - 8], size: 11, start: 1.6 + i * 1.2, move: { at: 1.8 + i * 1.2, dur: 1.4, translate: [190, -34] } }),
        );
      },
      ['monkey', 'bridge', 'river'],
      pick(
        cap('How did the monkey king save his monkeys?', 'वानर-राज ने अपने वानरों को कैसे बचाया?'),
        [cap('He made his body a bridge', 'शरीर को पुल बनाकर'), cap('He fought the soldiers', 'सैनिकों से लड़कर'), cap('He ran away alone', 'अकेले भागकर')],
        cap('He made his body a bridge', 'शरीर को पुल बनाकर'),
        cap('He stretched across the river so the others could cross.', 'उन्होंने नदी के ऊपर शरीर फैलाया ताकि सब पार जा सकें।'),
      ),
    ),
    step(
      'lesson',
      cap(
        'The king watched this selfless sacrifice. It moved him deeply. He began to think about his own duty to his people.',
        'राजा ने यह नि:स्वार्थ बलिदान देखा और बहुत प्रभावित हुआ। वह प्रजा के प्रति अपनी भूमिका पर सोच-विचार करने लगा।',
      ),
      d => {
        ground(d);
        crowned(d, 100, 110, 0.2, 'right');
        bubble(d, [200, 70], cap('My duty?', 'मेरा कर्तव्य?'), [120, 100], { size: 16, at: 1 });
        people(d, [200, 230, 260], { height: 60, at: 1.6 });
      },
      ['king', 'responsibility'],
    ),
  ],
};

const mahavira: Lesson = {
  id: 'social-ch7-mahavira',
  section: 'jainism',
  title: cap('Mahavira', 'महावीर'),
  steps: [
    step(
      'life',
      cap(
        `Prince Vardhamana was born near Vaishali (Bihar). At ${FACTS.mahaviraLeaves} he left home to seek knowledge. After ${FACTS.mahaviraSearch} years he gained it and was called Mahavira.`,
        `राजकुमार वर्धमान का जन्म वैशाली (बिहार) के पास हुआ। ${FACTS.mahaviraLeaves} वर्ष की आयु में उन्होंने घर छोड़ा। ${FACTS.mahaviraSearch} वर्ष बाद ज्ञान मिला; वे महावीर कहलाए।`,
      ),
      d => {
        const nl = numberLine(d, { min: 0, max: 50, step: 10, x0: 40, x1: 280, y: 140, size: 13, at: 0 });
        label(d, [160, 186], cap('age (years)', 'आयु (वर्ष)'), { size: 13, at: 0.4 });
        const marks: Array<[number, Bi]> = [[0, cap('born', 'जन्म')], [FACTS.mahaviraLeaves, cap('leaves home', 'घर त्यागा')], [mahaviraKnowledgeAge, cap('knowledge', 'ज्ञान')]];
        marks.forEach(([v, t], i) => {
          const [x] = nl.at(v);
          d.circle([x, 140], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.8, at: 1 + i * 0.8 });
          label(d, [x, 112 - (i % 2) * 30], t, { size: 13, at: 1.2 + i * 0.8 });
        });
      },
      ['mahavir', 'jainism jain', 'bihar'],
      pick(
        cap('At what age did Mahavira gain knowledge?', 'महावीर को किस आयु में ज्ञान प्राप्त हुआ?'),
        [FACTS.mahaviraLeaves, mahaviraKnowledgeAge, FACTS.mahaviraSearch].map(n => cap(`${n} years`, `${n} वर्ष`)),
        cap(`${mahaviraKnowledgeAge} years`, `${mahaviraKnowledgeAge} वर्ष`),
        cap(`He left home at ${FACTS.mahaviraLeaves}; ${FACTS.mahaviraSearch} years later he was ${mahaviraKnowledgeAge}.`, `${FACTS.mahaviraLeaves} वर्ष में घर छोड़ा; ${FACTS.mahaviraSearch} वर्ष बाद वे ${mahaviraKnowledgeAge} के थे।`),
      ),
    ),
    step(
      'jina',
      cap(
        "'Jain' comes from 'jina', the conqueror. Not of lands or enemies: a jina wins over ignorance and attachment.",
        "'जैन' शब्द 'जिन' से आया है, अर्थात 'विजेता'। क्षेत्र या शत्रु पर नहीं, बल्कि अविद्या और मोह पर विजय।",
      ),
      d => {
        const a = boxLabel(d, [60, 60], cap('jina', 'जिन'), { size: 18, at: 0.2 });
        const b = boxLabel(d, [200, 60], cap('conqueror', 'विजेता'), { size: 18, at: 0.8, role: 'primary' });
        link(d, a, b, { at: 0.6 });
        boxLabel(d, [110, 126], cap('lands, enemies', 'क्षेत्र, शत्रु'), { size: 14, at: 1.4 });
        crossOut(d, [110, 126], 14, { at: 1.9 });
        boxLabel(d, [150, 172], cap('ignorance, attachment', 'अविद्या, मोह'), { size: 14, at: 2.4, role: 'primary' });
        tick(d, [266, 172], 10, { at: 2.9 });
      },
      ['jainism jain', 'mahavir'],
    ),
  ],
};

const jainIdeas: Lesson = {
  id: 'social-ch7-jain-ideas',
  section: 'jainism',
  title: cap('Jain ideas', 'जैन मत के विचार'),
  steps: [
    step(
      'ahimsa',
      cap(
        'Jain teaching holds ahimsa: no living, breathing being should be killed, hurt or chased away.',
        'जैन मत में अहिंसा है: किसी भी सांस लेने वाले जीवित जीव को न मारा जाए, न सताया जाए, न दूर हटाया जाए।',
      ),
      d => {
        ground(d);
        animal(d, 'ant', { at: [56, 196], scale: 0.9, start: 0.2 });
        animal(d, 'frog', { at: [110, 196], scale: 0.9, start: 0.4 });
        animal(d, 'hen', { at: [170, 196], scale: 1, start: 0.6 });
        animal(d, 'cow', { at: [244, 196], scale: 1.2, start: 0.8 });
        animal(d, 'butterfly', { at: [230, 76], scale: 0.9, start: 1 });
        label(d, [120, 64], cap('ahimsa', 'अहिंसा'), { size: 20, at: 1.4, role: 'primary' });
      },
      ['ahimsa', 'animals', 'jainism jain'],
    ),
    step(
      'anekanta',
      cap(
        "Anekantavada: truth has many sides; one statement cannot explain it all. The same drum looks round from above and like a box from the side.",
        "अनेकांतवाद: सत्य के अनेक पक्ष हैं; एक कथन से इसे पूरा नहीं समझा जा सकता। एक ही ढोल ऊपर से गोल और बगल से आयत जैसा दिखता है।",
      ),
      d => {
        d.rect([130, 110], [190, 160], { role: 'ink', stroke: 3, at: 0.2 });
        d.path(Array.from({ length: 13 }, (_, i) => [130 + i * 5, 110 + 8 * Math.sin((i * Math.PI) / 12)] as Pt), { role: 'ink', stroke: 2, at: 0.4 });
        d.circle([70, 70], 22, { role: 'primary', stroke: 3, at: 1 });
        label(d, [70, 112], cap('from above', 'ऊपर से'), { size: 13, at: 1.2 });
        d.rect([228, 52], [282, 88], { role: 'primary', stroke: 3, at: 1.8 });
        label(d, [255, 112], cap('from the side', 'बगल से'), { size: 13, at: 2 });
        label(d, [160, 196], cap('one drum, two views', 'एक ढोल, दो दृष्टिकोण'), { size: 15, at: 2.6, role: 'accent' });
      },
      ['jainism jain', 'truth'],
    ),
    step(
      'aparigraha',
      cap(
        'Aparigraha: do not hoard. Stay away from piling up things; keep only what you really need in life.',
        'अपरिग्रह: असंग्रह। पार्थिव वस्तुओं से दूर रहो और जीवन में केवल अनिवार्य वस्तुएँ रखो।',
      ),
      d => {
        ground(d);
        const pile: Array<['bag' | 'basket' | 'bottle' | 'book' | 'ball' | 'bucket', Pt]> = [['basket', [50, 176]], ['bag', [88, 172]], ['bucket', [70, 136]], ['bottle', [108, 136]], ['ball', [40, 140]], ['book', [90, 104]]];
        pile.forEach(([n, p], i) => thing(d, n, { at: p, size: 16, start: 0.2 + i * 0.15 }));
        crossOut(d, [76, 144], 40, { at: 1.4 });
        person(d, { at: [210, 196], pose: 'walk', height: 96, holding: 'bowl', start: 1.8 });
        tick(d, [262, 90], 12, { at: 2.6 });
      },
      ['jainism jain'],
      pick(
        cap('What does aparigraha teach?', 'अपरिग्रह क्या सिखाता है?'),
        [cap('Keep only what you need', 'केवल जरूरी वस्तुएँ रखो'), cap('Collect as much as you can', 'जितना हो सके जमा करो'), cap('Never speak', 'कभी मत बोलो')],
        cap('Keep only what you need', 'केवल जरूरी वस्तुएँ रखो'),
        cap('Aparigraha means not hoarding: only the necessary things.', 'अपरिग्रह का अर्थ है असंग्रह: केवल अनिवार्य वस्तुएँ।'),
      ),
    ),
    step(
      'connected',
      cap(
        'Jainism also says all beings, from humans to the tiniest unseen ones, are connected. They need each other to live.',
        'जैन मत कहता है कि मानव से लेकर अदृश्य जीवों तक सभी जीव आपस में जुड़े हैं। वे एक-दूसरे के बिना जीवित नहीं रह सकते।',
      ),
      d => {
        const c: Pt = [160, 124];
        const r = 72;
        const ring: Array<(p: Pt, at: number) => void> = [
          (p, at) => front(d, { at: [p[0], p[1] + 24], pose: 'stand', height: 48, start: at }),
          (p, at) => thing(d, 'plant', { at: p, size: 18, start: at }),
          (p, at) => animal(d, 'cow', { at: [p[0], p[1] + 16], scale: 0.8, start: at }),
          (p, at) => animal(d, 'ant', { at: [p[0], p[1] + 10], scale: 0.8, start: at }),
          (p, at) => animal(d, 'bird', { at: [p[0], p[1] + 12], scale: 0.8, start: at }),
        ];
        const pts: Pt[] = ring.map((_, i) => {
          const a = -Math.PI / 2 + (i * 2 * Math.PI) / ring.length;
          return [c[0] + r * 1.3 * Math.cos(a), c[1] + r * Math.sin(a)] as Pt;
        });
        ring.forEach((draw, i) => draw(pts[i] ?? [160, 120], 0.2 + i * 0.3));
        pts.forEach((p, i) => {
          const q = pts[(i + 1) % pts.length] ?? p;
          d.line([p[0] + (q[0] - p[0]) * 0.28, p[1] + (q[1] - p[1]) * 0.28], [p[0] + (q[0] - p[0]) * 0.72, p[1] + (q[1] - p[1]) * 0.72], { role: 'accent', stroke: 2.5, dash: true, at: 2 + i * 0.2 });
        });
      },
      ['animals', 'jainism jain'],
    ),
  ],
};

const rohineya: Lesson = {
  id: 'social-ch7-rohineya',
  section: 'jainism',
  title: cap('Rohineya the thief (a Jain tale)', 'रोहिनेय (एक जैन कथा)'),
  steps: [
    step(
      'hears',
      cap(
        'Rohineya was a very clever thief who was never caught. One day on the road he happened to hear a few words of Mahavira’s teaching.',
        'रोहिनेय एक बहुत कुशल चोर था, जो कभी पकड़ा नहीं जाता था। एक दिन रास्ते में उसने अचानक महावीर के उपदेश के कुछ वाक्य सुन लिए।',
      ),
      d => {
        ground(d);
        front(d, { at: [70, 196], pose: 'namaste', height: 104, start: 0.2 });
        label(d, [70, 214], cap('Mahavira', 'महावीर'), { size: 13, at: 0.4 });
        person(d, { at: [220, 196], pose: 'walk', look: 'adult', height: 100, facing: 'left', holding: 'bag', start: 0.8 });
        label(d, [220, 214], cap('Rohineya', 'रोहिनेय'), { size: 13, at: 1 });
        bubble(d, [150, 60], cap('words of truth', 'उपदेश'), [96, 88], { size: 14, at: 1.4 });
      },
      ['thief', 'mahavir'],
    ),
    step(
      'caught',
      cap(
        'He was caught and said he was a simple farmer. A minister set a clever trap, but Rohineya remembered Mahavira’s words, saw the trick and escaped.',
        'वह पकड़ा गया और उसने स्वयं को साधारण कृषक बताया। मंत्री ने चतुर योजना बनाई, पर महावीर के शब्द याद रखकर रोहिनेय जाल से बच निकला।',
      ),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'adult', height: 100, start: 0.2 });
        bubble(d, [110, 36], cap("I'm a farmer", 'मैं किसान हूँ'), [90, 60], { size: 14, at: 0.6 });
        person(d, { at: [240, 196], pose: 'point', look: 'adult', height: 100, facing: 'left', start: 1.2 });
        label(d, [240, 214], cap('minister', 'मंत्री'), { size: 13, at: 1.4 });
        label(d, [262, 46], cap('trap?', 'जाल?'), { size: 16, at: 1.8, role: 'accent' });
      },
      ['thief', 'farmer'],
    ),
    step(
      'change',
      cap(
        'Later he felt sorry. He went to Mahavira, gave back the stolen wealth, asked forgiveness and became a monk. Everyone deserves a second chance.',
        'बाद में उसे पछतावा हुआ। उसने महावीर के पास जाकर अपराध माना, चुराया धन लौटाया, क्षमा माँगी और भिक्षु बन गया। हर व्यक्ति को दूसरा अवसर मिलना चाहिए।',
      ),
      d => {
        ground(d);
        front(d, { at: [240, 196], pose: 'namaste', height: 104, start: 0.2 });
        person(d, { at: [110, 196], pose: 'push', look: 'adult', height: 96, start: 0.6 });
        thing(d, 'bag', { at: [160, 150], size: 14, start: 1, move: { at: 1.4, dur: 1, translate: [40, 30] } });
        label(d, [120, 60], cap('sorry', 'क्षमा'), { size: 18, at: 2.4, role: 'primary' });
      },
      ['thief', 'monk'],
      pick(
        cap('What did Rohineya do in the end?', 'अंत में रोहिनेय ने क्या किया?'),
        [cap('Returned the wealth, became a monk', 'धन लौटाया, भिक्षु बना'), cap('Stole more gold', 'और सोना चुराया'), cap('Became a minister', 'मंत्री बन गया')],
        cap('Returned the wealth, became a monk', 'धन लौटाया, भिक्षु बना'),
        cap('He felt sorry, gave back what he stole and became a monk.', 'उसे पछतावा हुआ; उसने धन लौटाया और भिक्षु बन गया।'),
      ),
    ),
  ],
};

const spread: Lesson = {
  id: 'social-ch7-spread',
  section: 'many-schools',
  title: cap('Monks, caves and other schools', 'भिक्षु, गुफाएँ और अन्य मत'),
  steps: [
    step(
      'travel',
      cap(
        'Buddhist and Jain monks, and sometimes nuns, travelled to far places to share their teachings. Some built viharas; some lived in rock caves.',
        'बौद्ध और जैन भिक्षुओं (और कभी-कभी भिक्षुणियों) ने दूर-दूर यात्राएँ कीं और उपदेश फैलाए। कुछ ने विहार बनाए, कुछ ने पत्थर की गुफाओं में जीवन बिताया।',
      ),
      d => {
        ground(d);
        [50, 90].forEach((x, i) => person(d, { at: [x, 196], pose: 'walk', phase: i * 0.4, height: 84, start: i * 0.3, move: { at: 0.8, dur: 1.6, translate: [40, 0] } }));
        glyph(d, cave, { at: [236, 196], size: 56, standing: true, start: 1 });
        label(d, [236, 70], cap('rock cave', 'पत्थर की गुफा'), { size: 14, at: 1.8 });
      },
      ['monk', 'nun', 'cave', 'travel'],
    ),
    step(
      'ellora',
      cap(
        'At Ellora (Maharashtra), caves were cut into the hills between the 6th and 10th centuries CE. Some are Hindu, some Buddhist and some Jain.',
        'एलोरा (महाराष्ट्र) में छठी से दसवीं शताब्दी सा.सं. के बीच पहाड़ों को काटकर गुफाएँ बनीं। कुछ हिंदू, कुछ बौद्ध और कुछ जैन मत की हैं।',
      ),
      d => {
        ground(d);
        [cap('Hindu', 'हिंदू'), cap('Buddhist', 'बौद्ध'), cap('Jain', 'जैन')].forEach((t, i) => {
          const x = 70 + i * 90;
          glyph(d, cave, { at: [x, 196], size: 40, standing: true, start: 0.2 + i * 0.5 });
          label(d, [x, 214], t, { size: 14, at: 0.5 + i * 0.5 });
        });
        label(d, [160, 60], cap('Ellora (Maharashtra)', 'एलोरा (महाराष्ट्र)'), { size: 16, at: 2, role: 'primary' });
      },
      ['cave', 'hinduism', 'buddhism buddhist', 'jainism jain'],
      pick(
        cap('Whose caves are at Ellora?', 'एलोरा की गुफाएँ किन मतों की हैं?'),
        [cap('Hindu, Buddhist and Jain', 'हिंदू, बौद्ध और जैन'), cap('Only Buddhist', 'केवल बौद्ध'), cap('Only Jain', 'केवल जैन')],
        cap('Hindu, Buddhist and Jain', 'हिंदू, बौद्ध और जैन'),
        cap('The book says some Ellora caves are Hindu, others Buddhist and Jain.', 'पुस्तक के अनुसार एलोरा में हिंदू, बौद्ध और जैन, तीनों की गुफाएँ हैं।'),
      ),
    ),
    step(
      'charvaka',
      cap(
        'Many other schools existed, like Charvaka (Lokayata). It said only the material world is real. It faded away, but people were free to choose.',
        "अन्य अनेक मत भी थे, जैसे 'चार्वाक' या 'लोकायत'। इसके अनुसार केवल भौतिक जगत ही सत्य है। यह विलुप्त हो गया, पर लोग मत चुनने को स्वतंत्र थे।",
      ),
      d => {
        boxLabel(d, [160, 60], cap('Charvaka / Lokayata', 'चार्वाक / लोकायत'), { size: 16, at: 0.2, role: 'primary' });
        thing(d, 'globe', { at: [100, 140], size: 34, start: 0.8 });
        label(d, [100, 196], cap('only this world', 'केवल भौतिक जगत'), { size: 13, at: 1.2 });
        [200, 236, 272].forEach((x, i) => front(d, { at: [x, 190], pose: 'stand', height: 60, start: 1.6 + i * 0.2 }));
        label(d, [236, 112], cap('free to choose', 'चुनने को स्वतंत्र'), { size: 13, at: 2.4 });
      },
      ['religion'],
    ),
    step(
      'shared',
      cap(
        'Vedic, Buddhist and Jain schools differed, yet shared ideas: dharma, karma, rebirth, and the search to end suffering and ignorance. That is the tree’s trunk.',
        'वैदिक, बौद्ध और जैन दर्शनों में भिन्नताएँ थीं, पर समान संकल्पनाएँ भी थीं: धर्म, कर्म, पुनर्जन्म, दुख और अज्ञान के अंत की खोज। यही वृक्ष का तना है।',
      ),
      d => {
        label(d, [160, 40], cap('shared trunk', 'साझा तना'), { size: 15, at: 0.2, role: 'primary' });
        [cap('dharma', 'धर्म'), cap('karma', 'कर्म'), cap('rebirth', 'पुनर्जन्म'), cap('end suffering', 'दुख का अंत')].forEach((t, i) =>
          boxLabel(d, [160, 76 + i * 36], t, { size: 13, at: 0.8 + i * 0.4, fill: 'tint', role: 'primary', w: 116 }),
        );
        [cap('Vedic', 'वैदिक'), cap('Buddhist', 'बौद्ध'), cap('Jain', 'जैन')].forEach((t, i) => {
          const p: Pt = [i === 1 ? 262 : 56, 80 + (i === 2 ? 80 : 0)];
          label(d, p, t, { size: 14, at: 2.6 + i * 0.2 });
          arrow(d, [p[0] + (i === 1 ? -26 : 26), p[1] + 8], [i === 1 ? 222 : 98, 120], { at: 2.8 + i * 0.2, role: 'accent', stroke: 2 });
        });
      },
      ['karma', 'पुनर्जन्म'],
      pick(
        cap('Which idea did all three schools share?', 'तीनों दर्शनों में कौन-सी संकल्पना समान थी?'),
        [cap('Karma', 'कर्म'), cap('Only the material world is real', 'केवल भौतिक जगत सत्य'), cap('Gods must be ignored', 'देवताओं को मत मानो')],
        cap('Karma', 'कर्म'),
        cap('Dharma, karma and rebirth were common to all three.', 'धर्म, कर्म और पुनर्जन्म तीनों में समान थे।'),
      ),
    ),
  ],
};

const tribes: Lesson = {
  id: 'social-ch7-tribes',
  section: 'folk-tribal',
  title: cap('Folk and tribal traditions', 'लोक और जनजातीय परंपराएँ'),
  steps: [
    step(
      'oral',
      cap(
        'India also has rich oral traditions, passed on by daily practice, not books. Folk ways pass through ordinary people; tribal ways through tribes.',
        'भारत में समृद्ध मौखिक परंपराएँ हैं, जो लिखित शास्त्रों से नहीं, नित्य अभ्यास से आगे बढ़ीं। लोक प्रथाएँ आम लोगों से, जनजातीय परंपराएँ जनजातियों से।',
      ),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'say', look: 'woman', height: 100, start: 0.2 });
        sitting(d, 170, 64, 0.6);
        sitting(d, 220, 64, 0.8, 'girl');
        sitting(d, 270, 64, 1);
        thing(d, 'book', { at: [250, 60], size: 18, start: 1.4 });
        crossOut(d, [250, 60], 22, { at: 1.8 });
      },
      ['traditions', 'tribes', 'परंपरा'],
    ),
    step(
      'what',
      cap(
        'A tribe is a group of families who share origin, culture and language. They live close together, have a chief, and keep no private property.',
        'जनजाति ऐसे परिवारों का समूह है जो सामान्य उत्पत्ति, संस्कृति और भाषा साझा करते हैं। वे पास-पास रहते हैं, उनका एक मुखिया होता है, निजी संपत्ति नहीं।',
      ),
      d => {
        ground(d);
        thing(d, 'hut', { at: [60, 196], size: 28, start: 0.2 });
        thing(d, 'hut', { at: [130, 196], size: 28, start: 0.4 });
        front(d, { at: [200, 196], pose: 'wave', height: 92, start: 0.8 });
        label(d, [200, 214], cap('chief', 'मुखिया'), { size: 13, at: 1 });
        people(d, [244, 264, 284], { height: 52, at: 1.2 });
        [cap('one language', 'एक भाषा'), cap('one culture', 'एक संस्कृति')].forEach((t, i) => boxLabel(d, [90 + i * 140, 50], t, { size: 14, at: 1.8 + i * 0.4, role: 'primary' }));
      },
      ['tribes', 'language', 'community'],
    ),
    step(
      'count',
      cap(
        `In 2011, India had ${FACTS.tribes2011} tribes, about ${FACTS.tribalMillions} million people. That is more than Australia and the UK together.`,
        `2011 में भारत में ${FACTS.tribes2011} जनजातियाँ थीं, जिनकी संख्या लगभग ${FACTS.tribalMillions} मिलियन थी। यह आस्ट्रेलिया और यूनाइटेड किंगडम की कुल जनसंख्या से अधिक है।`,
      ),
      d => {
        boxLabel(d, [160, 76], cap(`${FACTS.tribes2011} tribes`, `${FACTS.tribes2011} जनजातियाँ`), { size: 18, at: 0.2, role: 'primary', w: 180 });
        boxLabel(d, [160, 112], cap(`${FACTS.tribalMillions} million people`, `${FACTS.tribalMillions} मिलियन लोग`), { size: 15, at: 0.8 });
        people(d, [70, 100, 130, 160, 190, 220, 250], { height: 52, at: 1.4, every: 0.15 });
        label(d, [160, 46], cap('India, 2011', 'भारत, 2011'), { size: 15, at: 2.6 });
      },
      ['tribals', 'tribes'],
      pick(
        cap('How many tribes lived in India in 2011?', '2011 में भारत में कितनी जनजातियाँ थीं?'),
        [FACTS.tribes2011, FACTS.tribalMillions, FACTS.todaPeaks].map(n => cap(String(n), String(n))),
        cap(String(FACTS.tribes2011), String(FACTS.tribes2011)),
        cap(`${FACTS.tribes2011} tribes; ${FACTS.tribalMillions} million is the number of people.`, `${FACTS.tribes2011} जनजातियाँ; ${FACTS.tribalMillions} मिलियन लोगों की संख्या है।`),
      ),
    ),
    step(
      'bias',
      cap(
        "Some 19th-century scholars called tribes 'primitive'. Careful study of their rich, complex cultures has mostly rejected this unfair view.",
        "19वीं शताब्दी के कुछ मानव वैज्ञानिकों ने जनजातियों को 'आदिम' या 'हीन' कहा। उनकी समृद्ध संस्कृतियों के गहन अध्ययन से यह पक्षपातपूर्ण विचार नकार दिया गया।",
      ),
      d => {
        boxLabel(d, [100, 70], cap("'primitive'", "'आदिम'"), { size: 18, at: 0.2 });
        crossOut(d, [100, 70], 26, { at: 0.8 });
        boxLabel(d, [210, 150], cap('rich, complex culture', 'समृद्ध संस्कृति'), { size: 16, at: 1.4, role: 'primary' });
        tick(d, [210, 190], 12, { at: 2 });
      },
      ['tribals'],
    ),
  ],
};

const sacred: Lesson = {
  id: 'social-ch7-sacred-nature',
  section: 'folk-tribal',
  title: cap('Sharing and sacred nature', 'आदान-प्रदान और पवित्र प्रकृति'),
  steps: [
    step(
      'exchange',
      cap(
        'Tribal and folk traditions and the main schools have always shared gods, ideas, stories and customs, both ways. Lord Jagannath of Puri was first a tribal deity.',
        'जनजातीय-लोक परंपराओं और प्रमुख विचारधाराओं में देवताओं, कथाओं और रीतियों का दोनों ओर आदान-प्रदान हुआ। पुरी के भगवान जगन्नाथ मूल रूप से जनजाति देवता थे।',
      ),
      d => {
        const a = boxLabel(d, [80, 110], cap('tribal & folk', 'जनजातीय, लोक'), { size: 15, at: 0.2 });
        const b = boxLabel(d, [244, 110], cap('Hindu belief', 'हिंदू विश्वास'), { size: 15, at: 0.4 });
        arrow(d, [a.x1 + 4, 100], [b.x0 - 4, 100], { at: 1, role: 'primary' });
        arrow(d, [b.x0 - 4, 122], [a.x1 + 4, 122], { at: 1.5, role: 'accent' });
        label(d, [160, 176], cap('Jagannath, Puri (Odisha)', 'जगन्नाथ, पुरी (ओडिशा)'), { size: 14, at: 2.2 });
      },
      ['tribes', 'deity', 'cultural diffusion'],
    ),
    step(
      'nature',
      cap(
        'Folk, tribal and Hindu beliefs all see mountains, rivers, trees, plants, animals and some stones as sacred, because they have consciousness.',
        'लोक, जनजातीय और हिंदू विश्वास, तीनों में पर्वत, नदियाँ, पेड़, पौधे, जंतु और कुछ पत्थर पवित्र माने गए, क्योंकि इनमें चेतना है।',
      ),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [60, 196], size: 40, start: 0.2 });
        thing(d, 'river', { at: [130, 170], size: 26, start: 0.5 });
        thing(d, 'tree', { at: [190, 196], size: 32, start: 0.8 });
        animal(d, 'elephant', { at: [256, 196], scale: 1.1, start: 1.1 });
        label(d, [160, 46], cap('sacred', 'पवित्र'), { size: 20, at: 1.6, role: 'primary' });
      },
      ['mountain', 'river', 'tree', 'animals'],
    ),
    step(
      'toda',
      cap(
        `The Toda people of the Nilgiri hills (Tamil Nadu) say over ${FACTS.todaPeaks} peaks are homes of gods. The peaks are so sacred that they do not even point a finger at them.`,
        `नीलगिरि (तमिलनाडु) की टोडा जनजाति के अनुसार ${FACTS.todaPeaks} से अधिक शिखर देवी-देवताओं के निवास हैं। वे अंगुली से इनकी ओर संकेत भी नहीं करते।`,
      ),
      d => {
        ground(d);
        thing(d, 'mountain', { at: [200, 196], size: 70, start: 0.2 });
        person(d, { at: [70, 196], pose: 'point', look: 'adult', height: 100, start: 0.8, dash: true });
        crossOut(d, [112, 100], 14, { at: 1.6 });
        label(d, [210, 52], cap('Nilgiri hills', 'नीलगिरि पर्वत'), { size: 14, at: 2 });
      },
      ['mountain', 'tamil nadu', 'tribes'],
      pick(
        cap('What do the Toda people not do to the sacred peaks?', 'टोडा लोग पवित्र शिखरों की ओर क्या नहीं करते?'),
        [cap('Point a finger at them', 'अंगुली से संकेत'), cap('Look at them', 'उन्हें देखना'), cap('Pray to them', 'प्रार्थना करना')],
        cap('Point a finger at them', 'अंगुली से संकेत'),
        cap('The peaks are so sacred that they do not even point at them.', 'शिखर इतने पवित्र हैं कि वे उनकी ओर संकेत भी नहीं करते।'),
      ),
    ),
    step(
      'supreme',
      cap(
        'Many tribes also believe in a supreme god. Tribes of Arunachal Pradesh worship Donyi-Polo (sun and moon together). The Munda and Santhal worship Singbonga.',
        'अनेक जनजातियों में परमात्मा की संकल्पना है। अरुणाचल प्रदेश की जनजातियाँ डोनीपोलो (सूर्य और चंद्रमा का मिला रूप) को पूजती हैं। मुंडा और संथाल सिंगबोंगा को।',
      ),
      d => {
        thing(d, 'sun', { at: [70, 80], size: 26, start: 0.2 });
        thing(d, 'moon', { at: [130, 80], size: 20, start: 0.6 });
        label(d, [100, 136], cap('Donyi-Polo', 'डोनीपोलो'), { size: 15, at: 1 });
        label(d, [100, 158], cap('Arunachal Pradesh', 'अरुणाचल प्रदेश'), { size: 12, at: 1.2 });
        boxLabel(d, [234, 100], cap('Singbonga', 'सिंगबोंगा'), { size: 16, at: 1.8, role: 'primary' });
        label(d, [234, 136], cap('Munda, Santhal', 'मुंडा, संथाल'), { size: 13, at: 2.2 });
      },
      ['sun', 'moon', 'god', 'tribals'],
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  subject: 'social',
  number: 7,
  topicId: 'class6.social.7',
  title: { en: "India's Cultural Roots", hi: 'भारत की सांस्कृतिक जड़ें' },
  sections: SECTIONS,
  lessons: [
    tree,
    vedas,
    oral,
    oneTruth,
    society,
    timeline,
    upanishads,
    yoga,
    shvetaketu,
    nachiketa,
    gargi,
    buddhaLife,
    buddhaTeaching,
    jataka,
    mahavira,
    jainIdeas,
    rohineya,
    spread,
    tribes,
    sacred,
  ],
};
