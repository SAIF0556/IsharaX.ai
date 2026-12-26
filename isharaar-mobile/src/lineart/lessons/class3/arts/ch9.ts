/**
 * Picture lessons for Class 3 Arts, chapter 9: Musical Instruments (वाद्य यंत्र). Book: Bansuri – I, cebu109.pdf /
 * chbu109.pdf. Lesson ids start with `c3-arts-ch9-`. Test: __tests__/lineart/class3/arts/chapter9.test.ts.
 *
 * Book order: Activity 1 know your instruments (harmonium, bansuri, tabla, mridangam, santoor, sarangi, shehnai, sarod,
 * manjeera, sitar, pakhawaj); Activity 2 a kitchen orchestra; Activity 3 make a shaker; Activity 4 drums with bodies of
 * wood or copper and faces on top or on both sides (daf, damru, dhol, dholak, tabla, edakka, chende); Activity 5 drums
 * and wind instruments at festivals (nagada, dolu, bansuri, nagaswaram, shehnai, ransingha); Activity 6 note patterns.
 *
 * Adaptations for Deaf and hard-of-hearing learners: instruments are taught by look, parts, material and how they are
 * played (blow, pluck, bow, hit, press). The book's "listen to their sounds" becomes "look at how each is played";
 * the shaker's "which grain is loudest" becomes "which feels heaviest and shakes most in your hand"; the kitchen
 * orchestra follows a leader's hand to start, keep the beat and stop. Note patterns are steps and groups of blocks.
 */
import { front, ground, thing } from '@/lineart/gen/figures';
import { gl, HARMONIUM, SANTOOR, SHEHNAI, swarStairs, VIOLIN } from '@/lineart/gen/arts/ch6to10-music';
import { arrow, ask, bottleShape, cap, capOn, ellipse, hand, label, vibes } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Draw } from '@/lineart/draw';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts, used by the pictures, the checks, the games and the test.

export type PlayWay = 'blow' | 'pluck' | 'bow' | 'hit' | 'press';

/** How an instrument is played, as a short word. */
export const PLAY: Record<PlayWay, Bi> = {
  blow: cap('Blow', 'फूँको'),
  pluck: cap('Pluck strings', 'तार छेड़ो'),
  bow: cap('Rub with a bow', 'गज़ से रगड़ो'),
  hit: cap('Hit', 'थाप दो'),
  press: cap('Press keys', 'कुंजियाँ दबाओ'),
};

/** Activity 1: the instruments of page 64, with how each is played. */
export const INSTRUMENTS: ReadonlyArray<{ name: Bi; play: PlayWay }> = [
  { name: cap('Bansuri', 'बाँसुरी'), play: 'blow' },
  { name: cap('Shehnai', 'शहनाई'), play: 'blow' },
  { name: cap('Sitar', 'सितार'), play: 'pluck' },
  { name: cap('Sarod', 'सरोद'), play: 'pluck' },
  { name: cap('Sarangi', 'सारंगी'), play: 'bow' },
  { name: cap('Tabla', 'तबला'), play: 'hit' },
  { name: cap('Mridangam', 'मृदंगम'), play: 'hit' },
  { name: cap('Pakhawaj', 'पखावज'), play: 'hit' },
  { name: cap('Santoor', 'संतूर'), play: 'hit' },
  { name: cap('Manjeera', 'मंजीरा'), play: 'hit' },
  { name: cap('Harmonium', 'हारमोनियम'), play: 'press' },
];

/** Activity 3: making a shaker, in order. */
export const SHAKER_STEPS = [
  cap('Take a clean, dry bottle', 'साफ़, सूखी बोतल लो'),
  cap('Fill it with dry dal or rice', 'सूखी दाल या चावल भरो'),
  cap('Close the lid tightly', 'ढक्कन कसकर बंद करो'),
  cap('Paint and decorate it', 'रंगो और सजाओ'),
  cap('Let it dry, then shake!', 'सूखने दो, फिर हिलाओ!'),
] as const;

/** Activity 4: drum bodies are made of these materials. */
export const DRUM_BODIES = [cap('Wood', 'लकड़ी'), cap('Copper', 'ताँबा')] as const;

