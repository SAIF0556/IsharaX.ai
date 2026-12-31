/**
 * Picture lessons for Class 3 EVS (The World Around Us), chapter 11: Making Things (कैसे बनीं ये वस्तुएँ?).
 * Book: Our Wondrous World, ceev111.pdf / chev111.pdf. Lesson ids start with `c3-evs-ch11-`.
 * Test: __tests__/lineart/class3/evs/chapter11.test.ts.
 *
 * Book order: clay things at home, Mini and Appooppan the potter, the kiln and patterns on pots, Mini's piggy bank,
 * making your own clay, patterns in nature, repeating patterns, bricks and moulds, Rohan watching a wall rise in
 * Jaipur, mud houses, and safety first. Visits, drawing boxes and the pottery photos are skipped; see the notes file.
 */
import type { Draw } from '@/lineart/draw';
import { ask } from '@/lineart/gen/science/ch1-3-common';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  antTop,
  boot,
  brick,
  brickMould,
  cap,
  clayLump,
  gullak,
  helmet,
  kiln,
  kulhad,
  label,
  named,
  neemLeaf,
  peacock,
  potterWheel,
  sieve,
  squirrel,
  vesselOf,
  vest,
} from '@/lineart/gen/class3/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Clay things at home (page 136). */
export const CLAY_THINGS = [cap('Pot', 'घड़ा'), cap('Piggy bank (gullak)', 'गुल्लक'), cap('Birdbath', 'बर्डबाथ'), cap('Cup (kulhad)', 'कुल्हड़')] as const;

/** How Appooppan makes a pot (pages 136 to 137), in order. */
export const POT_STEPS = [
  cap('Wet the clay with water', 'मिट्टी में पानी डालो'),
  cap('Pound it well', 'अच्छी तरह कूटो'),
  cap('Knead it like dough', 'आटे की तरह सानो'),
  cap('Shape it on the wheel', 'चाक पर आकार दो'),
  cap('Let the pots dry', 'बर्तन सूखने दो'),
  cap('Bake them in the kiln', 'भट्टी में पकाओ'),
] as const;

/** Making your own clay (page 139), in order. */
export const CLAY_STEPS = [
  cap('Collect wet, muddy soil', 'गीली मिट्टी इकट्ठा करो'),
  cap('Sieve out stones and leaves', 'छलनी से कंकड़-पत्ते निकालो'),
  cap('Soak it in a flat vessel', 'परात में पानी में भिगोओ'),
  cap('Throw away the top water', 'ऊपर का पानी फेंको'),
  cap('Make a dough ball', 'सानकर गोला बनाओ'),
] as const;

/** Animals with patterns (page 140). The Hindi book has चीता where the English has tiger. */
export const PATTERN_ANIMALS = [cap('Leopard', 'तेंदुआ'), cap('Squirrel', 'गिलहरी'), cap('Zebra', 'जेबरा'), cap('Peacock', 'मोर'), cap('Butterfly', 'तितली'), cap('Fish', 'मछली')] as const;

/** Buildings made of bricks (page 143). */
export const BRICK_BUILDINGS = [cap('Houses', 'घर'), cap('Schools', 'विद्यालय'), cap('Hospitals', 'अस्पताल')] as const;

/** What Rohan's father always wears at work (page 146). */
export const SAFETY_GEAR = [cap('Helmet with a strap', 'पट्टे वाला हेलमेट'), cap('Safety vest', 'सुरक्षा जैकेट'), cap('Sturdy footwear', 'मजबूत जूते')] as const;

const SECTIONS: Section[] = [
  { id: 'clay', title: cap('A potter’s family', 'कुम्हार का परिवार'), ref: '11' },
  { id: 'make', title: cap('Make your own clay', 'अपनी मिट्टी बनाओ'), ref: '11' },
  { id: 'patterns', title: cap('Patterns', 'प्रतिरूप (पैटर्न)'), ref: '11' },
  { id: 'bricks', title: cap('Brick by brick', 'ईंट पर ईंट'), ref: '11' },
  { id: 'safety', title: cap('Safety first', 'सुरक्षा पहले'), ref: '11' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A shallow birdbath bowl on a short stand at x. */
function birdbath(d: Draw, x: number, y: number, at = d.t): void {
  d.poly([[x - 30, y - 12], [x + 30, y - 12], [x + 20, y], [x - 20, y]], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.6, at });
  d.line([x - 26, y - 9], [x + 26, y - 9], { role: 'primary', stroke: 2.5, at: at + 0.1 });
  d.poly([[x - 6, y], [x + 6, y], [x + 10, y + 20], [x - 10, y + 20]], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.4, at });
}

/** A row of `n` bricks laid as one course, starting at x0 on the line y (bottom). */
function course(d: Draw, x0: number, y: number, n: number, offset: boolean, at: number): void {
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 30 + (offset ? 15 : 0);
    d.rect([x, y - 16], [x + 28, y], { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.45, at: at + i * 0.03 });
  }
}

