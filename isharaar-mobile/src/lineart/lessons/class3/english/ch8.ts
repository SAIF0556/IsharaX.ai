/**
 * Picture lessons for Class 3 English, chapter 8: Thank God! (भगवान का शुक्र है!). Book: Santoor, cesa108.pdf.
 * The Jataka tale is retold in our own words; the balance shows why the farmer left the heavy watermelon at home.
 * The listening poem "Aachoo!" is retold as pictures, with the sneeze written in a bubble. The word search grid
 * is our own; each fruit's place is found by code (findWord), checked in the tests.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { bi, card, draw, pic, ringBox, say, spread, w } from '@/lineart/gen/class3/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** A crown on a front-view figure of this height standing at `at`. */
function crown(d: Draw, at: Pt, height: number, t: number): void {
  const top = at[1] - height;
  const x = at[0];
  d.path([[x - 12, top + 2], [x - 12, top - 10], [x - 6, top - 4], [x, top - 12], [x + 6, top - 4], [x + 12, top - 10], [x + 12, top + 2]], { role: 'accent', stroke: 2.5, at: t });
}

/** Grape bunches in a basket. */
function grapeBasket(d: Draw, c: Pt, s: number, at: number): void {
  thing(d, 'basket', { at: c, size: s, start: at });
  draw(d, 'grapes', { at: [c[0] - s * 0.35, c[1] - s * 0.7], size: s * 0.55, start: at + 0.2 });
  draw(d, 'grapes', { at: [c[0] + s * 0.35, c[1] - s * 0.7], size: s * 0.55, start: at + 0.3 });
}

// ---------------------------------------------------------------------------------------------------
// The story.

const farm: Lesson = {
  id: 'c3-english-ch8-farm',
  section: 'story',
  title: bi('The farmer who loved fruit', 'फल पसंद करने वाला किसान'),
  steps: [
    step('grow', bi('Once upon a time, a farmer loved fruit, so he grew many kinds on his land. He worked hard and cared for every tree.', 'एक बार की बात है, एक किसान को फल बहुत पसंद थे। उसने अपनी ज़मीन पर कई तरह के फल उगाए। उसने हर पेड़ की ख़ूब देखभाल की।'), d => {
      ground(d);
      [40, 110, 280].forEach((x, i) => thing(d, 'tree', { at: [x, 196], size: 40, start: i * 0.3 }));
      person(d, { at: [190, 196], pose: 'dig', look: 'adult', height: 120, start: 0.8 });
    }, ['once upon a time', 'farmer', 'fruits', 'grow']),
    step(
      'corner',
      bi('In one small corner of the farm, he grew grapes and watermelons with special care.', 'खेत के एक छोटे कोने में उसने अंगूर और तरबूज़ ख़ास ध्यान से उगाए।'),
      d => {
        ground(d);
        d.path([[30, 196], [30, 120], [150, 120], [150, 196]], { role: 'grid', stroke: 2, dash: true, at: 0 });
        [60, 120].forEach((x, i) => draw(d, 'grapes', { at: [x, 150], size: 18, start: 0.4 + i * 0.2 }));
        [200, 270].forEach((x, i) => draw(d, 'watermelon', { at: [x, 176], size: 26, start: 1 + i * 0.2 }));
        d.text([90, 226], 'grapes', { size: 15, at: 0.6 });
        d.text([235, 226], 'watermelons', { size: 15, at: 1.2 });
      },
      ['grapes', 'watermelon', 'farm'],
      q(bi('What did the farmer grow in the small corner?', 'किसान ने छोटे कोने में क्या उगाया?'), [w('grapes and watermelons'), w('rice and wheat'), w('mangoes and bananas')], 0, bi('He took special care of the grapes and watermelons.', 'उसने अंगूर और तरबूज़ का ख़ास ध्यान रखा।')),
    ),
  ],
};