const SECTIONS: Section[] = [
  { id: 'know', title: cap('Know your instruments', 'अपने वाद्य यंत्रों को जानो'), ref: '9' },
  { id: 'make', title: cap('Make and play', 'बनाओ और बजाओ'), ref: '9' },
  { id: 'drums', title: cap('Drums and festival instruments', 'ढोल और उत्सव के वाद्य'), ref: '9' },
  { id: 'patterns', title: cap('Patterns in music', 'संगीत में पैटर्न'), ref: '9' },
];

/** A plate struck with a spoon, a glass tapped, bowls upside down: kitchen instruments. */
function kitchenSet(d: Draw, at: number): void {
  d.poly(ellipse([60, 150], 40, 12, 20), { stroke: 2.5, at });
  thing(d, 'spoon', { at: [70, 110], size: 20, rotate: 30, start: at + 0.3 });
  thing(d, 'glass', { at: [150, 140], size: 26, start: at + 0.6 });
  [220, 270].forEach((x, i) => d.path([[x - 26, 170], ...ellipse([x, 170], 26, 26, 20).slice(10, 21)], { stroke: 2.5, at: at + 0.9 + i * 0.2 }));
}

/** A shaker: a small bottle with grains inside. `fill` is how full it is (0..1). */
function shaker(d: Draw, foot: Pt, fill: number, at: number, lid = true): void {
  const { top } = bottleShape(d, foot, 100, [10, 14, 24, 26, 26, 26], { at });
  if (lid) capOn(d, top, 22, { at: at + 0.3 });
  const rows = Math.round(fill * 6);
  for (let r = 0; r < rows; r++) {
    for (let k = 0; k < 5; k++) d.circle([foot[0] - 18 + k * 9 + (r % 2) * 4, foot[1] - 8 - r * 9], 3.2, { fill: 'accent', fillOpacity: 1, role: 'accent', stroke: 1, at: at + 0.5 + r * 0.1 });
  }
}

// ---------------------------------------------------------------------------------------------------
// Know your instruments (Activity 1)

