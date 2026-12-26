/**
 * Picture lessons for Class 3 Hindi, chapter 13: ‘Timmakka’, Mother of Trees (पेड़ों की अम्मा ‘तिमक्का’). Book: Veena, chve113.pdf.
 * The life of तिमक्का in our own words (her names, the mine, the row of banyan trees on the highway, the
 * पद्मश्री, the hard work young trees need), the chapter's new words, what trees do for us and how to care for a
 * plant, double letters (द्वित्व व्यंजन), joint letters (क्ष, ज्ञ, त्र, श्र), the word for tree in other
 * languages, and how a letter to an elder begins and ends.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch13-`. Test: __tests__/lineart/class3/hindi/chapter13.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { banyan } from '@/lineart/gen/social/ch7-9-kit';
import { chair, coconut, eyes, lotusMedal, mineHill, plantGuard, road, tyre } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { akshars, arrow, b, blocks, card, hi, lab, tick, xs } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The other names of तिमक्का (page 109) and what each means. */
export const NAMES = [
  ['अम्मा', 'mother', 'माँ'],
  ['वृक्षमाता', 'mother of trees', 'पेड़ों की माँ'],
  ['सालूमरदा तिमक्का', 'तिमक्का of the row of trees', 'पेड़ों की पंक्ति वाली तिमक्का'],
] as const;

/** The numbers in her story (pages 109 and 110). */
export const FACTS = { years: 80, km: 45, banyans: 385, allTrees: 8000, award: 2019, age: 100 } as const;

/** Things we get from trees, and things we do not (page 113). */
export const FROM_TREES = [
  ['fruit', 'फल'],
  ['wood', 'लकड़ी'],
  ['paper', 'कागज़'],
  ['rubber', 'रबर'],
  ['coconut', 'नारियल'],
] as const;
export const NOT_FROM_TREES = [
  ['salt', 'नमक'],
  ['stone', 'पत्थर'],
  ['milk', 'दूध'],
  ['iron', 'लोहा'],
] as const;

/** What a tree does for us (talk question 1). */
export const TREE_HELP = [
  ['shade', 'छाया'],
  ['clean air', 'साफ़ हवा'],
  ['fruit', 'फल'],
  ['a home for birds', 'पक्षियों का घर'],
  ['holds the soil', 'मिट्टी को बाँधता है'],
] as const;

/** How to plant and care for a young plant, in order. */
export const CARE = [
  ['dig a pit', 'गड्ढा खोदो'],
  ['put the plant in', 'पौधा लगाओ'],
  ['press the soil', 'मिट्टी दबाओ'],
  ['give it water', 'पानी दो'],
  ['put a fence round it', 'बाड़ लगाओ'],
] as const;

/** Words with a double letter (द्वित्व व्यंजन) and the doubled pair in each. */
export const DOUBLES = [
  ['तिमक्का', 'क्क'],
  ['रस्सी', 'स्स'],
  ['अम्मा', 'म्म'],
  ['बच्चा', 'च्च'],
  ['पत्ता', 'त्त'],
  ['बिल्ली', 'ल्ल'],
  ['डिब्बा', 'ब्ब'],
  ['गुड्डा', 'ड्ड'],
] as const;

/** Words with no double letter. */
export const NOT_DOUBLES = ['कमल', 'बादल', 'मछली', 'किताब'] as const;

/** The four joint letters (page 112): the two parts, the joint letter and two example words. */
export const JOINTS = [
  ['क्', 'ष', 'क्ष', ['क्षमा', 'पक्ष']],
  ['ज्', 'ञ', 'ज्ञ', ['ज्ञान', 'आज्ञा']],
  ['त्', 'र', 'त्र', ['पत्र', 'मित्र']],
  ['श्', 'र', 'श्र', ['श्रम', 'आश्रम']],
] as const;

/** The picture words of page 112: the word, what it is, and its joint letter. */
export const PICTURE_WORDS = [
  ['वृक्ष', 'tree', 'क्ष'],
  ['नेत्र', 'eyes', 'त्र'],
  ['त्रिभुज', 'triangle', 'त्र'],
  ['कक्षा', 'class', 'क्ष'],
  ['श्रमिक', 'labourer', 'श्र'],
] as const;

/** The word for a tree in other languages (page 111), written in Devanagari. */
export const TREE_WORDS = [
  ['अंग्रेज़ी', 'tree'],
  ['कन्नड़', 'मर'],
  ['मराठी', 'झाड'],
  ['बांग्ला', 'गाछ'],
  ['उर्दू', 'दरख़्त'],
] as const;

/** The parts of a letter to an elder, in order. */
export const LETTER_PARTS = [
  ['place and date', 'स्थान और तारीख'],
  ['पूज्य अम्मा,', 'पूज्य अम्मा,'],
  ['सादर प्रणाम!', 'सादर प्रणाम!'],
  ['what is in your heart', 'मन की बात'],
  ['your loving …, name', 'आपकी प्यारी …, नाम'],
] as const;

const G = 196;

/** तिमक्का, a woman, in a side-view pose. */
function amma(d: Draw, at: Pt, pose: 'stand' | 'walk' | 'bend' | 'dig' | 'hold' | 'squat' = 'stand', o: { start?: number; height?: number; facing?: 'left' | 'right'; holding?: 'bucket' | 'plant' } = {}): void {
  person(d, { at, pose, look: 'woman', height: o.height ?? 110, start: o.start ?? 0, facing: o.facing, holding: o.holding });
}

