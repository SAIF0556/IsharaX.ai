/**
 * Class 6 Hindi, chapter 9: Mother, I Did Not Eat the Butter (मैया मैं नहिं माखन खायो). Book: Class_6_Books/Hindi/fhml109.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch9-`. Test: __tests__/lineart/hindi/chapter9.test.ts.
 *
 * The chapter is one pad (song) by Surdas in Braj bhasha. The lessons follow its lines as scenes, then the
 * rhyme (तुक), the old word forms, and the book's pages on home things, ghee and the measure of time.
 */
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, b, bubble, card, chheeka, lab, matka } from '@/lineart/gen/hindi/ch8-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** Facts the pictures, the checks and the test share. */
export const FACTS = {
  /** One pahar is 3 hours; a day has 8 pahars. */
  pahar: 3,
  perDay: 8,
  /** Krishna says he wandered 4 pahars and came home at dusk; the book asks for the start if he returned at 6. */
  wandered: 4,
  returnHour: 18,
  /** Old (Braj) word and today's Hindi word, as the book's "शब्दों के रूप" page asks. */
  forms: [
    { old: 'परे', now: 'पड़े' },
    { old: 'छोटो', now: 'छोटा' },
    { old: 'बिधि', now: 'विधि' },
    { old: 'भोरी', now: 'भोली' },
    { old: 'कछु', now: 'कुछ' },
    { old: 'लै', now: 'ले' },
    { old: 'नहिं', now: 'नहीं' },
    { old: 'पाछे', now: 'पीछे' },
  ],
  /** End words of the pad's lines that rhyme with the sound -आयो. */
  rhymeEnds: ['पठायो', 'आयो', 'पायो', 'लपटायो', 'पतियायो', 'जायो', 'नचायो', 'लगायो'],
};

/** The hour a pahar begins: pahar 1 starts at 6 in the morning (the book's reading of "दोपहर" at about 12). */
export const pahar = {
  startHour: FACTS.returnHour - FACTS.wandered * FACTS.pahar,
  hours: FACTS.wandered * FACTS.pahar,
};

/** The hour on a 12-hour clock face. */
const clock = (h: number): number => ((h + 11) % 12) + 1;

const SEC = {
  poet: { id: 'poet', title: b('The poet', 'कवि से परिचय'), ref: '9' },
  pad: { id: 'pad', title: b('The pad, line by line', 'पद की पंक्तियाँ'), ref: '9' },
  rhyme: { id: 'rhyme', title: b('Rhyme', 'कविता की रचना: तुक'), ref: '9' },
  words: { id: 'words', title: b('Old words, new words', 'शब्दों के रूप'), ref: '9' },
  home: { id: 'home', title: b('Home, milk and time', 'घर, दूध और समय'), ref: '9' },
};

const poet: Lesson = {
  id: 'hindi-ch9-surdas',
  section: 'poet',
  title: b('Surdas, the poet', 'कवि सूरदास'),
  steps: [
    step(
      'who',
      b('Surdas was a great poet. He lived in the 15th and 16th centuries. He sang songs about Shri Krishna.', 'सूरदास महान कवि थे। वे 15वीं और 16वीं शताब्दी में रहे। वे श्रीकृष्ण के गुण गाते थे।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'sit', look: 'adult', height: 100 });
        thing(d, 'sitar', { at: [190, 160], size: 28 });
        lab(d, [140, 224], b('Surdas', 'सूरदास'));
      },
      ['krishna'],
    ),
    step(
      'braj',
      b('He wrote in Braj bhasha. Most of his poems tell about Krishna’s childhood games.', 'उन्होंने ब्रजभाषा में रचनाएँ कीं। उनकी अधिकतर कविताओं में श्रीकृष्ण की बाल-लीलाओं का वर्णन है।'),
      d => {
        card(d, [100, 80], 140, 40, b('Braj bhasha', 'ब्रजभाषा'), { size: 16 });
        card(d, [100, 140], 140, 40, b('Krishna as a child', 'बालक कृष्ण'), { size: 14, role: 'accent', at: 0.6 });
        arrow(d, [100, 100], [100, 120], { at: 0.6 });
        thing(d, 'ball', { at: [250, 110], size: 22 });
      },
      [],
      {
        question: b('In which language did Surdas write?', 'सूरदास ने किस भाषा में रचना की?'),
        options: [b('Braj bhasha', 'ब्रजभाषा'), b('English', 'अंग्रेज़ी'), b('Assamese', 'असमिया')],
        answer: 0,
        why: b('His poems are in Braj bhasha.', 'उनकी रचनाएँ ब्रजभाषा में हैं।'),
      },
    ),
    step(
      'special',
      b('Surdas could not see. His special strength was his imagination and his skill in making poems. People call him Mahakavi.', 'सूरदास देख नहीं सकते थे। उनकी विशेष क्षमता कल्पना-शक्ति और कविता रचने की कुशलता थी। उन्हें महाकवि कहते हैं।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 105 });
        d.line([135, 130], [140, 196], { stroke: 3 });
        card(d, [235, 90], 120, 40, b('Great poet', 'महाकवि'), { size: 16, role: 'accent' });
        card(d, [235, 145], 120, 40, b('Imagination', 'कल्पना-शक्ति'), { size: 14 });
      },
      [],
    ),
  ],
};

