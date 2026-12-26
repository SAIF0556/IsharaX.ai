/**
 * Picture lessons for Class 1 Maths, chapter 4: Making 10 (Numbers 10 to 20) (10 बनाएँ (10 से 20 तक की संख्याएँ)).
 * Book: Joyful Mathematics, aejm104.pdf / ahjm104.pdf.
 *
 * Dots seen at a glance, zero (Gola monkey's buttons, birds that fly away, no sun at night), 9 and 1 more is 10,
 * bead strings and ten frames, number pairs of 5 and 10, numbers 11 to 20 as "10 and some more", and comparing
 * numbers up to 20 on a number line. Our own sentences and drawings; numbers come from pictures4.ts.
 */
import { bi, pickNumber, pickWord } from '@/lineart/gen/class1/maths/kit';
import { stonesPicture } from '@/lineart/gen/class1/maths/pictures3';
import {
  beadStringPicture,
  BIG_TO_SMALL,
  BIGGEST_ROWS,
  birdsAwayPicture,
  BOX_HOLDS,
  BRANCH_BIRDS,
  bundlePicture,
  countBackPicture,
  DIYAS,
  diyasPicture,
  flashPicture,
  FRAME_BUTTONS,
  FRAME_NUMBERS,
  GOLA_BUTTONS,
  golaPicture,
  ladybirdPicture,
  lineMarksPicture,
  nightPicture,
  nineAndOnePicture,
  orangesPicture,
  pairOfTenPicture,
  PAW_ROWS,
  SMALLEST_ROWS,
  splitTenPicture,
  stickPairPicture,
  tenFingersPicture,
  tenFramePicture,
  twoDesignsPicture,
  twoFramesPicture,
} from '@/lineart/gen/class1/maths/pictures4';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

const TEEN_NAME: Record<number, string> = {
  10: '10 ten',
  11: '11 eleven',
  12: '12 twelve',
  13: '13 thirteen',
  14: '14 fourteen',
  15: '15 fifteen',
  16: '16 sixteen',
  17: '17 seventeen',
  18: '18 eighteen',
  19: '19 nineteen',
  20: '20 twenty',
};
const teenTerm = (n: number): string[] => (TEEN_NAME[n] ? [TEEN_NAME[n] ?? ''] : []);

const LADYBIRD_DOTS = 4;
const FLASH_DOTS = 5;
const DESIGN_DOTS = 6;
const BEADS_ON = 6;
const [frameA = 3] = FRAME_BUTTONS;
const PAIR_OF_TEN = 4;
const SPLIT_TEN = 7;
const LOOSE_A = 2;
const LOOSE_B = 6;
const [frameNumber = 14] = FRAME_NUMBERS;
const BUNDLE_LOOSE = 7;
const [smallRow = [8, 12, 6]] = SMALLEST_ROWS;
const [bigRow = [16, 19, 11]] = BIGGEST_ROWS;
const [paw = { row: [], answers: [] }] = PAW_ROWS;
const smallest = Math.min(...smallRow);
const biggest = Math.max(...bigRow);
const bigToSmall = [...BIG_TO_SMALL].sort((a, b) => b - a);
const pawText = paw.row.map(v => (v === null ? '?' : String(v))).join(', ');
const pawAnswer = paw.answers.join(' and ');
const pawAnswerHi = paw.answers.join(' और ');

