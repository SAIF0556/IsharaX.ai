/**
 * Chapter games for Class 2 Hindi, chapter 7: Tillu ji (टिल्लू जी). Book: Sarangi, bhsr107.pdf.
 * The song’s story, होता / होती, the अं words, and (lightly) the kulfi clock from the read-together story नटखट दिवाकर.
 * Nothing is sung or heard. Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c2-hindi-ch7-`. Test: __tests__/chapterGames/class2/hindi/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { fig, gate } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, hi, nth } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { AM, AM_MEANING, AM_PARTS, AM_WORDS, ASKED_AT, happyLine, KULFI_DAY, KULFI_READY, SONG } from '@/lineart/lessons/class2/hindi/ch7';

const join = (w: string) => akshars(w).join(' + ');
const am = (i: number) => nth(AM_WORDS, i);
const girlSays = (s: string) => (/ती हूँ/.test(s) ? 1 : 0);

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 7,
  topicId: 'class2.hindi.7',
  games: [
    {
      id: 'c2-hindi-ch7-song-quiz',
      kind: 'quiz',
      title: bi('टिल्लू जी: quiz', 'टिल्लू जी: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What did Tillu ji leave at home?', 'टिल्लू जी घर पर क्या भूल गए?'),
          options: [hi('टिफ़िन'), hi(SONG.forgot), hi('जूते')],
          answer: 1,
          why: bi('His school bag (बस्ता).', 'अपना बस्ता।'),
          scene: picture(d => {
            thing(d, 'bag', { at: [160, 120], size: 50 });
          }),
        },
        {
          question: bi('How did he feel on the way?', 'रास्ते भर वे कैसे थे?'),
          options: [bi('Scared', 'डरे-डरे'), bi('Sleepy', 'सोए-सोए')],
          answer: 0,
          why: bi('He was scared: he had no bag!', 'बस्ता नहीं था, इसलिए डरे हुए थे।'),
        },
        {
          question: bi('What was stuck on the school gate?', 'स्कूल के गेट पर क्या चिपका था?'),
          options: [bi('A picture', 'एक चित्र'), bi('A kite', 'एक पतंग'), bi('A holiday notice', 'छुट्टी का नोटिस')],
          answer: 2,
          why: bi('A notice: today is a holiday.', 'छुट्टी का नोटिस।'),
          scene: picture(d => {
            glyph(d, gate, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('What did he do back home?', 'घर आकर उन्होंने क्या किया?'),
          options: [bi('Hugged Maa', 'माँ के गले लगे'), bi('Went to sleep', 'सो गए'), bi('Cried', 'रोने लगे')],
          answer: 0,
          why: bi('Both arms round her neck, and he swung!', 'दोनों बाँहें माँ के गले में डालकर झूल गए।'),
        },
        {
          question: bi(`${AM} + ${AM_PARTS[1]} = ?`, `${AM} + ${AM_PARTS[1]} = ?`),
          options: [hi(am(0)), hi(am(1)), hi(am(4))],
          answer: 1,
          why: bi(`${am(1)} (fig).`, `${AM} + ${AM_PARTS[1]} = ${am(1)}।`),
          scene: picture(d => {
            glyph(d, fig, { at: [160, 110], size: 70 });
          }),
        },
      ],
    },
    {
      id: 'c2-hindi-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Tillu ji forgot his bag at home.', 'टिल्लू जी बस्ता घर पर भूल गए।'), isTrue: true, why: bi('Yes, the bag stayed at home.', 'हाँ, बस्ता घर पर रह गया।') },
        { statement: bi('The school was open that day.', 'उस दिन स्कूल खुला था।'), isTrue: false, why: bi('There was a holiday notice.', 'छुट्टी का नोटिस लगा था।') },
        { statement: bi('He was scared all the way.', 'वे रास्ते भर डरे हुए थे।'), isTrue: true, why: bi('He had no bag.', 'उनके पास बस्ता नहीं था।') },
        { statement: bi('“खुशी से फूल गए” means he picked flowers.', '“खुशी से फूल गए” का अर्थ है फूल तोड़े।'), isTrue: false, why: bi('It means he was very happy.', 'इसका अर्थ है बहुत खुश हुए।') },
        { statement: bi(`${AM} + ${AM_PARTS[4]} = ${am(4)}`, `${AM} + ${AM_PARTS[4]} = ${am(4)}`), isTrue: AM + nth(AM_PARTS, 4) === am(4), why: bi(`${am(4)} means the sky.`, `${am(4)} यानी आसमान।`) },
        { statement: bi(`A girl writes: ${happyLine('माँ', false)}`, `लड़की लिखेगी: ${happyLine('माँ', false)}`), isTrue: false, why: bi('A girl writes होती.', 'लड़की होती लिखेगी।') },
      ],
    },
    {
      id: 'c2-hindi-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Add अं to make a word.', 'अं जोड़कर शब्द बनाओ।'), pairs: [0, 1, 2, 3].map(i => ({ left: hi(`${AM} + ${nth(AM_PARTS, i)}`), right: hi(am(i)) })) },
        { prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'), pairs: [0, 2, 3, 4].map(i => ({ left: hi(am(i)), right: bi(nth(AM_MEANING, i), `${nth(AM_MEANING, i)} (${am(i)})`) })) },
        {
          prompt: bi('What does it mean?', 'इसका अर्थ क्या है?'),
          pairs: [
            { left: hi('खुशी से फूल गए'), right: bi('Very happy', 'बहुत खुश हुए') },
            { left: hi('डरे-डरे'), right: bi('Scared', 'डर लगा') },
            { left: hi('गले में झूल गए'), right: bi('Hugged tight', 'कसकर गले लगे') },
          ],
        },
        { prompt: bi('What happened at what time?', 'कितने बजे क्या हुआ?'), pairs: KULFI_DAY.map(k => ({ left: hi(`${k.h} बजे`), right: bi(k.en, k.hi) })) },
        {
          prompt: bi('Join the two halves of the sentence.', 'वाक्य के दोनों भाग मिलाओ।'),
          pairs: [
            { left: hi('टिल्लू जी का बस्ता'), right: hi('घर पर रह गया।') },
            { left: hi('गेट पर छुट्टी का'), right: hi('नोटिस था।') },
            { left: hi('घर आकर वे माँ के'), right: hi('गले लग गए।') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch7-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('What happened first? Put it in order.', 'पहले क्या हुआ? क्रम से लगाओ।'),
          items: [bi('Forgets his bag', 'बस्ता भूले'), bi('Scared on the way', 'रास्ते में डरे'), bi('Sees the notice', 'नोटिस देखा'), bi('Hugs Maa', 'माँ के गले लगे')],
        },
        { prompt: bi('The kulfi day: put the times in order.', 'कुल्फ़ी वाला दिन: समय के क्रम में लगाओ।'), items: KULFI_DAY.map(k => bi(`${k.h}: ${k.en}`, `${k.h} बजे: ${k.hi}`)) },
        { prompt: bi('Put the parts in order to make अंजीर.', 'अंजीर बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars(am(1)).map(hi), why: bi(`${join(am(1))} = ${am(1)}.`, `${join(am(1))} = ${am(1)}।`) },
        { prompt: bi('Put the parts in order to make अंगूर.', 'अंगूर बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars(am(0)).map(hi), why: bi(`${join(am(0))} = ${am(0)}.`, `${join(am(0))} = ${am(0)}।`) },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: [hi('माँ को'), hi('देखकर'), hi('मैं खुश'), hi('होती हूँ।')] },
      ],
    },
    {
      id: 'c2-hindi-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Starts with अं or not?', 'अं से शुरू होता है या नहीं?'),
          bins: [bi('Starts with अं', 'अं से'), bi('Does not', 'अं से नहीं')],
          items: [am(0), am(2), am(4), 'आम', 'इमली'].map(w => ({ text: hi(w), bin: w.startsWith(AM) ? 0 : 1 })),
        },
        {
          prompt: bi('Does a boy or a girl say this?', 'यह लड़का कहेगा या लड़की?'),
          bins: [bi('Boy', 'लड़का'), bi('Girl', 'लड़की')],
          items: ['मैं खुश होता हूँ', 'मैं खुश होती हूँ', 'मैं पढ़ता हूँ', 'मैं पढ़ती हूँ', 'मैं खेलता हूँ', 'मैं खेलती हूँ'].map(w => ({ text: hi(w), bin: girlSays(w) })),
        },
        {
          prompt: bi('A fruit, or not?', 'फल है या नहीं?'),
          bins: [bi('Fruit', 'फल'), bi('Not a fruit', 'फल नहीं')],
          items: [
            { text: hi(am(0)), bin: 0 },
            { text: hi(am(1)), bin: 0 },
            { text: hi(am(2)), bin: 1 },
            { text: hi(am(4)), bin: 1 },
          ],
        },
        {
          prompt: bi('Before he saw the notice, or after?', 'नोटिस देखने से पहले या बाद में?'),
          bins: [bi('Before', 'पहले'), bi('After', 'बाद में')],
          items: [
            { text: bi('Forgot the bag', 'बस्ता भूले'), bin: 0 },
            { text: bi('Felt scared', 'डर लगा'), bin: 0 },
            { text: bi('Very happy', 'बहुत खुश हुए'), bin: 1 },
            { text: bi('Hugged Maa', 'माँ के गले लगे'), bin: 1 },
          ],
        },
        {
          prompt: bi('Before 1 o’clock, or after?', '1 बजे से पहले या बाद में?'),
          bins: [bi('Before 1', '1 से पहले'), bi('After 1', '1 के बाद')],
          items: [
            { text: bi('Milk on to boil', 'दूध उबलने रखा'), bin: 0 },
            { text: bi('Ice comes', 'बरफ़ आई'), bin: 0 },
            { text: bi('Asks at 2', '2 बजे पूछा'), bin: 1 },
            { text: bi('Asks at 3', '3 बजे पूछा'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Tillu ji left his ___ at home.', 'टिल्लू जी ___ घर पर भूल गए।'), options: [hi(SONG.forgot), hi('जूते')], answer: 0, why: bi('His bag.', 'बस्ता।') },
        { sentence: bi('There was a ___ notice on the gate.', 'गेट पर ___ का नोटिस था।'), options: [hi('परीक्षा'), hi(SONG.notice)], answer: 1, why: bi('A holiday notice.', 'छुट्टी का नोटिस।') },
        { sentence: hi(`${AM} + ${AM_PARTS[0]} = ___`), options: [hi(am(0)), hi('अंगुर'), hi('गूरअं')], answer: 0, why: bi(`${am(0)}.`, `${am(0)}।`) },
        { sentence: bi('A girl: मैं खुश ___ हूँ।', 'लड़की: मैं खुश ___ हूँ।'), options: [hi('होता'), hi('होती')], answer: 1, why: bi('A girl says होती.', 'लड़की होती कहती है।') },
        { sentence: hi(`${ASKED_AT[0]} + ${ASKED_AT[1]} = ___`), options: [hi(`${KULFI_READY}`), hi('6')], answer: 0, why: bi(`${ASKED_AT[0]} + ${ASKED_AT[1]} = ${KULFI_READY}. But the clock still says ${ASKED_AT[1]}!`, `${ASKED_AT[0]} + ${ASKED_AT[1]} = ${KULFI_READY}। पर घड़ी में अभी ${ASKED_AT[1]} ही बजे हैं!`) },
      ],
    },
  ],
};
