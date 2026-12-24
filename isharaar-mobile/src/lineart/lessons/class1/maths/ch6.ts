/**
 * Picture lessons for Class 1 Maths, chapter 6: Vegetable Farm (Addition and Subtraction up to 20) (सब्ज़ियों की
 * खेती (20 तक के जोड़ और घटाव)). Book: Joyful Mathematics, aejm106.pdf / ahjm106.pdf.
 *
 * Rumi and Shami's baskets, counting on with a ginladi (bead frame), hops on a number strip, adding in your own way
 * (count on, or make 10 first), subtracting with ten frames, Anjali and Renu's hop and jump, and problem stories.
 * Our own sentences and drawings; numbers come from the book's examples, written once below.
 */
import { BANGLE, bi, CARROT, LADDOO, pickNumber, pickWord, RADISH, TOFFEE, TOMATO } from '@/lineart/gen/class1/maths/kit';
import { addPicture, takeAwayPicture } from '@/lineart/gen/class1/maths/pictures5';
import { framesTakeAwayPicture, ginladiPicture, makeTenFirstPicture, potterPicture, seatsPicture, stripHopsPicture } from '@/lineart/gen/class1/maths/pictures6';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

/** The book's numbers for this chapter. */
export const CH6 = {
  tomatoes: [7, 5],
  carrots: [9, 4],
  radishes: [8, 8],
  ginladi: [12, 4],
  ginladi2: [13, 4],
  hop: [8, 5],
  sapna: [12, 6],
  laddoos: [8, 6],
  bangles: [12, 6],
  subtract: [15, 9],
  subtract2: [14, 7],
  zero: [15, 0],
  anjali: [6, 2],
  renu: [15, 7],
  potter: [9, 5, 7],
  seats: [18, 9],
  toffees: [14, 6],
} as const;

const near = (n: number): number[] => [n - 1, n, n + 1];
const add = (p: readonly [number, number]): number => p[0] + p[1];
const sub = (p: readonly [number, number]): number => p[0] - p[1];

const baskets: Lesson = {
  id: 'c1-maths-ch6-baskets',
  section: 'add',
  title: bi("Rumi and Shami's baskets", 'रूमी और शमी की टोकरियाँ'),
  steps: [
    step(
      'tomatoes',
      bi(`Rumi picks ${CH6.tomatoes[0]} tomatoes. Shami picks ${CH6.tomatoes[1]}. Together: ${add(CH6.tomatoes)}.`, `रूमी ने ${CH6.tomatoes[0]} टमाटर तोड़े। शमी ने ${CH6.tomatoes[1]}। दोनों के: ${add(CH6.tomatoes)}।`),
      d => addPicture(d, TOMATO, CH6.tomatoes[0], CH6.tomatoes[1], { total: true, words: [bi('Rumi', 'रूमी'), bi('Shami', 'शमी')] }),
      ['tomato', 'basket', 'add'],
    ),
    step(
      'carrots',
      bi(`${CH6.carrots[0]} carrots in one basket, ${CH6.carrots[1]} in the other.`, `एक टोकरी में ${CH6.carrots[0]} गाजर, दूसरी में ${CH6.carrots[1]}।`),
      d => addPicture(d, CARROT, CH6.carrots[0], CH6.carrots[1], { total: true }),
      ['carrot', 'basket'],
      pickNumber(bi(`${CH6.carrots[0]} + ${CH6.carrots[1]} = ?`, `${CH6.carrots[0]} + ${CH6.carrots[1]} = ?`), near(add(CH6.carrots)), add(CH6.carrots), bi(`Count on from 9: 10, 11, 12, 13.`, `9 से आगे गिनो: 10, 11, 12, 13।`)),
    ),
    step(
      'radishes',
      bi(`${CH6.radishes[0]} radishes and ${CH6.radishes[1]} radishes.`, `${CH6.radishes[0]} मूली और ${CH6.radishes[1]} मूली।`),
      d => addPicture(d, RADISH, CH6.radishes[0], CH6.radishes[1], { total: true }),
      ['radish', 'vegetables'],
      pickNumber(bi('How many radishes in all?', 'कुल कितनी मूली?'), near(add(CH6.radishes)), add(CH6.radishes), bi('8 + 8 = 16.', '8 + 8 = 16।')),
    ),
  ],
};