const quickLook: Lesson = {
  id: 'c1-maths-ch4-quick-look',
  section: 'dots',
  title: bi('Dots at a glance', 'एक नज़र में बिंदु'),
  steps: [
    step(
      'ladybird',
      bi(`This bug has dots on its back. Count them: ${LADYBIRD_DOTS}.`, `इस कीड़े की पीठ पर बिंदु हैं। गिनो: ${LADYBIRD_DOTS}।`),
      d => ladybirdPicture(d, LADYBIRD_DOTS),
      ['ladybird', 'dot'],
      pickNumber(bi('How many dots does the bug have?', 'कीड़े पर कितने बिंदु हैं?'), [3, 4, 5], LADYBIRD_DOTS, bi('Two dots on each side: 4.', 'दोनों ओर 2-2 बिंदु: 4।')),
    ),
    step(
      'flash',
      bi('Look fast! The dots hide soon. Say the number without counting.', 'जल्दी देखो! बिंदु छिप जाएँगे। बिना गिने संख्या बताओ।'),
      d => flashPicture(d, FLASH_DOTS),
      ['dot', 'number'],
      pickNumber(bi('How many dots did you see?', 'तुमने कितने बिंदु देखे?'), [4, 5, 6], FLASH_DOTS, bi('4 corners and 1 in the middle: 5.', '4 कोनों पर और 1 बीच में: 5।')),
    ),
    step(
      'designs',
      bi(`${DESIGN_DOTS} dots in two designs. Both show ${DESIGN_DOTS}.`, `${DESIGN_DOTS} बिंदु, दो डिज़ाइन में। दोनों ${DESIGN_DOTS} दिखाते हैं।`),
      d => twoDesignsPicture(d, DESIGN_DOTS),
      ['dot', 'pattern', 'same'],
    ),
  ],
};

const buttons: Lesson = {
  id: 'c1-maths-ch4-vanishing-buttons',
  section: 'zero',
  title: bi('Vanishing buttons', 'टूटते बटन'),
  steps: [
    step(
      'four',
      bi(`Gola monkey's shirt has ${GOLA_BUTTONS} buttons. He eats lots of bananas.`, `गोला बंदर की कमीज़ पर ${GOLA_BUTTONS} बटन हैं। वह खूब केले खाता है।`),
      d => golaPicture(d, GOLA_BUTTONS),
      ['monkey', 'shirt', 'button', 'banana'],
    ),
    step(
      'pop',
      bi(`Pop! One button rolls away. ${GOLA_BUTTONS - 1} are left.`, `एक बटन टूटकर लुढ़क गया। ${GOLA_BUTTONS - 1} बचे।`),
      d => golaPicture(d, GOLA_BUTTONS, { lose: 1 }),
      ['button'],
      pickNumber(
        bi('How many buttons are left?', 'कितने बटन बचे?'),
        [GOLA_BUTTONS - 2, GOLA_BUTTONS - 1, GOLA_BUTTONS],
        GOLA_BUTTONS - 1,
        bi(`${GOLA_BUTTONS} buttons, 1 rolls away: ${GOLA_BUTTONS - 1}.`, `${GOLA_BUTTONS} बटन, 1 लुढ़क गया: ${GOLA_BUTTONS - 1}।`),
      ),
    ),
    step(
      'one',
      bi('He keeps eating. The buttons go one by one. Now 1 is left.', 'वह खाता रहा। बटन एक-एक करके टूटे। अब 1 बचा।'),
      d => golaPicture(d, GOLA_BUTTONS - 1, { lose: GOLA_BUTTONS - 2 }),
      ['button', 'eat'],
    ),
    step(
      'zero',
      bi('The last button goes. No buttons are left. We write 0, zero.', 'आख़िरी बटन भी गया। कोई बटन नहीं बचा। हम लिखते हैं 0, शून्य।'),
      d => golaPicture(d, 1, { lose: 1 }),
      ['zero', 'button'],
      pickNumber(bi('How many buttons are on the shirt now?', 'अब कमीज़ पर कितने बटन हैं?'), [0, 1, GOLA_BUTTONS], 0, bi('None are left. None is 0.', 'कोई नहीं बचा। कोई नहीं मतलब 0।')),
    ),
  ],
};

