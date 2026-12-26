/**
 * Class 4 English (Santoor), chapter 2: The Tinkling Bells (टनटनाती घंटियाँ). Book: desa102 (pages 9 to 24).
 * Picture lessons: Chinna and his pet kid Tara, the bells at Chacha's shop, the lost money, Amma's comfort, the
 * market and the change (numbers from code), the extra ten rupees, honesty, the bells for Tara, words for good
 * values, comparing with -er and -est, opposites, what would you do, and sentences with the story's words.
 * The story is retold in short sentences of our own. English words being taught stay English in both languages.
 */
import type { Draw } from '@/lineart/draw';
import { front, frontPose, ground, person, thing, type PersonLook } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, heart, pic, say, spread, tick, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });
const rs = (n: number): string => `₹${n}`;

/** The money in the story (pages 9 to 13). */
export const BELLS_PRICE = 10;
export const PINEAPPLE_PRICE = 45;
export const PINEAPPLES = 2;
export const NOTE_GIVEN = 100;
export const PINEAPPLE_COST = PINEAPPLE_PRICE * PINEAPPLES;
export const RIGHT_CHANGE = NOTE_GIVEN - PINEAPPLE_COST;
/** The fruit seller gave two ten-rupee notes. */
export const CHANGE_GIVEN: readonly number[] = [10, 10];
export const CHANGE_GIVEN_TOTAL = CHANGE_GIVEN.reduce((a, b) => a + b, 0);
export const EXTRA = CHANGE_GIVEN_TOTAL - RIGHT_CHANGE;

/** Page 16: heights we draw for Chinna, Charu and Jasmine (only the order matters, as in the book). */
export const HEIGHTS: ReadonlyArray<readonly [name: string, look: PersonLook, h: number]> = [
  ['Chinna', 'boy', 82],
  ['Charu', 'girl', 96],
  ['Jasmine', 'girl', 112],
];

/** Page 17: the comparison blanks and their endings. */
export const COMPARE: ReadonlyArray<readonly [before: string, word: string, ending: 'er' | 'est', after: string]> = [
  ['I am', 'tall', 'er', 'than my brother.'],
  ['January is the', 'cold', 'est', 'month of the year.'],
  ['An ant is', 'small', 'er', 'than an elephant.'],
  ['My sister is', 'smart', 'er', 'than me.'],
  ['Jay was the', 'fast', 'est', 'person in the race.'],
];

/** Pages 17 and 18: a story word and its opposite. */
export const OPPOSITES: ReadonlyArray<readonly [string, string]> = [
  ['beautiful', 'ugly'],
  ['reward', 'punishment'],
  ['buy', 'sell'],
  ['whispered', 'shouted'],
];

const G = 200;
const CHINNA = (d: Draw, x: number, o: { pose?: Parameters<typeof front>[1]['pose']; at?: number; h?: number; y?: number } = {}) =>
  front(d, { at: [x, o.y ?? G], height: o.h ?? 88, look: 'boy', pose: o.pose ?? 'stand', start: o.at ?? 0 });
const AMMA = (d: Draw, x: number, o: { pose?: Parameters<typeof front>[1]['pose']; at?: number } = {}) =>
  front(d, { at: [x, G], height: 112, look: 'woman', pose: o.pose ?? 'stand', start: o.at ?? 0 });

/** A rupee note at `c` with its value written on it. */
function note(d: Draw, c: Pt, value: number, at: number, size = 24): void {
  pic(d, 'note', c, size, at);
  d.text([c[0] - size * 0.3, c[1] + 6], rs(value), { size: 14, at: at + 0.2 });
}

/** A seller standing behind a stall with fruit on it. */
function stall(d: Draw, x: number, fruit: string, n: number, at = 0): void {
  front(d, { at: [x, G], height: 105, look: 'adult', start: at });
  d.rect([x - 60, 150], [x + 60, G], { fill: 'tint', fillOpacity: 1, noStroke: true, at: at + 0.3, dur: 0.1 });
  d.rect([x - 60, 150], [x + 60, G], { stroke: 3, at: at + 0.35 });
  spread(n, 34, x).forEach((fx, i) => pic(d, fruit, [fx, 134], 15, at + 0.5 + i * 0.1));
}

// ---------------------------------------------------------------------------------------------------
// The story (pages 9 to 13), retold.

