/**
 * Class 6 Social Science, chapter 5: India, That Is Bharat (भारत, अर्थात इंडिया). Book: Class_6_Books/SST/fhes105.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `social-ch5-`. Test: __tests__/lineart/social/chapter5.test.ts.
 *
 * The book has no numbered sections, so every section's ref is "5". The map is our own simple outline
 * (`SUBCONTINENT` in the history kit), never a traced map; it labels only what a step needs.
 */
import type { Draw } from '@/lineart/draw';
import { ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  box,
  cap,
  draw,
  inscription,
  jamunTree,
  label,
  manuscript,
  subcontinent,
  SUBCONTINENT,
} from '@/lineart/gen/social/ch4-history-kit';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The book's facts that pictures and checks use. */
export const FACTS = {
  /** Rigveda: the land of seven rivers. */
  saptaRivers: 7,
  /** Ashoka's date, roughly, in BCE. */
  ashoka: 250,
  /** The Tamil poem praising a king is about this many years old. */
  tamilPoemYearsAgo: 2000,
  /** The Constitution came into force in this year. */
  constitution: 1950,
  /** A Persian emperor reached the Sindhu region in this century BCE. */
  persianCentury: 6,
  /** Xuanzang travelled from China in this century CE and went home after this many years. */
  xuanzangCentury: 7,
  xuanzangYears: 17,
  /** "Hindustan" was first used in a Persian inscription this many years ago. */
  hindustanYearsAgo: 1800,
  /** Regions the Mahabharata lists (a few of many), with today's names. */
  regions: [
    { old: cap('Kashmira', 'काश्मीर'), now: cap('Kashmir', 'कश्मीर'), at: [122, 46] as Pt },
    { old: cap('Kurukshetra', 'कुरुक्षेत्र'), now: cap('Haryana', 'हरियाणा'), at: [138, 84] as Pt },
    { old: cap('Pragjyotisha', 'प्राग्ज्योतिष'), now: cap('Assam', 'असम'), at: [236, 84] as Pt },
    { old: cap('Vanga', 'वंग'), now: cap('Bengal', 'बंगाल'), at: [210, 112] as Pt },
    { old: cap('Kachchha', 'कच्छ'), now: cap('Kutch', 'कच्छ'), at: [80, 112] as Pt },
    { old: cap('Kerala', 'केरल'), now: cap('Kerala', 'केरल'), at: [150, 182] as Pt },
  ],
  /** The book's table of names for India, by language. */
  names: [
    { lang: cap('Persian', 'फारसी'), name: cap('Hindu, Hind', 'हिंदू, हिंद') },
    { lang: cap('Greek', 'यूनानी'), name: cap('Indoi, Indike', 'इंडोई, इंडिके') },
    { lang: cap('Chinese', 'चीनी'), name: cap('Yintu, Tianzhu', 'यिंतू, तियन्जू') },
    { lang: cap('Latin', 'लैटिन'), name: cap('India', 'इंडिया') },
    { lang: cap('English', 'अंग्रेजी'), name: cap('India', 'इंडिया') },
    { lang: cap('French', 'फ्रेंच'), name: cap('Inde', 'इन्डे') },
  ],
};

/** The year of Ashoka written as a signed year (BCE negative), for the timeline checks. */
export const ashokaYear = -FACTS.ashoka;

const SECTIONS: Section[] = [
  { id: 'land', title: cap('The Indian subcontinent', 'भारतीय उपमहाद्वीप'), ref: '5' },
  { id: 'indian-names', title: cap('How Indians named India', 'भारतीयों ने भारत नाम कैसे दिया?'), ref: '5' },
  { id: 'foreign-names', title: cap('How foreigners named India', 'विदेशियों ने इंडिया नाम कैसे रखा'), ref: '5' },
];

/** Words joined by arrows in one row: how one name became another. */
function chain(d: Draw, words: Bi[], o: { y?: number; x0?: number; x1?: number; size?: number; at?: number; role?: 'ink' | 'primary' | 'accent' } = {}): void {
  const { y = 120, x0 = 50, x1 = 270, size = 15 } = o;
  const gap = words.length > 1 ? (x1 - x0) / (words.length - 1) : 0;
  let t = o.at ?? d.t;
  words.forEach((w, i) => {
    const x = x0 + i * gap;
    label(d, [x, y + 5], w, { size, at: t, role: i === words.length - 1 ? (o.role ?? 'primary') : 'ink' });
    t += 0.5;
    if (i < words.length - 1) {
      arrow(d, [x + gap * 0.38, y], [x + gap * 0.62, y], { at: t, stroke: 2 });
      t += 0.4;
    }
  });
  d.at(t);
}

/** Small wave lines for a sea, centred on `c`. */
function sea(d: Draw, c: Pt, name: Bi, o: { at?: number; dy?: number } = {}): void {
  const at = o.at ?? d.t;
  for (let r = 0; r < 2; r++) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 6; i++) pts.push([c[0] - 24 + i * 8, c[1] + r * 7 + (i % 2 ? -3 : 3)]);
    d.path(pts, { role: 'primary', stroke: 1.5, at: at + r * 0.15, dur: 0.3 });
  }
  label(d, [c[0], c[1] + (o.dy ?? 24)], name, { size: 12, role: 'primary', at: at + 0.3 });
}

/** A place dot on the map with its name outside the map, joined by a dashed leader line. */
function callout(d: Draw, dot: Pt, name: Bi, at: Pt, o: { anchor?: 'start' | 'middle' | 'end'; t?: number; role?: 'ink' | 'primary' | 'accent' } = {}): void {
  const t = o.t ?? d.t;
  const anchor = o.anchor ?? 'middle';
  d.circle(dot, 3.5, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: t, dur: 0.2 });
  const end: Pt = [anchor === 'start' ? at[0] - 4 : anchor === 'end' ? at[0] + 4 : at[0], anchor === 'middle' ? at[1] + (at[1] < dot[1] ? 4 : -14) : at[1] - 4];
  const len = Math.hypot(end[0] - dot[0], end[1] - dot[1]) || 1;
  const from: Pt = [dot[0] + ((end[0] - dot[0]) * 7) / len, dot[1] + ((end[1] - dot[1]) * 7) / len];
  d.line(from, end, { role: 'grid', stroke: 1.5, dash: true, at: t + 0.1, dur: 0.3 });
  label(d, at, name, { size: 12, anchor, role: o.role ?? 'ink', at: t + 0.3 });
}

