/**
 * Picture lessons for Class 1 Maths, chapter 1: Finding the Furry Cat! (Pre-number Concepts) (मेरी प्यारी बिल्ली
 * ढूँढ़ो (संख्या पूर्व अवधारणाएँ)). Book: Joyful Mathematics, aejm101.pdf / ahjm101.pdf.
 *
 * Where things are (on, under, inside, outside, above, below, top, bottom), before and after in a train, and
 * making groups. Our own sentences and drawings; the situations (a hiding cat, a train with a red bogie, Suwali's
 * buttons, a rack) are the book's. The book's song is shown as pictures, never sung.
 */
import { arrow, bi, bigNumber, tick } from '@/lineart/gen/class1/maths/kit';
import {
  bedPicture,
  BOGIES_AFTER_RED,
  BOGIES_BEFORE_RED,
  boxPicture,
  BUTTONS,
  buttonsPicture,
  carPicture,
  childAt,
  childTrainPicture,
  FIRST_CHILD,
  facePicture,
  flagPicture,
  hatPicture,
  jarPicture,
  matPicture,
  placeWord,
  PLACE_WORD,
  RACK,
  SECOND_CHILD,
  THIRD_CHILD,
  rackPicture,
  SORT_KINDS,
  sortPicture,
  TRAIN,
  trainPicture,
} from '@/lineart/gen/class1/maths/pictures1';
import type { Draw } from '@/lineart/draw';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const num = (n: number): Bi => ({ en: String(n), hi: String(n) });

/** A check whose answer is found by value, so the index is never typed by hand. */
function pickNumber(question: Bi, values: number[], right: number, why: Bi): Check {
  return { question, options: values.map(num), answer: values.indexOf(right), why };
}

function pickWord(question: Bi, options: Bi[], right: Bi, why: Bi): Check {
  return { question, options, answer: options.findIndex(o => o.en === right.en), why };
}

const leaves = SORT_KINDS.find(k => k.key === 'leaf')?.n ?? 0;
const roundButtons = BUTTONS.filter(b => b.shape === 'round').length;
const squareButtons = BUTTONS.length - roundButtons;

const onUnder: Lesson = {
  id: 'c1-maths-ch1-on-under',
  section: 'where',
  title: bi('On and under', 'पर और नीचे'),
  steps: [
    step(
      'on',
      bi('Look at the bed. The cat is on the bed.', 'पलंग देखो। बिल्ली पलंग पर है।'),
      d => {
        bedPicture(d, 'on');
        placeWord(d, PLACE_WORD.on);
      },
      ['cat', 'on'],
    ),
    step(
      'under',
      bi('Now the cat is under the bed.', 'अब बिल्ली पलंग के नीचे है।'),
      d => {
        bedPicture(d, 'under');
        placeWord(d, PLACE_WORD.under);
      },
      ['cat', 'under'],
      pickWord(
        bi('Where is the cat now?', 'अब बिल्ली कहाँ है?'),
        [bi('On the bed', 'पलंग पर'), bi('Under the bed', 'पलंग के नीचे')],
        bi('Under the bed', 'पलंग के नीचे'),
        bi('The bed is above the cat.', 'पलंग बिल्ली के ऊपर है।'),
      ),
    ),
    step(
      'ball',
      bi('The ball is under the bed. The pillow is on the bed.', 'गेंद पलंग के नीचे है। तकिया पलंग पर है।'),
      d => {
        bedPicture(d, null, { ball: 'under', pillow: true });
      },
      ['ball', 'under', 'on'],
      pickWord(
        bi('Where is the ball?', 'गेंद कहाँ है?'),
        [bi('On the bed', 'पलंग पर'), bi('Under the bed', 'पलंग के नीचे')],
        bi('Under the bed', 'पलंग के नीचे'),
        bi('The ball is on the floor, below the bed.', 'गेंद फ़र्श पर, पलंग के नीचे है।'),
      ),
    ),
  ],
};

const BALLS_IN = 3;
const BALLS_OUT = 2;

