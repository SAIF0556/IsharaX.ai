/**
 * Class 6 Arts, chapter 8: Taal or Taalam and Raag or Raagam (ताल या तालम और राग या रागम). Book: Class_6_Books/Arts/fhkr108.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch8-`. Test: __tests__/lineart/arts/chapter8.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { NOTE, cap, chips, gl, matraRow, same, swarStairs } from '@/lineart/gen/arts/ch6to10-music';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';

/** The taals of the book: matras, vibhags, bols and the matra of each taali (X, 2, 3) and khali (0). */
export const TAALS = {
  kaharva: { matras: 8, vibhags: 2, taali: [1], khali: [5], bols: ['धा', 'गे', 'न', 'ति', 'न', 'क', 'धि', 'न'] },
  dadra: { matras: 6, vibhags: 2, taali: [1], khali: [4], bols: ['धा', 'धी', 'ना', 'धा', 'ती', 'ना'] },
  teen: {
    matras: 16,
    vibhags: 4,
    taali: [1, 5, 13],
    khali: [9],
    bols: ['धा', 'धिं', 'धिं', 'धा', 'धा', 'धिं', 'धिं', 'धा', 'धा', 'तिं', 'तिं', 'ता', 'ता', 'धिं', 'धिं', 'धा'],
  },
} as const;

/** Carnatic talam: matras in each anga, and in a laghu for each jaati. */
export const ANGAS = { anudrutam: 1, drutam: 2 } as const;
export const JAATI_LAGHU: Array<[string, string, number]> = [
  ['Tisra', 'त्रिस्त्र', 3],
  ['Chaturasra', 'चतुरस्त्र', 4],
  ['Khanda', 'खण्ड', 5],
  ['Mishra', 'मिश्र', 7],
  ['Sankeerna', 'संकीर्ण', 9],
];
/** Rupaka (chaturasra): drutam + laghu. Adi talam: laghu + drutam + drutam. */
export const RUPAKA = ANGAS.drutam + 4;
export const ADI = 4 + ANGAS.drutam + ANGAS.drutam;
/** Raga jaati by the number of swars. */
export const RAAG_JAATI: Array<[string, string, number]> = [
  ['Audav', 'औड़व', 5],
  ['Shadav', 'षाड़व', 6],
  ['Sampoorna', 'संपूर्ण', 7],
];

const chk = (q: [string, string], opts: Array<[string, string]>, answer: number, why: [string, string]): Check => ({
  question: cap(...q),
  options: opts.map(o => cap(...o)),
  answer,
  why: cap(...why),
});

const markMap = (t: { taali: readonly number[]; khali: readonly number[] }): Record<number, string> => {
  const m: Record<number, string> = {};
  t.taali.forEach((b, i) => { m[b] = i === 0 ? 'X' : String(i + 1); });
  t.khali.forEach(b => { m[b] = '0'; });
  return m;
};
const cutsOf = (t: { taali: readonly number[]; khali: readonly number[] }): number[] => [...t.taali, ...t.khali].filter(b => b > 1).sort((a, b) => a - b);

/** A staircase going down, one block per name. */
function stairsDown(d: Draw, names: string[], start: number): void {
  const x0 = 36;
  const w = 248 / names.length;
  names.forEach((nm, i) => {
    const at = start + i * 0.25;
    const top = 192 - 18 * (names.length - i);
    d.rect([x0 + i * w, top], [x0 + (i + 1) * w, 192], { role: 'ink', stroke: 2, at, dur: 0.3 });
    d.text([x0 + (i + 0.5) * w, 186], nm, { size: 14, role: 'ink', at, dur: 0.2 });
  });
}

