/**
 * Picture lessons for Class 5 Hindi, chapter 2: The Seat of Justice (न्याय की कुर्सी). Book: Veena, ehve102.pdf.
 * The story by लीलावती भागवत retold in our own words: boys outside Ujjain play “court” on a smooth stone, a boy
 * judges so well that the whole city comes to him, the angry king digs up King Vikramaditya’s throne, and its four
 * winged statues stop him one by one until the last flies away with the throne. Then the chapter’s word work:
 * court words, punctuation marks (विराम चिह्न), naming and describing words (संज्ञा, विशेषण), things we sit on,
 * riddles from five languages of Madhya Pradesh, and the old book सिंहासन बत्तीसी.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c5-hindi-ch2-`. Test: __tests__/lineart/class5/hindi/chapter2.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  chair,
  charpai,
  dari,
  melonSlice,
  mooda,
  mound,
  peacock,
  peedha,
  stone,
  sugarcane,
  tatPatti,
  throne,
  wingedStatue,
} from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { arrow, b, bubble, card, cross, hi, lab, labelAbove, nth, tick, xs } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import { crown } from '@/lineart/gen/social/ch7-9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use (exported for the tests and the games).

/** The four statues, in order, and what each one asked the king (our own short words). */
export const STATUES: Array<{ asks: Bi; test: Bi }> = [
  { asks: b('Have you never stolen?', 'क्या तुमने कभी चोरी नहीं की?'), test: b('never steal', 'चोरी न करना') },
  { asks: b('Have you never told a lie?', 'क्या तुमने कभी झूठ नहीं बोला?'), test: b('never lie', 'झूठ न बोलना') },
  { asks: b('Have you never hurt anyone?', 'क्या तुमने कभी किसी को चोट नहीं पहुँचाई?'), test: b('never hurt anyone', 'किसी को चोट न पहुँचाना') },
  { asks: b('Is your mind as clean as the boys’?', 'क्या तुम्हारा मन लड़कों जैसा साफ़ है?'), test: b('a clean, simple mind', 'साफ़ और भोला मन') },
];
/** Days the king fasted after each of the first three statues. */
export const FAST_DAYS = 3;
/** Times he fasted: once after each statue that flew away before the last. */
export const FASTS = STATUES.length - 1;
export const TOTAL_FAST_DAYS = FAST_DAYS * FASTS;

/** The court game, step by step. */
export const COURT_STEPS: Bi[] = [
  b('a complaint', 'फरियाद'),
  b('witnesses speak', 'गवाही'),
  b('questions', 'सवाल'),
  b('the judgment', 'फैसला'),
];

/** The story in order (our own short words), for the order game. */
export const STORY_EVENTS: Bi[] = [
  b('A boy trips on a smooth stone', 'लड़के को चिकने पत्थर से ठोकर लगी'),
  b('The boys play court on it', 'लड़के उस पर दरबार का खेल खेलते हैं'),
  b('Two farmers come to the boy', 'दो किसान लड़के के पास आते हैं'),
  b('The king digs up the throne', 'राजा सिंहासन खुदवाता है'),
  b('The statues stop the king', 'मूर्तियाँ राजा को रोकती हैं'),
];

/** Describing word + naming word pairs from the story (page 17). */
export const DESCRIBED = [
  { adj: 'प्राचीन', noun: 'नगरी' },
  { adj: 'लंबा-चौड़ा', noun: 'मैदान' },
  { adj: 'छोटी', noun: 'उम्र' },
  { adj: 'सुंदर', noun: 'सिंहासन' },
  { adj: 'तीसरी', noun: 'मूर्ति' },
] as const;
export const ADJECTIVES = DESCRIBED.map(p => p.adj);
export const NOUNS = DESCRIBED.map(p => p.noun);

/** Punctuation marks (विराम चिह्न) and what each one does. */
export const MARKS = [
  { mark: '।', name: 'पूर्ण विराम', does: b('ends a sentence', 'वाक्य पूरा होता है') },
  { mark: '?', name: 'प्रश्नवाचक चिह्न', does: b('ends a question', 'सवाल पूछा जाता है') },
  { mark: '!', name: 'विस्मयादिबोधक चिह्न', does: b('shows surprise or a call', 'हैरानी या पुकार') },
  { mark: ',', name: 'अल्प विराम', does: b('a short pause', 'थोड़ा रुकना') },
  { mark: '“ ”', name: 'उद्धरण चिह्न', does: b('someone’s own words', 'किसी के अपने शब्द') },
] as const;

/** Our own two sentences, without and with their marks (the book’s idea, our words). */
export const PLAIN = 'माँ ने पूछा तुम कहाँ थे मैंने कहा मैं खेल रहा था';
export const MARKED = ['माँ ने पूछा, “तुम कहाँ थे?”', 'मैंने कहा, “मैं खेल रहा था।”'] as const;
/** The marked text with every mark taken out, so a test can prove the two say the same words. */
export const withoutMarks = (s: string): string => s.replace(/[।?!,“”]/g, '').replace(/\s+/g, ' ').trim();

/** Things we sit on (page 18–19). The first two descriptions are the book’s idea; the rest are ours. */
export const SEATS = [
  { name: 'चटाई', en: 'a mat of grass, bamboo or plastic, spread on the floor', hi: 'घास, बाँस या प्लास्टिक की, ज़मीन पर बिछाते हैं', floor: true },
  { name: 'दरी', en: 'a thick cotton rug, used at functions', hi: 'मोटे सूती धागों की, उत्सवों में बिछाते हैं', floor: true },
  { name: 'टाट पट्टी', en: 'a long jute strip; children sit on it in rows', hi: 'जूट की लंबी पट्टी, बच्चे कतार में बैठते हैं', floor: true },
  { name: 'मूढ़ा', en: 'a round stool made of reeds', hi: 'सरकंडे का बना गोल आसन', floor: false },
  { name: 'चारपाई', en: 'a bed of woven rope on four legs', hi: 'चार पायों पर रस्सी से बुनी खाट', floor: false },
  { name: 'पीढ़ा', en: 'a low wooden seat', hi: 'लकड़ी का नीचा आसन', floor: false },
] as const;

