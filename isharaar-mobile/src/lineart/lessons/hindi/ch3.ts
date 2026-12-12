/**
 * Class 6 Hindi, chapter 3: The First Drop (पहली बूँद). Book: Class_6_Books/Hindi/fhml103.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch3-`. Test: __tests__/lineart/hindi/chapter3.test.ts.
 * A poem by Gopalkrishna Kaul: the pictures retell it in our own words (at most a line is quoted).
 */
import { glyph, ground, person, thing, arc, type Glyph } from '@/lineart/gen/figures';
import { arrow, b, card, lab } from '@/lineart/gen/hindi/ch1-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** A small sprout: a stem and two leaves. */
const sprout: Glyph = p => {
  p.line([[0, 1], [0, -0.2]], 'primary', 3);
  p.line([[0, 0], [-0.7, -0.4], [-0.1, -0.5]], 'primary', 3);
  p.line([[0, -0.2], [0.7, -0.7], [0.1, -0.8]], 'primary', 3);
};

/** A lightning zigzag. */
const bolt: Glyph = p => {
  p.line([[0.3, -1], [-0.4, 0.1], [0.1, 0.1], [-0.3, 1]], 'accent', 4);
};

/** A falling drop: a pointed top and a round bottom. */
function drop(d: import('@/lineart/draw').Draw, x: number, y: number, r: number, at = 0, hideAt?: number): void {
  d.poly([[x, y - r * 1.6], [x + r, y], [x + r * 0.6, y + r * 0.8], [x, y + r], [x - r * 0.6, y + r * 0.8], [x - r, y]], { role: 'primary', fill: 'tint', stroke: 2.5, at, hideAt });
}

/** Grass blades along the ground from x0 to x1. */
function grass(d: import('@/lineart/draw').Draw, x0: number, x1: number, y: number, h: number, at = 0): void {
  for (let x = x0; x <= x1; x += 9) {
    d.line([x, y], [x + ((x * 7) % 5) - 2, y - h - ((x * 3) % 6)], { role: 'primary', stroke: 2.5, at });
  }
}

const first: Lesson = {
  id: 'hindi-ch3-first-drop',
  section: 'poem',
  title: b('The first drop falls', 'पहली बूँद आई'),
  steps: [
    step(
      'poet',
      b(
        'The poem is by Gopalkrishna Kaul. He wrote many poems for children about nature and the country.',
        'यह कविता गोपालकृष्ण कौल की है। उन्होंने बच्चों के लिए प्रकृति और देश पर बहुत कविताएँ लिखीं।',
      ),
      d => {
        person(d, { at: [95, 196], pose: 'hold', look: 'adult', height: 115, holding: 'book' });
        d.after(0.6);
        card(d, [220, 80], 130, 44, b('The First Drop', 'पहली बूँद'), { size: 20 });
        lab(d, [220, 130], b('Gopalkrishna Kaul', 'गोपालकृष्ण कौल'), { size: 14 });
        ground(d);
      },
    ),
    step(
      'dry',
      b(
        'It is the first day of the rains (pavas). The earth is dry. A cloud has come.',
        'यह वर्षा ऋतु (पावस) का पहला दिन है। धरती सूखी है। आसमान में बादल आ गया है।',
      ),
      d => {
        thing(d, 'cloud', { at: [160, 50], size: 40 });
        d.line([30, 190], [290, 190], { role: 'ink', stroke: 3 });
        [60, 110, 170, 230].forEach(x => d.path([[x, 190], [x + 8, 198], [x + 2, 204]], { role: 'accent', stroke: 2 }));
        d.after(0.6);
        lab(d, [160, 222], b('dry earth', 'सूखी धरती'), { size: 14 });
      },
      ['cloud'],
    ),
    step(
      'fall',
      b(
        'The first drop falls on the earth like a drop of amrit. A sprout comes out and stretches.',
        'पहली बूँद धरती पर अमृत जैसी गिरी। अंकुर फूट पड़ा और उसने अँगड़ाई ली।',
      ),
      d => {
        thing(d, 'cloud', { at: [160, 46], size: 36 });
        d.line([30, 190], [290, 190], { role: 'ink', stroke: 3 });
        d.at(0.4);
        d.path([[160, 80], [160, 150]], { role: 'primary', dash: true, stroke: 2.5, dur: 1 });
        drop(d, 160, 170, 8, 1.4, 2.4);
        d.at(2.4);
        glyph(d, sprout, { at: [160, 168], size: 24, standing: true });
        lab(d, [160, 222], b('first drop, new life', 'पहली बूँद, नया जीवन'), { size: 14, role: 'primary' });
      },
      ['rain'],
      {
        question: b('Who "stretches into new life" in the poem?', 'कविता में "नव-जीवन की अँगड़ाई" किसने ली?'),
        options: [b('the sprout (ankur)', 'अंकुर'), b('the cloud', 'बादल'), b('the drop', 'बूँद')],
        answer: 0,
        why: b('The sprout comes out of the earth.', 'अंकुर धरती से फूटा है।'),
      },
    ),
    step(
      'doob',
      b(
        'Green doob grass rises and smiles. It looks like fine hair on the earth.',
        'हरी दूब घास उग आई और मुसकाई। वह धरती के रोमों जैसी लगती है।',
      ),
      d => {
        d.line([30, 170], [290, 170], { role: 'ink', stroke: 3 });
        grass(d, 40, 280, 170, 22, 0.3);
        thing(d, 'sun', { at: [160, 70], size: 22, start: 1 });
        lab(d, [160, 210], b('doob = a kind of grass', 'दूब = एक प्रकार की घास'), { size: 14 });
      },
    ),
  ],
};

