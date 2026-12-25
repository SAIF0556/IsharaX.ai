/**
 * Chapter games for Class 5 Maths, chapter 2: Fractions (भिन्न). Book: Maths Mela, eemm102.pdf / ehmm102.pdf.
 * Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c5-maths-ch2-`.
 * Test: __tests__/chapterGames/class5/maths/ch2.test.ts.
 *
 * Fractions are written n/d on the cards. Every right answer is worked out with the shared Frac helpers, so a
 * changed number changes its answer too.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import type { Bi } from '@/lineart/scene';
import { fractionCircle } from '@/lineart/gen/fractions';
import { cmpF, fr, fs, ms, sameF, toDen, type Frac } from '@/lineart/gen/fractionStrips';
import { ordered, pairs, sorted, textFill, textQuiz, tf } from '@/lineart/gen/class5/maths/ch1to8-games';
import { bar, fits } from '@/lineart/lessons/class5/maths/ch2';

const F = (f: Frac): Bi => ({ en: fs(f), hi: fs(f) });
const S = (s: string): Bi => ({ en: s, hi: s });

/** What fraction is shaded: the fraction, how it is drawn, and two wrong readings. */
export const SHADED: ReadonlyArray<{ f: Frac; shape: 'bar' | 'circle'; wrong: readonly [Frac, Frac] }> = [
  { f: fr(3, 8), shape: 'bar', wrong: [fr(5, 8), fr(3, 5)] },
  { f: fr(2, 5), shape: 'circle', wrong: [fr(3, 5), fr(2, 3)] },
  { f: fr(5, 6), shape: 'bar', wrong: [fr(1, 6), fr(5, 1)] },
  { f: fr(1, 4), shape: 'circle', wrong: [fr(3, 4), fr(1, 3)] },
  { f: fr(7, 12), shape: 'bar', wrong: [fr(5, 12), fr(7, 5)] },
  { f: fr(2, 3), shape: 'circle', wrong: [fr(1, 3), fr(3, 2)] },
];

/** Fill the box so the fractions are equal (p. 22 and our own). */
export const FILL_BOX: ReadonlyArray<{ a: Frac; den: number }> = [
  { a: fr(2, 5), den: 10 },
  { a: fr(3, 4), den: 16 },
  { a: fr(1, 7), den: 14 },
  { a: fr(2, 3), den: 9 },
  { a: fr(5, 9), den: 45 },
  { a: fr(3, 5), den: 15 },
];

/** Which is bigger (p. 23-30 exercises): the pair and the idea that settles it. */
export const BIGGER: ReadonlyArray<{ a: Frac; b: Frac; why: Bi }> = [
  { a: fr(1, 4), b: fr(3, 4), why: bi('Same size pieces: 3 pieces are more than 1.', 'टुकड़े एक जैसे हैं: 3 टुकड़े 1 से अधिक हैं।') },
  { a: fr(3, 8), b: fr(3, 7), why: bi('Both have 3 pieces, and a 1/7 piece is bigger than a 1/8 piece.', 'दोनों में 3 टुकड़े हैं, और 1/7 का टुकड़ा 1/8 के टुकड़े से बड़ा है।') },
  { a: fr(6, 9), b: fr(6, 10), why: bi('Both have 6 pieces, and a 1/9 piece is bigger than a 1/10 piece.', 'दोनों में 6 टुकड़े हैं, और 1/9 का टुकड़ा 1/10 के टुकड़े से बड़ा है।') },
  { a: fr(13, 20), b: fr(17, 15), why: bi('17/15 is more than 1 whole. 13/20 is less than 1.', '17/15, 1 पूर्ण से अधिक है। 13/20, 1 से कम है।') },
  { a: fr(2, 9), b: fr(4, 7), why: bi('2/9 is less than half. 4/7 is more than half.', '2/9 आधे से कम है। 4/7 आधे से अधिक है।') },
  { a: fr(11, 14), b: fr(7, 20), why: bi('11/14 is more than half. 7/20 is less than half.', '11/14 आधे से अधिक है। 7/20 आधे से कम है।') },
];

/** Equivalent pairs for the match game: a fraction and the bottom number of its partner. */
export const EQUIV_PAIRS: ReadonlyArray<readonly [Frac, number]> = [
  [fr(1, 2), 8],
  [fr(1, 3), 12],
  [fr(2, 5), 10],
  [fr(3, 4), 16],
];

