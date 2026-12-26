/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 7: How Things Work (वस्तुएँ कैसे कार्य करती हैं?).
 * Book: Our Wondrous World, deev107.pdf / dhev107.pdf. Lesson ids start with `c4-evs-ch7-`.
 * Test: __tests__/lineart/class4/evs/chapter7.test.ts.
 *
 * Book order: things that help us work, Meera spins a coin, which objects spin, making card spinners (toothpick at the
 * centre or away from it, a square card), spinning things around us (fan, potter's wheel, charkha, lattu), paper
 * boats after the rain, guessing then testing floating and sinking, why weight alone does not decide, the shape of
 * aluminium foil, and making boats.
 */
import { glyph, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  bangle,
  cap,
  ceilingFan,
  charkha,
  coconutBoat,
  coin,
  cross,
  eraser,
  foil,
  label,
  labelled,
  lattu,
  nail,
  named,
  paperBoat,
  pottersWheel,
  spinner,
  stickBoat,
  tick,
  walnutBoat,
  waterTub,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** Objects that spin well and one that does not (page 105). */
export const SPINS = { yes: [cap('Coin', 'सिक्का'), cap('Bangle', 'चूड़ी')], no: [cap('Eraser', 'रबड़')] } as const;

/** The card spinners of Activity 2 (pages 106 to 108) and what the book says about each. */
export const SPINNERS = [
  { card: cap('Toothpick at the centre', 'केंद्र में टूथपिक'), spins: true },
  { card: cap('Toothpick away from the centre', 'केंद्र से दूर टूथपिक'), spins: false },
] as const;

/** Things around us that spin (pages 108 and 109). */
export const SPINNING_THINGS = [cap('Ceiling fan', 'छत का पंखा'), cap("Potter's wheel", 'कुम्हार का चाक'), cap('Charkha', 'चरखा'), cap('Lattu', 'लट्टू')] as const;

/** Aluminium foil: shape decides floating (page 112). */
export const FOIL = [
  { shape: cap('Spread out', 'फैला हुआ'), floats: true },
  { shape: cap('Pressed into a ball', 'दबाकर गेंद'), floats: false },
  { shape: cap('Cup shape', 'कप जैसा'), floats: true },
] as const;

/** The boats the book suggests making (page 113), and what we can make them from. */
export const BOATS = [cap('Ice-cream sticks', 'कुल्फी की डंडियाँ'), cap('Coconut shell', 'नारियल का खोल'), cap('Walnut shells', 'अखरोट के छिलके')] as const;

const SECTIONS: Section[] = [
  { id: 'spin', title: cap('Things that spin', 'घूमने वाली वस्तुएँ'), ref: '7' },
  { id: 'float', title: cap('Floating and sinking', 'तैरना और डूबना'), ref: '7' },
];

// ---------------------------------------------------------------------------------------------------
// Lessons.

const work: Lesson = {
  id: 'c4-evs-ch7-things-work',
  section: 'spin',
  title: cap('Things that help us work', 'काम में मदद करने वाली वस्तुएँ'),
  steps: [
    step(
      'help',
      cap('We use many things every day. A pencil helps us write. A bag helps us carry our books.', 'हम हर दिन कई वस्तुएँ उपयोग करते हैं। पेंसिल लिखने में मदद करती है। बस्ता किताबें ले जाने में मदद करता है।'),
      d => {
        thing(d, 'pencil', { at: [80, 110], size: 40 });
        thing(d, 'bag', { at: [230, 110], size: 40, start: 0.4 });
        label(d, [80, 170], cap('Write', 'लिखना'), { at: 0.3 });
        label(d, [230, 170], cap('Carry books', 'किताबें ले जाना'), { at: 0.7 });
      },
      ['pencil', 'bag', 'work'],
    ),
    step(
      'explorers',
      cap('Meera and Dhruv love finding out how things work. Every weekend they explore something new.', 'मीरा और ध्रुव को यह जानना अच्छा लगता है कि वस्तुएँ कैसे काम करती हैं। हर सप्ताहांत वे कुछ नया खोजते हैं।'),
      d => {
        ground(d);
        named(d, 110, cap('Meera', 'मीरा'), { look: 'girl', height: 84, pose: 'point' });
        named(d, 210, cap('Dhruv', 'ध्रुव'), { look: 'boy', height: 86, facing: 'left', at: 0.3 });
        label(d, [160, 50], '?', { size: 30, at: 0.8 });
      },
      ['friend', 'question'],
      ask(
        cap('What do Meera and Dhruv like to explore?', 'मीरा और ध्रुव क्या खोजना पसंद करते हैं?'),
        cap('How things work', 'वस्तुएँ कैसे काम करती हैं'),
        [cap('Where birds live', 'पक्षी कहाँ रहते हैं'), cap('What to cook', 'क्या पकाएँ')],
        cap('Every weekend they find something new to explore.', 'हर सप्ताहांत वे कुछ नया खोजते हैं।'),
        0,
      ),
    ),
  ],
};

const spinObjects: Lesson = {
  id: 'c4-evs-ch7-spin',
  section: 'spin',
  title: cap('Can it spin?', 'क्या यह घूमता है?'),
  steps: [
    step(
      'coin',
      cap('Meera spins a coin. As it slows down, it starts to wobble.', 'मीरा एक सिक्का घुमाती है। धीमा होने पर वह डगमगाने लगता है।'),
      d => {
        glyph(d, coin, { at: [160, 110], size: 40 });
        [[-1, 0], [1, 0]].forEach(([s]) => d.path([[160 + (s ?? 0) * 50, 80], [160 + (s ?? 0) * 62, 110], [160 + (s ?? 0) * 50, 140]], { stroke: 2, role: 'accent', at: 0.5 }));
        label(d, [160, 196], cap('Spins, then wobbles', 'घूमता है, फिर डगमगाता है'), { at: 0.9 });
      },
      ['coin', 'see'],
    ),
    step(
      'which',
      cap('Some objects, like a coin and a bangle, spin. An eraser does not spin properly.', 'कुछ वस्तुएँ, जैसे सिक्का और चूड़ी, घूमती हैं। रबड़ ठीक से नहीं घूमता।'),
      d => {
        labelled(d, coin, [60, 100], 30, SPINS.yes[0], { gap: 12 });
        labelled(d, bangle, [160, 100], 36, SPINS.yes[1], { start: 0.3, gap: 8 });
        labelled(d, eraser, [260, 100], 32, SPINS.no[0], { start: 0.6, gap: 12 });
        tick(d, [60, 190], { at: 0.5 });
        tick(d, [160, 190], { at: 0.8 });
        cross(d, [260, 190], { at: 1.1 });
      },
      ['coin', 'spin'],
      ask(
        cap('Which of these does not spin properly?', 'इनमें से कौन ठीक से नहीं घूमता?'),
        SPINS.no[0],
        [SPINS.yes[0], SPINS.yes[1]],
        cap('Coins and bangles spin; an eraser does not.', 'सिक्के और चूड़ियाँ घूमती हैं; रबड़ नहीं।'),
        2,
      ),
    ),
  ],
};

const spinners: Lesson = {
  id: 'c4-evs-ch7-spinners',
  section: 'spin',
  title: cap('Make a spinner', 'चकरी बनाओ'),
  steps: [
    step(
      'make',
      cap('Make spinners from pieces of cardboard and toothpicks. Push a toothpick through the card.', 'गत्ते के टुकड़ों और टूथपिक से चकरी बनाओ। टूथपिक को गत्ते में आर-पार लगाओ।'),
      d => {
        d.circle([80, 110], 36, { stroke: 2.5, fill: 'tint', fillOpacity: 0.8 });
        d.line([180, 80], [180, 140], { stroke: 3, role: 'accent', at: 0.3 });
        label(d, [80, 172], cap('Card', 'गत्ता'), { at: 0.2 });
        label(d, [180, 172], cap('Toothpick', 'टूथपिक'), { at: 0.4 });
        spinner(d, [270, 110], 60, { at: 0.8 });
      },
      ['paper', 'toothpick', 'make'],
    ),
    step(
      'centre',
      cap('With the toothpick at the centre, the spinner stays upright and spins. Away from the centre, it does not.', 'टूथपिक केंद्र में हो तो चकरी सीधी खड़ी रहकर घूमती है। केंद्र से दूर हो तो ऐसा नहीं होता।'),
      d => {
        ground(d, 160);
        spinner(d, [90, 120], 80);
        spinner(d, [230, 124], 80, { offset: 24, tilt: 14, at: 0.5 });
        tick(d, [90, 196], { at: 0.4 });
        cross(d, [230, 196], { at: 0.9 });
        label(d, [90, 226], cap('At the centre', 'केंद्र में'), { size: 13, at: 0.4 });
        label(d, [230, 226], cap('Away from centre', 'केंद्र से दूर'), { size: 13, at: 0.9 });
      },
      ['middle', 'balance'],
      ask(
        cap('Where should the toothpick go for the spinner to spin well?', 'चकरी ठीक से घूमे, इसके लिए टूथपिक कहाँ लगाएँ?'),
        cap('At the centre', 'केंद्र में'),
        [cap('Near the edge', 'किनारे के पास'), cap('Anywhere', 'कहीं भी')],
        cap('The spinner with the hole at the centre looks the same from all sides.', 'केंद्र में छेद वाली चकरी सभी ओर से एक जैसी दिखती है।'),
        0,
      ),
    ),
    step(
      'square',
      cap('A square card spinner looks round while it spins. Try other shapes too.', 'चौकोर गत्ते की चकरी घूमते समय गोल दिखती है। दूसरी आकृतियाँ भी आज़माओ।'),
      d => {
        d.rect([50, 80], [110, 140], { stroke: 2.5, fill: 'tint', fillOpacity: 0.8 });
        d.circle([80, 110], 3, { stroke: 2, fill: 'ink', at: 0.2 });
        arrow(d, [130, 110], [180, 110], { at: 0.5 });
        d.circle([240, 110], 42, { stroke: 2.5, role: 'primary', dash: true, at: 0.8 });
        d.rect([219, 89], [261, 131], { stroke: 1.5, role: 'grid', at: 0.8 });
        label(d, [80, 172], cap('Square', 'चौकोर'), { at: 0.3 });
        label(d, [240, 172], cap('Looks round', 'गोल दिखती है'), { at: 1 });
      },
      ['shape', 'square', 'circle'],
    ),
  ],
};

const aroundUs: Lesson = {
  id: 'c4-evs-ch7-spinning-things',
  section: 'spin',
  title: cap('Spinning things around us', 'हमारे आस-पास घूमने वाली वस्तुएँ'),
  steps: [
    step(
      'fan-wheel',
      cap("Many things around us spin, like a ceiling fan and a potter's wheel.", 'हमारे आस-पास कई वस्तुएँ घूमती हैं, जैसे छत का पंखा और कुम्हार का चाक।'),
      d => {
        labelled(d, ceilingFan, [90, 90], 50, SPINNING_THINGS[0], { gap: 4 });
        labelled(d, pottersWheel, [230, 100], 50, SPINNING_THINGS[1], { start: 0.5, gap: 24 });
      },
      ['fan', 'wheel', 'spin'],
    ),
    step(
      'charkha',
      cap('A charkha has a big wheel turned by hand. It twists cotton fibre into thread. Mahatma Gandhi used one to make cloth.', 'चरखे में हाथ से घूमने वाला बड़ा चक्र होता है। यह कपास के रेशों को ऐंठकर धागा बनाता है। महात्मा गाँधी ने कपड़ा बनाने के लिए इसका उपयोग किया।'),
      d => {
        glyph(d, charkha, { at: [130, 110], size: 70 });
        label(d, [130, 210], SPINNING_THINGS[2], { at: 0.6 });
        d.path([[230, 90], [250, 110], [240, 130], [262, 150]], { stroke: 2, role: 'accent', at: 1 });
        label(d, [250, 180], cap('Thread', 'धागा'), { size: 13, at: 1.1 });
      },
      ['cotton', 'thread', 'wheel'],
      ask(
        cap('What does a charkha make from cotton fibre?', 'चरखा कपास के रेशे से क्या बनाता है?'),
        cap('Thread', 'धागा'),
        [cap('Paper', 'कागज़'), cap('Clay pots', 'मिट्टी के बर्तन')],
        cap('Its big wheel twists the fibre into thread.', 'इसका बड़ा चक्र रेशे को ऐंठकर धागा बनाता है।'),
        0,
      ),
    ),
    step(
      'lattu',
      cap('India has had spinning tops for thousands of years. The first ones were clay; the well-loved lattu is mostly wood.', 'भारत में हज़ारों वर्षों से लट्टू का उपयोग होता आया है। पहले ये मिट्टी के बनते थे। लोकप्रिय लट्टू प्रायः लकड़ी का होता है।'),
      d => {
        ground(d);
        glyph(d, lattu, { at: [160, 160], size: 36 });
        d.path([[110, 150], [120, 130], [140, 122]], { stroke: 2, role: 'grid', at: 0.5 });
        d.path([[210, 150], [200, 130], [180, 122]], { stroke: 2, role: 'grid', at: 0.5 });
        label(d, [160, 222], cap('Lattu: wood', 'लट्टू: लकड़ी'), { at: 0.8 });
      },
      ['wood', 'top', 'spin'],
    ),
  ],
};

const boats: Lesson = {
  id: 'c4-evs-ch7-paper-boats',
  section: 'float',
  title: cap('Paper boats after the rain', 'वर्षा के बाद कागज़ की नावें'),
  steps: [
    step(
      'rain',
      cap('After the rain, Meera and Dhruv make paper boats from old newspapers and float them in a puddle.', 'वर्षा के बाद मीरा और ध्रुव पुराने अख़बारों से कागज़ की नावें बनाकर पानी के गड्ढे में तैराते हैं।'),
      d => {
        thing(d, 'cloud', { at: [70, 46], size: 24 });
        thing(d, 'rain', { at: [70, 76], size: 18, start: 0.2 });
        ground(d);
        named(d, 60, cap('Meera', 'मीरा'), { look: 'girl', height: 70, pose: 'point', at: 0.3 });
        d.poly([[100, 196], [120, 186], [230, 186], [250, 196]], { stroke: 2, role: 'primary', fill: 'primary', fillOpacity: 0.15, at: 0.5 });
        paperBoat(d, [175, 178], 40, { at: 0.8 });
        named(d, 280, cap('Dhruv', 'ध्रुव'), { look: 'boy', height: 72, facing: 'left', at: 0.4 });
      },
      ['rain', 'paper', 'boat'],
    ),
    step(
      'flip',
      cap('Some paper boats float properly. Others flip over.', 'कुछ कागज़ की नावें ठीक से तैरती हैं। कुछ पलट जाती हैं।'),
      d => {
        const w = waterTub(d, 30, 290, 80, 200);
        paperBoat(d, [100, w - 10], 60, { at: 0.3 });
        paperBoat(d, [220, w - 4], 60, { flipped: true, at: 0.6 });
        tick(d, [100, 60], { at: 0.5 });
        cross(d, [220, 60], { at: 0.9 });
        label(d, [100, 222], cap('Floats', 'तैरती है'), { size: 13, at: 0.5 });
        label(d, [220, 222], cap('Flips', 'पलटती है'), { size: 13, at: 0.9 });
      },
      ['boat', 'water'],
      ask(
        cap('What happened to some of the paper boats?', 'कुछ कागज़ की नावों का क्या हुआ?'),
        cap('They flipped over', 'वे पलट गईं'),
        [cap('They flew away', 'वे उड़ गईं'), cap('They grew bigger', 'वे बड़ी हो गईं')],
        cap('Some floated properly and some flipped.', 'कुछ ठीक से तैरीं और कुछ पलट गईं।'),
        0,
      ),
    ),
  ],
};

const floatSink: Lesson = {
  id: 'c4-evs-ch7-float-sink',
  section: 'float',
  title: cap('Float or sink?', 'तैरेगा या डूबेगा?'),
  steps: [
    step(
      'guess',
      cap('Fill a bucket with water. First guess if each thing will float or sink. Then drop it in and watch.', 'बाल्टी में पानी भरो। पहले अनुमान लगाओ कि हर वस्तु तैरेगी या डूबेगी। फिर डालकर देखो।'),
      d => {
        thing(d, 'bucket', { at: [100, 150], size: 60 });
        label(d, [230, 90], cap('Guess', 'अनुमान'), { size: 16, at: 0.4 });
        arrow(d, [230, 104], [230, 136], { at: 0.6 });
        label(d, [230, 160], cap('Drop and see', 'डालो और देखो'), { size: 16, at: 0.8 });
      },
      ['water', 'see'],
    ),
    step(
      'leaf-nail',
      cap('A light leaf floats. A heavy iron nail sinks.', 'हल्का पत्ता तैरता है। भारी लोहे की कील डूब जाती है।'),
      d => {
        const w = waterTub(d, 30, 290, 60, 210);
        thing(d, 'leaf', { at: [100, w - 4], size: 22, start: 0.3 });
        glyph(d, nail, { at: [220, 186], size: 18, start: 0.6 });
        label(d, [100, 40], cap('Leaf: floats', 'पत्ता: तैरता है'), { size: 13, at: 0.5 });
        label(d, [220, 40], cap('Nail: sinks', 'कील: डूबती है'), { size: 13, at: 0.8 });
      },
      ['leaf', 'float', 'sink'],
      ask(
        cap('What happens to an iron nail in water?', 'पानी में लोहे की कील का क्या होता है?'),
        cap('It sinks', 'डूब जाती है'),
        [cap('It floats', 'तैरती है'), cap('It melts', 'पिघल जाती है')],
        cap('The heavy nail sinks; the light leaf floats.', 'भारी कील डूबती है; हल्का पत्ता तैरता है।'),
        1,
      ),
    ),
    step(
      'not-weight',
      cap('Do all light things float and all heavy things sink? No. Weight alone does not decide it. Other things matter too.', 'क्या सब हल्की वस्तुएँ तैरती और सब भारी डूबती हैं? नहीं। केवल भार से तय नहीं होता। और बातें भी मायने रखती हैं।'),
      d => {
        d.line([160, 40], [160, 200], { stroke: 2, role: 'grid' });
        label(d, [80, 60], cap('Light', 'हल्का'), { size: 16, at: 0.2 });
        label(d, [240, 60], cap('Heavy', 'भारी'), { size: 16, at: 0.4 });
        label(d, [80, 120], cap('Floats or sinks?', 'तैरे या डूबे?'), { size: 13, at: 0.6 });
        label(d, [240, 120], cap('Floats or sinks?', 'तैरे या डूबे?'), { size: 13, at: 0.8 });
        label(d, [160, 222], cap('Test it to know', 'जानने के लिए जाँचो'), { size: 14, at: 1.1 });
      },
      ['light', 'heavy'],
    ),
  ],
};

const shape: Lesson = {
  id: 'c4-evs-ch7-foil',
  section: 'float',
  title: cap('Shape can change it', 'आकार से बदल सकता है'),
  steps: [
    step(
      'foil',
      cap('Take aluminium foil. Spread out flat, it floats. Shaped like a cup, it floats. Pressed tight into a ball, it sinks.', 'एल्युमिनियम पन्नी लो। फैली हुई हो तो तैरती है। कप जैसी हो तो तैरती है। कसकर गेंद बनाओ तो डूब जाती है।'),
      d => {
        const w = waterTub(d, 20, 300, 60, 210);
        foil(d, [70, w - 2], 60, 'flat', { at: 0.2 });
        foil(d, [160, w - 6], 60, 'cup', { at: 0.5 });
        foil(d, [250, 192], 60, 'ball', { at: 0.8 });
        label(d, [70, 40], FOIL[0].shape, { size: 12, at: 0.3 });
        label(d, [160, 40], FOIL[2].shape, { size: 12, at: 0.6 });
        label(d, [250, 40], FOIL[1].shape, { size: 12, at: 0.9 });
      },
      ['shape', 'float', 'sink'],
      ask(
        cap('Which shape of foil sinks?', 'पन्नी का कौन-सा आकार डूबता है?'),
        FOIL[1].shape,
        [FOIL[0].shape, FOIL[2].shape],
        cap('By changing the shape, we can make the same foil float or sink.', 'आकार बदलकर हम उसी पन्नी को तैरा या डुबा सकते हैं।'),
        1,
      ),
    ),
    step(
      'change',
      cap('So the same thing can float or sink. Changing its shape changed what happened.', 'यानी एक ही वस्तु तैर भी सकती है और डूब भी सकती है। आकार बदलने से परिणाम बदल गया।'),
      d => {
        foil(d, [70, 110], 70, 'cup');
        arrow(d, [110, 110], [150, 110], { at: 0.4 });
        foil(d, [190, 112], 70, 'ball', { at: 0.6 });
        label(d, [70, 170], cap('Floats', 'तैरती'), { size: 13, at: 0.2 });
        label(d, [190, 170], cap('Sinks', 'डूबती'), { size: 13, at: 0.8 });
      },
      ['shape', 'change'],
    ),
  ],
};

const make: Lesson = {
  id: 'c4-evs-ch7-make-boats',
  section: 'float',
  title: cap('Make your own boat', 'अपनी नाव बनाओ'),
  steps: [
    step(
      'kinds',
      cap('In groups of three or four, make a boat from paper, cardboard, ice-cream sticks or clay. Make it different from the others.', 'तीन-चार के समूह में कागज़, गत्ते, कुल्फी की डंडियों या मिट्टी से नाव बनाओ। उसे दूसरों से अलग बनाओ।'),
      d => {
        labelled(d, stickBoat, [60, 100], 40, BOATS[0], { gap: 12, textSize: 12 });
        labelled(d, coconutBoat, [160, 100], 40, BOATS[1], { start: 0.4, gap: 12, textSize: 12 });
        labelled(d, walnutBoat, [260, 100], 34, BOATS[2], { start: 0.8, gap: 16, textSize: 12 });
      },
      ['boat', 'make', 'group'],
      ask(
        cap('Which of these can make a little boat?', 'इनमें से किससे छोटी नाव बन सकती है?'),
        BOATS[1],
        [cap('An iron nail', 'लोहे की कील'), cap('A foil ball', 'पन्नी की गेंद')],
        cap('Coconut shells, walnut shells and ice-cream sticks can all make boats.', 'नारियल के खोल, अखरोट के छिलके और कुल्फी की डंडियों से नावें बन सकती हैं।'),
        0,
      ),
    ),
    step(
      'improve',
      cap('Compare boats. Some are strong and some break easily. Some tip over and some keep their balance. How can you make yours better?', 'नावों की तुलना करो। कुछ मज़बूत हैं, कुछ जल्दी टूटती हैं। कुछ पलटती हैं, कुछ संतुलन बनाए रखती हैं। अपनी नाव को बेहतर कैसे बनाओगे?'),
      d => {
        const w = waterTub(d, 30, 290, 80, 200);
        glyph(d, coconutBoat, { at: [100, w - 6], size: 36, start: 0.3 });
        paperBoat(d, [220, w - 4], 50, { flipped: true, at: 0.6 });
        label(d, [100, 222], cap('Keeps balance', 'संतुलन बना'), { size: 13, at: 0.5 });
        label(d, [220, 222], cap('Tips over', 'पलट गई'), { size: 13, at: 0.9 });
      },
      ['boat', 'balance', 'strength'],
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 7,
  topicId: 'class4.world.7',
  title: chapterTitle(4, 'evs', 7),
  sections: SECTIONS,
  lessons: [work, spinObjects, spinners, aroundUs, boats, floatSink, shape, make],
};