/** A banyan tree standing on the ground at `x`. */
function bigTree(d: Draw, x: number, size: number, start = 0, y = G): void {
  glyph(d, banyan, { at: [x, y], size, standing: true, start });
}

const who: Lesson = {
  id: 'c3-hindi-ch13-who',
  section: 'life',
  title: b('Who is तिमक्का?', 'तिमक्का कौन हैं?'),
  steps: [
    step(
      'meet',
      b('This is श्रीमती तिमक्का. People also call her अम्मा (mother) and वृक्षमाता (mother of trees).', 'ये श्रीमती तिमक्का हैं। लोग इन्हें अम्मा और वृक्षमाता भी कहते हैं।'),
      d => {
        bigTree(d, 230, 70);
        amma(d, [110, G], 'stand', { holding: 'plant' });
        card(d, [70, 36], 100, 30, hi('अम्मा'), { at: 1 });
        card(d, [200, 36], 130, 30, hi('वृक्षमाता'), { mark: true, at: 1.4 });
        ground(d);
      },
      ['mother', 'tree'],
    ),
    step(
      'home',
      b('She was born in Tumakuru district of कर्नाटक. She still lives in कर्नाटक.', 'तिमक्का कर्नाटक की हैं। उनका जन्मस्थान तुमकुरु जिला है, और वे अब भी वहीं रहती हैं।'),
      d => {
        card(d, [160, 40], 140, 34, hi('कर्नाटक'), { mark: true, size: 20 });
        thing(d, 'house', { at: [70, G], size: 40, start: 0.6 });
        thing(d, 'hut', { at: [148, 170], size: 26, start: 0.8 });
        bigTree(d, 216, 40, 1);
        amma(d, [288, G], 'stand', { start: 1.2, height: 100, facing: 'left' });
        lab(d, [148, 106], hi('तुमकुरु'), { size: 16, role: 'accent', at: 1.4 });
        ground(d);
      },
      ['karnataka', 'village'],
      {
        question: b('What does वृक्षमाता mean?', 'वृक्षमाता का अर्थ क्या है?'),
        options: [b('mother of trees', 'पेड़ों की माँ'), b('a tree in a pot', 'गमले का पेड़'), b('a big forest', 'बड़ा जंगल')],
        answer: 0,
        why: b('वृक्ष means tree and माता means mother.', 'वृक्ष यानी पेड़ और माता यानी माँ।'),
      },
    ),
  ],
};

const mine: Lesson = {
  id: 'c3-hindi-ch13-mine',
  section: 'life',
  title: b('From the mine to the roadside', 'खान से सड़क किनारे तक'),
  steps: [
    step(
      'mine',
      b('She had little money. So at first she worked as a श्रमिक (labourer) in a खान (mine).', 'पैसे की कमी थी। इसलिए शुरू में उन्होंने एक खान में श्रमिक का काम किया।'),
      d => {
        glyph(d, mineHill, { at: [90, G], size: 80, standing: true });
        amma(d, [210, G], 'dig', { start: 0.8 });
        thing(d, 'basket', { at: [280, 184], size: 22, start: 1.2 });
        [266, 280, 294].forEach((x, i) => d.circle([x, 172], 4, { role: 'ink', stroke: 2, fill: 'ink', at: 1.4 + i * 0.1 }));
        lab(d, [90, 100], hi('खान'), { size: 18, at: 0.6 });
        ground(d);
      },
      ['labourer', 'work'],
    ),
    step(
      'plant',
      b('For about 80 years she has planted young trees along the sides of roads.', 'लगभग 80 वर्षों से वे सड़कों के किनारे पौधे लगा रही हैं।'),
      d => {
        road(d, 160);
        [30, 80, 130, 180, 230].forEach((x, i) => thing(d, 'plant', { at: [x, 154], size: 18, start: 0.6 + i * 0.4 }));
        amma(d, [286, 154], 'bend', { start: 0.2, height: 100, facing: 'left' });
        card(d, [80, 40], 120, 32, b('80 years', '80 वर्ष'), { mark: true, at: 2.6 });
      },
      ['road', 'tree'],
      {
        question: b('What work did तिमक्का do at first?', 'तिमक्का ने शुरू में कौन-सा काम किया?'),
        options: [b('labourer in a mine', 'खान में श्रमिक'), b('teacher in a school', 'स्कूल में शिक्षिका'), b('owner of a shop', 'दुकान की मालिक')],
        answer: 0,
        why: b('With little money, she worked in a mine first.', 'पैसे की कमी के कारण पहले उन्होंने खान में काम किया।'),
      },
    ),
  ],
};

