/**
 * Chapter games for Class 6 Mathematics, chapter 4: Data Handling and Presentation (आँकड़ों का प्रबंधन और प्रस्तुतीकरण).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `maths-ch4-`.
 * Test: __tests__/chapterGames/class6/maths/ch4.test.ts.
 * Pictures and answers are computed from the small data tables below.
 */
import { picture } from '@/chapterGames/build';
import { bi, num, numFill, numQuiz, textFill, textQuiz, tf } from '@/chapterGames/class6/maths/maths-games-util';
import type { Bi, ChapterGame, ChapterGames, Scene } from '@/chapterGames/types';

interface Row {
  en: string;
  hi: string;
  value: number;
}

const FRUIT: Row[] = [
  { en: 'Mango', hi: 'आम', value: 20 },
  { en: 'Banana', hi: 'केला', value: 35 },
  { en: 'Apple', hi: 'सेब', value: 15 },
];
const GAMES_DATA: Row[] = [
  { en: 'Cricket', hi: 'क्रिकेट', value: 12 },
  { en: 'Kabaddi', hi: 'कबड्डी', value: 8 },
  { en: 'Football', hi: 'फुटबॉल', value: 6 },
];

const rowBi = (r: Row): Bi => bi(r.en, r.hi);
const total = (rows: readonly Row[]): number => rows.reduce((s, r) => s + r.value, 0);
const maxRow = (rows: readonly Row[]): Row => rows.reduce((m, r) => (r.value > m.value ? r : m));
const minRow = (rows: readonly Row[]): Row => rows.reduce((m, r) => (r.value < m.value ? r : m));

/** A pictograph: one circle per `key` children in each row; a half circle (arc) is not drawn, so values are multiples of key. */
function pictograph(rows: readonly Row[], key: number): Scene {
  return picture(d => {
    rows.forEach((r, i) => {
      const y = 50 + i * 42;
      d.text([60, y + 5], bi(r.en, r.hi), { size: 14 });
      for (let k = 0; k < r.value / key; k++) {
        d.circle([115 + k * 18, y], 7, { fill: 'primary', dur: 0.2 });
        d.after(0.05);
      }
    });
    d.text([160, 205], bi(`Key: 1 circle = ${key}`, `कुंजी: 1 वृत्त = ${key}`), { size: 14, role: 'accent' });
  });
}

/** A column graph with a mark every `unit`. */
function bars(rows: readonly Row[], unit: number): Scene {
  return picture(d => {
    const top = Math.ceil(Math.max(...rows.map(r => r.value)) / unit) * unit;
    const y = (v: number) => 180 - (v / top) * 130;
    d.line([60, 180], [290, 180], { dur: 0.4 });
    d.line([60, 180], [60, 40], { dur: 0.4 });
    for (let v = 0; v <= top; v += unit) {
      d.line([55, y(v)], [60, y(v)], { dur: 0.1 });
      d.text([42, y(v) + 4], String(v), { size: 11, anchor: 'end' });
    }
    rows.forEach((r, i) => {
      const x = 90 + i * 70;
      d.rect([x, y(r.value)], [x + 40, 180], { fill: 'primary', fillOpacity: 0.5, dur: 0.5 });
      d.after(0.2);
      d.text([x + 20, 198], bi(r.en, r.hi), { size: 12 });
    });
  });
}

const KEY_SYMBOL = bi('the key', 'कुंजी');

