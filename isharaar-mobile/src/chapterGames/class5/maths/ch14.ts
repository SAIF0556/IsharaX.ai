/**
 * Chapter games for Class 5 Maths, chapter 14: Maps and Locations (मानचित्र और अवस्थितियाँ). Book: Maths Mela,
 * eemm114.pdf / ehmm114.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c5-maths-ch14-`. Test: __tests__/chapterGames/class5/maths/ch14.test.ts.
 *
 * Directions, routes and grid positions all come from the lesson file's data, so the games and lessons agree.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import { fillNum, fillText, matchRound, orderRound, quizText, sortRound, trueFalse } from '@/lineart/gen/class5/maths/ch9to15-games';
import {
  ANT_ROUTES,
  DIRS,
  DIR_NAME,
  ZOO,
  animalAt,
  behind,
  child,
  compass,
  leftOf,
  pos,
  rightOf,
  routeLength,
  shortest,
  walk,
  zooGrid,
  type Dir,
  type Move,
} from '@/lineart/lessons/class5/maths/ch14';

const S = (t: string): Bi => ({ en: t, hi: t });
const zooName = (p: readonly [number, number]): Bi => animalAt(p) ?? S('?');
const moveBi = ([d, k]: Move): Bi => ({ en: `${k} cm ${d}`, hi: `${DIR_NAME[d].hi} ${k} से.मी.` });

/** "Facing X, which way is your left / right hand, or behind you?" */
type Side = 'left' | 'right' | 'behind';
const SIDE: Record<Side, { f: (d: Dir) => Dir; en: string; hi: string }> = {
  left: { f: leftOf, en: 'Which way does your left hand point?', hi: 'बायाँ हाथ किस दिशा में है?' },
  right: { f: rightOf, en: 'Which way does your right hand point?', hi: 'दायाँ हाथ किस दिशा में है?' },
  behind: { f: behind, en: 'Which way is behind you?', hi: 'पीछे कौन-सी दिशा है?' },
};
export const FACING_QUIZ: ReadonlyArray<readonly [Dir, Side]> = [
  ['east', 'left'],
  ['east', 'right'],
  ['north', 'right'],
  ['north', 'behind'],
  ['south', 'left'],
  ['west', 'right'],
];

const facingScene = (facing: Dir) =>
  picture(d => {
    compass(d, [270, 50], 16, 0.1);
    child(d, [150, 125], facing, 0.2);
  });

/** Zoo positions to find on the map. */
export const FIND: ReadonlyArray<readonly [number, number]> = [
  [6, 4],
  [2, 6],
  [10, 9],
  [3, 10],
  [1, 4],
  [10, 6],
];
/** The zoo map with every animal on it; the player reads the grid. */
const zooScene = picture(d => {
  const P = zooGrid(d, 0.1);
  ZOO.forEach((a, i) => {
    d.circle(P(a.at), 4.5, { role: 'primary', fill: 'primary', fillOpacity: 1, at: 0.3 + i * 0.1 });
    d.text([P(a.at)[0] + 7, P(a.at)[1] - 5], a.name, { size: 12, anchor: a.at[0] > 8 ? 'end' : 'start', at: 0.3 + i * 0.1 });
  });
});

const others = (right: Bi, pool: readonly Bi[], k = 2): Bi[] => pool.filter(b => b.en !== right.en).slice(0, k);

