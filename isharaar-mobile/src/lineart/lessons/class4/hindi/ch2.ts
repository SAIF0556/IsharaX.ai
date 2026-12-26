/**
 * Picture lessons for Class 4 Hindi, chapter 2: The Garden Snail (बगीचे का घोंघा). Book: Veena, dhve102.pdf.
 * The story retold in our own words (a snail that knows every corner of a small garden goes out through a hole in
 * the wall and finds a big, fast, wonderful world), then: the four times it says वाह!, inside and outside the
 * garden, describing words, new words (आश्चर्य, अद्भुत, अचानक, छोर), वाह! and उई!, and the 2 days = 48 hours puzzle.
 * Hindi is the language being learnt: its words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c4-hindi-ch2-`. Test: __tests__/lineart/class4/hindi/chapter2.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { banyan, dryLeaf, flowerBed, palmTree, squirrel, stone, wallWithHole } from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { arrow, b, bubble, card, face, hi, lab, nth, xs } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// The facts the pictures and games use.

/** Days the snail took to cross the garden, and the hours in a day. */
export const DAYS_ACROSS = 2;
export const HOURS_IN_DAY = 24;
/** The book’s puzzle: 2 days to go, 48 hours to come back. They are the same time. */
export const HOURS_BACK = 48;
export const hoursIn = (days: number): number => days * HOURS_IN_DAY;

/** What the snail met outside, in the order of the story (page 22). */
export const OUTSIDE = ['मैदान', 'सूखा पत्ता', 'पत्थर', 'लाल चींटे', 'गिलहरी', 'गेंद', 'कुत्ता', 'खजूर का पेड़', 'बड़ का पेड़'] as const;
/** What it had seen inside the garden. */
export const INSIDE = ['छोटे पौधे', 'छोटे पेड़', 'फूल'] as const;

/** The four times the snail said वाह!, and when (page 24), in the order of the story. */
export const SAYINGS = [
  { say: { en: 'The world is so big!', hi: 'दुनिया कितनी बड़ी है!' }, when: { en: 'saw the playground', hi: 'खेल का मैदान देखा' } },
  { say: { en: 'The world is such fun!', hi: 'दुनिया कितनी मज़ेदार है!' }, when: { en: 'a leaf fell on it', hi: 'उस पर सूखा पत्ता गिरा' } },
  { say: { en: 'Everything moves so fast!', hi: 'सब कुछ कितना तेज़ चलता है!' }, when: { en: 'a dog chased a ball', hi: 'कुत्ता गेंद के पीछे भागा' } },
  { say: { en: 'The world is wonderful!', hi: 'दुनिया कितनी अद्भुत है!' }, when: { en: 'saw the banyan', hi: 'बड़ का पेड़ देखा' } },
] as const;

/** What each thing outside was like (page 25), as describing words. */
export const FEATURES = [
  { thing: 'मैदान', en: 'big, long and wide', hi: 'बड़ा, लंबा-चौड़ा' },
  { thing: 'पत्ता', en: 'dry and brown', hi: 'सूखा-भूरा' },
  { thing: 'पत्थर', en: 'big, like a hill', hi: 'पहाड़ जैसा बड़ा' },
  { thing: 'चींटे', en: 'with long thin legs', hi: 'लंबे-पतले पाँव वाले' },
  { thing: 'खजूर', en: 'tall, up to the sky', hi: 'आसमान तक लंबा' },
] as const;

/** New words (page 23), each with its meaning and our own sentence. */
export const NEW_WORDS = [
  { word: 'आश्चर्य', en: 'surprise', hi: 'हैरानी', sentence: { en: 'A huge field filled the snail with आश्चर्य.', hi: 'इतना बड़ा मैदान देखकर घोंघे को आश्चर्य हुआ।' } },
  { word: 'अद्भुत', en: 'wonderful', hi: 'अनोखा', sentence: { en: 'A sky full of stars looks अद्भुत.', hi: 'तारों भरा आसमान अद्भुत लगता है।' } },
  { word: 'अचानक', en: 'suddenly', hi: 'एकदम से', sentence: { en: 'अचानक, it began to rain.', hi: 'अचानक बारिश होने लगी।' } },
  { word: 'छोर', en: 'end', hi: 'किनारा', sentence: { en: 'There is a knot at one छोर of the rope.', hi: 'रस्सी के एक छोर पर गाँठ है।' } },
] as const;

// ---------------------------------------------------------------------------------------------------
// Drawing helpers.

const G = 196;

/** The snail, small, at `at` (its foot). */
function snail(d: Draw, at: Pt, o: { scale?: number; start?: number; facing?: 'left' | 'right'; move?: { at: number; dur: number; translate: Pt } } = {}): void {
  animal(d, 'snail', { at, scale: o.scale ?? 0.6, start: o.start, facing: o.facing, move: o.move });
}

