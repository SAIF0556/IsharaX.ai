/**
 * Class 6 Arts, chapter 16: Unveiling Feelings! (भावों का अनावरण!). Book: Class_6_Books/Arts/fhkr116.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch16-`. Test: __tests__/lineart/arts/chapter16.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arrow, badge, c, face, lbl, mask, type FaceKind } from '@/lineart/gen/arts/ch15-18-kit';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** The nine rasas as the book lists them, in its order: name, what it means, and the face that shows it. */
export const RASAS: Array<{ id: string; name: Bi; meaning: Bi; face: FaceKind }> = [
  { id: 'shringar', name: c('Shringar', 'शृंगार'), meaning: c('love, beauty', 'प्यार, सुंदरता'), face: 'love' },
  { id: 'hasya', name: c('Hasya', 'हास्य'), meaning: c('fun, joy', 'विनोद, खुशी'), face: 'laugh' },
  { id: 'veer', name: c('Veer', 'वीर'), meaning: c('bravery, courage', 'वीरता, साहस'), face: 'brave' },
  { id: 'bhayanak', name: c('Bhayanak', 'भयानक'), meaning: c('fear', 'डर, भय'), face: 'scared' },
  { id: 'karun', name: c('Karun', 'करुण'), meaning: c('sympathy, sadness', 'सहानुभूति, दुख'), face: 'sad' },
  { id: 'vibhatsa', name: c('Vibhatsa', 'वीभत्स'), meaning: c('disgust', 'घृणा'), face: 'disgust' },
  { id: 'raudra', name: c('Raudra', 'रौद्र'), meaning: c('anger', 'गुस्सा, क्रोध'), face: 'angry' },
  { id: 'adbhut', name: c('Adbhut', 'अद्भुत'), meaning: c('wonder', 'आश्चर्य, विस्मय'), face: 'wonder' },
  { id: 'shant', name: c('Shant', 'शांत'), meaning: c('peace, bliss', 'शांति, परमानंद'), face: 'calm' },
];

/** Facts the book gives in this chapter (the chapter test checks them). */
export const FACTS = {
  rasas: 9,
  natyashastraChapters: 36,
  natyashastraVerses: 6000,
  greekCentury: 5,
  comedyCentury: 4,
  maskLayers: [5, 6],
  maskDryDays: 3,
  indiaMaskTypes: 50,
  bharatSons: 100,
} as const;

const sections = [
  { id: 'feelings', title: c('Understanding feelings', 'भावों को समझना'), ref: '16' },
  { id: 'navrasa', title: c('Bhav, ras and the nine rasas', 'भाव, रस और नवरस'), ref: '16' },
  { id: 'natyashastra', title: c('How performing art began', 'नाट्योत्पत्ति'), ref: '16' },
  { id: 'explore', title: c('Exploring feelings', 'भावों का अन्वेषण'), ref: '16' },
  { id: 'greek', title: c('Greek theatre', 'ग्रीक रंगमंच'), ref: '16' },
  { id: 'masks', title: c('Masks and feelings', 'मुखौटे और भाव'), ref: '16' },
];

/** Three faces in a row with their rasa names and meanings. */
function row(d: Draw, ids: string[]): void {
  ids.forEach((id, i) => {
    const r = RASAS.find(x => x.id === id)!;
    const x = 62 + i * 98;
    face(d, [x, 92], 30, r.face, { at: i * 0.9 });
    d.text([x, 148], r.name, { size: 15, stroke: 3, at: 0.5 + i * 0.9 });
    d.text([x, 170], r.meaning, { size: 12, at: 0.8 + i * 0.9 });
  });
}

const theatreClass: Lesson = {
  id: 'arts-ch16-theatre-class',
  section: 'feelings',
  title: c('A joyful theatre class', 'आनंद भरी रंगमंच कक्षा'),
  steps: [
    step(
      'free',
      c('Theatre is about story, feeling and imagination. No answer is fully wrong or right. Nobody laughs at you.', 'रंगमंच कहानी, भाव और कल्पना का है। कोई उत्तर पूरी तरह गलत या सही नहीं होता। कोई हँसी नहीं उड़ाता।'),
      d => {
        face(d, [90, 100], 34, 'smile');
        d.text([90, 160], c('my idea', 'मेरा विचार'), { size: 14, at: 0.5 });
        face(d, [230, 100], 34, 'laugh', { at: 0.8 });
        d.text([230, 160], c('your idea', 'आपका विचार'), { size: 14, at: 1.3 });
        d.text([160, 40], '=', { size: 30, stroke: 3, at: 1.6 });
      },
      ['theatre', 'idea', 'expression', 'child'],
    ),
    step(
      'circle',
      c('The last ten minutes of class: sit in a circle with your teacher. Share what you felt and thought.', 'कक्षा के अंतिम दस मिनट घेरा बनाकर शिक्षक के साथ बैठें। अपने भाव और विचार बताएँ।'),
      d => {
        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * Math.PI * 2 - Math.PI / 2;
          d.circle([160 + 62 * Math.cos(a), 108 + 62 * Math.sin(a)], 11, { at: i * 0.3, dur: 0.3, stroke: 3 });
        }
        d.text([160, 112], c('10 min', '10 मिनट'), { size: 16, stroke: 3, at: 2.4 });
      },
      [ 'feeling', 'experience'],
    ),
  ],
};

