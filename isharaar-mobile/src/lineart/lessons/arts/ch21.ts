/**
 * Class 6 Arts, chapter 21: Integration of Art Forms (कला रूपों का एकीकरण). Book: Class_6_Books/Arts/fhkr121.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch21-`. Test: __tests__/lineart/arts/chapter21.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, badge, c, face, lbl } from '@/lineart/gen/arts/ch19-22-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The elements of each art form, from the book's table (तत्व). */
export const ELEMENTS = {
  theatre: { en: ['emotion', 'word', 'rhythm', 'action'], hi: ['भाव', 'शब्द', 'लय', 'क्रिया'] },
  music: { en: ['sound', 'rhythm', 'emotion', 'word'], hi: ['ध्वनि', 'लय', 'भाव', 'शब्द'] },
  dance: { en: ['rhythm', 'movement', 'emotion'], hi: ['लय', 'संचलन', 'भाव'] },
  visual: { en: ['line', 'shape', 'colour', 'texture'], hi: ['रेखा', 'आकार', 'रंग', 'बनावट'] },
} as const;

/** The five elements of nature (पंचतत्व) as the book names them. */
export const PANCHA = [
  { en: 'earth', hi: 'पृथ्वी' },
  { en: 'water', hi: 'जल' },
  { en: 'fire', hi: 'अग्नि' },
  { en: 'air', hi: 'वायु' },
  { en: 'sky', hi: 'आकाश' },
] as const;

/** The five slip categories of the group activity. */
export const SLIP_CATEGORIES = [
  { en: 'Theatre', hi: 'रंगमंच' },
  { en: 'Music', hi: 'संगीत' },
  { en: 'Visual art', hi: 'दृश्यकला' },
  { en: 'Dance', hi: 'नृत्य' },
  { en: 'Values', hi: 'मूल्य' },
] as const;

/** The book's group sizes. */
export const GROUP = { min: 10, max: 12, groups: [2, 3] };

function card(d: Draw, x: number, title: [string, string], words: readonly string[], wordsHi: readonly string[], at: number): void {
  d.rect([x, 120], [x + 62, 200], { at });
  lbl(d, [x + 31, 112], title[0], title[1], { at: at + 0.2, size: 12 });
  words.forEach((w, i) => {
    lbl(d, [x + 31, 140 + i * 15], w, wordsHi[i] ?? w, { at: at + 0.4 + i * 0.15, size: 11 });
  });
}
const four: Lesson = {
  id: 'arts-ch21-four-art-forms',
  section: 'join',
  title: c('Four art forms, one activity', 'चार कला रूप, एक गतिविधि'),
  steps: [
    step(
      'all',
      c('We learned four art forms: theatre, music, dance and visual art. Now we join them in one activity.', 'हमने चार कला रूप सीखे: रंगमंच, संगीत, नृत्य और दृश्य कला। अब इन्हें एक गतिविधि में जोड़ेंगे।'),
      d => {
        thing(d, 'mask', { at: [70, 90], size: 24 });
        thing(d, 'drum', { at: [130, 90], size: 24, start: 0.5 });
        front(d, { at: [200, 120], pose: 'star', height: 70, start: 1 });
        thing(d, 'brush', { at: [260, 90], size: 24, start: 1.5 });
        lbl(d, [70, 150], 'theatre', 'रंगमंच', { at: 0.4, size: 13 });
        lbl(d, [130, 150], 'music', 'संगीत', { at: 0.9, size: 13 });
        lbl(d, [200, 150], 'dance', 'नृत्य', { at: 1.4, size: 13 });
        lbl(d, [260, 150], 'visual art', 'दृश्य कला', { at: 1.9, size: 13 });
        lbl(d, [160, 200], 'one activity', 'एक गतिविधि', { at: 2.4, size: 18 });
      },
      ['theatre', 'music', 'dance', 'visual arts'],
      {
        question: c('Which is NOT one of the four art forms here?', 'इनमें कौन-सा चार कला रूपों में नहीं है?'),
        options: [c('Cooking', 'खाना पकाना'), c('Dance', 'नृत्य'), c('Music', 'संगीत')],
        answer: 0,
        why: c('The four are theatre, music, dance and visual art.', 'चार कला रूप हैं: रंगमंच, संगीत, नृत्य और दृश्य कला।'),
      },
    ),
    step(
      'elements',
      c('Each art form has its own elements. Theatre: emotion, word, rhythm, action. Music: sound, rhythm, emotion, word.', 'हर कला रूप के अपने तत्व हैं। रंगमंच: भाव, शब्द, लय, क्रिया। संगीत: ध्वनि, लय, भाव, शब्द।'),
      d => {
        card(d, 70, ['theatre', 'रंगमंच'], ELEMENTS.theatre.en, ELEMENTS.theatre.hi, 0);
        card(d, 190, ['music', 'संगीत'], ELEMENTS.music.en, ELEMENTS.music.hi, 1);
        thing(d, 'mask', { at: [101, 70], size: 20 });
        thing(d, 'drum', { at: [221, 70], size: 20 });
      },
      ['element', 'form'],
    ),
    step(
      'elements2',
      c('Dance: rhythm, movement, emotion. Visual art: line, shape, colour, texture.', 'नृत्य: लय, संचलन, भाव। दृश्य कला: रेखा, आकार, रंग, बनावट।'),
      d => {
        card(d, 70, ['dance', 'नृत्य'], ELEMENTS.dance.en, ELEMENTS.dance.hi, 0);
        card(d, 190, ['visual art', 'दृश्य कला'], ELEMENTS.visual.en, ELEMENTS.visual.hi, 1);
        front(d, { at: [101, 100], pose: 'star', height: 60 });
        thing(d, 'brush', { at: [221, 70], size: 20 });
      },
      ['element', 'form', 'visual arts'],
      {
        question: c('Which element belongs to visual art?', 'कौन-सा तत्व दृश्य कला का है?'),
        options: [c('Colour', 'रंग'), c('Rhythm', 'लय'), c('Sound', 'ध्वनि')],
        answer: 0,
        why: c('Visual art uses line, shape, colour and texture.', 'दृश्य कला में रेखा, आकार, रंग और बनावट होते हैं।'),
      },
    ),
  ],
};