export const bigger = (a: Frac, b: Frac): Frac => (cmpF(a, b) > 0 ? a : b);

/** Fractions to put in order, smallest first (already in order here; the game shuffles them). */
export const IN_ORDER: ReadonlyArray<readonly Frac[]> = [
  [fr(1, 8), fr(3, 8), fr(5, 8), fr(7, 8)],
  [fr(3, 10), fr(3, 8), fr(3, 5), fr(3, 4)],
  [fr(3, 4), fr(5, 4), fr(7, 4), fr(9, 4)],
  [fr(1, 3), fr(1, 2), fr(2, 3), fr(4, 3)],
  [fr(2, 9), fr(1, 2), fr(7, 8), fr(8, 6)],
];

/** Sort rounds: each card goes to the bin given by comparing it with `ref`. */
export const SORTS: ReadonlyArray<{ ref: Frac; three: boolean; cards: readonly Frac[] }> = [
  { ref: fr(1, 1), three: false, cards: [fr(7, 9), fr(9, 4), fr(3, 4), fr(11, 4), fr(2, 5), fr(7, 5), fr(5, 12), fr(13, 12)] },
  { ref: fr(1, 2), three: true, cards: [fr(2, 3), fr(4, 8), fr(3, 8), fr(5, 10), fr(11, 12), fr(4, 9), fr(8, 16)] },
  { ref: fr(1, 1), three: true, cards: [fr(4, 4), fr(5, 6), fr(7, 6), fr(9, 9), fr(3, 2), fr(2, 3)] },
  { ref: fr(1, 2), three: false, cards: [fr(4, 15), fr(11, 12), fr(3, 8), fr(9, 15), fr(1, 4), fr(7, 11)] },
  { ref: fr(2, 3), three: true, cards: [fr(4, 6), fr(1, 3), fr(6, 9), fr(5, 6), fr(8, 12), fr(1, 2)] },
];

const refName = (ref: Frac): Bi => (ref.n === ref.d ? S('1') : F(ref));
function bins(ref: Frac, three: boolean): Bi[] {
  const r = refName(ref);
  const less = bi(`less than ${r.en}`, `${r.hi} से छोटी`);
  const more = bi(`more than ${r.en}`, `${r.hi} से बड़ी`);
  return three ? [less, bi(`equal to ${r.en}`, `${r.hi} के बराबर`), more] : [less, more];
}
export function binOf(f: Frac, ref: Frac, three: boolean): number {
  const c = cmpF(f, ref);
  return three ? c + 1 : c < 0 ? 0 : 1;
}

