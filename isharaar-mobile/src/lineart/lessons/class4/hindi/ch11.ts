/**
 * Picture lessons for Class 4 Hindi, chapter 11: The Magic of a Poem (कविता का कमाल), a folk tale from Chhattisgarh.
 * Book: Veena, dhve111.pdf. The story retold in our own words (poor Madan is sent to earn, a drum announces a poets'
 * meet, he makes lines from what he sees on the way, a man named Dhannu Shah, the puzzled court, the king recites at
 * night and scares thieves, the reward), then words (sound words, village speech, idioms, punctuation) and more
 * (crawling animals, announcements then and now, a verse of your own, the monkey puzzle). Only single lines of
 * Madan's poem are quoted, never the whole poem. Hindi is the language being learnt: its words stay in Hindi in
 * both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch11-`. Test: __tests__/lineart/class4/hindi/chapter11.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { buffalo, chest, goldCoin, king, lizard, loudspeaker, palace, palm, shirt, snake } from '@/lineart/gen/class4/hindi/ch8to13-glyphs';
import { arrow, b, bubble, card, face, hi, lab, nth, tick, xs } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import { monkey } from '@/lineart/gen/hindi/ch12-art';
import { earthworm, phone } from '@/lineart/gen/science/ch11-treasures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The prize announced by the drum: a hundred gold coins (अशर्फियाँ). */
export const PRIZE_COINS = 100;

/** Single lines Madan made from what he saw on the way, with the creature and what the thieves did on hearing it. */
export const LINES = [
  { line: 'खुदुर-खुदुर का खोदत है?', who: 'कुत्ता', en: 'a dog digging', sound: 'खुदुर-खुदुर', thieves: b('they stop digging, frozen', 'वे खोदना रोककर ठिठक जाते हैं') },
  { line: 'सुरुर-सुरुर का पीबत है?', who: 'भैंस', en: 'a buffalo drinking', sound: 'सुरुर-सुरुर', thieves: b('Dhannu gulps some water', 'धन्नू शाह घूँट भर पानी पीता है') },
  { line: 'ताक-झाँक का खोजत है?', who: 'चिड़िया', en: 'a bird peeping out', sound: 'ताक-झाँक', thieves: b('they peep around in fear', 'वे डरकर इधर-उधर झाँकते हैं') },
  { line: 'सरक-सरक कहाँ भागत है?', who: 'साँप', en: 'a snake sliding by', sound: 'सरक-सरक', thieves: b('they creep out quietly', 'वे दबे पाँव खिसकने लगते हैं') },
  { line: 'धन्नू शाह, भाई धन्नू शाह!', who: 'धन्नू शाह', en: 'a man on the road', sound: '', thieves: b('Dhannu begs the king to forgive him', 'धन्नू शाह राजा से माफ़ी माँगता है') },
] as const;

/** Madan’s village way of speaking and the usual Hindi form: खोदत → खोदता, पीबत → पीता. */
export function standardOf(word: string): string {
  if (word.endsWith('बत')) {
    return `${word.slice(0, -2)}ता`;
  }
  if (word.endsWith('त')) {
    return `${word.slice(0, -1)}ता`;
  }
  return word;
}
export const VILLAGE_WORDS = ['खोदत', 'पीबत', 'खोजत', 'भागत', 'देखत', 'जानत'] as const;

/** Idioms from the chapter and page 137. */
export const IDIOMS = [
  { idiom: 'मन में लड्डू फूटना', meaning: 'बहुत खुश होना', en: 'to feel very happy' },
  { idiom: 'मुँह ताकना', meaning: 'हैरान होकर एक-दूसरे को देखना', en: 'to stare at each other, puzzled' },
  { idiom: 'फूला न समाना', meaning: 'बहुत प्रसन्न होना', en: 'to be overjoyed' },
  { idiom: 'काटो तो खून नहीं', meaning: 'डर से सुन्न हो जाना', en: 'to freeze with fear' },
] as const;

/** Punctuation marks (page 138). */
export const MARKS = [
  { mark: '?', name: 'प्रश्नवाचक चिह्न', en: 'question mark' },
  { mark: '!', name: 'विस्मयादिबोधक चिह्न', en: 'exclamation mark' },
  { mark: ',', name: 'अल्पविराम', en: 'comma' },
  { mark: '।', name: 'पूर्ण विराम', en: 'full stop' },
] as const;

/** Creatures that crawl (रेंगना), page 136. */
export const CRAWLERS = ['साँप', 'केंचुआ', 'घोंघा', 'छिपकली'] as const;

/** How news was spread then, and now (page 136). */
export const THEN = 'ढिंढोरा';
export const NOW = ['लाउडस्पीकर', 'अखबार', 'टीवी', 'मोबाइल संदेश'] as const;

/** The monkey puzzle (page 138): a 10 m palm, 5 m up each day, 4 m down each night. */
export const TREE_M = 10;
export const UP_M = 5;
export const DOWN_M = 4;
export function daysToTop(height: number, up: number, down: number): number {
  let at = 0;
  for (let day = 1; day <= 100; day++) {
    at += up;
    if (at >= height) {
      return day;
    }
    at -= down;
  }
  return -1;
}
/** Where the monkey is each morning (before climbing), day by day. */
export function mornings(height: number, up: number, down: number): number[] {
  const days = daysToTop(height, up, down);
  return Array.from({ length: days }, (_, i) => i * (up - down));
}

const G = 200;

/** A row of gold coins. */
function coins(d: Draw, at: Pt, n: number, start: number, size = 10): void {
  xs(n, size * 2.4, at[0]).forEach((x, i) => glyph(d, goldCoin, { at: [x, at[1]], size, start: start + i * 0.08 }));
}