const chinna: Lesson = {
  id: 'c4-english-ch2-chinna-tara',
  section: 'story',
  title: bi('Chinna and Tara', 'चिन्ना और तारा'),
  steps: [
    step(
      'chinna',
      bi('Chinna is a boy from a village. He is in grade 4. He loves storybooks and new things.', 'चिन्ना एक गाँव का लड़का है। वह कक्षा 4 में पढ़ता है। उसे कहानी की किताबें और नई बातें पसंद हैं।'),
      d => {
        ground(d, G);
        thing(d, 'hut', { at: [250, G], size: 50 });
        CHINNA(d, 110, { pose: { ...frontPose('stand'), arms: [[30, 90], [30, 90]] } });
        thing(d, 'book', { at: [110, 142], size: 16, start: 0.6 });
        d.text([110, 224], 'Chinna', { size: 16, at: 0.8 });
      },
      ['village', 'book', 'read'],
    ),
    step(
      'tara',
      bi('Chinna has a pet kid named Tara. She is white and five months old. A kid is a baby goat.', 'चिन्ना की एक पालतू बकरी का बच्चा (kid) है, नाम तारा। वह सफ़ेद है और पाँच महीने की है। Kid यानी बकरी का बच्चा।'),
      d => {
        ground(d, G);
        CHINNA(d, 90, { pose: 'wave' });
        pic(d, 'goat', [210, 160], 40, 0.5);
        d.text([210, 224], 'Tara (a kid)', { size: 16, at: 0.9 });
        card(d, [210, 50], 'kid = baby goat', { size: 17, at: 1.2 });
      },
      ['goat', 'kid', 'baby'],
      q(bi('What is Tara?', 'तारा क्या है?'), [w('a baby goat'), w('a puppy'), w('a calf')], 0, bi('Tara is a kid. A kid is a baby goat.', 'तारा एक kid है, यानी बकरी का बच्चा।')),
    ),
  ],
};

const bellsShop: Lesson = {
  id: 'c4-english-ch2-bells',
  section: 'story',
  title: bi('The bells at Chacha’s shop', 'चाचा की दुकान पर घंटियाँ'),
  steps: [
    step(
      'shop',
      bi(`On the way home from school, Chinna sees shiny bells at Chacha’s shop. They cost ${rs(BELLS_PRICE)}.`, `स्कूल से लौटते हुए चिन्ना चाचा की दुकान पर चमकती घंटियाँ (bells) देखता है। दाम ${rs(BELLS_PRICE)} है।`),
      d => {
        ground(d, G);
        pic(d, 'shop', [220, 140], 60);
        CHINNA(d, 80, { at: 0.3 });
        pic(d, 'bells', [220, 112], 26, 0.8);
        card(d, [220, 40], rs(BELLS_PRICE), { size: 20, at: 1.2 });
      },
      ['shop', 'bell'],
    ),
    step(
      'missing',
      bi('He puts his hand in his pocket. The money from Dadaji is not there! It is missing.', 'वह जेब में हाथ डालता है। दादाजी के दिए पैसे वहाँ नहीं हैं! पैसे गुम (missing) हैं।'),
      d => {
        ground(d, G);
        CHINNA(d, 120, { pose: { ...frontPose('stand'), arms: [[20, 30], [20, 30]] } });
        d.rect([100, 150], [114, 166], { stroke: 2.5, at: 0.4 });
        cross(d, [200, 110], 0.8, 14);
        note(d, [250, 110], 10, 0.6, 22);
        say(d, [120, 50], 'Where is my money?', [124, 88], { at: 1.1 });
      },
      ['missing', 'sad'],
    ),
    step(
      'return',
      bi('Sad, Chinna gives the bells back to Chacha and walks home.', 'उदास होकर चिन्ना घंटियाँ चाचा को लौटा देता है और घर चल देता है।'),
      d => {
        ground(d, G);
        pic(d, 'shop', [240, 140], 55);
        person(d, { at: [110, G], pose: 'walk', height: 88, look: 'boy', facing: 'left', start: 0.3 });
        arrow(d, [80, 120], [36, 120], { at: 0.9 });
        card(d, [110, 40], 'sad', { size: 18, at: 1.2 });
      },
      ['sad', 'return'],
      q(bi('How much did the bells cost?', 'घंटियों का दाम कितना था?'), [rs(BELLS_PRICE), rs(PINEAPPLE_PRICE), rs(NOTE_GIVEN)].map(w), 0, bi(`Chacha said the bells cost ${rs(BELLS_PRICE)}.`, `चाचा ने दाम ${rs(BELLS_PRICE)} बताया।`)),
    ),
  ],
};