const story: Lesson = {
  id: 'arts-ch21-seal-story',
  section: 'join',
  title: c('The story of the seal', 'मुहर की कहानी'),
  steps: [
    step(
      'find',
      c('Two friends play at the edge of a forest. They find a mysterious seal with a secret puzzle.', 'दो मित्र जंगल के किनारे खेल रहे थे। उन्हें एक रहस्यमयी मुहर मिलती है, जिसमें गुप्त पहेली है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [50, 196], size: 30 });
        thing(d, 'tree', { at: [100, 196], size: 26 });
        person(d, { at: [180, 196], pose: 'point', look: 'boy', height: 100, start: 0.6 });
        person(d, { at: [240, 196], pose: 'stand', look: 'girl', height: 90, facing: 'left', start: 1 });
        thing(d, 'seal', { at: [210, 110], size: 18, start: 1.6 });
      },
      ['village', 'forest'],
    ),
    step(
      'lost',
      c('They go on a journey to solve the puzzle. They find no answer and get lost in the forest.', 'पहेली हल करने वे यात्रा पर निकलते हैं। उन्हें हल नहीं मिलता और वे जंगल में खो जाते हैं।'),
      d => {
        d.path([[40, 180], [90, 130], [140, 170], [190, 100], [150, 70], [220, 60]], { role: 'accent', dash: true, dur: 2 });
        thing(d, 'tree', { at: [250, 190], size: 26, start: 1 });
        thing(d, 'tree', { at: [60, 90], size: 22, start: 1.2 });
        lbl(d, [250, 85], '?', '?', { at: 2, size: 36 });
      },
      ['problem', 'forest'],
    ),
    step(
      'dance',
      c('They see tribal people dancing before their god. The two friends are caught and taken to the village. They are very scared.', 'उन्हें जनजाति के लोग अपने देवता के आगे नाचते दिखते हैं। दोनों पकड़े जाते हैं और गाँव ले जाए जाते हैं। वे बहुत डर जाते हैं।'),
      d => {
        front(d, { at: [80, 196], pose: 'armsUp', height: 90 });
        front(d, { at: [140, 196], pose: 'star', height: 90, start: 0.4 });
        front(d, { at: [200, 196], pose: 'armsUp', height: 90, start: 0.8 });
        thing(d, 'drum', { at: [262, 170], size: 20, start: 1.2 });
        face(d, [160, 52], 18, 'scared', { at: 1.6, role: 'accent' });
      },
      ['dance', 'emotion'],
    ),
    step(
      'hut',
      c('As they plan to escape, they see that the huts of the village look just like the seal.', 'भागने की सोचते हैं, तभी देखते हैं कि गाँव की झोपड़ियाँ ठीक उस मुहर जैसी हैं।'),
      d => {
        ground(d);
        thing(d, 'hut', { at: [70, 196], size: 34 });
        thing(d, 'hut', { at: [160, 196], size: 34, start: 0.4 });
        thing(d, 'hut', { at: [250, 196], size: 34, start: 0.8 });
        thing(d, 'seal', { at: [160, 70], size: 20, start: 1.4, role: 'accent' });
        arrow(d, [160, 95], [160, 125], { at: 2, role: 'accent' });
      },
      ['village', 'picture'],
    ),
    step(
      'friends',
      c('They show their seal. The villagers are thrilled and become friends. They worship the earth as God.', 'वे अपनी मुहर दिखाते हैं। गाँव वाले रोमांचित होकर मित्र बन जाते हैं। वे धरती को ईश्वर की तरह पूजते हैं।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'hold', look: 'boy', height: 100 });
        thing(d, 'seal', { at: [140, 120], size: 16, start: 0.6 });
        person(d, { at: [210, 196], pose: 'wave', look: 'adult', height: 110, facing: 'left', start: 1 });
        face(d, [160, 50], 18, 'happy', { at: 1.6, role: 'primary' });
        thing(d, 'globe', { at: [265, 150], size: 20, start: 2 });
      },
      ['village', 'earth', 'forest'],
      {
        question: c('How did the friends win over the villagers?', 'मित्रों ने गाँव वालों का दिल कैसे जीता?'),
        options: [c('They showed the seal', 'उन्होंने मुहर दिखाई'), c('They ran away', 'वे भाग गए')],
        answer: 0,
        why: c('The huts matched the seal, so the villagers trusted them.', 'झोपड़ियाँ मुहर जैसी थीं, इसलिए गाँव वालों ने भरोसा किया।'),
      },
    ),
    step(
      'arts',
      c('See how one story joins all the art forms: a seal (visual art), dance and song, and feelings of joy, surprise and fear (theatre).', 'देखो, एक कहानी में सब कला रूप कैसे जुड़ते हैं: मुहर (दृश्य कला), नृत्य और गीत, आनंद, आश्चर्य और भय के भाव (रंगमंच)।'),
      d => {
        thing(d, 'seal', { at: [60, 90], size: 22 });
        front(d, { at: [135, 125], pose: 'star', height: 70, start: 0.5 });
        thing(d, 'drum', { at: [205, 90], size: 22, start: 1 });
        thing(d, 'mask', { at: [265, 90], size: 22, start: 1.5 });
        lbl(d, [60, 140], 'visual art', 'दृश्य कला', { at: 0.4, size: 12 });
        lbl(d, [135, 140], 'dance', 'नृत्य', { at: 0.9, size: 12 });
        lbl(d, [205, 140], 'song', 'गीत', { at: 1.4, size: 12 });
        lbl(d, [265, 140], 'feelings', 'भाव', { at: 1.9, size: 12 });
      },
      ['visual arts', 'dance', 'music', 'theatre'],
    ),
  ],
};