const GAMES: ChapterGame[] = [
  {
    id: 'maths-ch4-read-pictograph',
    kind: 'quiz',
    title: bi('Read the pictograph', 'चित्रालेख पढ़ो'),
    intro: bi('Use the key to find each number.', 'कुंजी से हर संख्या ज्ञात करो।'),
    rounds: [
      numQuiz(bi('How many mangoes?', 'आम कितने हैं?'), FRUIT[0]!.value, [FRUIT[0]!.value / 5, FRUIT[1]!.value, FRUIT[2]!.value], bi(`${FRUIT[0]!.value / 5} circles × 5 = ${FRUIT[0]!.value}.`, `${FRUIT[0]!.value / 5} वृत्त × 5 = ${FRUIT[0]!.value}।`), 0, pictograph(FRUIT, 5)),
      numQuiz(bi('How many bananas?', 'केले कितने हैं?'), FRUIT[1]!.value, [FRUIT[1]!.value / 5, FRUIT[0]!.value, 30], bi(`${FRUIT[1]!.value / 5} circles × 5 = ${FRUIT[1]!.value}.`, `${FRUIT[1]!.value / 5} वृत्त × 5 = ${FRUIT[1]!.value}।`), 1, pictograph(FRUIT, 5)),
      textQuiz(bi('Which fruit is the most?', 'कौन-सा फल सबसे अधिक है?'), rowBi(maxRow(FRUIT)), [rowBi(minRow(FRUIT)), rowBi(FRUIT[0]!)], bi('It has the most circles.', 'इसके सबसे अधिक वृत्त हैं।'), 2, pictograph(FRUIT, 5)),
      numQuiz(bi('How many fruits in all?', 'कुल कितने फल हैं?'), total(FRUIT), [total(FRUIT) / 5, total(FRUIT) + 5, total(FRUIT) - 10], bi(`${FRUIT.map(r => r.value).join(' + ')} = ${total(FRUIT)}.`, `${FRUIT.map(r => r.value).join(' + ')} = ${total(FRUIT)}।`), 3, pictograph(FRUIT, 5)),
      numQuiz(bi('How many children play cricket?', 'कितने बच्चे क्रिकेट खेलते हैं?'), GAMES_DATA[0]!.value, [GAMES_DATA[0]!.value / 2, GAMES_DATA[1]!.value, 6], bi(`${GAMES_DATA[0]!.value / 2} circles × 2 = ${GAMES_DATA[0]!.value}.`, `${GAMES_DATA[0]!.value / 2} वृत्त × 2 = ${GAMES_DATA[0]!.value}।`), 0, pictograph(GAMES_DATA, 2)),
    ],
  },
  {
    id: 'maths-ch4-read-bar-graph',
    kind: 'quiz',
    title: bi('Read the bar graph', 'दंड आलेख पढ़ो'),
    intro: bi('Look at the height of each bar.', 'हर दंड की ऊँचाई देखो।'),
    rounds: [
      textQuiz(bi('Which bar is the tallest?', 'कौन-सा दंड सबसे ऊँचा है?'), rowBi(maxRow(GAMES_DATA)), [rowBi(minRow(GAMES_DATA)), rowBi(GAMES_DATA[1]!)], bi('The tallest bar has the biggest number.', 'सबसे ऊँचे दंड की संख्या सबसे बड़ी है।'), 0, bars(GAMES_DATA, 2)),
      numQuiz(bi('How many children like kabaddi?', 'कितने बच्चों को कबड्डी पसंद है?'), GAMES_DATA[1]!.value, [GAMES_DATA[0]!.value, GAMES_DATA[2]!.value, 10], bi('Read the height of the kabaddi bar on the side scale.', 'बगल के पैमाने पर कबड्डी के दंड की ऊँचाई पढ़ो।'), 1, bars(GAMES_DATA, 2)),
      numQuiz(bi('How many more like cricket than football?', 'क्रिकेट, फुटबॉल से कितने अधिक बच्चों को पसंद है?'), GAMES_DATA[0]!.value - GAMES_DATA[2]!.value, [GAMES_DATA[0]!.value, 8, 4], bi(`${GAMES_DATA[0]!.value} - ${GAMES_DATA[2]!.value} = ${GAMES_DATA[0]!.value - GAMES_DATA[2]!.value}.`, `${GAMES_DATA[0]!.value} - ${GAMES_DATA[2]!.value} = ${GAMES_DATA[0]!.value - GAMES_DATA[2]!.value}।`), 2, bars(GAMES_DATA, 2)),
      numQuiz(bi('How many children in all?', 'कुल कितने बच्चे हैं?'), total(GAMES_DATA), [total(GAMES_DATA) - 2, total(GAMES_DATA) + 4, GAMES_DATA[0]!.value], bi(`${GAMES_DATA.map(r => r.value).join(' + ')} = ${total(GAMES_DATA)}.`, `${GAMES_DATA.map(r => r.value).join(' + ')} = ${total(GAMES_DATA)}।`), 3, bars(GAMES_DATA, 2)),
      textQuiz(bi('Which fruit has the shortest bar?', 'किस फल का दंड सबसे छोटा है?'), rowBi(minRow(FRUIT)), [rowBi(maxRow(FRUIT)), rowBi(FRUIT[0]!)], bi('The shortest bar has the smallest number.', 'सबसे छोटे दंड की संख्या सबसे छोटी है।'), 1, bars(FRUIT, 10)),
    ],
  },
  {
    id: 'maths-ch4-true-false',
    kind: 'true_false',
    title: bi('True or false: data', 'सही या गलत: आँकड़े'),
    rounds: [
      tf(bi('In tally marks, a group of five has a crossing stroke.', 'मिलान चिह्नों में पाँच का समूह एक आड़ी रेखा से बनता है।'), true, bi('Four strokes and a crossing stroke make 5.', 'चार रेखाएँ और एक आड़ी रेखा मिलकर 5 बनती हैं।')),
      tf(bi(`In tally marks, 7 is ${Math.floor(7 / 5)} group of 5 and ${7 % 5} single strokes.`, `मिलान चिह्नों में 7 का अर्थ है ${Math.floor(7 / 5)} समूह और ${7 % 5} अकेली रेखाएँ।`), Math.floor(7 / 5) === 1 && 7 % 5 === 2, bi('One group of 5 and 2 more strokes.', 'एक 5 का समूह और 2 और रेखाएँ।')),
      tf(bi('A pictograph needs a key.', 'चित्रालेख में कुंजी आवश्यक है।'), true, bi('The key tells how many each picture stands for.', 'कुंजी बताती है कि एक चित्र कितनों को दर्शाता है।')),
      tf(bi('Frequency is how many times a value appears.', 'बारंबारता बताती है कि कोई मान कितनी बार आया।'), true, bi('Frequency means the count of a value.', 'बारंबारता का अर्थ है मान की गिनती।')),
      tf(bi('In a bar graph, the bars can have different widths.', 'दंड आलेख में दंडों की चौड़ाई अलग-अलग हो सकती है।'), false, bi('The bars are the same width; only the height shows the number.', 'दंड समान चौड़ाई के होते हैं; केवल ऊँचाई संख्या बताती है।')),
      tf(bi(`With the scale 1 unit = 10, a bar of 5 units shows ${5 * 10}.`, `पैमाना 1 इकाई = 10 हो तो 5 इकाई का दंड ${5 * 10} दर्शाता है।`), 5 * 10 === 50, bi('5 × 10 = 50.', '5 × 10 = 50।')),
      tf(bi('A pictograph has bars instead of pictures.', 'चित्रालेख में चित्रों की जगह दंड होते हैं।'), false, bi('A pictograph uses pictures; a bar graph uses bars.', 'चित्रालेख चित्रों से और दंड आलेख दंडों से बनता है।')),
    ],
  },
  {
    id: 'maths-ch4-fill-blank',
    kind: 'fill_blank',
    title: bi('Fill in the blank', 'खाली जगह भरो'),
    rounds: [
      textFill(bi('The number of times a value appears is its ___.', 'किसी मान के आने की संख्या उसकी ___ कहलाती है।'), bi('frequency', 'बारंबारता'), [bi('scale', 'पैमाना'), bi('key', 'कुंजी')], bi('This count is the frequency.', 'इस गिनती को बारंबारता कहते हैं।'), 0),
      numFill(bi('One group of tally marks stands for ___.', 'मिलान चिह्नों का एक समूह ___ को दर्शाता है।'), 5, [4, 6, 10], bi('Four strokes and one crossing stroke.', 'चार रेखाएँ और एक आड़ी रेखा।'), 1),
      textFill(bi('The ___ tells what one picture stands for.', '___ बताती है कि एक चित्र कितनों को दर्शाता है।'), KEY_SYMBOL, [bi('title', 'शीर्षक'), bi('bar', 'दंड')], bi('The key is read first.', 'पहले कुंजी पढ़ी जाती है।'), 2),
      numFill(bi('Key: 1 circle = 5. Six circles show ___.', 'कुंजी: 1 वृत्त = 5। छह वृत्त ___ दर्शाते हैं।'), 6 * 5, [6, 11, 35], bi('6 × 5 = 30.', '6 × 5 = 30।'), 3),
      textFill(bi('A graph that uses pictures is a ___.', 'चित्रों से बना आलेख ___ कहलाता है।'), bi('pictograph', 'चित्रालेख'), [bi('bar graph', 'दंड आलेख'), bi('tally', 'मिलान चिह्न')], bi('Picture + graph = pictograph.', 'चित्र + आलेख = चित्रालेख।'), 0),
      numFill(bi('Scale: 1 unit = 20. A bar of 7 units shows ___.', 'पैमाना: 1 इकाई = 20। 7 इकाई का दंड ___ दर्शाता है।'), 7 * 20, [27, 70, 14], bi('7 × 20 = 140.', '7 × 20 = 140।'), 2),
    ],
  },
  {
    id: 'maths-ch4-match',
    kind: 'match',
    title: bi('Match the words', 'शब्द मिलाओ'),
    rounds: [
      {
        prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
        pairs: [
          { left: bi('Pictograph', 'चित्रालेख'), right: bi('Data shown with pictures', 'चित्रों से दिखाए आँकड़े') },
          { left: bi('Bar graph', 'दंड आलेख'), right: bi('Data shown with bars', 'दंडों से दिखाए आँकड़े') },
          { left: bi('Key', 'कुंजी'), right: bi('What one picture means', 'एक चित्र का मान') },
          { left: bi('Frequency', 'बारंबारता'), right: bi('How many times', 'कितनी बार') },
        ],
        why: bi('These words describe data.', 'ये शब्द आँकड़ों से जुड़े हैं।'),
      },
      {
        prompt: bi('Match the number to its tally groups.', 'संख्या को उसके मिलान समूहों से मिलाओ।'),
        pairs: [7, 10, 13, 20].map(n => ({ left: num(n), right: bi(`${Math.floor(n / 5)} groups${n % 5 ? ` + ${n % 5}` : ''}`, `${Math.floor(n / 5)} समूह${n % 5 ? ` + ${n % 5}` : ''}`) })),
        why: bi('Divide by 5 for the groups; the rest are single strokes.', '5 से भाग देने पर समूह मिलते हैं; शेष अकेली रेखाएँ हैं।'),
      },
      {
        prompt: bi('Key: 1 circle = 5. Match circles to numbers.', 'कुंजी: 1 वृत्त = 5। वृत्तों को संख्याओं से मिलाओ।'),
        pairs: [2, 4, 7, 9].map(c => ({ left: bi(`${c} circles`, `${c} वृत्त`), right: num(c * 5) })),
        why: bi('Multiply the circles by 5.', 'वृत्तों की संख्या को 5 से गुणा करो।'),
      },
      {
        prompt: bi('Scale: 1 unit = 10. Match units to numbers.', 'पैमाना: 1 इकाई = 10। इकाइयों को संख्याओं से मिलाओ।'),
        pairs: [3, 5, 8, 12].map(c => ({ left: bi(`${c} units`, `${c} इकाई`), right: num(c * 10) })),
        why: bi('Multiply the units by 10.', 'इकाइयों को 10 से गुणा करो।'),
      },
      {
        prompt: bi('Match the graph to what it uses.', 'आलेख को उसके साधन से मिलाओ।'),
        pairs: [
          { left: bi('Tally marks', 'मिलान चिह्न'), right: bi('Strokes in groups of 5', '5 के समूह में रेखाएँ') },
          { left: bi('Pictograph', 'चित्रालेख'), right: bi('Pictures and a key', 'चित्र और कुंजी') },
          { left: bi('Bar graph', 'दंड आलेख'), right: bi('Bars and a scale', 'दंड और पैमाना') },
        ],
        why: bi('Each way of showing data has its own tool.', 'आँकड़े दिखाने की हर विधि का अपना साधन है।'),
      },
    ],
  },
  {
    id: 'maths-ch4-sort',
    kind: 'sort',
    title: bi('Sort the cards', 'कार्ड छाँटो'),
    rounds: [
      { key: 10, xs: [20, 25, 40, 35, 50, 15] },
      { key: 4, xs: [8, 10, 12, 6, 16, 14] },
      { key: 20, xs: [40, 50, 60, 30, 80, 70] },
    ]
      .map(r => ({
        prompt: bi(`Key: 1 picture = ${r.key}. Does the number need a half picture?`, `कुंजी: 1 चित्र = ${r.key}। क्या संख्या के लिए आधा चित्र चाहिए?`),
        bins: [bi('Whole pictures', 'पूरे चित्र'), bi('Needs a half picture', 'आधा चित्र चाहिए')],
        items: r.xs.map(x => ({ text: num(x), bin: x % r.key === 0 ? 0 : 1 })),
        why: bi('If the number is a multiple of the key, whole pictures are enough.', 'संख्या कुंजी का गुणज हो तो पूरे चित्र काफी हैं।'),
      }))
      .concat(
        [
          {
            xs: [
              [bi('Key', 'कुंजी'), 0],
              [bi('Scale', 'पैमाना'), 1],
              [bi('Small pictures', 'छोटे चित्र'), 0],
              [bi('Tall bars', 'ऊँचे दंड'), 1],
            ] as Array<[Bi, number]>,
          },
          {
            xs: [
              [bi('Half picture', 'आधा चित्र'), 0],
              [bi('Bars of equal width', 'बराबर चौड़ाई के दंड'), 1],
              [bi('Symbol for many', 'अनेक का प्रतीक'), 0],
              [bi('Height of a bar', 'दंड की ऊँचाई'), 1],
            ] as Array<[Bi, number]>,
          },
        ].map(r => ({
          prompt: bi('Which graph uses it?', 'कौन-सा आलेख इसका उपयोग करता है?'),
          bins: [bi('Pictograph', 'चित्रालेख'), bi('Bar graph', 'दंड आलेख')],
          items: r.xs.map(([text, bin]) => ({ text, bin })),
          why: bi('Pictographs use pictures; bar graphs use bars.', 'चित्रालेख में चित्र और दंड आलेख में दंड होते हैं।'),
        })),
      ),
  },
  {
    id: 'maths-ch4-order',
    kind: 'order',
    title: bi('Put in order', 'क्रम में लगाओ'),
    rounds: [
      { prompt: bi('Put the fruit counts in order from the smallest.', 'फलों की संख्या सबसे छोटी से क्रम में लगाओ।'), items: [...FRUIT].sort((a, b) => a.value - b.value).map(r => num(r.value)), why: bi('Arranging data in order makes it easy to read.', 'आँकड़ों को क्रम में रखने से पढ़ना आसान होता है।') },
      { prompt: bi('Put the game counts in order from the smallest.', 'खेलों की संख्या सबसे छोटी से क्रम में लगाओ।'), items: [...GAMES_DATA].sort((a, b) => a.value - b.value).map(r => num(r.value)), why: bi('Smaller numbers come first.', 'छोटी संख्याएँ पहले आती हैं।') },
      { prompt: bi('Put the sports in order from the most children.', 'सबसे अधिक बच्चों वाले खेल से क्रम लगाओ।'), items: [...GAMES_DATA].sort((a, b) => b.value - a.value).map(rowBi), why: bi('The sport with the biggest number comes first.', 'सबसे बड़ी संख्या वाला खेल पहले है।') },
      { prompt: bi('Put the steps of making a pictograph in order.', 'चित्रालेख बनाने के चरण क्रम में रखो।'), items: [bi('Collect the data', 'आँकड़े इकट्ठा करो'), bi('Count with tally marks', 'मिलान चिह्नों से गिनो'), bi('Choose a key', 'कुंजी चुनो'), bi('Draw the pictures', 'चित्र बनाओ')], why: bi('First collect, then count, then draw.', 'पहले इकट्ठा, फिर गिनती, फिर चित्र।') },
      { prompt: bi('Put the steps of making a bar graph in order.', 'दंड आलेख बनाने के चरण क्रम में रखो।'), items: [bi('Collect the data', 'आँकड़े इकट्ठा करो'), bi('Choose a scale', 'पैमाना चुनो'), bi('Draw the bars', 'दंड खींचो'), bi('Write a title', 'शीर्षक लिखो')], why: bi('Choose the scale before drawing the bars.', 'दंड खींचने से पहले पैमाना चुनो।') },
    ],
  },
];

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 6,
  subject: 'maths',
  chapter: 4,
  topicId: 'class6.maths.4',
  games: GAMES,
};