const hotSeat: Lesson = {
  id: 'arts-ch16-hot-seat',
  section: 'feelings',
  title: c('The hot seat game', 'हॉट सीट का खेल'),
  steps: [
    step(
      'listen',
      c('Sit with your head down and eyes closed. Listen to a story and imagine the scenes.', 'सिर नीचे और आँखें बंद करके बैठें। कहानी सुनें और दृश्यों की कल्पना करें।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'sit', look: 'girl', height: 100 });
        person(d, { at: [200, 196], pose: 'sit', look: 'boy', height: 100, start: 0.4 });
        thing(d, 'cloud', { at: [260, 60], size: 24, start: 1 });
        thing(d, 'rain', { at: [260, 100], size: 20, start: 1.4 });
        lbl(d, [160, 36], 'imagine', 'कल्पना', { at: 1.6 });
      },
      [ 'hearing', 'theatre'],
    ),
    step(
      'look',
      c('The story stops suddenly. You hear one word: "Dekho" (look). Look up fast and react to that moment.', 'कहानी अचानक रुकती है। एक शब्द सुनाई देता है: देखो। तुरंत ऊपर देखें और उस स्थिति पर प्रतिक्रिया दें।'),
      d => {
        d.text([160, 50], c('Look!', 'देखो!'), { size: 30, stroke: 4 });
        face(d, [100, 140], 32, 'wonder', { at: 0.8 });
        face(d, [220, 140], 32, 'scared', { at: 1.2 });
        lbl(d, [160, 200], 'react', 'प्रतिक्रिया', { at: 1.6 });
      },
      ['turn', 'situation', 'show'],
    ),
    step(
      'rain',
      c('Example: you want to tell mum about the school trip. It starts to rain. You begin to run.', 'उदाहरण: आप माँ को स्कूल यात्रा बताने को उत्सुक हैं। बारिश शुरू होती है। आप दौड़ने लगते हैं।'),
      d => {
        ground(d);
        thing(d, 'rain', { at: [100, 86], size: 24 });
        person(d, { at: [80, 196], pose: 'run', look: 'boy', height: 100, move: { at: 0.8, dur: 2, translate: [150, 0] } });
      },
      ['situation', 'experience'],
    ),
    step(
      'fall',
      c('You cannot see well, you slip and fall in a drain. Now: "Dekho!" How do you feel?', 'आप ठीक से देख नहीं पाते, फिसलकर नाले में गिर जाते हैं। अब: देखो! आप कैसा महसूस करते हैं?'),
      d => {
        ground(d);
        d.line([110, 196], [110, 214], { stroke: 3 });
        d.line([200, 196], [200, 214], { stroke: 3 });
        d.line([110, 214], [200, 214], { stroke: 3 });
        lbl(d, [155, 190], 'drain', 'नाला', { at: 0.3 });
        person(d, { at: [155, 200], pose: 'sit', look: 'boy', height: 70, start: 0.6 });
        face(d, [250, 90], 30, 'sad', { at: 1.2 });
        d.text([250, 140], '?', { size: 24, stroke: 3, at: 1.6 });
      },
      ['feeling', 'emotion', 'friend'],
    ),
  ],
};

