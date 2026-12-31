/**
 * Chapter games for Class 2 Hindi, chapter 9: A Colourful World (दुनिया रंग-बिरंगी). Book: Sarangi, bhsr109.pdf.
 * Which things the poem calls नीला, पीला, लाल and हरा (words, never shown colours), our own examples, and the book’s
 * odd-one-out sets. Hindi words being learnt stay in Hindi in both fields; the English explains.
 * Game ids start with `c2-hindi-ch9-`. Test: __tests__/chapterGames/class2/hindi/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { mango, peacockFeather, spinach } from '@/lineart/gen/class2/hindi/ch1to9-glyphs';
import { akshars, hi, nth } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { colourOf, COLOURS, ODD_SETS } from '@/lineart/lessons/class2/hindi/ch9';

const name = (i: number) => nth(COLOURS, i).name;
const thingOf = (i: number, k: number) => nth(nth(COLOURS, i).things, k);
const join = (w: string) => akshars(w).join(' + ');
const odd = (k: number) => {
  const s = nth(ODD_SETS, k);
  return nth(s.words, s.odd);
};

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 9,
  topicId: 'class2.hindi.9',
  games: [
    {
      id: 'c2-hindi-ch9-colour-sort',
      kind: 'sort',
      title: bi('Sort by the poem’s colours', 'कविता के रंगों से छाँटो'),
      rounds: [
        {
          prompt: bi('नीला or पीला in the poem?', 'कविता में नीला या पीला?'),
          bins: [hi(name(0)), hi(name(1))],
          items: [thingOf(0, 0), thingOf(0, 2), thingOf(1, 0), thingOf(1, 1), thingOf(1, 3)].map(w => ({ text: hi(w), bin: colourOf(w) === name(0) ? 0 : 1 })),
        },
        {
          prompt: bi('लाल or हरा in the poem?', 'कविता में लाल या हरा?'),
          bins: [hi(name(2)), hi(name(3))],
          items: [thingOf(2, 0), thingOf(2, 1), thingOf(2, 3), thingOf(3, 0), thingOf(3, 1), thingOf(3, 2)].map(w => ({ text: hi(w), bin: colourOf(w) === name(2) ? 0 : 1 })),
        },
        {
          prompt: bi('पीला or हरा in the poem?', 'कविता में पीला या हरा?'),
          bins: [hi(name(1)), hi(name(3))],
          items: [thingOf(1, 2), thingOf(1, 4), thingOf(3, 3), thingOf(3, 4), thingOf(1, 0)].map(w => ({ text: hi(w), bin: colourOf(w) === name(1) ? 0 : 1 })),
        },
        {
          prompt: bi('नीला or लाल in the poem?', 'कविता में नीला या लाल?'),
          bins: [hi(name(0)), hi(name(2))],
          items: [thingOf(0, 1), thingOf(0, 3), thingOf(2, 2), thingOf(2, 4), thingOf(2, 0)].map(w => ({ text: hi(w), bin: colourOf(w) === name(0) ? 0 : 1 })),
        },
        {
          prompt: bi('Fruit or vegetable?', 'फल या सब्ज़ी?'),
          bins: [bi('Fruit', 'फल'), bi('Vegetable', 'सब्ज़ी')],
          items: [
            { text: hi('आम'), bin: 0 },
            { text: hi('सेब'), bin: 0 },
            { text: hi('केला'), bin: 0 },
            { text: hi('पालक'), bin: 1 },
            { text: hi('मटर'), bin: 1 },
            { text: hi('बंदगोभी'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch9-match',
      kind: 'match',
      title: bi('Match the colour', 'रंग मिलाओ'),
      rounds: [
        { prompt: bi('Match each thing with its colour in the poem.', 'हर चीज़ को कविता में उसके रंग से मिलाओ।'), pairs: [0, 1, 2, 3].map(i => ({ left: hi(thingOf(i, 0)), right: hi(name(i)) })) },
        { prompt: bi('Match each thing with its colour in the poem.', 'हर चीज़ को कविता में उसके रंग से मिलाओ।'), pairs: [0, 1, 2, 3].map(i => ({ left: hi(thingOf(i, 2)), right: hi(name(i)) })) },
        { prompt: bi('Match each thing with its colour in the poem.', 'हर चीज़ को कविता में उसके रंग से मिलाओ।'), pairs: [0, 1, 2, 3].map(i => ({ left: hi(thingOf(i, 3)), right: hi(name(i)) })) },
        {
          prompt: bi('Match the Hindi word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('सागर'), right: bi('Sea', 'समुंदर') },
            { left: hi('पंछी'), right: bi('Bird', 'चिड़िया') },
            { left: hi('आकाश'), right: bi('Sky', 'आसमान') },
            { left: hi('खुशबूदार'), right: bi('Sweet-smelling', 'अच्छी गंध वाला') },
          ],
        },
        {
          prompt: bi('Match the odd one out with its group.', 'बेमेल शब्द को उसके समूह से मिलाओ।'),
          pairs: [
            { left: hi('चूहा, बिल्ली, कुत्ता'), right: hi(odd(0)) },
            { left: hi('दरवाज़ा, खिड़की, छत'), right: hi(odd(1)) },
            { left: hi('चादर, तकिया, गद्दी'), right: hi(odd(2)) },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch9-quiz',
      kind: 'quiz',
      title: bi('दुनिया रंग-बिरंगी: quiz', 'दुनिया रंग-बिरंगी: प्रश्न'),
      intro: bi('Read and choose one answer.', 'पढ़ो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The poem says a peacock’s feathers are…', 'कविता में मोर के पंख किस रंग के हैं?'),
          options: [hi(name(0)), hi(name(2)), hi(name(1))],
          answer: 0,
          why: bi(`${name(0)}, like the sky.`, `${name(0)}, आकाश जैसे।`),
          scene: picture(d => {
            glyph(d, peacockFeather, { at: [160, 110], size: 80 });
          }),
        },
        {
          question: bi('A ripe mango in the poem is…', 'कविता में पका आम किस रंग का है?'),
          options: [hi(name(3)), hi(name(1))],
          answer: 1,
          why: bi(`A ripe mango is ${name(1)}.`, `पका आम ${name(1)} है।`),
          scene: picture(d => {
            glyph(d, mango, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('Spinach (पालक) in the poem is…', 'कविता में पालक किस रंग का है?'),
          options: [hi(name(2)), hi(name(0)), hi(name(3))],
          answer: 2,
          why: bi(`Spinach is ${name(3)}.`, `पालक ${name(3)} है।`),
          scene: picture(d => {
            glyph(d, spinach, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('Which funny thing does the poem call लाल?', 'कविता में कौन-सी मज़ेदार चीज़ लाल है?'),
          options: [hi('नाक पर फुंसी'), hi('लाल टोपी'), hi('लाल पतंग')],
          answer: 0,
          why: bi('A pimple on my nose!', 'मेरी नाक पर फुंसी!'),
        },
        {
          question: bi('Which is the odd one out: साइकिल, कार, रास्ता, रेल?', 'बेमेल कौन: साइकिल, कार, रास्ता, रेल?'),
          options: [hi('कार'), hi(odd(3)), hi('रेल')],
          answer: 1,
          why: bi(nth(ODD_SETS, 3).why.en, nth(ODD_SETS, 3).why.hi),
        },
        {
          question: bi('Which is NOT in the poem as पीला?', 'कविता में कौन-सी चीज़ पीली नहीं बताई गई?'),
          options: [hi('हल्दी'), hi(thingOf(1, 3)), hi(thingOf(1, 0))],
          answer: 0,
          why: bi('Turmeric is yellow too, but the poem does not name it.', 'हल्दी भी पीली है, पर कविता में नहीं है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [160, 110], size: 50 });
          }),
        },
      ],
    },
    {
      id: 'c2-hindi-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('In the poem, the open sky is नीला.', 'कविता में खुला आकाश नीला है।'), isTrue: colourOf(thingOf(0, 0)) === 'नीला', why: bi('Yes: the sky is the first नीला thing.', 'हाँ, आकाश नीला है।') },
        { statement: bi('In the poem, grass is लाल.', 'कविता में घास लाल है।'), isTrue: colourOf('घास') === 'लाल', why: bi(`Grass is ${colourOf('घास')}.`, `घास ${colourOf('घास')} है।`) },
        { statement: bi('In the poem, a lemon is पीला.', 'कविता में नींबू पीला है।'), isTrue: colourOf('नींबू') === 'पीला', why: bi('Yes, the lemon is पीला.', 'हाँ, नींबू पीला है।') },
        { statement: bi('In the poem, a rose is हरा.', 'कविता में गुलाब हरा है।'), isTrue: colourOf('गुलाब') === 'हरा', why: bi(`The rose is ${colourOf('गुलाब')}.`, `गुलाब ${colourOf('गुलाब')} है।`) },
        { statement: bi('लड्डू is the odd one among दूध, पानी, लड्डू, छाछ.', 'दूध, पानी, लड्डू, छाछ में लड्डू बेमेल है।'), isTrue: odd(4) === 'लड्डू', why: bi(nth(ODD_SETS, 4).why.en, nth(ODD_SETS, 4).why.hi) },
        { statement: bi('घर is the odd one among चादर, घर, तकिया, गद्दी.', 'चादर, घर, तकिया, गद्दी में घर बेमेल है।'), isTrue: odd(2) === 'घर', why: bi(nth(ODD_SETS, 2).why.en, nth(ODD_SETS, 2).why.hi) },
      ],
    },
    {
      id: 'c2-hindi-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('नीला! जैसे खुला ___ है।'), options: [hi('आकाश'), hi('आम')], answer: 0, why: bi('The open sky.', 'खुला आकाश।') },
        { sentence: hi('पीला! जैसे पका ___ है।'), options: [hi('टमाटर'), hi('आम')], answer: 1, why: bi('A ripe mango.', 'पका आम।') },
        { sentence: hi('लाल! जैसे फलों में ___ है।'), options: [hi('सेब'), hi('मटर'), hi('केला')], answer: 0, why: bi('An apple.', 'सेब।') },
        { sentence: hi('हरा! जैसे हरी-हरी ___ है।'), options: [hi('घास'), hi('चेरी')], answer: 0, why: bi('Green grass.', 'हरी घास।') },
        { sentence: bi('A fish lives in ___.', 'मछली ___ में रहती है।'), options: [hi('पानी'), hi('पेड़')], answer: 0, why: bi('In water; that is why it is the odd one.', 'पानी में; इसलिए वह बेमेल है।') },
      ],
    },
    {
      id: 'c2-hindi-ch9-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Put the poem’s colours in the order they come.', 'कविता में रंग जिस क्रम में आते हैं, लगाओ।'), items: COLOURS.map(c => hi(c.name)) },
        { prompt: bi('Put the parts in order to make पालक.', 'पालक बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars('पालक').map(hi), why: bi(`${join('पालक')} = पालक.`, `${join('पालक')} = पालक।`) },
        { prompt: bi('Put the parts in order to make बंदगोभी.', 'बंदगोभी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars('बंदगोभी').map(hi), why: bi(`${join('बंदगोभी')} = बंदगोभी.`, `${join('बंदगोभी')} = बंदगोभी।`) },
        { prompt: bi('Put the parts in order to make गुलाब.', 'गुलाब बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars('गुलाब').map(hi), why: bi(`${join('गुलाब')} = गुलाब.`, `${join('गुलाब')} = गुलाब।`) },
        { prompt: bi('Make the line.', 'पंक्ति बनाओ।'), items: [hi('हरा!'), hi('जैसे'), hi('पालक है।')] },
      ],
    },
  ],
};