const inOut: Lesson = {
  id: 'c1-maths-ch1-in-out',
  section: 'where',
  title: bi('Inside and outside', 'अंदर और बाहर'),
  steps: [
    step(
      'inside',
      bi('The cat is inside the box. Only its head shows.', 'बिल्ली डिब्बे के अंदर है। बस उसका सिर दिखता है।'),
      d => {
        boxPicture(d, 'inside');
        placeWord(d, PLACE_WORD.inside);
      },
      ['cat', 'box', 'in'],
    ),
    step(
      'outside',
      bi('Now the cat is outside the box.', 'अब बिल्ली डिब्बे के बाहर है।'),
      d => {
        boxPicture(d, 'outside');
        placeWord(d, PLACE_WORD.outside);
      },
      ['cat', 'box', 'out outside'],
      pickWord(
        bi('Where is the cat now?', 'अब बिल्ली कहाँ है?'),
        [bi('Inside the box', 'डिब्बे के अंदर'), bi('Outside the box', 'डिब्बे के बाहर')],
        bi('Outside the box', 'डिब्बे के बाहर'),
        bi('We can see all of the cat, next to the box.', 'पूरी बिल्ली डिब्बे के पास दिख रही है।'),
      ),
    ),
    step(
      'balls',
      bi(`Throw the balls! ${BALLS_IN} go inside the basket. ${BALLS_OUT} fall outside.`, `गेंद फेंको! ${BALLS_IN} टोकरी के अंदर गईं। ${BALLS_OUT} बाहर गिरीं।`),
      d => basketPicture(d),
      ['ball', 'basket', 'in', 'out outside'],
      pickNumber(
        bi('How many balls are inside the basket?', 'टोकरी के अंदर कितनी गेंदें हैं?'),
        [BALLS_IN - 1, BALLS_IN, BALLS_IN + BALLS_OUT],
        BALLS_IN,
        bi(`Count the balls in the basket: ${BALLS_IN}.`, `टोकरी की गेंदें गिनो: ${BALLS_IN}।`),
      ),
    ),
  ],
};

/** The basket game: balls drop in (behind the basket's front) or roll out onto the floor. */
function basketPicture(d: Draw): void {
  d.line([18, 180], [302, 180], { role: 'grid', stroke: 2, dur: 0.4 });
  const inside = [130, 160, 190].slice(0, BALLS_IN);
  inside.forEach((x, i) => {
    const t = d.t + 0.5 * i;
    d.circle([x, 30], 12, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.6, at: t, dur: 0.2, move: { at: t + 0.2, dur: 0.4, translate: [0, 78 + (i % 2) * 6] } });
  });
  d.after(0.5 * BALLS_IN + 0.3);
  d.poly([[110, 110], [210, 110], [196, 180], [124, 180]], { role: 'ink', stroke: 3, fill: 'tint', fillOpacity: 0.95, dur: 0.4 });
  [125, 145].forEach(y => d.line([110 + (y - 110) * 0.2, y], [210 - (y - 110) * 0.2, y], { role: 'ink', stroke: 1.5, dur: 0.2 }));
  d.after(0.5);
  const out = [240, 270].slice(0, BALLS_OUT);
  out.forEach((x, i) => d.circle([x, 168], 12, { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.6, at: d.t + 0.4 * i }));
  d.after(0.4 * BALLS_OUT + 0.3);
  d.text([160, 214], bi(`inside: ${BALLS_IN}`, `अंदर: ${BALLS_IN}`), { size: 16, role: 'primary' });
  d.text([255, 214], bi(`outside: ${BALLS_OUT}`, `बाहर: ${BALLS_OUT}`), { size: 16, at: d.t + 0.3 });
}

