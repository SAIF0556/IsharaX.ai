/**
 * Chapter games for Class 2 Hindi, chapter 6: The Ant (चींटा). Book: Sarangi, bhsr106.pdf.
 * The song’s chain (bring this, make that), the girl ant’s visits, the market list, चींटा / चींटी and the jobs.
 * Nothing is sung or heard. Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c2-hindi-ch6-`. Test: __tests__/chapterGames/class2/hindi/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, thing } from '@/lineart/gen/figures';
import { dalBowl, stall } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, hi, nth } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { ANTS, BRING_MAKE, HE_SHE, isShe, jobLine, JOBS, MARKET, SHE_COMES } from '@/lineart/lessons/class2/hindi/ch6';

const join = (w: string) => akshars(w).join(' + ');
const pair = (i: number) => nth(BRING_MAKE, i);
const heShe = (w: string) => (isShe(w) ? 1 : 0);

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 6,
  topicId: 'class2.hindi.6',
  games: [
    {
      id: 'c2-hindi-ch6-match',
      kind: 'match',
      title: bi('Bring it, make it', 'ला और बना'),
      rounds: [
        { prompt: bi('What does the ant make from it?', 'चींटा इससे क्या बनाता है?'), pairs: BRING_MAKE.map(p => ({ left: hi(p.bring.hi), right: hi(p.make.hi) })) },
        {
          prompt: bi('How does चींटी come, and what does she do?', 'चींटी कैसे आती है और क्या करती है?'),
          pairs: [
            ...SHE_COMES.map(s => ({ left: hi(s.how.hi), right: bi(s.does.en, s.does.hi) })),
            { left: hi('धूप से'), right: bi('Is happy to see the house', 'घर देखकर खुश') },
          ],
        },
        { prompt: bi('Match the he word with the she word.', 'नर और मादा शब्दों की जोड़ी मिलाओ।'), pairs: HE_SHE.map(([he, she]) => ({ left: hi(he), right: hi(she) })) },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('गन्ना'), right: bi('Sugarcane', 'मीठा डंडा, जिससे शक्कर बने') },
            { left: hi('शरबत'), right: bi('A sweet drink', 'मीठा पेय') },
            { left: hi('दही'), right: bi('Curd', 'दूध से जमता है') },
          ],
        },
        {
          prompt: bi('Join the two halves of the sentence.', 'वाक्य के दोनों भाग मिलाओ।'),
          pairs: [
            { left: hi('चींटा गन्ने से'), right: hi('शक्कर बनाता है।') },
            { left: hi('चींटी घर देखकर'), right: hi('खुश हो जाती है।') },
            { left: hi('चींटा बाज़ार से'), right: hi('चावल लाता है।') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch6-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('The ant’s jobs, in the song’s order.', 'गीत के क्रम में चींटे के काम लगाओ।'), items: [0, 2, 5, 6].map(i => hi(nth(JOBS, i))) },
        { prompt: bi('From sugarcane to a drink: put in order.', 'गन्ने से शरबत तक: क्रम से लगाओ।'), items: [hi(pair(1).bring.hi), hi(pair(1).make.hi), hi(pair(2).make.hi)] },
        { prompt: bi('Put the parts in order to make शरबत.', 'शरबत बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars('शरबत').map(hi), why: bi(`${join('शरबत')} = शरबत.`, `${join('शरबत')} = शरबत।`) },
        { prompt: bi('Put the parts in order to make बाज़ार.', 'बाज़ार बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars('बाज़ार').map(hi), why: bi(`${join('बाज़ार')} = बाज़ार.`, `${join('बाज़ार')} = बाज़ार।`) },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: [hi('चींटे को'), hi('घर'), hi('बनाना है।')], why: bi(jobLine(nth(JOBS, 5)), jobLine(nth(JOBS, 5))) },
      ],
    },
    {
      id: 'c2-hindi-ch6-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('On the market list or not?', 'बाज़ार की सूची में है या नहीं?'),
          bins: [bi('On the list', 'सूची में'), bi('Not on it', 'सूची में नहीं')],
          items: [...MARKET.map(w => ({ text: hi(w), bin: 0 })), { text: hi('पतंग'), bin: 1 }, { text: hi('गेंद'), bin: 1 }],
        },
        {
          prompt: bi('A he word (ा) or a she word (ी)?', 'नर (ा) या मादा (ी)?'),
          bins: [bi('He (ा)', 'नर (ा)'), bi('She (ी)', 'मादा (ी)')],
          items: [ANTS.he, ANTS.she, 'घोड़ा', 'बकरी'].map(w => ({ text: hi(w), bin: heShe(w) })),
        },
        {
          prompt: bi('A he word (ा) or a she word (ी)?', 'नर (ा) या मादा (ी)?'),
          bins: [bi('He (ा)', 'नर (ा)'), bi('She (ी)', 'मादा (ी)')],
          items: ['लड़का', 'लड़की', 'बकरा', 'घोड़ी', 'मुर्गा', 'मुर्गी'].map(w => ({ text: hi(w), bin: heShe(w) })),
        },
        {
          prompt: bi('Do we eat it or drink it?', 'खाते हैं या पीते हैं?'),
          bins: [bi('Eat', 'खाते हैं'), bi('Drink', 'पीते हैं')],
          items: [
            { text: hi('रोटी'), bin: 0 },
            { text: hi('चावल'), bin: 0 },
            { text: hi('दही'), bin: 0 },
            { text: hi('शरबत'), bin: 1 },
            { text: hi('पानी'), bin: 1 },
            { text: hi('दूध'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does the ant bring it, or make it?', 'चींटा इसे लाता है या बनाता है?'),
          bins: [bi('Brings', 'लाता है'), bi('Makes', 'बनाता है')],
          items: [
            { text: hi(pair(0).bring.hi), bin: 0 },
            { text: hi(pair(1).bring.hi), bin: 0 },
            { text: hi(pair(0).make.hi), bin: 1 },
            { text: hi(pair(2).make.hi), bin: 1 },
            { text: hi('घर'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch6-quiz',
      kind: 'quiz',
      title: bi('चींटा: quiz', 'चींटा: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does the ant set from milk?', 'चींटा दूध से क्या जमाता है?'),
          options: [hi('शरबत'), hi(pair(0).make.hi), hi('शक्कर')],
          answer: 1,
          why: bi('Sweet-and-sour curd (दही).', 'खट्टा-मीठा दही।'),
          scene: picture(d => {
            glyph(d, dalBowl, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('Who comes hungry?', 'भूखी कौन आती है?'),
          options: [hi(ANTS.she), hi('बिल्ली'), hi('चिड़िया')],
          answer: 0,
          why: bi(`${ANTS.she}, the girl ant.`, `${ANTS.she} भूखी आती है।`),
          scene: picture(d => {
            animal(d, 'ant', { at: [160, 160], scale: 3 });
          }),
        },
        {
          question: bi('What does thirsty चींटी drink?', 'प्यासी चींटी क्या पीती है?'),
          options: [hi('चाय'), hi('दूध'), hi(SHE_COMES[1].what)],
          answer: 2,
          why: bi('The sharbat the ant made.', 'चींटे का बनाया शरबत।'),
        },
        {
          question: bi('Where does चींटी come in from, to the house?', 'चींटी घर में कहाँ से आती है?'),
          options: [bi('From the hot sun', 'धूप से'), bi('From the rain', 'बारिश से')],
          answer: 0,
          why: bi('She comes in from the sun and is happy.', 'वह धूप से आकर खुश हो जाती है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [90, 70], size: 40 });
            thing(d, 'hut', { at: [230, 196], size: 60 });
          }),
        },
        {
          question: bi('What does the ant bring from the market?', 'चींटा बाज़ार से क्या लाता है?'),
          options: [hi('पतंग'), hi(nth(MARKET, 1)), hi('खिलौना')],
          answer: 1,
          why: bi(`${MARKET.join(', ')}.`, `${MARKET.join(', ')}।`),
          scene: picture(d => {
            glyph(d, stall, { at: [160, 196], size: 80, standing: true });
          }),
        },
      ],
    },
    {
      id: 'c2-hindi-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The ant makes sugar from sugarcane.', 'चींटा गन्ने से शक्कर बनाता है।'), isTrue: pair(1).make.hi === 'शक्कर', why: bi('Yes: sugarcane gives sugar.', 'हाँ, गन्ने से शक्कर बनती है।') },
        { statement: bi('The ant makes curd from water.', 'चींटा पानी से दही जमाता है।'), isTrue: false, why: bi('He sets curd from milk.', 'दही दूध से जमता है।') },
        { statement: bi('चींटी comes thirsty and drinks the sharbat.', 'चींटी प्यासी आती है और शरबत पी जाती है।'), isTrue: true, why: bi('She drinks it quickly.', 'वह झटपट पी जाती है।') },
        { statement: bi('The market list has rice on it.', 'बाज़ार की सूची में चावल है।'), isTrue: (MARKET as readonly string[]).includes('चावल'), why: bi(`${MARKET.join(', ')}.`, `${MARKET.join(', ')}।`) },
        { statement: bi('चींटी is sad to see the house.', 'चींटी घर देखकर दुखी हो जाती है।'), isTrue: false, why: bi('She is happy.', 'वह खुश हो जाती है।') },
        { statement: bi('लड़की is a she word.', 'लड़की मादा शब्द है।'), isTrue: isShe('लड़की'), why: bi('It ends with ी.', 'इसके अंत में ी है।') },
      ],
    },
    {
      id: 'c2-hindi-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The ant sets ___ from milk.', 'चींटा दूध से ___ जमाता है।'), options: [hi(pair(0).make.hi), hi('शरबत')], answer: 0, why: bi('Curd (दही).', 'दही।') },
        { sentence: bi('चींटी comes ___ and eats the sugar.', 'चींटी ___ आएगी और शक्कर खा जाएगी।'), options: [hi(SHE_COMES[1].how.hi), hi(SHE_COMES[0].how.hi)], answer: 1, why: bi('Hungry (भूखी): she eats.', 'भूखी होगी तो खाएगी।') },
        { sentence: bi('Go quickly, come back ___!', 'झटपट जा, झटपट ___!'), options: [hi('आ'), hi('सो'), hi('बैठ')], answer: 0, why: bi('Go quickly, come quickly.', 'झटपट जा, झटपट आ।') },
        { sentence: bi('The girl ant is called ___.', 'मादा चींटे को ___ कहते हैं।'), options: [hi(ANTS.he), hi(ANTS.she)], answer: 1, why: bi(`${ANTS.she} ends with ी.`, `${ANTS.she} के अंत में ी है।`) },
        { sentence: hi('घोड़ा, ___'), options: [hi('घोड़ी'), hi('घोड़े')], answer: 0, why: bi('घोड़ा (he), घोड़ी (she).', 'घोड़ा नर है, घोड़ी मादा।') },
      ],
    },
  ],
};
