/**
 * Class 6 Arts, chapter 7: Musical Instruments (वाद्ययंत्र). Book: Class_6_Books/Arts/fhkr107.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch7-`. Test: __tests__/lineart/arts/chapter7.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import {
  CUP, DHOL, HARMONIUM, KHARTAL, MORSING, NOTE, SANTOOR, SHANKH, SHEHNAI, VEENA, VIOLIN, cap, chips, gl,
} from '@/lineart/gen/arts/ch6to10-music';
import { ground, person, thing } from '@/lineart/gen/figures';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

/** The four families (by how an instrument is played) with the book's examples. */
export const FAMILIES = [
  { id: 'tat', name: cap('Tat (string)', 'तत् (स्ट्रिंग)'), examples: ['वीणा', 'वायलिन', 'संतूर'] },
  { id: 'avanaddh', name: cap('Avanaddh (percussion)', 'अवनद्ध (percussion)'), examples: ['तबला', 'ढोल'] },
  { id: 'sushir', name: cap('Sushir (wind)', 'सुषिर (विंड)'), examples: ['बाँसुरी', 'शहनाई', 'हारमोनियम', 'शंख'] },
  { id: 'ghan', name: cap('Ghan (solid)', 'घन (सॉलिड)'), examples: ['मोरसिंग', 'घटम', 'खरताल'] },
] as const;

/** Jaltarang cups: the water in each cup, in cups (1, 3/4, 1/2, 1/4), as the book says. */
export const CUP_LEVELS: Array<[number, number]> = [[1, 1], [3, 4], [1, 2], [1, 4]];
export const cupFraction = (i: number): number => (CUP_LEVELS[i]?.[0] ?? 0) / (CUP_LEVELS[i]?.[1] ?? 1);
export const FRACTION_WORDS: Bi[] = [cap('1 cup', '1 कप'), cap('3/4 cup', '3/4 कप'), cap('1/2 cup', '1/2 कप'), cap('1/4 cup', '1/4 कप')];

const chk = (q: [string, string], opts: Array<[string, string]>, answer: number, why: [string, string]): Check => ({
  question: cap(...q),
  options: opts.map(o => cap(...o)),
  answer,
  why: cap(...why),
});

/** A cup with water to fraction `f` of its height. */
function cupWithWater(d: Draw, cx: number, cy: number, s: number, f: number, start: number): void {
  const wall = (yn: number): number => 0.7 - (0.2 * (yn + 0.6)) / 1.3;
  const bottom = cy + 0.7 * s;
  const surfaceYn = 0.7 - f * 1.3;
  const sy = cy + surfaceYn * s;
  gl(d, CUP, [cx, cy], s, { start, dur: 0.4 });
  if (f > 0) {
    const w = wall(surfaceYn) * s;
    d.poly([[cx - w, sy], [cx + w, sy], [cx + 0.5 * s, bottom], [cx - 0.5 * s, bottom]], { role: 'primary', stroke: 2, fill: 'tint', at: start + 0.4, dur: 0.5 });
  }
}

const whyInstruments: Lesson = {
  id: 'arts-ch7-why-instruments',
  section: 'role',
  title: cap('Why we use instruments', 'वाद्य क्यों बजाते हैं'),
  steps: [
    step('layers', cap('Instruments make the sound of swar and laya fuller, in layers. A song becomes complete.', 'वाद्यों से स्वर और लय की ध्वनि बहुस्तरीय और परिपूर्ण बनती है। गीत पूरा लगता है।'), d => {
      const wave = (y: number, amp: number, k: number): Pt[] => Array.from({ length: 21 }, (_, i) => [90 + i * 9, y + Math.sin(i * k) * amp] as Pt);
      d.text([48, 75], cap('Voice', 'गायन'), { size: 14, anchor: 'middle', at: 0.2 });
      d.path(wave(70, 10, 0.7), { role: 'ink', stroke: 2.5, at: 0.3, dur: 1 });
      d.text([48, 120], cap('Violin', 'वायलिन'), { size: 14, at: 1.3 });
      d.path(wave(115, 8, 1.1), { role: 'primary', stroke: 2.5, at: 1.4, dur: 1 });
      d.text([48, 165], cap('Drum', 'ढोल'), { size: 14, at: 2.4 });
      d.path(wave(160, 12, 1.9), { role: 'accent', stroke: 2.5, at: 2.5, dur: 1 });
    }, ['music', 'musical', 'rhythm'], chk(['Instruments make a song sound...', 'वाद्यों से गीत की ध्वनि कैसी हो जाती है?'], [['Fuller, in layers', 'बहुस्तरीय और परिपूर्ण'], ['Quieter', 'और धीमी'], ['The same', 'वैसी ही']], 0, ['Each instrument adds one layer of sound.', 'हर वाद्य ध्वनि की एक परत जोड़ता है।'])),
    step('song', cap('Sing a song with an instrument. In Shyamale Meenakshi the violin and the mridangam play with the singer.', 'वाद्य के साथ गाओ। श्यामले मीनाक्षी में वायलिन और मृदंगम गायक के साथ बजते हैं।'), d => {
      ground(d);
      person(d, { at: [70, 192], pose: 'say', look: 'woman', height: 105 });
      gl(d, VIOLIN, [165, 140], 36, { start: 0.8 });
      d.text([165, 198], cap('Violin', 'वायलिन'), { size: 14, at: 1.2 });
      gl(d, DHOL, [255, 150], 30, { start: 1.6 });
      d.text([255, 198], cap('Mridangam', 'मृदंगम'), { size: 14, at: 2 });
    }, ['violin', 'sing', 'music']),
  ],
};

