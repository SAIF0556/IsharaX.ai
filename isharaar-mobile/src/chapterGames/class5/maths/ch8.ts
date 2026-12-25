/**
 * Chapter games for Class 5 Maths, chapter 8: Weight and Capacity (भार और धारिता). Book: Maths Mela, eemm108.pdf /
 * ehmm108.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c5-maths-ch8-`.
 * Test: __tests__/chapterGames/class5/maths/ch8.test.ts.
 *
 * Amounts are numbers of the smaller unit (g, mg or ml), written out by the lesson file's `kgG`, `gMg`, `lMl` and
 * `amt`, so every option is computed. Wrong options are the usual slips: a lost zero, a misplaced zero, a forgotten
 * carry, or adding instead of subtracting.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Draw } from '@/lineart/draw';
import type { Bi } from '@/lineart/scene';
import { box } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { distract, num, numQuiz, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class5/maths/ch1to8-games';
import { fmt, sign } from '@/lineart/lessons/class5/maths/ch5';
import { KING, LADDER, PUMP, W_UNIT, amt, gMg, heaviestFirst, kgG, kingWeight, lMl, rs, toG, toMl, type WUnit } from '@/lineart/lessons/class5/maths/ch8';

/** Which unit fits: [thing, number, unit]. The first five numbers are the book's (p. 104, 108, 113). */
export const WHICH_UNIT: ReadonlyArray<readonly [Bi, number, WUnit]> = [
  [bi('Iron almirah', 'लोहे की अलमारी'), 40, 'kg'],
  [bi('Sofa', 'सोफा'), 30, 'kg'],
  [bi('Water bottle', 'पानी की बोतल'), 650, 'g'],
  [bi('Refrigerator', 'फ्रिज'), 50, 'kg'],
  [bi('Sugar sachet', 'चीनी की थैली'), 5, 'g'],
  [bi('An ant', 'एक चींटी'), 3, 'mg'],
  [bi('Water in a full bucket', 'भरी बाल्टी का पानी'), 20, 'l'],
  [bi('Water for 2 cups of tea', '2 कप चाय के लिए पानी'), 500, 'ml'],
];
const UNIT_WHY: Partial<Record<WUnit, Bi>> = {
  mg: bi('Lighter than a grain of rice, so milligrams: {}.', 'चावल के दाने से भी हल्का, तो मिलीग्राम: {}।'),
  g: bi('Light enough to hold in one hand, so grams: {}.', 'एक हाथ में उठ जाए इतना हल्का, तो ग्राम: {}।'),
  kg: bi('Far too heavy to lift with one hand, so kilograms: {}.', 'एक हाथ से उठाने के लिए बहुत भारी, तो किलोग्राम: {}।'),
  l: bi('A big container of water, so litres: {}.', 'पानी का बड़ा बर्तन, तो लीटर: {}।'),
  ml: bi('A small amount, about two cups, so millilitres: {}.', 'थोड़ी मात्रा, लगभग दो कप, तो मिलीलीटर: {}।'),
};
const WEIGHT_UNITS: readonly WUnit[] = ['mg', 'g', 'kg'];
const VOLUME_UNITS: readonly WUnit[] = ['ml', 'l'];

/** Book conversions (p. 106, 115): [amount in the small unit, weight or volume, into the small unit?, wrongs]. */
export const CONVERT: ReadonlyArray<readonly [number, 'w' | 'v', boolean, readonly number[]]> = [
  [toG(3, 300), 'w', true, [toG(3, 30), toG(33)]],
  [toG(8, 69), 'w', true, [toG(8, 690), 869]],
  [toG(4, 80), 'w', false, [toG(4, 800), toG(40, 80)]],
  [toG(12, 42), 'w', false, [toG(12, 420), toG(120, 42)]],
  [toMl(3, 8), 'v', true, [toMl(3, 800), 308]],
  [toMl(9, 90), 'v', true, [toMl(9, 900), 990]],
  [toMl(14, 75), 'v', false, [toMl(14, 750), toMl(140, 75)]],
  [toMl(18, 350), 'v', false, [toMl(18, 35), toMl(183, 50)]],
];

