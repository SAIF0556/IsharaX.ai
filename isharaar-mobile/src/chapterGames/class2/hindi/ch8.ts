/**
 * Chapter games for Class 2 Hindi, chapter 8: Three Friends (तीन दोस्त). Book: Sarangi, bhsr108.pdf.
 * Colour WORDS through things a child knows (never by showing a colour), the three mixes, the ा sign, and the nature
 * poster’s words. Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c2-hindi-ch8-`. Test: __tests__/chapterGames/class2/hindi/ch8.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { brinjal } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, hi, nth } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { BLUE_THINGS, FIRST, hasAa, MIXES, mixOf, RED_THINGS } from '@/lineart/lessons/class2/hindi/ch8';

const join = (w: string) => akshars(w).join(' + ');
const first = (i: number) => nth(FIRST, i).name;
const plus = (a: number, c: number) => `${first(a)} + ${first(c)}`;

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 8,
  topicId: 'class2.hindi.8',
  games: [
    {
      id: 'c2-hindi-ch8-match',
      kind: 'match',
      title: bi('Match the colours', 'रंगों की जोड़ी'),
      rounds: [
        { prompt: bi('Two colours make which new colour?', 'दो रंग मिलकर कौन-सा नया रंग बनाते हैं?'), pairs: MIXES.map(m => ({ left: hi(plus(m.a, m.b)), right: hi(m.makes) })) },
        {
          prompt: bi('What colour is it?', 'यह किस रंग का होता है?'),
          pairs: [
            { left: hi('टमाटर'), right: hi(first(0)) },
            { left: hi('सूरज'), right: hi(first(1)) },
            { left: hi('आसमान'), right: hi(first(2)) },
            { left: hi('पत्ता'), right: hi(mixOf(1, 2)) },
          ],
        },
        { prompt: bi('Which thing has this colour?', 'यह रंग किस चीज़ का है?'), pairs: MIXES.map(m => ({ left: hi(m.makes), right: hi(m.thing) })) },
        {
          prompt: bi('Match the poster word with its meaning.', 'चित्र के शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('माली'), right: bi('Gardener', 'बगीचे की देखभाल करने वाला') },
            { left: hi('केंचुआ'), right: bi('Earthworm', 'मिट्टी में रहने वाला जीव') },
            { left: hi('भँवरा'), right: bi('Bumblebee', 'फूलों पर उड़ने वाला कीट') },
            { left: hi('इल्ली'), right: bi('Caterpillar', 'पत्ते खाने वाला कीड़ा') },
          ],
        },
        {
          prompt: bi('Join the two halves of the sentence.', 'वाक्य के दोनों भाग मिलाओ।'),
          pairs: [
            { left: hi('लाल और पीला मिले,'), right: hi('नारंगी बना।') },
            { left: hi('पीला और नीला मिले,'), right: hi('हरा बना।') },
            { left: hi('लाल और नीला मिले,'), right: hi('बैंगनी बना।') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch8-story-quiz',
      kind: 'quiz',
      title: bi('तीन दोस्त: quiz', 'तीन दोस्त: प्रश्न'),
      intro: bi('Read and choose one answer.', 'पढ़ो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Long ago, how many colours were there?', 'बहुत पहले कितने रंग थे?'),
          options: [hi('2'), hi(`${FIRST.length}`), hi('6')],
          answer: 1,
          why: bi(`Only three: ${FIRST.map(f => f.name).join(', ')}.`, `बस तीन: ${FIRST.map(f => f.name).join(', ')}।`),
        },
        {
          question: bi('Which colour made the sun shine?', 'किस रंग ने सूरज को चमकाया?'),
          options: [hi(first(1)), hi(first(2)), hi(first(0))],
          answer: 0,
          why: bi(`${first(1)} made the sun bright.`, `${first(1)} रंग ने।`),
          scene: picture(d => {
            thing(d, 'sun', { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi(`${plus(1, 2)} = ?`, `${plus(1, 2)} = ?`),
          options: [hi(mixOf(0, 1)), hi(mixOf(0, 2)), hi(mixOf(1, 2))],
          answer: 2,
          why: bi(`Yellow and blue make ${mixOf(1, 2)}, like a leaf.`, `पीला और नीला मिलकर ${mixOf(1, 2)} बनता है।`),
          scene: picture(d => {
            thing(d, 'leaf', { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('बैंगनी takes its name from which vegetable?', 'बैंगनी नाम किस सब्ज़ी से बना है?'),
          options: [hi('आलू'), hi('बैंगन'), hi('टमाटर')],
          answer: 1,
          why: bi('From बैंगन (brinjal).', 'बैंगन से।'),
          scene: picture(d => {
            glyph(d, brinjal, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('In the story, what colour were the sky and the sea?', 'कहानी में आसमान और समुंदर किस रंग के थे?'),
          options: [hi(first(2)), hi(first(0))],
          answer: 0,
          why: bi(`${BLUE_THINGS.join(', ')}: all ${first(2)}.`, `${BLUE_THINGS.join(', ')}, सब ${first(2)}।`),
        },
      ],
    },
    {
      id: 'c2-hindi-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The three colours were best friends.', 'तीनों रंग पक्के दोस्त थे।'), isTrue: true, why: bi('Yes, and they wanted more friends.', 'हाँ, और उन्हें और दोस्त चाहिए थे।') },
        { statement: bi('In the story, the tomato was नीला.', 'कहानी में टमाटर नीला था।'), isTrue: false, why: bi(`Tomatoes were ${first(0)}.`, `टमाटर ${first(0)} था।`) },
        { statement: bi(`${plus(0, 2)} = ${mixOf(0, 2)}`, `${plus(0, 2)} = ${mixOf(0, 2)}`), isTrue: true, why: bi(`Red and blue make ${mixOf(0, 2)}.`, `लाल और नीला मिलकर ${mixOf(0, 2)} बनता है।`) },
        { statement: bi(`${plus(0, 1)} = हरा`, `${plus(0, 1)} = हरा`), isTrue: mixOf(0, 1) === 'हरा', why: bi(`Red and yellow make ${mixOf(0, 1)}.`, `लाल और पीला मिलकर ${mixOf(0, 1)} बनता है।`) },
        { statement: bi('The word हरा has the ा sign.', 'हरा में ‘आ’ की मात्रा है।'), isTrue: hasAa('हरा'), why: bi('हरा: ह + र + ा.', 'हरा में ा है।') },
        { statement: bi('The word बैंगनी has the ा sign.', 'बैंगनी में ‘आ’ की मात्रा है।'), isTrue: hasAa('बैंगनी'), why: bi('बैंगनी has no ा.', 'बैंगनी में ा नहीं है।') },
      ],
    },
    {
      id: 'c2-hindi-ch8-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Has the ा sign or not?', '‘आ’ की मात्रा है या नहीं?'),
          bins: [bi('With ा', 'ा वाले'), bi('Without ा', 'बिना ा के')],
          items: ['लाल', 'पीला', 'हरा', 'बैंगनी', 'सफ़ेद'].map(w => ({ text: hi(w), bin: hasAa(w) ? 0 : 1 })),
        },
        {
          prompt: bi('Has the ा sign or not?', '‘आ’ की मात्रा है या नहीं?'),
          bins: [bi('With ा', 'ा वाले'), bi('Without ा', 'बिना ा के')],
          items: ['केला', 'माली', 'गुलाब', 'इल्ली', 'बीज', 'मिट्टी'].map(w => ({ text: hi(w), bin: hasAa(w) ? 0 : 1 })),
        },
        {
          prompt: bi('Red things or blue things in the story?', 'कहानी में लाल चीज़ें या नीली चीज़ें?'),
          bins: [bi('लाल', 'लाल'), bi('नीला', 'नीला')],
          items: [...RED_THINGS.slice(0, 3).map(w => ({ text: hi(w), bin: 0 })), ...BLUE_THINGS.map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('One of the first three, or a new friend?', 'पुराने तीन रंग या नए दोस्त?'),
          bins: [bi('First three', 'पुराने तीन'), bi('New friends', 'नए दोस्त')],
          items: [...FIRST.map(f => ({ text: hi(f.name), bin: 0 })), ...MIXES.map(m => ({ text: hi(m.makes), bin: 1 }))],
        },
        {
          prompt: bi('An animal, or a plant?', 'जीव-जंतु या पेड़-पौधा?'),
          bins: [bi('Animal', 'जीव-जंतु'), bi('Plant', 'पेड़-पौधा')],
          items: [
            { text: hi('इल्ली'), bin: 0 },
            { text: hi('भँवरा'), bin: 0 },
            { text: hi('केंचुआ'), bin: 0 },
            { text: hi('गुलाब'), bin: 1 },
            { text: hi('सूरजमुखी'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi(`${plus(0, 1)} = ___`), options: [hi(mixOf(0, 1)), hi(mixOf(1, 2))], answer: 0, why: bi(`${mixOf(0, 1)}.`, `${mixOf(0, 1)}।`) },
        { sentence: hi(`${plus(1, 2)} = ___`), options: [hi(mixOf(0, 2)), hi(mixOf(1, 2))], answer: 1, why: bi(`${mixOf(1, 2)}.`, `${mixOf(1, 2)}।`) },
        { sentence: bi('The sun was ___.', 'सूरज ___ था।'), options: [hi(first(1)), hi(first(2))], answer: 0, why: bi(`${first(1)} made it shine.`, `सूरज ${first(1)} था।`) },
        { sentence: bi('The sky was ___.', 'आसमान ___ था।'), options: [hi(first(0)), hi(first(2)), hi(first(1))], answer: 1, why: bi(`The sky was ${first(2)}.`, `आसमान ${first(2)} था।`) },
        { sentence: bi('The ___ digs the soil.', '___ मिट्टी खोदता है।'), options: [hi('माली'), hi('भँवरा')], answer: 0, why: bi('The gardener (माली).', 'माली।') },
      ],
    },
    {
      id: 'c2-hindi-ch8-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('What happened first? Put it in order.', 'पहले क्या हुआ? क्रम से लगाओ।'),
          items: [bi('Only three colours', 'बस तीन रंग थे'), bi('They want friends', 'दोस्त चाहिए'), bi('They set off', 'वे निकल पड़े'), bi('New colours come', 'नए रंग मिले')],
        },
        { prompt: bi('Put the parts in order to make नारंगी.', 'नारंगी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars('नारंगी').map(hi), why: bi(`${join('नारंगी')} = नारंगी.`, `${join('नारंगी')} = नारंगी।`) },
        { prompt: bi('Put the parts in order to make बैंगनी.', 'बैंगनी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars('बैंगनी').map(hi), why: bi(`${join('बैंगनी')} = बैंगनी.`, `${join('बैंगनी')} = बैंगनी।`) },
        { prompt: bi('Put the parts in order to make तरबूज़.', 'तरबूज़ बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars('तरबूज़').map(hi), why: bi(`${join('तरबूज़')} = तरबूज़.`, `${join('तरबूज़')} = तरबूज़।`) },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: [hi('लाल और नीला'), hi('मिले, तो'), hi('बैंगनी बना।')] },
      ],
    },
  ],
};
