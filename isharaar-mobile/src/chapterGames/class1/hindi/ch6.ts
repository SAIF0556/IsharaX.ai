/**
 * Chapter games for Class 1 Hindi, chapter 6: Three Friends (तीन साथी). Book: Sarangi, ahsr106.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch6-`. Test: __tests__/chapterGames/class1/hindi/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, arc, glyph, thing } from '@/lineart/gen/figures';
import { akshars, hasLetter, hi, MATRA, matraSign, nth } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { goat } from '@/lineart/gen/science/ch2-living';
import { EVENTS, FRIENDS, HIDDEN_COUNT, I_WORDS, II_WORDS, TREE, withoutI, withoutII } from '@/lineart/lessons/class1/hindi/ch6';

const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');
const event = (i: number) => {
  const e = nth(EVENTS, i);
  return bi(e.en, e.hi);
};

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 6,
  topicId: 'class1.hindi.6',
  games: [
    {
      id: 'c1-hindi-ch6-story-quiz',
      kind: 'quiz',
      title: bi('तीन साथी: quiz', 'तीन साथी: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which tree was by the pond?', 'तालाब के पास किसका पेड़ था?'),
          options: [hi(TREE), hi('आम'), hi('नीम')],
          answer: 0,
          why: bi(`A ${TREE} tree stood by the pond.`, `तालाब के पास ${TREE} का पेड़ था।`),
        },
        {
          question: bi('Why did the elephant shake the tree?', 'हाथी ने पेड़ क्यों हिलाया?'),
          options: [bi(`So the goat could eat ${TREE}`, `ताकि बकरी ${TREE} खा सके`), bi('To wake the bird', 'चिड़िया को जगाने')],
          answer: 0,
          why: bi(`The ${TREE} fell down and the goat ate them.`, `${TREE} नीचे गिरे और बकरी खाने लगी।`),
        },
        {
          question: bi('Who fell into the water?', 'पानी में कौन गिरा?'),
          options: [bi('A baby bird', 'चिड़िया का बच्चा'), hi('हाथी'), hi('बकरी')],
          answer: 0,
          why: bi('The baby bird fell from the tree.', 'नन्ही चिड़िया डाल से फिसलकर तालाब में जा गिरी।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [220, 196], size: 44 });
            d.path(arc([96, 204], 66, 0, 360, 24, 14), { role: 'primary', stroke: 2.5 });
            d.line([162, 196], [304, 196], { role: 'grid', stroke: 2 });
            animal(d, 'bird', { at: [196, 120], scale: 0.6, move: { at: d.t + 0.4, dur: 1.2, translate: [-96, 82] } });
          }),
        },
        {
          question: bi('Who went in to save it?', 'उसे बचाने कौन गया?'),
          options: [hi('बकरी'), hi('हाथी'), hi('मछली')],
          answer: 0,
          why: bi('The goat went in, and she began to sink.', 'बकरी बचाने गई तो वह भी डूबने लगी।'),
        },
        {
          question: bi('Who pulled both of them out?', 'दोनों को बाहर किसने निकाला?'),
          options: [hi('हाथी'), hi('चिड़िया'), hi('बकरी')],
          answer: 0,
          why: bi('The elephant pulled them out.', 'हाथी ने दोनों को बाहर निकाला।'),
          scene: picture(d => {
            animal(d, 'elephant', { at: [130, 196], scale: 1.4 });
            glyph(d, goat, { at: [236, 196], size: 16, standing: true, facing: 'left' });
            d.line([16, 196], [304, 196], { role: 'grid', stroke: 2 });
          }),
        },
        {
          question: bi('How many elephants were hidden in our room?', 'हमारे कमरे में कितने हाथी छुपे थे?'),
          options: [hi(String(HIDDEN_COUNT)), hi(String(HIDDEN_COUNT - 2)), hi(String(HIDDEN_COUNT + 2))],
          answer: 0,
          why: bi(`We counted ${HIDDEN_COUNT} elephants.`, `हमने ${HIDDEN_COUNT} हाथी गिने।`),
        },
      ],
    },
    {
      id: 'c1-hindi-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The elephant and the goat went to the forest together.', 'हाथी और बकरी साथ-साथ जंगल जाते थे।'), isTrue: true, why: bi('They went together every day.', 'दोनों साथ-साथ जंगल में जाते।') },
        { statement: bi('A mango tree stood by the pond.', 'तालाब के पास आम का पेड़ था।'), isTrue: false, why: bi(`It was a ${TREE} tree.`, `वह ${TREE} का पेड़ था।`) },
        { statement: bi('The goat went to save the baby bird.', 'बकरी चिड़िया के बच्चे को बचाने गई।'), isTrue: true, why: bi('She went in, but began to sink.', 'वह गई, पर डूबने लगी।') },
        { statement: bi('The bird pulled the goat out.', 'चिड़िया ने बकरी को बाहर निकाला।'), isTrue: false, why: bi('The elephant pulled them both out.', 'हाथी ने दोनों को निकाला।') },
        { statement: bi('हाथी has the letter थ.', 'हाथी में थ है।'), isTrue: hasLetter('हाथी', 'थ'), why: bi(`हाथी = ${join('हाथी')}.`, `हाथी = ${join('हाथी')}।`) },
        { statement: bi(`The sign ${MATRA['इ']} is written after its letter.`, `${MATRA['इ']} की मात्रा अक्षर के बाद लिखी जाती है।`), isTrue: false, why: bi(`It is written before: ति, गि, मि.`, `वह पहले लिखी जाती है: ति, गि, मि।`) },
      ],
    },
    {
      id: 'c1-hindi-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Who did what?', 'किसने क्या किया?'),
          pairs: [
            { left: hi('हाथी'), right: bi('Shook the tree', 'पेड़ हिलाया') },
            { left: hi('बकरी'), right: bi('Ate the ber', 'बेर खाए') },
            { left: hi('चिड़िया'), right: bi('Found the fruit', 'फल ढूँढे') },
          ],
        },
        {
          prompt: bi(`Add ${MATRA['ई']}: match the two.`, `${MATRA['ई']} लगाओ: जोड़ी मिलाओ।`),
          pairs: II_WORDS.map(w => ({ left: hi(`${withoutII(w)} + ${matraSign('ई')}`), right: hi(w) })),
        },
        {
          prompt: bi(`Add ${MATRA['इ']}: match the two.`, `${MATRA['इ']} लगाओ: जोड़ी मिलाओ।`),
          pairs: I_WORDS.map(w => ({ left: hi(withoutI(w)), right: hi(w) })),
        },
        {
          prompt: bi('Match the letter with a word that has it.', 'अक्षर को उस शब्द से मिलाओ जिसमें वह है।'),
          pairs: [
            { left: hi('ब'), right: hi('बेर') },
            { left: hi('च'), right: hi('चिड़िया') },
            { left: hi('थ'), right: hi('हाथी') },
          ],
        },
        {
          prompt: bi('Match the opposites.', 'उल्टे शब्द मिलाओ।'),
          pairs: [
            { left: hi('बाहर'), right: hi('अंदर') },
            { left: hi('बड़ा'), right: hi('छोटा') },
            { left: hi('ऊपर'), right: hi('नीचे') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch6-order',
      kind: 'order',
      title: bi('What happened first?', 'पहले क्या हुआ?'),
      rounds: [
        { prompt: bi('Put the start of the story in order.', 'कहानी की शुरुआत क्रम से लगाओ।'), items: [event(0), event(1), event(2)] },
        { prompt: bi('What happened next?', 'आगे क्या हुआ?'), items: [event(2), event(3), event(4)] },
        { prompt: bi('Put the end of the story in order.', 'कहानी का अंत क्रम से लगाओ।'), items: [event(3), event(4), event(5)] },
        { prompt: bi('Put the parts in order to make बकरी.', 'बकरी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('बकरी'), why: bi(`${join('बकरी')} = बकरी.`, `${join('बकरी')} = बकरी।`) },
        { prompt: bi('Put the parts in order to make चिड़िया.', 'चिड़िया बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('चिड़िया'), why: bi(`${join('चिड़िया')} = चिड़िया.`, `${join('चिड़िया')} = चिड़िया।`) },
      ],
    },
    {
      id: 'c1-hindi-ch6-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi(`Sign ${MATRA['इ']} or sign ${MATRA['ई']}?`, `${MATRA['इ']} की मात्रा या ${MATRA['ई']} की?`), bins: [hi(matraSign('इ')), hi(matraSign('ई'))], items: byRule(['ति', 'गि', 'मि', 'री', 'थी', 'टी'], p => p.includes(MATRA['इ'])) },
        { prompt: bi('Has ब or has थ?', 'ब है या थ?'), bins: [hi('ब'), hi('थ')], items: byRule(['बकरी', 'बेर', 'बतख', 'हाथी', 'साथी', 'थाली'], w => hasLetter(w, 'ब')) },
        {
          prompt: bi('Big or small?', 'बड़ा या छोटा?'),
          bins: [hi('बड़ा'), hi('छोटा')],
          items: [
            { text: hi('हाथी'), bin: 0 },
            { text: hi('पेड़'), bin: 0 },
            { text: hi('तालाब'), bin: 0 },
            { text: hi('बेर'), bin: 1 },
            { text: hi('चींटी'), bin: 1 },
            { text: bi('Baby bird', 'चिड़िया का बच्चा'), bin: 1 },
          ],
        },
        {
          prompt: bi('In the story or not?', 'कहानी में है या नहीं?'),
          bins: [bi('In the story', 'कहानी में'), bi('Not in it', 'कहानी में नहीं')],
          items: [...FRIENDS.map(f => ({ text: hi(f.name), bin: 0 })), { text: hi(TREE), bin: 0 }, { text: hi('शेर'), bin: 1 }, { text: hi('गधा'), bin: 1 }],
        },
        { prompt: bi(`Ends with ${MATRA['ई']} or not?`, `अंत में ${MATRA['ई']} है या नहीं?`), bins: [bi(`Ends in ${MATRA['ई']}`, `अंत में ${MATRA['ई']}`), bi(`No ${MATRA['ई']} at the end`, `अंत में ${MATRA['ई']} नहीं`)], items: byRule(['बकरी', 'हाथी', 'साथी', 'बेर', 'तालाब', 'पेड़'], w => w.endsWith(MATRA['ई'])) },
      ],
    },
    {
      id: 'c1-hindi-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('By the pond was a ___ tree.', 'तालाब के पास ___ का पेड़ था।'), options: [hi(TREE), hi('आम'), hi('केला')], answer: 0, why: bi(`A ${TREE} tree.`, `${TREE} का पेड़।`) },
        { sentence: bi(`हाथ + ${MATRA['ई']} = ___`, `हाथ + ${MATRA['ई']} = ___`), options: [hi('हाथी'), hi('हाथ'), hi('साथी')], answer: 0, why: bi(`हाथ + ${MATRA['ई']} = हाथी. A sign makes a new word!`, `हाथ + ${MATRA['ई']} = हाथी। मात्रा से नया शब्द बना!`) },
        { sentence: bi(`त + ${MATRA['इ']} = ___`, `त + ${MATRA['इ']} = ___`), options: [hi('ति'), hi('ती')], answer: 0, why: bi(`${MATRA['इ']} makes ति; ${MATRA['ई']} makes ती.`, `${MATRA['इ']} से ति, ${MATRA['ई']} से ती।`) },
        { sentence: bi('The ___ pulled both out of the water.', '___ ने दोनों को पानी से निकाला।'), options: [hi('हाथी'), hi('बकरी'), hi('चिड़िया')], answer: 0, why: bi('The elephant saved them.', 'हाथी ने दोनों को बचाया।') },
        { sentence: bi('A fish jumps ___ the water.', 'मछली पानी से ___ कूदती है।'), options: [hi('बाहर'), hi('अंदर')], answer: 0, why: bi('Jumping up, it is outside the water: बाहर.', 'कूदकर वह पानी से बाहर आती है।') },
      ],
    },
  ],
};