/** A repeating pattern of shapes along y, from `n` items of `kinds` in turn; `hide` leaves the last as "?". */
function repeat(d: Draw, y: number, kinds: ('circle' | 'triangle' | 'square' | 'line')[], n: number, hide: boolean, at: number): void {
  for (let i = 0; i < n; i++) {
    const x = 30 + i * 37;
    const k = kinds[i % kinds.length] ?? 'circle';
    const t = at + i * 0.08;
    if (hide && i === n - 1) {
      d.rect([x - 13, y - 13], [x + 13, y + 13], { role: 'grid', stroke: 2, dash: true, at: t });
      label(d, [x, y + 6], cap('?', '?'), { at: t, size: 16, role: 'accent' });
    } else if (k === 'circle') d.circle([x, y], 11, { role: 'primary', stroke: 3, fill: 'primary', fillOpacity: 0.4, at: t });
    else if (k === 'triangle') d.poly([[x - 12, y + 10], [x, y - 12], [x + 12, y + 10]], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.4, at: t });
    else if (k === 'square') d.rect([x - 10, y - 10], [x + 10, y + 10], { stroke: 3, at: t });
    else d.line([x, y - 12], [x, y + 12], { stroke: 4, at: t });
  }
}

/** A pattern swatch: spots or stripes in a rounded box at c. */
function swatch(d: Draw, c: Pt, kind: 'spots' | 'stripes', at: number): void {
  const [x, y] = c;
  d.rect([x - 36, y - 26], [x + 36, y + 26], { role: 'accent', stroke: 2.5, fill: kind === 'spots' ? 'glow' : 'tint', fillOpacity: 0.9, at });
  if (kind === 'spots') {
    ([[-22, -12], [0, -14], [22, -10], [-12, 4], [12, 6], [-24, 16], [2, 16], [24, 16]] as Pt[]).forEach(([dx, dy], i) => d.circle([x + dx, y + dy], 4, { role: 'ink', stroke: 1.5, fill: 'ink', fillOpacity: 0.8, at: at + 0.1 + i * 0.02 }));
  } else {
    [-24, -12, 0, 12, 24].forEach((dx, i) => d.line([x + dx, y - 26], [x + dx + 4, y + 26], { stroke: 4, at: at + 0.1 + i * 0.03 }));
  }
}

// ---------------------------------------------------------------------------------------------------
// Lessons.

const clayThings: Lesson = {
  id: 'c3-evs-ch11-clay-things',
  section: 'clay',
  title: cap('Things made of clay', 'मिट्टी की चीजें'),
  steps: [
    step(
      'see',
      cap('You have seen a water pot, a gullak (piggy bank), a birdbath and a kulhad (cup) at home.', 'तुमने घर में पानी का घड़ा, गुल्लक, बर्डबाथ और कुल्हड़ देखे होंगे।'),
      d => {
        ground(d);
        glyph(d, vesselOf('clay'), { at: [44, 196], size: 34, standing: true });
        glyph(d, gullak, { at: [122, 170], size: 24, start: 0.3 });
        birdbath(d, 200, 176, 0.6);
        glyph(d, kulhad, { at: [272, 180], size: 15, start: 0.9 });
        [cap('Pot', 'घड़ा'), cap('Gullak', 'गुल्लक'), cap('Birdbath', 'बर्डबाथ'), cap('Kulhad', 'कुल्हड़')].forEach((t, i) => label(d, [44 + i * 76, 222], t, { at: 0.2 + i * 0.3, size: 12 }));
      },
      ['water'],
    ),
    step(
      'wonder',
      cap('What are these things made of? Who made them, and how? Let us find out.', 'ये चीजें किससे बनी हैं? इन्हें किसने और कैसे बनाया? चलो पता करें।'),
      d => {
        glyph(d, clayLump, { at: [90, 120], size: 40 });
        d.line([140, 120], [180, 120], { stroke: 2.5, at: 0.4 });
        d.path([[172, 114], [180, 120], [172, 126]], { stroke: 2.5, at: 0.4 });
        label(d, [240, 128], cap('?', '?'), { at: 0.6, size: 40, role: 'accent' });
        label(d, [90, 190], cap('Clay', 'मिट्टी'), { at: 0.2, role: 'accent' });
      },
      ['soil'],
      ask(
        cap('A kulhad is a…', 'कुल्हड़ क्या है?'),
        cap('Clay cup', 'मिट्टी का कप'),
        [cap('Metal plate', 'धातु की थाली'), cap('Glass bottle', 'काँच की बोतल')],
        cap('A kulhad is a cup made of clay.', 'कुल्हड़ मिट्टी से बना कप है।'),
        0,
      ),
    ),
  ],
};

