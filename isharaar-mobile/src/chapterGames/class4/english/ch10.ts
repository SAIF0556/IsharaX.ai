/**
 * Chapter games for Class 4 English (Santoor), chapter 10: The Swing.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { GARDEN, GROWING, NOUN_VERB, RHYMES, swing, V_WORDS, W_WORDS } from '@/lineart/lessons/class4/english/ch10';

const swinging = picture(d => {
  d.line([100, 20], [220, 20], { stroke: 4 });
  swing(d, [160, 20], 120, -15);
});

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 10,
  topicId: 'class4.english.10',
  games: [
    {
      id: 'c4-english-ch10-poem-quiz',
      kind: 'quiz',
      title: bi('The poem: up in a swing', 'कविता: झूले पर ऊपर'),
      intro: bi('Think about the child on the swing.', 'झूले पर बैठे बच्चे के बारे में सोचो।'),
      rounds: [
        { question: bi('How does the child feel about swinging?', 'बच्चे को झूला कैसा लगता है?'), options: [same('It is the best thing.'), same('It is boring.'), same('It is scary.')], answer: 0, why: bi('The child calls it the most pleasant thing.', 'बच्चा इसे सबसे मज़ेदार कहता है।'), scene: swinging },
        { question: bi('What colour is the air in the poem?', 'कविता में हवा किस रंग की है?'), options: [same('blue'), same('green'), same('brown')], answer: 0, why: bi('The sky above looks blue.', 'ऊपर आसमान नीला दिखता है।') },
        { question: bi('What does the child go up over?', 'बच्चा किसके ऊपर से जाता है?'), options: [same('the wall'), same('the river'), same('the school')], answer: 0, why: bi('Over the wall, the child sees far.', 'दीवार के ऊपर से दूर दिखता है।') },
        { question: bi('What colour is the roof?', 'छत किस रंग की है?'), options: [same('brown'), same('blue'), same('white')], answer: 0, why: bi('The child looks down on a brown roof.', 'बच्चा भूरी छत देखता है।') },
        { question: bi('What does cattle mean?', 'cattle का मतलब?'), options: [same('cows and buffaloes'), same('cats and dogs'), same('birds')], answer: 0, why: bi('Cattle are farm animals like cows.', 'cattle = गाय-भैंस।') },
        { question: bi('What does pleasantest mean?', 'pleasantest का मतलब?'), options: [same('most enjoyable'), same('most tiring'), same('very high')], answer: 0, why: bi('It is the most pleasant.', 'सबसे मज़ेदार।') },
      ],
    },
    {
      id: 'c4-english-ch10-rhymes',
      kind: 'match',
      title: bi('Match the rhymes', 'तुक मिलाओ'),
      rounds: [
        { prompt: bi('Rhymes from the poem', 'कविता के तुक'), pairs: RHYMES.slice(0, 4).map(([a, b]) => ({ left: same(a), right: same(b) })), why: bi('These words end with the same sound.', 'इनकी आख़िरी आवाज़ एक जैसी है।') },
        { prompt: bi('Add a rhyme of your own', 'अपना तुक'), pairs: RHYMES.slice(1).map(([a, , c]) => ({ left: same(a), right: same(c) })), why: bi('blue–shoe, wall–ball, wide–ride, brown–town.', 'blue–shoe, wall–ball, wide–ride, brown–town।') },
        { prompt: bi('Preposition and place', 'संबंधबोधक और जगह'), pairs: GARDEN.slice(0, 4).map(([t, place]) => ({ left: same(t), right: same(place) })), why: bi('This is where each one is in the garden.', 'बग़ीचे में हर चीज़ की जगह।') },
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: [{ left: same('pleasantest'), right: same('most enjoyable') }, { left: same('cattle'), right: same('cows and buffaloes') }, { left: same('countryside'), right: same('villages and fields') }], why: bi('These are the new words.', 'ये नए शब्द हैं।') },
        { prompt: bi('Question and part', 'प्रश्न और हिस्सा'), pairs: [{ left: same('who?'), right: same('Meera') }, { left: same('where?'), right: same('to school') }, { left: same('when?'), right: same('every morning') }, { left: same('with whom?'), right: same('with her dog') }], why: bi('Each part answers a question.', 'हर हिस्सा एक प्रश्न का उत्तर है।') },
      ],
    },
    {
      id: 'c4-english-ch10-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Round lips (W) or teeth on lip (V)?', 'गोल होंठ (W) या दाँत होंठ पर (V)?'), bins: [bi('W: round lips', 'W: गोल होंठ'), bi('V: teeth on lip', 'V: दाँत होंठ पर')], items: [...W_WORDS.slice(0, 3).map(t => ({ text: same(t), bin: 0 })), ...V_WORDS.slice(0, 3).map(t => ({ text: same(t), bin: 1 }))], why: bi('Look at the first letter.', 'पहला अक्षर देखो।') },
        { prompt: bi('Is the word a noun or a verb here?', 'यहाँ शब्द संज्ञा है या क्रिया?'), bins: [bi('noun', 'संज्ञा'), bi('verb', 'क्रिया')], items: NOUN_VERB.slice(0, 3).flatMap(([, n, v]) => [{ text: same(n), bin: 0 }, { text: same(v), bin: 1 }]), why: bi('A noun names a thing; a verb is an action.', 'संज्ञा नाम है; क्रिया काम है।') },
        { prompt: bi('Seen from the swing: up or down?', 'झूले से: ऊपर या नीचे?'), bins: [bi('up in the air', 'ऊपर'), bi('down below', 'नीचे')], items: [{ text: same('blue sky'), bin: 0 }, { text: same('green garden'), bin: 1 }, { text: same('clouds'), bin: 0 }, { text: same('brown roof'), bin: 1 }], why: bi('The child looks down on the garden and the roof.', 'बच्चा नीचे बग़ीचा और छत देखता है।') },
        { prompt: bi('Does it rhyme with swing?', 'swing से तुक?'), bins: [bi('rhymes', 'तुक'), bi('does not', 'नहीं')], items: [{ text: same('thing'), bin: 0 }, { text: same('ring'), bin: 0 }, { text: same('king'), bin: 0 }, { text: same('wall'), bin: 1 }, { text: same('blue'), bin: 1 }, { text: same('down'), bin: 1 }], why: bi('thing, ring, king end in -ing.', 'thing, ring, king -ing पर।') },
        { prompt: bi('A place word or not?', 'जगह बताने वाला शब्द?'), bins: [bi('preposition', 'संबंधबोधक'), bi('not one', 'नहीं')], items: [{ text: same('under'), bin: 0 }, { text: same('beside'), bin: 0 }, { text: same('between'), bin: 0 }, { text: same('flower'), bin: 1 }, { text: same('swing'), bin: 1 }, { text: same('blue'), bin: 1 }], why: bi('Prepositions tell where something is.', 'संबंधबोधक जगह बताते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blanks', 'खाली जगह भरो'),
      intro: bi('Choose the right word.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: same('A bee is sitting ___ the flower.'), options: [same('on'), same('under'), same('between')], answer: 0, why: bi('It sits on top of the flower.', 'वह फूल पर है।') },
        { sentence: same('A butterfly flies ___ the flower.'), options: [same('above'), same('under'), same('behind')], answer: 0, why: bi('It is higher than the flower.', 'वह फूल से ऊपर है।') },
        { sentence: same('A ladybird sits ___ the two pots.'), options: [same('between'), same('on'), same('above')], answer: 0, why: bi('One pot on each side of it.', 'दोनों ओर एक-एक गमला।') },
        { sentence: same('An ant walks ___ the leaf.'), options: [same('under'), same('above'), same('beside')], answer: 0, why: bi('The leaf is over the ant.', 'पत्ता चींटी के ऊपर है।') },
        { sentence: same('We ___ at weddings.'), options: [same('dance'), same('dances'), same('a dance')], answer: 0, why: bi('Here dance is a verb: an action.', 'यहाँ dance क्रिया है।') },
        { sentence: same('Rhymes go by ___, not spelling.'), options: [same('sound'), same('colour'), same('size')], answer: 0, why: bi('blue and do rhyme though spelt differently.', 'blue और do की आवाज़ मिलती है।') },
      ],
    },
    {
      id: 'c4-english-ch10-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('From shortest to longest', 'छोटे से लंबे'), items: GROWING.slice(0, 3).map(t => same(t)), why: bi('Each sentence adds one more part.', 'हर वाक्य में एक हिस्सा और।') },
        { prompt: bi('The child on the swing', 'झूले पर बच्चा'), items: [same('Goes up into the blue air.'), same('Sees over the wall.'), same('Looks down on the garden.'), same('Goes up and down again.')], why: bi('This is the order of the poem.', 'कविता का यही क्रम है।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('I'), same('swing'), same('on a swing.')], why: bi('Who, action, then where.', 'कौन, काम, फिर कहाँ।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('Birds'), same('fly'), same('south in winter.')], why: bi('Who, action, then where and when.', 'कौन, काम, फिर कहाँ-कब।') },
        { prompt: bi('Write about a magic swing', 'जादुई झूले पर लिखो'), items: [same('Draw the swing.'), same('Choose where it goes.'), same('Write what you see.')], why: bi('Draw, choose, then write.', 'बनाओ, चुनो, फिर लिखो।') },
      ],
    },
    {
      id: 'c4-english-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('The child in the poem enjoys the swing.'), isTrue: true, why: bi('It is the most pleasant thing.', 'यह सबसे मज़ेदार है।') },
        { statement: same('The child sees the sea from the swing.'), isTrue: false, why: bi('The child sees rivers, trees and cattle.', 'नदियाँ, पेड़ और मवेशी दिखते हैं।') },
        { statement: same('In "I swing on a swing", both words are verbs.'), isTrue: false, why: bi('The first is a verb; the second is a noun.', 'पहला क्रिया, दूसरा संज्ञा।') },
        { statement: same('blue and do rhyme.'), isTrue: true, why: bi('They end with the same sound.', 'आख़िरी आवाज़ एक जैसी।') },
        { statement: same('For V, the top teeth touch the lower lip.'), isTrue: true, why: bi('For W, the lips are round instead.', 'W में होंठ गोल होते हैं।') },
        { statement: same('People swing at Teej in the rainy month of Sawan.'), isTrue: true, why: bi('Swings are part of Teej.', 'तीज पर झूले झूलते हैं।') },
      ],
    },
  ],
};
