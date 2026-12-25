/**
 * Picture lessons for Class 2 Hindi, chapter 18: The Lion and the Mouse (शेर और चूहे की दोस्ती). Book: Sarangi,
 * bhsr118.pdf. Unit 4, मित्रता (friendship), opens here. The story by जगदीश जोशी, retold in our own words: a proud
 * lion steps on a mouse's tail and lets it go; later the lion is caught in a hunter's net, none of the big animals
 * comes to help, and the mouse gnaws the net open with its sharp teeth. Then the exercises: the letter त्र (as in
 * मित्र), three riddles (clues in our own words), the safe / unsafe page with राजू and मीना, and the खेल-कूद poster
 * (games played alone, in pairs and in groups). The book's "a faint squeak was heard" becomes something the lion sees.
 * Hindi words being taught stay in Hindi in both fields; the English explains. Lesson ids start with
 * `c2-hindi-ch18-`. Test: __tests__/lineart/class2/hindi/chapter18.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bear, cot, envelope, mouse, net, rabbit, snake, trident } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { b, blocks, burst, card, cross, hi, lab, nth, partsWithLetter, tears, tick, xs } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { fox } from '@/lineart/gen/english/ch123-kit';
import { deer, lion, monkey } from '@/lineart/gen/hindi/ch12-art';
import { shrub } from '@/lineart/gen/science/ch2-living';
import { bus } from '@/lineart/gen/science/ch11-treasures';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The forest animals that knew the lion was trapped but did not come (pages 78-79). */
export const DID_NOT_HELP = ['हाथी', 'भालू', 'हिरण', 'खरगोश', 'लोमड़ी', 'बंदर', 'अजगर'] as const;
/** Who did what, for the book's "complete the sentences" task (page 80). */
export const WHO_DID = { walkedProudly: 'शेर', liftedPaw: 'शेर', spreadNet: 'शिकारी', cameRunning: 'चूहा' } as const;
/** The letter त्र and the book's word list, split into words with and without it (page 81). */
export const TRA = 'त्र';
export const TRA_WORDS = ['पत्र', 'पात्र', 'त्रिकोण', 'त्रिशूल', 'वस्त्र'] as const;
export const NOT_TRA = ['दोस्त', 'कमल', 'मक्खी', 'अचार'] as const;
/** The three riddles' answers (page 82). */
export const RIDDLES = ['पतंग', 'आसमान', 'चारपाई'] as const;
/** The safe / unsafe examples (page 83): true = safe. */
export const SAFETY = [
  { what: b('Father plays with you', 'पिताजी आपके साथ खेल रहे हैं'), safe: true },
  { what: b('A friend hits you', 'मित्र आपको मारता है'), safe: false },
  { what: b('Your hand slips from Mother’s in the market', 'बाज़ार में माँ से हाथ छूट जाता है'), safe: false },
] as const;
/** Games by how many play (our examples for the poster's word game, page 86). */
export const GAMES = [
  { how: b('alone', 'अकेले'), game: 'रस्सी कूद' },
  { how: b('in a pair', 'जोड़े में'), game: 'बैडमिंटन' },
  { how: b('in a group', 'समूह में'), game: 'कबड्डी' },
] as const;

const G = 196;
/** The kit-free lion stands with its feet on the ground when drawn this high above it. */
const lionAt = (x: number, size: number): Pt => [x, G - 0.85 * size];