const potter: Lesson = {
  id: 'c3-evs-ch11-potter',
  section: 'clay',
  title: cap('Appooppan makes a pot', 'अपुप्पन घड़ा बनाते हैं'),
  steps: [
    step(
      'wet',
      cap('In a town by the sea, Mini watches her Appooppan (grandfather). He wets the clay with just enough water.', 'समुद्र किनारे एक नगर में मिनी अपने अपुप्पन (दादाजी) को देखती है। वे मिट्टी में जरूरत भर पानी डालते हैं।'),
      d => {
        ground(d);
        named(d, 80, cap('Appooppan', 'अपुप्पन'), { look: 'adult', height: 100, pose: 'bend' });
        glyph(d, clayLump, { at: [150, 184], size: 18, start: 0.3 });
        glyph(d, vesselOf('bucket'), { at: [200, 196], size: 18, standing: true, start: 0.5 });
        named(d, 270, cap('Mini', 'मिनी'), { look: 'girl', height: 76, facing: 'left', at: 0.7 });
      },
      ['grandfather', 'water'],
    ),
    step(
      'pound',
      cap('He pounds it well. The clay must be neither too watery nor too dry.', 'वे इसे अच्छी तरह कूटते हैं। मिट्टी न बहुत गीली हो, न बहुत सूखी।'),
      d => {
        glyph(d, clayLump, { at: [90, 130], size: 30 });
        label(d, [90, 180], cap('Too watery', 'बहुत गीली'), { at: 0.2, size: 12, role: 'accent' });
        glyph(d, clayLump, { at: [160, 130], size: 30, start: 0.3 });
        label(d, [160, 180], cap('Just right', 'ठीक'), { at: 0.5, size: 12, role: 'primary' });
        glyph(d, clayLump, { at: [230, 130], size: 30, start: 0.6 });
        label(d, [230, 180], cap('Too dry', 'बहुत सूखी'), { at: 0.8, size: 12, role: 'accent' });
        [70, 84, 98].forEach((x, i) => d.line([x, 112 + i * 2], [x - 2, 124 + i * 2], { role: 'primary', stroke: 2, at: 0.2 }));
        [216, 232, 246].forEach((x, i) => d.path([[x, 112 + i * 4], [x + 4, 118 + i * 4], [x, 122 + i * 4]], { role: 'ink', stroke: 1.5, at: 0.7 }));
      },
      ['dry'],
    ),
    step(
      'knead',
      cap('He kneads the clay like dough.', 'वे मिट्टी को आटे की तरह सानते हैं।'),
      d => {
        ground(d);
        person(d, { at: [130, 196], look: 'adult', height: 100, pose: 'bend' });
        glyph(d, clayLump, { at: [190, 184], size: 20, start: 0.4, move: { at: 0.8, dur: 0.5, translate: [0, 2] } });
        label(d, [190, 222], cap('Knead', 'सानना'), { at: 0.6 });
      },
      ['grandfather'],
    ),
    step(
      'wheel',
      cap('The clay goes on a wheel made of stone. While it spins, his hands give the pot its shape.', 'मिट्टी को पत्थर के बने चाक पर रखा जाता है। चाक घूमते समय उनके हाथ घड़े को आकार देते हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], look: 'adult', height: 96, pose: 'sit' });
        potterWheel(d, 170, { at: 0.3 });
        label(d, [170, 222], cap('Stone wheel', 'पत्थर का चाक'), { at: 0.6, size: 13 });
      },
      ['wheel', 'stone'],
      ask(
        cap('How should the clay be?', 'मिट्टी कैसी होनी चाहिए?'),
        cap('Not too wet, not too dry', 'न बहुत गीली, न सूखी'),
        [cap('Very watery', 'बहुत पानी वाली'), cap('Very dry', 'बहुत सूखी')],
        cap('Appooppan makes sure the clay is neither too watery nor too dry.', 'अपुप्पन ध्यान रखते हैं कि मिट्टी न बहुत गीली हो, न सूखी।'),
        0,
      ),
    ),
  ],
};

