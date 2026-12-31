/**
 * Chapter games for Class 2 Hindi, chapter 4: Mother (माँ). Book: Sarangi, bhsr104.pdf.
 * The poem’s meaning (never recited), the chandrabindu and the book’s picture words. Hindi words being learnt stay in
 * Hindi in both fields; the English explains. Game ids start with `c2-hindi-ch4-`.
 * Test: __tests__/chapterGames/class2/hindi/ch4.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { bamboo, eyeFront, misri, snake } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, CHANDRABINDU, hi, nth, partsWith } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { CHANDRA_WORDS, POEM, WITH_CHANDRA } from '@/lineart/lessons/class2/hindi/ch4';

const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');
const hasChandra = (w: string) => partsWith(w, CHANDRABINDU).length > 0;
const gift = (i: number) => nth(POEM.fromHer, i);
const kind = (i: number) => nth(POEM.kindWords, i);

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 4,
  topicId: 'class2.hindi.4',
  games: [
    {
      id: 'c2-hindi-ch4-poem-quiz',
      kind: 'quiz',
      title: bi('माँ: quiz', 'माँ: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Whom is the poem about?', 'यह कविता किसके बारे में है?'),
          options: [hi('माँ'), hi('पापा'), hi('दादी')],
          answer: 0,
          why: bi('The child talks to Maa.', 'बच्चा माँ से बात करता है।'),
        },
        {
          question: bi('Maa is sweet like what?', 'माँ किसके जैसी मीठी है?'),
          options: [hi('नमक'), hi(POEM.sweetAs), hi('मिर्च')],
          answer: 1,
          why: bi('Like misri, lumps of crystal sugar.', 'मिसरी जैसी। मिसरी चीनी के डले होते हैं।'),
          scene: picture(d => {
            glyph(d, misri, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi(`What does ${gift(2).hi} mean?`, `${gift(2).hi} का अर्थ क्या है?`),
          options: [bi('Courage', 'हिम्मत'), bi('Sleep', 'नींद'), bi('Fear', 'डर')],
          answer: 0,
          why: bi(`${gift(2).hi} is courage: trying without fear.`, `${gift(2).hi} यानी हिम्मत, बिना डरे कुछ करना।`),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi(nth(WITH_CHANDRA, 2)), hi(nth(WITH_CHANDRA, 0)), hi(nth(WITH_CHANDRA, 4))],
          answer: 1,
          why: bi(`An eye: ${WITH_CHANDRA[0]}.`, `यह ${WITH_CHANDRA[0]} है।`),
          scene: picture(d => {
            glyph(d, eyeFront, { at: [160, 110], size: 80 });
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [hi(nth(WITH_CHANDRA, 1)), hi(nth(WITH_CHANDRA, 3)), hi(nth(WITH_CHANDRA, 4))],
          answer: 2,
          why: bi(`A snake: ${WITH_CHANDRA[4]}.`, `यह ${WITH_CHANDRA[4]} है।`),
          scene: picture(d => {
            glyph(d, snake, { at: [150, 110], size: 90 });
          }),
        },
        {
          question: bi('A flute is made from this. What is it?', 'इससे बाँसुरी बनती है। यह क्या है?'),
          options: [hi(nth(WITH_CHANDRA, 1)), hi(nth(WITH_CHANDRA, 2))],
          answer: 0,
          why: bi(`Bamboo: ${WITH_CHANDRA[1]}.`, `यह ${WITH_CHANDRA[1]} है।`),
          scene: picture(d => {
            glyph(d, bamboo, { at: [110, 200], size: 80, standing: true });
            thing(d, 'flute', { at: [230, 110], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c2-hindi-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('In the poem, Maa is sweet like misri.', 'कविता में माँ मिसरी जैसी मीठी है।'), isTrue: true, why: bi('Yes, like misri.', 'हाँ, मिसरी जैसी।') },
        { statement: bi('The poem is about Papa.', 'यह कविता पापा के बारे में है।'), isTrue: false, why: bi('It is about Maa.', 'यह कविता माँ के बारे में है।') },
        { statement: bi('मा + ँ = माँ', 'मा + ँ = माँ'), isTrue: `मा${CHANDRABINDU}` === 'माँ', why: bi('The chandrabindu makes मा into माँ.', 'चंद्रबिंदु लगाने से मा, माँ बन जाता है।') },
        { statement: bi(`${WITH_CHANDRA[2]} has a chandrabindu.`, `${WITH_CHANDRA[2]} में चंद्रबिंदु है।`), isTrue: hasChandra(nth(WITH_CHANDRA, 2)), why: bi('It sits on दाँ.', 'दाँ के ऊपर चंद्रबिंदु है।') },
        { statement: bi('The word नाक has a chandrabindu.', 'नाक में चंद्रबिंदु है।'), isTrue: hasChandra('नाक'), why: bi('नाक has no chandrabindu.', 'नाक में चंद्रबिंदु नहीं है।') },
        { statement: bi('The child gets courage from Maa.', 'बच्चे को माँ से साहस मिलता है।'), isTrue: true, why: bi('Energy, light, courage and trust.', 'जोश, प्रकाश, साहस और विश्वास।') },
      ],
    },
    {
      id: 'c2-hindi-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [0, 1, 2, 4].map(i => ({ left: hi(nth(WITH_CHANDRA, i)), right: bi(nth(CHANDRA_WORDS, i).en, `${nth(CHANDRA_WORDS, i).en} (${nth(WITH_CHANDRA, i)})`) })),
        },
        {
          prompt: bi('What comes from Maa? Match the meaning.', 'माँ से क्या मिलता है? अर्थ मिलाओ।'),
          pairs: POEM.fromHer.map(f => ({ left: hi(f.hi), right: bi(f.en, `${f.en} (${f.hi})`) })),
        },
        {
          prompt: bi('Add the chandrabindu.', 'चंद्रबिंदु लगाओ।'),
          pairs: [{ left: hi('मा'), right: hi('माँ') }, ...[0, 2, 4].map(i => ({ left: hi(nth(CHANDRA_WORDS, i).plain), right: hi(nth(WITH_CHANDRA, i)) }))],
        },
        {
          prompt: bi('Join the two parts of the poem’s words.', 'कविता के शब्दों के दोनों भाग जोड़ो।'),
          pairs: [
            { left: hi('भोली-'), right: hi('भाली') },
            { left: hi('दिल से'), right: hi('सच्ची') },
            { left: hi('जग से'), right: hi('न्यारी') },
          ],
        },
        {
          prompt: bi('Join the two halves of the sentence.', 'वाक्य के दोनों भाग मिलाओ।'),
          pairs: [
            { left: hi('माँ मिसरी जैसी'), right: hi('मीठी है।') },
            { left: hi('बाँस से'), right: hi('बाँसुरी बनती है।') },
            { left: hi('साँप ज़मीन पर'), right: hi('रेंगता है।') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch4-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Has a chandrabindu (ँ) or not?', 'चंद्रबिंदु (ँ) है या नहीं?'),
          bins: [bi('With ँ', 'ँ वाले'), bi('Without ँ', 'बिना ँ के')],
          items: ['माँ', 'आँख', 'मा', 'नाक'].map(w => ({ text: hi(w), bin: hasChandra(w) ? 0 : 1 })),
        },
        {
          prompt: bi('Has a chandrabindu (ँ) or not?', 'चंद्रबिंदु (ँ) है या नहीं?'),
          bins: [bi('With ँ', 'ँ वाले'), bi('Without ँ', 'बिना ँ के')],
          items: ['दाँत', 'बाँस', 'साँप', 'कान', 'हाथ'].map(w => ({ text: hi(w), bin: hasChandra(w) ? 0 : 1 })),
        },
        {
          prompt: bi('A part of the body, or not?', 'शरीर का अंग है या नहीं?'),
          bins: [bi('Body part', 'शरीर का अंग'), bi('Not', 'अंग नहीं')],
          items: [
            { text: hi('आँख'), bin: 0 },
            { text: hi('दाँत'), bin: 0 },
            { text: hi('बाँस'), bin: 1 },
            { text: hi('बाँसुरी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does Maa give it to the child in the poem?', 'कविता में क्या यह बच्चे को माँ से मिलता है?'),
          bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          items: [
            { text: hi(gift(0).hi), bin: 0 },
            { text: hi(gift(1).hi), bin: 0 },
            { text: hi(gift(3).hi), bin: 0 },
            { text: hi('डर'), bin: 1 },
            { text: hi('गुस्सा'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it in the poem?', 'क्या यह कविता में है?'),
          bins: [bi('In the poem', 'कविता में'), bi('Not in it', 'कविता में नहीं')],
          items: [
            { text: hi(kind(0)), bin: 0 },
            { text: hi(kind(1)), bin: 0 },
            { text: hi(POEM.sweetAs), bin: 0 },
            { text: hi('खट्टी-खट्टी'), bin: 1 },
            { text: hi('लड्डू'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('मा + ँ = ___'), options: [hi('मा'), hi('माँ')], answer: 1, why: bi('The chandrabindu makes माँ.', 'चंद्रबिंदु से माँ बनता है।') },
        { sentence: bi('Maa is sweet like ___.', 'माँ ___ जैसी मीठी है।'), options: [hi(POEM.sweetAs), hi('नमक')], answer: 0, why: bi('Like misri.', 'मिसरी जैसी।') },
        { sentence: bi(`From Maa comes my ___ (courage).`, 'माँ से मुझमें ___ आता है।'), options: [hi(gift(2).hi), hi('डर')], answer: 0, why: bi(`${gift(2).hi} is courage.`, `${gift(2).hi} यानी हिम्मत।`) },
        { sentence: bi('Maa is true ___ (at heart).', 'माँ ___ सच्ची है।'), options: [hi('दिल से'), hi('जग से'), hi('मन से')], answer: 0, why: bi(`The poem says ${kind(2)}.`, `कविता में "${kind(2)}" आया है।`) },
        {
          sentence: bi('A flute is made from ___.', '___ से बाँसुरी बनती है।'),
          options: [hi(nth(WITH_CHANDRA, 2)), hi(nth(WITH_CHANDRA, 1))],
          answer: 1,
          why: bi(`From ${WITH_CHANDRA[1]} (bamboo).`, `${WITH_CHANDRA[1]} से।`),
        },
      ],
    },
    {
      id: 'c2-hindi-ch4-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Put the parts in order to make बाँसुरी.', 'बाँसुरी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('बाँसुरी'), why: bi(`${join('बाँसुरी')} = बाँसुरी.`, `${join('बाँसुरी')} = बाँसुरी।`) },
        { prompt: bi('Put the parts in order to make प्रकाश.', 'प्रकाश बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('प्रकाश'), why: bi(`${join('प्रकाश')} = प्रकाश.`, `${join('प्रकाश')} = प्रकाश।`) },
        { prompt: bi('Put the parts in order to make मिसरी.', 'मिसरी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('मिसरी'), why: bi(`${join('मिसरी')} = मिसरी.`, `${join('मिसरी')} = मिसरी।`) },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: [hi('माँ'), hi('मिसरी जैसी'), hi('मीठी है।')] },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: [hi('बाँस से'), hi('बाँसुरी'), hi('बनती है।')] },
      ],
    },
  ],
};