const choice: Lesson = {
  id: 'c3-english-ch8-choice',
  section: 'story',
  title: bi('A gift for the King', 'राजा के लिए उपहार'),
  steps: [
    step('wife', bi('The fruit is ripe. The farmer wants to give the best fruit to the King. His wife says the watermelons and grapes are the best this year.', 'फल पक गए हैं। किसान राजा को सबसे अच्छा फल देना चाहता है। उसकी पत्नी कहती है कि इस साल तरबूज़ और अंगूर सबसे अच्छे हैं।'), d => {
      ground(d);
      front(d, { at: [70, 196], pose: 'stand', look: 'adult', height: 124, start: 0 });
      front(d, { at: [250, 196], pose: 'wave', look: 'woman', height: 120, start: 0.3 });
      draw(d, 'watermelon', { at: [140, 180], size: 18, start: 0.8 });
      draw(d, 'grapes', { at: [185, 176], size: 14, start: 1 });
      say(d, [220, 40], ['The best fruits are', 'watermelons and grapes.'], [244, 72], { at: 1.4, size: 12 });
    }, ['gift', 'king', 'wife']),
    step(
      'heavy',
      bi('The palace is far away. Watermelons are too heavy to carry so far, so the farmer packs bunches of grapes in a basket.', 'महल बहुत दूर है। तरबूज़ इतनी दूर ले जाने के लिए बहुत भारी हैं, इसलिए किसान अंगूर के गुच्छे टोकरी में रखता है।'),
      d => {
        // A balance: the heavy side goes down.
        d.poly([[150, 200], [170, 200], [160, 120]], { stroke: 3, at: 0 });
        const mv = { at: 1, dur: 1, rotate: { c: [160, 120] as Pt, deg: -14 } };
        d.line([70, 120], [250, 120], { stroke: 4, at: 0.2, move: mv });
        d.path([[70, 120], [70, 150]], { stroke: 2, at: 0.3, move: mv });
        d.path([[250, 120], [250, 150]], { stroke: 2, at: 0.3, move: mv });
        draw(d, 'watermelon', { at: [70, 140], size: 22, start: 0.5, move: mv });
        draw(d, 'grapes', { at: [250, 136], size: 16, start: 0.6, move: mv });
        d.text([70, 214], 'heavy', { size: 16, role: 'accent', at: 2 });
        d.text([250, 214], 'light', { size: 16, role: 'accent', at: 2.2 });
      },
      ['heavy', 'light', 'journey', 'basket'],
      q(bi('Why does the farmer take grapes, not watermelons?', 'किसान तरबूज़ नहीं, अंगूर क्यों ले जाता है?'), [w('Watermelons are too heavy.'), w('He has no watermelons.'), w('The King dislikes watermelons.')], 0, bi('It is a long journey, and grapes are light.', 'रास्ता लंबा है और अंगूर हल्के हैं।')),
    ),
  ],
};

function palace(d: Draw, at: number): void {
  d.rect([180, 90], [310, 196], { stroke: 3, at });
  [205, 245, 285].forEach((x, i) => d.path(Array.from({ length: 9 }, (_, k) => [x + 16 * Math.cos(Math.PI + (k / 8) * Math.PI), 90 + 16 * Math.sin(Math.PI + (k / 8) * Math.PI)] as Pt), { stroke: 3, at: at + 0.2 + i * 0.1 }));
  d.path([[230, 196], [230, 150], [245, 136], [260, 150], [260, 196]], { stroke: 3, at: at + 0.5 });
}