const kilnLesson: Lesson = {
  id: 'c3-evs-ch11-kiln',
  section: 'clay',
  title: cap('Into the kiln', 'भट्टी में'),
  steps: [
    step(
      'dry',
      cap('The pots dry. Then Ammu (mother) moves them into a very hot fire inside a big oven.', 'घड़े सूखते हैं। फिर अम्मू (माँ) उन्हें बड़ी भट्टी की तेज आग में रखती हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [40, 40], size: 16 });
        [50, 90].forEach((x, i) => glyph(d, vesselOf('clay'), { at: [x, 196], size: 22, standing: true, start: 0.2 + i * 0.1 }));
        named(d, 150, cap('Ammu', 'अम्मू'), { look: 'woman', height: 96, pose: 'hold', at: 0.4 });
        kiln(d, 250, { at: 0.6, w: 54 });
      },
      ['mother', 'fire'],
    ),
    step(
      'kiln',
      cap('A potter bakes pots in a hot oven called a kiln. After baking, a pot can be used.', 'कुम्हार घड़ों को भट्टी नाम के गरम ओवन में पकाते हैं। पकने के बाद घड़ा काम में लिया जा सकता है।'),
      d => {
        ground(d);
        kiln(d, 160, { w: 80 });
        label(d, [160, 222], cap('Kiln', 'भट्टी'), { at: 0.6, role: 'accent' });
      },
      ['fire'],
    ),
    step(
      'patterns',
      cap('The family makes patterns on some pots. The patterns make the pots look even more beautiful.', 'परिवार कुछ घड़ों पर प्रतिरूप (पैटर्न) बनाता है। इससे घड़े और भी सुंदर लगते हैं।'),
      d => {
        ground(d);
        glyph(d, vesselOf('clay'), { at: [160, 196], size: 70, standing: true });
        [142, 162].forEach((y, r) => {
          for (let i = 0; i < 5; i++) {
            const x = 128 + i * 16;
            d.poly([[x - 6, y + 6], [x, y - 6], [x + 6, y + 6]], { role: r === 0 ? 'ink' : 'primary', stroke: 2, at: 0.4 + i * 0.05 + r * 0.2 });
          }
        });
        label(d, [270, 100], cap('Pattern', 'पैटर्न'), { at: 0.9, role: 'accent' });
      },
      ['pattern'],
      ask(
        cap("What is a potter's oven called?", 'कुम्हार के ओवन को क्या कहते हैं?'),
        cap('Kiln', 'भट्टी'),
        [cap('Wheel', 'चाक'), cap('Mould', 'साँचा')],
        cap('Pots are baked in the kiln so they are ready to use.', 'घड़े भट्टी में पकाए जाते हैं ताकि वे उपयोग के लिए तैयार हों।'),
        0,
      ),
    ),
  ],
};

const piggy: Lesson = {
  id: 'c3-evs-ch11-piggy-bank',
  section: 'clay',
  title: cap("Mini's piggy bank", 'मिनी की गुल्लक'),
  steps: [
    step(
      'help',
      cap('Mini is still small, so she does not work the wheel. With her grandfather, she draws designs on pots and paints them.', 'मिनी अभी छोटी है, इसलिए चाक नहीं चलाती। वह दादाजी के साथ घड़ों पर डिजाइन बनाकर उनमें रंग भरती है।'),
      d => {
        ground(d);
        named(d, 90, cap('Mini', 'मिनी'), { look: 'girl', height: 80, pose: 'hold' });
        glyph(d, vesselOf('clay'), { at: [170, 196], size: 40, standing: true, start: 0.3 });
        [0, 1, 2, 3].forEach(i => d.circle([156 + i * 10, 150], 3, { role: 'primary', stroke: 2, fill: 'primary', fillOpacity: 1, at: 0.5 + i * 0.1 }));
      },
      ['pattern'],
    ),
    step(
      'save',
      cap('Her favourite clay thing is her piggy bank. She makes patterns on it. She saves money in it.', 'उसकी सबसे प्यारी चीज उसकी गुल्लक है। वह उस पर पैटर्न बनाती है और उसमें पैसे बचाती है।'),
      d => {
        glyph(d, gullak, { at: [160, 130], size: 60 });
        d.circle([160, 46], 10, { role: 'accent', stroke: 2.5, fill: 'glow', fillOpacity: 1, at: 0.4, move: { at: 0.6, dur: 0.5, translate: [0, 22] } });
        label(d, [160, 214], cap('Gullak', 'गुल्लक'), { at: 0.2, role: 'accent' });
      },
      [],
      ask(
        cap('What does Mini keep in her gullak?', 'मिनी अपनी गुल्लक में क्या रखती है?'),
        cap('Money she saves', 'बचाए हुए पैसे'),
        [cap('Water', 'पानी'), cap('Clay', 'मिट्टी')],
        cap('Mini uses her piggy bank to save money.', 'मिनी गुल्लक में पैसे बचाती है।'),
        0,
      ),
    ),
  ],
};