/** The riddles of page 20: the language, our own short clue, the answer. */
export const RIDDLES = [
  { lang: 'गोंड', clue: b('It does not eat or drink, yet walks with you.', 'न खाती, न पीती, फिर भी साथ चलती है।'), answer: 'छाया' },
  { lang: 'निमाड़ी', clue: b('A green pot with a red belly full of juice.', 'हरा मटका, लाल पेट, भरा हुआ रस।'), answer: 'तरबूज' },
  { lang: 'मालवी', clue: b('An animal with coins on its tail.', 'ऐसा जानवर जिसकी पूँछ पर पैसे हों।'), answer: 'मोर' },
  { lang: 'बुंदेली', clue: b('A stick that hides sweet water inside.', 'ऐसी लकड़ी जिसमें मीठा पानी छिपा है।'), answer: 'गन्ना' },
  { lang: 'बघेली', clue: b('One lamp that lights up everything.', 'एक दीपक, जिससे चारों ओर उजाला।'), answer: 'सूर्य' },
] as const;
export function riddleAnswer(lang: string): string {
  const r = RIDDLES.find(x => x.lang === lang);
  if (!r) {
    throw new Error(`No riddle in ${lang}`);
  }
  return r.answer;
}

/** सिंहासन बत्तीसी: बत्तीस (32) statues, each telling one story. */
export const BATTISI = 32;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers for this chapter.

const G = 196;

/** A king: a person with a crown on the head. */
function king(d: Draw, at: Pt, o: { facing?: 'left' | 'right'; start?: number; height?: number; pose?: 'stand' | 'point' | 'say' | 'walk' } = {}): void {
  const h = o.height ?? 110;
  person(d, { at, pose: o.pose ?? 'stand', look: 'adult', height: h, facing: o.facing, start: o.start });
  glyph(d, crown, { at: [at[0], at[1] - h * 1.3], size: h * 0.09, start: (o.start ?? d.t) + 0.2 });
}

/** The throne standing on the ground at `x`, `size` half its width. */
function throneAt(d: Draw, x: number, size: number, o: { start?: number; y?: number } = {}): void {
  glyph(d, throne, { at: [x, o.y ?? G], size, standing: true, start: o.start });
}

/** A winged statue flying up and away from `at`. */
function flyAway(d: Draw, at: Pt, start: number): void {
  glyph(d, wingedStatue, { at, size: 18, start, move: { at: start + 0.4, dur: 1.4, translate: [40, -90] } });
}

// ---------------------------------------------------------------------------------------------------
// The story.

const stoneLesson: Lesson = {
  id: 'c5-hindi-ch2-stone',
  section: 'story',
  title: b('The smooth stone', 'चिकना पत्थर'),
  steps: [
    step(
      'field',
      b('Outside the old city of Ujjain lay a wide field with mounds (टीले) here and there. Boys played there.', 'उज्जैन नगरी के बाहर एक बड़ा मैदान था। उसमें जगह-जगह टीले थे। लड़के वहाँ खेलते थे।'),
      d => {
        ground(d);
        glyph(d, mound, { at: [90, G], size: 60, standing: true });
        glyph(d, mound, { at: [250, G], size: 44, standing: true, start: 0.2 });
        person(d, { at: [170, G], pose: 'run', look: 'boy', height: 80, start: 0.5 });
        person(d, { at: [210, G], pose: 'run', look: 'boy', height: 76, start: 0.7 });
        lab(d, [160, 46], hi('उज्जैन'), { size: 20, at: 0.3 });
      },
      ['play', 'boy', 'city'],
    ),
    step(
      'trip',
      b('One boy ran up a mound and tripped. He looked around: there was only a big smooth stone (शिला).', 'एक लड़का दौड़कर टीले पर चढ़ा और ठोकर खाकर गिरा। उसने देखा, वहाँ बस एक बड़ा चिकना पत्थर था।'),
      d => {
        ground(d);
        glyph(d, mound, { at: [160, G], size: 110, standing: true });
        glyph(d, stone, { at: [190, 120], size: 30, start: 0.3 });
        person(d, { at: [118, 150], pose: 'bend', look: 'boy', height: 70, start: 0.6 });
        lab(d, [190, 84], hi('शिला'), { size: 18, at: 1 });
      },
      ['stone', 'fall'],
      {
        question: b('What did the boy trip over?', 'लड़के को किससे ठोकर लगी?'),
        options: [b('a smooth stone', 'एक चिकने पत्थर से'), b('a tree root', 'पेड़ की जड़ से'), b('a ball', 'एक गेंद से')],
        answer: 0,
        why: b('He found nothing there but a big smooth stone.', 'वहाँ बड़े चिकने पत्थर के सिवा कुछ नहीं था।'),
      },
    ),
  ],
};

const courtGame: Lesson = {
  id: 'c5-hindi-ch2-court-game',
  section: 'story',
  title: b('The court game', 'दरबार का खेल'),
  steps: [
    step(
      'king',
      b('He called his friends, sat on the stone and made it his throne. He was the king; they were his courtiers (दरबारी).', 'उसने दोस्तों को बुलाया और पत्थर को सिंहासन बनाकर उस पर बैठ गया। वह राजा बना, बाकी लड़के दरबारी।'),
      d => {
        ground(d);
        glyph(d, stone, { at: [160, 180], size: 34 });
        person(d, { at: [160, 172], pose: 'sit', look: 'boy', height: 80, start: 0.3 });
        person(d, { at: [64, G], pose: 'stand', look: 'boy', height: 76, start: 0.6 });
        person(d, { at: [260, G], pose: 'stand', look: 'boy', height: 76, facing: 'left', start: 0.8 });
        lab(d, [160, 40], hi('राजा'), { size: 20, at: 1 });
        lab(d, [64, 70], hi('दरबारी'), { size: 16, at: 1.2 });
        lab(d, [260, 70], hi('दरबारी'), { size: 16, at: 1.2 });
      },
      ['king', 'stone', 'play'],
    ),
    step(
      'cases',
      b('The boys brought made-up complaints (फरियाद). Witnesses (गवाह) spoke. Then the boy on the stone gave his judgment (फैसला).', 'लड़के झूठी-मूठी फरियाद लाते। गवाह बुलाए जाते। फिर पत्थर पर बैठा लड़का अपना फैसला सुनाता।'),
      d => {
        xs(4, 76).forEach((x, i) => {
          card(d, [x, 110], 66, 40, hi(nth(COURT_STEPS, i).hi), { size: 16, at: i * 0.6, mark: i === 3 });
          if (i < 3) {
            arrow(d, [x + 34, 110], [x + 42, 110], { role: 'accent', stroke: 2.5, at: i * 0.6 + 0.4 });
          }
        });
        lab(d, [160, 190], b('every day', 'रोज़'), { size: 18, at: 2.4 });
      },
      ['justice', 'judge'],
      {
        question: b('In the game, who gave the judgment?', 'खेल में फैसला कौन सुनाता था?'),
        options: [b('the boy on the stone', 'पत्थर पर बैठा लड़का'), b('the witnesses', 'गवाह'), b('the real king', 'असली राजा')],
        answer: 0,
        why: b('The boy on the stone heard everyone, then decided.', 'पत्थर पर बैठा लड़का सबकी बात सुनकर फैसला करता था।'),
      },
    ),
  ],
};

