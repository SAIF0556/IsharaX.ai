/**
 * Chapter games for Class 6 English, chapter 1: Fables and Folk Tales (दंतकथाएँ और लोककथाएँ).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `english-ch1-`.
 * Test: __tests__/chapterGames/class6/english/ch1.test.ts.
 *
 * English book: the English words and sentences stay in English in both languages; titles, questions about
 * meaning and every reason (`why`) are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { bubble, coin, fox, limbTree } from '@/lineart/gen/english/ch123-kit';

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 6,
  subject: 'english',
  chapter: 1,
  topicId: 'class6.english.1',
  games: [
    {
      id: 'english-ch1-story-quiz',
      kind: 'quiz',
      title: bi('Story quiz', 'कहानी प्रश्नोत्तरी'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What did Rama Natha believe in?', 'राम नाथ किस पर विश्वास करता था? (A Bottle of Dew)'),
          options: [same('a magic potion'), same('a flying carpet'), same('a hidden river')],
          answer: 0,
          why: bi('He thought a potion could turn things into gold.', 'उसे लगता था कि जादुई औषधि हर चीज़ को सोना बना देती है।'),
          scene: picture(d => {
            thing(d, 'bottle', { at: [100, 100], size: 30 });
            glyph(d, coin, { at: [220, 100], size: 24, start: 1 });
          }),
        },
        {
          question: bi('What did the sage ask Rama Natha to plant?', 'साधु ने राम नाथ से क्या लगाने को कहा?'),
          options: [same('banana plants'), same('mango trees'), same('neem trees')],
          answer: 0,
          why: bi('He had to plant banana plants and collect the dew.', 'उसे केले के पौधे लगाकर उनकी ओस जमा करनी थी।'),
          scene: picture(d => {
            thing(d, 'plant', { at: [110, 130], size: 34 });
            thing(d, 'drop', { at: [210, 100], size: 12, start: 0.8 });
          }),
        },
        {
          question: bi('How much dew did he need to collect?', 'उसे कितनी ओस जमा करनी थी?'),
          options: [same('5 litres'), same('1 litre'), same('50 litres')],
          answer: 0,
          why: bi('The sage asked for five litres of dew.', 'साधु ने पाँच लीटर ओस माँगी थी।'),
        },
        {
          question: bi('How many years did it take to collect the dew?', 'ओस जमा करने में कितने साल लगे?'),
          options: [same('6 years'), same('1 year'), same('10 years')],
          answer: 0,
          why: bi('It took six years.', 'इसमें छह साल लगे।'),
        },
        {
          question: bi('What was inside the box Madhumati opened?', 'मधुमती के खोले बक्से में क्या था?'),
          options: [same('gold coins'), same('bananas'), same('the potion')],
          answer: 0,
          why: bi('The box was full of gold coins from the plantation.', 'बक्सा बागान की कमाई के सोने के सिक्कों से भरा था।'),
        },
        {
          question: bi('What made the wealth?', 'धन किससे बना?'),
          options: [same('hard work'), same('magic'), same('luck')],
          answer: 0,
          why: bi('Their hard work on the land made the money.', 'ज़मीन पर उनकी मेहनत से पैसा बना।'),
        },
      ],
    },
    {
      id: 'english-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: the stories', 'सही या गलत: कहानियाँ'),
      rounds: [
        { statement: same('Rama Natha looked after his land every day.'), isTrue: false, why: bi('He did not look after it; he looked for the potion.', 'वह ज़मीन की देखभाल नहीं करता था, औषधि ढूँढता था।') },
        { statement: same('Madhumati sold the bananas in the market.'), isTrue: true, why: bi('She sold the fruit and got a good price.', 'उसने फल बेचकर अच्छा दाम पाया।') },
        { statement: same('The sage gave Rama Natha a real magic potion.'), isTrue: false, why: bi('There was no magic potion; it was a trick.', 'कोई जादुई औषधि नहीं थी; यह साधु की चाल थी।') },
        { statement: same('The Raven had a morsel in his beak.'), isTrue: true, why: bi('A morsel is a small piece of food.', 'morsel यानी भोजन का छोटा टुकड़ा।') },
        { statement: same('The Fox praised the Raven because he wanted the food.'), isTrue: true, why: bi('The Fox wanted the morsel, so he flattered the Raven.', 'लोमड़ी को भोजन चाहिए था, इसलिए उसने कौए की तारीफ़ की।') },
        { statement: same('The Raven had a sweet singing voice.'), isTrue: false, why: bi('His voice was just a croak.', 'उसकी आवाज़ बस काँव-काँव थी।') },
        { statement: same('The thief came into the house by digging a hole.'), isTrue: true, why: bi('The kotwal says some thief has dug his way in.', 'कोतवाल कहता है कि किसी चोर ने सेंध लगाई है।') },
      ],
    },
    {
      id: 'english-ch1-word-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द मिलाओ'),
      intro: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
      rounds: [
        {
          prompt: bi('Words from the poem', 'कविता के शब्द'),
          pairs: [
            { left: same('perched'), right: same('sat on a branch') },
            { left: same('morsel'), right: same('a small piece of food') },
            { left: same('limb'), right: same('branch of a tree') },
            { left: same('woods'), right: same('a small forest') },
          ],
          why: bi('These are the meanings given in the book.', 'ये अर्थ पुस्तक में दिए गए हैं।'),
        },
        {
          prompt: bi('Words from the story', 'कहानी के शब्द'),
          pairs: [
            { left: same('dew'), right: same('small drops of water on leaves') },
            { left: same('chant'), right: same('to repeat or sing words') },
            { left: same('tended'), right: same('looked after') },
            { left: same('precious'), right: same('valuable') },
          ],
          why: bi('The story explains each word at the side of the page.', 'पुस्तक में हर शब्द का अर्थ पन्ने के किनारे दिया है।'),
        },
        {
          prompt: bi('Words from the comic', 'कॉमिक के शब्द'),
          pairs: [
            { left: same('yard'), right: same('an area outside a building') },
            { left: same('closely'), right: same('carefully') },
            { left: same('perhaps'), right: same('maybe') },
            { left: same('wonder'), right: same('a feeling of surprise') },
          ],
          why: bi('These meanings match the book.', 'ये अर्थ पुस्तक के अनुसार हैं।'),
        },
        {
          prompt: bi('Opposites', 'विलोम शब्द'),
          pairs: [
            { left: same('forgot'), right: same('remembered') },
            { left: same('foolish'), right: same('wise') },
            { left: same('pride'), right: same('humility') },
            { left: same('ignore'), right: same('notice') },
            { left: same('glow'), right: same('dim') },
          ],
          why: bi('Each pair has opposite meanings.', 'हर जोड़ी के अर्थ उल्टे हैं।'),
        },
        {
          prompt: bi('Contractions', 'संक्षिप्त रूप'),
          pairs: [
            { left: same('I\'ll'), right: same('I will') },
            { left: same('don\'t'), right: same('do not') },
            { left: same('what\'s'), right: same('what is') },
            { left: same('we\'re'), right: same('we are') },
            { left: same('must\'ve'), right: same('must have') },
          ],
          why: bi('The apostrophe shows the missing letters.', 'अपोस्ट्रोफ़ी हटे हुए अक्षरों की जगह बताती है।'),
        },
      ],
    },
    {
      id: 'english-ch1-story-order',
      kind: 'order',
      title: bi('Put the story in order', 'कहानी को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('A Bottle of Dew: what happened first to last?', 'A Bottle of Dew: पहले से बाद तक क्या हुआ?'),
          items: [same('The sage tells him about the potion'), same('He plants banana plants'), same('He collects five litres of dew'), same('Nothing happens to the copper vessel'), same('Madhumati shows the gold coins')],
          why: bi('The story goes in this order.', 'कहानी इसी क्रम में चलती है।'),
        },
        {
          prompt: bi('The Raven and the Fox', 'The Raven and the Fox'),
          items: [same('The Raven sits with food in his beak'), same('The Fox praises the Raven'), same('The Raven opens his beak'), same('The food falls down')],
          why: bi('The poem follows this order.', 'कविता इसी क्रम में चलती है।'),
        },
        {
          prompt: bi('Rama to the Rescue', 'Rama to the Rescue'),
          items: [same('The couple hears a noise'), same('A thief digs into the house'), same('The man calls out "Rama"'), same('The kotwal runs to the house')],
          why: bi('The comic follows this order.', 'कॉमिक इसी क्रम में चलती है।'),
        },
        {
          prompt: bi('Rama Natha: the potion plan', 'राम नाथ की औषधि की योजना'),
          items: [same('Plant a banana plant'), same('Water it with your hands'), same('Collect the dew in a bottle'), same('Bring five litres to the sage')],
          why: bi('This is the sage\'s plan in order.', 'साधु की योजना इसी क्रम में है।'),
        },
        {
          prompt: bi('The Rama Natha timeline', 'राम नाथ की समय-रेखा'),
          items: [same('He looks for a magic potion'), same('He meets the sage'), same('He grows a plantation'), same('He learns hard work is the real magic')],
          why: bi('He changes after meeting the sage.', 'साधु से मिलकर वह बदल जाता है।'),
        },
      ],
    },
    {
      id: 'english-ch1-grammar-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('I ___ eight bananas for breakfast today.'), options: [same('ate'), same('eight')], answer: 0, why: bi('ate is the past of eat; eight is the number.', 'ate यानी खाया; eight संख्या है।') },
        { sentence: same('Nitin was late ___ there was a traffic jam.'), options: [same('because'), same('before'), same('as soon as')], answer: 0, why: bi('The traffic jam is the reason.', 'जाम देर होने का कारण है।') },
        { sentence: same('The children submitted their work ___ the deadline.'), options: [same('before'), same('because'), same('as')], answer: 0, why: bi('They gave the work earlier than the deadline.', 'काम समय-सीमा से पहले जमा हुआ।') },
        { sentence: same('We ___ playing a board game.'), options: [same('are'), same('is'), same('am')], answer: 0, why: bi('We goes with are.', 'We के साथ are आता है।') },
        { sentence: same('My friend ___ reading a story book.'), options: [same('is'), same('are'), same('am')], answer: 0, why: bi('One person goes with is.', 'एक व्यक्ति के साथ is आता है।') },
        { sentence: same('He solved the problem ___.'), options: [same('quickly'), same('quick'), same('quicker')], answer: 0, why: bi('An adverb tells how he solved it.', 'adverb बताता है कि उसने कैसे हल किया।') },
        { sentence: same('Wow, what an intelligent man he is___'), options: [same('!'), same('?')], answer: 0, why: bi('A strong feeling ends with !.', 'तेज़ भावना के अंत में ! आता है।') },
        { sentence: same('Do you like to read comic books___'), options: [same('?'), same('!')], answer: 0, why: bi('A question ends with ?.', 'प्रश्न के अंत में ? आता है।') },
      ],
    },
    {
      id: 'english-ch1-sort',
      kind: 'sort',
      title: bi('Sort the sentences and words', 'वाक्य और शब्द छाँटो'),
      rounds: [
        {
          prompt: bi('Exclamatory or interrogative?', 'विस्मयादिबोधक या प्रश्नवाचक?'),
          bins: [bi('Exclamatory (!)', 'विस्मयादिबोधक (!)'), bi('Interrogative (?)', 'प्रश्नवाचक (?)')],
          items: [{ text: same('Oh, how big the hole is!'), bin: 0 }, { text: same('Wow, what an intelligent man!'), bin: 0 }, { text: same('What is your favourite story?'), bin: 1 }, { text: same('Do you like comic books?'), bin: 1 }],
          why: bi('Strong feeling uses !, a question uses ?.', 'तेज़ भावना में ! और प्रश्न में ? आता है।'),
        },
        {
          prompt: bi('Before or after meeting the sage?', 'साधु से मिलने से पहले या बाद?'),
          bins: [bi('Before', 'पहले'), bi('After', 'बाद')],
          items: [{ text: same('Looked for the potion'), bin: 0 }, { text: same('Was cheated by people'), bin: 0 }, { text: same('Planted banana plants'), bin: 1 }, { text: same('Collected dew for six years'), bin: 1 }],
          why: bi('Rama Natha changed after meeting the sage.', 'साधु से मिलने के बाद राम नाथ बदल गया।'),
        },
        {
          prompt: bi('Contraction or full words?', 'संक्षिप्त रूप या पूरे शब्द?'),
          bins: [bi('Contraction', 'संक्षिप्त रूप'), bi('Full words', 'पूरे शब्द')],
          items: [{ text: same('I\'ll'), bin: 0 }, { text: same('they\'re'), bin: 0 }, { text: same('do not'), bin: 1 }, { text: same('we will'), bin: 1 }, { text: same('what\'s'), bin: 0 }],
          why: bi('A contraction has an apostrophe.', 'संक्षिप्त रूप में अपोस्ट्रोफ़ी होती है।'),
        },
        {
          prompt: bi('Verb or adverb?', 'क्रिया या क्रियाविशेषण?'),
          bins: [bi('Verb', 'क्रिया'), bi('Adverb', 'क्रियाविशेषण')],
          items: [{ text: same('danced'), bin: 0 }, { text: same('gracefully'), bin: 1 }, { text: same('softly'), bin: 1 }, { text: same('called'), bin: 0 }, { text: same('loudly'), bin: 1 }],
          why: bi('An adverb tells how an action is done.', 'adverb बताता है कि काम कैसे हुआ।'),
        },
        {
          prompt: bi('Same sound pairs or not?', 'एक जैसी ध्वनि या नहीं?'),
          bins: [bi('Homophones', 'समध्वनि शब्द'), bi('Not homophones', 'समध्वनि नहीं')],
          items: [{ text: same('sun - son'), bin: 0 }, { text: same('see - sea'), bin: 0 }, { text: same('dew - due'), bin: 0 }, { text: same('cat - dog'), bin: 1 }, { text: same('big - beak'), bin: 1 }],
          why: bi('Homophones sound the same but are spelt differently.', 'homophones एक जैसे सुनाई देते हैं पर वर्तनी अलग होती है।'),
        },
      ],
    },
    {
      id: 'english-ch1-picture-quiz',
      kind: 'quiz',
      title: bi('Picture quiz', 'चित्र प्रश्नोत्तरी'),
      rounds: [
        {
          question: bi('Who is on the limb?', 'डाल पर कौन बैठा है?'),
          options: [same('the Raven'), same('the Fox'), same('Rama')],
          answer: 0,
          why: bi('The Raven perched upon a limb.', 'कौआ डाल पर बैठा था।'),
          scene: picture(d => {
            limbTree(d, 80);
            animal(d, 'bird', { at: [160, 98], scale: 0.85, start: 0.6 });
            ground(d);
          }),
        },
        {
          question: bi('Who is under the tree?', 'पेड़ के नीचे कौन है?'),
          options: [same('the Fox'), same('the Raven'), same('the sage')],
          answer: 0,
          why: bi('The Fox looked up at the Raven.', 'लोमड़ी ऊपर कौए को देख रही थी।'),
          scene: picture(d => {
            limbTree(d, 60);
            ground(d);
            glyph(d, fox, { at: [220, 176], size: 28, facing: 'left', standing: true });
          }),
        },
        {
          question: bi('What does the Fox say?', 'लोमड़ी क्या कह रही है?'),
          options: [same('You are handsome!'), same('Ha-ha!'), same('Rama!')],
          answer: 0,
          why: bi('The Fox praises the Raven first.', 'पहले लोमड़ी कौए की तारीफ़ करती है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, fox, { at: [110, 176], size: 28, standing: true });
            bubble(d, [215, 100], '...', [130, 140], { w: 70 });
          }),
        },
        {
          question: bi('Who runs to the house?', 'घर की ओर कौन दौड़ रहा है?'),
          options: [same('the kotwal'), same('the thief'), same('the sage')],
          answer: 0,
          why: bi('The kotwal Rama ran to the house.', 'कोतवाल राम घर की ओर दौड़ा।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [110, 196], pose: 'run', look: 'adult', height: 100 });
            thing(d, 'house', { at: [235, 196], size: 45 });
          }),
        },
        {
          question: bi('What is the dog doing?', 'कुत्ता क्या कर रहा है?'),
          options: [same('is jumping'), same('is sleeping'), same('is eating')],
          answer: 0,
          why: bi('Present progressive: is + jump + ing.', 'is + jump + ing = is jumping।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'dog', { at: [160, 196], scale: 1.2, action: 'jump' });
          }),
        },
      ],
    },
  ],
};
