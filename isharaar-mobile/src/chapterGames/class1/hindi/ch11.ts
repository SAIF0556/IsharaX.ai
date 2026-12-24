/**
 * Chapter games for Class 1 Hindi, chapter 11: Corn Cobs (भुट्टे). Book: Sarangi, ahsr111.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch11-`. Test: __tests__/chapterGames/class1/hindi/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { cornCob, flames, roastedCob, steam } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { akshars, firstLetter, hasVowel, hi, matraSign, withMatra, withoutMatra } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { BOILER, PEOPLE, RAW_FOODS, ROASTER, U_WORDS, UU_WORDS } from '@/lineart/lessons/class1/hindi/ch11';

const U = matraSign('उ');
const UU = matraSign('ऊ');
/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const hasU = (w: string) => hasVowel(w, 'उ');

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 11,
  topicId: 'class1.hindi.11',
  games: [
    {
      id: 'c1-hindi-ch11-story-quiz',
      kind: 'quiz',
      title: bi('Corn cobs quiz', 'भुट्टे: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Where does नीना’s नाना go?', 'नीना के नाना कहाँ गए?'),
          options: [bi('To the market', 'बाज़ार'), bi('To school', 'स्कूल'), bi('To the field', 'खेत')],
          answer: 0,
          why: bi('नाना goes to the market (बाज़ार).', 'नीना के नाना बाज़ार गए।'),
        },
        {
          question: bi('What does नाना bring?', 'नाना क्या लाए?'),
          options: [hi('भुट्टे'), hi('आम'), hi('आलू')],
          answer: 0,
          why: bi('He brings lots of भुट्टे (corn cobs).', 'नाना खूब सारे भुट्टे लाए।'),
          scene: picture(d => {
            [100, 160, 220].forEach((x, i) => glyph(d, cornCob, { at: [x, 120], size: 34, start: i * 0.3 }));
          }),
        },
        {
          question: bi('Who roasts the भुट्टे on the fire?', 'आग पर भुट्टे किसने भूने?'),
          options: PEOPLE.map(hi),
          answer: PEOPLE.indexOf(ROASTER),
          why: bi(`${ROASTER} roasts them for नीना.`, `${ROASTER} ने नीना के लिए भुट्टे भूने।`),
          scene: picture(d => {
            person(d, { at: [90, 196], pose: 'squat', look: 'adult', height: 100 });
            glyph(d, flames, { at: [180, 174], size: 30 });
            glyph(d, roastedCob, { at: [180, 134], size: 20, rotate: 90 });
            ground(d);
          }),
        },
        {
          question: bi('Who boils the भुट्टे?', 'भुट्टे किसने उबाले?'),
          options: PEOPLE.map(hi),
          answer: PEOPLE.indexOf(BOILER),
          why: bi(`${BOILER} boils them in hot water.`, `${BOILER} ने भुट्टे उबाले।`),
          scene: picture(d => {
            person(d, { at: [90, 196], pose: 'hold', look: 'woman', height: 104 });
            glyph(d, flames, { at: [200, 184], size: 20 });
            thing(d, 'pot', { at: [200, 146], size: 30 });
            glyph(d, steam, { at: [200, 86], size: 22 });
            ground(d);
          }),
        },
        {
          question: bi('How many people are in the story?', 'कहानी में कितने लोग हैं?'),
          options: [PEOPLE.length, PEOPLE.length + 1, PEOPLE.length - 1].map(n => hi(`${n}`)),
          answer: 0,
          why: bi(`${PEOPLE.join(', ')}: ${PEOPLE.length} people.`, `${PEOPLE.join(', ')}: ${PEOPLE.length} लोग।`),
        },
      ],
    },
    {
      id: 'c1-hindi-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      rounds: [
        { statement: bi('नाना goes to the market.', 'नाना बाज़ार गए।'), isTrue: true, why: bi('नीना’s नाना goes to the market.', 'नीना के नाना बाज़ार गए।') },
        { statement: bi('नाना brings mangoes.', 'नाना आम लाए।'), isTrue: false, why: bi('He brings भुट्टे, not mangoes.', 'नाना आम नहीं, भुट्टे लाए।') },
        { statement: bi(`${BOILER} roasts the भुट्टे.`, `${BOILER} ने भुट्टे भूने।`), isTrue: false, why: bi(`${ROASTER} roasts them. ${BOILER} boils them.`, `${ROASTER} ने भूने। ${BOILER} ने उबाले।`) },
        { statement: bi('नीना eats a lot of भुट्टे.', 'नीना ने जी भरकर भुट्टे खाए।'), isTrue: true, why: bi('She eats till she is full (जी भरकर).', 'नीना ने जी भरकर भुट्टे खाए।') },
        { statement: bi('नाना and नानी eat भुट्टे too.', 'नाना और नानी ने भी भुट्टे खाए।'), isTrue: true, why: bi('They eat till they are full.', 'नाना और नानी ने जी भरकर भुट्टे खाए।') },
        {
          statement: bi(`The story has ${PEOPLE.length + 1} people.`, `कहानी में ${PEOPLE.length + 1} लोग हैं।`),
          isTrue: false,
          why: bi(`It has ${PEOPLE.length}: ${PEOPLE.join(', ')}.`, `कहानी में ${PEOPLE.length} लोग हैं: ${PEOPLE.join(', ')}।`),
        },
      ],
    },
    {
      id: 'c1-hindi-ch11-order',
      kind: 'order',
      title: bi('What happened first?', 'पहले क्या हुआ?'),
      rounds: [
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('नाना goes to the market', 'नाना बाज़ार गए'), bi('नाना brings भुट्टे', 'नाना भुट्टे लाए'), bi('नाना roasts them', 'नाना ने भुट्टे भूने')],
        },
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('नाना roasts भुट्टे', 'नाना ने भुट्टे भूने'), bi('नीना eats her fill', 'नीना ने जी भरकर खाए'), bi('नानी boils भुट्टे', 'नानी ने भुट्टे उबाले')],
        },
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('नाना brings भुट्टे', 'नाना भुट्टे लाए'), bi('नानी boils भुट्टे', 'नानी ने भुट्टे उबाले'), bi('नाना and नानी eat', 'नाना-नानी ने खाए')],
        },
        {
          prompt: bi('Put the parts in order to make बाज़ार.', 'बाज़ार बनाने के लिए टुकड़े क्रम में लगाओ।'),
          items: akshars('बाज़ार').map(hi),
          why: bi(`${akshars('बाज़ार').join(' + ')} = बाज़ार.`, `${akshars('बाज़ार').join(' + ')} = बाज़ार।`),
        },
        {
          prompt: bi('Put the parts in order to make उबाले.', 'उबाले बनाने के लिए टुकड़े क्रम में लगाओ।'),
          items: akshars('उबाले').map(hi),
          why: bi(`${akshars('उबाले').join(' + ')} = उबाले.`, `${akshars('उबाले').join(' + ')} = उबाले।`),
        },
      ],
    },
    {
      id: 'c1-hindi-ch11-sort',
      kind: 'sort',
      title: bi(`Sort: ${U} or ${UU}?`, `छाँटो: ${U} या ${UU}?`),
      intro: bi('Look under the letters.', 'अक्षरों के नीचे देखो।'),
      rounds: [
        { prompt: bi(`Has ${U} or ${UU}?`, `${U} है या ${UU}?`), bins: [hi(U), hi(UU)], items: byRule([...U_WORDS, ...UU_WORDS], hasU) },
        { prompt: bi(`Has ${U} or ${UU}?`, `${U} है या ${UU}?`), bins: [hi(U), hi(UU)], items: byRule(['गुड़', 'फूल', 'मुन्नी', 'झूला', 'चुन्नी', 'सूरज'], hasU) },
        {
          prompt: bi('Raw or cooked?', 'कच्चा या पका हुआ?'),
          bins: [bi('Raw', 'कच्चा'), bi('Cooked', 'पका हुआ')],
          items: byRule([...RAW_FOODS, 'पूरी', 'पापड़', 'पकौड़े'], w => RAW_FOODS.includes(w)),
          why: bi('We eat fruit and some vegetables raw. पूरी, पापड़ and पकौड़े are cooked.', 'फल और कुछ सब्ज़ियाँ कच्ची खाते हैं। पूरी, पापड़ और पकौड़े पकाते हैं।'),
        },
        {
          prompt: bi('Who did it?', 'किसने किया?'),
          bins: [hi(ROASTER), hi(BOILER)],
          items: [
            { text: bi('Went to the market', 'बाज़ार गए'), bin: 0 },
            { text: bi('Brought भुट्टे', 'भुट्टे लाए'), bin: 0 },
            { text: bi('Roasted भुट्टे', 'भुट्टे भूने'), bin: 0 },
            { text: bi('Boiled भुट्टे', 'भुट्टे उबाले'), bin: 1 },
          ],
        },
        {
          prompt: bi('Starts with न or not?', 'न से शुरू होता है या नहीं?'),
          bins: [bi('Starts with न', 'न से शुरू'), bi('Does not', 'न से नहीं')],
          items: byRule([...PEOPLE, 'भुट्टे', 'बाज़ार', 'थैला'], w => firstLetter(w) === 'न'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch11-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Add the matra. Match the words.', 'मात्रा लगाओ। शब्द मिलाओ।'),
          pairs: ['भालू', 'आलू', 'दूध', 'भुट्टा'].map(w => ({ left: hi(withoutMatra(withoutMatra(w, 'ऊ'), 'उ')), right: hi(w) })),
          why: bi(`Each word gets back its ${U} or ${UU}.`, `हर शब्द में ${U} या ${UU} लगाओ।`),
        },
        {
          prompt: bi('Who did what?', 'किसने क्या किया?'),
          pairs: [
            { left: hi(ROASTER), right: bi('Roasted भुट्टे', 'भुट्टे भूने') },
            { left: hi(BOILER), right: bi('Boiled भुट्टे', 'भुट्टे उबाले') },
            { left: hi('नीना'), right: bi('Ate her fill', 'जी भरकर खाए') },
          ],
        },
        {
          prompt: bi('Match the food with how we eat it.', 'खाने को उसके पकाने के ढंग से मिलाओ।'),
          pairs: [
            { left: hi('पूरी'), right: hi('तलकर') },
            { left: hi('पापड़'), right: hi('भूनकर') },
            { left: hi('गाजर'), right: hi('कच्चा') },
            { left: hi('आलू'), right: hi('उबालकर') },
          ],
          why: bi('पूरी is fried, पापड़ roasted, गाजर raw, आलू boiled.', 'पूरी तलते हैं, पापड़ भूनते हैं, गाजर कच्ची खाते हैं, आलू उबालते हैं।'),
        },
        {
          prompt: bi('Join the letter and the matra.', 'अक्षर और मात्रा जोड़ो।'),
          pairs: [
            { left: hi(`भ + ${U}`), right: hi(withMatra('भ', 'उ')) },
            { left: hi(`द + ${UU}`), right: hi(withMatra('द', 'ऊ')) },
            { left: hi(`क + ${U}`), right: hi(withMatra('क', 'उ')) },
            { left: hi(`ल + ${UU}`), right: hi(withMatra('ल', 'ऊ')) },
          ],
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('भुट्टा'), right: bi('Corn cob', 'मक्के की बाल') },
            { left: hi('बाज़ार'), right: bi('Market', 'जहाँ चीज़ें मिलती हैं') },
            { left: hi('भूनना'), right: bi('Cook on fire', 'आग पर सेंकना') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('नीना’s नाना went to the ___.', 'नीना के नाना ___ गए।'),
          options: [hi('बाज़ार'), hi('स्कूल'), hi('खेत')],
          answer: 0,
          why: bi('He went to the market (बाज़ार).', 'नीना के नाना बाज़ार गए।'),
        },
        {
          sentence: bi(`${ROASTER} ___ the भुट्टे on the fire.`, `${ROASTER} ने भुट्टे ___।`),
          options: [bi('roasted', 'भूने'), bi('boiled', 'उबाले'), bi('fried', 'तले')],
          answer: 0,
          why: bi('He roasted them on the fire.', 'नाना ने आग पर भुट्टे भूने।'),
        },
        {
          sentence: bi(`${BOILER} ___ the भुट्टे.`, `${BOILER} ने भुट्टे ___।`),
          options: [bi('roasted', 'भूने'), bi('boiled', 'उबाले'), bi('fried', 'तले')],
          answer: 1,
          why: bi('She boiled them in hot water.', 'नानी ने भुट्टे उबाले।'),
        },
        {
          sentence: hi(`भ___ट्टा`),
          options: [hi(U), hi(UU)],
          answer: 0,
          why: bi(`भुट्टा has the short curl ${U}.`, `भुट्टा में ${U} की मात्रा है।`),
        },
        {
          sentence: hi(`आल___`),
          options: [hi(U), hi(UU)],
          answer: 1,
          why: bi(`आलू has the long curl ${UU}.`, `आलू में ${UU} की मात्रा है।`),
        },
      ],
    },
  ],
};