const ginladi: Lesson = {
  id: 'c1-maths-ch6-ginladi',
  section: 'add',
  title: bi('Count on with a ginladi', 'गिनलड़ी पर आगे गिनो'),
  steps: [
    step(
      'twelve-four',
      bi(`Start with ${CH6.ginladi[0]} beads. Count on ${CH6.ginladi[1]} more: 13, 14, 15, 16.`, `${CH6.ginladi[0]} मोतियों से शुरू करो। ${CH6.ginladi[1]} और गिनो: 13, 14, 15, 16।`),
      d => ginladiPicture(d, CH6.ginladi[0], CH6.ginladi[1]),
      ['abacus', 'add'],
    ),
    step(
      'thirteen-four',
      bi(`Now ${CH6.ginladi2[0]} + ${CH6.ginladi2[1]}. Start at ${CH6.ginladi2[0]} and count on.`, `अब ${CH6.ginladi2[0]} + ${CH6.ginladi2[1]}। ${CH6.ginladi2[0]} से आगे गिनो।`),
      d => ginladiPicture(d, CH6.ginladi2[0], CH6.ginladi2[1]),
      ['abacus', 'add'],
      pickNumber(bi(`${CH6.ginladi2[0]} + ${CH6.ginladi2[1]} = ?`, `${CH6.ginladi2[0]} + ${CH6.ginladi2[1]} = ?`), near(add(CH6.ginladi2)), add(CH6.ginladi2), bi('14, 15, 16, 17: you stop at 17.', '14, 15, 16, 17: 17 पर रुके।')),
    ),
    step(
      'hop',
      bi(`Hop on a strip: start at ${CH6.hop[0]}, hop ${CH6.hop[1]}. You land on ${add(CH6.hop)}.`, `पट्टी पर ${CH6.hop[0]} से ${CH6.hop[1]} कदम कूदो। ${add(CH6.hop)} पर पहुँचे।`),
      d => stripHopsPicture(d, 5, 16, [{ from: CH6.hop[0], steps: CH6.hop[1] }], { sums: true }),
      ['add'],
      pickNumber(bi(`Where do you land: ${CH6.hop[0]} + ${CH6.hop[1]}?`, `कहाँ पहुँचे: ${CH6.hop[0]} + ${CH6.hop[1]}?`), near(add(CH6.hop)), add(CH6.hop), bi('9, 10, 11, 12, 13.', '9, 10, 11, 12, 13।')),
    ),
  ],
};

const ownWay: Lesson = {
  id: 'c1-maths-ch6-own-way',
  section: 'add',
  title: bi('Add in your own way', 'अपने तरीके से जोड़ो'),
  steps: [
    step(
      'sapna',
      bi(`Sapna has ${CH6.sapna[0]} pencils, Gauri has ${CH6.sapna[1]}. Sapna counts on: 13 ... 18.`, `सपना के पास ${CH6.sapna[0]} पेंसिलें, गौरी के पास ${CH6.sapna[1]}। सपना आगे गिनती है: 13 ... 18।`),
      d => ginladiPicture(d, CH6.sapna[0], CH6.sapna[1]),
      ['pencil', 'add'],
    ),
    step(
      'gauri',
      bi('Gauri makes 10 first: 12 + 6 is 10 + 2 + 6, so 10 + 8 = 18.', 'गौरी पहले 10 बनाती है: 12 + 6 = 10 + 2 + 6, यानी 10 + 8 = 18।'),
      d => makeTenFirstPicture(d, CH6.sapna[0], CH6.sapna[1]),
      ['add', '10 ten'],
      pickWord(
        bi('12 + 6 is the same as ...', '12 + 6 किसके बराबर है?'),
        [bi('10 + 8', '10 + 8'), bi('10 + 6', '10 + 6'), bi('12 + 8', '12 + 8')],
        bi('10 + 8', '10 + 8'),
        bi('12 is 10 and 2. 2 and 6 make 8.', '12 में 10 और 2। 2 और 6 मिलकर 8।'),
      ),
    ),
    step(
      'laddoos',
      bi(`Aman has ${CH6.laddoos[0]} laddoos. Charanjeet brings ${CH6.laddoos[1]}.`, `अमन के पास ${CH6.laddoos[0]} लड्डू हैं। चरनजीत ${CH6.laddoos[1]} लाया।`),
      d => addPicture(d, LADDOO, CH6.laddoos[0], CH6.laddoos[1], { total: true, words: [bi('Aman', 'अमन'), bi('Charanjeet', 'चरनजीत')] }),
      ['sweets', 'add'],
      pickNumber(bi('How many laddoos in all?', 'कुल कितने लड्डू?'), near(add(CH6.laddoos)), add(CH6.laddoos), bi(`${CH6.laddoos[0]} + ${CH6.laddoos[1]} = ${add(CH6.laddoos)}.`, `${CH6.laddoos[0]} + ${CH6.laddoos[1]} = ${add(CH6.laddoos)}।`)),
    ),
    step(
      'bangles',
      bi(`Sheena has ${CH6.bangles[0]} bangles. Her sister gives her ${CH6.bangles[1]} more.`, `शीना के पास ${CH6.bangles[0]} चूड़ियाँ हैं। बहन ने ${CH6.bangles[1]} और दीं।`),
      d => addPicture(d, BANGLE, CH6.bangles[0], CH6.bangles[1], { total: true }),
      ['bangle', 'sister'],
      pickNumber(bi('How many bangles does Sheena have now?', 'अब शीना के पास कितनी चूड़ियाँ हैं?'), near(add(CH6.bangles)), add(CH6.bangles), bi(`${CH6.bangles[0]} + ${CH6.bangles[1]} = ${add(CH6.bangles)}.`, `${CH6.bangles[0]} + ${CH6.bangles[1]} = ${add(CH6.bangles)}।`)),
    ),
  ],
};

