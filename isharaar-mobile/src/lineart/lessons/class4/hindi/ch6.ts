/**
 * Picture lessons for Class 4 Hindi, chapter 6: A Letter from Jaipur (जयपुर से पत्र). Book: Veena, dhve106.pdf.
 * Amar’s letter to his father, retold in our own words (arriving safely, Hawa Mahal, Jantar Mantar, the museum in
 * Ramniwas Bagh, Amer Fort, folk dances, dal-bati-churma, next stop Udaipur), then: the parts of a letter, greetings,
 * dal-bati-churma, the post box and PIN code, prefixes, “घूम-घूमकर” words, past, present and future, a word grid,
 * words ending in आलय, how letters travelled, and famous places of India.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch6-`. Test: __tests__/lineart/class4/hindi/chapter6.test.ts.
 */
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  bridge,
  cave,
  charminar,
  envelope,
  fort,
  hawaMahal,
  letterSheet,
  mortar,
  museum,
  postBox,
  sundial,
  tajMahal,
  temple,
} from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { arrow, b, blocks, card, cellsOf, hi, lab, letterGrid, nth, xs } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** Who wrote to whom, from where, and where next. */
export const LETTER = { from: 'अमर', to: 'पिताजी', city: 'जयपुर', next: 'उदयपुर' } as const;

/** The places Amar saw, in the order of the letter. */
export const SIGHTS = ['हवामहल', 'जंतर-मंतर', 'रामनिवास बाग', 'आमेर का दुर्ग'] as const;
/** Jantar Mantar was built by this king. */
export const JANTAR_BUILDER = 'सवाई जयसिंह';
/** Amer Fort is about this many kilometres from Jaipur. */
export const AMER_KM = 14;

/** The parts of a letter, top to bottom. */
export const LETTER_PARTS = [
  { part: 'दिनांक', en: 'the date, top right' },
  { part: 'संबोधन', en: 'who it is for: पूज्य पिताजी' },
  { part: 'अभिवादन', en: 'a greeting: सादर प्रणाम' },
  { part: 'आपकी बात', en: 'what you want to say' },
  { part: 'अंतिम पंक्ति', en: 'love or greetings to others' },
  { part: 'समापन', en: 'आपका पुत्र and your name' },
] as const;

/** Greetings for different people (Amar wrote सादर प्रणाम to his father; the rest are common ones). */
export const GREETINGS = [
  { to: 'पिताजी', en: 'father', say: 'सादर प्रणाम' },
  { to: 'अध्यापक', en: 'teacher', say: 'सादर नमस्ते' },
  { to: 'मित्र', en: 'friend', say: 'सप्रेम नमस्ते' },
  { to: 'छोटी बहन', en: 'little sister', say: 'ढेर सारा प्यार' },
] as const;

/** Prefix + word = new word (page 70; वि + शेष is the book's example). */
export const PREFIXES = [
  { pre: 'वि', root: 'शेष', word: 'विशेष' },
  { pre: 'भर', root: 'पेट', word: 'भरपेट' },
  { pre: 'उप', root: 'योग', word: 'उपयोग' },
  { pre: 'प्र', root: 'योग', word: 'प्रयोग' },
  { pre: 'अनु', root: 'शासन', word: 'अनुशासन' },
] as const;

/** “Doing it again and again” words, like घूम-घूमकर (page 71). */
export const REPEAT_WORDS = ['घूम', 'झूम', 'कूद', 'उछल'] as const;
export function repeatKar(root: string): string {
  return `${root}-${root}कर`;
}

/** Past, present and future (page 71). */
export const TENSES = [
  { en: 'past', hi: 'बीता समय', example: 'हमारी यात्रा बहुत अच्छी थी।' },
  { en: 'present', hi: 'अभी', example: 'मैं गीत गा रही हूँ।' },
  { en: 'future', hi: 'आने वाला समय', example: 'हम कल घूमने जाएँगे।' },
] as const;

/** Our own 5 × 5 grid of words from the letter (the book has its own 6 × 6 grid). */
export const PLACE_GRID = [
  ['ह', 'वा', 'म', 'ह', 'ल'],
  ['ज', 'य', 'पु', 'र', 'क'],
  ['आ', 'मे', 'र', 'झी', 'ल'],
  ['दु', 'र्ग', 'प', 'न', 'त'],
  ['मं', 'दि', 'र', 'ग', 'स'],
] as const;
export const PLACE_GRID_WORDS = [
  { word: 'हवामहल', at: [0, 0] as Pt, down: false },
  { word: 'जयपुर', at: [0, 1] as Pt, down: false },
  { word: 'आमेर', at: [0, 2] as Pt, down: false },
  { word: 'दुर्ग', at: [0, 3] as Pt, down: false },
  { word: 'मंदिर', at: [0, 4] as Pt, down: false },
  { word: 'झील', at: [3, 2] as Pt, down: false },
] as const;

