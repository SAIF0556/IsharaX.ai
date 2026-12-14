/**
 * Class 6 Science, chapter 6: Materials Around Us (हमारे आस-पास की सामग्री). Book: Class_6_Books/Science/fhcu106.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `science-ch6-`. Test: __tests__/lineart/science/chapter6.test.ts.
 *
 * Pictures use `lineart/gen/science/ch6-materials.ts`. Which materials dissolve, their class (transparent,
 * translucent, opaque) and the units of mass and volume are kept in `MATERIALS` and checked by the chapter test.
 */
import { animal, glyph, ground, thing, type Glyph } from '@/lineart/gen/figures';
import { arrow, balance, bottle, cross, glass, grains, label, shine, tick, tile } from '@/lineart/gen/science/ch6-materials';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const T = (en: string, hi: string): Bi => ({ en, hi });

/** A key (side view) in the unit box. */
const key: Glyph = p => {
  p.ring([-0.6, 0], 0.4);
  p.line([[-0.2, 0], [1, 0]], 'ink', 3);
  p.line([[0.6, 0], [0.6, 0.45]], 'ink', 3);
  p.line([[0.95, 0], [0.95, 0.4]], 'ink', 3);
};

/** What the book tells us about the materials it names. */
export const MATERIALS = {
  /** Activity 6.7: five things put in water. */
  dissolves: [
    { name: T('Sugar', 'चीनी'), dissolves: true },
    { name: T('Salt', 'नमक'), dissolves: true },
    { name: T('Chalk powder', 'चॉक पाउडर'), dissolves: false },
    { name: T('Sand', 'रेत'), dissolves: false },
    { name: T('Sawdust', 'बुरादा'), dissolves: false },
  ],
  /** Activity 6.6 and the text: how light passes through. */
  light: [
    { name: T('Glass', 'काँच'), kind: 'transparent' },
    { name: T('Water', 'जल'), kind: 'transparent' },
    { name: T('Butter paper', 'बटर पेपर'), kind: 'translucent' },
    { name: T('Frosted glass', 'फ्रॉस्टेड काँच'), kind: 'translucent' },
    { name: T('Wood', 'लकड़ी'), kind: 'opaque' },
    { name: T('Cardboard', 'गत्ता'), kind: 'opaque' },
  ],
  /** Mass is in g and kg; volume in mL and L; 1 m3 = 1000 L. */
  massUnits: ['g', 'kg'],
  volumeUnits: ['mL', 'L'],
  litresPerCubicMetre: 1000,
} as const;

// ---------------------------------------------------------------------------------------------------
// 6.1 Looking at objects around us

const around: Lesson = {
  id: 'science-ch6-around',
  section: 'objects',
  title: T('Things around us', 'हमारे आस-पास की वस्तुएँ'),
  steps: [
    step(
      'class',
      T('Ghulan and Sheet bring a notebook and a pen to the new class. Their teacher asks: how are things alike? How are they different?', 'घुलन और शीत नई कक्षा में नोटबुक और पेन लाए हैं। शिक्षिका पूछती हैं: वस्तुएँ कैसे समान हैं? कैसे भिन्न हैं?'),
      d => {
        thing(d, 'book', { at: [95, 105], size: 34 });
        label(d, [95, 165], T('Notebook', 'नोटबुक'), { at: 0.5, size: 15 });
        thing(d, 'pencil', { at: [225, 105], size: 34, start: 0.7 });
        label(d, [225, 165], T('Pen', 'पेन'), { at: 1.1, size: 15 });
        label(d, [160, 40], '?', { at: 1.6, size: 32 });
      },
      ['material'],
    ),
    step(
      'made',
      T('Every thing is made of some material: paper, wood, cloth, glass, metal, plastic, clay.', 'हर वस्तु किसी सामग्री से बनी होती है: कागज, लकड़ी, कपड़ा, काँच, धातु, प्लास्टिक, मिट्टी।'),
      d => {
        const names = [T('Paper', 'कागज'), T('Wood', 'लकड़ी'), T('Cloth', 'कपड़ा'), T('Glass', 'काँच'), T('Metal', 'धातु'), T('Plastic', 'प्लास्टिक'), T('Clay', 'मिट्टी')];
        names.forEach((n, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          tile(d, [58 + col * 68, 80 + row * 56], 62, 36, n, { at: 0.2 + i * 0.25, size: 13 });
        });
        label(d, [160, 200], T('Material: what a thing is made of', 'सामग्री: जिससे वस्तु बनी है'), { at: 2.2, size: 14 });
      },
      ['material', 'wood', 'glass', 'metal', 'plastic'],
      {
        question: T('Which is a material?', 'इनमें से सामग्री कौन-सी है?'),
        options: [T('Wood', 'लकड़ी'), T('Table', 'मेज़'), T('Pencil', 'पेंसिल')],
        answer: 0,
        why: T('A table is made of wood. Wood is the material.', 'मेज़ लकड़ी से बनी है। लकड़ी सामग्री है।'),
      },
    ),
  ],
};

