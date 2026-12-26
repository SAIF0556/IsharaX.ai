/**
 * Picture lessons for Class 2 Hindi, chapter 15: The Farmer (किसान). Book: Sarangi, bhsr115.pdf.
 * The poem by सत्यनारायण लाल, retold in our own words: the farmer leaves his cot before the birds wake, feeds the
 * bullocks and goes to the field; he works through the hot summer wind, the thunder and heavy rain, and guards his
 * fields by a fire on cold nights; he never stops to rest. Then the exercises: things that grow in a field, the
 * scarecrow, things that keep us warm, and the poem's doubled words (सन-सन, गड़-गड़-गड़, चम-चम), taught as word
 * shapes matched to pictures. Hindi words being taught stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c2-hindi-ch15-`. Test: __tests__/lineart/class2/hindi/chapter15.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cob, cot, paddy, scarecrow, sleepingBird, tava } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { b, card, cross, gusts, hi, lab, lightning, nth, xs } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { potato, wheat } from '@/lineart/gen/science/ch3-food';
import { fire } from '@/lineart/gen/social/ch4-history-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The poem's seasons, in its order, with the trouble each brings (pages 62-63). */
export const SEASONS = [
  { name: 'गर्मी', trouble: 'लू' },
  { name: 'बरसात', trouble: 'मूसलाधार पानी' },
  { name: 'सर्दी', trouble: 'ठिठुरते हाथ-पाँव' },
] as const;
/** What the farmer never gets (page 62). */
export const NEVER = ['त्योहार', 'छुट्टी', 'आराम'] as const;
/** The poem's doubled words and what each one describes (pages 62-63, and the word game on page 65). */
export const DOUBLED = [
  { word: 'सन-सन', what: b('the hot wind blows', 'लू चलती है') },
  { word: 'गड़-गड़-गड़', what: b('the clouds thunder', 'बादल गरजते हैं') },
  { word: 'चम-चम', what: b('the lightning flashes', 'बिजली चमकती है') },
] as const;
/** Some things that grow in a field (our list for the "think and write" task). */
export const CROPS = ['गेहूँ', 'धान', 'आलू', 'मक्का'] as const;
/** Some things that keep us warm (our list for the "think and write" task). */
export const WARM = ['स्वेटर', 'कंबल', 'शॉल', 'टोपी', 'मोज़े', 'दस्ताने'] as const;
/** The bird-scarer of question 5. */
export const SCARECROW = 'बिजूका';

const G = 196;

/** A field: rows of short crop marks along the ground between x0 and x1. */
function field(d: Draw, x0 = 150, x1 = 310, y = G) {
  for (let x = x0; x <= x1; x += 18) {
    d.path([[x - 4, y], [x - 7, y - 12]], { role: 'primary', stroke: 2.5 });
    d.path([[x, y], [x, y - 15]], { role: 'primary', stroke: 2.5 });
    d.path([[x + 4, y], [x + 7, y - 12]], { role: 'primary', stroke: 2.5 });
  }
}

/** A doubled word drawn as its repeated part in boxes joined by dashes: सन - सन. */
function halves(d: Draw, y: number, part: string, n: number) {
  xs(n, 100).forEach((x, i) => {
    card(d, [x, y], 70, 50, hi(part), { size: 24, mark: true, at: d.t + i * 0.4 });
    if (i > 0) lab(d, [x - 50, y], '-', { size: 26, at: d.t + i * 0.4 });
  });
}

/** A bullock: the kit cow, labelled. */
function bullock(d: Draw, at: Pt, scale = 0.9, facing: 'left' | 'right' = 'right') {
  animal(d, 'cow', { at, scale, facing });
}

const early: Lesson = {
  id: 'c2-hindi-ch15-early',
  section: 'poem',
  title: b('Up before the birds', 'चिड़ियों से पहले'),
  steps: [
    step(
      'dawn',
      b('It is not yet morning. Only the east (पूरब) has turned red. The birds still sleep.', 'अभी सवेरा नहीं हुआ। बस पूरब में लाली है। चिड़ियाँ अभी सो रही हैं।'),
      d => {
        d.path([[0, 150], [320, 150]], { role: 'grid', stroke: 2 });
        d.circle([250, 150], 26, { role: 'accent', stroke: 3, dash: true });
        lab(d, [250, 186], hi('पूरब'), { size: 16 });
        d.after(0.5);
        thing(d, 'tree', { at: [80, 150], size: 46 });
        glyph(d, sleepingBird, { at: [86, 46], size: 26 });
      },
      ['early', 'birds', 'sunrise'],
    ),
    step(
      'wake',
      b('Before the birds wake up, the farmer gets up from his cot (खाट).', 'चिड़ियों के जागने से पहले किसान खाट छोड़कर उठ जाता है।'),
      d => {
        glyph(d, cot, { at: [110, G], size: 60, standing: true });
        lab(d, [110, 222], hi('खाट'), { size: 16 });
        d.after(0.4);
        person(d, { at: [220, G], pose: 'armsUp', look: 'adult', height: 120 });
        ground(d);
      },
      ['farmer', 'wake'],
      {
        question: b('Who wakes first?', 'पहले कौन जागता है?'),
        options: [hi('किसान'), hi('चिड़ियाँ')],
        answer: 0,
        why: b('The farmer is up before the birds wake.', 'किसान चिड़ियों के जागने से पहले उठ जाता है।'),
      },
    ),
  ],
};