const scene: Lesson = {
  id: 'hindi-ch9-complaint',
  section: 'pad',
  title: b('“I did not eat the butter”', '“मैं नहिं माखन खायो”'),
  steps: [
    step(
      'who',
      b('The pad is Krishna talking to his mother Yashoda. Look at the two people and the pot of butter.', 'यह पद श्रीकृष्ण की अपनी माँ यशोदा से बातचीत है। दोनों को और माखन के मटके को देखो।'),
      d => {
        ground(d);
        person(d, { at: [210, 196], pose: 'hold', look: 'woman', height: 110, facing: 'left' });
        person(d, { at: [95, 196], pose: 'say', look: 'boy', height: 72 });
        glyph(d, matka, { at: [265, 175], size: 18, standing: false });
        lab(d, [95, 224], b('Krishna', 'कृष्ण'));
        lab(d, [210, 224], b('Yashoda', 'यशोदा'));
      },
      ['mother', 'butter'],
    ),
    step(
      'line',
      b('Krishna says: “मैया मैं नहिं माखन खायो।” It means: Mother, I did not eat the butter.', 'कृष्ण कहते हैं: “मैया मैं नहिं माखन खायो।” अर्थात माँ, मैंने माखन नहीं खाया।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'say', look: 'boy', height: 80 });
        person(d, { at: [270, 196], pose: 'stand', look: 'woman', height: 115, facing: 'left' });
        bubble(d, [130, 60], 170, 36, b('I did not eat butter!', 'मैं नहिं माखन खायो!'), [75, 118]);
      },
      ['butter'],
      {
        question: b('What does Krishna say?', 'कृष्ण क्या कहते हैं?'),
        options: [b('I did not eat the butter', 'मैंने माखन नहीं खाया'), b('I ate all the butter', 'मैंने सारा माखन खाया'), b('Give me some butter', 'मुझे माखन दो')],
        answer: 0,
        why: b('The first line says he did not eat it.', 'पहली पंक्ति में वे माखन खाने से मना करते हैं।'),
      },
    ),
  ],
};