/** Words ending in आलय (a home or place for something), like संग्रहालय (page 72). */
export const ALAYA = [
  { word: 'संग्रहालय', en: 'museum' },
  { word: 'विद्यालय', en: 'school' },
  { word: 'पुस्तकालय', en: 'library' },
  { word: 'चिकित्सालय', en: 'hospital' },
] as const;

/** The six digits of a PIN code: what each part tells. */
export const PIN_PARTS = [
  { digits: 1, en: 'the region (state)', hi: 'क्षेत्र (राज्य)' },
  { digits: 2, en: 'the district', hi: 'ज़िला' },
  { digits: 3, en: 'the post office', hi: 'डाकघर' },
] as const;

/** India’s postal department was set up in this year (page 74). */
export const POST_FOUNDED = 1854;
/** Ways letters travelled in old times (page 74). */
export const OLD_POST = [
  { hi: 'पैदल दूत', en: 'a messenger on foot' },
  { hi: 'कबूतर', en: 'pigeons' },
  { hi: 'दौड़ते दूत', en: 'runners, one after another' },
  { hi: 'अश्वदूत', en: 'riders on horses' },
] as const;

/** Famous places and where they are (page 75). */
export const PLACES = [
  { place: 'हवामहल', where: 'जयपुर' },
  { place: 'अजंता की गुफाएँ', where: 'महाराष्ट्र' },
  { place: 'चारमीनार', where: 'हैदराबाद' },
  { place: 'हावड़ा ब्रिज', where: 'कोलकाता' },
  { place: 'लाल किला', where: 'दिल्ली' },
  { place: 'ताजमहल', where: 'आगरा' },
] as const;

const G = 196;

// ---------------------------------------------------------------------------------------------------
// The letter.

const letter: Lesson = {
  id: 'c4-hindi-ch6-letter',
  section: 'letter',
  title: b('Amar writes home', 'अमर का पत्र'),
  steps: [
    step(
      'write',
      b(`${LETTER.from} is on a school trip. From ${LETTER.city} he writes a letter to his father (${LETTER.to}).`, `${LETTER.from} स्कूल की यात्रा पर है। ${LETTER.city} से वह अपने ${LETTER.to} को पत्र लिखता है।`),
      d => {
        ground(d);
        person(d, { at: [80, G], pose: 'sit', look: 'boy', height: 110 });
        glyph(d, letterSheet, { at: [150, 140], size: 30, start: 0.4 });
        arrow(d, [190, 120], [230, 120], { role: 'accent', stroke: 3, at: 0.8 });
        glyph(d, envelope, { at: [272, 120], size: 36, start: 1 });
      },
      ['letter', 'write', 'father', 'jaipur'],
    ),
    step(
      'safe',
      b('“We reached Jaipur safely the night before last. The trip was good, the teachers looked after us, and the weather is fine.”', '“हम परसों रात सही-सलामत जयपुर पहुँचे। यात्रा अच्छी रही, अध्यापकों ने ध्यान रखा, मौसम भी अच्छा है।”'),
      d => {
        thing(d, 'moon', { at: [60, 50], size: 18 });
        thing(d, 'sun', { at: [260, 50], size: 18, start: 0.6 });
        front(d, { at: [130, G], pose: 'wave', look: 'boy', height: 90, start: 0.3 });
        front(d, { at: [200, G], pose: 'stand', look: 'adult', height: 120, start: 0.5 });
        ground(d);
      },
      ['safe', 'teacher', 'weather'],
      {
        question: b('Whom did Amar write the letter to?', 'अमर ने पत्र किसे लिखा?'),
        options: [hi('पिताजी'), hi('माताजी'), hi('लता बहन')],
        answer: 0,
        why: b('It begins पूज्य पिताजी.', 'पत्र पूज्य पिताजी से शुरू होता है।'),
      },
    ),
  ],
};