const farmers: Lesson = {
  id: 'c5-hindi-ch2-farmers',
  section: 'story',
  title: b('The farmers’ quarrel', 'किसानों का झगड़ा'),
  steps: [
    step(
      'fame',
      b('Word spread. People praised the boy’s sense of justice. Some said he had a power from the gods.', 'बात फैल गई। लोग लड़के की न्याय-बुद्धि की तारीफ़ करने लगे। कुछ कहते, उसमें दैवी शक्ति है।'),
      d => {
        ground(d);
        glyph(d, stone, { at: [160, 180], size: 30 });
        person(d, { at: [160, 172], pose: 'sit', look: 'boy', height: 76 });
        [50, 92, 228, 270].forEach((x, i) => person(d, { at: [x, G], pose: 'point', look: i % 2 ? 'woman' : 'adult', height: 80, facing: x > 160 ? 'left' : 'right', start: 0.4 + i * 0.2 }));
      },
      ['praise', 'justice', 'wonder'],
    ),
    step(
      'farmers',
      b('Two farmers quarrelled over land. They did not go to the king’s court. They went to the boy, and his judgment amazed them.', 'दो किसानों में ज़मीन का झगड़ा हुआ। वे राजा के दरबार नहीं, लड़के के पास गए। उसका फैसला सुनकर वे हैरान रह गए।'),
      d => {
        ground(d);
        glyph(d, stone, { at: [160, 180], size: 30 });
        person(d, { at: [160, 172], pose: 'say', look: 'boy', height: 76 });
        let n = d.items.length;
        person(d, { at: [70, G], pose: 'point', look: 'adult', height: 100, start: 0.4 });
        labelAbove(d, n, hi('किसान'));
        n = d.items.length;
        person(d, { at: [250, G], pose: 'point', look: 'adult', height: 100, facing: 'left', start: 0.6 });
        labelAbove(d, n, hi('किसान'));
      },
      ['farmer', 'land', 'judge'],
    ),
    step(
      'everyone',
      b('After that the whole city brought its complaints to the boy. Nobody went to the king’s court, and all were happy with his judgments.', 'अब पूरा नगर अपनी शिकायतें लेकर टीले वाले लड़के के पास जाने लगा। राजा का दरबार सूना रहने लगा।'),
      d => {
        ground(d);
        glyph(d, stone, { at: [90, 180], size: 26 });
        person(d, { at: [90, 172], pose: 'sit', look: 'boy', height: 66 });
        [150, 180, 210].forEach((x, i) => person(d, { at: [x, G], pose: 'walk', look: i === 1 ? 'woman' : 'adult', height: 70, facing: 'left', start: 0.3 + i * 0.2 }));
        throneAt(d, 270, 24, { start: 0.9 });
        cross(d, [270, 130], 10, { at: 1.4 });
      },
      ['city', 'court'],
      {
        question: b('Where did the two farmers take their quarrel?', 'दोनों किसान अपना झगड़ा कहाँ ले गए?'),
        options: [b('to the boy on the mound', 'टीले वाले लड़के के पास'), b('to the king’s court', 'राजा के दरबार में'), b('to the minister', 'मंत्री के पास')],
        answer: 0,
        why: b('Everyone talked about the boy, so they trusted him.', 'सब लड़के की चर्चा करते थे, इसलिए उन्हें उस पर भरोसा था।'),
      },
    ),
  ],
};

const kingLesson: Lesson = {
  id: 'c5-hindi-ch2-king',
  section: 'story',
  title: b('The king comes to see', 'राजा देखने आया'),
  steps: [
    step(
      'angry',
      b('The king heard about it and grew very angry. How dare a boy think he judges better than me? I will go and see.', 'राजा ने यह सुना तो उसे बहुत गुस्सा आया। एक लड़का खुद को मुझसे अच्छा न्यायकर्ता समझे? मैं खुद जाकर देखूँगा।'),
      d => {
        ground(d);
        king(d, [100, G], { pose: 'say', height: 110 });
        bubble(d, [214, 70], 140, 38, hi('मैं खुद देखूँगा!'), [130, 96], { at: 0.6, size: 16 });
      },
      ['king', 'proud'],
    ),
    step(
      'watch',
      b('He watched the game for a long time. He told his minister: this boy is truly wise for his age.', 'राजा बड़ी देर तक खेल देखता रहा। उसने मंत्री से कहा: यह लड़का इतनी छोटी उम्र में सचमुच बहुत बुद्धिमान है।'),
      d => {
        ground(d);
        king(d, [70, G], { height: 100 });
        person(d, { at: [118, G], pose: 'stand', look: 'adult', height: 90, start: 0.3 });
        glyph(d, stone, { at: [236, 180], size: 28, start: 0.5 });
        person(d, { at: [236, 172], pose: 'say', look: 'boy', height: 70, facing: 'left', start: 0.6 });
        lab(d, [118, 60], hi('मंत्री'), { size: 16, at: 0.8 });
      },
      ['minister', 'clever', 'wisdom'],
    ),
    step(
      'new-boy',
      b('Then someone said: this is a new boy; the usual one is ill. The king thought: the stone chair itself must hold a miracle (चमत्कार).', 'तभी किसी ने बताया: यह नया लड़का है, रोज़ वाला बीमार है। राजा ने सोचा: इस पत्थर की कुर्सी में ही कोई चमत्कार है।'),
      d => {
        ground(d);
        king(d, [80, G], { pose: 'point', height: 100 });
        glyph(d, stone, { at: [220, 176], size: 40, start: 0.4 });
        ([[220, 120], [180, 140], [262, 140]] as Pt[]).forEach((p, i) => thing(d, 'star', { at: p, size: 8, start: 0.8 + i * 0.2 }));
        lab(d, [220, 80], hi('चमत्कार?'), { size: 18, at: 1.4 });
      },
      ['चमत्कार', 'surprise', 'sick'],
      {
        question: b('What did the king find most surprising?', 'राजा को सबसे ज़्यादा आश्चर्य किस बात से हुआ?'),
        options: [b('the stone itself had a power', 'पत्थर में ही कोई शक्ति थी'), b('the boys played games', 'लड़के खेल रहे थे'), b('the field was big', 'मैदान बड़ा था')],
        answer: 0,
        why: b('Even a new boy judged well, so the power had to be in the stone.', 'नया लड़का भी सही न्याय कर रहा था, तो शक्ति पत्थर में ही होगी।'),
      },
    ),
  ],
};