/** The subcontinent outline drawn smaller on the left, so a list fits on the right. */
const MINI = (p: Pt): Pt => [24 + (p[0] - 60) * 0.72, 22 + (p[1] - 24) * 0.98];
function miniMap(d: Draw, o: { at?: number } = {}): void {
  d.poly(SUBCONTINENT.map(MINI), { stroke: 2.5, fill: 'tint', fillOpacity: 0.25, dur: 0.6, at: o.at ?? d.t });
}

// ---------------------------------------------------------------------------------------------------
// The land

const subcontinentLesson: Lesson = {
  id: 'social-ch5-subcontinent',
  section: 'land',
  title: cap('The Indian subcontinent', 'भारतीय उपमहाद्वीप'),
  steps: [
    step(
      'outline',
      cap(
        'Today India is a modern nation with set borders and states. Long ago this part of the world, the Indian subcontinent, had other names and other borders.',
        'आज भारत एक आधुनिक राष्ट्र है, जिसकी सीमाएँ और राज्य तय हैं। बहुत पहले विश्व के इस भाग, ‘भारतीय उपमहाद्वीप’, के नाम और सीमाएँ अलग थीं।',
      ),
      d => {
        subcontinent(d);
        d.after(0.6);
        label(d, [168, 88], cap('Indian', 'भारतीय'), { size: 14, role: 'primary' });
        label(d, [168, 106], cap('subcontinent', 'उपमहाद्वीप'), { size: 14, role: 'primary' });
      },
      ['subcontinent', 'india', 'nation', 'border'],
    ),
    step(
      'natural-borders',
      cap(
        'Look at the natural borders: the Himalaya mountains in the north, the Arabian Sea in the west, the Bay of Bengal in the east and the Indian Ocean in the south.',
        'प्राकृतिक सीमाएँ देखो: उत्तर में हिमालय पर्वत, पश्चिम में अरब सागर, पूर्व में बंगाल की खाड़ी और दक्षिण में हिंद महासागर।',
      ),
      d => {
        subcontinent(d, { mountains: true, dur: 0.6 });
        d.after(0.8);
        label(d, [172, 26], cap('Himalaya', 'हिमालय'), { size: 13, role: 'accent' });
        d.after(0.4);
        sea(d, [64, 160], cap('Arabian Sea', 'अरब सागर'));
        d.after(0.6);
        sea(d, [252, 150], cap('Bay of Bengal', 'बंगाल की खाड़ी'));
        d.after(0.6);
        sea(d, [200, 200], cap('Indian Ocean', 'हिंद महासागर'), { dy: 22 });
      },
      ['mountain', 'sea', 'ocean', 'natural'],
      {
        question: cap('What is in the north of the subcontinent?', 'उपमहाद्वीप के उत्तर में क्या है?'),
        options: [cap('the Himalaya mountains', 'हिमालय पर्वत'), cap('the Bay of Bengal', 'बंगाल की खाड़ी'), cap('the Arabian Sea', 'अरब सागर')],
        answer: 0,
        why: cap('The snowy Himalaya mountains stand in the north.', 'हिमाच्छादित हिमालय पर्वत उत्तर में हैं।'),
      },
    ),
    step(
      'sources',
      cap(
        'India was called by many names, by its own people and by visitors. We find these names in old books, in travellers’ accounts and in inscriptions.',
        'भारत को उसके निवासियों और विदेशी आगंतुकों ने कई नामों से बुलाया। ये नाम प्राचीन पुस्तकों, यात्रियों के वृत्तांतों और शिलालेखों में मिलते हैं।',
      ),
      d => {
        draw(d, manuscript, [60, 100], 32, { at: 0.2 });
        label(d, [60, 150], cap('old books', 'प्राचीन पुस्तकें'), { at: 0.5 });
        ground(d, 196, { at: 0.8 });
        person(d, { at: [160, 196], pose: 'walk', look: 'adult', height: 100, holding: 'bag', start: 0.8 });
        label(d, [160, 76], cap('traveller', 'यात्री'), { at: 1.2 });
        draw(d, inscription, [262, 100], 34, { at: 1.6 });
        label(d, [262, 150], cap('inscription', 'शिलालेख'), { at: 1.9 });
      },
      ['name', 'pilgrim', 'manuscript'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// How Indians named India

const saptaSaindhava: Lesson = {
  id: 'social-ch5-sapta-saindhava',
  section: 'indian-names',
  title: cap('Land of seven rivers', 'सप्त सैंधव'),
  steps: [
    step(
      'rigveda',
      cap(
        'The Rigveda is India’s oldest text. It calls the north-west of the subcontinent ‘Sapta Saindhava’: the land of seven rivers.',
        'ऋग्वेद भारत का सबसे प्राचीन ग्रंथ है। इसमें उपमहाद्वीप के उत्तर-पश्चिमी क्षेत्र को ‘सप्त सैंधव’ कहा गया है, अर्थात ‘सात नदियों की भूमि’।',
      ),
      d => {
        thing(d, 'book', { at: [52, 70], size: 22 });
        label(d, [52, 104], cap('Rigveda', 'ऋग्वेद'), { size: 13 });
        d.after(0.5);
        for (let i = 0; i < FACTS.saptaRivers; i++) {
          const x = 104 + i * 26;
          const pts: Pt[] = [];
          for (let k = 0; k <= 6; k++) pts.push([x + (k % 2 ? 6 : -6) + k * 2, 50 + k * 20]);
          d.path(pts, { role: 'primary', stroke: 2.5, at: d.t + i * 0.25, dur: 0.4 });
          label(d, [x + 6, 186], `${i + 1}`, { size: 13, at: d.t + i * 0.25 + 0.3 });
        }
        d.after(FACTS.saptaRivers * 0.25 + 0.5);
        label(d, [200, 34], cap('7 rivers', '7 नदियाँ'), { size: 15, role: 'primary' });
      },
      ['river', 'vedas', 'rigveda'],
    ),
    step(
      'saindhava',
      cap(
        '‘Saindhava’ comes from ‘Sindhu’. Sindhu means the Indus river, or just any river.',
        '‘सैंधव’ शब्द ‘सिंधु’ से आया है। सिंधु का आशय सिंधु नदी या सामान्यतः किसी भी नदी से है।',
      ),
      d => {
        chain(d, [cap('Sindhu', 'सिंधु'), cap('Saindhava', 'सैंधव')], { y: 90, x0: 90, x1: 230, size: 18 });
        d.after(0.4);
        thing(d, 'river', { at: [160, 150], size: 30 });
        label(d, [160, 206], cap('Sindhu = river', 'सिंधु = नदी'), { size: 14, role: 'primary' });
      },
      ['river', 'name'],
      {
        question: cap('‘Sapta Saindhava’ means…', '‘सप्त सैंधव’ का अर्थ है…'),
        options: [cap('land of seven rivers', 'सात नदियों की भूमि'), cap('land of seven mountains', 'सात पर्वतों की भूमि'), cap('island of the jamun tree', 'जामुन वृक्ष का द्वीप')],
        answer: 0,
        why: cap('Sapta is seven; Saindhava comes from Sindhu, a river.', 'सप्त यानी सात; सैंधव ‘सिंधु’ (नदी) से बना है।'),
      },
    ),
  ],
};

const mahabharata: Lesson = {
  id: 'social-ch5-mahabharata-regions',
  section: 'indian-names',
  title: cap('Regions in the Mahabharata', 'महाभारत के क्षेत्र'),
  steps: [
    step(
      'regions',
      cap(
        'The Mahabharata lists many regions: Kashmira, Kurukshetra, Vanga, Pragjyotisha, Kachchha, Kerala and more. Look: they spread over the whole subcontinent.',
        'महाभारत में अनेक क्षेत्र सूचीबद्ध हैं: काश्मीर, कुरुक्षेत्र, वंग, प्राग्ज्योतिष, कच्छ, केरल आदि। देखो: ये पूरे उपमहाद्वीप में फैले हैं।',
      ),
      d => {
        miniMap(d);
        d.after(0.7);
        FACTS.regions.forEach((r, i) => {
          const t = d.t + i * 0.5;
          const p = MINI(r.at);
          d.circle(p, 3.5, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: t, dur: 0.2 });
          const left = i === 2 || i === 3 || i === 5;
          label(d, [p[0] + (left ? -8 : 8), p[1] + 4], `${i + 1}`, { size: 11, anchor: left ? 'end' : 'start', at: t });
          label(d, [196, 50 + i * 28], `${i + 1}`, { size: 13, anchor: 'start', at: t + 0.2 });
          label(d, [212, 50 + i * 28], r.old, { size: 13, anchor: 'start', at: t + 0.2 });
        });
      },
      ['mahabharat', 'region', 'map'],
    ),
    step(
      'today',
      cap(
        'Many of these old names live on today. Vanga is part of Bengal. Pragjyotisha is partly Assam. Kurukshetra is part of Haryana.',
        'इनमें से कई पुराने नाम आज भी हैं। वंग बंगाल का भाग है। प्राग्ज्योतिष कुछ-कुछ असम का भाग है। कुरुक्षेत्र हरियाणा का भाग है।',
      ),
      d => {
        label(d, [90, 40], cap('then', 'तब'), { size: 14, role: 'primary' });
        label(d, [230, 40], cap('today', 'आज'), { size: 14, role: 'primary' });
        FACTS.regions.slice(1, 5).forEach((r, i) => {
          const y = 76 + i * 34;
          label(d, [90, y], r.old, { size: 14, at: 0.4 + i * 0.6 });
          arrow(d, [150, y - 5], [180, y - 5], { at: 0.6 + i * 0.6, stroke: 1.5 });
          label(d, [230, y], r.now, { size: 14, at: 0.8 + i * 0.6 });
        });
      },
      ['assam', 'haryana', 'name'],
      {
        question: cap('Vanga is part of which region today?', 'वंग आज किस क्षेत्र का भाग है?'),
        options: [cap('Bengal', 'बंगाल'), cap('Kerala', 'केरल'), cap('Kashmir', 'कश्मीर')],
        answer: 0,
        why: cap('The book says Vanga is part of Bengal.', 'पुस्तक के अनुसार वंग बंगाल का भाग है।'),
      },
    ),
  ],
};

const bharatavarsha: Lesson = {
  id: 'social-ch5-bharatavarsha',
  section: 'indian-names',
  title: cap('Bharatavarsha', 'भारतवर्ष'),
  steps: [
    step(
      'whole-land',
      cap(
        'The Mahabharata uses ‘Bharatavarsha’ for the whole subcontinent. Bharatavarsha means the country of the Bharatas.',
        'महाभारत में ‘भारतवर्ष’ शब्द समूचे उपमहाद्वीप के लिए आया है। भारतवर्ष से आशय ‘भरत’ के देश से है।',
      ),
      d => {
        subcontinent(d, { dur: 0.6 });
        d.after(0.7);
        label(d, [168, 86], cap('Bharatavarsha', 'भारतवर्ष'), { size: 16, role: 'primary' });
        d.after(0.6);
        label(d, [168, 106], cap('= land of Bharata', '= भरत का देश'), { size: 13 });
      },
      ['bharat', 'mahabharat', 'country'],
    ),
    step(
      'bharata',
      cap(
        '‘Bharata’ is first named in the Rigveda. There it is one main Vedic group of people. Later books use the name Bharata for different kings.',
        '‘भरत’ नाम सबसे पहले ऋग्वेद में आया। वहाँ यह लोगों का एक प्रमुख वैदिक समूह है। बाद के साहित्य में विभिन्न राजाओं के लिए ‘भरत’ नाम आया।',
      ),
      d => {
        ground(d);
        [50, 84, 118].forEach((x, i) => person(d, { at: [x, 196], pose: 'stand', look: i === 1 ? 'woman' : 'adult', height: 92, start: i * 0.3 }));
        label(d, [84, 70], cap('Rigveda: a group', 'ऋग्वेद: एक समूह'), { size: 13, at: 1 });
        d.after(1.4);
        arrow(d, [150, 140], [190, 140], { stroke: 2 });
        d.after(0.4);
        person(d, { at: [250, 196], pose: 'stand', look: 'adult', height: 104 });
        d.path([[238, 74], [242, 62], [250, 70], [258, 62], [262, 74]], { role: 'accent', stroke: 2.5 });
        label(d, [250, 50], cap('later: kings', 'बाद में: राजा'), { size: 13 });
      },
      ['bharat', 'rigveda', 'king'],
      {
        question: cap('Where is the name ‘Bharata’ first found?', '‘भरत’ नाम सबसे पहले कहाँ मिलता है?'),
        options: [cap('in the Rigveda', 'ऋग्वेद में'), cap('in a Greek book', 'एक यूनानी ग्रंथ में'), cap('in the Constitution', 'संविधान में')],
        answer: 0,
        why: cap('The Rigveda names the Bharatas, a main Vedic group.', 'ऋग्वेद में ‘भरत’ एक प्रमुख वैदिक समूह का नाम है।'),
      },
    ),
  ],
};

const jambudvipa: Lesson = {
  id: 'social-ch5-jambudvipa',
  section: 'indian-names',
  title: cap('Jambudvipa', 'जम्बूद्वीप'),
  steps: [
    step(
      'jamun',
      cap(
        'The Mahabharata also says ‘Jambudvipa’: the island of the jamun tree. The jamun is a common tree in India. Later Jambudvipa came to mean the subcontinent.',
        'महाभारत में ‘जम्बूद्वीप’ भी आया है: ‘जामुन वृक्ष का द्वीप’। जामुन भारत का एक सामान्य पेड़ है। आगे जम्बूद्वीप उपमहाद्वीप का पर्याय बन गया।',
      ),
      d => {
        draw(d, jamunTree, [90, 120], 60, { at: 0.2 });
        label(d, [90, 200], cap('jamun tree', 'जामुन वृक्ष'), { size: 14, at: 0.8 });
        d.after(1.2);
        label(d, [230, 96], cap('Jambu = jamun', 'जम्बू = जामुन'), { size: 14 });
        d.after(0.5);
        label(d, [230, 126], cap('dvipa = island', 'द्वीप = द्वीप'), { size: 14 });
        d.after(0.5);
        label(d, [230, 162], cap('Jambudvipa', 'जम्बूद्वीप'), { size: 17, role: 'primary' });
      },
      ['jamun', 'tree', 'island'],
    ),
    step(
      'ashoka',
      cap(
        `Emperor Ashoka (about ${FACTS.ashoka} BCE) used ‘Jambudvipa’ for all of India in an inscription. It then took in today’s Bangladesh, Pakistan and parts of Afghanistan.`,
        `सम्राट अशोक (लगभग ${FACTS.ashoka} सा.सं.पू.) ने एक शिलालेख में पूरे भारत के लिए ‘जम्बूद्वीप’ लिखा। उसमें आज के बांग्लादेश, पाकिस्तान और अफगानिस्तान के भाग भी थे।`,
      ),
      d => {
        subcontinent(d, { dur: 0.6 });
        d.after(0.6);
        draw(d, inscription, [164, 86], 17);
        label(d, [164, 118], cap('Ashoka', 'अशोक'), { size: 13 });
        d.after(0.6);
        callout(d, [92, 72], cap('Afghanistan', 'अफगानिस्तान'), [30, 32], { anchor: 'start', t: d.t });
        callout(d, [92, 100], cap('Pakistan', 'पाकिस्तान'), [34, 150], { anchor: 'start', t: d.t + 0.5 });
        callout(d, [226, 96], cap('Bangladesh', 'बांग्लादेश'), [292, 140], { anchor: 'end', t: d.t + 1 });
      },
      ['ashoka', 'emperor', 'pakistan', 'bangladesh'],
      {
        question: cap('What does ‘Jambudvipa’ mean?', '‘जम्बूद्वीप’ का अर्थ क्या है?'),
        options: [cap('island of the jamun tree', 'जामुन वृक्ष का द्वीप'), cap('land of seven rivers', 'सात नदियों की भूमि'), cap('land of the Bharatas', 'भरत का देश')],
        answer: 0,
        why: cap('Jambu is the jamun tree; dvipa is an island.', 'जम्बू यानी जामुन और द्वीप यानी द्वीप।'),
      },
    ),
  ],
};

const vishnuPurana: Lesson = {
  id: 'social-ch5-vishnu-purana',
  section: 'indian-names',
  title: cap('Bharat in the Vishnu Purana', 'विष्णु पुराण में भारत'),
  steps: [
    step(
      'north-south',
      cap(
        'The Vishnu Purana says: the land north of the sea and south of the snowy mountains is called Bharat.',
        'विष्णु पुराण कहता है: वह देश जो समुद्र के उत्तर में और हिमाच्छादित पर्वतों के दक्षिण में है, उसे भारत कहते हैं।',
      ),
      d => {
        thing(d, 'mountain', { at: [118, 72], size: 22 });
        thing(d, 'mountain', { at: [160, 72], size: 24, start: 0.2 });
        thing(d, 'mountain', { at: [202, 72], size: 22, start: 0.4 });
        label(d, [262, 58], cap('snowy', 'हिमाच्छादित'), { size: 12, at: 0.6 });
        label(d, [262, 74], cap('mountains', 'पर्वत'), { size: 12, at: 0.6 });
        d.after(1);
        sea(d, [160, 192], cap('sea', 'समुद्र'), { dy: 22 });
        d.after(0.8);
        arrow(d, [160, 112], [160, 82], { stroke: 2 });
        arrow(d, [160, 150], [160, 178], { stroke: 2 });
        label(d, [160, 133], cap('Bharat', 'भारत'), { size: 20, role: 'primary', at: d.t + 0.3 });
      },
      ['bharat', 'mountain', 'sea', 'snow'],
      {
        question: cap('In the Vishnu Purana, what lies north of Bharat?', 'विष्णु पुराण के अनुसार भारत के उत्तर में क्या है?'),
        options: [cap('snowy mountains', 'हिमाच्छादित पर्वत'), cap('the sea', 'समुद्र'), cap('a desert', 'मरुस्थल')],
        answer: 0,
        why: cap('Bharat is south of the snowy mountains and north of the sea.', 'भारत हिमाच्छादित पर्वतों के दक्षिण और समुद्र के उत्तर में है।'),
      },
    ),
    step(
      'bharatam',
      cap(
        'The name ‘Bharat’ is still used. In north India it is usually written ‘Bharat’. In south India it is often ‘Bharatam’.',
        '‘भारत’ नाम आज भी प्रयोग में है। उत्तर भारत में इसे सामान्यतः ‘भारत’ लिखते हैं, जबकि दक्षिण भारत में प्रायः ‘भारतम्’ लिखते हैं।',
      ),
      d => {
        subcontinent(d, { dur: 0.6 });
        d.after(0.7);
        label(d, [160, 88], cap('Bharat', 'भारत'), { size: 16, role: 'primary' });
        d.line([122, 112], [206, 112], { role: 'grid', stroke: 1.5, dash: true, at: d.t + 0.4 });
        d.after(0.8);
        callout(d, [156, 150], cap('Bharatam', 'भारतम्'), [244, 176], { role: 'accent' });
        label(d, [34, 60], cap('north', 'उत्तर'), { size: 12, anchor: 'start', at: d.t + 0.4 });
        label(d, [34, 190], cap('south', 'दक्षिण'), { size: 12, anchor: 'start', at: d.t + 0.6 });
      },
      ['bharat', 'north', 'south'],
    ),
  ],
};

const tamilPoem: Lesson = {
  id: 'social-ch5-tamil-poem',
  section: 'indian-names',
  title: cap('A Tamil poem', 'एक तमिल कविता'),
  steps: [
    step(
      'four-sides',
      cap(
        `A Tamil poem about ${FACTS.tamilPoemYearsAgo} years old praises a king known from Kanyakumari in the south to the great mountain in the north, and from the eastern to the western ocean.`,
        `लगभग ${FACTS.tamilPoemYearsAgo} वर्ष पुरानी एक तमिल कविता एक राजा की प्रशंसा करती है, जिसका नाम दक्षिण में कन्याकुमारी से उत्तर में महान पर्वत तक, पूर्व से पश्चिम के महासागर तक जाना जाता है।`,
      ),
      d => {
        subcontinent(d, { dur: 0.6 });
        d.after(0.7);
        callout(d, [128, 32], cap('great mountain', 'महान पर्वत'), [34, 30], { anchor: 'start', role: 'accent' });
        d.after(0.4);
        callout(d, [152, 196], cap('Kanyakumari', 'कन्याकुमारी'), [210, 210], { anchor: 'start' });
        d.after(0.5);
        label(d, [40, 150], cap('western', 'पश्चिमी'), { size: 12, anchor: 'start', role: 'primary' });
        label(d, [40, 164], cap('ocean', 'महासागर'), { size: 12, anchor: 'start', role: 'primary' });
        d.after(0.4);
        label(d, [292, 150], cap('eastern', 'पूर्वी'), { size: 12, anchor: 'end', role: 'primary' });
        label(d, [292, 164], cap('ocean', 'महासागर'), { size: 12, anchor: 'end', role: 'primary' });
      },
      ['tamil', 'king', 'ocean', 'mountain'],
    ),
    step(
      'geography',
      cap(
        'So from north to south, people of every part of India had one picture of Bharat. Ancient Indians knew their geography well.',
        'इस तरह देश के अलग-अलग भागों ने भारत की एक-सी परिभाषा अपनाई। प्रतीत होता है कि प्राचीन भारतीय अपने भूगोल को अच्छी तरह जानते थे।',
      ),
      d => {
        thing(d, 'compass', { at: [80, 110], size: 40 });
        d.after(0.8);
        label(d, [80, 172], cap('geography', 'भूगोल'), { size: 14 });
        d.after(0.4);
        box(d, [220, 80], 110, 30, cap('north: Bharat', 'उत्तर: भारत'), { size: 13 });
        d.after(0.4);
        box(d, [220, 140], 110, 30, cap('south: Bharatam', 'दक्षिण: भारतम्'), { size: 13 });
        d.after(0.4);
        label(d, [220, 184], cap('one land', 'एक देश'), { size: 15, role: 'primary' });
      },
      ['geography', 'north', 'south'],
      {
        question: cap('Where is Kanyakumari?', 'कन्याकुमारी कहाँ है?'),
        options: [cap('in the far south', 'सुदूर दक्षिण में'), cap('in the far north', 'सुदूर उत्तर में'), cap('in the east', 'पूर्व में')],
        answer: 0,
        why: cap('The poem goes from Kanyakumari in the south to the mountain in the north.', 'कविता दक्षिण में कन्याकुमारी से उत्तर में पर्वत तक जाती है।'),
      },
    ),
  ],
};

const constitution: Lesson = {
  id: 'social-ch5-constitution',
  section: 'indian-names',
  title: cap('India, that is Bharat', 'भारत, अर्थात इंडिया'),
  steps: [
    step(
      'first-line',
      cap(
        'The Constitution of India begins with ‘India, that is Bharat’. The Hindi copy says ‘भारत, अर्थात इंडिया’. A constitution sets out a country’s main rules and laws.',
        'भारतीय संविधान की शुरुआत ‘इंडिया, दैट इज भारत’ से होती है। हिंदी अनुवाद में ‘भारत, अर्थात इंडिया’ है। संविधान देश के आधारभूत सिद्धांत और कानून बताता है।',
      ),
      d => {
        d.rect([90, 40], [230, 200], { stroke: 3, fill: 'tint', fillOpacity: 0.3, dur: 0.6 });
        label(d, [160, 66], cap('Constitution', 'संविधान'), { size: 15, at: 0.5 });
        d.line([110, 76], [210, 76], { stroke: 1.5, at: 0.7 });
        d.after(1);
        label(d, [160, 110], cap('India,', 'भारत,'), { size: 18, role: 'primary' });
        d.after(0.5);
        label(d, [160, 138], cap('that is', 'अर्थात'), { size: 15 });
        d.after(0.5);
        label(d, [160, 168], cap('Bharat', 'इंडिया'), { size: 18, role: 'primary' });
      },
      ['constitution', 'india', 'bharat'],
    ),
    step(
      'year',
      cap(
        `The Constitution came into force in ${FACTS.constitution}. You will study it in Class 7.`,
        `भारतीय संविधान ${FACTS.constitution} में लागू हुआ। इसका अध्ययन तुम कक्षा 7 में करोगे।`,
      ),
      d => {
        d.line([30, 130], [294, 130], { stroke: 3, dur: 0.6 });
        d.path([[285, 124], [294, 130], [285, 136]], { stroke: 3, at: 0.5, dur: 0.15 });
        [1900, 1950, 2000].forEach((y, i) => {
          const x = 50 + i * 100;
          d.line([x, 124], [x, 136], { stroke: 2.5, at: 0.7 + i * 0.2 });
          label(d, [x, 156], `${y}`, { size: 13, at: 0.8 + i * 0.2, role: y === FACTS.constitution ? 'primary' : 'ink' });
        });
        d.after(1.6);
        thing(d, 'book', { at: [150, 80], size: 22 });
        arrow(d, [150, 104], [150, 122], { stroke: 2 });
        label(d, [210, 84], cap('in force', 'लागू'), { size: 14, role: 'primary' });
      },
      ['constitution', 'year'],
      {
        question: cap('When did the Constitution come into force?', 'संविधान कब लागू हुआ?'),
        options: [`${FACTS.constitution}`, `${FACTS.constitution - 3}`, `${FACTS.constitution + 10}`].map(t => cap(t, t)),
        answer: 0,
        why: cap(`The book says it came into force in ${FACTS.constitution}.`, `पुस्तक के अनुसार यह ${FACTS.constitution} में लागू हुआ।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// How foreigners named India

const persians: Lesson = {
  id: 'social-ch5-persians',
  section: 'foreign-names',
  title: cap('Sindhu becomes Hindu', 'सिंधु से हिंदू'),
  steps: [
    step(
      'emperor',
      cap(
        `Among foreigners, the people of ancient Iran (Persia) named India first. In the ${FACTS.persianCentury}th century BCE a Persian emperor took control of the Sindhu region.`,
        `विदेशियों में सबसे पहले प्राचीन ईरान (फारस) के निवासियों ने भारत का उल्लेख किया। छठी शताब्दी सा.सं.पू. में एक फारसी सम्राट ने सिंधु क्षेत्र पर नियंत्रण किया।`,
      ),
      d => {
        label(d, [66, 44], cap('Persia (Iran)', 'फारस (ईरान)'), { size: 13 });
        ground(d, 196, { at: 0.3 });
        person(d, { at: [66, 196], pose: 'walk', look: 'adult', height: 96, start: 0.4, move: { at: 1, dur: 1.4, translate: [90, 0] } });
        arrow(d, [118, 40], [200, 40], { stroke: 2.5, at: 1.2, dur: 1 });
        thing(d, 'river', { at: [256, 160], size: 32, start: 2.4 });
        label(d, [252, 44], cap('Sindhu region', 'सिंधु क्षेत्र'), { size: 13, role: 'primary', at: 2.6 });
      },
      ['iran', 'emperor', 'region'],
    ),
    step(
      'hindu',
      cap(
        'In Persian, ‘Sindhu’ became ‘Hind’, ‘Hidu’ or ‘Hindu’. In old Persian ‘Hindu’ is only a place name. It does not mean the Hindu religion here.',
        'फारसी भाषा में ‘सिंधु’ बदलकर ‘हिंद’, ‘हिदु’ या ‘हिंदू’ हो गया। प्राचीन फारसी में ‘हिंदू’ पूर्णतया एक भौगोलिक शब्द है, यहाँ इसका अर्थ हिंदू धर्म नहीं है।',
      ),
      d => {
        chain(d, [cap('Sindhu', 'सिंधु'), cap('Hindu', 'हिंदू')], { y: 80, x0: 90, x1: 230, size: 20 });
        d.after(0.3);
        label(d, [90, 112], cap('S', 'स'), { size: 16, role: 'accent' });
        label(d, [230, 112], cap('H', 'ह'), { size: 16, role: 'accent' });
        d.after(0.6);
        thing(d, 'globe', { at: [160, 170], size: 24 });
        label(d, [240, 174], cap('a place name', 'भौगोलिक शब्द'), { size: 13, role: 'primary' });
      },
      ['name', 'language'],
      {
        question: cap('What did ‘Hindu’ mean in old Persian?', 'प्राचीन फारसी में ‘हिंदू’ का अर्थ क्या था?'),
        options: [cap('a place: the Sindhu region', 'एक स्थान: सिंधु क्षेत्र'), cap('a religion', 'एक धर्म'), cap('a king', 'एक राजा')],
        answer: 0,
        why: cap('In old Persian, ‘Hindu’ is only a geographic word.', 'प्राचीन फारसी में ‘हिंदू’ केवल एक भौगोलिक शब्द है।'),
      },
    ),
  ],
};

const greeks: Lesson = {
  id: 'social-ch5-greeks',
  section: 'foreign-names',
  title: cap('Indoi and Indike', 'इंडोई और इंडिके'),
  steps: [
    step(
      'drop-h',
      cap(
        'The ancient Greeks learnt the name from the Persians. Greek had no ‘H’ sound, so they dropped it: Hindu became ‘Indoi’ or ‘Indike’.',
        'प्राचीन यूनानियों ने यह नाम फारसी स्रोतों से लिया। उन्होंने ‘ह’ अक्षर हटा दिया, क्योंकि यह यूनानी भाषा में नहीं था। हिंदू से ‘इंडोई’ या ‘इंडिके’ बना।',
      ),
      d => {
        chain(d, [cap('Sindhu', 'सिंधु'), cap('Hindu', 'हिंदू'), cap('Indoi', 'इंडोई')], { y: 90, x0: 60, x1: 260, size: 18 });
        d.after(0.4);
        label(d, [160, 150], cap('H ✗', 'ह ✗'), { size: 20, role: 'accent' });
        d.after(0.4);
        label(d, [160, 186], cap('Persian → Greek', 'फारसी → यूनानी'), { size: 14 });
      },
      ['greece', 'name'],
      {
        question: cap('Why did the Greeks say ‘Indoi’, not ‘Hindoi’?', 'यूनानियों ने ‘इंडोई’ क्यों कहा?'),
        options: [cap('Greek had no ‘H’ letter', 'यूनानी में ‘ह’ अक्षर नहीं था'), cap('a king ordered it', 'राजा का आदेश था'), cap('it means river', 'इसका अर्थ नदी है')],
        answer: 0,
        why: cap('They dropped the first letter ‘H’ because Greek did not have it.', 'उन्होंने पहला अक्षर ‘ह’ हटा दिया, क्योंकि यूनानी में यह नहीं था।'),
      },
    ),
    step(
      'india',
      cap(
        'From these came ‘India’ in Latin and English, and ‘Inde’ in French. All these names grew from ‘Sindhu’.',
        'इन्हीं से लैटिन और अंग्रेजी में ‘इंडिया’ तथा फ्रेंच में ‘इन्डे’ बना। ये सभी नाम ‘सिंधु’ से निकले हैं।',
      ),
      d => {
        label(d, [60, 124], cap('Sindhu', 'सिंधु'), { size: 18, role: 'primary' });
        const ends: Array<{ y: number; t: Bi }> = [
          { y: 70, t: cap('Hindu', 'हिंदू') },
          { y: 124, t: cap('Indoi', 'इंडोई') },
          { y: 178, t: cap('India, Inde', 'इंडिया, इन्डे') },
        ];
        ends.forEach((e, i) => {
          arrow(d, [104, 118], [170, e.y - 5], { at: 0.5 + i * 0.6, stroke: 2 });
          label(d, [230, e.y], e.t, { size: 16, at: 0.9 + i * 0.6 });
        });
      },
      ['india', 'english', 'name'],
    ),
  ],
};

const chinese: Lesson = {
  id: 'social-ch5-chinese',
  section: 'foreign-names',
  title: cap('Names from China', 'चीनी नाम'),
  steps: [
    step(
      'yintu',
      cap(
        'The ancient Chinese were also in touch with India. Their books call India ‘Yintu’ or ‘Yindu’. This word also comes from ‘Sindhu’.',
        'प्राचीन चीनियों ने भी भारत से संपर्क रखा। उनके ग्रंथों में भारत को ‘यिंतू’ या ‘यिंदू’ कहा गया। यह शब्द भी मूलतः ‘सिंधु’ से आया है।',
      ),
      d => {
        chain(d, [cap('Sindhu', 'सिंधु'), cap('Hindu', 'हिंदू'), cap('Indu', 'इंदू'), cap('Yindu', 'यिंदू')], { y: 110, x0: 40, x1: 280, size: 15 });
        d.after(0.4);
        label(d, [160, 170], cap('China', 'चीन'), { size: 15, role: 'primary' });
      },
      ['china', 'name'],
    ),
    step(
      'xuanzang',
      cap(
        `Xuanzang travelled from China to India in the ${FACTS.xuanzangCentury}th century CE. He met scholars, collected Buddhist books and went home after ${FACTS.xuanzangYears} years.`,
        `ज़ुआनज़ैंग ने 7वीं शताब्दी सा.सं. में चीन से भारत की यात्रा की। वे विद्वानों से मिले, बौद्ध ग्रंथ एकत्र किए और ${FACTS.xuanzangYears} वर्ष बाद चीन लौट गए।`,
      ),
      d => {
        ground(d);
        person(d, { at: [60, 196], pose: 'walk', look: 'adult', height: 100, holding: 'bag', move: { at: 0.4, dur: 1.6, translate: [70, 0] } });
        label(d, [60, 60], cap('China', 'चीन'), { size: 14 });
        label(d, [250, 60], cap('India', 'भारत'), { size: 14 });
        arrow(d, [86, 56], [218, 56], { at: 0.4, dur: 1.4, stroke: 2 });
        d.at(2.2);
        thing(d, 'book', { at: [236, 160], size: 20 });
        thing(d, 'book', { at: [270, 168], size: 16, start: 2.5 });
        label(d, [210, 112], cap(`${FACTS.xuanzangYears} years`, `${FACTS.xuanzangYears} वर्ष`), { size: 15, role: 'primary', at: 2.8 });
      },
      ['pilgrim', 'china', 'monk'],
      {
        question: cap('What did Xuanzang take back to China?', 'ज़ुआनज़ैंग चीन क्या ले गए?'),
        options: [cap('Buddhist books', 'बौद्ध ग्रंथ'), cap('gold coins', 'सोने के सिक्के'), cap('horses', 'घोड़े')],
        answer: 0,
        why: cap('He collected Buddhist texts and translated them into Chinese.', 'उन्होंने बौद्ध ग्रंथ एकत्र किए और चीनी भाषा में अनुवाद किया।'),
      },
    ),
    step(
      'tianzhu',
      cap(
        'Another Chinese word, ‘Tianzhu’, also came from Sindhu. It can also mean ‘heavenly master’. It shows how the Chinese respected India as the land of the Buddha.',
        'एक अन्य चीनी शब्द ‘तियन्जू’ भी सिंधु से लिया गया। इसे ‘स्वर्गतुल्य स्वामी’ भी समझा जा सकता है। इससे पता चलता है कि चीनी बुद्ध की भूमि भारत का कितना सम्मान करते थे।',
      ),
      d => {
        label(d, [160, 70], cap('Tianzhu', 'तियन्जू'), { size: 22, role: 'primary' });
        d.after(0.6);
        label(d, [160, 110], cap('= heavenly master', '= स्वर्गतुल्य स्वामी'), { size: 15 });
        d.after(0.6);
        thing(d, 'star', { at: [100, 166], size: 16 });
        label(d, [190, 172], cap('land of the Buddha', 'बुद्ध की भूमि'), { size: 15 });
      },
      ['gautam buddha', 'china'],
    ),
  ],
};

const hindustan: Lesson = {
  id: 'social-ch5-hindustan',
  section: 'foreign-names',
  title: cap('Hindustan and the names table', 'हिंदुस्तान और नामों की तालिका'),
  steps: [
    step(
      'hindustan',
      cap(
        `You know the word ‘Hindustan’. It was first used about ${FACTS.hindustanYearsAgo} years ago in a Persian inscription. Later, invaders used it for the subcontinent.`,
        `तुम ‘हिंदुस्तान’ शब्द जानते हो। यह लगभग ${FACTS.hindustanYearsAgo} वर्ष पूर्व सबसे पहले एक फारसी शिलालेख में आया। बाद में आक्रमणकारियों ने इसे उपमहाद्वीप के लिए प्रयोग किया।`,
      ),
      d => {
        draw(d, inscription, [90, 110], 46, { at: 0.2 });
        label(d, [90, 186], cap('Persian inscription', 'फारसी शिलालेख'), { size: 13, at: 0.8 });
        d.after(1.2);
        label(d, [226, 96], cap('Hindustan', 'हिंदुस्तान'), { size: 20, role: 'primary' });
        d.after(0.5);
        label(d, [226, 132], cap(`${FACTS.hindustanYearsAgo} years ago`, `${FACTS.hindustanYearsAgo} वर्ष पूर्व`), { size: 14 });
      },
      ['name', 'iran'],
      {
        question: cap('Where was ‘Hindustan’ first written?', '‘हिंदुस्तान’ शब्द सबसे पहले कहाँ लिखा गया?'),
        options: [cap('in a Persian inscription', 'एक फारसी शिलालेख में'), cap('in a Greek inscription', 'एक यूनानी शिलालेख में'), cap('in the Rigveda', 'ऋग्वेद में')],
        answer: 0,
        why: cap(`A Persian inscription about ${FACTS.hindustanYearsAgo} years ago used it first.`, `लगभग ${FACTS.hindustanYearsAgo} वर्ष पूर्व एक फारसी शिलालेख में यह पहली बार आया।`),
      },
    ),
    step(
      'table',
      cap(
        'Look at the table of names for India in different languages. Inside India, most languages say ‘Bharat’.',
        'भिन्न-भिन्न भाषाओं में भारत के नामों की तालिका देखो। भारत की अधिकांश भाषाओं में ‘भारत’ नाम ही मिलता है।',
      ),
      d => {
        const rows = FACTS.names;
        const top = 30;
        const h = 27;
        d.rect([40, top], [280, top + h * rows.length], { stroke: 2, dur: 0.4 });
        d.line([130, top], [130, top + h * rows.length], { stroke: 1.5, at: 0.3 });
        rows.forEach((r, i) => {
          const y = top + h * i;
          if (i > 0) d.line([40, y], [280, y], { stroke: 1, role: 'grid', at: 0.4 });
          label(d, [85, y + 18], r.lang, { size: 13, at: 0.5 + i * 0.35 });
          label(d, [205, y + 18], r.name, { size: 13, role: 'primary', at: 0.65 + i * 0.35 });
        });
        d.at(0.8 + rows.length * 0.35);
        label(d, [160, top + h * rows.length + 22], cap('Indian languages: Bharat', 'भारतीय भाषाएँ: भारत'), { size: 14, role: 'accent' });
      },
      ['language', 'india', 'bharat'],
      {
        question: cap('What do the French call India?', 'फ्रेंच में भारत को क्या कहते हैं?'),
        options: [cap('Inde', 'इन्डे'), cap('Indike', 'इंडिके'), cap('Yintu', 'यिंतू')],
        answer: 0,
        why: cap('The table gives ‘Inde’ for French.', 'तालिका में फ्रेंच के लिए ‘इन्डे’ दिया है।'),
      },
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  subject: 'social',
  number: 5,
  topicId: 'class6.social.5',
  title: { en: 'India, That Is Bharat', hi: 'भारत, अर्थात इंडिया' },
  sections: SECTIONS,
  lessons: [
    subcontinentLesson,
    saptaSaindhava,
    mahabharata,
    bharatavarsha,
    jambudvipa,
    vishnuPurana,
    tamilPoem,
    constitution,
    persians,
    greeks,
    chinese,
    hindustan,
  ],
};
