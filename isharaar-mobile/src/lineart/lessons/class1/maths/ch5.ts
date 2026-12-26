/**
 * Picture lessons for Class 1 Maths, chapter 5: How Many? (Addition and Subtraction of Single Digit Numbers)
 * (कितने? (एक अंक वाली संख्याओं का जोड़ और घटाव)). Book: Joyful Mathematics, aejm105.pdf / ahjm105.pdf.
 *
 * Two groups altogether, fingers and dice, beads and hops, adding two ways, pairs that make 8, addition stories, the
 * bus where one child steps out at each stop, how many are left, hidden dots and hopping back. Our own sentences
 * and drawings; numbers come from the book's examples, written once below.
 */
import { BANANA, bi, CHILD_FACE, COCONUT, LADDOO, MARBLE, PENCIL, pickNumber, pickWord, SHELL, TOP } from '@/lineart/gen/class1/maths/kit';
import {
  addPicture,
  beadsAddPicture,
  BUS_CHILDREN,
  busPicture,
  dicePicture,
  fingersPicture,
  hiddenDotsPicture,
  hopPicture,
  pairsWheelPicture,
  takeAwayPicture,
  twoWaysAddPicture,
} from '@/lineart/gen/class1/maths/pictures5';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The book's sums and differences, so the captions, pictures and checks share them. */
export const CH5 = {
  park: [4, 2],
  tops: [3, 1],
  ants: [3, 2],
  pencils: [4, 3],
  fingers: [4, 3],
  kishore: [2, 4],
  nitya: [3, 2],
  beads: [3, 4],
  hop: [4, 2],
  twoWays: [2, 3],
  shells: [4, 5],
  marbles: [3, 6],
  coconuts: [3, 4],
  frogs: [6, 2],
  bananas: [9, 6],
  laddoos: [7, 4],
  hidden: 3,
  hopBack: [9, 3],
  hopBack2: [7, 4],
} as const;

/** Number pairs that make 8 (from the book's wheel). */
export const PAIRS_OF_8: readonly (readonly [number, number])[] = [
  [7, 1],
  [1, 7],
  [5, 3],
  [3, 5],
  [2, 6],
  [6, 2],
];

const sum = (p: readonly [number, number]): number => p[0] + p[1];
const diff = (p: readonly [number, number]): number => p[0] - p[1];
const near = (n: number): number[] => [n - 1, n, n + 1];

const altogether: Lesson = {
  id: 'c1-maths-ch5-altogether',
  section: 'add',
  title: bi('How many altogether?', 'कुल कितने?'),
  steps: [
    step(
      'park',
      bi(`${CH5.park[0]} children play in the park. ${CH5.park[1]} more come. Now ${sum(CH5.park)} play.`, `पार्क में ${CH5.park[0]} बच्चे खेल रहे हैं। ${CH5.park[1]} और आते हैं। अब ${sum(CH5.park)} खेल रहे हैं।`),
      d => addPicture(d, CHILD_FACE, CH5.park[0], CH5.park[1], { join: true, total: true }),
      ['child', 'park', 'add'],
    ),
    step(
      'tops',
      bi(`${CH5.tops[0]} tops and ${CH5.tops[1]} top make ${sum(CH5.tops)} tops.`, `${CH5.tops[0]} लट्टू और ${CH5.tops[1]} लट्टू मिलकर ${sum(CH5.tops)} लट्टू।`),
      d => addPicture(d, TOP, CH5.tops[0], CH5.tops[1], { total: true }),
      ['spinning top', 'add'],
    ),
    step(
      'ants',
      bi(`${CH5.ants[0]} ants and ${CH5.ants[1]} ants. How many altogether?`, `${CH5.ants[0]} चींटियाँ और ${CH5.ants[1]} चींटियाँ। कुल कितनी?`),
      d => addPicture(d, 'ant', CH5.ants[0], CH5.ants[1], { total: true }),
      ['ant', 'total'],
      pickNumber(bi('How many ants altogether?', 'कुल कितनी चींटियाँ?'), near(sum(CH5.ants)), sum(CH5.ants), bi(`${CH5.ants[0]} and ${CH5.ants[1]} make ${sum(CH5.ants)}.`, `${CH5.ants[0]} और ${CH5.ants[1]} मिलकर ${sum(CH5.ants)}।`)),
    ),
    step(
      'pencils',
      bi(`${CH5.pencils[0]} pencils and ${CH5.pencils[1]} pencils. "+" means put together.`, `${CH5.pencils[0]} पेंसिलें और ${CH5.pencils[1]} पेंसिलें। "+" का मतलब है मिलाना।`),
      d => addPicture(d, PENCIL, CH5.pencils[0], CH5.pencils[1], { total: true }),
      ['pencil', 'add', 'equal'],
      pickNumber(bi(`${CH5.pencils[0]} + ${CH5.pencils[1]} = ?`, `${CH5.pencils[0]} + ${CH5.pencils[1]} = ?`), near(sum(CH5.pencils)), sum(CH5.pencils), bi(`Count on from ${CH5.pencils[0]}: 5, 6, 7.`, `${CH5.pencils[0]} से आगे गिनो: 5, 6, 7।`)),
    ),
  ],
};