/** The little garden: flower beds and a wall on the right with its hole. */
function garden(d: Draw, o: { at?: number } = {}): void {
  ground(d);
  glyph(d, flowerBed, { at: [60, G], size: 36, standing: true, start: o.at });
  glyph(d, flowerBed, { at: [150, G], size: 36, standing: true, start: o.at });
  glyph(d, wallWithHole, { at: [270, G], size: 40, standing: true, start: o.at });
}

// ---------------------------------------------------------------------------------------------------
// The story.

const gardenHome: Lesson = {
  id: 'c4-hindi-ch2-garden',
  section: 'story',
  title: b('A snail in a small garden', 'छोटे बगीचे का घोंघा'),
  steps: [
    step(
      'home',
      b('Long ago, a snail (घोंघा) lived in a small, pretty garden. It spent its whole life there.', 'बहुत पहले एक छोटे-से सुंदर बगीचे में एक घोंघा रहता था। उसका सारा जीवन वहीं बीता था।'),
      d => {
        garden(d);
        snail(d, [210, G], { start: 0.6 });
        lab(d, [210, 150], hi('घोंघा'), { size: 18, at: 1 });
      },
      ['snail', 'garden', 'small'],
    ),
    step(
      'slow',
      b(`It moved so slowly that going from one end (छोर) of the garden to the other took ${DAYS_ACROSS} whole days. It knew every corner.`, `वह बहुत धीमा था। बगीचे के इस छोर से उस छोर तक पहुँचने में उसे पूरे ${DAYS_ACROSS} दिन लगते। वह हर कोना जानता था।`),
      d => {
        ground(d);
        d.line([40, 170], [280, 170], { role: 'grid', dash: true });
        lab(d, [40, 158], hi('छोर'), { size: 14 });
        lab(d, [280, 158], hi('छोर'), { size: 14 });
        snail(d, [50, G], { scale: 0.5, move: { at: 0.4, dur: 2.5, translate: [210, 0] } });
        xs(DAYS_ACROSS, 120).forEach((x, i) => {
          thing(d, 'sun', { at: [x, 60], size: 18, start: 0.6 + i * 1 });
          lab(d, [x, 100], b(`day ${i + 1}`, `दिन ${i + 1}`), { size: 16, at: 0.8 + i * 1 });
        });
      },
      ['slow', 'corner', 'day'],
      {
        question: b('Why did it take 2 days to cross the garden?', 'बगीचा पार करने में 2 दिन क्यों लगते थे?'),
        options: [b('the snail moves very slowly', 'घोंघा बहुत धीरे चलता है'), b('the garden was very big', 'बगीचा बहुत बड़ा था'), b('it slept all day', 'वह दिन भर सोता था')],
        answer: 0,
        why: b('The garden was small, but a snail is very slow.', 'बगीचा छोटा था, पर घोंघा बहुत धीमा है।'),
      },
    ),
  ],
};

const hole: Lesson = {
  id: 'c4-hindi-ch2-hole',
  section: 'story',
  title: b('The hole in the wall', 'दीवार का छेद'),
  steps: [
    step(
      'wonder',
      b('Sometimes the snail wondered: what is outside this garden? What is the world out there like?', 'कभी-कभी घोंघा सोचता: इस बगीचे के बाहर क्या होगा? बाहर की दुनिया कैसी होगी?'),
      d => {
        garden(d);
        snail(d, [210, G], { start: 0.3 });
        bubble(d, [140, 70], 110, 34, b('outside?', 'बाहर?'), [206, 172], { at: 0.8 });
      },
      ['out outside', 'wall'],
    ),
    step(
      'mother',
      b('Every day it looked at a hole (छेद) in the wall. Its mother had said: never go there. That world is very different.', 'वह रोज़ दीवार के एक छेद को देखता। उसकी माँ ने कहा था: वहाँ कभी मत जाना, वह दुनिया हमसे अलग है।'),
      d => {
        ground(d);
        glyph(d, wallWithHole, { at: [250, G], size: 60, standing: true });
        snail(d, [140, G], { scale: 0.7 });
        snail(d, [70, G], { scale: 1, start: 0.4 });
        bubble(d, [100, 70], 130, 34, b('Never go there!', 'वहाँ मत जाना!'), [80, 150], { at: 0.8 });
        d.circle([250, 186], 22, { role: 'accent', stroke: 3, dash: true, at: 1.4 });
      },
      ['mother', 'wall'],
      {
        question: b('What did the snail’s mother tell it?', 'घोंघे की माँ ने उससे क्या कहा था?'),
        options: [b('never go through the hole', 'छेद के पार कभी मत जाना'), b('go out and play', 'बाहर जाकर खेलो'), b('climb the wall', 'दीवार पर चढ़ो')],
        answer: 0,
        why: b('She said the world outside is very different.', 'माँ ने कहा था कि बाहर की दुनिया बहुत अलग है।'),
      },
    ),
  ],
};

