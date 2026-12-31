/**
 * Picture lessons for Class 3 Arts, chapter 5: Festivals, Occasions, and Celebrations (त्योहार, उत्सव और समारोह).
 * Book: Bansuri – I, cebu105.pdf / chbu105.pdf. Lesson ids start with `c3-arts-ch5-`.
 * Test: __tests__/lineart/class3/arts/chapter5.test.ts.
 *
 * Book order: how we celebrate (food, decoration, music, dance, festive dress, people together), Activity 1 floor and
 * wall designs (rangoli by joining dots), Activity 2 garlands and torans (three steps), Activity 3 a paper lantern
 * (join two edges into a cylinder), Activity 4 clay lamps (shape, dry in the sun, paint and decorate), Activity 5
 * paper jewellery (a bracelet in five steps). Music and dance are shown as things you see (people dancing, a drum).
 */
import { front, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  bracelet,
  cap,
  deepak,
  dotGrid,
  doorway,
  flower,
  gridPoints,
  joinDots,
  label,
  lantern,
  patternBand,
  toran,
} from '@/lineart/gen/class3/arts/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Ways we show festive joy (page 35). */
export const WAYS = [
  cap('Special food', 'खास भोजन'),
  cap('Decorating the home', 'घर की सजावट'),
  cap('Music and dance', 'संगीत और नृत्य'),
  cap('Festive clothes', 'त्योहार की पोशाक'),
  cap('People coming together', 'लोगों का मिलना-जुलना'),
] as const;

/** Activity 2: making a toran, in order. */
export const TORAN_STEPS: readonly Bi[] = [
  cap('Take a thread as long as your arm', 'अपने हाथ जितना लंबा धागा लो'),
  cap('Stick on flowers and leaves in a pattern', 'फूल-पत्तियाँ पैटर्न में चिपकाओ'),
  cap('Hang it over a door', 'उसे दरवाज़े पर लगाओ'),
];

/** Activity 4: making a clay lamp, in order. */
export const LAMP_STEPS: readonly Bi[] = [
  cap('Shape the clay into a lamp', 'मिट्टी से दीपक का आकार बनाओ'),
  cap('Dry it in the sun', 'उसे धूप में सुखाओ'),
  cap('Paint it with colours', 'उस पर रंग करो'),
  cap('Decorate it with designs', 'उसे डिज़ाइन से सजाओ'),
];

/** Activity 5: a paper bracelet in five steps. */
export const BRACELET_STEPS: readonly Bi[] = [
  cap('Cut two paper strips', 'कागज़ की दो पट्टियाँ लो'),
  cap('Colour one strip', 'एक पट्टी में रंग भरो'),
  cap('Colour the other a new colour', 'दूसरी में अलग रंग भरो'),
  cap('Draw designs and patterns', 'डिज़ाइन और पैटर्न बनाओ'),
  cap('Wrap and stick round your wrist', 'कलाई पर लपेटकर चिपकाओ'),
];

/** The rangoli on a 3 x 3 dot grid: a diamond joining the four middle-edge dots, then a cross. */
export const RANGOLI_LINES = [
  [1, 5],
  [5, 7],
  [7, 3],
  [3, 1],
  [0, 8],
  [2, 6],
] as const;

const SECTIONS: Section[] = [
  { id: 'celebrate', title: cap('How we celebrate', 'हम कैसे मनाते हैं'), ref: '5' },
  { id: 'floor', title: cap('Floor and wall designs', 'फर्श एवं दीवार पर डिज़ाइन'), ref: '5' },
  { id: 'toran', title: cap('Garlands and torans', 'फूलों की माला और तोरण'), ref: '5' },
  { id: 'lantern', title: cap('A paper lantern', 'कागज़ से कंदील'), ref: '5' },
  { id: 'lamp', title: cap('Clay lamps', 'मिट्टी के दीपक'), ref: '5' },
  { id: 'jewellery', title: cap('Make jewellery', 'आभूषण बनाएँ'), ref: '5' },
];

// ---------------------------------------------------------------------------------------------------
// How we celebrate