const noInstrument: Lesson = {
  id: 'arts-ch7-sing-along',
  section: 'role',
  title: cap('Singing with the body', 'शरीर के साथ गाना'),
  steps: [
    step('body', cap('If there is no instrument, use your body. Clap to keep the laya of the song.', 'वाद्य न हो तो शरीर का उपयोग करो। गीत की लय के लिए ताली बजाओ।'), d => {
      ground(d);
      person(d, { at: [110, 192], pose: 'say', look: 'girl', height: 105 });
      person(d, { at: [210, 192], pose: 'catch', look: 'boy', height: 105, start: 0.6 });
      for (let i = 0; i < 4; i++) d.circle([140 + i * 14, 70], 4, { role: 'accent', fill: 'accent', at: 1 + i * 0.5 });
      d.text([160, 40], cap('Clap, clap, clap', 'ताली, ताली, ताली'), { size: 16, at: 1 });
    }, ['music', 'body parts', 'rhythm']),
    step('new', cap('Now sing with a new instrument, like a piano or drums. Does the song feel different?', 'अब नए वाद्य के साथ गाओ, जैसे पियानो या ड्रम। क्या गीत का अनुभव बदला?'), d => {
      gl(d, HARMONIUM, [90, 110], 40);
      d.text([90, 160], cap('Keys', 'कीबोर्ड'), { size: 14, at: 0.5 });
      thing(d, 'drum', { at: [230, 108], size: 36, start: 1 });
      d.text([230, 160], cap('Drums', 'ड्रम'), { size: 14, at: 1.4 });
      d.text([160, 205], cap('Same song, new feeling?', 'वही गीत, नया अनुभव?'), { size: 14, at: 2 });
    }, ['music', 'feeling']),
  ],
};

const twoElements: Lesson = {
  id: 'arts-ch7-two-elements',
  section: 'role',
  title: cap('Swar and laya', 'स्वर की मधुरता और लय'),
  steps: [
    step('two', cap('Sweetness of swar and laya are the two main parts of music. Some instruments give swar. Some show laya.', 'स्वर की मधुरता और लय संगीत के दो मुख्य तत्व हैं। कुछ वाद्य स्वर देते हैं। कुछ लय दिखाते हैं।'), d => {
      thing(d, 'sitar', { at: [90, 100], size: 38 });
      d.text([90, 160], cap('Swar', 'स्वर-माधुर्य'), { size: 16, role: 'accent', at: 0.6 });
      d.text([90, 182], cap('Sitar', 'सितार'), { size: 14, at: 0.8 });
      thing(d, 'tabla', { at: [230, 105], size: 34, start: 1.2 });
      d.text([230, 160], cap('Laya', 'लय'), { size: 16, role: 'accent', at: 1.8 });
      d.text([230, 182], cap('Tabla', 'तबला'), { size: 14, at: 2 });
    }, ['sitar', 'tabla', 'rhythm'], chk(['Which instrument shows laya?', 'कौन-सा वाद्य लय दिखाता है?'], [['Tabla', 'तबला'], ['Sitar', 'सितार'], ['Violin', 'वायलिन']], 0, ['The tabla keeps the rhythm.', 'तबला लय बनाए रखता है।'])),
  ],
};