const aboveBelow: Lesson = {
  id: 'c1-maths-ch1-above-below',
  section: 'where',
  title: bi('Above and below', 'ऊपर और नीचे'),
  steps: [
    step(
      'hat',
      bi('The cat hops above the hat.', 'बिल्ली टोपी के ऊपर से कूदती है।'),
      d => {
        hatPicture(d);
        placeWord(d, PLACE_WORD.above);
      },
      ['cat', 'hat', 'above'],
    ),
    step(
      'mat',
      bi('The cat hides below the mat. Only its tail shows.', 'बिल्ली दरी के नीचे छिपी है। बस उसकी पूँछ दिखती है।'),
      d => {
        matPicture(d);
        placeWord(d, PLACE_WORD.below);
      },
      ['cat', 'mat', 'below'],
    ),
    step(
      'face',
      bi('On a face, eyebrows are above the eyes. The smile is below the nose.', 'चेहरे पर भौहें आँखों के ऊपर हैं। मुस्कान नाक के नीचे है।'),
      d => {
        facePicture(d, { brows: true, smile: true });
        d.text([78, 66], bi('eyebrows', 'भौहें'), { size: 15, role: 'primary', anchor: 'end' });
        arrow(d, [70, 72], [106, 82]);
        d.after(0.5);
        d.text([244, 178], bi('smile', 'मुस्कान'), { size: 15, role: 'accent', anchor: 'start' });
        arrow(d, [250, 166], [214, 150]);
      },
      ['face', 'eye', 'nose', 'smile', 'above', 'below'],
      pickWord(
        bi('What is below the nose?', 'नाक के नीचे क्या है?'),
        [bi('The smile', 'मुस्कान'), bi('The eyebrows', 'भौहें'), bi('The eyes', 'आँखें')],
        bi('The smile', 'मुस्कान'),
        bi('The smile is under the nose. The eyes are above it.', 'मुस्कान नाक के नीचे है। आँखें उसके ऊपर हैं।'),
      ),
    ),
  ],
};

const topBottom: Lesson = {
  id: 'c1-maths-ch1-top-bottom',
  section: 'where',
  title: bi('Top and bottom', 'सबसे ऊपर, सबसे नीचे'),
  steps: [
    step(
      'jar',
      bi('The cat scratches the bottom of the jar.', 'बिल्ली जार को नीचे से खरोंचती है।'),
      d => {
        jarPicture(d);
        d.text([130, 214], bi('bottom', 'नीचे'), { size: 18, role: 'primary' });
      },
      ['cat', 'jar', 'bottom'],
    ),
    step(
      'car',
      bi('Now the cat plays on the top of the car.', 'अब बिल्ली कार के ऊपर खेलती है।'),
      d => {
        carPicture(d);
        placeWord(d, bi('top', 'ऊपर'));
      },
      ['cat', 'car', 'top'],
    ),
    step(
      'flag',
      bi('Our flag: saffron at the top, white in the middle, green at the bottom.', 'हमारा झंडा: सबसे ऊपर केसरिया, बीच में सफ़ेद, सबसे नीचे हरा।'),
      d => flagPicture(d, { labels: true }),
      ['flag', 'top', 'middle', 'bottom', 'white', 'green'],
      pickWord(
        bi('Which colour is at the top of the flag?', 'झंडे में सबसे ऊपर कौन-सा रंग है?'),
        [bi('Saffron', 'केसरिया'), bi('White', 'सफ़ेद'), bi('Green', 'हरा')],
        bi('Saffron', 'केसरिया'),
        bi('The saffron band is at the top. Green is at the bottom.', 'केसरिया पट्टी सबसे ऊपर है। हरी सबसे नीचे है।'),
      ),
    ),
    step(
      'chakra',
      bi('The Ashoka Chakra is in the middle of the white band.', 'अशोक चक्र सफ़ेद पट्टी के बीच में है।'),
      d => flagPicture(d, { labels: true, chakra: true }),
      ['flag', 'middle'],
      pickWord(
        bi('Where is the Ashoka Chakra?', 'अशोक चक्र कहाँ है?'),
        [bi('In the middle', 'बीच में'), bi('On a corner', 'कोने पर'), bi('On a side', 'किनारे पर')],
        bi('In the middle', 'बीच में'),
        bi('It sits in the centre of the white band.', 'वह सफ़ेद पट्टी के ठीक बीच में है।'),
      ),
    ),
  ],
};

