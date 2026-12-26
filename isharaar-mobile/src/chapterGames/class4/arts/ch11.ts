/**
 * Chapter games for Class 4 Arts, chapter 11: Songs and Stories (गीत और कहानियाँ). Book: Bansuri, debu111.pdf /
 * dhbu111.pdf. Game ids start with `c4-arts-ch11-`. Test: __tests__/chapterGames/class4/arts/ch11.test.ts.
 * The games test the four genres, what music is for, harvest festivals and the Baisakhi song, the lullaby's
 * story, the patriotic songs and who made them, and the National Song and Anthem. Songs are known by meaning,
 * maker and purpose only: nothing asks the learner to listen or to sing.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { label, nth } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { CLASSICAL, FOLK, GENRES, HARVEST, MUSIC_DOES, POPULAR, SAMPLES, SONGS, TRADITIONAL } from '@/lineart/lessons/class4/arts/ch11';
import type { Bi } from '@/lineart/scene';

const g = (i: number): Bi => nth(GENRES, i).name;
const gs = (i: number): Bi => nth(GENRES, i).short;
const S = SONGS;

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 11,
  topicId: 'class4.arts.11',
  games: [
    {
      id: 'c4-arts-ch11-quiz',
      kind: 'quiz',
      title: bi('Songs and stories quiz', 'गीत और कहानियाँ प्रश्नोत्तरी'),
      intro: bi('Read each question and choose one answer.', 'हर प्रश्न पढ़ो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Raga Bhupali played on the flute by Hariprasad Chaurasia is…', 'हरिप्रसाद चौरसिया का बाँसुरी पर राग भूपाली है…'),
          options: [g(FOLK), g(CLASSICAL), g(POPULAR)],
          answer: 1,
          why: bi('A raga belongs to classical music.', 'राग शास्त्रीय संगीत का हिस्सा है।'),
          scene: picture(d => {
            label(d, [160, 100], nth(SAMPLES, 0).piece, { at: 0, size: 18 });
            label(d, [160, 136], nth(SAMPLES, 0).by, { at: 0.3, size: 15 });
            thing(d, 'flute', { at: [160, 186], size: 50, start: 0.5 });
          }),
        },
        {
          question: bi('What is a lullaby for?', 'लोरी किसलिए होती है?'),
          options: [bi('Putting a baby to sleep', 'बच्चे को सुलाने के लिए'), bi('Marching in a parade', 'परेड में चलने के लिए'), bi('Waking people up', 'लोगों को जगाने के लिए')],
          answer: 0,
          why: bi('A lullaby is a gentle song that helps a baby sleep.', 'लोरी कोमल गीत है जो बच्चे को सुलाने में मदद करता है।'),
        },
        {
          question: bi('In which language is the lullaby Ennamma Thozhi?', 'लोरी एन्नम्मा तोळी किस भाषा में है?'),
          options: [bi('Punjabi', 'पंजाबी'), bi('Bengali', 'बांग्ला'), S.lullaby.language],
          answer: 2,
          why: bi('Ennamma Thozhi is a Tamil folk song.', 'एन्नम्मा तोळी एक तमिल लोकगीत है।'),
        },
        {
          question: bi('Who wrote Vande Mataram?', 'वंदे मातरम् किसने लिखा?'),
          options: [S.aao.words, S.vande.words, S.nanha.words],
          answer: 1,
          why: bi('Bankim Chandra Chattopadhyay wrote it to praise Mother India.', 'बंकिम चंद्र चट्टोपाध्याय ने भारत माता की स्तुति में इसे लिखा।'),
        },
        {
          question: bi('What did the farmer in the Baisakhi song sell?', 'बैसाखी के गीत में किसान ने क्या बेचा?'),
          options: [bi('Cows', 'गाएँ'), bi('Wheat', 'गेहूँ'), bi('Cotton', 'कपास')],
          answer: 1,
          why: bi('Father sold the wheat crop and came home with money.', 'पिता ने गेहूँ की फ़सल बेची और पैसे लेकर आए।'),
        },
        {
          question: bi('Which is our National Song?', 'हमारा राष्ट्रगीत कौन-सा है?'),
          options: [S.jana.name, S.vande.name, S.nanha.name],
          answer: 1,
          why: bi('Vande Mataram is the National Song; Jana Gana Mana is the National Anthem.', 'वंदे मातरम् राष्ट्रगीत है; जन गण मन राष्ट्रगान है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: songs and stories', 'सही या गलत: गीत और कहानियाँ'),
      rounds: [
        {
          statement: bi('Film songs and pop songs are popular music.', 'फ़िल्मी गीत और पॉप गीत लोकप्रिय संगीत हैं।'),
          isTrue: true,
          why: bi('Popular or creative music includes film and pop songs.', 'लोकप्रिय संगीत में फ़िल्मी और पॉप गीत आते हैं।'),
        },
        {
          statement: bi('The harvest festival has the same name all over India.', 'फ़सल के त्योहार का नाम पूरे भारत में एक ही है।'),
          isTrue: false,
          why: bi('It has many names: Baisakhi, Pongal, Bihu, Onam and more.', 'इसके कई नाम हैं: बैसाखी, पोंगल, बिहू, ओणम और भी।'),
        },
        {
          statement: bi('In the lullaby, the girl got her doll at the river Kaveri.', 'लोरी में लड़की अपनी गुड़िया कावेरी नदी पर से लाई थी।'),
          isTrue: true,
          why: bi('She got it there in the month of Aippasi.', 'वह उसे ऐप्पसी महीने में वहाँ से लाई थी।'),
        },
        {
          statement: bi('Jana Gana Mana is our National Song.', 'जन गण मन हमारा राष्ट्रगीत है।'),
          isTrue: false,
          why: bi('Our anthem is Jana Gana Mana. Our National Song is Vande Mataram.', 'जन गण मन राष्ट्रगान है। वंदे मातरम् राष्ट्रगीत है।'),
        },
        {
          statement: bi('Songs helped bring people together in India’s freedom struggle.', 'स्वतंत्रता संग्राम में गीतों ने लोगों को जोड़ा।'),
          isTrue: true,
          why: bi('Songs like Vande Mataram united people for a common cause.', 'वंदे मातरम् जैसे गीतों ने लोगों को एक लक्ष्य के लिए जोड़ा।'),
        },
        {
          statement: bi('Rabindra Sangeet is a kind of film music.', 'रवींद्र संगीत फ़िल्मी संगीत का एक प्रकार है।'),
          isTrue: false,
          why: bi('The book puts Rabindra Sangeet with other traditional music.', 'किताब रवींद्र संगीत को अन्य पारंपरिक संगीत में रखती है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch11-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each piece to its genre.', 'हर रचना को उसकी विधा से मिलाओ।'),
          pairs: SAMPLES.map(s => ({ left: s.piece, right: gs(s.genre) })),
        },
        {
          prompt: bi('Match each harvest festival to its state.', 'हर फ़सल त्योहार को उसके राज्य से मिलाओ।'),
          pairs: HARVEST.map(h => ({ left: h.name, right: h.where })),
        },
        {
          prompt: bi('Match each song to its kind.', 'हर गीत को उसके प्रकार से मिलाओ।'),
          pairs: [
            { left: S.baisakhi.name, right: S.baisakhi.kind },
            { left: S.lullaby.name, right: S.lullaby.kind },
            { left: S.vande.name, right: S.vande.kind },
            { left: S.jana.name, right: S.jana.kind },
          ],
        },
        {
          prompt: bi('Match each person to the song they made.', 'हर व्यक्ति को उसकी रचना से मिलाओ।'),
          pairs: [
            { left: S.vande.words, right: S.vande.name },
            { left: S.nanha.words, right: S.nanha.name },
            { left: S.aao.words, right: S.aao.name },
          ],
        },
        {
          prompt: bi('Match each song to its language.', 'हर गीत को उसकी भाषा से मिलाओ।'),
          pairs: [
            { left: S.baisakhi.name, right: S.baisakhi.language },
            { left: S.lullaby.name, right: S.lullaby.language },
            { left: nth(SAMPLES, 2).piece, right: bi('Bengali', 'बांग्ला') },
          ],
          why: bi('Rabindra Sangeet are the songs of Rabindranath Tagore, written in Bengali.', 'रवींद्र संगीत रवींद्रनाथ ठाकुर के बांग्ला गीत हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch11-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the Baisakhi song’s story in order.', 'बैसाखी गीत की कहानी क्रम से लगाओ।'),
          items: [bi('The crop is cut', 'फ़सल कट गई'), bi('Father sells the wheat', 'पिता गेहूँ बेचते हैं'), bi('Everyone dances bhangra', 'सब भांगड़ा नाचते हैं')],
        },
        {
          prompt: bi('Put the doll’s story in order.', 'गुड़िया की कहानी क्रम से लगाओ।'),
          items: [bi('Got the doll at the Kaveri', 'कावेरी पर गुड़िया ली'), bi('Braided its hair, added flowers', 'चोटी बनाई, फूल लगाए'), bi('Dressed it in a new frock', 'नया फ़्रॉक पहनाया'), bi('The doll is missing', 'गुड़िया खो गई')],
        },
        {
          prompt: bi('Put the four genres in the order the book lists them.', 'चारों विधाओं को किताब के क्रम में लगाओ।'),
          items: [gs(FOLK), gs(CLASSICAL), gs(TRADITIONAL), gs(POPULAR)],
        },
        {
          prompt: bi('Put the lullaby picture in order: what happens first?', 'लोरी का चित्र क्रम से लगाओ: पहले क्या होता है?'),
          items: [bi('The baby is awake', 'बच्चा जाग रहा है'), bi('The cradle rocks gently', 'पालना धीरे झूलता है'), bi('The baby falls asleep', 'बच्चा सो जाता है')],
        },
        {
          prompt: bi('Put the steps for learning a patriotic song with your class in order.', 'कक्षा के साथ देशभक्ति गीत सीखने के चरण क्रम से लगाओ।'),
          items: [bi('Find a song in your language', 'अपनी भाषा का गीत ढूँढो'), bi('Learn what it means', 'उसका अर्थ समझो'), bi('Share it with your class', 'कक्षा के साथ बाँटो')],
        },
      ],
    },
    {
      id: 'c4-arts-ch11-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Folk or classical?', 'लोक या शास्त्रीय?'),
          bins: [gs(FOLK), gs(CLASSICAL)],
          items: [
            { text: bi('Lok sangeet', 'लोक संगीत'), bin: 0 },
            { text: nth(SAMPLES, 3).piece, bin: 0 },
            { text: S.baisakhi.name, bin: 0 },
            { text: bi('Hindustani music', 'हिंदुस्तानी संगीत'), bin: 1 },
            { text: bi('Carnatic music', 'कर्नाटक संगीत'), bin: 1 },
            { text: nth(SAMPLES, 0).piece, bin: 1 },
          ],
        },
        {
          prompt: bi('Festival song, lullaby or song for the country?', 'त्योहार का गीत, लोरी या देश का गीत?'),
          bins: [bi('Festival', 'त्योहार'), bi('Lullaby', 'लोरी'), bi('Country', 'देश')],
          items: [
            { text: S.baisakhi.name, bin: 0 },
            { text: bi('A Pongal song', 'पोंगल का गीत'), bin: 0 },
            { text: S.lullaby.name, bin: 1 },
            { text: S.vande.name, bin: 2 },
            { text: S.nanha.name, bin: 2 },
            { text: S.aao.name, bin: 2 },
          ],
        },
        {
          prompt: bi('Traditional or popular?', 'पारंपरिक या लोकप्रिय?'),
          bins: [gs(TRADITIONAL), gs(POPULAR)],
          items: [
            { text: bi('Devotional songs', 'भक्ति गीत'), bin: 0 },
            { text: bi('Rabindra Sangeet', 'रवींद्र संगीत'), bin: 0 },
            { text: bi('Semi-classical songs', 'उप-शास्त्रीय गीत'), bin: 0 },
            { text: bi('Film songs', 'फ़िल्मी गीत'), bin: 1 },
            { text: bi('Pop songs', 'पॉप गीत'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it something music does, in the book?', 'क्या किताब के अनुसार संगीत यह करता है?'),
          bins: [bi('Yes', 'हाँ'), bi('No', 'नहीं')],
          items: [
            ...MUSIC_DOES.map(m => ({ text: m, bin: 0 })),
            { text: bi('Cooks our food', 'खाना पकाता है'), bin: 1 },
            { text: bi('Builds houses', 'घर बनाता है'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who made it: music or words?', 'किसने बनाया: संगीत या शब्द?'),
          bins: [bi('Made the music', 'संगीत दिया'), bi('Wrote the words', 'शब्द लिखे')],
          items: [
            { text: S.nanha.music, bin: 0 },
            { text: S.aao.music, bin: 0 },
            { text: S.nanha.words, bin: 1 },
            { text: S.aao.words, bin: 1 },
            { text: S.vande.words, bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A group of music with a shared style and patterns is a ___.', 'एक जैसी शैली और ढाँचे वाले संगीत का समूह ___ है।'),
          options: [bi('genre', 'विधा'), bi('raga', 'राग'), bi('beat', 'मात्रा')],
          answer: 0,
          why: bi('A genre groups music that shares a style, patterns and purpose.', 'विधा उस संगीत का समूह है जिसकी शैली, ढाँचा और उद्देश्य एक हो।'),
        },
        {
          sentence: bi('Baisakhi is the harvest festival of ___.', 'बैसाखी ___ का फ़सल त्योहार है।'),
          options: [bi('Kerala', 'केरल'), bi('Punjab', 'पंजाब'), bi('Assam', 'असम')],
          answer: 1,
          why: bi('Baisakhi is celebrated in Punjab with bhangra and giddha.', 'पंजाब में बैसाखी भांगड़े और गिद्धे के साथ मनाई जाती है।'),
        },
        {
          sentence: bi('A gentle song that helps a baby sleep is a ___.', 'बच्चे को सुलाने वाला कोमल गीत ___ है।'),
          options: [bi('lullaby', 'लोरी'), bi('anthem', 'राष्ट्रगान'), bi('harvest song', 'फ़सल गीत')],
          answer: 0,
          why: bi('Ennamma Thozhi is a Tamil lullaby.', 'एन्नम्मा तोळी एक तमिल लोरी है।'),
        },
        {
          sentence: bi('Vande Mataram is commonly sung in Raga ___.', 'वंदे मातरम् प्रायः राग ___ में गाया जाता है।'),
          options: [bi('Bhupali', 'भूपाली'), bi('Des', 'देस'), bi('Malahari', 'मलहारी')],
          answer: 1,
          why: bi('The book says it is commonly sung in Raga Des, with many other versions.', 'किताब कहती है कि यह प्रायः राग देस में गाया जाता है, और इसके कई रूप हैं।'),
        },
        {
          sentence: bi('The music of Nanha Munna Rahi Hoon was made by ___.', 'नन्हा मुन्ना राही हूँ का संगीत ___ ने दिया।'),
          options: [S.nanha.music, S.aao.words, S.vande.words],
          answer: 0,
          why: bi('Naushad made the music and Shakeel Badayuni wrote the words.', 'नौशाद ने संगीत दिया और शकील बदायूँनी ने शब्द लिखे।'),
        },
        {
          sentence: bi('Vande Mataram praises Mother India, also called Bharat ___.', 'वंदे मातरम् भारत ___ की स्तुति करता है।'),
          options: [bi('Mata', 'माता'), bi('Ratna', 'रत्न'), bi('Darshan', 'दर्शन')],
          answer: 0,
          why: bi('The poem glorifies Bharat Mata, Mother India.', 'यह कविता भारत माता का गुणगान करती है।'),
        },
      ],
    },
  ],
};