const tail: Lesson = {
  id: 'c2-hindi-ch18-tail',
  section: 'story',
  title: b('The lion and the little mouse', 'शेर और नन्हा चूहा'),
  steps: [
    step(
      'paw',
      b('A lion walks along proudly. Under his paw he finds a mouse’s tail!', 'शेर मस्ती भरी चाल से चला जा रहा था। अचानक उसके पंजे के नीचे एक चूहे की पूँछ दब गई!'),
      d => {
        glyph(d, lion, { at: lionAt(130, 60), size: 60 });
        d.after(0.5);
        glyph(d, mouse, { at: [200, G], size: 16, standing: true });
        d.path([[186, G - 3], [150, G - 1]], { stroke: 2 });
        d.circle([152, G - 4], 12, { role: 'accent', stroke: 2.5, dash: true });
        ground(d);
      },
      ['lion', 'mouse'],
    ),
    step(
      'lets-go',
      b('The lion lifts his foot. The mouse hops away into the bushes.', 'शेर ने अपना पैर हटा लिया। चूहा फुदककर झाड़ियों में चला गया।'),
      d => {
        glyph(d, lion, { at: lionAt(110, 60), size: 60 });
        glyph(d, shrub, { at: [270, G], size: 36, standing: true });
        d.after(0.3);
        glyph(d, mouse, { at: [180, G], size: 16, standing: true, move: { at: d.t + 0.3, dur: 1.2, translate: [76, 0] } });
        ground(d);
      },
      ['lion', 'mouse', 'free'],
      {
        question: b('What did the lion do with the mouse?', 'शेर ने चूहे के साथ क्या किया?'),
        options: [b('Let it go', 'छोड़ दिया'), b('Ate it', 'खा लिया')],
        answer: 0,
        why: b('He lifted his foot and the mouse ran off.', 'उसने पैर हटाया और चूहा चला गया।'),
      },
    ),
  ],
};

const trapped: Lesson = {
  id: 'c2-hindi-ch18-net',
  section: 'story',
  title: b('Caught in a net', 'जाल में शेर'),
  steps: [
    step(
      'hunter',
      b('One day a hunter (शिकारी) spreads a net (जाल) to catch animals.', 'एक दिन एक शिकारी ने जानवर पकड़ने के लिए जाल बिछाया।'),
      d => {
        person(d, { at: [80, G], pose: 'hold', look: 'adult', height: 116 });
        d.after(0.5);
        glyph(d, net, { at: [210, 150], size: 46 });
        ground(d);
      },
      ['net', 'trap'],
    ),
    step(
      'roar',
      b('The lion is caught in the net. He roars and roars (दहाड़ना).', 'शेर उस जाल में फँस गया। वह ज़ोर-ज़ोर से दहाड़ने लगा।'),
      d => {
        glyph(d, lion, { at: lionAt(160, 70), size: 70 });
        d.after(0.3);
        glyph(d, net, { at: [165, 150], size: 62 });
        burst(d, [210, 120], { r: 30, from: -60, to: 60 });
        ground(d);
      },
      ['lion', 'net', 'roar'],
      {
        question: b('Who spread the net?', 'जाल किसने बिछाया?'),
        options: [hi(WHO_DID.spreadNet), hi('चूहा'), hi('हाथी')],
        answer: 0,
        why: b('A hunter spread it to catch animals.', 'शिकारी ने जानवर पकड़ने को बिछाया।'),
      },
    ),
  ],
};

/** One small picture for each forest animal, in the order of DID_NOT_HELP. */
function forestAnimal(d: Draw, i: number, x: number, start: number) {
  const foot = 140;
  if (i === 0) animal(d, 'elephant', { at: [x, foot], scale: 0.55, start });
  else if (i === 1) glyph(d, bear, { at: [x, foot], size: 18, standing: true, start });
  else if (i === 2) glyph(d, deer, { at: [x, foot - 0.9 * 20], size: 20, start });
  else if (i === 3) glyph(d, rabbit, { at: [x, foot], size: 16, standing: true, start });
  else if (i === 4) glyph(d, fox, { at: [x, foot], size: 18, standing: true, start });
  else if (i === 5) glyph(d, monkey, { at: [x, foot - 0.9 * 20], size: 20, start });
  else glyph(d, snake, { at: [x, foot - 12], size: 20, start });
}

const noOne: Lesson = {
  id: 'c2-hindi-ch18-no-one',
  section: 'story',
  title: b('No big animal came', 'कोई नहीं आया'),
  steps: [
    step(
      'animals',
      b(`The whole forest knew: ${DID_NOT_HELP.join(', ')}. But no one came to help.`, `जंगल के सब जानवरों को पता चला: ${DID_NOT_HELP.join(', ')}। पर कोई मदद को नहीं आया।`),
      d => {
        xs(DID_NOT_HELP.length, 44).forEach((x, i) => {
          const start = d.t + i * 0.3;
          forestAnimal(d, i, x, start);
          lab(d, [x, i % 2 === 0 ? 162 : 184], hi(nth(DID_NOT_HELP, i)), { size: 12, at: start });
        });
        d.after(0.4);
        cross(d, [160, 60], 16);
      },
      ['elephant', 'bear', 'deer', 'fox', 'monkey', 'python', 'help'],
      {
        question: b('Did the elephant come to help the lion?', 'क्या हाथी शेर की मदद को आया?'),
        options: [b('No', 'नहीं'), b('Yes', 'हाँ')],
        answer: 0,
        why: b('None of the big animals came.', 'कोई भी बड़ा जानवर नहीं आया।'),
      },
    ),
    step(
      'alone',
      b('The lion is all alone in the net.', 'शेर जाल में बिल्कुल अकेला है।'),
      d => {
        glyph(d, lion, { at: lionAt(160, 60), size: 60 });
        glyph(d, net, { at: [164, 158], size: 54 });
        d.after(0.4);
        tears(d, [200, 136]);
        ground(d);
      },
      ['lion', 'alone'],
    ),
  ],
};