const throneLesson: Lesson = {
  id: 'c5-hindi-ch2-throne',
  section: 'story',
  title: b('The hidden throne', 'छिपा हुआ सिंहासन'),
  steps: [
    step(
      'dig',
      b('The king had the place dug up. The stone was not a stone at all: it was a beautiful throne (सिंहासन).', 'राजा ने वह जगह खुदवाई। वह पत्थर नहीं था, एक बहुत सुंदर सिंहासन था।'),
      d => {
        ground(d);
        person(d, { at: [70, G], pose: 'dig', look: 'adult', height: 90 });
        throneAt(d, 200, 50, { start: 0.6 });
        lab(d, [200, 40], hi('सिंहासन'), { size: 20, at: 1.2 });
      },
      ['king'],
    ),
    step(
      'statues',
      b('Fine figures were carved all over it. On its four legs stood four angels (देवदूत) with wings.', 'उस पर बारीक, सुंदर मूर्तियाँ खुदी थीं। उसके चारों पायों पर पंख वाले चार देवदूत बने थे।'),
      d => {
        xs(4, 66).forEach((x, i) => {
          glyph(d, wingedStatue, { at: [x, 100], size: 26, start: i * 0.4 });
          lab(d, [x, 150], String(i + 1), { size: 18, at: i * 0.4 + 0.2 });
        });
        lab(d, [160, 196], hi('देवदूत'), { size: 20, at: 1.8 });
      },
      ['मूर्ति', 'wing', 'beautiful'],
    ),
    step(
      'vikram',
      b('Wise scholars said: it is King Vikramaditya’s throne, hundreds of years old. He was famous for justice and wisdom (विवेक).', 'विद्वानों ने बताया: यह सदियों पुराना, राजा विक्रमादित्य का सिंहासन है। वे अपने न्याय और विवेक के लिए प्रसिद्ध थे।'),
      d => {
        throneAt(d, 160, 56, { y: 180 });
        card(d, [160, 212], 200, 32, hi('राजा विक्रमादित्य'), { size: 16, at: 0.6 });
        thing(d, 'book', { at: [50, 70], size: 22, start: 0.8 });
      },
      ['justice', 'wisdom', 'old'],
      {
        question: b('Whose throne was it?', 'यह किसका सिंहासन था?'),
        options: [hi('राजा विक्रमादित्य'), hi('राजा भोज'), b('the boy’s', 'लड़के का')],
        answer: 0,
        why: b('The scholars said it was Vikramaditya’s throne.', 'विद्वानों ने बताया कि यह विक्रमादित्य का सिंहासन था।'),
      },
    ),
  ],
};

const firstStatue: Lesson = {
  id: 'c5-hindi-ch2-first-statue',
  section: 'story',
  title: b('The first statue speaks', 'पहली मूर्ति बोली'),
  steps: [
    step(
      'stop',
      b('The throne was taken to the court. As the king went to sit on it, a voice called out: stop! (ठहरो)', 'सिंहासन दरबार में रखा गया। राजा उस पर बैठने चला, तभी आवाज़ आई: ठहरो!'),
      d => {
        ground(d);
        throneAt(d, 220, 50);
        king(d, [90, G], { pose: 'walk', height: 100, start: 0.3 });
        bubble(d, [230, 50], 100, 36, hi('ठहरो!'), [236, 140], { at: 1, size: 18 });
      },
      ['stop', 'king'],
    ),
    step(
      'theft',
      b('A statue on one leg asked: have you never stolen? The king hung his head. In anger he had taken a courtier’s land.', 'एक पाये की मूर्ति ने पूछा: क्या तुमने कभी चोरी नहीं की? राजा ने सिर झुका लिया। उसने गुस्से में एक दरबारी की ज़मीन ले ली थी।'),
      d => {
        ground(d);
        throneAt(d, 220, 50);
        glyph(d, wingedStatue, { at: [185, 150], size: 18, start: 0.2 });
        king(d, [90, G], { height: 100, start: 0.4 });
        bubble(d, [214, 50], 90, 34, hi('चोरी?'), [190, 136], { at: 0.8, size: 18 });
      },
      ['steal', 'land'],
    ),
    step(
      'penance',
      b(`The statue said: then you are not fit for it. Make up for it (प्रायश्चित) for ${FAST_DAYS} days. Then it spread its wings and flew away.`, `मूर्ति बोली: तब तुम इसके योग्य नहीं हो। ${FAST_DAYS} दिन प्रायश्चित करो। फिर वह पंख फैलाकर उड़ गई।`),
      d => {
        ground(d);
        throneAt(d, 200, 50);
        flyAway(d, [166, 150], 0.3);
        king(d, [70, G], { height: 100 });
      },
      ['पंख', 'fly'],
      {
        question: b('What wrong had the king done?', 'राजा ने क्या गलत किया था?'),
        options: [b('took a courtier’s land', 'दरबारी की ज़मीन ले ली'), b('broke the throne', 'सिंहासन तोड़ा'), b('hurt the boy', 'लड़के को चोट दी')],
        answer: 0,
        why: b('Taking someone’s land is a kind of stealing.', 'किसी की ज़मीन ले लेना भी चोरी जैसा है।'),
      },
    ),
  ],
};

