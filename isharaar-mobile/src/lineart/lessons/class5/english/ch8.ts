/**
 * Class 5 English (Santoor), chapter 8: The Decision of the Panchayat (पंचायत का फ़ैसला). Book: eesa108 (pages 91 to 104).
 * Picture lessons: the farmer, the cunning neighbour and the well, the Panchayat's judgment, new words, who said it,
 * being fair, word meanings, prepositions, putting events in order, the suffix -less, the wise teacher of West
 * Bengal (the listening passage, given to read), the banyan tree and the neem tree. Retold in our own words.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import { arrow, bi, card, cross, markedWord, pic, say, tick, w } from '@/lineart/gen/class5/english/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi): Check => ({ question, options, answer, why });

/** Let us Learn A (page 96): words and their meanings, in our own short words. */
export const MEANINGS: ReadonlyArray<readonly [word: string, meaning: string]> = [
  ['prospered', 'grew rich'],
  ['cunning', 'clever in a tricky way'],
  ['worried', 'very upset'],
  ['summon', 'call someone to come'],
  ['adamant', 'refuses to change'],
  ['judgment', 'a decision by a group'],
];
/** Let us Write B (page 100): word + less = new word, meaning without. */
export const LESS: ReadonlyArray<readonly [word: string, newWord: string]> = [
  ['use', 'useless'],
  ['care', 'careless'],
  ['hope', 'hopeless'],
  ['fear', 'fearless'],
  ['colour', 'colourless'],
];
/** Let us Learn C (page 97): Sam's walk, retold in our words, in the right order. */
export const SAM_WALK = [
  'Sam sets off for a forest walk.',
  'He follows a narrow path.',
  'He rests beside a stream.',
  'Fresh again, he walks on.',
  'He feels thankful for nature.',
] as const;
/** Did you know (page 102): the banyan tree. */
export const BANYAN = { national: 'tree', years: 200 } as const;
/** Let us Do A (page 103): how people use the neem tree. */
export const NEEM_USES = ['juice as medicine', 'twig as a toothbrush', 'smoke keeps mosquitoes away', 'leaves keep insects off clothes', 'leaves keep pests out of rice'] as const;

const G = 200;

/** A village well: a low round wall with a frame, a rope and a bucket. */
function well(d: Draw, x: number, at = 0): void {
  d.rect([x - 26, G - 34], [x + 26, G], { stroke: 3, fill: 'tint', fillOpacity: 1, at });
  d.line([x - 26, G - 22], [x + 26, G - 22], { role: 'grid', stroke: 1.5, at });
  d.line([x - 22, G - 34], [x - 22, G - 74], { stroke: 3, at: at + 0.1 });
  d.line([x + 22, G - 34], [x + 22, G - 74], { stroke: 3, at: at + 0.1 });
  d.line([x - 28, G - 74], [x + 28, G - 74], { stroke: 3, at: at + 0.15 });
  d.line([x, G - 74], [x, G - 50], { role: 'grid', stroke: 1.5, at: at + 0.2 });
  pic(d, 'bucket', [x, G - 44], 6, at + 0.25);
}

/** A banyan tree: a wide crown with roots hanging down from the branches. */
function banyan(d: Draw, x: number, wd: number, at = 0): void {
  const top = 50;
  d.path(Array.from({ length: 17 }, (_, i): Pt => [x - wd / 2 + (i / 16) * wd, top + 30 - 28 * Math.sin((i / 16) * Math.PI) + (i % 2) * 5]), { role: 'primary', stroke: 3, at });
  d.line([x - wd / 2, top + 30], [x + wd / 2, top + 30], { role: 'primary', stroke: 2.5, at });
  d.line([x - 8, top + 30], [x - 10, G], { stroke: 5, at: at + 0.2 });
  d.line([x + 8, top + 30], [x + 10, G], { stroke: 5, at: at + 0.2 });
  for (let i = 0; i < 6; i++) {
    const rx = x - wd / 2 + 16 + i * ((wd - 32) / 5);
    if (Math.abs(rx - x) > 20) d.line([rx, top + 30], [rx, G], { stroke: 1.5, at: at + 0.4 + i * 0.05 });
  }
}