const together: Lesson = {
  id: 'arts-ch16-two-feelings',
  section: 'feelings',
  title: c('Two feelings together', 'एक साथ दो भाव'),
  steps: [
    step(
      'lost',
      c('Sometimes two feelings come at once. You lose a game, and a friend cheated. You feel sad and also angry.', 'कभी-कभी एक साथ दो भाव आते हैं। आप खेल हारते हैं और दोस्त ने धोखा दिया। आप दुखी और गुस्से में हैं।'),
      d => {
        face(d, [80, 100], 32, 'sad');
        d.text([80, 150], c('lost the game', 'खेल हारे'), { size: 14, at: 0.5 });
        d.text([160, 100], '+', { size: 30, stroke: 4, at: 0.8 });
        face(d, [240, 100], 32, 'angry', { at: 1 });
        d.text([240, 150], c('friend cheated', 'दोस्त ने धोखा दिया'), { size: 14, at: 1.4 });
      },
      ['emotion', 'friend', 'feeling'],
      {
        question: c('You lose a game because a friend cheated. What do you feel?', 'दोस्त के धोखे से आप खेल हारते हैं। आप क्या महसूस करते हैं?'),
        options: [c('Sad and angry', 'दुख और गुस्सा'), c('Only joy', 'केवल खुशी')],
        answer: 0,
        why: c('Losing makes us sad. Cheating makes us angry.', 'हारने से दुख होता है, धोखे से गुस्सा।'),
      },
    ),
    step(
      'name',
      c('There can even be three feelings. It is good to know which feelings you have, and to give them a name.', 'कभी तीन भाव भी हो सकते हैं। यह जानना अच्छा है कि आप किन भावों से गुजर रहे हैं, और उन्हें नाम दें।'),
      d => {
        face(d, [70, 100], 28, 'sad');
        face(d, [160, 100], 28, 'angry', { at: 0.6 });
        face(d, [250, 100], 28, 'scared', { at: 1.2 });
        d.text([160, 170], c('name each feeling', 'हर भाव को नाम दें'), { size: 15, at: 1.8 });
      },
      ['emotion', 'feeling', 'experience'],
    ),
  ],
};

const bhavRas: Lesson = {
  id: 'arts-ch16-bhav-ras',
  section: 'navrasa',
  title: c('Bhav and ras', 'भाव और रस'),
  steps: [
    step(
      'meaning',
      c('Bhav is the steady state of the mind, our idea or attitude. Ras is the feeling we experience from it.', 'भाव मन का स्थायी भाव है, हमारा विचार या दृष्टिकोण। रस उससे होने वाला अनुभव है।'),
      d => {
        d.circle([80, 100], 42, { stroke: 3 });
        d.text([80, 96], c('Bhav', 'भाव'), { size: 18, stroke: 3, at: 0.4 });
        d.text([80, 118], c('idea', 'विचार'), { size: 13, at: 0.8 });
        arrow(d, [128, 100], [190, 100], { at: 1 });
        d.circle([240, 100], 42, { stroke: 3, at: 1.4 });
        d.text([240, 96], c('Ras', 'रस'), { size: 18, stroke: 3, at: 1.6 });
        d.text([240, 118], c('feeling', 'अनुभव'), { size: 13, at: 2 });
      },
      ['emotion', 'idea', 'experience', 'feeling'],
    ),
    step(
      'match',
      c('You and a friend watch your team win. You are thrilled. Your friend is happy but not thrilled: his favourite player scored low.', 'आप और मित्र अपनी टीम की जीत देखते हैं। आप रोमांचित हैं। मित्र खुश है पर कम, क्योंकि उसके पसंदीदा खिलाड़ी ने कम स्कोर किया।'),
      d => {
        face(d, [90, 100], 34, 'laugh');
        d.text([90, 156], c('thrilled', 'रोमांचित'), { size: 14, at: 0.5 });
        face(d, [230, 100], 34, 'smile', { at: 1 });
        d.text([230, 156], c('a little happy', 'थोड़ा खुश'), { size: 14, at: 1.5 });
        d.text([160, 36], c('same game, different ras', 'एक खेल, अलग रस'), { size: 14, at: 2 });
      },
      ['experience', 'emotion', 'friend'],
      {
        question: c('Why did the two friends feel different?', 'दोनों मित्रों के अनुभव अलग क्यों थे?'),
        options: [c('Their bhav (idea) was different', 'उनका भाव (विचार) अलग था'), c('The game was different', 'खेल अलग था')],
        answer: 0,
        why: c('The situation was the same. A different bhav gives a different ras.', 'स्थिति एक थी। अलग भाव से अलग रस बनता है।'),
      },
    ),
  ],
};