const home: Lesson = {
  id: 'c4-english-ch2-home',
  section: 'story',
  title: bi('Amma helps Chinna', 'अम्मा चिन्ना की मदद करती है'),
  steps: [
    step(
      'table',
      bi('At home, Chinna puts his shoes in a corner. He drops his bag and rests his head on the table.', 'घर पर चिन्ना जूते कोने में रखता है। वह बस्ता रखकर अपना सिर मेज़ पर टिका देता है।'),
      d => {
        ground(d, G);
        pic(d, 'shoes', [40, 190], 16);
        d.line([150, 140], [270, 140], { stroke: 3.5, at: 0.3 });
        d.line([160, 140], [160, G], { stroke: 3, at: 0.3 });
        d.line([260, 140], [260, G], { stroke: 3, at: 0.3 });
        thing(d, 'bag', { at: [240, 124], size: 16, start: 0.5 });
        pic(d, 'chair', [110, 160], 40, 0.6);
        person(d, { at: [120, G], pose: 'sit', height: 92, look: 'boy', start: 0.8 });
      },
      ['shoes', 'school bag', 'sad'],
    ),
    step(
      'hug',
      bi('His mother Kamala asks what happened. Chinna hugs her and cries. She wipes his tears.', 'माँ कमला पूछती है, क्या हुआ? चिन्ना उनसे लिपटकर रोता है। माँ उसके आँसू पोंछती है।'),
      d => {
        ground(d, G);
        AMMA(d, 150, { pose: { ...frontPose('stand'), arms: [[40, 60], [40, 60]] } });
        CHINNA(d, 176, { pose: { ...frontPose('stand'), arms: [[60, 70], [60, 70]] }, at: 0.3, h: 80 });
        say(d, [70, 60], 'What happened?', [128, 100], { at: 0.8 });
        heart(d, [260, 70], 1, 1.3);
      },
      ['mother', 'hug', 'what happened'],
    ),
    step(
      'careful',
      bi('Amma says she will give him money for the bells. But he must be careful with money.', 'अम्मा कहती है कि वह घंटियों के लिए पैसे देगी। पर उसे पैसों का ध्यान रखना होगा (careful)।'),
      d => {
        ground(d, G);
        AMMA(d, 100, { pose: { ...frontPose('stand'), arms: [[14, 4], [70, 10]] } });
        note(d, [160, 120], BELLS_PRICE, 0.5, 20);
        CHINNA(d, 220, { pose: { ...frontPose('stand'), arms: [[70, 10], [14, 4]] }, at: 0.3 });
        card(d, [160, 40], 'Be careful with money.', { size: 17, at: 1 });
      },
      ['careful', 'mother'],
      q(bi('What does Amma tell Chinna?', 'अम्मा चिन्ना से क्या कहती है?'), [w('Be careful with money.'), w('Never buy bells.'), w('Go to sleep.')], 0, bi('She gives him money and asks him to be careful.', 'वह पैसे देती है और ध्यान रखने को कहती है।')),
    ),
  ],
};