const morning: Lesson = {
  id: 'hindi-ch9-morning',
  section: 'pad',
  title: b('Morning with the cows', 'सुबह गायों के पीछे'),
  steps: [
    step(
      'dawn',
      b('“भोर भयो गैयन के पाछे, मधुबन मोहि पठायो।” At dawn Krishna was sent behind the cows to Madhuban, a forest.', '“भोर भयो गैयन के पाछे, मधुबन मोहि पठायो।” सुबह होते ही कृष्ण को गायों के पीछे मधुबन वन भेज दिया गया।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [60, 60], size: 20 });
        animal(d, 'cow', { at: [150, 196], scale: 1.1 });
        animal(d, 'cow', { at: [225, 196], scale: 1.1 });
        person(d, { at: [60, 196], pose: 'walk', look: 'boy', height: 75 });
        lab(d, [60, 224], b('Krishna', 'कृष्ण'), { size: 13 });
        lab(d, [190, 224], b('Madhuban', 'मधुबन'), { size: 13 });
      },
      ['morning', 'cow'],
    ),
    step(
      'day',
      b('He wandered about in Bansivat for four pahars. At evening he came home.', 'वह चार पहर बंसीवट में भटकता रहा। साँझ होने पर घर आया।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [90, 196], size: 45 });
        person(d, { at: [190, 196], pose: 'walk', look: 'boy', height: 75 });
        thing(d, 'house', { at: [275, 196], size: 28 });
        thing(d, 'moon', { at: [250, 50], size: 14 });
        lab(d, [90, 224], b('Bansivat', 'बंसीवट'), { size: 13 });
        lab(d, [275, 224], b('Home', 'घर'), { size: 13 });
      },
      ['evening'],
    ),
  ],
};

const pahars: Lesson = {
  id: 'hindi-ch9-pahar',
  section: 'pad',
  title: b('Measuring time: pahar', 'समय का माप: पहर'),
  steps: [
    step(
      'unit',
      b(`One pahar is ${FACTS.pahar} hours. A day has ${FACTS.perDay} pahars.`, `एक पहर ${FACTS.pahar} घंटे का होता है। एक दिन में ${FACTS.perDay} पहर होते हैं।`),
      d => {
        d.circle([160, 105], 55, { stroke: 3 });
        for (let i = 0; i < FACTS.perDay; i += 1) {
          const a = (i * Math.PI * 2) / FACTS.perDay - Math.PI / 2;
          d.line([160 + 55 * Math.cos(a), 105 + 55 * Math.sin(a)], [160 + 40 * Math.cos(a), 105 + 40 * Math.sin(a)], { stroke: 3, at: i * 0.2 });
        }
        lab(d, [160, 100], b(`${FACTS.perDay} pahars`, `${FACTS.perDay} पहर`), { size: 15 });
        lab(d, [160, 118], b(`1 = ${FACTS.pahar} h`, `1 = ${FACTS.pahar} घंटे`), { size: 13 });
      },
      ['time'],
    ),
    step(
      'four',
      b(`Four pahars are ${pahar.hours} hours. If he came home at 6 in the evening, he left at ${pahar.startHour} in the morning.`, `चार पहर ${pahar.hours} घंटे के होते हैं। शाम 6 बजे लौटा, तो सुबह ${pahar.startHour % 12 === 0 ? 12 : pahar.startHour} बजे निकला होगा।`),
      d => {
        for (let i = 0; i < FACTS.wandered; i += 1) {
          const x = 36 + i * 62;
          d.rect([x, 85], [x + 62, 120], { role: i % 2 ? 'tint' : 'accent', stroke: 2, at: i * 0.5 });
          lab(d, [x + 31, 108], b(String(i + 1), String(i + 1)), { size: 16, at: i * 0.5 });
          lab(d, [x, 150], b(String(clock(pahar.startHour + i * FACTS.pahar)), String(clock(pahar.startHour + i * FACTS.pahar))), { size: 14 });
        }
        lab(d, [284, 150], b(String(clock(FACTS.returnHour)), String(clock(FACTS.returnHour))), { size: 14 });
        lab(d, [160, 60], b('4 pahars', '4 पहर'), { size: 16 });
        lab(d, [60, 180], b('6 am', 'सुबह 6'), { size: 13 });
        lab(d, [260, 180], b('6 pm', 'शाम 6'), { size: 13 });
      },
      ['time', 'morning', 'evening'],
      {
        question: b('How many hours are 4 pahars?', '4 पहर कितने घंटे के होते हैं?'),
        options: [b('12', '12'), b('4', '4'), b('8', '8'), b('24', '24')],
        answer: 0,
        why: b('4 pahars x 3 hours = 12 hours.', '4 पहर x 3 घंटे = 12 घंटे।'),
      },
    ),
    step(
      'noon',
      b('“Dopahar” means “two pahars”. It is about 12 o’clock, when the sun is above the head. “Sanjh” means evening.', '‘दोपहर’ का अर्थ है ‘दो पहर’ का समय। लगभग 12 बजे सूर्य सिर पर होता है। ‘साँझ’ का अर्थ है शाम।'),
      d => {
        thing(d, 'sun', { at: [160, 50], size: 20 });
        ground(d);
        person(d, { at: [160, 196], pose: 'stand', look: 'boy', height: 100 });
        lab(d, [160, 224], b('Dopahar: about 12', 'दोपहर: लगभग 12 बजे'), { size: 14 });
      },
      ['time'],
    ),
  ],
};