const moreStatues: Lesson = {
  id: 'c5-hindi-ch2-more-statues',
  section: 'story',
  title: b('The second and third statues', 'दूसरी और तीसरी मूर्ति'),
  steps: [
    step(
      'lie',
      b(`The king fasted (उपवास) and prayed for ${FAST_DAYS} days. Then the second statue asked: have you never lied? He had, many times. It flew away.`, `राजा ने ${FAST_DAYS} दिन उपवास और प्रार्थना की। फिर दूसरी मूर्ति ने पूछा: क्या कभी झूठ नहीं बोला? वह कई बार बोला था। मूर्ति उड़ गई।`),
      d => {
        ground(d);
        throneAt(d, 210, 50);
        flyAway(d, [176, 150], 0.6);
        king(d, [80, G], { height: 100 });
        lab(d, [80, 46], hi('झूठ?'), { size: 18, at: 0.3 });
      },
      ['उपवास', 'prayer'],
    ),
    step(
      'hurt',
      b(`After ${FAST_DAYS} more days, the third statue asked: have you never hurt anyone? The king stepped back. That statue flew away too.`, `${FAST_DAYS} दिन बाद तीसरी मूर्ति ने पूछा: क्या कभी किसी को चोट नहीं पहुँचाई? राजा पीछे हट गया। वह मूर्ति भी उड़ गई।`),
      d => {
        ground(d);
        throneAt(d, 210, 50);
        flyAway(d, [244, 150], 0.6);
        king(d, [80, G], { height: 100, start: 0, pose: 'stand' });
        lab(d, [80, 46], hi('चोट?'), { size: 18, at: 0.3 });
        arrow(d, [120, 120], [70, 120], { role: 'accent', stroke: 3, at: 1.2 });
      },
      ['hurt', 'fast'],
      {
        question: b('How many days did the king fast in all, after the first three statues?', 'पहली तीन मूर्तियों के बाद राजा ने कुल कितने दिन उपवास किया?'),
        options: [TOTAL_FAST_DAYS, FAST_DAYS, TOTAL_FAST_DAYS + FAST_DAYS].map(n => b(String(n), String(n))),
        answer: 0,
        why: b(`${FAST_DAYS} days, ${FASTS} times: ${FAST_DAYS} × ${FASTS} = ${TOTAL_FAST_DAYS}.`, `${FASTS} बार, हर बार ${FAST_DAYS} दिन: ${FAST_DAYS} × ${FASTS} = ${TOTAL_FAST_DAYS}।`),
      },
    ),
  ],
};

const fourthStatue: Lesson = {
  id: 'c5-hindi-ch2-fourth-statue',
  section: 'story',
  title: b('The fourth statue', 'चौथी मूर्ति'),
  steps: [
    step(
      'simple',
      b('The fourth statue said: the boys who sat here were simple (भोले-भाले). There was no evil in their minds.', 'चौथी मूर्ति बोली: इस पर बैठने वाले सब लड़के भोले-भाले थे। किसी के मन में बुराई नहीं थी।'),
      d => {
        ground(d);
        throneAt(d, 200, 50);
        glyph(d, wingedStatue, { at: [234, 150], size: 18 });
        person(d, { at: [70, G], pose: 'wave', look: 'boy', height: 80, start: 0.4 });
        thing(d, 'flower', { at: [110, 130], size: 12, start: 0.8 });
      },
      ['mind'],
    ),
    step(
      'proud',
      b('The king thought: if a boy can sit here, why not me? I am the richest, the strongest and the wisest of all.', 'राजा ने सोचा: एक लड़का बैठ सकता है तो मैं क्यों नहीं? मुझसे ज़्यादा धनी, बलवान और बुद्धिमान कौन है?'),
      d => {
        ground(d);
        king(d, [100, G], { height: 110 });
        bubble(d, [220, 60], 150, 38, hi('मैं सबसे बड़ा!'), [130, 90], { at: 0.6, size: 16 });
      },
      ['proud', 'rich', 'king'],
    ),
    step(
      'gone',
      b('He walked firmly to the throne. At that very moment the fourth statue flew up into the sky, throne and all.', 'वह पक्के कदमों से सिंहासन की ओर बढ़ा। उसी पल चौथी मूर्ति सिंहासन समेत आकाश में उड़ गई।'),
      d => {
        ground(d);
        king(d, [80, G], { pose: 'walk', height: 100 });
        glyph(d, throne, { at: [210, G], size: 46, standing: true, start: 0.3, move: { at: 0.8, dur: 1.8, translate: [40, -76] } });
        glyph(d, wingedStatue, { at: [210, 100], size: 20, start: 0.5, move: { at: 0.8, dur: 1.8, translate: [40, -50] } });
      },
      ['fly', 'wing'],
      {
        question: b('What happened to the throne at the end?', 'अंत में सिंहासन का क्या हुआ?'),
        options: [b('it flew away with the statue', 'मूर्ति के साथ उड़ गया'), b('the king sat on it', 'राजा उस पर बैठा'), b('it sank into the mound', 'टीले में दब गया')],
        answer: 0,
        why: b('The fourth statue carried it up into the sky.', 'चौथी मूर्ति उसे आकाश में ले उड़ी।'),
      },
    ),
  ],
};