const row: Lesson = {
  id: 'c3-hindi-ch13-row',
  section: 'life',
  title: b('सालूमरदा: a row of trees', 'सालूमरदा: पेड़ों की पंक्ति'),
  steps: [
    step(
      'row',
      b('In Kannada, सालूमरदा means a row of trees. So she is also called सालूमरदा तिमक्का.', 'कन्नड़ भाषा में सालूमरदा का अर्थ है पेड़ों की पंक्ति। इसलिए उन्हें सालूमरदा तिमक्का भी कहते हैं।'),
      d => {
        xs(5, 60).forEach((x, i) => bigTree(d, x, 26, i * 0.3, 180));
        ground(d, 180);
        card(d, [160, 40], 150, 32, hi('सालूमरदा'), { mark: true, size: 20, at: 1.6 });
        arrow(d, [160, 58], [160, 90], { role: 'ink', stroke: 2, at: 2 });
        lab(d, [160, 214], b('a row of trees', 'पेड़ों की पंक्ति'), { size: 16, at: 2.2 });
      },
      ['kannada', 'language', 'name'],
    ),
    step(
      'children',
      b('She and her husband had no children. They looked after the trees like their own children.', 'उनके और उनके पति के कोई बच्चे नहीं थे। उन्होंने पेड़ों को अपने बच्चों की तरह पाला।'),
      d => {
        [200, 250, 300].forEach((x, i) => thing(d, 'plant', { at: [x, G], size: 20, start: i * 0.3 }));
        amma(d, [140, G], 'hold', { holding: 'bucket', start: 0.8 });
        person(d, { at: [60, G], pose: 'stand', look: 'adult', height: 120, start: 1.2 });
        lab(d, [60, 40], b('husband', 'पति'), { size: 16, at: 1.6 });
        ground(d);
      },
      ['husband', 'child', 'water'],
      {
        question: b('In which language does सालूमरदा mean a row of trees?', 'सालूमरदा किस भाषा में पेड़ों की पंक्ति को कहते हैं?'),
        options: [hi('कन्नड़'), hi('मराठी'), hi('अंग्रेज़ी')],
        answer: 0,
        why: b('तिमक्का lives in कर्नाटक, where people speak कन्नड़.', 'तिमक्का कर्नाटक में रहती हैं, जहाँ कन्नड़ बोली जाती है।'),
      },
    ),
  ],
};

const highway: Lesson = {
  id: 'c3-hindi-ch13-highway',
  section: 'life',
  title: b(`${FACTS.banyans} banyan trees`, `${FACTS.banyans} बरगद के पेड़`),
  steps: [
    step(
      'road',
      b(`On a ${FACTS.km} km highway between हुलिकल and कुदुर, she planted about ${FACTS.banyans} बरगद (banyan) trees.`, `हुलिकल और कुदुर के बीच ${FACTS.km} किलोमीटर लंबे राजमार्ग पर उन्होंने लगभग ${FACTS.banyans} बरगद के पेड़ लगाए।`),
      d => {
        road(d, 170);
        lab(d, [36, 216], hi('हुलिकल'), { size: 14 });
        lab(d, [284, 216], hi('कुदुर'), { size: 14 });
        [56, 124, 192, 260].forEach((x, i) => bigTree(d, x, 28, 0.6 + i * 0.5, 168));
        card(d, [160, 30], 150, 30, b(`${FACTS.km} km`, `${FACTS.km} किलोमीटर`), { mark: true, at: 2.8 });
      },
      ['highway', 'banyan'],
    ),
    step(
      'lovely',
      b('The trees made the highway रमणीय (lovely) and सुसज्जित (well decorated). People walk in their shade.', 'इन पेड़ों से राजमार्ग बहुत रमणीय और सुसज्जित लगने लगा। लोग इनकी छाया में चलते हैं।'),
      d => {
        thing(d, 'sun', { at: [290, 30], size: 18 });
        road(d, 170);
        bigTree(d, 110, 60, 0, 168);
        person(d, { at: [290, 168], pose: 'walk', look: 'boy', height: 80, start: 0.6, facing: 'left', move: { at: 0.8, dur: 2.4, translate: [-110, 0] } });
        lab(d, [250, 90], hi('रमणीय'), { size: 20, role: 'accent', at: 1.4 });
      },
      ['beautiful', 'road'],
    ),
    step(
      'more',
      b(`In other places too she planted trees: more than ${FACTS.allTrees} in all. Her husband helped her fully.`, `उन्होंने और भी कई जगह पेड़ लगाए, कुल ${FACTS.allTrees} से भी ज़्यादा। इस काम में पति ने पूरा सहयोग दिया।`),
      d => {
        card(d, [86, 50], 130, 40, b(`${FACTS.banyans} banyans`, `${FACTS.banyans} बरगद`), { size: 18 });
        card(d, [234, 50], 130, 40, b(`${FACTS.allTrees}+ trees`, `${FACTS.allTrees}+ पेड़`), { size: 18, mark: true, at: 0.8 });
        xs(8, 36).forEach((x, i) => bigTree(d, x, 16, 1.2 + i * 0.15, 180));
        ground(d, 180);
        lab(d, [160, 214], b('better air for all', 'सबके लिए अच्छा पर्यावरण'), { size: 14, at: 2.6 });
      },
      ['help', 'husband', 'environment'],
      {
        question: b('About how many banyan trees did she plant on the highway?', 'राजमार्ग पर उन्होंने लगभग कितने बरगद लगाए?'),
        options: [hi(String(FACTS.banyans)), hi(String(FACTS.km)), hi(String(FACTS.allTrees))],
        answer: 0,
        why: b(`${FACTS.km} is the road’s length in km. ${FACTS.allTrees}+ is all her trees.`, `${FACTS.km} सड़क की लंबाई है। ${FACTS.allTrees} से ज़्यादा उनके सारे पेड़ हैं।`),
      },
    ),
  ],
};