const taalWords: Lesson = {
  id: 'arts-ch8-taal-words',
  section: 'taal',
  title: cap('What is taal?', 'ताल क्या है?'),
  steps: [
    step('matra', cap('Taal is a cycle of beats. Each beat is a matra. We count the matras 1, 2, 3, 4 and come back to 1.', 'ताल मात्राओं का एक चक्र है। हर धड़कन एक मात्रा है। 1, 2, 3, 4 गिनकर फिर 1 पर आते हैं।'), d => {
      matraRow(d, { n: 4, y: 80, x0: 56, x1: 264, every: 0.5 });
      d.text([160, 40], cap('4 matras', '4 मात्रा'), { size: 18, role: 'accent', at: 2.2 });
      d.path([[240, 150], [160, 175], [80, 150]], { role: 'primary', stroke: 2.5, at: 2.6, dur: 0.8 });
    }, ['beat', 'cycle', 'rhythm']),
    step('vibhag', cap('A vibhag is a part of the cycle. Bars show where each vibhag starts.', 'विभाग चक्र का एक भाग है। रेखाएँ बताती हैं कि हर विभाग कहाँ शुरू होता है।'), d => {
      matraRow(d, { n: 8, y: 80, cuts: [5], every: 0.2 });
      d.text([90, 150], cap('Vibhag 1', 'विभाग 1'), { size: 14, at: 2.2 });
      d.text([230, 150], cap('Vibhag 2', 'विभाग 2'), { size: 14, at: 2.6 });
    }, ['department', 'beat']),
    step('taali', cap('Taali is a clap. Khali is a wave of the hand, shown by 0. The first matra is called sam, shown by X.', 'ताली हाथ की थाप है। खाली हाथ हिलाना है, इसे 0 से दिखाते हैं। पहली मात्रा सम है, इसे X से दिखाते हैं।'), d => {
      matraRow(d, { n: 8, y: 90, marks: { 1: 'X', 5: '0' }, cuts: [5], every: 0.15 });
      d.text([60, 160], cap('X = sam, clap', 'X = सम, ताली'), { size: 14, role: 'accent', at: 2 });
      d.text([240, 160], cap('0 = khali', '0 = खाली'), { size: 14, role: 'accent', at: 2.6 });
    }, ['beat', 'rhythm'], chk(['The first matra of a taal is called...', 'ताल की पहली मात्रा क्या कहलाती है?'], [['Sam', 'सम'], ['Khali', 'खाली'], ['Bol', 'बोल']], 0, ['The first matra is sam.', 'पहली मात्रा सम कहलाती है।'])),
  ],
};

const kaharvaDadra: Lesson = {
  id: 'arts-ch8-kaharva-dadra',
  section: 'taal',
  title: cap('Kaharva and Dadra', 'कहरवा और दादरा'),
  steps: [
    step('kaharva', cap('Kaharva has 8 matras and 2 vibhags. Taali on matra 1, khali on matra 5. The bols are on the boxes.', 'कहरवा में 8 मात्राएँ और 2 विभाग हैं। ताली पहली मात्रा पर, खाली पाँचवीं पर। बोल डिब्बों के नीचे हैं।'), d => {
      const t = TAALS.kaharva;
      matraRow(d, { n: t.matras, y: 70, marks: markMap(t), cuts: cutsOf(t), bols: [...t.bols], every: 0.2 });
      d.text([160, 40], cap('Kaharva: 8', 'कहरवा: 8'), { size: 18, role: 'accent', at: 2 });
    }, ['rhythm', 'beat']),
    step('dadra', cap('Dadra has 6 matras and 2 vibhags. Taali on matra 1, khali on matra 4.', 'दादरा में 6 मात्राएँ और 2 विभाग हैं। ताली पहली मात्रा पर, खाली चौथी पर।'), d => {
      const t = TAALS.dadra;
      matraRow(d, { n: t.matras, y: 70, marks: markMap(t), cuts: cutsOf(t), bols: [...t.bols], every: 0.25 });
      d.text([160, 40], cap('Dadra: 6', 'दादरा: 6'), { size: 18, role: 'accent', at: 2 });
    }, ['rhythm', 'beat'], chk(['How many matras are in Dadra?', 'दादरा में कितनी मात्राएँ हैं?'], [['6', '6'], ['8', '8'], ['16', '16']], 0, ['Dadra has 6 matras. Kaharva has 8.', 'दादरा में 6, कहरवा में 8 मात्राएँ हैं।'])),
  ],
};