const makeClay: Lesson = {
  id: 'c3-evs-ch11-make-clay',
  section: 'make',
  title: cap('Make your own clay', 'अपनी मिट्टी बनाओ'),
  steps: [
    step(
      'collect',
      cap('Do this with an elder. Collect soil from a wet or muddy place.', 'यह किसी बड़े के साथ करो। गीली या कीचड़ वाली जगह से मिट्टी इकट्ठा करो।'),
      d => {
        ground(d);
        d.poly(arc0(160, 196, 90, 14), { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.4 });
        person(d, { at: [110, 196], look: 'woman', height: 90, pose: 'dig', start: 0.3 });
        person(d, { at: [210, 196], look: 'girl', height: 70, pose: 'squat', facing: 'left', start: 0.5 });
        label(d, [160, 222], CLAY_STEPS[0], { at: 0.7, size: 13 });
      },
      ['soil'],
    ),
    step(
      'sieve',
      cap('Take out pebbles, stones, sand, leaves and plant parts with a net or sieve.', 'जाली या छलनी से कंकड़, पत्थर, रेत, पत्ते और पौधों के टुकड़े निकालो।'),
      d => {
        glyph(d, sieve, { at: [160, 100], size: 50 });
        ([[100, 190], [120, 196], [210, 190]] as Pt[]).forEach((c, i) => d.circle(c, 6, { stroke: 2, fill: 'grid', fillOpacity: 1, at: 0.4 + i * 0.1 }));
        thing(d, 'leaf', { at: [240, 186], size: 10, start: 0.7 });
        label(d, [160, 222], CLAY_STEPS[1], { at: 0.8, size: 13 });
      },
      ['stone', 'sand', 'leaf'],
    ),
    step(
      'soak',
      cap('Soak the soil in a wide, flat pan of water. Leave it for some days. Then pour away the top water.', 'मिट्टी को पानी भरी चौड़ी परात में भिगो दो। कुछ दिन ऐसे ही छोड़ दो। फिर ऊपर का पानी निकाल दो।'),
      d => {
        d.poly([[60, 120], [260, 120], [240, 170], [80, 170]], { stroke: 3, fill: 'grid', fillOpacity: 0.5 });
        d.poly([[66, 128], [254, 128], [248, 142], [72, 142]], { role: 'primary', stroke: 1, fill: 'primary', fillOpacity: 0.35, at: 0.3 });
        d.poly([[72, 142], [248, 142], [240, 168], [80, 168]], { role: 'accent', stroke: 1, fill: 'accent', fillOpacity: 0.6, at: 0.4 });
        label(d, [290, 132], cap('Water', 'पानी'), { at: 0.5, size: 12, anchor: 'end' });
        label(d, [160, 200], cap('A few days', 'कुछ दिन'), { at: 0.7, role: 'accent' });
      },
      ['water', 'soil'],
    ),
    step(
      'dough',
      cap('Knead the clay until it rolls into a ball. Shape two things you like, and leave them out in the sun.', 'मिट्टी को तब तक गूँधो जब तक उसका गोला न बन जाए। अपनी पसंद की दो चीजें बनाकर धूप में सुखाओ।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [270, 40], size: 18 });
        d.circle([70, 170], 22, { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.6 });
        glyph(d, kulhad, { at: [160, 180], size: 15, start: 0.4 });
        glyph(d, gullak, { at: [230, 176], size: 20, start: 0.6 });
        label(d, [70, 222], cap('Ball', 'गोला'), { at: 0.2, size: 13 });
        label(d, [195, 222], cap('Two things', 'दो चीजें'), { at: 0.7, size: 13 });
      },
      ['sun', 'dry'],
      ask(
        cap('What do we use to take out stones from the soil?', 'मिट्टी से कंकड़ किससे निकालते हैं?'),
        cap('A sieve', 'छलनी'),
        [cap('A spoon', 'चम्मच'), cap('A kiln', 'भट्टी')],
        cap('A net or sieve removes pebbles, stones and leaves.', 'जाली या छलनी कंकड़, पत्थर और पत्ते निकालती है।'),
        0,
      ),
    ),
  ],
};

/** A low mound of soil (half-ellipse) on the ground. */
function arc0(x: number, y: number, w: number, h: number): Pt[] {
  return Array.from({ length: 13 }, (_, i) => {
    const a = Math.PI + (i * Math.PI) / 12;
    return [x + Math.cos(a) * w * 0.5, y + Math.sin(a) * h] as Pt;
  });
}