const fingersDice: Lesson = {
  id: 'c1-maths-ch5-fingers-dice',
  section: 'add',
  title: bi('Fingers and dice', 'उँगलियाँ और पासे'),
  steps: [
    step(
      'fingers',
      bi(`${CH5.fingers[0]} fingers and ${CH5.fingers[1]} fingers. Count them all.`, `${CH5.fingers[0]} उँगलियाँ और ${CH5.fingers[1]} उँगलियाँ। सब गिनो।`),
      d => fingersPicture(d, CH5.fingers[0], CH5.fingers[1]),
      ['hand', 'add'],
      pickNumber(bi('How many fingers in all?', 'कुल कितनी उँगलियाँ?'), near(sum(CH5.fingers)), sum(CH5.fingers), bi(`${CH5.fingers[0]} + ${CH5.fingers[1]} = ${sum(CH5.fingers)}.`, `${CH5.fingers[0]} + ${CH5.fingers[1]} = ${sum(CH5.fingers)}।`)),
    ),
    step(
      'kishore',
      bi(`Kishore rolls two dice: ${CH5.kishore[0]} and ${CH5.kishore[1]}. He scores ${sum(CH5.kishore)}.`, `किशोर दो पासे फेंकता है: ${CH5.kishore[0]} और ${CH5.kishore[1]}। उसके ${sum(CH5.kishore)} हुए।`),
      d => dicePicture(d, CH5.kishore[0], CH5.kishore[1]),
      ['dice', 'add'],
    ),
    step(
      'nitya',
      bi(`Nitya rolls ${CH5.nitya[0]} and ${CH5.nitya[1]}. She scores ${sum(CH5.nitya)}. Who scores more?`, `नित्या के ${CH5.nitya[0]} और ${CH5.nitya[1]} आए। उसके ${sum(CH5.nitya)} हुए। किसके अधिक हैं?`),
      d => dicePicture(d, CH5.nitya[0], CH5.nitya[1]),
      ['dice', 'more'],
      pickWord(
        bi('Who scores more?', 'किसके अंक अधिक हैं?'),
        [bi('Kishore', 'किशोर'), bi('Nitya', 'नित्या')],
        sum(CH5.kishore) > sum(CH5.nitya) ? bi('Kishore', 'किशोर') : bi('Nitya', 'नित्या'),
        bi(`Kishore has ${sum(CH5.kishore)}, Nitya has ${sum(CH5.nitya)}.`, `किशोर के ${sum(CH5.kishore)}, नित्या के ${sum(CH5.nitya)}।`),
      ),
    ),
  ],
};