const teentaal: Lesson = {
  id: 'arts-ch8-teentaal',
  section: 'taal',
  title: cap('Teentaal', 'त्रिताल (तीनताल)'),
  steps: [
    step('teen', cap('Teentaal has 16 matras and 4 vibhags. Taali on 1, 5 and 13, marked X, 2 and 3. Khali on 9, marked 0.', 'तीनताल में 16 मात्राएँ और 4 विभाग हैं। ताली 1, 5, 13 पर (X, 2, 3)। खाली 9 पर (0)।'), d => {
      const t = TAALS.teen;
      matraRow(d, { n: t.matras, perRow: 8, y: 46, h: 30, marks: markMap(t), cuts: cutsOf(t), bols: [...t.bols], every: 0.1 });
      d.text([160, 218], cap('Teentaal: 16 matras, 4 vibhags', 'तीनताल: 16 मात्रा, 4 विभाग'), { size: 13, role: 'accent', at: 2.2 });
    }, ['rhythm', 'beat', 'cycle'], chk(['How many vibhags are in Teentaal?', 'तीनताल में कितने विभाग हैं?'], [['4', '4'], ['2', '2'], ['16', '16']], 0, ['16 matras in 4 vibhags of 4.', '16 मात्राएँ, 4 विभाग, हर एक में 4।'])),
    step('khali', cap('Teentaal is 4 + 4 + 4 + 4. The clap pattern is X, 2, 0, 3. The khali comes at the third vibhag.', 'तीनताल 4 + 4 + 4 + 4 है। ताली क्रम X, 2, 0, 3 है। खाली तीसरे विभाग में आता है।'), d => {
      chips(d, [same('X'), same('2'), same('0'), same('3')], { y: 70, x0: 40, x1: 280, h: 40, every: 0.5, size: 22, shade: [2] });
      ['1-4', '5-8', '9-12', '13-16'].forEach((t, i) => d.text([40 + 30 + i * 60 + (i > 0 ? i * 0 : 0), 135], same(t), { size: 13, at: 0.5 + i * 0.5 }));
      d.text([160, 185], cap('0 = khali (wave)', '0 = खाली (हाथ हिलाओ)'), { size: 15, role: 'accent', at: 2.6 });
    }, ['rhythm']),
  ],
};

