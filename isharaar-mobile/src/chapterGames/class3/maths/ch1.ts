/**
 * Chapter games for Class 3 Maths, chapter 1: What’s in a Name? (नाम में क्या है?). Book: Maths Mela, cemm101.pdf /
 * chmm101.pdf. Guide: docs/chapter-games-authoring.md (Classes 1 to 5). Game ids start with `c3-maths-ch1-`.
 * Test: __tests__/chapterGames/class3/maths/ch1.test.ts.
 *
 * Letter counts: English counts English letters, Hindi counts अक्षर, as each book does. Every count is computed.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { aksharCount, akshars, letterCount, letters, marks, nameEn, nameHi, strike, wordLength } from '@/lineart/gen/class3/maths/melaKit';
import { num, numFill, numQuiz, ordered, pairs, sorted, textFill, tf, zipBi } from '@/lineart/gen/class3/maths/melaGames';
import {
  ANIMAL_NAMES_EN,
  ANIMAL_NAMES_HI,
  CAPTAINS,
  COWS_HOME,
  EATS,
  FLIES,
  FRIENDS,
  HEMANT,
  HOME_THINGS,
  KARTIK,
  MAHESH,
  MARKS_LEFT,
  NEEDS_POWER,
  PICTURE_CARDS,
  ROLL,
  WALL_MARKS,
  fives,
} from '@/lineart/lessons/class3/maths/ch1';

const MARK = { h: 26, pitch: 8, gap: 22, perRow: 4, rowGap: 40 } as const;

/** n marks in groups of 5 on a wall; the first `struck` of them struck out. */
const wallScene = (n: number, struck = 0) =>
  picture(d => {
    d.rect([20, 20], [300, 220], { role: 'ink', stroke: 2.5, fill: 'tint', fillOpacity: 0.6, dur: 0.3 });
    const tops = marks(d, 44, 40, n, { at: 0.3, every: 0.03, ...MARK });
    if (struck > 0) {
      strike(d, tops.slice(0, struck), { at: 1.8, every: 0.03, h: MARK.h });
    }
  });

/** Questions on counting marks (pp. 1-2). */
export const MARK_COUNTS = [12, HEMANT.sheep, HEMANT.cows, WALL_MARKS] as const;

const enLen = (w: string) => letterCount(w);
const hiLen = (w: string) => aksharCount(w);

/** "A has more letters than B": true or false, the same in both languages (the test checks). */
export function moreLetters(a: Bi, b: Bi): { statement: Bi; isTrue: boolean; why: Bi } {
  const isTrue = enLen(a.en) > enLen(b.en);
  return {
    statement: bi(`${a.en} has more letters than ${b.en}.`, `${a.hi} में ${b.hi} से अधिक अक्षर हैं।`),
    isTrue,
    why: bi(`${a.en} has ${enLen(a.en)} letters. ${b.en} has ${enLen(b.en)}.`, `${a.hi} में ${hiLen(a.hi)} अक्षर हैं। ${b.hi} में ${hiLen(b.hi)}।`),
  };
}
export const COMPARE_PAIRS: ReadonlyArray<readonly [Bi, Bi]> = [
  [bi('elephant', 'चमगादड़'), bi('tiger', 'अजगर')],
  [bi('dog', 'बकरी'), bi('lion', 'गिलहरी')],
  [bi('monkey', 'छिपकली'), bi('rat', 'हिरण')],
  [bi('ox', 'चूहा'), bi('goat', 'लंगूर')],
];

/** Numbers and their letter counts for the match game; each book its own, with no count twice in a round. */
export const COUNT_MATCH = { en: [43, 17, 70, 98, 6], hi: [43, 17, 30, 9, 39] } as const;

/** Animal names from fewest to most letters (one of each length). */
export const BY_LENGTH = { en: ['ox', 'dog', 'lion', 'tiger'], hi: ['चूहा', 'बकरी', 'अजगर', 'चमगादड़'] } as const;
/** Number names from fewest to most letters. */
export const NAMES_BY_LENGTH = { en: [6, 70, 17, 43, 78], hi: [9, 30, 17, 43, 39] } as const;

