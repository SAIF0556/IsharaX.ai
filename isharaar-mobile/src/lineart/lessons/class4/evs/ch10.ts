/**
 * Picture lessons for Class 4 EVS (The World Around Us), chapter 10: Our Sky (हमारा आकाश).
 * Book: Our Wondrous World, deev110.pdf / dhev110.pdf. Lesson ids start with `c4-evs-ch10-`.
 * Test: __tests__/lineart/class4/evs/chapter10.test.ts.
 *
 * Book order: the sky in the morning, afternoon and night; the Sun and its journey across the sky; shadows (long,
 * short, long again), the torch-and-stick activity, the Sun moving from East to West, the sundial and Jantar Mantar,
 * shadow play; the night sky, the shapes of the Moon, Poornima and Amavasya, Moon festivals, and Chandrayaan.
 */
import { arc, front, glyph, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  cap,
  diya,
  label,
  lander,
  moonShape,
  panel,
  samratYantra,
  shadowOnGround,
  sundial,
  torch,
  twinkle,
} from '@/lineart/gen/class4/evs/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** What the book fills in for each time of day (page 151). */
export const SKY_TIMES = [
  { time: cap('Morning', 'सुबह'), seen: cap('Orange sky, orange Sun', 'नारंगी आकाश, नारंगी सूर्य') },
  { time: cap('Afternoon', 'दोपहर'), seen: cap('Strong sunlight', 'तेज़ धूप') },
  { time: cap('Night', 'रात'), seen: cap('Moon and stars', 'चंद्रमा और तारे') },
] as const;

/** Shadow length through the day (page 153): long, short, long again (the other way). */
export const SHADOWS = [
  { time: cap('Morning', 'सुबह'), length: cap('Long', 'लंबी') },
  { time: cap('Noon', 'दोपहर'), length: cap('Short', 'छोटी') },
  { time: cap('Evening', 'शाम'), length: cap('Long', 'लंबी') },
] as const;

/** The cities where Raja Jai Singh of Jaipur built Jantar Mantar (page 156). */
export const JANTAR_MANTAR = [cap('Jaipur', 'जयपुर'), cap('Ujjain', 'उज्जैन'), cap('Delhi', 'दिल्ली'), cap('Varanasi', 'वाराणसी'), cap('Mathura', 'मथुरा')] as const;

/** Shapes of the Moon (page 158). */
export const MOON_SHAPES = [
  { shape: 'full', name: cap('Full: Poornima', 'पूरा: पूर्णिमा') },
  { shape: 'crescent', name: cap("Like a 'C'", "'C' जैसा") },
  { shape: 'half', name: cap('Cut in half', 'बीच से कटा') },
  { shape: 'none', name: cap('New Moon (Amavasya)', 'अमावस्या') },
] as const;

/** Festivals and the Moon (page 159). */
export const MOON_FESTIVALS = [
  { festival: cap('Diwali', 'दीवाली'), moon: cap('No Moon', 'चंद्रमा नहीं') },
  { festival: cap('Rakshabandhan', 'रक्षाबंधन'), moon: cap('Full Moon', 'पूर्ण चंद्रमा') },
  { festival: cap('Guru Poornima', 'गुरु पूर्णिमा'), moon: cap('Full Moon', 'पूर्ण चंद्रमा') },
  { festival: cap('Buddha Poornima', 'बुद्ध पूर्णिमा'), moon: cap('Full Moon', 'पूर्ण चंद्रमा') },
  { festival: cap('Eid', 'ईद'), moon: cap('First Moon after the new Moon', 'अमावस्या के बाद पहला चाँद') },
] as const;

/** Chandrayaan (page 160). */
export const CHANDRAYAAN = { date: '23 August 2023', lander: cap('Vikram', 'विक्रम') } as const;

const SECTIONS: Section[] = [
  { id: 'sun', title: cap('Pictures of the sky', 'आकाश के चित्र'), ref: '10' },
  { id: 'shadows', title: cap('The shadows', 'छाया'), ref: '10' },
  { id: 'night', title: cap('Night sky', 'रात का आकाश'), ref: '10' },
];

const EAST = cap('East', 'पूर्व');
const WEST = cap('West', 'पश्चिम');

// ---------------------------------------------------------------------------------------------------
// Lessons.