const celebrate: Lesson = {
  id: 'c3-arts-ch5-celebrate',
  section: 'celebrate',
  title: cap('Festivals fill us with joy', 'त्योहार खुशियाँ लाते हैं'),
  steps: [
    step(
      'joy',
      cap('All through the year we have festivals. Homes are lit up and decorated. Friends and family meet.', 'साल भर त्योहार आते हैं। घर रोशनी से जगमगाते और सजते हैं। मित्र और परिवार मिलते हैं।'),
      d => {
        ground(d);
        thing(d, 'house', { at: [86, 150], size: 54, start: 0.2 });
        toran(d, [46, 112], [126, 112], 5, { at: 0.8 });
        [176, 206, 236].forEach((x, i) => deepak(d, [x, 196], 22, { flame: true, at: 1.6 + i * 0.3 }));
        front(d, { at: [282, 196], look: 'girl', pose: 'armsUp', height: 92, start: 2.6 });
      },
      ['festival', 'light', 'decoration', 'family'],
    ),
    step(
      'ways',
      cap('We show our joy with food, decoration, music and dance, festive clothes and by coming together.', 'हम भोजन, सजावट, संगीत-नृत्य, त्योहार की पोशाक और मिलजुलकर अपनी खुशी दिखाते हैं।'),
      d => {
        ground(d);
        thing(d, 'bowl', { at: [40, 184], size: 22, start: 0.2 });
        thing(d, 'apple', { at: [40, 160], size: 12, start: 0.4 });
        thing(d, 'drum', { at: [96, 176], size: 22, start: 0.6 });
        front(d, { at: [160, 196], look: 'woman', pose: 'armsUp', height: 110, start: 1 });
        front(d, { at: [220, 196], look: 'boy', pose: 'oneLeg', height: 94, start: 1.4 });
        front(d, { at: [280, 196], look: 'adult', pose: 'clap', height: 116, start: 1.8 });
        label(d, [160, 30], WAYS[4], { at: 2.4 });
      },
      ['food', 'music', 'dance', 'together'],
      ask(
        cap('Which is a way to celebrate?', 'त्योहार मनाने का एक तरीका कौन-सा है?'),
        WAYS[1],
        [cap('Staying alone in a dark room', 'अँधेरे कमरे में अकेले रहना'), cap('Throwing away food', 'खाना फेंकना')],
        cap('Decorating our homes is one way to show joy.', 'घर सजाना खुशी दिखाने का एक तरीका है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Floor and wall designs: rangoli by joining dots (Activity 1)

const rangoli: Lesson = {
  id: 'c3-arts-ch5-rangoli',
  section: 'floor',
  title: cap('A rangoli from dots', 'बिंदुओं से रंगोली'),
  steps: [
    step(
      'dots',
      cap('Step 1: Make rows of dots, the same distance apart.', 'चरण 1: बराबर दूरी पर बिंदुओं की पंक्तियाँ बनाओ।'),
      d => {
        dotGrid(d, gridPoints([160, 116], 3, 60), { at: 0.2 });
      },
      ['dot', 'floor', 'art'],
    ),
    step(
      'join',
      cap('Step 2: Join the dots with lines. A diamond and a cross appear.', 'चरण 2: बिंदुओं को रेखाओं से जोड़ो। एक हीरा और एक क्रॉस बन जाते हैं।'),
      d => {
        const pts = gridPoints([160, 116], 3, 60);
        dotGrid(d, pts, { at: 0 });
        joinDots(d, pts, RANGOLI_LINES, { at: 0.5 });
      },
      ['join', 'dot', 'line'],
      ask(
        cap('How do you make this rangoli?', 'यह रंगोली कैसे बनाते हैं?'),
        cap('Join the dots with lines', 'बिंदुओं को रेखाओं से जोड़कर'),
        [cap('Rub out all the dots', 'सारे बिंदु मिटाकर'), cap('Pour water on it', 'उस पर पानी डालकर')],
        cap('Lines from dot to dot make the design.', 'एक बिंदु से दूसरे तक की रेखाएँ डिज़ाइन बनाती हैं।'),
        0,
      ),
    ),
    step(
      'fill',
      cap('Step 3: Add petals and colour. Rangoli is made on floors; designs are painted on walls too.', 'चरण 3: पंखुड़ियाँ और रंग जोड़ो। रंगोली फर्श पर बनती है; दीवारों पर भी डिज़ाइन बनाए जाते हैं।'),
      d => {
        const pts = gridPoints([160, 116], 3, 60);
        dotGrid(d, pts, { at: 0 });
        joinDots(d, pts, RANGOLI_LINES, { at: 0, dur: 0.1 });
        flower(d, [160, 116], 30, 8, { at: 1.4 });
        ([[160, 40], [236, 116], [160, 192], [84, 116]] as Pt[]).forEach((p, i) => flower(d, p, 14, 5, { at: 2.2 + i * 0.3 }));
      },
      ['flower', 'wall', 'decoration'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Garlands and torans (Activity 2)

const torans: Lesson = {
  id: 'c3-arts-ch5-toran',
  section: 'toran',
  title: cap('Make a toran', 'तोरण बनाओ'),
  steps: [
    step(
      'thread',
      cap('Step 1: Take a thread as long as your arm.', 'चरण 1: अपने हाथ जितना लंबा धागा लो।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], look: 'girl', pose: 'armsOut', height: 120, start: 0.2 });
        d.line([40, 120], [124, 120], { role: 'primary', stroke: 3, at: 1, dur: 0.6 });
        arrow(d, [180, 120], [140, 120], { at: 1.8, role: 'grid' });
        label(d, [236, 124], cap('Arm length', 'हाथ की लंबाई'), { at: 1.9 });
      },
      ['thread', 'hand'],
    ),
    step(
      'pattern',
      cap('Step 2: Stick flowers and leaves on the thread in a pattern: flower, leaf, flower, leaf.', 'चरण 2: फूल और पत्तियाँ धागे पर पैटर्न में चिपकाओ: फूल, पत्ती, फूल, पत्ती।'),
      d => {
        toran(d, [30, 90], [290, 90], 9, { at: 0.2 });
      },
      ['flower', 'leaf', 'pattern'],
      ask(
        cap('Flower, leaf, flower, leaf ... what comes next?', 'फूल, पत्ती, फूल, पत्ती ... आगे क्या आएगा?'),
        cap('Flower', 'फूल'),
        [cap('Leaf', 'पत्ती'), cap('Stone', 'पत्थर')],
        cap('The pattern repeats, so a flower comes after a leaf.', 'पैटर्न दोहराता है, इसलिए पत्ती के बाद फूल आता है।'),
        2,
      ),
    ),
    step(
      'hang',
      cap('Step 3: Hang your toran over a door. Flowers make it bright and fragrant.', 'चरण 3: अपना तोरण दरवाज़े पर लगाओ। फूल उसे सुंदर और सुगंधित बनाते हैं।'),
      d => {
        ground(d);
        doorway(d, 100, 220, 50, 196, { at: 0.2 });
        toran(d, [100, 58], [220, 58], 7, { at: 0.8 });
      },
      ['door', 'garland', 'flower'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// A paper lantern (Activity 3)

const lanterns: Lesson = {
  id: 'c3-arts-ch5-lantern',
  section: 'lantern',
  title: cap('Make a paper lantern', 'कागज़ से कंदील बनाओ'),
  steps: [
    step(
      'sheet',
      cap('Step 1: Take a sheet of paper. Cut a jali pattern in it, as you did before.', 'चरण 1: कागज़ की एक शीट लो। उसमें पहले की तरह जाली का पैटर्न काटो।'),
      d => {
        d.rect([60, 60], [260, 170], { stroke: 2.5, at: 0.2 });
        [100, 140, 180, 220].forEach((x, i) => d.poly([[x, 90], [x + 8, 115], [x, 140], [x - 8, 115]], { stroke: 2, role: 'accent', at: 0.8 + i * 0.2 }));
        thing(d, 'scissors', { at: [270, 200], size: 20, start: 0.4 });
      },
      ['paper', 'scissors', 'pattern'],
    ),
    step(
      'roll',
      cap('Step 2: Roll the paper and join two edges with glue. Now it is a cylinder.', 'चरण 2: कागज़ को मोड़ो और दो किनारों को गोंद से जोड़ो। अब यह बेलनाकार है।'),
      d => {
        d.path([[40, 70], [40, 170]], { stroke: 2.5, role: 'primary', at: 0.2 });
        d.path([[120, 70], [120, 170]], { stroke: 2.5, role: 'primary', at: 0.2 });
        d.rect([40, 70], [120, 170], { stroke: 2, at: 0 });
        arrow(d, [40, 190], [120, 190], { at: 0.6, role: 'grid' });
        arrow(d, [140, 120], [184, 120], { at: 1 });
        lantern(d, 240, 70, 170, 70, { holes: false, tassels: false, at: 1.3 });
        d.line([240, 72], [240, 182], { stroke: 3, role: 'primary', at: 2.4 });
        label(d, [240, 214], cap('Edges joined', 'किनारे जुड़े'), { at: 2.6 });
      },
      ['paper', 'join', 'cylinder', 'glue'],
      ask(
        cap('What shape is the paper after you join two edges?', 'दो किनारे जोड़ने पर कागज़ किस आकार का बनता है?'),
        cap('A cylinder', 'बेलन'),
        [cap('A flat square', 'चपटा वर्ग'), cap('A triangle', 'त्रिभुज')],
        cap('Rolled paper with its edges joined is a cylinder, like a tube.', 'मोड़कर किनारे जोड़ा कागज़ नली जैसा बेलन बन जाता है।'),
        0,
      ),
    ),
    step(
      'finish',
      cap('Step 3: Add a handle and paper tassels. Use many colours to make it bright.', 'चरण 3: एक हत्था और कागज़ की झालर लगाओ। इसे सुंदर बनाने के लिए कई रंग लगाओ।'),
      d => {
        lantern(d, 110, 70, 160, 80, { at: 0.2 });
        lantern(d, 220, 80, 160, 70, { at: 1.2 });
        patternBand(d, 'zigzag', 190, 250, 96, 10, { at: 2.6 });
      },
      ['decoration', 'paper', 'colour'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Clay lamps (Activity 4)

const lamps: Lesson = {
  id: 'c3-arts-ch5-clay-lamp',
  section: 'lamp',
  title: cap('Make a clay lamp', 'मिट्टी का दीपक बनाओ'),
  steps: [
    step(
      'shape',
      cap('Step 1: Roll a ball of clay. Press your thumb in the middle. Pinch one side to make a spout.', 'चरण 1: मिट्टी की गोली बनाओ। बीच में अँगूठे से दबाओ। एक ओर चुटकी से नोक बनाओ।'),
      d => {
        ground(d);
        d.circle([60, 176], 20, { stroke: 3, fill: 'tint', at: 0.2 });
        arrow(d, [90, 176], [120, 176], { at: 0.6 });
        d.path([[130, 172], [150, 196], [190, 196], [210, 172]], { stroke: 3, at: 0.9 });
        d.path([[146, 172], [170, 186], [194, 172]], { stroke: 2, role: 'grid', at: 1.2 });
        arrow(d, [220, 176], [240, 176], { at: 1.6 });
        deepak(d, [276, 196], 50, { at: 1.9 });
      },
      ['soil', 'lamp', 'shape'],
    ),
    step(
      'dry',
      cap('Step 2: Dry your lamp in the sun.', 'चरण 2: अपने दीपक को धूप में सुखाओ।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [160, 60], size: 30, start: 0.2 });
        [110, 160, 210].forEach((x, i) => deepak(d, [x, 196], 40, { at: 0.8 + i * 0.3 }));
      },
      ['sun', 'dry', 'lamp'],
      ask(
        cap('After shaping, what do you do with the clay lamp?', 'आकार देने के बाद मिट्टी के दीपक का क्या करते हो?'),
        cap('Dry it in the sun', 'धूप में सुखाते हैं'),
        [cap('Put it in water', 'पानी में डालते हैं'), cap('Squash it flat', 'उसे पिचका देते हैं')],
        cap('The sun makes the clay hard, so the lamp keeps its shape.', 'धूप से मिट्टी सख्त होती है, इसलिए दीपक का आकार बना रहता है।'),
        0,
      ),
    ),
    step(
      'paint',
      cap('Step 3: Paint it with colours and designs. Add mirrors, tape or bindis. Lamps come in many shapes.', 'चरण 3: रंग और डिज़ाइन से रंगो। काँच, टेप या बिंदियाँ लगाओ। दीपक कई आकार के बनते हैं।'),
      d => {
        ground(d);
        deepak(d, [80, 196], 70, { dots: true, flame: true, at: 0.2 });
        deepak(d, [230, 196], 56, { at: 1.2 });
        patternBand(d, 'zigzag', 210, 250, 182, 8, { at: 1.8 });
      },
      ['paint', 'mirror', 'bindi', 'lamp'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Make jewellery (Activity 5)

const jewellery: Lesson = {
  id: 'c3-arts-ch5-bracelet',
  section: 'jewellery',
  title: cap('Make a paper bracelet', 'कागज़ का कंगन बनाओ'),
  steps: [
    step(
      'strips',
      cap('Step 1: Take two paper strips that fit round your wrist. Step 2 and 3: Colour each strip a different colour, like two flowers you like.', 'चरण 1: कलाई पर लिपटने लायक कागज़ की दो पट्टियाँ लो। चरण 2 और 3: हर पट्टी में अलग रंग भरो, जैसे दो मनपसंद फूल।'),
      d => {
        d.rect([40, 70], [280, 96], { stroke: 2.5, at: 0.2 });
        d.rect([40, 140], [280, 166], { stroke: 2.5, at: 0.5 });
        [50, 70, 90, 110, 130, 150, 170, 190, 210, 230, 250, 270].forEach((x, i) => d.line([x, 72], [x, 94], { stroke: 1, at: 1 + i * 0.04 }));
        [50, 70, 90, 110, 130, 150, 170, 190, 210, 230, 250].forEach((x, i) => d.line([x, 164], [x + 20, 142], { stroke: 1, at: 1.6 + i * 0.04 }));
        flower(d, [22, 83], 12, 5, { at: 2.2 });
        flower(d, [22, 153], 12, 8, { at: 2.4 });
      },
      ['paper', 'colour', 'flower'],
    ),
    step(
      'decorate',
      cap('Step 4: Draw designs and patterns. Stick on other things to decorate the strips.', 'चरण 4: डिज़ाइन और पैटर्न बनाओ। पट्टियों को सजाने के लिए दूसरी चीज़ें चिपकाओ।'),
      d => {
        d.rect([40, 70], [280, 96], { stroke: 2.5, at: 0 });
        patternBand(d, 'dots', 46, 274, 83, 16, { at: 0.3 });
        d.rect([40, 140], [280, 166], { stroke: 2.5, at: 0 });
        patternBand(d, 'zigzag', 46, 274, 153, 14, { at: 1.4 });
      },
      ['draw', 'pattern', 'decoration'],
    ),
    step(
      'wrap',
      cap('Step 5: Wrap each strip round your wrist and stick the ends. Your bracelets are ready!', 'चरण 5: हर पट्टी को कलाई पर लपेटो और सिरे चिपकाओ। तुम्हारे कंगन तैयार हैं!'),
      d => {
        bracelet(d, [100, 120], 50, 26, 'dots', { at: 0.2 });
        bracelet(d, [230, 120], 50, 26, 'zigzag', { at: 1.2 });
      },
      ['glue', 'tape', 'gift'],
      ask(
        cap('How many steps does the bracelet take?', 'कंगन बनाने में कितने चरण हैं?'),
        cap(String(BRACELET_STEPS.length), String(BRACELET_STEPS.length)),
        [cap('2', '2'), cap('9', '9')],
        cap('Strips, colour, a new colour, designs, then wrap and stick.', 'पट्टियाँ, रंग, नया रंग, डिज़ाइन, फिर लपेटो और चिपकाओ।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 5,
  topicId: 'class3.arts.5',
  title: chapterTitle(3, 'arts', 5),
  sections: SECTIONS,
  lessons: [celebrate, rangoli, torans, lanterns, lamps, jewellery],
};