const naturePatterns: Lesson = {
  id: 'c3-evs-ch11-nature-patterns',
  section: 'patterns',
  title: cap('Patterns in nature', 'प्रकृति में पैटर्न'),
  steps: [
    step(
      'spots',
      cap('Patterns are everywhere in nature: spots on a leopard, stripes on a squirrel.', 'प्रकृति में हर जगह पैटर्न हैं: तेंदुए पर धब्बे, गिलहरी पर धारियाँ।'),
      d => {
        swatch(d, [90, 90], 'spots', 0);
        label(d, [90, 140], cap('Leopard spots', 'तेंदुए के धब्बे'), { at: 0.2, size: 13 });
        glyph(d, squirrel, { at: [230, 100], size: 40, start: 0.4 });
        label(d, [230, 160], cap('Squirrel stripes', 'गिलहरी की धारियाँ'), { at: 0.6, size: 13 });
        label(d, [160, 214], cap('Artists get ideas from nature', 'कलाकार प्रकृति से विचार लेते हैं'), { at: 0.9, size: 13, role: 'accent' });
      },
      ['pattern', 'squirrel'],
    ),
    step(
      'neem',
      cap('Look at the leaves on a neem branch. They make a pattern.', 'नीम की टहनी पर पत्तियाँ देखो। वे एक पैटर्न बनाती हैं।'),
      d => {
        glyph(d, neemLeaf, { at: [160, 110], size: 80 });
        label(d, [270, 110], cap('Neem', 'नीम'), { at: 0.5, role: 'primary' });
      },
      ['leaf', 'pattern'],
    ),
    step(
      'animals',
      cap('Patterns are also on a zebra, peacock, cat, tiger, butterfly and fish.', 'जेबरा, मोर, बिल्ली, बाघ, तितली और मछली पर भी पैटर्न होते हैं।'),
      d => {
        swatch(d, [60, 80], 'stripes', 0);
        glyph(d, peacock, { at: [160, 80], size: 36, start: 0.2 });
        animal(d, 'butterfly', { at: [260, 80], scale: 1.4, start: 0.4 });
        animal(d, 'fish', { at: [110, 170], scale: 1.4, start: 0.6 });
        animal(d, 'cat', { at: [220, 196], scale: 0.8, start: 0.8 });
        label(d, [60, 124], cap('Zebra', 'जेबरा'), { at: 0.1, size: 12 });
        label(d, [160, 124], cap('Peacock', 'मोर'), { at: 0.3, size: 12 });
        label(d, [260, 124], cap('Butterfly', 'तितली'), { at: 0.5, size: 12 });
        label(d, [110, 214], cap('Fish', 'मछली'), { at: 0.7, size: 12 });
        label(d, [220, 222], cap('Cat', 'बिल्ली'), { at: 0.9, size: 12 });
      },
      ['zebra', 'peacock', 'butterfly', 'fish', 'cat'],
      ask(
        cap('What pattern does a leopard have?', 'तेंदुए पर कौन-सा पैटर्न होता है?'),
        cap('Spots', 'धब्बे'),
        [cap('Stripes', 'धारियाँ'), cap('Squares', 'चौकोर')],
        cap('The book names spots on a leopard and stripes on a squirrel.', 'किताब में तेंदुए पर धब्बे और गिलहरी पर धारियाँ बताई गई हैं।'),
        0,
      ),
    ),
  ],
};

const repeating: Lesson = {
  id: 'c3-evs-ch11-repeat',
  section: 'patterns',
  title: cap('Repeating patterns', 'दोहराते पैटर्न'),
  steps: [
    step(
      'shapes',
      cap('A pattern repeats shapes and lines again and again.', 'पैटर्न में आकार और रेखाएँ बार-बार दोहराई जाती हैं।'),
      d => {
        repeat(d, 70, ['circle', 'triangle'], 8, false, 0);
        repeat(d, 130, ['square', 'line', 'line'], 8, false, 0.6);
        repeat(d, 190, ['triangle', 'triangle', 'circle'], 8, false, 1.2);
      },
      ['pattern'],
    ),
    step(
      'next',
      cap('What comes next? Look at the shapes that repeat.', 'आगे क्या आएगा? दोहराते आकार देखो।'),
      d => {
        repeat(d, 90, ['circle', 'triangle'], 8, true, 0);
        repeat(d, 170, ['square', 'line', 'line'], 8, true, 0.6);
      },
      ['pattern'],
      ask(
        cap('Circle, triangle, circle, triangle… what comes next?', 'गोला, त्रिभुज, गोला, त्रिभुज… आगे क्या?'),
        cap('Circle', 'गोला'),
        [cap('Triangle', 'त्रिभुज'), cap('Square', 'चौकोर')],
        cap('The two shapes take turns, so a circle comes after a triangle.', 'दोनों आकार बारी-बारी आते हैं, इसलिए त्रिभुज के बाद गोला।'),
        0,
      ),
    ),
  ],
};