const mouseSaves: Lesson = {
  id: 'c2-hindi-ch18-mouse-saves',
  section: 'story',
  title: b('The mouse comes running', 'चूहा भागा-भागा आया'),
  steps: [
    step(
      'runs',
      b('But the little mouse comes running! He gnaws the net fast with his sharp teeth.', 'तभी नन्हा चूहा दौड़ता हुआ पहुँचा! वह तेज़ दाँतों से फटाफट जाल कुतरने लगा।'),
      d => {
        glyph(d, lion, { at: lionAt(130, 60), size: 60 });
        glyph(d, net, { at: [134, 158], size: 54 });
        d.after(0.3);
        glyph(d, mouse, { at: [300, G], size: 16, standing: true, facing: 'left', move: { at: d.t + 0.2, dur: 1, translate: [-90, 0] } });
        d.after(1.4);
        [[196, 170], [192, 180]].forEach(([x, y]) => cross(d, [x ?? 0, y ?? 0], 5));
        ground(d);
      },
      ['mouse', 'sharp', 'net'],
    ),
    step(
      'free',
      b('Soon the whole net is cut, and the lion is free. A small friend saved a big one!', 'देखते-देखते जाल टूट गया, शेर छूट गया। छोटे दोस्त ने बड़े दोस्त को बचाया!'),
      d => {
        glyph(d, lion, { at: lionAt(130, 60), size: 60 });
        glyph(d, mouse, { at: [210, G], size: 16, standing: true, facing: 'left' });
        d.after(0.4);
        [[240, 186], [262, 190], [284, 184]].forEach(([x, y]) => d.path([[x ?? 0, y ?? 0], [(x ?? 0) + 12, (y ?? 0) + 4]], { role: 'grid', stroke: 2 }));
        tick(d, [170, 60], 16);
        ground(d);
      },
      ['free', 'friend', 'friendship'],
      {
        question: b('Who set the lion free?', 'शेर को किसने आज़ाद किया?'),
        options: [hi(WHO_DID.cameRunning), hi('बंदर'), hi('भालू')],
        answer: 0,
        why: b('The mouse gnawed through the net.', 'चूहे ने जाल काट डाला।'),
      },
    ),
  ],
};

const tra: Lesson = {
  id: 'c2-hindi-ch18-tra',
  section: 'letters',
  title: b('The letter त्र', 'अक्षर त्र'),
  steps: [
    step(
      'letter',
      b('मित्र (friend) has the letter त्र. It is त and र joined: त् + र = त्र.', 'मित्र में अक्षर त्र है। यह त और र को जोड़कर बनता है: त् + र = त्र।'),
      d => {
        blocks(d, [160, 70], 'मित्र', { w: 56, h: 56, size: 28, mark: partsWithLetter('मित्र', TRA) });
        d.after(0.6);
        lab(d, [160, 170], hi('त् + र = त्र'), { size: 26 });
      },
      ['friend', 'letter'],
    ),
    step(
      'words',
      b(`Words with त्र: ${TRA_WORDS.slice(0, 4).join(', ')}.`, `त्र वाले शब्द: ${TRA_WORDS.slice(0, 4).join(', ')}।`),
      d => {
        xs(4, 76).forEach((x, i) => {
          const start = d.t + i * 0.5;
          const at: Pt = [x, 90];
          if (i === 0) glyph(d, envelope, { at, size: 26, start });
          else if (i === 1) d.poly([[x - 22, 76], [x + 22, 76], [x + 16, 110], [x - 16, 110]], { stroke: 3, fill: 'tint', at: start });
          else if (i === 2) d.poly([[x, 64], [x + 26, 112], [x - 26, 112]], { stroke: 3, at: start });
          else glyph(d, trident, { at, size: 30, start });
          card(d, [x, 160], 68, 38, hi(nth(TRA_WORDS, i)), { size: 16, mark: true, at: start });
        });
      },
      ['letter', 'triangle'],
      {
        question: b('Which word has त्र?', 'किस शब्द में त्र है?'),
        options: ['पत्र', 'दोस्त', 'कमल'].map(hi),
        answer: ['पत्र', 'दोस्त', 'कमल'].findIndex(w => partsWithLetter(w, TRA).length > 0),
        why: b('पत्र = प + त्र. दोस्त and कमल have no त्र.', 'पत्र = प + त्र। दोस्त और कमल में त्र नहीं है।'),
      },
    ),
  ],
};