const skies: Lesson = {
  id: 'c4-evs-ch10-skies',
  section: 'sun',
  title: cap('The sky through the day', 'दिनभर का आकाश'),
  steps: [
    step(
      'three-skies',
      cap('The sky looks different through the day: an orange Sun at sunrise, strong sunlight in the afternoon, the Moon and stars at night.', 'दिनभर आकाश अलग दिखता है: सुबह नारंगी सूर्य, दोपहर में तेज़ धूप, रात को चंद्रमा और तारे।'),
      d => {
        SKY_TIMES.forEach((t, i) => {
          const x = 58 + i * 102;
          panel(d, [x - 46, 40], [x + 46, 170], { at: i * 0.4 });
          d.text([x, 196], t.time, { size: 14, at: i * 0.4 + 0.1 });
        });
        thing(d, 'sun', { at: [58, 150], size: 18, start: 0.2 });
        d.line([16, 160], [100, 160], { stroke: 2, at: 0.2 });
        thing(d, 'sun', { at: [160, 80], size: 22, start: 0.6 });
        thing(d, 'moon', { at: [250, 80], size: 18, start: 1 });
        twinkle(d, [286, 110], 6, { at: 1.1 });
        twinkle(d, [236, 136], 5, { at: 1.2 });
        twinkle(d, [280, 60], 5, { at: 1.3 });
      },
      ['sky', 'morning', 'afternoon', 'night'],
      ask(
        cap('What do we see in the night sky?', 'रात के आकाश में हम क्या देखते हैं?'),
        SKY_TIMES[2].seen,
        [SKY_TIMES[1].seen, cap('An orange Sun', 'नारंगी सूर्य')],
        cap('Sunlight is strong in the afternoon; the Moon and stars come at night.', 'दोपहर में धूप तेज़ होती है; रात को चंद्रमा और तारे दिखते हैं।'),
        0,
      ),
    ),
    step(
      'changes',
      cap("The sky's colour changes, the Sun's colour seems to change, and the Moon's size and shape seem to change too.", 'आकाश का रंग बदलता है, सूर्य का रंग बदलता लगता है, और चंद्रमा का आकार और रूप भी बदलता लगता है।'),
      d => {
        moonShape(d, [70, 100], 26, 'full');
        moonShape(d, [160, 100], 26, 'half', { at: 0.4 });
        moonShape(d, [250, 100], 26, 'crescent', { at: 0.8 });
        label(d, [160, 170], cap('The Moon seems to change shape', 'चंद्रमा का रूप बदलता लगता है'), { at: 1.1 });
      },
      ['moon', 'shape', 'sky'],
    ),
  ],
};

const sun: Lesson = {
  id: 'c4-evs-ch10-sun',
  section: 'sun',
  title: cap('The Sun and its journey', 'सूर्य और उसकी यात्रा'),
  steps: [
    step(
      'brightest',
      cap('Nothing in the sky shines brighter than the Sun. While it shines, we see no other stars. The Sun gives us light and heat.', 'सूर्य आकाश की सबसे चमकीली वस्तु है। यह इतना चमकीला है कि बाकी तारे नहीं दिखते। यह हमें प्रकाश और ऊष्मा देता है।'),
      d => {
        thing(d, 'sun', { at: [110, 110], size: 50 });
        label(d, [240, 96], cap('Light', 'प्रकाश'), { size: 16, at: 0.5 });
        label(d, [240, 136], cap('Heat', 'ऊष्मा'), { size: 16, at: 0.7 });
      },
      ['sun', 'light', 'heat'],
      ask(
        cap('What is the brightest object in the sky?', 'आकाश की सबसे चमकीली वस्तु कौन-सी है?'),
        cap('The Sun', 'सूर्य'),
        [cap('The Moon', 'चंद्रमा'), cap('A star at night', 'रात का एक तारा')],
        cap('When the Sun is up, other stars cannot be seen.', 'जब सूर्य होता है, बाकी तारे नहीं दिखते।'),
        0,
      ),
    ),
    step(
      'journey',
      cap('The Sun seems to rise in the morning, climb till it is overhead, then go down on the other side of the sky until it disappears.', 'सूर्य सुबह उगता प्रतीत होता है, सिर के ऊपर तक चढ़ता है, फिर आकाश के दूसरी ओर नीचे जाकर छिप जाता है।'),
      d => {
        ground(d);
        d.path(arc([160, 196], 130, 180, 360, 24, 140), { stroke: 1.5, role: 'grid', dash: true });
        thing(d, 'sun', { at: [40, 170], size: 14, start: 0.2 });
        thing(d, 'sun', { at: [160, 66], size: 14, start: 0.6 });
        thing(d, 'sun', { at: [280, 170], size: 14, start: 1 });
        label(d, [40, 222], EAST, { at: 0.3 });
        label(d, [160, 40], cap('Overhead', 'सिर के ऊपर'), { size: 13, at: 0.7 });
        label(d, [280, 222], WEST, { at: 1.1 });
      },
      ['sun', 'morning', 'evening'],
    ),
  ],
};