// ---------------------------------------------------------------------------------------------------
// The story.

const well1: Lesson = {
  id: 'c5-english-ch8-the-well',
  section: 'read',
  title: bi('The farmer and the well', 'किसान और कुआँ'),
  steps: [
    step(
      'buy',
      bi('A hard-working farmer buys a third field. He needs water, so he also buys the well next to it from his neighbour.', 'एक मेहनती किसान तीसरा खेत खरीदता है। उसे पानी चाहिए, इसलिए पड़ोसी से पास का कुआँ भी खरीदता है।'),
      d => {
        ground(d, G);
        [0, 1, 2].forEach(i => {
          for (let r = 0; r < 3; r++) d.line([20 + i * 50, 176 + r * 9], [62 + i * 50, 176 + r * 9], { role: 'primary', stroke: 2, at: i * 0.2 });
        });
        d.text([42 + 2 * 50, 165], '3rd', { size: 13, role: 'accent', at: 0.5 });
        well(d, 210, 0.7);
        front(d, { at: [270, G], height: 90, look: 'adult', start: 1 });
        d.text([270, 225], 'farmer', { size: 14, at: 1.1 });
      },
      ['farmer', 'well', 'water'],
    ),
    step(
      'trick',
      bi('The cunning neighbour blocks the well. He says: I sold you the well, not the water in it!', 'चालाक पड़ोसी कुआँ रोक लेता है। वह कहता है: मैंने कुआँ बेचा है, उसका पानी नहीं!'),
      d => {
        ground(d, G);
        well(d, 185);
        front(d, { at: [95, G], height: 95, look: 'adult', pose: 'armsOut', start: 0.3 });
        say(d, [95, 40], ['Well: yours.', 'Water: mine!'], [95, 100], { at: 0.6 });
        front(d, { at: [260, G], height: 95, look: 'adult', start: 0.8 });
        d.text([260, 80], '?', { size: 30, role: 'accent', at: 1 });
      },
      ['cheat', 'well', 'sell'],
    ),
    step(
      'chief',
      bi('The worried farmer goes to the village chief. She calls a meeting of the Panchayat.', 'परेशान किसान गाँव की मुखिया के पास जाता है। वह पंचायत की बैठक बुलाती है।'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], height: 95, look: 'adult' });
        say(d, [80, 40], ['He will not let', 'me take water.'], [92, 100], { at: 0.3 });
        front(d, { at: [230, G], height: 100, look: 'woman', pose: 'wave', start: 0.6 });
        d.text([230, 225], 'chief', { size: 14, at: 0.8 });
        card(d, [250, 60], 'meeting', { size: 15, at: 1.1 });
      },
      ['village', 'meeting', 'farmer'],
      q(bi('Why did the farmer buy the well?', 'किसान ने कुआँ क्यों खरीदा?'), [w('to water his fields'), w('to sell it again'), w('to swim in it')], 0, bi('His fields needed water.', 'उसके खेतों को पानी चाहिए था।')),
    ),
  ],
};