const sights: Lesson = {
  id: 'c4-hindi-ch6-sights',
  section: 'letter',
  title: b('Seeing Jaipur', 'जयपुर की सैर'),
  steps: [
    step(
      'hawa',
      b(`First they saw हवामहल. Nearby is जंतर-मंतर, a place to study the stars, built by राजा ${JANTAR_BUILDER}.`, `पहले उन्होंने हवामहल देखा। पास ही जंतर-मंतर है, तारों को देखने की जगह (वेधशाला), जिसे राजा ${JANTAR_BUILDER} ने बनवाया।`),
      d => {
        ground(d);
        glyph(d, hawaMahal, { at: [90, G], size: 70, standing: true });
        glyph(d, sundial, { at: [240, G], size: 66, standing: true, start: 0.6 });
        lab(d, [90, 222], hi('हवामहल'), { size: 15, at: 0.3 });
        lab(d, [240, 222], hi('जंतर-मंतर'), { size: 15, at: 0.9 });
        thing(d, 'star', { at: [290, 40], size: 10, start: 1 });
      },
      ['star', 'king'],
    ),
    step(
      'museum',
      b('Then to रामनिवास बाग. Its museum (संग्रहालय) keeps the kings’ clothes, weapons and pictures.', 'फिर रामनिवास बाग। वहाँ के संग्रहालय में राजा-महाराजाओं के कपड़े, अस्त्र-शस्त्र और चित्र रखे हैं।'),
      d => {
        ground(d);
        glyph(d, museum, { at: [100, G], size: 66, standing: true });
        lab(d, [100, 222], hi('संग्रहालय'), { size: 15, at: 0.3 });
        d.rect([200, 50], [290, 120], { stroke: 3, at: 0.6 });
        front(d, { at: [245, 116], pose: 'stand', look: 'adult', height: 54, start: 0.8 });
        lab(d, [245, 146], b('a picture', 'चित्र'), { size: 14, at: 1 });
      },
      ['museum', 'picture', 'weapon'],
      {
        question: b('Which place did they see first?', 'उन्होंने सबसे पहले क्या देखा?'),
        options: [hi('हवामहल'), hi('आमेर का दुर्ग'), hi('रामनिवास बाग')],
        answer: 0,
        why: b('The letter says: सबसे पहले हवामहल.', 'पत्र में लिखा है: सबसे पहले हवामहल।'),
      },
    ),
  ],
};

const amer: Lesson = {
  id: 'c4-hindi-ch6-amer',
  section: 'letter',
  title: b('Amer Fort and more', 'आमेर का दुर्ग'),
  steps: [
    step(
      'fort',
      b(`About ${AMER_KM} km from Jaipur is the old, big आमेर fort. Its शीशमहल (hall of mirrors) is worth seeing; near it is the शिला देवी temple.`, `जयपुर से लगभग ${AMER_KM} किलोमीटर दूर आमेर का पुराना, बड़ा दुर्ग है। वहाँ शीशमहल देखने लायक है, पास में शिला देवी का मंदिर है।`),
      d => {
        ground(d);
        glyph(d, fort, { at: [110, G], size: 80, standing: true });
        glyph(d, temple, { at: [262, G], size: 40, standing: true, start: 0.6 });
        lab(d, [110, 222], hi('आमेर का दुर्ग'), { size: 14, at: 0.3 });
        lab(d, [262, 222], hi('मंदिर'), { size: 14, at: 0.9 });
      },
      ['fort', 'temple', 'mirror', 'old'],
    ),
    step(
      'night',
      b(`At night: Rajasthani folk dances, and the special dish दाल-बाटी चूरमा. Next stop: ${LETTER.next}, the city of lakes.`, `रात को राजस्थान के लोकनृत्य और खास व्यंजन दाल-बाटी चूरमा। अगला पड़ाव: झीलों का नगर ${LETTER.next}।`),
      d => {
        ground(d);
        front(d, { at: [70, G], pose: 'armsUp', look: 'woman', height: 110 });
        front(d, { at: [140, G], pose: 'armsOut', look: 'woman', height: 110, start: 0.3 });
        thing(d, 'bowl', { at: [250, 100], size: 30, start: 0.7 });
        xs(3, 16, 250).forEach((x, i) => d.circle([x, 84], 6, { role: 'accent', stroke: 2, at: 0.9 + i * 0.1 }));
      },
      ['dance', 'food', 'lake', 'city'],
      {
        question: b(`Where will Amar write his next letter from?`, 'अमर अगला पत्र कहाँ से लिखेगा?'),
        options: [hi('उदयपुर'), hi('जयपुर'), hi('आमेर')],
        answer: 0,
        why: b('They are off to Udaipur, the city of lakes.', 'वे झीलों के नगर उदयपुर जा रहे हैं।'),
      },
    ),
  ],
};

