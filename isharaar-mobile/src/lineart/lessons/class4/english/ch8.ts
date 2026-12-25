/**
 * Class 4 English (Santoor), chapter 8: The Lagori Champions (लगोरी चैंपियन). Book: desa108 (pages 73 to 88).
 * Picture lessons: the play retold in our own sentences (Ravi's cousin Prakash learns Lagori, which he knows
 * as Satoliya; the Sundarpur Tigers play the Green Warriors and rebuild the stack of seven stones), new words,
 * odd-one-out meanings, unscrambled words, the odd sport out (a reading task), sentences and questions,
 * and a team badge.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, pic, spread, textWidth, tick, w } from '@/lineart/gen/class4/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Lagori uses seven flat stones. */
export const STONES = 7;

/** Who rebuilt the stack, in order, and how many stones each placed. */
export const STACKERS: ReadonlyArray<readonly [name: string, stones: number]> = [
  ['Ravi', 2],
  ['Deepa', 1],
  ['Nidhi', 2],
  ['Ravi', 1],
  ['Prakash', 1],
];

/** The two teams, and the other name for the game. */
export const TEAMS = { home: 'Sundarpur Tigers', captain: 'Deepa', away: 'Green Warriors', otherName: 'Satoliya', state: 'Rajasthan' } as const;

/** Page 83, B: scrambled letters and the word. */
export const UNSCRAMBLE = [
  ['DEOTIUS', 'outside'],
  ['VEAW', 'wave'],
  ['HMTAC', 'match'],
  ['IOUNSC', 'cousin'],
] as const;

/** Page 84: lists with one word that does not fit, and that word. */
export const ODD_ONE = [
  [['football', 'basketball', 'reading', 'running', 'swimming'], 'reading'],
  [['kabaddi', 'badminton', 'kho-kho', 'knitting', 'Lagori'], 'knitting'],
  [['climbing', 'sprinting', 'jumping', 'writing'], 'writing'],
  [['cricket', 'hockey', 'skipping', 'tennis', 'volleyball'], 'skipping'],
] as const;

/** Page 86, B: the words to put in order, and the sentence. */
export const REARRANGE = [
  ['boundary / field / is / the / marked / a / with', 'The field is marked with a boundary.'],
  ['stones / Deepa / the / at / threw / ball / the', 'Deepa threw the ball at the stones.'],
  ['fresh / need / every day / water / plants', 'Plants need fresh water every day.'],
] as const;

const G = 204;

/** A stack of flat stones (ellipses) at x, `n` of them in place, from the ground up. */
export function stoneStack(d: Draw, x: number, n: number, at = 0, base = G): void {
  for (let i = 0; i < n; i++) {
    const w0 = 22 - i * 2;
    d.path(
      [
        [x - w0, base - 6 - i * 10],
        [x - w0 + 4, base - 11 - i * 10],
        [x + w0 - 4, base - 11 - i * 10],
        [x + w0, base - 6 - i * 10],
        [x + w0 - 4, base - 1 - i * 10],
        [x - w0 + 4, base - 1 - i * 10],
        [x - w0, base - 6 - i * 10],
      ],
      { stroke: 2.5, fill: i === n - 1 && n === STONES ? 'accent' : 'tint', fillOpacity: 1, at: at + i * 0.12 },
    );
  }
}

/** Seven stones lying scattered on the ground. */
function scattered(d: Draw, at = 0): void {
  [
    [80, 200],
    [120, 196],
    [150, 202],
    [190, 198],
    [220, 201],
    [250, 196],
    [280, 200],
  ].forEach(([x, y], i) => d.path([[(x ?? 0) - 10, y ?? 0], [(x ?? 0) - 6, (y ?? 0) - 5], [(x ?? 0) + 6, (y ?? 0) - 5], [(x ?? 0) + 10, y ?? 0], [(x ?? 0) - 10, y ?? 0]], { stroke: 2.5, fill: 'tint', fillOpacity: 1, at: at + i * 0.05 }));
}