const honour: Lesson = {
  id: 'c3-hindi-ch13-honour',
  section: 'life',
  title: b('The पद्मश्री', 'पद्मश्री सम्मान'),
  steps: [
    step(
      'award',
      b(`For this work, the Government of India gave her the पद्मश्री in ${FACTS.award}.`, `पेड़ों के इस काम पर ${FACTS.award} में भारत सरकार ने उन्हें पद्मश्री दिया।`),
      d => {
        amma(d, [110, G], 'stand');
        glyph(d, lotusMedal, { at: [220, 100], size: 44, start: 0.8 });
        card(d, [220, 178], 90, 30, hi(String(FACTS.award)), { mark: true, at: 1.4 });
        lab(d, [220, 36], hi('पद्मश्री'), { size: 20, at: 1 });
        ground(d);
      },
      ['government', 'india', 'respect'],
    ),
    step(
      'today',
      b(`She is more than ${FACTS.age} years old and still at work. She is invited to वनीकरण (tree planting) programmes.`, `उनकी उम्र ${FACTS.age} वर्ष से अधिक है। वे आज भी सक्रिय हैं और वनीकरण कार्यक्रमों में बुलाई जाती हैं।`),
      d => {
        amma(d, [70, G], 'stand', { height: 104 });
        person(d, { at: [160, G], pose: 'dig', look: 'boy', height: 84, start: 0.6 });
        person(d, { at: [282, G], pose: 'bend', look: 'girl', height: 84, start: 0.9, facing: 'left' });
        thing(d, 'plant', { at: [222, G], size: 18, start: 1.4 });
        card(d, [160, 36], 130, 30, hi('वनीकरण'), { mark: true, at: 1.8 });
        ground(d);
      },
      ['old', 'forest', 'सामाजिक कार्य'],
    ),
    step(
      'model',
      b('With little money but great care and hard work, she gave her life to work for all. She is a model (आदर्श) to us.', 'कमी में भी लगन और मेहनत से उन्होंने समाज के लिए काम किया। वे सबके लिए आदर्श हैं।'),
      d => {
        [40, 100, 220, 280].forEach((x, i) => bigTree(d, x, 26, i * 0.3));
        amma(d, [160, G], 'stand', { start: 1.2, height: 90 });
        lab(d, [160, 40], hi('आदर्श'), { size: 22, role: 'accent', at: 1.8 });
        ground(d);
      },
      ['society'],
      {
        question: b('When was तिमक्का given the पद्मश्री?', 'तिमक्का को पद्मश्री कब मिला?'),
        options: [hi(String(FACTS.award)), hi('1919'), hi('2009')],
        answer: 0,
        why: b(`The Government of India gave it in ${FACTS.award}.`, `भारत सरकार ने ${FACTS.award} में यह सम्मान दिया।`),
      },
    ),
  ],
};

const hard: Lesson = {
  id: 'c3-hindi-ch13-hard',
  section: 'life',
  title: b('Hard work for young trees', 'पौधों के लिए मेहनत'),
  steps: [
    step(
      'water',
      b('A young plant needs water every day. There is no tap by a highway, so water has to be carried from far.', 'छोटे पौधे को रोज़ पानी चाहिए। राजमार्ग पर नल नहीं होता, पानी दूर से लाना पड़ता है।'),
      d => {
        thing(d, 'water', { at: [36, 186], size: 20 });
        d.path([[60, 200], [140, 204], [220, 200], [276, 204]], { role: 'grid', stroke: 2, dash: true });
        person(d, { at: [90, G], pose: 'walk', look: 'woman', height: 100, holding: 'bucket', start: 0.4, move: { at: 0.8, dur: 2.6, translate: [150, 0] } });
        thing(d, 'plant', { at: [290, G], size: 20, start: 0.2 });
        ground(d);
      },
      ['water', 'bucket'],
    ),
    step(
      'guard',
      b('Goats and cows eat young plants. So each plant needs a fence (बाड़) round it.', 'बकरियाँ और गायें छोटे पौधे खा जाती हैं। इसलिए हर पौधे के चारों ओर बाड़ चाहिए।'),
      d => {
        thing(d, 'plant', { at: [200, G], size: 26 });
        glyph(d, plantGuard, { at: [200, G], size: 34, standing: true, start: 1.4 });
        animal(d, 'cow', { at: [70, 170], scale: 1.4, facing: 'right', start: 0.2, move: { at: 0.4, dur: 1, translate: [30, 0] } });
        lab(d, [200, 130], hi('बाड़'), { size: 18, role: 'accent', at: 1.8 });
        tick(d, [260, 140], 10, { at: 2 });
        ground(d);
      },
      ['goat', 'fence'],
      {
        question: b('Why does a young plant need a fence?', 'छोटे पौधे के चारों ओर बाड़ क्यों चाहिए?'),
        options: [b('so animals do not eat it', 'ताकि पशु उसे न खाएँ'), b('so it gets water', 'ताकि उसे पानी मिले'), b('so it grows tall fast', 'ताकि वह जल्दी लंबा हो')],
        answer: 0,
        why: b('Goats and cows eat young plants.', 'बकरियाँ और गायें छोटे पौधे खा जाती हैं।'),
      },
    ),
  ],
};

