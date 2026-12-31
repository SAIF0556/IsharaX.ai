/**
 * Chapter games for Class 2 Maths, chapter 7: Rani's Gift (length, weight and how much a bottle holds). Book: Joyful
 * Mathematics, bejm107.pdf / bhjm107.pdf. Game ids start with `c2-maths-ch7-`. Test:
 * __tests__/chapterGames/class2/maths/ch7.test.ts. Counts and tips are worked out by the lessons' helpers.
 */
import { picture } from '@/chapterGames/build';
import { bi, numFill, numQuiz, tf } from '@/chapterGames/class2/maths/games-util';
import type { Bi, ChapterGame, ChapterGames } from '@/chapterGames/types';
import { BED, CAMEL_BLOCKS, HANDS, PATHS, RAGHU_BOTTLE, forGlasses, howMany, pathLength, spansOf, tip, type Hand } from '@/lineart/lessons/class2/maths/ch7';
import type { Pt } from '@/lineart/scene';

/** A strip `len` long with handspan arcs of `span` along it. */
const spanScene = (len: number, span: number) =>
  picture(d => {
    d.rect([30, 130], [30 + len, 146], { role: 'ink', stroke: 2.5, fill: 'accent', fillOpacity: 0.3, at: 0.1 });
    for (let i = 0; i < spansOf(len, span); i++) {
      const a = 30 + i * span;
      const b = Math.min(30 + len, a + span);
      d.path(
        Array.from({ length: 9 }, (_, k) => [a + ((b - a) * k) / 8, 126 - 12 * Math.sin((Math.PI * k) / 8)] as Pt),
        { role: 'primary', stroke: 2, at: 0.3 + i * 0.12, dur: 0.1 },
      );
    }
  });

const HAND_NAME: Record<Hand, Bi> = { carpenter: bi("the carpenter's", 'बढ़ई के'), king: bi("the king's", 'राजा के'), child: bi("the child's", 'बच्चे के') };

/** Our own lengths measured with the book's three hands (the bed is the book's). */
const MEASURED: Array<{ len: number; hand: Hand; en: string; hi: string }> = [
  { len: BED, hand: 'carpenter', en: 'the bed', hi: 'पलंग' },
  { len: BED, hand: 'king', en: 'the bed', hi: 'पलंग' },
  { len: BED, hand: 'child', en: 'the bed', hi: 'पलंग' },
  { len: 130, hand: 'carpenter', en: 'a table', hi: 'मेज़' },
  { len: 195, hand: 'king', en: 'a door', hi: 'दरवाज़ा' },
];

const ORDER_ROUNDS: Array<{ prompt: Bi; items: Array<[Bi, number]> }> = [
  { prompt: bi('Least water first.', 'सबसे कम पानी पहले।'), items: [[bi('cup: 1 glass', 'कप: 1 गिलास'), 1], [bi("Raghu's bottle: 4 glasses", 'रघु की बोतल: 4 गिलास'), RAGHU_BOTTLE], [bi('jug: 6 glasses', 'जग: 6 गिलास'), 6], [bi('bucket: 20 glasses', 'बाल्टी: 20 गिलास'), 20]] },
  { prompt: bi('Shortest toy first.', 'सबसे छोटा खिलौना पहले।'), items: [[bi('doll: 4 blocks', 'गुड़िया: 4 ब्लॉक्स'), 4], [bi('horse: 5 blocks', 'घोड़ा: 5 ब्लॉक्स'), 5], [bi(`camel: ${CAMEL_BLOCKS} blocks`, `ऊँट: ${CAMEL_BLOCKS} ब्लॉक्स`), CAMEL_BLOCKS]] },
  { prompt: bi('Lightest first.', 'सबसे हल्का पहले।'), items: [[bi('mango', 'आम'), howMany('mango', 'mango')], [bi('coconut', 'नारियल'), howMany('coconut', 'mango')], [bi('watermelon', 'तरबूज'), howMany('watermelon', 'mango')]] },
  { prompt: bi('Biggest hand first.', 'सबसे बड़ा हाथ पहले।'), items: [[bi('king: 8 handspans', 'राजा: 8 बालिश्त'), -HANDS.king], [bi('carpenter: 10 handspans', 'बढ़ई: 10 बालिश्त'), -HANDS.carpenter], [bi('child: 14 handspans', 'बच्चा: 14 बालिश्त'), -HANDS.child]] },
  { prompt: bi('Shortest path from A to B first.', 'क से ख तक सबसे छोटा रास्ता पहले।'), items: [[bi('winding path', 'घुमावदार रास्ता'), pathLength(PATHS.winding)], [bi('straight path', 'सीधा रास्ता'), pathLength(PATHS.straight)], [bi('zigzag path', 'टेढ़ा-मेढ़ा रास्ता'), pathLength(PATHS.zigzag)]] },
];