const parts: Lesson = {
  id: 'c4-hindi-ch6-parts',
  section: 'writing',
  title: b('How to write a letter', 'पत्र कैसे लिखें'),
  steps: [
    step(
      'parts',
      b('A letter has parts: the date at the top right, संबोधन, अभिवादन, your news, a last line, and the ending with your name.', 'पत्र के भाग: ऊपर दाईं ओर दिनांक, संबोधन, अभिवादन, आपकी बात, अंतिम पंक्ति और समापन में अपना नाम।'),
      d => {
        d.rect([40, 14], [200, 226], { stroke: 3 });
        const ys = [34, 62, 88, 130, 176, 206];
        LETTER_PARTS.forEach((p, i) => {
          const y = nth(ys, i);
          const x0 = i === 0 ? 150 : i === 5 ? 140 : 56;
          const x1 = i === 0 || i === 3 ? 190 : x0 + 60;
          d.path([[x0, y], [x1, y]], { role: 'grid', stroke: 3, at: 0.2 + i * 0.3 });
          d.path([[x1 + 4, y], [222, y]], { role: 'accent', stroke: 1, dash: true, at: 0.25 + i * 0.3 });
          lab(d, [262, y + 5], hi(p.part), { size: 14, at: 0.3 + i * 0.3 });
        });
      },
      ['letter', 'date', 'name'],
    ),
    step(
      'envelope',
      b('On the envelope, write the full address with the PIN code, and stick a stamp.', 'लिफ़ाफ़े पर पूरा पता पिनकोड सहित लिखो और डाक टिकट लगाओ।'),
      d => {
        glyph(d, envelope, { at: [160, 120], size: 110 });
        [148, 162, 176].forEach((y, i) => d.path([[110, y], [220, y]], { role: 'grid', stroke: 3, at: 0.4 + i * 0.2 }));
        lab(d, [160, 226], b('address + PIN code', 'पता + पिनकोड'), { size: 15, at: 1 });
      },
      ['envelope', 'address', 'pin'],
      {
        question: b('Where does the date go in a letter?', 'पत्र में दिनांक कहाँ लिखते हैं?'),
        options: [b('top right', 'ऊपर दाईं ओर'), b('at the very end', 'सबसे नीचे'), b('on the stamp', 'टिकट पर')],
        answer: 0,
        why: b('The date goes at the top right, so we know when it was written.', 'ऊपर दाईं ओर, ताकि पता चले कब लिखा।'),
      },
    ),
  ],
};

const greetings: Lesson = {
  id: 'c4-hindi-ch6-greetings',
  section: 'writing',
  title: b('Greetings for each person', 'किसे क्या अभिवादन'),
  steps: [
    step(
      'elders',
      b('To elders we write with respect: to father, सादर प्रणाम; to a teacher, सादर नमस्ते.', 'बड़ों को आदर से लिखते हैं: पिताजी को सादर प्रणाम, अध्यापक को सादर नमस्ते।'),
      d => {
        ground(d);
        front(d, { at: [80, G], pose: 'namaste', look: 'boy', height: 100 });
        GREETINGS.slice(0, 2).forEach((g, i) => card(d, [226, 70 + i * 60], 150, 40, hi(`${g.to}: ${g.say}`), { size: 15, at: 0.4 + i * 0.4 }));
      },
      ['respect', 'father', 'teacher', 'namaste'],
    ),
    step(
      'friends',
      b('To a friend: सप्रेम नमस्ते. To a little sister: ढेर सारा प्यार (lots of love).', 'मित्र को सप्रेम नमस्ते। छोटी बहन को ढेर सारा प्यार।'),
      d => {
        ground(d);
        front(d, { at: [60, G], pose: 'wave', look: 'boy', height: 100 });
        front(d, { at: [120, G], pose: 'wave', look: 'girl', height: 80, start: 0.3 });
        GREETINGS.slice(2).forEach((g, i) => card(d, [232, 70 + i * 60], 160, 40, hi(`${g.to}: ${g.say}`), { size: 14, at: 0.5 + i * 0.4 }));
      },
      ['friend', 'sister', 'love'],
      {
        question: b('Amar wrote सादर प्रणाम to…', 'अमर ने सादर प्रणाम किसे लिखा?'),
        options: [hi('पिताजी'), hi('लता बहन'), hi('मित्र')],
        answer: 0,
        why: b('We greet elders with सादर प्रणाम.', 'बड़ों को सादर प्रणाम लिखते हैं।'),
      },
    ),
  ],
};

const dalBati: Lesson = {
  id: 'c4-hindi-ch6-dal-bati',
  section: 'letter',
  title: b('Dal-bati-churma', 'दाल-बाटी चूरमा'),
  steps: [
    step(
      'three',
      b('Three dishes in one: दाल (spiced lentils), बाटी (round wheat balls baked on a fire, dipped in ghee), चूरमा (sweet crumbs).', 'तीन व्यंजन: दाल (मसालेदार), बाटी (आग में सिंकी आटे की गोल लोइयाँ, घी में डूबी), चूरमा (मीठा चूरा)।'),
      d => {
        thing(d, 'bowl', { at: [60, 110], size: 34 });
        xs(3, 22, 160).forEach((x, i) => d.circle([x, 110], 10, { role: 'accent', stroke: 2.5, fill: 'tint', at: 0.4 + i * 0.1 }));
        thing(d, 'bowl', { at: [262, 110], size: 34, start: 0.8 });
        ['दाल', 'बाटी', 'चूरमा'].forEach((w, i) => lab(d, [nth([60, 160, 262], i), 170], hi(w), { size: 18, at: 0.2 + i * 0.4 }));
      },
      ['food', 'lentils', 'fire'],
    ),
    step(
      'churma',
      b('For चूरमा, a thick roti is pounded in an ओखली with a मूसल till fine, then mixed with ghee, dry fruit and बूरा.', 'चूरमे के लिए मोटी रोटी को ओखली में मूसल से बारीक कूटते हैं, फिर घी, मेवे और बूरा मिलाते हैं।'),
      d => {
        glyph(d, mortar, { at: [120, 120], size: 60 });
        lab(d, [120, 200], b('ओखली, मूसल', 'ओखली, मूसल'), { size: 15, at: 0.5 });
        arrow(d, [180, 120], [220, 120], { role: 'accent', stroke: 3, at: 0.8 });
        thing(d, 'bowl', { at: [262, 120], size: 30, start: 1 });
      },
      ['sweet'],
      {
        question: b('What are बाटी made of?', 'बाटी किससे बनती है?'),
        options: [b('wheat flour', 'गेहूँ का आटा'), b('rice', 'चावल'), b('milk', 'दूध')],
        answer: 0,
        why: b('Round balls of wheat dough, baked on a fire.', 'गेहूँ के आटे की गोल लोइयाँ, आग में सिंकी।'),
      },
    ),
  ],
};

