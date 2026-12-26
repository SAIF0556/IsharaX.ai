/**
 * Chapter games for Class 4 Maths, chapter 8: Weigh It, Pour It (तौलना और उड़ेलना). Book: Maths Mela, demm108.pdf /
 * dhmm108.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c4-maths-ch8-`.
 * Test: __tests__/chapterGames/class4/maths/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { Bi, ChapterGames } from '@/chapterGames/types';
import { grams, kilos, litres, ml, packet, panBalance, pumpkin } from '@/lineart/gen/class4/maths/ch8to14-kit';
import { numFill, numQuiz, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class4/maths/ch8to14-games';
import {
  ANIMALS,
  BAGS,
  CANS,
  ERASER,
  ESTIMATES,
  IN_GRAMS,
  IN_KILOS,
  KG,
  LESS_THAN_LITRE,
  LITRE,
  LOADS,
  MIRABAI,
  MORE_THAN_LITRE,
  SWEET_ORDERS,
  howMany,
  loadQuestion,
  loadTilt,
  loadTotal,
  type LoadName,
} from '@/lineart/lessons/class4/maths/ch8';

const LEVEL = bi('It stays level', 'बराबर रहती है');
const SALT_DOWN = bi('The salt side goes down', 'नमक वाला पलड़ा झुकता है');
const SIDE: Record<LoadName, Bi> = { soap: bi('soap', 'साबुन'), tea: bi('tea', 'चाय'), chocolate: bi('chocolate', 'चॉकलेट'), haldi: bi('haldi', 'हल्दी') };
const loadDown = (k: LoadName): Bi => bi(`The ${SIDE[k].en} side goes down`, `${SIDE[k].hi} वाला पलड़ा झुकता है`);

/** The right answer for a load against 1 kg of salt, with the two other outcomes as the wrong options. */
function tiltRound(k: LoadName, pos: number) {
  const t = loadTilt(k);
  const right = t === 0 ? LEVEL : t < 0 ? loadDown(k) : SALT_DOWN;
  const wrongs = [loadDown(k), SALT_DOWN, LEVEL].filter(o => o.en !== right.en);
  const total = loadTotal(k);
  const why =
    t === 0
      ? bi(`${LOADS[k].n} × ${LOADS[k].each} g = ${total} g = 1 kg. Both sides are equal.`, `${LOADS[k].n} × ${LOADS[k].each} ग्राम = ${total} ग्राम = 1 कि.ग्रा.। दोनों ओर बराबर।`)
      : t < 0
        ? bi(`${LOADS[k].n} × ${LOADS[k].each} g = ${total} g. That is more than 1000 g.`, `${LOADS[k].n} × ${LOADS[k].each} ग्राम = ${total} ग्राम। यह 1000 ग्राम से अधिक है।`)
        : bi(`${LOADS[k].n} × ${LOADS[k].each} g = ${total} g. That is less than 1000 g.`, `${LOADS[k].n} × ${LOADS[k].each} ग्राम = ${total} ग्राम। यह 1000 ग्राम से कम है।`);
  return textQuiz(
    bi('The balance is held level. Which way will it turn when let go?', 'तुला को बराबर पकड़ा है। छोड़ने पर वह किस ओर झुकेगी?'),
    right,
    wrongs,
    why,
    pos,
    picture(d => loadQuestion(d, k)),
  );
}

/** Things that weigh less or more than 1 kg (the book's estimates, p. 121). */
const UNDER_KG = [ESTIMATES[0], ESTIMATES[1]].map(e => e?.[0] ?? bi('', ''));
const OVER_KG = [ESTIMATES[3], ESTIMATES[4], ESTIMATES[6], ESTIMATES[7]].map(e => e?.[0] ?? bi('', ''));