const SHORT = { en: 4, hi: 3 } as const;
const shortEn = ANIMAL_NAMES_EN.filter(w => enLen(w) <= SHORT.en).slice(0, 4);
const longEn = ANIMAL_NAMES_EN.filter(w => enLen(w) > SHORT.en).slice(0, 4);
const shortHi = ANIMAL_NAMES_HI.filter(w => hiLen(w) <= SHORT.hi).slice(0, 4);
const longHi = ANIMAL_NAMES_HI.filter(w => hiLen(w) > SHORT.hi).slice(0, 4);

const firstOf = (w: Bi): Bi => ({ en: w.en.charAt(0), hi: w.hi.charAt(0) });
const FIRSTS = FRIENDS.map(firstOf).filter((f, i, all) => all.findIndex(g => g.en === f.en) === i);

const power = (keys: readonly (keyof typeof HOME_THINGS)[]) => keys.map(k => HOME_THINGS[k].name);
const noPower = (Object.keys(HOME_THINGS) as Array<keyof typeof HOME_THINGS>).filter(k => !(NEEDS_POWER as readonly string[]).includes(k));
const cardNames = (keys: readonly (keyof typeof PICTURE_CARDS)[]) => keys.map(k => PICTURE_CARDS[k].name);
const notIn = (keys: readonly string[]) => (Object.keys(PICTURE_CARDS) as Array<keyof typeof PICTURE_CARDS>).filter(k => !keys.includes(k));

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 1,
  topicId: 'class3.maths.1',
  games: [
    {
      id: 'c3-maths-ch1-count-marks',
      kind: 'quiz',
      title: bi('Count the marks', 'चिह्न गिनो'),
      intro: bi('One mark stands for one cow. Count the marks in fives.', 'एक चिह्न यानी एक गाय। चिह्नों को 5-5 करके गिनो।'),
      rounds: [
        ...MARK_COUNTS.map((n, i) =>
          numQuiz(
            bi('How many marks are on the wall?', 'दीवार पर कितने चिह्न हैं?'),
            n,
            [n + 5, n - 5, n + 1],
            bi(
              `${fives(n).groups} groups of 5 make ${fives(n).groups * 5}. ${fives(n).more} more make ${n}.`,
              `5 के ${fives(n).groups} समूह ${fives(n).groups * 5} बनाते हैं। ${fives(n).more} और मिलाकर ${n}।`,
            ),
            i,
            wallScene(n),
          ),
        ),
        numQuiz(
          bi(`${WALL_MARKS} cows went out. A mark is struck for each cow back. How many cows are missing?`, `${WALL_MARKS} गायें बाहर गईं। हर लौटी गाय का चिह्न कटा। कितनी गायें नहीं लौटीं?`),
          MARKS_LEFT,
          [COWS_HOME, MARKS_LEFT + 5],
          bi(`${MARKS_LEFT} marks are not struck out.`, `${MARKS_LEFT} चिह्न नहीं कटे हैं।`),
          2,
          wallScene(WALL_MARKS, COWS_HOME),
        ),
      ],
    },
    {
      id: 'c3-maths-ch1-letters-true-false',
      kind: 'true_false',
      title: bi('True or false: long names', 'सही या गलत: लंबे नाम'),
      intro: bi('Count the letters before you choose.', 'चुनने से पहले अक्षर गिनो।'),
      rounds: [
        ...COMPARE_PAIRS.map(([a, b]) => moreLetters(a, b)),
        tf(
          bi(`${MAHESH.en} and ${KARTIK.en} have the same number of letters.`, `${MAHESH.hi} और ${KARTIK.hi} में बराबर अक्षर हैं।`),
          wordLength(MAHESH).en === wordLength(KARTIK).en,
          bi(`Both have ${wordLength(MAHESH).en} letters.`, `दोनों में ${wordLength(MAHESH).hi} अक्षर हैं।`),
        ),
        tf(
          bi('A mark is struck out when a cow goes out.', 'गाय बाहर जाती है तो एक चिह्न काटा जाता है।'),
          false,
          bi('A mark is made when a cow goes out. It is struck out when the cow comes back.', 'गाय बाहर जाती है तो चिह्न बनता है। गाय लौटती है तो चिह्न कटता है।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch1-names-match',
      kind: 'match',
      title: bi('Numbers, names and letters', 'संख्याएँ, नाम और अक्षर'),
      intro: bi('Match each card with its partner.', 'हर पत्रक को उसके साथी से मिलाओ।'),
      rounds: [
        pairs(
          bi('Match the number with its name.', 'संख्या को उसके नाम से मिलाओ।'),
          [ROLL.teji, ROLL.jojo, 56, 70, 98].map(n => [num(n), bi(nameEn(n), nameHi(n))] as const),
        ),
        pairs(
          bi('These names look alike. Match each number with its name.', 'ये नाम मिलते-जुलते हैं। हर संख्या को उसके नाम से मिलाओ।'),
          [3, 13, 30, 31, 33].map(n => [num(n), bi(nameEn(n), nameHi(n))] as const),
        ),
        pairs(
          bi('Match the animal with the number of letters in its name.', 'पशु के नाम को उसके अक्षरों की संख्या से मिलाओ।'),
          BY_LENGTH.en.map((w, i) => [bi(w, BY_LENGTH.hi[i] ?? ''), { en: String(enLen(w)), hi: String(hiLen(BY_LENGTH.hi[i] ?? '')) }] as const),
        ),
        pairs(
          bi('Match the number with the letters in its name.', 'संख्या को उसके नाम के अक्षरों की संख्या से मिलाओ।'),
          COUNT_MATCH.en.map((e, i) => {
            const h = COUNT_MATCH.hi[i] ?? 0;
            return [bi(String(e), String(h)), { en: String(enLen(nameEn(e))), hi: String(hiLen(nameHi(h))) }] as const;
          }),
          bi('Count every letter of the name.', 'नाम का हर अक्षर गिनो।'),
        ),
        pairs(
          bi('Match each name with its first letter.', 'हर नाम को उसके पहले अक्षर से मिलाओ।'),
          FIRSTS.map(f => [FRIENDS.find(w => w.en.startsWith(f.en)) ?? f, f] as const),
        ),
      ],
    },
    {
      id: 'c3-maths-ch1-make-groups',
      kind: 'sort',
      title: bi('Make two groups', 'दो समूह बनाओ'),
      intro: bi('Put each card in its group.', 'हर पत्रक को उसके समूह में रखो।'),
      rounds: [
        sorted(bi('Does it eat food?', 'क्या यह भोजन करता है?'), [bi('Eats food', 'भोजन करता है'), bi('Does not eat', 'भोजन नहीं करता')], [cardNames(EATS), cardNames(notIn(EATS))]),
        sorted(bi('Can it fly?', 'क्या यह उड़ सकता है?'), [bi('Flies', 'उड़ता है'), bi('Does not fly', 'नहीं उड़ता')], [cardNames(FLIES), cardNames(notIn(FLIES))]),
        sorted(
          bi('Does it need electricity?', 'क्या इसे बिजली चाहिए?'),
          [bi('Needs electricity', 'बिजली चाहिए'), bi('No electricity', 'बिजली नहीं चाहिए')],
          [power(NEEDS_POWER), power(noPower)],
        ),
        sorted(
          bi(`Count the letters. Is the name short or long?`, 'अक्षर गिनो। नाम छोटा है या लंबा?'),
          [bi(`${SHORT.en} letters or fewer`, `${SHORT.hi} अक्षर या कम`), bi(`More than ${SHORT.en}`, `${SHORT.hi} से अधिक`)],
          [zipBi(shortEn, shortHi), zipBi(longEn, longHi)],
        ),
        sorted(
          bi('Group the names by their first letter.', 'नामों के पहले अक्षर से समूह बनाओ।'),
          FIRSTS,
          FIRSTS.map(f => FRIENDS.filter(w => w.en.startsWith(f.en))),
        ),
      ],
    },
    {
      id: 'c3-maths-ch1-in-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Put the cards in the right order.', 'पत्रकों को सही क्रम में लगाओ।'),
      rounds: [
        ordered(bi('Deba and Deep’s day: what happens first?', 'देबा और दीप का दिन: पहले क्या होता है?'), [
          bi('A cow goes out', 'एक गाय बाहर जाती है'),
          bi('They make a mark on the wall', 'वे दीवार पर एक चिह्न बनाते हैं'),
          bi('The cow comes back', 'गाय वापस आती है'),
          bi('They strike out the mark', 'वे चिह्न काट देते हैं'),
        ]),
        ordered(bi('Count the marks in fives: smallest first.', 'चिह्नों को 5-5 करके गिनो: सबसे छोटी पहले।'), [5, 10, 15, 20, 25].map(num)),
        ordered(
          bi('Fewest letters first.', 'सबसे कम अक्षर वाला पहले।'),
          zipBi(BY_LENGTH.en, BY_LENGTH.hi),
          bi(`${BY_LENGTH.en[0]} has the fewest letters.`, `${BY_LENGTH.hi[0]} में सबसे कम अक्षर हैं।`),
        ),
        ordered(
          bi('Number names: fewest letters first.', 'संख्या-नाम: सबसे कम अक्षर वाला पहले।'),
          NAMES_BY_LENGTH.en.map((e, i) => bi(nameEn(e), nameHi(NAMES_BY_LENGTH.hi[i] ?? 0))),
          bi('Count the letters in each name.', 'हर नाम के अक्षर गिनो।'),
        ),
        ordered(bi('The day the cows were missing: what happens first?', 'जिस दिन गायें खो गईं: पहले क्या होता है?'), [
          bi(`${WALL_MARKS} cows go out`, `${WALL_MARKS} गायें बाहर जाती हैं`),
          bi(`They strike out ${COWS_HOME} marks`, `वे ${COWS_HOME} चिह्न काटते हैं`),
          bi(`${MARKS_LEFT} marks are left`, `${MARKS_LEFT} चिह्न बचते हैं`),
          bi(`They find ${MARKS_LEFT} cows in a field`, `उन्हें खेत में ${MARKS_LEFT} गायें मिलती हैं`),
        ]),
      ],
    },
    {
      id: 'c3-maths-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      rounds: [
        textFill(
          bi('For each cow that goes out, they make one ___ on the wall.', 'हर बाहर जाती गाय के लिए वे दीवार पर एक ___ बनाते हैं।'),
          bi('mark', 'चिह्न'),
          [bi('cow', 'गाय'), bi('gate', 'द्वार')],
          bi('One mark stands for one cow.', 'एक चिह्न यानी एक गाय।'),
          0,
        ),
        numFill(
          bi(`${fives(WALL_MARKS).groups} groups of 5 and ${fives(WALL_MARKS).more} more make ___.`, `5 के ${fives(WALL_MARKS).groups} समूह और ${fives(WALL_MARKS).more} और मिलकर ___ बनाते हैं।`),
          WALL_MARKS,
          [fives(WALL_MARKS).groups * 5, fives(WALL_MARKS).groups + fives(WALL_MARKS).more],
          bi(`Count 5, 10 ... ${fives(WALL_MARKS).groups * 5}, then ${fives(WALL_MARKS).more} more.`, `गिनो 5, 10 ... ${fives(WALL_MARKS).groups * 5}, फिर ${fives(WALL_MARKS).more} और।`),
          1,
        ),
        {
          sentence: bi(`${nameEn(ROLL.jojo)} has ___ letters.`, `${nameHi(ROLL.jojo)} में ___ अक्षर हैं।`),
          ...(() => {
            const r = { en: enLen(nameEn(ROLL.jojo)), hi: hiLen(nameHi(ROLL.jojo)) };
            return {
              options: [bi(String(r.en - 1), String(r.hi - 1)), bi(String(r.en), String(r.hi)), bi(String(r.en + 1), String(r.hi + 1))],
              answer: 1,
            };
          })(),
          why: bi(`Count them: ${letters(nameEn(ROLL.jojo)).join(' ').toUpperCase()}.`, `गिनो: ${akshars(nameHi(ROLL.jojo)).join(', ')}।`),
        },
        textFill(
          bi('A fan needs ___ to work.', 'पंखे को चलने के लिए ___ चाहिए।'),
          bi('electricity', 'बिजली'),
          [bi('water', 'पानी'), bi('food', 'भोजन')],
          bi('A fan stops when there is no electricity.', 'बिजली न हो तो पंखा रुक जाता है।'),
          2,
        ),
        textFill(
          bi(`The first captain has the ___ letters.`, 'पहले नायक के नाम में सबसे ___ अक्षर हैं।'),
          bi('most', 'अधिक'),
          [bi('fewest', 'कम')],
          bi(`${CAPTAINS.en.first} has ${enLen(CAPTAINS.en.first)} letters: the most.`, `${CAPTAINS.hi.first} में ${hiLen(CAPTAINS.hi.first)} अक्षर हैं: सबसे अधिक।`),
          1,
        ),
      ],
    },
  ],
};