const post: Lesson = {
  id: 'c4-hindi-ch6-post',
  section: 'writing',
  title: b('The post box and the PIN code', 'डाक पेटी और पिनकोड'),
  steps: [
    step(
      'box',
      b('We drop the letter in a post box (it is red). The postal worker takes it to the post office; from there it goes to the right city and house.', 'पत्र डाक पेटी में डालते हैं (वह लाल होती है)। डाकिया उसे डाकघर ले जाता है, वहाँ से सही नगर और घर तक।'),
      d => {
        ground(d);
        glyph(d, postBox, { at: [70, G], size: 60, standing: true });
        glyph(d, envelope, { at: [70, 60], size: 16, start: 0.3, move: { at: 0.5, dur: 0.6, translate: [0, 40] } });
        arrow(d, [110, 140], [170, 140], { role: 'accent', stroke: 3, at: 1 });
        person(d, { at: [220, G], pose: 'walk', look: 'adult', height: 110, holding: 'bag', start: 1.2 });
      },
      ['post', 'postman', 'letter', 'send'],
    ),
    step(
      'pin',
      b('A PIN code has 6 digits. The 1st tells the region, the 2nd and 3rd the district, the last 3 the post office.', 'पिनकोड में 6 अंक होते हैं। पहला अंक क्षेत्र, दूसरा-तीसरा ज़िला, आखिरी तीन डाकघर बताते हैं।'),
      d => {
        const cells = xs(6, 44, 160);
        cells.forEach((x, i) => card(d, [x, 80], 38, 44, String(i + 1), { size: 20, mark: i === 0, at: i * 0.15 }));
        let k = 0;
        PIN_PARTS.forEach((p, i) => {
          const from = nth(cells, k) - 19;
          const to = nth(cells, k + p.digits - 1) + 19;
          d.path([[from, 112], [from, 120], [to, 120], [to, 112]], { role: 'accent', stroke: 2, at: 1 + i * 0.4 });
          lab(d, [(from + to) / 2, 146 + (i % 2) * 22], hi(p.hi), { size: 14, at: 1.1 + i * 0.4 });
          k += p.digits;
        });
      },
      ['pin', 'number'],
      {
        question: b('How many digits does a PIN code have?', 'पिनकोड में कितने अंक होते हैं?'),
        options: [b('6', '6'), b('4', '4'), b('10', '10')],
        answer: 0,
        why: b('A PIN code always has six digits.', 'पिनकोड में हमेशा छह अंक होते हैं।'),
      },
    ),
  ],
};

