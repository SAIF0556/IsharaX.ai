/**
 * Chapter games for Class 5 Maths, chapter 10: Symmetrical Designs (सममितीय अभिकल्पनाएँ). Book: Maths Mela,
 * eemm110.pdf / ehmm110.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c5-maths-ch10-`. Test: __tests__/chapterGames/class5/maths/ch10.test.ts.
 *
 * Letters and digits are the block glyphs of the lessons; every count of lines and every turn is computed from them.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import { symmetryAxes } from '@/lineart/gen/symmetry';
import { matchRound, orderRound, quizText, sortRound, trueFalse, fillText } from '@/lineart/gen/class5/maths/ch9to15-games';
import { DIGITS, LETTERS, digitFig, drawGlyph, letterFig, lineKinds, smallestTurn } from '@/lineart/lessons/class5/maths/ch10';

const S = (t: string): Bi => ({ en: t, hi: t });
const LINES: Bi[] = [bi('0 lines', '0 रेखाएँ'), bi('1 line', '1 रेखा'), bi('2 lines', '2 रेखाएँ')];
const YES = bi('Yes', 'हाँ');
const NO = bi('No', 'नहीं');

export const LINE_QUIZ = ['A', 'E', 'H', 'N', 'T', 'X', 'Z'] as const;
export const TURN_QUIZ = ['S', 'N', 'Y', 'H', 'E', 'Z'] as const;
export const SORT_SETS: ReadonlyArray<readonly string[]> = [
  ['A', 'E', 'H', 'T'],
  ['M', 'C', 'O', 'V'],
  ['U', 'D', 'I', 'Y'],
  ['T', 'K', 'X', 'E'],
  ['V', 'C', 'H', 'D'],
];
export const MATCH_SETS: ReadonlyArray<readonly string[]> = [
  ['N', 'T', 'H'],
  ['S', 'A', 'X'],
  ['Z', 'E', 'O'],
  ['N', 'K', 'I'],
  ['S', 'V', 'H'],
];

const lines = (ch: string): number => lineKinds(letterFig(ch)).count;
const square = [
  [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ] as Array<[number, number]>,
];

/** Draws one block letter in the middle of a quiz picture. */
const letterScene = (ch: string) =>
  picture(d => {
    const rows = LETTERS[ch] ?? [];
    drawGlyph(d, rows, 160 - 2.5 * 20, 110 - 3.5 * 20, 20, { at: 0.2, dot: false });
  });

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 10,
  topicId: 'class5.maths.10',
  games: [
    {
      id: 'c5-maths-ch10-lines',
      kind: 'quiz',
      title: bi('Count the lines of symmetry', 'सममिति रेखाएँ गिनो'),
      intro: bi('Imagine folding the letter so the two halves match.', 'सोचो कि अक्षर को ऐसे मोड़ो कि दोनों आधे मेल खाएँ।'),
      rounds: LINE_QUIZ.map((ch, i) => {
        const k = lineKinds(letterFig(ch));
        const right = LINES[k.count] ?? S(String(k.count));
        return quizText(
          bi(`How many lines of symmetry does ${ch} have?`, `${ch} में कितनी सममिति रेखाएँ हैं?`),
          right,
          LINES.filter((_, j) => j !== k.count),
          k.count === 0
            ? bi(`No fold makes the two halves of ${ch} match.`, `किसी भी मोड़ से ${ch} के दोनों आधे मेल नहीं खाते।`)
            : bi(`${ch} has ${k.vertical ? 'a vertical' : ''}${k.vertical && k.horizontal ? ' and ' : ''}${k.horizontal ? 'a horizontal' : ''} line.`, `${ch} में ${k.vertical ? 'ऊर्ध्वाधर' : ''}${k.vertical && k.horizontal ? ' और ' : ''}${k.horizontal ? 'क्षैतिज' : ''} रेखा है।`),
          i,
          letterScene(ch),
        );
      }),
    },
    {
      id: 'c5-maths-ch10-half-turn',
      kind: 'quiz',
      title: bi('Same after a half turn?', 'आधे घुमाव के बाद वैसा ही?'),
      intro: bi('Turn the picture upside down in your mind.', 'मन में चित्र को उल्टा घुमाओ।'),
      rounds: [
        ...TURN_QUIZ.map((ch, i) => {
          const same = smallestTurn(letterFig(ch)) === 180;
          return quizText(
            bi(`Does ${ch} look the same after a half turn?`, `क्या ${ch} आधे घुमाव के बाद वैसा ही दिखता है?`),
            same ? YES : NO,
            [same ? NO : YES],
            same ? bi(`${ch} turned upside down is still ${ch}.`, `${ch} उल्टा करने पर भी ${ch} है।`) : bi(`${ch} turned upside down looks different.`, `${ch} उल्टा करने पर अलग दिखता है।`),
            i,
            letterScene(ch),
          );
        }),
        ...[8, 3].map((k, i) => {
          const same = smallestTurn(digitFig(k)) === 180;
          return quizText(
            bi(`Does the digit ${k} look the same after a half turn?`, `क्या अंक ${k} आधे घुमाव के बाद वैसा ही दिखता है?`),
            same ? YES : NO,
            [same ? NO : YES],
            same ? bi(`${k} upside down is still ${k}.`, `${k} उल्टा करने पर भी ${k} है।`) : bi(`${k} has a line of symmetry, but upside down it faces the other way.`, `${k} में सममिति रेखा है, पर उल्टा करने पर उलटी ओर मुड़ जाता है।`),
            i + 1,
            picture(d => {
              drawGlyph(d, DIGITS[k] ?? [], 160 - 1.5 * 24, 110 - 2.5 * 24, 24, { at: 0.2 });
            }),
          );
        }),
      ],
    },
    {
      id: 'c5-maths-ch10-sort',
      kind: 'sort',
      title: bi('Which line of symmetry?', 'कौन-सी सममिति रेखा?'),
      intro: bi('Sort the letters by their lines of symmetry.', 'अक्षरों को उनकी सममिति रेखाओं के अनुसार छाँटो।'),
      rounds: SORT_SETS.map(set => {
        const bins: Bi[] = [bi('only vertical', 'केवल ऊर्ध्वाधर'), bi('only horizontal', 'केवल क्षैतिज'), bi('both', 'दोनों')];
        const binOf = (ch: string): number => {
          const k = lineKinds(letterFig(ch));
          return k.vertical && k.horizontal ? 2 : k.vertical ? 0 : 1;
        };
        return sortRound(
          bi('Sort each letter.', 'हर अक्षर को छाँटो।'),
          bins,
          [0, 1, 2].map(b => set.filter(ch => binOf(ch) === b).map(S)),
          bi('Fold in your mind: up and down for vertical, top onto bottom for horizontal.', 'मन में मोड़ो: बाएँ-दाएँ मिलें तो ऊर्ध्वाधर, ऊपर-नीचे मिलें तो क्षैतिज।'),
        );
      }),
    },
    {
      id: 'c5-maths-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: symmetry', 'सही या गलत: सममिति'),
      rounds: [
        trueFalse(bi('The letter N has a line of symmetry.', 'अक्षर N में एक सममिति रेखा है।'), lines('N') > 0, bi('No fold of N makes its halves match.', 'N के किसी मोड़ से आधे मेल नहीं खाते।')),
        trueFalse(bi('The letter H looks the same after a half turn.', 'अक्षर H आधे घुमाव के बाद वैसा ही दिखता है।'), smallestTurn(letterFig('H')) === 180, bi('H upside down is still H.', 'H उल्टा करने पर भी H है।')),
        trueFalse(bi('A firki looks the same after a 1/4 turn.', 'फिरकी 1/4 घुमाव के बाद वैसी ही दिखती है।'), true, bi('Its four blades are alike, so each moves to where the next one was.', 'इसकी चारों पंखुड़ियाँ एक जैसी हैं, हर एक अगली की जगह आ जाती है।')),
        trueFalse(bi('The letter Y has rotational symmetry.', 'अक्षर Y में घूर्णन सममिति है।'), smallestTurn(letterFig('Y')) < 360, bi('Y only looks the same after a full turn.', 'Y केवल पूर्ण घुमाव के बाद वैसा दिखता है।')),
        trueFalse(bi('The digit 8 has both kinds of symmetry.', 'अंक 8 में दोनों सममितियाँ हैं।'), lineKinds(digitFig(8)).count > 0 && smallestTurn(digitFig(8)) < 360, bi('8 has lines of symmetry and looks the same after a half turn.', '8 में सममिति रेखाएँ हैं और आधे घुमाव पर वैसा ही दिखता है।')),
        trueFalse(bi('The letter E has a horizontal line of symmetry.', 'अक्षर E में क्षैतिज सममिति रेखा है।'), lineKinds(letterFig('E')).horizontal, bi('The top half of E matches the bottom half.', 'E का ऊपरी आधा निचले आधे से मेल खाता है।')),
        trueFalse(bi('To cut out A, you fold the paper into quarters.', 'A काटने के लिए कागज़ को चौथाई में मोड़ते हैं।'), lines('A') === 2, bi('A has only one line of symmetry, so one fold is enough.', 'A में केवल एक सममिति रेखा है, अतः एक मोड़ काफ़ी है।')),
      ],
    },
    {
      id: 'c5-maths-ch10-match',
      kind: 'match',
      title: bi('Match the letter to its lines', 'अक्षर को उसकी रेखाओं से मिलाओ'),
      rounds: MATCH_SETS.map(set =>
        matchRound(
          bi('How many lines of symmetry?', 'कितनी सममिति रेखाएँ?'),
          set.map(ch => [S(ch), LINES[lines(ch)] ?? S(String(lines(ch)))] as const),
          bi('Fold each letter in your mind and count the folds where the halves match.', 'हर अक्षर को मन में मोड़ो और गिनो कितने मोड़ों पर आधे मेल खाते हैं।'),
        ),
      ),
    },
    {
      id: 'c5-maths-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the symmetry words', 'सममिति के शब्द भरो'),
      rounds: [
        fillText(bi('The letter H has ___ lines of symmetry.', 'अक्षर H में ___ सममिति रेखाएँ हैं।'), S(String(lines('H'))), [S('1'), S('4')], bi('One vertical and one horizontal.', 'एक ऊर्ध्वाधर और एक क्षैतिज।'), 0),
        fillText(bi('A firki looks the same ___ times in one full turn.', 'एक पूर्ण घुमाव में फिरकी ___ बार वैसी ही दिखती है।'), S('4'), [S('2'), S('1')], bi('At 1/4, 1/2, 3/4 and a full turn.', '1/4, 1/2, 3/4 और पूर्ण घुमाव पर।'), 1),
        fillText(bi('H, I and X look the same after a ___ turn.', 'H, I और X ___ घुमाव के बाद वैसे ही दिखते हैं।'), S('1/2'), [S('1/4'), S('3/4')], bi('Turned upside down, they are the same letters.', 'उल्टा करने पर भी वही अक्षर हैं।'), 2),
        fillText(bi('A shape that looks the same after a turn has ___ symmetry.', 'घुमाने पर वैसी ही दिखने वाली आकृति में ___ सममिति है।'), bi('rotational', 'घूर्णन'), [bi('reflection', 'परावर्तन'), bi('no', 'कोई नहीं')], bi('Turning is rotation, so it is rotational symmetry.', 'घुमाना घूर्णन है, इसलिए यह घूर्णन सममिति है।'), 0),
        fillText(bi('A fold line where both halves match is a line of ___.', 'जिस मोड़ पर दोनों आधे मेल खाएँ वह ___ रेखा है।'), bi('symmetry', 'सममिति'), [bi('turn', 'घुमाव'), bi('design', 'अभिकल्पना')], bi('Each half is the mirror image of the other.', 'हर आधा दूसरे का दर्पण प्रतिबिंब है।'), 1),
        fillText(bi('Block print A looks the same after every ___ turn.', 'छाप A हर ___ घुमाव के बाद वैसी ही दिखती है।'), S('1/4'), [S('1/2'), S('3/4')], bi('The block was turned a quarter turn for each of its 4 stamps.', 'हर बार छापने से पहले ब्लॉक को चौथाई घुमाया गया।'), 2),
      ],
    },
    {
      id: 'c5-maths-ch10-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      rounds: [
        orderRound(bi('Turns, smallest first.', 'घुमाव, सबसे छोटा पहले।'), [bi('1/4 turn', '1/4 घुमाव'), bi('1/2 turn', '1/2 घुमाव'), bi('3/4 turn', '3/4 घुमाव'), bi('full turn', 'पूर्ण घुमाव')]),
        orderRound(bi('Steps to cut out the letter A.', 'अक्षर A काटने के चरण।'), [bi('Fold the paper in half', 'कागज़ को आधा मोड़ो'), bi('Draw half of A at the fold', 'मोड़ पर A का आधा बनाओ'), bi('Cut along the outline', 'बाहरी रेखा पर काटो'), bi('Open the paper', 'कागज़ खोलो')]),
        orderRound(bi('Steps to make a firki.', 'फिरकी बनाने के चरण।'), [bi('Take a square paper', 'वर्गाकार कागज़ लो'), bi('Fold it along both diagonals', 'दोनों विकर्णों पर मोड़ो'), bi('Cut each fold halfway to the centre', 'हर मोड़ को केंद्र तक आधा काटो'), bi('Bring every other corner to the centre', 'हर दूसरा कोना केंद्र पर लाओ'), bi('Pin it to a stick', 'छड़ी पर पिन लगाओ')]),
        orderRound(bi('Steps to cut out the letter H.', 'अक्षर H काटने के चरण।'), [bi('Fold the paper into quarters', 'कागज़ को चौथाई में मोड़ो'), bi('Draw a quarter of H', 'H का एक चौथाई बनाओ'), bi('Cut along the outline', 'बाहरी रेखा पर काटो'), bi('Open both folds', 'दोनों मोड़ खोलो')]),
        orderRound(
          bi('Fewest lines of symmetry first.', 'सबसे कम सममिति रेखाओं वाला पहले।'),
          [
            [bi('N', 'N'), lines('N')],
            [bi('T', 'T'), lines('T')],
            [bi('X', 'X'), lines('X')],
            [bi('a square', 'वर्ग'), symmetryAxes(square).length],
          ]
            .sort((p, q) => (p[1] as number) - (q[1] as number))
            .map(p => p[0] as Bi),
          bi('N has 0, T has 1, X has 2 and a square has 4.', 'N में 0, T में 1, X में 2 और वर्ग में 4।'),
        ),
      ],
    },
  ],
};