const market: Lesson = {
  id: 'c4-english-ch2-market',
  section: 'story',
  title: bi('At the market', 'बाज़ार में'),
  steps: [
    step(
      'buy',
      bi('They go to the market. They buy apples, mangoes, tomatoes and brinjals.', 'वे बाज़ार जाते हैं। वे apples, mangoes, tomatoes और brinjals (बैंगन) खरीदते हैं।'),
      d => {
        const words = ['apple', 'mango', 'tomato', 'brinjal'];
        const plural = ['apples', 'mangoes', 'tomatoes', 'brinjals'];
        spread(4, 72).forEach((x, i) => {
          pic(d, words[i] ?? 'apple', [x, 100], 26, i * 0.3);
          d.text([x, 160], plural[i] ?? '', { size: 16, at: i * 0.3 + 0.2 });
        });
      },
      ['market', 'apple', 'mango', 'tomato'],
    ),
    step(
      'pineapple',
      bi(`Chinna wants pineapples. One costs ${rs(PINEAPPLE_PRICE)}. Amma buys ${PINEAPPLES}: ${rs(PINEAPPLE_PRICE)} + ${rs(PINEAPPLE_PRICE)} = ${rs(PINEAPPLE_COST)}.`, `चिन्ना को अनानास (pineapple) चाहिए। एक का दाम ${rs(PINEAPPLE_PRICE)} है। अम्मा ${PINEAPPLES} लेती है: ${rs(PINEAPPLE_PRICE)} + ${rs(PINEAPPLE_PRICE)} = ${rs(PINEAPPLE_COST)}।`),
      d => {
        ground(d, G);
        stall(d, 110, 'pineapple', PINEAPPLES);
        d.text([230, 70], `${PINEAPPLES} × ${rs(PINEAPPLE_PRICE)}`, { size: 20, at: 1 });
        d.text([230, 110], `= ${rs(PINEAPPLE_COST)}`, { size: 22, role: 'accent', at: 1.4 });
      },
      ['pineapple'],
    ),
    step(
      'note',
      bi(`She pays with a ${rs(NOTE_GIVEN)} note. The change should be ${rs(NOTE_GIVEN)} − ${rs(PINEAPPLE_COST)} = ${rs(RIGHT_CHANGE)}.`, `वह ${rs(NOTE_GIVEN)} का नोट देती है। बाकी पैसे (change) होने चाहिए: ${rs(NOTE_GIVEN)} − ${rs(PINEAPPLE_COST)} = ${rs(RIGHT_CHANGE)}।`),
      d => {
        note(d, [80, 80], NOTE_GIVEN, 0, 34);
        d.text([160, 90], `− ${rs(PINEAPPLE_COST)}`, { size: 22, at: 0.6 });
        d.line([40, 130], [280, 130], { stroke: 2, at: 1 });
        d.text([160, 170], `change = ${rs(RIGHT_CHANGE)}`, { size: 24, role: 'accent', at: 1.3 });
      },
      ['change'],
      q(bi(`Two pineapples cost ${rs(PINEAPPLE_COST)}. Amma gives ${rs(NOTE_GIVEN)}. What is the right change?`, `दो अनानास ${rs(PINEAPPLE_COST)} के। अम्मा ${rs(NOTE_GIVEN)} देती है। सही change कितना?`), [RIGHT_CHANGE, CHANGE_GIVEN_TOTAL, PINEAPPLE_PRICE].map(n => w(rs(n))), 0, bi(`${NOTE_GIVEN} − ${PINEAPPLE_COST} = ${RIGHT_CHANGE}.`, `${NOTE_GIVEN} − ${PINEAPPLE_COST} = ${RIGHT_CHANGE}।`)),
    ),
  ],
};

const extra: Lesson = {
  id: 'c4-english-ch2-extra',
  section: 'story',
  title: bi('Ten rupees extra', 'दस रुपये ज़्यादा'),
  steps: [
    step(
      'mistake',
      bi(`The seller gives Chinna two ${rs(10)} notes: ${rs(CHANGE_GIVEN_TOTAL)}. That is ${rs(EXTRA)} too much. It is a mistake.`, `फल वाला चिन्ना को ${rs(10)} के दो नोट देता है: ${rs(CHANGE_GIVEN_TOTAL)}। यह ${rs(EXTRA)} ज़्यादा है। यह गलती (mistake) है।`),
      d => {
        CHANGE_GIVEN.forEach((v, i) => note(d, [90 + i * 100, 80], v, i * 0.4, 30));
        d.text([160, 150], `${rs(CHANGE_GIVEN_TOTAL)} − ${rs(RIGHT_CHANGE)} = ${rs(EXTRA)} extra`, { size: 22, role: 'accent', at: 1.2 });
      },
      ['extra', 'change'],
    ),
    step(
      'whisper',
      bi('Chinna hides a smile and whispers to Amma: can I buy the bells and chocolates with it?', 'चिन्ना मुस्कान छिपाकर अम्मा से धीरे से (whisper) पूछता है: क्या मैं इससे घंटियाँ और चॉकलेट ले लूँ?'),
      d => {
        ground(d, G);
        AMMA(d, 210, { pose: { ...frontPose('stand'), arms: [[14, 4], [14, 4]], tilt: -8 } });
        CHINNA(d, 150, { pose: { ...frontPose('stand'), arms: [[14, 4], [150, 40]] }, at: 0.3, h: 82 });
        pic(d, 'bells', [60, 70], 22, 0.8);
        pic(d, 'chocolate', [60, 130], 20, 1);
        d.text([110, 102], '?', { size: 30, role: 'accent', at: 1.2 });
      },
      ['chocolate', 'bell'],
      q(bi('How much extra money did the seller give?', 'फल वाले ने कितने पैसे ज़्यादा दिए?'), [EXTRA, CHANGE_GIVEN_TOTAL, NOTE_GIVEN].map(n => w(rs(n))), 0, bi(`He gave ${rs(CHANGE_GIVEN_TOTAL)} but owed ${rs(RIGHT_CHANGE)}: ${rs(EXTRA)} extra.`, `उसने ${rs(CHANGE_GIVEN_TOTAL)} दिए, देने थे ${rs(RIGHT_CHANGE)}: ${rs(EXTRA)} ज़्यादा।`)),
    ),
  ],
};