const shadows: Lesson = {
  id: 'c4-evs-ch10-shadows',
  section: 'shadows',
  title: cap('Long and short shadows', 'लंबी और छोटी छाया'),
  steps: [
    step(
      'follow',
      cap('Your shadow moves along with you. If you run, it runs too. If you make a different pose, the shape of the shadow changes.', 'तुम्हारी छाया तुम्हारे साथ चलती है। तुम दौड़ो तो वह भी दौड़ती है। अलग मुद्रा बनाओ तो छाया का आकार बदल जाता है।'),
      d => {
        ground(d);
        thing(d, 'sun', { at: [30, 50], size: 16 });
        front(d, { at: [90, 196], pose: 'stand', height: 70 });
        shadowOnGround(d, 90, 70, { at: 0.3 });
        front(d, { at: [220, 196], pose: 'armsOut', height: 70, start: 0.6 });
        shadowOnGround(d, 220, 70, { at: 0.8 });
        label(d, [155, 222], cap('Shadow', 'छाया'), { at: 1 });
      },
      ['shape', 'sun'],
    ),
    step(
      'times',
      cap('Morning shadows are long, noon shadows are short, and evening shadows are long again, but they point the opposite way.', 'सुबह की छाया लंबी, दोपहर की छाया छोटी, और शाम की छाया फिर लंबी होती है, पर उलटी दिशा में।'),
      d => {
        ground(d);
        [55, 160, 265].forEach((x, i) => {
          thing(d, 'tree', { at: [x, 196], size: 26, start: i * 0.4 });
          const s = SHADOWS[i];
          if (s) {
            d.text([x, 60], s.time, { size: 13, at: i * 0.4 });
            label(d, [x, 222], s.length, { size: 13, at: i * 0.4 + 0.3 });
          }
        });
        shadowOnGround(d, 55, 48, { at: 0.2 });
        shadowOnGround(d, 160, 12, { at: 0.6 });
        shadowOnGround(d, 265, -48, { at: 1 });
      },
      ['long', 'short', 'noon'],
      ask(
        cap('When is a shadow shortest?', 'छाया सबसे छोटी कब होती है?'),
        cap('At noon', 'दोपहर में'),
        [cap('In the morning', 'सुबह'), cap('In the evening', 'शाम को')],
        cap('Morning and evening shadows are long; noon shadows are short.', 'सुबह और शाम की छाया लंबी, दोपहर की छोटी।'),
        0,
      ),
    ),
  ],
};