const tat: Lesson = {
  id: 'arts-ch7-tat',
  section: 'families',
  title: cap('Tat instruments (strings)', 'तत् वाद्य (तार वाले)'),
  steps: [
    step('four', cap('Instruments are also sorted by how they are played: tat, avanaddh, sushir and ghan.', 'वाद्यों को बजाने के ढंग से भी बाँटा गया है: तत्, अवनद्ध, सुषिर और घन।'), d => {
      chips(d, FAMILIES.map(f => f.name), { y: 40, x0: 40, x1: 280, h: 34, every: 0.6, size: 13, gap: 0 });
      d.text([160, 140], cap('4 families', '4 प्रकार'), { size: 22, role: 'accent', at: 3 });
    }, ['music', 'musical']),
    step('strings', cap('Tat instruments have strings. They are played with nails (veena), a bow (violin) or sticks (santoor).', 'तत् वाद्यों में तार होते हैं। नाखून (वीणा), धनुष (वायलिन) या डंडी (संतूर) से बजते हैं।'), d => {
      gl(d, VEENA, [62, 105], 40);
      d.text([62, 160], cap('Veena: nails', 'वीणा: नाखून'), { size: 13, at: 0.6 });
      gl(d, VIOLIN, [160, 105], 40, { start: 1.2 });
      d.text([160, 168], cap('Violin: bow', 'वायलिन: धनुष'), { size: 13, at: 1.8 });
      gl(d, SANTOOR, [258, 110], 36, { start: 2.4 });
      d.text([258, 160], cap('Santoor: sticks', 'संतूर: डंडी'), { size: 13, at: 3 });
    }, ['violin', 'music'], chk(['Which instrument is played with a bow?', 'कौन-सा वाद्य धनुष से बजता है?'], [['Violin', 'वायलिन'], ['Santoor', 'संतूर'], ['Tabla', 'तबला']], 0, ['The violin is a tat instrument played with a bow.', 'वायलिन तत् वाद्य है, धनुष से बजता है।'])),
  ],
};

const avanaddh: Lesson = {
  id: 'arts-ch7-avanaddh',
  section: 'families',
  title: cap('Avanaddh instruments (drums)', 'अवनद्ध वाद्य (ढोल जैसे)'),
  steps: [
    step('drums', cap('Avanaddh instruments have a skin stretched over them. The tabla is played with fingers and palms, the dhol with a stick.', 'अवनद्ध वाद्यों पर चमड़ा मढ़ा होता है। तबला अँगुलियों और हथेलियों से बजता है, ढोल डंडी से।'), d => {
      thing(d, 'tabla', { at: [90, 105], size: 38 });
      d.text([90, 160], cap('Tabla: hands', 'तबला: हाथ'), { size: 14, at: 0.6 });
      gl(d, DHOL, [230, 105], 42, { start: 1 });
      d.line([270, 55], [250, 85], { role: 'accent', stroke: 4, at: 1.6, dur: 0.3, move: { at: 2, dur: 0.3, translate: [-4, 8] } });
      d.text([230, 160], cap('Dhol: stick', 'ढोल: डंडी'), { size: 14, at: 1.8 });
    }, ['tabla', 'rhythm'], chk(['Which is an avanaddh instrument?', 'कौन-सा अवनद्ध वाद्य है?'], [['Tabla', 'तबला'], ['Flute', 'बाँसुरी'], ['Violin', 'वायलिन']], 0, ['The tabla has a skin and is hit.', 'तबले पर चमड़ा है और उसे थपथपाते हैं।'])),
  ],
};

const sushir: Lesson = {
  id: 'arts-ch7-sushir',
  section: 'families',
  title: cap('Sushir instruments (wind)', 'सुषिर वाद्य (फूँक वाले)'),
  steps: [
    step('blow', cap('Sushir instruments are played with air. The flute has no reed. The shehnai has a reed.', 'सुषिर वाद्य हवा से बजते हैं। बाँसुरी में रीड नहीं होती। शहनाई में रीड होती है।'), d => {
      thing(d, 'flute', { at: [90, 100], size: 44 });
      d.text([90, 150], cap('Flute: no reed', 'बाँसुरी: बिना रीड'), { size: 13, at: 0.6 });
      gl(d, SHEHNAI, [230, 105], 40, { start: 1 });
      d.text([230, 160], cap('Shehnai: with reed', 'शहनाई: रीड के साथ'), { size: 13, at: 1.6 });
    }, ['flute', 'wind']),
    step('bellows', cap('The harmonium makes air with bellows. A conch (shankh) is a natural wind instrument.', 'हारमोनियम धौंकनी (बेलो) से हवा बनाता है। शंख प्राकृतिक सुषिर वाद्य है।'), d => {
      gl(d, HARMONIUM, [90, 105], 42);
      d.text([90, 160], cap('Harmonium: bellows', 'हारमोनियम: बेलो'), { size: 13, at: 0.6 });
      gl(d, SHANKH, [230, 105], 34, { start: 1 });
      d.text([230, 160], cap('Shankh: natural', 'शंख: प्राकृतिक'), { size: 13, at: 1.6 });
    }, ['harmonium', 'wind'], chk(['A flute is played by...', 'बाँसुरी कैसे बजती है?'], [['Blowing air', 'फूँक से'], ['Hitting with a stick', 'डंडी से मारकर'], ['Plucking strings', 'तार छेड़कर']], 0, ['Wind (sushir) instruments use air.', 'सुषिर वाद्य हवा से बजते हैं।'])),
  ],
};