const bullocks: Lesson = {
  id: 'c2-hindi-ch15-bullocks',
  section: 'poem',
  title: b('To the field with the bullocks', 'बैलों के साथ खेत पर'),
  steps: [
    step(
      'feed',
      b('He feeds the bullocks (बैल) and gives them water.', 'वह बैलों को खिलाता-पिलाता है।'),
      d => {
        person(d, { at: [90, G], pose: 'hold', look: 'adult', height: 116, holding: 'bucket' });
        d.after(0.4);
        bullock(d, [220, G], 1.8, 'left');
        lab(d, [220, 224], hi('बैल'), { size: 16 });
        ground(d);
      },
      ['farmer', 'ox'],
    ),
    step(
      'field',
      b('Then he takes them to the field (खेत) to work.', 'फिर उन्हें लेकर खेत पर काम करने जाता है।'),
      d => {
        field(d);
        bullock(d, [60, G], 1.3);
        person(d, { at: [140, G], pose: 'walk', look: 'adult', height: 110, start: d.t + 0.3 });
        lab(d, [230, 222], hi('खेत'), { size: 16 });
        ground(d);
      },
      ['farm', 'work'],
    ),
    step(
      'never',
      b(`No ${NEVER[0]} (festival), no ${NEVER[1]} (holiday), no ${NEVER[2]} (rest) for him.`, `उसके लिए न ${NEVER[0]}, न ${NEVER[1]}, न ${NEVER[2]}।`),
      d => {
        xs(NEVER.length, 100).forEach((x, i) => {
          const start = d.t + i * 0.6;
          card(d, [x, 100], 86, 40, nth(NEVER, i), { size: 18, at: start });
          cross(d, [x, 160], 14, { at: start + 0.3 });
        });
      },
      ['festival', 'holiday', 'rest', 'never'],
      {
        question: b('When does the farmer take a holiday?', 'किसान छुट्टी कब लेता है?'),
        options: [b('Never', 'कभी नहीं'), b('Every Sunday', 'हर रविवार')],
        answer: 0,
        why: b('The poem says he never has a holiday or rest.', 'कविता कहती है: उसे न छुट्टी है, न आराम।'),
      },
    ),
  ],
};

const summer: Lesson = {
  id: 'c2-hindi-ch15-summer',
  section: 'poem',
  title: b('The hot summer', 'गर्मी की लू'),
  steps: [
    step(
      'loo',
      b('In summer a very hot wind, the लू, blows. Still the farmer works in the field.', 'गर्मी में बहुत गरम हवा, लू, चलती है। फिर भी किसान खेत पर काम करता है।'),
      d => {
        thing(d, 'sun', { at: [260, 50], size: 30 });
        field(d, 170, 310);
        person(d, { at: [110, G], pose: 'dig', look: 'adult', height: 116 });
        d.after(0.4);
        gusts(d, [70, 80], { n: 3, len: 60 });
        ground(d);
      },
      ['summer', 'hot', 'wind'],
    ),
    step(
      'tava',
      b('The ground burns like a तवा, the iron pan for making rotis.', 'धरती रोटी सेंकने वाले तवे जैसी जलती है।'),
      d => {
        glyph(d, tava, { at: [80, 110], size: 50 });
        lab(d, [80, 160], hi('तवा'), { size: 17 });
        d.after(0.5);
        lab(d, [170, 112], '=', { size: 28 });
        d.path([[200, 130], [310, 130]], { stroke: 3 });
        [215, 245, 275].forEach((x, i) => d.path([[x, 120], [x + 6, 108], [x, 96], [x + 6, 84]], { role: 'accent', stroke: 2.5, at: d.t + i * 0.2 }));
        lab(d, [255, 160], hi('धरती'), { size: 17 });
      },
      ['heat', 'earth'],
      {
        question: b('What does the hot ground feel like?', 'गरम धरती कैसी लगती है?'),
        options: [b('A hot तवा', 'गरम तवा'), b('Ice', 'बर्फ़'), b('Cool water', 'ठंडा पानी')],
        answer: 0,
        why: b('The poem says the earth burns like a तवा.', 'कविता कहती है: धरती तवे जैसी जलती है।'),
      },
    ),
  ],
};