const pots: Lesson = {
  id: 'science-ch6-pots',
  section: 'objects',
  title: T('Clay pots, long ago', 'प्राचीन मिट्टी के बर्तन'),
  steps: [
    step(
      'steps',
      T('Harappan people chose clean clay, kneaded it, shaped it on a turning wheel and baked it in a kiln. Baked clay is called terracotta.', 'हड़प्पा के लोग साफ़ मिट्टी चुनते, गूँधते, चाक पर आकार देते और भट्टी में पकाते थे। पकी मिट्टी टेराकोटा कहलाती है।'),
      d => {
        const steps: Array<[string, string]> = [['Clay', 'मिट्टी'], ['Knead', 'गूँधना'], ['Wheel', 'चाक'], ['Bake', 'पकाना']];
        steps.forEach(([en, hi], i) => {
          const x = 52 + i * 72;
          d.circle([x, 100], 26, { stroke: 2.5, at: 0.3 + i * 0.6 });
          label(d, [x, 150], T(en, hi), { at: 0.5 + i * 0.6, size: 13 });
          if (i < 3) {
            arrow(d, [x + 28, 100], [x + 44, 100], { at: 0.7 + i * 0.6, stroke: 2 });
          }
        });
        grains(d, { x: 40, y: 90, w: 24, h: 20 }, 9, { at: 0.4 });
        thing(d, 'pot', { at: [196, 100], size: 16, start: 1.8 });
        thing(d, 'pot', { at: [268, 100], size: 18, start: 2.4 });
        label(d, [160, 195], T('Baked clay: terracotta', 'पकी मिट्टी: टेराकोटा'), { at: 3, size: 15 });
      },
      ['बर्तन'],
    ),
    step(
      'use',
      T('Such pots were used to cook food and to store grain, oil and ghee.', 'ऐसे बर्तनों में खाना पकाया जाता था और अनाज, तेल, घी रखा जाता था।'),
      d => {
        thing(d, 'pot', { at: [90, 110], size: 40 });
        label(d, [90, 175], T('Cook', 'पकाना'), { at: 0.5, size: 15 });
        thing(d, 'pot', { at: [230, 110], size: 40, start: 0.8 });
        thing(d, 'seed', { at: [230, 100], size: 9, start: 1 });
        label(d, [230, 175], T('Store grain', 'अनाज रखना'), { at: 1.3, size: 15 });
      },
      ['बर्तन'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 6.2 Groups

const groups: Lesson = {
  id: 'science-ch6-groups',
  section: 'groups',
  title: T('Making groups of things', 'वस्तुओं के समूह'),
  steps: [
    step(
      'by-shape',
      T('We can sort things into groups by something they share: shape, colour, hardness, shine, or the material they are made of.', 'वस्तुओं को समान गुण से समूहों में बाँट सकते हैं: आकार, रंग, कठोरता, चमक या निर्माण सामग्री।'),
      d => {
        thing(d, 'ball', { at: [60, 90], size: 20 });
        thing(d, 'bell', { at: [120, 90], size: 20, start: 0.3 });
        thing(d, 'book', { at: [190, 90], size: 20, start: 0.6 });
        thing(d, 'bag', { at: [260, 90], size: 20, start: 0.9 });
        d.line([160, 130], [90, 160], { stroke: 2, at: 1.4 });
        d.line([160, 130], [230, 160], { stroke: 2, at: 1.4 });
        label(d, [90, 180], T('Group A', 'समूह क'), { at: 1.8, size: 15 });
        label(d, [230, 180], T('Group B', 'समूह ख'), { at: 1.8, size: 15 });
      },
      [],
    ),
    step(
      'classify',
      T('Arranging things into groups is called classification. We group things that share a property.', 'वस्तुओं को समूहों में व्यवस्थित करने की विधि वर्गीकरण कहलाती है। समान गुणों वाली वस्तुएँ साथ रखते हैं।'),
      d => {
        d.rect([40, 60], [150, 170], { stroke: 3 });
        d.rect([170, 60], [280, 170], { stroke: 3, at: 0.4 });
        thing(d, 'bowl', { at: [75, 110], size: 16, start: 0.8 });
        thing(d, 'spoon', { at: [118, 110], size: 16, start: 1 });
        thing(d, 'apple', { at: [205, 110], size: 14, start: 1.2 });
        thing(d, 'carrot', { at: [248, 110], size: 14, start: 1.4 });
        label(d, [95, 195], T('Kitchen things', 'रसोई के बर्तन'), { at: 1.8, size: 14 });
        label(d, [225, 195], T('Food', 'खाद्य'), { at: 2, size: 14 });
      },
      [],
      {
        question: T('Putting similar things together in groups is called...', 'समान वस्तुओं को समूहों में रखना कहलाता है...'),
        options: [T('Classification', 'वर्गीकरण'), T('Observation', 'अवलोकन')],
        answer: 0,
        why: T('Grouping by shared properties is classification.', 'समान गुणों के आधार पर समूह बनाना वर्गीकरण है।'),
      },
    ),
  ],
};

const choose: Lesson = {
  id: 'science-ch6-choose',
  section: 'groups',
  title: T('Choosing the right material', 'सही सामग्री का चयन'),
  steps: [
    step(
      'glass',
      T('A glass must hold water. Glass, steel or plastic can. A glass made of cloth cannot, because the water leaks out.', 'गिलास को जल रोकना होता है। काँच, स्टील या प्लास्टिक रोक सकते हैं। कपड़े का गिलास नहीं रोक सकता, जल बह जाता है।'),
      d => {
        glass(d, 90, 150, 60, 70, { level: 0.6 });
        label(d, [90, 180], T('Glass: holds water', 'काँच: जल रुकता है'), { at: 0.6, size: 13 });
        tick(d, [90, 200], 0.8);
        d.path([[200, 80], [226, 150], [254, 150], [280, 80]], { stroke: 3, at: 1.2, dash: true });
        ([0, 1, 2] as const).forEach(i => d.path([[222 + i * 12, 156], [222 + i * 12, 172]], { stroke: 2, role: 'primary', at: 1.6 + i * 0.2 }));
        label(d, [240, 188], T('Cloth: leaks', 'कपड़ा: जल बह जाता है'), { at: 1.4, size: 13 });
        cross(d, [240, 210], 7, 2.2);
      },
      ['glass'],
      {
        question: T('Why is a cloth glass not good for water?', 'कपड़े का गिलास जल रखने के लिए अच्छा क्यों नहीं?'),
        options: [T('Water leaks through cloth', 'कपड़े से जल बह जाता है'), T('Cloth is too heavy', 'कपड़ा बहुत भारी है')],
        answer: 0,
        why: T('A glass needs a material that holds water.', 'गिलास की सामग्री को जल धारण करना चाहिए।'),
      },
    ),
    step(
      'choice',
      T('We choose a material by its properties and by what the thing is for. A cooking pot is not made of paper.', 'हम सामग्री उसके गुणों और वस्तु के प्रयोजन के आधार पर चुनते हैं। खाना पकाने का बर्तन कागज़ का नहीं बनता।'),
      d => {
        thing(d, 'pot', { at: [95, 105], size: 38 });
        label(d, [95, 165], T('Metal pot: cooking', 'धातु का बर्तन: पकाना'), { at: 0.5, size: 13 });
        tick(d, [95, 190], 0.8);
        thing(d, 'paper', { at: [225, 105], size: 34, start: 1.2 });
        label(d, [225, 165], T('Paper: burns', 'कागज: जल जाता है'), { at: 1.5, size: 13 });
        cross(d, [225, 190], 8, 1.9);
      },
      ['material'],
    ),
    step(
      'pen',
      T('One thing can use several materials. A pen has plastic, metal and ink. And one material can make many things.', 'एक वस्तु कई सामग्रियों से बन सकती है। पेन में प्लास्टिक, धातु और स्याही होती है। एक सामग्री से कई वस्तुएँ भी बनती हैं।'),
      d => {
        d.rect([60, 100], [200, 116], { stroke: 3 });
        d.path([[200, 100], [226, 108], [200, 116]], { stroke: 3, at: 0.4 });
        d.line([62, 94], [62, 122], { stroke: 3, at: 0.6 });
        label(d, [120, 80], T('Plastic', 'प्लास्टिक'), { at: 0.8, size: 13 });
        label(d, [226, 86], T('Metal tip', 'धातु की नोक'), { at: 1.1, size: 13, anchor: 'middle' });
        label(d, [130, 150], T('Ink inside', 'अंदर स्याही'), { at: 1.4, size: 13 });
        label(d, [160, 200], T('One pen, many materials', 'एक पेन, कई सामग्रियाँ'), { at: 1.8, size: 15 });
      },
      ['plastic', 'metal'],
    ),
    step(
      'balls',
      T('Balls for different games use different materials. Drop each ball from the same height: a tennis ball bounces higher than a cricket ball.', 'अलग खेलों की गेंदें अलग सामग्री की होती हैं। हर गेंद को एक ही ऊँचाई से गिराओ: टेनिस की गेंद क्रिकेट की गेंद से ऊँचा उछलती है।'),
      d => {
        ground(d, 190);
        d.circle([95, 70], 14, { stroke: 3, at: 0.3, fill: 'tint', fillOpacity: 0.6, move: { at: 0.8, dur: 0.6, translate: [0, 106] } });
        d.circle([95, 176], 14, { stroke: 3, at: 1.9, noStroke: false, dash: true, role: 'grid' });
        d.circle([235, 70], 14, { stroke: 3, at: 0.3, fill: 'ink', fillOpacity: 0.3, move: { at: 0.8, dur: 0.6, translate: [0, 106] } });
        label(d, [95, 215], T('Tennis ball', 'टेनिस की गेंद'), { at: 1, size: 13 });
        label(d, [235, 215], T('Cricket ball', 'क्रिकेट की गेंद'), { at: 1, size: 13 });
        d.line([60, 120], [130, 120], { stroke: 1.5, dash: true, at: 2, role: 'accent' });
        d.line([200, 150], [270, 150], { stroke: 1.5, dash: true, at: 2, role: 'accent' });
        label(d, [95, 112], T('high', 'उच्च'), { at: 2.2, size: 12 });
        label(d, [235, 142], T('low', 'निम्न'), { at: 2.2, size: 12 });
      },
      [],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// 6.3 Properties

const lustre: Lesson = {
  id: 'science-ch6-lustre',
  section: 'properties',
  title: T('Shiny and dull', 'चमकदार और चमकहीन'),
  steps: [
    step(
      'shiny',
      T('Materials with a shiny surface have lustre (द्युतिमय). Metals like iron, copper, zinc, aluminium and gold are usually shiny.', 'जिन सामग्रियों की सतह चमकदार हो वे द्युतिमय होती हैं। लोहा, ताँबा, जस्ता, ऐलुमिनियम, सोना जैसी धातुएँ प्रायः चमकदार होती हैं।'),
      d => {
        ([['Iron', 'लोहा'], ['Copper', 'ताँबा'], ['Gold', 'सोना']] as const).forEach(([en, hi], i) => {
          const x = 60 + i * 100;
          d.rect([x - 28, 80], [x + 28, 120], { stroke: 3, at: 0.2 + i * 0.5 });
          shine(d, [x + 28, 80], 4, { at: 0.5 + i * 0.5 });
          label(d, [x, 150], T(en, hi), { at: 0.6 + i * 0.5, size: 14 });
        });
        label(d, [160, 195], T('Shiny: lustre', 'चमकदार: द्युतिमय'), { at: 2.2, size: 15 });
      },
      ['metal', 'luster'],
      {
        question: T('Which is usually shiny?', 'इनमें से प्रायः चमकदार कौन-सा है?'),
        options: [T('Copper', 'ताँबा'), T('Paper', 'कागज'), T('Wood', 'लकड़ी')],
        answer: 0,
        why: T('Metals are usually shiny.', 'धातुएँ प्रायः चमकदार होती हैं।'),
      },
    ),
    step(
      'dull',
      T('Paper, wood, rubber and jute are dull (द्युतिहीन): their surface does not shine.', 'कागज, लकड़ी, रबर और जूट द्युतिहीन (चमकहीन) हैं: उनकी सतह नहीं चमकती।'),
      d => {
        ([['Paper', 'कागज'], ['Wood', 'लकड़ी'], ['Jute', 'जूट']] as const).forEach(([en, hi], i) => {
          const x = 60 + i * 100;
          d.rect([x - 28, 80], [x + 28, 120], { stroke: 3, at: 0.2 + i * 0.5, dash: true });
          label(d, [x, 150], T(en, hi), { at: 0.6 + i * 0.5, size: 14 });
        });
        label(d, [160, 195], T('Dull: no shine', 'चमकहीन: चमक नहीं'), { at: 2.2, size: 15 });
      },
      ['wood'],
    ),
    step(
      'gold',
      T('Not everything that shines is gold or metal. Some things are polished or coated with plastic or wax to look shiny.', 'हर चमकती वस्तु सोना या धातु नहीं होती। कुछ वस्तुओं को पॉलिश या प्लास्टिक/मोम की परत से चमकदार बनाते हैं।'),
      d => {
        d.rect([60, 80], [130, 130], { stroke: 3, role: 'ink' });
        shine(d, [130, 80], 4, { at: 0.6 });
        label(d, [95, 155], T('Polished wood', 'पॉलिश की लकड़ी'), { at: 0.8, size: 13 });
        cross(d, [95, 185], 8, 1.1);
        label(d, [95, 215], T('not metal', 'धातु नहीं'), { at: 1.2, size: 12 });
        d.circle([225, 105], 28, { stroke: 3, at: 1.5 });
        shine(d, [245, 85], 4, { at: 1.7 });
        label(d, [225, 155], T('Gold', 'सोना'), { at: 1.7, size: 13 });
        tick(d, [225, 185], 2);
      },
      [],
    ),
  ],
};

const hard: Lesson = {
  id: 'science-ch6-hard',
  section: 'properties',
  title: T('Hard and soft', 'कठोर और नरम'),
  steps: [
    step(
      'press',
      T('Press things with your hand. A stone is hard to press. Rubber is easy to press. Easy to press or scratch: soft.', 'चीज़ों को हाथ से दबाओ। पत्थर दबाना कठिन है। रबर आसानी से दबता है। आसानी से दबे या खरोंचे: नरम।'),
      d => {
        d.circle([95, 105], 28, { stroke: 3 });
        label(d, [95, 165], T('Stone: hard', 'पत्थर: कठोर'), { at: 0.5, size: 14 });
        d.path([[190, 130], [200, 80], [260, 80], [270, 130], [190, 130]], { stroke: 3, at: 1, fill: 'tint', fillOpacity: 0.4 });
        d.path([[198, 100], [262, 100]], { stroke: 1.5, at: 1.2, role: 'grid' });
        label(d, [230, 165], T('Sponge: soft', 'स्पंज: नरम'), { at: 1.4, size: 14 });
        arrow(d, [95, 40], [95, 70], { at: 1.8, stroke: 3, role: 'accent' });
        arrow(d, [230, 40], [230, 76], { at: 1.8, stroke: 3, role: 'accent' });
      },
      ['hard', 'rock'],
      {
        question: T('A material that is easy to press or scratch is...', 'जिस सामग्री को आसानी से दबाया या खरोंचा जा सके वह है...'),
        options: [T('Soft', 'नरम'), T('Hard', 'कठोर')],
        answer: 0,
        why: T('Easy to press or scratch means soft.', 'आसानी से दबे या खरोंचे जाने वाली सामग्री नरम है।'),
      },
    ),
    step(
      'scratch',
      T('Scratch things with a metal key. Chalk and wax scratch easily. A nail does not. So the key is harder than chalk.', 'धातु की चाबी से खरोंचो। चॉक और मोम आसानी से खरोंचे जाते हैं। कील नहीं। इसलिए चाबी चॉक से कठोर है।'),
      d => {
        glyph(d, key, { at: [80, 80], size: 30 });
        label(d, [80, 120], T('Metal key', 'धातु की चाबी'), { at: 0.4, size: 13 });
        d.rect([140, 90], [250, 120], { stroke: 3 });
        d.line([150, 100], [240, 100], { stroke: 2, role: 'accent', at: 0.8 });
        label(d, [195, 150], T('Chalk: scratch shows', 'चॉक: खरोंच दिखती है'), { at: 1.2, size: 13 });
        label(d, [195, 175], T('Key is harder than chalk', 'चाबी चॉक से कठोर है'), { at: 1.6, size: 13 });
      },
      [],
    ),
    step(
      'relative',
      T('Hard and soft depend on what we compare with. Rubber is harder than a sponge, but softer than iron.', 'कठोरता सापेक्ष है। रबर स्पंज से कठोर है, पर लोहे से नरम।'),
      d => {
        const names: Array<[string, string]> = [['Sponge', 'स्पंज'], ['Rubber', 'रबर'], ['Iron', 'लोहा']];
        names.forEach(([en, hi], i) => {
          const x = 60 + i * 100;
          tile(d, [x, 100], 76, 40, T(en, hi), { at: 0.3 + i * 0.5, size: 14 });
        });
        arrow(d, [50, 160], [270, 160], { at: 1.8, stroke: 3 });
        label(d, [60, 188], T('softer', 'अधिक नरम'), { at: 2.2, size: 13 });
        label(d, [262, 188], T('harder', 'अधिक कठोर'), { at: 2.2, size: 13 });
      },
      ['hard'],
    ),
  ],
};

const seeThrough: Lesson = {
  id: 'science-ch6-see-through',
  section: 'properties',
  title: T('Transparent, translucent, opaque', 'पारदर्शी, पारभासी, अपारदर्शी'),
  steps: [
    step(
      'hide',
      T('In hide and seek, Ghulan hides behind a wall. Sheet hides behind a tree. Her brother watches through a glass window.', 'लुका-छिपी में घुलन दीवार के पीछे, शीत पेड़ के पीछे छिपती है। शीत का भाई काँच की खिड़की से देखता है।'),
      d => {
        d.rect([40, 70], [100, 170], { stroke: 3 });
        label(d, [70, 196], T('Wall', 'दीवार'), { at: 0.5, size: 13 });
        thing(d, 'tree', { at: [160, 120], size: 36, start: 0.8 });
        label(d, [160, 196], T('Tree', 'पेड़'), { at: 1.2, size: 13 });
        d.rect([220, 70], [280, 170], { stroke: 3, at: 1.6 });
        d.line([228, 78], [272, 162], { stroke: 1.5, at: 1.8, role: 'grid' });
        label(d, [250, 196], T('Glass window', 'काँच की खिड़की'), { at: 2, size: 13 });
      },
      ['glass', 'wood'],
    ),
    step(
      'transparent',
      T('We can see clearly through transparent materials: glass, water, air, cellophane paper.', 'पारदर्शी सामग्री के आर-पार साफ़ दिखता है: काँच, जल, वायु, सेलोफ़ेन कागज।'),
      d => {
        glass(d, 100, 160, 70, 90, { level: 0.5 });
        d.circle([100, 138], 9, { stroke: 2.5, at: 0.6, role: 'accent' });
        label(d, [210, 110], T('See clearly', 'साफ़ दिखता है'), { at: 1, size: 15 });
        label(d, [210, 140], T('Transparent', 'पारदर्शी'), { at: 1.3, size: 17 });
      },
      ['transparent'],
    ),
    step(
      'translucent',
      T('Through translucent materials we can see, but not clearly: butter paper, frosted glass.', 'पारभासी सामग्री के आर-पार दिखता तो है, पर साफ़ नहीं: बटर पेपर, फ्रॉस्टेड काँच।'),
      d => {
        d.rect([60, 70], [140, 170], { stroke: 3 });
        ([0, 1, 2, 3, 4, 5] as const).forEach(i => d.line([66, 80 + i * 16], [134, 86 + i * 16], { stroke: 1.5, role: 'grid', at: 0.3 }));
        d.circle([100, 120], 14, { stroke: 2, dash: true, at: 0.8, role: 'accent' });
        label(d, [210, 110], T('Seen, but blurred', 'दिखता है, धुँधला'), { at: 1, size: 14 });
        label(d, [210, 140], T('Translucent', 'पारभासी'), { at: 1.3, size: 17 });
      },
      ['transparent translucent and opaque'],
    ),
    step(
      'opaque',
      T('Through opaque materials we cannot see at all: wood, cardboard, metals.', 'अपारदर्शी सामग्री के आर-पार बिल्कुल नहीं दिखता: लकड़ी, गत्ता, धातुएँ।'),
      d => {
        d.rect([60, 70], [140, 170], { stroke: 3, fill: 'ink', fillOpacity: 0.85 });
        d.line([60, 120], [140, 120], { stroke: 2, role: 'tint', at: 0.2, dash: true });
        label(d, [210, 110], T('Cannot see through', 'आर-पार नहीं दिखता'), { at: 1, size: 14 });
        label(d, [210, 140], T('Opaque', 'अपारदर्शी'), { at: 1.3, size: 17 });
      },
      ['transparent translucent and opaque'],
      {
        question: T('We cannot see through a wooden board. It is...', 'लकड़ी के तख्ते के आर-पार नहीं दिखता। वह है...'),
        options: [T('Opaque', 'अपारदर्शी'), T('Transparent', 'पारदर्शी'), T('Translucent', 'पारभासी')],
        answer: 0,
        why: T('Opaque materials do not let us see through.', 'अपारदर्शी सामग्री के आर-पार नहीं दिखता।'),
      },
    ),
  ],
};

const dissolve: Lesson = {
  id: 'science-ch6-dissolve',
  section: 'properties',
  title: T('Dissolves in water, or not', 'जल में घुलनशील या नहीं'),
  steps: [
    step(
      'sharbat',
      T('Ghulan sees his mother mix sugar and salt in water. After a while the sugar and salt cannot be seen.', 'घुलन देखता है कि माँ जल में चीनी और नमक मिलाती हैं। थोड़ी देर बाद चीनी और नमक दिखाई नहीं देते।'),
      d => {
        glass(d, 100, 170, 80, 100, { level: 0.65 });
        grains(d, { x: 76, y: 135, w: 48, h: 28 }, 8, { at: 0.5, hideAt: 1.8, r: 2 });
        d.text([100, 200], T('Stir', 'घोलो'), { at: 0.6, size: 14 });
        arrow(d, [150, 120], [195, 120], { at: 1.4, stroke: 3 });
        glass(d, 245, 170, 80, 100, { level: 0.65, at: 1.6 });
        d.text([245, 200], T('Gone!', 'अदृश्य!'), { at: 2, size: 14 });
      },
      ['soluble and insoluble', 'salt'],
    ),
    step(
      'test',
      T('Put sugar, salt, chalk powder, sand and sawdust in five glasses of water. Stir each one.', 'पाँच गिलास जल में चीनी, नमक, चॉक पाउडर, रेत और बुरादा डालो। हर एक को घोलो।'),
      d => {
        ([['Sugar', 'चीनी'], ['Salt', 'नमक'], ['Chalk', 'चॉक'], ['Sand', 'रेत'], ['Sawdust', 'बुरादा']] as const).forEach(([en, hi], i) => {
          const x = 44 + i * 58;
          glass(d, x, 150, 44, 62, { level: 0.65, at: 0.2 + i * 0.3 });
          label(d, [x, 176], T(en, hi), { at: 0.6 + i * 0.3, size: 12 });
        });
        label(d, [160, 210], T('Predict, stir, wait, look', 'अनुमान, घोलो, रुको, देखो'), { at: 2.2, size: 14 });
      },
      ['sand'],
    ),
    step(
      'result',
      T('Sugar and salt dissolve: soluble. Chalk powder, sand and sawdust do not: insoluble. They stay or sink.', 'चीनी और नमक घुल जाते हैं: घुलनशील। चॉक पाउडर, रेत और बुरादा नहीं घुलते: अघुलनशील। वे तैरते या बैठ जाते हैं।'),
      d => {
        glass(d, 90, 150, 70, 80, { level: 0.65 });
        label(d, [90, 176], T('Sugar, salt', 'चीनी, नमक'), { at: 0.5, size: 13 });
        label(d, [90, 198], T('Soluble', 'घुलनशील'), { at: 0.6, size: 15 });
        tick(d, [90, 220], 0.8);
        glass(d, 230, 150, 70, 80, { level: 0.65, at: 1.2 });
        grains(d, { x: 206, y: 140, w: 48, h: 8 }, 7, { at: 1.4 });
        label(d, [230, 176], T('Chalk, sand, sawdust', 'चॉक, रेत, बुरादा'), { at: 1.5, size: 12 });
        label(d, [230, 198], T('Insoluble', 'अघुलनशील'), { at: 1.6, size: 15 });
        cross(d, [230, 220], 7, 1.8);
      },
      ['soluble and insoluble'],
      {
        question: T('Which dissolves in water?', 'इनमें से जल में कौन घुलता है?'),
        options: [T('Salt', 'नमक'), T('Sand', 'रेत'), T('Sawdust', 'बुरादा')],
        answer: 0,
        why: T('Salt and sugar are soluble; sand and sawdust are not.', 'नमक और चीनी घुलनशील हैं; रेत और बुरादा नहीं।'),
      },
    ),
    step(
      'ors',
      T('Home-made ORS: boiled, cooled 1 litre of water, 6 spoons of sugar and half a spoon of salt. Both dissolve in water.', 'घर पर ओ.आर.एस.: उबालकर ठंडा किया 1 लीटर जल, 6 चम्मच चीनी और आधा चम्मच नमक। दोनों जल में घुल जाते हैं।'),
      d => {
        bottle(d, 90, 170, 100, { text: '1 L' });
        label(d, [90, 195], T('Water', 'जल'), { at: 0.5, size: 13 });
        label(d, [200, 90], T('6 spoons sugar', '6 चम्मच चीनी'), { at: 0.8, size: 14 });
        label(d, [200, 130], '+', { at: 1, size: 22 });
        label(d, [200, 160], T('1/2 spoon salt', 'आधा चम्मच नमक'), { at: 1.2, size: 14 });
      },
      [],
    ),
    step(
      'oxygen',
      T('Some gases dissolve in water too. Oxygen dissolves in water, and animals and plants living in water need it.', 'कुछ गैसें भी जल में घुलती हैं। ऑक्सीजन जल में घुलती है, जल में रहने वाले जंतुओं और पौधों के लिए ज़रूरी है।'),
      d => {
        glass(d, 100, 170, 100, 120, { level: 0.75 });
        animal(d, 'fish', { at: [100, 150], scale: 0.4, start: 0.6 });
        ([[80, 100], [118, 90], [90, 138]] as const).forEach(([x, y], i) => d.circle([x, y], 3, { stroke: 1.5, at: 1 + i * 0.2 }));
        label(d, [220, 100], T('Oxygen in water', 'जल में ऑक्सीजन'), { at: 1.4, size: 14 });
        label(d, [220, 130], T('Fish need it', 'मछली को चाहिए'), { at: 1.8, size: 14 });
      },
      ['gas'],
    ),
  ],
};

const heavy: Lesson = {
  id: 'science-ch6-heavy',
  section: 'properties',
  title: T('Heavy or light: mass', 'भारी या हल्का: द्रव्यमान'),
  steps: [
    step(
      'cups',
      T('Fill 3 equal cups half full: water, sand, pebbles. Weigh each on a scale. Compare the numbers.', 'तीन एक जैसे कप आधे भरो: जल, रेत, कंकड़। हर एक को तराजू पर तौलो। संख्याओं की तुलना करो।'),
      d => {
        ([['Water', 'जल', 0.5], ['Sand', 'रेत', 0.5], ['Pebbles', 'कंकड़', 0.5]] as const).forEach(([en, hi, lv], i) => {
          const x = 62 + i * 98;
          glass(d, x, 140, 50, 56, { level: lv, at: 0.2 + i * 0.4 });
          label(d, [x, 164], T(en, hi), { at: 0.5 + i * 0.4, size: 13 });
          label(d, [x, 190], ['A', 'B', 'C'][i] ?? '', { at: 1, size: 14 });
        });
        label(d, [160, 30], T('Same size cups', 'एक जैसे कप'), { at: 1.4, size: 14 });
      },
      ['mass', 'weighing scale'],
    ),
    step(
      'scale',
      T('The heavier material has more mass. The lighter material has less mass. This works when the amounts take the same space.', 'जो सामग्री भारी है उसका द्रव्यमान अधिक है, हल्की का कम। यह तब सही है जब उनका आयतन समान हो।'),
      d => {
        const pans = balance(d, 160, 190, 14);
        d.rect([pans.left[0] - 14, pans.left[1] - 22], [pans.left[0] + 14, pans.left[1]], { stroke: 2.5, at: 0.6, fill: 'tint', fillOpacity: 0.5 });
        d.rect([pans.right[0] - 14, pans.right[1] - 22], [pans.right[0] + 14, pans.right[1]], { stroke: 2.5, at: 0.6 });
        label(d, [pans.left[0], pans.left[1] + 22], T('More mass', 'अधिक द्रव्यमान'), { at: 1, size: 12 });
        label(d, [pans.right[0], pans.right[1] + 22], T('Less mass', 'कम द्रव्यमान'), { at: 1, size: 12 });
      },
      ['mass', 'mass and weight'],
      {
        question: T('The heavier material has...', 'भारी सामग्री का द्रव्यमान...'),
        options: [T('more mass', 'अधिक होता है'), T('less mass', 'कम होता है')],
        answer: 0,
        why: T('Heavy means more mass, for the same volume.', 'समान आयतन में भारी का अर्थ है अधिक द्रव्यमान।'),
      },
    ),
  ],
};

const volume: Lesson = {
  id: 'science-ch6-volume',
  section: 'properties',
  title: T('Space and volume', 'स्थान और आयतन'),
  steps: [
    step(
      'bag',
      T('Madam Vidya asks the class to put bags on their seats. Nobody can sit: the bags take up the space.', 'विद्या जी बच्चों से बस्ते सीटों पर रखने को कहती हैं। कोई बैठ नहीं पाता: बस्ते ने स्थान घेर लिया।'),
      d => {
        d.rect([90, 120], [210, 136], { stroke: 3 });
        d.line([100, 136], [100, 190], { stroke: 3 });
        d.line([200, 136], [200, 190], { stroke: 3 });
        thing(d, 'bag', { at: [150, 98], size: 22, start: 0.6 });
        label(d, [150, 215], T('The bag takes up the seat', 'बस्ते ने सीट घेर ली'), { at: 1.2, size: 14 });
      },
      ['आयतन'],
    ),
    step(
      'glasses',
      T('Pour water into two equal glasses: one half full, one almost full. The space water takes up is its volume.', 'दो एक जैसे गिलासों में जल डालो: एक आधा भरा, एक लगभग पूरा। जल द्वारा घेरा स्थान उसका आयतन है।'),
      d => {
        glass(d, 100, 170, 70, 100, { level: 0.5 });
        label(d, [100, 195], T('Half full', 'आधा भरा'), { at: 0.6, size: 13 });
        glass(d, 220, 170, 70, 100, { level: 0.92, at: 0.8 });
        label(d, [220, 195], T('Almost full', 'लगभग पूरा'), { at: 1.2, size: 13 });
        label(d, [160, 30], T('More water, more volume', 'अधिक जल, अधिक आयतन'), { at: 1.6, size: 14 });
      },
      ['आयतन'],
    ),
    step(
      'label',
      T('Water bottles are marked 1 L, 500 mL, 200 mL. The label shows the volume of the water inside.', 'पानी की बोतलों पर 1 L, 500 mL, 200 mL लिखा होता है। यह बोतल में जल का आयतन बताता है।'),
      d => {
        bottle(d, 70, 180, 130);
        bottle(d, 160, 180, 100, { at: 0.5 });
        bottle(d, 250, 180, 70, { at: 1 });
        label(d, [70, 204], '1 L', { at: 0.4, size: 16 });
        label(d, [160, 204], '500 mL', { at: 0.9, size: 16 });
        label(d, [250, 204], '200 mL', { at: 1.4, size: 16 });
      },
      ['आयतन'],
      {
        question: T('"500 mL" on a bottle shows its...', 'बोतल पर "500 mL" किसे दर्शाता है?'),
        options: [T('Volume', 'आयतन'), T('Mass', 'द्रव्यमान')],
        answer: 0,
        why: T('mL and L measure volume.', 'mL और L आयतन के मात्रक हैं।'),
      },
    ),
  ],
};

const matter: Lesson = {
  id: 'science-ch6-matter',
  section: 'matter',
  title: T('What is matter?', 'द्रव्य क्या है?'),
  steps: [
    step(
      'matter',
      T('Anything that takes up space and has mass is matter. Water, sand and a cup are all matter.', 'जो वस्तु स्थान घेरती है और जिसका द्रव्यमान होता है, वह द्रव्य है। जल, रेत और कप सब द्रव्य हैं।'),
      d => {
        glass(d, 70, 150, 56, 70, { level: 0.6 });
        d.circle([160, 125], 22, { stroke: 3, at: 0.6 });
        grains(d, { x: 145, y: 112, w: 30, h: 26 }, 9, { at: 0.8 });
        thing(d, 'bowl', { at: [250, 118], size: 28, start: 1.2 });
        label(d, [160, 195], T('Space + mass = matter', 'स्थान + द्रव्यमान = द्रव्य'), { at: 1.8, size: 16 });
      },
      ['material'],
      {
        question: T('Matter is anything that...', 'द्रव्य वह है जो...'),
        options: [T('takes space and has mass', 'स्थान घेरे और जिसका द्रव्यमान हो'), T('is shiny', 'चमकदार हो')],
        answer: 0,
        why: T('Space and mass are the two properties of all matter.', 'स्थान घेरना और द्रव्यमान सभी द्रव्यों के गुण हैं।'),
      },
    ),
    step(
      'units',
      T('Mass tells how much matter. It is measured in g and kg. Volume is the space matter takes. It is measured in mL and L.', 'द्रव्यमान द्रव्य की मात्रा बताता है; इसे g और kg में मापते हैं। आयतन द्रव्य का घेरा स्थान है; इसे mL और L में मापते हैं।'),
      d => {
        tile(d, [90, 70], 110, 40, T('Mass', 'द्रव्यमान'), { size: 16 });
        label(d, [90, 125], 'g   kg', { at: 0.6, size: 22 });
        tile(d, [230, 70], 110, 40, T('Volume', 'आयतन'), { at: 0.8, size: 16 });
        label(d, [230, 125], 'mL   L', { at: 1.2, size: 22 });
        label(d, [160, 190], '1 m³ = 1000 L', { at: 1.8, size: 16 });
      },
      ['mass', 'आयतन'],
    ),
    step(
      'write',
      T('Write a space between the number and the unit: 7 kg, 500 mL. Not 7 kgs. Write L in capital letter and m in small in mL.', 'संख्या और मात्रक के बीच खाली जगह रखो: 7 kg, 500 mL। 7 kgs नहीं। L बड़े अक्षर में, mL में m छोटे अक्षर में लिखो।'),
      d => {
        label(d, [95, 100], '7 kg', { size: 34 });
        tick(d, [95, 140], 0.6);
        label(d, [225, 100], '7 kgs', { at: 0.8, size: 34 });
        cross(d, [225, 140], 10, 1.2);
        label(d, [95, 190], '500 mL', { at: 1.6, size: 24 });
        tick(d, [95, 215], 1.8);
      },
      [],
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  subject: 'science',
  number: 6,
  topicId: 'class6.science.6',
  title: { en: 'Materials Around Us', hi: 'हमारे आस-पास की सामग्री' },
  sections: [
    { id: 'objects', title: T('Observing things around us', 'आस-पास की वस्तुओं का अवलोकन'), ref: '6.1' },
    { id: 'groups', title: T('How to group things', 'वस्तुओं को समूहों में कैसे बाँटें'), ref: '6.2' },
    { id: 'properties', title: T('Properties of materials', 'सामग्रियों के गुण'), ref: '6.3' },
    { id: 'matter', title: T('What is matter?', 'द्रव्य क्या होता है?'), ref: '6.4' },
  ],
  lessons: [around, pots, groups, choose, lustre, hard, seeThrough, dissolve, heavy, volume, matter],
};