const bricks: Lesson = {
  id: 'c3-evs-ch11-bricks',
  section: 'bricks',
  title: cap('How bricks are made', 'ईंटें कैसे बनती हैं'),
  steps: [
    step(
      'mud',
      cap('Bricks are made of mud, just like the pots Appooppan makes.', 'ईंटें भी मिट्टी से बनती हैं, जैसे अपुप्पन के घड़े।'),
      d => {
        glyph(d, clayLump, { at: [80, 120], size: 36 });
        d.line([130, 120], [180, 120], { stroke: 2.5, at: 0.3 });
        d.path([[172, 114], [180, 120], [172, 126]], { stroke: 2.5, at: 0.3 });
        glyph(d, brick, { at: [240, 120], size: 40, start: 0.5 });
        label(d, [80, 180], cap('Mud', 'मिट्टी'), { at: 0.2 });
        label(d, [240, 180], cap('Brick', 'ईंट'), { at: 0.6 });
      },
      ['brick', 'soil'],
    ),
    step(
      'mould',
      cap('Like idli or kulfi moulds, bricks are shaped in moulds. A brick turns hard after it is baked in a kiln.', 'इडली या कुल्फी के साँचों की तरह ईंटें साँचों में बनती हैं। भट्टी में पकने पर ईंट सख्त हो जाती है।'),
      d => {
        ground(d);
        glyph(d, brickMould, { at: [70, 120], size: 40 });
        label(d, [70, 160], cap('Mould', 'साँचा'), { at: 0.2, size: 13 });
        kiln(d, 230, { at: 0.5, w: 60 });
        label(d, [230, 222], cap('Kiln', 'भट्टी'), { at: 0.7, size: 13 });
      },
      ['brick', 'fire'],
    ),
    step(
      'use',
      cap('Bricks are used to build houses, schools and hospitals.', 'ईंटों से घर, विद्यालय और अस्पताल बनते हैं।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [60, 196], size: 40 });
        thing(d, 'school', { at: [160, 196], size: 44, start: 0.3 });
        d.rect([230, 120], [290, 196], { stroke: 3, fill: 'tint', fillOpacity: 0.5, at: 0.6 });
        d.line([260, 134], [260, 162], { role: 'accent', stroke: 5, at: 0.7 });
        d.line([246, 148], [274, 148], { role: 'accent', stroke: 5, at: 0.7 });
        BRICK_BUILDINGS.forEach((b, i) => label(d, [60 + i * 100, 222], b, { at: 0.2 + i * 0.3, size: 13 }));
      },
      ['school', 'hospital', 'brick'],
      ask(
        cap('What makes a brick hard?', 'ईंट सख्त कैसे होती है?'),
        cap('Baking in a kiln', 'भट्टी में पकाना'),
        [cap('Soaking in water', 'पानी में भिगोना'), cap('Painting it', 'रंग करना')],
        cap('Baking in a kiln makes a brick hard and strong.', 'भट्टी में पकाने से ईंट सख्त और मजबूत बनती है।'),
        0,
      ),
    ),
  ],
};

const wall: Lesson = {
  id: 'c3-evs-ch11-wall',
  section: 'bricks',
  title: cap('Rohan watches a wall', 'रोहन दीवार बनते देखता है'),
  steps: [
    step(
      'rohan',
      cap('Rohan lives in Jaipur with his father. He enjoys watching builders put up brick walls.', 'रोहन अपने पिता के साथ जयपुर में रहता है। उसे मिस्त्रियों को ईंट की दीवार खड़ी करते देखना अच्छा लगता है।'),
      d => {
        ground(d);
        named(d, 70, cap('Father', 'पिता'), { look: 'adult', height: 100, pose: 'hold' });
        course(d, 110, 196, 4, false, 0.3);
        course(d, 110, 180, 3, true, 0.5);
        named(d, 270, cap('Rohan', 'रोहन'), { look: 'boy', height: 76, facing: 'left', at: 0.7 });
      },
      ['father', 'wall', 'brick'],
    ),
    step(
      'grow',
      cap('Day by day, brick by brick, the wall was finished. After a few months, it was a big building.', 'दिन-ब-दिन, ईंट पर ईंट रखकर दीवार पूरी हुई। कुछ महीनों बाद वहाँ एक बड़ी इमारत बन गई।'),
      d => {
        ground(d);
        course(d, 20, 196, 3, false, 0);
        label(d, [60, 222], cap('Day 1', 'दिन 1'), { at: 0.1, size: 12 });
        for (let r = 0; r < 5; r++) course(d, 120, 196 - r * 16, 2, r % 2 === 1, 0.3 + r * 0.1);
        label(d, [150, 222], cap('Days later', 'कुछ दिन बाद'), { at: 0.8, size: 12 });
        d.rect([230, 60], [300, 196], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.3, at: 1.1 });
        for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) d.rect([240 + c * 32, 72 + r * 30], [256 + c * 32, 90 + r * 30], { stroke: 2, fill: 'tint', fillOpacity: 1, at: 1.2 });
        label(d, [265, 222], cap('Months later', 'महीनों बाद'), { at: 1.3, size: 12 });
      },
      ['wall', 'city'],
      ask(
        cap('Where do Rohan and his father live?', 'रोहन और उसके पिता कहाँ रहते हैं?'),
        cap('Jaipur', 'जयपुर'),
        [cap('By the sea', 'समुद्र किनारे'), cap('In a forest', 'जंगल में')],
        cap('Rohan lives in Jaipur; Mini lives in a town by the sea.', 'रोहन जयपुर में रहता है; मिनी समुद्र किनारे।'),
        0,
      ),
    ),
  ],
};