const riddles: Lesson = {
  id: 'c2-hindi-ch18-riddles',
  section: 'riddles',
  title: b('Three riddles', 'तीन पहेलियाँ'),
  steps: [
    step(
      'kite',
      b('It has no wings but flies high on a string held in your hand. A पतंग (kite)!', 'पंख नहीं, फिर भी डोर के सहारे ऊपर उड़ती है, डोर हाथ में रहती है। पतंग!'),
      d => {
        thing(d, 'kite', { at: [220, 60], size: 34 });
        person(d, { at: [90, G], pose: 'hold', look: 'boy', height: 96 });
        d.path([[110, 140], [160, 110], [214, 80]], { role: 'grid', stroke: 1.5 });
        ground(d);
      },
      ['kite'],
    ),
    step(
      'sky',
      b('A plate full of pearls hangs upside down over our heads, and not one falls. The sky with its stars!', 'मोतियों से भरा थाल सिर के ऊपर उल्टा रखा है, पर एक भी मोती नहीं गिरता। तारों भरा आसमान!'),
      d => {
        d.path([[20, 110], [80, 60], [160, 44], [240, 60], [300, 110]], { stroke: 3 });
        [[80, 80], [120, 64], [160, 70], [200, 62], [240, 82], [140, 92], [190, 96]].forEach(([x, y], i) => thing(d, 'star', { at: [x ?? 0, y ?? 0], size: 7, start: d.t + i * 0.15 }));
        person(d, { at: [160, G], pose: 'point', look: 'girl', height: 90 });
        ground(d);
      },
      ['sky', 'star'],
    ),
    step(
      'cot',
      b('I have four legs but cannot walk; I move only when moved; I give everyone rest. A चारपाई (cot)!', 'चार पाँव हैं, पर चल नहीं सकती; कोई हिलाए तभी हिलती हूँ; सबको आराम देती हूँ। चारपाई!'),
      d => {
        glyph(d, cot, { at: [160, G], size: 80, standing: true });
        d.after(0.4);
        lab(d, [160, 80], hi('चार पाँव = चारपाई'), { size: 20 });
        ground(d);
      },
      ['rest'],
      {
        question: b('It has no wings but flies on a string. What is it?', 'पंख नहीं, फिर भी डोर से उड़ती है। क्या है?'),
        options: RIDDLES.map(hi),
        answer: 0,
        why: b('A kite flies on its string.', 'पतंग डोर के सहारे उड़ती है।'),
      },
    ),
  ],
};