const train: Lesson = {
  id: 'c1-maths-ch1-train',
  section: 'order',
  title: bi('Before and after', 'आगे और पीछे'),
  steps: [
    step(
      'train',
      bi(`Look at the train: an engine and ${TRAIN.bogies} bogies. The engine goes first.`, `रेल देखो: एक इंजन और ${TRAIN.bogies} डिब्बे। इंजन सबसे आगे है।`),
      d => {
        trainPicture(d, TRAIN.bogies, { engineLabel: true });
      },
      ['train', 'engine', 'first'],
    ),
    step(
      'after-engine',
      bi(`Count the bogies after the engine: ${TRAIN.bogies}.`, `इंजन के पीछे के डिब्बे गिनो: ${TRAIN.bogies}।`),
      d => {
        trainPicture(d, TRAIN.bogies, { numbers: Array.from({ length: TRAIN.bogies }, (_, i) => [i, String(i + 1)] as const) });
      },
      ['train', 'engine', 'after'],
      pickNumber(
        bi('How many bogies are after the engine?', 'इंजन के पीछे कितने डिब्बे हैं?'),
        [TRAIN.bogies - 1, TRAIN.bogies, TRAIN.bogies + 1],
        TRAIN.bogies,
        bi(`We counted ${TRAIN.bogies} bogies behind the engine.`, `हमने इंजन के पीछे ${TRAIN.bogies} डिब्बे गिने।`),
      ),
    ),
    step(
      'before-red',
      bi(`Find the red bogie. ${BOGIES_BEFORE_RED} bogies are before it.`, `लाल डिब्बा ढूँढ़ो। उसके आगे ${BOGIES_BEFORE_RED} डिब्बे हैं।`),
      d => {
        trainPicture(d, TRAIN.bogies, { red: TRAIN.red, numbers: Array.from({ length: BOGIES_BEFORE_RED }, (_, i) => [i, String(i + 1)] as const) });
      },
      ['train', 'before'],
      pickNumber(
        bi('How many bogies are before the red bogie?', 'लाल डिब्बे के आगे कितने डिब्बे हैं?'),
        [BOGIES_BEFORE_RED - 1, BOGIES_BEFORE_RED, BOGIES_BEFORE_RED + 1],
        BOGIES_BEFORE_RED,
        bi(`${BOGIES_BEFORE_RED} bogies are between the engine and the red bogie.`, `इंजन और लाल डिब्बे के बीच ${BOGIES_BEFORE_RED} डिब्बे हैं।`),
      ),
    ),
    step(
      'after-red',
      bi(`${BOGIES_AFTER_RED} bogies are after the red bogie.`, `लाल डिब्बे के पीछे ${BOGIES_AFTER_RED} डिब्बे हैं।`),
      d => {
        trainPicture(d, TRAIN.bogies, {
          red: TRAIN.red,
          numbers: Array.from({ length: BOGIES_AFTER_RED }, (_, i) => [TRAIN.red + 1 + i, String(i + 1)] as const),
        });
      },
      ['train', 'after'],
    ),
  ],
};

const childTrain: Lesson = {
  id: 'c1-maths-ch1-child-train',
  section: 'order',
  title: bi('Who is before me?', 'मेरे आगे कौन है?'),
  steps: [
    step(
      'line',
      bi(`Children make a train. ${FIRST_CHILD.name.en} is at the front.`, `बच्चे रेल बनाते हैं। ${FIRST_CHILD.name.hi} सबसे आगे है।`),
      d => {
        childTrainPicture(d, { names: true });
      },
      ['child', 'train', 'first'],
    ),
    step(
      'before-after',
      bi(`No one is before ${FIRST_CHILD.name.en}. ${SECOND_CHILD.name.en} is after ${FIRST_CHILD.name.en}.`, `${FIRST_CHILD.name.hi} के आगे कोई नहीं। ${SECOND_CHILD.name.hi} उसके पीछे है।`),
      d => {
        childTrainPicture(d, { names: true });
        d.text([childAt(0)[0] - 50, 70], bi('no one', 'कोई नहीं'), { size: 14, role: 'accent' });
        tick(d, [childAt(1)[0], 42]);
      },
      ['before', 'after'],
      pickWord(
        bi(`Who is after ${SECOND_CHILD.name.en}?`, `${SECOND_CHILD.name.hi} के पीछे कौन है?`),
        [THIRD_CHILD.name, FIRST_CHILD.name, bi('No one', 'कोई नहीं')],
        THIRD_CHILD.name,
        bi(`${THIRD_CHILD.name.en} stands just behind ${SECOND_CHILD.name.en}.`, `${THIRD_CHILD.name.hi}, ${SECOND_CHILD.name.hi} के ठीक पीछे है।`),
      ),
    ),
  ],
};