const tooSmall: Lesson = {
  id: 'hindi-ch9-too-small',
  section: 'pad',
  title: b('Too small to reach', 'छोटे हाथ, ऊँचा छीका'),
  steps: [
    step(
      'chheeka',
      b('A chheeka is a rope net hung high. Pots of milk and curd are kept in it, so cats and dogs cannot reach them.', 'छीका रस्सी का जाल है जो ऊँचाई पर लटकता है। उसमें दूध-दही रखते हैं ताकि कुत्ते-बिल्ली न पहुँच सकें।'),
      d => {
        d.line([40, 30], [280, 30], { stroke: 3 });
        glyph(d, chheeka, { at: [160, 95], size: 55 });
        lab(d, [160, 200], b('Chheeka', 'छीका'), { size: 16 });
        animal(d, 'cat', { at: [250, 190], scale: 0.9, facing: 'left' });
      },
      [],
    ),
    step(
      'argument',
      b('Krishna argues: “I am a small boy, my arms are short. How could I reach the chheeka?”', 'कृष्ण तर्क देते हैं: “मैं छोटा बालक हूँ, मेरी बाँहें छोटी हैं। छीके तक कैसे पहुँचता?”'),
      d => {
        ground(d);
        glyph(d, chheeka, { at: [210, 95], size: 50 });
        d.line([160, 30], [270, 30], { stroke: 3 });
        person(d, { at: [95, 196], pose: 'armsUp', look: 'boy', height: 72 });
        d.line([105, 110], [190, 105], { dash: true, role: 'accent', stroke: 3 });
        lab(d, [95, 224], b('Too short!', 'हाथ छोटे हैं!'), { size: 14 });
      },
      [],
      {
        question: b('What reason does Krishna give?', 'कृष्ण क्या कारण बताते हैं?'),
        options: [b('My arms are short; the chheeka is high', 'मेरी बाँहें छोटी हैं, छीका ऊँचा है'), b('I was not at home', 'मैं घर पर नहीं था'), b('I do not like butter', 'मुझे माखन पसंद नहीं')],
        answer: 0,
        why: b('A small boy cannot reach the high chheeka.', 'छोटा बालक ऊँचे छीके तक नहीं पहुँच सकता।'),
      },
    ),
  ],
};

