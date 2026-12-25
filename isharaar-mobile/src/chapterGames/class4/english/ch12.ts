/**
 * Chapter games for Class 4 English (Santoor), chapter 12: Maheshwar.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { article, FORT, fort, QUALITIES, SAID_G, SILENT_G } from '@/lineart/lessons/class4/english/ch12';

const theFort = picture(d => {
  fort(d, 160, 200, 0, 0.8);
});

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 12,
  topicId: 'class4.english.12',
  games: [
    {
      id: 'c4-english-ch12-fort-quiz',
      kind: 'quiz',
      title: bi('Maheshwar Fort', 'महेश्वर क़िला'),
      intro: bi('Think about what Chachi told the children.', 'सोचो, चाची ने बच्चों को क्या बताया।'),
      rounds: [
        { question: bi('Who built Maheshwar Fort?', 'महेश्वर क़िला किसने बनवाया?'), options: [same(`Queen ${FORT.queen}`), same('a king of Gujarat'), same('the children')], answer: 0, why: bi('Queen Ahilya Bai had it built.', 'रानी अहिल्या बाई ने बनवाया।'), scene: theFort },
        { question: bi('In which state is Maheshwar?', 'महेश्वर किस राज्य में है?'), options: [same(FORT.state), same('Kerala'), same('Assam')], answer: 0, why: bi('It is about 95 km from Indore.', 'यह इंदौर से लगभग 95 किमी है।') },
        { question: bi('What is the fort famous for?', 'क़िला किसके लिए मशहूर है?'), options: [same('overhanging balconies'), same('a tall tower clock'), same('a big lake inside')], answer: 0, why: bi('The balconies seem to float in the air.', 'बालकनियाँ हवा में तैरती लगती हैं।') },
        { question: bi('Which family did Ahilya Bai belong to?', 'अहिल्या बाई किस परिवार से थीं?'), options: [same(FORT.family), same('Sherpa'), same('Holi')], answer: 0, why: bi('The Holkar family ruled the kingdom.', 'होलकर परिवार राज करता था।') },
        { question: bi('How tall is her statue?', 'उनकी मूर्ति कितनी ऊँची है?'), options: [same(`${FORT.statueFeet} feet`), same('3 feet'), same('100 feet')], answer: 0, why: bi('A 13-foot statue stands before the palace.', 'महल के सामने 13 फ़ुट की मूर्ति है।') },
        { question: bi('What do the people of Maheshwar weave?', 'महेश्वर के लोग क्या बुनते हैं?'), options: [same('Maheshwari sarees'), same('woollen caps'), same('fishing nets')], answer: 0, why: bi('They are made from cotton and silk.', 'ये सूत और रेशम से बनती हैं।') },
      ],
    },
    {
      id: 'c4-english-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Maheshwar Fort stands on the banks of the Narmada.'), isTrue: true, why: bi('It is on a hill by the river.', 'यह नदी किनारे पहाड़ी पर है।') },
        { statement: same('The fort was built with blue stones from Kerala.'), isTrue: false, why: bi('Red stones came from Gujarat and Rajasthan.', 'लाल पत्थर गुजरात और राजस्थान से।') },
        { statement: same('Ahilya Bai built temples, schools and wells.'), isTrue: true, why: bi('She cared for her people.', 'उन्होंने प्रजा का ध्यान रखा।') },
        { statement: same('The fort is also called Ahilya Fort.'), isTrue: true, why: bi('It is named after the queen.', 'रानी के नाम पर।') },
        { statement: same('In the word "goat", the g is silent.'), isTrue: false, why: bi('We say the g in goat.', 'goat में g बोला जाता है।') },
        { statement: same('We say "an apple" but "a pear".'), isTrue: true, why: bi('apple starts with a vowel sound.', 'apple स्वर की आवाज़ से शुरू।') },
      ],
    },
    {
      id: 'c4-english-ch12-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Quality and meaning', 'गुण और मतलब'), pairs: QUALITIES.slice(0, 4).map(([q, m]) => ({ left: same(q), right: same(m) })), why: bi('Each word names a quality.', 'हर शब्द एक गुण है।') },
        { prompt: bi('More qualities', 'और गुण'), pairs: QUALITIES.slice(3).map(([q, m]) => ({ left: same(q), right: same(m) })), why: bi('majestic, unique, fierce, dedicated.', 'majestic, unique, fierce, dedicated।') },
        { prompt: bi('Fort facts', 'क़िले की बातें'), pairs: [{ left: same('river'), right: same(FORT.river) }, { left: same('nearby city'), right: same('Indore') }, { left: same('queen'), right: same(FORT.queen) }, { left: same('stones from'), right: same('Gujarat and Rajasthan') }], why: bi('These are facts from the lesson.', 'ये पाठ की बातें हैं।') },
        { prompt: bi('Similar words', 'मिलते-जुलते शब्द'), pairs: [{ left: same('sad'), right: same('unhappy') }, { left: same('talk'), right: same('speak') }, { left: same('quiet'), right: same('silent') }, { left: same('happy'), right: same('joyful') }], why: bi('Each pair means nearly the same.', 'हर जोड़े का मतलब लगभग एक।') },
        { prompt: bi('New word and meaning', 'नया शब्द और मतलब'), pairs: [{ left: same('fort'), right: same('a strong building') }, { left: same('majestic'), right: same('grand and royal') }, { left: same('ruler'), right: same('one who rules') }, { left: same('unique'), right: same('one of a kind') }], why: bi('These are the new words.', 'ये नए शब्द हैं।') },
      ],
    },
    {
      id: 'c4-english-ch12-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Is the g silent?', 'क्या g मूक है?'), bins: [bi('silent g', 'मूक g'), bi('g is said', 'g बोला')], items: [...SILENT_G.slice(0, 3).map(t => ({ text: same(t), bin: 0 })), ...SAID_G.slice(0, 3).map(t => ({ text: same(t), bin: 1 }))], why: bi('In sign, light and night we do not say the g.', 'sign, light, night में g नहीं बोलते।') },
        { prompt: bi('a or an?', 'a या an?'), bins: [bi('a', 'a'), bi('an', 'an')], items: ['pear', 'carrot', 'bear', 'apple', 'olive', 'elephant'].map(t => ({ text: same(t), bin: article(t) === 'a' ? 0 : 1 })), why: bi('an before a vowel sound.', 'स्वर की आवाज़ से पहले an।') },
        { prompt: bi('Odd one out: which group?', 'किस समूह का?'), bins: [bi('cloth', 'कपड़ा'), bi('not cloth', 'कपड़ा नहीं')], items: [{ text: same('cotton'), bin: 0 }, { text: same('silk'), bin: 0 }, { text: same('woollen'), bin: 0 }, { text: same('wooden'), bin: 1 }], why: bi('Wooden things are made of wood, not thread.', 'wooden = लकड़ी का, धागे का नहीं।') },
        { prompt: bi('What did Ahilya Bai build?', 'अहिल्या बाई ने क्या बनवाया?'), bins: [bi('she built it', 'बनवाया'), bi('not in the story', 'कहानी में नहीं')], items: [{ text: same('temples'), bin: 0 }, { text: same('schools'), bin: 0 }, { text: same('wells'), bin: 0 }, { text: same('railway stations'), bin: 1 }, { text: same('airports'), bin: 1 }], why: bi('She built temples, schools and wells.', 'मंदिर, स्कूल और कुएँ।') },
        { prompt: bi('Happy words or sad words?', 'ख़ुशी या दुख के शब्द?'), bins: [bi('happy', 'ख़ुशी'), bi('sad', 'दुख')], items: [{ text: same('joyful'), bin: 0 }, { text: same('cheerful'), bin: 0 }, { text: same('thrilled'), bin: 0 }, { text: same('unhappy'), bin: 1 }, { text: same('tearful'), bin: 1 }, { text: same('sad'), bin: 1 }], why: bi('thrilled is very happy, so it was the odd one.', 'thrilled = बहुत ख़ुश, इसलिए अलग था।') },
      ],
    },
    {
      id: 'c4-english-ch12-fill',
      kind: 'fill_blank',
      title: bi('a, an or the', 'a, an या the'),
      intro: bi('Choose the right word.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: same('I ate ___ apple.'), options: [same('an'), same('a')], answer: 0, why: bi('apple starts with a vowel sound.', 'apple स्वर से शुरू।') },
        { sentence: same('She has ___ kite.'), options: [same('a'), same('an')], answer: 0, why: bi('kite starts with k.', 'kite k से शुरू।') },
        { sentence: same('I saw a fort. ___ fort was on a hill.'), options: [same('The'), same('An'), same('A')], answer: 0, why: bi('We already know which fort.', 'कौन-सा क़िला, पता है।') },
        { sentence: same('An ___ lives in the forest.'), options: [same('elephant'), same('bear'), same('monkey')], answer: 0, why: bi('an goes with a vowel sound: elephant.', 'an के साथ स्वर: elephant।') },
        { sentence: same('Maheshwar is on the banks of ___ Narmada.'), options: [same('the'), same('a'), same('an')], answer: 0, why: bi('We use the before river names.', 'नदी के नाम से पहले the।') },
        { sentence: same('She ruled with kindness and ___.'), options: [same('wisdom'), same('noisy'), same('wooden')], answer: 0, why: bi('wisdom is being wise.', 'wisdom = समझदारी।') },
      ],
    },
    {
      id: 'c4-english-ch12-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The sarees through time', 'समय के साथ साड़ियाँ'), items: [same('Weavers used pure silk.'), same('Cotton was mixed with silk.'), same('The sarees became famous.'), same('Now they sell around the world.')], why: bi('From silk, to a blend, to the world.', 'रेशम से मिश्रण, फिर दुनिया भर।') },
        { prompt: bi('The children’s evening', 'बच्चों की शाम'), items: [same('They see a fort in the paper.'), same('Chachi names Maheshwar Fort.'), same('She tells them about the queen.'), same('They plan to visit one day.')], why: bi('This is the order of the talk.', 'बातचीत का यही क्रम है।') },
        { prompt: bi('Make a fort puzzle', 'क़िले की पहेली बनाओ'), items: [same('Draw a fort on card.'), same('Draw lines for pieces.'), same('Cut with an adult’s help.'), same('Mix and rebuild the fort.')], why: bi('Draw, mark, cut, play.', 'बनाओ, रेखा, काटो, खेलो।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('The fort'), same('stands on a hill'), same('by the Narmada.')], why: bi('What, where, then by what.', 'क्या, कहाँ, फिर किसके पास।') },
        { prompt: bi('From the hill, the view', 'पहाड़ी से दृश्य'), items: [same('Climb up to the fort.'), same('Look at the town.'), same('Turn to see the river.')], why: bi('Town on one side, river on the other.', 'एक ओर नगर, दूसरी ओर नदी।') },
      ],
    },
  ],
};