const talamParts: Lesson = {
  id: 'arts-ch8-talam-angas',
  section: 'talam',
  title: cap('Talam and its angas', 'तालम और उसके अंग'),
  steps: [
    step('talam', cap('In Carnatic music taal is called talam. A talam has a fixed number of matras. It repeats as one talam cycle (avartanam).', 'कर्नाटक संगीत में ताल को तालम कहते हैं। तालम में मात्राएँ निश्चित होती हैं। वह चक्र (आवरतनम) में दोहराया जाता है।'), d => {
      d.circle([160, 110], 55, { role: 'ink', stroke: 2.5, at: 0.2, dur: 1 });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
        d.circle([160 + Math.cos(a) * 55, 110 + Math.sin(a) * 55], 5, { role: 'accent', fill: 'accent', at: 0.5 + i * 0.2, dur: 0.2 });
      }
      d.text([160, 115], cap('Cycle', 'चक्र'), { size: 16, at: 2.2 });
    }, ['rhythm', 'cycle', 'karnataka']),
    step('angas', cap('The parts of a talam are angas. Anudrutam U: 1 matra, only a clap. Drutam O: 2 matras. Laghu I: counted by fingers.', 'तालम के भाग अंगम कहलाते हैं। अनुद्रुतम U: 1 मात्रा, केवल ताली। द्रुतम O: 2 मात्राएँ। लघु I: अँगुलियों की गिनती।'), d => {
      d.text([60, 55], same('U'), { size: 30, role: 'accent', at: 0.2 });
      matraRow(d, { n: 1, y: 70, x0: 40, x1: 80, every: 0.2, start: 0.4 });
      d.text([60, 140], cap('Anudrutam', 'अनुद्रुतम'), { size: 12, at: 0.8 });
      d.text([160, 55], same('O'), { size: 30, role: 'accent', at: 1.2 });
      matraRow(d, { n: 2, y: 70, x0: 120, x1: 200, every: 0.2, start: 1.4 });
      d.text([160, 140], cap('Drutam', 'द्रुतम'), { size: 12, at: 1.8 });
      d.text([255, 55], same('I'), { size: 30, role: 'accent', at: 2.2 });
      matraRow(d, { n: 3, y: 70, x0: 225, x1: 285, every: 0.2, start: 2.4 });
      d.text([255, 140], cap('Laghu 3-9', 'लघु 3-9'), { size: 12, at: 2.8 });
    }, ['rhythm', 'beat'], chk(['How many matras does a drutam have?', 'द्रुतम में कितनी मात्राएँ होती हैं?'], [['2', '2'], ['1', '1'], ['4', '4']], 0, ['Drutam has 2 matras. Anudrutam has 1.', 'द्रुतम में 2 मात्राएँ, अनुद्रुतम में 1।'])),
    step('jaati', cap('A laghu can have 3, 4, 5, 7 or 9 matras. These are the jaatis: tisra, chaturasra, khanda, mishra and sankeerna.', 'लघु में 3, 4, 5, 7 या 9 मात्राएँ हो सकती हैं। ये जाति हैं: त्रिस्त्र, चतुरस्त्र, खण्ड, मिश्र, संकीर्ण।'), d => {
      JAATI_LAGHU.forEach(([en, hi, n], i) => {
        const y = 38 + i * 32;
        d.text([28, y + 14], cap(en, hi), { size: 14, anchor: 'start', at: i * 0.5 });
        d.text([270, y + 14], same(String(n)), { size: 18, role: 'accent', at: i * 0.5 + 0.2 });
        d.line([135, y + 8], [255, y + 8], { role: 'grid', stroke: 1.5, at: i * 0.5, dur: 0.3 });
      });
    }, ['species', 'rhythm'], chk(['A laghu of 4 matras is which jaati?', '4 मात्रा के लघु की जाति क्या है?'], [['Chaturasra', 'चतुरस्त्र'], ['Mishra', 'मिश्र'], ['Khanda', 'खण्ड']], 0, ['4 matras: chaturasra. 7: mishra. 5: khanda.', '4 मात्रा: चतुरस्त्र। 7: मिश्र। 5: खण्ड।'])),
  ],
};

const talamExamples: Lesson = {
  id: 'arts-ch8-talam-examples',
  section: 'talam',
  title: cap('Rupaka and Adi talam', 'रूपक और आदि ताल'),
  steps: [
    step('rupaka', cap('Rupaka talam has a drutam (2) and then a laghu (4). That is 6 matras in one cycle. It is written O I.', 'रूपक तालम में एक द्रुतम (2) और फिर एक लघु (4) होता है। एक चक्र में 6 मात्राएँ। इसे O I लिखते हैं।'), d => {
      matraRow(d, { n: RUPAKA, y: 75, cuts: [3], every: 0.25 });
      d.text([76, 60], same('O'), { size: 24, role: 'accent', at: 0.2 });
      d.text([210, 60], same('I'), { size: 24, role: 'accent', at: 0.8 });
      d.text([160, 160], cap('2 + 4 = 6', '2 + 4 = 6'), { size: 20, role: 'accent', at: 2 });
    }, ['rhythm', 'cycle'], chk(['Rupaka talam has how many matras?', 'रूपक तालम में कितनी मात्राएँ हैं?'], [['6', '6'], ['8', '8'], ['4', '4']], 0, ['Drutam 2 plus laghu 4 is 6.', 'द्रुतम 2 और लघु 4 मिलकर 6 हैं।'])),
    step('adi', cap('Adi talam has a laghu (4), then two drutams (2 and 2). That is 8 matras. It is written I O O.', 'आदि ताल में एक लघु (4), फिर दो द्रुतम (2 और 2) हैं। कुल 8 मात्राएँ। इसे I O O लिखते हैं।'), d => {
      matraRow(d, { n: ADI, y: 75, cuts: [5, 7], every: 0.2 });
      d.text([95, 60], same('I'), { size: 24, role: 'accent', at: 0.2 });
      d.text([208, 60], same('O'), { size: 24, role: 'accent', at: 1.2 });
      d.text([262, 60], same('O'), { size: 24, role: 'accent', at: 1.6 });
      d.text([160, 160], cap('4 + 2 + 2 = 8', '4 + 2 + 2 = 8'), { size: 20, role: 'accent', at: 2.2 });
    }, ['rhythm', 'cycle']),
  ],
};

