/**
 * Chapter games for Class 5 Maths, chapter 5: Far and Near (दूर और पास). Book: Maths Mela, eemm105.pdf / ehmm105.pdf.
 * Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c5-maths-ch5-`.
 * Test: __tests__/chapterGames/class5/maths/ch5.test.ts.
 *
 * Lengths are numbers of the smaller unit, written out by the lesson file's `len`, `kmM`, `mCm` and `cmMm`, so every
 * option is computed. Wrong options are the usual slips: a misplaced zero, the wrong unit, or adding instead of
 * subtracting.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import type { Draw } from '@/lineart/draw';
import { box, g } from '@/lineart/gen/class5/maths/ch1to8-kit';
import { num, ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class5/maths/ch1to8-games';
import { RODS, SARIS, STATIONS, STATUES, UNIT, between, cmMm, fmt, kmM, len, mCm, ropesFor, sign, toCm, type Unit } from '@/lineart/lessons/class5/maths/ch5';

/** Which unit fits: [thing, number, unit]. The first four are the book's (p. 57); the rest are our own. */
export const WHICH_UNIT: ReadonlyArray<readonly [Bi, number, Unit]> = [
  [bi('Height of India Gate', 'इंडिया गेट की ऊँचाई'), 42, 'm'],
  [bi('Length of a handkerchief', 'रुमाल की लंबाई'), 40, 'cm'],
  [bi('Length of an elephant’s trunk', 'हाथी की सूँड की लंबाई'), 2, 'm'],
  [bi('Length of a mobile phone', 'मोबाइल फोन की लंबाई'), 13, 'cm'],
  [bi('Dibrugarh to Kanniyakumari by train', 'रेल से डिब्रूगढ़ से कन्याकुमारी'), 4187, 'km'],
  [bi('A moong sprout after two days', 'दो दिन बाद मूँग का अंकुर'), 8, 'mm'],
  [bi('A 3-day walk across the hills', 'पहाड़ियों में 3 दिन की पैदल यात्रा'), 60, 'km'],
];

/** Why a unit fits, by size. */
const UNIT_WHY: Record<Unit, Bi> = {
  mm: bi('Tiny, smaller than a fingernail, so millimetres: {}.', 'बहुत छोटा, नाखून से भी छोटा, तो मिलीमीटर: {}।'),
  cm: bi('About the size of a hand, so centimetres: {}.', 'लगभग हथेली जितना, तो सेंटीमीटर: {}।'),
  m: bi('Longer than your arm, so metres: {}.', 'तुम्हारी बाँह से लंबा, तो मीटर: {}।'),
  km: bi('A long journey, so kilometres: {}.', 'लंबी यात्रा, तो किलोमीटर: {}।'),
  in: bi('{}', '{}'),
  ft: bi('{}', '{}'),
};