/** A thief: a grown-up crouching with a sack. */
function thief(d: Draw, at: Pt, o: { pose?: 'dig' | 'squat' | 'walk' | 'bend'; facing?: 'left' | 'right'; start?: number; height?: number } = {}): void {
  person(d, { at, pose: o.pose ?? 'squat', look: 'adult', height: o.height ?? 70, facing: o.facing, start: o.start, holding: 'bag' });
}

// ---------------------------------------------------------------------------------------------------
// The story.

const poor: Lesson = {
  id: 'c4-hindi-ch11-poor',
  section: 'story',
  title: b('Madan is sent to earn', 'मदन कमाने निकला'),
  steps: [
    step(
      'play',
      b('Long ago a boy, मदन, lived with his mother in a village. They were very poor, yet he spent all day playing.', 'बहुत पहले मदन नाम का लड़का माँ के साथ गाँव में रहता था। वे बहुत गरीब थे, फिर भी वह दिनभर खेलता रहता था।'),
      d => {
        ground(d, G);
        thing(d, 'hut', { at: [70, G], size: 60 });
        person(d, { at: [180, G], pose: 'kick', look: 'boy', height: 80, start: 0.4 });
        thing(d, 'ball', { at: [210, G - 8], size: 8, start: 0.6 });
        person(d, { at: [270, G], pose: 'stand', look: 'woman', height: 85, facing: 'left', start: 0.8 });
        face(d, [270, 70], 12, -1, { role: 'ink', stroke: 2, at: 1.2 });
      },
      ['poor', 'village', 'mother', 'play'],
    ),
    step(
      'go',
      b('One day his tired mother said she could not feed him for nothing any more: go and earn some money!', 'एक दिन परेशान माँ ने कहा कि अब वह उसे बैठाकर नहीं खिला सकती: जा, कुछ पैसे कमाकर ला!'),
      d => {
        ground(d, G);
        thing(d, 'hut', { at: [70, G], size: 60 });
        person(d, { at: [130, G], pose: 'point', look: 'woman', height: 85, start: 0 });
        bubble(d, [180, 45], 150, 32, b('Go and earn!', 'कुछ कमाकर ला!'), [140, 80], { at: 0.4, size: 16 });
        person(d, { at: [200, G], pose: 'walk', look: 'boy', height: 80, start: 0.6, move: { at: 1, dur: 1.5, translate: [80, 0] } });
      },
      ['mother', 'son', 'way'],
      {
        question: b('Why does mother send Madan out?', 'माँ मदन को बाहर क्यों भेजती है?'),
        options: [b('to earn some money', 'कुछ पैसे कमाने'), b('to buy sweets', 'मिठाई खरीदने'), b('to go to school', 'विद्यालय जाने')],
        answer: 0,
        why: b('They were poor and had no way to earn.', 'वे गरीब थे और कमाई का कोई साधन नहीं था।'),
      },
    ),
  ],
};

const drum: Lesson = {
  id: 'c4-hindi-ch11-drum',
  section: 'story',
  title: b('A drum and a prize', 'ढिंढोरा और इनाम'),
  steps: [
    step(
      'announce',
      b('A man beats a drum (ढिंढोरा): a poets’ meet at the king’s court! The best poem wins a hundred gold coins (अशर्फियाँ).', 'ढिंढोरा पिट रहा है: राजदरबार में कवि-सम्मेलन है! सबसे अच्छी कविता को सौ अशर्फियाँ इनाम में मिलेंगी।'),
      d => {
        ground(d, G);
        person(d, { at: [90, G], pose: 'say', look: 'adult', height: 95 });
        thing(d, 'drum', { at: [125, 130], size: 18, start: 0.3 });
        bubble(d, [215, 45], 160, 34, b('Listen, listen!', 'सुनो, सुनो, सुनो!'), [150, 78], { at: 0.6, size: 17 });
        coins(d, [230, 140], 5, 1.2, 10);
        lab(d, [230, 172], hi(`${PRIZE_COINS} अशर्फियाँ`), { size: 16, at: 1.6 });
      },
      ['drum', 'king', 'court', 'gold'],
      {
        question: b('What is the prize for the best poem?', 'सबसे अच्छी कविता का इनाम क्या है?'),
        options: [hi(`${PRIZE_COINS} अशर्फियाँ`), hi('एक घोड़ा'), hi('दस रुपये')],
        answer: 0,
        why: b('The drum says: a hundred gold coins.', 'ढिंढोरे में सौ अशर्फियों की बात है।'),
      },
    ),
    step(
      'palace',
      b('Madan heads straight for the palace. But he has never made a poem! He hopes something will come to him on the way.', 'मदन सीधे राजमहल की ओर चल पड़ा। पर उसने कभी कविता नहीं रची थी! उसे लगा, रास्ते में कुछ सूझ ही जाएगा।'),
      d => {
        ground(d, G);
        glyph(d, palace, { at: [250, G], size: 55, standing: true });
        person(d, { at: [70, G], pose: 'walk', look: 'boy', height: 80, start: 0.4, move: { at: 0.8, dur: 1.5, translate: [50, 0] } });
        lab(d, [120, 80], '?', { size: 26, role: 'accent', at: 1.6 });
      },
      ['king', 'way', 'road'],
    ),
  ],
};