// ---------------------------------------------------------------------------------------------------
// Part I (pages 73 to 76), retold.

const park: Lesson = {
  id: 'c4-english-ch8-park',
  section: 'part1',
  title: bi('Ravi’s cousin Prakash', 'रवि का कज़िन प्रकाश'),
  steps: [
    step(
      'meet',
      bi('On a sunny day, Ravi and his cousin Prakash go to the park near their house.', 'धूप वाले दिन रवि और उसका कज़िन (cousin) प्रकाश घर के पास के पार्क जाते हैं।'),
      d => {
        ground(d, G);
        pic(d, 'sun', [280, 40], 18);
        pic(d, 'tree', [50, G - 50], 50, 0.2);
        person(d, { at: [140, G], pose: 'walk', height: 90, look: 'boy', start: 0.4 });
        person(d, { at: [200, G], pose: 'walk', height: 94, look: 'boy', start: 0.5 });
        d.text([140, 226], 'Ravi', { size: 15, at: 0.8 });
        d.text([200, 226], 'Prakash', { size: 15, at: 0.9 });
      },
      ['cousins', 'park'],
    ),
    step(
      'wave',
      bi('Their friends wave. Ravi introduces Prakash as his cousin: a child of his aunt or uncle.', 'दोस्त हाथ हिलाते हैं। रवि प्रकाश को अपना कज़िन बताता है: चाचा, मामा, बुआ या मौसी का बच्चा।'),
      d => {
        ground(d, G);
        spread(3, 50, 90).forEach((x, i) => front(d, { at: [x, G], height: 80, look: i === 1 ? 'boy' : 'girl', pose: 'wave', start: i * 0.2 }));
        front(d, { at: [220, G], height: 86, look: 'boy', start: 0.6 });
        front(d, { at: [270, G], height: 90, look: 'boy', pose: 'wave', start: 0.7 });
        card(d, [160, 40], 'cousin', { size: 20, at: 1 });
      },
      ['cousins', 'wave', 'friend'],
      q(bi('Who is Prakash?', 'प्रकाश कौन है?'), [w('Ravi’s cousin'), w('Ravi’s teacher'), w('the referee')], 0, bi('Ravi introduces him as his cousin.', 'रवि उसे अपना कज़िन बताता है।')),
    ),
  ],
};

const lagori: Lesson = {
  id: 'c4-english-ch8-lagori',
  section: 'part1',
  title: bi('What is Lagori?', 'लगोरी क्या है?'),
  steps: [
    step(
      'stones',
      bi('Lagori is a game of seven flat stones. The stones are stacked one on top of another.', 'लगोरी सात चपटे पत्थरों का खेल है। पत्थर एक के ऊपर एक रखे जाते हैं।'),
      d => {
        ground(d, G);
        stoneStack(d, 160, STONES);
        d.text([200, G - 2], '1', { size: 13, role: 'accent', anchor: 'start', at: 0.3 });
        d.text([196, G - 64], String(STONES), { size: 13, role: 'accent', anchor: 'start', at: 1 });
        card(d, [160, 50], '7 flat stones', { size: 18, at: 1.2 });
      },
      ['stone', 'game'],
    ),
    step(
      'play',
      bi('One team knocks the stack down with a ball. The other team rebuilds it while dodging the ball.', 'एक टीम गेंद से ढेर गिराती है। दूसरी टीम गेंद से बचते हुए उसे फिर से बनाती है।'),
      d => {
        ground(d, G);
        person(d, { at: [60, G], pose: 'throw', height: 90, look: 'girl' });
        thing(d, 'ball', { at: [100, 140], size: 8, start: 0.3, move: { at: 0.4, dur: 0.6, translate: [100, 50] } });
        scattered(d, 1);
        person(d, { at: [260, G], pose: 'squat', height: 80, look: 'boy', facing: 'left', start: 1.2 });
      },
      ['ball', 'team', 'shot'],
    ),
    step(
      'satoliya',
      bi('Prakash knows the game too. In Rajasthan it is called Satoliya. In Sundarpur it is Lagori.', 'प्रकाश को भी यह खेल आता है। राजस्थान में इसे सतोलिया कहते हैं, सुंदरपुर में लगोरी।'),
      d => {
        card(d, [90, 80], 'Lagori', { size: 20 });
        d.text([90, 120], 'Sundarpur', { size: 14, at: 0.2 });
        d.text([160, 86], '=', { size: 28, at: 0.5 });
        card(d, [230, 80], 'Satoliya', { size: 20, at: 0.7 });
        d.text([230, 120], 'Rajasthan', { size: 14, at: 0.9 });
        stoneStack(d, 160, STONES, 1.1, 214);
      },
      ['rajasthan', 'stone'],
      q(bi('How many stones are used in Lagori?', 'लगोरी में कितने पत्थर होते हैं?'), [w(String(STONES)), w('5'), w('10')], 0, bi('It is a game of seven flat stones.', 'यह सात चपटे पत्थरों का खेल है।')),
    ),
  ],
};