const zero: Lesson = {
  id: 'c1-maths-ch4-zero',
  section: 'zero',
  title: bi('Zero is a number', 'शून्य भी एक संख्या है'),
  steps: [
    step(
      'birds',
      bi(`${BRANCH_BIRDS} birds sit on a branch. They fly away: ${BRANCH_BIRDS}, 2, 1, 0.`, `टहनी पर ${BRANCH_BIRDS} चिड़ियाँ हैं। वे उड़ जाती हैं: ${BRANCH_BIRDS}, 2, 1, 0।`),
      d => birdsAwayPicture(d),
      ['birds', 'branch', 'zero'],
      pickNumber(bi('How many birds are on the branch at the end?', 'अंत में टहनी पर कितनी चिड़ियाँ हैं?'), [0, 1, BRANCH_BIRDS], 0, bi('All of them flew away: 0.', 'सब उड़ गईं: 0।')),
    ),
    step(
      'night',
      bi('At night we see the moon and stars. We see 0 suns.', 'रात में चाँद और तारे दिखते हैं। सूरज 0 दिखते हैं।'),
      d => nightPicture(d),
      ['night', 'moon', 'sun', 'zero'],
      pickNumber(bi('How many suns do you see at night?', 'रात में कितने सूरज दिखते हैं?'), [0, 1, 2], 0, bi('The sun is not in the night sky.', 'रात के आसमान में सूरज नहीं होता।')),
    ),
    step(
      'count-back',
      bi('Count back: 9, 8, 7 ... 2, 1, 0. Zero comes before 1.', 'उल्टी गिनती: 9, 8, 7 ... 2, 1, 0। शून्य 1 से पहले आता है।'),
      d => countBackPicture(d, 9),
      ['zero', 'before'],
      pickNumber(bi('Which number comes just before 1?', '1 से ठीक पहले कौन-सी संख्या आती है?'), [0, 2, 10], 0, bi('Counting back: 2, 1, 0.', 'उल्टी गिनती: 2, 1, 0।')),
    ),
  ],
};

const birthday: Lesson = {
  id: 'c1-maths-ch4-tenth-birthday',
  section: 'ten',
  title: bi('9 and 1 more is 10', '9 और 1 मिलकर 10'),
  steps: [
    step(
      'nine-one',
      bi('Aastha was 9. One more year, and now she is 10. 9 and 1 more is 10.', 'आस्था 9 साल की थी। 1 साल बाद वह 10 की हो गई। 9 और 1 मिलकर 10।'),
      d => nineAndOnePicture(d),
      ['birthday', ...teenTerm(10)],
    ),
    step(
      'diyas',
      bi('She lights diyas on her birthday. Count them.', 'उसने जन्मदिन पर दीये जलाए। गिनो।'),
      d => diyasPicture(d, DIYAS, { numbers: true }),
      ['lamp', 'birthday'],
      pickNumber(bi('How many diyas did Aastha light?', 'आस्था ने कितने दीये जलाए?'), [DIYAS - 1, DIYAS, DIYAS + 1], DIYAS, bi('One diya for each year: 10.', 'हर साल का एक दीया: 10।')),
    ),
    step('fingers', bi('Two hands have 10 fingers. 5 and 5 make 10.', 'दो हाथों में 10 उँगलियाँ। 5 और 5 मिलकर 10।'), d => tenFingersPicture(d), ['hand', ...teenTerm(10)]),
  ],
};

const makeTen: Lesson = {
  id: 'c1-maths-ch4-make-ten',
  section: 'ten',
  title: bi('Make 10', '10 बनाओ'),
  steps: [
    step(
      'beads',
      bi(`A string has ${BEADS_ON} beads. Add more to make 10.`, `लड़ी में ${BEADS_ON} मोती हैं। 10 बनाने के लिए और डालो।`),
      d => beadStringPicture(d, BEADS_ON),
      [...teenTerm(10)],
      pickNumber(
        bi(`${BEADS_ON} beads. How many more make 10?`, `${BEADS_ON} मोती। 10 के लिए कितने और?`),
        [10 - BEADS_ON - 1, 10 - BEADS_ON, 10 - BEADS_ON + 1],
        10 - BEADS_ON,
        bi(`Count on from ${BEADS_ON} to 10: ${10 - BEADS_ON} more.`, `${BEADS_ON} से 10 तक आगे गिनो: ${10 - BEADS_ON} और।`),
      ),
    ),
    step(
      'frame',
      bi(`A ten frame has 10 boxes. ${frameA} have buttons.`, `दस के फ़्रेम में 10 खाने हैं। ${frameA} में बटन हैं।`),
      d => tenFramePicture(d, frameA),
      ['button', 'box'],
      pickNumber(
        bi('How many empty boxes are there?', 'कितने खाने ख़ाली हैं?'),
        [10 - frameA - 1, 10 - frameA, 10 - frameA + 1],
        10 - frameA,
        bi(`10 boxes, ${frameA} are full: ${10 - frameA} are empty.`, `10 खाने, ${frameA} भरे: ${10 - frameA} ख़ाली।`),
      ),
    ),
    step(
      'fill',
      bi(`Fill the frame: ${frameA} and ${10 - frameA} make 10.`, `फ़्रेम भरो: ${frameA} और ${10 - frameA} मिलकर 10।`),
      d => tenFramePicture(d, frameA, { fill: true }),
      ['button', ...teenTerm(10)],
    ),
  ],
};