const words: Lesson = {
  id: 'c3-hindi-ch13-words',
  section: 'life',
  title: b('New words', 'नए शब्द'),
  steps: [
    step(
      'one',
      b('श्रमिक = a worker (मज़दूर). विख्यात = famous (प्रसिद्ध). रमणीय = lovely (सुंदर).', 'श्रमिक = मज़दूर। विख्यात = प्रसिद्ध। रमणीय = सुंदर।'),
      d => {
        [['श्रमिक', 'मज़दूर'], ['विख्यात', 'प्रसिद्ध'], ['रमणीय', 'सुंदर']].forEach(([w, m], i) => {
          card(d, [90, 50 + i * 64], 110, 40, hi(w ?? ''), { mark: true, size: 20, at: i * 0.6 });
          arrow(d, [150, 50 + i * 64], [182, 50 + i * 64], { role: 'ink', stroke: 2, at: i * 0.6 + 0.3 });
          card(d, [240, 50 + i * 64], 110, 40, hi(m ?? ''), { size: 20, at: i * 0.6 + 0.4 });
        });
      },
      ['labourer', 'famous', 'beautiful'],
    ),
    step(
      'two',
      b('सहयोग = help (मदद). वनीकरण = planting trees to make a forest. आदर्श = someone to learn from.', 'सहयोग = मदद। वनीकरण = पेड़ लगाकर वन बनाना। आदर्श = जिससे सब सीखें।'),
      d => {
        [['सहयोग', 'मदद'], ['वनीकरण', 'वन बनाना'], ['आदर्श', 'जिससे सीखें']].forEach(([w, m], i) => {
          card(d, [90, 50 + i * 64], 110, 40, hi(w ?? ''), { mark: true, size: 20, at: i * 0.6 });
          arrow(d, [150, 50 + i * 64], [182, 50 + i * 64], { role: 'ink', stroke: 2, at: i * 0.6 + 0.3 });
          card(d, [240, 50 + i * 64], 110, 40, hi(m ?? ''), { size: 18, at: i * 0.6 + 0.4 });
        });
      },
      ['help', 'forest'],
      {
        question: b('Which word means प्रसिद्ध (famous)?', 'कौन-सा शब्द प्रसिद्ध के अर्थ में है?'),
        options: [hi('विख्यात'), hi('रमणीय'), hi('सहयोग')],
        answer: 0,
        why: b('तिमक्का is विख्यात (famous) for her banyan trees.', 'तिमक्का अपने बरगद के पेड़ों के लिए विख्यात हैं।'),
      },
    ),
  ],
};

const uses: Lesson = {
  id: 'c3-hindi-ch13-uses',
  section: 'talk',
  title: b('What trees give us', 'पेड़ हमारे किस काम आते हैं'),
  steps: [
    step(
      'help',
      b(`A tree gives us ${TREE_HELP.map(t => t[0]).join(', ')}.`, `पेड़ से हमें मिलती है: ${TREE_HELP.map(t => t[1]).join(', ')}।`),
      d => {
        bigTree(d, 160, 48, 0, 200);
        const spots: Pt[] = [[60, 36], [260, 36], [52, 110], [264, 110], [160, 222]];
        TREE_HELP.forEach(([en, h], i) => {
          const at = spots[i] ?? [160, 120];
          card(d, at, i === 4 ? 150 : i === 3 ? 108 : 96, 28, b(en, h), { size: 13, at: 0.8 + i * 0.4 });
        });
      },
      ['tree', 'air', 'nest'],
    ),
    step(
      'things',
      b(`We get things from trees too: ${FROM_TREES.map(t => t[0]).join(', ')}.`, `पेड़ों से हमें चीज़ें भी मिलती हैं: ${FROM_TREES.map(t => t[1]).join(', ')}।`),
      d => {
        const xsAt = xs(5, 60);
        thing(d, 'apple', { at: [xsAt[0] ?? 40, 140], size: 18 });
        glyph(d, chair, { at: [xsAt[1] ?? 100, 160], size: 24, standing: true, start: 0.4 });
        thing(d, 'paper', { at: [xsAt[2] ?? 160, 140], size: 18, start: 0.8 });
        glyph(d, tyre, { at: [xsAt[3] ?? 220, 140], size: 20, start: 1.2 });
        glyph(d, coconut, { at: [xsAt[4] ?? 280, 140], size: 18, start: 1.6 });
        FROM_TREES.forEach(([en, h], i) => lab(d, [xsAt[i] ?? 160, 196], b(en, h), { size: 14, at: 0.2 + i * 0.4 }));
        lab(d, [160, 50], b('from trees', 'पेड़ों से'), { size: 20, role: 'accent', at: 2 });
      },
      ['wood', 'paper', 'tyre', 'coconut'],
      {
        question: b('Which of these do we get from trees?', 'इनमें से क्या हमें पेड़ों से मिलता है?'),
        options: [b('wood', 'लकड़ी'), b('salt', 'नमक'), b('stone', 'पत्थर')],
        answer: 0,
        why: b('Chairs, doors and tables are made of wood from trees.', 'कुर्सी, दरवाज़े और मेज़ पेड़ की लकड़ी से बनते हैं।'),
      },
    ),
  ],
};