const worthy: Lesson = {
  id: 'c5-hindi-ch2-worthy',
  section: 'story',
  title: b('Who may sit on it?', 'कौन बैठ सकता है?'),
  steps: [
    step(
      'four',
      b('Each statue asked about one thing: stealing, lying, hurting others, and a clean mind.', 'हर मूर्ति ने एक बात पूछी: चोरी, झूठ, किसी को चोट, और साफ़ मन।'),
      d => {
        xs(4, 70).forEach((x, i) => {
          glyph(d, wingedStatue, { at: [x, 60], size: 20, start: i * 0.4 });
          card(d, [x, 132], 64, 70, hi(nth(['चोरी', 'झूठ', 'चोट', 'मन'], i)), { size: 18, at: i * 0.4 + 0.2 });
        });
      },
      ['steal', 'truth', 'hurt', 'mind'],
    ),
    step(
      'why',
      b('The boys had simple, honest hearts. The king had done wrong and was full of pride (घमंड), so he could not sit.', 'लड़कों के मन भोले और सच्चे थे। राजा ने गलत काम किए थे और उसमें घमंड था, इसलिए वह नहीं बैठ पाया।'),
      d => {
        ground(d);
        person(d, { at: [70, G], pose: 'wave', look: 'boy', height: 80 });
        tick(d, [70, 70], 14, { at: 0.4 });
        king(d, [240, G], { height: 100, facing: 'left', start: 0.6 });
        cross(d, [240, 40], 12, { at: 1 });
      },
      ['honest', 'proud', 'justice'],
      {
        question: b('Why could the boys sit on the throne but not the king?', 'लड़के सिंहासन पर बैठ पाए, पर राजा क्यों नहीं?'),
        options: [b('the boys had clean minds', 'लड़कों के मन साफ़ थे'), b('the boys were stronger', 'लड़के ज़्यादा ताकतवर थे'), b('the king was too old', 'राजा बहुत बूढ़ा था')],
        answer: 0,
        why: b('The throne was only for those with no wrong and no pride.', 'सिंहासन उन्हीं के लिए था, जिनमें न बुराई हो, न घमंड।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Word work.

const courtWords: Lesson = {
  id: 'c5-hindi-ch2-court-words',
  section: 'words',
  title: b('Words from the story', 'कहानी के शब्द'),
  steps: [
    step(
      'court',
      b('फरियाद is a complaint. गवाह is someone who saw what happened. फैसला is the judge’s decision.', 'फरियाद यानी शिकायत। गवाह वह है जिसने घटना देखी हो। फैसला यानी न्याय करने वाले का निर्णय।'),
      d => {
        ground(d);
        let n = d.items.length;
        person(d, { at: [60, G], pose: 'say', look: 'adult', height: 90 });
        labelAbove(d, n, hi('फरियाद'), { size: 16 });
        n = d.items.length;
        person(d, { at: [160, G], pose: 'point', look: 'woman', height: 90, start: 0.5 });
        labelAbove(d, n, hi('गवाह'), { size: 16 });
        n = d.items.length;
        king(d, [262, G], { height: 80, facing: 'left', start: 1 });
        labelAbove(d, n, hi('फैसला'), { size: 16 });
      },
      ['judge', 'justice', 'problem'],
    ),
    step(
      'more',
      b('उपवास means going without food. प्रायश्चित means making up for a wrong. चमत्कार is a miracle.', 'उपवास यानी कुछ न खाना। प्रायश्चित यानी गलती का पछतावा करके उसे सुधारना। चमत्कार यानी अनोखी, अद्भुत बात।'),
      d => {
        card(d, [160, 60], 170, 40, hi('उपवास'), { size: 18 });
        card(d, [160, 116], 170, 40, hi('प्रायश्चित'), { size: 18, at: 0.5 });
        card(d, [160, 172], 170, 40, hi('चमत्कार'), { size: 18, at: 1 });
      },
      ['उपवास', 'चमत्कार'],
      {
        question: b('What does गवाह mean?', 'गवाह किसे कहते हैं?'),
        options: [b('someone who saw it happen', 'जिसने घटना देखी हो'), b('the one who judges', 'जो फैसला करे'), b('a king’s seat', 'राजा का आसन')],
        answer: 0,
        why: b('A witness tells what he or she saw.', 'गवाह वही बताता है जो उसने देखा।'),
      },
    ),
  ],
};

const marks: Lesson = {
  id: 'c5-hindi-ch2-marks',
  section: 'words',
  title: b('Punctuation marks', 'विराम चिह्न'),
  steps: [
    step(
      'plain',
      b('Read these words with no marks. It is hard to tell who speaks and where each sentence ends.', 'बिना चिह्नों के ये शब्द पढ़ो। पता नहीं चलता कि कौन बोल रहा है और वाक्य कहाँ खत्म होता है।'),
      d => {
        card(d, [160, 110], 270, 64, hi(PLAIN), { size: 14 });
        lab(d, [160, 180], hi('?'), { size: 28, at: 0.8 });
      },
      ['विराम चिह्न', 'question'],
    ),
    step(
      'marked',
      b('Now read them with marks. The marks show the pauses, the question and the words each person says.', 'अब चिह्नों के साथ पढ़ो। चिह्न ठहराव, सवाल और हर व्यक्ति के अपने शब्द दिखाते हैं।'),
      d => {
        card(d, [160, 80], 250, 40, hi(nth(MARKED, 0)), { size: 18 });
        card(d, [160, 140], 250, 40, hi(nth(MARKED, 1)), { size: 18, at: 0.6 });
        tick(d, [160, 196], 14, { at: 1.2 });
      },
      ['विराम चिह्न'],
    ),
    step(
      'names',
      b('। ends a sentence, ? a question, ! surprise or a call, a comma is a short pause, and “ ” hold someone’s own words.', '। से वाक्य पूरा होता है, ? से सवाल, ! से हैरानी या पुकार। अल्प विराम थोड़ा रुकना है, “ ” में किसी के अपने शब्द।'),
      d => {
        xs(5, 56).forEach((x, i) => {
          const m = nth(MARKS, i);
          d.rect([x - 24, 60], [x + 24, 120], { role: 'accent', stroke: 3, fill: 'tint', at: i * 0.4 });
          lab(d, [x, 102], m.mark, { size: 32, at: i * 0.4 });
        });
        lab(d, [160, 170], b('punctuation marks', 'विराम चिह्न'), { size: 20, at: 2 });
      },
      ['विराम चिह्न', 'question', 'surprise'],
      {
        question: b('Which mark ends a question?', 'सवाल के अंत में कौन-सा चिह्न लगता है?'),
        options: [hi('?'), hi('।'), hi('!')],
        answer: 0,
        why: b('The question mark (प्रश्नवाचक चिह्न) ends a question.', 'सवाल के अंत में प्रश्नवाचक चिह्न लगता है।'),
      },
    ),
  ],
};

const describing: Lesson = {
  id: 'c5-hindi-ch2-describing',
  section: 'words',
  title: b('Naming and describing words', 'संज्ञा और विशेषण'),
  steps: [
    step(
      'noun',
      b('In “तीसरी मूर्ति भी उड़ गई”, मूर्ति names a thing. A naming word is a संज्ञा.', '“तीसरी मूर्ति भी उड़ गई” में मूर्ति किसी चीज़ का नाम है। नाम बताने वाला शब्द संज्ञा है।'),
      d => {
        const words = ['तीसरी', 'मूर्ति', 'भी', 'उड़', 'गई।'];
        xs(5, 58).forEach((x, i) => card(d, [x, 120], 54, 40, hi(nth(words, i)), { size: 16, mark: i === 1, at: i === 1 ? 0.8 : 0 }));
        lab(d, [nth(xs(5, 58), 1), 176], hi('संज्ञा'), { size: 18, at: 1 });
      },
      ['noun'],
    ),
    step(
      'adjective',
      b('तीसरी tells us which statue. A word that tells more about a naming word is a विशेषण.', 'तीसरी बताता है कि कौन-सी मूर्ति। जो शब्द संज्ञा की विशेषता बताए, वह विशेषण है।'),
      d => {
        const words = ['तीसरी', 'मूर्ति', 'भी', 'उड़', 'गई।'];
        const x = xs(5, 58);
        x.forEach((cx, i) => card(d, [cx, 120], 54, 40, hi(nth(words, i)), { size: 16, mark: i === 0 }));
        arrow(d, [nth(x, 0), 92], [nth(x, 1), 92], { role: 'accent', stroke: 2.5, at: 0.6 });
        lab(d, [nth(x, 0), 176], hi('विशेषण'), { size: 18, at: 1 });
      },
      ['adjective', 'noun'],
    ),
    step(
      'story',
      b('More from the story: सुंदर सिंहासन, लंबा-चौड़ा मैदान, प्राचीन नगरी. The first word of each describes the second.', 'कहानी से और उदाहरण: सुंदर सिंहासन, लंबा-चौड़ा मैदान, प्राचीन नगरी। हर जोड़ी का पहला शब्द विशेषण है।'),
      d => {
        [3, 1, 0].forEach((k, i) => {
          const p = nth(DESCRIBED, k);
          card(d, [110, 56 + i * 56], 110, 38, hi(p.adj), { size: 17, mark: true, at: i * 0.6 });
          card(d, [226, 56 + i * 56], 100, 38, hi(p.noun), { size: 17, at: i * 0.6 + 0.3 });
        });
      },
      ['adjective', 'beautiful', 'old'],
      {
        question: b('In “सुंदर सिंहासन”, which word is the विशेषण?', '“सुंदर सिंहासन” में विशेषण कौन-सा है?'),
        options: [hi('सुंदर'), hi('सिंहासन')],
        answer: 0,
        why: b('सुंदर tells us what the throne is like.', 'सुंदर बताता है कि सिंहासन कैसा है।'),
      },
    ),
  ],
};

const seats: Lesson = {
  id: 'c5-hindi-ch2-seats',
  section: 'more',
  title: b('Things we sit on', 'बैठने की चीज़ें'),
  steps: [
    step(
      'floor',
      b('On the floor: चटाई (grass or bamboo mat), दरी (thick cotton rug) and टाट पट्टी (a long jute strip for rows).', 'ज़मीन पर: चटाई (घास या बाँस की), दरी (मोटे सूती धागों की) और टाट पट्टी (जूट की लंबी पट्टी)।'),
      d => {
        const x = xs(3, 96);
        thing(d, 'mat', { at: [nth(x, 0), 120], size: 40 });
        glyph(d, dari, { at: [nth(x, 1), 116], size: 40, start: 0.4 });
        glyph(d, tatPatti, { at: [nth(x, 2), 116], size: 42, start: 0.8 });
        (['चटाई', 'दरी', 'टाट पट्टी'] as const).forEach((w, i) => lab(d, [nth(x, i), 170], hi(w), { size: 18, at: i * 0.4 }));
      },
      ['mat'],
    ),
    step(
      'raised',
      b('Up off the floor: मूढ़ा (a reed stool), चारपाई (a woven cot), पीढ़ा (a low wooden seat) and कुर्सी (a chair).', 'ज़मीन से ऊपर: मूढ़ा (सरकंडे का), चारपाई (रस्सी से बुनी), पीढ़ा (लकड़ी का नीचा आसन) और कुर्सी।'),
      d => {
        ground(d, 170);
        const x = xs(4, 72);
        glyph(d, mooda, { at: [nth(x, 0), 170], size: 28, standing: true });
        glyph(d, charpai, { at: [nth(x, 1), 170], size: 34, standing: true, start: 0.4 });
        glyph(d, peedha, { at: [nth(x, 2), 170], size: 30, standing: true, start: 0.8 });
        glyph(d, chair, { at: [nth(x, 3), 170], size: 36, standing: true, start: 1.2 });
        (['मूढ़ा', 'चारपाई', 'पीढ़ा', 'कुर्सी'] as const).forEach((w, i) => lab(d, [nth(x, i), 200], hi(w), { size: 16, at: i * 0.4 }));
      },
      ['chair', 'sit'],
    ),
    step(
      'throne',
      b('A सिंहासन was a grand chair that kings sat on. The story is about one such throne.', 'सिंहासन एक शानदार कुर्सी होती थी, जिस पर राजा-महाराजा बैठते थे। कहानी ऐसे ही एक सिंहासन की है।'),
      d => {
        throneAt(d, 110, 56, { y: 186 });
        glyph(d, crown, { at: [240, 100], size: 30, start: 0.6 });
        lab(d, [110, 214], hi('सिंहासन'), { size: 18, at: 0.4 });
      },
      ['king', 'chair'],
      {
        question: b('Which one is a low wooden seat?', 'लकड़ी का नीचा आसन कौन-सा है?'),
        options: [hi('पीढ़ा'), hi('दरी'), hi('चारपाई')],
        answer: 0,
        why: b('A पीढ़ा is a flat wooden seat on short legs.', 'पीढ़ा छोटे पायों वाला लकड़ी का आसन है।'),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c5-hindi-ch2-riddles',
  section: 'more',
  title: b('Riddles from many languages', 'बूझो तो जानें'),
  steps: [
    step(
      'shadow',
      b(`A riddle in ${RIDDLES[0].lang}: it does not eat or drink, yet it walks along with you. Answer: छाया (a shadow).`, `${RIDDLES[0].lang} पहेली: न खाती, न पीती, फिर भी साथ-साथ चलती है। उत्तर: छाया।`),
      d => {
        ground(d);
        thing(d, 'sun', { at: [50, 50], size: 18 });
        person(d, { at: [130, G], pose: 'walk', look: 'girl', height: 100, start: 0.2 });
        d.poly([[124, G], [140, G], [270, G + 14], [250, G + 20]], { role: 'grid', fill: 'ink', fillOpacity: 0.25, stroke: 1, at: 0.6 });
        lab(d, [250, 170], hi('छाया'), { size: 18, at: 1 });
      },
      ['puzzle', 'sun'],
    ),
    step(
      'melon-peacock',
      b(`${RIDDLES[1].lang}: a green pot with a belly full of juice is a तरबूज. ${RIDDLES[2].lang}: an animal with coins on its tail is a मोर.`, `${RIDDLES[1].lang}: हरा मटका, लाल पेट, भरा रस: तरबूज। ${RIDDLES[2].lang}: जिस जानवर की पूँछ पर पैसे: मोर।`),
      d => {
        glyph(d, melonSlice, { at: [90, 110], size: 50 });
        glyph(d, peacock, { at: [230, 160], size: 56, standing: true, start: 0.6 });
        lab(d, [90, 190], hi('तरबूज'), { size: 18, at: 0.3 });
        lab(d, [230, 196], hi('मोर'), { size: 18, at: 0.9 });
      },
      ['watermelon', 'peacock', 'puzzle'],
    ),
    step(
      'cane-sun',
      b(`${RIDDLES[3].lang}: a stick hiding sweet water is a गन्ना. ${RIDDLES[4].lang}: one lamp that lights the whole world is the सूर्य.`, `${RIDDLES[3].lang}: जिस लकड़ी में मीठा पानी छिपा हो: गन्ना। ${RIDDLES[4].lang}: एक दीपक, चारों ओर उजाला: सूर्य।`),
      d => {
        glyph(d, sugarcane, { at: [90, 170], size: 60, standing: true });
        thing(d, 'sun', { at: [230, 100], size: 40, start: 0.6 });
        lab(d, [90, 200], hi('गन्ना'), { size: 18, at: 0.3 });
        lab(d, [230, 190], hi('सूर्य'), { size: 18, at: 0.9 });
      },
      ['sun', 'lamp', 'puzzle'],
      {
        question: b('Which one is like a single lamp that lights up the whole world?', 'कौन एक दीपक जैसा है, जिससे चारों ओर उजाला होता है?'),
        options: [hi('सूर्य'), hi('गन्ना'), hi('छाया')],
        answer: 0,
        why: b('The sun alone lights up the whole earth by day.', 'दिन में अकेला सूर्य पूरी धरती को रोशन करता है।'),
      },
    ),
  ],
};

const battisi: Lesson = {
  id: 'c5-hindi-ch2-battisi',
  section: 'more',
  title: b('The old book of 32 statues', 'सिंहासन बत्तीसी'),
  steps: [
    step(
      'thirty-two',
      b(`This story comes from an old book, सिंहासन बत्तीसी. In it, King Bhoj finds Vikramaditya’s throne with ${BATTISI} statues.`, `यह कहानी एक पुरानी किताब सिंहासन बत्तीसी पर आधारित है। उसमें राजा भोज को विक्रमादित्य का सिंहासन मिलता है, जिसमें ${BATTISI} मूर्तियाँ हैं।`),
      d => {
        throneAt(d, 160, 50, { y: 150 });
        const per = 16;
        Array.from({ length: BATTISI }, (_, i) => i).forEach(i => {
          const x = 40 + (i % per) * 16;
          const y = i < per ? 176 : 196;
          d.circle([x, y], 5, { role: 'accent', stroke: 2, at: 0.4 + i * 0.05 });
        });
        lab(d, [160, 224], b(`${BATTISI} statues`, `${BATTISI} मूर्तियाँ`), { size: 16, at: 2.2 });
      },
      ['मूर्ति', 'book', 'old'],
    ),
    step(
      'tales',
      b('Each statue tells one story of Vikramaditya. Other old Indian story books are पंचतंत्र, हितोपदेश and जातक कथाएँ.', 'हर मूर्ति विक्रमादित्य की एक कहानी सुनाती है। भारत की और पुरानी कहानियाँ: पंचतंत्र, हितोपदेश, जातक कथाएँ।'),
      d => {
        const x = xs(3, 96);
        (['पंचतंत्र', 'हितोपदेश', 'जातक कथाएँ'] as const).forEach((w, i) => {
          thing(d, 'book', { at: [nth(x, i), 100], size: 30, start: i * 0.4 });
          lab(d, [nth(x, i), 160], hi(w), { size: 16, at: i * 0.4 + 0.2 });
        });
      },
      ['book', 'library'],
      {
        question: b('How many statues are on the throne in the old book?', 'पुरानी किताब में सिंहासन पर कितनी मूर्तियाँ हैं?'),
        options: [BATTISI, STATUES.length, 12].map(n => b(String(n), String(n))),
        answer: 0,
        why: b(`बत्तीसी comes from बत्तीस, which is ${BATTISI}.`, `बत्तीसी शब्द बत्तीस से बना है, यानी ${BATTISI}।`),
      },
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 5,
  subject: 'hindi',
  number: 2,
  topicId: 'class5.hindi.2',
  title: chapterTitle(5, 'hindi', 2),
  sections: [
    { id: 'story', title: b('The story: the seat of justice', 'कहानी: न्याय की कुर्सी'), ref: '2' },
    { id: 'words', title: b('Word work', 'भाषा की बात'), ref: '2' },
    { id: 'more', title: b('Seats, riddles and books', 'आसन, पहेलियाँ और किताबें'), ref: '2' },
  ],
  lessons: [
    stoneLesson,
    courtGame,
    farmers,
    kingLesson,
    throneLesson,
    firstStatue,
    moreStatues,
    fourthStatue,
    worthy,
    courtWords,
    marks,
    describing,
    seats,
    riddles,
    battisi,
  ],
};