const know: Lesson = {
  id: 'c3-arts-ch9-how-played',
  section: 'know',
  title: cap('How instruments are played', 'वाद्य कैसे बजते हैं'),
  steps: [
    step(
      'blow',
      cap('Some instruments are blown. Air goes in at one end of a bansuri (a bamboo flute) or a shehnai, and fingers cover the holes.', 'कुछ वाद्य फूँककर बजते हैं। बाँसुरी (बाँस की) या शहनाई में एक सिरे से हवा जाती है और उँगलियाँ छेद ढकती हैं।'),
      d => {
        thing(d, 'flute', { at: [100, 100], size: 60, start: 0.2 });
        label(d, [100, 160], INSTRUMENTS[0]?.name ?? cap('Bansuri', 'बाँसुरी'), { at: 0.6 });
        gl(d, SHEHNAI, [230, 100], 60, { start: 1 });
        label(d, [230, 180], INSTRUMENTS[1]?.name ?? cap('Shehnai', 'शहनाई'), { at: 1.4 });
        arrow(d, [30, 60], [60, 86], { at: 1.8, role: 'accent' });
      },
      ['blow', 'flute', 'air'],
    ),
    step(
      'strings',
      cap('Some have strings. The sitar and sarod are plucked with a finger. The sarangi is played by rubbing a bow across its strings.', 'कुछ में तार होते हैं। सितार और सरोद उँगली से छेड़े जाते हैं। सारंगी के तारों पर गज़ रगड़कर बजाते हैं।'),
      d => {
        thing(d, 'sitar', { at: [90, 110], size: 70, start: 0.2 });
        label(d, [90, 206], INSTRUMENTS[2]?.name ?? cap('Sitar', 'सितार'), { at: 0.6 });
        gl(d, VIOLIN, [230, 110], 60, { start: 1 });
        d.line([180, 150], [290, 100], { stroke: 2.5, role: 'primary', at: 1.6 });
        label(d, [230, 206], INSTRUMENTS[4]?.name ?? cap('Sarangi', 'सारंगी'), { at: 1.8 });
      },
      ['sitar', 'violin', 'hand'],
      ask(
        cap('How is a sarangi played?', 'सारंगी कैसे बजाई जाती है?'),
        PLAY.bow,
        [PLAY.blow, PLAY.press],
        cap('A bow is rubbed across the sarangi’s strings.', 'सारंगी के तारों पर गज़ रगड़ा जाता है।'),
        2,
      ),
    ),
    step(
      'hit',
      cap('Some are hit: the tabla, mridangam and pakhawaj with the hands, the santoor with two small wooden hammers.', 'कुछ पर थाप दी जाती है: तबला, मृदंगम और पखावज हाथों से, संतूर दो छोटी लकड़ी की हथौड़ियों से।'),
      d => {
        thing(d, 'tabla', { at: [90, 120], size: 60, start: 0.2 });
        hand(d, [140, 110], 0.5, { at: 0.8 });
        label(d, [90, 206], INSTRUMENTS[5]?.name ?? cap('Tabla', 'तबला'), { at: 1 });
        gl(d, SANTOOR, [230, 120], 70, { start: 1.2 });
        d.line([200, 60], [220, 100], { stroke: 2.5, at: 1.8 });
        d.line([260, 60], [240, 100], { stroke: 2.5, at: 1.9 });
        label(d, [230, 206], INSTRUMENTS[8]?.name ?? cap('Santoor', 'संतूर'), { at: 2.1 });
      },
      ['tabla', 'hit', 'drum', 'wood'],
    ),
    step(
      'press',
      cap('The harmonium has keys. One hand pumps air with the bellows at the back; the other presses the keys.', 'हारमोनियम में कुंजियाँ होती हैं। एक हाथ पीछे की धौंकनी से हवा भरता है; दूसरा कुंजियाँ दबाता है।'),
      d => {
        gl(d, HARMONIUM, [160, 120], 110, { start: 0.2 });
        hand(d, [110, 200], 0.6, { at: 1 });
        hand(d, [240, 120], 0.6, { at: 1.3 });
        arrow(d, [270, 60], [270, 100], { at: 1.6, role: 'accent' });
        label(d, [160, 222], INSTRUMENTS[10]?.name ?? cap('Harmonium', 'हारमोनियम'), { at: 1.8 });
      },
      ['harmonium', 'key', 'air', 'hand'],
      ask(
        cap('Which of these is blown?', 'इनमें से किसे फूँककर बजाते हैं?'),
        INSTRUMENTS[0]?.name ?? cap('Bansuri', 'बाँसुरी'),
        [INSTRUMENTS[5]?.name ?? cap('Tabla', 'तबला'), INSTRUMENTS[2]?.name ?? cap('Sitar', 'सितार')],
        cap('The bansuri is a flute: you blow into it.', 'बाँसुरी में फूँक मारकर बजाते हैं।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Kitchen orchestra (Activity 2) and a shaker (Activity 3)

const kitchen: Lesson = {
  id: 'c3-arts-ch9-kitchen-orchestra',
  section: 'make',
  title: cap('A kitchen orchestra', 'रसोई का वाद्यवृंद'),
  steps: [
    step(
      'what',
      cap('When many musicians play their instruments together, it is called an orchestra.', 'जब कई संगीतकार साथ मिलकर अपने वाद्य बजाते हैं, तो उसे वाद्यवृंद (ऑर्केस्ट्रा) कहते हैं।'),
      d => {
        ground(d);
        [50, 130, 210, 280].forEach((x, i) => front(d, { at: [x, 196], look: (['boy', 'girl', 'adult', 'woman'] as const)[i] ?? 'boy', pose: 'stand', height: i > 1 ? 110 : 90, start: 0.2 + i * 0.3 }));
        thing(d, 'drum', { at: [50, 170], size: 18, start: 1.4 });
        thing(d, 'flute', { at: [130, 110], size: 22, start: 1.5 });
        thing(d, 'sitar', { at: [210, 140], size: 30, start: 1.6 });
        thing(d, 'tabla', { at: [280, 176], size: 18, start: 1.7 });
      },
      ['group', 'together', 'music'],
    ),
    step(
      'items',
      cap('Find kitchen things to play: a steel plate with a spoon, a glass to tap, bowls turned upside down as drums.', 'बजाने के लिए रसोई की चीज़ें ढूँढो: स्टील की थाली और चम्मच, थपथपाने को गिलास, उल्टे कटोरे ढोल की तरह।'),
      d => {
        kitchenSet(d, 0.2);
        vibes(d, [60, 150], 44, { at: 1.6 });
      },
      ['kitchen', 'plate', 'spoon', 'bowl'],
      ask(
        cap('Which can be a drum in a kitchen orchestra?', 'रसोई के वाद्यवृंद में ढोल क्या बन सकता है?'),
        cap('An upside-down bowl', 'उल्टा कटोरा'),
        [cap('A glass of milk to drink', 'पीने का दूध का गिलास'), cap('A raw egg', 'कच्चा अंडा')],
        cap('Hit an upside-down bowl with a spoon or your hand: it is a drum.', 'उल्टे कटोरे पर चम्मच या हाथ से थाप दो: वह ढोल है।'),
        0,
      ),
    ),
    step(
      'leader',
      cap('Choose a leader. Watch the leader’s hand: up to start, a nod for each beat, a closed fist to stop together.', 'एक नेता चुनो। नेता के हाथ को देखो: ऊपर उठे तो शुरू, हर थाप पर सिर हिले, बंद मुट्ठी पर सब साथ रुकें।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], look: 'girl', pose: 'armsUp', height: 120, start: 0.2 });
        [50, 100, 220, 270].forEach((x, i) => front(d, { at: [x, 196], look: i % 2 ? 'boy' : 'girl', pose: 'stand', height: 80, start: 0.8 + i * 0.2 }));
        label(d, [160, 40], cap('Start!', 'शुरू!'), { at: 1.8, size: 16, role: 'accent' });
      },
      ['team', 'together', 'see', 'stop'],
    ),
  ],
};

const shakerLesson: Lesson = {
  id: 'c3-arts-ch9-shaker',
  section: 'make',
  title: cap('Make a shaker', 'शेकर बनाओ'),
  steps: [
    step(
      'fill',
      cap('Step 1 and 2: Take a clean, dry bottle. Fill part of it with dry dal, rice, seeds or small stones.', 'चरण 1 और 2: साफ़, सूखी बोतल लो। उसके कुछ हिस्से में सूखी दाल, चावल, बीज या छोटे पत्थर भरो।'),
      d => {
        shaker(d, [100, 200], 0, 0.2, false);
        thing(d, 'bowl', { at: [220, 180], size: 34, start: 0.8 });
        [205, 215, 225, 235].forEach((x, i) => d.circle([x, 160], 3.2, { fill: 'accent', fillOpacity: 1, role: 'accent', at: 1 + i * 0.05 }));
        arrow(d, [190, 140], [126, 110], { at: 1.4 });
        shaker(d, [100, 200], 0.5, 1.8, false);
      },
      ['bottle', 'rice', 'seed', 'stone'],
    ),
    step(
      'close',
      cap('Step 3 and 4: Close the lid tightly. Paint the bottle and add stickers or glitter. Let it dry.', 'चरण 3 और 4: ढक्कन कसकर बंद करो। बोतल को रंगो और स्टिकर या चमकी लगाओ। सूखने दो।'),
      d => {
        shaker(d, [110, 200], 0.5, 0.2);
        [150, 170, 190].forEach((y, i) => d.line([86, y], [134, y - 10], { role: 'primary', stroke: 2, at: 1 + i * 0.2 }));
        thing(d, 'brush', { at: [220, 120], size: 30, rotate: -30, start: 1.6 });
      },
      ['close', 'paint', 'dry'],
      ask(
        cap('Why close the lid tightly?', 'ढक्कन कसकर क्यों बंद करें?'),
        cap('So the grains do not fall out', 'ताकि दाने बाहर न गिरें'),
        [cap('So it looks taller', 'ताकि लंबी दिखे'), cap('So it gets wet', 'ताकि गीली हो जाए')],
        cap('A tight lid keeps the grains inside while you shake.', 'कसा ढक्कन हिलाते समय दानों को अंदर रखता है।'),
        1,
      ),
    ),
    step(
      'shake',
      cap('Step 5: Shake it to a steady beat. Watch the grains jump and feel them hit the sides. More grains feel heavier in your hand.', 'चरण 5: एक-सी थाप पर हिलाओ। दानों को उछलते देखो और दीवारों से टकराते महसूस करो। ज़्यादा दाने हाथ में भारी लगते हैं।'),
      d => {
        shaker(d, [90, 200], 0.3, 0.2);
        vibes(d, [90, 150], 40, { at: 0.8 });
        shaker(d, [230, 200], 0.9, 1.2);
        vibes(d, [230, 150], 40, { at: 1.8 });
        label(d, [90, 226], cap('Light', 'हल्का'), { at: 1, size: 13 });
        label(d, [230, 226], cap('Heavy', 'भारी'), { at: 2, size: 13 });
      },
      ['feel', 'heavy', 'light', 'beat'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Drums and festival instruments (Activities 4 and 5)

const drums: Lesson = {
  id: 'c3-arts-ch9-drums',
  section: 'drums',
  title: cap('Drums: bodies and faces', 'ढोल: ढाँचा और मुख'),
  steps: [
    step(
      'body',
      cap('A drum’s body is made of wood or copper. Its face is a skin stretched tight, which you hit.', 'ढोल का ढाँचा लकड़ी या ताँबे का होता है। उसका मुख कसकर तनी खाल है, जिस पर थाप देते हैं।'),
      d => {
        d.poly(ellipse([160, 70], 70, 18, 24), { stroke: 3, role: 'primary', at: 0.2 });
        d.path([[90, 70], [100, 190], [220, 190], [230, 70]], { stroke: 3, at: 0.6 });
        [120, 160, 200].forEach((x, i) => d.line([x, 90], [x - 6, 186], { stroke: 1.5, role: 'grid', at: 1 + i * 0.1 }));
        label(d, [270, 50], cap('Skin face', 'खाल का मुख'), { at: 1.4, size: 13 });
        label(d, [160, 214], cap('Wood or copper body', 'लकड़ी या ताँबे का ढाँचा'), { at: 1.8, size: 13 });
      },
      ['drum', 'wood', 'copper', 'skin'],
    ),
    step(
      'faces',
      cap('On some drums the face is on top, like the tabla. On others there are faces on both sides, like the dhol and dholak.', 'कुछ ढोलों का मुख ऊपर होता है, जैसे तबला। कुछ के दोनों ओर मुख होते हैं, जैसे ढोल और ढोलक।'),
      d => {
        d.poly(ellipse([80, 80], 40, 12, 20), { stroke: 3, role: 'primary', at: 0.2 });
        d.path([[40, 80], [46, 170], [114, 170], [120, 80]], { stroke: 3, at: 0.4 });
        arrow(d, [80, 30], [80, 64], { at: 0.8, role: 'accent' });
        label(d, [80, 200], cap('Face on top', 'मुख ऊपर'), { at: 1, size: 13 });
        d.poly(ellipse([180, 120], 14, 40, 20), { stroke: 3, role: 'primary', at: 1.4 });
        d.poly(ellipse([290, 120], 14, 40, 20), { stroke: 3, role: 'primary', at: 1.5 });
        d.line([180, 80], [290, 80], { stroke: 3, at: 1.6 });
        d.line([180, 160], [290, 160], { stroke: 3, at: 1.6 });
        arrow(d, [150, 120], [164, 120], { at: 1.9, role: 'accent' });
        label(d, [236, 200], cap('Faces on both sides', 'दोनों ओर मुख'), { at: 2.1, size: 13 });
      },
      ['top', 'side', 'drum', 'tabla'],
      ask(
        cap('Where is the face of a tabla?', 'तबले का मुख कहाँ होता है?'),
        cap('On top', 'ऊपर'),
        [cap('On both sides', 'दोनों ओर'), cap('Underneath', 'नीचे')],
        cap('You hit the tabla on its top face.', 'तबले के ऊपरी मुख पर थाप देते हैं।'),
        0,
      ),
    ),
    step(
      'festival',
      cap('At festivals we see big drums like the nagada and the dolu, and long wind instruments like the curved ransingha.', 'उत्सवों में नगाड़ा और डोलू जैसे बड़े ढोल, और घुमावदार रणसिंघा जैसे लंबे फूँकने वाले वाद्य दिखते हैं।'),
      d => {
        d.path(ellipse([90, 90], 60, 80, 28).slice(0, 15), { stroke: 3, at: 0.2 });
        d.poly(ellipse([90, 90], 60, 12, 24), { stroke: 3, role: 'primary', at: 0.4 });
        d.line([50, 30], [70, 84], { stroke: 3, at: 0.8 });
        d.line([130, 30], [110, 84], { stroke: 3, at: 0.9 });
        label(d, [90, 200], cap('Nagada', 'नगाड़ा'), { at: 1 });
        d.path([[200, 190], [210, 150], [240, 120], [250, 90], [240, 60], [256, 40]], { stroke: 4, at: 1.4 });
        d.poly(ellipse([262, 34], 14, 8, 16), { stroke: 3, at: 1.8 });
        label(d, [230, 214], cap('Ransingha', 'रणसिंघा'), { at: 2 });
      },
      ['festival', 'drum', 'blow'],
    ),
    step(
      'collect',
      cap('Collect pictures of instruments from old newspapers or calendars. Paste them and sort them: blown, plucked, bowed or hit.', 'पुराने अखबारों या कैलेंडरों से वाद्यों के चित्र इकट्ठे करो। उन्हें चिपकाओ और छाँटो: फूँकने, छेड़ने, गज़ वाले या थाप वाले।'),
      d => {
        const cols: Array<[number, Bi]> = [[44, PLAY.blow], [124, cap('Pluck', 'छेड़ो')], [204, cap('Bow', 'गज़')], [280, PLAY.hit]];
        cols.forEach(([x, name], i) => {
          d.rect([x - 36, 40], [x + 36, 200], { stroke: 2, role: 'grid', at: 0.2 + i * 0.2 });
          label(d, [x, 220], name, { at: 0.3 + i * 0.2, size: 12 });
        });
        thing(d, 'flute', { at: [44, 110], size: 26, start: 1.2 });
        thing(d, 'sitar', { at: [124, 120], size: 34, start: 1.4 });
        gl(d, VIOLIN, [204, 120], 34, { start: 1.6 });
        thing(d, 'tabla', { at: [280, 120], size: 26, start: 1.8 });
      },
      ['paper', 'group', 'music'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Patterns in music (Activity 6)

const patterns: Lesson = {
  id: 'c3-arts-ch9-note-patterns',
  section: 'patterns',
  title: cap('Patterns in the notes', 'स्वरों में पैटर्न'),
  steps: [
    step(
      'updown',
      cap('A pattern repeats. Go up the notes from Sa to the high Sa, then come back down the same steps.', 'पैटर्न दोहराता है। सा से ऊँचे सा तक स्वरों पर ऊपर जाओ, फिर उन्हीं पायदानों से नीचे आओ।'),
      d => {
        swarStairs(d, ['सा', 'रे', 'ग', 'म', 'प', 'ध', 'नि', 'सां'], { x0: 30, x1: 290, base: 210, rise: 20, start: 0.2 });
        arrow(d, [40, 40], [140, 40], { at: 2, role: 'primary' });
        arrow(d, [280, 40], [180, 40], { at: 2.4, role: 'accent' });
      },
      ['pattern', 'up', 'step'],
    ),
    step(
      'pairs',
      cap('Now in pairs: Sa Re, Re Ga, Ga Ma, Ma Pa. Each pair starts one step higher. Keep the beat with claps.', 'अब जोड़ों में: सा रे, रे ग, ग म, म प। हर जोड़ा एक पायदान ऊँचे से शुरू होता है। तालियों से थाप रखो।'),
      d => {
        const names = ['सा', 'रे', 'ग', 'म', 'प'];
        for (let i = 0; i < 4; i++) {
          const x = 24 + i * 72;
          const y = 190 - i * 34;
          [0, 1].forEach(k => {
            d.rect([x + k * 32, y - 30 - k * 14], [x + k * 32 + 30, y - k * 14], { stroke: 2.5, at: 0.2 + i * 0.6 + k * 0.2 });
            label(d, [x + k * 32 + 15, y - 9 - k * 14], names[i + k] ?? '', { at: 0.2 + i * 0.6 + k * 0.2, size: 14 });
          });
        }
      },
      ['pattern', 'step', 'up'],
      ask(
        cap('Sa Re, Re Ga, Ga Ma ... what pair comes next?', 'सा रे, रे ग, ग म ... आगे कौन-सा जोड़ा आएगा?'),
        cap('Ma Pa', 'म प'),
        [cap('Sa Sa', 'सा सा'), cap('Ni Sa', 'नि सा')],
        cap('Each pair starts on the second note of the last one: Ma Pa.', 'हर जोड़ा पिछले जोड़े के दूसरे स्वर से शुरू होता है: म प।'),
        2,
      ),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 9,
  topicId: 'class3.arts.9',
  title: chapterTitle(3, 'arts', 9),
  sections: SECTIONS,
  lessons: [know, kitchen, shakerLesson, drums, patterns],
};