const torchStick: Lesson = {
  id: 'c4-evs-ch10-torch',
  section: 'shadows',
  title: cap('A torch and a stick', 'टॉर्च और छड़ी'),
  steps: [
    step(
      'setup',
      cap('Shut every door and window so the room goes dark. Keep a stick still, point a torch at it, and look at its shadow.', 'दरवाज़े-खिड़कियाँ बंद करके कमरा अँधेरा करो। एक छड़ी स्थिर पकड़ो और उस पर टॉर्च की रोशनी डालो। उसकी छाया देखो।'),
      d => {
        d.rect([10, 30], [310, 210], { stroke: 0, fill: 'ink', fillOpacity: 0.12 });
        glyph(d, torch, { at: [60, 120], size: 34, start: 0.2 });
        d.line([160, 90], [160, 160], { stroke: 4, at: 0.4 });
        d.poly([[160, 92], [260, 60], [260, 190], [160, 158]], { stroke: 0, fill: 'ink', fillOpacity: 0.35, at: 0.7 });
        label(d, [160, 186], cap('Stick', 'छड़ी'), { size: 13, at: 0.5 });
        label(d, [270, 214], cap('Shadow', 'छाया'), { size: 13, at: 0.9 });
      },
      ['torch', 'dark', 'light'],
    ),
    step(
      'distance',
      cap('Move the stick. When the stick is close to the light, its shadow is bigger. Further away, the shadow is smaller.', 'छड़ी को आगे-पीछे करो। छड़ी रोशनी के पास हो तो छाया बड़ी होती है। दूर हो तो छाया छोटी।'),
      d => {
        glyph(d, torch, { at: [40, 70], size: 22 });
        d.line([90, 55], [90, 85], { stroke: 3, at: 0.2 });
        d.poly([[90, 56], [300, 30], [300, 110], [90, 84]], { stroke: 0, fill: 'ink', fillOpacity: 0.3, at: 0.3 });
        label(d, [210, 128], cap('Close: big shadow', 'पास: बड़ी छाया'), { size: 13, at: 0.4 });
        glyph(d, torch, { at: [40, 180], size: 22, start: 0.6 });
        d.line([200, 166], [200, 194], { stroke: 3, at: 0.7 });
        d.poly([[200, 167], [300, 160], [300, 200], [200, 193]], { stroke: 0, fill: 'ink', fillOpacity: 0.3, at: 0.8 });
        label(d, [150, 222], cap('Far: small shadow', 'दूर: छोटी छाया'), { size: 13, at: 0.9 });
      },
      ['big', 'small', 'light'],
      ask(
        cap('The stick moves close to the torch. What happens to the shadow?', 'छड़ी टॉर्च के पास आती है। छाया का क्या होता है?'),
        cap('It gets bigger', 'बड़ी हो जाती है'),
        [cap('It gets smaller', 'छोटी हो जाती है'), cap('It goes away', 'गायब हो जाती है')],
        cap('Close to the light, the shadow is bigger.', 'रोशनी के पास छाया बड़ी होती है।'),
        0,
      ),
    ),
    step(
      'direction',
      cap('Now change the direction of the torch. When the light comes from a new direction, the shadow points a new way too.', 'अब टॉर्च की दिशा बदलो। रोशनी नई दिशा से आए तो छाया भी नई ओर पड़ती है।'),
      d => {
        ground(d);
        d.line([160, 40], [160, 210], { stroke: 1.5, role: 'grid', dash: true });
        glyph(d, torch, { at: [36, 110], size: 22, rotate: 30, start: 0.1 });
        d.line([80, 196], [80, 140], { stroke: 4, at: 0.2 });
        shadowOnGround(d, 80, 66, { at: 0.4 });
        glyph(d, torch, { at: [290, 110], size: 22, rotate: 150, start: 0.7 });
        d.line([250, 196], [250, 140], { stroke: 4, at: 0.8 });
        shadowOnGround(d, 250, -66, { at: 1 });
      },
      ['torch', 'light'],
      ask(
        cap('What happens to the shadow when the torch changes direction?', 'टॉर्च की दिशा बदलने पर छाया का क्या होता है?'),
        cap('It changes direction', 'उसकी दिशा बदलती है'),
        [cap('It stays the same', 'वैसी ही रहती है'), cap('It turns into light', 'रोशनी बन जाती है')],
        cap('The shadow follows the change in the light.', 'छाया रोशनी के बदलने के साथ बदलती है।'),
        0,
      ),
    ),
  ],
};

