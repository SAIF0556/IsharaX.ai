/**
 * Chapter games for Class 2 Hindi, chapter 5: Thathu and Me (थाथू और मैं). Book: Sarangi, bhsr105.pdf.
 * The story, the chandrabindu words, word order and फ / भ words. The horn and the tongue twisters are never heard:
 * the horn is a written word, the twisters become “which letter does it start with”. Hindi words being learnt stay
 * in Hindi in both fields; the English explains. Game ids start with `c2-hindi-ch5-`.
 * Test: __tests__/chapterGames/class2/hindi/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, person, thing } from '@/lineart/gen/figures';
import { akshars, firstLetter, hi, nth } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { BHA_WORDS, CHANDRA_TASK, fixChandra, hasChandra, PHA_WORDS, SENTENCES, STORY } from '@/lineart/lessons/class2/hindi/ch5';

const join = (w: string) => akshars(w).join(' + ');
const fixed = (i: number) => fixChandra(nth(CHANDRA_TASK, i).plain, nth(CHANDRA_TASK, i).at);
const plain = (i: number) => nth(CHANDRA_TASK, i).plain;
const phaOrBha = (w: string) => (firstLetter(w) === 'फ' ? 0 : 1);

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 5,
  topicId: 'class2.hindi.5',
  games: [
    {
      id: 'c2-hindi-ch5-story-quiz',
      kind: 'quiz',
      title: bi('थाथू और मैं: quiz', 'थाथू और मैं: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Whom does the girl live with?', 'लड़की किसके साथ रहती है?'),
          options: [hi('नानी'), hi(STORY.livesWith), hi('मामा')],
          answer: 1,
          why: bi('With her grandfather (दादाजी).', 'वह अपने दादाजी के साथ रहती है।'),
          scene: picture(d => {
            person(d, { at: [130, 196], pose: 'stand', look: 'adult', height: 130 });
            person(d, { at: [200, 196], pose: 'stand', look: 'girl', height: 86, facing: 'left' });
          }),
        },
        {
          question: bi('What does she call him when she loves him a lot?', 'बहुत प्यार आने पर वह उन्हें क्या बुलाती है?'),
          options: [hi(STORY.calls), hi(STORY.lovingName)],
          answer: 1,
          why: bi(`${STORY.lovingName}; most of the time she says ${STORY.calls}.`, `${STORY.lovingName}। वैसे वह उन्हें ${STORY.calls} कहती है।`),
        },
        {
          question: bi('What does the horn say in the story?', 'कहानी में हॉर्न कैसे बजता है?'),
          options: [hi('टन! टन!'), hi('छम! छम!'), hi(STORY.horn)],
          answer: 2,
          why: bi(`The book writes it ${STORY.horn}`, `किताब में लिखा है: ${STORY.horn}`),
        },
        {
          question: bi('Where does she want to go with Thathu?', 'वह थाथू के साथ कहाँ जाना चाहती है?'),
          options: [hi(STORY.wantsToGo), hi('बाज़ार'), hi('स्कूल')],
          answer: 0,
          why: bi('“Why don’t we go to the moon?” she asks.', '“क्यों न हम चाँद पर चलें?” वह पूछती है।'),
          scene: picture(d => {
            thing(d, 'moon', { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('What do the fish do at the sea?', 'समुद्र में मछलियाँ क्या करती हैं?'),
          options: [bi('Swim away', 'दूर तैर जाती हैं'), bi('Nibble her fingers', 'उँगलियाँ कुतरती हैं')],
          answer: 1,
          why: bi('They nibble her fingers and call her to play.', 'वे उँगलियाँ कुतरती हैं और खेलने बुलाती हैं।'),
          scene: picture(d => {
            animal(d, 'fish', { at: [120, 120], scale: 1 });
            animal(d, 'fish', { at: [220, 150], scale: 0.8 });
          }),
        },
        {
          question: bi('What does she do when it gets dark?', 'अँधेरा होने पर वह क्या करती है?'),
          options: [bi('Holds Thathu’s hand', 'थाथू का हाथ पकड़ती है'), bi('Runs away alone', 'अकेली भाग जाती है'), bi('Starts to cry', 'रोने लगती है')],
          answer: 0,
          why: bi('She holds his hand and skips home with him.', 'वह थाथू का हाथ पकड़कर घर आती है।'),
        },
      ],
    },
    {
      id: 'c2-hindi-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Thatha has no teeth.', 'थाथा के दाँत नहीं हैं।'), isTrue: true, why: bi('That is why his laugh looks like a pink cave.', 'इसीलिए हँसने पर गुलाबी गुफ़ा दिखती है।') },
        { statement: bi('The goats and cows come closer to the car.', 'बकरियाँ और गायें कार के पास आ जाती हैं।'), isTrue: false, why: bi('They move away.', 'वे दूर हट जाती हैं।') },
        { statement: bi('They go to the sea beach.', 'वे समुद्र तट पर जाते हैं।'), isTrue: true, why: bi('The waves rise and fall around her.', 'लहरें उसके चारों तरफ़ उठती-गिरती हैं।') },
        { statement: bi('Thathu reads a newspaper at night.', 'रात को थाथू अखबार पढ़ते हैं।'), isTrue: false, why: bi('He reads his favourite book.', 'वे अपनी मनपसंद किताब पढ़ते हैं।') },
        { statement: bi(`${fixed(2)} has two chandrabindus.`, `${fixed(2)} में दो चंद्रबिंदु हैं।`), isTrue: nth(CHANDRA_TASK, 2).at.length === 2, why: bi('One on उँ, one on याँ.', 'एक उँ पर, एक याँ पर।') },
        { statement: bi(`${PHA_WORDS[0]} starts with भ.`, `${PHA_WORDS[0]} भ से शुरू होता है।`), isTrue: firstLetter(nth(PHA_WORDS, 0)) === 'भ', why: bi(`${PHA_WORDS[0]} starts with फ.`, `${PHA_WORDS[0]} फ से शुरू होता है।`) },
      ],
    },
    {
      id: 'c2-hindi-ch5-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('What happened first? Put it in order.', 'पहले क्या हुआ? क्रम से लगाओ।'),
          items: [bi('Honks the horn', 'हॉर्न बजाती है'), bi('Goes to the sea', 'समुद्र पर जाती है'), bi('Holds his hand', 'हाथ पकड़ती है'), bi('Falls asleep', 'सो जाती है')],
        },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: SENTENCES[0].map(hi) },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: SENTENCES[1].map(hi) },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: SENTENCES[3].map(hi) },
        { prompt: bi('Put the parts in order to make मछलियाँ.', 'मछलियाँ बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: akshars('मछलियाँ').map(hi), why: bi(`${join('मछलियाँ')} = मछलियाँ.`, `${join('मछलियाँ')} = मछलियाँ।`) },
      ],
    },
    {
      id: 'c2-hindi-ch5-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Starts with फ or with भ?', 'फ से शुरू या भ से?'),
          bins: [bi('फ words', 'फ वाले'), bi('भ words', 'भ वाले')],
          items: [nth(PHA_WORDS, 0), nth(PHA_WORDS, 1), nth(BHA_WORDS, 0), nth(BHA_WORDS, 1)].map(w => ({ text: hi(w), bin: phaOrBha(w) })),
        },
        {
          prompt: bi('Starts with फ or with भ?', 'फ से शुरू या भ से?'),
          bins: [bi('फ words', 'फ वाले'), bi('भ words', 'भ वाले')],
          items: ['फल', 'फूल', nth(PHA_WORDS, 3), 'भालू', nth(BHA_WORDS, 2), nth(BHA_WORDS, 3)].map(w => ({ text: hi(w), bin: phaOrBha(w) })),
        },
        {
          prompt: bi('Has a chandrabindu (ँ) or not?', 'चंद्रबिंदु (ँ) है या नहीं?'),
          bins: [bi('With ँ', 'ँ वाले'), bi('Without ँ', 'बिना ँ के')],
          items: [fixed(0), fixed(1), plain(0), plain(1), STORY.calls].map(w => ({ text: hi(w), bin: hasChandra(w) ? 0 : 1 })),
        },
        {
          prompt: bi('In the story or not?', 'कहानी में है या नहीं?'),
          bins: [bi('In the story', 'कहानी में'), bi('Not in it', 'कहानी में नहीं')],
          items: [
            { text: hi('चाँद'), bin: 0 },
            { text: hi('मछलियाँ'), bin: 0 },
            { text: hi('बकरियाँ'), bin: 0 },
            { text: hi('हाथी'), bin: 1 },
            { text: hi('पतंग'), bin: 1 },
          ],
        },
        {
          prompt: bi('Before dark, or after dark?', 'अँधेरे से पहले या बाद में?'),
          bins: [bi('Before dark', 'पहले'), bi('After dark', 'बाद में')],
          items: [
            { text: bi('Fish nibble', 'मछलियाँ कुतरती'), bin: 0 },
            { text: bi('They race', 'दौड़ लगाते'), bin: 0 },
            { text: bi('Holds his hand', 'हाथ पकड़ती'), bin: 1 },
            { text: bi('He reads', 'वे पढ़ते हैं'), bin: 1 },
            { text: bi('She sleeps', 'वह सो जाती'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch5-fill',
      kind: 'fill_blank',
      title: bi('Pick the right spelling', 'सही शब्द चुनो'),
      rounds: [
        { sentence: bi('Thathu, shall we go to the ___ (moon)?', 'थाथू, क्यों न हम ___ पर चलें?'), options: [hi(plain(1)), hi(fixed(1))], answer: 1, why: bi(`${fixed(1)} needs a chandrabindu.`, `${fixed(1)} में चंद्रबिंदु लगता है।`) },
        { sentence: bi('___-नीची लहरें (high and low waves)', '___-नीची लहरें'), options: [hi(fixed(0)), hi(plain(0))], answer: 0, why: bi(`${fixed(0)}: the mark sits on ऊ.`, `${fixed(0)}: चंद्रबिंदु ऊ पर लगता है।`) },
        { sentence: bi('The fish nibble my ___ (fingers).', 'मछलियाँ मेरी ___ कुतरती हैं।'), options: [hi(plain(2)), hi('उँगलिया'), hi(fixed(2))], answer: 2, why: bi(`${fixed(2)} has two chandrabindus.`, `${fixed(2)} में दो चंद्रबिंदु हैं।`) },
        { sentence: bi('Thatha has no ___ (teeth).', 'थाथा के ___ नहीं हैं।'), options: [hi('दाँत'), hi('बाल')], answer: 0, why: bi('He has no teeth.', 'उनके दाँत नहीं हैं।') },
        { sentence: bi('She comes home skipping: कूदती-___', 'वह कूदती-___ घर आती है।'), options: [hi(plain(3)), hi(fixed(3))], answer: 1, why: bi(`${fixed(3)} needs a chandrabindu.`, `${fixed(3)} में चंद्रबिंदु लगता है।`) },
      ],
    },
    {
      id: 'c2-hindi-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('चाँद'), right: bi('Moon', 'आसमान में रात को') },
            { left: hi('लहरें'), right: bi('Waves', 'समुद्र का उठता पानी') },
            { left: hi('मछलियाँ'), right: bi('Fish', 'पानी में तैरती हैं') },
            { left: hi('किताब'), right: bi('Book', 'पढ़ने की चीज़') },
          ],
        },
        { prompt: bi('Add the chandrabindu.', 'चंद्रबिंदु लगाओ।'), pairs: [0, 1, 2, 3].map(i => ({ left: hi(plain(i)), right: hi(fixed(i)) })) },
        {
          prompt: bi('Who did what?', 'किसने क्या किया?'),
          pairs: [
            { left: hi('थाथू'), right: bi('Reads a book', 'किताब पढ़ते हैं') },
            { left: hi('मछलियाँ'), right: bi('Nibble fingers', 'उँगलियाँ कुतरती हैं') },
            { left: hi('बकरियाँ और गायें'), right: bi('Move away', 'दूर हट जाती हैं') },
          ],
        },
        {
          prompt: bi('Join the two halves of the sentence.', 'वाक्य के दोनों भाग मिलाओ।'),
          pairs: [
            { left: hi('मैं हॉर्न बजाती हूँ:'), right: hi(STORY.horn) },
            { left: hi('थाथा के दाँत'), right: hi('नहीं हैं।') },
            { left: hi('अब सो'), right: hi('जाओ।') },
          ],
        },
        { prompt: bi('Join the akshar.', 'अक्षर जोड़ो।'), pairs: [STORY.lovingName, 'चाँद', 'किताब'].map(w => ({ left: hi(join(w)), right: hi(w) })) },
      ],
    },
  ],
};