const judgment: Lesson = {
  id: 'c5-english-ch8-judgment',
  section: 'read',
  title: bi('The Panchayat decides', 'पंचायत का फ़ैसला'),
  steps: [
    step(
      'meeting',
      bi('The village meets under the banyan tree. The neighbour repeats his claim and will not change his mind.', 'गाँव बरगद के पेड़ के नीचे इकट्ठा होता है। पड़ोसी अपनी बात दोहराता है और ज़िद पर अड़ा रहता है।'),
      d => {
        ground(d, G);
        banyan(d, 160, 220);
        [80, 120, 200, 240].forEach((x, i) => front(d, { at: [x, G], height: 60, look: i % 2 === 0 ? 'adult' : 'woman', start: 0.6 + i * 0.1 }));
        d.text([160, 225], 'under the banyan tree', { size: 14, at: 1.2 });
      },
      ['meeting', 'tree', 'village'],
    ),
    step(
      'decision',
      bi('The chief says: if the water is yours, it has no place in his well. Take it all out now, or it belongs to him.', 'मुखिया कहती है: अगर पानी तुम्हारा है, तो उसके कुएँ में क्यों है? अभी सारा निकालो, वरना पानी उसका।'),
      d => {
        ground(d, G);
        front(d, { at: [70, G], height: 100, look: 'woman', pose: 'armsOut' });
        say(d, [95, 35], ['Your water?', 'Take it out now!'], [80, 92], { at: 0.4 });
        well(d, 200, 0.6);
        front(d, { at: [270, G], height: 90, look: 'adult', start: 0.9 });
        d.text([270, 80], '!', { size: 30, role: 'accent', at: 1.2 });
      },
      ['judge', 'water', 'well'],
    ),
    step(
      'end',
      bi('The farmer shouts with joy. The neighbour pays a fine and says sorry. Everyone praises the wise Panchayat.', 'किसान खुशी से चिल्लाता है। पड़ोसी जुर्माना भरता है और माफ़ी माँगता है। सब पंचायत की समझदारी की तारीफ़ करते हैं।'),
      d => {
        ground(d, G);
        front(d, { at: [70, G], height: 95, look: 'adult', pose: 'armsUp' });
        tick(d, [70, 60], 0.3);
        front(d, { at: [190, G], height: 90, look: 'adult', pose: 'namaste', start: 0.5 });
        say(d, [240, 45], 'Sorry.', [200, 100], { at: 0.8 });
        d.circle([250, 150], 12, { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 1, at: 1.1 });
        d.circle([250, 150], 6, { role: 'accent', stroke: 2, at: 1.15 });
        d.text([250, 180], 'fine', { size: 14, at: 1.2 });
      },
      ['happy', 'sorry', 'fine'],
      q(bi('What did the Panchayat say about the water?', 'पंचायत ने पानी के बारे में क्या कहा?'), [w('Take it out or lose it.'), w('Pay for the water.'), w('Close the well.')], 0, bi('Water in the farmer’s well becomes his.', 'किसान के कुएँ का पानी किसान का।')),
    ),
  ],
};

const newWords: Lesson = {
  id: 'c5-english-ch8-new-words',
  section: 'words',
  title: bi('New words', 'नए शब्द'),
  steps: [
    step(
      'cunning',
      bi('cunning: clever in a tricky way. adamant: not ready to change your mind at all.', 'cunning = चालाक, धोखा देने वाला। adamant = ज़िद्दी, अपनी बात से न हटने वाला।'),
      d => {
        front(d, { at: [80, G], height: 100, look: 'adult', pose: 'handsOnHips' });
        d.text([80, 225], 'cunning', { size: 15, at: 0.3 });
        front(d, { at: [230, G], height: 100, look: 'adult', pose: 'armsOut', start: 0.5 });
        cross(d, [230, 60], 0.8, 14);
        d.text([230, 225], 'adamant', { size: 15, at: 1 });
      },
      ['cheat'],
    ),
    step(
      'wisdom',
      bi('apologise: say sorry. wisdom: good sense that comes from knowing and thinking well. panchayat: a village council.', 'apologise = माफ़ी माँगना। wisdom = समझदारी। panchayat = गाँव की परिषद।'),
      d => {
        front(d, { at: [60, G], height: 90, look: 'adult', pose: 'namaste' });
        d.text([60, 225], 'apologise', { size: 14, at: 0.2 });
        thing(d, 'star', { at: [160, 90], size: 24, start: 0.4 });
        d.text([160, 140], 'wisdom', { size: 15, at: 0.6 });
        [230, 260, 290].forEach((x, i) => front(d, { at: [x, G], height: 55, look: i === 1 ? 'woman' : 'adult', start: 0.8 + i * 0.1 }));
        d.text([260, 225], 'panchayat', { size: 14, at: 1.2 });
      },
      ['sorry', 'wisdom'],
      q(bi('What does apologise mean?', 'apologise का क्या मतलब है?'), [w('say sorry'), w('say thank you'), w('shout with joy')], 0, bi('The neighbour apologised: he said sorry.', 'पड़ोसी ने माफ़ी माँगी।')),
    ),
  ],
};