const beadsHop: Lesson = {
  id: 'c1-maths-ch5-beads-hop',
  section: 'add',
  title: bi('Beads and hops', 'मोती और कूद'),
  steps: [
    step(
      'beads',
      bi(`${CH5.beads[0]} gold beads and ${CH5.beads[1]} green beads on a string.`, `लड़ी में ${CH5.beads[0]} सुनहरे और ${CH5.beads[1]} हरे मोती।`),
      d => beadsAddPicture(d, CH5.beads[0], CH5.beads[1]),
      ['add'],
      pickNumber(bi('How many beads in all?', 'कुल कितने मोती?'), near(sum(CH5.beads)), sum(CH5.beads), bi(`${CH5.beads[0]} + ${CH5.beads[1]} = ${sum(CH5.beads)}.`, `${CH5.beads[0]} + ${CH5.beads[1]} = ${sum(CH5.beads)}।`)),
    ),
    step(
      'hop',
      bi(`Start at ${CH5.hop[0]}. Hop ${CH5.hop[1]} steps on. You land on ${sum(CH5.hop)}.`, `${CH5.hop[0]} से शुरू करो। ${CH5.hop[1]} कदम आगे कूदो। ${sum(CH5.hop)} पर पहुँचे।`),
      d => hopPicture(d, CH5.hop[0], CH5.hop[1]),
      ['jump', 'add'],
      pickNumber(bi(`Where do you land: ${CH5.hop[0]} + ${CH5.hop[1]}?`, `कहाँ पहुँचे: ${CH5.hop[0]} + ${CH5.hop[1]}?`), near(sum(CH5.hop)), sum(CH5.hop), bi(`From ${CH5.hop[0]}: 5, 6. You land on 6.`, `${CH5.hop[0]} से: 5, 6। तुम 6 पर पहुँचे।`)),
    ),
  ],
};

const ownWay: Lesson = {
  id: 'c1-maths-ch5-own-way',
  section: 'pairs',
  title: bi('Add in your own way', 'अपने तरीके से जोड़ो'),
  steps: [
    step(
      'two-ways',
      bi(`Abdul writes across. Rihana writes down. Both get ${sum(CH5.twoWays)}.`, `अब्दुल पंक्ति में लिखता है। रिहाना ऊपर-नीचे लिखती है। दोनों का जोड़ ${sum(CH5.twoWays)}।`),
      d => twoWaysAddPicture(d, CH5.twoWays[0], CH5.twoWays[1]),
      ['add', 'sum'],
    ),
    step(
      'wheel',
      bi('Many pairs make 8: 7 + 1, 5 + 3, 2 + 6 and more.', 'कई जोड़े 8 बनाते हैं: 7 + 1, 5 + 3, 2 + 6 और भी।'),
      d => pairsWheelPicture(d, 8, PAIRS_OF_8),
      ['pair', 'wheel', 'sum'],
      pickWord(
        bi('Which pair makes 8?', 'कौन-सा जोड़ा 8 बनाता है?'),
        [bi('4 + 3', '4 + 3'), bi('5 + 3', '5 + 3'), bi('6 + 1', '6 + 1')],
        bi('5 + 3', '5 + 3'),
        bi('5 + 3 = 8. The others make 7.', '5 + 3 = 8। बाक़ी 7 बनाते हैं।'),
      ),
    ),
  ],
};

const stories: Lesson = {
  id: 'c1-maths-ch5-stories',
  section: 'story',
  title: bi('Addition stories', 'जोड़ की कहानियाँ'),
  steps: [
    step(
      'shells',
      bi(`Raghav has ${CH5.shells[0]} shells. Sarita has ${CH5.shells[1]}. Together they have ${sum(CH5.shells)}.`, `राघव के पास ${CH5.shells[0]} शंख हैं। सरिता के पास ${CH5.shells[1]}। दोनों के पास ${sum(CH5.shells)}।`),
      d => addPicture(d, SHELL, CH5.shells[0], CH5.shells[1], { total: true, words: [bi('Raghav', 'राघव'), bi('Sarita', 'सरिता')] }),
      ['add', 'total'],
    ),
    step(
      'marbles',
      bi(`Ranjeet has ${CH5.marbles[0]} marbles. Meenakshi has ${CH5.marbles[1]}. How many in total?`, `रंजीत के पास ${CH5.marbles[0]} कंचे हैं। मीनाक्षी के पास ${CH5.marbles[1]}। कुल कितने?`),
      d => addPicture(d, MARBLE, CH5.marbles[0], CH5.marbles[1], { total: true, words: [bi('Ranjeet', 'रंजीत'), bi('Meenakshi', 'मीनाक्षी')] }),
      ['total'],
      pickNumber(bi('How many marbles in total?', 'कुल कितने कंचे?'), near(sum(CH5.marbles)), sum(CH5.marbles), bi(`${CH5.marbles[0]} + ${CH5.marbles[1]} = ${sum(CH5.marbles)}.`, `${CH5.marbles[0]} + ${CH5.marbles[1]} = ${sum(CH5.marbles)}।`)),
    ),
    step(
      'coconuts',
      bi(`One bag has ${CH5.coconuts[0]} coconuts. Another has ${CH5.coconuts[1]}.`, `एक थैले में ${CH5.coconuts[0]} नारियल हैं। दूसरे में ${CH5.coconuts[1]}।`),
      d => addPicture(d, COCONUT, CH5.coconuts[0], CH5.coconuts[1], { total: true }),
      ['coconut', 'bag'],
      pickNumber(bi('How many coconuts in all?', 'कुल कितने नारियल?'), near(sum(CH5.coconuts)), sum(CH5.coconuts), bi(`${CH5.coconuts[0]} + ${CH5.coconuts[1]} = ${sum(CH5.coconuts)}.`, `${CH5.coconuts[0]} + ${CH5.coconuts[1]} = ${sum(CH5.coconuts)}।`)),
    ),
  ],
};