const care: Lesson = {
  id: 'c3-hindi-ch13-care',
  section: 'talk',
  title: b('Caring for a plant', 'पौधे की देखभाल'),
  steps: [
    step(
      'plant',
      b(`To plant it: ${CARE.slice(0, 3).map(c => c[0]).join(', then ')}.`, `पौधा लगाने के लिए: ${CARE.slice(0, 3).map(c => c[1]).join(', फिर ')}।`),
      d => {
        person(d, { at: [90, G], pose: 'dig', look: 'girl', height: 100 });
        d.path([[170, G], [180, G + 10], [220, G + 10], [230, G]], { role: 'ink', stroke: 2.5, at: 0.6 });
        thing(d, 'plant', { at: [200, G], size: 22, start: 1.2 });
        CARE.slice(0, 3).forEach(([en, h], i) => card(d, [xs(3, 100)[i] ?? 160, 36], 96, 28, b(en, h), { size: 13, at: 0.4 + i * 0.6 }));
        ground(d);
      },
      ['soil'],
    ),
    step(
      'water',
      b('Then give it water every day and keep it in the sun. Put a fence round it.', 'फिर रोज़ पानी दो और धूप में रहने दो। उसके चारों ओर बाड़ लगाओ।'),
      d => {
        thing(d, 'sun', { at: [280, 40], size: 20 });
        person(d, { at: [90, G], pose: 'hold', look: 'boy', height: 100, holding: 'bucket' });
        thing(d, 'plant', { at: [200, G], size: 24 });
        [0, 1, 2].forEach(i => thing(d, 'drop', { at: [170 + i * 10, 150 + i * 8], size: 5, start: 0.6 + i * 0.2 }));
        glyph(d, plantGuard, { at: [200, G], size: 32, standing: true, start: 1.4 });
        ground(d);
      },
      ['water', 'sun', 'fence'],
    ),
    step(
      'grow',
      b('Look after it for months and years. The little plant grows into a big tree.', 'महीनों-सालों तक देखभाल करो। छोटा पौधा बड़ा पेड़ बन जाता है।'),
      d => {
        thing(d, 'plant', { at: [50, G], size: 20 });
        arrow(d, [74, 170], [100, 170], { role: 'ink', stroke: 2, at: 0.6 });
        bigTree(d, 140, 28, 0.8);
        arrow(d, [176, 150], [202, 150], { role: 'ink', stroke: 2, at: 1.4 });
        bigTree(d, 260, 56, 1.6);
        ground(d);
      },
      ['tree'],
      {
        question: b('What does a young plant need every day?', 'छोटे पौधे को रोज़ क्या चाहिए?'),
        options: [b('water', 'पानी'), b('salt', 'नमक'), b('paint', 'रंग')],
        answer: 0,
        why: b('Without water a young plant dries up.', 'पानी के बिना छोटा पौधा सूख जाता है।'),
      },
    ),
  ],
};

/** A word as akshar blocks with the blocks holding `part` marked. */
function markedWord(d: Draw, at: Pt, word: string, part: string, o: { w?: number; size?: number; at?: number } = {}): void {
  const parts = akshars(word);
  const mark = parts.map((p, i) => (p.includes(part) ? i : -1)).filter(i => i >= 0);
  blocks(d, at, word, { w: o.w ?? 44, h: 40, size: o.size ?? 22, mark, at: o.at ?? 0 });
}

const doubles: Lesson = {
  id: 'c3-hindi-ch13-double',
  section: 'language',
  title: b('Double letters: द्वित्व व्यंजन', 'द्वित्व व्यंजन'),
  steps: [
    step(
      'what',
      b('In तिमक्का, क comes twice: क् + क = क्क. A letter joined to itself is a द्वित्व व्यंजन.', 'तिमक्का में क दो बार आया है: क् + क = क्क। ऐसे व्यंजन को द्वित्व व्यंजन कहते हैं।'),
      d => {
        markedWord(d, [160, 60], 'तिमक्का', 'क्क', { w: 60, size: 26 });
        const parts: Array<[string, boolean]> = [['क्', false], ['+', false], ['क', false], ['=', false], ['क्क', true]];
        parts.forEach(([t, mark], i) => {
          const x = xs(5, 56)[i] ?? 160;
          if (t === '+' || t === '=') {
            lab(d, [x, 170], t, { size: 26, at: 1 + i * 0.4 });
          } else {
            card(d, [x, 160], 50, 50, hi(t), { size: 26, mark, at: 1 + i * 0.4 });
          }
        });
      },
      ['consonant', 'letter'],
    ),
    step(
      'more',
      b(`More words with a double letter: ${DOUBLES.slice(1, 7).map(w => w[0]).join(', ')}.`, `द्वित्व व्यंजन वाले और शब्द: ${DOUBLES.slice(1, 7).map(w => w[0]).join(', ')}।`),
      d => {
        DOUBLES.slice(1, 7).forEach(([w, pair], i) => {
          const at: Pt = [i % 2 === 0 ? 90 : 230, 46 + Math.floor(i / 2) * 70];
          markedWord(d, at, w, pair, { w: 42, size: 20, at: i * 0.5 });
          lab(d, [at[0], at[1] + 36], pair, { size: 14, role: 'accent', at: i * 0.5 + 0.3 });
        });
      },
      ['word'],
      {
        question: b('Which word has a double letter?', 'किस शब्द में द्वित्व व्यंजन है?'),
        options: [hi('बिल्ली'), hi('बिजली'), hi('बादल')],
        answer: 0,
        why: b('In बिल्ली, ल comes twice: ल्ल.', 'बिल्ली में ल दो बार आया है: ल्ल।'),
      },
    ),
  ],
};