const palaceLesson: Lesson = {
  id: 'c3-english-ch8-palace',
  section: 'story',
  title: bi('At the palace', 'महल में'),
  steps: [
    step('guard', bi('The farmer walks a long way to the palace. He tells the guard he has a gift for the King.', 'किसान लंबा रास्ता चलकर महल पहुँचता है। वह पहरेदार को बताता है कि वह राजा के लिए उपहार लाया है।'), d => {
      ground(d);
      palace(d, 0);
      person(d, { at: [60, 196], pose: 'walk', look: 'adult', height: 110, start: 0.6, holding: 'basket' });
      front(d, { at: [160, 196], pose: 'stand', look: 'adult', height: 110, start: 1 });
      d.line([176, 90], [176, 196], { stroke: 3, at: 1.2 });
      d.text([160, 226], 'guard', { size: 14, at: 1.3 });
    }, ['journey', 'guard', 'gift']),
    step(
      'garden',
      bi('The guard leads him to the royal garden. The King is playing with the princess, so the farmer quietly puts down the basket and sits.', 'पहरेदार उसे शाही बगीचे में ले जाता है। राजा राजकुमारी के साथ खेल रहे हैं, इसलिए किसान चुपचाप टोकरी रखकर बैठ जाता है।'),
      d => {
        ground(d);
        thing(d, 'tree', { at: [290, 196], size: 36, start: 0 });
        front(d, { at: [190, 196], pose: 'armsOut', look: 'adult', height: 124, start: 0.2 });
        crown(d, [190, 196], 124, 0.5);
        front(d, { at: [240, 196], pose: 'wave', look: 'girl', height: 80, start: 0.4 });
        front(d, { at: [60, 196], pose: 'sitCrossed', look: 'adult', height: 110, start: 0.8 });
        grapeBasket(d, [110, 184], 18, 1.2);
      },
      ['garden', 'king', 'basket'],
      q(bi('What is the King doing when the farmer arrives?', 'किसान के पहुँचने पर राजा क्या कर रहे हैं?'), [w('playing with the princess'), w('sleeping'), w('eating dinner')], 0, bi('The King is playing in the royal garden.', 'राजा शाही बगीचे में खेल रहे हैं।')),
    ),
  ],
};