const bus: Lesson = {
  id: 'c1-maths-ch5-bus',
  section: 'take',
  title: bi('Five children in a bus', 'बस में बैठे बच्चे पाँच'),
  steps: [
    step('five', bi(`${BUS_CHILDREN} children sit in a bus.`, `बस में ${BUS_CHILDREN} बच्चे बैठे हैं।`), d => busPicture(d, BUS_CHILDREN), ['bus', 'child', '5 five']),
    step(
      'first-stop',
      bi(`At the first stop, one child steps out. ${BUS_CHILDREN - 1} are left.`, `पहले स्टॉप पर एक बच्चा उतरता है। ${BUS_CHILDREN - 1} बचे।`),
      d => busPicture(d, BUS_CHILDREN, { getOff: 1 }),
      ['bus stop', 'subtract'],
      pickNumber(bi('How many are in the bus now?', 'अब बस में कितने हैं?'), [BUS_CHILDREN - 2, BUS_CHILDREN - 1, BUS_CHILDREN], BUS_CHILDREN - 1, bi(`${BUS_CHILDREN} − 1 = ${BUS_CHILDREN - 1}.`, `${BUS_CHILDREN} − 1 = ${BUS_CHILDREN - 1}।`)),
    ),
    step(
      'end',
      bi('One steps out at each stop. At the end, none are left: 0.', 'हर स्टॉप पर एक उतरता है। अंत में कोई नहीं बचा: 0।'),
      d => busPicture(d, 2, { getOff: 2 }),
      ['bus', 'zero'],
      pickNumber(bi('How many are in the bus at the end?', 'अंत में बस में कितने हैं?'), [0, 1, BUS_CHILDREN], 0, bi('All 5 stepped out, one at each stop.', 'पाँचों उतर गए, हर स्टॉप पर एक।')),
    ),
  ],
};

const left: Lesson = {
  id: 'c1-maths-ch5-how-many-left',
  section: 'take',
  title: bi('How many are left?', 'कितने बचे?'),
  steps: [
    step(
      'frogs',
      bi(`${CH5.frogs[0]} frogs. ${CH5.frogs[1]} jump away. ${diff(CH5.frogs)} are left.`, `${CH5.frogs[0]} मेंढक। ${CH5.frogs[1]} कूदकर चले गए। ${diff(CH5.frogs)} बचे।`),
      d => takeAwayPicture(d, 'frog', CH5.frogs[0], CH5.frogs[1], { result: true }),
      ['frog', 'jump', 'subtract'],
      pickNumber(bi('How many frogs are left?', 'कितने मेंढक बचे?'), near(diff(CH5.frogs)), diff(CH5.frogs), bi(`${CH5.frogs[0]} − ${CH5.frogs[1]} = ${diff(CH5.frogs)}.`, `${CH5.frogs[0]} − ${CH5.frogs[1]} = ${diff(CH5.frogs)}।`)),
    ),
    step(
      'bananas',
      bi(`${CH5.bananas[0]} bananas. ${CH5.bananas[1]} are taken away. "−" means take away.`, `${CH5.bananas[0]} केले। ${CH5.bananas[1]} ले लिए गए। "−" का मतलब है घटाना।`),
      d => takeAwayPicture(d, BANANA, CH5.bananas[0], CH5.bananas[1], { result: true }),
      ['banana', 'subtract'],
      pickNumber(bi('How many bananas are left?', 'कितने केले बचे?'), near(diff(CH5.bananas)), diff(CH5.bananas), bi(`${CH5.bananas[0]} − ${CH5.bananas[1]} = ${diff(CH5.bananas)}.`, `${CH5.bananas[0]} − ${CH5.bananas[1]} = ${diff(CH5.bananas)}।`)),
    ),
    step(
      'laddoos',
      bi(`${CH5.laddoos[0]} laddoos. ${CH5.laddoos[1]} are eaten. ${diff(CH5.laddoos)} are left.`, `${CH5.laddoos[0]} लड्डू। ${CH5.laddoos[1]} खा लिए। ${diff(CH5.laddoos)} बचे।`),
      d => takeAwayPicture(d, LADDOO, CH5.laddoos[0], CH5.laddoos[1], { result: true }),
      ['eat', 'subtract'],
    ),
  ],
};