/** Pairs to compare (p. 107, 109, 116): [left text, left value, right text, right value, unit of the values]. */
export const COMPARE: ReadonlyArray<readonly [Bi, number, Bi, number, WUnit]> = [
  [kgG(toG(1, 600)), toG(1, 600), kgG(toG(1, 60)), toG(1, 60), 'g'],
  [kgG(toG(10, 35)), toG(10, 35), amt(10035, 'g'), 10035, 'g'],
  [kgG(toG(5, 50)), toG(5, 50), kgG(toG(4, 500)), toG(4, 500), 'g'],
  [fmt('{} + {}', '{} + {}', amt(900, 'g'), amt(7000, 'g')), 900 + 7000, fmt('{} + {}', '{} + {}', amt(7, 'kg'), amt(900, 'g')), toG(7) + 900, 'g'],
  [amt(20, 'g'), toG(20), amt(200, 'mg'), 200, 'mg'],
  [amt(2010, 'mg'), 2010, gMg(toG(2, 100)), toG(2, 100), 'mg'],
  [amt(9000, 'mg'), 9000, amt(90, 'g'), toG(90), 'mg'],
  [fmt('{} + {}', '{} + {}', amt(800, 'mg'), amt(88, 'mg')), 800 + 88, fmt('{} + {}', '{} + {}', amt(880, 'mg'), amt(8, 'mg')), 880 + 8, 'mg'],
  [lMl(toMl(5, 600)), toMl(5, 600), amt(5400, 'ml'), 5400, 'ml'],
  [fmt('{} + {}', '{} + {}', amt(190, 'ml'), amt(800, 'ml')), 190 + 800, fmt('{} + {}', '{} + {}', amt(800, 'ml'), amt(109, 'ml')), 800 + 109, 'ml'],
  [lMl(toMl(4, 50)), toMl(4, 50), lMl(toMl(4, 500)), toMl(4, 500), 'ml'],
];
const SIGNS: Bi[] = [bi('<', '<'), bi('=', '='), bi('>', '>')];

/** Grocery bill (p. 112): [item, grams, rupees for 1 kg]. */
export const GROCERY: ReadonlyArray<readonly [Bi, number, number]> = [
  [bi('Rice', 'चावल'), toG(12, 500), 60],
  [bi('Flour', 'आटा'), toG(7, 250), 40],
  [bi('Sugar', 'चीनी'), toG(5), 45],
  [bi('Chana dal', 'चना दाल'), toG(3, 600), 70],
  [bi('Besan', 'बेसन'), toG(4), 60],
  [bi('Jaggery', 'गुड़'), toG(1, 400), 50],
];
export const costOf = (grams: number, perKg: number): number => (grams * perKg) / 1000;
/** Scrap dealer (p. 113): [what, kg bought, rupees paid, for how many kg]. */
export const SCRAP: ReadonlyArray<readonly [Bi, number, number, number]> = [
  [bi('old newspaper', 'पुराने अखबार'), 16, 8, 1],
  [bi('iron', 'लोहा'), 20, 200, 10],
  [bi('plastic', 'प्लास्टिक'), 10, 30, 5],
];
export const scrapPay = ([, kg, rupees, per]: readonly [Bi, number, number, number]): number => (kg / per) * rupees;

/** Liquid stories (p. 118), in ml and rupees. */
export const RIYA_AARAV = { riya: toMl(2) + 4 * 500, aarav: 3 * 750 };
export const GLASSES = { n: 8, each: 360, left: 120 };
export const JUICE = { can: toMl(5), glass: 250, served: 10, rupees: 25 };
export const OIL = { total: toMl(8, 400), cans: 7 };
export const BUTTERMILK = { each: toMl(1, 75), n: 8 };
export const MILK_COST = { perL: 40, l: 3 };

/** A bar model for a story: the known parts (in grams) as boxes, kg above g, and the unknown total as "?". */
function barModel(d: Draw, grams: readonly number[]): void {
  const w = 280 / grams.length;
  grams.forEach((n, i) => {
    const t = 0.2 + i * 0.4;
    box(d, 20 + i * w, 84, w, 56, '', { at: t, fill: i % 2 ? 'accent' : 'primary', fillOpacity: 0.25 });
    d.text([20 + i * w + w / 2, 107], amt(Math.floor(n / 1000), 'kg'), { size: 14, at: t });
    d.text([20 + i * w + w / 2, 128], amt(n % 1000, 'g'), { size: 14, at: t });
  });
  d.path([[20, 160], [20, 166], [300, 166], [300, 160]], { role: 'primary', stroke: 2, at: 1.2, dur: 0.3 });
  d.text([160, 192], '?', { size: 20, role: 'accent', at: 1.4 });
}
/** A bar model where the whole is known and one part is missing. */
function partModel(d: Draw, whole: Bi, known: Bi): void {
  box(d, 20, 50, 280, 40, whole, { at: 0.2, size: 15 });
  box(d, 20, 110, 170, 40, known, { at: 0.6, size: 14, fill: 'primary', fillOpacity: 0.25 });
  box(d, 190, 110, 110, 40, bi('?', '?'), { at: 1, size: 18, hot: true });
}