const setsOff: Lesson = {
  id: 'c4-hindi-ch2-sets-off',
  section: 'story',
  title: b('The snail sets off', 'घोंघा निकल पड़ा'),
  steps: [
    step(
      'pack',
      b('After some days it made up its mind: I will go and see the world. It packed its things in its shell (शंख).', 'कुछ दिन सोचने के बाद उसने तय किया: मैं बाहर जाकर दुनिया देखूँगा। उसने अपना सामान अपने शंख में बाँध लिया।'),
      d => {
        snail(d, [160, 170], { scale: 1.6 });
        thing(d, 'leaf', { at: [70, 80], size: 16, start: 0.5, move: { at: 0.7, dur: 0.8, translate: [70, 40] } });
        thing(d, 'apple', { at: [250, 80], size: 14, start: 0.9, move: { at: 1.1, dur: 0.8, translate: [-80, 40] } });
        lab(d, [160, 214], hi('शंख'), { size: 18, at: 1.8 });
      },
      ['decide', 'luggage'],
    ),
    step(
      'go',
      b('The next day, before the sun came up, it set off. It left the garden behind and went through the hole.', 'अगले दिन सूरज निकलने से पहले ही वह चल पड़ा। बगीचा पीछे छूट गया और वह छेद से होकर निकला।'),
      d => {
        ground(d);
        d.path([[20, G], [70, 150], [120, G]], { role: 'grid', stroke: 2 });
        thing(d, 'sun', { at: [70, 170], size: 16, start: 0.3, move: { at: 0.3, dur: 2.2, translate: [0, -40] } });
        glyph(d, wallWithHole, { at: [200, G], size: 50, standing: true });
        snail(d, [150, G], { scale: 0.45, move: { at: 0.6, dur: 2, translate: [100, 0] } });
      },
      ['sunrise', 'morning'],
      {
        question: b('When did the snail leave?', 'घोंघा कब निकला?'),
        options: [b('before sunrise', 'सूरज निकलने से पहले'), b('at night', 'रात को'), b('in the afternoon', 'दोपहर को')],
        answer: 0,
        why: b('It set off early, before the sun came up.', 'वह सुबह जल्दी, सूरज निकलने से पहले चल पड़ा।'),
      },
    ),
  ],
};

const field: Lesson = {
  id: 'c4-hindi-ch2-field',
  section: 'story',
  title: b('A huge field', 'बहुत बड़ा मैदान'),
  steps: [
    step(
      'see',
      b('Out of the hole, it stopped, amazed. A huge, long and wide field stretched as far as its eyes could see.', 'छेद से निकलते ही वह हैरान रह गया। सामने लंबा-चौड़ा, बहुत बड़ा मैदान था, जहाँ तक आँखें देख सकें।'),
      d => {
        ground(d);
        snail(d, [40, G], { scale: 0.45 });
        d.path([[60, 186], [290, 186]], { role: 'accent', stroke: 2.5, dash: true, at: 0.5 });
        arrow(d, [60, 186], [292, 186], { role: 'accent', stroke: 2.5, at: 1.2 });
        lab(d, [176, 160], hi('मैदान'), { size: 20, at: 1.4 });
      },
      ['amazed', 'wide'],
    ),
    step(
      'play',
      b('It was really a place where children play. The snail said: वाह! The world is so big!', 'असल में यहाँ बच्चे खेलते थे। घोंघे ने कहा: वाह! दुनिया कितनी बड़ी है!'),
      d => {
        ground(d);
        person(d, { at: [190, G], pose: 'kick', look: 'boy', height: 100 });
        thing(d, 'ball', { at: [234, 186], size: 10, start: 0.6 });
        person(d, { at: [284, G], pose: 'run', look: 'girl', height: 90, facing: 'left', start: 0.3 });
        snail(d, [50, G], { scale: 0.5 });
        bubble(d, [90, 70], 130, 34, hi('वाह!'), [56, 172], { at: 1 });
      },
      ['play', 'big'],
      {
        question: b('What was the big field really?', 'वह बड़ा मैदान असल में क्या था?'),
        options: [b('a children’s playground', 'बच्चों के खेलने की जगह'), b('a farm', 'खेत'), b('a forest', 'जंगल')],
        answer: 0,
        why: b('Children played there.', 'वहाँ बच्चे खेलते थे।'),
      },
    ),
  ],
};