const groups: Lesson = {
  id: 'c1-maths-ch1-groups',
  section: 'groups',
  title: bi('Making groups', 'समूह बनाना'),
  steps: [
    step(
      'mixed',
      bi('Pebbles, leaves and chalk are all mixed up.', 'कंकड़, पत्तियाँ और चॉक सब मिल गए हैं।'),
      d => sortPicture(d, false),
      ['stone', 'leaf', 'chalk'],
    ),
    step(
      'sorted',
      bi('Put the same things together. Now there are 3 groups.', 'एक जैसी चीज़ें साथ रखो। अब 3 समूह हैं।'),
      d => sortPicture(d, true),
      ['group', 'same', 'sorting'],
      pickNumber(
        bi('How many leaves are in the leaf group?', 'पत्तियों के समूह में कितनी पत्तियाँ हैं?'),
        [leaves - 1, leaves, leaves + 1],
        leaves,
        bi(`Count the leaves: ${leaves}.`, `पत्तियाँ गिनो: ${leaves}।`),
      ),
    ),
    step(
      'by-shape',
      bi(`Suwali sorts buttons by shape: ${roundButtons} round, ${squareButtons} square.`, `सुआली ने बटन आकार से छाँटे: ${roundButtons} गोल, ${squareButtons} चौकोर।`),
      d => {
        buttonsPicture(d, 'shape');
      },
      ['button', 'shape', 'round', 'square'],
    ),
    step(
      'by-holes',
      bi('Now she sorts the same buttons by their holes.', 'अब उसने वही बटन छेदों से छाँटे।'),
      d => {
        buttonsPicture(d, 'holes');
      },
      ['button', 'group'],
      pickWord(
        bi('How are these buttons sorted?', 'ये बटन किस तरह छाँटे गए हैं?'),
        [bi('By holes', 'छेदों से'), bi('By shape', 'आकार से'), bi('By size', 'नाप से')],
        bi('By holes', 'छेदों से'),
        bi('One group has 2 holes. The other has 4 holes.', 'एक समूह में 2 छेद हैं। दूसरे में 4 छेद।'),
      ),
    ),
  ],
};

const rack: Lesson = {
  id: 'c1-maths-ch1-rack',
  section: 'groups',
  title: bi('Fill the rack', 'अलमारी सजाओ'),
  steps: [
    step(
      'bottom',
      bi(`Put ${RACK.bottom} books on the bottom shelf.`, `सबसे नीचे वाले खाने में ${RACK.bottom} किताबें रखो।`),
      d => rackPicture(d, { labels: true, bottom: true }),
      ['rack', 'shelf', 'bottom', 'book'],
    ),
    step(
      'top',
      bi(`Put ${RACK.top} ball on the top shelf.`, `सबसे ऊपर वाले खाने में ${RACK.top} गेंद रखो।`),
      d => {
        rackPicture(d, { labels: true, bottom: true, top: true });
        bigNumber(d, [64, 56], RACK.top);
        bigNumber(d, [64, 160], RACK.bottom);
      },
      ['rack', 'shelf', 'top', 'ball'],
      pickNumber(
        bi('How many things are on the bottom shelf?', 'सबसे नीचे वाले खाने में कितनी चीज़ें हैं?'),
        [RACK.top, RACK.bottom, RACK.top + RACK.bottom],
        RACK.bottom,
        bi(`${RACK.bottom} books are on the bottom shelf.`, `सबसे नीचे वाले खाने में ${RACK.bottom} किताबें हैं।`),
      ),
    ),
  ],
};

export const CHAPTER_1: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 1,
  topicId: 'class1.maths.1',
  title: chapterTitle(1, 'maths', 1),
  sections: [
    { id: 'where', title: bi('Where is it?', 'कहाँ है?'), ref: '1' },
    { id: 'order', title: bi('Before and after', 'आगे और पीछे'), ref: '1' },
    { id: 'groups', title: bi('Groups', 'समूह'), ref: '1' },
  ],
  lessons: [onUnder, inOut, aboveBelow, topBottom, train, childTrain, groups, rack],
};