const mudHouse: Lesson = {
  id: 'c3-evs-ch11-mud-house',
  section: 'bricks',
  title: cap('Mud houses keep cool', 'मिट्टी के घर ठंडे रहते हैं'),
  steps: [
    step(
      'house',
      cap('In some warm places, people make mud houses that stay cool inside. They use grass and wood too.', 'कुछ गर्म जगहों पर लोग मिट्टी के घर बनाते हैं जो अंदर से ठंडे रहते हैं। वे घास और लकड़ी भी लगाते हैं।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [40, 40], size: 18 });
        d.rect([110, 130], [230, 196], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.5, at: 0.2 });
        d.rect([156, 156], [184, 196], { stroke: 2.5, fill: 'ink', fillOpacity: 0.2, at: 0.3 });
        d.poly([[96, 134], [170, 70], [244, 134]], { role: 'primary', stroke: 3, fill: 'tint', fillOpacity: 0.8, at: 0.4 });
        [118, 140, 162, 184, 206, 228].forEach((x, i) => d.line([x, 132], [170 + (x - 170) * 0.15, 80], { role: 'primary', stroke: 1.5, at: 0.5 + i * 0.03 }));
        label(d, [280, 100], cap('Grass roof', 'घास की छत'), { at: 0.7, size: 12 });
        label(d, [280, 170], cap('Mud walls', 'मिट्टी की दीवार'), { at: 0.8, size: 12 });
        label(d, [170, 222], cap('Cool inside', 'अंदर ठंडा'), { at: 0.9, size: 13, role: 'primary' });
      },
      ['grass', 'wood', 'cool'],
    ),
    step(
      'dung',
      cap('Instead of cement, many use cow dung for smooth walls and floors. It keeps heat out and stops insects coming in.', 'सीमेंट की जगह कई लोग दीवारों और फर्श पर गोबर लीपते हैं। इससे गर्मी बाहर रहती है और कीड़े अंदर नहीं आते।'),
      d => {
        ground(d);
        animal(d, 'cow', { at: [70, 170], scale: 1.1 });
        d.rect([150, 120], [290, 196], { role: 'accent', stroke: 3, fill: 'accent', fillOpacity: 0.35, at: 0.4 });
        glyph(d, antTop, { at: [220, 70], size: 20, start: 0.6 });
        d.line([200, 50], [240, 90], { role: 'accent', stroke: 4, at: 0.7 });
        d.line([240, 50], [200, 90], { role: 'accent', stroke: 4, at: 0.7 });
        label(d, [220, 108], cap('Insects stay out', 'कीड़े दूर'), { at: 0.8, size: 12 });
        label(d, [220, 222], cap('Smooth floor and walls', 'चिकना फर्श और दीवारें'), { at: 0.9, size: 12 });
      },
      ['cow', 'wall'],
      ask(
        cap('Why do people put cow dung on floors?', 'लोग फर्श पर गोबर क्यों लीपते हैं?'),
        cap('Keeps heat and insects out', 'गर्मी और कीड़े दूर रहते हैं'),
        [cap('Makes it shiny', 'फर्श चमकता है'), cap('Makes it wet', 'फर्श गीला रहता है')],
        cap('A layer of cow dung keeps the hut cool and keeps insects away.', 'गोबर की परत झोपड़ी को ठंडा रखती है और कीड़ों को दूर भगाती है।'),
        0,
      ),
    ),
  ],
};

const safety: Lesson = {
  id: 'c3-evs-ch11-safety',
  section: 'safety',
  title: cap('Safety first', 'सुरक्षा पहले'),
  steps: [
    step(
      'rules',
      cap("Rohan's father follows the safety rules at work.", 'रोहन के पिता काम पर सुरक्षा के नियम मानते हैं।'),
      d => {
        ground(d);
        named(d, 120, cap('Father', 'पिता'), { look: 'adult', height: 110 });
        glyph(d, helmet, { at: [120, 66], size: 14, start: 0.4 });
        course(d, 180, 196, 3, false, 0.5);
        course(d, 180, 180, 2, true, 0.6);
      },
      ['father', 'safe'],
    ),
    step(
      'gear',
      cap('To stay safe at work, he puts on a strapped helmet, a safety vest and strong shoes every time.', 'काम पर सुरक्षित रहने के लिए वे हर बार पट्टे वाला हेलमेट, सुरक्षा जैकेट और मजबूत जूते पहनते हैं।'),
      d => {
        glyph(d, helmet, { at: [60, 100], size: 36 });
        glyph(d, vest, { at: [160, 100], size: 40, start: 0.4 });
        glyph(d, boot, { at: [260, 104], size: 36, start: 0.8 });
        SAFETY_GEAR.forEach((g, i) => label(d, [60 + i * 100, 176], g, { at: 0.2 + i * 0.4, size: 12 }));
      },
      ['helmet', 'shoes', 'safe'],
      ask(
        cap('What does Rohan’s father wear on his head?', 'रोहन के पिता सिर पर क्या पहनते हैं?'),
        cap('A helmet with a strap', 'पट्टे वाला हेलमेट'),
        [cap('A cap', 'टोपी'), cap('Nothing', 'कुछ नहीं')],
        cap('A helmet with a strap keeps his head safe at work.', 'पट्टे वाला हेलमेट काम पर सिर को सुरक्षित रखता है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_11: Chapter = {
  klass: 3,
  subject: 'evs',
  number: 11,
  topicId: 'class3.world.11',
  title: chapterTitle(3, 'evs', 11),
  sections: SECTIONS,
  lessons: [clayThings, potter, kilnLesson, piggy, makeClay, naturePatterns, repeating, bricks, wall, mudHouse, safety],
};