const dogBuffalo: Lesson = {
  id: 'c4-hindi-ch11-dog-buffalo',
  section: 'story',
  title: b('Lines from a dog and a buffalo', 'कुत्ते और भैंस से पंक्तियाँ'),
  steps: [
    step(
      'dog',
      b(`He sees a dog digging with its paws and makes a line: “${LINES[0].line}”`, `उसे पंजों से जमीन खोदता कुत्ता दिखा। उसने पंक्ति बनाई: “${LINES[0].line}”`),
      d => {
        ground(d, G);
        animal(d, 'dog', { at: [130, G], scale: 1 });
        [0, 1, 2].forEach(i => d.circle([175 + i * 8, G - 4 - i * 3], 2.5, { role: 'accent', fill: 'accent', at: 0.4 + i * 0.15 }));
        bubble(d, [190, 50], 200, 32, hi(LINES[0].line), [165, 105], { at: 1, size: 15 });
      },
      ['dog'],
    ),
    step(
      'buffalo',
      b(`At a pond a buffalo is sipping water. He adds: “${LINES[1].line}”`, `तालाब पर भैंस पानी पी रही थी। उसने जोड़ा: “${LINES[1].line}”`),
      d => {
        ground(d, G);
        d.path([[170, G - 2], [200, G - 6], [230, G - 2], [260, G - 6], [290, G - 2]], { role: 'primary', stroke: 2, at: 0 });
        lab(d, [235, 225], hi('तालाब'), { size: 14, at: 0.2 });
        glyph(d, buffalo, { at: [120, 160], size: 50, start: 0.3 });
        bubble(d, [160, 50], 200, 32, hi(LINES[1].line), [140, 100], { at: 1, size: 15 });
      },
      ['buffalo', 'pond', 'drink'],
      {
        question: b('Which creature gave the line with सुरुर-सुरुर?', 'सुरुर-सुरुर वाली पंक्ति किसे देखकर बनी?'),
        options: [hi('भैंस'), hi('कुत्ता'), hi('साँप')],
        answer: 0,
        why: b('The buffalo was sipping water: सुरुर-सुरुर.', 'भैंस सुरुर-सुरुर पानी पी रही थी।'),
      },
    ),
  ],
};

const birdSnake: Lesson = {
  id: 'c4-hindi-ch11-bird-snake',
  section: 'story',
  title: b('Lines from a bird and a snake', 'चिड़िया और साँप से पंक्तियाँ'),
  steps: [
    step(
      'bird',
      b(`A bird peeps out from the leaves of a branch. Out pops: “${LINES[2].line}”`, `डाल पर पत्तियों के बीच से चिड़िया झाँक रही थी। मुँह से निकला: “${LINES[2].line}”`),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [100, G], size: 40 });
        animal(d, 'bird', { at: [112, 118], scale: 0.5, start: 0.4 });
        bubble(d, [225, 60], 170, 32, hi(LINES[2].line), [150, 100], { at: 1, size: 15 });
      },
      ['tree', 'sparrow'],
    ),
    step(
      'snake',
      b(`He hears a hiss: a snake slides past. More lines come: “${LINES[3].line}” He is so pleased!`, `‘सर्र’ की आवाज आई: एक साँप रेंग रहा था। और पंक्तियाँ बनीं: “${LINES[3].line}” वह बहुत खुश हुआ!`),
      d => {
        ground(d, G);
        person(d, { at: [70, G], pose: 'stand', look: 'boy', height: 80 });
        glyph(d, snake, { at: [180, G - 8], size: 50, start: 0.4, move: { at: 0.8, dur: 1.4, translate: [60, 0] } });
        bubble(d, [180, 60], 190, 32, hi(LINES[3].line), [90, 100], { at: 1.2, size: 15 });
      },
      ['snake', 'crawl', 'happy'],
      {
        question: b('सरक-सरक in the poem is about…', 'कविता में सरक-सरक किसके लिए है?'),
        options: [hi('साँप'), hi('चिड़िया'), hi('भैंस')],
        answer: 0,
        why: b('A snake slides along: सरक-सरक.', 'साँप सरक-सरक कर रेंगता है।'),
      },
    ),
  ],
};

const dhannu: Lesson = {
  id: 'c4-hindi-ch11-dhannu',
  section: 'story',
  title: b('The last line: a man’s name', 'आखिरी पंक्ति: एक नाम'),
  steps: [
    step(
      'ask',
      b('In the capital Madan asks a man the way to the palace. “Who knows it better than me?” says the man. His name: धन्नू शाह.', 'राजधानी में मदन ने एक आदमी से राजमहल का रास्ता पूछा। वह बोला, मुझसे अच्छा कौन जानेगा? उसका नाम था धन्नू शाह।'),
      d => {
        ground(d, G);
        person(d, { at: [90, G], pose: 'say', look: 'boy', height: 80 });
        person(d, { at: [200, G], pose: 'point', look: 'adult', height: 100, facing: 'left', start: 0.3 });
        bubble(d, [220, 45], 150, 32, hi('धन्नू शाह'), [205, 72], { at: 0.9, size: 17 });
        glyph(d, palace, { at: [290, G], size: 26, standing: true, start: 1.2 });
      },
      ['name', 'way', 'king'],
      {
        question: b('What is the man’s name?', 'उस आदमी का नाम क्या है?'),
        options: [hi('धन्नू शाह'), hi('धनी शाह'), hi('धनु शाह')],
        answer: 0,
        why: b('He says his name is धन्नू शाह.', 'वह अपना नाम धन्नू शाह बताता है।'),
      },
    ),
    step(
      'done',
      b('A flash of an idea! Madan uses the name itself as the last line: “धन्नू शाह, भाई धन्नू शाह!” His poem is ready.', 'मदन के दिमाग में बिजली कौंधी! उसने यही नाम आखिरी पंक्ति बना दिया: “धन्नू शाह, भाई धन्नू शाह!” कविता तैयार।'),
      d => {
        person(d, { at: [80, G], pose: 'armsUp', look: 'boy', height: 85 });
        d.path([[80, 40], [70, 60], [86, 60], [76, 82]], { role: 'accent', stroke: 3, at: 0.3 });
        d.rect([130, 50], [300, 170], { role: 'grid', stroke: 2, at: 0.5 });
        [0, 1, 2, 3].forEach(i => d.line([145, 70 + i * 18], [285, 70 + i * 18], { role: 'grid', stroke: 2, at: 0.6 + i * 0.1 }));
        lab(d, [215, 155], hi('धन्नू शाह!'), { size: 16, role: 'accent', at: 1.2 });
        tick(d, [290, 190], 12, { at: 1.6 });
      },
      ['name', 'happy'],
    ),
  ],
};