const panch: Lesson = {
  id: 'arts-ch21-earth-and-water',
  section: 'element',
  title: c('Earth and water', 'धरती और जल'),
  steps: [
    step(
      'five',
      c('Did you know? There are five basic elements in nature: earth, water, fire, air and sky.', 'क्या आप जानते हैं? प्रकृति में पाँच मूल तत्व हैं: पृथ्वी, जल, अग्नि, वायु और आकाश।'),
      d => {
        const names = ['globe', 'water', 'sun', 'cloud', 'star'] as const;
        PANCHA.forEach((p, i) => {
          const x = 52 + i * 54;
          thing(d, names[i] ?? 'star', { at: [x, 100], size: 18, start: i * 0.4 });
          lbl(d, [x, 150], p.en, p.hi, { at: i * 0.4 + 0.2, size: 12 });
        });
      },
      ['earth', 'water', 'element'],
      {
        question: c('Which one is NOT among the five elements?', 'इनमें कौन-सा पाँच तत्वों में नहीं है?'),
        options: [c('Iron', 'लोहा'), c('Water', 'जल'), c('Earth', 'पृथ्वी')],
        answer: 0,
        why: c('The five are earth, water, fire, air and sky.', 'पाँच तत्व हैं: पृथ्वी, जल, अग्नि, वायु और आकाश।'),
      },
    ),
    step(
      'pick',
      c('Pick two elements, earth and water. Choose a place, problem or theme to show through art, such as soil pollution.', 'दो तत्व चुनो: पृथ्वी और जल। कोई स्थान, समस्या या विषय चुनो, जैसे मिट्टी प्रदूषण।'),
      d => {
        thing(d, 'globe', { at: [90, 100], size: 28 });
        thing(d, 'water', { at: [230, 100], size: 28, start: 0.6 });
        lbl(d, [90, 150], 'earth', 'पृथ्वी', { at: 1, size: 16 });
        lbl(d, [230, 150], 'water', 'जल', { at: 1.4, size: 16 });
        lbl(d, [160, 200], 'soil pollution', 'मिट्टी प्रदूषण', { at: 1.8, size: 16 });
      },
      ['theme', 'soil pollution', 'water'],
    ),
    step(
      'ideas',
      c('Show your idea through art. A poster, a song with strong words and music, a dance, or a short play.', 'अपना विचार कला से दिखाओ। पोस्टर, प्रेरणादायक बोल और धुन का गीत, नृत्य या छोटा नाटक।'),
      d => {
        thing(d, 'paper', { at: [60, 100], size: 22 });
        thing(d, 'drum', { at: [130, 100], size: 22, start: 0.5 });
        front(d, { at: [200, 135], pose: 'tree', height: 70, start: 1 });
        thing(d, 'mask', { at: [265, 100], size: 22, start: 1.5 });
        lbl(d, [60, 150], 'poster', 'पोस्टर', { at: 0.4, size: 13 });
        lbl(d, [130, 150], 'song', 'गीत', { at: 0.9, size: 13 });
        lbl(d, [200, 150], 'dance', 'नृत्य', { at: 1.4, size: 13 });
        lbl(d, [265, 150], 'play', 'नाटक', { at: 1.9, size: 13 });
      },
      ['soil pollution', 'creation', 'theme'],
    ),
    step(
      'think',
      c('Think of your surroundings. Is the soil good? Where does your drinking water come from? A pond, a lake or a river?', 'अपने परिवेश के बारे में सोचो। क्या मिट्टी अच्छी है? पीने का पानी कहाँ से आता है? तालाब, झील या नदी?'),
      d => {
        thing(d, 'river', { at: [100, 110], size: 40 });
        thing(d, 'mountain', { at: [230, 190], size: 40, start: 0.8 });
        thing(d, 'bucket', { at: [160, 170], size: 18, start: 1.4 });
        lbl(d, [160, 50], 'drinking water?', 'पीने का पानी?', { at: 1.8, size: 18 });
      },
      ['drinking water', 'water', 'problem'],
    ),
  ],
};

