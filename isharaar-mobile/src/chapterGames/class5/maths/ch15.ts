/**
 * Chapter games for Class 5 Maths, chapter 15: Data Through Pictures (चित्रों के माध्यम से आँकड़े). Book: Maths Mela,
 * eemm115.pdf / ehmm115.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with
 * `c5-maths-ch15-`. Test: __tests__/chapterGames/class5/maths/ch15.test.ts.
 *
 * All data comes from the lesson file, so games and lessons agree; every answer is computed.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { bars } from '@/lineart/gen/datahandling';
import type { Bi } from '@/lineart/scene';
import { fillNum, matchRound, orderRound, quizNum, quizText, sortRound, trueFalse } from '@/lineart/gen/class5/maths/ch9to15-games';
import { ACTIVITIES, DEEPTI, FEEDS, FOOD, FOOD_TOTAL, JOSEPH, RAMAN, SHEELA, TV, counted, pictograph, tvCount, type Icon } from '@/lineart/lessons/class5/maths/ch15';

const S = (t: string | number): Bi => ({ en: String(t), hi: String(t) });
const sum = (xs: readonly number[]): number => xs.reduce((a, b) => a + b, 0);

/** One pictograph row to read: label, icon, icons, scale. */
export const READ_ROWS: ReadonlyArray<{ label: Bi; kind: Icon; icons: number; scale: number; unit: Bi }> = [
  { ...JOSEPH.rows[0], kind: 'train', scale: JOSEPH.scale, unit: bi('toys', 'खिलौने') },
  { ...JOSEPH.rows[1], kind: 'board', scale: JOSEPH.scale, unit: bi('board games', 'बोर्ड-खेल') },
  { ...JOSEPH.rows[2], kind: 'racket', scale: JOSEPH.scale, unit: bi('sports items', 'खेल-कूद की वस्तुएँ') },
  { ...DEEPTI.rows[0], kind: 'scooter', scale: DEEPTI.scale, unit: bi('two-wheelers', 'दोपहिया वाहन') },
  { ...DEEPTI.rows[1], kind: 'scooter', scale: DEEPTI.scale, unit: bi('two-wheelers', 'दोपहिया वाहन') },
  { ...DEEPTI.rows[2], kind: 'scooter', scale: DEEPTI.scale, unit: bi('two-wheelers', 'दोपहिया वाहन') },
];

const rowScene = (r: (typeof READ_ROWS)[number]) =>
  picture(d => {
    pictograph(d, [{ label: r.label, icons: r.icons }], r.kind, { en: `= ${r.scale} ${r.unit.en}`, hi: `= ${r.scale} ${r.unit.hi}` }, { y: 70, rowH: 50, labelW: 84, gap: 17 });
  });

const foodScene = picture(d => {
  bars(d, {
    x: 34,
    y: 30,
    w: 276,
    h: 150,
    values: FOOD.map(f => f.kg),
    labels: FOOD.map(f => ({ en: `${f.food.en}\n${f.day.en.slice(0, 3)}`, hi: `${f.food.hi}\n${f.day.hi}` })),
    max: 10,
    step: 1,
    at: 0.1,
    stagger: true,
    labelSize: 12,
  });
});
const sheelaScene = picture(d => {
  bars(d, { x: 40, y: 22, w: 260, h: 150, values: SHEELA, labels: ACTIVITIES, max: 10, step: 1, labelEvery: 2, at: 0.1, stagger: true, labelSize: 12 });
});

const foodNames = FOOD.map(f => f.food);
const maxFood = FOOD.reduce((a, b) => (b.kg > a.kg ? b : a));
const minFood = FOOD.reduce((a, b) => (b.kg < a.kg ? b : a));
const tuesday = FOOD[1];
const josephC = counted(JOSEPH);
const [monC, wedC, friC] = counted(DEEPTI) as [number, number, number];

/** "k icons of s" cards, sorted by whether they stand for more than a limit. */
export const ICON_SORTS: ReadonlyArray<{ limit: number; cards: ReadonlyArray<readonly [number, number]> }> = [
  {
    limit: 30,
    cards: [
      [8, 5],
      [4, 3],
      [12, 3],
      [10, 5],
      [8, 3],
      [6, 5],
    ],
  },
  {
    limit: 20,
    cards: [
      [5, 4],
      [7, 3],
      [3, 10],
      [9, 2],
      [4, 6],
      [2, 10],
    ],
  },
];
const iconCard = ([k, s]: readonly [number, number]): Bi => bi(`${k} icons of ${s}`, `${k} प्रतीक, हर एक ${s}`);