const pairsOfFive: Lesson = {
  id: 'c1-maths-ch4-pairs-of-five',
  section: 'pairs',
  title: bi('Pairs that make 5', '5 के जोड़े'),
  steps: [
    step('one-four', bi('A stick splits 5 stones: 1 and 4.', 'छड़ी 5 कंकड़ बाँटती है: 1 और 4।'), d => stickPairPicture(d, 1), ['stick', 'stone', 'pair']),
    step(
      'two-three',
      bi('Move the stick: 2 and 3. Still 5 stones.', 'छड़ी खिसकाओ: 2 और 3। कंकड़ अब भी 5।'),
      d => stickPairPicture(d, 2),
      ['stick', 'pair'],
      pickNumber(bi('2 and how many make 5?', '2 और कितने मिलकर 5?'), [2, 3, 4], 3, bi('2 on one side, 3 on the other: 5 stones.', 'एक ओर 2, दूसरी ओर 3: 5 कंकड़।')),
    ),
    step(
      'four-one',
      bi('Move it again: 4 and 1. Then 5 and 0.', 'फिर खिसकाओ: 4 और 1। फिर 5 और 0।'),
      d => stickPairPicture(d, 4),
      ['pair'],
      pickNumber(bi('4 and how many make 5?', '4 और कितने मिलकर 5?'), [0, 1, 2], 1, bi('4 and 1 make 5.', '4 और 1 मिलकर 5।')),
    ),
  ],
};

const pairsOfTen: Lesson = {
  id: 'c1-maths-ch4-pairs-of-ten',
  section: 'pairs',
  title: bi('Pairs that make 10', '10 के जोड़े'),
  steps: [
    step(
      'fingers',
      bi(`One child shows ${PAIR_OF_TEN} fingers. A friend shows the other ${10 - PAIR_OF_TEN}.`, `एक बच्चा ${PAIR_OF_TEN} उँगलियाँ दिखाता है। मित्र बाक़ी ${10 - PAIR_OF_TEN} दिखाता है।`),
      d => pairOfTenPicture(d, PAIR_OF_TEN),
      ['hand', 'friend', 'pair'],
      pickNumber(
        bi(`${PAIR_OF_TEN} and how many make 10?`, `${PAIR_OF_TEN} और कितने मिलकर 10?`),
        [10 - PAIR_OF_TEN - 1, 10 - PAIR_OF_TEN, 10 - PAIR_OF_TEN + 1],
        10 - PAIR_OF_TEN,
        bi(`${PAIR_OF_TEN} fingers up, ${10 - PAIR_OF_TEN} folded: 10 in all.`, `${PAIR_OF_TEN} खुली, ${10 - PAIR_OF_TEN} बंद: कुल 10।`),
      ),
    ),
    step(
      'frame',
      bi(`${SPLIT_TEN} gold and ${10 - SPLIT_TEN} green fill a ten frame.`, `${SPLIT_TEN} सुनहरे और ${10 - SPLIT_TEN} हरे मिलकर फ़्रेम भरते हैं।`),
      d => splitTenPicture(d, SPLIT_TEN),
      ['pair', ...teenTerm(10)],
      pickNumber(
        bi(`${SPLIT_TEN} and how many make 10?`, `${SPLIT_TEN} और कितने मिलकर 10?`),
        [10 - SPLIT_TEN - 1, 10 - SPLIT_TEN, 10 - SPLIT_TEN + 1],
        10 - SPLIT_TEN,
        bi(`${10 - SPLIT_TEN} boxes are left after ${SPLIT_TEN}.`, `${SPLIT_TEN} के बाद ${10 - SPLIT_TEN} खाने बचते हैं।`),
      ),
    ),
  ],
};