const sky: Lesson = {
  id: 'hindi-ch3-sky',
  section: 'poem',
  title: b('The sky and the clouds', 'आसमान और बादल'),
  steps: [
    step(
      'sea-up',
      b(
        '"The sea flies in the sky." Really, sea water rises as vapour and becomes clouds.',
        '"आसमान में उड़ता सागर।" सच में समुद्र का जल भाप बनकर ऊपर उठता और बादल बनता है।',
      ),
      d => {
        thing(d, 'cloud', { at: [200, 55], size: 40 });
        [30, 60, 90].forEach(y => d.path([[40, 160 + (y - 30) / 3], [60, 154 + (y - 30) / 3], [80, 160 + (y - 30) / 3], [100, 154 + (y - 30) / 3]], { role: 'primary', stroke: 2.5 }));
        arrow(d, [90, 140], [160, 80], { role: 'accent', stroke: 3, at: 0.5 });
        lab(d, [70, 205], b('sea', 'सागर'), { size: 15 });
        lab(d, [200, 105], b('cloud', 'बादल'), { size: 15 });
      },
      ['ocean', 'cloud'],
    ),
    step(
      'lightning',
      b(
        'Lightning gives the clouds golden wings (swarnim par).',
        'बिजलियाँ बादलों को सुनहरे पंख (स्वर्णिम पर) लगा देती हैं।',
      ),
      d => {
        thing(d, 'cloud', { at: [160, 70], size: 50 });
        d.after(0.5);
        glyph(d, bolt, { at: [110, 140], size: 34 });
        glyph(d, bolt, { at: [210, 140], size: 34 });
        lab(d, [160, 210], b('golden light', 'सुनहरी चमक'), { size: 15, role: 'accent' });
      },
    ),
    step(
      'nagada',
      b(
        'The clouds roar like drums (nagada). They wake the young earth.',
        'बादल नगाड़े की तरह गरजते हैं। वे धरती की जवानी (तरुणाई) को जगाते हैं।',
      ),
      d => {
        thing(d, 'cloud', { at: [110, 60], size: 36 });
        thing(d, 'drum', { at: [210, 140], size: 34 });
        d.after(0.5);
        [0, 1, 2].forEach(i => d.path([[250 + i * 10, 120 - i * 8], [262 + i * 10, 140 - i * 8]], { role: 'accent', stroke: 2.5, at: 0.8 + i * 0.3 }));
        lab(d, [210, 192], b('nagada', 'नगाड़ा'), { size: 15 });
        lab(d, [110, 112], b('thunder', 'गर्जना'), { size: 15, role: 'accent' });
      },
      [],
      {
        question: b('In the poem, who beats the nagada to wake the earth?', 'कविता में धरती को जगाने के लिए नगाड़ा कौन बजाता है?'),
        options: [b('the clouds', 'बादल'), b('the farmers', 'किसान'), b('the birds', 'पक्षी')],
        answer: 0,
        why: b('The thunder of the clouds is the sound of the nagada.', 'बादलों की गर्जना ही नगाड़े की आवाज़ है।'),
      },
    ),
  ],
};