const subtract: Lesson = {
  id: 'c1-maths-ch6-subtract',
  section: 'take',
  title: bi('Take away up to 20', '20 तक घटाओ'),
  steps: [
    step(
      'fifteen-nine',
      bi(`${CH6.subtract[0]} counters. Cross out ${CH6.subtract[1]}. ${sub(CH6.subtract)} are left.`, `${CH6.subtract[0]} गोटियाँ। ${CH6.subtract[1]} काटो। ${sub(CH6.subtract)} बचीं।`),
      d => framesTakeAwayPicture(d, CH6.subtract[0], CH6.subtract[1], { result: true }),
      ['subtract'],
    ),
    step(
      'fourteen-seven',
      bi(`${CH6.subtract2[0]} − ${CH6.subtract2[1]}: cross out ${CH6.subtract2[1]} and count the rest.`, `${CH6.subtract2[0]} − ${CH6.subtract2[1]}: ${CH6.subtract2[1]} काटो और बाक़ी गिनो।`),
      d => framesTakeAwayPicture(d, CH6.subtract2[0], CH6.subtract2[1], { result: true }),
      ['subtract'],
      pickNumber(bi(`${CH6.subtract2[0]} − ${CH6.subtract2[1]} = ?`, `${CH6.subtract2[0]} − ${CH6.subtract2[1]} = ?`), near(sub(CH6.subtract2)), sub(CH6.subtract2), bi('7 and 7 make 14, so 14 − 7 = 7.', '7 और 7 मिलकर 14, इसलिए 14 − 7 = 7।')),
    ),
    step(
      'zero',
      bi(`${CH6.zero[0]} − 0: take away nothing. All ${CH6.zero[0]} stay.`, `${CH6.zero[0]} − 0: कुछ नहीं घटाया। सारी ${CH6.zero[0]} रहीं।`),
      d => framesTakeAwayPicture(d, CH6.zero[0], CH6.zero[1], { result: true }),
      ['subtract', 'zero'],
      pickNumber(bi(`${CH6.zero[0]} − 0 = ?`, `${CH6.zero[0]} − 0 = ?`), [0, CH6.zero[0], CH6.zero[0] - 1], CH6.zero[0], bi('Taking away 0 changes nothing.', '0 घटाने से कुछ नहीं बदलता।')),
    ),
  ],
};