const court: Lesson = {
  id: 'c4-hindi-ch11-court',
  section: 'story',
  title: b('A strange poem at court', 'दरबार में विचित्र कविता'),
  steps: [
    step(
      'recite',
      b('At the court the poets recite one by one. Then Madan recites his poem.', 'दरबार में कवि एक-एक करके कविता सुनाते हैं। बारी आने पर मदन भी अपनी कविता सुनाता है।'),
      d => {
        ground(d, G);
        king(d, [60, G], { height: 90 });
        person(d, { at: [180, G], pose: 'say', look: 'boy', height: 80, facing: 'left', start: 0.4 });
        bubble(d, [200, 50], 140, 32, b('My poem…', 'मेरी कविता…'), [175, 85], { at: 0.9, size: 16 });
        xs(2, 40, 270).forEach((x, i) => person(d, { at: [x, G], pose: 'stand', look: 'adult', height: 70, facing: 'left', start: 1.1 + i * 0.2 }));
      },
      ['king', 'court', 'listen'],
    ),
    step(
      'stare',
      b('The listeners stare at one another (मुँह ताकना). What does it mean? But no one says so; none wants to look foolish before the king.', 'सुनने वाले एक-दूसरे का मुँह ताकने लगे। इसका क्या अर्थ है? पर कोई नहीं बोला; राजा के सामने कोई मूर्ख नहीं दिखना चाहता था।'),
      d => {
        xs(4, 70).forEach((x, i) => {
          face(d, [x, 100], 24, 2, { role: 'ink', stroke: 2.5, at: i * 0.2 });
          lab(d, [x, 60], '?', { size: 22, role: 'accent', at: 0.8 + i * 0.1 });
        });
        lab(d, [160, 180], hi('मुँह ताकना'), { size: 20, at: 1.4 });
      },
      ['court', 'surprise'],
      {
        question: b('Why does no one say they did not understand?', 'किसी ने यह क्यों नहीं कहा कि कविता समझ नहीं आई?'),
        options: [b('not to look foolish', 'मूर्ख न दिखने के लिए'), b('they loved it', 'उन्हें बहुत पसंद आई'), b('they were asleep', 'वे सो रहे थे')],
        answer: 0,
        why: b('Nobody wanted to look foolish before the king.', 'राजा के सामने कोई मूर्ख नहीं दिखना चाहता था।'),
      },
    ),
  ],
};

const night: Lesson = {
  id: 'c4-hindi-ch11-night',
  section: 'story',
  title: b('The king recites at night', 'रात में राजा की कविता'),
  steps: [
    step(
      'dig',
      b(`At night the sleepless king says the lines on his balcony. Below, thieves dig into his treasury. “${LINES[0].line}” They freeze!`, `रात को राजा को नींद नहीं आई। छज्जे पर वे पंक्तियाँ दोहराने लगे। नीचे चोर खजाने में सेंध लगा रहे थे। “${LINES[0].line}” वे ठिठक गए!`),
      d => {
        thing(d, 'moon', { at: [290, 30], size: 14 });
        d.rect([20, 90], [120, 96], { role: 'ink', stroke: 3, at: 0 });
        [30, 50, 70, 90, 110].forEach(x => d.line([x, 70], [x, 90], { role: 'ink', stroke: 2, at: 0 }));
        king(d, [70, 90], { height: 50, facing: 'right', pose: 'say', start: 0.2 });
        ground(d, G);
        d.rect([200, 120], [300, G], { role: 'ink', stroke: 3, at: 0.4 });
        glyph(d, chest, { at: [250, 165], size: 26, start: 0.5 });
        thief(d, [170, G], { pose: 'dig', start: 0.8 });
        lab(d, [170, 110], '!', { size: 26, role: 'accent', at: 1.6 });
      },
      ['king', 'night', 'thief', 'sleep'],
    ),
    step(
      'creep',
      b('At each line the thieves think they are seen. They gulp water, peep around, then try to creep away.', 'हर पंक्ति पर चोरों को लगा कि उन्हें देख लिया गया है। वे पानी का घूँट लेते, इधर-उधर झाँकते, फिर दबे पाँव खिसकने लगे।'),
      d => {
        thing(d, 'moon', { at: [290, 30], size: 14 });
        ground(d, G);
        thief(d, [220, G], { pose: 'walk', facing: 'left', start: 0, height: 80 });
        thief(d, [270, G], { pose: 'walk', facing: 'left', start: 0.2, height: 80 });
        arrow(d, [180, 150], [110, 150], { role: 'accent', stroke: 2.5, at: 0.8 });
        lab(d, [160, 70], b('“Where are you sliding off to?”', '“सरक-सरक कहाँ…?”'), { size: 15, at: 1.2 });
      },
      ['thief', 'fear', 'night'],
    ),
    step(
      'beg',
      b('Then the king says “धन्नू शाह, भाई धन्नू शाह!” Hearing his own name, Dhannu runs and falls at the king’s feet: forgive me!', 'फिर राजा बोले, “धन्नू शाह, भाई धन्नू शाह!” अपना नाम सुनकर धन्नू शाह दौड़कर राजा के पैरों पर गिर पड़ा: क्षमा कर दीजिए!'),
      d => {
        ground(d, G);
        king(d, [200, G], { facing: 'left', height: 95, start: 0 });
        person(d, { at: [130, G], pose: 'bend', look: 'adult', height: 80, start: 0.5 });
        bubble(d, [90, 50], 150, 32, b('Forgive me!', 'क्षमा कीजिए!'), [125, 120], { at: 1, size: 16 });
      },
      ['king', 'forgive', 'sorry', 'thief'],
      {
        question: b('Why does Dhannu Shah beg the king?', 'धन्नू शाह राजा से क्षमा क्यों माँगता है?'),
        options: [b('he hears his own name', 'उसने अपना नाम सुना'), b('the king calls guards', 'राजा ने सिपाही बुलाए'), b('he is hungry', 'उसे भूख लगी थी')],
        answer: 0,
        why: b('He thinks the king has seen him stealing.', 'उसे लगा, राजा ने उसे चोरी करते देख लिया।'),
      },
    ),
  ],
};