/** Weight stories (p. 111): [question, parts or whole-and-part, answer in g, wrongs in g]. */
const STORIES: ReadonlyArray<readonly [Bi, 'sum' | 'diff', readonly number[], readonly number[]]> = [
  [bi('Onions used in 3 days at a restaurant: 12 kg 600 g, 8 kg 900 g and 5 kg 200 g. How much in all?', 'एक भोजनालय में 3 दिन में प्याज़ लगे: 12 कि.ग्रा. 600 ग्राम, 8 कि.ग्रा. 900 ग्राम और 5 कि.ग्रा. 200 ग्राम। कुल कितने?'), 'sum', [toG(12, 600), toG(8, 900), toG(5, 200)], [toG(25, 700), toG(27, 700)]],
  [bi('Aarav lifts two baskets of apples: 3 kg 950 g and 2 kg 100 g. What do they weigh together?', 'आरव सेब की दो टोकरियाँ उठाता है: 3 कि.ग्रा. 950 ग्राम और 2 कि.ग्रा. 100 ग्राम। दोनों का कुल भार?'), 'sum', [toG(3, 950), toG(2, 100)], [toG(5, 50), toG(6, 500)]],
  [bi('A sack of rice went from 9 kg 750 g down to 3 kg 700 g. How much rice was taken out?', 'चावल की बोरी 9 कि.ग्रा. 750 ग्राम से घटकर 3 कि.ग्रा. 700 ग्राम रह गई। कितना चावल निकाला गया?'), 'diff', [toG(9, 750), toG(3, 700)], [toG(6, 500), toG(13, 450)]],
  [bi('A van dropped 17 kg 900 g of goods before noon and 12 kg 700 g after noon. Total?', 'एक गाड़ी ने दोपहर से पहले 17 कि.ग्रा. 900 ग्राम और बाद में 12 कि.ग्रा. 700 ग्राम सामान पहुँचाया। कुल?'), 'sum', [toG(17, 900), toG(12, 700)], [toG(29, 600), toG(30, 60)]],
  [bi('A box of books weighed 14 kg 750 g. Now it weighs 10 kg 500 g. What did the books taken out weigh?', 'किताबों के डिब्बे का भार 14 कि.ग्रा. 750 ग्राम था। अब 10 कि.ग्रा. 500 ग्राम है। निकाली गई किताबों का भार?'), 'diff', [toG(14, 750), toG(10, 500)], [toG(4, 520), toG(25, 250)]],
];
export const storyAnswer = (kind: 'sum' | 'diff', nums: readonly number[]): number =>
  kind === 'sum' ? nums.reduce((a, b) => a + b, 0) : (nums[0] ?? 0) - (nums[1] ?? 0);
