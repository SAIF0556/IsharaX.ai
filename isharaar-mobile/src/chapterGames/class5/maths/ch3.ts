/**
 * Chapter games for Class 5 Maths, chapter 3: Angles as Turns (घुमाव के रूप में कोण). Book: Maths Mela,
 * eemm103.pdf / ehmm103.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c5-maths-ch3-`. Test: __tests__/chapterGames/class5/maths/ch3.test.ts.
 *
 * Turns are fractions of a full turn; each right answer comes from the lesson helpers (kindOf, face, minutesFor).
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import { angleMark, polar, rightAngleMark } from '@/lineart/gen/angles';
import { addF, fr, fs, lowest, type Frac } from '@/lineart/gen/fractionStrips';
import { ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class5/maths/ch1to8-games';
import { DIR_NAME, KIND_NAME, compass, deg, face, kindOf, minutesFor, turnArc, turnForMinutes, turnName, type AngleKind, type Dir } from '@/lineart/lessons/class5/maths/ch3';

const S = (s: string): Bi => ({ en: s, hi: s });
const TURN = (t: Frac): Bi => bi(`${fs(t)} turn`, `${fs(t)} घुमाव`);

/** Angles to name, as turns, with the direction of the first arm (degrees) so the pictures differ. */
export const NAME_ANGLES: ReadonlyArray<readonly [Frac, number]> = [
  [fr(1, 9), 0],
  [fr(1, 4), 20],
  [fr(3, 8), 0],
  [fr(1, 2), 0],
  [fr(1, 5), 30],
  [fr(5, 12), 10],
];
const ANGLE_KINDS: readonly AngleKind[] = ['acute', 'right', 'obtuse', 'straight'];

/** Turns shown by an arrow from the start (top) for the "how much did it turn" quiz. */
export const SHOW_TURNS: ReadonlyArray<{ t: Frac; anti: boolean; wrong: readonly [Frac, Frac] }> = [
  { t: fr(1, 4), anti: false, wrong: [fr(1, 2), fr(3, 4)] },
  { t: fr(1, 2), anti: true, wrong: [fr(1, 4), fr(1, 1)] },
  { t: fr(3, 4), anti: false, wrong: [fr(1, 4), fr(1, 2)] },
  { t: fr(1, 8), anti: false, wrong: [fr(1, 4), fr(3, 8)] },
  { t: fr(3, 8), anti: true, wrong: [fr(1, 8), fr(5, 8)] },
  { t: fr(1, 6), anti: false, wrong: [fr(1, 3), fr(1, 12)] },
];

/** Minute-hand blanks: minutes to turn, then turn to minutes (p. 39). */
export const TO_TURN = [15, 30, 45, 20] as const;
export const TO_MINUTES = [fr(1, 12), fr(1, 6), fr(1, 1)] as const;

/** Facing rounds: start, signed right angles, how it is said. The first five are the book's table (p. 41). */
export const FACE_ROUNDS: ReadonlyArray<{ start: Dir; quarters: number; words: Bi }> = [
  { start: 'N', quarters: 2, words: bi('2 right angles clockwise', '2 समकोण दक्षिणावर्त') },
  { start: 'S', quarters: -2, words: bi('2 right angles anti-clockwise', '2 समकोण वामावर्त') },
  { start: 'E', quarters: -4, words: bi('4 right angles anti-clockwise', '4 समकोण वामावर्त') },
  { start: 'W', quarters: 4, words: bi('4 right angles clockwise', '4 समकोण दक्षिणावर्त') },
  { start: 'N', quarters: 5, words: bi('5 right angles clockwise', '5 समकोण दक्षिणावर्त') },
  { start: 'W', quarters: -1, words: bi('1 right angle anti-clockwise', '1 समकोण वामावर्त') },
];
const DIR_DEG: Record<Dir, number> = { N: 90, E: 0, S: 270, W: 180 };

/** Turns to sort by the angle they make. */
export const SORT_TURNS: ReadonlyArray<readonly Frac[]> = [
  [fr(1, 8), fr(1, 4), fr(3, 8), fr(1, 6), fr(2, 8), fr(1, 3), fr(1, 12), fr(5, 12)],
  [fr(2, 12), fr(3, 12), fr(4, 12), fr(1, 10), fr(3, 10), fr(4, 16)],
];
/** Minutes of the minute hand: less than / exactly / more than a quarter turn. */
export const SORT_MINUTES = [5, 10, 15, 20, 25, 45] as const;