const leaf: Lesson = {
  id: 'c4-hindi-ch2-leaf',
  section: 'story',
  title: b('Ouch! A falling leaf', 'उई! गिरता पत्ता'),
  steps: [
    step(
      'cover',
      b('Suddenly something dropped over it. It felt as if the whole sky had covered it! In fright it cried: उई!', 'अचानक उस पर कुछ आ गिरा। उसे लगा पूरा आसमान ढक गया! डर के मारे वह चिल्लाया: उई!'),
      d => {
        ground(d);
        glyph(d, dryLeaf, { at: [160, 60], size: 50, move: { at: 0.4, dur: 1, translate: [0, 116] } });
        snail(d, [160, G], { scale: 0.6 });
        bubble(d, [260, 90], 70, 34, hi('उई!'), [196, 170], { at: 1.5 });
      },
      ['fear', 'leaf', 'sudden'],
    ),
    step(
      'laugh',
      b('Then it laughed at itself. It was only a dry, brown leaf! The snail crawled out and said: वाह! The world is such fun!', 'फिर वह खुद पर हँसने लगा। वह तो बस एक सूखा पत्ता था! घोंघा बाहर निकला और बोला: वाह! दुनिया कितनी मज़ेदार है!'),
      d => {
        ground(d);
        glyph(d, dryLeaf, { at: [120, 180], size: 50 });
        snail(d, [200, G], { scale: 0.6, start: 0.3 });
        face(d, [250, 80], 24, 1, { at: 0.8 });
        lab(d, [120, 222], hi('सूखा पत्ता'), { size: 16, at: 1.2 });
      },
      ['laugh', 'dry'],
      {
        question: b('What fell on the snail?', 'घोंघे पर क्या गिरा?'),
        options: [b('a dry leaf', 'सूखा पत्ता'), b('the sky', 'आसमान'), b('a stone', 'पत्थर')],
        answer: 0,
        why: b('It only felt like the sky; it was a dry leaf.', 'आसमान जैसा लगा, पर वह सूखा पत्ता था।'),
      },
    ),
  ],
};

const stoneHill: Lesson = {
  id: 'c4-hindi-ch2-stone',
  section: 'story',
  title: b('On top of a stone', 'पत्थर के ऊपर से'),
  steps: [
    step(
      'climb',
      b('A little ahead lay a big stone. The snail thought it was a mountain! It quickly climbed up to look around.', 'थोड़ा आगे एक बड़ा-सा पत्थर पड़ा था। घोंघे को लगा यह कोई पहाड़ है! वह झट से उस पर चढ़ गया।'),
      d => {
        ground(d);
        glyph(d, stone, { at: [160, G], size: 70, standing: true });
        snail(d, [70, G], { scale: 0.45, move: { at: 0.5, dur: 1.5, translate: [90, -76] } });
        lab(d, [160, 222], hi('पत्थर'), { size: 18 });
      },
      ['stone', 'climb', 'mountain'],
    ),
    step(
      'ants',
      b('For the first time in its life, it saw red ants, going here and there on long thin legs. A squirrel hopped up a tree.', 'जीवन में पहली बार उसने लाल चींटे देखे, जो लंबे-पतले पाँवों से इधर-उधर जा रहे थे। एक गिलहरी फुदककर पेड़ पर चढ़ गई।'),
      d => {
        ground(d);
        xs(3, 50, 90).forEach((x, i) => animal(d, 'ant', { at: [x, G], scale: 0.7, start: 0.2 + i * 0.2, move: { at: 0.4, dur: 1.5, translate: [i % 2 ? -14 : 14, 0] } }));
        lab(d, [90, 150], hi('लाल चींटे'), { size: 16, at: 0.6 });
        thing(d, 'tree', { at: [240, G], size: 50 });
        glyph(d, squirrel, { at: [214, G], size: 20, standing: true, start: 1, move: { at: 1.4, dur: 1, translate: [10, -60] } });
        lab(d, [240, 222], hi('गिलहरी'), { size: 16, at: 1.6 });
      },
      ['ant', 'red', 'squirrel', 'thin'],
    ),
    step(
      'fast',
      b('Far away a ball rolled along with a dog running after it. वाह! Everything here moves so fast! In the garden it was all slow.', 'दूर एक गेंद लुढ़क रही थी और कुत्ता उसके पीछे भाग रहा था। वाह! यहाँ सब कितना तेज़ है! बगीचे में सब धीरे चलता था।'),
      d => {
        ground(d);
        thing(d, 'ball', { at: [130, 186], size: 10, move: { at: 0.3, dur: 2, translate: [150, 0] } });
        animal(d, 'dog', { at: [60, G], scale: 0.8, action: 'run', move: { at: 0.4, dur: 2, translate: [130, 0] } });
        lab(d, [160, 80], b('fast!', 'तेज़!'), { size: 22, role: 'primary', at: 1.6 });
      },
      ['ball', 'dog', 'roll', 'fast'],
      {
        question: b('What did the snail see for the first time?', 'घोंघे ने पहली बार क्या देखा?'),
        options: [b('red ants', 'लाल चींटे'), b('its shell', 'अपना शंख'), b('green grass', 'हरी घास')],
        answer: 0,
        why: b('The story says it saw red ants for the first time.', 'कहानी में है कि उसने पहली बार लाल चींटे देखे।'),
      },
    ),
  ],
};