const rain: Lesson = {
  id: 'c2-hindi-ch15-rain',
  section: 'poem',
  title: b('The heavy rain', 'मूसलाधार बारिश'),
  steps: [
    step(
      'storm',
      b('Clouds thunder, lightning flashes, and heavy rain (मूसलाधार) pours without a break.', 'बादल गरजते हैं, बिजली चमकती है, और मूसलाधार पानी बिना रुके बरसता है।'),
      d => {
        thing(d, 'cloud', { at: [90, 50], size: 40 });
        thing(d, 'cloud', { at: [230, 46], size: 44 });
        d.after(0.3);
        lightning(d, [160, 60], 50);
        d.after(0.3);
        for (let i = 0; i < 14; i++) {
          const x = 40 + i * 19;
          d.path([[x, 90 + (i % 3) * 8], [x - 6, 112 + (i % 3) * 8]], { role: 'primary', stroke: 2, at: d.t + (i % 4) * 0.15 });
        }
        field(d, 30, 300);
        ground(d);
      },
      ['cloud', 'thunder', 'lightning', 'rain'],
    ),
    step(
      'works',
      b('Even in the rain the farmer works on.', 'बारिश में भी किसान काम करता रहता है।'),
      d => {
        thing(d, 'cloud', { at: [160, 40], size: 44 });
        for (let i = 0; i < 10; i++) d.path([[70 + i * 20, 80], [64 + i * 20, 104]], { role: 'primary', stroke: 2 });
        person(d, { at: [140, G], pose: 'dig', look: 'adult', height: 110 });
        field(d, 190, 300);
        ground(d);
      },
      ['farmer', 'rain', 'work'],
      {
        question: b('Does the farmer stop work when it rains?', 'क्या बारिश में किसान काम रोक देता है?'),
        options: [b('No, he works on', 'नहीं, काम करता रहता है'), b('Yes, he sleeps', 'हाँ, सो जाता है')],
        answer: 0,
        why: b('He works in sun, rain and cold.', 'वह धूप, बारिश, ठंड, सब में काम करता है।'),
      },
    ),
  ],
};

const winter: Lesson = {
  id: 'c2-hindi-ch15-winter',
  section: 'poem',
  title: b('The cold nights', 'सर्दी की रातें'),
  steps: [
    step(
      'cold',
      b('In winter, hands and feet go numb with cold (ठिठुरना). Nobody wants to go out.', 'सर्दी में हाथ-पाँव ठिठुर जाते हैं। कोई बाहर नहीं निकलना चाहता।'),
      d => {
        thing(d, 'moon', { at: [260, 46], size: 22 });
        thing(d, 'house', { at: [110, G], size: 70 });
        d.after(0.4);
        person(d, { at: [240, G], pose: 'hold', look: 'boy', height: 90, facing: 'left' });
        gusts(d, [270, 110], { n: 3, len: 40 });
        lab(d, [240, 80], '?', { size: 22 });
        ground(d);
      },
      ['winter', 'cold', 'night'],
    ),
    step(
      'guard',
      b('Still the farmer lights a fire and quietly (मौन) guards his fields all night.', 'फिर भी किसान आग जलाकर चुपचाप (मौन) खेतों की रखवाली करता है।'),
      d => {
        thing(d, 'moon', { at: [270, 40], size: 18 });
        field(d, 190, 310);
        person(d, { at: [90, G], pose: 'sit', look: 'adult', height: 100 });
        d.after(0.4);
        glyph(d, fire, { at: [150, 180], size: 18 });
        ground(d);
      },
      ['fire', 'guard', 'night'],
      {
        question: b('What does the farmer do on cold nights?', 'सर्दी की रात में किसान क्या करता है?'),
        options: [b('Guards the field by a fire', 'आग जलाकर खेत की रखवाली'), b('Sleeps at home', 'घर में सोता है')],
        answer: 0,
        why: b('He lights a fire and watches over the field.', 'वह आग जलाकर खेतों की रखवाली करता है।'),
      },
    ),
    step(
      'warm',
      b(`Things that keep us warm: ${WARM.slice(0, 4).join(', ')}.`, `ठंड से बचाने वाली चीज़ें: ${WARM.slice(0, 4).join(', ')}।`),
      d => {
        xs(4, 76).forEach((x, i) => card(d, [x, 120], 68, 40, nth(WARM, i), { size: 16, at: d.t + i * 0.4 }));
        glyph(d, fire, { at: [160, 196], size: 16, start: d.t + 1.8 });
      },
      ['sweater', 'blanket', 'shawl', 'cap', 'warm'],
    ),
  ],
};