const twoStyles: Lesson = {
  id: 'arts-ch8-two-styles',
  section: 'styles',
  title: cap('Two styles of classical music', 'शास्त्रीय संगीत की दो शैलियाँ'),
  steps: [
    step('map', cap('India has two classical styles. Hindustani is the north Indian style. Carnatic is the south Indian style.', 'भारत में शास्त्रीय संगीत की दो शैलियाँ हैं। हिंदुस्तानी उत्तर भारतीय और कर्नाटक दक्षिण भारतीय है।'), d => {
      d.poly([[110, 30], [210, 30], [235, 90], [160, 205], [85, 90]], { role: 'ink', stroke: 2.5, at: 0.2, dur: 1 });
      d.text([160, 85], cap('Hindustani', 'हिंदुस्तानी'), { size: 14, role: 'accent', at: 1.4 });
      d.text([160, 150], cap('Carnatic', 'कर्नाटक'), { size: 14, role: 'accent', at: 2 });
      d.text([62, 85], cap('North', 'उत्तर'), { size: 13, at: 1.4 });
      d.text([60, 150], cap('South', 'दक्षिण'), { size: 13, at: 2 });
    }, ['karnataka', 'music']),
    step('tools', cap('Carnatic uses veena, violin, flute and mridangam. Hindustani uses tanpura, sitar, sarod, tabla and pakhawaj.', 'कर्नाटक में वीणा, वायलिन, बाँसुरी, मृदंगम चलते हैं। हिंदुस्तानी में तानपूरा, सितार, सरोद, तबला, पखावज चलते हैं।'), d => {
      d.text([80, 40], cap('Carnatic', 'कर्नाटक'), { size: 16, role: 'accent', at: 0.2 });
      ['Veena', 'Violin', 'Flute', 'Mridangam'].forEach((e, i) => d.text([80, 70 + i * 28], cap(e, ['वीणा', 'वायलिन', 'बाँसुरी', 'मृदंगम'][i] ?? e), { size: 14, at: 0.5 + i * 0.4 }));
      d.line([160, 35], [160, 190], { role: 'grid', stroke: 1.5, at: 0.2 });
      d.text([240, 40], cap('Hindustani', 'हिंदुस्तानी'), { size: 16, role: 'accent', at: 2.2 });
      ['Tanpura', 'Sitar', 'Sarod', 'Tabla'].forEach((e, i) => d.text([240, 70 + i * 28], cap(e, ['तानपूरा', 'सितार', 'सरोद', 'तबला'][i] ?? e), { size: 14, at: 2.5 + i * 0.4 }));
    }, ['flute', 'sitar', 'tabla', 'violin'], chk(['Which one is a Hindustani instrument?', 'कौन-सा हिंदुस्तानी वाद्य है?'], [['Sitar', 'सितार'], ['Mridangam', 'मृदंगम'], ['Morsing', 'मोरसिंग']], 0, ['Sitar is Hindustani. Mridangam is Carnatic.', 'सितार हिंदुस्तानी है। मृदंगम कर्नाटक।'])),
  ],
};