const trees: Lesson = {
  id: 'c4-hindi-ch2-trees',
  section: 'story',
  title: b('Two amazing trees', 'दो अनोखे पेड़'),
  steps: [
    step(
      'palm',
      b('Till now it had seen only plants and small trees. Here was a tree so tall it reached the sky: a खजूर (date palm).', 'अब तक उसने पौधे या छोटे पेड़ ही देखे थे। यहाँ एक पेड़ इतना लंबा था कि आसमान तक जाता था: खजूर का पेड़।'),
      d => {
        ground(d);
        glyph(d, palmTree, { at: [180, G], size: 90, standing: true });
        snail(d, [110, G], { scale: 0.45 });
        arrow(d, [240, 180], [240, 30], { role: 'accent', stroke: 2.5, at: 0.8 });
        lab(d, [60, 120], hi('खजूर'), { size: 20, at: 1 });
      },
      ['palm', 'tree'],
    ),
    step(
      'banyan',
      b('Another tree, a बड़ (banyan), was so wide that the snail could not see from one end of it to the other.', 'एक और पेड़, बड़ का, इतना फैला था कि घोंघा उसके एक छोर से दूसरे छोर तक देख नहीं पाता था।'),
      d => {
        ground(d);
        glyph(d, banyan, { at: [160, G], size: 100, standing: true });
        snail(d, [110, G], { scale: 0.4, start: 0.4 });
        arrow(d, [60, 214], [260, 214], { role: 'accent', stroke: 2.5, at: 0.8 });
        arrow(d, [260, 214], [60, 214], { role: 'accent', stroke: 2.5, at: 0.8 });
      },
      ['banyan', 'wide'],
    ),
    step(
      'stay',
      b('Its eyes opened wide with wonder. वाह! The world is अद्भुत (wonderful)! The snail decided to stay in this world.', 'आश्चर्य से उसकी आँखें और खुल गईं। वाह! दुनिया कितनी अद्भुत है! घोंघे ने तय किया कि अब वह यहीं रहेगा।'),
      d => {
        ground(d);
        snail(d, [160, G], { scale: 1.4 });
        bubble(d, [160, 60], 150, 36, hi('वाह! अद्भुत!'), [176, 140], { at: 0.6 });
      },
      ['surprise', 'decide'],
      {
        question: b('Which tree was so wide the snail could not see its ends?', 'कौन-सा पेड़ इतना फैला था कि घोंघा उसके छोर न देख सका?'),
        options: [hi('बड़ का पेड़'), hi('खजूर का पेड़'), hi('आम का पेड़')],
        answer: 0,
        why: b('The banyan spreads very wide; the palm is tall and thin.', 'बड़ बहुत फैलता है; खजूर लंबा और पतला है।'),
      },
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// After the story.

const sayings: Lesson = {
  id: 'c4-hindi-ch2-sayings',
  section: 'words',
  title: b('Four times वाह!', 'चार बार वाह!'),
  steps: [
    step(
      'four',
      b(`The snail said वाह! ${SAYINGS.length} times. Each time, it was about something new it saw.`, `घोंघे ने ${SAYINGS.length} बार वाह! कहा। हर बार किसी नई चीज़ को देखकर।`),
      d => {
        SAYINGS.forEach((s, i) => {
          const y = 36 + i * 44;
          card(d, [96, y], 176, 34, s.say, { size: 12, at: 0.3 + i * 0.5 });
          arrow(d, [188, y], [200, y], { role: 'accent', stroke: 2, at: 0.5 + i * 0.5 });
          lab(d, [204, y + 4], s.when, { size: 12, anchor: 'start', at: 0.6 + i * 0.5 });
        });
      },
      ['surprise'],
    ),
    step(
      'which',
      b('Look again: the fast world came with the dog and the ball; the wonderful world came with the banyan tree.', 'फिर देखो: तेज़ दुनिया कुत्ते और गेंद से दिखी; अद्भुत दुनिया बड़ के पेड़ से।'),
      d => {
        ground(d);
        animal(d, 'dog', { at: [70, G], scale: 0.7, action: 'run' });
        thing(d, 'ball', { at: [130, 186], size: 10 });
        glyph(d, banyan, { at: [240, G], size: 60, standing: true, start: 0.6 });
        lab(d, [90, 120], b('fast', 'तेज़'), { size: 18, at: 0.4 });
        lab(d, [240, 76], b('wonderful', 'अद्भुत'), { size: 18, at: 1 });
      },
      ['fast', 'dog', 'banyan'],
      {
        question: b('When did it say “Everything moves so fast!”?', 'उसने “सब कुछ कितना तेज़ चलता है!” कब कहा?'),
        options: [b('a dog ran after a ball', 'कुत्ता गेंद के पीछे भागा'), b('a leaf fell on it', 'उस पर पत्ता गिरा'), b('it saw the banyan', 'बड़ का पेड़ देखा')],
        answer: 0,
        why: b('The ball rolled and the dog ran: both were fast.', 'गेंद लुढ़की और कुत्ता भागा: दोनों तेज़ थे।'),
      },
    ),
  ],
};

const insideOutside: Lesson = {
  id: 'c4-hindi-ch2-inside-outside',
  section: 'words',
  title: b('Inside and outside the garden', 'बगीचे के भीतर और बाहर'),
  steps: [
    step(
      'two',
      b('Inside the garden: small plants, small trees, flowers. Everything was slow. Outside: a field, a stone, ants, a squirrel, big trees.', 'बगीचे के भीतर: छोटे पौधे, छोटे पेड़, फूल; सब धीमा। बाहर: मैदान, पत्थर, चींटे, गिलहरी, बड़े पेड़।'),
      d => {
        d.line([160, 30], [160, 200], { role: 'grid', stroke: 2, dash: true });
        lab(d, [80, 36], b('inside', 'भीतर'), { size: 18 });
        lab(d, [240, 36], b('outside', 'बाहर'), { size: 18 });
        glyph(d, flowerBed, { at: [80, 150], size: 50, standing: true, start: 0.3 });
        glyph(d, stone, { at: [200, 150], size: 26, standing: true, start: 0.8 });
        glyph(d, palmTree, { at: [270, 150], size: 50, standing: true, start: 1 });
        glyph(d, squirrel, { at: [230, 196], size: 16, standing: true, start: 1.2 });
        INSIDE.forEach((w, i) => lab(d, [80, 172 + i * 16], hi(w), { size: 13, at: 0.4 + i * 0.1 }));
      },
      ['garden', 'out outside'],
      {
        question: b('Which did the snail see inside the garden?', 'घोंघे ने बगीचे के भीतर क्या देखा था?'),
        options: [hi('छोटे पौधे'), hi('खजूर का पेड़'), hi('लाल चींटे')],
        answer: 0,
        why: b('Inside, it had seen only plants and small trees.', 'भीतर उसने पौधे और छोटे पेड़ ही देखे थे।'),
      },
    ),
    step(
      'order',
      b(`Outside, it met them in this order: ${OUTSIDE.slice(0, 5).join(', ')} and more.`, `बाहर वह इस क्रम से मिला: ${OUTSIDE.slice(0, 5).join(', ')} और भी।`),
      d => {
        OUTSIDE.slice(0, 5).forEach((w, i) => {
          card(d, [160, 30 + i * 36], 150, 30, hi(w), { size: 15, at: 0.3 + i * 0.4 });
          lab(d, [64, 35 + i * 36], String(i + 1), { size: 16, role: 'primary', at: 0.3 + i * 0.4 });
        });
      },
      [],
    ),
  ],
};

const features: Lesson = {
  id: 'c4-hindi-ch2-features',
  section: 'words',
  title: b('What was it like?', 'कैसा था?'),
  steps: [
    step(
      'describe',
      b('Some words tell what a thing is like. The field was लंबा-चौड़ा. The leaf was सूखा. The ants were लाल.', 'कुछ शब्द बताते हैं कि चीज़ कैसी है। मैदान लंबा-चौड़ा था। पत्ता सूखा था। चींटे लाल थे।'),
      d => {
        FEATURES.forEach((f, i) => {
          const y = 34 + i * 38;
          card(d, [80, y], 90, 30, hi(f.thing), { size: 16, at: 0.3 + i * 0.4 });
          arrow(d, [130, y], [150, y], { role: 'accent', stroke: 2, at: 0.4 + i * 0.4 });
          lab(d, [226, y + 5], b(f.en, f.hi), { size: 15, role: 'primary', at: 0.5 + i * 0.4 });
        });
      },
      ['dry', 'red', 'wide'],
      {
        question: b('Which word tells what the leaf was like?', 'कौन-सा शब्द बताता है कि पत्ता कैसा था?'),
        options: [hi('सूखा'), hi('पत्ता'), hi('गिरा')],
        answer: 0,
        why: b('सूखा tells us what kind of leaf it was.', 'सूखा बताता है कि पत्ता कैसा था।'),
      },
    ),
    step(
      'trees',
      b('खजूर: tall and thin. बड़: very wide. The same word “tree”, but very different trees.', 'खजूर: लंबा और पतला। बड़: बहुत फैला हुआ। दोनों पेड़ हैं, पर बहुत अलग।'),
      d => {
        ground(d);
        glyph(d, palmTree, { at: [80, G], size: 80, standing: true });
        glyph(d, banyan, { at: [220, G], size: 80, standing: true, start: 0.6 });
        lab(d, [80, 222], hi('खजूर'), { size: 16 });
        lab(d, [220, 222], hi('बड़'), { size: 16, at: 0.6 });
      },
      ['palm', 'banyan', 'thin'],
    ),
  ],
};

const newWords: Lesson = {
  id: 'c4-hindi-ch2-new-words',
  section: 'words',
  title: b('New words from the story', 'कहानी के नए शब्द'),
  steps: [
    step(
      'wonder',
      b(`${nth(NEW_WORDS, 0).word} means surprise. ${nth(NEW_WORDS, 1).word} means wonderful, like nothing else.`, `${nth(NEW_WORDS, 0).word} यानी हैरानी। ${nth(NEW_WORDS, 1).word} यानी अनोखा, जैसा पहले न देखा हो।`),
      d => {
        card(d, [90, 50], 110, 36, hi(nth(NEW_WORDS, 0).word), { size: 20, mark: true });
        face(d, [90, 120], 28, 2, { at: 0.4 });
        card(d, [230, 50], 110, 36, hi(nth(NEW_WORDS, 1).word), { size: 20, mark: true, at: 0.8 });
        ([[200, 110], [230, 95], [260, 115], [215, 140], [250, 145]] as Pt[]).forEach((c, i) => thing(d, 'star', { at: c, size: 9, start: 1 + i * 0.1 }));
        lab(d, [160, 200], hi(nth(NEW_WORDS, 1).sentence.hi), { size: 15, at: 1.6 });
      },
      ['surprise', 'amazed'],
    ),
    step(
      'sudden',
      b(`${nth(NEW_WORDS, 2).word} means suddenly. ${nth(NEW_WORDS, 3).word} means end, as in one end of a rope.`, `${nth(NEW_WORDS, 2).word} यानी एकदम से। ${nth(NEW_WORDS, 3).word} यानी किनारा, जैसे रस्सी का एक छोर।`),
      d => {
        card(d, [90, 50], 110, 36, hi(nth(NEW_WORDS, 2).word), { size: 20, mark: true });
        thing(d, 'cloud', { at: [90, 110], size: 24, start: 0.4 });
        thing(d, 'rain', { at: [90, 150], size: 18, start: 0.6 });
        card(d, [230, 50], 110, 36, hi(nth(NEW_WORDS, 3).word), { size: 20, mark: true, at: 0.8 });
        d.path([[180, 130], [210, 122], [240, 134], [280, 126]], { stroke: 3, at: 1 });
        d.circle([180, 130], 6, { role: 'accent', fill: 'accent', at: 1.3 });
        d.circle([280, 126], 6, { role: 'accent', fill: 'accent', at: 1.3 });
        lab(d, [230, 170], hi('छोर ... छोर'), { size: 15, at: 1.4 });
      },
      ['sudden'],
      {
        question: b('Which word fits? “___ it began to rain.”', 'कौन-सा शब्द ठीक है? “___ बारिश होने लगी।”'),
        options: [hi('अचानक'), hi('छोर'), hi('आश्चर्य')],
        answer: 0,
        why: b('अचानक means suddenly.', 'अचानक यानी एकदम से।'),
      },
    ),
  ],
};

const wahUi: Lesson = {
  id: 'c4-hindi-ch2-wah-ui',
  section: 'words',
  title: b('वाह! and उई!', 'वाह! और उई!'),
  steps: [
    step(
      'wah',
      b('We say वाह! when we see something lovely: वाह! What a pretty flower!', 'कुछ अच्छा देखकर हम कहते हैं वाह! जैसे: वाह! कितना सुंदर फूल है!'),
      d => {
        ground(d);
        person(d, { at: [100, G], pose: 'point', look: 'girl', height: 110 });
        thing(d, 'flower', { at: [220, 150], size: 34, start: 0.4 });
        bubble(d, [120, 50], 90, 34, hi('वाह!'), [110, 80], { at: 0.8 });
      },
      ['beautiful', 'flower'],
    ),
    step(
      'ui',
      b('We say उई! when we get a fright or a small hurt, like the snail under the leaf.', 'डर लगे या हल्की चोट लगे तो हम कहते हैं उई! जैसे पत्ते के नीचे घोंघा।'),
      d => {
        ground(d);
        glyph(d, dryLeaf, { at: [160, 160], size: 40 });
        snail(d, [160, G], { scale: 0.5 });
        bubble(d, [250, 100], 70, 34, hi('उई!'), [190, 172], { at: 0.6 });
        face(d, [70, 90], 26, -1, { at: 0.8 });
      },
      ['fear'],
      {
        question: b('A thorn pricks your finger. What do you say?', 'उँगली में काँटा चुभा। तुम क्या कहोगे?'),
        options: [hi('उई!'), hi('वाह!'), hi('शाबाश!')],
        answer: 0,
        why: b('उई! is for a sudden hurt or fright.', 'अचानक चोट या डर पर उई! कहते हैं।'),
      },
    ),
  ],
};

const twoDays: Lesson = {
  id: 'c4-hindi-ch2-two-days',
  section: 'words',
  title: b('A puzzle: 2 days or 48 hours?', 'पहेली: 2 दिन या 48 घंटे?'),
  steps: [
    step(
      'puzzle',
      b(`Going across took the snail ${DAYS_ACROSS} days. Coming back took ${HOURS_BACK} hours. Which was quicker?`, `एक छोर तक जाने में घोंघे को ${DAYS_ACROSS} दिन लगे, लौटने में ${HOURS_BACK} घंटे। कौन-सा जल्दी हुआ?`),
      d => {
        card(d, [84, 70], 110, 40, b(`${DAYS_ACROSS} days`, `${DAYS_ACROSS} दिन`), { size: 20 });
        lab(d, [160, 78], '?', { size: 26, at: 0.6 });
        card(d, [236, 70], 110, 40, b(`${HOURS_BACK} hours`, `${HOURS_BACK} घंटे`), { size: 20, at: 0.4 });
        snail(d, [160, 170], { scale: 0.8, start: 0.8 });
      },
      ['day', 'hour'],
    ),
    step(
      'same',
      b(`One day has ${HOURS_IN_DAY} hours. So ${DAYS_ACROSS} days = ${DAYS_ACROSS} × ${HOURS_IN_DAY} = ${hoursIn(DAYS_ACROSS)} hours. Both took the same time!`, `एक दिन में ${HOURS_IN_DAY} घंटे होते हैं। ${DAYS_ACROSS} दिन = ${DAYS_ACROSS} × ${HOURS_IN_DAY} = ${hoursIn(DAYS_ACROSS)} घंटे। दोनों में बराबर समय लगा!`),
      d => {
        xs(DAYS_ACROSS, 120).forEach((x, i) => {
          thing(d, 'sun', { at: [x, 60], size: 20, start: 0.3 + i * 0.5 });
          lab(d, [x, 110], b(`${HOURS_IN_DAY} hours`, `${HOURS_IN_DAY} घंटे`), { size: 18, at: 0.5 + i * 0.5 });
        });
        lab(d, [160, 116], '+', { size: 22, at: 1 });
        card(d, [160, 170], 200, 40, b(`${hoursIn(DAYS_ACROSS)} hours = ${HOURS_BACK} hours`, `${hoursIn(DAYS_ACROSS)} घंटे = ${HOURS_BACK} घंटे`), { size: 18, mark: true, at: 1.4 });
      },
      ['hour', 'day'],
      {
        question: b(`How many hours are there in ${DAYS_ACROSS} days?`, `${DAYS_ACROSS} दिन में कितने घंटे होते हैं?`),
        options: [hoursIn(DAYS_ACROSS), HOURS_IN_DAY, hoursIn(DAYS_ACROSS) + 2].map(n => b(String(n), String(n))),
        answer: 0,
        why: b(`${DAYS_ACROSS} × ${HOURS_IN_DAY} = ${hoursIn(DAYS_ACROSS)}.`, `${DAYS_ACROSS} × ${HOURS_IN_DAY} = ${hoursIn(DAYS_ACROSS)}।`),
      },
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 4,
  subject: 'hindi',
  number: 2,
  topicId: 'class4.hindi.2',
  title: chapterTitle(4, 'hindi', 2),
  sections: [
    { id: 'story', title: b('The story', 'कहानी'), ref: '2' },
    { id: 'words', title: b('Words and ideas', 'शब्द और बातें'), ref: '2' },
  ],
  lessons: [gardenHome, hole, setsOff, field, leaf, stoneHill, trees, sayings, insideOutside, features, newWords, wahUi, twoDays],
};