const group: Lesson = {
  id: 'arts-ch21-group-activity',
  section: 'activity',
  title: c('Group activity with slips', 'पर्चियों वाली समूह गतिविधि'),
  steps: [
    step(
      'slips',
      c('Make five groups of paper slips. Each group is for one art form. Use the activity table.', 'कागज के पर्चों से पाँच श्रेणियाँ बनाओ। हर श्रेणी एक कला रूप की है। गतिविधि तालिका का उपयोग करो।'),
      d => {
        SLIP_CATEGORIES.forEach((s, i) => {
          const x = 30 + i * 52;
          d.rect([x, 90], [x + 46, 160], { at: i * 0.4 });
          lbl(d, [x + 23, 130], s.en, s.hi, { at: i * 0.4 + 0.2, size: 11 });
        });
        lbl(d, [160, 200], '5 categories', '5 श्रेणियाँ', { at: 2.2, size: 16 });
      },
      ['group', 'values'],
    ),
    step(
      'teams',
      c('Divide the class into two or three groups of 10 to 12 students. Each group picks Earth or Water as its field.', 'कक्षा को 10 से 12 विद्यार्थियों के दो या तीन समूहों में बाँटो। हर समूह पृथ्वी या जल चुने।'),
      d => {
        const xs = [70, 160, 250];
        xs.forEach((x, i) => {
          d.circle([x, 110], 38, { at: i * 0.5 });
          lbl(d, [x, 116], i === 1 ? 'Water' : 'Earth', i === 1 ? 'जल' : 'पृथ्वी', { at: i * 0.5 + 0.3, size: 14 });
          lbl(d, [x, 170], '10 to 12', '10 से 12', { at: i * 0.5 + 0.5, size: 12 });
        });
      },
      ['group', 'team', 'earth'],
      {
        question: c('How many students are in one group?', 'एक समूह में कितने विद्यार्थी होते हैं?'),
        options: [c('10 to 12', '10 से 12'), c('2 to 3', '2 से 3'), c('20 to 25', '20 से 25')],
        answer: 0,
        why: c('The book says groups of 10 to 12 students.', 'पुस्तक में 10 से 12 विद्यार्थियों के समूह कहे हैं।'),
      },
    ),
    step(
      'draw',
      c('One person from each group comes forward and picks one slip from each category.', 'हर समूह का एक प्रतिनिधि आगे आकर हर श्रेणी में से एक पर्ची चुनता है।'),
      d => {
        person(d, { at: [70, 196], pose: 'point', look: 'girl', height: 100 });
        SLIP_CATEGORIES.forEach((s, i) => {
          const x = 140 + i * 30;
          d.rect([x, 90], [x + 24, 130], { at: 0.6 + i * 0.3 });
          lbl(d, [x + 12, 150 + (i % 2) * 18], s.en, s.hi, { at: 0.8 + i * 0.3, size: 11 });
        });
      },
      ['group', 'individual'],
    ),
    step(
      'make',
      c('Now sit with your group and make one project that joins all the art forms. Show it to the class.', 'अब समूह के साथ बैठकर एक परियोजना बनाओ जिसमें सभी कला रूप हों। उसे कक्षा को दिखाओ।'),
      d => {
        for (let i = 0; i < 4; i += 1) {
          const x = 70 + i * 60;
          d.circle([x, 90], 10, { at: i * 0.2 });
          arrow(d, [x, 106], [160, 150], { at: 0.8 + i * 0.2, role: 'grid' });
        }
        d.rect([110, 150], [210, 190], { at: 1.8, role: 'primary', stroke: 4 });
        lbl(d, [160, 176], 'one project', 'एक परियोजना', { at: 2.2, size: 14 });
      },
      ['group', 'creation', 'visual arts'],
    ),
  ],
};