const ghan: Lesson = {
  id: 'arts-ch7-ghan',
  section: 'families',
  title: cap('Ghan instruments (solid)', 'घन वाद्य (ठोस)'),
  steps: [
    step('solid', cap('Ghan instruments are solid. They are made of metal (morsing), clay (ghatam) or wood (khartal).', 'घन वाद्य ठोस होते हैं। ये धातु (मोरसिंग), मिट्टी (घटम) या लकड़ी (खरताल) के बनते हैं।'), d => {
      gl(d, MORSING, [62, 105], 36);
      d.text([62, 160], cap('Metal', 'धातु'), { size: 14, at: 0.5 });
      d.text([62, 182], cap('Morsing', 'मोरसिंग'), { size: 13, at: 0.7 });
      thing(d, 'pot', { at: [160, 108], size: 34, start: 1.2 });
      d.text([160, 160], cap('Clay', 'मिट्टी'), { size: 14, at: 1.7 });
      d.text([160, 182], cap('Ghatam', 'घटम'), { size: 13, at: 1.9 });
      gl(d, KHARTAL, [258, 105], 32, { start: 2.4 });
      d.text([258, 160], cap('Wood', 'लकड़ी'), { size: 14, at: 2.9 });
      d.text([258, 182], cap('Khartal', 'खरताल'), { size: 13, at: 3.1 });
    }, ['metal', 'music'], chk(['The ghatam is made of...', 'घटम किससे बना होता है?'], [['Clay', 'मिट्टी'], ['Metal', 'धातु'], ['Wood', 'लकड़ी']], 0, ['The ghatam is a clay pot.', 'घटम मिट्टी का घड़ा है।'])),
  ],
};

const jaltarang: Lesson = {
  id: 'arts-ch7-jaltarang',
  section: 'make',
  title: cap('Make your own jaltarang', 'अपना जलतरंग बनाओ'),
  steps: [
    step('what', cap('Jaltarang has bowls of glass, metal or clay with different water. A stick strikes the rim. It is a ghan instrument.', 'जलतरंग में काँच, धातु या मिट्टी के प्याले होते हैं। उनमें अलग पानी होता है। डंडी से किनारे पर आघात करते हैं।'), d => {
      for (let i = 0; i < 3; i++) cupWithWater(d, 70 + i * 90, 110, 30, [0.8, 0.55, 0.3][i] ?? 0, i * 0.6);
      d.line([260, 50], [215, 78], { role: 'accent', stroke: 4, at: 2.2, dur: 0.3, move: { at: 2.6, dur: 0.3, translate: [-6, 6] } });
      d.text([160, 185], cap('Jaltarang', 'जलतरंग'), { size: 16, at: 2.6 });
    }, ['bowl', 'music']),
    step('cups', cap('Take cups. Put them in a row on a table. Fill them with different water: 1 cup, 3/4, 1/2 and 1/4.', 'प्याले लो। उन्हें मेज़ पर एक पंक्ति में रखो। अलग पानी भरो: 1 कप, 3/4, 1/2 और 1/4।'), d => {
      CUP_LEVELS.forEach((_, i) => {
        cupWithWater(d, 56 + i * 70, 105, 26, cupFraction(i), i * 0.7);
        d.text([56 + i * 70, 160], FRACTION_WORDS[i] ?? '', { size: 13, at: i * 0.7 + 0.8 });
      });
      d.line([26, 135], [294, 135], { role: 'grid', stroke: 2, at: 0 });
    }, ['bowl', 'one fourth'], chk(['The second cup has how much water?', 'दूसरे प्याले में कितना पानी है?'], [['3/4 cup', '3/4 कप'], ['1/2 cup', '1/2 कप'], ['1 cup', '1 कप']], 0, ['The cups hold 1, 3/4, 1/2 and 1/4 cup.', 'प्यालों में 1, 3/4, 1/2 और 1/4 कप पानी है।'])),
    step('strike', cap('Tap the rim of each cup gently with a pencil. Listen. The sound is higher or lower in each cup.', 'हर प्याले के किनारे पर पेंसिल से धीरे आघात करो। सुनो। हर प्याले में ध्वनि ऊँची-नीची है।'), d => {
      CUP_LEVELS.forEach((_, i) => cupWithWater(d, 56 + i * 70, 125, 26, cupFraction(i), 0));
      [0, 1, 2, 3].forEach(i => {
        const x = 56 + i * 70;
        thing(d, 'pencil', { at: [x + 16, 72], size: 18, start: 0.8 + i * 0.9, move: { at: 1.2 + i * 0.9, dur: 0.25, translate: [-6, 10] } });
        gl(d, NOTE, [x, 46 - (i % 2) * 8], 8, { start: 1.5 + i * 0.9 });
      });
    }, ['pencil', 'music']),
  ],
};