const friends: Lesson = {
  id: 'hindi-ch9-friends',
  section: 'pad',
  title: b('The friends and the mother', 'ग्वाल-बाल और माँ'),
  steps: [
    step(
      'gwal',
      b('Krishna says: “The gwal-bal, the cowherd boys, are against me.” They forced butter on his face.', 'कृष्ण कहते हैं: “ग्वाल-बाल मुझसे बैर रखते हैं।” उन्होंने ज़बरदस्ती उसके मुँह पर माखन लगा दिया।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'point', look: 'boy', height: 78 });
        person(d, { at: [135, 196], pose: 'point', look: 'boy', height: 78 });
        person(d, { at: [255, 196], pose: 'stand', look: 'boy', height: 78, facing: 'left' });
        d.circle([252, 126], 5, { role: 'accent', stroke: 3 });
        lab(d, [100, 224], b('Gwal-bal', 'ग्वाल-बाल'), { size: 13 });
        lab(d, [255, 224], b('Krishna', 'कृष्ण'), { size: 13 });
      },
      ['butter'],
    ),
    step(
      'trust',
      b('“तू माता मन की अति भोरी।” Krishna says: Mother, you are very simple-hearted. You believed them.', '“तू माता मन की अति भोरी।” कृष्ण कहते हैं: माँ, तुम बहुत भोली हो। तुमने उनकी बात मान ली।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'say', look: 'boy', height: 76 });
        person(d, { at: [230, 196], pose: 'stand', look: 'woman', height: 115, facing: 'left' });
        bubble(d, [135, 60], 190, 34, b('Mother, you are too trusting', 'माँ, तुम बहुत भोली हो'), [100, 110]);
      },
      ['mother'],
    ),
    step(
      'doubt',
      b('He adds: “Maybe you doubt me in your heart, and think of me as a stranger’s child.”', 'वे कहते हैं: “शायद तुम्हारे मन में कोई भेद है, जो तुमने मुझे पराया समझ लिया।”'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'say', look: 'boy', height: 76 });
        person(d, { at: [230, 196], pose: 'stand', look: 'woman', height: 115, facing: 'left' });
        d.circle([205, 92], 20, { dash: true, stroke: 2 });
        lab(d, [205, 98], b('?', '?'), { size: 22 });
        lab(d, [160, 224], b('“Stranger?”', '“पराया?”'), { size: 14 });
      },
      [],
      {
        question: b('What does Krishna say about his mother?', 'कृष्ण अपनी माँ के बारे में क्या कहते हैं?'),
        options: [b('She is simple and believed them', 'वे भोली हैं, दूसरों की बात मान ली'), b('She is angry', 'वे गुस्सा हैं'), b('She is far away', 'वे दूर हैं')],
        answer: 0,
        why: b('“भोरी” means simple-hearted.', '‘भोरी’ का अर्थ है भोली।'),
      },
    ),
  ],
};

const ending: Lesson = {
  id: 'hindi-ch9-ending',
  section: 'pad',
  title: b('The sweet ending', 'मधुर अंत'),
  steps: [
    step(
      'stick',
      b('Krishna gives back the stick and the little blanket: “You made me dance a lot!”', 'कृष्ण लाठी और छोटा कंबल लौटाते हैं: “तुमने मुझे बहुत नाच नचाया!”'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'hold', look: 'boy', height: 76 });
        d.line([135, 120], [160, 196], { stroke: 4 });
        d.poly([[170, 150], [215, 150], [215, 196], [170, 196]], { role: 'accent', stroke: 3 });
        lab(d, [140, 108], b('Stick', 'लकुटि'), { size: 13 });
        lab(d, [192, 224], b('Blanket', 'कमरिया'), { size: 13 });
      },
      [],
    ),
    step(
      'hug',
      b('Yashoda smiled and hugged him close. Surdas puts his own name in this last line.', 'यशोदा मुसकाईं और उन्हें गले से लगा लिया। कवि ने इस अंतिम पंक्ति में अपना नाम भी दिया है।'),
      d => {
        ground(d);
        person(d, { at: [135, 196], pose: 'stand', look: 'woman', height: 115 });
        person(d, { at: [172, 196], pose: 'stand', look: 'boy', height: 76, facing: 'left' });
        thing(d, 'flower', { at: [250, 120], size: 20 });
        lab(d, [160, 224], b('“Surdas”', '“सूरदास”'), { size: 14 });
      },
      ['happy', 'mother'],
      {
        question: b('How does the pad end?', 'पद का अंत कैसे होता है?'),
        options: [b('Yashoda smiles and hugs Krishna', 'यशोदा मुसकराकर कृष्ण को गले लगाती हैं'), b('Krishna runs away', 'कृष्ण भाग जाते हैं'), b('Yashoda punishes him', 'यशोदा उन्हें सज़ा देती हैं')],
        answer: 0,
        why: b('The last line: she smiled and held him close.', 'अंतिम पंक्ति में वे हँसकर उन्हें गले लगाती हैं।'),
      },
    ),
  ],
};