const eyes: Lesson = {
  id: 'hindi-ch3-eyes',
  section: 'poem',
  title: b('Sky like an eye', 'आकाश आँख के समान'),
  steps: [
    step(
      'eye',
      b(
        'The sky is like a blue eye. The dark clouds are like the dark pupil in it.',
        'नीला आकाश नीली आँख जैसा है। उसमें काले बादल आँख की काली पुतली जैसे हैं।',
      ),
      d => {
        d.path(arc([160, 120], 100, 205, 335, 20, 40), { role: 'primary', stroke: 3 });
        d.path(arc([160, 120], 100, 25, 155, 20, 40), { role: 'primary', stroke: 3 });
        d.at(0.5);
        d.circle([160, 120], 26, { role: 'ink', stroke: 3 });
        d.circle([160, 120], 12, { role: 'ink', fill: 'ink' });
        lab(d, [60, 60], b('sky (ambar)', 'अंबर'), { size: 15, role: 'primary' });
        lab(d, [262, 190], b('cloud (jaladhar)', 'जलधर'), { size: 14 });
        arrow(d, [75, 72], [100, 100], { role: 'primary', stroke: 2.5 });
        arrow(d, [225, 175], [175, 135], { role: 'ink', stroke: 2.5 });
      },
      [],
      {
        question: b('In the poem, what are the "black pupils"?', 'कविता में "काली पुतली" क्या है?'),
        options: [b('the clouds', 'बादल'), b('the raindrops', 'बारिश की बूँदें'), b('the old earth', 'वृद्ध धरती')],
        answer: 0,
        why: b('Dark clouds are compared to the pupil of the eye.', 'काले बादलों की तुलना आँख की पुतली से की गई है।'),
      },
    ),
    step(
      'tears',
      b(
        'The clouds cry tears of kindness. These tears quench the old thirst of the earth.',
        'बादल दया के आँसू बहाते हैं। इन आँसुओं से धरती की पुरानी प्यास बुझती है।',
      ),
      d => {
        thing(d, 'cloud', { at: [160, 50], size: 40 });
        [130, 160, 190].forEach((x, i) => {
          d.line([x, 85], [x - 2, 150], { role: 'primary', dash: true, stroke: 2.5, at: 0.4 + i * 0.4 });
        });
        d.line([30, 190], [290, 190], { role: 'ink', stroke: 3 });
        d.after(1.8);
        lab(d, [160, 215], b('thirst quenched', 'प्यास बुझी'), { size: 15, role: 'primary' });
      },
      ['rain', 'tear'],
    ),
    step(
      'green',
      b(
        'The old earth wants to become green and full of crops (shasya-shyamala) again.',
        'बूढ़ी धरती फिर से हरी-भरी (शस्य-श्यामला) बनना चाहती है।',
      ),
      d => {
        d.line([30, 180], [290, 180], { role: 'ink', stroke: 3 });
        grass(d, 40, 280, 180, 24, 0.2);
        glyph(d, sprout, { at: [100, 150], size: 22, standing: true, start: 1 });
        glyph(d, sprout, { at: [220, 150], size: 22, standing: true, start: 1.4 });
        thing(d, 'sun', { at: [160, 60], size: 20 });
        lab(d, [160, 215], b('green again', 'फिर हरी-भरी'), { size: 15, role: 'primary' });
      },
    ),
  ],
};