/** Story questions (text only): question, right answer, wrong answers, why. */
export const ANT_LINE = { ants: 8, len: fr(1, 4) } as const;
export const HALF_DAY = [5, 6, 7] as const;

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 5,
  subject: 'maths',
  chapter: 2,
  topicId: 'class5.maths.2',
  games: [
    {
      id: 'c5-maths-ch2-shaded',
      kind: 'quiz',
      title: bi('What part is shaded?', 'कितना भाग छायांकित है?'),
      intro: bi('Count the equal parts, then count the shaded parts.', 'बराबर भाग गिनो, फिर छायांकित भाग गिनो।'),
      rounds: SHADED.map(({ f, shape, wrong }, i) =>
        textQuiz(
          bi('What fraction is shaded?', 'कौन-सी भिन्न छायांकित है?'),
          F(f),
          wrong.map(F),
          bi(`${f.n} of ${f.d} equal parts ${f.n === 1 ? 'is' : 'are'} shaded: ${fs(f)}.`, `${f.d} बराबर भागों में से ${f.n} ${f.n === 1 ? 'है' : 'हैं'} छायांकित: ${fs(f)}।`),
          i % 3,
          picture(d => {
            if (shape === 'bar') bar(d, 40, 90, 240, 50, f.d, f.n, { at: 0.2, every: 0.1 });
            else fractionCircle(d, { cx: 160, cy: 116, r: 76, parts: f.d, shaded: f.n, at: 0.2, every: 0.15 });
          }),
        ),
      ),
    },
    {
      id: 'c5-maths-ch2-fill-box',
      kind: 'fill_blank',
      title: bi('Make them equal', 'बराबर बनाओ'),
      intro: bi('Multiply the top and the bottom by the same number.', 'अंश और हर दोनों को एक ही संख्या से गुणा करो।'),
      rounds: FILL_BOX.map(({ a, den }, i) => {
        const right = toDen(a, den);
        const k = den / a.d;
        return textFill(
          bi(`${fs(a)} = ___/${den}`, `${fs(a)} = ___/${den}`),
          S(String(right.n)),
          [S(String(a.n + (den - a.d))), S(String(right.n === a.n * 2 ? a.n * 3 : a.n * 2))].filter(x => x.en !== String(right.n)).slice(0, 2),
          bi(`${a.d} × ${k} = ${den}, so ${a.n} × ${k} = ${right.n}.`, `${a.d} × ${k} = ${den}, तो ${a.n} × ${k} = ${right.n}।`),
          i % 3,
        );
      }),
    },
    {
      id: 'c5-maths-ch2-bigger',
      kind: 'quiz',
      title: bi('Which is bigger?', 'कौन-सी बड़ी है?'),
      intro: bi('Look at the pieces. Compare with 1 or with half when it helps.', 'टुकड़े देखो। ज़रूरत हो तो 1 या आधे से तुलना करो।'),
      rounds: BIGGER.map(({ a, b, why }, i) => {
        const big = bigger(a, b);
        const small = big === a ? b : a;
        const [first, second] = i % 2 ? [b, a] : [a, b];
        return textQuiz(
          bi(`Which is bigger: ${fs(first)} or ${fs(second)}?`, `कौन-सी बड़ी है: ${fs(first)} या ${fs(second)}?`),
          F(big),
          [F(small), bi('They are equal', 'दोनों बराबर हैं')],
          why,
          i % 3,
          picture(d => {
            const max = Math.max(1, Math.ceil(Math.max(first.n / first.d, second.n / second.d)));
            const w = 240 / max;
            [first, second].forEach((f, r) => {
              const y = 60 + r * 70;
              for (let whole = 0; whole * f.d < f.n || whole === 0; whole++) {
                bar(d, 52 + whole * w, y, w, 34, f.d, Math.min(f.d, f.n - whole * f.d), { at: 0.2 + r * 0.8 + whole * 0.4, every: 0.04 });
              }
              d.text([44, y + 23], fs(f), { size: 15, anchor: 'end', at: 0.2 + r * 0.8 });
            });
            if (max > 1) {
              d.line([52 + w, 50], [52 + w, 174], { role: 'accent', stroke: 2, dash: true, at: 2 });
              d.text([52 + w, 44], '1', { size: 14, role: 'accent', at: 2 });
            }
          }),
        );
      }),
    },
    {
      id: 'c5-maths-ch2-match',
      kind: 'match',
      title: bi('Pieces and parathas', 'टुकड़े और पराठे'),
      intro: bi('Match each card to its partner.', 'हर कार्ड को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(
          bi('Pieces of 1/2 paratha: how many parathas?', '1/2 पराठे के टुकड़े: कितने पराठे?'),
          [5, 6, 7, 4].map(n => [bi(`${n} halves`, `${n} आधे`), S(ms(fr(n, 2)))] as const),
          bi('2 halves make 1 paratha.', '2 आधे मिलकर 1 पराठा।'),
        ),
        pairs(
          bi('Pieces of 1/4 paratha: how many parathas?', '1/4 पराठे के टुकड़े: कितने पराठे?'),
          [9, 7, 8, 12].map(n => [bi(`${n} fourths`, `${n} चौथाई`), S(ms(fr(n, 4)))] as const),
          bi('4 fourths make 1 paratha.', '4 चौथाई मिलकर 1 पराठा।'),
        ),
        pairs(
          bi('Match the equivalent fractions.', 'तुल्य भिन्नों को मिलाओ।'),
          EQUIV_PAIRS.map(([f, dd]) => [F(f), F(toDen(f, dd))] as const),
          bi('Top and bottom are multiplied by the same number.', 'अंश और हर को एक ही संख्या से गुणा किया है।'),
        ),
        pairs(bi('Match the word and the fraction.', 'शब्द और भिन्न मिलाओ।'), [
          [bi('half', 'आधा'), S('1/2')],
          [bi('one-third', 'एक-तिहाई'), S('1/3')],
          [bi('one-fourth', 'एक-चौथाई'), S('1/4')],
          [bi('three-fourths', 'तीन-चौथाई'), S('3/4')],
        ]),
        pairs(
          bi('How many 1/12 pieces fill each piece?', 'हर टुकड़े में 1/12 के कितने टुकड़े आते हैं?'),
          [2, 3, 4, 6].map(b => [S(`1/${b}`), bi(`${fits(12, b)} pieces`, `${fits(12, b)} टुकड़े`)] as const),
          bi('Divide 12 by the bottom number.', '12 को हर से भाग दो।'),
        ),
      ],
    },
    {
      id: 'c5-maths-ch2-order',
      kind: 'order',
      title: bi('Smallest to biggest', 'सबसे छोटी से सबसे बड़ी'),
      intro: bi('Put the fractions in order, smallest first.', 'भिन्नों को क्रम में रखो, सबसे छोटी पहले।'),
      rounds: IN_ORDER.map((list, i) =>
        ordered(
          bi('Smallest first.', 'सबसे छोटी पहले।'),
          list.map(F),
          [
            bi('Same bottom number: more pieces means more.', 'हर एक जैसा: अधिक टुकड़े यानी अधिक।'),
            bi('Same top number: smaller pieces come first.', 'अंश एक जैसा: छोटे टुकड़े वाली पहले।'),
            bi('Count the fourths: 3, 5, 7, 9.', 'चौथाई गिनो: 3, 5, 7, 9।'),
            bi('Compare each with 1/2 and with 1.', 'हर एक की तुलना 1/2 और 1 से करो।'),
            bi('Below half, half, below 1, above 1.', 'आधे से कम, आधा, 1 से कम, 1 से अधिक।'),
          ][i],
        ),
      ),
    },
    {
      id: 'c5-maths-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Think about the pieces before you choose.', 'चुनने से पहले टुकड़ों के बारे में सोचो।'),
      rounds: [
        tf(S(`1/3 = 2/6`), sameF(fr(1, 3), fr(2, 6)), bi('Each third holds 2 sixths.', 'हर तिहाई में 2 छठे भाग आते हैं।')),
        tf(S(`2/3 = 3/4`), sameF(fr(2, 3), fr(3, 4)), bi('2/3 leaves 1/3 out, 3/4 leaves only 1/4 out.', '2/3 में 1/3 बचता है, 3/4 में केवल 1/4।')),
        tf(bi('1/2 of a small chocolate is always more than 1/3 of a big one.', 'छोटी चॉकलेट का 1/2 हमेशा बड़ी चॉकलेट के 1/3 से अधिक होता है।'), false, bi('Fractions of different wholes cannot be compared this way.', 'अलग-अलग पूर्णों की भिन्नों की तुलना ऐसे नहीं होती।')),
        tf(S('4/6 < 4/5'), cmpF(fr(4, 6), fr(4, 5)) < 0, bi('A 1/6 piece is smaller than a 1/5 piece.', '1/6 का टुकड़ा 1/5 के टुकड़े से छोटा है।')),
        tf(bi('9/4 is more than 2.', '9/4, 2 से अधिक है।'), cmpF(fr(9, 4), fr(2, 1)) > 0, bi('8 fourths make 2, and there is 1 more fourth.', '8 चौथाई मिलकर 2, और 1 चौथाई अधिक।')),
        tf(S('6/12 = 1/2'), sameF(fr(6, 12), fr(1, 2)), bi('Half of 12 is 6.', '12 का आधा 6 है।')),
        tf(bi('7/8 is more than 1.', '7/8, 1 से अधिक है।'), cmpF(fr(7, 8), fr(1, 1)) > 0, bi('7 is less than 8, so 7/8 is less than 1.', '7, 8 से छोटा है, तो 7/8, 1 से छोटी है।')),
        tf(bi('5 pieces of 1/2 paratha make 2 1/2 parathas.', '1/2 पराठे के 5 टुकड़े मिलकर 2 1/2 पराठे।'), ms(fr(5, 2)) === '2 1/2', bi('4 halves make 2, and 1 half is left.', '4 आधे मिलकर 2, और 1 आधा बचा।')),
      ],
    },
    {
      id: 'c5-maths-ch2-sort',
      kind: 'sort',
      title: bi('Less, equal or more', 'छोटी, बराबर या बड़ी'),
      intro: bi('Compare each fraction with the number on the bins.', 'हर भिन्न की तुलना डिब्बों पर लिखी संख्या से करो।'),
      rounds: SORTS.map(({ ref, three, cards }) => {
        const b = bins(ref, three);
        const lists: Bi[][] = b.map(() => []);
        cards.forEach(f => lists[binOf(f, ref, three)]?.push(F(f)));
        const r = refName(ref);
        return sorted(bi(`Compare with ${r.en}.`, `${r.hi} से तुलना करो।`), b, lists, ref.n === ref.d ? bi('Top bigger than bottom means more than 1.', 'अंश हर से बड़ा हो तो भिन्न 1 से बड़ी।') : bi(`Change ${fs(ref)} to the same bottom number, then compare the tops.`, `${fs(ref)} को उसी हर में बदलो, फिर अंश मिलाओ।`));
      }),
    },
    {
      id: 'c5-maths-ch2-stories',
      kind: 'quiz',
      title: bi('Fraction stories', 'भिन्न की कहानियाँ'),
      intro: bi('Read the story. Draw it in your mind, then answer.', 'कहानी पढ़ो। मन में चित्र बनाओ, फिर उत्तर दो।'),
      rounds: [
        textQuiz(bi('Gurpreet fills a whole with 1/5 pieces. How many pieces?', 'गुरप्रीत 1/5 के टुकड़ों से एक पूर्ण भरता है। कितने टुकड़े?'), S('5'), [S('1'), S('10')], bi('5 fifths make 1 whole.', '5 पाँचवें भाग मिलकर 1 पूर्ण।'), 1),
        textQuiz(bi('Sevi ate 1/3 of a chikki and Shami ate the rest. What did Shami eat?', 'सेवी ने 1/3 चिक्की खाई और शमी ने बाकी। शमी ने कितनी खाई?'), F(fr(2, 3)), [F(fr(1, 3)), F(fr(3, 3))], bi('3/3 is the whole chikki. 3/3 − 1/3 = 2/3.', '3/3 पूरी चिक्की है। 3/3 − 1/3 = 2/3।'), 0),
        textQuiz(bi('Baba’s plate has 12 quarter pieces of paratha. How many whole parathas is that?', 'पिताजी की थाली में पराठे के 12 चौथाई टुकड़े हैं। ये कितने पूरे पराठे हुए?'), S(ms(fr(12, 4))), [S('12'), S('4')], bi('4 fourths make 1, and 12 = 3 × 4.', '4 चौथाई मिलकर 1, और 12 = 3 × 4।'), 2),
        textQuiz(
          bi(`${ANT_LINE.ants} ants walk in a line. Each is 1/4 cm long. How long is the line?`, `${ANT_LINE.ants} चींटियाँ एक रेखा में चलती हैं। हर एक 1/4 से.मी. लंबी है। रेखा कितनी लंबी है?`),
          bi(`${ms(fr(ANT_LINE.ants * ANT_LINE.len.n, ANT_LINE.len.d))} cm`, `${ms(fr(ANT_LINE.ants * ANT_LINE.len.n, ANT_LINE.len.d))} से.मी.`),
          [bi('8 cm', '8 से.मी.'), bi('4 cm', '4 से.मी.')],
          bi('4 ants make 1 cm, so 8 ants make 2 cm.', '4 चींटियाँ = 1 से.मी., तो 8 चींटियाँ = 2 से.मी.।'),
          1,
        ),
        textQuiz(
          bi('Raman has 3 pizza slices of 1/3. He eats 2 and gives 1 away. How much did he eat?', 'रमन के पास पिज्जा के 1/3 वाले 3 भाग हैं। वह 2 खाता है और 1 दे देता है। उसने कितना खाया?'),
          F(fr(2, 3)),
          [S('1'), F(fr(1, 3))],
          bi('2 slices of 1/3 make 2/3.', '1/3 के 2 भाग मिलकर 2/3।'),
          0,
        ),
        textQuiz(
          bi(`Maa, Radhika and Dadiji ate ${HALF_DAY.join(', ')} pieces of 1/2 paratha. How many parathas in all?`, `माँ, राधिका और दादीजी ने 1/2 पराठे के ${HALF_DAY.join(', ')} टुकड़े खाए। कुल कितने पराठे?`),
          S(ms(fr(HALF_DAY.reduce((s, n) => s + n, 0), 2))),
          [S(String(HALF_DAY.reduce((s, n) => s + n, 0))), S('8')],
          bi('5 + 6 + 7 = 18 halves, and 18 halves make 9.', '5 + 6 + 7 = 18 आधे, और 18 आधे मिलकर 9।'),
          2,
        ),
      ],
    },
  ],
};
