/**
 * Chapter games for Class 5 English (Santoor), chapter 10: Glass Bangles (काँच की चूड़ियाँ).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Word lists (making steps, laddu steps, crafts) come from the lesson file, so games and pictures agree.
 * Let us Listen (put the laddu steps in order after hearing them) is given as reading, then ordered.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { pic } from '@/lineart/gen/class5/english/kit';
import { CRAFTS, LADDU, MAKING } from '@/lineart/lessons/class5/english/ch10';

const one = (word: string, size = 60) =>
  picture(d => {
    pic(d, word, [160, 115], size);
  });

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 10,
  topicId: 'class5.english.10',
  games: [
    {
      id: 'c5-english-ch10-story-quiz',
      kind: 'quiz',
      title: bi('Glass Bangles', 'पाठ: Glass Bangles'),
      intro: bi('Think about the story. Choose one answer.', 'कहानी के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Which town is famous for glass bangles?', 'कौन-सा शहर काँच की चूड़ियों के लिए मशहूर है?'), options: [same('Firozabad'), same('Jaipur'), same('Madhubani')], answer: 0, why: bi('Firozabad in Uttar Pradesh.', 'उत्तर प्रदेश का फ़िरोज़ाबाद।'), scene: one('bangles', 50) },
        { question: bi('Where is the glass heated?', 'काँच कहाँ गरम होता है?'), options: [same('in a pot'), same('in a furnace'), same('in the sun')], answer: 1, why: bi('A furnace is a very hot oven.', 'भट्ठी बहुत गरम चूल्हा है।'), scene: one('furnace', 60) },
        { question: bi('Who is Ananya?', 'अनन्या कौन है?'), options: [same('a customer'), same('Ravi’s sister'), same('Ravi’s daughter')], answer: 2, why: bi('She finished school and joined her father.', 'उसने स्कूल पूरा करके पिता का साथ दिया।') },
        { question: bi('What did Ananya add to the bangles?', 'अनन्या ने चूड़ियों में क्या जोड़ा?'), options: [same('flowers and shapes'), same('gold coins'), same('bells')], answer: 0, why: bi('She mixed old and new designs.', 'उसने पुराने और नए डिज़ाइन मिलाए।') },
        { question: bi('When do people buy the most bangles?', 'लोग सबसे ज़्यादा चूड़ियाँ कब खरीदते हैं?'), options: [same('in the rains'), same('at Diwali'), same('at night only')], answer: 1, why: bi('Diwali is the festival of lights.', 'दीवाली रोशनी का त्योहार है।'), scene: one('diya', 50) },
      ],
    },
    {
      id: 'c5-english-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Ravi was a glass artisan.'), isTrue: true, why: bi('His family made bangles for years.', 'उसका परिवार सालों से चूड़ियाँ बनाता था।') },
        { statement: same('Ravi liked Ananya’s designs at once.'), isTrue: false, why: bi('He was unsure at first, then liked them.', 'पहले वह झिझका, फिर पसंद आए।') },
        { statement: same('The new bangles gave more people work.'), isTrue: true, why: bi('Artisans, packers and drivers got work.', 'कारीगरों, पैकरों और ड्राइवरों को काम मिला।') },
        { statement: same('A gullak is a kind of bangle.'), isTrue: false, why: bi('A gullak is a piggy bank.', 'गुल्लक पैसे जमा करने का बर्तन है।') },
        { statement: same('Interest is extra money the bank adds.'), isTrue: true, why: bi('It is a reward for saving.', 'यह बचत का इनाम है।') },
        { statement: same('A question ends with a full stop.'), isTrue: false, why: bi('It ends with a question mark.', 'यह प्रश्न चिह्न पर खत्म होता है।') },
      ],
    },
    {
      id: 'c5-english-ch10-fill',
      kind: 'fill_blank',
      title: bi('Which happened first?', 'पहले क्या हुआ?'),
      intro: bi('Choose the words that fit the gap.', 'खाली जगह के लिए सही शब्द चुनो।'),
      rounds: [
        { sentence: same('The film ___ when we reached the hall.'), options: [same('had ended'), same('ends'), same('will end')], answer: 0, why: bi('It ended first, so: had ended.', 'पहले खत्म हुई: had ended।') },
        { sentence: same('Ananya ___ school before she joined.'), options: [same('finishes'), same('had finished'), same('will finish')], answer: 1, why: bi('School came first.', 'स्कूल पहले पूरा हुआ।') },
        { sentence: same('I ___ the TV when the bell rang.'), options: [same('switch off'), same('will switch off'), same('had switched off')], answer: 2, why: bi('Switching off came first.', 'TV पहले बंद हुआ।') },
        { sentence: same('Sam ___ the table when the phone rang.'), options: [same('had set'), same('sets'), same('will set')], answer: 0, why: bi('The table was set first.', 'मेज़ पहले लगी।') },
        { sentence: same('The crowd ___ when we got to the market.'), options: [same('will leave'), same('had left'), same('leaves')], answer: 1, why: bi('The crowd left first.', 'भीड़ पहले चली गई।') },
      ],
    },
    {
      id: 'c5-english-ch10-match',
      kind: 'match',
      title: bi('Match them', 'जोड़े बनाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join each craft to its place.', 'हर कला को उसकी जगह से जोड़ो।'), pairs: CRAFTS.map(([craft, place]) => ({ left: same(craft), right: same(place) })), why: bi('Crafts of India.', 'भारत की कलाएँ।') },
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: [{ left: same('artisan'), right: same('skilled hand-worker') }, { left: same('furnace'), right: same('very hot oven') }, { left: same('floral'), right: same('made of flowers') }, { left: same('clinking'), right: same('glass knocking glass') }], why: bi('The new words of the story.', 'कहानी के नए शब्द।') },
        { prompt: bi('Join each word to a word that goes with it.', 'हर शब्द को साथ जाने वाले शब्द से जोड़ो।'), pairs: [{ left: same('festival'), right: same('sweets') }, { left: same('bangle'), right: same('glass') }, { left: same('school'), right: same('teacher') }, { left: same('bank'), right: same('money') }], why: bi('Words we think of together.', 'साथ याद आने वाले शब्द।') },
        { prompt: bi('Join each mark to its name.', 'हर चिह्न को उसके नाम से जोड़ो।'), pairs: [{ left: same('.'), right: same('full stop') }, { left: same('?'), right: same('question mark') }, { left: same(','), right: same('comma') }, { left: same('!'), right: same('exclamation mark') }], why: bi('Marks that end or split sentences.', 'वाक्य खत्म करने या बाँटने वाले चिह्न।') },
        { prompt: bi('Join the words with the same first letter.', 'एक ही पहले अक्षर वाले शब्द जोड़ो।'), pairs: [{ left: same('big'), right: same('bangles') }, { left: same('green'), right: same('glass') }, { left: same('tiny'), right: same('turtles') }, { left: same('six'), right: same('shells') }], why: bi('Look at the first letter.', 'पहला अक्षर देखो।') },
      ],
    },
    {
      id: 'c5-english-ch10-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make a glass bangle', 'काँच की चूड़ी बनाओ'), items: MAKING.map(same), why: bi('Heat, shape, colour, cool.', 'गरम, आकार, रंग, ठंडा।') },
        { prompt: bi('Make besan laddus', 'बेसन के लड्डू बनाओ'), items: LADDU.map(same), why: bi('Roast, mix, cool, roll, decorate.', 'भूनो, मिलाओ, ठंडा करो, गोल करो, सजाओ।') },
        { prompt: bi('The story', 'कहानी'), items: [same('Ananya finishes school.'), same('She tries new designs.'), same('They make a Diwali set.'), same('The bangles sell well.')], why: bi('Idea, work, success.', 'विचार, काम, सफलता।') },
        { prompt: bi('Make a rangoli', 'रंगोली बनाओ'), items: [same('draw the dots'), same('join them with lines'), same('add a flower'), same('fill in colours')], why: bi('Dots first, colours last.', 'पहले बिंदु, आख़िर में रंग।') },
        { prompt: bi('Save in a bank', 'बैंक में बचाओ'), items: [same('get Rs 50 as a gift'), same('put it in the bank'), same('wait one year'), same('get Rs 5 interest')], why: bi('Saving earns interest.', 'बचत पर ब्याज मिलता है।') },
      ],
    },
    {
      id: 'c5-english-ch10-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Telling or asking?', 'बताने वाला या पूछने वाला?'), bins: [bi('Ends with .', '. पर खत्म'), bi('Ends with ?', '? पर खत्म')], items: [{ text: same('The bangles are new'), bin: 0 }, { text: same('Ravi works hard'), bin: 0 }, { text: same('Diwali is here'), bin: 0 }, { text: same('Did they sell well'), bin: 1 }, { text: same('Who is Ananya'), bin: 1 }, { text: same('Where is Firozabad'), bin: 1 }], why: bi('Asking sentences need a question mark.', 'पूछने वाले वाक्य में ? चाहिए।') },
        { prompt: bi('Needs a capital letter?', 'बड़ा अक्षर चाहिए?'), bins: [bi('Name: capital', 'नाम: बड़ा अक्षर'), bi('Not a name', 'नाम नहीं')], items: [{ text: same('ravi'), bin: 0 }, { text: same('diwali'), bin: 0 }, { text: same('firozabad'), bin: 0 }, { text: same('bangle'), bin: 1 }, { text: same('glass'), bin: 1 }, { text: same('festival'), bin: 1 }], why: bi('Names of people, places and festivals start with a capital.', 'लोगों, जगहों, त्योहारों के नाम बड़े अक्षर से।') },
        { prompt: bi('Bangle making or laddu making?', 'चूड़ी बनाना या लड्डू बनाना?'), bins: [bi('Bangles', 'चूड़ियाँ'), bi('Laddus', 'लड्डू')], items: [{ text: same('furnace'), bin: 0 }, { text: same('glass'), bin: 0 }, { text: same('designs'), bin: 0 }, { text: same('gram flour'), bin: 1 }, { text: same('ghee'), bin: 1 }, { text: same('chopped nuts'), bin: 1 }], why: bi('Two kinds of making.', 'दो तरह का बनाना।') },
        { prompt: bi('Which happened first?', 'पहले क्या हुआ?'), bins: [bi('First (had)', 'पहले (had)'), bi('Second', 'बाद में')], items: [{ text: same('had left'), bin: 0 }, { text: same('had finished'), bin: 0 }, { text: same('had stopped'), bin: 0 }, { text: same('reached'), bin: 1 }, { text: same('joined'), bin: 1 }, { text: same('went out'), bin: 1 }], why: bi('The had action comes first.', 'had वाला काम पहले होता है।') },
        { prompt: bi('Same first letter or not?', 'एक ही पहला अक्षर या नहीं?'), bins: [bi('Same letter', 'एक अक्षर'), bi('Mixed letters', 'अलग अक्षर')], items: [{ text: same('pretty pink pots'), bin: 0 }, { text: same('green glass globes'), bin: 0 }, { text: same('ten tiny tins'), bin: 0 }, { text: same('a red book'), bin: 1 }, { text: same('the tall tree'), bin: 1 }], why: bi('Check the first letter of every word.', 'हर शब्द का पहला अक्षर देखो।') },
      ],
    },
  ],
};