const joints: Lesson = {
  id: 'c3-hindi-ch13-joint',
  section: 'language',
  title: b('Joint letters: क्ष ज्ञ त्र श्र', 'संयुक्त अक्षर: क्ष ज्ञ त्र श्र'),
  steps: [
    step(
      'make',
      b('Two letters can join to make a new joint letter (संयुक्त अक्षर): क् + ष = क्ष, ज् + ञ = ज्ञ, त् + र = त्र, श् + र = श्र.', 'दो वर्ण मिलकर नया संयुक्त अक्षर बनाते हैं: क् + ष = क्ष, ज् + ञ = ज्ञ, त् + र = त्र, श् + र = श्र।'),
      d => {
        JOINTS.forEach(([a, c, j], r) => {
          const y = 36 + r * 54;
          card(d, [70, y], 44, 40, hi(a), { size: 22, at: r * 0.7 });
          lab(d, [104, y + 8], '+', { size: 22, at: r * 0.7 });
          card(d, [138, y], 44, 40, hi(c), { size: 22, at: r * 0.7 + 0.2 });
          lab(d, [172, y + 8], '=', { size: 22, at: r * 0.7 + 0.3 });
          card(d, [212, y], 52, 40, hi(j), { size: 24, mark: true, at: r * 0.7 + 0.4 });
        });
      },
      ['letter'],
    ),
    step(
      'words',
      b(`Words with them: ${JOINTS.map(j => j[3].join(', ')).join('; ')}.`, `इनसे बने शब्द: ${JOINTS.map(j => j[3].join(', ')).join('; ')}।`),
      d => {
        JOINTS.forEach(([, , j, ex], r) => {
          const y = 36 + r * 54;
          card(d, [50, y], 50, 40, hi(j), { size: 24, mark: true, at: r * 0.6 });
          ex.forEach((w, c) => markedWord(d, [150 + c * 110, y], w, j, { w: 32, size: 18, at: r * 0.6 + 0.2 + c * 0.2 }));
        });
      },
      ['word'],
    ),
    step(
      'pictures',
      b(`Look and say: ${PICTURE_WORDS.slice(0, 3).map(p => `${p[1]} = ${p[0]}`).join(', ')}.`, `चित्र देखो: ${PICTURE_WORDS.slice(0, 3).map(p => p[0]).join(', ')}।`),
      d => {
        const x = xs(3, 100);
        bigTree(d, x[0] ?? 60, 34, 0, 130);
        glyph(d, eyes, { at: [x[1] ?? 160, 100], size: 40, start: 0.4 });
        d.poly([[(x[2] ?? 260) - 36, 128], [(x[2] ?? 260) + 36, 128], [x[2] ?? 260, 66]], { role: 'primary', stroke: 3, at: 0.8 });
        PICTURE_WORDS.slice(0, 3).forEach(([w, , j], i) => markedWord(d, [x[i] ?? 160, 180], w, j, { w: 30, size: 18, at: 1.2 + i * 0.4 }));
      },
      ['tree', 'eye', 'triangle'],
    ),
    step(
      'more-pictures',
      b(`More: ${PICTURE_WORDS.slice(3).map(p => `${p[1]} = ${p[0]}`).join(', ')}.`, `और: ${PICTURE_WORDS.slice(3).map(p => p[0]).join(', ')}।`),
      d => {
        d.rect([20, 30], [140, 90], { role: 'ink', stroke: 3 });
        lab(d, [80, 66], 'क ख ग', { size: 18 });
        person(d, { at: [80, 150], pose: 'sit', look: 'boy', height: 70, holding: 'book', start: 0.4 });
        glyph(d, mineHill, { at: [286, 150], size: 32, standing: true, start: 0.8 });
        person(d, { at: [214, 150], pose: 'dig', look: 'adult', height: 76, start: 1 });
        ground(d, 150);
        PICTURE_WORDS.slice(3).forEach(([w, , j], i) => markedWord(d, [i === 0 ? 80 : 240, 190], w, j, { w: 34, size: 18, at: 1.4 + i * 0.4 }));
      },
      ['class', 'labourer'],
      {
        question: b('Which joint letter is in श्रमिक?', 'श्रमिक में कौन-सा संयुक्त अक्षर है?'),
        options: [hi('श्र'), hi('त्र'), hi('क्ष')],
        answer: 0,
        why: b('श्रमिक begins with श् + र = श्र.', 'श्रमिक में श् + र = श्र है।'),
      },
    ),
  ],
};