/** Convert: [sentence with ___, right, wrongs, why]. All are the book's (p. 64). */
const CONVERT: ReadonlyArray<readonly [Bi, Bi, readonly Bi[], Bi]> = [
  [bi('4 cm 5 mm = ___ mm', '4 से.मी. 5 मि.मी. = ___ मि.मी.'), num(4 * 10 + 5), [num(405), num(9)], bi('4 cm = 40 mm, and 40 + 5 = 45 mm.', '4 से.मी. = 40 मि.मी., और 40 + 5 = 45 मि.मी.।')],
  [bi('514 mm = ___', '514 मि.मी. = ___'), cmMm(514), [bi('5 cm 14 mm', '5 से.मी. 14 मि.मी.'), bi('514 cm', '514 से.मी.')], fmt('510 mm = 51 cm, so 514 mm = {}.', '510 मि.मी. = 51 से.मी., तो 514 मि.मी. = {}।', cmMm(514))],
  [bi('6 m 34 cm = ___ cm', '6 मी. 34 से.मी. = ___ से.मी.'), num(6 * 100 + 34), [num(6034), num(6340)], bi('6 m = 600 cm, and 600 + 34 = 634 cm.', '6 मी. = 600 से.मी., और 600 + 34 = 634 से.मी.।')],
  [bi('397 m = ___ cm', '397 मी. = ___ से.मी.'), num(397 * 100), [num(3970), num(39070)], fmt('Each metre is 100 cm: 397 × 100 = {}.', 'हर मीटर 100 से.मी.: 397 × 100 = {}।', len(397 * 100, 'cm'))],
  [bi('9,108 cm = ___', '9,108 से.मी. = ___'), mCm(9108), [bi('9 m 108 cm', '9 मी. 108 से.मी.'), bi('91 m 80 cm', '91 मी. 80 से.मी.')], fmt('9,100 cm = 91 m, so 9,108 cm = {}.', '9,100 से.मी. = 91 मी., तो 9,108 से.मी. = {}।', mCm(9108))],
  [bi('34 km = ___ m', '34 कि.मी. = ___ मी.'), num(34 * 1000), [num(3400), num(340)], fmt('Each km is 1,000 m: 34 × 1,000 = {}.', 'हर कि.मी. 1,000 मी.: 34 × 1,000 = {}।', len(34 * 1000, 'm'))],
  [bi('6,870 m = ___', '6,870 मी. = ___'), kmM(6870), [bi('68 km 70 m', '68 कि.मी. 70 मी.'), bi('6 km 87 m', '6 कि.मी. 87 मी.')], fmt('6,000 m = 6 km, so 6,870 m = {}.', '6,000 मी. = 6 कि.मी., तो 6,870 मी. = {}।', kmM(6870))],
  [bi('29 km 30 m = ___ m', '29 कि.मी. 30 मी. = ___ मी.'), num(29 * 1000 + 30), [num(29300), num(2930)], fmt('29 km = 29,000 m, and 29,000 + 30 = {}.', '29 कि.मी. = 29,000 मी., और 29,000 + 30 = {}।', len(29 * 1000 + 30, 'm'))],
];

/** Pairs of lengths to compare, each side counted in its smallest unit and shown with its own units (p. 58, 66). */
export const COMPARE: ReadonlyArray<readonly [Bi, number, Bi, number]> = [
  ...RODS.map(([a, b]) => [a[0] ? mCm(toCm(a)) : len(a[1], 'cm'), toCm(a), b[1] ? mCm(toCm(b)) : len(b[0], 'm'), toCm(b)] as const),
  [len(11, 'mm'), 11, len(1, 'cm'), 10],
  [len(20, 'cm'), 200, len(201, 'mm'), 201],
];
// The book writes two of Ritika's rods as sums and one as "2 m 150 cm"; the cards say them the book's way.
const COMPARE_TEXT: ReadonlyArray<readonly [Bi, Bi]> = [
  [len(456, 'cm'), len(5, 'm')],
  [bi('55 cm + 200 cm', '55 से.मी. + 200 से.मी.'), bi('200 cm + 54 cm', '200 से.मी. + 54 से.मी.')],
  [bi('6 m 5 cm', '6 मी. 5 से.मी.'), bi('6 m 50 cm', '6 मी. 50 से.मी.')],
  [bi('2 m 150 cm', '2 मी. 150 से.मी.'), bi('3 m 50 cm', '3 मी. 50 से.मी.')],
  [len(238, 'cm'), bi('138 cm + 1 m', '138 से.मी. + 1 मी.')],
  [len(11, 'mm'), len(1, 'cm')],
  [len(20, 'cm'), len(201, 'mm')],
];

const SIGNS: Bi[] = [bi('<', '<'), bi('=', '='), bi('>', '>')];