const safety: Lesson = {
  id: 'c2-hindi-ch18-safe-unsafe',
  section: 'safe',
  title: b('Safe or unsafe?', 'सुरक्षित या असुरक्षित?'),
  steps: [
    step(
      'bus',
      b('On the bus a big boy teases राजू and मीना. They get scared and cry: they feel unsafe.', 'बस में एक बड़ा लड़का राजू और मीना को चिढ़ाता है। वे डरकर रोते हैं: उन्हें असुरक्षित लगता है।'),
      d => {
        glyph(d, bus, { at: [160, 110], size: 120 });
        d.after(0.4);
        tears(d, [100, 96]);
        tears(d, [140, 96]);
        cross(d, [260, 40], 12);
        ground(d, 170);
      },
      ['bus', 'school', 'safe'],
    ),
    step(
      'examples',
      b('Safe (सुरक्षित): no danger, no one hurts us. Unsafe: danger, or someone tries to hurt us.', 'सुरक्षित: कोई खतरा नहीं, कोई चोट नहीं पहुँचाता। असुरक्षित: खतरा हो या कोई चोट पहुँचाना चाहे।'),
      d => {
        SAFETY.forEach((e, i) => {
          const y = 50 + i * 66;
          const start = d.t + i * 0.7;
          card(d, [130, y], 220, 44, e.what, { size: 12, at: start });
          if (e.safe) tick(d, [272, y], 14, { at: start + 0.3 });
          else cross(d, [272, y], 12, { at: start + 0.3 });
        });
      },
      ['safe', 'father', 'mother', 'market'],
      {
        question: b('A friend hits you. Is that safe?', 'मित्र आपको मारता है। क्या यह सुरक्षित है?'),
        options: [b('No, unsafe', 'नहीं, असुरक्षित'), b('Yes, safe', 'हाँ, सुरक्षित')],
        answer: 0,
        why: b('Being hit hurts: that is unsafe. Tell a grown-up you trust.', 'मारना चोट पहुँचाता है: यह असुरक्षित है। किसी भरोसे के बड़े को बताओ।'),
      },
    ),
  ],
};

const games: Lesson = {
  id: 'c2-hindi-ch18-games',
  section: 'games',
  title: b('Games: alone, in pairs, in groups', 'खेल: अकेले, जोड़े में, समूह में'),
  steps: [
    step(
      'how-many',
      b(`Some games are played ${GAMES[0].how.en}, some ${GAMES[1].how.en}, some ${GAMES[2].how.en}.`, `कुछ खेल ${GAMES[0].how.hi}, कुछ ${GAMES[1].how.hi} और कुछ ${GAMES[2].how.hi} खेले जाते हैं।`),
      d => {
        GAMES.forEach((g, i) => {
          const x = 60 + i * 100;
          const start = d.t + i * 0.7;
          const n = i === 0 ? 1 : i === 1 ? 2 : 3;
          xs(n, 24, x).forEach((px, k) => person(d, { at: [px, 150], pose: i === 0 ? 'jump' : 'stand', look: k % 2 ? 'girl' : 'boy', height: 60, start }));
          lab(d, [x, 176], g.how, { size: 13, at: start });
          lab(d, [x, 204], hi(g.game), { size: 14, at: start });
        });
        ground(d, 150);
      },
      ['play', 'alone', 'pair', 'group'],
      {
        question: b('How is कबड्डी played?', 'कबड्डी कैसे खेली जाती है?'),
        options: [b('In a group', 'समूह में'), b('Alone', 'अकेले')],
        answer: 0,
        why: b('Kabaddi needs two teams: a group game.', 'कबड्डी में दो टीमें होती हैं: समूह का खेल।'),
      },
    ),
    step(
      'friends',
      b('Playing together and helping each other: that is friendship (मित्रता).', 'साथ खेलना और एक-दूसरे की मदद करना: यही मित्रता है।'),
      d => {
        person(d, { at: [120, G], pose: 'wave', look: 'boy', height: 100 });
        person(d, { at: [200, G], pose: 'wave', look: 'girl', height: 96, facing: 'left' });
        d.after(0.4);
        thing(d, 'ball', { at: [160, 180], size: 12 });
        ground(d);
      },
      ['friend', 'friendship', 'play'],
    ),
  ],
};

export const CHAPTER_18: Chapter = {
  klass: 2,
  subject: 'hindi',
  number: 18,
  topicId: 'class2.hindi.18',
  title: chapterTitle(2, 'hindi', 18),
  sections: [
    { id: 'story', title: b('Story: शेर और चूहे की दोस्ती', 'कहानी: शेर और चूहे की दोस्ती'), ref: '18' },
    { id: 'letters', title: b('The letter त्र', 'अक्षर त्र'), ref: '18' },
    { id: 'riddles', title: b('Riddles', 'पहेली'), ref: '18' },
    { id: 'safe', title: b('Read together: safe or unsafe', 'मिलकर पढ़िए: सुरक्षित-असुरक्षित'), ref: '18' },
    { id: 'games', title: b('Poster: खेल-कूद', 'चित्र: खेल-कूद'), ref: '18' },
  ],
  lessons: [tail, trapped, noOne, mouseSaves, tra, riddles, safety, games],
};