const sunShadow: Lesson = {
  id: 'c4-evs-ch10-sun-shadow',
  section: 'shadows',
  title: cap('The Sun moves, the shadow turns', 'सूर्य चले, छाया मुड़े'),
  steps: [
    step(
      'east-west',
      cap('The Sun seems to move from the East to overhead by noon, then slowly towards the West in the afternoon.', 'सूर्य पूर्व से दोपहर तक सिर के ऊपर आता प्रतीत होता है, फिर दोपहर बाद धीरे-धीरे पश्चिम की ओर जाता है।'),
      d => {
        ground(d);
        arrow(d, [70, 150], [140, 70], { at: 0.3 });
        arrow(d, [180, 70], [250, 150], { at: 0.8 });
        thing(d, 'sun', { at: [40, 170], size: 14 });
        thing(d, 'sun', { at: [160, 56], size: 14, start: 0.5 });
        thing(d, 'sun', { at: [280, 170], size: 14, start: 1 });
        label(d, [40, 222], EAST, { at: 0.1 });
        label(d, [280, 222], WEST, { at: 1.1 });
      },
      ['east', 'west', 'sun', 'noon'],
    ),
    step(
      'turns',
      cap('Because the Sun moves across the sky, the direction of a shadow changes too. Morning and evening shadows point different ways.', 'सूर्य आकाश में चलता है, इसलिए छाया की दिशा भी बदलती है। सुबह और शाम की छाया अलग-अलग ओर पड़ती है।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: 'stand', height: 60 });
        thing(d, 'sun', { at: [30, 150], size: 12, start: 0.2 });
        shadowOnGround(d, 160, 100, { at: 0.4 });
        label(d, [240, 222], cap('Morning shadow', 'सुबह की छाया'), { size: 12, at: 0.5 });
        thing(d, 'sun', { at: [290, 150], size: 12, start: 0.9 });
        shadowOnGround(d, 160, -100, { at: 1.1 });
        label(d, [80, 222], cap('Evening shadow', 'शाम की छाया'), { size: 12, at: 1.2 });
      },
      ['morning', 'evening', 'sun'],
      ask(
        cap('You stand in one spot. Why does your shadow point another way in the afternoon?', 'तुम एक जगह खड़े हो। दोपहर बाद तुम्हारी छाया दूसरी ओर क्यों पड़ती है?'),
        cap('The Sun has moved', 'सूर्य की जगह बदल गई'),
        [cap('You have grown', 'तुम बड़े हो गए'), cap('The ground turned', 'ज़मीन घूम गई')],
        cap('The Sun seems to move from East to West, so the shadow turns.', 'सूर्य पूर्व से पश्चिम की ओर चलता प्रतीत होता है, इसलिए छाया मुड़ती है।'),
        0,
      ),
    ),
  ],
};

const sundials: Lesson = {
  id: 'c4-evs-ch10-sundial',
  section: 'shadows',
  title: cap('Telling time with shadows', 'छाया से समय'),
  steps: [
    step(
      'sundial',
      cap('We can tell the time by looking at shadows. Long ago, people noticed this and made a device to tell time: the sundial.', 'छाया देखकर हम समय जान सकते हैं। बहुत पहले लोगों ने यह देखा और समय बताने वाला यंत्र बनाया: धूपघड़ी।'),
      d => {
        glyph(d, sundial, { at: [140, 120], size: 70 });
        thing(d, 'sun', { at: [40, 50], size: 16, start: 0.3 });
        d.poly([[105, 152], [190, 168], [186, 174], [105, 156]], { stroke: 0, fill: 'ink', fillOpacity: 0.5, at: 0.6 });
        label(d, [250, 110], cap('Sundial', 'धूपघड़ी'), { size: 16, at: 0.8 });
      },
      ['time', 'clock', 'sun'],
    ),
    step(
      'jantar-mantar',
      cap('Jaipur\'s Raja Jai Singh had Jantar Mantar made in five cities. Its huge sundial, the Samrat Yantra, reads the time from a shadow.', 'जयपुर के राजा जयसिंह ने पाँच नगरों में जंतर मंतर बनवाया। इसकी धूपघड़ी, सम्राट यंत्र, छाया से सही समय बताती है।'),
      d => {
        glyph(d, samratYantra, { at: [90, 120], size: 70 });
        JANTAR_MANTAR.forEach((c, i) => d.text([240, 54 + i * 32], c, { size: 14, at: 0.4 + i * 0.2 }));
      },
      ['time', 'clock'],
      ask(
        cap('What is the big sundial at Jantar Mantar called?', 'जंतर मंतर की बड़ी धूपघड़ी को क्या कहते हैं?'),
        cap('Samrat Yantra', 'सम्राट यंत्र'),
        [cap('Chandrayaan', 'चंद्रयान'), cap('Saptarshi', 'सप्तर्षि')],
        cap('It tells time from its shadow.', 'यह अपनी छाया से समय बताता है।'),
        0,
      ),
    ),
  ],
};