const raagIntro: Lesson = {
  id: 'arts-ch8-raag-intro',
  section: 'raag',
  title: cap('What is a raag?', 'राग क्या है?'),
  steps: [
    step('saptak', cap('A raag is built on a saptak. Picture the swars as a staircase. Each raag climbs and falls in its own order.', 'राग एक सप्तक पर बनता है। स्वरों को सीढ़ियाँ समझो। हर राग का चढ़ने-उतरने का अपना क्रम है।'), d => {
      swarStairs(d, ['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि'], { every: 0.3 });
      d.text([160, 45], cap('Saptak: 7 swars', 'सप्तक: 7 स्वर'), { size: 16, role: 'accent', at: 2.4 });
    }, ['scale', 'music', 'स्वर']),
    step('aroh', cap('Going up is aroh. Coming down is avaroh. Raag Bhoop aroh: Sa Re Ga Pa Dha Sa. Then it comes down.', 'ऊपर जाना आरोह है। नीचे आना अवरोह है। राग भूप का आरोह: सा रे ग प ध सां। फिर वह नीचे उतरता है।'), d => {
      swarStairs(d, ['सा', 'रे', 'ग', 'प', 'ध', 'सां'], { rise: 22, every: 0.35 });
      d.text([160, 50], cap('Aroh: going up', 'आरोह: ऊपर'), { size: 16, role: 'accent', at: 2.4 });
    }, ['elevation', 'scale']),
    step('avaroh', cap('Avaroh of Raag Bhoop: Sa Dha Pa Ga Re Sa. The same five swars, now coming down.', 'राग भूप का अवरोह: सां ध प ग रे सा। वही पाँच स्वर, अब नीचे आते हुए।'), d => {
      stairsDown(d, ['सां', 'ध', 'प', 'ग', 'रे', 'सा'], 0.2);
      d.text([160, 50], cap('Avaroh: coming down', 'अवरोह: नीचे'), { size: 16, role: 'accent', at: 2.2 });
    }, ['descent', 'scale'], chk(['Coming down the swars is called...', 'स्वरों का नीचे आना क्या कहलाता है?'], [['Avaroh', 'अवरोह'], ['Aroh', 'आरोह'], ['Taali', 'ताली']], 0, ['Aroh goes up. Avaroh comes down.', 'आरोह ऊपर जाता है, अवरोह नीचे आता है।'])),
    step('rasa', cap('Raag means "that which pleases the mind". Each raag brings a feeling in the heart. This feeling is called rasa.', 'राग का अर्थ है "जो मन का रंजन करे"। हर राग मन में एक भाव जगाता है। इस भाव को रस कहते हैं।'), d => {
      gl(d, NOTE, [90, 90], 28);
      d.path([[125, 90], [160, 90]], { role: 'primary', stroke: 3, at: 0.8, dur: 0.5 });
      d.text([220, 75], cap('Rasa', 'रस'), { size: 20, role: 'accent', at: 1.4 });
      d.text([220, 105], cap('feeling', 'भाव'), { size: 15, at: 1.8 });
      d.text([160, 175], cap('Raag: pleases the mind', 'राग: मन को रंजन'), { size: 14, at: 2.2 });
    }, ['mood', 'music', 'feeling']),
  ],
};

const raagJaati: Lesson = {
  id: 'arts-ch8-raag-jaati',
  section: 'raag',
  title: cap('Jaatis of a raag', 'राग की जातियाँ'),
  steps: [
    step('three', cap('A raag with 5 swars is audav. With 6 swars it is shadav. With 7 swars it is sampoorna.', 'पाँच स्वर वाला राग औड़व है। छह स्वर वाला षाड़व है। सात स्वर वाला संपूर्ण है।'), d => {
      RAAG_JAATI.forEach(([en, hi, n], i) => {
        const y = 50 + i * 55;
        d.text([28, y + 16], cap(en, hi), { size: 15, anchor: 'start', at: i * 0.8 });
        for (let k = 0; k < n; k++) d.circle([150 + k * 18, y + 10], 6, { role: 'primary', fill: 'tint', at: i * 0.8 + 0.2 + k * 0.1, dur: 0.2 });
        d.text([290, y + 16], same(String(n)), { size: 18, role: 'accent', at: i * 0.8 + 0.4 });
      });
    }, ['species', '7 seven'], chk(['A raag with 7 swars is...', '7 स्वर वाला राग क्या कहलाता है?'], [['Sampoorna', 'संपूर्ण'], ['Audav', 'औड़व'], ['Shadav', 'षाड़व']], 0, ['7 swars: sampoorna. 6: shadav. 5: audav.', '7 स्वर: संपूर्ण। 6: षाड़व। 5: औड़व।'])),
    step('examples', cap('Raag Bhoop has Sa Re Ga Pa Dha: it is audav. Raag Hansadhwani has Sa Re Ga Pa Ni: it is also audav.', 'राग भूप में सा रे ग प ध हैं: औड़व। राग हंसध्वनि में सा रे ग प नि हैं: यह भी औड़व।'), d => {
      d.text([85, 45], cap('Bhoop', 'भूप'), { size: 16, role: 'accent', at: 0.2 });
      chips(d, ['सा', 'रे', 'ग', 'प', 'ध'].map(same), { y: 60, x0: 20, x1: 150, h: 30, every: 0.2, gap: 2, size: 14 });
      d.text([235, 45], cap('Hansadhwani', 'हंसध्वनि'), { size: 16, role: 'accent', at: 1.6 });
      chips(d, ['सा', 'रे', 'ग', 'प', 'नि'].map(same), { y: 60, x0: 170, x1: 300, h: 30, every: 0.2, gap: 2, size: 14, start: 1.8 });
      d.text([160, 150], cap('5 swars = audav', '5 स्वर = औड़व'), { size: 18, role: 'accent', at: 3 });
    }, ['music', 'scale']),
  ],
};