const honest: Lesson = {
  id: 'c4-english-ch2-honest',
  section: 'story',
  title: bi('An honest boy', 'एक ईमानदार लड़का'),
  steps: [
    step(
      'stealing',
      bi('Amma says: keeping it is stealing. Remember how sad you felt when your money was lost?', 'अम्मा कहती है: इसे रख लेना चोरी (stealing) है। याद है, पैसे खोने पर तुम्हें कैसा बुरा लगा था?'),
      d => {
        ground(d, G);
        AMMA(d, 90, { pose: { ...frontPose('stand'), arms: [[14, 4], [60, 30]] } });
        CHINNA(d, 220, { at: 0.3 });
        say(d, [190, 50], ['Keeping it', 'is stealing.'], [112, 96], { at: 0.8 });
      },
      ['steal', 'mother'],
    ),
    step(
      'feel',
      bi('Chinna felt sad and angry then. The seller will feel the same when he finds out.', 'तब चिन्ना उदास और गुस्सा हुआ था। फल वाले को भी गलती पता चलने पर ऐसा ही लगेगा।'),
      d => {
        ground(d, G);
        CHINNA(d, 90);
        card(d, [90, 40], 'sad, angry', { size: 17, at: 0.5 });
        arrow(d, [140, 120], [180, 120], { at: 0.9 });
        front(d, { at: [230, G], height: 105, look: 'adult', start: 1 });
        d.text([230, 222], 'seller', { size: 15, at: 1.1 });
        card(d, [230, 40], 'sad too', { size: 17, at: 1.3 });
      },
      ['sad'],
    ),
    step(
      'give-back',
      bi(`Chinna runs back and returns the ${rs(EXTRA)}. The happy seller says: You are an honest boy.`, `चिन्ना दौड़कर ${rs(EXTRA)} लौटा देता है। खुश होकर फल वाला कहता है: You are an honest boy.`),
      d => {
        ground(d, G);
        stall(d, 220, 'pineapple', 3);
        CHINNA(d, 90, { pose: { ...frontPose('stand'), arms: [[14, 4], [80, 0]] }, at: 0.6 });
        note(d, [140, 128], EXTRA, 1, 18);
        say(d, [200, 40], 'You are an honest boy!', [222, 84], { at: 1.4 });
      },
      ['honest', 'return', 'praise'],
      q(bi('Why does the seller call Chinna honest?', 'फल वाला चिन्ना को ईमानदार क्यों कहता है?'), [w('He gave back the extra money.'), w('He bought pineapples.'), w('He ran fast.')], 0, bi('Chinna returned money that was not his.', 'चिन्ना ने वह पैसा लौटाया जो उसका नहीं था।')),
    ),
  ],
};