const shadowPlay: Lesson = {
  id: 'c4-evs-ch10-shadow-play',
  section: 'shadows',
  title: cap('Play with shadows', 'छाया से खेलो'),
  steps: [
    step(
      'shapes',
      cap('Shadows can take many shapes. With friends, put your hands between a light and a wall, and see what shapes appear.', 'छाया से अलग-अलग आकृतियाँ बनाओ। मित्रों के साथ करो: रोशनी के आगे हाथ रखो और देखो क्या बनता है।'),
      d => {
        glyph(d, torch, { at: [50, 130], size: 26 });
        d.poly([[110, 160], [110, 130], [114, 104], [120, 128], [124, 98], [130, 128], [136, 104], [140, 130], [150, 124], [146, 160]], { stroke: 2.5, at: 0.3 });
        d.rect([200, 50], [300, 200], { stroke: 2, role: 'grid', at: 0.4 });
        d.poly([[220, 140], [250, 110], [262, 80], [272, 110], [286, 104], [280, 140], [250, 160]], { stroke: 0, fill: 'ink', fillOpacity: 0.5, at: 0.6 });
        label(d, [250, 222], cap('Wall', 'दीवार'), { size: 13, at: 0.7 });
      },
      ['shape', 'light', 'play'],
    ),
    step(
      'puppets',
      cap('Shadow puppetry has been practised in India for a long time. Cut-out figures are moved behind a lit screen.', 'छाया-कठपुतली भारत में लंबे समय से होती आई है। कटी हुई आकृतियों को रोशन पर्दे के पीछे चलाया जाता है।'),
      d => {
        d.rect([80, 40], [240, 170], { stroke: 3, fill: 'accent', fillOpacity: 0.15 });
        d.poly([[120, 150], [130, 100], [150, 84], [160, 100], [150, 150]], { stroke: 0, fill: 'ink', fillOpacity: 0.6, at: 0.4 });
        d.poly([[190, 150], [196, 110], [214, 96], [222, 120], [210, 150]], { stroke: 0, fill: 'ink', fillOpacity: 0.6, at: 0.6 });
        d.line([140, 150], [140, 200], { stroke: 2.5, at: 0.5 });
        d.line([205, 150], [205, 200], { stroke: 2.5, at: 0.7 });
        label(d, [160, 222], cap('Shadow puppets', 'छाया-कठपुतली'), { at: 0.8 });
      },
      ['puppet', 'play'],
      ask(
        cap('Where has shadow puppetry been practised for a long time?', 'छाया-कठपुतली लंबे समय से कहाँ होती आई है?'),
        cap('In India', 'भारत में'),
        [cap('Only on the Moon', 'केवल चंद्रमा पर'), cap('Nowhere yet', 'कहीं नहीं')],
        cap('It is an old art in India.', 'यह भारत की पुरानी कला है।'),
        0,
      ),
    ),
  ],
};

const nightSky: Lesson = {
  id: 'c4-evs-ch10-night-sky',
  section: 'night',
  title: cap('The night sky', 'रात का आकाश'),
  steps: [
    step(
      'stars',
      cap('After sunset, thousands of twinkling stars fill the sky. We see patterns in them; one named pattern is Saptarshi, the Seven Sages.', 'सूर्यास्त के बाद हज़ारों टिमटिमाते तारे आकाश में दिखते हैं। उनमें पैटर्न दिखते हैं; एक पैटर्न का नाम सप्तर्षि है।'),
      d => {
        d.rect([10, 30], [310, 210], { stroke: 0, fill: 'ink', fillOpacity: 0.1 });
        const pts: [number, number][] = [[80, 80], [120, 90], [150, 110], [185, 120], [200, 160], [250, 160], [250, 118]];
        d.path([...pts, [185, 120]], { stroke: 1.5, role: 'grid', dash: true, at: 0.8 });
        pts.forEach(([x, y], i) => twinkle(d, [x, y], 7, { at: 0.1 + i * 0.1 }));
        label(d, [165, 196], cap('Saptarshi', 'सप्तर्षि'), { at: 1 });
      },
      ['star', 'night'],
    ),
    step(
      'moon',
      cap('The Moon looks like the biggest object in the night sky. Its beauty and mystery have always fascinated people.', 'चंद्रमा रात के आकाश की सबसे बड़ी वस्तु लगता है। उसकी सुंदरता और रहस्य ने लोगों को सदा आकर्षित किया है।'),
      d => {
        d.rect([10, 30], [310, 210], { stroke: 0, fill: 'ink', fillOpacity: 0.1 });
        moonShape(d, [160, 110], 50, 'full');
        twinkle(d, [50, 60], 5, { at: 0.3 });
        twinkle(d, [270, 70], 5, { at: 0.4 });
        twinkle(d, [60, 170], 4, { at: 0.5 });
        twinkle(d, [280, 180], 4, { at: 0.6 });
      },
      ['moon', 'night', 'big'],
      ask(
        cap('What looks like the biggest object in the night sky?', 'रात के आकाश में सबसे बड़ी वस्तु क्या लगती है?'),
        cap('The Moon', 'चंद्रमा'),
        [cap('A star', 'एक तारा'), cap('The Sun', 'सूर्य')],
        cap('The Sun is the brightest by day; the Moon looks biggest at night.', 'दिन में सूर्य सबसे चमकीला है; रात में चंद्रमा सबसे बड़ा लगता है।'),
        0,
      ),
    ),
  ],
};