/** A bar model for a story: the known parts as boxes and the unknown as "?" (the picture never shows the answer). */
function barModel(d: Draw, parts: readonly Bi[], total: Bi | null): void {
  const w = 260 / parts.length;
  parts.forEach((p, i) => box(d, 30 + i * w, 90, w, 44, p, { at: 0.2 + i * 0.4, size: 14, fill: i % 2 ? 'accent' : 'primary', fillOpacity: 0.25 }));
  const label = total ?? bi('?', '?');
  d.path([[30, 160], [30, 166], [290, 166], [290, 160]], { role: 'primary', stroke: 2, at: 1.2, dur: 0.3 });
  d.text([160, 192], label, { size: 18, role: 'accent', at: 1.4 });
}
/** A bar model where the whole is known and one part is missing. */
function partModel(d: Draw, whole: Bi, known: readonly Bi[]): void {
  box(d, 30, 50, 260, 40, whole, { at: 0.2, size: 15 });
  const w = 260 / (known.length + 1);
  known.forEach((p, i) => box(d, 30 + i * w, 110, w, 40, p, { at: 0.6 + i * 0.4, size: 13, fill: 'primary', fillOpacity: 0.25 }));
  box(d, 30 + known.length * w, 110, w, 40, bi('?', '?'), { at: 1.4, size: 18, hot: true });
}

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 5,
  topicId: 'class5.maths.5',
  games: [
    {
      id: 'c5-maths-ch5-which-unit',
      kind: 'quiz',
      title: bi('Which unit?', 'कौन-सी इकाई?'),
      intro: bi('Pick the unit that fits: mm, cm, m or km.', 'सही इकाई चुनो: मि.मी., से.मी., मी. या कि.मी.।'),
      rounds: WHICH_UNIT.map(([what, n, u], i) =>
        textQuiz(
          fmt('{}: {} ___', '{}: {} ___', what, n),
          UNIT[u],
          (['mm', 'cm', 'm', 'km'] as const).filter(o => o !== u).map(o => UNIT[o]),
          fmt(UNIT_WHY[u].en, UNIT_WHY[u].hi, len(n, u)),
          i % 4,
        ),
      ),
    },
    {
      id: 'c5-maths-ch5-convert',
      kind: 'fill_blank',
      title: bi('Change the unit', 'इकाई बदलो'),
      intro: bi('1 cm = 10 mm, 1 m = 100 cm, 1 km = 1,000 m.', '1 से.मी. = 10 मि.मी., 1 मी. = 100 से.मी., 1 कि.मी. = 1,000 मी.।'),
      rounds: CONVERT.map(([sentence, right, wrongs, why], i) => textFill(sentence, right, wrongs, why, i % 3)),
    },
    {
      id: 'c5-maths-ch5-compare',
      kind: 'quiz',
      title: bi('Longer or shorter?', 'लंबा या छोटा?'),
      intro: bi('Change both sides to the same unit, then compare.', 'दोनों ओर एक ही इकाई में बदलो, फिर तुलना करो।'),
      rounds: COMPARE.map(([, a, , b], i) => {
        const [ta, tb] = COMPARE_TEXT[i] ?? [bi('', ''), bi('', '')];
        const s = sign(a, b);
        const unit = i < RODS.length ? 'cm' : 'mm';
        return {
          question: fmt('{} ___ {}', '{} ___ {}', ta, tb),
          options: SIGNS,
          answer: SIGNS.findIndex(o => o.en === s),
          why: fmt('In the same unit: {} {} {}.', 'एक ही इकाई में: {} {} {}।', len(a, unit), bi(s, s), len(b, unit)),
        };
      }),
    },
    {
      id: 'c5-maths-ch5-match',
      kind: 'match',
      title: bi('Same length', 'एक ही लंबाई'),
      intro: bi('Match the cards that mean the same.', 'एक जैसे अर्थ वाले कार्ड मिलाओ।'),
      rounds: [
        pairs(
          bi('Saris and stoles: the same length.', 'साड़ियाँ और दुपट्टे: एक ही लंबाई।'),
          SARIS.map(([cm, m, rest]) => [len(cm, 'cm'), fmt('{} {}', '{} {}', len(m, 'm'), len(rest, 'cm'))] as const),
          bi('Every metre is 100 cm.', 'हर मीटर 100 से.मी. है।'),
        ),
        pairs(
          bi('How many ropes make 1 km?', '1 कि.मी. के लिए कितनी रस्सियाँ?'),
          [500, 250, 200, 100, 10].map(m => [len(m, 'm'), fmt('{} ropes', '{} रस्सियाँ', ropesFor(m))] as const),
          bi('1 km = 1,000 m: divide 1,000 by the rope length.', '1 कि.मी. = 1,000 मी.: 1,000 को रस्सी की लंबाई से भाग दो।'),
        ),
        pairs(
          bi('Units that make one bigger unit.', 'इकाइयाँ जो मिलकर एक बड़ी इकाई बनाती हैं।'),
          [
            [len(10, 'mm'), len(1, 'cm')],
            [len(100, 'cm'), len(1, 'm')],
            [len(1000, 'm'), len(1, 'km')],
            [bi('12 inches', '12 इंच'), bi('1 foot', '1 फुट')],
          ],
        ),
        pairs(
          bi('Statues and their heights.', 'प्रतिमाएँ और उनकी ऊँचाई।'),
          [0, 1, 3, 5].map(i => [STATUES[i]?.name ?? bi('', ''), len(STATUES[i]?.m ?? 0, 'm')] as const),
          bi('The Statue of Unity in India is the tallest.', 'भारत की स्टैच्यू ऑफ यूनिटी सबसे ऊँची है।'),
        ),
        pairs(
          bi('Stations and their distance from Dibrugarh.', 'स्टेशन और डिब्रूगढ़ से उनकी दूरी।'),
          [1, 2, 4, 7].map(i => [STATIONS[i]?.name ?? bi('', ''), len(STATIONS[i]?.km ?? 0, 'km')] as const),
        ),
        pairs(
          bi('Kilometres and metres.', 'किलोमीटर और मीटर।'),
          [9, 25, 55, 82].map(k => [len(k, 'km'), len(k * 1000, 'm')] as const),
          bi('Multiply by 1,000.', '1,000 से गुणा करो।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Change units if you need to, then decide.', 'ज़रूरत हो तो इकाई बदलो, फिर तय करो।'),
      rounds: [
        tf(bi('1 km = 1,000 m', '1 कि.मी. = 1,000 मी.'), true, bi('Kilo means thousand.', 'किलो का अर्थ है हजार।')),
        tf(bi('1 cm = 100 mm', '1 से.मी. = 100 मि.मी.'), false, bi('1 cm = 10 mm. It is 1 m that is 100 cm.', '1 से.मी. = 10 मि.मी.। 100 से.मी. तो 1 मी. होता है।')),
        tf(
          bi('Guwahati and Dimapur are farther apart than Bhubaneswar and Jalpaiguri Road.', 'गुवाहाटी और दीमापुर, भुवनेश्वर और जलपाईगुड़ी रोड से अधिक दूर हैं।'),
          between('Guwahati', 'Dimapur') > between('Bhubaneswar', 'Jalpaiguri Road'),
          fmt('{} is less than {}.', '{}, {} से कम है।', len(between('Guwahati', 'Dimapur'), 'km'), len(between('Bhubaneswar', 'Jalpaiguri Road'), 'km')),
        ),
        tf(bi('2 m 150 cm is the same as 3 m 50 cm.', '2 मी. 150 से.मी. और 3 मी. 50 से.मी. बराबर हैं।'), toCm([2, 150]) === toCm([3, 50]), bi('Both are 350 cm.', 'दोनों 350 से.मी. हैं।')),
        tf(bi('20 cm is longer than 201 mm.', '20 से.मी., 201 मि.मी. से लंबा है।'), 200 > 201, bi('20 cm = 200 mm, which is 1 mm less than 201 mm.', '20 से.मी. = 200 मि.मी., जो 201 मि.मी. से 1 मि.मी. कम है।')),
        tf(bi('Doubling The Motherland Calls gives the Statue of Unity’s height.', 'दी मदरलैंड काल्स की ऊँचाई दोगुनी करने पर स्टैच्यू ऑफ यूनिटी की ऊँचाई मिलती है।'), (STATUES[4]?.m ?? 0) * 2 === STATUES[0]?.m, bi('91 m × 2 = 182 m.', '91 मी. × 2 = 182 मी.।')),
        tf(bi('6 km 1,480 m is longer than 7 km 479 m.', '6 कि.मी. 1,480 मी., 7 कि.मी. 479 मी. से लंबा है।'), 6000 + 1480 > 7000 + 479, bi('6 km 1,480 m = 7 km 480 m: longer by 1 m.', '6 कि.मी. 1,480 मी. = 7 कि.मी. 480 मी.: 1 मी. अधिक।')),
        tf(bi('5,678 m is more than 6 km.', '5,678 मी., 6 कि.मी. से अधिक है।'), 5678 > 6000, fmt('6 km = 6,000 m, so 5,678 m is {} less.', '6 कि.मी. = 6,000 मी., तो 5,678 मी. {} कम है।', len(6000 - 5678, 'm'))),
      ],
    },
    {
      id: 'c5-maths-ch5-order',
      kind: 'order',
      title: bi('Shortest first', 'सबसे छोटा पहले'),
      intro: bi('Arrange the cards from the shortest to the longest.', 'कार्डों को सबसे छोटे से सबसे लंबे के क्रम में रखो।'),
      rounds: [
        ordered(bi('Statues: shortest first.', 'प्रतिमाएँ: सबसे छोटी पहले।'), [5, 3, 2, 1, 0].map(i => STATUES[i]?.name ?? bi('', '')), bi('38 m, 93 m, 108 m, 128 m, 182 m.', '38 मी., 93 मी., 108 मी., 128 मी., 182 मी.।')),
        ordered(bi('Stations: nearest to Dibrugarh first.', 'स्टेशन: डिब्रूगढ़ के सबसे पास वाला पहले।'), [1, 2, 3, 4, 5].map(i => STATIONS[i]?.name ?? bi('', '')), bi('306, 556, 983, 2,007 and 2,450 km.', '306, 556, 983, 2,007 और 2,450 कि.मी.।')),
        ordered(bi('Shortest first.', 'सबसे छोटा पहले।'), [len(1, 'cm'), len(11, 'mm'), len(2, 'cm'), len(26, 'mm')], bi('In mm they are 10, 11, 20 and 26.', 'मि.मी. में ये 10, 11, 20 और 26 हैं।')),
        ordered(bi('Shortest first.', 'सबसे छोटा पहले।'), [len(2, 'm'), len(245, 'cm'), bi('2 m 150 cm', '2 मी. 150 से.मी.'), len(456, 'cm'), len(5, 'm')], bi('200, 245, 350, 456 and 500 cm.', '200, 245, 350, 456 और 500 से.मी.।')),
        ordered(bi('Shortest first.', 'सबसे छोटा पहले।'), [len(5678, 'm'), len(6, 'km'), kmM(7479), bi('6 km 1,480 m', '6 कि.मी. 1,480 मी.')], bi('5,678, 6,000, 7,479 and 7,480 m.', '5,678, 6,000, 7,479 और 7,480 मी.।')),
      ],
    },
    {
      id: 'c5-maths-ch5-sort',
      kind: 'sort',
      title: bi('Sort the lengths', 'लंबाइयाँ छाँटो'),
      intro: bi('Put each card in the right bin.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        sorted(bi('Shorter or longer than 1 m?', '1 मी. से छोटा या लंबा?'), [bi('shorter than 1 m', '1 मी. से छोटा'), bi('longer than 1 m', '1 मी. से लंबा')], [[len(99, 'cm'), len(950, 'mm'), len(80, 'cm')], [len(1020, 'mm'), len(101, 'cm'), mCm(204)]], bi('1 m = 100 cm = 1,000 mm.', '1 मी. = 100 से.मी. = 1,000 मि.मी.।')),
        sorted(bi('Shorter or longer than 1 km?', '1 कि.मी. से छोटा या लंबा?'), [bi('shorter than 1 km', '1 कि.मी. से छोटा'), bi('longer than 1 km', '1 कि.मी. से लंबा')], [[len(999, 'm'), len(850, 'm'), len(450, 'm')], [len(1200, 'm'), kmM(2005), kmM(1001)]], bi('1 km = 1,000 m.', '1 कि.मी. = 1,000 मी.।')),
        sorted(bi('Is it the same as 1 m?', 'क्या यह 1 मी. के बराबर है?'), [bi('same as 1 m', '1 मी. के बराबर'), bi('not 1 m', '1 मी. नहीं')], [[len(100, 'cm'), len(1000, 'mm'), bi('50 cm + 50 cm', '50 से.मी. + 50 से.मी.')], [len(10, 'cm'), len(1000, 'cm'), len(100, 'mm')]], bi('1 m = 100 cm = 1,000 mm.', '1 मी. = 100 से.मी. = 1,000 मि.मी.।')),
        sorted(bi('Is it the same as 350 cm?', 'क्या यह 350 से.मी. के बराबर है?'), [bi('350 cm', '350 से.मी.'), bi('not 350 cm', '350 से.मी. नहीं')], [[mCm(350), bi('2 m 150 cm', '2 मी. 150 से.मी.'), len(3500, 'mm')], [len(35, 'm'), mCm(305), len(530, 'cm')]], bi('350 cm = 3 m 50 cm = 3,500 mm.', '350 से.मी. = 3 मी. 50 से.मी. = 3,500 मि.मी.।')),
        sorted(
          bi('Which unit would you use?', 'कौन-सी इकाई लोगे?'),
          [UNIT.mm, UNIT.cm, UNIT.km],
          [
            [bi('a small screw', 'छोटा पेंच'), bi('a seed sprout', 'बीज का अंकुर')],
            [bi('a notebook', 'अभ्यास पुस्तिका'), bi('a handkerchief', 'रुमाल')],
            [bi('a train journey', 'रेल यात्रा'), bi('a 3-day walk', '3 दिन की पैदल यात्रा')],
          ],
          bi('Tiny things in mm, small things in cm, long journeys in km.', 'बहुत छोटी चीज़ें मि.मी. में, छोटी चीज़ें से.मी. में, लंबी यात्राएँ कि.मी. में।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch5-stories',
      kind: 'quiz',
      title: bi('Length stories', 'लंबाई की कहानियाँ'),
      intro: bi('Read the story and the bar picture. Then find the length.', 'कहानी और पट्टी का चित्र देखो। फिर लंबाई ज्ञात करो।'),
      rounds: [
        textQuiz(
          bi('Rani has ribbons of 3 m 75 cm and 2 m 25 cm. How much ribbon in all?', 'रानी के पास 3 मी. 75 से.मी. और 2 मी. 25 से.मी. रिबन है। कुल कितना रिबन?'),
          mCm(375 + 225),
          [mCm(375 + 225 - 100), mCm(375 - 225)],
          bi('75 cm + 25 cm = 1 m, and 3 m + 2 m + 1 m = 6 m.', '75 से.मी. + 25 से.मी. = 1 मी., और 3 + 2 + 1 = 6 मी.।'),
          0,
          picture(d => barModel(d, [mCm(375), mCm(225)], null)),
        ),
        textQuiz(
          bi('A cable car goes 2 km 300 m, then 2 km 650 m. How far in all?', 'केबल कार 2 कि.मी. 300 मी., फिर 2 कि.मी. 650 मी. चलती है। कुल कितनी दूरी?'),
          kmM(2300 + 2650),
          [kmM(2650 - 2300), kmM(2300 + 2650 + 1000)],
          bi('2 km + 2 km = 4 km, and 300 m + 650 m = 950 m.', '2 कि.मी. + 2 कि.मी. = 4 कि.मी., और 300 + 650 = 950 मी.।'),
          1,
          picture(d => barModel(d, [kmM(2300), kmM(2650)], null)),
        ),
        textQuiz(
          bi('Bhopal to Sanchi is 48 km 700 m. The waterfall is 17 km 900 m from Bhopal. Waterfall to Sanchi?', 'भोपाल से साँची 48 कि.मी. 700 मी. है। जल प्रपात भोपाल से 17 कि.मी. 900 मी. है। प्रपात से साँची?'),
          kmM(48700 - 17900),
          [kmM(31200), kmM(48700 + 17900)],
          bi('48,700 m − 17,900 m = 30,800 m.', '48,700 मी. − 17,900 मी. = 30,800 मी.।'),
          2,
          picture(d => partModel(d, kmM(48700), [kmM(17900)])),
        ),
        textQuiz(
          bi('A road of 12 km 600 m is laid in 6 days, the same each day. How much a day?', '12 कि.मी. 600 मी. सड़क 6 दिनों में, रोज़ बराबर बनती है। रोज़ कितनी?'),
          kmM(12600 / 6),
          [kmM(2600), kmM(2010)],
          bi('12 km ÷ 6 = 2 km and 600 m ÷ 6 = 100 m.', '12 कि.मी. ÷ 6 = 2 कि.मी. और 600 मी. ÷ 6 = 100 मी.।'),
          0,
          picture(d => barModel(d, [1, 2, 3, 4, 5, 6].map(k => bi(`${k}`, `${k}`)), kmM(12600))),
        ),
        textQuiz(
          bi('One shirt needs 1 m 80 cm of cloth. How much for 20 shirts?', 'एक शर्ट के लिए 1 मी. 80 से.मी. कपड़ा। 20 शर्ट के लिए कितना?'),
          mCm(180 * 20),
          [mCm(100 * 20 + 80), mCm(180 * 2)],
          bi('20 × 1 m = 20 m and 20 × 80 cm = 16 m: 36 m.', '20 × 1 मी. = 20 मी. और 20 × 80 से.मी. = 16 मी.: 36 मी.।'),
          1,
        ),
        textQuiz(
          bi('1 m of thread costs ₹50. Anita needs 10 m. How much does she pay?', '1 मी. धागे का मूल्य ₹50। अनीता को 10 मी. चाहिए। कितने रुपये?'),
          bi(`₹${g(50 * 10)}`, `₹${g(50 * 10)}`),
          [bi('₹60', '₹60'), bi(`₹${g(50 * 100)}`, `₹${g(50 * 100)}`)],
          bi('10 × ₹50 = ₹500.', '10 × ₹50 = ₹500।'),
          2,
        ),
        textQuiz(
          bi('Saji walked 3 km 450 m in the morning and 4 km 650 m in the evening. How far in all?', 'साजी सुबह 3 कि.मी. 450 मी. और शाम को 4 कि.मी. 650 मी. चला। कुल कितना?'),
          kmM(3450 + 4650),
          [kmM(7100), kmM(4650 - 3450)],
          bi('Add the metres: 450 + 650 = 1,100 m. In all, 8 km 100 m.', 'मीटर जोड़ो: 450 + 650 = 1,100 मी.। कुल 8 कि.मी. 100 मी.।'),
          0,
          picture(d => barModel(d, [kmM(3450), kmM(4650)], null)),
        ),
      ],
    },
  ],
};