const hopJump: Lesson = {
  id: 'c1-maths-ch6-hop-jump',
  section: 'take',
  title: bi('Hop and jump', 'कूदो और छलाँग लगाओ'),
  steps: [
    step(
      'anjali',
      bi(`Anjali starts at ${CH6.anjali[0]} and jumps ${CH6.anjali[1]} ahead. She lands on ${add(CH6.anjali)}.`, `अंजलि ${CH6.anjali[0]} से ${CH6.anjali[1]} कदम आगे कूदती है। वह ${add(CH6.anjali)} पर पहुँचती है।`),
      d => stripHopsPicture(d, 4, 16, [{ from: CH6.anjali[0], steps: CH6.anjali[1] }], { sums: true }),
      ['jump', 'add'],
    ),
    step(
      'renu',
      bi(`Renu starts at ${CH6.renu[0]} and jumps ${CH6.renu[1]} back. They meet at the same place.`, `रेनु ${CH6.renu[0]} से ${CH6.renu[1]} कदम पीछे कूदती है। दोनों एक ही जगह पहुँचती हैं।`),
      d => stripHopsPicture(d, 4, 16, [{ from: CH6.anjali[0], steps: CH6.anjali[1] }, { from: CH6.renu[0], steps: CH6.renu[1], back: true }], { sums: true }),
      ['jump', 'back', 'same'],
      pickNumber(bi('Where do both girls land?', 'दोनों लड़कियाँ कहाँ पहुँचीं?'), near(add(CH6.anjali)), add(CH6.anjali), bi(`6 + 2 = 8 and 15 − 7 = 8.`, `6 + 2 = 8 और 15 − 7 = 8।`)),
    ),
  ],
};

const stories: Lesson = {
  id: 'c1-maths-ch6-stories',
  section: 'story',
  title: bi('Problem stories', 'सवालों की कहानियाँ'),
  steps: [
    step(
      'potter',
      bi(`A potter has ${CH6.potter[0]} diyas. He sells ${CH6.potter[1]}, then makes ${CH6.potter[2]} more.`, `कुम्हार के पास ${CH6.potter[0]} दीये हैं। वह ${CH6.potter[1]} बेचता है, फिर ${CH6.potter[2]} और बनाता है।`),
      d => potterPicture(d, CH6.potter[0], CH6.potter[1], CH6.potter[2]),
      ['lamp', 'sell'],
      pickNumber(
        bi('How many diyas does he have now?', 'अब उसके पास कितने दीये हैं?'),
        near(CH6.potter[0] - CH6.potter[1] + CH6.potter[2]),
        CH6.potter[0] - CH6.potter[1] + CH6.potter[2],
        bi('9 − 5 = 4, then 4 + 7 = 11.', '9 − 5 = 4, फिर 4 + 7 = 11।'),
      ),
    ),
    step(
      'seats',
      bi(`A bus has ${CH6.seats[0]} seats. ${CH6.seats[1]} children sit. How many more can sit?`, `बस में ${CH6.seats[0]} सीटें हैं। ${CH6.seats[1]} बच्चे बैठे हैं। कितने और बैठ सकते हैं?`),
      d => seatsPicture(d, CH6.seats[0], CH6.seats[1]),
      ['bus', 'seat'],
      pickNumber(bi('How many more children can sit?', 'कितने और बच्चे बैठ सकते हैं?'), near(sub(CH6.seats)), sub(CH6.seats), bi(`${CH6.seats[1]} seats are empty: 18 − 9 = 9.`, `${CH6.seats[1]} सीटें ख़ाली हैं: 18 − 9 = 9।`)),
    ),
    step(
      'toffees',
      bi(`Kuljeet has ${CH6.toffees[0]} toffees. She shares some. ${CH6.toffees[1]} are left.`, `कुलजीत के पास ${CH6.toffees[0]} टॉफ़ियाँ हैं। उसने कुछ बाँटीं। ${CH6.toffees[1]} बचीं।`),
      d => takeAwayPicture(d, TOFFEE, CH6.toffees[0], CH6.toffees[0] - CH6.toffees[1], { result: true }),
      ['toffee', 'share'],
      pickNumber(bi('How many toffees did she share?', 'उसने कितनी टॉफ़ियाँ बाँटीं?'), near(CH6.toffees[0] - CH6.toffees[1]), CH6.toffees[0] - CH6.toffees[1], bi('14 − 6 = 8. Check: 6 + 8 = 14.', '14 − 6 = 8। जाँचो: 6 + 8 = 14।')),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 6,
  topicId: 'class1.maths.6',
  title: chapterTitle(1, 'maths', 6),
  sections: [
    { id: 'add', title: bi('Adding up to 20', '20 तक जोड़ना'), ref: '6' },
    { id: 'take', title: bi('Taking away', 'घटाना'), ref: '6' },
    { id: 'story', title: bi('Problem stories', 'सवालों की कहानियाँ'), ref: '6' },
  ],
  lessons: [baskets, ginladi, ownWay, subtract, hopJump, stories],
};