const taraBells: Lesson = {
  id: 'c4-english-ch2-tara-bells',
  section: 'story',
  title: bi('Bells for Tara', 'तारा के लिए घंटियाँ'),
  steps: [
    step(
      'wait',
      bi(`Amma is proud of him. They hurry to Chacha’s shop. It is about to close. Chinna pays ${rs(BELLS_PRICE)} for the bells.`, `अम्मा को उस पर गर्व है। वे चाचा की दुकान जाते हैं, जो बंद होने वाली है। चिन्ना ${rs(BELLS_PRICE)} देकर घंटियाँ लेता है।`),
      d => {
        ground(d, G);
        pic(d, 'shop', [230, 140], 60);
        CHINNA(d, 90, { pose: 'wave', at: 0.3 });
        say(d, [100, 50], 'Wait!', [96, 92], { at: 0.8 });
        note(d, [140, 160], BELLS_PRICE, 1.1, 16);
      },
      ['shop', 'bell'],
    ),
    step(
      'tie',
      bi('At home, Tara sees Chinna and runs to him. He ties the bells around her neck.', 'घर पर तारा चिन्ना को देखकर दौड़ी आती है। वह घंटियाँ उसके गले में बाँध देता है।'),
      d => {
        ground(d, G);
        CHINNA(d, 110, { pose: { ...frontPose('stand'), arms: [[14, 4], [60, 40]] } });
        pic(d, 'goat', [200, 160], 40, 0.4, { facing: 'left' });
        pic(d, 'bells', [178, 150], 10, 1);
        [[165, 140], [190, 138]].forEach(([x, y], i) => d.path([[x ?? 0, y ?? 0], [(x ?? 0) - 4, (y ?? 0) - 8]], { role: 'accent', stroke: 2, at: 1.3 + i * 0.1 }));
        heart(d, [160, 60], 1, 1.5);
      },
      ['tie', 'neck', 'goat'],
      q(bi('Where does Chinna tie the bells?', 'चिन्ना घंटियाँ कहाँ बाँधता है?'), [w('around Tara’s neck'), w('on his bicycle'), w('on the door')], 0, bi('The bells were for his pet kid Tara.', 'घंटियाँ उसकी पालतू तारा के लिए थीं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn (pages 15 to 18).

const values: Lesson = {
  id: 'c4-english-ch2-values',
  section: 'learn',
  title: bi('Words for good values', 'अच्छे गुणों के शब्द'),
  steps: [
    step(
      'honest',
      bi('honest: you tell the truth and do not keep what is not yours. Chinna is honest.', 'honest: सच बोलना, और जो तुम्हारा नहीं उसे न रखना। चिन्ना honest है।'),
      d => {
        card(d, [160, 40], 'honest', { size: 22 });
        note(d, [110, 120], 10, 0.4, 30);
        arrow(d, [160, 120], [210, 120], { at: 0.8 });
        front(d, { at: [250, 200], height: 100, look: 'adult', start: 1 });
      },
      ['honest', 'truth'],
    ),
    step(
      'kind',
      bi('kind: you help and share. fair: everyone gets the same share.', 'kind: मदद करना और बाँटना। fair: सबको बराबर हिस्सा मिलना।'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], height: 90, look: 'girl', pose: { ...frontPose('stand'), arms: [[14, 4], [60, 20]] } });
        front(d, { at: [230, G], height: 90, look: 'boy', pose: { ...frontPose('stand'), arms: [[60, 20], [14, 4]] }, start: 0.3 });
        pic(d, 'lunchBox', [160, 140], 22, 0.6);
        card(d, [90, 40], 'kind', { size: 18, at: 1 });
        card(d, [230, 40], 'fair', { size: 18, at: 1.2 });
      },
      ['fair', 'share'],
    ),
    step(
      'calm',
      bi('calm: quiet, not upset. courage: you do the right thing even when it is hard.', 'calm: शांत, घबराया नहीं। courage: मुश्किल होने पर भी सही काम करना।'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], height: 90, look: 'girl', pose: 'sitCrossed' });
        card(d, [90, 50], 'calm', { size: 18, at: 0.5 });
        CHINNA(d, 230, { at: 0.3 });
        card(d, [230, 50], 'courage', { size: 18, at: 0.9 });
      },
      ['calm'],
    ),
    step(
      'more',
      bi('More value words: love, respect, loyal, truth, peace.', 'और गुण-शब्द: love (प्यार), respect (आदर), loyal (वफ़ादार), truth (सच), peace (शांति)।'),
      d => {
        ['love', 'respect', 'loyal', 'truth', 'peace'].forEach((v, i) => card(d, [i % 2 ? 220 : 100, 40 + i * 38], v, { size: 18, at: i * 0.3 }));
        heart(d, [160, 120], 1, 1.6);
      },
      ['love', 'respect', 'loyal', 'truth'],
      q(bi('Chinna gave back the extra money. Which word fits him?', 'चिन्ना ने ज़्यादा पैसे लौटाए। कौन-सा शब्द उस पर ठीक बैठता है?'), [w('honest'), w('lazy'), w('angry')], 0, bi('Giving back what is not yours is honest.', 'जो तुम्हारा नहीं, उसे लौटाना ईमानदारी है।')),
    ),
  ],
};