const words: Lesson = {
  id: 'hindi-ch3-words',
  section: 'words',
  title: b('Words of the poem', 'कविता के शब्द'),
  steps: [
    step(
      'synonyms',
      b(
        'Poem words and the plain words: ambar is the sky, nayan is the eye, ashru is a tear, doob is grass.',
        'कविता के शब्द और सरल शब्द: अंबर यानी आकाश, नयन यानी आँख, अश्रु यानी आँसू, दूब यानी घास।',
      ),
      d => {
        const rows: Array<[string, string, string, string]> = [
          ['ambar', 'अंबर', 'sky', 'आकाश'],
          ['nayan', 'नयन', 'eye', 'आँख'],
          ['ashru', 'अश्रु', 'tear', 'आँसू'],
          ['doob', 'दूब', 'grass', 'घास'],
        ];
        rows.forEach(([e1, h1, e2, h2], i) => {
          const y = 50 + i * 45;
          card(d, [80, y], 100, 32, b(e1, h1), { size: 16, at: i * 0.5 });
          arrow(d, [135, y], [185, y], { role: 'primary', stroke: 2.5, at: i * 0.5 });
          card(d, [240, y], 100, 32, b(e2, h2), { size: 16, role: 'primary', at: i * 0.5 });
        });
      },
      ['tear'],
      {
        question: b('"Ashru" means:', '"अश्रु" का अर्थ है:'),
        options: [b('tear', 'आँसू'), b('sky', 'आकाश'), b('eye', 'आँख')],
        answer: 0,
        why: b('Ashru is another word for tear (aansoo).', 'अश्रु आँसू का समानार्थी शब्द है।'),
      },
    ),
    step(
      'jaladhar',
      b(
        '"Jaladhar" = jal + dhar: that which holds water. Clouds and the sea both hold water.',
        '"जलधर" = जल + धर, यानी जल को धारण करने वाला। बादल और समुद्र दोनों जल धारण करते हैं।',
      ),
      d => {
        card(d, [160, 40], 110, 30, b('jaladhar', 'जलधर'), { size: 18, role: 'accent' });
        card(d, [90, 110], 80, 30, b('jal = water', 'जल = पानी'), { size: 14 });
        card(d, [230, 110], 80, 30, b('dhar = holds', 'धर = धारण'), { size: 14 });
        arrow(d, [140, 58], [100, 94], { role: 'primary', stroke: 2.5 });
        arrow(d, [180, 58], [220, 94], { role: 'primary', stroke: 2.5 });
        d.after(0.5);
        thing(d, 'cloud', { at: [100, 180], size: 24 });
        lab(d, [180, 185], b('or', 'या'), { size: 14 });
        d.path([[215, 180], [235, 174], [255, 180], [275, 174]], { role: 'primary', stroke: 3 });
      },
      ['ocean', 'cloud'],
    ),
    step(
      'dharti',
      b(
        'The earth has other names in the poem: dhara and vasundhara.',
        'कविता में धरती के और नाम भी हैं: धरा और वसुंधरा।',
      ),
      d => {
        thing(d, 'globe', { at: [160, 100], size: 40 });
        card(d, [55, 190], 90, 30, b('dhara', 'धरा'), { size: 17 });
        card(d, [160, 190], 90, 30, b('earth', 'धरती'), { size: 17, role: 'primary' });
        card(d, [265, 190], 100, 30, b('vasundhara', 'वसुंधरा'), { size: 16 });
      },
    ),
  ],
};

const phoot: Lesson = {
  id: 'hindi-ch3-phoot',
  section: 'language',
  title: b('One word, many meanings: phoot', 'शब्द एक, अर्थ अनेक: फूट'),
  steps: [
    step(
      'seed',
      b(
        '"Ankur phoot pada": a sprout breaks out of the earth. Here "phootna" means to sprout.',
        '"अंकुर फूट पड़ा": पौधा धरती से निकल आया। यहाँ "फूटना" का अर्थ अंकुरित होना है।',
      ),
      d => {
        d.line([30, 170], [290, 170], { role: 'ink', stroke: 3 });
        thing(d, 'seed', { at: [100, 160], size: 10 });
        arrow(d, [130, 150], [180, 150], { role: 'accent', stroke: 3 });
        glyph(d, sprout, { at: [230, 148], size: 26, standing: true });
        lab(d, [160, 210], b('seed -> sprout', 'बीज से अंकुर'), { size: 15 });
      },
    ),
    step(
      'pot',
      b(
        '"Ghada phoota": a pot breaks. Here phootna means to break.',
        '"घड़ा फूटा": घड़ा टूट गया। यहाँ फूटना का अर्थ टूटना है।',
      ),
      d => {
        thing(d, 'pot', { at: [100, 120], size: 36 });
        arrow(d, [150, 120], [190, 120], { role: 'accent', stroke: 3 });
        d.poly([[200, 150], [225, 90], [250, 150]], { role: 'ink', stroke: 3 });
        d.poly([[255, 150], [265, 110], [290, 150]], { role: 'ink', stroke: 3 });
        lab(d, [160, 205], b('pot breaks', 'घड़ा टूटा'), { size: 15 });
      },
    ),
    step(
      'split',
      b(
        '"Phoot daalna": to break friendship between people. "Phoot daalo aur raj karo" was a British policy.',
        '"फूट डालना": लोगों में आपसी मेल तोड़ना। "फूट डालो और राज करो" अंग्रेज़ों की नीति थी।',
      ),
      d => {
        person(d, { at: [90, 190], pose: 'stand', look: 'boy', height: 100 });
        person(d, { at: [230, 190], pose: 'stand', look: 'girl', height: 100, facing: 'left' });
        d.after(0.5);
        d.line([160, 60], [160, 190], { role: 'accent', stroke: 5, dash: true });
        lab(d, [160, 215], b('split between people', 'लोगों में फूट'), { size: 15 });
      },
      [],
      {
        question: b('"Phoot daalna" means:', '"फूट डालना" का अर्थ है:'),
        options: [b('to split people apart', 'लोगों में मेल तोड़ना'), b('to plant a sprout', 'अंकुर उगाना'), b('to break a pot', 'घड़ा तोड़ना')],
        answer: 0,
        why: b('Here phoot means a split between people.', 'यहाँ फूट का अर्थ आपसी बिखराव है।'),
      },
    ),
  ],
};