/** Loads against 1 kg of salt for the sort game: [count, grams each]. */
const PILES: ReadonlyArray<readonly [number, number, Bi]> = [
  [6, 200, bi('soaps', 'साबुन')],
  [3, 250, bi('tea packets', 'चाय की थैलियाँ')],
  [6, 50, bi('haldi packets', 'हल्दी की थैलियाँ')],
  [3, 500, bi('dal packets', 'दाल की थैलियाँ')],
  [9, 100, bi('chocolates', 'चॉकलेट')],
];
const pileCard = ([n, g, name]: readonly [number, number, Bi]): Bi => bi(`${n} ${name.en} of ${g} g`, `${g} ग्रा. की ${n} ${name.hi}`);

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 4,
  subject: 'maths',
  chapter: 8,
  topicId: 'class4.maths.8',
  games: [
    {
      id: 'c4-maths-ch8-balance-quiz',
      kind: 'quiz',
      title: bi('Read the balance', 'तुला को पढ़ो'),
      intro: bi('Add up what is on each pan. The heavier side goes down.', 'हर पलड़े का भार जोड़ो। भारी पलड़ा नीचे झुकता है।'),
      rounds: [
        textQuiz(
          bi('The whole pumpkin weighed 1 kg. How much does this half weigh?', 'पूरा कद्दू 1 कि.ग्रा. का था। यह आधा भाग कितने भार का है?'),
          grams(KG / 2),
          [kilos(1), grams(KG / 4)],
          bi('Two equal halves make 1000 g, so one half is 500 g.', 'दो बराबर आधे मिलकर 1000 ग्राम, तो एक आधा 500 ग्राम।'),
          1,
          picture(d => {
            const pan = panBalance(d, 160, 200, 100, 0, { at: 0.1, height: 60, panW: 44 });
            pumpkin(d, pan.left[0] + 10, pan.left[1], 28, { at: 0.6, half: true });
            d.text([pan.right[0], pan.right[1] - 20], '?', { size: 28, role: 'accent', at: 1 });
          }),
        ),
        tiltRound('soap', 0),
        tiltRound('tea', 2),
        tiltRound('haldi', 1),
        tiltRound('chocolate', 0),
        numQuiz(
          bi('How many 250 g packets will balance this 500 g packet?', '250 ग्राम की कितनी थैलियाँ इस 500 ग्राम की थैली से संतुलित होंगी?'),
          howMany(500, 250),
          [4, 1],
          bi('250 g + 250 g = 500 g.', '250 ग्राम + 250 ग्राम = 500 ग्राम।'),
          2,
          picture(d => {
            const pan = panBalance(d, 160, 200, 100, 0, { at: 0.1, height: 60, panW: 44 });
            packet(d, pan.left[0], pan.left[1], 52, 48, bi('500 g', '500 ग्रा.'), { at: 0.6 });
            d.text([pan.right[0], pan.right[1] - 20], '?', { size: 28, role: 'accent', at: 1 });
          }),
        ),
      ],
    },
    {
      id: 'c4-maths-ch8-how-many',
      kind: 'fill_blank',
      title: bi('How many fit?', 'कितने आएँगे?'),
      intro: bi('1 kg is 1000 g and 1 l is 1000 ml. Find how many parts make it.', '1 कि.ग्रा. = 1000 ग्राम और 1 ली. = 1000 मि.ली.। कितने भाग मिलकर बनाते हैं?'),
      rounds: [
        numFill(bi('1 kg of kaju katli fills ___ boxes of 250 g.', '1 कि.ग्रा. काजू कतली से 250 ग्राम के ___ डिब्बे भरेंगे।'), howMany(KG, 250), [2, 25], bi('4 × 250 g = 1000 g.', '4 × 250 ग्राम = 1000 ग्राम।'), 0),
        numFill(bi('1 kg of kaju katli fills ___ boxes of 100 g.', '1 कि.ग्रा. काजू कतली से 100 ग्राम के ___ डिब्बे भरेंगे।'), howMany(KG, 100), [100, 5], bi('10 × 100 g = 1000 g.', '10 × 100 ग्राम = 1000 ग्राम।'), 1),
        numFill(bi('1 l of perfumed oil fills ___ bottles of 200 ml.', '1 ली. सुगंधित तेल से 200 मि.ली. की ___ बोतलें भरेंगी।'), howMany(LITRE, 200), [2, 20], bi('5 × 200 ml = 1000 ml.', '5 × 200 मि.ली. = 1000 मि.ली.।'), 2),
        numFill(bi('1 l of perfumed oil fills ___ bottles of 50 ml.', '1 ली. सुगंधित तेल से 50 मि.ली. की ___ बोतलें भरेंगी।'), howMany(LITRE, 50), [5, 50], bi('2 bottles of 50 ml make 100 ml. 10 × 2 = 20.', '50 मि.ली. की 2 बोतलें = 100 मि.ली.। 10 × 2 = 20।'), 0),
        numFill(bi('___ dosing cups of 10 ml fill a 250 ml glass.', '10 मि.ली. के ___ कप 250 मि.ली. का गिलास भरेंगे।'), howMany(250, 10), [250, 10], bi('10 cups make 100 ml. 25 cups make 250 ml.', '10 कप = 100 मि.ली.। 25 कप = 250 मि.ली.।'), 1),
        numFill(bi('25 kg of rice fills ___ bags of 5 kg.', '25 कि.ग्रा. चावल से 5 कि.ग्रा. के ___ थैले भरेंगे।'), howMany(25, 5), [25, 4], bi('5 + 5 + 5 + 5 + 5 = 25.', '5 + 5 + 5 + 5 + 5 = 25।'), 2),
        numFill(bi('A 100 g soap weighs as much as ___ erasers of 10 g.', '100 ग्राम का साबुन 10 ग्राम के ___ रबड़ के बराबर है।'), howMany(100, ERASER), [100, 1], bi('10 × 10 g = 100 g.', '10 × 10 ग्राम = 100 ग्राम।'), 0),
      ],
    },
    {
      id: 'c4-maths-ch8-sort',
      kind: 'sort',
      title: bi('Sort by weight and capacity', 'भार और धारिता से छाँटो'),
      intro: bi('Put each card in the right box.', 'हर पत्रक को सही खाने में रखो।'),
      rounds: [
        sorted(bi('Which unit is better for weighing it?', 'इसे तौलने के लिए कौन-सी इकाई ठीक है?'), [bi('grams', 'ग्राम'), bi('kilograms', 'किलोग्राम')], [IN_GRAMS.slice(0, 4), IN_KILOS], bi('Light things in grams, heavy things in kilograms.', 'हल्की चीज़ें ग्राम में, भारी चीज़ें किलोग्राम में।')),
        sorted(bi('Does it hold less or more than 1 litre?', 'इसमें 1 लीटर से कम आता है या अधिक?'), [bi('less than 1 l', '1 ली. से कम'), bi('more than 1 l', '1 ली. से अधिक')], [LESS_THAN_LITRE, MORE_THAN_LITRE], bi('Small things hold millilitres. Big ones hold many litres.', 'छोटे पात्रों में मिलीलीटर, बड़ों में कई लीटर।')),
        sorted(bi('Does it weigh less or more than 1 kg?', 'इसका भार 1 कि.ग्रा. से कम है या अधिक?'), [bi('less than 1 kg', '1 कि.ग्रा. से कम'), bi('more than 1 kg', '1 कि.ग्रा. से अधिक')], [UNDER_KG, OVER_KG], bi('A leaf and a pen weigh a few grams.', 'पत्ती और पेन का भार कुछ ग्राम है।')),
        sorted(
          bi('Is the pile lighter or heavier than 1 kg of salt?', 'यह ढेर 1 कि.ग्रा. नमक से हल्का है या भारी?'),
          [bi('lighter', 'हल्का'), bi('heavier', 'भारी')],
          [PILES.filter(([n, g]) => n * g < KG).map(pileCard), PILES.filter(([n, g]) => n * g > KG).map(pileCard)],
          bi('Multiply the count by the weight of one. Compare with 1000 g.', 'गिनती को एक के भार से गुणा करो। 1000 ग्राम से तुलना करो।'),
        ),
        sorted(
          bi('Which unit is better for measuring it?', 'इसे मापने के लिए कौन-सी इकाई ठीक है?'),
          [bi('millilitres', 'मिलीलीटर'), bi('litres', 'लीटर')],
          [
            [bi('cough syrup in a spoon', 'चम्मच में खाँसी की दवा'), bi('eye drops', 'आँख की दवा'), bi('honey in a spoon', 'चम्मच में शहद')],
            [bi('water in a bucket', 'बाल्टी में पानी'), bi('water for the crops', 'फसलों के लिए पानी'), bi('water in a tank', 'टंकी में पानी')],
          ],
          bi('Small amounts in ml, big amounts in l.', 'थोड़ी मात्रा मि.ली. में, बड़ी मात्रा ली. में।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch8-match',
      kind: 'match',
      title: bi('Match the weights', 'भार मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर पत्रक को उसके जोड़े से मिलाओ।'),
      rounds: [
        pairs(bi('Match grams to kilograms.', 'ग्राम को किलोग्राम से मिलाओ।'), [
          [grams(500), kilos('½')],
          [grams(250), kilos('¼')],
          [grams(KG), kilos(1)],
        ], bi('2 × 500 g and 4 × 250 g each make 1000 g = 1 kg.', '2 × 500 ग्राम और 4 × 250 ग्राम, दोनों 1000 ग्राम = 1 कि.ग्रा.।')),
        pairs(bi('Match millilitres to litres.', 'मिलीलीटर को लीटर से मिलाओ।'), [
          [ml(500), litres('½')],
          [ml(250), litres('¼')],
          [ml(LITRE), litres(1)],
        ], bi('1000 ml = 1 l, so 500 ml is half of it.', '1000 मि.ली. = 1 ली., तो 500 मि.ली. उसका आधा।')),
        pairs(bi('Match each thing to its weight.', 'हर चीज़ को उसके भार से मिलाओ।'), [0, 1, 3, 6].map(i => ESTIMATES[i] ?? [bi('', ''), bi('', '')]), bi('A leaf is lightest; a tiger is heaviest here.', 'यहाँ पत्ती सबसे हल्की, बाघ सबसे भारी।')),
        pairs(bi('Match each thing to its weight.', 'हर चीज़ को उसके भार से मिलाओ।'), [2, 4, 5, 7].map(i => ESTIMATES[i] ?? [bi('', ''), bi('', '')]), bi('An elephant weighs more than 1000 kg.', 'हाथी का भार 1000 कि.ग्रा. से अधिक है।')),
        pairs(
          bi('1 kg of sweets: match the box size to the number of boxes.', '1 कि.ग्रा. मिठाई: डिब्बे के भार को डिब्बों की संख्या से मिलाओ।'),
          SWEET_ORDERS.map(o => [bi(`boxes of ${o.g} g`, `${o.g} ग्राम के डिब्बे`), bi(`${howMany(KG, o.g)} boxes`, `${howMany(KG, o.g)} डिब्बे`)] as const),
          bi('Smaller boxes: more boxes.', 'छोटे डिब्बे: अधिक डिब्बे।'),
        ),
      ],
    },
    {
      id: 'c4-maths-ch8-light-to-heavy',
      kind: 'order',
      title: bi('From light to heavy', 'हल्के से भारी'),
      intro: bi('Put the cards in order, smallest first.', 'पत्रकों को क्रम से लगाओ, सबसे छोटा पहले।'),
      rounds: [
        ordered(bi('Lightest animal first.', 'सबसे हल्का जानवर पहले।'), [...ANIMALS].reverse(), bi('A squirrel is the lightest. An elephant is the heaviest.', 'गिलहरी सबसे हल्की, हाथी सबसे भारी।')),
        ordered(bi('Lightest bag first.', 'सबसे हल्का थैला पहले।'), [...BAGS].sort((a, b) => a.kg - b.kg).map(b => bi(`${b.name.en} ${b.kg} kg`, `${b.name.hi} ${b.kg} कि.ग्रा.`)), bi('1 kg, then 5 kg, then 10 kg.', '1, फिर 5, फिर 10 कि.ग्रा.।')),
        ordered(bi('Lightest packet first.', 'सबसे हल्की थैली पहले।'), [grams(100), grams(250), grams(500), kilos(1)], bi('1 kg is 1000 g, the heaviest here.', '1 कि.ग्रा. = 1000 ग्राम, यहाँ सबसे भारी।')),
        ordered(bi('Smallest measuring can first.', 'सबसे छोटा मापक पात्र पहले।'), CANS.map(c => ml(c)), bi('50 ml is the smallest. 1000 ml is 1 l.', '50 मि.ली. सबसे छोटा। 1000 मि.ली. = 1 ली.।')),
        ordered(bi('Lightest first.', 'सबसे हल्का पहले।'), [0, 1, 3, 6, 7].map(i => ESTIMATES[i]?.[0] ?? bi('', '')), bi('From a few grams up to more than 1000 kg.', 'कुछ ग्राम से 1000 कि.ग्रा. से अधिक तक।')),
      ],
    },
    {
      id: 'c4-maths-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: weigh and pour', 'सही या गलत: तौलना और उड़ेलना'),
      rounds: [
        tf(bi('1 kg is the same as 1000 g.', '1 कि.ग्रा. और 1000 ग्राम बराबर हैं।'), KG === 1000, bi('We write 1 kg = 1000 g.', '1 कि.ग्रा. = 1000 ग्राम।')),
        tf(bi('4 packets of 250 g weigh more than 1 kg.', '250 ग्राम की 4 थैलियों का भार 1 कि.ग्रा. से अधिक है।'), 4 * 250 > KG, bi('4 × 250 g = 1000 g. That is exactly 1 kg.', '4 × 250 ग्राम = 1000 ग्राम, ठीक 1 कि.ग्रा.।')),
        tf(bi('A balance goes down on the lighter side.', 'तुला हल्के पलड़े की ओर झुकती है।'), false, bi('The heavier side goes down.', 'भारी पलड़ा नीचे झुकता है।')),
        tf(bi('10 erasers of 10 g weigh 100 g.', '10 ग्राम के 10 रबड़ का भार 100 ग्राम है।'), 10 * ERASER === 100, bi('10 × 10 g = 100 g.', '10 × 10 ग्राम = 100 ग्राम।')),
        tf(bi('A bucket holds less than 1 litre.', 'बाल्टी में 1 लीटर से कम पानी आता है।'), false, bi('A bucket holds many litres.', 'बाल्टी में कई लीटर पानी आता है।')),
        tf(bi('Eye drops are used less than 1 ml at a time.', 'आँख की दवा एक बार में 1 मि.ली. से कम डाली जाती है।'), true, bi('Only a drop or two goes in at a time.', 'एक बार में एक-दो बूँद ही डालते हैं।')),
        tf(bi(`Mirabai Chanu lifted ${MIRABAI.lifted} kg in all.`, `मीराबाई चानू ने कुल ${MIRABAI.lifted} कि.ग्रा. उठाया।`), true, bi('She won silver at the Tokyo Olympics.', 'उन्होंने टोक्यो ओलंपिक में रजत पदक जीता।')),
      ],
    },
  ],
};