const oranges: Lesson = {
  id: 'c1-maths-ch4-oranges',
  section: 'teens',
  title: bi('10 and some more', '10 और कुछ और'),
  steps: [
    step('box', bi(`Simran packs oranges. A box holds ${BOX_HOLDS}.`, `सिमरन संतरे रखती है। एक डिब्बे में ${BOX_HOLDS} आते हैं।`), d => orangesPicture(d, 1, 0), ['orange', 'box', ...teenTerm(10)]),
    step(
      'twelve',
      bi(`A full box and ${LOOSE_A} more. 10 and ${LOOSE_A} is ${10 + LOOSE_A}.`, `एक भरा डिब्बा और ${LOOSE_A}। 10 और ${LOOSE_A} मिलकर ${10 + LOOSE_A}।`),
      d => orangesPicture(d, 1, LOOSE_A),
      ['orange', ...teenTerm(10 + LOOSE_A)],
    ),
    step(
      'sixteen',
      bi(`Now ${LOOSE_B} more. 10 and ${LOOSE_B} is ${10 + LOOSE_B}.`, `अब ${LOOSE_B} और। 10 और ${LOOSE_B} मिलकर ${10 + LOOSE_B}।`),
      d => orangesPicture(d, 1, LOOSE_B),
      ['orange', ...teenTerm(10 + LOOSE_B)],
      pickNumber(bi(`10 and ${LOOSE_B}: how many oranges?`, `10 और ${LOOSE_B}: कितने संतरे?`), [10 + LOOSE_B - 1, 10 + LOOSE_B, 10 + LOOSE_B + 1], 10 + LOOSE_B, bi(`10 in the box and ${LOOSE_B} outside: ${10 + LOOSE_B}.`, `डिब्बे में 10 और बाहर ${LOOSE_B}: ${10 + LOOSE_B}।`)),
    ),
    step(
      'twenty',
      bi('Two full boxes. 10 and 10 is 20.', 'दो भरे डिब्बे। 10 और 10 मिलकर 20।'),
      d => orangesPicture(d, 2, 0),
      ['box', ...teenTerm(20)],
      pickNumber(bi('Two boxes of 10. How many oranges?', '10-10 के दो डिब्बे। कितने संतरे?'), [12, 20, 22], 20, bi('10 and 10 make 20.', '10 और 10 मिलकर 20।')),
    ),
  ],
};

const frames: Lesson = {
  id: 'c1-maths-ch4-tens-frames',
  section: 'teens',
  title: bi('Groups of ten', 'दस के समूह'),
  steps: [
    step(
      'frames',
      bi(`One full frame and ${frameNumber - 10} more show ${frameNumber}.`, `एक भरा फ़्रेम और ${frameNumber - 10} और मिलकर ${frameNumber}।`),
      d => twoFramesPicture(d, frameNumber),
      [...teenTerm(frameNumber)],
      pickNumber(bi('What number do the frames show?', 'फ़्रेम कौन-सी संख्या दिखाते हैं?'), [frameNumber - 1, frameNumber, frameNumber + 1], frameNumber, bi(`10 and ${frameNumber - 10} is ${frameNumber}.`, `10 और ${frameNumber - 10} मिलकर ${frameNumber}।`)),
    ),
    step(
      'bundle',
      bi(`A bundle of 10 sticks and ${BUNDLE_LOOSE} more: ${10 + BUNDLE_LOOSE}.`, `10 डंडियों का गट्ठर और ${BUNDLE_LOOSE} और: ${10 + BUNDLE_LOOSE}।`),
      d => bundlePicture(d, BUNDLE_LOOSE),
      ['stick', 'group', ...teenTerm(10 + BUNDLE_LOOSE)],
      pickNumber(bi('How many sticks in all?', 'कुल कितनी डंडियाँ?'), [10 + BUNDLE_LOOSE - 1, 10 + BUNDLE_LOOSE, 10 + BUNDLE_LOOSE + 1], 10 + BUNDLE_LOOSE, bi(`Count on from 10: ${10 + BUNDLE_LOOSE}.`, `10 से आगे गिनो: ${10 + BUNDLE_LOOSE}।`)),
    ),
  ],
};