const compare: Lesson = {
  id: 'c4-english-ch2-compare',
  section: 'learn',
  title: bi('Tall, taller, tallest', 'तुलना: tall, taller, tallest'),
  steps: [
    step(
      'three',
      bi('Look: Chinna is tall. Charu is taller. Of all three, Jasmine is the tallest.', 'देखो: Chinna is tall. Charu is taller. Of all three, Jasmine is the tallest. जैस्मिन सबसे लंबी है।'),
      d => {
        ground(d, G);
        const words = ['tall', 'taller', 'tallest'];
        HEIGHTS.forEach(([name, look, h], i) => {
          const x = 70 + i * 90;
          front(d, { at: [x, G], height: h, look, start: i * 0.5 });
          d.text([x, 222], name, { size: 15, at: i * 0.5 + 0.2 });
          d.text([x, G - h - 22], words[i] ?? '', { size: 17, role: i === 2 ? 'accent' : 'ink', at: i * 0.5 + 0.3 });
        });
      },
      ['tall'],
    ),
    step(
      'rule',
      bi('Two people: add -er, then write than. A whole group: add -est, with the before it.', 'दो की तुलना: -er लगाओ और than लिखो। पूरे समूह में: -est लगाओ और the लिखो।'),
      d => {
        card(d, [160, 50], 'short → shorter → shortest', { size: 18 });
        d.text([160, 110], 'Aman is shorter than Jiya.', { size: 18, at: 0.6 });
        d.text([160, 160], 'February is the shortest month.', { size: 18, at: 1.2 });
      },
      ['short', 'adjective'],
    ),
    step(
      'examples',
      bi('An ant is smaller than an elephant. Jay was the fastest in the race.', 'An ant is smaller than an elephant. Jay was the fastest in the race. चींटी हाथी से छोटी है; जय सबसे तेज़ था।'),
      d => {
        ground(d, 120);
        pic(d, 'ant', [60, 104], 12);
        pic(d, 'elephant', [180, 72], 46, 0.3);
        d.text([120, 145], 'smaller than', { size: 16, at: 0.6 });
        ground(d, 215);
        [50, 110, 220].forEach((x, i) => person(d, { at: [x, 215], pose: 'run', height: 54, look: i === 2 ? 'boy' : 'girl', start: 0.8 + i * 0.1 }));
        d.text([272, 180], 'fastest', { size: 16, role: 'accent', at: 1.2 });
      },
      ['small', 'fast', 'elephant'],
      q(bi('Jasmine is the ___ in the group.', 'खाली जगह भरो: Jasmine is the ___ in the group.'), [w('tallest'), w('taller'), w('tall')], 0, bi('In a whole group we use -est: tallest.', 'पूरे समूह में -est लगता है: tallest।')),
    ),
  ],
};

