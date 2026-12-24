/**
 * Chapter games for Class 1 Hindi, chapter 5: Sweets (मिठाई). Book: Sarangi, ahsr105.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch5-`. Test: __tests__/chapterGames/class1/hindi/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { donkey, sweetBall, sweetShop } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, firstLetter, hasLetter, hi, MATRA, nth } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { I_WORD, IDEA, II_WORD, OFFERS } from '@/lineart/lessons/class1/hindi/ch5';

/** Sort items into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');
const offer = (en: string) => nth(OFFERS.filter(o => o.en === en), 0);
/** "X offers Y" in both languages, from the story table. */
const offers = (en: string) => bi(`The ${en} offers ${offer(en).food}`, `${offer(en).by} ने ${offer(en).food} खाने को कहा`);

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 5,
  topicId: 'class1.hindi.5',
  games: [
    {
      id: 'c1-hindi-ch5-story-quiz',
      kind: 'quiz',
      title: bi('मिठाई: quiz', 'मिठाई: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does the donkey want to eat?', 'गधे का मन क्या खाने का हुआ?'),
          options: [hi('मिठाई'), hi('घास'), hi('रोटी')],
          answer: 0,
          why: bi('He wants a sweet (मिठाई).', 'उसका मन मिठाई खाने का हुआ।'),
          scene: picture(d => {
            glyph(d, donkey, { at: [110, 196], size: 34, standing: true });
            [-24, 0, 24].forEach((dx, i) => glyph(d, sweetBall, { at: [230 + dx, 90], size: 12, start: i * 0.2 }));
            ground(d);
          }),
        },
        {
          question: bi('What does the bear offer?', 'भालू ने क्या खाने को कहा?'),
          options: [hi(offer('bear').food), hi(offer('rabbit').food), hi(offer('squirrel').food)],
          answer: 0,
          why: bi(`The bear says: eat ${offer('bear').food} (honey).`, `भालू ने कहा, “${offer('bear').food} खा लो।”`),
        },
        {
          question: bi('What does the rabbit offer?', 'खरगोश ने क्या खाने को कहा?'),
          options: [hi(offer('rabbit').food), hi(offer('big ant').food), hi(offer('elephant').food)],
          answer: 0,
          why: bi(`The rabbit says: eat ${offer('rabbit').food} (carrot).`, `खरगोश ने कहा, “${offer('rabbit').food} खा लो।”`),
        },
        {
          question: bi('Who offers गुड़ (jaggery)?', 'गुड़ खाने को किसने कहा?'),
          options: [hi(offer('big ant').who), hi(offer('bear').who), hi('बिल्ली')],
          answer: 0,
          why: bi('The big ant (चींटा) offers गुड़.', 'चींटे ने गुड़ खाने को कहा।'),
        },
        {
          question: bi('Who says: go to the sweet shop?', 'हलवाई की दुकान पर चलने को किसने कहा?'),
          options: [hi(IDEA.who), hi(offer('elephant').who), hi(offer('rabbit').who)],
          answer: 0,
          why: bi('The cat has the idea.', 'बिल्ली ने यह बात कही।'),
        },
        {
          question: bi('Where do they all go?', 'सब कहाँ चल पड़े?'),
          options: [hi(IDEA.place), bi('To the river', 'नदी पर'), bi('To school', 'स्कूल')],
          answer: 0,
          why: bi('They all go to the sweet shop together.', 'सब साथ-साथ हलवाई की दुकान पर चल पड़े।'),
          scene: picture(d => {
            glyph(d, sweetShop, { at: [160, 196], size: 60, standing: true });
            ground(d);
          }),
        },
      ],
    },
    {
      id: 'c1-hindi-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      intro: bi('The first four are from the book.', 'पहले चार वाक्य किताब से हैं।'),
      rounds: [
        { statement: bi('The donkey took the cat’s idea.', 'गधे ने बिल्ली की बात मान ली।'), isTrue: true, why: bi('He liked going to the sweet shop.', 'उसे हलवाई की दुकान वाली बात पसंद आई।') },
        { statement: bi('The rabbit said: eat a mango.', 'खरगोश ने आम खाने को कहा।'), isTrue: false, why: bi(`The rabbit offered ${offer('rabbit').food}. The squirrel offered आम.`, `खरगोश ने ${offer('rabbit').food} खाने को कहा। आम गिलहरी ने कहा।`) },
        { statement: bi('The elephant said nothing.', 'हाथी ने कुछ नहीं कहा।'), isTrue: false, why: bi(`The elephant offered ${offer('elephant').food}.`, `हाथी ने ${offer('elephant').food} खाने को कहा।`) },
        { statement: bi('Everyone tried to help the donkey.', 'सभी ने गधे की सहायता करने का प्रयत्न किया।'), isTrue: true, why: bi('Each friend offered something sweet.', 'हर मित्र ने कुछ मीठा खाने को कहा।') },
        { statement: bi(`${II_WORD} starts with इ.`, `${II_WORD} इ से शुरू होता है।`), isTrue: firstLetter(II_WORD) === 'इ', why: bi(`${II_WORD} starts with ई. ${I_WORD} starts with इ.`, `${II_WORD} ई से शुरू होता है। ${I_WORD} इ से।`) },
        { statement: bi('हाथी starts with ह.', 'हाथी ह से शुरू होता है।'), isTrue: firstLetter('हाथी') === 'ह', why: bi(`हाथी = ${join('हाथी')}.`, `हाथी = ${join('हाथी')}।`) },
      ],
    },
    {
      id: 'c1-hindi-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Who offered what?', 'किसने क्या खाने को कहा?'),
          pairs: OFFERS.slice(0, 3).map(o => ({ left: hi(o.who), right: hi(o.food) })),
        },
        {
          prompt: bi('Who offered what?', 'किसने क्या खाने को कहा?'),
          pairs: [...OFFERS.slice(3).map(o => ({ left: hi(o.who), right: hi(o.food) })), { left: hi(IDEA.who), right: hi(IDEA.place) }],
        },
        {
          prompt: bi('Match the word with its first letter.', 'शब्द को उसके पहले अक्षर से मिलाओ।'),
          pairs: ['गधा', 'हाथी', I_WORD, II_WORD].map(w => ({ left: hi(w), right: hi(firstLetter(w)) })),
        },
        {
          prompt: bi('Match the part with its sign.', 'अक्षर को उसकी मात्रा से मिलाओ।'),
          pairs: [
            { left: hi('मि'), right: hi(`◌${MATRA['इ']}`) },
            { left: hi('मी'), right: hi(`◌${MATRA['ई']}`) },
            { left: hi('मा'), right: hi(`◌${MATRA['आ']}`) },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi(II_WORD), right: bi('Sugarcane', 'गन्ना') },
            { left: hi(I_WORD), right: bi('Tamarind', 'खट्टी फली') },
            { left: hi('हलवाई'), right: bi('A sweet maker', 'मिठाई बनाने वाला') },
            { left: hi('शहद'), right: bi('Honey', 'मधु') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch5-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Who offered first?', 'पहले किसने कहा?'), items: [offers('bear'), offers('rabbit'), offers('big ant')] },
        {
          prompt: bi('What happened next?', 'आगे क्या हुआ?'),
          items: [offers('elephant'), offers('squirrel'), bi('The cat has an idea', 'बिल्ली ने राह सुझाई'), bi('All go to the shop', 'सब दुकान पर चले')],
        },
        {
          prompt: bi('Put the squirrels’ story in order.', 'गिलहरी की कहानी क्रम से लगाओ।'),
          items: [bi('A crocodile is in the river', 'नदी में मगरमच्छ है'), bi('She swings a nut across', 'वह मेवा झुलाकर भेजती है'), bi('They tie a creeper bridge', 'वे बेल का पुल बाँधती हैं')],
        },
        { prompt: bi('Put the parts in order to make मिठाई.', 'मिठाई बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('मिठाई'), why: bi(`${join('मिठाई')} = मिठाई.`, `${join('मिठाई')} = मिठाई।`) },
        { prompt: bi('Put the parts in order to make गिलहरी.', 'गिलहरी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('गिलहरी'), why: bi(`${join('गिलहरी')} = गिलहरी.`, `${join('गिलहरी')} = गिलहरी।`) },
      ],
    },
    {
      id: 'c1-hindi-ch5-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi(`Sign ${MATRA['इ']} or sign ${MATRA['ई']}?`, `${MATRA['इ']} की मात्रा या ${MATRA['ई']} की?`), bins: [hi(`◌${MATRA['इ']}`), hi(`◌${MATRA['ई']}`)], items: byRule(['मि', 'गि', 'बि', 'ली', 'री', 'मी'], p => p.includes(MATRA['इ'])) },
        { prompt: bi('Starts with इ or ई?', 'इ से या ई से?'), bins: [hi('इ'), hi('ई')], items: byRule([I_WORD, 'इल्ली', II_WORD, 'ईंट'], w => firstLetter(w) === 'इ') },
        { prompt: bi('Starts with ग or ह?', 'ग से या ह से?'), bins: [hi('ग'), hi('ह')], items: byRule(['गधा', 'गाजर', 'गन्ना', 'हाथी', 'हलवाई', 'हरा'], w => firstLetter(w) === 'ग') },
        { prompt: bi('Has ठ or has ध?', 'ठ है या ध?'), bins: [hi('ठ'), hi('ध')], items: byRule(['मिठाई', 'मीठा', 'ठीक', 'गधा', 'दूध', 'धागा'], w => hasLetter(w, 'ठ')) },
        {
          prompt: bi('In the story or not?', 'कहानी में है या नहीं?'),
          bins: [bi('In the story', 'कहानी में'), bi('Not in it', 'कहानी में नहीं')],
          items: [
            { text: hi('गधा'), bin: 0 },
            { text: hi('भालू'), bin: 0 },
            { text: hi('बिल्ली'), bin: 0 },
            { text: hi('हाथी'), bin: 0 },
            { text: hi('शेर'), bin: 1 },
            { text: hi('बंदर'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The donkey wants to eat ___.', 'गधे का मन ___ खाने का हुआ।'), options: [hi('मिठाई'), hi('घास'), hi('रोटी')], answer: 0, why: bi('He wants a sweet.', 'उसका मन मिठाई खाने का हुआ।') },
        { sentence: bi('The elephant says: eat ___.', 'हाथी ने कहा, “___ खा लो।”'), options: [hi(offer('elephant').food), hi(offer('bear').food), hi(offer('rabbit').food)], answer: 0, why: bi(`The elephant offers ${offer('elephant').food}.`, `हाथी ने ${offer('elephant').food} खाने को कहा।`) },
        { sentence: bi('The squirrel says: eat ___.', 'गिलहरी ने कहा, “___ खा लो।”'), options: [hi(offer('squirrel').food), hi(offer('big ant').food)], answer: 0, why: bi(`The squirrel offers ${offer('squirrel').food} (mango).`, `गिलहरी ने ${offer('squirrel').food} खाने को कहा।`) },
        { sentence: bi('The ___ says: go to the sweet shop.', '___ बोली, “हलवाई की दुकान पर चलो।”'), options: [hi(IDEA.who), hi(offer('squirrel').who), hi(offer('bear').who)], answer: 0, why: bi('The cat has the idea.', 'बिल्ली ने यह बात कही।') },
        { sentence: bi(`${I_WORD} starts with ___.`, `${I_WORD} ___ से शुरू होता है।`), options: [hi('इ'), hi('ई')], answer: 0, why: bi(`${I_WORD} = ${join(I_WORD)}.`, `${I_WORD} = ${join(I_WORD)}।`) },
      ],
    },
  ],
};