const fieldWords: Lesson = {
  id: 'c2-hindi-ch15-field-words',
  section: 'words',
  title: b('In the field', 'खेत में'),
  steps: [
    step(
      'crops',
      b(`Things that grow in a field: ${CROPS.join(', ')}.`, `खेत में उगने वाली चीज़ें: ${CROPS.join(', ')}।`),
      d => {
        xs(CROPS.length, 76).forEach((x, i) => {
          const start = d.t + i * 0.5;
          if (i === 0) glyph(d, wheat, { at: [x, 100], size: 40, start });
          if (i === 1) glyph(d, paddy, { at: [x, 140], size: 40, standing: true, start });
          if (i === 2) glyph(d, potato, { at: [x, 100], size: 26, start });
          if (i === 3) glyph(d, cob, { at: [x, 100], size: 40, start });
          lab(d, [x, 170], hi(nth(CROPS, i)), { size: 17, at: start });
        });
      },
      ['crops', 'rice', 'potato', 'corn'],
    ),
    step(
      'scarecrow',
      b(`To scare birds away from the crop, farmers put up a ${SCARECROW} (scarecrow).`, `चिड़ियों को फसल से भगाने के लिए किसान खेत में ${SCARECROW} लगाते हैं।`),
      d => {
        field(d, 20, 300);
        glyph(d, scarecrow, { at: [160, 180], size: 70, standing: true });
        lab(d, [160, 224], hi(SCARECROW), { size: 17 });
        d.after(0.5);
        [0, 1].forEach(i => animal(d, 'bird', { at: [210 + i * 30, 80 - i * 14], scale: 0.5, start: d.t + i * 0.2, move: { at: d.t + 0.4, dur: 1.2, translate: [40, -30] } }));
      },
      ['farm', 'birds'],
      {
        question: b('Why is a बिजूका put in a field?', 'खेत में बिजूका क्यों लगाते हैं?'),
        options: [b('To scare birds away', 'चिड़ियाँ भगाने'), b('To give water', 'पानी देने'), b('To play', 'खेलने')],
        answer: 0,
        why: b('It looks like a person, so birds keep away from the crop.', 'वह आदमी जैसा दिखता है, इसलिए चिड़ियाँ दूर रहती हैं।'),
      },
    ),
  ],
};

const doubled: Lesson = {
  id: 'c2-hindi-ch15-double-words',
  section: 'words',
  title: b('Words said twice', 'दो बार आने वाले शब्द'),
  steps: [
    step(
      'see',
      b('The poem has words made of one part said again: सन-सन, चम-चम. A dash (-) joins the parts.', 'कुछ शब्दों में एक हिस्सा दोबारा आता है: सन-सन, चम-चम। बीच में छोटी रेखा (-) लगती है।'),
      d => {
        halves(d, 80, 'सन', 2);
        d.after(0.6);
        halves(d, 170, 'चम', 2);
      },
      ['wind', 'lightning'],
    ),
    step(
      'match',
      b('Each one paints a picture: the wind, the clouds, the lightning.', 'हर शब्द एक चित्र बनाता है: हवा, बादल, बिजली।'),
      d => {
        DOUBLED.forEach((w, i) => {
          const x = 60 + i * 100;
          const start = d.t + i * 0.7;
          if (i === 0) gusts(d, [x - 30, 70], { n: 3, len: 50, at: start });
          if (i === 1) thing(d, 'cloud', { at: [x, 80], size: 34, start });
          if (i === 2) lightning(d, [x, 50], 50, { at: start });
          card(d, [x, 160], 90, 40, hi(w.word), { size: 16, mark: true, at: start });
        });
      },
      ['wind', 'cloud', 'lightning'],
      {
        question: b('Which word goes with the lightning?', 'बिजली के साथ कौन-सा शब्द आता है?'),
        options: [hi('चम-चम'), hi('सन-सन'), hi('गड़-गड़-गड़')],
        answer: 0,
        why: b('बिजली चमकती चम-चम.', 'बिजली चमकती है चम-चम।'),
      },
    ),
  ],
};

export const CHAPTER_15: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 15,
  topicId: 'class2.hindi.15',
  title: chapterTitle(2, 'hindi', 15),
  sections: [
    { id: 'poem', title: b('Poem: किसान', 'कविता: किसान'), ref: '15' },
    { id: 'words', title: b('Think and play with words', 'सोचिए और शब्दों का खेल'), ref: '15' },
  ],
  lessons: [early, bullocks, summer, rain, winter, fieldWords, doubled],
};