export const CHAPTER_15_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 15,
  topicId: 'class5.maths.15',
  games: [
    {
      id: 'c5-maths-ch15-pictographs',
      kind: 'quiz',
      title: bi('Read the pictograph', 'चित्रालेख पढ़ो'),
      intro: bi('Count the icons, then use the key.', 'प्रतीक गिनो, फिर कुंजी देखो।'),
      rounds: READ_ROWS.map((r, i) =>
        quizNum(
          bi(`How many ${r.unit.en} does this row show?`, `यह पंक्ति कितने ${r.unit.hi} दिखाती है?`),
          r.icons * r.scale,
          [r.icons, r.icons + r.scale, r.icons * r.scale + r.scale],
          bi(`${r.icons} icons × ${r.scale} = ${r.icons * r.scale}.`, `${r.icons} प्रतीक × ${r.scale} = ${r.icons * r.scale}।`),
          i,
          rowScene(r),
        ),
      ),
    },
    {
      id: 'c5-maths-ch15-bar-graphs',
      kind: 'quiz',
      title: bi('Read the bar graph', 'दंड आरेख पढ़ो'),
      intro: bi('Read the top of each bar on the scale.', 'हर दंड का शीर्ष पैमाने पर पढ़ो।'),
      rounds: [
        quizText(bi('Which food was wasted the most?', 'कौन-सा भोजन सबसे अधिक व्यर्थ हुआ?'), maxFood.food, foodNames.filter(f => f !== maxFood.food).slice(2, 4), bi(`The tallest bar: ${maxFood.food.en}, ${maxFood.kg} kg.`, `सबसे ऊँचा दंड: ${maxFood.food.hi}, ${maxFood.kg} कि.ग्रा.।`), 0, foodScene),
        quizText(bi('Which food was wasted the least?', 'कौन-सा भोजन सबसे कम व्यर्थ हुआ?'), minFood.food, foodNames.filter(f => f !== minFood.food).slice(0, 2), bi(`The shortest bar: ${minFood.food.en}, ${minFood.kg} kg.`, `सबसे छोटा दंड: ${minFood.food.hi}, ${minFood.kg} कि.ग्रा.।`), 1, foodScene),
        quizNum(bi('How many kg were wasted on Tuesday?', 'मंगलवार को कितने कि.ग्रा. व्यर्थ हुआ?'), tuesday?.kg ?? 6, [5, 7, 8], bi('The Paratha bar reaches 6.', 'पराठा का दंड 6 तक है।'), 2, foodScene),
        quizNum(bi('How many kg were wasted in all five days?', 'पाँचों दिनों में कुल कितने कि.ग्रा. व्यर्थ हुआ?'), FOOD_TOTAL, [25, 28, 35], bi('5 + 6 + 8 + 7 + 4 = 30.', '5 + 6 + 8 + 7 + 4 = 30।'), 0, foodScene),
        quizNum(bi(`1 kg feeds ${FEEDS} children. How many could all the waste feed?`, `1 कि.ग्रा. से ${FEEDS} बच्चे। पूरे व्यर्थ भोजन से कितने?`), FOOD_TOTAL * FEEDS, [30, 33, 60], bi('30 × 3 = 90 children.', '30 × 3 = 90 बच्चे।'), 1, foodScene),
        quizNum(bi('How many hours does Sheela sleep?', 'शीला कितने घंटे सोती है?'), SHEELA[0], [7, 9, 10], bi('The sleeping bar reaches 8.', 'शयन का दंड 8 तक है।'), 2, sheelaScene),
      ],
    },
    {
      id: 'c5-maths-ch15-match',
      kind: 'match',
      title: bi('Match the data', 'आँकड़े मिलाओ'),
      rounds: [
        matchRound(bi("Joseph Uncle's items, 1 icon = 5.", 'जोसेफ चाचा की वस्तुएँ, 1 प्रतीक = 5।'), JOSEPH.rows.map((r, i) => [bi(`${r.label.en}: ${r.icons} icons`, `${r.label.hi}: ${r.icons} प्रतीक`), S(josephC[i] ?? 0)] as const)),
        matchRound(bi("Deepti's two-wheelers, 1 icon = 3.", 'दीप्ति के दोपहिया वाहन, 1 प्रतीक = 3।'), DEEPTI.rows.map(r => [bi(`${r.label.en}: ${r.icons} icons`, `${r.label.hi}: ${r.icons} प्रतीक`), S(r.icons * DEEPTI.scale)] as const)),
        matchRound(bi("Sheela's hours.", 'शीला के घंटे।'), ACTIVITIES.map((a, i) => [a, S(SHEELA[i] ?? 0)] as const)),
        matchRound(bi('Which day was each food?', 'कौन-सा भोजन किस दिन?'), FOOD.map(f => [f.food, f.day] as const)),
        matchRound(bi('Children for each TV time.', 'टी.वी. के हर समय के बच्चे।'), [
          [TV[0]?.label ?? S('½'), S(tvCount(m => m === 30))],
          [TV[1]?.label ?? S('1'), S(tvCount(m => m === 60))],
          [TV[2]?.label ?? S('1½'), S(tvCount(m => m === 90))],
          [bi('2 hours or more', '2 घंटे या अधिक'), S(tvCount(m => m >= 120))],
        ]),
      ],
    },
    {
      id: 'c5-maths-ch15-sort',
      kind: 'sort',
      title: bi('Sort the data', 'आँकड़े छाँटो'),
      rounds: [
        sortRound(
          bi('Who spends more time on it?', 'इसमें अधिक समय कौन देता है?'),
          [bi('Raman', 'रमन'), bi('Sheela', 'शीला')],
          [ACTIVITIES.filter((_, i) => (RAMAN[i] ?? 0) > (SHEELA[i] ?? 0)), ACTIVITIES.filter((_, i) => (SHEELA[i] ?? 0) > (RAMAN[i] ?? 0))],
          bi('Compare the table with the bar graph, activity by activity.', 'तालिका और दंड आरेख को हर गतिविधि पर मिलाओ।'),
        ),
        sortRound(
          bi('How much was wasted?', 'कितना व्यर्थ हुआ?'),
          [bi('more than 5 kg', '5 कि.ग्रा. से अधिक'), bi('5 kg or less', '5 कि.ग्रा. या कम')],
          [FOOD.filter(f => f.kg > 5).map(f => f.food), FOOD.filter(f => f.kg <= 5).map(f => f.food)],
          bi('Sandwich is exactly 5 kg, so it is not more than 5.', 'सैंडविच ठीक 5 कि.ग्रा. है, 5 से अधिक नहीं।'),
        ),
        ...ICON_SORTS.map(({ limit, cards }) =>
          sortRound(
            bi('How many do the icons stand for?', 'प्रतीक कितने को दिखाते हैं?'),
            [bi(`more than ${limit}`, `${limit} से अधिक`), bi(`${limit} or fewer`, `${limit} या कम`)],
            [cards.filter(([k, s]) => k * s > limit).map(iconCard), cards.filter(([k, s]) => k * s <= limit).map(iconCard)],
            bi('Multiply the icons by what one icon stands for.', 'प्रतीकों को एक प्रतीक के मान से गुणा करो।'),
          ),
        ),
        sortRound(
          bi('Sort the TV times.', 'टी.वी. के समय छाँटो।'),
          [bi('less than 2 hours', '2 घंटे से कम'), bi('2 hours or more', '2 घंटे या अधिक')],
          [TV.filter(r => r.mins < 120).map(r => r.label), TV.filter(r => r.mins >= 120).map(r => r.label)],
        ),
      ],
    },
    {
      id: 'c5-maths-ch15-true-false',
      kind: 'true_false',
      title: bi('True or false: data', 'सत्य या असत्य: आँकड़े'),
      rounds: [
        trueFalse(bi('More children watch TV for 2 hours than for half an hour.', 'आधे घंटे की तुलना में 2 घंटे टी.वी. देखने वाले बच्चे अधिक हैं।'), tvCount(m => m === 120) > tvCount(m => m === 30), bi(`2 hours: ${tvCount(m => m === 120)}; half an hour: ${tvCount(m => m === 30)}.`, `2 घंटे: ${tvCount(m => m === 120)}; आधा घंटा: ${tvCount(m => m === 30)}।`)),
        trueFalse(bi('8 toy icons with 1 icon = 5 means 40 toys.', '8 खिलौना प्रतीक, 1 प्रतीक = 5, यानी 40 खिलौने।'), josephC[0] === 40, bi('8 × 5 = 40.', '8 × 5 = 40।')),
        trueFalse(bi('Deepti saw more two-wheelers on Wednesday than on Monday.', 'दीप्ति ने सोमवार से अधिक दोपहिया वाहन बुधवार को देखे।'), wedC > monC, bi(`Wednesday ${wedC}, Monday ${monC}.`, `बुधवार ${wedC}, सोमवार ${monC}।`)),
        trueFalse(bi("Raman's and Sheela's hours both add up to 24.", 'रमन और शीला दोनों के घंटों का योग 24 है।'), sum(RAMAN) === 24 && sum(SHEELA) === 24, bi('A whole day has 24 hours.', 'पूरे दिन में 24 घंटे होते हैं।')),
        trueFalse(bi('Sheela spends less time in school than Raman.', 'शीला रमन से कम समय विद्यालय में बिताती है।'), (SHEELA[1] ?? 0) < (RAMAN[1] ?? 0), bi(`Sheela ${SHEELA[1]} hours, Raman ${RAMAN[1]} hours.`, `शीला ${SHEELA[1]} घंटे, रमन ${RAMAN[1]} घंटे।`)),
        trueFalse(bi('The canteen wasted the most food on Wednesday.', 'भोजनालय में सबसे अधिक भोजन बुधवार को व्यर्थ हुआ।'), maxFood.day.en === 'Wednesday', bi('Khichdi, on Wednesday, has the tallest bar.', 'बुधवार की खिचड़ी का दंड सबसे ऊँचा है।')),
      ],
    },
    {
      id: 'c5-maths-ch15-fill',
      kind: 'fill_blank',
      title: bi('Fill in the numbers', 'संख्याएँ भरो'),
      rounds: [
        fillNum(bi('___ children said they watch over 2 hours of TV a day.', '___ बच्चे रोज़ 2 घंटे से ज़्यादा टी.वी. देखते हैं।'), tvCount(m => m > 120), [6, 9, 13], bi('Only the last row: 3.', 'केवल आखिरी पंक्ति: 3।'), 0),
        fillNum(bi('Joseph Uncle has ___ play items in all.', 'जोसेफ चाचा के पास कुल ___ खेल सामग्री है।'), sum(josephC), [30, 120, 160], bi('40 + 50 + 60 = 150.', '40 + 50 + 60 = 150।'), 1),
        fillNum(bi('Over three days Deepti counted ___ two-wheelers.', 'तीन दिनों में दीप्ति ने ___ दोपहिया वाहन गिने।'), monC + wedC + friC, [24, 36, 60], bi('24 + 12 + 36 = 72.', '24 + 12 + 36 = 72।'), 2),
        fillNum(bi('Friday had ___ more two-wheelers than Wednesday.', 'शुक्रवार को बुधवार से ___ अधिक दोपहिया वाहन थे।'), friC - wedC, [8, 12, 36], bi('36 − 12 = 24.', '36 − 12 = 24।'), 0),
        fillNum(bi('Sheela studies ___ hours more than Raman.', 'शीला रमन से ___ घंटे अधिक पढ़ती है।'), (SHEELA[2] ?? 0) - (RAMAN[2] ?? 0), [1, 4, 6], bi('4 − 2 = 2.', '4 − 2 = 2।'), 1),
        fillNum(bi('8 icons show 24 two-wheelers, so 1 icon stands for ___.', '8 प्रतीक 24 वाहन दिखाते हैं, अतः 1 प्रतीक = ___।'), 24 / 8, [2, 4, 8], bi('24 ÷ 8 = 3.', '24 ÷ 8 = 3।'), 2),
      ],
    },
    {
      id: 'c5-maths-ch15-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        orderRound(bi('Food waste, least first.', 'भोजन की व्यर्थता, सबसे कम पहले।'), [...FOOD].sort((a, b) => a.kg - b.kg).map(f => f.food)),
        orderRound(bi('Days, fewest two-wheelers first.', 'दिन, सबसे कम दोपहिया वाहन पहले।'), [...DEEPTI.rows].sort((a, b) => a.icons - b.icons).map(r => r.label)),
        orderRound(bi("Sheela's activities, most hours first.", 'शीला की गतिविधियाँ, सबसे अधिक घंटे पहले।'), ACTIVITIES.map((a, i) => ({ a, h: SHEELA[i] ?? 0 })).sort((p, q) => q.h - p.h).map(x => x.a)),
        orderRound(bi('Make a pictograph.', 'चित्रालेख बनाओ।'), [
          bi('Collect the data', 'आँकड़े एकत्र करो'),
          bi('Choose a scale', 'पैमाना चुनो'),
          bi('Draw the icons in rows', 'पंक्तियों में प्रतीक बनाओ'),
          bi('Write the key', 'कुंजी लिखो'),
        ]),
        orderRound(
          bi("Raman's activities, most hours first.", 'रमन की गतिविधियाँ, सबसे अधिक घंटे पहले।'),
          [0, 1, 2, 4].map(i => ({ a: ACTIVITIES[i] ?? S(''), h: RAMAN[i] ?? 0 })).sort((p, q) => q.h - p.h).map(x => x.a),
        ),
      ],
    },
  ],
};