const greats: Lesson = {
  id: 'arts-ch7-great-musicians',
  section: 'artists',
  title: cap('Two great musicians', 'दो महान संगीतकार'),
  steps: [
    step('shankar', cap('Pandit Ravi Shankar, a Bharat Ratna, was a sitar player. He said every musician tells stories.', 'पंडित रविशंकर भारत रत्न थे। वे सितार वादक थे। उनके अनुसार हर संगीतकार कथाकार है।'), d => {
      ground(d);
      person(d, { at: [100, 192], pose: 'sit', look: 'adult', height: 105 });
      thing(d, 'sitar', { at: [180, 140], size: 44, start: 0.6 });
      gl(d, NOTE, [250, 80], 12, { start: 1.2 });
      d.text([160, 218], cap('Sitar', 'सितार'), { size: 14, at: 1.4 });
    }, ['sitar', 'musician']),
    step('khan', cap('Ustad Bismillah Khan played the shehnai. A shehnai is a wooden wind instrument. He played at the Red Fort on 15 August 1947.', 'उस्ताद बिस्मिल्लाह खाँ शहनाई बजाते थे। शहनाई लकड़ी का सुषिर वाद्य है। उन्होंने 15 अगस्त 1947 को लाल किले पर बजाई।'), d => {
      gl(d, SHEHNAI, [80, 105], 44);
      d.text([80, 165], cap('Shehnai', 'शहनाई'), { size: 14, at: 0.5 });
      d.rect([190, 90], [270, 140], { role: 'ink', stroke: 2.5, at: 0.8 });
      d.line([190, 90], [230, 66], { role: 'ink', stroke: 2.5, at: 1.2 });
      d.line([270, 90], [230, 66], { role: 'ink', stroke: 2.5, at: 1.3 });
      d.text([230, 120], cap('Red Fort', 'लाल किला'), { size: 13, at: 1.5 });
      d.text([230, 170], cap('15 Aug 1947', '15 अगस्त 1947'), { size: 14, role: 'accent', at: 2 });
    }, ['red fort', 'musician'], chk(['Which instrument did Bismillah Khan play?', 'बिस्मिल्लाह खाँ कौन-सा वाद्य बजाते थे?'], [['Shehnai', 'शहनाई'], ['Tabla', 'तबला'], ['Veena', 'वीणा']], 0, ['He was a famous shehnai player.', 'वे प्रसिद्ध शहनाई वादक थे।'])),
  ],
};

export const CHAPTER_7: Chapter = {
  subject: 'arts',
  number: 7,
  topicId: 'class6.arts.7',
  title: { en: 'Musical Instruments', hi: 'वाद्ययंत्र' },
  sections: [
    { id: 'role', title: cap('Instruments in a song', 'रचना में वाद्य'), ref: '7' },
    { id: 'families', title: cap('Families of instruments', 'वाद्यों के परिवार'), ref: '7' },
    { id: 'make', title: cap('Make an instrument', 'वाद्य बनाएँ'), ref: '7' },
    { id: 'artists', title: cap('Great musicians', 'महान संगीतकार'), ref: '7' },
  ],
  lessons: [whyInstruments, noInstrument, twoElements, tat, avanaddh, sushir, ghan, jaltarang, greats],
};
