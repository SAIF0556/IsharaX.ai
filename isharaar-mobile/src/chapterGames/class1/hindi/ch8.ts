/**
 * Chapter games for Class 1 Hindi, chapter 8: Snakes in Danger (खतरे में साँप). Book: Sarangi, ahsr108.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch8-`. Test: __tests__/chapterGames/class1/hindi/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { rabbit, snake } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, firstLetter, hasLetter, hi } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { ADVISER, GOATS, IDIOM, MADE, PETS, WILD } from '@/lineart/lessons/class1/hindi/ch8';

const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 8,
  topicId: 'class1.hindi.8',
  games: [
    {
      id: 'c1-hindi-ch8-story-quiz',
      kind: 'quiz',
      title: bi('खतरे में साँप: quiz', 'खतरे में साँप: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What did the animals talk about?', 'जानवर किस बारे में बात कर रहे थे?'),
          options: [bi('How to stay safe in danger', 'खतरे में जान कैसे बचाएँ'), bi('What to eat', 'क्या खाएँ')],
          answer: 0,
          why: bi('They talked about danger for a long time.', 'देर तक खतरे की बात चली।'),
        },
        {
          question: bi('Whose advice did everyone like?', 'सबको किसकी सलाह ठीक लगी?'),
          options: [hi(ADVISER), hi('साँप'), hi('हाथी')],
          answer: 0,
          why: bi('The monkey gave the advice.', 'बंदर की सलाह सबको ठीक लगी।'),
        },
        {
          question: bi('Who stayed behind after the meeting?', 'सभा के बाद कौन वहीं रह गया?'),
          options: [hi('साँप'), hi('बंदर'), hi('खरगोश')],
          answer: 0,
          why: bi('Only the snakes sat there.', 'सिर्फ़ साँप वहीं बैठे रहे।'),
        },
        {
          question: bi('Why could the snakes not run?', 'साँप क्यों नहीं भाग सकते थे?'),
          options: [bi('They have no feet', 'उनके पैर नहीं होते'), bi('They were tired', 'वे थके थे'), bi('They were asleep', 'वे सो रहे थे')],
          answer: 0,
          why: bi('A snake has no feet.', 'साँप के पैर नहीं होते।'),
          scene: picture(d => {
            glyph(d, rabbit, { at: [90, 196], size: 22, standing: true });
            glyph(d, snake, { at: [220, 196], size: 34, standing: true });
            d.line([16, 196], [304, 196], { role: 'grid', stroke: 2 });
          }),
        },
        {
          question: bi(`“${IDIOM}” means:`, `“${IDIOM}” का अर्थ:`),
          options: [bi('Run very fast', 'बहुत तेज़ भागना'), bi('Stand on your head', 'सिर के बल खड़े होना')],
          answer: 0,
          why: bi('It is a saying about running away fast.', 'यह तेज़ भागने का मुहावरा है।'),
        },
        {
          question: bi('Which goat went ahead?', 'कौन-सी बकरी आगे निकली?'),
          options: [hi(GOATS.ahead), hi(GOATS.behind)],
          answer: 0,
          why: bi(`${GOATS.ahead} went ahead; ${GOATS.behind} stayed behind.`, `${GOATS.ahead} आगे, ${GOATS.behind} पीछे।`),
        },
      ],
    },
    {
      id: 'c1-hindi-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('All the animals met to talk.', 'सारे जानवर बात करने इकट्ठे हुए।'), isTrue: true, why: bi('They talked about danger.', 'खतरे की बात चल रही थी।') },
        { statement: bi('The elephant gave the advice.', 'हाथी ने सलाह दी।'), isTrue: false, why: bi('The monkey gave it.', 'बंदर ने सलाह दी।') },
        { statement: bi('Snakes have no feet.', 'साँप के पैर नहीं होते।'), isTrue: true, why: bi('That is why they could not run.', 'इसीलिए वे भाग नहीं सके।') },
        { statement: bi('A lion is a pet animal.', 'शेर पालतू जानवर है।'), isTrue: false, why: bi('A lion is wild. It lives in the jungle.', 'शेर जंगली है, जंगल में रहता है।') },
        { statement: bi(`${GOATS.behind} stayed behind.`, `${GOATS.behind} पीछे रह गई।`), isTrue: true, why: bi(`${GOATS.ahead} went ahead.`, `${GOATS.ahead} आगे निकल गई।`) },
        { statement: bi('रोटी starts with र.', 'रोटी र से शुरू होता है।'), isTrue: firstLetter('रोटी') === 'र', why: bi(`रोटी = ${join('रोटी')}.`, `रोटी = ${join('रोटी')}।`) },
      ],
    },
    {
      id: 'c1-hindi-ch8-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Join the cards to make the word.', 'कार्ड जोड़कर शब्द बनाओ।'),
          pairs: MADE.slice(0, 3).map(w => ({ left: hi(join(w)), right: hi(w) })),
        },
        {
          prompt: bi('Join the cards to make the word.', 'कार्ड जोड़कर शब्द बनाओ।'),
          pairs: ['गाड़ी', 'ताला', 'दीदी'].map(w => ({ left: hi(join(w)), right: hi(w) })),
        },
        {
          prompt: bi('Match the opposites.', 'उल्टे शब्द मिलाओ।'),
          pairs: [
            { left: hi('आगे'), right: hi('पीछे') },
            { left: hi('पालतू'), right: hi('जंगली') },
            { left: hi('बड़ा'), right: hi('छोटा') },
          ],
        },
        {
          prompt: bi('Match each one with how it looks.', 'हर एक को उसके रूप से मिलाओ।'),
          pairs: [
            { left: hi(GOATS.ahead), right: bi('Has spots', 'धब्बों वाली') },
            { left: hi(GOATS.behind), right: bi('Long shaggy hair', 'लंबे बालों वाली') },
            { left: hi('साँप'), right: bi('Has no feet', 'पैर नहीं होते') },
          ],
        },
        {
          prompt: bi('Match the animal with where it lives.', 'जानवर को उसके रहने की जगह से मिलाओ।'),
          pairs: [
            { left: hi('शेर'), right: bi('Jungle', 'जंगल') },
            { left: hi('गाय'), right: bi('Cow shed', 'गोशाला') },
            { left: hi('बंदर'), right: bi('Tree', 'पेड़') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch8-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the story in order.', 'कहानी क्रम से लगाओ।'),
          items: [bi('The animals meet', 'जानवर इकट्ठे हुए'), bi('The monkey gives advice', 'बंदर ने सलाह दी'), bi('Everyone goes home', 'सब अपने ठिकाने गए'), bi('Only the snakes stay', 'सिर्फ़ साँप रह गए')],
        },
        {
          prompt: bi('Fold the paper dog in order.', 'कागज़ का कुत्ता क्रम से बनाओ।'),
          items: [bi('Fold the square in half', 'चौकोर कागज़ आधा मोड़ो'), bi('Fold down two ears', 'दो कान नीचे मोड़ो'), bi('Fold up the tip', 'नीचे का कोना मोड़ो'), bi('Draw eyes and nose', 'आँखें और नाक बनाओ')],
        },
        { prompt: bi('Put the parts in order to make रसगुल्ला.', 'रसगुल्ला बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('रसगुल्ला'), why: bi(`${join('रसगुल्ला')} = रसगुल्ला.`, `${join('रसगुल्ला')} = रसगुल्ला।`) },
        { prompt: bi('Put the parts in order to make खरगोश.', 'खरगोश बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('खरगोश'), why: bi(`${join('खरगोश')} = खरगोश.`, `${join('खरगोश')} = खरगोश।`) },
        { prompt: bi('Put the parts in order to make मिठाई.', 'मिठाई बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('मिठाई'), why: bi(`${join('मिठाई')} = मिठाई.`, `${join('मिठाई')} = मिठाई।`) },
      ],
    },
    {
      id: 'c1-hindi-ch8-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Pet or wild?', 'पालतू या जंगली?'),
          bins: [bi('Pet', 'पालतू'), bi('Wild', 'जंगली')],
          items: [...PETS.map(a => ({ text: hi(a), bin: 0 })), ...WILD.map(a => ({ text: hi(a), bin: 1 }))],
        },
        {
          prompt: bi('Has feet or no feet?', 'पैर हैं या नहीं?'),
          bins: [bi('Has feet', 'पैर हैं'), bi('No feet', 'पैर नहीं')],
          items: [
            { text: hi('खरगोश'), bin: 0 },
            { text: hi('बंदर'), bin: 0 },
            { text: hi('हिरन'), bin: 0 },
            { text: hi('साँप'), bin: 1 },
            { text: hi('मछली'), bin: 1 },
          ],
        },
        { prompt: bi('Starts with र or not?', 'र से शुरू होता है या नहीं?'), bins: [bi('Starts with र', 'र से शुरू'), bi('Something else', 'कुछ और')], items: byRule(['रोटी', 'रेल', 'रस्सी', 'बकरी', 'गिलहरी', 'खरगोश'], w => firstLetter(w) === 'र') },
        { prompt: bi('Has र or not?', 'र है या नहीं?'), bins: [bi('Has र', 'र है'), bi('No र', 'र नहीं')], items: byRule(['बकरी', 'गिरगिट', 'रिमझिम', 'बंदर', 'हाथी', 'साँप'], w => hasLetter(w, 'र')) },
        {
          prompt: bi('In the story or in the poem?', 'कहानी में या कविता में?'),
          bins: [bi('Story', 'कहानी'), bi('Poem', 'कविता')],
          items: [
            { text: hi('साँप'), bin: 0 },
            { text: hi('बंदर'), bin: 0 },
            { text: bi('Advice', 'सलाह'), bin: 0 },
            { text: hi(GOATS.ahead), bin: 1 },
            { text: hi(GOATS.behind), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Everyone liked the ___’s advice.', 'सबको ___ की सलाह ठीक लगी।'), options: [hi(ADVISER), hi('साँप'), hi('हाथी')], answer: 0, why: bi('The monkey’s advice.', 'बंदर की सलाह।') },
        { sentence: bi('Only the ___ stayed behind.', 'सिर्फ़ ___ वहीं बैठे रहे।'), options: [hi('साँप'), hi('बंदर')], answer: 0, why: bi('The snakes have no feet.', 'साँप के पैर नहीं होते।') },
        { sentence: bi(`${GOATS.ahead} went ___.`, `${GOATS.ahead} ___ निकल गई।`), options: [hi('आगे'), hi('पीछे')], answer: 0, why: bi(`${GOATS.ahead} went ahead.`, `${GOATS.ahead} आगे निकली।`) },
        { sentence: bi('घ + ड़ा = ___', 'घ + ड़ा = ___'), options: [hi('घड़ा'), hi('घर'), hi('गाड़ी')], answer: 0, why: bi('घ + ड़ा = घड़ा (a pot).', 'घ + ड़ा = घड़ा।') },
        { sentence: bi('A dog is a ___ animal.', 'कुत्ता ___ जानवर है।'), options: [hi('पालतू'), hi('जंगली')], answer: 0, why: bi('A dog lives with people.', 'कुत्ता लोगों के साथ रहता है।') },
      ],
    },
  ],
};
