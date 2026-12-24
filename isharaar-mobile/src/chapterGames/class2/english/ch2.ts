/**
 * Chapter games for Class 2 English (Mridang), chapter 2: Picture Reading (चित्र पठन), with the story OUT! OUT!.
 * English words stay English in both languages; questions, titles and reasons are explained in Hindi.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, person } from '@/lineart/gen/figures';
import { pic, say } from '@/lineart/gen/class2/english/kit';

const one = (word: string, size = 50) =>
  picture(d => {
    ground(d, 200);
    pic(d, word, [160, 200 - size], size, 0);
  });

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 2,
  subject: 'english',
  chapter: 2,
  topicId: 'class2.english.2',
  games: [
    {
      id: 'c2-english-ch2-story-order',
      kind: 'order',
      title: bi('Story order', 'कहानी का क्रम'),
      intro: bi('Put the story in order: first to last.', 'कहानी को क्रम में लगाओ: पहले से आख़िर तक।'),
      rounds: [
        { prompt: bi('The first game', 'पहला खेल'), items: [same('Jeet got ready.'), same('Jeet threw the ball.'), same('Babli hit the ball.'), same('It went into a garden.')], why: bi('Jeet threw, Babli hit, the ball flew into the garden.', 'जीत ने फेंकी, बबली ने मारी, गेंद बगीचे में गई।') },
        { prompt: bi('Making a new ball', 'नई गेंद बनाना'), items: [same('Get rags, paper, wool.'), same('Roll them into a ball.'), same('Tie it with a string.'), same('Play again.')], why: bi('First the things, then roll, then tie.', 'पहले चीज़ें, फिर लपेटना, फिर बाँधना।') },
        { prompt: bi('The second game', 'दूसरा खेल'), items: [same('Babli threw the ball.'), same('Jeet hit it hard.'), same('The ball opened up.'), same('Babli caught a rag.')], why: bi('The ball opened up, so Babli caught a rag.', 'गेंद खुल गई, तब बबली ने कपड़े का टुकड़ा पकड़ा।') },
        { prompt: bi('Make the word bat', 'bat शब्द बनाओ'), items: [same('b'), same('a'), same('t')], why: bi('b-a-t spells bat.', 'b-a-t से bat बनता है।') },
        { prompt: bi('Make the word hen', 'hen शब्द बनाओ'), items: [same('h'), same('e'), same('n')], why: bi('h-e-n spells hen.', 'h-e-n से hen बनता है।') },
      ],
    },
    {
      id: 'c2-english-ch2-story-quiz',
      kind: 'quiz',
      title: bi('Who and what?', 'कौन और क्या?'),
      intro: bi('Think of the story OUT! OUT!', 'कहानी OUT! OUT! के बारे में सोचो।'),
      rounds: [
        {
          question: bi('Who hit the ball into the garden?', 'गेंद को बगीचे में किसने मारा?'),
          options: [same('Babli'), same('Jeet'), same('Mohit')],
          answer: 0,
          why: bi('Jeet threw the ball. Babli hit it.', 'जीत ने गेंद फेंकी। बबली ने मारी।'),
          scene: picture(d => {
            ground(d, 200);
            person(d, { at: [80, 200], pose: 'throw', look: 'boy', height: 110 });
            person(d, { at: [240, 200], pose: 'hold', look: 'girl', height: 110, facing: 'left' });
            pic(d, 'bat', [218, 112], 25, 0.3, { rotate: 205 });
          }),
        },
        { question: bi('Whose garden did the ball go into?', 'गेंद किसके बगीचे में गई?'), options: [same("Mohit's"), same("Jeet's"), same("Babli's")], answer: 0, why: bi("The ball went into Mohit's garden.", 'गेंद मोहित (Mohit) के बगीचे में गई।') },
        { question: bi("Why could they not get the ball?", 'वे गेंद क्यों नहीं ला सके?'), options: [bi('The house was locked.', 'घर बंद था।'), bi('It was raining.', 'बारिश हो रही थी।'), bi('It was night.', 'रात थी।')], answer: 0, why: bi("Mohit's house was locked.", 'मोहित का घर बंद (locked) था।'), scene: one('lock', 40) },
        { question: bi('Who knew how to make a ball?', 'गेंद बनाना कौन जानता था?'), options: [same('Babli'), same('Jeet'), same('Mohit')], answer: 0, why: bi('Babli knew how to make a ball.', 'बबली (Babli) गेंद बनाना जानती थी।') },
        { question: bi('What did Babli bring to tie the ball?', 'गेंद बाँधने के लिए बबली क्या लाई?'), options: [same('a string'), same('a bat'), same('a rope')], answer: 0, why: bi('She brought a piece of string.', 'वह धागे (string) का टुकड़ा लाई।'), scene: one('string', 60) },
        {
          question: bi('Babli caught a rag. What did she shout?', 'बबली ने टुकड़ा पकड़ा। वह क्या चिल्लाई?'),
          options: [same('OUT! OUT!'), same('Good night!'), same('Hello!')],
          answer: 0,
          why: bi('A catch means the batter is out.', 'गेंद (या टुकड़ा) पकड़ने पर बल्लेबाज़ आउट होता है।'),
          scene: picture(d => {
            ground(d, 200);
            front(d, { at: [110, 200], pose: 'armsUp', look: 'girl', height: 120 });
            say(d, [220, 70], '?', [180, 104], { at: 0.8, size: 22 });
          }),
        },
      ],
    },
    {
      id: 'c2-english-ch2-opposites',
      kind: 'match',
      title: bi('Opposites', 'उलटे शब्द'),
      intro: bi('Match each word with its opposite.', 'हर शब्द को उसके उलटे शब्द से मिलाओ।'),
      rounds: [
        { pairs: [{ left: same('up'), right: same('down') }, { left: same('in'), right: same('out') }, { left: same('hot'), right: same('cold') }], why: bi('Each word has the opposite meaning.', 'हर जोड़ी के अर्थ उलटे हैं।') },
        { pairs: [{ left: same('open'), right: same('closed') }, { left: same('fat'), right: same('thin') }, { left: same('small'), right: same('big') }], why: bi('A fat book, a thin book. A small ball, a big ball.', 'मोटी (fat) और पतली (thin) किताब। छोटी (small) और बड़ी (big) गेंद।') },
        { pairs: [{ left: same('fast'), right: same('slow') }, { left: same('day'), right: same('night') }, { left: same('up'), right: same('down') }, { left: same('big'), right: same('small') }], why: bi('Day and night, fast and slow: opposites.', 'दिन-रात, तेज़-धीरे: उलटे शब्द।') },
        { pairs: [{ left: same('hot'), right: same('cold') }, { left: same('open'), right: same('closed') }, { left: same('happy'), right: same('sad') }], why: bi('Hot tea, cold ice. An open door, a closed door.', 'गरम चाय, ठंडी बर्फ़। खुला दरवाज़ा, बंद दरवाज़ा।') },
        { pairs: [{ left: same('in'), right: same('out') }, { left: same('thin'), right: same('fat') }, { left: same('come'), right: same('go') }, { left: same('yes'), right: same('no') }], why: bi('Each pair means the opposite.', 'हर जोड़ी के अर्थ उलटे हैं।') },
      ],
    },
    {
      id: 'c2-english-ch2-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      rounds: [
        { prompt: bi('a or an?', 'a या an?'), bins: [same('an'), same('a')], items: [{ text: same('egg'), bin: 0 }, { text: same('engine'), bin: 0 }, { text: same('elephant'), bin: 0 }, { text: same('pen'), bin: 1 }, { text: same('kettle'), bin: 1 }, { text: same('hen'), bin: 1 }], why: bi('Words that begin with e take an.', 'e से शुरू होने वाले शब्दों से पहले an।') },
        { prompt: bi('Ends with en or ell?', 'अंत में en या ell?'), bins: [same('-en'), same('-ell')], items: [{ text: same('pen'), bin: 0 }, { text: same('hen'), bin: 0 }, { text: same('ten'), bin: 0 }, { text: same('bell'), bin: 1 }, { text: same('well'), bin: 1 }, { text: same('shell'), bin: 1 }], why: bi('Look at the end of each word.', 'हर शब्द का अंत देखो।') },
        { prompt: bi('What made the new ball?', 'नई गेंद किससे बनी?'), bins: [bi('In the ball', 'गेंद में'), bi('Not in the ball', 'गेंद में नहीं')], items: [{ text: same('rags'), bin: 0 }, { text: same('paper'), bin: 0 }, { text: same('wool'), bin: 0 }, { text: same('stones'), bin: 1 }, { text: same('glass'), bin: 1 }], why: bi('Babli rolled rags, paper and wool.', 'बबली ने कपड़े, काग़ज़ और ऊन लपेटे।') },
        { prompt: bi('Jeet or Babli?', 'जीत या बबली?'), bins: [same('Jeet'), same('Babli')], items: [{ text: bi('threw the ball first', 'पहले गेंद फेंकी'), bin: 0 }, { text: bi('hit the ball hard', 'गेंद ज़ोर से मारी'), bin: 0 }, { text: bi('made the ball', 'गेंद बनाई'), bin: 1 }, { text: bi('caught a rag', 'टुकड़ा पकड़ा'), bin: 1 }], why: bi('Babli made the ball and caught the rag.', 'बबली ने गेंद बनाई और टुकड़ा पकड़ा।') },
        { prompt: bi('Has e or not?', 'e है या नहीं?'), bins: [bi('has e', 'e है'), bi('no e', 'e नहीं')], items: [{ text: same('bell'), bin: 0 }, { text: same('pencil'), bin: 0 }, { text: same('well'), bin: 0 }, { text: same('ball'), bin: 1 }, { text: same('bat'), bin: 1 }, { text: same('rag'), bin: 1 }], why: bi('Look for the letter e.', 'अक्षर e ढूँढो।') },
      ],
    },
    {
      id: 'c2-english-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: same('It was a ___. Jeet and Babli were playing.'), options: [same('holiday'), same('school day')], answer: 0, why: bi('It was a holiday, so they played.', 'छुट्टी (holiday) थी, इसलिए वे खेल रहे थे।') },
        { sentence: same('Both of them skipped the ___.'), options: [same('rope'), same('ball'), same('bat')], answer: 0, why: bi('We skip with a rope.', 'रस्सी (rope) कूदते हैं।') },
        { sentence: same("The ball went into Mohit's ___."), options: [same('garden'), same('school'), same('river')], answer: 0, why: bi('The ball flew into the garden.', 'गेंद बगीचे (garden) में गई।') },
        { sentence: same('Suresh ___ Gopal went to school.'), options: [same('and'), same('up'), same('in')], answer: 0, why: bi('and joins two names.', 'and दो नामों को जोड़ता है।') },
        { sentence: same('The opposite of up is ___.'), options: [same('down'), same('in'), same('big')], answer: 0, why: bi('Up and down are opposites.', 'up और down उलटे हैं।') },
        { sentence: same('I can see ___ elephant.'), options: [same('an'), same('a')], answer: 0, why: bi('elephant begins with e, so an.', 'elephant, e से शुरू होता है, इसलिए an।') },
      ],
    },
    {
      id: 'c2-english-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Jeet and Babli played hide and seek.', 'Jeet and Babli played hide and seek. (वे छुपन-छुपाई खेले।)'), isTrue: true, why: bi('They skipped and played hide and seek.', 'उन्होंने रस्सी कूदी और छुपन-छुपाई खेली।') },
        { statement: bi("Mohit's house was open.", "Mohit's house was open. (मोहित का घर खुला था।)"), isTrue: false, why: bi('His house was locked.', 'उसका घर बंद (locked) था।') },
        { statement: bi('Babli made a ball with rags, paper and wool.', 'Babli made a ball with rags, paper and wool. (बबली ने गेंद बनाई।)'), isTrue: true, why: bi('She rolled them and tied them with a string.', 'उसने उन्हें लपेटकर धागे से बाँधा।') },
        { statement: bi('Jeet caught the piece of rag.', 'Jeet caught the piece of rag. (जीत ने टुकड़ा पकड़ा।)'), isTrue: false, why: bi('Babli jumped and caught it.', 'बबली ने कूदकर उसे पकड़ा।') },
        { statement: bi('In the second game, Jeet had the bat.', 'In the second game, Jeet had the bat. (दूसरे खेल में बल्ला जीत के पास था।)'), isTrue: true, why: bi('This time Jeet picked the bat.', 'इस बार जीत ने बल्ला लिया।') },
        { statement: bi('The new ball stayed in one piece.', 'The new ball stayed in one piece. (नई गेंद पूरी रही।)'), isTrue: false, why: bi('It opened up and scattered in the air.', 'वह खुलकर हवा में बिखर गई।') },
      ],
    },
    {
      id: 'c2-english-ch2-e-quiz',
      kind: 'quiz',
      title: bi('What is it?', 'यह क्या है?'),
      intro: bi('Look at the picture. Choose its word.', 'चित्र देखो। उसका शब्द चुनो।'),
      rounds: [
        { question: bi('What is this?', 'यह क्या है?'), options: [same('an egg'), same('an engine'), same('a hen')], answer: 0, why: bi('An egg is round and smooth.', 'egg (अंडा) गोल और चिकना है।'), scene: one('egg', 40) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a kettle'), same('a bell'), same('a well')], answer: 0, why: bi('We heat water in a kettle.', 'kettle (केतली) में पानी गरम करते हैं।'), scene: one('kettle') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a well'), same('a bell'), same('a hen')], answer: 0, why: bi('We get water from a well.', 'well (कुआँ) से पानी निकालते हैं।'), scene: one('well', 60) },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a pen'), same('a pencil'), same('a bell')], answer: 0, why: bi('We write with a pen.', 'pen (पेन) से लिखते हैं।'), scene: one('pen') },
        { question: bi('What is this?', 'यह क्या है?'), options: [same('a hen'), same('a pen'), same('an egg')], answer: 0, why: bi('A hen is a bird. It lays eggs.', 'hen (मुर्गी) एक पक्षी है। वह अंडे देती है।'), scene: one('hen', 50) },
      ],
    },
  ],
};