const reward: Lesson = {
  id: 'c4-hindi-ch11-reward',
  section: 'story',
  title: b('The magic of the poem', 'कविता का कमाल'),
  steps: [
    step(
      'safe',
      b('The king is stunned. His soldiers check: the treasure was nearly stolen, but it is safe.', 'राजा हक्के-बक्के रह गए। सिपाहियों ने जाँच की: खजाना लुटते-लुटते बचा था, वह सही-सलामत है।'),
      d => {
        ground(d, G);
        glyph(d, chest, { at: [160, 150], size: 40 });
        person(d, { at: [70, G], pose: 'stand', look: 'adult', height: 90, start: 0.3 });
        person(d, { at: [250, G], pose: 'stand', look: 'adult', height: 90, facing: 'left', start: 0.5 });
        tick(d, [160, 80], 16, { at: 1.2 });
      },
      ['soldier', 'steal', 'surprise'],
    ),
    step(
      'reward',
      b('The king calls Madan, praises him and says: this is all the magic of your poem! He fills Madan’s hands with gold and silver.', 'राजा ने मदन को बुलाकर शाबाशी दी और कहा, यह तुम्हारी कविता का ही कमाल है! फिर उसे ढेर सारा सोना-चाँदी दिया।'),
      d => {
        ground(d, G);
        king(d, [90, G], { height: 95 });
        person(d, { at: [210, G], pose: 'hold', look: 'boy', height: 80, facing: 'left', start: 0.4 });
        coins(d, [205, 60], 3, 0.9, 9);
        coins(d, [205, 82], 4, 1.2, 9);
      },
      ['king', 'reward', 'gold', 'happy'],
      {
        question: b('What saved the king’s treasure?', 'राजा का खजाना किससे बचा?'),
        options: [b('Madan’s poem', 'मदन की कविता'), b('a big dog', 'एक बड़ा कुत्ता'), b('a locked door', 'बंद दरवाजा')],
        answer: 0,
        why: b('The king says: the magic of your poem.', 'राजा कहते हैं: यह तुम्हारी कविता का कमाल है।'),
      },
    ),
    step(
      'spend',
      b('Madan goes home with enough for food. How should he spend it? Clothes for mother, some in the bank, the rest with care.', 'मदन खाने-पीने लायक धन लेकर घर लौटा। वह इसे कैसे खर्च करे? माँ के लिए कपड़े, कुछ बैंक में, बाकी सोच-समझकर।'),
      d => {
        ground(d, G);
        thing(d, 'hut', { at: [60, G], size: 55 });
        person(d, { at: [130, G], pose: 'stand', look: 'woman', height: 85 });
        person(d, { at: [175, G], pose: 'wave', look: 'boy', height: 75, start: 0.3 });
        card(d, [265, 70], 90, 34, b('bank', 'बैंक'), { size: 16, at: 0.8 });
        coins(d, [265, 110], 3, 1, 8);
        glyph(d, shirt, { at: [265, 165], size: 22, start: 1.3 });
      },
      ['mother', 'bank', 'spend'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Words.

const soundWords: Lesson = {
  id: 'c4-hindi-ch11-sound-words',
  section: 'words',
  title: b('Words that copy the action', 'काम की आवाज़ वाले शब्द'),
  steps: [
    step(
      'four',
      b('Madan’s doubled words paint the action: खुदुर-खुदुर (digging), सुरुर-सुरुर (sipping), ताक-झाँक (peeping), सरक-सरक (sliding).', 'मदन के दोहरे शब्द काम का चित्र बनाते हैं: खुदुर-खुदुर (खोदना), सुरुर-सुरुर (पीना), ताक-झाँक (झाँकना), सरक-सरक (रेंगना)।'),
      d => {
        LINES.slice(0, 4).forEach((l, i) => {
          const x = nth(xs(4, 78), i);
          if (i === 0) {
            animal(d, 'dog', { at: [x, 110], scale: 0.55, start: 0 });
          } else if (i === 1) {
            glyph(d, buffalo, { at: [x, 85], size: 28, start: 0.3 });
          } else if (i === 2) {
            animal(d, 'bird', { at: [x, 100], scale: 0.6, start: 0.6 });
          } else {
            glyph(d, snake, { at: [x, 95], size: 30, start: 0.9 });
          }
          card(d, [x, 160], 74, 34, hi(l.sound), { size: 13, mark: true, at: 0.2 + i * 0.3 });
        });
      },
      ['dog', 'buffalo', 'snake'],
      {
        question: b('Which word goes with sipping water?', 'पानी पीने के साथ कौन-सा शब्द है?'),
        options: [hi('सुरुर-सुरुर'), hi('खुदुर-खुदुर'), hi('सरक-सरक')],
        answer: 0,
        why: b('Sipping makes a सुरुर-सुरुर sound.', 'पानी पीने में सुरुर-सुरुर की आवाज़ होती है।'),
      },
    ),
    step(
      'why',
      b('Why सुरुर-सुरुर with drinking? Because the word sounds like slow sipping. सरक-सरक feels like a snake’s slide.', 'पीने के साथ सुरुर-सुरुर क्यों? क्योंकि यह शब्द धीरे-धीरे पीने जैसा लगता है। सरक-सरक साँप के रेंगने जैसा।'),
      d => {
        thing(d, 'glass', { at: [90, 110], size: 30 });
        d.path([[110, 80], [125, 70], [140, 80], [155, 70]], { role: 'accent', stroke: 2.5, at: 0.4 });
        lab(d, [90, 170], hi('सुरुर-सुरुर'), { size: 18, at: 0.6 });
        glyph(d, snake, { at: [235, 115], size: 55, start: 0.9 });
        lab(d, [235, 170], hi('सरक-सरक'), { size: 18, at: 1.2 });
      },
      ['drink', 'snake', 'crawl'],
    ),
  ],
};

const villageSpeech: Lesson = {
  id: 'c4-hindi-ch11-village-speech',
  section: 'words',
  title: b('Madan’s village speech', 'मदन की गाँव की बोली'),
  steps: [
    step(
      'forms',
      b('Madan speaks his village way: खोदत, पीबत, खोजत, भागत. In everyday Hindi we say खोदता, पीता, खोजता, भागता.', 'मदन गाँव की बोली बोलता है: खोदत, पीबत, खोजत, भागत। आम हिंदी में कहते हैं: खोदता, पीता, खोजता, भागता।'),
      d => {
        VILLAGE_WORDS.slice(0, 4).forEach((w, i) => {
          const y = 40 + i * 50;
          card(d, [95, y], 110, 38, hi(w), { size: 20, at: i * 0.3 });
          arrow(d, [155, y], [195, y], { role: 'accent', stroke: 2.5, at: i * 0.3 + 0.15 });
          card(d, [250, y], 110, 38, hi(standardOf(w)), { size: 20, mark: true, at: i * 0.3 + 0.25 });
        });
      },
      ['village', 'word'],
      {
        question: b('पीबत in everyday Hindi is…', 'आम हिंदी में पीबत को क्या कहेंगे?'),
        options: [hi('पीता'), hi('पीबता'), hi('पिया')],
        answer: 0,
        why: b('पीबत → पीता.', 'पीबत → पीता।'),
      },
    ),
    step(
      'own',
      b('Every place has its own way of speaking. Tell this story in your home language too!', 'हर जगह की अपनी बोली होती है। यह कहानी अपनी मातृभाषा में भी सुनाओ!'),
      d => {
        xs(3, 90).forEach((x, i) => {
          person(d, { at: [x, G], pose: i === 1 ? 'say' : 'stand', look: nth(['girl', 'boy', 'girl'] as const, i), height: 80, facing: i === 2 ? 'left' : 'right', start: i * 0.3 });
        });
        bubble(d, [160, 45], 120, 32, '…!', [165, 85], { at: 1, size: 18 });
      },
      ['village', 'listen'],
    ),
  ],
};

const idioms: Lesson = {
  id: 'c4-hindi-ch11-idioms',
  section: 'words',
  title: b('Idioms in the story', 'कहानी के मुहावरे'),
  steps: [
    step(
      'happy',
      b('मन में लड्डू फूटना and फूला न समाना both mean to be very happy, like Madan when his lines came easily.', 'मन में लड्डू फूटना और फूला न समाना, दोनों का अर्थ है बहुत खुश होना, जैसे पंक्तियाँ बनने पर मदन।'),
      d => {
        face(d, [80, 100], 40, 1, { role: 'ink', stroke: 3 });
        card(d, [225, 75], 170, 38, hi(IDIOMS[0].idiom), { size: 17, mark: true, at: 0.4 });
        card(d, [225, 130], 170, 38, hi(IDIOMS[2].idiom), { size: 17, mark: true, at: 0.8 });
        lab(d, [225, 185], hi('बहुत खुश होना'), { size: 17, role: 'primary', at: 1.2 });
      },
      ['happy'],
    ),
    step(
      'scared',
      b('मुँह ताकना: to stare at each other, puzzled. काटो तो खून नहीं: so scared you cannot move, like the thieves.', 'मुँह ताकना: हैरान होकर एक-दूसरे को देखना। काटो तो खून नहीं: इतना डर कि हिल भी न सको, जैसे चोर।'),
      d => {
        face(d, [70, 80], 26, 2, { role: 'ink', stroke: 2.5 });
        card(d, [215, 80], 170, 38, hi(IDIOMS[1].idiom), { size: 17, mark: true, at: 0.3 });
        face(d, [70, 165], 26, -1, { role: 'ink', stroke: 2.5, at: 0.7 });
        card(d, [215, 165], 170, 38, hi(IDIOMS[3].idiom), { size: 17, mark: true, at: 0.9 });
      },
      ['fear', 'surprise'],
      {
        question: b('Which idiom means to feel very happy?', 'किस मुहावरे का अर्थ बहुत खुश होना है?'),
        options: [hi('फूला न समाना'), hi('मुँह ताकना'), hi('काटो तो खून नहीं')],
        answer: 0,
        why: b('फूला न समाना: overjoyed.', 'फूला न समाना: बहुत प्रसन्न होना।'),
      },
    ),
  ],
};

const punctuation: Lesson = {
  id: 'c4-hindi-ch11-punctuation',
  section: 'words',
  title: b('Punctuation marks', 'विराम चिह्न'),
  steps: [
    step(
      'marks',
      b('Marks help us pause right: ? asks, ! shows surprise or joy, a comma (,) is a short pause, । ends a sentence.', 'चिह्न सही ठहराव देते हैं: ? सवाल पूछता है, ! हैरानी या खुशी दिखाता है, अल्पविराम (,) छोटा ठहराव है, । वाक्य पूरा करता है।'),
      d => {
        MARKS.forEach((m, i) => {
          const y = 35 + i * 52;
          card(d, [80, y], 46, 46, m.mark, { size: 28, mark: true, at: i * 0.3 });
          lab(d, [210, y + 6], hi(m.name), { size: 17, at: i * 0.3 + 0.2 });
        });
      },
      ['punctuation', 'question'],
    ),
    step(
      'use',
      b('Put the marks in: “क्या ताक-झाँक कर रहे हो?” asks. “अरे वाह! क्या चौका मारा है!” cheers.', 'चिह्न लगाओ: “क्या ताक-झाँक कर रहे हो?” सवाल है। “अरे वाह! क्या चौका मारा है!” खुशी है।'),
      d => {
        card(d, [160, 70], 260, 44, hi('क्या ताक-झाँक कर रहे हो?'), { size: 18 });
        d.circle([273, 72], 14, { role: 'accent', stroke: 2.5, at: 0.6 });
        card(d, [160, 150], 260, 44, hi('अरे वाह! क्या चौका मारा है!'), { size: 18, at: 0.8 });
        d.circle([279, 152], 12, { role: 'accent', stroke: 2.5, at: 1.4 });
      },
      ['punctuation', 'question'],
      {
        question: b('Which mark ends a question?', 'सवाल के अंत में कौन-सा चिह्न लगता है?'),
        options: [b('?', '?'), b('!', '!'), b('।', '।')],
        answer: 0,
        why: b('The question mark (?) ends a question.', 'सवाल के अंत में प्रश्नवाचक चिह्न (?) लगता है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// More.

const crawlers: Lesson = {
  id: 'c4-hindi-ch11-crawlers',
  section: 'more',
  title: b('Animals that crawl', 'रेंगने वाले जीव'),
  steps: [
    step(
      'list',
      b('A snake crawls (रेंगना). So do an earthworm (केंचुआ), a snail (घोंघा) and a lizard (छिपकली).', 'साँप रेंगता है। केंचुआ, घोंघा और छिपकली भी रेंगकर चलते हैं।'),
      d => {
        ground(d, G);
        glyph(d, snake, { at: [55, 150], size: 28 });
        glyph(d, earthworm, { at: [135, 150], size: 24, start: 0.3 });
        animal(d, 'snail', { at: [205, G - 30], scale: 0.6, start: 0.6 });
        glyph(d, lizard, { at: [275, 150], size: 34, start: 0.9 });
        CRAWLERS.forEach((w, i) => lab(d, [nth([55, 130, 205, 275], i), 222], hi(w), { size: 15, at: 0.2 + i * 0.3 }));
      },
      ['snake', 'crawl', 'snail', 'insect'],
      {
        question: b('Which of these does not crawl?', 'इनमें कौन रेंगकर नहीं चलता?'),
        options: [hi('चिड़िया'), hi('केंचुआ'), hi('घोंघा')],
        answer: 0,
        why: b('A bird flies and hops; it does not crawl.', 'चिड़िया उड़ती और फुदकती है, रेंगती नहीं।'),
      },
    ),
    step(
      'move',
      b('Crawlers move with their bellies close to the ground, slowly sliding forward.', 'रेंगने वाले जीव पेट को जमीन से सटाकर धीरे-धीरे आगे सरकते हैं।'),
      d => {
        ground(d, G);
        glyph(d, snake, { at: [80, G - 10], size: 55, move: { at: 0.4, dur: 2, translate: [150, 0] } });
        arrow(d, [100, 150], [260, 150], { role: 'accent', stroke: 2.5, at: 0.4 });
      },
      ['crawl', 'slow'],
    ),
  ],
};

const announce: Lesson = {
  id: 'c4-hindi-ch11-announce',
  section: 'more',
  title: b('Spreading news, then and now', 'सूचना तब और अब'),
  steps: [
    step(
      'then',
      b('In the story, news was shouted with a drum: ढिंढोरा. Act it out: beat a drum and announce the poets’ meet!', 'कहानी में सूचना ढिंढोरा पीटकर दी गई। अभिनय करो: ढोल बजाकर कवि-सम्मेलन की घोषणा करो!'),
      d => {
        ground(d, G);
        person(d, { at: [130, G], pose: 'say', look: 'girl', height: 85 });
        thing(d, 'drum', { at: [165, 140], size: 18, start: 0.3 });
        bubble(d, [230, 55], 140, 32, b('Listen, all!', 'सुनो, सुनो!'), [150, 85], { at: 0.7, size: 16 });
      },
      ['drum', 'listen'],
    ),
    step(
      'now',
      b('Today news comes by loudspeaker, newspaper, TV and phone messages. A school can also put up a notice board.', 'आज सूचना लाउडस्पीकर, अखबार, टीवी और मोबाइल संदेश से आती है। विद्यालय में सूचना-पट पर भी लगाते हैं।'),
      d => {
        glyph(d, loudspeaker, { at: [50, 100], size: 34 });
        d.rect([100, 70], [160, 125], { role: 'ink', stroke: 2.5, at: 0.3 });
        [80, 92, 104, 116].forEach((y, i) => d.line([107, y], [153, y], { role: 'grid', stroke: 2, at: 0.4 + i * 0.05 }));
        d.rect([180, 70], [240, 115], { role: 'ink', stroke: 3, at: 0.6 });
        d.line([200, 115], [190, 130], { role: 'ink', stroke: 2.5, at: 0.6 });
        d.line([220, 115], [230, 130], { role: 'ink', stroke: 2.5, at: 0.6 });
        glyph(d, phone, { at: [278, 98], size: 26, start: 0.9 });
        NOW.forEach((w, i) => lab(d, [nth([50, 130, 210, 272], i), 165], hi(w), { size: 13, at: 0.2 + i * 0.3 }));
      },
      ['loudspeaker', 'television', 'phone', 'board'],
      {
        question: b('How was news spread in the story?', 'कहानी में सूचना कैसे दी गई?'),
        options: [hi(THEN), hi('अखबार'), hi('टीवी')],
        answer: 0,
        why: b('A man beat a drum and shouted it.', 'एक आदमी ने ढोल पीटकर सूचना दी।'),
      },
    ),
  ],
};

const yourPoem: Lesson = {
  id: 'c4-hindi-ch11-your-poem',
  section: 'more',
  title: b('Make a verse like Madan', 'मदन जैसी कविता बनाओ'),
  steps: [
    step(
      'monkey',
      b('Rajni sings of monkeys jumping branch to branch, ending “बंदर जी, भाई बंदर जी!” Look at a creature, say what it does.', 'रजनी डाल-डाल कूदते बंदरों पर गाती है और अंत में कहती है, “बंदर जी, भाई बंदर जी!” किसी जीव को देखो, वह क्या कर रहा है?'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [100, G], size: 40 });
        glyph(d, monkey, { at: [140, 115], size: 26, start: 0.4, move: { at: 0.8, dur: 0.8, translate: [60, -10] } });
        person(d, { at: [270, G], pose: 'say', look: 'girl', height: 80, facing: 'left', start: 0.6 });
      },
      ['monkey', 'jump', 'tree'],
    ),
    step(
      'jackal',
      b('Now a jackal (सियार) howls हुआँ-हुआँ. Our lines: हुआँ-हुआँ क्यों चिल्ला रहा? रात में किसको ढूँढ़ रहा? सियार जी, भाई सियार जी!', 'अब सियार हुआँ-हुआँ करता है। हमारी पंक्तियाँ: हुआँ-हुआँ क्यों चिल्ला रहा? रात में किसको ढूँढ़ रहा? सियार जी, भाई सियार जी!'),
      d => {
        thing(d, 'moon', { at: [270, 40], size: 18 });
        ground(d, G);
        animal(d, 'dog', { at: [110, G], scale: 0.9, start: 0.2 });
        bubble(d, [180, 70], 130, 32, hi('हुआँ-हुआँ!'), [140, 130], { at: 0.8, size: 17 });
        lab(d, [110, 222], hi('सियार'), { size: 15, at: 0.4 });
      },
      ['fox', 'night'],
      {
        question: b('What sound does a jackal make?', 'सियार कैसी आवाज़ करता है?'),
        options: [hi('हुआँ-हुआँ'), hi('खों-खों'), hi('म्याऊँ')],
        answer: 0,
        why: b('A jackal howls हुआँ-हुआँ.', 'सियार हुआँ-हुआँ करता है।'),
      },
    ),
  ],
};

const monkeyPuzzle: Lesson = {
  id: 'c4-hindi-ch11-monkey-puzzle',
  section: 'more',
  title: b('The monkey and the palm tree', 'बंदर और खजूर का पेड़'),
  steps: [
    step(
      'climb',
      b(`A monkey climbs a ${TREE_M} m palm. By day it climbs ${UP_M} m; at night it slips down ${DOWN_M} m. On which day does it reach the top?`, `बंदर ${TREE_M} मीटर ऊँचे खजूर पर चढ़ता है। दिन में ${UP_M} मीटर ऊपर, रात में ${DOWN_M} मीटर नीचे फिसलता है। चोटी पर किस दिन पहुँचेगा?`),
      d => {
        ground(d, G);
        glyph(d, palm, { at: [120, G - 90], size: 90 });
        glyph(d, monkey, { at: [132, 165], size: 16, start: 0.5, move: { at: 0.8, dur: 0.8, translate: [0, -40] } });
        arrow(d, [180, 160], [180, 110], { role: 'primary', stroke: 3, at: 0.8 });
        lab(d, [215, 140], b(`up ${UP_M} m`, `${UP_M} मी ऊपर`), { size: 14, at: 0.9 });
        arrow(d, [250, 110], [250, 142], { role: 'accent', stroke: 3, at: 1.4 });
        lab(d, [280, 100], b(`down ${DOWN_M} m`, `${DOWN_M} मी नीचे`), { size: 14, at: 1.5 });
      },
      ['monkey', 'climb', 'slip', 'metre'],
    ),
    step(
      'days',
      b(`Each full day and night it gains only 1 m. Morning of day 6 it is at 5 m; that day it climbs 5 m and reaches ${TREE_M} m: day 6!`, `हर दिन-रात में वह केवल 1 मीटर बढ़ता है। छठे दिन सुबह वह 5 मीटर पर है; उस दिन 5 मीटर चढ़कर ${TREE_M} मीटर पर पहुँचता है: छठा दिन!`),
      d => {
        const m = mornings(TREE_M, UP_M, DOWN_M);
        m.forEach((h, i) => {
          const x = 40 + i * 48;
          d.rect([x - 14, 190 - h * 14], [x + 14, 190], { role: 'grid', stroke: 2, fill: 'tint', at: i * 0.2 });
          d.rect([x - 14, 190 - (h + UP_M) * 14], [x + 14, 190 - h * 14], { role: i === m.length - 1 ? 'accent' : 'primary', stroke: 2.5, at: i * 0.2 + 0.1 });
          lab(d, [x, 212], String(i + 1), { size: 14, at: i * 0.2 });
        });
        d.line([20, 190 - TREE_M * 14], [310, 190 - TREE_M * 14], { role: 'accent', stroke: 2, dash: true, at: 1.4 });
        lab(d, [160, 232], b('day', 'दिन'), { size: 13, at: 0.2 });
      },
      ['day', 'climb', 'metre'],
      {
        question: b('On which day does the monkey reach the top?', 'बंदर किस दिन चोटी पर पहुँचता है?'),
        options: [b('day 6', 'छठे दिन'), b('day 10', 'दसवें दिन'), b('day 2', 'दूसरे दिन')],
        answer: 0,
        why: b('After 5 days it is at 5 m; on day 6 it climbs 5 m more.', '5 दिन बाद वह 5 मीटर पर है; छठे दिन 5 मीटर और चढ़ता है।'),
      },
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 11,
  topicId: 'class4.hindi.11',
  title: chapterTitle(4, 'hindi', 11),
  sections: [
    { id: 'story', title: b('The story', 'कहानी'), ref: '11' },
    { id: 'words', title: b('Words', 'भाषा की बात'), ref: '11' },
    { id: 'more', title: b('Beyond the story', 'पाठ से आगे'), ref: '11' },
  ],
  lessons: [poor, drum, dogBuffalo, birdSnake, dhannu, court, night, reward, soundWords, villageSpeech, idioms, punctuation, crawlers, announce, yourPoem, monkeyPuzzle],
};
