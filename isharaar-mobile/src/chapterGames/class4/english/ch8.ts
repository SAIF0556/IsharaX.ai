/**
 * Chapter games for Class 4 English (Santoor), chapter 8: The Lagori Champions.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { stoneStack, STONES, TEAMS, UNSCRAMBLE } from '@/lineart/lessons/class4/english/ch8';

const stack = (n: number) =>
  picture(d => {
    stoneStack(d, 160, n, 0, 200);
  });

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 4,
  subject: 'english',
  chapter: 8,
  topicId: 'class4.english.8',
  games: [
    {
      id: 'c4-english-ch8-story-quiz',
      kind: 'quiz',
      title: bi('The Lagori match', 'लगोरी मैच'),
      intro: bi('Think about the story.', 'कहानी के बारे में सोचो।'),
      rounds: [
        { question: bi('What is Lagori played with?', 'लगोरी किससे खेलते हैं?'), options: [same('seven flat stones and a ball'), same('a bat and a shuttle'), same('a board and dice')], answer: 0, why: bi('Seven flat stones are stacked; a ball knocks them down.', 'सात चपटे पत्थर और एक गेंद।'), scene: stack(STONES) },
        { question: bi('What is Lagori called in Rajasthan?', 'राजस्थान में लगोरी को क्या कहते हैं?'), options: [same(TEAMS.otherName), same('Kho-kho'), same('Gilli Danda')], answer: 0, why: bi('Prakash calls it Satoliya.', 'प्रकाश इसे सतोलिया कहता है।') },
        { question: bi('Who is the captain of the Sundarpur Tigers?', 'सुंदरपुर टाइगर्स की कप्तान कौन है?'), options: [same('Deepa'), same('Nidhi'), same('Guneet')], answer: 0, why: bi('Deepa is the captain; she runs fast.', 'दीपा कप्तान है।') },
        { question: bi('Why do they want Prakash in the team?', 'वे प्रकाश को टीम में क्यों चाहते हैं?'), options: [same('He is a quick runner.'), same('He is the tallest.'), same('He has a ball.')], answer: 0, why: bi('Guneet says he is a good runner.', 'वह अच्छा धावक है।') },
        { question: bi('Who took the first shot?', 'पहला निशाना किसने लगाया?'), options: [same('Deepa'), same('Ravi'), same('Imran')], answer: 0, why: bi('Deepa threw the ball and the stones scattered.', 'दीपा ने गेंद फेंकी, पत्थर बिखर गए।') },
        { question: bi('What did the villagers do at the end?', 'अंत में गाँव वालों ने क्या किया?'), options: [same('clapped and cheered'), same('went home sadly'), same('stopped the match')], answer: 0, why: bi('They cheered both teams.', 'उन्होंने दोनों टीमों के लिए ताली बजाई।') },
      ],
    },
    {
      id: 'c4-english-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: same('Satoliya is the name used in Sundarpur village.'), isTrue: false, why: bi('Sundarpur calls it Lagori; Rajasthan calls it Satoliya.', 'सुंदरपुर में लगोरी, राजस्थान में सतोलिया।') },
        { statement: same('Ravi plays for the Green Warriors.'), isTrue: false, why: bi('Ravi plays for the Sundarpur Tigers.', 'रवि सुंदरपुर टाइगर्स में है।') },
        { statement: same('Prakash set the seventh stone on top.'), isTrue: true, why: bi('He came just in time.', 'वह ठीक समय पर आया।') },
        { statement: same('Imran warned Deepa about the ball.'), isTrue: true, why: bi('He shouted for her to watch out.', 'उसने उसे सावधान किया।') },
        { statement: same('The Sundarpur Tigers won the match.'), isTrue: true, why: bi('The referee said so at the final whistle.', 'आख़िरी सीटी पर रेफ़री ने बताया।') },
        { statement: same('"What is your name?" is a sentence that tells.'), isTrue: false, why: bi('It asks, so it is a question.', 'यह पूछता है, इसलिए प्रश्न है।') },
      ],
    },
    {
      id: 'c4-english-ch8-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्ड सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('The match', 'मैच'), items: [same('The referee blows the whistle.'), same('Deepa takes the first shot.'), same('The Tigers rebuild the stack.'), same('Prakash sets the seventh stone.'), same('Both teams shake hands.')], why: bi('This is the order of the match.', 'मैच का यही क्रम है।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('The field'), same('is marked'), same('with a boundary.')], why: bi('The field is marked with a boundary.', 'मैदान पर सीमा बनी है।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('Everybody'), same('looked at Prakash'), same('with surprise.')], why: bi('Who, what they did, then how.', 'कौन, क्या किया, फिर कैसे।') },
        { prompt: bi('Make the sentence', 'वाक्य बनाओ'), items: [same('Plants need'), same('fresh water'), same('every day.')], why: bi('Plants need fresh water every day.', 'पौधों को रोज़ ताज़ा पानी चाहिए।') },
        { prompt: bi('Rebuilding the stack', 'ढेर फिर बनाना'), items: [same('Ravi places two stones.'), same('Deepa adds one.'), same('Nidhi adds the fourth and fifth.'), same('Ravi puts the sixth.'), same('Prakash sets the seventh.')], why: bi('Two, one, two, one, one: seven stones.', '2+1+2+1+1 = 7 पत्थर।') },
      ],
    },
    {
      id: 'c4-english-ch8-match',
      kind: 'match',
      title: bi('Match them', 'मिलाओ'),
      rounds: [
        { prompt: bi('Scrambled letters and the word', 'उलझे अक्षर और शब्द'), pairs: UNSCRAMBLE.map(([m, w]) => ({ left: same(m), right: same(w) })), why: bi('Same letters, right order.', 'वही अक्षर, सही क्रम।') },
        { prompt: bi('Word and meaning', 'शब्द और मतलब'), pairs: [{ left: same('referee'), right: same('runs the match') }, { left: same('opponent'), right: same('plays against you') }, { left: same('boundary'), right: same('line around a field') }, { left: same('cousin'), right: same('child of an aunt or uncle') }], why: bi('These are new words from the story.', 'ये कहानी के नए शब्द हैं।') },
        { prompt: bi('Same meaning', 'एक जैसा मतलब'), pairs: [{ left: same('large'), right: same('huge') }, { left: same('praised'), right: same('cheered') }, { left: same('margin'), right: same('border') }, { left: same('repair'), right: same('mend') }], why: bi('Each pair means the same.', 'हर जोड़े का मतलब एक जैसा।') },
        { prompt: bi('Opposites', 'उल्टे शब्द'), pairs: [{ left: same('huge'), right: same('tiny') }, { left: same('rebuild'), right: same('ruin') }, { left: same('favourite'), right: same('disliked') }, { left: same('shock'), right: same('calm') }], why: bi('These are the words that did not fit.', 'ये वे शब्द हैं जो मेल नहीं खाते थे।') },
        { prompt: bi('Who did it?', 'किसने किया?'), pairs: [{ left: same('first shot'), right: same('Deepa') }, { left: same('seventh stone'), right: same('Prakash') }, { left: same('"Watch out!"'), right: same('Imran') }, { left: same('fourth and fifth stones'), right: same('Nidhi') }], why: bi('Think back to the match.', 'मैच को याद करो।') },
      ],
    },
    {
      id: 'c4-english-ch8-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Sentence or question?', 'वाक्य या प्रश्न?'), bins: [bi('sentence', 'वाक्य'), bi('question', 'प्रश्न')], items: [{ text: same('My name is Sonam.'), bin: 0 }, { text: same('What is your name?'), bin: 1 }, { text: same('Where do you stay?'), bin: 1 }, { text: same('This flower is beautiful.'), bin: 0 }, { text: same('My shirt is blue.'), bin: 0 }, { text: same('Who won the match?'), bin: 1 }], why: bi('A question asks and ends with ?', 'प्रश्न पूछता है और ? पर ख़त्म होता है।') },
        { prompt: bi('Sport or not a sport?', 'खेल या खेल नहीं?'), bins: [bi('sport', 'खेल'), bi('not a sport', 'खेल नहीं')], items: [{ text: same('football'), bin: 0 }, { text: same('reading'), bin: 1 }, { text: same('kabaddi'), bin: 0 }, { text: same('knitting'), bin: 1 }, { text: same('swimming'), bin: 0 }, { text: same('writing'), bin: 1 }], why: bi('Reading, knitting and writing are not sports.', 'पढ़ना, बुनना, लिखना खेल नहीं।') },
        { prompt: bi('Played with a ball?', 'गेंद से खेलते हैं?'), bins: [bi('with a ball', 'गेंद से'), bi('no ball', 'बिना गेंद')], items: [{ text: same('cricket'), bin: 0 }, { text: same('hockey'), bin: 0 }, { text: same('skipping'), bin: 1 }, { text: same('tennis'), bin: 0 }, { text: same('hide and seek'), bin: 1 }, { text: same('hopscotch'), bin: 1 }], why: bi('Skipping uses a rope; hide and seek needs nothing.', 'स्किपिंग में रस्सी, लुका-छिपी में कुछ नहीं।') },
        { prompt: bi('Sundarpur Tigers or Green Warriors?', 'टाइगर्स या वॉरियर्स?'), bins: [bi(TEAMS.home, 'सुंदरपुर टाइगर्स'), bi(TEAMS.away, 'ग्रीन वॉरियर्स')], items: [{ text: same('Deepa'), bin: 0 }, { text: same('Ravi'), bin: 0 }, { text: same('Nidhi'), bin: 0 }, { text: same('the team from the nearby village'), bin: 1 }], why: bi('The Green Warriors come from a nearby village.', 'ग्रीन वॉरियर्स पास के गाँव से हैं।') },
        { prompt: bi('Good sport or not?', 'अच्छी खेल भावना?'), bins: [bi('good sport', 'अच्छी भावना'), bi('not good', 'अच्छी नहीं')], items: [{ text: same('shake hands after the game'), bin: 0 }, { text: same('clap for both teams'), bin: 0 }, { text: same('shout at the losers'), bin: 1 }, { text: same('step outside the boundary'), bin: 1 }], why: bi('Respect the rules and the other team.', 'नियम और दूसरी टीम का सम्मान करो।') },
      ],
    },
    {
      id: 'c4-english-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blanks', 'खाली जगह भरो'),
      intro: bi('Choose the right word.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: same('Ravi came running with ___ dripping down his face.'), options: [same('sweat'), same('rain'), same('milk')], answer: 0, why: bi('He was hot from running.', 'दौड़ने से पसीना आया।') },
        { sentence: same('___ is the captain of the Sundarpur Tigers.'), options: [same('Deepa'), same('Imran'), same('Prakash')], answer: 0, why: bi('Deepa is the captain.', 'दीपा कप्तान है।') },
        { sentence: same('The match reminded everyone of the joys of ___.'), options: [same('teamwork'), same('homework'), same('video games')], answer: 0, why: bi('Everyone worked together.', 'सबने मिलकर काम किया।') },
        { sentence: same('Deepa ___ the ball just in time.'), options: [same('dodged'), same('stacked'), same('cheered')], answer: 0, why: bi('dodged = moved out of the way.', 'dodged = झट से बच निकली।') },
        { sentence: same('The players must not go beyond the ___.'), options: [same('boundary'), same('referee'), same('cousin')], answer: 0, why: bi('The boundary marks the field.', 'boundary मैदान की सीमा है।') },
        { sentence: same('Prakash is Ravi’s ___.'), options: [same('cousin'), same('opponent'), same('referee')], answer: 0, why: bi('Ravi introduces him as his cousin.', 'रवि उसे अपना कज़िन बताता है।') },
      ],
    },
  ],
};