const bigSmall: Lesson = {
  id: 'c1-maths-ch4-big-small',
  section: 'compare',
  title: bi('Bigger and smaller', 'बड़ी और छोटी'),
  steps: [
    step(
      'smallest',
      bi(`${smallRow.join(', ')}: the smallest comes first on the line. It is ${smallest}.`, `${smallRow.join(', ')}: सबसे छोटी रेखा पर पहले आती है। वह ${smallest} है।`),
      d => lineMarksPicture(d, smallRow, { ring: smallest }),
      ['smallest', 'number'],
      pickNumber(bi(`Which is the smallest: ${smallRow.join(', ')}?`, `सबसे छोटी कौन-सी है: ${smallRow.join(', ')}?`), [...smallRow], smallest, bi(`${smallest} comes before the others.`, `${smallest} बाक़ी से पहले आती है।`)),
    ),
    step(
      'biggest',
      bi(`${bigRow.join(', ')}: the biggest comes last on the line. It is ${biggest}.`, `${bigRow.join(', ')}: सबसे बड़ी रेखा पर आख़िर में आती है। वह ${biggest} है।`),
      d => lineMarksPicture(d, bigRow, { ring: biggest }),
      ['big', 'number'],
      pickNumber(bi(`Which is the biggest: ${bigRow.join(', ')}?`, `सबसे बड़ी कौन-सी है: ${bigRow.join(', ')}?`), [...bigRow], biggest, bi(`${biggest} comes after the others.`, `${biggest} बाक़ी के बाद आती है।`)),
    ),
    step(
      'paw',
      bi(`A cat's paw hides some numbers: ${pawText}.`, `बिल्ली के पंजे ने कुछ संख्याएँ छिपाईं: ${pawText}।`),
      d => stonesPicture(d, paw.row, paw.answers, { reveal: true }),
      ['missing', 'number'],
      pickWord(
        bi('Which numbers are hidden?', 'कौन-सी संख्याएँ छिपी हैं?'),
        [bi(pawAnswer, pawAnswerHi), bi('13 and 17', '13 और 17'), bi('14 and 19', '14 और 19')],
        bi(pawAnswer, pawAnswerHi),
        bi('Count on: 14, 15, 16, 17, 18.', 'आगे गिनो: 14, 15, 16, 17, 18।'),
      ),
    ),
    step(
      'order',
      bi(`Biggest to smallest: ${bigToSmall.join(', ')}.`, `सबसे बड़ी से सबसे छोटी: ${bigToSmall.join(', ')}।`),
      d => lineMarksPicture(d, BIG_TO_SMALL, { order: 'down' }),
      ['order', 'big', 'smallest'],
      pickNumber(bi(`Which is the biggest: ${BIG_TO_SMALL.join(', ')}?`, `सबसे बड़ी कौन-सी: ${BIG_TO_SMALL.join(', ')}?`), [16, 20, 13], Math.max(...BIG_TO_SMALL), bi('20 is the last on the line.', '20 रेखा पर सबसे आख़िर में है।')),
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  klass: 1,
  subject: 'maths',
  number: 4,
  topicId: 'class1.maths.4',
  title: chapterTitle(1, 'maths', 4),
  sections: [
    { id: 'dots', title: bi('Dots at a glance', 'एक नज़र में बिंदु'), ref: '4' },
    { id: 'zero', title: bi('Zero', 'शून्य'), ref: '4' },
    { id: 'ten', title: bi('Ten', 'दस'), ref: '4' },
    { id: 'pairs', title: bi('Number pairs', 'संख्याओं के जोड़े'), ref: '4' },
    { id: 'teens', title: bi('11 to 20', '11 से 20'), ref: '4' },
    { id: 'compare', title: bi('Bigger and smaller', 'बड़ी और छोटी'), ref: '4' },
  ],
  lessons: [quickLook, buttons, zero, birthday, makeTen, pairsOfFive, pairsOfTen, oranges, frames, bigSmall],
};