const nine: Lesson = {
  id: 'arts-ch16-nine-rasas',
  section: 'navrasa',
  title: c('The nine rasas (Navras)', 'नौ रस (नवरस)'),
  steps: [
    step(
      'count',
      c('Wise rishis studied feelings for years. They put all feelings into just nine groups. These are the Navras.', 'हमारे ऋषियों ने वर्षों अध्ययन किया। उन्होंने सभी भावों को केवल नौ रसों में बाँटा। इन्हें नवरस कहते हैं।'),
      d => {
        RASAS.forEach((r, i) => {
          const x = 60 + (i % 3) * 100;
          const y = 62 + Math.floor(i / 3) * 58;
          face(d, [x, y], 20, r.face, { at: i * 0.3 });
        });
        d.text([160, 214], c('9 rasas', '9 रस'), { size: 16, stroke: 3, at: 3 });
      },
      ['emotion', 'experience'],
      {
        question: c('How many rasas are there?', 'रस कितने हैं?'),
        options: [c(String(FACTS.rasas), String(FACTS.rasas)), c('50', '50'), c('100', '100')],
        answer: 0,
        why: c('The rishis grouped all feelings into 9 rasas.', 'ऋषियों ने सभी भावों को 9 रसों में बाँटा।'),
      },
    ),
    step('first', c('Shringar is love and beauty. Hasya is fun and joy. Veer is bravery and courage.', 'शृंगार प्यार और सुंदरता है। हास्य विनोद और खुशी है। वीर वीरता और साहस है।'), d => row(d, ['shringar', 'hasya', 'veer']), ['emotion', 'face']),
    step('second', c('Bhayanak is fear. Karun is sympathy and sadness. Vibhatsa is disgust.', 'भयानक डर है। करुण सहानुभूति और दुख है। वीभत्स घृणा है।'), d => row(d, ['bhayanak', 'karun', 'vibhatsa']), ['emotion', 'face']),
    step(
      'third',
      c('Raudra is anger. Adbhut is wonder. Shant is peace.', 'रौद्र गुस्सा है। अद्भुत आश्चर्य है। शांत शांति है।'),
      d => row(d, ['raudra', 'adbhut', 'shant']),
      ['emotion', 'face'],
      {
        question: c('Which ras is anger?', 'क्रोध कौन-सा रस है?'),
        options: [c('Raudra', 'रौद्र'), c('Shant', 'शांत'), c('Hasya', 'हास्य')],
        answer: 0,
        why: c('Raudra is anger.', 'रौद्र क्रोध का रस है।'),
      },
    ),
  ],
};

const rasaGame: Lesson = {
  id: 'arts-ch16-navras-game',
  section: 'navrasa',
  title: c('The Navras game', 'खेल-खेल में नवरस'),
  steps: [
    step(
      'walk',
      c('Mark the nine rasas in a big circle in a room. Music plays. Everyone walks around the circle.', 'कमरे में नवरसों को बड़े घेरे में दर्शाएँ। संगीत बजता है। सब घेरे के चारों ओर घूमते हैं।'),
      d => {
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * Math.PI * 2 - Math.PI / 2;
          d.circle([160 + 68 * Math.cos(a), 112 + 68 * Math.sin(a)], 13, { stroke: 3, at: i * 0.15 });
          d.text([160 + 68 * Math.cos(a), 117 + 68 * Math.sin(a)], String(i + 1), { size: 13, at: i * 0.15 });
        }
        d.text([160, 116], c('music', 'संगीत'), { size: 13, at: 1.5 });
      },
      ['circle', 'show'],
    ),
    step(
      'stop',
      c('The music stops. Stand by one ras. Show that ras with your face and body. If you cannot, you are out.', 'संगीत रुकता है। एक रस के पास खड़े हों। उसे चेहरे और शरीर से दिखाएँ। न दिखा सके तो आप बाहर।'),
      d => {
        ground(d);
        face(d, [70, 100], 30, 'angry');
        d.text([70, 150], c('Raudra', 'रौद्र'), { size: 14, stroke: 3, at: 0.2 });
        front(d, { at: [170, 196], pose: 'handsOnHips', height: 100, start: 0.5 });
        d.text([250, 90], c('Music stops!', 'संगीत रुका!'), { size: 16, stroke: 3, at: 1.2 });
      },
      ['expression', 'show', 'face'],
    ),
  ],
};