const opposites: Lesson = {
  id: 'c4-english-ch2-opposites',
  section: 'learn',
  title: bi('Opposites from the story', 'कहानी के उल्टे शब्द'),
  steps: [
    step(
      'beautiful',
      bi('beautiful ↔ ugly. buy ↔ sell: Amma buys fruit; the seller sells it.', 'beautiful ↔ ugly. buy (खरीदना) ↔ sell (बेचना): अम्मा फल खरीदती है, फल वाला बेचता है।'),
      d => {
        pic(d, 'bells', [80, 60], 30);
        d.text([80, 120], 'beautiful', { size: 17, at: 0.3 });
        d.text([160, 70], '↔', { size: 24, at: 0.5 });
        d.text([240, 70], 'ugly', { size: 17, at: 0.6 });
        card(d, [90, 180], 'buy', { size: 20, at: 1 });
        d.text([160, 188], '↔', { size: 24, at: 1.2 });
        card(d, [230, 180], 'sell', { size: 20, at: 1.4 });
      },
      ['beautiful', 'ugly', 'sell'],
    ),
    step(
      'reward',
      bi('reward ↔ punishment. A reward is a prize for doing good.', 'reward (इनाम) ↔ punishment (सज़ा)। अच्छा काम करने पर reward मिलता है।'),
      d => {
        card(d, [90, 80], 'reward', { size: 20 });
        tick(d, [90, 130], 0.4, 14);
        card(d, [230, 80], 'punishment', { size: 20, at: 0.6 });
        cross(d, [230, 130], 0.9, 12);
      },
      ['reward', 'punishment'],
    ),
    step(
      'whisper',
      bi('whispered ↔ shouted. To whisper is to speak very softly, close to someone’s ear.', 'whispered ↔ shouted। Whisper यानी कान के पास बहुत धीरे बोलना। Shout यानी ज़ोर से चिल्लाना।'),
      d => {
        ground(d, G);
        front(d, { at: [60, G], height: 90, look: 'boy', pose: { ...frontPose('stand'), arms: [[14, 4], [150, 40]] } });
        front(d, { at: [96, G], height: 96, look: 'girl', start: 0.2 });
        d.text([78, 224], 'whisper', { size: 15, at: 0.5 });
        front(d, { at: [240, G], height: 96, look: 'boy', pose: 'armsUp', start: 0.7 });
        d.circle([240, 112], 5, { stroke: 2.5, at: 1 });
        d.text([240, 224], 'shout', { size: 15, at: 1.1 });
      },
      [],
      q(bi('What is the opposite of buy?', 'buy का उल्टा क्या है?'), [w('sell'), w('purchase'), w('order')], 0, bi('Buy means pay to get. Sell means give for money.', 'Buy = पैसे देकर लेना। Sell = पैसे लेकर देना।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Speak and Let us Write (pages 18 to 20).

const whatWouldYouDo: Lesson = {
  id: 'c4-english-ch2-what-would-you-do',
  section: 'write',
  title: bi('What would you do?', 'तुम क्या करोगे?'),
  steps: [
    step(
      'pen',
      bi('You break a friend’s pen by mistake. Tell the truth and say sorry.', 'गलती से दोस्त का पेन टूट गया। सच बताओ और sorry कहो।'),
      d => {
        ground(d, G);
        pic(d, 'brokenPen', [160, 90], 26);
        front(d, { at: [80, G], height: 90, look: 'girl', start: 0.3 });
        front(d, { at: [240, G], height: 90, look: 'boy', start: 0.4 });
        say(d, [130, 40], 'Sorry!', [92, 98], { at: 0.9 });
      },
      ['pen', 'sorry', 'truth'],
    ),
    step(
      'quiz',
      bi('In a test, friends ask to copy your answers. Say no kindly. Help them study later.', 'टेस्ट में दोस्त तुम्हारे उत्तर देखना चाहते हैं। प्यार से मना करो। बाद में पढ़ने में मदद करो।'),
      d => {
        pic(d, 'notebook', [160, 100], 40);
        cross(d, [240, 60], 0.5, 14);
        d.text([160, 190], 'Say no. Help later.', { size: 18, at: 0.9 });
      },
      ['notebook', 'help'],
    ),
    step(
      'snack',
      bi('A classmate has no lunch. You can share your snack.', 'एक साथी के पास खाना नहीं है। तुम अपना नाश्ता बाँट सकते हो।'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], height: 90, look: 'boy', pose: { ...frontPose('stand'), arms: [[14, 4], [60, 20]] } });
        front(d, { at: [230, G], height: 90, look: 'girl', start: 0.3 });
        pic(d, 'lunchBox', [160, 140], 22, 0.6);
        card(d, [160, 40], 'share', { size: 18, at: 1 });
      },
      ['share', 'food'],
      q(bi('A boy picks up the teacher’s notebook without asking and keeps it. What should you do?', 'एक लड़का बिना पूछे शिक्षक की कॉपी उठाकर रख लेता है। तुम्हें क्या करना चाहिए?'), [w('Tell the teacher.'), w('Take one too.'), w('Hide it.')], 0, bi('Taking without asking is wrong, so tell the teacher.', 'बिना पूछे लेना गलत है, इसलिए शिक्षक को बताओ।')),
    ),
  ],
};

const sentences: Lesson = {
  id: 'c4-english-ch2-sentences',
  section: 'write',
  title: bi('Sentences with story words', 'कहानी के शब्दों से वाक्य'),
  steps: [
    step(
      'words',
      bi('Read: Chinna was smiling. The seller made a mistake. Chinna is honest.', 'पढ़ो: Chinna was smiling. The seller made a mistake. Chinna is honest.'),
      d => {
        ['Chinna was smiling.', 'The seller made a mistake.', 'Chinna is honest.'].forEach((s, i) => d.text([160, 60 + i * 50], s, { size: 19, at: i * 0.6 }));
      },
      ['smile', 'honest'],
    ),
    step(
      'more',
      bi('Read: The seller praised Chinna. Be careful with money.', 'पढ़ो: The seller praised Chinna. Be careful with money.'),
      d => {
        d.text([160, 80], 'The seller praised Chinna.', { size: 19 });
        d.text([160, 140], 'Be careful with money.', { size: 19, at: 0.6 });
      },
      ['praise', 'careful'],
      q(bi('Which word fits? "The seller ___ Chinna for his honesty."', 'कौन-सा शब्द ठीक है? "The seller ___ Chinna for his honesty."'), [w('praised'), w('punished'), w('sold')], 0, bi('To praise is to say good things about someone.', 'Praise यानी किसी की तारीफ़ करना।')),
    ),
  ],
};

export const CHAPTER_2: Chapter = {
  klass: 4,
  subject: 'english',
  number: 2,
  topicId: 'class4.english.2',
  title: chapterTitle(4, 'english', 2),
  sections: [
    { id: 'story', title: bi('The story', 'कहानी'), ref: '2' },
    { id: 'learn', title: bi('Let us learn', 'आओ सीखें'), ref: '2' },
    { id: 'write', title: bi('Let us speak and write', 'आओ बोलें और लिखें'), ref: '2' },
  ],
  lessons: [chinna, bellsShop, home, market, extra, honest, taraBells, values, compare, opposites, whatWouldYouDo, sentences],
};