const valuesLesson: Lesson = {
  id: 'arts-ch21-values',
  section: 'activity',
  title: c('Values and ideas', 'मूल्य और विचार'),
  steps: [
    step(
      'values',
      c('The Values slips give a theme to join all the art forms: sustainability, cultural sensitivity, selfless action and cleanliness.', 'मूल्य की पर्चियाँ सब कला रूपों को जोड़ने का विषय देती हैं: वहनीयता, सांस्कृतिक संवेदना, नि:स्वार्थ कार्य और स्वच्छता।'),
      d => {
        const v = [c('sustainability', 'वहनीयता'), c('cultural sensitivity', 'सांस्कृतिक संवेदना'), c('selfless action', 'नि:स्वार्थ कार्य'), c('cleanliness', 'स्वच्छता')];
        v.forEach((n, i) => {
          const x = 35 + (i % 2) * 130;
          const y = 50 + Math.floor(i / 2) * 70;
          d.rect([x, y], [x + 120, y + 50], { at: i * 0.5 });
          badge(d, [x + 14, y + 14], i + 1, { at: i * 0.5 });
          lbl(d, [x + 62, y + 36], n.en, n.hi, { at: i * 0.5 + 0.2, size: 11 });
        });
      },
      ['values', 'theme'],
    ),
    step(
      'ideas',
      c('Ideas from the table: make a mask with clay or water colours, use natural colours, find a folk dance of earth or water, make a song from things around you.', 'तालिका के विचार: मिट्टी या पानी के रंग से मुखौटा बनाओ, प्राकृतिक रंग लो, धरती या जल का लोक नृत्य खोजो, आस-पास की चीज़ों से गीत बनाओ।'),
      d => {
        thing(d, 'mask', { at: [70, 100], size: 24 });
        thing(d, 'palette', { at: [135, 100], size: 24, start: 0.5 });
        front(d, { at: [205, 135], pose: 'sideBend', height: 70, start: 1 });
        thing(d, 'bottle', { at: [265, 100], size: 24, start: 1.5 });
        lbl(d, [70, 150], 'mask', 'मुखौटा', { at: 0.4, size: 12 });
        lbl(d, [135, 150], 'natural colour', 'प्राकृतिक रंग', { at: 0.9, size: 11 });
        lbl(d, [205, 150], 'folk dance', 'लोक नृत्य', { at: 1.4, size: 12 });
        lbl(d, [265, 150], 'sound from waste', 'रद्दी से ध्वनि', { at: 1.9, size: 11 });
      },
      ['natural', 'mask', 'creation'],
    ),
  ],
};

export const CHAPTER_21: Chapter = {
  subject: 'arts',
  number: 21,
  topicId: 'class6.arts.21',
  title: { en: 'Integration of Art Forms', hi: 'कला रूपों का एकीकरण' },
  sections: [
    { id: 'join', title: c('Joining the art forms', 'कला रूपों को जोड़ना'), ref: '21' },
    { id: 'element', title: c('Earth and water', 'धरती और जल'), ref: '21' },
    { id: 'activity', title: c('Activities', 'गतिविधियाँ'), ref: '21' },
  ],
  lessons: [four, story, panch, group, valuesLesson],
};