const origin: Lesson = {
  id: 'arts-ch16-natyashastra',
  section: 'natyashastra',
  title: c('How performing art began', 'नाट्योत्पत्ति: नाट्य कला का जन्म'),
  steps: [
    step(
      'lazy',
      c('Lord Brahma saw that the gods were lazy and sad. They wasted their time doing nothing.', 'ब्रह्मा जी ने देखा कि देवता हतोत्साहित और आलसी हो गए हैं। वे कुछ न करके समय बर्बाद करते हैं।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], pose: 'stand', height: 90 });
        front(d, { at: [160, 196], pose: 'sitCrossed', height: 90, start: 0.4 });
        front(d, { at: [240, 196], pose: 'stand', height: 90, start: 0.8 });
        lbl(d, [160, 40], 'Brahma looks', 'ब्रह्मा देखते हैं', { at: 1.4, size: 16 });
      },
      ['brahma', 'theatre'],
    ),
    step(
      'veda',
      c('Brahma took text from the Rigveda, acting from the Yajurveda, music from the Samaveda and ras from the Atharvaveda.', 'ब्रह्मा ने ऋग्वेद से पाठ, यजुर्वेद से अभिनय, सामवेद से संगीत और अथर्ववेद से रस लिया।'),
      d => {
        const parts: Array<[Bi, Bi]> = [
          [c('Rigveda', 'ऋग्वेद'), c('text', 'पाठ')],
          [c('Yajurveda', 'यजुर्वेद'), c('acting', 'अभिनय')],
          [c('Samaveda', 'सामवेद'), c('music', 'संगीत')],
          [c('Atharvaveda', 'अथर्ववेद'), c('ras', 'रस')],
        ];
        parts.forEach(([a, b], i) => {
          const y = 48 + i * 40;
          d.text([30, y], a, { size: 14, anchor: 'start', at: i * 0.6 });
          arrow(d, [128, y - 5], [170, y - 5], { at: 0.3 + i * 0.6 });
          d.text([178, y], b, { size: 14, anchor: 'start', stroke: 3, at: 0.5 + i * 0.6 });
        });
        thing(d, 'book', { at: [262, 108], size: 24, start: 3 });
        lbl(d, [262, 150], 'Natya Veda', 'नाट्य वेद', { at: 3.4 });
      },
      ['brahma', 'paper'],
      {
        question: c('From which Veda did Brahma take music?', 'ब्रह्मा ने संगीत किस वेद से लिया?'),
        options: [c('Samaveda', 'सामवेद'), c('Rigveda', 'ऋग्वेद'), c('Yajurveda', 'यजुर्वेद')],
        answer: 0,
        why: c('Music came from the Samaveda.', 'संगीत सामवेद से लिया गया।'),
      },
    ),
    step(
      'bharat',
      c('The gods could not understand the Natya Veda. So wise Bharat Muni made it simple and wrote the Natyashastra.', 'देवता नाट्य वेद समझ नहीं पाए। तब बुद्धिमान भरत मुनि ने उसे सरल किया और नाट्यशास्त्र लिखा।'),
      d => {
        thing(d, 'book', { at: [70, 110], size: 30 });
        d.text([70, 160], c('hard', 'कठिन'), { size: 14, at: 0.5 });
        arrow(d, [112, 110], [190, 110], { at: 1 });
        front(d, { at: [225, 190], pose: 'stand', look: 'adult', height: 100, start: 1.6 });
        lbl(d, [225, 50], 'Bharat Muni', 'भरत मुनि', { at: 2 });
      },
      ['brahma', 'idea'],
    ),
    step(
      'show',
      c(`Bharat Muni and his ${FACTS.bharatSons} sons made a show. The gods loved it. The Natyashastra has ${FACTS.natyashastraChapters} chapters and ${FACTS.natyashastraVerses} verses.`, `भरत मुनि और उनके ${FACTS.bharatSons} पुत्रों ने प्रस्तुति की। देवताओं को पसंद आई। नाट्यशास्त्र में ${FACTS.natyashastraChapters} अध्याय और ${FACTS.natyashastraVerses} छंद हैं।`),
      d => {
        thing(d, 'book', { at: [160, 100], size: 44 });
        d.text([160, 168], c(`${FACTS.natyashastraChapters} chapters`, `${FACTS.natyashastraChapters} अध्याय`), { size: 16, stroke: 3, at: 0.6 });
        d.text([160, 192], c(`${FACTS.natyashastraVerses} verses`, `${FACTS.natyashastraVerses} छंद`), { size: 16, stroke: 3, at: 1.2 });
      },
      ['theatre', 'show'],
      {
        question: c('How many chapters does the Natyashastra have?', 'नाट्यशास्त्र में कितने अध्याय हैं?'),
        options: [c(String(FACTS.natyashastraChapters), String(FACTS.natyashastraChapters)), c('6', '6'), c('100', '100')],
        answer: 0,
        why: c('It has 36 chapters and 6000 verses.', 'इसमें 36 अध्याय और 6000 छंद हैं।'),
      },
    ),
  ],
};

