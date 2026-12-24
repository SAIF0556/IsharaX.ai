/**
 * Chapter games for Class 1 Hindi, chapter 14: Barkha and Megha (बरखा और मेघा). Book: Sarangi, ahsr114.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch14-`. Test: __tests__/chapterGames/class1/hindi/ch14.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground } from '@/lineart/gen/figures';
import { chick, swimmingDuck } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { ending, firstLetter, hi } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { waves } from '@/lineart/gen/hindi/ch1-kit';
import { BABIES_EACH, DUCK, FRIENDS, HEN, PLANNER, WORRIED } from '@/lineart/lessons/class1/hindi/ch14';

/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 14,
  topicId: 'class1.hindi.14',
  games: [
    {
      id: 'c1-hindi-ch14-story-quiz',
      kind: 'quiz',
      title: bi('Barkha and Megha: quiz', 'बरखा और मेघा: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi(`Who is ${HEN}?`, `${HEN} कौन है?`),
          options: [bi('A hen', 'मुर्गी'), bi('A duck', 'बत्तख'), bi('A cow', 'गाय')],
          answer: 0,
          why: bi(`${HEN} is the hen.`, `${HEN} मुर्गी है।`),
          scene: picture(d => {
            animal(d, 'hen', { at: [160, 180], scale: 2 });
            ground(d);
          }),
        },
        {
          question: bi('Where are they all going?', 'वे सब कहाँ जा रहे थे?'),
          options: [bi('To school', 'स्कूल'), bi('To a fair', 'मेला देखने'), bi('To the market', 'बाज़ार')],
          answer: 1,
          why: bi('They are going to a fair in another village.', 'वे मेला देखने दूसरे गाँव जा रहे थे।'),
        },
        {
          question: bi('What comes on the way?', 'रास्ते में क्या आया?'),
          options: [hi('नदी'), hi('पेड़'), hi('पहाड़')],
          answer: 0,
          why: bi('A river comes on the way.', 'रास्ते में नदी आ गई।'),
          scene: picture(d => {
            [0, 1, 2].forEach(k => waves(d, 100 + k * 16, 60, 260, 5, { role: 'primary', stroke: 2.5 }));
          }),
        },
        {
          question: bi('Who says, “We will drown”?', '“हम तो डूब जाएँगे” किसने कहा?'),
          options: FRIENDS.map(hi),
          answer: FRIENDS.indexOf(WORRIED),
          why: bi(`${HEN} the hen cannot swim.`, `${HEN} मुर्गी है, उसे तैरना नहीं आता।`),
        },
        {
          question: bi('Who can swim?', 'कौन तैर सकती है?'),
          options: [bi('The duck', 'बत्तख'), bi('The hen', 'मुर्गी')],
          answer: 0,
          why: bi('Ducks swim. Hens cannot.', 'बत्तख तैर सकती है। मुर्गी नहीं।'),
          scene: picture(d => {
            glyph(d, swimmingDuck, { at: [160, 110], size: 50 });
            [0, 1].forEach(k => waves(d, 150 + k * 14, 80, 240, 4, { role: 'primary', stroke: 2.5 }));
          }),
        },
        {
          question: bi('How many babies does each mother have?', 'दोनों के कितने-कितने बच्चे थे?'),
          options: [bi('Two each', 'दो-दो'), bi(`Three each`, 'तीन-तीन'), bi('Four each', 'चार-चार')],
          answer: 1,
          why: bi(`Each has ${BABIES_EACH} babies.`, 'दोनों के तीन-तीन बच्चे थे।'),
          scene: picture(d => {
            [100, 160, 220].forEach(x => glyph(d, chick, { at: [x, 170], size: 20, standing: true }));
            ground(d, 170);
          }),
        },
      ],
    },
    {
      id: 'c1-hindi-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      rounds: [
        { statement: bi(`${HEN} and ${DUCK} are friends.`, `${HEN} और ${DUCK} सहेलियाँ थीं।`), isTrue: true, why: bi('The story says they were two friends.', 'कहानी में दोनों सहेलियाँ थीं।') },
        { statement: bi(`${DUCK} is a hen.`, `${DUCK} मुर्गी है।`), isTrue: false, why: bi(`${DUCK} is the duck.`, `${DUCK} बत्तख है।`) },
        { statement: bi('They are going to a fair.', 'वे मेला देखने जा रहे थे।'), isTrue: true, why: bi('Yes, in another village.', 'हाँ, दूसरे गाँव में।') },
        { statement: bi(`${HEN} is afraid of drowning.`, `${HEN} को डूबने का डर था।`), isTrue: true, why: bi('A hen cannot swim.', 'मुर्गी को तैरना नहीं आता।') },
        { statement: bi(`${HEN} tells everyone the plan.`, `${HEN} ने सबको जुगत बताई।`), isTrue: false, why: bi(`${PLANNER} tells the plan.`, `${PLANNER} ने जुगत बताई।`) },
        { statement: bi('In the end, they all cross the river.', 'अंत में सब नदी पार कर गए।'), isTrue: true, why: bi('Hurray! They all get across.', 'हुर्रे! सब नदी पार कर गए।') },
      ],
    },
    {
      id: 'c1-hindi-ch14-order',
      kind: 'order',
      title: bi('What happened first?', 'पहले क्या हुआ?'),
      rounds: [
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('They go to the fair', 'मेला देखने चले'), bi('A river comes', 'नदी आ गई'), bi('They cross it', 'नदी पार की')],
        },
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi(`${HEN} is afraid`, `${HEN} डर गई`), bi(`${DUCK} has a plan`, `${DUCK} ने जुगत बताई`), bi('All jump: हुर्रे!', 'सब बोले: हुर्रे!')],
        },
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('A river comes', 'नदी आ गई'), bi('“We will drown!”', '“हम डूब जाएँगे!”'), bi('“We will swim!”', '“तैरकर पार करेंगे!”'), bi('They cross', 'सब पार हो गए')],
        },
        {
          prompt: bi('Make the word बत्तख.', 'बत्तख शब्द बनाओ।'),
          items: [hi('ब'), hi('त्त'), hi('ख')],
        },
        {
          prompt: bi('Make the word सहेली.', 'सहेली शब्द बनाओ।'),
          items: [hi('स'), hi('हे'), hi('ली')],
        },
      ],
    },
    {
      id: 'c1-hindi-ch14-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the name with the animal.', 'नाम को जानवर से मिलाओ।'),
          pairs: [
            { left: hi(HEN), right: bi('Hen', 'मुर्गी') },
            { left: hi(DUCK), right: bi('Duck', 'बत्तख') },
            { left: hi('चूज़ा'), right: bi('Baby hen', 'मुर्गी का बच्चा') },
          ],
        },
        {
          prompt: bi('Who said it? Match.', 'किसने कहा? मिलाओ।'),
          pairs: [
            { left: bi('“We will drown!”', '“हम डूब जाएँगे!”'), right: hi(WORRIED) },
            { left: bi('“We will swim!”', '“तैरकर पार करेंगे!”'), right: hi(PLANNER) },
            { left: bi('“Hurray!”', '“हुर्रे!”'), right: bi('Everyone', 'सब') },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('जुगत'), right: bi('A plan', 'तरकीब') },
            { left: hi('सहेली'), right: bi('A friend', 'दोस्त') },
            { left: hi('पार'), right: bi('The other side', 'दूसरी ओर') },
          ],
        },
        {
          prompt: bi('Match words that end the same way.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: [
            { left: hi(HEN), right: hi('रेखा') },
            { left: hi('नदी'), right: hi('सदी') },
            { left: hi('मेला'), right: hi('केला') },
          ],
        },
        {
          prompt: bi('Match the word with its first letter.', 'शब्द को उसके पहले अक्षर से मिलाओ।'),
          pairs: ['मुर्गी', 'बत्तख', 'नदी', 'गाँव'].map(w => ({ left: hi(w), right: hi(firstLetter(w)) })),
        },
      ],
    },
    {
      id: 'c1-hindi-ch14-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Hen or duck?', 'मुर्गी या बत्तख?'),
          bins: [bi('Hen', 'मुर्गी'), bi('Duck', 'बत्तख')],
          items: [
            { text: hi(HEN), bin: 0 },
            { text: hi(DUCK), bin: 1 },
            { text: bi('Can swim', 'तैर सकती है'), bin: 1 },
            { text: bi('Afraid of water', 'पानी से डरती है'), bin: 0 },
            { text: bi('Has the plan', 'जुगत बताती है'), bin: 1 },
          ],
        },
        {
          prompt: bi('Starts with म or ब?', 'म से या ब से?'),
          bins: [hi('म'), hi('ब')],
          items: byRule(['मुर्गी', 'मेघा', 'मेला', 'बत्तख', 'बरखा', 'बच्चे'], w => firstLetter(w) === 'म'),
        },
        {
          prompt: bi('Ends with ा or not?', 'अंत में ा है या नहीं?'),
          bins: [bi('Ends with ा', 'ा से अंत'), bi('Does not', 'ा नहीं')],
          items: byRule([HEN, DUCK, 'मेला', 'नदी', 'बत्तख'], w => ending(w).endsWith('ा')),
        },
        {
          prompt: bi('Can it swim?', 'क्या यह तैर सकता है?'),
          bins: [bi('Swims', 'तैरता है'), bi('Does not swim', 'नहीं तैरता')],
          items: [
            { text: bi('Duck', 'बत्तख'), bin: 0 },
            { text: bi('Fish', 'मछली'), bin: 0 },
            { text: bi('Hen', 'मुर्गी'), bin: 1 },
            { text: bi('Chick', 'चूज़ा'), bin: 1 },
          ],
        },
        {
          prompt: bi('Starts with न or ग?', 'न से या ग से?'),
          bins: [hi('न'), hi('ग')],
          items: byRule(['नदी', 'नाव', 'नाम', 'गाँव', 'गाय'], w => firstLetter(w) === 'न'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch14-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('मुर्गी का नाम ___ था।'), options: [hi(HEN), hi(DUCK)], answer: 0, why: bi(`The hen is ${HEN}.`, `मुर्गी का नाम ${HEN} था।`) },
        { sentence: hi('बत्तख का नाम ___ था।'), options: [hi(HEN), hi(DUCK)], answer: 1, why: bi(`The duck is ${DUCK}.`, `बत्तख का नाम ${DUCK} था।`) },
        { sentence: hi('रास्ते में ___ आ गई।'), options: [hi('नदी'), hi('बारिश'), hi('रात')], answer: 0, why: bi('A river came on the way.', 'रास्ते में नदी आ गई।') },
        { sentence: hi('हम सब ___ नदी पार कर लेंगे।'), options: [hi('उड़कर'), hi('तैरकर'), hi('कूदकर')], answer: 1, why: bi(`${DUCK} says they will swim across.`, `${DUCK} ने कहा: तैरकर पार कर लेंगे।`) },
        { sentence: hi('सब खुशी से उछल पड़े: ___!'), options: [hi('हुर्रे'), hi('बचाओ')], answer: 0, why: bi('They shout हुर्रे with joy.', 'खुशी में सब बोले: हुर्रे!') },
      ],
    },
  ],
};