const hidden: Lesson = {
  id: 'c1-maths-ch5-hidden-dots',
  section: 'take',
  title: bi('Hidden dots and hops back', 'छिपे बिंदु और पीछे कूद'),
  steps: [
    step(
      'hidden',
      bi(`A card has 10 dots. A cloth hides ${CH5.hidden}. We see ${10 - CH5.hidden}.`, `कार्ड पर 10 बिंदु हैं। कपड़ा ${CH5.hidden} छिपाता है। ${10 - CH5.hidden} दिखते हैं।`),
      d => hiddenDotsPicture(d, CH5.hidden, { result: true }),
      ['dot', 'subtract'],
      pickNumber(bi('How many dots can you see?', 'कितने बिंदु दिख रहे हैं?'), near(10 - CH5.hidden), 10 - CH5.hidden, bi(`10 dots, ${CH5.hidden} hidden: ${10 - CH5.hidden} seen.`, `10 बिंदु, ${CH5.hidden} छिपे: ${10 - CH5.hidden} दिखे।`)),
    ),
    step(
      'hop-back',
      bi(`Start at ${CH5.hopBack[0]}. Hop ${CH5.hopBack[1]} steps back. You land on ${diff(CH5.hopBack)}.`, `${CH5.hopBack[0]} से ${CH5.hopBack[1]} कदम पीछे कूदो। ${diff(CH5.hopBack)} पर पहुँचे।`),
      d => hopPicture(d, CH5.hopBack[0], CH5.hopBack[1], { back: true }),
      ['jump', 'subtract'],
    ),
    step(
      'hop-back-2',
      bi(`Now start at ${CH5.hopBack2[0]} and hop ${CH5.hopBack2[1]} steps back.`, `अब ${CH5.hopBack2[0]} से ${CH5.hopBack2[1]} कदम पीछे कूदो।`),
      d => hopPicture(d, CH5.hopBack2[0], CH5.hopBack2[1], { back: true }),
      ['jump', 'subtract'],
      pickNumber(bi(`${CH5.hopBack2[0]} − ${CH5.hopBack2[1]} = ?`, `${CH5.hopBack2[0]} − ${CH5.hopBack2[1]} = ?`), near(diff(CH5.hopBack2)), diff(CH5.hopBack2), bi(`From 7 back: 6, 5, 4, 3.`, `7 से पीछे: 6, 5, 4, 3।`)),
    ),
  ],
};

export const CHAPTER_5: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 5,
  topicId: 'class1.maths.5',
  title: chapterTitle(1, 'maths', 5),
  sections: [
    { id: 'add', title: bi('Adding', 'जोड़ना'), ref: '5' },
    { id: 'pairs', title: bi('Ways to add', 'जोड़ने के तरीके'), ref: '5' },
    { id: 'story', title: bi('Addition stories', 'जोड़ की कहानियाँ'), ref: '5' },
    { id: 'take', title: bi('Taking away', 'घटाना'), ref: '5' },
  ],
  lessons: [altogether, fingersDice, beadsHop, ownWay, stories, bus, left, hidden],
};