const tools: Lesson = {
  id: 'arts-ch16-face-voice-body',
  section: 'explore',
  title: c('Face, voice and body', 'चेहरा, स्वर और देहभाषा'),
  steps: [
    step(
      'three',
      c('Three things help us show a feeling: the face, the voice and the body language.', 'भाव दिखाने में तीन चीज़ें मदद करती हैं: चेहरा, स्वर और शारीरिक भाषा (देहभाषा)।'),
      d => {
        face(d, [65, 90], 30, 'angry');
        d.text([65, 140], c('face', 'चेहरा'), { size: 15, stroke: 3, at: 0.5 });
        d.text([160, 90], c('"Ahh!"', '"आह!"'), { size: 24, stroke: 3, at: 1 });
        d.text([160, 140], c('voice', 'स्वर'), { size: 15, stroke: 3, at: 1.3 });
        front(d, { at: [255, 150], pose: 'armsUp', height: 80, start: 1.6 });
        d.text([255, 190], c('body', 'देहभाषा'), { size: 15, stroke: 3, at: 2 });
      },
      ['face', 'expression', 'emotion'],
      {
        question: c('Which three show a feeling?', 'भाव दिखाने के तीन साधन कौन-से हैं?'),
        options: [c('Face, voice, body language', 'चेहरा, स्वर, देहभाषा'), c('Hat, shoes, bag', 'टोपी, जूते, बस्ता')],
        answer: 0,
        why: c('Face, voice and body together show a feeling.', 'चेहरा, स्वर और शरीर मिलकर भाव दिखाते हैं।'),
      },
    ),
    step(
      'combine',
      c('Now play hot seat again. When you hear "Dekho", react with your voice and your actions. Together they show the ras.', 'अब फिर हॉट सीट खेलें। देखो सुनकर स्वर और क्रिया से प्रतिक्रिया दें। तीनों मिलकर रस दिखाते हैं।'),
      d => {
        ground(d);
        face(d, [160, 60], 24, 'scared');
        front(d, { at: [160, 196], pose: 'armsUp', height: 100 });
        d.text([70, 110], c('"Help!"', '"बचाओ!"'), { size: 18, stroke: 3, at: 1 });
        d.text([250, 110], c('Dekho!', 'देखो!'), { size: 18, stroke: 3, at: 0.4 });
      },
      ['expression', 'show', 'emotion'],
    ),
  ],
};

const greek: Lesson = {
  id: 'arts-ch16-greek-theatre',
  section: 'greek',
  title: c('Theatre in ancient Greece', 'प्राचीन ग्रीस का रंगमंच'),
  steps: [
    step(
      'oldest',
      c(`The oldest known performing art outside India is Greek theatre, from the ${FACTS.greekCentury}th century BC.`, `भारत के बाहर प्रदर्शन कला का सबसे पुराना ज्ञात स्रोत ग्रीक रंगमंच है। यह ईसा पूर्व ${FACTS.greekCentury}वीं शताब्दी का है।`),
      d => {
        thing(d, 'globe', { at: [90, 110], size: 40 });
        lbl(d, [90, 170], 'Greece', 'ग्रीस', { at: 0.6 });
        d.text([225, 100], c(`${FACTS.greekCentury}th century BC`, `ई.पू. ${FACTS.greekCentury}वीं शताब्दी`), { size: 15, stroke: 3, at: 1 });
      },
      ['theatre', 'country', 'year'],
    ),
    step(
      'festival',
      c('Greeks held a festival for Dionysus, the god of joy. They sang hymns to him. Their goat song, "tragodia", gave us the word tragedy.', 'यूनानी हर्ष के देवता डायनोसिस का त्योहार मनाते थे और भजन गाते थे। बकरों का गीत “ट्रैगोडीया” ही ट्रेजिडी शब्द बना।'),
      d => {
        d.text([160, 50], c('Dionysus', 'डायनोसिस'), { size: 18, stroke: 3 });
        d.text([160, 100], c('goat song = tragodia', 'बकरों का गीत = ट्रैगोडीया'), { size: 15, at: 0.8 });
        arrow(d, [160, 115], [160, 145], { at: 1.6 });
        d.text([160, 175], c('tragedy', 'ट्रेजिडी'), { size: 20, stroke: 3, at: 2 });
      },
      ['festival', 'tragedy', 'culture'],
    ),
    step(
      'tragedy-comedy',
      c('Tragedy is serious with a sad end. From the 4th century BC stories became happy. This is comedy.', 'त्रासदी गंभीर होती है, अंत दुखद। ईसा पूर्व चौथी शताब्दी से कहानियाँ सुखद होने लगीं। यह हास्य नाटक है।'),
      d => {
        mask(d, [90, 90], 38, 'sad');
        d.text([90, 160], c('tragedy', 'त्रासदी'), { size: 16, stroke: 3, at: 0.6 });
        d.text([90, 182], c('sad end', 'दुखद अंत'), { size: 13, at: 0.9 });
        mask(d, [230, 90], 38, 'happy', { at: 1.2 });
        d.text([230, 160], c('comedy', 'हास्य'), { size: 16, stroke: 3, at: 1.8 });
        d.text([230, 182], c('happy end', 'सुखद अंत'), { size: 13, at: 2.1 });
      },
      ['tragedy', 'mask', 'amusement'],
      {
        question: c('Which mask shows a tragedy?', 'त्रासदी को कौन-सा मुखौटा दिखाता है?'),
        options: [c('The sad mask', 'उदास मुखौटा'), c('The happy mask', 'हँसता मुखौटा')],
        answer: 0,
        why: c('A tragedy is sad, so its mask looks sad.', 'त्रासदी दुखद होती है, इसलिए उसका मुखौटा उदास है।'),
      },
    ),
    step(
      'mask-role',
      c('Greek actors wore masks. A mask helps show the character, not the actor. Sad plays also helped people let out hidden pain.', 'यूनानी कलाकार मुखौटे पहनते थे। मुखौटा पात्र को दिखाता है, कलाकार को नहीं। त्रासदी से दबी पीड़ा भी निकलती थी।'),
      d => {
        ground(d);
        front(d, { at: [100, 196], pose: 'armsOut', height: 110 });
        mask(d, [100, 82], 16, 'sad', { at: 0.4 });
        front(d, { at: [220, 196], pose: 'armsUp', height: 110, start: 0.6 });
        mask(d, [220, 82], 16, 'happy', { at: 1 });
        lbl(d, [160, 36], 'the mask shows the character', 'मुखौटा पात्र दिखाता है', { at: 1.6 });
      },
      ['mask', 'theatre', 'expression'],
    ),
  ],
};