const journey: Lesson = {
  id: 'c4-hindi-ch6-journey',
  section: 'writing',
  title: b('How letters travelled', 'पत्र की यात्रा'),
  steps: [
    step(
      'old',
      b('Long ago, messengers (दूत) carried letters on foot. For far places, pigeons carried them, or riders on horses (अश्वदूत).', 'पुराने समय में दूत पैदल पत्र ले जाते थे। दूर के लिए कबूतर, या घुड़सवार (अश्वदूत)।'),
      d => {
        ground(d);
        person(d, { at: [60, G], pose: 'run', look: 'adult', height: 100, holding: 'paper' });
        animal(d, 'bird', { at: [160, 70], scale: 0.9, start: 0.4 });
        animal(d, 'horse', { at: [240, G], scale: 0.85, action: 'run', start: 0.8 });
        lab(d, [60, 222], hi('दूत'), { size: 15, at: 0.2 });
        lab(d, [160, 110], hi('कबूतर'), { size: 15, at: 0.5 });
        lab(d, [240, 222], hi('अश्वदूत'), { size: 15, at: 0.9 });
      },
      ['horse', 'run', 'message'],
    ),
    step(
      'post',
      b(`India’s postal department began in ${POST_FOUNDED}. Post offices opened across the country; today there is speed post too.`, `भारत में डाक विभाग ${POST_FOUNDED} में बना। देश भर में डाकघर खुले; आज स्पीड पोस्ट भी है।`),
      d => {
        card(d, [160, 60], 120, 44, String(POST_FOUNDED), { size: 26, mark: true });
        ground(d);
        glyph(d, postBox, { at: [100, G], size: 50, standing: true, start: 0.5 });
        glyph(d, envelope, { at: [230, 150], size: 34, start: 0.8, move: { at: 1, dur: 0.6, translate: [40, 0] } });
      },
      ['post', 'india', 'speed'],
      {
        question: b('When was India’s postal department set up?', 'भारत में डाक विभाग कब बना?'),
        options: [b(String(POST_FOUNDED), String(POST_FOUNDED)), b('1947', '1947'), b('2000', '2000')],
        answer: 0,
        why: b(`In ${POST_FOUNDED}.`, `सन् ${POST_FOUNDED} में।`),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Language.

const prefixes: Lesson = {
  id: 'c4-hindi-ch6-prefixes',
  section: 'words',
  title: b('Prefixes make new words', 'उपसर्ग से नए शब्द'),
  steps: [
    step(
      'vishesh',
      b('वि + शेष = विशेष (special). A part added at the start is an उपसर्ग.', 'वि + शेष = विशेष। शुरू में जुड़ने वाला भाग उपसर्ग कहलाता है।'),
      d => {
        card(d, [70, 70], 60, 44, hi('वि'), { size: 22, mark: true });
        lab(d, [114, 78], '+', { size: 22 });
        card(d, [170, 70], 80, 44, hi('शेष'), { size: 22, at: 0.3 });
        arrow(d, [160, 100], [160, 130], { role: 'accent', stroke: 3, at: 0.7 });
        blocks(d, [160, 170], 'विशेष', { w: 46, h: 44, size: 22, mark: [0], at: 1 });
      },
      ['new', 'word'],
    ),
    step(
      'more',
      b('More: भर + पेट = भरपेट, उप + योग = उपयोग, प्र + योग = प्रयोग, अनु + शासन = अनुशासन.', 'और: भर + पेट = भरपेट, उप + योग = उपयोग, प्र + योग = प्रयोग, अनु + शासन = अनुशासन।'),
      d => {
        PREFIXES.slice(1).forEach((p, i) => {
          const y = 36 + i * 48;
          card(d, [50, y], 50, 34, hi(p.pre), { size: 16, mark: true, at: i * 0.3 });
          lab(d, [86, y + 6], '+', { size: 18, at: i * 0.3 });
          card(d, [130, y], 70, 34, hi(p.root), { size: 16, at: 0.1 + i * 0.3 });
          arrow(d, [172, y], [200, y], { role: 'accent', stroke: 2, at: 0.2 + i * 0.3 });
          lab(d, [252, y + 6], hi(p.word), { size: 18, role: 'primary', at: 0.25 + i * 0.3 });
        });
      },
      ['word'],
      {
        question: b('अनु + शासन = ?', 'अनु + शासन = ?'),
        options: [hi('अनुशासन'), hi('शासनअनु'), hi('अनशासन')],
        answer: 0,
        why: b('The prefix goes at the start: अनुशासन (discipline).', 'उपसर्ग शुरू में लगता है: अनुशासन।'),
      },
    ),
  ],
};

const repeat: Lesson = {
  id: 'c4-hindi-ch6-repeat',
  section: 'words',
  title: b('घूम-घूमकर and friends', 'घूम-घूमकर जैसे शब्द'),
  steps: [
    step(
      'ghoom',
      b('“हमने घूम-घूमकर जंतर-मंतर देखा.” घूम-घूमकर means walking all around. Say the doing word twice and add कर.', '“हमने घूम-घूमकर जंतर-मंतर देखा।” क्रिया को दो बार बोलो और कर जोड़ो।'),
      d => {
        ground(d);
        glyph(d, sundial, { at: [160, G], size: 60, standing: true });
        person(d, { at: [60, G], pose: 'walk', look: 'boy', height: 90, start: 0.3, move: { at: 0.5, dur: 1.5, translate: [200, 0] } });
        card(d, [160, 40], 150, 36, hi(repeatKar('घूम')), { size: 18, mark: true, at: 0.8 });
      },
      ['visit'],
    ),
    step(
      'more',
      b(`More: ${REPEAT_WORDS.slice(1).map(repeatKar).join(', ')}.`, `और: ${REPEAT_WORDS.slice(1).map(repeatKar).join(', ')}।`),
      d => {
        ground(d);
        front(d, { at: [60, G], pose: 'sideBend', look: 'girl', height: 100 });
        person(d, { at: [160, G - 20], pose: 'jump', look: 'boy', height: 90, start: 0.4 });
        front(d, { at: [260, G], pose: 'star', look: 'girl', height: 100, start: 0.8 });
        REPEAT_WORDS.slice(1).forEach((w, i) => lab(d, [nth([60, 160, 260], i), 40], hi(repeatKar(w)), { size: 15, at: 0.2 + i * 0.4 }));
      },
      ['jump', 'dance'],
      {
        question: b('Which word is made the same way as घूम-घूमकर?', 'घूम-घूमकर जैसा शब्द कौन-सा है?'),
        options: [hi('कूद-कूदकर'), hi('कूदना'), hi('कूदा')],
        answer: 0,
        why: b('The doing word twice, then कर.', 'क्रिया दो बार, फिर कर।'),
      },
    ),
  ],
};

const tenses: Lesson = {
  id: 'c4-hindi-ch6-tenses',
  section: 'words',
  title: b('Past, present, future', 'बीता, अभी, आने वाला समय'),
  steps: [
    step(
      'three',
      b(`Past: “${TENSES[0].example}” Present: “${TENSES[1].example}” Future: “${TENSES[2].example}”`, `बीता समय: “${TENSES[0].example}” अभी: “${TENSES[1].example}” आने वाला समय: “${TENSES[2].example}”`),
      d => {
        d.path([[30, 60], [290, 60]], { role: 'grid', stroke: 3 });
        arrow(d, [270, 60], [296, 60], { role: 'grid', stroke: 3 });
        TENSES.forEach((t, i) => {
          const x = nth([60, 160, 260], i);
          d.circle([x, 60], 7, { role: i === 1 ? 'accent' : 'primary', fill: i === 1 ? 'accent' : 'primary', at: i * 0.4 });
          lab(d, [x, 96], hi(t.hi), { size: 14, at: 0.1 + i * 0.4 });
          card(d, [160, 136 + i * 34], 270, 28, hi(t.example), { size: 14, at: 0.2 + i * 0.4 });
        });
      },
      ['past', 'present', 'future'],
    ),
    step(
      'clues',
      b('Clue words: थी, था, थे tell the past; रहा है, रही हूँ tell now; गा, गी, गे tell the future.', 'पहचान: था, थी, थे बीता समय; रहा है, रही हूँ अभी; गा, गी, गे आने वाला समय।'),
      d => {
        ['था / थी', 'रहा है', 'जाएँगे'].forEach((w, i) => card(d, [nth([60, 160, 260], i), 90], 86, 40, hi(w), { size: 16, mark: true, at: i * 0.4 }));
        ['yesterday', 'today', 'tomorrow'].forEach((w, i) => lab(d, [nth([60, 160, 260], i), 150], b(w, nth(['कल (बीता)', 'आज', 'कल (आने वाला)'], i)), { size: 13, at: 0.2 + i * 0.4 }));
      },
      ['yesterday', 'today', 'tomorrow'],
      {
        question: b('“हम कल घूमने जाएँगे.” When does this happen?', '“हम कल घूमने जाएँगे।” यह कब होगा?'),
        options: [b('in the future', 'आने वाले समय में'), b('in the past', 'बीते समय में'), b('right now', 'अभी')],
        answer: 0,
        why: b('जाएँगे ends in गे: future.', 'जाएँगे में गे है: आने वाला समय।'),
      },
    ),
  ],
};

const grid: Lesson = {
  id: 'c4-hindi-ch6-grid',
  section: 'words',
  title: b('Find the words', 'शब्द खोजो'),
  steps: [
    step(
      'find',
      b('Find words from the letter in this grid: हवामहल, जयपुर, आमेर, दुर्ग, मंदिर, and झील (lake).', 'इस वर्ग में पत्र के शब्द खोजो: हवामहल, जयपुर, आमेर, दुर्ग, मंदिर और झील।'),
      d => {
        letterGrid(d, [70, 30], 36, PLACE_GRID);
      },
      ['puzzle', 'word'],
    ),
    step(
      'found',
      b('Here they are! Five start their rows; झील hides in the middle of a row.', 'ये रहे! पाँच शब्द पंक्ति की शुरुआत में हैं; झील एक पंक्ति के बीच में छिपी है।'),
      d => {
        letterGrid(d, [70, 30], 36, PLACE_GRID, { mark: PLACE_GRID_WORDS.flatMap(w => cellsOf(w)), markAt: 0.2, every: 0.12 });
      },
      ['lake'],
      {
        question: b('What does झील mean?', 'झील का अर्थ क्या है?'),
        options: [b('lake', 'तालाब जैसा बड़ा जल'), b('fort', 'किला'), b('temple', 'मंदिर')],
        answer: 0,
        why: b('Udaipur is called the city of lakes (झीलें).', 'उदयपुर को झीलों का नगर कहते हैं।'),
      },
    ),
  ],
};

const alaya: Lesson = {
  id: 'c4-hindi-ch6-alaya',
  section: 'words',
  title: b('Words ending in आलय', 'आलय वाले शब्द'),
  steps: [
    step(
      'museum',
      b('संग्रहालय = संग्रह + आलय: a home for collections, a museum. आलय means a house or place.', 'संग्रहालय = संग्रह + आलय: चीज़ों के संग्रह का घर। आलय यानी घर या स्थान।'),
      d => {
        ground(d);
        glyph(d, museum, { at: [80, G], size: 56, standing: true });
        blocks(d, [220, 80], 'संग्रहालय', { w: 36, h: 40, size: 18, mark: [3, 4], at: 0.5 });
      },
      ['museum'],
    ),
    step(
      'more',
      b('विद्यालय: school. पुस्तकालय: library. चिकित्सालय: hospital. Each is a place for something.', 'विद्यालय: पढ़ाई का स्थान। पुस्तकालय: पुस्तकों का। चिकित्सालय: इलाज का।'),
      d => {
        ALAYA.slice(1).forEach((a, i) => {
          const y = 50 + i * 60;
          card(d, [100, y], 150, 40, hi(a.word), { size: 18, mark: true, at: i * 0.4 });
          lab(d, [250, y + 5], b(a.en, nth(['स्कूल', 'लाइब्रेरी', 'अस्पताल'], i)), { size: 15, at: 0.2 + i * 0.4 });
        });
      },
      ['school', 'library', 'hospital'],
      {
        question: b('Where do we go to read and borrow books?', 'पुस्तकें पढ़ने और लेने कहाँ जाते हैं?'),
        options: [hi('पुस्तकालय'), hi('चिकित्सालय'), hi('संग्रहालय')],
        answer: 0,
        why: b('पुस्तक + आलय = a home for books.', 'पुस्तक + आलय = पुस्तकों का घर।'),
      },
    ),
  ],
};

const places: Lesson = {
  id: 'c4-hindi-ch6-places',
  section: 'more',
  title: b('Famous places of India', 'भारत के प्रसिद्ध स्थल'),
  steps: [
    step(
      'three',
      b('चारमीनार is in Hyderabad, हावड़ा ब्रिज in Kolkata, ताजमहल in Agra.', 'चारमीनार हैदराबाद में, हावड़ा ब्रिज कोलकाता में, ताजमहल आगरा में।'),
      d => {
        ground(d);
        glyph(d, charminar, { at: [56, G], size: 40, standing: true });
        glyph(d, bridge, { at: [160, 160], size: 40, start: 0.4 });
        glyph(d, tajMahal, { at: [266, G], size: 40, standing: true, start: 0.8 });
        ['हैदराबाद', 'कोलकाता', 'आगरा'].forEach((w, i) => lab(d, [nth([60, 160, 266], i), 222], hi(w), { size: 14, at: 0.2 + i * 0.4 }));
      },
      ['hyderabad', 'kolkata', 'agra', 'bridge'],
    ),
    step(
      'more',
      b('अजंता’s caves are in Maharashtra, लाल किला in Delhi, and हवामहल in Jaipur, Rajasthan.', 'अजंता की गुफाएँ महाराष्ट्र में, लाल किला दिल्ली में, हवामहल जयपुर (राजस्थान) में।'),
      d => {
        ground(d);
        glyph(d, cave, { at: [56, G], size: 40, standing: true });
        glyph(d, fort, { at: [160, G], size: 40, standing: true, start: 0.4 });
        glyph(d, hawaMahal, { at: [266, G], size: 40, standing: true, start: 0.8 });
        ['महाराष्ट्र', 'दिल्ली', 'जयपुर'].forEach((w, i) => lab(d, [nth([60, 160, 266], i), 222], hi(w), { size: 14, at: 0.2 + i * 0.4 }));
      },
      ['cave', 'delhi', 'rajasthan', 'fort'],
      {
        question: b('Where is the Taj Mahal?', 'ताजमहल कहाँ है?'),
        options: [hi('आगरा'), hi('कोलकाता'), hi('हैदराबाद')],
        answer: 0,
        why: b('The Taj Mahal is in Agra.', 'ताजमहल आगरा में है।'),
      },
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 6,
  topicId: 'class4.hindi.6',
  title: chapterTitle(4, 'hindi', 6),
  sections: [
    { id: 'letter', title: b('The letter', 'पत्र'), ref: '6' },
    { id: 'writing', title: b('Letters and the post', 'पत्र और डाक'), ref: '6' },
    { id: 'words', title: b('Language', 'भाषा की बात'), ref: '6' },
    { id: 'more', title: b('Places of India', 'भारत के स्थल'), ref: '6' },
  ],
  lessons: [letter, sights, amer, dalBati, parts, greetings, post, journey, prefixes, repeat, tenses, grid, alaya, places],
};
