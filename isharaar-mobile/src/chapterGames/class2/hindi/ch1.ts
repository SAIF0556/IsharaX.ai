/**
 * Chapter games for Class 2 Hindi, chapter 1: Neema’s Grandmother (नीमा की दादी). Book: Sarangi, bhsr101.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch1-`. Test: __tests__/chapterGames/class2/hindi/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, glyph, thing } from '@/lineart/gen/figures';
import { slippers } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, BINDI, firstLetter, hi, MATRA, nth, VOWELS } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { clock } from '@/lineart/gen/social/ch1-geo';
import { BINDI_WORDS, MADE, MADE_WORDS, nextVowel, STORY, WITH_BINDI } from '@/lineart/lessons/class2/hindi/ch1';

const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const join = (w: string) => akshars(w).join(' + ');
const plusParts = (i: number) => nth(MADE, i).join(' + ');
const hour = (h: number) => bi(`${h} o’clock`, `${h} बजे`);

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 1,
  topicId: 'class2.hindi.1',
  games: [
    {
      id: 'c2-hindi-ch1-story-quiz',
      kind: 'quiz',
      title: bi('नीमा की दादी: quiz', 'नीमा की दादी: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('When does Neema come home from school?', 'नीमा स्कूल से कब लौटती है?'),
          options: [hour(STORY.homeAt), hour(STORY.playAt), hour(STORY.playEndsAt)],
          answer: 0,
          why: bi(`At ${STORY.homeAt} o’clock in the afternoon.`, 'दोपहर में दो बजे।'),
          scene: picture(d => {
            clock(d, [160, 110], 70, STORY.homeAt);
          }),
        },
        {
          question: bi('Who is at home when Neema comes back?', 'नीमा के लौटने पर घर पर कौन होता है?'),
          options: [hi('दादी'), hi('पापा'), hi('दीदी')],
          answer: 0,
          why: bi('Only Dadi is at home then.', 'उस समय घर पर सिर्फ़ दादी होती हैं।'),
        },
        {
          question: bi('Why does Dadi stay at home?', 'दादी घर पर ही क्यों रहती हैं?'),
          options: [bi('Her knees hurt', 'घुटनों में दर्द है'), bi('She is cooking', 'वे खाना बना रही हैं')],
          answer: 0,
          why: bi('Her knees hurt, so she does not go out.', 'उनके घुटनों में दर्द रहता है, इसलिए वे कहीं नहीं जातीं।'),
          scene: picture(d => {
            thing(d, 'mat', { at: [140, 198], size: 40 });
            front(d, { at: [140, 196], pose: 'sitCrossed', look: 'woman', height: 120 });
            thing(d, 'bottle', { at: [240, 170], size: 22 });
          }),
        },
        {
          question: bi('What does Neema tell Dadi while eating?', 'नीमा खाते-खाते दादी को क्या सुनाती है?'),
          options: [bi('About school', 'स्कूल की बातें'), bi('A story of a king', 'राजा की कहानी')],
          answer: 0,
          why: bi('She tells Dadi about her school.', 'वह स्कूल की बातें सुनाती है।'),
        },
        {
          question: bi('What does Neema bring for Dadi?', 'नीमा दादी के लिए क्या लाई?'),
          options: [hi(STORY.brings), hi('तेल'), hi('सब्ज़ी')],
          answer: 0,
          why: bi('Her slippers, to take her out to play.', 'चप्पलें, ताकि दादी भी खेलने चलें।'),
          scene: picture(d => {
            glyph(d, slippers, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('Where do Neema and Dadi go at the end?', 'अंत में नीमा और दादी कहाँ जाती हैं?'),
          options: [hi(STORY.goTo), hi('स्कूल'), hi('बाज़ार')],
          answer: 0,
          why: bi('They walk to the playground.', 'दोनों खेल के मैदान की ओर चल पड़ते हैं।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi(`Neema comes home at ${STORY.homeAt} o’clock.`, 'नीमा दो बजे घर लौटती है।'), isTrue: true, why: bi('She comes home from school at 2.', 'वह दो बजे स्कूल से लौटती है।') },
        { statement: bi('Dadi goes out a lot.', 'दादी बहुत बाहर आती-जाती हैं।'), isTrue: false, why: bi('Dadi does not go anywhere.', 'दादी कहीं नहीं आती-जाती।') },
        { statement: bi('Dadi rubs oil on her knees.', 'दादी घुटनों पर तेल मलती हैं।'), isTrue: true, why: bi('Her knees hurt.', 'उनके घुटनों में दर्द रहता है।') },
        { statement: bi('Dadi says: my time goes fast.', 'दादी कहती हैं: मेरा समय जल्दी कटता है।'), isTrue: false, why: bi('She says her time does NOT pass.', 'वे कहती हैं, “मेरा समय नहीं कटता।”') },
        { statement: bi('Time passes fast in play, says Neema.', 'नीमा कहती है कि खेलने में समय जल्दी कटता है।'), isTrue: true, why: bi('5 o’clock soon turns into 6.', 'पाँच बजे से छह जल्दी बज जाते हैं।') },
        { statement: bi(`${WITH_BINDI[0]} has a bindi.`, `${WITH_BINDI[0]} में अनुस्वार है।`), isTrue: WITH_BINDI[0]?.includes(BINDI) ?? false, why: bi(`The dot on श: ${join(WITH_BINDI[0] ?? '')}.`, `श के ऊपर बिंदी है: ${join(WITH_BINDI[0] ?? '')}।`) },
      ],
    },
    {
      id: 'c2-hindi-ch1-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('What happens first? Put it in story order.', 'पहले क्या हुआ? कहानी के क्रम में लगाओ।'),
          items: [bi('Neema comes home', 'नीमा घर लौटी'), bi('She eats with Dadi', 'दादी के साथ खाया'), bi('She goes to play', 'खेलने चली'), bi('Dadi says: sit', 'दादी बोलीं: बैठ जा')],
        },
        {
          prompt: bi('And then? Put it in order.', 'फिर क्या हुआ? क्रम से लगाओ।'),
          items: [bi('Neema asks why', 'नीमा ने पूछा क्यों'), bi('She brings slippers', 'चप्पलें लाई'), bi('Dadi laughs', 'दादी हँसीं'), bi('They go to play', 'दोनों खेलने गईं')],
        },
        { prompt: bi('Neema’s day: put the times in order.', 'नीमा का दिन: समय को क्रम से लगाओ।'), items: [hour(STORY.homeAt), hour(STORY.playAt), hour(STORY.playEndsAt)], why: bi('Home at 2, play at 5, back at 6.', 'दो बजे घर, पाँच बजे खेल, छह बजे वापस।') },
        { prompt: bi('Put the vowels in train order.', 'स्वरों को रेल के क्रम में लगाओ।'), items: VOWELS.slice(0, 4).map(hi), why: bi(`${VOWELS.slice(0, 4).join(', ')}.`, `${VOWELS.slice(0, 4).join(', ')}।`) },
        { prompt: bi('Put the vowels in train order.', 'स्वरों को रेल के क्रम में लगाओ।'), items: VOWELS.slice(7).map(hi), why: bi(`${VOWELS.slice(7).join(', ')}.`, `${VOWELS.slice(7).join(', ')}।`) },
        { prompt: bi(`Put the parts in order to make ${WITH_BINDI[1]}.`, `${WITH_BINDI[1]} बनाने के लिए अक्षरों को क्रम में लगाओ।`), items: akshars(WITH_BINDI[1] ?? '').map(hi), why: bi(`${join(WITH_BINDI[1] ?? '')}.`, `${join(WITH_BINDI[1] ?? '')}।`) },
      ],
    },
    {
      id: 'c2-hindi-ch1-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Starts with न or with द?', 'न से या द से?'), bins: [hi('न'), hi('द')], items: byRule(['नीमा', 'नल', 'नाव', 'दादी', 'दस', 'दाल'], w => firstLetter(w) === 'न') },
        { prompt: bi('Starts with न or with द?', 'न से या द से?'), bins: [hi('न'), hi('द')], items: byRule(['नानी', 'नाक', 'नदी', 'दीदी', 'दाना', 'दूध'], w => firstLetter(w) === 'न') },
        { prompt: bi('Has a bindi on top, or not?', 'ऊपर बिंदी है या नहीं?'), bins: [bi('Has a bindi', 'बिंदी है'), bi('No bindi', 'बिंदी नहीं')], items: byRule(['शंख', 'पतंग', 'बंदर', 'नल', 'घर', 'बस'], w => w.includes(BINDI)) },
        {
          prompt: bi('Letter or sign (मात्रा)?', 'वर्ण है या मात्रा?'),
          bins: [bi('Letter', 'वर्ण'), bi('Sign', 'मात्रा')],
          items: ['ल', 'ज', 'ब', MATRA['आ'], MATRA['इ'], MATRA['ई']].map(c => ({ text: hi(/[\u093E-\u094C]/.test(c) ? `\u25CC${c}` : c), bin: /[\u093E-\u094C]/.test(c) ? 1 : 0 })),
        },
        {
          prompt: bi('In the story or not?', 'कहानी में है या नहीं?'),
          bins: [bi('In the story', 'कहानी में'), bi('Not in it', 'कहानी में नहीं')],
          items: [
            { text: hi('दादी'), bin: 0 },
            { text: hi('नीमा'), bin: 0 },
            { text: hi('चप्पलें'), bin: 0 },
            { text: hi('तेल'), bin: 0 },
            { text: hi('गाय'), bin: 1 },
            { text: hi('नाव'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Add a bindi: match the two.', 'बिंदी लगाओ: जोड़ी मिलाओ।'), pairs: [0, 1, 2].map(i => ({ left: hi(nth(BINDI_WORDS, i).plain), right: hi(nth(WITH_BINDI, i)) })) },
        { prompt: bi('Add a bindi: match the two.', 'बिंदी लगाओ: जोड़ी मिलाओ।'), pairs: [...[3, 4].map(i => ({ left: hi(nth(BINDI_WORDS, i).plain), right: hi(nth(WITH_BINDI, i)) })), { left: hi('इतज़ार'), right: hi('इंतज़ार') }] },
        { prompt: bi('Join the letters and signs.', 'वर्ण और मात्रा जोड़ो।'), pairs: [0, 1, 4].map(i => ({ left: hi(plusParts(i)), right: hi(nth(MADE_WORDS, i)) })) },
        {
          prompt: bi('Match the word with what it does.', 'शब्द को उसके काम से मिलाओ।'),
          pairs: [
            { left: hi('ताला'), right: bi('Locks the door', 'दरवाज़ा बंद करता है') },
            { left: hi('चाबी'), right: bi('Opens the lock', 'ताला खोलती है') },
            { left: hi('बस'), right: bi('Carries many people', 'बहुत लोगों को ले जाती है') },
            { left: hi('घर'), right: bi('We live in it', 'हम इसमें रहते हैं') },
          ],
        },
        {
          prompt: bi('What happens at this time?', 'इस समय क्या होता है?'),
          pairs: [
            { left: hour(STORY.homeAt), right: bi('Neema comes home', 'नीमा घर आती है') },
            { left: hour(STORY.playAt), right: bi('She goes to play', 'वह खेलने जाती है') },
            { left: hour(STORY.playEndsAt), right: bi('Play is over', 'खेल खत्म') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Neema comes home at ___ o’clock.', 'नीमा ___ बजे स्कूल से लौटती है।'), options: [bi('two', 'दो'), bi('five', 'पाँच'), bi('six', 'छह')], answer: 0, why: bi('At two o’clock.', 'दो बजे।') },
        { sentence: bi('Dadi’s ___ hurt.', 'दादी के ___ में दर्द रहता है।'), options: [bi('knees', 'घुटनों'), bi('hands', 'हाथों')], answer: 0, why: bi('Her knees hurt, so she rubs oil.', 'घुटनों में दर्द है, इसलिए वे तेल मलती हैं।') },
        { sentence: bi('Neema brings Dadi’s ___.', 'नीमा दौड़कर दादी की ___ ले आई।'), options: [hi(STORY.brings), hi('किताब')], answer: 0, why: bi('Slippers, to go out and play.', 'चप्पलें, खेलने जाने के लिए।') },
        { sentence: hi(`अ आ इ ___ उ`), options: [hi(nextVowel('इ')), hi('ऊ'), hi('ए')], answer: 0, why: bi(`After इ comes ${nextVowel('इ')}.`, `इ के बाद ${nextVowel('इ')} आता है।`) },
        { sentence: hi(`ए ___ ओ औ`), options: [hi(nextVowel('ए')), hi('ई'), hi('अ')], answer: 0, why: bi(`After ए comes ${nextVowel('ए')}.`, `ए के बाद ${nextVowel('ए')} आता है।`) },
        { sentence: bi(`${BINDI_WORDS[4].plain} with a bindi is ___.`, `${BINDI_WORDS[4].plain} पर बिंदी लगाओ: ___`), options: [hi(nth(WITH_BINDI, 4)), hi('अगूंर')], answer: 0, why: bi(`The bindi sits on अ: ${nth(WITH_BINDI, 4)}.`, `बिंदी अ के ऊपर लगती है: ${nth(WITH_BINDI, 4)}।`) },
      ],
    },
  ],
};