/** A numbered row of steps: badge, picture-word, caption word. */
function stepsList(d: Draw, items: Bi[], y0 = 40, gap = 34): void {
  items.forEach((t, i) => {
    badge(d, [44, y0 + i * gap], i + 1, { at: i * 0.6 });
    d.text([66, y0 + i * gap + 5], t, { size: 14, anchor: 'start', at: 0.3 + i * 0.6 });
  });
}

const halfMask: Lesson = {
  id: 'arts-ch16-half-mask',
  section: 'masks',
  title: c('Make a half mask', 'आधा मुखौटा बनाएँ'),
  steps: [
    step(
      'balance',
      c('Take care with scissors and glue. Use them only with your teacher. First fold the paper in half so both sides of the face match.', 'कैंची और गोंद सावधानी से, शिक्षक की देखरेख में प्रयोग करें। पहले कागज को बीच से मोड़ें ताकि चेहरे के दोनों ओर समान हों।'),
      d => {
        d.rect([100, 50], [220, 190], { stroke: 3 });
        d.line([160, 40], [160, 200], { dash: true, at: 0.8, stroke: 3 });
        d.path([[160, 80], [130, 100], [130, 130], [160, 150]], { at: 1.4 });
        d.path([[160, 80], [190, 100], [190, 130], [160, 150]], { at: 2 });
        lbl(d, [160, 214], 'fold in the middle', 'बीच से मोड़ें', { at: 2.4 });
      },
      ['mask', 'paper', 'face'],
    ),
    step(
      'make',
      c('Draw the eyes and nose. Cut the card to fit your face and make holes near the ears for a ribbon.', 'आँख और नाक बनाएँ। गत्ते को चेहरे के आकार में काटें और रिबन के लिए कान के पास छेद करें।'),
      d => {
        stepsList(d, [c('draw eyes and nose', 'आँख और नाक बनाएँ'), c('cut the card', 'गत्ता काटें'), c('holes near ears', 'कान के पास छेद'), c('bend on table edge', 'मेज़ के किनारे मोड़ें')]);
      },
      ['mask', 'face'],
    ),
    step(
      'decorate',
      c('Decorate your mask with colours, shells, feathers or anything you like. Use paper and glue to add features.', 'अपने मुखौटे को रंगों, सीप, शंख, पंख या अपनी पसंद की वस्तु से सजाएँ। कागज और गोंद से रचनात्मक चीज़ें जोड़ें।'),
      d => {
        mask(d, [160, 100], 56, 'happy');
        thing(d, 'flower', { at: [75, 120], size: 16, start: 1.2 });
        thing(d, 'star', { at: [245, 120], size: 16, start: 1.6 });
        lbl(d, [160, 204], 'decorate', 'सजाएँ', { at: 2 });
      },
      ['mask', 'decoration', 'glue'],
    ),
  ],
};