/** The gurdwara kitchen (p. 111): bought, used, bought again, in grams. */
export const LANGAR = { bought: toG(65), used: toG(42, 275), more: toG(52, 500) };

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 8,
  topicId: 'class5.maths.8',
  games: [
    {
      id: 'c5-maths-ch8-which-unit',
      kind: 'quiz',
      title: bi('Which unit?', 'कौन-सी इकाई?'),
      intro: bi('Weights: mg, g or kg. Liquids: ml or l. Pick the unit that fits.', 'भार: मि.ग्रा., ग्राम या कि.ग्रा.। द्रव: मि.ली. या लीटर। सही इकाई चुनो।'),
      rounds: WHICH_UNIT.map(([what, n, u], i) => {
        const family = WEIGHT_UNITS.includes(u) ? WEIGHT_UNITS : VOLUME_UNITS;
        const why = UNIT_WHY[u] ?? bi('{}', '{}');
        return textQuiz(fmt('{}: {} ___', '{}: {} ___', what, n), W_UNIT[u], family.filter(o => o !== u).map(o => W_UNIT[o]), fmt(why.en, why.hi, amt(n, u)), i % 3);
      }),
    },
    {
      id: 'c5-maths-ch8-convert',
      kind: 'fill_blank',
      title: bi('Change the unit', 'इकाई बदलो'),
      intro: bi('1 kg = 1,000 g and 1 l = 1,000 ml.', '1 कि.ग्रा. = 1,000 ग्राम और 1 लीटर = 1,000 मि.ली.।'),
      rounds: CONVERT.map(([n, kind, toSmall, wrongs], i) => {
        const [big, small]: [WUnit, WUnit] = kind === 'w' ? ['kg', 'g'] : ['l', 'ml'];
        const both = (x: number): Bi => (kind === 'w' ? kgG(x) : lMl(x));
        const b = Math.floor(n / 1000);
        const s = n % 1000;
        if (toSmall) {
          return textFill(
            fmt('{} = ___ {}', '{} = ___ {}', both(n), W_UNIT[small]),
            num(n),
            wrongs.map(num),
            fmt('{} = {}, and {} + {} = {}.', '{} = {}, और {} + {} = {}।', amt(b, big), amt(b * 1000, small), b * 1000, s, amt(n, small)),
            i % 3,
          );
        }
        return textFill(
          fmt('{} = ___', '{} = ___', amt(n, small)),
          both(n),
          wrongs.map(both),
          fmt('{} = {} + {}, and {} = {}.', '{} = {} + {}, और {} = {}।', amt(n, small), amt(b * 1000, small), amt(s, small), amt(b * 1000, small), amt(b, big)),
          i % 3,
        );
      }),
    },
    {
      id: 'c5-maths-ch8-compare',
      kind: 'quiz',
      title: bi('More, less or the same?', 'अधिक, कम या बराबर?'),
      intro: bi('Write both sides in the same small unit, then compare.', 'दोनों ओर एक ही छोटी इकाई में लिखो, फिर तुलना करो।'),
      rounds: COMPARE.map(([ta, a, tb, b, u]) => {
        const s = sign(a, b);
        return {
          question: fmt('{} ___ {}', '{} ___ {}', ta, tb),
          options: SIGNS,
          answer: SIGNS.findIndex(o => o.en === s),
          why: fmt('In the same unit: {} {} {}.', 'एक ही इकाई में: {} {} {}।', amt(a, u), bi(s, s), amt(b, u)),
        };
      }),
    },
    {
      id: 'c5-maths-ch8-match',
      kind: 'match',
      title: bi('Same amount', 'एक ही मात्रा'),
      intro: bi('Match the cards that show the same amount.', 'एक ही मात्रा वाले कार्ड मिलाओ।'),
      rounds: [
        pairs(bi('Two scales, the same bags: kg and g.', 'दो तुलाएँ, वही थैले: कि.ग्रा. और ग्राम।'), [5, 10, 3, 6, 25].map(k => [amt(k, 'kg'), amt(toG(k), 'g')] as const), bi('Multiply the kg by 1,000 to get g.', 'कि.ग्रा. को 1,000 से गुणा करो, ग्राम मिलेंगे।')),
        pairs(bi('Units that make one bigger unit.', 'इकाइयाँ जो मिलकर एक बड़ी इकाई बनाती हैं।'), [...LADDER.map(([s, n, b]) => [amt(n, s), amt(1, b)] as const), [amt(1000, 'ml'), amt(1, 'l')] as const]),
        pairs(
          bi('Milk delivered in a week: l and ml.', 'एक सप्ताह में दिया गया दूध: लीटर और मि.ली.।'),
          ([[bi('Arora', 'अरोड़ा'), 8], [bi('Nair', 'नायर'), 14], [bi('Shrivastava', 'श्रीवास्तव'), 12], [bi('Das', 'दास'), 20], [bi('Rao', 'राव'), 25]] as const).map(([who, l]) => [fmt('{}: {}', '{}: {}', who, amt(l, 'l')), amt(toMl(l), 'ml')] as const),
          bi('1 l = 1,000 ml.', '1 लीटर = 1,000 मि.ली.।'),
        ),
        pairs(bi('Fuel sold for each kind of vehicle.', 'हर प्रकार के वाहन को बेचा गया ईंधन।'), PUMP.map(v => [fmt('{}: {} × {}', '{}: {} × {}', v.name, v.n, amt(v.each, 'l')), amt(v.n * v.each, 'l')] as const), bi('Multiply the number of vehicles by the litres each one took.', 'वाहनों की संख्या को हर एक के लीटर से गुणा करो।')),
        pairs(bi('Grams and milligrams.', 'ग्राम और मिलीग्राम।'), [5000, toG(4, 100), toG(10, 500), 12000, 31000].map(m => [gMg(m), amt(m, 'mg')] as const), bi('1 g = 1,000 mg.', '1 ग्राम = 1,000 मि.ग्रा.।')),
      ],
    },
    {
      id: 'c5-maths-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Think about how heavy things are, and change units if you need to.', 'सोचो चीज़ें कितनी भारी हैं, और ज़रूरत हो तो इकाई बदलो।'),
      rounds: [
        tf(bi('An iron almirah weighs 40 g.', 'लोहे की अलमारी का भार 40 ग्राम है।'), false, bi('40 g is lighter than an apple. An almirah needs kg.', '40 ग्राम तो सेब से भी हल्का है। अलमारी के लिए कि.ग्रा. चाहिए।')),
        tf(bi('A bed can weigh 60 kg.', 'एक पलंग का भार 60 कि.ग्रा. हो सकता है।'), true, bi('A bed is heavy, so kilograms fit.', 'पलंग भारी होता है, तो किलोग्राम ठीक है।')),
        tf(bi('5 kg 50 g = 5,500 g', '5 कि.ग्रा. 50 ग्राम = 5,500 ग्राम'), toG(5, 50) === 5500, bi('5 kg 50 g = 5,000 g + 50 g = 5,050 g.', '5 कि.ग्रा. 50 ग्राम = 5,000 + 50 = 5,050 ग्राम।')),
        tf(bi('1 l 400 ml = 1,400 ml', '1 लीटर 400 मि.ली. = 1,400 मि.ली.'), toMl(1, 400) === 1400, bi('1 l = 1,000 ml, and 1,000 + 400 = 1,400 ml.', '1 लीटर = 1,000 मि.ली., और 1,000 + 400 = 1,400 मि.ली.।')),
        tf(bi('100 kg make 1 quintal.', '100 कि.ग्रा. = 1 क्विंटल।'), true, bi('And 10 quintals make 1 tonne.', 'और 10 क्विंटल = 1 टन।')),
        tf(bi('1 tonne = 100 kg', '1 टन = 100 कि.ग्रा.'), false, bi('1 tonne = 1,000 kg. It is 1 quintal that is 100 kg.', '1 टन = 1,000 कि.ग्रा.। 100 कि.ग्रा. तो 1 क्विंटल होता है।')),
        tf(bi('A bucket holds about 20 ml of water.', 'एक बाल्टी में लगभग 20 मि.ली. पानी आता है।'), false, bi('A bucket holds litres. 20 ml is only a few spoonfuls.', 'बाल्टी में लीटरों पानी आता है। 20 मि.ली. तो कुछ चम्मच भर है।')),
        tf(bi('An ant weighs less than 1 g.', 'एक चींटी का भार 1 ग्राम से कम है।'), true, bi('An ant weighs 1 to 5 mg, and 1 g = 1,000 mg.', 'चींटी का भार 1 से 5 मि.ग्रा. है, और 1 ग्राम = 1,000 मि.ग्रा.।')),
        tf(bi('The king who gave away 800 kg of wheat weighs 800 kg.', '800 कि.ग्रा. गेहूँ दान करने वाले राजा का भार 800 कि.ग्रा. है।'), kingWeight(KING.now) === KING.now, fmt('The wheat is 10 times his weight, so he weighs {}.', 'गेहूँ उसके भार का 10 गुना है, तो उसका भार {} है।', amt(kingWeight(KING.now), 'kg'))),
      ],
    },
    {
      id: 'c5-maths-ch8-weight-stories',
      kind: 'quiz',
      title: bi('Weight stories', 'भार की कहानियाँ'),
      intro: bi('Add or subtract the weights. Changing to grams can help.', 'भारों को जोड़ो या घटाओ। ग्राम में बदलने से मदद मिलती है।'),
      rounds: [
        ...STORIES.map(([q, kind, nums, wrongs], i) => {
          const ans = storyAnswer(kind, nums);
          const why =
            kind === 'sum'
              ? fmt('In grams: {} = {} g = {}.', 'ग्राम में: {} = {} ग्राम = {}।', bi(nums.map(n => num(n).en).join(' + '), nums.map(n => num(n).hi).join(' + ')), ans, kgG(ans))
              : fmt('In grams: {} − {} = {} g = {}.', 'ग्राम में: {} − {} = {} ग्राम = {}।', nums[0] ?? 0, nums[1] ?? 0, ans, kgG(ans));
          const scene = kind === 'sum' ? picture(d => barModel(d, nums)) : picture(d => partModel(d, kgG(nums[0] ?? 0), kgG(nums[1] ?? 0)));
          return textQuiz(q, kgG(ans), wrongs.map(kgG), why, i % 3, scene);
        }),
        textQuiz(
          bi('A gurdwara kitchen bought 65 kg of flour, used 42 kg 275 g for langar, then bought 52 kg 500 g more. How much now?', 'गुरुद्वारे की रसोई में 65 कि.ग्रा. आटा आया, लंगर में 42 कि.ग्रा. 275 ग्राम लगा, फिर 52 कि.ग्रा. 500 ग्राम आया। अब कितना?'),
          kgG(LANGAR.bought - LANGAR.used + LANGAR.more),
          [kgG(LANGAR.bought - LANGAR.used), kgG(LANGAR.bought + LANGAR.used + LANGAR.more)],
          fmt('65,000 − 42,275 = 22,725 g left, then 22,725 + 52,500 = {}.', '65,000 − 42,275 = 22,725 ग्राम बचा, फिर 22,725 + 52,500 = {}।', kgG(LANGAR.bought - LANGAR.used + LANGAR.more)),
          2,
        ),
      ],
    },
    {
      id: 'c5-maths-ch8-liquid-stories',
      kind: 'quiz',
      title: bi('Liquid stories', 'द्रव की कहानियाँ'),
      intro: bi('1 l = 1,000 ml. Work in ml when the units are mixed.', '1 लीटर = 1,000 मि.ली.। इकाइयाँ मिली हों तो मि.ली. में हल करो।'),
      rounds: [
        textQuiz(
          bi('Riya fills a 2 l bottle plus 4 bottles of 500 ml. Aarav fills 3 bottles of 750 ml. Who has more, and how much more?', 'रिया 2 लीटर की एक बोतल और 500 मि.ली. की 4 बोतलें भरती है। आरव 750 मि.ली. की 3 बोतलें। किसके पास अधिक, कितना अधिक?'),
          fmt('Riya, {} more', 'रिया, {} अधिक', lMl(RIYA_AARAV.riya - RIYA_AARAV.aarav)),
          [fmt('Aarav, {} more', 'आरव, {} अधिक', lMl(RIYA_AARAV.riya - RIYA_AARAV.aarav)), fmt('Riya, {} more', 'रिया, {} अधिक', lMl(RIYA_AARAV.aarav))],
          fmt('Riya: 2,000 + 2,000 = 4,000 ml. Aarav: 3 × 750 = 2,250 ml. 4,000 − 2,250 = {}.', 'रिया: 2,000 + 2,000 = 4,000 मि.ली.। आरव: 3 × 750 = 2,250 मि.ली.। 4,000 − 2,250 = {}।', amt(RIYA_AARAV.riya - RIYA_AARAV.aarav, 'ml')),
          0,
        ),
        textQuiz(
          bi('8 glasses hold 360 ml each. How much do they hold together?', '8 गिलास, हर एक में 360 मि.ली.। सब मिलकर कितना?'),
          lMl(GLASSES.n * GLASSES.each),
          [lMl(GLASSES.n * GLASSES.each - 400), lMl(GLASSES.each * 10)],
          fmt('8 × 360 ml = 2,880 ml = {}.', '8 × 360 मि.ली. = 2,880 मि.ली. = {}।', lMl(GLASSES.n * GLASSES.each)),
          1,
        ),
        textQuiz(
          bi('A bottle of milk fills those 8 glasses and still has 120 ml left. How much milk was in it?', 'दूध की बोतल से वे 8 गिलास भरे और 120 मि.ली. बचा। बोतल में कितना दूध था?'),
          lMl(GLASSES.n * GLASSES.each + GLASSES.left),
          [lMl(GLASSES.n * GLASSES.each - GLASSES.left), lMl(GLASSES.n * GLASSES.each)],
          fmt('2,880 ml + 120 ml = 3,000 ml = {}.', '2,880 मि.ली. + 120 मि.ली. = 3,000 मि.ली. = {}।', lMl(GLASSES.n * GLASSES.each + GLASSES.left)),
          2,
        ),
        numQuiz(bi('A 5 l can of juice is poured into 250 ml glasses. How many full glasses?', '5 लीटर का जूस 250 मि.ली. के गिलासों में डाला। कितने गिलास भरे?'), JUICE.can / JUICE.glass, [2, 25], bi('5 l = 5,000 ml, and 5,000 ÷ 250 = 20 glasses.', '5 लीटर = 5,000 मि.ली., और 5,000 ÷ 250 = 20 गिलास।'), 0),
        textQuiz(
          bi('After serving 10 glasses of 250 ml from the 5 l can, how much juice is left?', '5 लीटर में से 250 मि.ली. के 10 गिलास देने पर कितना जूस बचा?'),
          lMl(JUICE.can - JUICE.served * JUICE.glass),
          [lMl(JUICE.can - JUICE.glass), lMl(JUICE.served * JUICE.glass * 3)],
          fmt('10 × 250 = 2,500 ml served. 5,000 − 2,500 = 2,500 ml = {}.', '10 × 250 = 2,500 मि.ली. दिया। 5,000 − 2,500 = 2,500 मि.ली. = {}।', lMl(JUICE.can - JUICE.served * JUICE.glass)),
          1,
        ),
        textQuiz(
          bi('Each 250 ml glass sells for ₹25. What does the whole 5 l can earn?', '250 मि.ली. का एक गिलास ₹25 का। पूरे 5 लीटर से कितनी कमाई?'),
          rs((JUICE.can / JUICE.glass) * JUICE.rupees),
          [rs(5 * JUICE.rupees), rs(JUICE.can / JUICE.glass + JUICE.rupees)],
          fmt('5 l makes 20 glasses: 20 × ₹25 = {}.', '5 लीटर से 20 गिलास: 20 × ₹25 = {}।', rs((JUICE.can / JUICE.glass) * JUICE.rupees)),
          2,
        ),
        textQuiz(
          bi('8 l 400 ml of oil is shared equally into 7 containers. How much in each?', '8 लीटर 400 मि.ली. तेल 7 डिब्बों में बराबर बाँटा। हर एक में कितना?'),
          lMl(OIL.total / OIL.cans),
          [lMl(1020), lMl(OIL.total / 8)],
          fmt('8,400 ml ÷ 7 = 1,200 ml = {}.', '8,400 मि.ली. ÷ 7 = 1,200 मि.ली. = {}।', lMl(OIL.total / OIL.cans)),
          0,
        ),
        textQuiz(
          bi('One can holds 1 l 75 ml of buttermilk. How much do 8 such cans hold?', 'एक डिब्बे में 1 लीटर 75 मि.ली. छाछ आती है। ऐसे 8 डिब्बों में कितनी?'),
          lMl(BUTTERMILK.each * BUTTERMILK.n),
          [lMl(toMl(8, 75)), lMl(toMl(1, 750) * BUTTERMILK.n)],
          fmt('8 × 1,075 ml = 8,600 ml = {}.', '8 × 1,075 मि.ली. = 8,600 मि.ली. = {}।', lMl(BUTTERMILK.each * BUTTERMILK.n)),
          1,
        ),
        textQuiz(
          bi('Milk costs ₹40 for 1 l. What do 3 l cost?', '1 लीटर दूध ₹40 का है। 3 लीटर कितने का?'),
          rs(MILK_COST.perL * MILK_COST.l),
          [rs(MILK_COST.perL + MILK_COST.l), rs(MILK_COST.perL * 30)],
          fmt('3 × ₹40 = {}.', '3 × ₹40 = {}।', rs(MILK_COST.perL * MILK_COST.l)),
          2,
        ),
      ],
    },
    {
      id: 'c5-maths-ch8-costs',
      kind: 'quiz',
      title: bi('At the shop', 'दुकान पर'),
      intro: bi('Price for 1 kg times the weight. Half a kg costs half as much.', '1 कि.ग्रा. का मूल्य × भार। आधा कि.ग्रा. आधे दाम का।'),
      rounds: [
        ...GROCERY.map(([item, grams, perKg], i) => {
          const cost = costOf(grams, perKg);
          const kg = Math.floor(grams / 1000);
          const rest = grams % 1000;
          const why =
            rest === 0
              ? fmt('{} × {} = {}.', '{} × {} = {}।', amt(kg, 'kg'), rs(perKg), rs(cost))
              : fmt('{} × {} = {}, and {} costs {}. Total {}.', '{} × {} = {}, और {} का {}। कुल {}।', amt(kg, 'kg'), rs(perKg), rs(kg * perKg), amt(rest, 'g'), rs(costOf(rest, perKg)), rs(cost));
          return textQuiz(
            fmt('{}: {} at {} for 1 kg. What does it cost?', '{}: {}, 1 कि.ग्रा. {} का। कुल मूल्य?', item, kgG(grams), rs(perKg)),
            rs(cost),
            distract(cost, [kg * perKg, cost + perKg, cost * 10]).map(rs),
            why,
            i % 3,
          );
        }),
        ...SCRAP.map((row, i) => {
          const [what, kg, rupees, per] = row;
          const pay = scrapPay(row);
          return textQuiz(
            fmt('A scrap dealer pays {} for {} of {}. What does he pay for {}?', 'कबाड़ी {} देता है, {} {} के लिए। {} के कितने देगा?', rs(rupees), amt(per, 'kg'), what, amt(kg, 'kg')),
            rs(pay),
            distract(pay, [kg * rupees, pay + rupees, pay * 2]).map(rs),
            fmt('{} is {} × {}, so {} × {} = {}.', '{} = {} × {}, तो {} × {} = {}।', amt(kg, 'kg'), kg / per, amt(per, 'kg'), kg / per, rs(rupees), rs(pay)),
            (i + 1) % 3,
          );
        }),
      ],
    },
    {
      id: 'c5-maths-ch8-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में रखो'),
      intro: bi('Arrange the cards in the order the question asks.', 'प्रश्न के अनुसार कार्डों को क्रम में रखो।'),
      rounds: [
        ordered(bi('Harpreet’s fruit: heaviest first.', 'हरप्रीत के फल: सबसे भारी पहले।'), heaviestFirst().map(f => f.name), bi('3 kg, 2 kg, 1 kg 750 g, 1 kg 250 g.', '3 कि.ग्रा., 2 कि.ग्रा., 1 कि.ग्रा. 750 ग्राम, 1 कि.ग्रा. 250 ग्राम।')),
        ordered(bi('Units of weight: smallest first.', 'भार की इकाइयाँ: सबसे छोटी पहले।'), (['mg', 'g', 'kg', 'q', 't'] as const).map(u => amt(1, u)), bi('×1,000, ×1,000, ×100, ×10.', '×1,000, ×1,000, ×100, ×10।')),
        ordered(bi('Lightest first.', 'सबसे हल्का पहले।'), [kgG(toG(1, 60)), kgG(toG(1, 600)), amt(1700, 'g'), kgG(toG(2, 500))], bi('In grams: 1,060, 1,600, 1,700 and 2,500.', 'ग्राम में: 1,060, 1,600, 1,700 और 2,500।')),
        ordered(bi('Fuel sold at Kiran’s pump: least first.', 'किरण के पंप पर बिका ईंधन: सबसे कम पहले।'), [...PUMP].sort((a, b) => a.n * a.each - b.n * b.each).map(v => v.name), bi('96, 125, 500, 1,500 and 1,800 litres.', '96, 125, 500, 1,500 और 1,800 लीटर।')),
        ordered(bi('Least liquid first.', 'सबसे कम द्रव पहले।'), [amt(500, 'ml'), lMl(toMl(1, 40)), lMl(toMl(1, 400)), lMl(toMl(2, 250)), lMl(toMl(3))], bi('In ml: 500, 1,040, 1,400, 2,250 and 3,000.', 'मि.ली. में: 500, 1,040, 1,400, 2,250 और 3,000।')),
      ],
    },
    {
      id: 'c5-maths-ch8-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right bin.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        sorted(bi('Do we weigh it, or measure how much liquid it is?', 'इसे तौलते हैं, या द्रव की मात्रा मापते हैं?'), [bi('weight', 'भार'), bi('capacity', 'धारिता')], [[bi('rice bag', 'चावल की थैली'), bi('gold ornament', 'सोने का आभूषण'), bi('sofa', 'सोफा'), bi('onions', 'प्याज़')], [bi('milk', 'दूध'), bi('petrol', 'पेट्रोल'), bi('juice', 'जूस'), bi('buttermilk', 'छाछ')]], bi('Solids are weighed in g or kg. Liquids are measured in ml or l.', 'ठोस चीज़ें ग्राम या कि.ग्रा. में तौलते हैं। द्रव मि.ली. या लीटर में मापते हैं।')),
        sorted(bi('Which unit fits best?', 'कौन-सी इकाई सबसे ठीक है?'), [W_UNIT.mg, W_UNIT.g, W_UNIT.kg], [[bi('an ant', 'चींटी'), bi('a grain of sugar', 'चीनी का एक दाना')], [bi('sugar sachet', 'चीनी की थैली'), bi('water bottle', 'पानी की बोतल')], [bi('rice bag', 'चावल की थैली'), bi('bed', 'पलंग')]], bi('Tiny things in mg, light things in g, heavy things in kg.', 'बहुत छोटी चीज़ें मि.ग्रा. में, हल्की ग्राम में, भारी कि.ग्रा. में।')),
        sorted(bi('Less than, exactly or more than 1 kg?', '1 कि.ग्रा. से कम, ठीक बराबर या अधिक?'), [bi('less than 1 kg', '1 कि.ग्रा. से कम'), bi('exactly 1 kg', 'ठीक 1 कि.ग्रा.'), bi('more than 1 kg', '1 कि.ग्रा. से अधिक')], [[amt(999, 'g'), amt(650, 'g')], [amt(1000, 'g')], [amt(1050, 'g'), kgG(toG(1, 5))]], bi('1 kg = 1,000 g: compare each card with 1,000 g.', '1 कि.ग्रा. = 1,000 ग्राम: हर कार्ड की तुलना 1,000 ग्राम से करो।')),
        sorted(
          bi('Is it the same as 2 kg?', 'क्या यह 2 कि.ग्रा. के बराबर है?'),
          [bi('same as 2 kg', '2 कि.ग्रा. के बराबर'), bi('not 2 kg', '2 कि.ग्रा. नहीं')],
          [
            [amt(toG(2), 'g'), fmt('{} + {}', '{} + {}', amt(1, 'kg'), amt(1000, 'g')), fmt('{} + {}', '{} + {}', amt(1500, 'g'), amt(500, 'g'))],
            [amt(200, 'g'), amt(20000, 'g'), fmt('{} + {}', '{} + {}', amt(1, 'kg'), amt(100, 'g'))],
          ],
          bi('2 kg = 2,000 g. Add up each card in grams.', '2 कि.ग्रा. = 2,000 ग्राम। हर कार्ड को ग्राम में जोड़ो।'),
        ),
        sorted(bi('Less or more than 1 l?', '1 लीटर से कम या अधिक?'), [bi('less than 1 l', '1 लीटर से कम'), bi('more than 1 l', '1 लीटर से अधिक')], [[amt(500, 'ml'), amt(999, 'ml'), amt(750, 'ml')], [amt(1040, 'ml'), lMl(toMl(1, 400)), amt(2000, 'ml')]], bi('1 l = 1,000 ml: compare each card with 1,000 ml.', '1 लीटर = 1,000 मि.ली.: हर कार्ड की तुलना 1,000 मि.ली. से करो।')),
      ],
    },
  ],
};
