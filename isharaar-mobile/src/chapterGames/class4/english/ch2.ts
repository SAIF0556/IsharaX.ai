/**
 * Chapter games for Class 4 English (Santoor), chapter 2: The Tinkling Bells (टनटनाती घंटियाँ).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Money comes from the lesson file's constants, so the games and the pictures always agree.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import { pic } from '@/lineart/gen/class4/english/kit';
import { BELLS_PRICE, CHANGE_GIVEN_TOTAL, EXTRA, HEIGHTS, NOTE_GIVEN, PINEAPPLE_COST, PINEAPPLE_PRICE, PINEAPPLES, RIGHT_CHANGE } from '@/lineart/lessons/class4/english/ch2';

const rs = (n: number) => same(`₹${n}`);

/** One thing from the story, large. */
const one = (word: string, size = 50) =>
  picture(d => {
    pic(d, word, [160, 110], size);
  });

/** The three friends, from tall to tallest. */
const friends = picture(d => {
  ground(d, 200);
  HEIGHTS.forEach(([name, look, h], i) => {
    front(d, { at: [70 + i * 90, 200], height: h, look, start: i * 0.3 });
    d.text([70 + i * 90, 222], name, { size: 15, at: i * 0.3 + 0.2 });
  });
});

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 2,
  topicId: 'class4.english.2',
  games: [
    {
      id: 'c4-english-ch2-story-quiz',
      kind: 'quiz',
      title: bi('The story: The Tinkling Bells', 'कहानी: The Tinkling Bells'),
      intro: bi('Think about the story. Choose one answer.', 'कहानी के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Who is Tara?', 'तारा कौन है?'), options: [same('Chinna’s pet kid'), same('Chinna’s sister'), same('Chacha’s cat')], answer: 0, why: bi('Tara is Chinna’s pet kid, a baby goat.', 'तारा चिन्ना की पालतू बकरी का बच्चा है।'), scene: one('goat', 60) },
        { question: bi('What did Chinna want to buy?', 'चिन्ना क्या खरीदना चाहता था?'), options: [same('tinkling bells'), same('a ball'), same('a book')], answer: 0, why: bi('He saw shiny bells at Chacha’s shop.', 'उसने चाचा की दुकान पर चमकती घंटियाँ देखीं।'), scene: one('bells', 50) },
        { question: bi('Why was Chinna upset?', 'चिन्ना दुखी क्यों था?'), options: [same('His money was missing.'), same('Tara ran away.'), same('The shop was closed.')], answer: 0, why: bi('The money from Dadaji was not in his pocket.', 'दादाजी के दिए पैसे उसकी जेब में नहीं थे।') },
        { question: bi('How did Amma help Chinna feel better?', 'अम्मा ने चिन्ना को कैसे संभाला?'), options: [same('She hugged him and gave money.'), same('She bought him a bicycle.'), same('She sent him to bed.')], answer: 0, why: bi('She wiped his tears and said she would give money.', 'उसने आँसू पोंछे और पैसे देने की बात कही।') },
        { question: bi('What was the fruit seller’s mistake?', 'फल वाले से क्या गलती हुई?'), options: [same('He gave extra change.'), same('He gave three pineapples.'), same('He kept the money.')], answer: 0, why: bi(`He gave ₹${CHANGE_GIVEN_TOTAL} instead of ₹${RIGHT_CHANGE}.`, `उसने ₹${RIGHT_CHANGE} की जगह ₹${CHANGE_GIVEN_TOTAL} दे दिए।`) },
        { question: bi('How did Chinna buy the bells in the end?', 'आख़िर में चिन्ना ने घंटियाँ कैसे खरीदीं?'), options: [same('With money from Amma'), same('With the extra money'), same('Chacha gave them free')], answer: 0, why: bi('He returned the extra money. Amma then took him to buy the bells.', 'उसने ज़्यादा पैसे लौटाए। फिर अम्मा उसे घंटियाँ दिलाने ले गई।') },
      ],
    },
    {
      id: 'c4-english-ch2-money-quiz',
      kind: 'quiz',
      title: bi('Money in the story', 'कहानी में पैसे'),
      intro: bi('Count the money. Choose one answer.', 'पैसे गिनो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('How much did the bells cost?', 'घंटियों का दाम कितना था?'), options: [rs(BELLS_PRICE), rs(PINEAPPLE_PRICE), rs(NOTE_GIVEN)], answer: 0, why: bi(`Chacha said: ${BELLS_PRICE} rupees, please.`, `चाचा ने ${BELLS_PRICE} रुपये बताए।`) },
        { question: bi('How much did one pineapple cost?', 'एक अनानास का दाम कितना था?'), options: [rs(PINEAPPLE_PRICE), rs(PINEAPPLE_COST), rs(BELLS_PRICE)], answer: 0, why: bi(`Each pineapple cost ${PINEAPPLE_PRICE} rupees.`, `एक अनानास ${PINEAPPLE_PRICE} रुपये का था।`), scene: one('pineapple', 50) },
        { question: bi(`How much for ${PINEAPPLES} pineapples?`, `${PINEAPPLES} अनानास कितने के हुए?`), options: [rs(PINEAPPLE_COST), rs(NOTE_GIVEN), rs(PINEAPPLE_PRICE)], answer: 0, why: bi(`${PINEAPPLE_PRICE} + ${PINEAPPLE_PRICE} = ${PINEAPPLE_COST}.`, `${PINEAPPLE_PRICE} + ${PINEAPPLE_PRICE} = ${PINEAPPLE_COST}।`) },
        { question: bi(`Amma gave ₹${NOTE_GIVEN}. What was the right change?`, `अम्मा ने ₹${NOTE_GIVEN} दिए। सही change कितना था?`), options: [rs(RIGHT_CHANGE), rs(CHANGE_GIVEN_TOTAL), rs(PINEAPPLE_PRICE)], answer: 0, why: bi(`${NOTE_GIVEN} − ${PINEAPPLE_COST} = ${RIGHT_CHANGE}.`, `${NOTE_GIVEN} − ${PINEAPPLE_COST} = ${RIGHT_CHANGE}।`) },
        { question: bi('How much did the seller give Chinna?', 'फल वाले ने चिन्ना को कितने दिए?'), options: [rs(CHANGE_GIVEN_TOTAL), rs(RIGHT_CHANGE), rs(NOTE_GIVEN)], answer: 0, why: bi('Two ten-rupee notes make twenty rupees.', 'दस-दस के दो नोट = बीस रुपये।') },
        { question: bi('How much extra was it?', 'कितने ज़्यादा थे?'), options: [rs(EXTRA), rs(CHANGE_GIVEN_TOTAL), rs(PINEAPPLE_PRICE)], answer: 0, why: bi(`${CHANGE_GIVEN_TOTAL} − ${RIGHT_CHANGE} = ${EXTRA}.`, `${CHANGE_GIVEN_TOTAL} − ${RIGHT_CHANGE} = ${EXTRA}।`) },
      ],
    },
    {
      id: 'c4-english-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Chinna wanted the bells for his bicycle.'), isTrue: false, why: bi('He wanted them for his pet kid Tara.', 'वह उन्हें अपनी तारा के लिए चाहता था।') },
        { statement: same('Kamala comforted Chinna when he came home sad.'), isTrue: true, why: bi('She hugged him and wiped his tears.', 'उसने उसे गले लगाया और आँसू पोंछे।') },
        { statement: same('The seller gave Chinna twenty rupees extra.'), isTrue: false, why: bi(`He gave ${EXTRA} rupees extra, not twenty.`, `उसने ${EXTRA} रुपये ज़्यादा दिए, बीस नहीं।`) },
        { statement: same('Chinna kept the extra money for chocolates.'), isTrue: false, why: bi('He gave the extra money back.', 'उसने ज़्यादा पैसे लौटा दिए।') },
        { statement: same('The seller was happy when Chinna gave it back.'), isTrue: true, why: bi('He called Chinna an honest boy.', 'उसने चिन्ना को ईमानदार लड़का कहा।') },
        { statement: same('A kid can mean a baby goat.'), isTrue: true, why: bi('A goat younger than six months is a kid.', 'छह महीने से छोटी बकरी को kid कहते हैं।') },
      ],
    },
    {
      id: 'c4-english-ch2-order',
      kind: 'order',
      title: bi('Put the story in order', 'कहानी क्रम में लगाओ'),
      intro: bi('Put the cards in the order of the story.', 'कार्ड कहानी के क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('What happened first?', 'पहले क्या हुआ?'), items: [same('Chinna saw bells for Tara.'), same('His money was missing.'), same('He told Amma and cried.'), same('They went to the market.')], why: bi('Bells, lost money, Amma, market.', 'घंटियाँ, खोए पैसे, अम्मा, बाज़ार।') },
        { prompt: bi('What happened next?', 'फिर क्या हुआ?'), items: [same('The seller gave extra change.'), same('Amma said it was stealing.'), same('Chinna returned the money.'), same('He bought the bells.'), same('He tied them on Tara.')], why: bi('Mistake, Amma’s words, money back, bells, Tara.', 'गलती, अम्मा की बात, पैसे लौटाए, घंटियाँ, तारा।') },
        { prompt: bi('At home, in order', 'घर पर, क्रम से'), items: [same('shoes in the corner'), same('bag on the table'), same('head on the table')], why: bi('Shoes off first, then the bag, then he rested his head.', 'पहले जूते, फिर बस्ता, फिर सिर टिकाया।') },
        { prompt: bi('From tall to tallest', 'लंबे से सबसे लंबे तक'), items: [same('Chinna'), same('Charu'), same('Jasmine')], why: bi('First Chinna, then Charu, then Jasmine: each one is taller.', 'पहले चिन्ना, फिर चारु, फिर जैस्मिन: हर अगला ज़्यादा लंबा है।') },
        { prompt: bi('Make the word steps', 'शब्द के रूप क्रम से'), items: [same('small'), same('smaller'), same('smallest')], why: bi('small, then -er, then -est.', 'small, फिर -er, फिर -est।') },
      ],
    },
    {
      id: 'c4-english-ch2-fill',
      kind: 'fill_blank',
      title: bi('-er or -est?', '-er या -est?'),
      intro: bi('Choose the right word.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: same('I am ___ than my brother.'), options: [same('taller'), same('tallest')], answer: 0, why: bi('Two people and than: -er.', 'दो लोग और than: -er।') },
        { sentence: same('January is the ___ month of the year.'), options: [same('coldest'), same('colder')], answer: 0, why: bi('One month out of the whole year: -est.', 'पूरे साल में से एक महीना: -est।') },
        { sentence: same('An ant is ___ than an elephant.'), options: [same('smaller'), same('smallest')], answer: 0, why: bi('Two animals and than: -er.', 'दो जानवर और than: -er।') },
        { sentence: same('My sister is ___ than me.'), options: [same('smarter'), same('smartest')], answer: 0, why: bi('Two people: -er.', 'दो लोग: -er।') },
        { sentence: same('Jay was the ___ person in the race.'), options: [same('fastest'), same('faster')], answer: 0, why: bi('One out of everyone in the race: -est.', 'दौड़ में सबमें से एक: -est।') },
        { sentence: same('Jasmine is the ___ in the group.'), options: [same('tallest'), same('taller'), same('tall')], answer: 0, why: bi('A whole group: -est.', 'पूरा समूह: -est।') },
      ],
    },
    {
      id: 'c4-english-ch2-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Word and its opposite', 'शब्द और उसका उल्टा'), pairs: [{ left: same('beautiful'), right: same('ugly') }, { left: same('reward'), right: same('punishment') }, { left: same('buy'), right: same('sell') }, { left: same('whispered'), right: same('shouted') }], why: bi('These opposites are from the story.', 'ये उल्टे शब्द कहानी से हैं।') },
        { prompt: bi('Value word and meaning', 'गुण-शब्द और मतलब'), pairs: [{ left: same('honest'), right: bi('tells the truth', 'सच बोलता है') }, { left: same('kind'), right: bi('helps others', 'दूसरों की मदद करता है') }, { left: same('calm'), right: bi('quiet, not upset', 'शांत') }, { left: same('fair'), right: bi('equal for all', 'सबके लिए बराबर') }], why: bi('Good values from the word search.', 'शब्द-खोज के अच्छे गुण।') },
        { prompt: bi('Same meaning', 'एक जैसा मतलब'), pairs: [{ left: same('beautiful'), right: same('attractive') }, { left: same('reward'), right: same('prize') }, { left: same('buy'), right: same('purchase') }, { left: same('whispered'), right: same('murmured') }], why: bi('These words mean almost the same.', 'इन शब्दों का मतलब लगभग एक है।') },
        { prompt: bi('Baby animal and its mother', 'जानवर का बच्चा और उसकी माँ'), pairs: [{ left: same('kid'), right: same('goat') }, { left: same('puppy'), right: same('dog') }, { left: same('calf'), right: same('cow') }, { left: same('kitten'), right: same('cat') }], why: bi('A kid is a baby goat, like a puppy is a baby dog.', 'Kid बकरी का बच्चा है, जैसे puppy कुत्ते का।') },
        { prompt: bi('Who said it?', 'किसने कहा?'), pairs: [{ left: same('Ten rupees, please.'), right: same('Chacha') }, { left: same('What happened, Chinna?'), right: same('Kamala') }, { left: same('You are an honest boy.'), right: same('the fruit seller') }], why: bi('Chacha sold bells; Amma asked; the seller praised.', 'चाचा ने दाम बताया; अम्मा ने पूछा; फल वाले ने तारीफ़ की।') },
      ],
    },
    {
      id: 'c4-english-ch2-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Is it honest or not honest?', 'ईमानदारी है या नहीं?'), bins: [bi('honest', 'ईमानदार'), bi('not honest', 'बेईमान')], items: [{ text: same('returning extra change'), bin: 0 }, { text: same('keeping extra change'), bin: 1 }, { text: same('telling the truth'), bin: 0 }, { text: same('copying answers'), bin: 1 }, { text: same('saying sorry'), bin: 0 }, { text: same('taking without asking'), bin: 1 }], why: bi('Honest people tell the truth and keep only what is theirs.', 'ईमानदार सच बोलते हैं और वही रखते हैं जो उनका है।') },
        { prompt: bi('Two things, or a whole group?', 'दो की तुलना या पूरा समूह?'), bins: [same('-er'), same('-est')], items: [{ text: same('taller than Chinna'), bin: 0 }, { text: same('the tallest of all'), bin: 1 }, { text: same('smaller than an elephant'), bin: 0 }, { text: same('the coldest month'), bin: 1 }], why: bi('-er with than for two; -est with the for a group.', 'दो के लिए -er और than; समूह के लिए -est और the।') },
        { prompt: bi('Fruit or vegetable?', 'फल या सब्ज़ी?'), bins: [bi('fruit', 'फल'), bi('vegetable', 'सब्ज़ी')], items: [{ text: same('apple'), bin: 0 }, { text: same('brinjal'), bin: 1 }, { text: same('mango'), bin: 0 }, { text: same('pineapple'), bin: 0 }, { text: same('carrot'), bin: 1 }], why: bi('Apples, mangoes and pineapples are fruits. Brinjals and carrots are vegetables.', 'सेब, आम, अनानास फल हैं; बैंगन और गाजर सब्ज़ियाँ।') },
        { prompt: bi('How did Chinna feel?', 'चिन्ना को कैसा लगा?'), bins: [bi('happy', 'खुश'), bi('sad', 'उदास')], items: [{ text: same('money missing'), bin: 1 }, { text: same('bells for Tara'), bin: 0 }, { text: same('giving back the bells'), bin: 1 }, { text: same('praised by the seller'), bin: 0 }], why: bi('He was sad when he lost money and happy in the end.', 'पैसे खोने पर उदास, अंत में खुश।') },
        { prompt: bi('A good value or not?', 'अच्छा गुण है या नहीं?'), bins: [bi('good value', 'अच्छा गुण'), bi('not good', 'अच्छा नहीं')], items: [{ text: same('respect'), bin: 0 }, { text: same('stealing'), bin: 1 }, { text: same('courage'), bin: 0 }, { text: same('lying'), bin: 1 }, { text: same('peace'), bin: 0 }], why: bi('Respect, courage and peace are good values.', 'Respect, courage और peace अच्छे गुण हैं।') },
      ],
    },
    {
      id: 'c4-english-ch2-tall-quiz',
      kind: 'quiz',
      title: bi('Who is taller?', 'कौन ज़्यादा लंबा है?'),
      intro: bi('Look at the three friends.', 'तीनों दोस्तों को देखो।'),
      rounds: [
        { question: bi('Who is the tallest?', 'सबसे लंबा कौन है?'), options: [same('Jasmine'), same('Charu'), same('Chinna')], answer: 0, why: bi('Of the three friends, Jasmine is the tallest.', 'तीनों दोस्तों में जैस्मिन सबसे लंबी है।'), scene: friends },
        { question: bi('Charu is ___ than Chinna.', 'Charu is ___ than Chinna.'), options: [same('taller'), same('shorter'), same('tallest')], answer: 0, why: bi('Charu’s head is higher than Chinna’s.', 'चारु का सिर चिन्ना से ऊँचा है।'), scene: friends },
        { question: bi('Chinna is ___ than Jasmine.', 'Chinna is ___ than Jasmine.'), options: [same('shorter'), same('taller'), same('shortest')], answer: 0, why: bi('Chinna is not as tall as Jasmine.', 'चिन्ना जैस्मिन जितना लंबा नहीं है।'), scene: friends },
        { question: bi('Who is the shortest?', 'सबसे छोटा कौन है?'), options: [same('Chinna'), same('Jasmine'), same('Charu')], answer: 0, why: bi('Chinna is the shortest of the three.', 'चिन्ना तीनों में सबसे छोटा है।'), scene: friends },
        { question: bi('February is the ___ month of the year.', 'February is the ___ month of the year.'), options: [same('shortest'), same('shorter'), same('short')], answer: 0, why: bi('It has the fewest days of all months.', 'इसमें सब महीनों से कम दिन होते हैं।') },
      ],
    },
  ],
};