const raagYaman: Lesson = {
  id: 'arts-ch8-raag-yaman',
  section: 'raag',
  title: cap('Raag Yaman', 'राग यमन'),
  steps: [
    step('tivra', cap('In Raag Yaman the Ma is higher than the usual Ma (tivra Ma). This small change gives the song a new feeling.', 'राग यमन में म, सामान्य म से ऊँचा है (तीव्र म)। यह छोटा परिवर्तन गीत का भाव बदल देता है।'), d => {
      swarStairs(d, ['नि', 'रे', 'ग', 'म', 'ध', 'नि', 'सां'], { rise: 18, shade: [3], every: 0.25 });
      d.text([160, 50], cap('Yaman: tivra Ma', 'यमन: तीव्र म'), { size: 16, role: 'accent', at: 2.2 });
    }, ['mood', 'music']),
    step('shringar', cap('The main feeling of Raag Yaman is shringar (love). Many film songs are based on it. Find them and sing.', 'राग यमन का मुख्य भाव शृंगार (प्रेम) है। कई फिल्मी गीत इस पर बने हैं। उन्हें ढूँढ़ो और गाओ।'), d => {
      d.path([[160, 150], [120, 110], [120, 80], [160, 70], [200, 80], [200, 110], [160, 150]], { role: 'accent', stroke: 3, at: 0.3, dur: 1 });
      d.text([160, 105], cap('Love', 'प्रेम'), { size: 16, at: 1.4 });
      gl(d, NOTE, [70, 100], 18, { start: 1.6 });
      gl(d, NOTE, [250, 100], 18, { start: 2 });
    }, ['love', 'music', 'sing'], chk(['The main feeling of Raag Yaman is...', 'राग यमन का मुख्य भाव क्या है?'], [['Love (shringar)', 'प्रेम (शृंगार)'], ['Anger', 'क्रोध'], ['Sadness', 'उदासी']], 0, ['The book says Yaman shows shringar or love.', 'पुस्तक के अनुसार यमन का भाव शृंगार या प्रेम है।'])),
  ],
};

const notation: Lesson = {
  id: 'arts-ch8-notation',
  section: 'notation',
  title: cap('Writing swars (swar lipi)', 'स्वर लिपि'),
  steps: [
    step('dots', cap('A dot below a swar is the lower saptak (mandra). No dot is the middle saptak. A dot above is the higher saptak (taar).', 'स्वर के नीचे बिंदु मंद्र सप्तक है। बिंदु न हो तो मध्य सप्तक। ऊपर बिंदु तार सप्तक है।'), d => {
      ([['Mandra', 'मंद्र', 'below'], ['Madhya', 'मध्य', 'none'], ['Taar', 'तार', 'above']] as const).forEach(([en, hi, pos], i) => {
        const x = 55 + i * 105;
        d.text([x, 105], same('सा'), { size: 34, at: i * 0.8 });
        if (pos === 'above') d.circle([x, 62], 3.5, { role: 'accent', fill: 'accent', at: i * 0.8 + 0.4, dur: 0.2 });
        if (pos === 'below') d.circle([x, 125], 3.5, { role: 'accent', fill: 'accent', at: i * 0.8 + 0.4, dur: 0.2 });
        d.text([x, 170], cap(en, hi), { size: 15, at: i * 0.8 + 0.5 });
      });
    }, ['scale', 'music'], chk(['A dot above the swar shows...', 'स्वर के ऊपर बिंदु क्या दिखाता है?'], [['Taar saptak', 'तार सप्तक'], ['Mandra saptak', 'मंद्र सप्तक'], ['Khali', 'खाली']], 0, ['A dot above means the higher saptak.', 'ऊपर बिंदु का अर्थ तार सप्तक है।'])),
  ],
};