const thankGod: Lesson = {
  id: 'c3-english-ch8-thank-god',
  section: 'story',
  title: bi('Thank God!', 'भगवान का शुक्र है!'),
  steps: [
    step('throw', bi('The King rests and eats a grape. Still feeling playful, he throws a grape at the farmer. It hits his forehead.', 'राजा आराम करते हैं और एक अंगूर खाते हैं। खेल के मूड में वे एक अंगूर किसान पर फेंकते हैं। वह उसके माथे पर लगता है।'), d => {
      ground(d);
      person(d, { at: [80, 196], pose: 'throw', look: 'adult', height: 124, start: 0 });
      crown(d, [88, 196], 138, 0.2);
      grapeBasket(d, [30, 186], 14, 0.3);
      person(d, { at: [250, 196], pose: 'stand', look: 'adult', height: 116, facing: 'left', start: 0.4 });
      d.dot([[110, 96], [170, 70], [236, 92]], { role: 'accent', at: 1, dur: 1 });
    }, ['king', 'throw', 'forehead']),
    step('again', bi('"Thank God!" says the farmer. The King is surprised and throws another grape. "Thank God! I am lucky!" says the farmer again.', '"भगवान का शुक्र है!" किसान कहता है। राजा हैरान होकर एक और अंगूर फेंकते हैं। "भगवान का शुक्र है! मैं भाग्यशाली हूँ!" किसान फिर कहता है।'), d => {
      ground(d);
      front(d, { at: [80, 196], pose: 'stand', look: 'adult', height: 124, start: 0 });
      crown(d, [80, 196], 124, 0.2);
      front(d, { at: [250, 196], pose: 'namaste', look: 'adult', height: 116, start: 0.3 });
      say(d, [232, 36], ['Thank God!'], [246, 70], { at: 0.8 });
      d.text([80, 50], '?', { size: 26, role: 'accent', at: 1.6 });
    }, ['god', 'again']),
    step(
      'why',
      bi('"Why thank God when I throw grapes at you?" asks the King. The farmer smiles. "Imagine if I had brought you watermelons!"', '"मैं तुम पर अंगूर फेंक रहा हूँ, फिर भगवान का शुक्र क्यों?" राजा पूछते हैं। किसान मुस्कुराता है, "सोचिए, अगर मैं तरबूज़ लाया होता!"'),
      d => {
        draw(d, 'grapes', { at: [70, 110], size: 26, start: 0 });
        d.text([70, 170], 'a grape: small', { size: 14, at: 0.4 });
        draw(d, 'watermelon', { at: [230, 110], size: 52, start: 0.8 });
        d.text([230, 196], 'a watermelon: ouch!', { size: 14, role: 'accent', at: 1.2 });
      },
      ['watermelon', 'grapes'],
      q(bi('Why did the farmer say "Thank God"?', 'किसान ने "भगवान का शुक्र है" क्यों कहा?'), [w('He did not bring watermelons.'), w('He liked the taste.'), w('The King gave him gold.')], 0, bi('A grape does not hurt. A watermelon would!', 'अंगूर से चोट नहीं लगती, तरबूज़ से लगती!')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// New words, opposites, is and are.

const newWords: Lesson = {
  id: 'c3-english-ch8-new-words',
  section: 'words',
  title: bi('New words and sight words', 'नए शब्द और पहचान वाले शब्द'),
  steps: [
    step('meanings', bi('journey: a long trip. guard: a person who keeps a place safe. royal: of a king or queen. wise: clever and sensible.', 'journey: लंबी यात्रा। guard: जगह की रखवाली करने वाला। royal: राजा-रानी का। wise: समझदार।'), d => {
      [['journey', 50], ['guard', 100], ['royal', 150], ['wise', 200]].forEach(([t, y], i) => card(d, [90, Number(y)], String(t), { size: 16, role: 'accent', at: i * 0.5 }));
      person(d, { at: [200, 90], pose: 'walk', look: 'adult', height: 60, start: 0.3 });
      front(d, { at: [260, 120], pose: 'stand', look: 'adult', height: 60, start: 0.8 });
      crown(d, [200, 210], 60, 1.2);
      front(d, { at: [200, 210], pose: 'stand', look: 'adult', height: 60, start: 1.1 });
    }, ['journey', 'guard']),
    step(
      'popped',
      bi('popped: put in quickly. The King popped a grape into his mouth. Sight words: grow, kept, front, again.', 'popped: झट से डाला। राजा ने एक अंगूर झट से मुँह में डाला। पहचान वाले शब्द: grow, kept, front, again।'),
      d => {
        ['grow', 'kept', 'front', 'again'].forEach((t, i) => card(d, [spread(4, 74)[i] ?? 160, 190], t, { size: 16, at: 1 + i * 0.3 }));
        front(d, { at: [160, 160], pose: 'stand', look: 'adult', height: 110, start: 0 });
        d.dot([[220, 40], [190, 50], [166, 62]], { role: 'accent', at: 0.4, dur: 0.6 });
      },
      ['grow'],
      q(bi('The farmer was clever and sensible. He was ___.', 'किसान चतुर और समझदार था। वह ___ था।'), [w('wise'), w('royal'), w('heavy')], 0, bi('wise means clever and sensible.', 'wise यानी समझदार।')),
    ),
  ],
};

export const OPPOSITES: ReadonlyArray<readonly [string, string, string, string]> = [
  ['heavy', 'watermelon', 'light', 'grapes'],
  ['thick', 'book', 'thin', 'book'],
  ['long', 'journey', 'short', 'journey'],
  ['soft', 'cotton', 'hard', 'rock'],
  ['slow', 'tortoise', 'fast', 'rabbit'],
];

const opposites: Lesson = {
  id: 'c3-english-ch8-opposites',
  section: 'grammar',
  title: bi('Opposites', 'विलोम शब्द'),
  steps: [
    step('books', bi('heavy and light are opposites. So are thick and thin: a thick book, a thin book.', 'heavy और light उलटे अर्थ वाले हैं। thick और thin भी: मोटी किताब, पतली किताब।'), d => {
      d.rect([50, 80], [130, 150], { stroke: 3, fill: 'tint', at: 0 });
      [92, 104, 116].forEach(y => d.line([50, y + 30], [130, y + 30], { role: 'grid', stroke: 1, at: 0.2 }));
      d.rect([190, 120], [270, 150], { stroke: 3, fill: 'tint', at: 0.6 });
      d.text([90, 190], 'thick book', { size: 16, role: 'accent', at: 0.4 });
      d.text([230, 190], 'thin book', { size: 16, role: 'accent', at: 0.8 });
    }, ['thin', 'book']),
    step('more', bi('a long journey, a short journey; soft cotton, a hard rock; a slow tortoise, a fast rabbit.', 'लंबी यात्रा, छोटी यात्रा; मुलायम रुई, कठोर चट्टान; धीमा कछुआ, तेज़ ख़रगोश।'), d => {
      OPPOSITES.slice(2).forEach(([a, x, b, y], i) => {
        const yy = 50 + i * 64;
        d.text([90, yy], `${a} ${x}`, { size: 16, at: i * 0.6 });
        d.line([150, yy - 6], [170, yy - 6], { role: 'grid', stroke: 2, at: i * 0.6 + 0.2 });
        d.text([230, yy], `${b} ${y}`, { size: 16, role: 'accent', at: i * 0.6 + 0.3 });
      });
    }, ['long', 'short', 'soft', 'hard', 'slow', 'fast']),
    step(
      'race',
      bi('The tortoise is slow. The rabbit is fast.', 'कछुआ धीमा है। ख़रगोश तेज़ है।'),
      d => {
        ground(d);
        draw(d, 'tortoise', { at: [60, 196], size: 28, start: 0, move: { at: 0.6, dur: 3, translate: [24, 0] } });
        d.text([70, 226], 'slow', { size: 15, role: 'accent', at: 0.4 });
        draw(d, 'rabbit', { at: [170, 196], size: 24, start: 0.4, move: { at: 0.6, dur: 1.2, translate: [110, 0] } });
        d.text([230, 226], 'fast', { size: 15, role: 'accent', at: 0.8 });
      },
      ['tortoise', 'slow', 'fast'],
      q(bi('What is the opposite of long?', 'long का उलटा क्या है?'), [w('short'), w('thin'), w('soft')], 0, bi('A long journey and a short journey are opposites.', 'लंबी और छोटी यात्रा उलटी हैं।')),
    ),
  ],
};

/** is for one thing, are for more than one. */
export const isAre = (count: number): 'is' | 'are' => (count === 1 ? 'is' : 'are');
export const IS_ARE: ReadonlyArray<{ sentence: string; count: number }> = [
  { sentence: 'There ___ animals in the jungle.', count: 2 },
  { sentence: 'The table ___ made of wood.', count: 1 },
  { sentence: 'These mangoes ___ sweet.', count: 2 },
  { sentence: 'Raghuram ___ a tall boy.', count: 1 },
  { sentence: 'The toys ___ on the shelf.', count: 2 },
  { sentence: 'The book ___ on the table.', count: 1 },
];

const isAreLesson: Lesson = {
  id: 'c3-english-ch8-is-are',
  section: 'grammar',
  title: bi('is and are', 'is और are'),
  steps: [
    step('one-many', bi(`One ball: the ball ${isAre(1)} round. Many tables: the tables ${isAre(3)} brown.`, `एक गेंद: the ball ${isAre(1)} round। कई मेज़ें: the tables ${isAre(3)} brown।`), d => {
      thing(d, 'ball', { at: [70, 110], size: 30, start: 0 });
      d.text([70, 180], `The ball ${isAre(1)} round.`, { size: 15, at: 0.4 });
      [190, 240, 290].forEach((x, i) => {
        d.rect([x - 20, 100], [x + 20, 106], { stroke: 3, at: 0.8 + i * 0.2 });
        d.line([x - 16, 106], [x - 16, 140], { stroke: 2.5, at: 0.8 + i * 0.2 });
        d.line([x + 16, 106], [x + 16, 140], { stroke: 2.5, at: 0.8 + i * 0.2 });
      });
      d.text([240, 180], `The tables ${isAre(3)} brown.`, { size: 15, at: 1.6 });
    }, ['ball', 'round']),
    step(
      'practise',
      bi('Use is for one person or thing. Use are for more than one: the mangoes are sweet; the book is on the table.', 'एक के लिए is, एक से ज़्यादा के लिए are: the mangoes are sweet; the book is on the table।'),
      d => {
        IS_ARE.slice(1, 5).forEach((r, i) => {
          const y = 40 + i * 48;
          d.text([30, y], r.sentence.replace('___', isAre(r.count)), { size: 15, anchor: 'start', at: i * 0.5 });
          card(d, [290, y - 5], isAre(r.count), { size: 14, role: 'accent', at: i * 0.5 + 0.2 });
        });
      },
      ['mango', 'sweet'],
      q(bi('The car ___ on the road.', 'The car ___ on the road. (is या are?)'), [w('is'), w('are')], 0, bi('One car, so we use is.', 'एक कार, इसलिए is।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// The listening poem "Aachoo!", retold as pictures.

const aachoo: Lesson = {
  id: 'c3-english-ch8-aachoo',
  section: 'rhyme',
  title: bi('Poem: Aachoo!', 'कविता: आछू!'),
  steps: [
    step('cold', bi('A huge elephant catches a huge cold. It goes to a shop to buy a handkerchief.', 'एक बहुत बड़े हाथी को बहुत ज़ोर का ज़ुकाम हो जाता है। वह रुमाल ख़रीदने दुकान जाता है।'), d => {
      ground(d);
      pic(d, 'elephant', [90, 150], 60, 0);
      d.rect([200, 90], [310, 196], { stroke: 3, at: 0.6 });
      d.text([255, 82], 'SHOP', { size: 14, role: 'accent', at: 0.8 });
      draw(d, 'hanky', { at: [255, 140], size: 14, start: 1 });
    }, ['elephant', 'cold', 'handkerchief', 'shop']),
    step('small', bi('"A hanky for an elephant?" The shop girl is surprised. "Sorry, sir. We have none that big."', '"हाथी के लिए रुमाल?" दुकान वाली लड़की हैरान है। "माफ़ कीजिए, इतना बड़ा रुमाल हमारे पास नहीं है।"'), d => {
      ground(d);
      pic(d, 'elephant', [80, 150], 60, 0);
      front(d, { at: [260, 196], pose: 'handsOnHips', look: 'woman', height: 110, start: 0.3 });
      draw(d, 'hanky', { at: [180, 150], size: 10, start: 0.6 });
      d.text([180, 180], 'too small', { size: 14, role: 'accent', at: 1 });
    }, ['handkerchief', 'sorry']),
    step(
      'sheet',
      bi('"AACHOO!" The elephant shakes its big head. "Never mind the hanky. Please give me a bed sheet!"', '"आछू!" हाथी अपना बड़ा सिर हिलाता है। "रुमाल रहने दो। मुझे एक चादर दे दो!"'),
      d => {
        ground(d);
        pic(d, 'elephant', [90, 150], 60, 0);
        say(d, [110, 40], ['AACHOO!'], [120, 80], { at: 0.4, size: 18 });
        d.rect([200, 90], [300, 180], { stroke: 3, fill: 'tint', at: 1.2 });
        [225, 250, 275].forEach(x => d.line([x, 90], [x, 180], { role: 'accent', stroke: 1.5, at: 1.4 }));
        d.text([250, 214], 'a sheet', { size: 15, role: 'accent', at: 1.6 });
      },
      ['sneeze', 'elephant'],
      q(bi('What does the elephant ask for in the end?', 'आख़िर में हाथी क्या माँगता है?'), [w('a sheet'), w('a small hanky'), w('a banana')], 0, bi('A hanky is too small, so it wants a sheet.', 'रुमाल बहुत छोटा है, इसलिए वह चादर माँगता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Chandu's fruit salad, in the right order.

export const SALAD_STEPS = [
  'Mother cuts the fruits.',
  'First, banana slices.',
  'Next, papaya cubes.',
  'Then, apple slices.',
  'After that, some grapes.',
  'Then mix it all.',
  'Last, lemon and a pinch of salt.',
] as const;

function bowl(d: Draw, at: number, fruits: number): void {
  d.path([[80, 140], [100, 200], [220, 200], [240, 140]], { stroke: 3, fill: 'tint', at });
  d.line([70, 140], [250, 140], { stroke: 3, at });
  const spots: Array<[Pt, string]> = [[[120, 160], 'banana'], [[160, 168], 'papaya'], [[200, 160], 'apple'], [[140, 182], 'grapes']];
  spots.slice(0, fruits).forEach(([p, name], i) => {
    if (name === 'banana' || name === 'apple') {
      thing(d, name, { at: p, size: 11, start: at + 0.3 + i * 0.3 });
    } else {
      draw(d, name === 'papaya' ? 'papaya' : 'grapes', { at: p, size: 10, start: at + 0.3 + i * 0.3 });
    }
  });
}

const fruitSalad: Lesson = {
  id: 'c3-english-ch8-fruit-salad',
  section: 'writing',
  title: bi('Chandu’s fruit salad', 'चंदू का फ्रूट सलाद'),
  steps: [
    step('cut', bi(`1. ${SALAD_STEPS[0]} 2. ${SALAD_STEPS[1]} 3. ${SALAD_STEPS[2]}`, '1. माँ फल काटती हैं। 2. पहले केले के टुकड़े। 3. फिर पपीते के टुकड़े।'), d => {
      bowl(d, 0, 2);
      d.text([160, 60], 'slice and cube', { size: 15, role: 'accent', at: 1 });
    }, ['slice', 'banana', 'papaya', 'salad']),
    step('add', bi(`4. ${SALAD_STEPS[3]} 5. ${SALAD_STEPS[4]} 6. ${SALAD_STEPS[5]}`, '4. फिर सेब के टुकड़े। 5. उसके बाद कुछ अंगूर। 6. फिर सब मिलाओ।'), d => {
      bowl(d, 0, 4);
      thing(d, 'spoon', { at: [250, 110], size: 22, start: 1.4, move: { at: 1.8, dur: 1, rotate: { c: [200, 160], deg: 30 } } });
    }, ['apple', 'grapes', 'mix']),
    step(
      'lemon',
      bi(`7. ${SALAD_STEPS[6]} The salad is ready!`, '7. आख़िर में नींबू और एक चुटकी नमक। सलाद तैयार है!'),
      d => {
        bowl(d, 0, 4);
        draw(d, 'lemon', { at: [250, 90], size: 20, start: 0.6 });
        [0, 1, 2].forEach(k => d.circle([236 - k * 10, 116 + k * 8], 2, { role: 'accent', fill: 'accent', fillOpacity: 1, at: 1 + k * 0.2 }));
      },
      ['lemon', 'salt', 'salad'],
      q(bi('What goes on the salad last?', 'सलाद पर सबसे आख़िर में क्या डालते हैं?'), [w('lemon and salt'), w('banana slices'), w('papaya cubes')], 0, bi('Lemon and a pinch of salt come at the end.', 'नींबू और चुटकी भर नमक आख़िर में।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Our own fruit word search.

export const FRUIT_GRID = ['MANGOXPG', 'PAPAYAEU', 'BANANAAA', 'GRAPESRV', 'QPLUMTKA', 'PEACHZDJ', 'RTKOBNFS', 'LDHWCIME'] as const;
export const FRUITS = ['MANGO', 'PAPAYA', 'BANANA', 'GRAPES', 'GUAVA', 'PLUM', 'PEACH', 'PEAR'] as const;

/** Where a word sits in the grid, reading across or down (null if absent). */
export function findWord(grid: readonly string[], word: string): { row: number; col: number; down: boolean } | null {
  for (let r = 0; r < grid.length; r++) {
    const c = (grid[r] ?? '').indexOf(word);
    if (c >= 0) {
      return { row: r, col: c, down: false };
    }
  }
  const cols = (grid[0] ?? '').length;
  for (let c = 0; c < cols; c++) {
    const col = grid.map(row => row.charAt(c)).join('');
    const r = col.indexOf(word);
    if (r >= 0) {
      return { row: r, col: c, down: true };
    }
  }
  return null;
}

const CELL = 22;
const G0: Pt = [72, 30];
function drawGrid(d: Draw, at: number): void {
  FRUIT_GRID.forEach((row, r) => row.split('').forEach((ch, c) => d.text([G0[0] + c * CELL + CELL / 2, G0[1] + r * CELL + 16], ch, { size: 14, at: at + r * 0.05 })));
}
function ringWord(d: Draw, word: string, at: number): void {
  const f = findWord(FRUIT_GRID, word);
  if (!f) {
    return;
  }
  const a: Pt = [G0[0] + f.col * CELL + 1, G0[1] + f.row * CELL + 1];
  const b: Pt = f.down ? [a[0] + CELL - 2, a[1] + word.length * CELL - 2] : [a[0] + word.length * CELL - 2, a[1] + CELL - 2];
  ringBox(d, a, b, at);
}

const fruitGrid: Lesson = {
  id: 'c3-english-ch8-fruit-grid',
  section: 'explore',
  title: bi('Find the fruits', 'फल खोजो'),
  steps: [
    step('across', bi(`Some fruit names go across: ${FRUITS.filter(f => !findWord(FRUIT_GRID, f)?.down).join(', ').toLowerCase()}.`, `कुछ फलों के नाम बाएँ से दाएँ हैं: ${FRUITS.filter(f => !findWord(FRUIT_GRID, f)?.down).join(', ').toLowerCase()}।`), d => {
      drawGrid(d, 0);
      FRUITS.filter(f => !findWord(FRUIT_GRID, f)?.down).forEach((f, i) => ringWord(d, f, 0.8 + i * 0.4));
    }, ['mango', 'papaya', 'banana', 'grapes']),
    step(
      'down',
      bi(`Two names go down: ${FRUITS.filter(f => findWord(FRUIT_GRID, f)?.down).join(' and ').toLowerCase()}.`, `दो नाम ऊपर से नीचे हैं: ${FRUITS.filter(f => findWord(FRUIT_GRID, f)?.down).join(' और ').toLowerCase()}।`),
      d => {
        drawGrid(d, 0);
        FRUITS.filter(f => findWord(FRUIT_GRID, f)?.down).forEach((f, i) => ringWord(d, f, 0.6 + i * 0.5));
      },
      ['guava', 'pear'],
      q(bi('Which fruit name goes down in the grid?', 'ग्रिड में कौन-सा नाम ऊपर से नीचे है?'), [w('guava'), w('mango'), w('plum')], 0, bi('Read the last column from the top: G, U, A, V, A.', 'आख़िरी कॉलम ऊपर से पढ़ो: G, U, A, V, A।')),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 3,
  subject: 'english',
  number: 8,
  topicId: 'class3.english.8',
  title: chapterTitle(3, 'english', 8),
  sections: [
    { id: 'story', title: bi('The story: Thank God!', 'कहानी: भगवान का शुक्र है!'), ref: '8' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '8' },
    { id: 'grammar', title: bi('Opposites; is and are', 'विलोम शब्द; is और are'), ref: '8' },
    { id: 'rhyme', title: bi('Poem: Aachoo!', 'कविता: आछू!'), ref: '8' },
    { id: 'writing', title: bi('Fruit salad', 'फ्रूट सलाद'), ref: '8' },
    { id: 'explore', title: bi('Find the fruits', 'फल खोजो'), ref: '8' },
  ],
  lessons: [farm, choice, palaceLesson, thankGod, newWords, opposites, isAreLesson, aachoo, fruitSalad, fruitGrid],
};