const SORT: Array<Array<[Bi, boolean]>> = [
  [[bi('watermelon', 'तरबूज'), true], [bi('feather', 'पंख'), false], [bi('bag of sand', 'रेत का थैला'), true], [bi('bag of dry leaves', 'सूखी पत्तियों का थैला'), false]],
  [[bi('pumpkin', 'कद्दू'), true], [bi('leaf', 'पत्ता'), false], [bi('bucket of water', 'पानी की बाल्टी'), true], [bi('paper', 'काग़ज़'), false]],
  [[bi('brick', 'ईंट'), true], [bi('balloon', 'गुब्बारा'), false], [bi('school bag of books', 'किताबों भरा बस्ता'), true], [bi('flower', 'फूल'), false]],
  [[bi('sack of rice', 'चावल की बोरी'), true], [bi('cotton ball', 'रुई'), false], [bi('big stone', 'बड़ा पत्थर'), true]],
  [[bi('chair', 'कुर्सी'), true], [bi('pencil', 'पेंसिल'), false], [bi('button', 'बटन'), false], [bi('cooking pot of water', 'पानी भरा पतीला'), true]],
];

const GAMES: ChapterGame[] = [
  {
    id: 'c2-maths-ch7-count-handspans',
    kind: 'quiz',
    title: bi('Count the handspans', 'बालिश्त गिनो'),
    rounds: MEASURED.map((m, i) => {
      const n = spansOf(m.len, HANDS[m.hand]);
      return numQuiz(
        bi(`How many of ${HAND_NAME[m.hand].en} handspans long is ${m.en}?`, `${m.hi} ${HAND_NAME[m.hand].hi} कितने बालिश्त लंबा है?`),
        n,
        [n + 2, n - 2],
        bi(`Count the arcs: ${n}.`, `चाप गिनो: ${n}।`),
        i,
        spanScene(m.len, HANDS[m.hand]),
      );
    }),
  },
  {
    id: 'c2-maths-ch7-balance-true-false',
    kind: 'true_false',
    title: bi('Which side goes down?', 'कौन-सा पलड़ा नीचे जाएगा?'),
    rounds: [
      tf(bi('A coconut is heavier than a mango.', 'नारियल आम से भारी है।'), tip({ coconut: 1 }, { mango: 1 }) === -1, bi('The coconut side goes down.', 'नारियल वाला पलड़ा नीचे जाता है।')),
      tf(bi('1 coconut weighs as much as 2 mangoes.', '1 नारियल का वजन 2 आमों के बराबर है।'), tip({ coconut: 1 }, { mango: 2 }) === 0, bi('The balance stays level.', 'तराजू सीधा रहता है।')),
      tf(bi('A watermelon is lighter than a mango.', 'तरबूज आम से हल्का है।'), tip({ watermelon: 1 }, { mango: 1 }) === 1, bi('The watermelon is much heavier.', 'तरबूज बहुत भारी है।')),
      tf(bi('3 coconuts balance the watermelon.', '3 नारियल तरबूज के बराबर हैं।'), tip({ watermelon: 1 }, { coconut: 3 }) === 0, bi('3 coconuts = 6 mangoes = 1 watermelon.', '3 नारियल = 6 आम = 1 तरबूज।')),
      tf(bi('2 coconuts balance the watermelon.', '2 नारियल तरबूज के बराबर हैं।'), tip({ watermelon: 1 }, { coconut: 2 }) === 0, bi('2 coconuts are only 4 mangoes.', '2 नारियल केवल 4 आमों जितने हैं।')),
      tf(bi('A bigger hand counts fewer handspans.', 'बड़ा हाथ कम बालिश्त गिनता है।'), spansOf(BED, HANDS.king) < spansOf(BED, HANDS.child), bi('The king counted 8, the child 14.', 'राजा ने 8, बच्चे ने 14 गिने।')),
    ],
  },
  {
    id: 'c2-maths-ch7-balance-fill',
    kind: 'fill_blank',
    title: bi('Balance the fruit', 'फल बराबर करो'),
    rounds: [
      numFill(bi('1 watermelon = ___ mangoes', '1 तरबूज = ___ आम'), howMany('watermelon', 'mango'), [3, 2], bi('The see-saw balances with 6 mangoes.', 'झूला 6 आमों से बराबर होता है।'), 0),
      numFill(bi('1 coconut = ___ mangoes', '1 नारियल = ___ आम'), howMany('coconut', 'mango'), [1, 6], bi('Two mangoes weigh as much as a coconut.', 'दो आम एक नारियल जितने भारी हैं।'), 1),
      numFill(bi('1 watermelon = ___ coconuts', '1 तरबूज = ___ नारियल'), howMany('watermelon', 'coconut'), [6, 2], bi('6 mangoes make 3 pairs: 3 coconuts.', '6 आमों के 3 जोड़े: 3 नारियल।'), 2),
      numFill(bi('2 coconuts = ___ mangoes', '2 नारियल = ___ आम'), 2 * howMany('coconut', 'mango'), [2, 6], bi('2 + 2 = 4 mangoes.', '2 + 2 = 4 आम।'), 0),
      numFill(bi('1 coconut + ___ mangoes = 1 watermelon', '1 नारियल + ___ आम = 1 तरबूज'), howMany('watermelon', 'mango') - howMany('coconut', 'mango'), [2, 6], bi('6 − 2 = 4 mangoes more.', '6 − 2 = 4 आम और।'), 1),
    ],
  },
  {
    id: 'c2-maths-ch7-nimbu-pani',
    kind: 'fill_blank',
    title: bi('Nimbu pani for friends', 'दोस्तों के लिए नींबू पानी'),
    rounds: [
      numFill(bi('For 3 glasses: ___ spoons of lemon juice.', '3 गिलास के लिए: ___ चम्मच नींबू रस।'), forGlasses(3).lemon, [3, 5], bi('2 + 2 + 2 = 6.', '2 + 2 + 2 = 6।'), 0),
      numFill(bi('For 3 glasses: ___ spoons of sugar.', '3 गिलास के लिए: ___ चम्मच चीनी।'), forGlasses(3).sugar, [1, 6], bi('1 spoon for each glass.', 'हर गिलास के लिए 1 चम्मच।'), 1),
      numFill(bi('For 3 glasses: ___ glasses of water.', '3 गिलास के लिए: ___ गिलास पानी।'), forGlasses(3).water, [1, 6], bi('1 glass of water for each.', 'हर एक के लिए 1 गिलास पानी।'), 2),
      numFill(bi('For 2 glasses: ___ spoons of lemon juice.', '2 गिलास के लिए: ___ चम्मच नींबू रस।'), forGlasses(2).lemon, [2, 6], bi('2 + 2 = 4.', '2 + 2 = 4।'), 0),
      numFill(bi('For 3 glasses: ___ pinches of salt.', '3 गिलास के लिए: ___ चुटकी नमक।'), forGlasses(3).salt, [1, 6], bi('A pinch for each glass.', 'हर गिलास के लिए एक चुटकी।'), 1),
    ],
  },
  {
    id: 'c2-maths-ch7-in-order',
    kind: 'order',
    title: bi('Put them in order', 'क्रम में लगाओ'),
    rounds: ORDER_ROUNDS.map(r => {
      const sorted = [...r.items].sort((a, b) => a[1] - b[1]);
      return {
        prompt: r.prompt,
        items: sorted.map(([t]) => t),
        why: bi('Compare the numbers: smaller comes first.', 'संख्याओं की तुलना करो: छोटी पहले आती है।'),
      };
    }),
  },
  {
    id: 'c2-maths-ch7-heavy-or-light',
    kind: 'sort',
    title: bi('Heavy or light?', 'भारी या हल्का?'),
    rounds: SORT.map(set => ({
      prompt: bi('Sort into heavy and light.', 'भारी और हल्के में छाँटो।'),
      bins: [bi('Heavy', 'भारी'), bi('Light', 'हल्का')],
      items: set.map(([text, isHeavy]) => ({ text, bin: isHeavy ? 0 : 1 })),
      why: bi('A heavy thing makes the balance go down.', 'भारी चीज़ से तराजू का पलड़ा नीचे जाता है।'),
    })),
  },
];

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 2,
  subject: 'maths',
  chapter: 7,
  topicId: 'class2.maths.7',
  games: GAMES,
};