const moonShapes: Lesson = {
  id: 'c4-evs-ch10-moon-shapes',
  section: 'night',
  title: cap('Shapes of the Moon', 'चंद्रमा के रूप'),
  steps: [
    step(
      'shapes',
      cap("The Moon looks different on different nights: a full circle (Poornima), like a 'C', or as if cut down the middle.", "चंद्रमा अलग-अलग रातों में अलग दिखता है: पूरा गोल (पूर्णिमा), 'C' जैसा, या बीच से कटा हुआ।"),
      d => {
        MOON_SHAPES.slice(0, 3).forEach((m, i) => {
          moonShape(d, [55 + i * 105, 100], 30, m.shape, { at: i * 0.4 });
          label(d, [55 + i * 105, 160], m.name, { size: 13, at: i * 0.4 + 0.2 });
        });
      },
      ['moon', 'shape', 'circle'],
      ask(
        cap('What is the full, round Moon called?', 'पूरे गोल चंद्रमा को क्या कहते हैं?'),
        cap('Poornima', 'पूर्णिमा'),
        [cap('Amavasya', 'अमावस्या'), cap('Saptarshi', 'सप्तर्षि')],
        cap('On Poornima the Moon is a complete circle.', 'पूर्णिमा पर चंद्रमा पूरा गोल होता है।'),
        0,
      ),
    ),
    step(
      'amavasya',
      cap('On some nights the Moon cannot be seen at all. This is Amavasya, the new Moon, and it comes again and again.', 'कुछ रातों में चंद्रमा बिल्कुल नहीं दिखता। इसे अमावस्या कहते हैं, और यह बार-बार आती है।'),
      d => {
        d.rect([10, 30], [310, 210], { stroke: 0, fill: 'ink', fillOpacity: 0.1 });
        moonShape(d, [160, 100], 40, 'none');
        twinkle(d, [60, 70], 5, { at: 0.3 });
        twinkle(d, [260, 80], 5, { at: 0.4 });
        label(d, [160, 176], MOON_SHAPES[3].name, { at: 0.6 });
      },
      ['moon', 'night', 'dark'],
      ask(
        cap('What is a night with no Moon called?', 'जिस रात चंद्रमा न दिखे, उसे क्या कहते हैं?'),
        cap('Amavasya', 'अमावस्या'),
        [cap('Poornima', 'पूर्णिमा'), cap('Noon', 'दोपहर')],
        cap('Amavasya, the new Moon, comes back from time to time.', 'अमावस्या समय-समय पर लौटकर आती है।'),
        0,
      ),
    ),
    step(
      'calendar',
      cap('The shapes come back again and again, so people long ago counted days by the Moon. The first calendars grew from this.', 'रूप बार-बार दोहराते हैं, इसलिए पहले लोग चंद्रमा से दिन गिनते थे। इसी से सबसे पहले पंचांग बने।'),
      d => {
        d.rect([60, 40], [260, 190], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6 });
        d.line([60, 70], [260, 70], { stroke: 2 });
        const shapes = ['full', 'half', 'crescent', 'none'] as const;
        shapes.forEach((s, i) => moonShape(d, [95 + i * 44, 120], 14, s, { at: 0.2 + i * 0.2 }));
        label(d, [160, 214], cap('The earliest calendars', 'सबसे पहले पंचांग'), { at: 1.1 });
      },
      ['calendar', 'moon', 'day'],
    ),
  ],
};