const kindBin = (k: AngleKind): number => ANGLE_KINDS.indexOf(k);

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 3,
  topicId: 'class5.maths.3',
  games: [
    {
      id: 'c5-maths-ch3-name-angle',
      kind: 'quiz',
      title: bi('Name the angle', 'कोण का नाम बताओ'),
      intro: bi('Compare the opening with a quarter turn (a right angle) and a half turn.', 'खुलाव की तुलना चौथाई घुमाव (समकोण) और आधे घुमाव से करो।'),
      rounds: NAME_ANGLES.map(([t, from], i) => {
        const k = kindOf(t);
        const wrongs = ANGLE_KINDS.filter(x => x !== k)
          .slice(0, 2)
          .map(x => KIND_NAME[x]);
        return textQuiz(
          bi('What kind of angle is this?', 'यह कौन-सा कोण है?'),
          KIND_NAME[k],
          wrongs,
          bi(`It is a ${fs(t)} turn: ${KIND_NAME[k].en}.`, `यह ${fs(t)} घुमाव है: ${KIND_NAME[k].hi}।`),
          i % 3,
          picture(d => {
            const v: [number, number] = [k === 'straight' ? 160 : 110, 160];
            if (k === 'right') {
              d.line(v, polar(v, from, 100), { role: 'ink', stroke: 2.5, at: 0.2 });
              d.line(v, polar(v, from + 90, 100), { role: 'ink', stroke: 2.5, at: 0.2 });
              rightAngleMark(d, v, from, from + 90, 16, { at: 0.8 });
            } else {
              angleMark(d, v, from, from + deg(t), { arm: 100, r: 30, at: 0.2 });
            }
          }),
        );
      }),
    },
    {
      id: 'c5-maths-ch3-how-much',
      kind: 'quiz',
      title: bi('How much did it turn?', 'कितना घूमा?'),
      intro: bi('The dotted line is the start. Follow the arrow to the end.', 'बिंदुदार रेखा शुरुआत है। तीर के साथ अंत तक चलो।'),
      rounds: SHOW_TURNS.map(({ t, anti, wrong }, i) =>
        textQuiz(
          bi('What turn does the arrow show?', 'तीर कितना घुमाव दिखाता है?'),
          turnName(t),
          wrong.map(turnName),
          bi(`From the dotted line to the end is ${fs(t)} of a full turn.`, `बिंदुदार रेखा से अंत तक पूरे घुमाव का ${fs(t)} भाग है।`),
          i % 3,
          picture(d => {
            const c: [number, number] = [160, 120];
            d.circle(c, 70, { role: 'grid', stroke: 1.5, at: 0.1 });
            for (let k = 0; k < 8; k++) d.line(polar(c, k * 45, 64), polar(c, k * 45, 70), { role: 'grid', stroke: 1.5, at: 0.1 });
            d.line(c, polar(c, 90, 70), { role: 'ink', stroke: 2, dash: true, at: 0.2 });
            d.line(c, polar(c, 90 + (anti ? 1 : -1) * deg(t), 70), { role: 'ink', stroke: 3, at: 1.2 });
            turnArc(d, c, 46, 90, t, { at: 0.5, anti });
            d.circle(c, 4, { role: 'ink', fill: 'ink', fillOpacity: 1, at: 0.2 });
          }),
        ),
      ),
    },
    {
      id: 'c5-maths-ch3-minute-hand',
      kind: 'fill_blank',
      title: bi('The minute hand', 'मिनट की सुई'),
      intro: bi('The minute hand makes a full turn in 60 minutes.', 'मिनट की सुई 60 मिनट में पूरा चक्कर लगाती है।'),
      rounds: [
        ...TO_TURN.map((m, i) => {
          const t = turnForMinutes(m);
          const wrongs = [fr(1, 4), fr(1, 2), fr(3, 4), fr(1, 3), fr(1, 6)].filter(w => fs(w) !== fs(t)).slice(i % 2, (i % 2) + 2);
          return textFill(
            bi(`In ${m} minutes the minute hand makes a ___ turn.`, `${m} मिनट में मिनट की सुई ___ चक्कर लगाती है।`),
            S(fs(t)),
            wrongs.map(w => S(fs(w))),
            bi(`${m} out of 60 minutes is ${fs(t)}.`, `60 में से ${m} मिनट यानी ${fs(t)}।`),
            i % 3,
          );
        }),
        ...TO_MINUTES.map((t, i) => {
          const m = minutesFor(t);
          return textFill(
            bi(`When the minute hand turns ${t.n === t.d ? 'a full turn' : `${fs(t)} of a full turn`}, ___ minutes pass.`, `मिनट की सुई ${t.n === t.d ? 'पूरा चक्कर' : `पूरे चक्कर का ${fs(t)} भाग`} घूमे, तो ___ मिनट बीतते हैं।`),
            S(String(m)),
            [S(String(t.d)), S(String(m === 30 ? 15 : 30))].filter(x => x.en !== String(m)),
            t.n === t.d ? bi('A full turn takes 60 minutes.', 'पूरे चक्कर में 60 मिनट लगते हैं।') : bi(`60 ÷ ${t.d} × ${t.n} = ${m}.`, `60 ÷ ${t.d} × ${t.n} = ${m}।`),
            (i + 1) % 3,
          );
        }),
      ],
    },
    {
      id: 'c5-maths-ch3-facing',
      kind: 'quiz',
      title: bi('Which way now?', 'अब किस ओर?'),
      intro: bi('Start facing the first direction. Make the turns. Which way do you face?', 'पहली दिशा की ओर मुँह करके शुरू करो। घूमो। अब मुँह किस ओर है?'),
      rounds: FACE_ROUNDS.map(({ start, quarters, words }, i) => {
        const end = face(start, quarters);
        const others = (['N', 'E', 'S', 'W'] as const).filter(x => x !== end);
        const wrongs = [others[i % 3], others[(i + 1) % 3]].map(x => DIR_NAME[x as Dir]);
        return textQuiz(
          bi(`Face ${DIR_NAME[start].en}. Turn ${words.en}. Where do you face?`, `${DIR_NAME[start].hi} की ओर मुँह करो। ${words.hi} घूमो। अब मुँह किस ओर है?`),
          DIR_NAME[end],
          wrongs,
          Math.abs(quarters) === 4
            ? bi('4 right angles make a full turn, back where you began.', '4 समकोण मिलकर पूरा चक्कर, फिर वहीं।')
            : bi(`${Math.abs(quarters)} right angle${Math.abs(quarters) === 1 ? '' : 's'} ${quarters > 0 ? 'clockwise' : 'anti-clockwise'} from ${DIR_NAME[start].en} ends at ${DIR_NAME[end].en}.`, `${DIR_NAME[start].hi} से ${Math.abs(quarters)} समकोण ${quarters > 0 ? 'दक्षिणावर्त' : 'वामावर्त'} घूमने पर ${DIR_NAME[end].hi}।`),
          i % 3,
          picture(d => {
            const c: [number, number] = [160, 120];
            compass(d, c, 90, 0.1);
            d.line(c, polar(c, DIR_DEG[start], 40), { role: 'primary', stroke: 4, at: 0.4 });
            d.path([polar(polar(c, DIR_DEG[start], 40), DIR_DEG[start] + 150, 9), polar(c, DIR_DEG[start], 40), polar(polar(c, DIR_DEG[start], 40), DIR_DEG[start] - 150, 9)], { role: 'primary', stroke: 4, at: 0.6 });
          }),
        );
      }),
    },
    {
      id: 'c5-maths-ch3-match',
      kind: 'match',
      title: bi('Turns and angles', 'घुमाव और कोण'),
      intro: bi('Match each card to its partner.', 'हर कार्ड को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match the turn and the angle.', 'घुमाव और कोण मिलाओ।'),
          [
            [bi('a quarter turn', 'चौथाई घुमाव'), KIND_NAME.right],
            [bi('a half turn', 'आधा घुमाव'), KIND_NAME.straight],
            [bi('less than a quarter turn', 'चौथाई से कम घुमाव'), KIND_NAME.acute],
            [bi('between a quarter and a half', 'चौथाई और आधे के बीच'), KIND_NAME.obtuse],
          ],
          bi('A quarter turn is the right angle; compare with it.', 'चौथाई घुमाव समकोण है; उससे तुलना करो।'),
        ),
        pairs(
          bi('Minutes of the minute hand and its turn.', 'मिनट की सुई के मिनट और उसका घुमाव।'),
          [15, 30, 45, 60].map(m => [bi(`${m} minutes`, `${m} मिनट`), turnName(turnForMinutes(m))] as const),
          bi('60 minutes make one full turn.', '60 मिनट में एक पूरा चक्कर।'),
        ),
        pairs(
          bi('Join the tool pieces: what turn do they make?', 'उपकरण के टुकड़े जोड़ो: कितना घुमाव बना?'),
          (
            [
              [fr(1, 4), fr(1, 8)],
              [fr(1, 6), fr(1, 12)],
              [fr(1, 2), fr(1, 4)],
              [fr(1, 3), fr(1, 6)],
            ] as const
          ).map(([a, b]) => [S(`${fs(a)} + ${fs(b)}`), TURN(lowest(addF(a, b)))] as const),
          bi('Write both with the same bottom number, then add.', 'दोनों को एक ही हर में लिखो, फिर जोड़ो।'),
        ),
        pairs(
          bi('Eighths of a turn and simpler names.', 'घुमाव के आठवें भाग और सरल नाम।'),
          [2, 4, 6, 8].map(k => [TURN(fr(k, 8)), turnName(lowest(fr(k, 8)))] as const),
          bi('2 eighths make a quarter.', '2 आठवें भाग मिलकर एक चौथाई।'),
        ),
        pairs(
          bi('Face North and turn. Where do you face?', 'उत्तर की ओर मुँह करके घूमो। अब किस ओर?'),
          (
            [
              [1, bi('1 right angle clockwise', '1 समकोण दक्षिणावर्त')],
              [-1, bi('1 right angle anti-clockwise', '1 समकोण वामावर्त')],
              [2, bi('2 right angles clockwise', '2 समकोण दक्षिणावर्त')],
              [4, bi('4 right angles clockwise', '4 समकोण दक्षिणावर्त')],
            ] as const
          ).map(([q, w]) => [w, DIR_NAME[face('N', q)]] as const),
          bi('Clockwise from North: East, South, West, North.', 'उत्तर से दक्षिणावर्त: पूर्व, दक्षिण, पश्चिम, उत्तर।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Picture the turn before you choose.', 'चुनने से पहले घुमाव की कल्पना करो।'),
      rounds: [
        tf(bi('Two half turns make a full turn.', 'दो आधे घुमाव मिलकर पूरा घुमाव बनाते हैं।'), true, bi('1/2 + 1/2 = 1.', '1/2 + 1/2 = 1।')),
        tf(bi('A quarter turn makes a straight angle.', 'चौथाई घुमाव से सरल कोण बनता है।'), kindOf(fr(1, 4)) === 'straight', bi('A quarter turn makes a right angle. A half turn makes a straight angle.', 'चौथाई घुमाव से समकोण बनता है। आधे घुमाव से सरल कोण।')),
        tf(bi('A 1/8 turn makes an acute angle.', '1/8 घुमाव से न्यूनकोण बनता है।'), kindOf(fr(1, 8)) === 'acute', bi('1/8 is less than 1/4.', '1/8, 1/4 से कम है।')),
        tf(bi('Clock hands move anti-clockwise.', 'घड़ी की सुइयाँ वामावर्त घूमती हैं।'), false, bi('The way clock hands move is called clockwise.', 'घड़ी की सुइयों की दिशा को ही दक्षिणावर्त कहते हैं।')),
        tf(bi('In 30 minutes the minute hand makes a half turn.', '30 मिनट में मिनट की सुई आधा चक्कर लगाती है।'), fs(turnForMinutes(30)) === '1/2', bi('30 is half of 60.', '30, 60 का आधा है।')),
        tf(bi('Two acute turns together always make an acute angle.', 'दो न्यूनकोण वाले घुमाव मिलकर हमेशा न्यूनकोण बनाते हैं।'), false, bi('1/8 + 1/6 is more than 1/4, so it is obtuse.', '1/8 + 1/6, 1/4 से अधिक है, तो अधिककोण।')),
        tf(bi('A 3/4 turn is more than a straight angle.', '3/4 घुमाव सरल कोण से अधिक है।'), kindOf(fr(3, 4)) === 'more', bi('3/4 is more than 1/2.', '3/4, 1/2 से अधिक है।')),
        tf(bi('Facing South, a half turn makes you face North.', 'दक्षिण की ओर से आधा घूमने पर मुँह उत्तर की ओर होता है।'), face('S', 2) === 'N', bi('A half turn faces the opposite way.', 'आधा घुमाव उलटी ओर ले जाता है।')),
      ],
    },
    {
      id: 'c5-maths-ch3-sort',
      kind: 'sort',
      title: bi('Sort the turns', 'घुमाव छाँटो'),
      intro: bi('Put each card in the right bin.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        ...SORT_TURNS.map(list =>
          sorted(
            bi('Which angle does each turn make?', 'हर घुमाव से कौन-सा कोण बनता है?'),
            [KIND_NAME.acute, KIND_NAME.right, KIND_NAME.obtuse],
            [0, 1, 2].map(b => list.filter(t => kindBin(kindOf(t)) === b).map(TURN)),
            bi('Compare each turn with 1/4.', 'हर घुमाव की तुलना 1/4 से करो।'),
          ),
        ),
        sorted(
          bi('How far does the minute hand turn?', 'मिनट की सुई कितना घूमती है?'),
          [bi('less than a quarter turn', 'चौथाई से कम'), bi('a quarter turn', 'चौथाई घुमाव'), bi('more than a quarter turn', 'चौथाई से अधिक')],
          [0, 1, 2].map(b => SORT_MINUTES.filter(m => Math.sign(m - 15) + 1 === b).map(m => bi(`${m} minutes`, `${m} मिनट`))),
          bi('A quarter turn takes 15 minutes.', 'चौथाई घुमाव में 15 मिनट लगते हैं।'),
        ),
        sorted(
          bi('Clockwise or anti-clockwise?', 'दक्षिणावर्त या वामावर्त?'),
          [bi('clockwise', 'दक्षिणावर्त'), bi('anti-clockwise', 'वामावर्त')],
          [
            [bi('North to East', 'उत्तर से पूर्व'), bi('East to South', 'पूर्व से दक्षिण'), bi('the hands of a clock', 'घड़ी की सुइयाँ')],
            [bi('North to West', 'उत्तर से पश्चिम'), bi('South to East', 'दक्षिण से पूर्व'), bi('West to South', 'पश्चिम से दक्षिण')],
          ],
          bi('Clockwise goes North, East, South, West.', 'दक्षिणावर्त क्रम: उत्तर, पूर्व, दक्षिण, पश्चिम।'),
        ),
        sorted(
          bi('Which corner is it?', 'कौन-सा कोना है?'),
          [KIND_NAME.acute, KIND_NAME.right, KIND_NAME.straight],
          [
            [bi('tip of a pizza slice', 'पिज्जा के टुकड़े की नोक'), bi('a clip, a little open', 'थोड़ी खुली चिमटी')],
            [bi('corner of a book', 'किताब का कोना'), bi('corner of a door', 'दरवाज़े का कोना'), bi('corner of a square', 'वर्ग का कोना')],
            [bi('a file cover opened flat', 'पूरा खुला फ़ाइल कवर'), bi('clock hands at 6 o’clock', '6 बजे घड़ी की सुइयाँ')],
          ],
          bi('A right angle is a square corner. A straight angle is a flat line.', 'समकोण वर्ग जैसा कोना है। सरल कोण सीधी रेखा है।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch3-order',
      kind: 'order',
      title: bi('Smallest turn first', 'सबसे छोटा घुमाव पहले'),
      intro: bi('Put the cards in order, smallest turn first.', 'कार्डों को क्रम में रखो, सबसे छोटा घुमाव पहले।'),
      rounds: [
        ordered(bi('Smallest first.', 'सबसे छोटा पहले।'), [KIND_NAME.acute, KIND_NAME.right, KIND_NAME.obtuse, KIND_NAME.straight], bi('Less than 1/4, 1/4, between 1/4 and 1/2, 1/2.', '1/4 से कम, 1/4, 1/4 और 1/2 के बीच, 1/2।')),
        ordered(bi('Smallest first.', 'सबसे छोटा पहले।'), [fr(1, 4), fr(1, 2), fr(3, 4), fr(1, 1)].map(turnName), bi('1 quarter, 2 quarters, 3 quarters, 4 quarters.', '1 चौथाई, 2 चौथाई, 3 चौथाई, 4 चौथाई।')),
        ordered(bi('Smallest first.', 'सबसे छोटा पहले।'), [fr(1, 12), fr(1, 8), fr(1, 6), fr(1, 4)].map(TURN), bi('With the same top number, a bigger bottom number is a smaller turn.', 'अंश एक जैसा हो तो बड़े हर वाला घुमाव छोटा।')),
        ordered(bi('Smallest first.', 'सबसे छोटा पहले।'), [fr(1, 8), fr(3, 8), fr(5, 8), fr(7, 8)].map(TURN), bi('Count the eighths.', 'आठवें भाग गिनो।')),
        ordered(bi('Smallest first: the minute hand.', 'सबसे छोटा पहले: मिनट की सुई।'), [bi('5 minutes', '5 मिनट'), turnName(fr(1, 4)), bi('20 minutes', '20 मिनट'), turnName(fr(1, 2))], bi('5, 15, 20 and 30 minutes.', '5, 15, 20 और 30 मिनट।')),
      ],
    },
  ],
};