const whoSaid: Lesson = {
  id: 'c5-english-ch8-who-said',
  section: 'think',
  title: bi('Who said it? What is fair?', 'किसने कहा? क्या निष्पक्ष है?'),
  steps: [
    step(
      'three',
      bi('The neighbour says the water is his. The farmer tells the chief about the problem. The chief gives the judgment.', 'पड़ोसी कहता है पानी उसका है। किसान मुखिया को समस्या बताता है। मुखिया फ़ैसला सुनाती है।'),
      d => {
        ground(d, G);
        (['neighbour', 'farmer', 'chief'] as const).forEach((who, i) => {
          front(d, { at: [60 + i * 100, G], height: 80, look: i === 2 ? 'woman' : 'adult', start: i * 0.4 });
          d.text([60 + i * 100, 225], who, { size: 14, at: i * 0.4 + 0.1 });
        });
        say(d, [60, 40], ['Not the', 'water!'], [62, 115], { at: 0.3 });
        say(d, [160, 40], ['Please', 'help me.'], [162, 115], { at: 0.7 });
        say(d, [260, 40], ['Take it', 'out!'], [262, 115], { at: 1.1 });
      },
      ['farmer', 'water'],
      q(bi('Who said “Remove the water or use it up”?', '“पानी निकालो या इस्तेमाल करो” किसने कहा?'), [w('the village chief'), w('the farmer'), w('the neighbour')], 0, bi('It was the judgment.', 'यह फ़ैसला था।')),
    ),
    step(
      'share',
      bi('Two friends both want one paint box. A fair way: they take turns, or they share the colours between them.', 'दो दोस्तों को एक ही रंग का डिब्बा चाहिए। निष्पक्ष तरीका: बारी-बारी से लें, या रंग आपस में बाँट लें।'),
      d => {
        ground(d, G);
        front(d, { at: [60, G], height: 90, look: 'girl' });
        front(d, { at: [260, G], height: 90, look: 'girl', start: 0.2 });
        d.rect([135, 120], [185, 150], { stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.4 });
        [145, 160, 175].forEach((x, i) => d.circle([x, 135], 5, { role: i === 1 ? 'accent' : 'primary', stroke: 2, at: 0.5 + i * 0.05 }));
        arrow(d, [130, 165], [80, 165], { at: 0.8 });
        arrow(d, [190, 165], [240, 165], { at: 0.9 });
        card(d, [160, 60], 'take turns', { size: 16, at: 1.1 });
      },
      ['share', 'fair', 'paint'],
      q(bi('Which is a fair way to share one box?', 'एक डिब्बा बाँटने का निष्पक्ष तरीका कौन-सा है?'), [w('take turns'), w('give it to one friend'), w('hide the box')], 0, bi('Both get the same chance.', 'दोनों को बराबर मौका मिलता है।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Let us Learn and Write.

const meanings: Lesson = {
  id: 'c5-english-ch8-meanings',
  section: 'learn',
  title: bi('Words and meanings', 'शब्द और अर्थ'),
  steps: [
    step(
      'grow',
      bi('prospered: grew rich. summon: call someone to come. judgment: a decision made by a group.', 'prospered = अमीर हुआ। summon = किसी को बुलाना। judgment = समूह का फ़ैसला।'),
      d => {
        (['prospered', 'summon', 'judgment'] as const).forEach((word, i) => {
          const y = 50 + i * 60;
          d.text([110, y], word, { size: 18, anchor: 'end', at: i * 0.4 });
          arrow(d, [120, y - 6], [150, y - 6], { at: i * 0.4 + 0.1 });
          d.text([160, y], MEANINGS.find(([wd]) => wd === word)?.[1] ?? '', { size: 15, anchor: 'start', role: 'accent', at: i * 0.4 + 0.2 });
        });
      },
      ['judge'],
    ),
    step(
      'tricky',
      bi('cunning: clever in a tricky way. worried: very upset. adamant: refuses to change their mind.', 'cunning = चालाक। worried = बहुत परेशान। adamant = ज़िद्दी, अपनी बात पर अड़ा।'),
      d => {
        (['cunning', 'worried', 'adamant'] as const).forEach((word, i) => {
          const y = 50 + i * 60;
          d.text([110, y], word, { size: 18, anchor: 'end', at: i * 0.4 });
          arrow(d, [120, y - 6], [150, y - 6], { at: i * 0.4 + 0.1 });
          d.text([160, y], MEANINGS.find(([wd]) => wd === word)?.[1] ?? '', { size: 15, anchor: 'start', role: 'accent', at: i * 0.4 + 0.2 });
        });
      },
      ['cheat'],
      q(bi('What does summon mean?', 'summon का क्या मतलब है?'), [w('call someone to come'), w('grow rich'), w('very upset')], 0, bi('The Panchayat summoned both men.', 'पंचायत ने दोनों को बुलाया।')),
    ),
  ],
};

const prepositions: Lesson = {
  id: 'c5-english-ch8-prepositions',
  section: 'learn',
  title: bi('Little place words: in, at, under', 'स्थान बताने वाले शब्द: in, at, under'),
  steps: [
    step(
      'place',
      bi('Prepositions tell us where. The people sit under the tree. The bucket is in the well. The man stands by the well.', 'Preposition बताते हैं कहाँ। लोग पेड़ के नीचे (under) बैठे हैं। बाल्टी कुएँ में (in) है। आदमी कुएँ के पास (by) खड़ा है।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [70, G], size: 60 });
        front(d, { at: [112, G], height: 50, look: 'boy', pose: 'sitCrossed', start: 0.3 });
        d.text([70, 225], 'under', { size: 15, role: 'accent', at: 0.4 });
        well(d, 200, 0.6);
        front(d, { at: [260, G], height: 80, look: 'adult', start: 0.9 });
        d.text([200, 225], 'in', { size: 15, role: 'accent', at: 1 });
        d.text([270, 225], 'by', { size: 15, role: 'accent', at: 1.1 });
      },
      ['under', 'tree', 'well'],
    ),
    step(
      'time',
      bi('Some tell us when: before the meeting, after the meeting. Others join: talk with him, go to her, a fine for cheating.', 'कुछ बताते हैं कब: before (पहले), after (बाद में)। कुछ जोड़ते हैं: with, to, for।'),
      d => {
        d.line([40, 110], [280, 110], { stroke: 3 });
        d.circle([160, 110], 10, { role: 'accent', stroke: 3, fill: 'tint', fillOpacity: 1, at: 0.2 });
        d.text([160, 90], 'meeting', { size: 15, at: 0.3 });
        arrow(d, [140, 130], [60, 130], { at: 0.5 });
        d.text([90, 160], 'before', { size: 17, role: 'accent', at: 0.6 });
        arrow(d, [180, 130], [260, 130], { at: 0.8 });
        d.text([230, 160], 'after', { size: 17, role: 'accent', at: 0.9 });
        d.text([160, 210], 'with  to  for', { size: 17, at: 1.2 });
      },
      ['before', 'after', 'meeting'],
      q(bi('The village met ___ the banyan tree.', 'गाँव बरगद के पेड़ ___ मिला।'), [w('under'), w('after'), w('for')], 0, bi('They sat beneath the tree.', 'वे पेड़ के नीचे बैठे।')),
    ),
  ],
};

const order: Lesson = {
  id: 'c5-english-ch8-order',
  section: 'learn',
  title: bi('Events in order', 'घटनाएँ क्रम में'),
  steps: [
    step(
      'walk',
      bi(`Sam's walk in order: ${SAM_WALK.slice(0, 3).join(' ')} …`, 'सैम की सैर क्रम में: जंगल की ओर चलना, पतला रास्ता, नदी किनारे आराम, फिर आगे चलना, और आभार।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [40, G], size: 40 });
        d.path([[40, 196], [120, 180], [200, 190], [290, 176]], { role: 'grid', stroke: 2, dash: true, at: 0.2 });
        front(d, { at: [110, 180], height: 50, look: 'boy', start: 0.4 });
        d.path(Array.from({ length: 6 }, (_, k): Pt => [180 + k * 12, 205 + (k % 2) * 3]), { role: 'primary', stroke: 2, at: 0.7 });
        front(d, { at: [205, 190], height: 40, look: 'boy', pose: 'sitCrossed', start: 0.9 });
        ['1', '2', '3'].forEach((n, i) => d.text([40 + i * 90, 60], n, { size: 20, role: 'accent', at: 0.3 + i * 0.3 }));
        thing(d, 'tree', { at: [290, G], size: 40, start: 1.2 });
      },
      ['walk', 'forest', 'rest'],
    ),
    step(
      'thanks',
      bi(`Then: ${SAM_WALK.slice(3).join(' ')} Words like then and after help us follow the order.`, 'फिर: ताज़ा होकर सैम आगे चलता है और प्रकृति के लिए आभारी होता है। then, after जैसे शब्द क्रम बताते हैं।'),
      d => {
        SAM_WALK.forEach((line, i) => {
          d.text([30, 35 + i * 38], String(i + 1), { size: 18, role: 'accent', at: i * 0.25 });
          d.text([50, 35 + i * 38], line, { size: 15, anchor: 'start', at: i * 0.25 + 0.1 });
        });
      },
      ['walk', 'after'],
      q(bi('What does Sam do first?', 'सैम सबसे पहले क्या करता है?'), [w('sets off for a walk'), w('rests by a stream'), w('feels thankful')], 0, bi('The walk starts everything.', 'सैर से शुरुआत होती है।')),
    ),
  ],
};

const less: Lesson = {
  id: 'c5-english-ch8-less',
  section: 'write',
  title: bi('Words ending in -less', '-less वाले शब्द'),
  steps: [
    step(
      'priceless',
      bi('Water is priceless: so valuable that no price is enough. -less at the end often means without.', 'पानी अनमोल (priceless) है: इतना कीमती कि कोई कीमत काफ़ी नहीं। अंत में -less का अर्थ अक्सर बिना।'),
      d => {
        thing(d, 'drop', { at: [80, 100], size: 36 });
        markedWord(d, [220, 100], 'priceless', 5, 9, { size: 26, at: 0.5 });
        d.text([220, 150], 'less = without', { size: 16, role: 'accent', at: 1 });
      },
      ['water'],
    ),
    step(
      'words',
      bi('use + less = useless, care + less = careless, hope + less = hopeless, fear + less = fearless, colour + less = colourless.', 'use + less = useless (बेकार), careless (लापरवाह), hopeless (निराश), fearless (निडर), colourless (बेरंग)।'),
      d => {
        LESS.forEach(([word, newWord], i) => {
          const y = 35 + i * 38;
          d.text([110, y], `${word} + less`, { size: 17, anchor: 'end', at: i * 0.3 });
          arrow(d, [120, y - 6], [150, y - 6], { at: i * 0.3 + 0.1 });
          markedWord(d, [215, y], newWord, word.length, newWord.length, { size: 19, at: i * 0.3 + 0.2 });
        });
      },
      ['hopeless', 'fear', 'colour'],
      q(bi('What does fearless mean?', 'fearless का क्या मतलब है?'), [w('without fear'), w('full of fear'), w('a little afraid')], 0, bi('-less means without.', '-less = बिना।')),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Read, know and do.

const teacher: Lesson = {
  id: 'c5-english-ch8-wise-teacher',
  section: 'listen',
  title: bi('A wise teacher', 'एक ज्ञानी गुरु'),
  steps: [
    step(
      'rivers',
      bi('Sri Ramakrishna Paramahamsa lived simply in a West Bengal village. He said all faiths are like rivers reaching one ocean.', 'श्री रामकृष्ण परमहंस बंगाल के एक गाँव में सादा जीवन जीते थे। उन्होंने कहा सब धर्म नदियों जैसे हैं जो एक सागर में मिलती हैं।'),
      d => {
        [50, 120, 190].forEach((x, i) => d.path([[x, 40], [x + 15, 80], [x + 5, 120], [x + 40 + i * 10, 160]], { role: 'primary', stroke: 3, at: i * 0.3 }));
        d.rect([60, 165], [300, 210], { role: 'primary', stroke: 3, fill: 'tint', fillOpacity: 1, at: 1 });
        d.text([180, 195], 'one ocean', { size: 16, at: 1.2 });
        front(d, { at: [270, 140], height: 80, look: 'adult', start: 0.6 });
      },
      ['river', 'ocean', 'god'],
    ),
    step(
      'naren',
      bi('A curious boy, Naren, became his student and learnt courage, kindness and peace. Naren grew up to be Swami Vivekananda.', 'एक जिज्ञासु लड़का नरेन उनका शिष्य बना और साहस, दया व शांति सीखी। नरेन बड़े होकर स्वामी विवेकानंद बने।'),
      d => {
        ground(d, G);
        front(d, { at: [90, G], height: 100, look: 'adult' });
        front(d, { at: [170, G], height: 70, look: 'boy', start: 0.4 });
        arrow(d, [200, 150], [235, 150], { at: 0.8 });
        front(d, { at: [270, G], height: 100, look: 'adult', start: 1 });
        d.text([170, 225], 'Naren', { size: 14, at: 0.5 });
        d.text([270, 225], 'Vivekananda', { size: 13, at: 1.1 });
      },
      ['teacher'],
      q(bi('Who did Naren grow up to be?', 'नरेन बड़े होकर कौन बने?'), [w('Swami Vivekananda'), w('Rabindranath Tagore'), w('Mahatma Gandhi')], 0, bi('He spread his teacher’s wisdom.', 'उन्होंने गुरु का ज्ञान फैलाया।')),
    ),
  ],
};

const banyanLesson: Lesson = {
  id: 'c5-english-ch8-banyan',
  section: 'know',
  title: bi('The banyan tree', 'बरगद का पेड़'),
  steps: [
    step(
      'national',
      bi(`The banyan is India's national tree. It can live for over ${BANYAN.years} years and spread over a very large area.`, `बरगद भारत का राष्ट्रीय पेड़ है। यह ${BANYAN.years} साल से ज़्यादा जी सकता है और बहुत बड़ी जगह में फैल जाता है।`),
      d => {
        ground(d, G);
        banyan(d, 160, 180);
        front(d, { at: [290, G], height: 50, look: 'boy', start: 0.8 });
        d.text([160, 225], `${BANYAN.years}+ years`, { size: 15, at: 1.1 });
      },
      ['tree', 'india'],
    ),
    step(
      'roots',
      bi('Roots hang down from its branches. When they reach the soil, they grow into new trunks, like a small forest.', 'इसकी डालियों से जड़ें नीचे लटकती हैं। मिट्टी तक पहुँचकर वे नए तने बन जाती हैं, जैसे एक छोटा जंगल।'),
      d => {
        ground(d, G);
        banyan(d, 160, 260);
        arrow(d, [300, 150], [272, 150], { at: 1 });
        d.text([300, 135], 'root', { size: 13, role: 'accent', anchor: 'end', at: 1.1 });
      },
      ['tree', 'india'],
      q(bi('What is the national tree of India?', 'भारत का राष्ट्रीय पेड़ कौन-सा है?'), [w('banyan'), w('neem'), w('mango')], 0, bi('The banyan tree.', 'बरगद का पेड़।')),
    ),
  ],
};

const neem: Lesson = {
  id: 'c5-english-ch8-neem',
  section: 'do',
  title: bi('The neem tree', 'नीम का पेड़'),
  steps: [
    step(
      'medicine',
      bi('Almost every part of the neem tree is used as medicine. People clean their teeth with a neem twig.', 'नीम के पेड़ का लगभग हर हिस्सा दवा में काम आता है। लोग नीम की टहनी से दाँत साफ़ करते हैं।'),
      d => {
        ground(d, G);
        thing(d, 'tree', { at: [80, G], size: 80 });
        d.text([80, 225], 'neem', { size: 15, at: 0.3 });
        pic(d, 'glass', [180, 160], 18, 0.5);
        d.text([180, 225], 'juice', { size: 14, at: 0.6 });
        d.line([240, 150], [295, 130], { role: 'accent', stroke: 4, at: 0.8 });
        d.text([270, 225], 'twig', { size: 14, at: 0.9 });
      },
      ['medicine', 'tree', 'leaf'],
    ),
    step(
      'pests',
      bi('Dry neem leaves help too: their smoke drives mosquitoes away, and leaves in clothes or rice keep insects out.', 'सूखी नीम की पत्तियाँ भी काम की हैं: धुआँ मच्छर भगाता है, कपड़ों या चावल में रखी पत्तियाँ कीड़े दूर रखती हैं।'),
      d => {
        thing(d, 'leaf', { at: [60, 70], size: 24 });
        d.path([[60, 100], [70, 85], [55, 70], [68, 55]], { role: 'grid', stroke: 2, at: 0.3 });
        pic(d, 'ant', [140, 60], 12, 0.5);
        cross(d, [140, 60], 0.7, 16);
        pic(d, 'basket', [240, 130], 26, 0.9);
        thing(d, 'leaf', { at: [240, 115], size: 14, start: 1.1 });
        d.text([240, 185], 'rice', { size: 14, at: 1.2 });
        d.text([100, 185], 'no insects', { size: 14, role: 'accent', at: 1.3 });
      },
      ['mosquito', 'insect', 'rice'],
      q(bi('What keeps insects out of stored rice?', 'रखे हुए चावल से कीड़े कौन दूर रखता है?'), [w('water'), w('dry neem leaves'), w('sugar')], 1, bi('Dry neem leaves keep pests away.', 'सूखी नीम की पत्तियाँ कीड़े दूर रखती हैं।')),
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 5,
  subject: 'english',
  number: 8,
  topicId: 'class5.english.8',
  title: chapterTitle(5, 'english', 8),
  sections: [
    { id: 'read', title: bi('Let us Read: The Decision of the Panchayat', 'पढ़ें: पंचायत का फ़ैसला'), ref: '8' },
    { id: 'words', title: bi('New words', 'नए शब्द'), ref: '8' },
    { id: 'think', title: bi('Let us Think', 'सोचो'), ref: '8' },
    { id: 'learn', title: bi('Let us Learn', 'आओ सीखें'), ref: '8' },
    { id: 'write', title: bi('Let us Write', 'आओ लिखें'), ref: '8' },
    { id: 'listen', title: bi('Read: a wise teacher', 'पढ़ें: एक ज्ञानी गुरु'), ref: '8' },
    { id: 'know', title: bi('Did you know?', 'क्या तुम जानते हो?'), ref: '8' },
    { id: 'do', title: bi('Let us Do', 'आओ करें'), ref: '8' },
  ],
  lessons: [well1, judgment, newWords, whoSaid, meanings, prepositions, order, less, teacher, banyanLesson, neem],
};