const moonFestivals: Lesson = {
  id: 'c4-evs-ch10-moon-festivals',
  section: 'night',
  title: cap('Festivals and the Moon', 'पर्व और चंद्रमा'),
  steps: [
    step(
      'no-full',
      cap('Diwali is on the night with no Moon. Rakshabandhan, Guru Poornima and Buddha Poornima come when the Moon is full and round.', 'दीवाली उस रात होती है जब चंद्रमा नहीं होता। रक्षाबंधन, गुरु पूर्णिमा और बुद्ध पूर्णिमा पूर्ण चंद्रमा पर मनाए जाते हैं।'),
      d => {
        moonShape(d, [80, 70], 22, 'none');
        glyph(d, diya, { at: [80, 140], size: 26, start: 0.3 });
        label(d, [80, 190], MOON_FESTIVALS[0].festival, { at: 0.4 });
        moonShape(d, [230, 70], 22, 'full', { at: 0.6 });
        MOON_FESTIVALS.slice(1, 4).forEach((f, i) => label(d, [230, 130 + i * 28], f.festival, { size: 13, at: 0.8 + i * 0.1 }));
      },
      ['festival', 'diwali', 'moon'],
      ask(
        cap('Diwali is celebrated on which kind of night?', 'दीवाली किस तरह की रात को मनाई जाती है?'),
        cap('When there is no Moon', 'जब चंद्रमा नहीं होता'),
        [cap('When the Moon is full', 'जब पूर्ण चंद्रमा हो'), cap('At noon', 'दोपहर में')],
        cap('Full Moon festivals include Rakshabandhan and Guru Poornima.', 'पूर्ण चंद्रमा के पर्वों में रक्षाबंधन और गुरु पूर्णिमा हैं।'),
        0,
      ),
    ),
    step(
      'eid',
      cap('After a new Moon, the Moon shows again on the first night. Eid falls on the day it is seen.', 'ईद उस दिन मनाई जाती है जब अमावस्या के बाद पहली रात को चंद्रमा दिखता है।'),
      d => {
        moonShape(d, [80, 100], 30, 'none');
        label(d, [80, 160], MOON_SHAPES[3].name, { size: 12, at: 0.2 });
        arrow(d, [125, 100], [195, 100], { at: 0.4 });
        moonShape(d, [240, 100], 30, 'crescent', { at: 0.6 });
        label(d, [240, 160], MOON_FESTIVALS[4].festival, { at: 0.8 });
      },
      ['festival', 'moon'],
    ),
  ],
};

const chandrayaan: Lesson = {
  id: 'c4-evs-ch10-chandrayaan',
  section: 'night',
  title: cap("India's Chandrayaan mission", 'भारत का चंद्रयान मिशन'),
  steps: [
    step(
      'landing',
      cap("On 23 August 2023, India's Vikram Lander landed safely on the Moon.", '23 अगस्त 2023 को भारत का विक्रम लैंडर सफलतापूर्वक चंद्रमा पर उतरा।'),
      d => {
        d.path([[10, 196], [70, 190], [110, 198], [170, 186], [230, 196], [310, 190]], { stroke: 2.5 });
        glyph(d, lander, { at: [160, 150], size: 40, start: 0.3 });
        label(d, [160, 60], cap('Vikram Lander', 'विक्रम लैंडर'), { at: 0.6 });
        label(d, [160, 84], cap('23 August 2023', '23 अगस्त 2023'), { size: 13, at: 0.8 });
      },
      ['moon', 'landing'],
      ask(
        cap('What was the name of the lander that reached the Moon?', 'चंद्रमा पर पहुँचे लैंडर का नाम क्या था?'),
        CHANDRAYAAN.lander,
        [cap('Samrat', 'सम्राट'), cap('Saptarshi', 'सप्तर्षि')],
        cap('Vikram landed on 23 August 2023.', 'विक्रम 23 अगस्त 2023 को उतरा।'),
        0,
      ),
    ),
    step(
      'data',
      cap("The lander collected data about the Moon's surface, so we can learn more about it.", 'लैंडर ने चंद्रमा की सतह के बारे में जानकारी इकट्ठी की, जिससे हम उसके बारे में और जान सकें।'),
      d => {
        d.path([[10, 196], [70, 190], [110, 198], [170, 186], [230, 196], [310, 190]], { stroke: 2.5 });
        glyph(d, lander, { at: [110, 150], size: 40 });
        [0, 1, 2].forEach(i => d.path(arc([126, 112], 16 + i * 12, 290, 340, 6), { stroke: 2, role: 'accent', at: 0.3 + i * 0.2 }));
        label(d, [240, 120], cap('Data', 'जानकारी'), { size: 16, at: 0.9 });
      },
      ['moon', 'landing'],
    ),
  ],
};

export const CHAPTER_10: Chapter = {
  klass: 4,
  subject: 'evs',
  number: 10,
  topicId: 'class4.world.10',
  title: chapterTitle(4, 'evs', 10),
  sections: SECTIONS,
  lessons: [skies, sun, shadows, torchStick, sunShadow, sundials, shadowPlay, nightSky, moonShapes, moonFestivals, chandrayaan],
};
