/**
 * Chapter games for Class 4 Arts, chapter 12: Think, Feel, Create (सोचें, अनुभव करें, सृजन करें). Book: Bansuri,
 * debu112.pdf / dhbu112.pdf. Game ids start with `c4-arts-ch12-`. Test: __tests__/chapterGames/class4/arts/ch12.test.ts.
 * The games test how music sets a mood (shown as captions and faces), The Four Friends, telling a story with
 * feeling, music as teamwork, abstract music, the two nature songs and kind feedback. Nothing asks the learner
 * to listen or to sing.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { CROW, face, label, nth, SACK } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { COMPOSER, CROW_I, DEER_I, EXPRESSION, FRIENDS, NATURE_SONGS, RAT_I, STORY, TURTLE_I } from '@/lineart/lessons/class4/arts/ch12';
import type { Bi } from '@/lineart/scene';

const fr = (i: number): Bi => nth(FRIENDS, i).name;
const K = NATURE_SONGS.kumauni;
const M = NATURE_SONGS.mizo;

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 12,
  topicId: 'class4.arts.12',
  games: [
    {
      id: 'c4-arts-ch12-quiz',
      kind: 'quiz',
      title: bi('Think, feel, create quiz', 'सोचो, महसूस करो, रचो प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which animal is this? It flew up to find the hunter.', 'यह कौन-सा जानवर है? इसने उड़कर शिकारी को ढूँढा।'),
          options: [fr(DEER_I), fr(CROW_I), fr(RAT_I)],
          answer: 1,
          why: bi('The crow flew high and saw where the hunter went.', 'कौए ने ऊँचा उड़कर देखा कि शिकारी कहाँ गया।'),
          scene: picture(d => glyph(d, CROW, { at: [160, 120], size: 60, start: 0 })),
        },
        {
          question: bi('Who was inside the hunter’s sack?', 'शिकारी के थैले में कौन था?'),
          options: [fr(TURTLE_I), fr(DEER_I), fr(CROW_I)],
          answer: 0,
          why: bi('The slow turtle could not run or hide, so it was caught.', 'धीमा कछुआ न भाग सका न छिप सका, इसलिए पकड़ा गया।'),
          scene: picture(d => {
            ground(d);
            glyph(d, SACK, { at: [160, 150], size: 50, start: 0 });
            label(d, [160, 150], '?', { at: 0.3, size: 30 });
          }),
        },
        {
          question: bi('This caption is on a film: [fast drums]. How does the scene feel?', 'फ़िल्म पर यह कैप्शन है: [तेज़ ढोल]। दृश्य कैसा लगता है?'),
          options: [bi('Sleepy', 'नींद भरा'), bi('Tense and exciting', 'तनाव भरा, रोमांचक'), bi('Sad and slow', 'उदास और धीमा')],
          answer: 1,
          why: bi('Fast, loud effects build tension.', 'तेज़, ज़ोरदार प्रभाव तनाव बढ़ाते हैं।'),
          scene: picture(d => {
            d.rect([40, 30], [280, 200], { stroke: 3, at: 0 });
            label(d, [160, 186], bi('[fast drums]', '[तेज़ ढोल]'), { at: 0.2, size: 16 });
            face(d, [160, 100], 40, 'afraid', { at: 0.4 });
          }),
        },
        {
          question: bi('Which helps a signed story feel alive?', 'साइन की गई कहानी को जीवंत क्या बनाता है?'),
          options: [bi('A blank face', 'सपाट चेहरा'), bi('All signs the same', 'सब साइन एक जैसे'), bi('A face that shows feeling', 'भाव दिखाता चेहरा')],
          answer: 2,
          why: bi('Size, speed, pauses and the face all carry feeling.', 'आकार, गति, ठहराव और चेहरा, सब भाव दिखाते हैं।'),
        },
        {
          question: bi('Which state does the song Turnipui kan dodai come from?', 'तुर्निपुई कन दोदई गीत किस राज्य का है?'),
          options: [K.from, M.from, bi('Punjab', 'पंजाब')],
          answer: 1,
          why: bi('It is a traditional folk song of Mizoram.', 'यह मिज़ोरम का पारंपरिक लोकगीत है।'),
        },
        {
          question: bi('Who composed the instrumental piece in this chapter?', 'इस अध्याय की वाद्य रचना किसने बनाई?'),
          options: [COMPOSER, bi('Naushad', 'नौशाद'), bi('Kavi Pradeep', 'कवि प्रदीप')],
          answer: 0,
          why: bi('Dr L. Subramaniam is a violinist and composer.', 'डॉ. एल. सुब्रमण्यम वायलिन वादक और संगीतकार हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: think, feel, create', 'सही या गलत: सोचो, महसूस करो, रचो'),
      rounds: [
        {
          statement: bi('Music in a film can make us feel tense or relaxed.', 'फ़िल्म का संगीत हमें तनाव या शांति महसूस करा सकता है।'),
          isTrue: true,
          why: bi('Music and effects set the mood of a scene.', 'संगीत और प्रभाव दृश्य का माहौल बनाते हैं।'),
        },
        {
          statement: bi('In the story, the rat ran into the bushes.', 'कहानी में चूहा झाड़ियों में भागा।'),
          isTrue: false,
          why: bi('The rat hid in a hole. The deer ran into the bushes.', 'चूहा बिल में छिपा। हिरन झाड़ियों में भागा।'),
        },
        {
          statement: bi('The hunter went home with an empty sack.', 'शिकारी खाली थैला लेकर घर लौटा।'),
          isTrue: true,
          why: bi('The rat freed the turtle, so the sack was empty.', 'चूहे ने कछुए को छुड़ा लिया, इसलिए थैला खाली था।'),
        },
        {
          statement: bi('Musicians in a group never need to watch each other.', 'समूह में संगीतकारों को एक-दूसरे को देखने की ज़रूरत नहीं।'),
          isTrue: false,
          why: bi('Like a sports team, they watch each other to stay together.', 'खेल की टीम की तरह, वे साथ रहने के लिए एक-दूसरे को देखते हैं।'),
        },
        {
          statement: bi('Music without words can mean different things to different people.', 'बिना शब्दों का संगीत अलग-अलग लोगों के लिए अलग अर्थ रख सकता है।'),
          isTrue: true,
          why: bi('That is what abstract means.', 'अमूर्त का यही अर्थ है।'),
        },
        {
          statement: bi('Good feedback starts by listing every mistake.', 'अच्छी राय हर गलती गिनाने से शुरू होती है।'),
          isTrue: false,
          why: bi('Praise first, then gently suggest one thing to improve.', 'पहले तारीफ़, फिर धीरे से एक सुधार का सुझाव।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch12-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each friend to how it escaped the hunter.', 'हर मित्र को शिकारी से बचने के तरीके से मिलाओ।'),
          pairs: FRIENDS.map(f => ({ left: f.name, right: f.hid })),
        },
        {
          prompt: bi('Match each friend to its part in the plan.', 'हर मित्र को योजना में उसके काम से मिलाओ।'),
          pairs: FRIENDS.map(f => ({ left: f.name, right: f.plan })),
        },
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Mood', 'भाव'), right: bi('How a scene feels', 'दृश्य कैसा लगता है') },
            { left: bi('Abstract', 'अमूर्त'), right: bi('Read differently by each', 'हर कोई अलग समझे') },
            { left: bi('Feedback', 'राय'), right: bi('Kind advice to a friend', 'मित्र को अच्छी सलाह') },
            { left: bi('Audience', 'दर्शक'), right: bi('People who watch', 'देखने वाले लोग') },
          ],
        },
        {
          prompt: bi('Match each caption to the feeling it brings.', 'हर कैप्शन को उसके भाव से मिलाओ।'),
          pairs: [
            { left: bi('[fast drums]', '[तेज़ ढोल]'), right: bi('Tense', 'तनाव') },
            { left: bi('[soft flute]', '[कोमल बाँसुरी]'), right: bi('Relaxed', 'शांत') },
            { left: bi('[scary music]', '[डरावना संगीत]'), right: bi('Afraid', 'डर') },
          ],
        },
        {
          prompt: bi('Match each nature song to what it is about.', 'हर प्रकृति-गीत को उसके विषय से मिलाओ।'),
          pairs: [
            { left: K.name, right: K.about },
            { left: M.name, right: M.about },
            { left: bi('The Four Friends', 'चार मित्र'), right: bi('Friends saving each other', 'एक-दूसरे को बचाते मित्र') },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch12-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the story of The Four Friends in order.', 'चार मित्र की कहानी क्रम से लगाओ।'),
          items: STORY,
        },
        {
          prompt: bi('Put the end of the story in order.', 'कहानी का अंत क्रम से लगाओ।'),
          items: [bi('The hunter drops the sack', 'शिकारी थैला गिराता है'), bi('The rat frees the turtle', 'चूहा कछुए को छुड़ाता है'), bi('The deer runs away', 'हिरन भाग जाता है'), bi('The friends celebrate', 'मित्र जश्न मनाते हैं')],
        },
        {
          prompt: bi('Put the steps for giving feedback in order.', 'राय देने के चरण क्रम से लगाओ।'),
          items: [bi('Watch the video together', 'साथ में वीडियो देखो'), bi('Praise what was good', 'अच्छाई की तारीफ़ करो'), bi('Gently share one idea', 'धीरे से एक सुझाव दो')],
        },
        {
          prompt: bi('Put the concert in order, from start to end.', 'संगीत सभा को शुरू से अंत तक क्रम में लगाओ।'),
          items: [bi('The audience sits down', 'दर्शक बैठते हैं'), bi('The musicians play', 'संगीतकार बजाते हैं'), bi('Everyone counts the tala', 'सब ताल गिनते हैं'), bi('The audience claps at the end', 'अंत में दर्शक ताली बजाते हैं')],
        },
        {
          prompt: bi('Put the ways to tell a story from least to most lively.', 'कहानी सुनाने के ढंग कम से ज़्यादा जीवंत के क्रम में लगाओ।'),
          items: [bi('Flat, blank face', 'सपाट, भावहीन चेहरा'), bi('Some changes in speed', 'गति में कुछ बदलाव'), bi('Size, speed, pauses and face', 'आकार, गति, ठहराव, चेहरा')],
        },
      ],
    },
    {
      id: 'c4-arts-ch12-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does it make a scene tense or relaxed?', 'यह दृश्य को तनाव भरा बनाता है या शांत?'),
          bins: [bi('Tense', 'तनाव'), bi('Relaxed', 'शांत')],
          items: [
            { text: bi('[fast drums]', '[तेज़ ढोल]'), bin: 0 },
            { text: bi('[thunder]', '[बादल गरजे]'), bin: 0 },
            { text: bi('[scary music]', '[डरावना संगीत]'), bin: 0 },
            { text: bi('[soft flute]', '[कोमल बाँसुरी]'), bin: 1 },
            { text: bi('[gentle rain]', '[हल्की बारिश]'), bin: 1 },
            { text: bi('[slow lullaby]', '[धीमी लोरी]'), bin: 1 },
          ],
        },
        {
          prompt: bi('Flat telling or telling with feeling?', 'सपाट या भाव से सुनाना?'),
          bins: [bi('Flat', 'सपाट'), bi('With feeling', 'भाव से')],
          items: [
            { text: bi('Same size signs', 'एक-से आकार के साइन'), bin: 0 },
            { text: bi('Blank face', 'भावहीन चेहरा'), bin: 0 },
            { text: bi('No pauses', 'कोई ठहराव नहीं'), bin: 0 },
            ...EXPRESSION.map(e => ({ text: bi(`Change of ${e.en.toLowerCase()}`, `${e.hi} में बदलाव`), bin: 1 })),
          ],
        },
        {
          prompt: bi('Who hid, and who was caught?', 'कौन छिपा और कौन पकड़ा गया?'),
          bins: [bi('Got away', 'बच गया'), bi('Was caught', 'पकड़ा गया')],
          items: [
            { text: fr(DEER_I), bin: 0 },
            { text: fr(CROW_I), bin: 0 },
            { text: fr(RAT_I), bin: 0 },
            { text: fr(TURTLE_I), bin: 1 },
          ],
        },
        {
          prompt: bi('Kumauni song or Mizo song?', 'कुमाऊँनी गीत या मिज़ो गीत?'),
          bins: [bi('Kumauni', 'कुमाऊँनी'), bi('Mizo', 'मिज़ो')],
          items: [
            { text: bi('A rare flower', 'दुर्लभ फूल'), bin: 0 },
            { text: bi('High mountains', 'ऊँचे पहाड़'), bin: 0 },
            { text: bi('Uttarakhand', 'उत्तराखंड'), bin: 0 },
            { text: bi('Paddy fields', 'धान के खेत'), bin: 1 },
            { text: bi('Hoes in hand', 'हाथ में कुदाल'), bin: 1 },
            { text: bi('The scorching sun', 'तेज़ धूप'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it kind feedback or not?', 'यह अच्छी राय है या नहीं?'),
          bins: [bi('Kind', 'अच्छी'), bi('Not kind', 'अच्छी नहीं')],
          items: [
            { text: bi('“Your face was great!”', '“तुम्हारा चेहरा शानदार था!”'), bin: 0 },
            { text: bi('“Try a pause here.”', '“यहाँ थोड़ा रुको।”'), bin: 0 },
            { text: bi('“That was all bad.”', '“सब खराब था।”'), bin: 1 },
            { text: bi('Laughing at a friend', 'मित्र पर हँसना'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Music and sound effects set the ___ of a film scene.', 'संगीत और ध्वनि-प्रभाव फ़िल्म के दृश्य का ___ बनाते हैं।'),
          options: [bi('mood', 'माहौल'), bi('price', 'दाम'), bi('length', 'लंबाई')],
          answer: 0,
          why: bi('They make a scene feel tense, scary, calm or happy.', 'ये दृश्य को तनाव, डर, शांति या खुशी भरा बनाते हैं।'),
        },
        {
          sentence: bi('The ___ lay still on the path, pretending to be dead.', '___ रास्ते में मरने का नाटक करके लेट गया।'),
          options: [fr(CROW_I), fr(DEER_I), fr(RAT_I)],
          answer: 1,
          why: bi('The deer drew the hunter away from the sack.', 'हिरन शिकारी को थैले से दूर ले गया।'),
        },
        {
          sentence: bi('The rat used its ___ to bite the sack open.', 'चूहे ने थैला कुतरने के लिए अपने ___ इस्तेमाल किए।'),
          options: [bi('teeth', 'दाँत'), bi('wings', 'पंख'), bi('horns', 'सींग')],
          answer: 0,
          why: bi('Rats have strong teeth for gnawing.', 'चूहों के दाँत कुतरने के लिए मज़बूत होते हैं।'),
        },
        {
          sentence: bi('Music that each person understands differently is ___.', 'जिसे हर कोई अलग समझे, ऐसा संगीत ___ है।'),
          options: [bi('abstract', 'अमूर्त'), bi('loud', 'ऊँचा'), bi('a lullaby', 'लोरी')],
          answer: 0,
          why: bi('Abstract music has no single meaning.', 'अमूर्त संगीत का एक ही अर्थ नहीं होता।'),
        },
        {
          sentence: bi('A good audience claps when a piece ___.', 'अच्छे दर्शक रचना ___ पर ताली बजाते हैं।'),
          options: [bi('starts', 'शुरू होने'), bi('ends', 'खत्म होने'), bi('is halfway', 'आधी होने')],
          answer: 1,
          why: bi('Clapping at the end shows respect for the musicians.', 'अंत में ताली बजाना संगीतकारों का सम्मान है।'),
        },
        {
          sentence: bi('The Kumauni folk song is about a rare ___.', 'कुमाऊँनी लोकगीत एक दुर्लभ ___ के बारे में है।'),
          options: [bi('bird', 'पक्षी'), bi('flower', 'फूल'), bi('river', 'नदी')],
          answer: 1,
          why: bi('It tells of a flower blooming high in the mountains.', 'यह ऊँचे पहाड़ों पर खिले फूल की बात करता है।'),
        },
      ],
    },
  ],
};