const teams: Lesson = {
  id: 'c4-english-ch8-teams',
  section: 'part1',
  title: bi('The teams and the rules', 'टीमें और नियम'),
  steps: [
    step(
      'teams',
      bi('Their team is the Sundarpur Tigers. Deepa is the captain. The opponent is the Green Warriors.', 'उनकी टीम सुंदरपुर टाइगर्स है। दीपा कप्तान है। सामने की टीम (opponent) ग्रीन वॉरियर्स है।'),
      d => {
        card(d, [90, 50], 'Sundarpur Tigers', { size: 14 });
        card(d, [240, 50], 'Green Warriors', { size: 14, at: 0.4, role: 'primary' });
        front(d, { at: [90, 200], height: 100, look: 'girl', pose: 'handsOnHips', start: 0.6 });
        d.text([90, 222], 'Deepa: captain', { size: 14, at: 0.8 });
        spread(2, 40, 240).forEach((x, i) => front(d, { at: [x, 200], height: 90, look: i ? 'girl' : 'boy', start: 1 + i * 0.1 }));
        d.text([160, 140], 'vs', { size: 20, role: 'accent', at: 1.2 });
      },
      ['warrior', 'team'],
    ),
    step(
      'rules',
      bi('Rules: the field has a boundary. Players must stay inside it. The stones stand in the centre.', 'नियम: मैदान की सीमा (boundary) होती है। खिलाड़ी उसके अंदर रहें। पत्थर बीच में रखे जाते हैं।'),
      d => {
        d.rect([30, 40], [290, 210], { role: 'accent', stroke: 3, dash: true });
        stoneStack(d, 160, STONES, 0.4, 140);
        d.text([160, 30], 'boundary', { size: 15, role: 'accent', at: 0.2 });
        cross(d, [305, 120], 1, 8);
      },
      ['rule'],
      q(bi('Which team did the Tigers play against?', 'टाइगर्स किस टीम के ख़िलाफ़ खेले?'), [w(TEAMS.away), w(TEAMS.home), w('Sky Runners')], 0, bi('The Sundarpur Tigers play the Green Warriors.', 'सुंदरपुर टाइगर्स ग्रीन वॉरियर्स से खेलते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Part II (pages 76 to 79), retold.

const match: Lesson = {
  id: 'c4-english-ch8-match',
  section: 'part2',
  title: bi('The match', 'मैच'),
  steps: [
    step(
      'start',
      bi('Next day the referee blows the whistle and raises a hand. Deepa takes the first shot and the stones scatter.', 'अगले दिन रेफ़री सीटी बजाकर हाथ उठाता है। दीपा पहला निशाना लगाती है और पत्थर बिखर जाते हैं।'),
      d => {
        ground(d, G);
        front(d, { at: [50, G], height: 100, look: 'adult', pose: 'wave' });
        pic(d, 'whistle', [70, 90], 8, 0.2);
        person(d, { at: [110, G], pose: 'throw', height: 86, look: 'girl', start: 0.5 });
        scattered(d, 1);
        d.text([110, 226], 'Deepa', { size: 14, at: 0.7 });
      },
      ['whistle', 'shot', 'next day'],
    ),
    step(
      'rebuild',
      bi('The Tigers rebuild the stack. The Warriors throw the ball at them. Ravi places two stones and ducks.', 'टाइगर्स ढेर फिर बनाते हैं। वॉरियर्स उन पर गेंद फेंकते हैं। रवि दो पत्थर रखकर झुक जाता है।'),
      d => {
        ground(d, G);
        stoneStack(d, 120, 2);
        person(d, { at: [170, G], pose: 'squat', height: 80, look: 'boy', facing: 'left', start: 0.3 });
        thing(d, 'ball', { at: [300, 120], size: 8, start: 0.6, move: { at: 0.7, dur: 0.8, translate: [-140, -10] } });
        person(d, { at: [290, G], pose: 'throw', height: 86, look: 'boy', facing: 'left', start: 0.5 });
        d.text([170, 226], 'Ravi', { size: 14, at: 0.6 });
      },
      ['stone', 'ball'],
    ),
    step(
      'dodge',
      bi('Imran warns Deepa: "Watch out!" She dodges the ball and adds a stone. Nidhi adds the fourth and fifth.', 'इमरान दीपा को सावधान करता है: "बचो!" वह गेंद से बचकर एक पत्थर रखती है। निधि चौथा और पाँचवाँ रखती है।'),
      d => {
        ground(d, G);
        stoneStack(d, 150, 5);
        person(d, { at: [90, G], pose: 'run', height: 84, look: 'girl', start: 0.3 });
        person(d, { at: [220, G], pose: 'run', height: 84, look: 'girl', facing: 'left', start: 0.6 });
        d.text([90, 226], 'Deepa', { size: 14, at: 0.5 });
        d.text([220, 226], 'Nidhi', { size: 14, at: 0.8 });
      },
      ['stone'],
    ),
    step(
      'seventh',
      bi('Ravi places the sixth stone. Just in time, Prakash sets the seventh stone on top. The Tigers win!', 'रवि छठा पत्थर रखता है। ठीक समय पर प्रकाश सातवाँ पत्थर सबसे ऊपर रखता है। टाइगर्स जीत जाते हैं!'),
      d => {
        ground(d, G);
        stoneStack(d, 160, STONES);
        person(d, { at: [220, G], pose: 'armsUp', height: 90, look: 'boy', facing: 'left', start: 0.9 });
        d.text([220, 226], 'Prakash', { size: 14, at: 1 });
        card(d, [160, 40], 'The Tigers win!', { size: 18, at: 1.3 });
      },
      ['seventh', 'stone'],
      q(bi('Who set the seventh stone on top?', 'सातवाँ पत्थर सबसे ऊपर किसने रखा?'), [w('Prakash'), w('Ravi'), w('Imran')], 0, bi('Prakash came just in time and set it.', 'प्रकाश ठीक समय पर आया और रखा।')),
    ),
  ],
};

const teamwork: Lesson = {
  id: 'c4-english-ch8-teamwork',
  section: 'part2',
  title: bi('Good players, good friends', 'अच्छे खिलाड़ी, अच्छे दोस्त'),
  steps: [
    step(
      'shake',
      bi('Both teams shake hands and praise each other. The villagers clap for both teams.', 'दोनों टीमें हाथ मिलाती हैं और एक-दूसरे की तारीफ़ करती हैं। गाँव वाले दोनों टीमों के लिए ताली बजाते हैं।'),
      d => {
        ground(d, G);
        person(d, { at: [130, G], pose: 'point', height: 96, look: 'girl' });
        person(d, { at: [190, G], pose: 'point', height: 96, look: 'boy', facing: 'left', start: 0.2 });
        [40, 280].forEach((x, i) => front(d, { at: [x, G], height: 80, look: 'adult', pose: 'clap', start: 0.6 + i * 0.1 }));
      },
      ['team'],
    ),
    step(
      'captains',
      bi('The referee lifts the hands of both captains. The match brings the village together.', 'रेफ़री दोनों कप्तानों के हाथ उठाता है। मैच पूरे गाँव को साथ ले आता है।'),
      d => {
        ground(d, G);
        front(d, { at: [100, G], height: 90, look: 'girl', pose: 'wave' });
        front(d, { at: [160, G], height: 110, look: 'adult', pose: 'armsUp', start: 0.3 });
        front(d, { at: [220, G], height: 90, look: 'boy', pose: 'wave', start: 0.2 });
        card(d, [160, 40], 'teamwork', { size: 18, at: 1 });
      },
      ['team'],
    ),
    step(
      'traditional',
      bi('Deepa says it was more fun than video games. Ravi says we should play our traditional games more.', 'दीपा कहती है कि यह वीडियो गेम से ज़्यादा मज़ेदार था। रवि कहता है कि हमें पारंपरिक खेल ज़्यादा खेलने चाहिए।'),
      d => {
        d.rect([40, 60], [130, 130], { stroke: 3 });
        d.text([85, 104], '▶', { size: 22, at: 0.2 });
        d.text([85, 160], 'video game', { size: 14, at: 0.3 });
        d.text([160, 100], '<', { size: 30, role: 'accent', at: 0.6 });
        stoneStack(d, 240, STONES, 0.8, 140);
        d.text([240, 160], 'Lagori', { size: 14, at: 1.2 });
      },
      ['video game', 'game'],
      q(bi('Why did everyone clap for both teams?', 'सबने दोनों टीमों के लिए ताली क्यों बजाई?'), [w('Both played a good game.'), w('Both teams lost.'), w('The referee asked.')], 0, bi('Good play and team spirit deserve praise.', 'अच्छे खेल और टीम भावना की तारीफ़ होती है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn and Let us Listen (pages 80 to 84).

const words: Lesson = {
  id: 'c4-english-ch8-words',
  section: 'learn',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step(
      'game',
      bi('referee: the person who runs a match. opponent: the other side. boundary: the line around a field.', 'referee: मैच चलाने वाला। opponent: विरोधी पक्ष। boundary: मैदान के चारों ओर की रेखा।'),
      d => {
        ['referee', 'opponent', 'boundary'].forEach((t, i) => card(d, [160, 50 + i * 60], t, { size: 18, at: i * 0.4 }));
      },
      ['whistle'],
    ),
    step(
      'actions',
      bi('stacked: placed one on top of another. dodged: moved quickly out of the way. teamwork: working together.', 'stacked: एक के ऊपर एक रखा। dodged: झट से बच निकला। teamwork: मिलकर काम।'),
      d => {
        stoneStack(d, 70, 4, 0, 160);
        d.text([70, 190], 'stacked', { size: 15, at: 0.3 });
        person(d, { at: [170, 170], pose: 'squat', height: 70, look: 'girl', start: 0.5 });
        thing(d, 'ball', { at: [200, 90], size: 7, start: 0.5 });
        d.text([170, 190], 'dodged', { size: 15, at: 0.7 });
        spread(2, 26, 260).forEach((x, i) => front(d, { at: [x, 170], height: 60, look: i ? 'girl' : 'boy', start: 0.9 }));
        d.text([260, 190], 'teamwork', { size: 15, at: 1.1 });
      },
      ['stone'],
    ),
    step(
      'cousin',
      bi('cousin: the child of your aunt or uncle. Say cousin for a boy or a girl, not “cousin brother”.', 'cousin: चाचा, मामा, बुआ या मौसी का बच्चा। लड़का हो या लड़की, बस cousin कहो, “cousin brother” नहीं।'),
      d => {
        front(d, { at: [110, 200], height: 90, look: 'boy' });
        front(d, { at: [210, 200], height: 90, look: 'girl', start: 0.3 });
        d.text([110, 222], 'cousin', { size: 15, at: 0.6 });
        d.text([210, 222], 'cousin', { size: 15, at: 0.7 });
        d.text([160, 70], 'cousin brother', { size: 16, at: 0.9 });
        d.line([100, 64], [220, 64], { role: 'accent', stroke: 3, at: 1.2 });
        cross(d, [240, 64], 1.3, 8);
      },
      ['cousins'],
      q(bi('Which word means the other team in a game?', 'कौन-सा शब्द खेल में दूसरी टीम का मतलब देता है?'), [w('opponent'), w('referee'), w('boundary')], 0, bi('Your opponent plays against you.', 'opponent तुम्हारे ख़िलाफ़ खेलता है।')),
    ),
  ],
};

const oddOne: Lesson = {
  id: 'c4-english-ch8-odd-one',
  section: 'learn',
  title: bi('Which one does not fit?', 'कौन मेल नहीं खाता?'),
  steps: [
    step(
      'meaning',
      bi('Same meaning: huge and big mean large; tiny does not. Rival: opponent fits; friend does not.', 'एक जैसा मतलब: huge, big = large; tiny नहीं। rival: opponent ठीक; friend नहीं।'),
      d => {
        d.text([60, 60], 'large', { size: 18, role: 'accent' });
        ['huge', 'big', 'tiny'].forEach((t, i) => d.text([140 + i * 60, 60], t, { size: 17, at: 0.3 + i * 0.2 }));
        cross(d, [292, 54], 1, 8);
        d.text([60, 140], 'rival', { size: 18, role: 'accent', at: 1.2 });
        ['opponent', 'friend'].forEach((t, i) => d.text([160 + i * 90, 140], t, { size: 17, at: 1.4 + i * 0.2 }));
        cross(d, [300, 134], 2, 8);
      },
      ['opponent'],
    ),
    step(
      'sports',
      bi('Find the odd word: football, basketball, reading, swimming. Reading is not a sport.', 'अलग शब्द ढूँढो: football, basketball, reading, swimming। reading खेल नहीं है।'),
      d => {
        ['football', 'basketball', 'reading', 'swimming'].forEach((t, i) => card(d, [90 + (i % 2) * 140, 70 + Math.floor(i / 2) * 70], t, { size: 16, at: i * 0.3, role: t === 'reading' ? 'accent' : undefined }));
      },
      ['football', 'swimming', 'sports'],
      q(bi('Which does not fit: cricket, hockey, skipping, tennis?', 'कौन मेल नहीं खाता: cricket, hockey, skipping, tennis?'), [w('skipping'), w('cricket'), w('tennis')], 0, bi('The others are played with a ball.', 'बाक़ी गेंद से खेले जाते हैं।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Write (pages 85 to 87).

const sentences: Lesson = {
  id: 'c4-english-ch8-sentences',
  section: 'write',
  title: bi('Sentences and questions', 'वाक्य और प्रश्न'),
  steps: [
    step(
      'sentence',
      bi('A sentence gives a full idea. Start it with a capital letter; end it with a full stop.', 'वाक्य का पूरा अर्थ होता है। वह बड़े अक्षर (capital) से शुरू होकर पूर्ण विराम (.) पर ख़त्म होता है।'),
      d => {
        const half = textWidth('Nidhi came running.', 22) / 2;
        d.text([160, 80], 'Nidhi came running.', { size: 22 });
        d.circle([160 - half + 8, 73], 15, { role: 'accent', stroke: 2.5, at: 0.6 });
        d.circle([160 + half - 6, 79], 7, { role: 'accent', stroke: 2.5, at: 0.9 });
        d.text([160 - half + 8, 120], 'capital', { size: 14, at: 0.7 });
        d.text([160 + half - 3, 120], 'full stop', { size: 14, at: 1 });
      },
      ['sentence', 'capital'],
    ),
    step(
      'order',
      bi('Put words in order: boundary / field / is / the / marked / a / with → The field is marked with a boundary.', 'शब्द क्रम में लगाओ: → The field is marked with a boundary.'),
      d => {
        const at: Array<[number, number]> = [[60, 40], [145, 40], [205, 40], [260, 40], [90, 84], [160, 84], [225, 84]];
        ['boundary', 'field', 'is', 'the', 'marked', 'a', 'with'].forEach((t, i) => card(d, at[i] ?? [160, 40], t, { size: 14, at: i * 0.1 }));
        arrow(d, [160, 120], [160, 146], { at: 0.9 });
        d.text([160, 180], REARRANGE[0][1], { size: 17, role: 'accent', at: 1.1 });
      },
      ['sentence'],
    ),
    step(
      'question',
      bi('A question asks something. Start it with a capital letter; end it with a question mark (?).', 'प्रश्न कुछ पूछता है। वह बड़े अक्षर से शुरू होकर प्रश्नवाचक चिह्न (?) पर ख़त्म होता है।'),
      d => {
        const end = 160 + textWidth('What is your name?', 22) / 2;
        d.text([160, 80], 'What is your name?', { size: 22 });
        d.circle([end - 6, 73], 12, { role: 'accent', stroke: 2.5, at: 0.6 });
        d.text([end - 6, 112], 'question mark', { size: 13, at: 0.7 });
        d.text([160, 160], 'My name is Sonam.', { size: 20, at: 0.9 });
        d.circle([160 + textWidth('My name is Sonam.', 20) / 2 - 3, 159], 7, { role: 'accent', stroke: 2.5, at: 1.1 });
      },
      ['question mark', 'what is your name', 'my name is'],
      q(bi('Which one is a question?', 'इनमें से प्रश्न कौन-सा है?'), [w('Where do you stay?'), w('My shirt is blue.'), w('This flower is pretty.')], 0, bi('It asks something and ends with ?', 'यह कुछ पूछता है और ? पर ख़त्म होता है।')),
    ),
  ],
};

const badge: Lesson = {
  id: 'c4-english-ch8-badge',
  section: 'write',
  title: bi('Make a team badge', 'टीम बैज बनाओ'),
  steps: [
    step(
      'name',
      bi('Choose a team name, like Rainbow Runners or Sky Warriors.', 'टीम का नाम चुनो, जैसे Rainbow Runners या Sky Warriors।'),
      d => {
        card(d, [160, 80], 'Rainbow Runners', { size: 20 });
        card(d, [160, 150], 'Sky Warriors', { size: 20, at: 0.5 });
      },
      ['badge', 'team'],
    ),
    step(
      'design',
      bi('Draw a badge with stacked stones and a ball, symbols of Lagori and teamwork.', 'पत्थरों के ढेर और गेंद वाला बैज बनाओ, जो लगोरी और टीमवर्क दिखाए।'),
      d => {
        d.circle([160, 115], 85, { stroke: 4 });
        d.circle([160, 115], 72, { role: 'accent', stroke: 2, at: 0.2 });
        stoneStack(d, 150, STONES, 0.4, 160);
        thing(d, 'ball', { at: [200, 150], size: 10, start: 1.2 });
        tick(d, [270, 40], 1.5, 12);
      },
      ['badge', 'stone'],
      q(bi('What could you draw on a Lagori badge?', 'लगोरी बैज पर क्या बना सकते हो?'), [w('stacked stones and a ball'), w('a car and a bus'), w('a pen and ink')], 0, bi('Stones and a ball show the game.', 'पत्थर और गेंद खेल दिखाते हैं।')),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 4,
  subject: 'english',
  number: 8,
  topicId: 'class4.english.8',
  title: chapterTitle(4, 'english', 8),
  sections: [
    { id: 'part1', title: bi('Part I: learning the game', 'भाग 1: खेल सीखना'), ref: '8' },
    { id: 'part2', title: bi('Part II: the match', 'भाग 2: मैच'), ref: '8' },
    { id: 'learn', title: bi('Words', 'शब्द'), ref: '8' },
    { id: 'write', title: bi('Sentences and a badge', 'वाक्य और बैज'), ref: '8' },
  ],
  lessons: [park, lagori, teams, match, teamwork, words, oddOne, sentences, badge],
};
