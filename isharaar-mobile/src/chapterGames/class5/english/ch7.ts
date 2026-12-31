/**
 * Chapter games for Class 5 English (Santoor), chapter 7: Gilli Danda (गिल्ली डंडा).
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 * Word lists (prefixes, nouns, possessives, doubles, opposites) come from the lesson file, so games and pictures agree.
 * Let us Listen (do the action the teacher says) becomes a reading match: phrase to action.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import { danda, gilli, NOUNS, OPPOSITES, POSSESSIVES, PREFIXES } from '@/lineart/lessons/class5/english/ch7';

const stick = (len: number) =>
  picture(d => {
    if (len > 100) danda(d, [160 - len / 2, 120], [160 + len / 2, 120], 0);
    else gilli(d, [160, 120], len, 0, 0);
  });
const sunny = picture(d => {
  ground(d, 200);
  thing(d, 'sun', { at: [270, 50], size: 26 });
  front(d, { at: [120, 200], height: 100, look: 'girl', pose: 'clap' });
});
const catcher = picture(d => {
  ground(d, 200);
  person(d, { at: [160, 200], pose: 'catch', height: 110, look: 'boy' });
});

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 5,
  subject: 'english',
  chapter: 7,
  topicId: 'class5.english.7',
  games: [
    {
      id: 'c5-english-ch7-poem-quiz',
      kind: 'quiz',
      title: bi('The poem: Gilli Danda', 'कविता: Gilli Danda'),
      intro: bi('Think about the poem. Choose one answer.', 'कविता के बारे में सोचो। एक उत्तर चुनो।'),
      rounds: [
        { question: bi('Which is the long stick?', 'लंबा डंडा कौन-सा है?'), options: [same('gilli'), same('danda'), same('bat')], answer: 1, why: bi('The danda is long; the gilli is short.', 'डंडा लंबा, गिल्ली छोटी।'), scene: stick(220) },
        { question: bi('Which is the short stick with pointed ends?', 'नुकीले सिरों वाली छोटी लकड़ी कौन-सी है?'), options: [same('gilli'), same('danda'), same('wicket')], answer: 0, why: bi('The gilli is hit into the air.', 'गिल्ली को हवा में मारा जाता है।'), scene: stick(80) },
        { question: bi('How do the players feel?', 'खिलाड़ी कैसा महसूस करते हैं?'), options: [same('sad'), same('scared'), same('happy and free')], answer: 2, why: bi('They laugh and have fun.', 'वे हँसते हैं और मज़ा करते हैं।'), scene: sunny },
        { question: bi('Where do the children play?', 'बच्चे कहाँ खेलते हैं?'), options: [same('in the playground'), same('in a classroom'), same('in a shop')], answer: 0, why: bi('Outside, under the sunny sky.', 'बाहर, धूप भरे आसमान के नीचे।') },
        { question: bi('What do the other players do?', 'बाकी खिलाड़ी क्या करते हैं?'), options: [same('try to catch the gilli'), same('go home'), same('hide the danda')], answer: 0, why: bi('Catching it gets the hitter out.', 'पकड़ने से मारने वाला आउट होता है।'), scene: catcher },
        { question: bi('What happens when the danda hits the gilli?', 'डंडा गिल्ली को लगे तो क्या होता है?'), options: [same('It breaks.'), same('It flies up high.'), same('It sinks.')], answer: 1, why: bi('The gilli flies high into the sky.', 'गिल्ली आसमान में ऊँची उड़ती है।') },
        { question: bi('What is gilli danda called in English?', 'अंग्रेज़ी में गिल्ली डंडा को क्या कहते हैं?'), options: [same('cricket'), same('hockey'), same('tip-cat')], answer: 2, why: bi('It is called tip-cat.', 'इसे tip-cat कहते हैं।') },
      ],
    },
    {
      id: 'c5-english-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Other players try to catch the gilli.'), isTrue: true, why: bi('Catching it gets the hitter out.', 'पकड़ने से मारने वाला आउट होता है।') },
        { statement: same('un- means again.'), isTrue: false, why: bi('un- means not; re- means again.', 'un- = नहीं, re- = फिर से।') },
        { statement: same('happiness is an abstract noun.'), isTrue: true, why: bi('It is a feeling; we cannot touch it.', 'यह भाव है; इसे छू नहीं सकते।') },
        { statement: same('We can touch a spoon.'), isTrue: true, why: bi('A spoon is a thing.', 'चम्मच एक चीज़ है।') },
        { statement: same('A question ends with a full stop.'), isTrue: false, why: bi('It ends with a question mark.', 'यह ? पर खत्म होता है।') },
        { statement: same('The word apple has a double p.'), isTrue: true, why: bi('a-pp-le.', 'a-pp-le।') },
      ],
    },
    {
      id: 'c5-english-ch7-fill',
      kind: 'fill_blank',
      title: bi('Whose is it?', 'किसका है?'),
      intro: bi('Choose the word that fits the gap.', 'खाली जगह के लिए सही शब्द चुनो।'),
      rounds: [
        { sentence: same('These crayons belong to me. They are ___.'), options: [same('mine'), same('yours'), same('theirs')], answer: 0, why: bi('me, mine.', 'me से mine।') },
        { sentence: same('The bowls belong to her. They are ___.'), options: [same('his'), same('hers'), same('ours')], answer: 1, why: bi('her, hers.', 'her से hers।') },
        { sentence: same('We have a cow. The cow is ___.'), options: [same('theirs'), same('mine'), same('ours')], answer: 2, why: bi('we, ours.', 'we से ours।') },
        { sentence: same('The house belongs to my cousins. It is ___.'), options: [same('theirs'), same('his'), same('yours')], answer: 0, why: bi('they, theirs.', 'they से theirs।') },
        { sentence: same('Take care of your things. They are ___.'), options: [same('mine'), same('yours'), same('hers')], answer: 1, why: bi('you, yours.', 'you से yours।') },
      ],
    },
    {
      id: 'c5-english-ch7-match',
      kind: 'match',
      title: bi('Match them', 'जोड़े बनाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से जोड़ो।'),
      rounds: [
        { prompt: bi('Join each new word to its meaning.', 'हर नए शब्द को उसके अर्थ से जोड़ो।'), pairs: PREFIXES.slice(2, 6).map(([prefix, word, meaning]) => ({ left: same(prefix + word), right: same(meaning) })), why: bi('un- means not; re- means again.', 'un- = नहीं, re- = फिर से।') },
        { prompt: bi('Join each word to its opposite.', 'हर शब्द को उसके उलटे से जोड़ो।'), pairs: OPPOSITES.slice(0, 4).map(([word, opposite]) => ({ left: same(word), right: same(opposite) })), why: bi('Opposite meanings.', 'उलटे अर्थ।') },
        { prompt: bi('Join each owner to its word.', 'हर मालिक को उसके शब्द से जोड़ो।'), pairs: POSSESSIVES.slice(0, 4).map(([owner, pronoun]) => ({ left: same(owner), right: same(pronoun) })), why: bi('These words show who owns something.', 'ये बताते हैं चीज़ किसकी है।') },
        { prompt: bi('Join each phrase to its action.', 'हर वाक्यांश को उसकी क्रिया से जोड़ो।'), pairs: [{ left: same('Swing and hit'), right: same('swing a pretend danda') }, { left: same('Watch it go'), right: same('raise your arms, look up') }, { left: same('Laughing, playing'), right: same('clap your hands') }, { left: same('Shade your eyes'), right: same('hand above eyebrows') }], why: bi('Read the phrase and do the action.', 'वाक्यांश पढ़ो और क्रिया करो।') },
        { prompt: bi('Join each word to its meaning.', 'हर शब्द को उसके अर्थ से जोड़ो।'), pairs: [{ left: same('gather'), right: same('come together') }, { left: same('quit'), right: same('give up') }, { left: same('underneath'), right: same('below') }, { left: same('golden'), right: same('shining like gold') }], why: bi('The new words of the poem.', 'कविता के नए शब्द।') },
      ],
    },
    {
      id: 'c5-english-ch7-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        { prompt: bi('Can you touch it?', 'क्या तुम इसे छू सकते हो?'), bins: [bi('Can touch', 'छू सकते हैं'), bi('Cannot touch', 'छू नहीं सकते')], items: [...NOUNS.concrete.slice(0, 4).map(text => ({ text: same(text), bin: 0 })), ...NOUNS.abstract.slice(0, 4).map(text => ({ text: same(text), bin: 1 }))], why: bi('Feelings and ideas are abstract nouns.', 'भाव और विचार भाववाचक संज्ञा हैं।') },
        { prompt: bi('un- or re-?', 'un- या re-?'), bins: [same('un-'), same('re-')], items: [{ text: same('happy'), bin: 0 }, { text: same('common'), bin: 0 }, { text: same('aware'), bin: 0 }, { text: same('draw'), bin: 1 }, { text: same('write'), bin: 1 }, { text: same('arrange'), bin: 1 }], why: bi('unhappy, uncommon, unaware; redraw, rewrite, rearrange.', 'unhappy, uncommon, unaware; redraw, rewrite, rearrange।') },
        { prompt: bi('Outdoor or indoor game?', 'बाहर का खेल या अंदर का?'), bins: [bi('Outdoor', 'बाहर'), bi('Indoor', 'अंदर')], items: [{ text: same('gilli danda'), bin: 0 }, { text: same('kabaddi'), bin: 0 }, { text: same('kho-kho'), bin: 0 }, { text: same('chess'), bin: 1 }, { text: same('carrom'), bin: 1 }, { text: same('ludo'), bin: 1 }], why: bi('Outdoor games need open ground.', 'बाहर के खेलों के लिए खुला मैदान चाहिए।') },
        { prompt: bi('Double letter or not?', 'दोहरा अक्षर है या नहीं?'), bins: [bi('Double letter', 'दोहरा अक्षर'), bi('No double', 'दोहरा नहीं')], items: [{ text: same('gilli'), bin: 0 }, { text: same('kitten'), bin: 0 }, { text: same('green'), bin: 0 }, { text: same('danda'), bin: 1 }, { text: same('stick'), bin: 1 }, { text: same('game'), bin: 1 }], why: bi('Look for two same letters side by side.', 'साथ-साथ दो एक जैसे अक्षर देखो।') },
        { prompt: bi('Question or not?', 'प्रश्न है या नहीं?'), bins: [bi('Question', 'प्रश्न'), bi('Not a question', 'प्रश्न नहीं')], items: [{ text: same('Where is the gilli?'), bin: 0 }, { text: same('Can you fly a kite?'), bin: 0 }, { text: same('What time is it?'), bin: 0 }, { text: same('The gilli flies high.'), bin: 1 }, { text: same('We play outside.'), bin: 1 }], why: bi('A question asks something and ends with ?', 'प्रश्न कुछ पूछता है और ? पर खत्म होता है।') },
      ],
    },
    {
      id: 'c5-english-ch7-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make a question', 'प्रश्न बनाओ'), items: [same('Where'), same('are'), same('the'), same('cows?')], why: bi('Question word first, ? at the end.', 'प्रश्नवाचक शब्द पहले, अंत में ?।') },
        { prompt: bi('Make a question', 'प्रश्न बनाओ'), items: [same('Can'), same('you'), same('fly'), same('a kite?')], why: bi('Can comes first in this question.', 'इस प्रश्न में Can पहले आता है।') },
        { prompt: bi('Make a danda', 'डंडा बनाओ'), items: [same('find a firm stick'), same('rub it with a stone'), same('decorate it'), same('test it')], why: bi('Find, smooth, decorate, test.', 'ढूँढो, चिकना करो, सजाओ, जाँचो।') },
        { prompt: bi('Make a gilli', 'गिल्ली बनाओ'), items: [same('find a short stick'), same('sharpen both ends'), same('smooth it'), same('colour it')], why: bi('Shape first, colour last.', 'पहले आकार, आख़िर में रंग।') },
        { prompt: bi('Play the game', 'खेल खेलो'), items: [same('Friends gather.'), same('Tap the gilli up.'), same('Hit it with the danda.'), same('Others try to catch it.')], why: bi('Gather, tap, hit, catch.', 'इकट्ठा, उछालो, मारो, पकड़ो।') },
      ],
    },
  ],
};