const rhyme: Lesson = {
  id: 'hindi-ch9-rhyme',
  section: 'rhyme',
  title: b('Rhyme: tuk', 'तुक'),
  steps: [
    step(
      'same',
      b('Look at the end words “पठायो” and “आयो”. Their last sound is the same. This is called tuk, rhyme.', 'अंत के शब्द ‘पठायो’ और ‘आयो’ देखो। उनकी अंतिम ध्वनि एक जैसी है। इसे ‘तुक’ कहते हैं।'),
      d => {
        card(d, [90, 70], 110, 38, b('पठायो', 'पठायो'), { size: 18 });
        card(d, [90, 130], 110, 38, b('आयो', 'आयो'), { size: 18 });
        d.line([200, 70], [235, 100], { stroke: 3, at: 0.8 });
        d.line([200, 130], [235, 100], { stroke: 3, at: 0.8 });
        lab(d, [265, 106], b('Tuk', 'तुक'), { size: 20, at: 1.2 });
      },
      [],
    ),
    step(
      'ends',
      b('In this pad the last word of every line rhymes: पायो, लपटायो, पतियायो, जायो, नचायो, लगायो.', 'इस पद में हर पंक्ति के अंतिम शब्द की तुक मिलती है: पायो, लपटायो, पतियायो, जायो, नचायो, लगायो।'),
      d => {
        FACTS.rhymeEnds.slice(2).forEach((w, i) => {
          const x = 70 + (i % 2) * 130 + (i % 2 ? 20 : 0);
          const y = 55 + Math.floor(i / 2) * 45;
          card(d, [x + 30, y], 110, 32, b(w, w), { size: 16, at: i * 0.3 });
        });
        lab(d, [160, 185], b('all end in -आयो', 'सब -आयो पर खत्म'), { size: 14 });
      },
      [],
      {
        question: b('Which word rhymes with “आयो”?', '‘आयो’ से किस शब्द की तुक मिलती है?'),
        options: [b('पायो', 'पायो'), b('माखन', 'माखन'), b('गैयन', 'गैयन')],
        answer: 0,
        why: b('पायो also ends in -ायो.', '‘पायो’ भी -ायो पर खत्म होता है।'),
      },
    ),
  ],
};

const forms: Lesson = {
  id: 'hindi-ch9-word-forms',
  section: 'words',
  title: b('Words we say differently', 'जो शब्द हम अलग बोलते हैं'),
  steps: [
    step(
      'pachhe',
      b('The pad has old forms. “पाछे” is today’s “पीछे”. We say and write the word a little differently.', 'पद में पुराने रूप हैं। ‘पाछे’ आज का ‘पीछे’ है। हम शब्द थोड़ा अलग बोलते-लिखते हैं।'),
      d => {
        card(d, [90, 100], 110, 40, b('पाछे', 'पाछे'), { size: 18 });
        arrow(d, [150, 100], [190, 100]);
        card(d, [250, 100], 100, 40, b('पीछे', 'पीछे'), { size: 18, role: 'accent' });
        lab(d, [90, 150], b('Braj', 'ब्रज'), { size: 13 });
        lab(d, [250, 150], b('Today', 'आज'), { size: 13 });
      },
      [],
    ),
    step(
      'more',
      b('More pairs: नहिं to नहीं, छोटो to छोटा, कछु to कुछ, लै to ले.', 'और जोड़े: नहिं से नहीं, छोटो से छोटा, कछु से कुछ, लै से ले।'),
      d => {
        const pairs = FACTS.forms.filter(f => ['नहिं', 'छोटो', 'कछु', 'लै'].includes(f.old));
        pairs.forEach((f, i) => {
          const y = 45 + i * 40;
          card(d, [90, y], 100, 32, b(f.old, f.old), { size: 16, at: i * 0.4 });
          arrow(d, [145, y], [175, y], { at: i * 0.4 });
          card(d, [230, y], 100, 32, b(f.now, f.now), { size: 16, role: 'accent', at: i * 0.4 });
        });
      },
      [],
      {
        question: b('What is today’s form of “नहिं”?', '‘नहिं’ का आज का रूप क्या है?'),
        options: [b('नहीं', 'नहीं'), b('नाहि', 'नाहि'), b('नेहि', 'नेहि')],
        answer: 0,
        why: b('“नहिं” is the old way of saying “नहीं”.', '‘नहिं’ पुराना रूप है, आज ‘नहीं’ कहते हैं।'),
      },
    ),
    step(
      'bhori',
      b('“भोरी” means “भोली”. The letters र and ल have changed places. This is called varn-parivartan.', '‘भोरी’ का अर्थ ‘भोली’ है। यहाँ ‘र’ और ‘ल’ बदल गए हैं। इसे वर्ण-परिवर्तन कहते हैं।'),
      d => {
        card(d, [90, 100], 100, 44, b('भोरी', 'भोरी'), { size: 20 });
        card(d, [230, 100], 100, 44, b('भोली', 'भोली'), { size: 20, role: 'accent' });
        d.path([[110, 135], [160, 155], [210, 135]], { stroke: 2, dash: true });
        lab(d, [160, 180], b('र <-> ल', 'र ↔ ल'), { size: 16 });
      },
      [],
    ),
    step(
      'meanings',
      b('Some word meanings: जिय = mind, बहियन = arms, पठायो = sent, बिहँसि = smiled, जानि = knowing.', 'कुछ शब्दों के अर्थ: जिय = मन, बहियन = बाँह, पठायो = भेज दिया, बिहँसि = मुसकाई, जानि = जानकर।'),
      d => {
        const rows: Array<[string, string, string, string]> = [
          ['जिय', 'जिय', 'mind', 'मन'],
          ['बहियन', 'बहियन', 'arms', 'बाँह'],
          ['पठायो', 'पठायो', 'sent', 'भेज दिया'],
          ['बिहँसि', 'बिहँसि', 'smiled', 'मुसकाई'],
        ];
        rows.forEach(([e1, h1, e2, h2], i) => {
          const y = 45 + i * 40;
          card(d, [90, y], 110, 32, b(e1, h1), { size: 16, at: i * 0.4 });
          card(d, [230, y], 110, 32, b(e2, h2), { size: 15, role: 'accent', at: i * 0.4 });
        });
      },
      [],
    ),
  ],
};