const fullMask: Lesson = {
  id: 'arts-ch16-full-mask',
  section: 'masks',
  title: c('Make a paper mask on a balloon', 'गुब्बारे पर कागज का मुखौटा'),
  steps: [
    step(
      'layers',
      c('Tear old newspaper into bits. Wet them and press them gently on half of a balloon. Put on layer after layer.', 'पुराने अखबार के टुकड़े फाड़ें। उन्हें गीला करें और गुब्बारे के आधे हिस्से पर धीरे-धीरे लगाएँ। परत पर परत चढ़ाएँ।'),
      d => {
        d.circle([160, 100], 64, { stroke: 3 });
        d.line([160, 164], [160, 190], { at: 0.4 });
        d.path([[100, 100], [120, 62], [160, 48], [200, 62], [220, 100]], { at: 0.8, stroke: 4 });
        d.path([[108, 108], [126, 72], [160, 58], [194, 72], [212, 108]], { at: 1.4, stroke: 4 });
        lbl(d, [160, 214], 'layers of paper', 'कागज की परतें', { at: 2 });
      },
      ['balloons', 'layer', 'paper', 'glue'],
    ),
    step(
      'dry',
      c(`Put on ${FACTS.maskLayers[0]} to ${FACTS.maskLayers[1]} layers. Let it dry fully. It can take about ${FACTS.maskDryDays} days.`, `${FACTS.maskLayers[0]} से ${FACTS.maskLayers[1]} परतें लगाएँ। पूरी तरह सूखने दें। इसमें लगभग ${FACTS.maskDryDays} दिन लग सकते हैं।`),
      d => {
        d.text([160, 80], c(`${FACTS.maskLayers[0]}-${FACTS.maskLayers[1]} layers`, `${FACTS.maskLayers[0]}-${FACTS.maskLayers[1]} परतें`), { size: 20, stroke: 3 });
        d.text([160, 140], c(`about ${FACTS.maskDryDays} days to dry`, `सूखने में लगभग ${FACTS.maskDryDays} दिन`), { size: 18, at: 0.8 });
        thing(d, 'sun', { at: [160, 190], size: 14, start: 1.4 });
      },
      ['layer', 'time', 'paper'],
      {
        question: c('How long can a paper mask take to dry?', 'कागज के मुखौटे को सूखने में कितना समय लग सकता है?'),
        options: [c('About 3 days', 'लगभग 3 दिन'), c('1 minute', '1 मिनट'), c('1 year', '1 वर्ष')],
        answer: 0,
        why: c('Layering and drying takes about three days.', 'परत लगाने और सुखाने में लगभग तीन दिन लगते हैं।'),
      },
    ),
    step(
      'pop',
      c('When fully dry, pop the balloon and take it out. Cut the shape, then paint it for the character and the feeling.', 'पूरी तरह सूखने पर गुब्बारा फोड़कर निकालें। आकार काटें, फिर पात्र और भाव के अनुसार रंग भरें।'),
      d => {
        stepsList(d, [c('pop the balloon', 'गुब्बारा फोड़ें'), c('cut the shape (ask an adult)', 'आकार काटें (बड़ों की मदद)'), c('paint the mask', 'रंग भरें'), c('colours show the feeling', 'रंग भाव दिखाते हैं')]);
      },
      ['mask', 'paint', 'decoration'],
    ),
  ],
};

const group: Lesson = {
  id: 'arts-ch16-mask-group',
  section: 'masks',
  title: c('Group mask activity', 'मुखौटे की सामूहिक गतिविधि'),
  steps: [
    step(
      'plan',
      c('In a group of 3 or 4: pick one ras. Find a design from your local culture. Make a mask of that feeling with it.', '3-4 विद्यार्थियों का समूह: एक रस चुनें। अपनी स्थानीय संस्कृति से कोई डिजाइन पहचानें। उसी से उस भाव का मुखौटा बनाएँ।'),
      d => {
        stepsList(d, [c('pick a ras', 'एक रस चुनें'), c('find a local design', 'स्थानीय डिजाइन चुनें'), c('make the mask', 'मुखौटा बनाएँ')], 60, 44);
        face(d, [250, 100], 26, 'angry', { at: 2 });
      },
      ['mask', 'culture', 'child'],
    ),
    step(
      'example',
      c('Example: a Warli-art design of Maharashtra. The eyebrows and eyes show anger, the Raudra ras.', 'उदाहरण: महाराष्ट्र की वर्ली कला का डिजाइन। भौंह और आँखें क्रोध दिखाती हैं, यह रौद्र रस है।'),
      d => {
        mask(d, [160, 100], 56, 'sad');
        d.line([128, 60], [150, 72], { at: 1, stroke: 4 });
        d.line([192, 60], [170, 72], { at: 1.2, stroke: 4 });
        lbl(d, [160, 200], 'angry eyebrows = Raudra', 'तनी भौंहें = रौद्र', { at: 1.6 });
      },
      ['mask', 'culture', 'expression'],
    ),
  ],
};

export const CHAPTER_16: Chapter = {
  subject: 'arts',
  number: 16,
  topicId: 'class6.arts.16',
  title: { en: 'Unveiling Feelings!', hi: 'भावों का अनावरण!' },
  sections,
  lessons: [theatreClass, hotSeat, together, bhavRas, nine, rasaGame, origin, tools, greek, halfMask, fullMask, group],
};
