/**
 * Chapter games for Class 1 Hindi, chapter 7: Wow, My Horse! (वाह, मेरे घोड़े!). Book: Sarangi, ahsr107.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch7-`. Test: __tests__/chapterGames/class1/hindi/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, arc, thing } from '@/lineart/gen/figures';
import { akshars, firstLetter, hasLetter, hi } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { AL, AL_WORDS, STEP_WORDS } from '@/lineart/lessons/class1/hindi/ch7';

const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 7,
  topicId: 'class1.hindi.7',
  games: [
    {
      id: 'c1-hindi-ch7-poem-quiz',
      kind: 'quiz',
      title: bi('वाह, मेरे घोड़े!: quiz', 'वाह, मेरे घोड़े!: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('How many steps does the horse take each time?', 'घोड़ा हर बार कितने कदम चलता है?'),
          options: [hi('तीन'), hi('दो'), hi('एक')],
          answer: 0,
          why: bi('एक कदम, दो कदम, तीन कदम: three.', 'एक कदम, दो कदम, तीन कदम: तीन।'),
          scene: picture(d => {
            animal(d, 'horse', { at: [100, 196] });
            [170, 222, 274].forEach((x, i) => d.circle([x, 192], 5, { role: 'ink', stroke: 2.5, at: d.t + 0.4 + i * 0.4 }));
            d.line([16, 196], [304, 196], { role: 'grid', stroke: 2 });
          }),
        },
        {
          question: bi('Where does the child want to go?', 'बच्चा कहाँ जाना चाहता है?'),
          options: [hi('नैनीताल'), bi('To school', 'स्कूल'), bi('To the market', 'बाज़ार')],
          answer: 0,
          why: bi('The child tells the horse to run to Nainital.', 'बच्चा घोड़े से नैनीताल चलने को कहता है।'),
          scene: picture(d => {
            thing(d, 'mountain', { at: [130, 120], size: 40 });
            thing(d, 'mountain', { at: [200, 126], size: 32 });
            d.path(arc([164, 172], 60, 0, 360, 24, 14), { role: 'primary', stroke: 2.5, fill: 'tint' });
          }),
        },
        {
          question: bi('What does the child give the horse?', 'बच्चा घोड़े को क्या देता है?'),
          options: [bi('Chana dal', 'चने की दाल'), bi('Grass', 'घास'), bi('Milk', 'दूध')],
          answer: 0,
          why: bi('A bowl of chana dal.', 'चने की दाल।'),
        },
        {
          question: bi('What should the horse show after eating?', 'खाकर घोड़ा क्या दिखाए?'),
          options: [hi('कमाल'), hi('ताला'), hi('घर')],
          answer: 0,
          why: bi('Something amazing: कमाल!', 'अपना कमाल!'),
        },
        {
          question: bi('What does the happy child say?', 'खुश होकर बच्चा क्या कहता है?'),
          options: [hi('वाह!'), hi('रुको!'), hi('नहीं!')],
          answer: 0,
          why: bi('Wah, what a fine walk!', 'वाह, क्या चाल है!'),
        },
        {
          question: bi('Which word has ड़?', 'किस शब्द में ड़ है?'),
          options: [hi('सड़क'), hi('डाल'), hi('दाल')],
          answer: 0,
          why: bi(`सड़क = ${join('सड़क')}. डाल has ड without the dot.`, `सड़क = ${join('सड़क')}। डाल में बिना बिंदु का ड है।`),
        },
      ],
    },
    {
      id: 'c1-hindi-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The child rides a horse.', 'बच्चा घोड़े पर सवार है।'), isTrue: true, why: bi('The poem is about a child and a horse.', 'कविता बच्चे और घोड़े की है।') },
        { statement: bi('The horse is going to Nainital.', 'घोड़ा नैनीताल जा रहा है।'), isTrue: true, why: bi('The child tells the horse to run there.', 'बच्चा घोड़े से वहाँ चलने को कहता है।') },
        { statement: bi('The child gives the horse a mango.', 'बच्चा घोड़े को आम देता है।'), isTrue: false, why: bi('The child gives chana dal.', 'बच्चा चने की दाल देता है।') },
        { statement: bi('ताल and दाल both end in ल.', 'ताल और दाल दोनों के अंत में ल है।'), isTrue: akshars('ताल').at(-1) === 'ल' && akshars('दाल').at(-1) === 'ल', why: bi('ता + ल, दा + ल.', 'ता + ल, दा + ल।') },
        { statement: bi('डाल has ड़.', 'डाल में ड़ है।'), isTrue: hasLetter('डाल', 'ड़'), why: bi('डाल has ड, with no dot under it.', 'डाल में ड है, नीचे बिंदु नहीं।') },
        { statement: bi('घर starts with घ.', 'घर घ से शुरू होता है।'), isTrue: firstLetter('घर') === 'घ', why: bi('घर = घ + र.', 'घर = घ + र।') },
      ],
    },
    {
      id: 'c1-hindi-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the letter with a word that has it.', 'अक्षर को उस शब्द से मिलाओ जिसमें वह है।'),
          pairs: [
            { left: hi('त'), right: hi('तोता') },
            { left: hi('घ'), right: hi('घर') },
            { left: hi('ड़'), right: hi('सड़क') },
          ],
        },
        {
          prompt: bi('Match the look-alike letters with their words.', 'मिलते-जुलते अक्षरों को शब्दों से मिलाओ।'),
          pairs: [
            { left: hi('ड'), right: hi('डाल') },
            { left: hi('ड़'), right: hi('पेड़') },
            { left: hi('घ'), right: hi('घर') },
            { left: hi('ध'), right: hi('धागा') },
          ],
        },
        {
          prompt: bi(`Add ${AL}: match the two.`, `${AL} जोड़ो: जोड़ी मिलाओ।`),
          pairs: [...AL_WORDS.slice(0, 3), 'जाल'].map(w => ({ left: hi(`${firstLetter(w)} + ◌${AL}`), right: hi(w) })),
        },
        {
          prompt: bi('Match the word with what it is.', 'शब्द को उसके काम से मिलाओ।'),
          pairs: [
            { left: hi('ताला'), right: bi('Locks a door', 'दरवाज़ा बंद करता है') },
            { left: hi('तोता'), right: bi('A green bird', 'हरा पक्षी') },
            { left: hi('धागा'), right: bi('Used to sew', 'सिलाई में काम आता है') },
            { left: hi('सड़क'), right: bi('Cars go on it', 'इस पर गाड़ियाँ चलती हैं') },
          ],
        },
        {
          prompt: bi('Match the word with its number.', 'शब्द को उसकी संख्या से मिलाओ।'),
          pairs: STEP_WORDS.map(s => ({ left: hi(s.word), right: hi(String(s.n)) })),
        },
      ],
    },
    {
      id: 'c1-hindi-ch7-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the poem in order.', 'कविता की बातें क्रम से लगाओ।'),
          items: [bi('Three steps: wah!', 'तीन कदम: वाह!'), bi('Run to Nainital', 'नैनीताल चल'), bi('Eat chana dal', 'चने की दाल खा'), bi('Show your tricks', 'अपना कमाल दिखा')],
        },
        { prompt: bi('Count the steps in order.', 'कदम क्रम से गिनो।'), items: STEP_WORDS.map(s => hi(s.word)) },
        { prompt: bi('Put the parts in order to make कमाल.', 'कमाल बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('कमाल'), why: bi(`${join('कमाल')} = कमाल.`, `${join('कमाल')} = कमाल।`) },
        { prompt: bi('Put the parts in order to make सड़क.', 'सड़क बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('सड़क'), why: bi(`${join('सड़क')} = सड़क.`, `${join('सड़क')} = सड़क।`) },
        { prompt: bi('Put the parts in order to make नैनीताल.', 'नैनीताल बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('नैनीताल'), why: bi(`${join('नैनीताल')} = नैनीताल.`, `${join('नैनीताल')} = नैनीताल।`) },
      ],
    },
    {
      id: 'c1-hindi-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi(`Ends in ${AL} or not?`, `अंत में ${AL} है या नहीं?`), bins: [bi(`Ends in ${AL}`, `अंत में ${AL}`), bi('Something else', 'कुछ और')], items: byRule(['ताल', 'चाल', 'जाल', 'ताला', 'घोड़ा', 'घर'], w => w.endsWith(AL)) },
        { prompt: bi('Has ड़ (with a dot) or ड?', 'ड़ (बिंदु वाला) है या ड?'), bins: [hi('ड़'), hi('ड')], items: byRule(['पेड़', 'सड़क', 'घोड़ा', 'डाल', 'डमरू', 'डंडा'], w => hasLetter(w, 'ड़')) },
        { prompt: bi('Has घ or has ध?', 'घ है या ध?'), bins: [hi('घ'), hi('ध')], items: byRule(['घर', 'घोड़ा', 'घड़ी', 'धागा', 'धनुष', 'दूध'], w => hasLetter(w, 'घ')) },
        { prompt: bi('Has त or not?', 'त है या नहीं?'), bins: [bi('Has त', 'त है'), bi('No त', 'त नहीं')], items: byRule(['ताला', 'तोता', 'ताल', 'घर', 'सड़क', 'दाल'], w => hasLetter(w, 'त')) },
        {
          prompt: bi('In the poem or not?', 'कविता में है या नहीं?'),
          bins: [bi('In the poem', 'कविता में'), bi('Not in it', 'कविता में नहीं')],
          items: [
            { text: hi('घोड़ा'), bin: 0 },
            { text: hi('दाल'), bin: 0 },
            { text: hi('नैनीताल'), bin: 0 },
            { text: hi('बकरी'), bin: 1 },
            { text: hi('हाथी'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi(`त + ◌${AL} = ___`, `त + ◌${AL} = ___`), options: [hi('ताल'), hi('तोता'), hi('ताला')], answer: 0, why: bi(`त + ${AL} = ताल.`, `त + ${AL} = ताल।`) },
        { sentence: bi('एक, दो, ___', 'एक, दो, ___'), options: [hi('तीन'), hi('घर')], answer: 0, why: bi('एक 1, दो 2, तीन 3.', 'एक 1, दो 2, तीन 3।') },
        { sentence: bi('The child wants to ride to ___.', 'बच्चा घोड़े पर ___ जाना चाहता है।'), options: [hi('नैनीताल'), hi('तालाब')], answer: 0, why: bi('The child wants to go to Nainital.', 'बच्चा नैनीताल जाना चाहता है।') },
        { sentence: bi('The child gives the horse chana ___.', 'बच्चा घोड़े को चने की ___ देता है।'), options: [hi('दाल'), hi('जाल'), hi('डाल')], answer: 0, why: bi('चने की दाल: chana dal.', 'चने की दाल।') },
        { sentence: bi('पे + ड़ = ___', 'पे + ड़ = ___'), options: [hi('पेड़'), hi('डाल')], answer: 0, why: bi('पे + ड़ = पेड़ (tree).', 'पे + ड़ = पेड़।') },
      ],
    },
  ],
};