const VERTICAL = (d: Dir) => d === 'north' || d === 'south';
export const SORT_MOVES: ReadonlyArray<readonly Move[]> = [
  [...ANT_ROUTES.apple, ...ANT_ROUTES.laddoos],
  [...ANT_ROUTES.bread, ...ANT_ROUTES.sugar, ['east', 4]],
  [
    ['north', 1],
    ['west', 2],
    ['south', 4],
    ['east', 5],
  ],
  [
    ['east', 6],
    ['north', 2],
    ['west', 1],
    ['south', 3],
    ['north', 7],
  ],
  [
    ['south', 6],
    ['west', 4],
    ['north', 5],
    ['east', 7],
  ],
];

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 14,
  topicId: 'class5.maths.14',
  games: [
    {
      id: 'c5-maths-ch14-facing',
      kind: 'quiz',
      title: bi('Which way?', 'कौन-सी दिशा?'),
      intro: bi('Stand like the child in the picture and turn.', 'चित्र के बच्चे की तरह खड़े होकर मुड़ो।'),
      rounds: FACING_QUIZ.map(([facing, side], i) => {
        const right = DIR_NAME[SIDE[side].f(facing)];
        return quizText(
          bi(`You face ${facing}. ${SIDE[side].en}`, `तुम्हारा मुख ${DIR_NAME[facing].hi} की ओर है। ${SIDE[side].hi}`),
          right,
          others(right, DIRS.map(d => DIR_NAME[d])),
          bi(`Facing ${facing}: left is ${leftOf(facing)}, right is ${rightOf(facing)}, behind is ${behind(facing)}.`, `${DIR_NAME[facing].hi} की ओर मुख: बायाँ ${DIR_NAME[leftOf(facing)].hi}, दायाँ ${DIR_NAME[rightOf(facing)].hi}, पीछे ${DIR_NAME[behind(facing)].hi}।`),
          i,
          facingScene(facing),
        );
      }),
    },
    {
      id: 'c5-maths-ch14-zoo',
      kind: 'quiz',
      title: bi('Who lives here?', 'यहाँ कौन रहता है?'),
      intro: bi('Move east first, then north.', 'पहले पूर्व, फिर उत्तर चलो।'),
      rounds: FIND.map((p, i) => {
        const right = zooName(p);
        const swapped = animalAt([p[1], p[0]]);
        const pool = [swapped, ...ZOO.map(a => a.name)].filter((b): b is Bi => !!b);
        return quizText(
          bi(`Which animal is at ${pos(p)}?`, `${pos(p)} पर कौन-सा जानवर है?`),
          right,
          others(right, pool),
          bi(`${p[0]} steps east, then ${p[1]} steps north: the ${right.en}.`, `${p[0]} कदम पूर्व, फिर ${p[1]} कदम उत्तर: ${right.hi}।`),
          i + 1,
          zooScene,
        );
      }),
    },
    {
      id: 'c5-maths-ch14-match',
      kind: 'match',
      title: bi('Match the places and directions', 'स्थान और दिशाएँ मिलाओ'),
      rounds: [
        matchRound(
          bi('How does the ant reach each food?', 'चींटी हर भोजन तक कैसे पहुँचती है?'),
          (['laddoos', 'sugar', 'bread'] as const).map(k => [bi(k, { laddoos: 'लड्डू', sugar: 'शक्कर', bread: 'ब्रेड' }[k]), { en: ANT_ROUTES[k].map(m => moveBi(m).en).join(', '), hi: ANT_ROUTES[k].map(m => moveBi(m).hi).join(', ') }] as const),
        ),
        matchRound(
          bi('Match each position to its animal.', 'हर स्थिति को उसके जानवर से मिलाओ।'),
          ZOO.slice(0, 4).map(a => [S(pos(a.at)), a.name] as const),
        ),
        matchRound(
          bi('Match each position to its animal.', 'हर स्थिति को उसके जानवर से मिलाओ।'),
          ZOO.slice(4, 8).map(a => [S(pos(a.at)), a.name] as const),
        ),
        matchRound(
          bi('Manu faces the rising Sun. Match each side.', 'मनु उगते सूर्य की ओर है। हर ओर मिलाओ।'),
          [
            [bi('in front', 'सामने'), DIR_NAME.east],
            [bi('left hand', 'बायाँ हाथ'), DIR_NAME[leftOf('east')]],
            [bi('right hand', 'दायाँ हाथ'), DIR_NAME[rightOf('east')]],
            [bi('behind', 'पीछे'), DIR_NAME[behind('east')]],
          ],
        ),
        matchRound(
          bi('Match the short form on a map.', 'मानचित्र के संक्षिप्त रूप मिलाओ।'),
          DIRS.map(d => [bi(d[0]?.toUpperCase() ?? '', { north: 'उ.', east: 'पू.', south: 'द.', west: 'प.' }[d]), DIR_NAME[d]] as const),
        ),
      ],
    },
    {
      id: 'c5-maths-ch14-sort',
      kind: 'sort',
      title: bi('Up-down or across?', 'ऊपर-नीचे या आर-पार?'),
      intro: bi('On a map, north is at the top.', 'मानचित्र में उत्तर ऊपर होता है।'),
      rounds: SORT_MOVES.map(moves =>
        sortRound(
          bi('Sort each move.', 'हर चाल को छाँटो।'),
          [bi('up or down the map', 'मानचित्र पर ऊपर या नीचे'), bi('across the map', 'मानचित्र पर आर-पार')],
          [moves.filter(m => VERTICAL(m[0])).map(moveBi), moves.filter(m => !VERTICAL(m[0])).map(moveBi)],
          bi('North and south go up and down; east and west go across.', 'उत्तर और दक्षिण ऊपर-नीचे; पूर्व और पश्चिम आर-पार।'),
        ),
      ),
    },
    {
      id: 'c5-maths-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false: maps', 'सही या गलत: मानचित्र'),
      rounds: [
        trueFalse(bi('Facing the rising Sun, your left hand points north.', 'उगते सूर्य की ओर मुख हो तो बायाँ हाथ उत्तर की ओर होता है।'), leftOf('east') === 'north', bi('You face east, and north is on your left.', 'मुख पूर्व की ओर है, उत्तर बाईं ओर है।')),
        trueFalse(bi('The Sun rises in the west.', 'सूर्य पश्चिम में उगता है।'), false, bi('The Sun rises in the east.', 'सूर्य पूर्व में उगता है।')),
        trueFalse(bi('On most maps, north is at the top.', 'अधिकतर मानचित्रों में उत्तर ऊपर होता है।'), true, bi('That is why maps carry an arrow for north.', 'इसीलिए मानचित्र पर उत्तर का तीर होता है।')),
        trueFalse(bi('(1, 4) and (4, 1) are the same place.', '(1, 4) और (4, 1) एक ही स्थान हैं।'), zooName([1, 4]).en === zooName([4, 1]).en, bi(`(1, 4) is the ${zooName([1, 4]).en}; (4, 1) is the ${zooName([4, 1]).en}.`, `(1, 4) पर ${zooName([1, 4]).hi}, (4, 1) पर ${zooName([4, 1]).hi}।`)),
        trueFalse(bi('The shortest way from the ant to the apple is 10 cm.', 'चींटी से सेब तक सबसे छोटा मार्ग 10 से.मी. है।'), shortest(walk(ANT_ROUTES.apple)) === 10, bi(`It is ${shortest(walk(ANT_ROUTES.apple))} cm: 3 east and 3 south.`, `यह ${shortest(walk(ANT_ROUTES.apple))} से.मी. है: 3 पूर्व और 3 दक्षिण।`)),
        trueFalse(bi('If you face north, east is on your right.', 'उत्तर की ओर मुख हो तो पूर्व दाईं ओर होता है।'), rightOf('north') === 'east', bi('Turn right from north and you face east.', 'उत्तर से दाईं ओर मुड़ो तो पूर्व मिलता है।')),
      ],
    },
    {
      id: 'c5-maths-ch14-fill',
      kind: 'fill_blank',
      title: bi('Fill in the direction', 'दिशा भरो'),
      rounds: [
        fillText(bi('Manu faces the rising Sun. He faces ___.', 'मनु उगते सूर्य की ओर है। उसका मुख ___ की ओर है।'), DIR_NAME.east, [DIR_NAME.west, DIR_NAME.north], bi('The Sun rises in the east.', 'सूर्य पूर्व में उगता है।'), 0),
        fillText(bi('To get to the laddoos, the ant crawls 2 cm towards the ___.', 'लड्डू तक पहुँचने के लिए चींटी ___ की ओर 2 से.मी. चलती है।'), DIR_NAME[ANT_ROUTES.laddoos[0]?.[0] ?? 'east'], [DIR_NAME.west, DIR_NAME.south], bi('The laddoos are to the right of the ant: east.', 'लड्डू चींटी के दाईं ओर हैं: पूर्व।'), 1),
        fillText(bi('Facing south, your right hand points ___.', 'दक्षिण की ओर मुख हो तो दायाँ हाथ ___ की ओर होता है।'), DIR_NAME[rightOf('south')], [DIR_NAME.east, DIR_NAME.north], bi('Facing south, west is on your right.', 'दक्षिण की ओर मुख हो तो पश्चिम दाईं ओर होता है।'), 2),
        fillNum(bi('The tortoise is at (___, 1).', 'कछुआ (___, 1) पर है।'), ZOO[1]?.at[0] ?? 4, [1, 2, 6], bi('Move 4 steps east, then 1 north: (4, 1).', '4 कदम पूर्व, फिर 1 उत्तर: (4, 1)।'), 0),
        fillNum(bi("The ant's route to the apple is ___ cm long.", 'चींटी का सेब तक का मार्ग ___ से.मी. लंबा है।'), routeLength(ANT_ROUTES.apple), [6, 8, 12], bi('5 + 3 + 2 = 10 cm.', '5 + 3 + 2 = 10 से.मी.।'), 1),
        fillText(bi('The bus drives east and turns ___ to go south.', 'बस पूर्व की ओर जाती है और दक्षिण जाने के लिए ___ मुड़ती है।'), bi('right', 'दाईं ओर'), [bi('left', 'बाईं ओर'), bi('back', 'पीछे')], bi('Facing east, south is on your right.', 'पूर्व की ओर मुख हो तो दक्षिण दाईं ओर होता है।'), 2),
      ],
    },
    {
      id: 'c5-maths-ch14-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      rounds: [
        orderRound(bi('Reach the tortoise at (4, 1).', '(4, 1) पर कछुए तक पहुँचो।'), [
          bi('Start at 0', '0 से शुरू करो'),
          bi('Move 4 steps east', '4 कदम पूर्व चलो'),
          bi('Move 1 step north', '1 कदम उत्तर चलो'),
          bi('Find the tortoise', 'कछुआ मिला'),
        ]),
        orderRound(bi('Turn right each time, starting at north.', 'उत्तर से शुरू करके हर बार दाईं ओर मुड़ो।'), [DIR_NAME.north, DIR_NAME[rightOf('north')], DIR_NAME[rightOf(rightOf('north'))], DIR_NAME[leftOf('north')]]),
        orderRound(bi('The school bus route.', 'विद्यालय बस का मार्ग।'), [
          bi('Leave the parking', 'पार्किंग से चलो'),
          bi('Drive north', 'उत्तर की ओर चलो'),
          bi('Turn right to Stop 1', 'दाएँ मुड़कर स्टॉप 1'),
          bi('Turn right to Stop 2', 'दाएँ मुड़कर स्टॉप 2'),
        ]),
        orderRound(bi("The ant's long way to the apple.", 'चींटी का सेब तक लंबा मार्ग।'), ANT_ROUTES.apple.map(moveBi)),
        orderRound(
          bi('Animals from west to east (left to right).', 'जानवर पश्चिम से पूर्व (बाएँ से दाएँ)।'),
          [ZOO[0], ZOO[3], ZOO[4], ZOO[6]]
            .filter((a): a is (typeof ZOO)[number] => !!a)
            .slice()
            .sort((a, b) => a.at[0] - b.at[0])
            .map(a => a.name),
        ),
      ],
    },
  ],
};