const music: Lesson = {
  id: 'hindi-ch3-nagada',
  section: 'know-more',
  title: b('The nagada and the rainbow', 'नगाड़ा और इंद्रधनुष'),
  steps: [
    step(
      'struck',
      b(
        'Some instruments are played by striking them: dholak, nagada, damru, dafli.',
        'कुछ वाद्य चोट करके बजाए जाते हैं, जैसे ढोलक, नगाड़ा, डमरू, डफली।',
      ),
      d => {
        thing(d, 'drum', { at: [90, 110], size: 30 });
        thing(d, 'tabla', { at: [200, 120], size: 28 });
        d.after(0.5);
        lab(d, [90, 165], b('nagada', 'नगाड़ा'), { size: 15 });
        lab(d, [200, 165], b('dholak', 'ढोलक'), { size: 15 });
        lab(d, [160, 210], b('struck to play', 'चोट करके बजते हैं'), { size: 14, role: 'primary' });
      },
    ),
    step(
      'pair',
      b(
        'A nagada is often played in a pair. One gives a thin sound, the other a thick sound. It is played at folk festivals like Holi.',
        'नगाड़ा अक्सर जोड़े में बजता है। एक की ध्वनि पतली, दूसरे की मोटी। यह होली जैसे लोक उत्सवों में बजता है।',
      ),
      d => {
        thing(d, 'drum', { at: [100, 120], size: 24 });
        thing(d, 'drum', { at: [200, 110], size: 34 });
        lab(d, [100, 165], b('thin sound', 'पतली ध्वनि'), { size: 14 });
        lab(d, [200, 165], b('thick sound', 'मोटी ध्वनि'), { size: 14 });
        lab(d, [160, 210], b('festival music', 'उत्सव का संगीत'), { size: 14, role: 'primary' });
      },
      [],
      {
        question: b('When is a nagada often played?', 'नगाड़ा अक्सर कब बजाया जाता है?'),
        options: [b('at folk festivals like Holi', 'होली जैसे लोक उत्सवों में'), b('only in a classroom', 'केवल कक्षा में'), b('only at night', 'केवल रात में')],
        answer: 0,
        why: b('The book says it is played at folk festivals.', 'पुस्तक में है कि यह लोक उत्सवों में बजता है।'),
      },
    ),
    step(
      'rainbow',
      b(
        'Sometimes raindrops show many colours in the sky. This is an indradhanush (rainbow).',
        'कभी-कभी बारिश की बूँदें आकाश में कई रंग दिखाती हैं। इसे इंद्रधनुष कहते हैं।',
      ),
      d => {
        const rays: Array<[number, boolean]> = [[100, false], [88, true], [76, false], [64, true], [52, false]];
        rays.forEach(([r, dash], i) => {
          const pts: Pt[] = arc([160, 180], r, 180, 360, 24);
          d.path(pts, { role: i % 2 === 0 ? 'primary' : 'accent', dash, stroke: 4, at: i * 0.4 });
        });
        d.after(2);
        thing(d, 'cloud', { at: [60, 60], size: 20 });
        lab(d, [160, 215], b('rainbow = indradhanush', 'इंद्रधनुष'), { size: 15 });
      },
      ['rainbow'],
    ),
  ],
};

export const CHAPTER_3: Chapter = {
  subject: 'hindi',
  number: 3,
  topicId: 'class6.hindi.3',
  title: { en: 'The First Drop', hi: 'पहली बूँद' },
  sections: [
    { id: 'poem', title: b('The poem', 'कविता'), ref: '3' },
    { id: 'words', title: b('Words and meanings', 'शब्द और अर्थ'), ref: '3' },
    { id: 'language', title: b('Language', 'भाषा की बातें'), ref: '3' },
    { id: 'know-more', title: b('Know more', 'इन्हें भी जानें'), ref: '3' },
  ],
  lessons: [first, sky, eyes, words, phoot, music],
};
