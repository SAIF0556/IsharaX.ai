/**
 * Chapter games for Class 1 Hindi, chapter 10: Swinging (झूलम-झूली). Book: Sarangi, ahsr110.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch10-`. Test: __tests__/chapterGames/class1/hindi/ch10.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person } from '@/lineart/gen/figures';
import { machan, peaPod, swing } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, firstLetter, hi, MATRA, nth } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { addSign, LETTER_WORDS, NEW_WORDS, PAIR_FIRSTS, partnerOf, ROTI_STEPS } from '@/lineart/lessons/class1/hindi/ch10';

const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');
const rotiStep = (i: number) => bi(nth(ROTI_STEPS, i).en, nth(ROTI_STEPS, i).hi);
const made = NEW_WORDS.map(n => addSign(n.from, n.vowel));

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 10,
  topicId: 'class1.hindi.10',
  games: [
    {
      id: 'c1-hindi-ch10-quiz',
      kind: 'quiz',
      title: bi('झूलम-झूली: quiz', 'झूलम-झूली: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which game is this?', 'यह कौन-सा खेल है?'),
          options: [hi('झूलम-झूली'), hi('कूदम-कूदी'), hi('माटी-माटी')],
          answer: 0,
          why: bi('A child on a swing: झूलम-झूली.', 'झूले पर बच्ची: झूलम-झूली।'),
          scene: picture(d => {
            glyph(d, swing, { at: [160, 110], size: 70 });
            person(d, { at: [160, 186], pose: 'sit', look: 'girl', height: 84 });
          }),
        },
        {
          question: bi('Where do the children sow seeds?', 'बच्चे बीज कहाँ बोते हैं?'),
          options: [bi('In the earth', 'धरती में'), bi('In the water', 'पानी में')],
          answer: 0,
          why: bi('They play farmers and sow seeds in the earth.', 'किसान बनकर धरती में बीज बोते हैं।'),
        },
        {
          question: bi('Where do they play catch?', 'पकड़म-पकड़ी कहाँ खेलते हैं?'),
          options: [bi('Up a tree', 'पेड़ पर'), bi('In a pond', 'तालाब में')],
          answer: 0,
          why: bi('They climb a tree to play catch.', 'पेड़ पर चढ़कर पकड़म-पकड़ी।'),
        },
        {
          question: bi('What did खट and पट find?', 'खट और पट को क्या मिला?'),
          options: [hi('मटर'), hi('आम'), hi('आलू')],
          answer: 0,
          why: bi('One pea pod (मटर).', 'एक मटर।'),
          scene: picture(d => glyph(d, peaPod, { at: [160, 120], size: 60 })),
        },
        {
          question: bi('What is this, standing in the field?', 'खेत में यह क्या है?'),
          options: [hi('मचान'), hi('झूला')],
          answer: 0,
          why: bi('A machan: the farmer sits up high and guards the crop.', 'मचान: ऊपर बैठकर किसान फसल की रखवाली करता है।'),
          scene: picture(d => {
            glyph(d, machan, { at: [150, 196], size: 70, standing: true });
            ground(d);
          }),
        },
        {
          question: bi('Which word starts with झ?', 'कौन-सा शब्द झ से शुरू होता है?'),
          options: [hi('झंडा'), hi('छतरी'), hi('खेत')],
          answer: 0,
          why: bi('झंडा = झं + डा.', 'झंडा = झं + डा।'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('In the poem, the children play with clay.', 'कविता में बच्चे माटी से खेलते हैं।'), isTrue: true, why: bi('माटी-माटी is the first game.', 'माटी-माटी पहला खेल है।') },
        { statement: bi('खट ate the whole pea.', 'खट ने पूरी मटर खाई।'), isTrue: false, why: bi('Half each: they shared it.', 'आधी-आधी बाँटकर खाई।') },
        { statement: bi('छतरी starts with छ.', 'छतरी छ से शुरू होता है।'), isTrue: firstLetter('छतरी') === 'छ', why: bi('छतरी = छ + त + री.', 'छतरी = छ + त + री।') },
        { statement: bi('खेत starts with झ.', 'खेत झ से शुरू होता है।'), isTrue: firstLetter('खेत') === 'झ', why: bi('खेत starts with ख.', 'खेत ख से शुरू होता है।') },
        { statement: bi(`पल with ${MATRA['उ']} becomes पुल.`, `पल में ${MATRA['उ']} लगाओ तो पुल बनता है।`), isTrue: addSign('पल', 'उ') === 'पुल', why: bi(`प + ${MATRA['उ']} = पु: पुल (bridge).`, `प + ${MATRA['उ']} = पु: पुल।`) },
        { statement: bi('Roti is made from wheat flour.', 'रोटी गेहूँ के आटे से बनती है।'), isTrue: true, why: bi('Wheat is ground into flour.', 'गेहूँ से आटा, आटे से रोटी।') },
      ],
    },
    {
      id: 'c1-hindi-ch10-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each play word with its partner.', 'हर खेल-शब्द को उसके साथी से मिलाओ।'),
          pairs: PAIR_FIRSTS.map(w => ({ left: hi(w), right: hi(partnerOf(w)) })),
        },
        {
          prompt: bi('Match the word with its first letter.', 'शब्द को उसके पहले अक्षर से मिलाओ।'),
          pairs: (Object.keys(LETTER_WORDS) as (keyof typeof LETTER_WORDS)[]).map(l => ({ left: hi(nth(LETTER_WORDS[l], 0)), right: hi(l) })),
        },
        {
          prompt: bi('Add the sign: match old and new word.', 'मात्रा लगाओ: पुराना और नया शब्द मिलाओ।'),
          pairs: NEW_WORDS.map((n, i) => ({ left: hi(n.from), right: hi(nth(made, i)) })),
        },
        {
          prompt: bi('Match the word with what it is.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('पुल'), right: bi('A bridge', 'नदी पार करने का रास्ता') },
            { left: hi('मचान'), right: bi('A high platform in a field', 'खेत में ऊँचा चबूतरा') },
            { left: hi('छतरी'), right: bi('An umbrella', 'बारिश से बचाने वाली') },
            { left: hi('मटर'), right: bi('Green peas in a pod', 'फली में हरे दाने') },
          ],
        },
        {
          prompt: bi('Match the game with what you do.', 'खेल को उसके काम से मिलाओ।'),
          pairs: [
            { left: hi('छुप्पम-छुप्पी'), right: bi('Hide', 'छुपना') },
            { left: hi('झूलम-झूली'), right: bi('Swing', 'झूलना') },
            { left: hi('कूदम-कूदी'), right: bi('Jump', 'कूदना') },
            { left: hi('पकड़म-पकड़ी'), right: bi('Catch', 'पकड़ना') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch10-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('From field to plate: put in order.', 'खेत से थाली तक: क्रम से लगाओ।'), items: [rotiStep(0), rotiStep(2), rotiStep(4), rotiStep(5)] },
        { prompt: bi('Making roti: put in order.', 'रोटी बनाना: क्रम से लगाओ।'), items: [rotiStep(1), rotiStep(2), rotiStep(3), rotiStep(4)] },
        {
          prompt: bi('खट and पट: what happened first?', 'खट और पट: पहले क्या हुआ?'),
          items: [bi('They find a pea', 'मटर मिली'), bi('Both run to it', 'दोनों दौड़े'), bi('Half each to eat', 'आधी-आधी खाई'), bi('They fall asleep', 'दोनों सो गए')],
        },
        { prompt: bi('Put the parts in order to make छतरी.', 'छतरी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('छतरी'), why: bi(`${join('छतरी')} = छतरी.`, `${join('छतरी')} = छतरी।`) },
        { prompt: bi('Put the parts in order to make सुराही.', 'सुराही बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('सुराही'), why: bi(`${join('सुराही')} = सुराही.`, `${join('सुराही')} = सुराही।`) },
      ],
    },
    {
      id: 'c1-hindi-ch10-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Starts with झ or छ?', 'झ से या छ से?'), bins: [hi('झ'), hi('छ')], items: byRule(['झूला', 'झंडा', 'झरना', 'छतरी', 'छुप्पम', 'छत'], w => firstLetter(w) === 'झ') },
        { prompt: bi('Starts with ख or something else?', 'ख से शुरू या कुछ और?'), bins: [bi('Starts with ख', 'ख से शुरू'), bi('Something else', 'कुछ और')], items: byRule(['खेत', 'खेल', 'खट', 'पट', 'मटर', 'झूला'], w => firstLetter(w) === 'ख') },
        { prompt: bi(`Sign ${MATRA['उ']} or sign ${MATRA['ऊ']}?`, `${MATRA['उ']} की मात्रा या ${MATRA['ऊ']} की?`), bins: [hi(`◌${MATRA['उ']}`), hi(`◌${MATRA['ऊ']}`)], items: byRule(made, w => w.includes(MATRA['उ'])) },
        { prompt: bi('A play word or not?', 'खेल-शब्द है या नहीं?'), bins: [bi('Play word', 'खेल-शब्द'), bi('Something else', 'कुछ और')], items: byRule([...PAIR_FIRSTS, 'मटर', 'रोटी'], w => (PAIR_FIRSTS as readonly string[]).includes(w)) },
        {
          prompt: bi('In the field or in the kitchen?', 'खेत में या रसोई में?'),
          bins: [bi('In the field', 'खेत में'), bi('In the kitchen', 'रसोई में')],
          items: [
            { text: hi('गेहूँ'), bin: 0 },
            { text: hi('मचान'), bin: 0 },
            { text: hi('किसान'), bin: 0 },
            { text: hi('तवा'), bin: 1 },
            { text: hi('आटा'), bin: 1 },
            { text: hi('रोटी'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('छुप्पम-___', 'छुप्पम-___'), options: [hi('छुप्पी'), hi('झूली')], answer: 0, why: bi('छुप्पम-छुप्पी.', 'छुप्पम-छुप्पी।') },
        { sentence: bi('पकड़म-___', 'पकड़म-___'), options: [hi('पकड़ी'), hi('कूदी'), hi('पकड़ा')], answer: 0, why: bi('पकड़म-पकड़ी.', 'पकड़म-पकड़ी।') },
        { sentence: bi(`फल + ${MATRA['ऊ']} = ___`, `फल + ${MATRA['ऊ']} = ___`), options: [hi('फूल'), hi('फुल')], answer: 0, why: bi(`फ + ${MATRA['ऊ']} = फू: फूल (flower).`, `फ + ${MATRA['ऊ']} = फू: फूल।`) },
        { sentence: bi(`परी + ${MATRA['ऊ']} = ___`, `परी + ${MATRA['ऊ']} = ___`), options: [hi('पूरी'), hi('पुरी'), hi('परा')], answer: 0, why: bi(`प + ${MATRA['ऊ']} = पू: पूरी.`, `प + ${MATRA['ऊ']} = पू: पूरी।`) },
        { sentence: bi('खट and पट ate ___ each.', 'खट और पट ने ___ मटर खाई।'), options: [bi('half', 'आधी-आधी'), bi('none', 'कोई नहीं')], answer: 0, why: bi('They shared: half each.', 'उन्होंने आधी-आधी बाँटी।') },
      ],
    },
  ],
};