const compositions: Lesson = {
  id: 'arts-ch8-compositions',
  section: 'notation',
  title: cap('Bandish, kriti and swaramalika', 'बंदिश, कृति और स्वरमालिका'),
  steps: [
    step('names', cap('A fixed song in Hindustani music is a bandish. In Carnatic music it is a kriti. Melody, taal and words are set together.', 'हिंदुस्तानी संगीत में निबद्ध रचना बंदिश है। कर्नाटक संगीत में वह कृति है। माधुर्य, ताल और बोल साथ बँधे होते हैं।'), d => {
      d.text([85, 70], cap('Hindustani', 'हिंदुस्तानी'), { size: 15, at: 0.2 });
      d.text([85, 115], cap('Bandish', 'बंदिश'), { size: 22, role: 'accent', at: 0.8 });
      d.text([235, 70], cap('Carnatic', 'कर्नाटक'), { size: 15, at: 1.4 });
      d.text([235, 115], cap('Kriti', 'कृति'), { size: 22, role: 'accent', at: 2 });
      d.line([160, 50], [160, 150], { role: 'grid', stroke: 1.5, at: 0.2 });
    }, ['music', 'phrase'], chk(['In Carnatic music a composition is a...', 'कर्नाटक संगीत में रचना को क्या कहते हैं?'], [['Kriti', 'कृति'], ['Bandish', 'बंदिश'], ['Vibhag', 'विभाग']], 0, ['Bandish is Hindustani. Kriti is Carnatic.', 'बंदिश हिंदुस्तानी है। कृति कर्नाटक।'])),
    step('swaramalika', cap('A swaramalika is made only of swars (sargam). The book gives one in Raag Bilawal and Teentaal. It has a sthayi and an antara.', 'स्वरमालिका केवल स्वरों (सरगम) की रचना है। पुस्तक में राग बिलावल, तीनताल में एक है। इसमें स्थायी और अंतरा हैं।'), d => {
      chips(d, ['सा', 'प', 'म', 'ग', 'रे'].map(same), { y: 60, x0: 40, x1: 280, h: 32, every: 0.3, size: 16 });
      d.text([90, 125], cap('Sthayi', 'स्थायी'), { size: 16, role: 'accent', at: 2 });
      d.text([230, 125], cap('Antara', 'अंतरा'), { size: 16, role: 'accent', at: 2.6 });
    }, ['music', 'voice']),
  ],
};

export const CHAPTER_8: Chapter = {
  subject: 'arts',
  number: 8,
  topicId: 'class6.arts.8',
  title: { en: 'Taal or Taalam and Raag or Raagam', hi: 'ताल या तालम और राग या रागम' },
  sections: [
    { id: 'taal', title: cap('Taal in Hindustani music', 'हिंदुस्तानी संगीत में ताल'), ref: '8' },
    { id: 'talam', title: cap('Talam in Carnatic music', 'कर्नाटक संगीत में तालम'), ref: '8' },
    { id: 'styles', title: cap('Two styles', 'दो शैलियाँ'), ref: '8' },
    { id: 'raag', title: cap('Raag', 'राग'), ref: '8' },
    { id: 'notation', title: cap('Notation and compositions', 'स्वर लिपि और रचनाएँ'), ref: '8' },
  ],
  lessons: [taalWords, kaharvaDadra, teentaal, talamParts, talamExamples, twoStyles, raagIntro, raagJaati, raagYaman, notation, compositions],
};