const homeAndGhee: Lesson = {
  id: 'hindi-ch9-butter-ghee',
  section: 'home',
  title: b('From milk to ghee', 'दूध से घी'),
  steps: [
    step(
      'steps',
      b('Krishna loved butter. Milk becomes curd, curd gives butter, and butter makes ghee.', 'श्रीकृष्ण को मक्खन बहुत पसंद था। दूध से दही, दही से मक्खन और मक्खन से घी बनता है।'),
      d => {
        const names: Array<[string, string]> = [['Milk', 'दूध'], ['Curd', 'दही'], ['Butter', 'मक्खन'], ['Ghee', 'घी']];
        names.forEach(([en, hi], i) => {
          const x = 45 + i * 77;
          card(d, [x, 100], 66, 40, b(en, hi), { size: 14, at: i * 0.6 });
          if (i < 3) {
            arrow(d, [x + 35, 100], [x + 43, 100], { at: i * 0.6 + 0.4 });
          }
        });
        thing(d, 'glass', { at: [45, 165], size: 14 });
        thing(d, 'bowl', { at: [122, 165], size: 14 });
        glyph(d, matka, { at: [199, 165], size: 14 });
        thing(d, 'pot', { at: [276, 165], size: 14 });
      },
      ['milk', 'curd', 'butter'],
      {
        question: b('What is made from curd?', 'दही से क्या बनता है?'),
        options: [b('Butter', 'मक्खन'), b('Milk', 'दूध'), b('Ghee directly', 'सीधे घी')],
        answer: 0,
        why: b('Curd is churned into butter; butter makes ghee.', 'दही से मक्खन निकलता है; मक्खन से घी बनता है।'),
      },
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  subject: 'hindi',
  number: 9,
  topicId: 'class6.hindi.9',
  title: { en: 'Mother, I Did Not Eat the Butter', hi: 'मैया मैं नहिं माखन खायो' },
  sections: [SEC.poet, SEC.pad, SEC.rhyme, SEC.words, SEC.home],
  lessons: [poet, scene, morning, pahars, tooSmall, friends, ending, rhyme, forms, homeAndGhee],
};