const languages: Lesson = {
  id: 'c3-hindi-ch13-languages',
  section: 'language',
  title: b('A tree in many languages', 'कई भाषाओं में पेड़'),
  steps: [
    step(
      'hindi',
      b('In Hindi, a tree is पेड़. It is also called वृक्ष and तरु.', 'हिंदी में पेड़ को वृक्ष और तरु भी कहते हैं।'),
      d => {
        bigTree(d, 160, 60, 0, 206);
        card(d, [60, 60], 80, 34, hi('पेड़'), { size: 20, mark: true, at: 0.6 });
        card(d, [160, 30], 80, 34, hi('वृक्ष'), { size: 20, at: 1 });
        card(d, [260, 60], 80, 34, hi('तरु'), { size: 20, at: 1.4 });
      },
      ['tree'],
    ),
    step(
      'others',
      b(`Other languages: ${TREE_WORDS.map(([l, w]) => `${l}: ${w}`).join(', ')}.`, `दूसरी भाषाओं में: ${TREE_WORDS.map(([l, w]) => `${l} में ${w}`).join(', ')}।`),
      d => {
        TREE_WORDS.forEach(([l, w], i) => {
          const y = 30 + i * 44;
          card(d, [100, y], 120, 34, hi(l), { size: 16, at: i * 0.5 });
          arrow(d, [164, y], [190, y], { role: 'ink', stroke: 2, at: i * 0.5 + 0.2 });
          card(d, [240, y], 90, 34, hi(w), { size: 18, mark: true, at: i * 0.5 + 0.3 });
        });
      },
      ['language', 'english', 'kannada', 'marathi'],
      {
        question: b('What is a tree called in कन्नड़?', 'कन्नड़ में पेड़ को क्या कहते हैं?'),
        options: [hi('मर'), hi('गाछ'), hi('झाड')],
        answer: 0,
        why: b('सालूमरदा has मर in it: a row of trees.', 'सालूमरदा में भी मर है: पेड़ों की पंक्ति।'),
      },
    ),
  ],
};

/** A sheet of letter paper with writing lines. */
function sheet(d: Draw): void {
  d.rect([60, 16], [260, 226], { role: 'ink', stroke: 2.5 });
  [120, 140, 160, 180].forEach((y, i) => d.line([80, y], [240, y], { role: 'grid', stroke: 1.5, dash: true, at: 0.2 + i * 0.1 }));
}

const letter: Lesson = {
  id: 'c3-hindi-ch13-letter',
  section: 'do',
  title: b('A letter to अम्मा', 'अम्मा को पत्र'),
  steps: [
    step(
      'start',
      b('A letter to an elder begins with पूज्य (respected) and a greeting: सादर प्रणाम!', 'बड़ों को पत्र पूज्य से शुरू होता है, फिर अभिवादन: सादर प्रणाम!'),
      d => {
        sheet(d);
        lab(d, [120, 60], hi('पूज्य अम्मा,'), { size: 18, at: 0.8 });
        lab(d, [170, 92], hi('सादर प्रणाम!'), { size: 18, role: 'accent', at: 1.4 });
      },
      ['letter', 'respect'],
    ),
    step(
      'heart',
      b('Then write what is in your heart: what you liked in her work, and what you will do, like planting a tree.', 'फिर मन की बात लिखो: उनके काम में क्या अच्छा लगा, और तुम क्या करोगे, जैसे पेड़ लगाना।'),
      d => {
        sheet(d);
        lab(d, [120, 60], hi('पूज्य अम्मा,'), { size: 16 });
        lab(d, [160, 116], hi('मैं भी पेड़ लगाऊँगी।'), { size: 16, role: 'accent', at: 0.8 });
        thing(d, 'plant', { at: [220, 210], size: 18, start: 1.4 });
      },
      ['promise', 'tree'],
    ),
    step(
      'end',
      b('Put the place and date at the top. End with your loving words and your name.', 'ऊपर स्थान और तारीख लिखो। अंत में आपकी प्यारी/आपका प्यारा और अपना नाम लिखो।'),
      d => {
        sheet(d);
        lab(d, [210, 36], b('place, date', 'स्थान, तारीख'), { size: 13, role: 'accent', at: 0.4 });
        lab(d, [120, 60], hi('पूज्य अम्मा,'), { size: 16 });
        lab(d, [176, 200], b('your loving …, name', 'आपकी प्यारी …, नाम'), { size: 13, role: 'accent', at: 1 });
      },
      ['letter', 'name'],
      {
        question: b('How does a letter to an elder begin?', 'बड़ों को पत्र कैसे शुरू करते हैं?'),
        options: [hi('पूज्य अम्मा,'), hi('अरे अम्मा!'), hi('अम्मा, सुनो')],
        answer: 0,
        why: b('पूज्य shows respect to an elder.', 'पूज्य शब्द बड़ों के लिए आदर दिखाता है।'),
      },
    ),
  ],
};

export const CHAPTER_13: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 13,
  topicId: 'class3.hindi.13',
  title: chapterTitle(3, 'hindi', 13),
  sections: [
    { id: 'life', title: b('The life of तिमक्का', 'तिमक्का का जीवन'), ref: '13' },
    { id: 'talk', title: b('Trees and us', 'पेड़ और हम'), ref: '13' },
    { id: 'language', title: b('Word play', 'भाषा की बात'), ref: '13' },
    { id: 'do', title: b('Something new', 'कुछ नया करें'), ref: '13' },
  ],
  lessons: [who, mine, row, highway, honour, hard, words, uses, care, doubles, joints, languages, letter],
};
