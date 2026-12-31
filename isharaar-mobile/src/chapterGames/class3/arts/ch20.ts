/**
 * Chapter games for Class 3 Arts, chapter 20: Integrating All Art Forms (कला-विधाओं का एकीकरण). Book: Bansuri – I,
 * cebu120.pdf / chbu120.pdf. Game ids start with `c3-arts-ch20-`. Test: __tests__/chapterGames/class3/arts/ch20.test.ts.
 * The games test the bansuri, the four arts and what links them, the four parts of acting, the paper bansuri steps,
 * and the nature and festival activities.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import { faceOn, frontHead, type Mood } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { ABHINAYA, ART_FORMS, bansuri, BANSURI_NEEDS, BANSURI_STEPS, LINKS, rangoli } from '@/lineart/lessons/class3/arts/ch20';

const part = (i: number) => ABHINAYA[i] ?? { name: same('?'), meaning: same('?') };
const ANGIKA = part(0);
const VAACHIKA = part(1);
const AAHAARYA = part(2);
const SAATVIKA = part(3);
const link = (i: number) => LINKS[i] ?? { name: same('?'), meaning: same('?') };
const [MUSIC, DANCE, THEATRE, VISUAL] = ART_FORMS;
const PARTS = [ANGIKA.name, VAACHIKA.name, AAHAARYA.name, SAATVIKA.name] as const;

const DANCE_POSE: FrontPose = { arms: [[150, -40], [60, -100]], legs: [[20, -30], [4, 0]], hipY: 58 };
const SIGN_POSE: FrontPose = { arms: [[40, -120], [130, -140]], legs: [[4, 0], [4, 0]] };
const STAND: FrontPose = { arms: [[14, 4], [14, 4]], legs: [[4, 0], [4, 0]] };
const PLAY: FrontPose = { arms: [[70, -140], [100, -150]], legs: [[4, 0], [4, 0]] };

const one = (pose: FrontPose, mood: Mood, extra?: Parameters<typeof picture>[0]) =>
  picture(d => {
    ground(d);
    front(d, { at: [160, 200], pose, look: 'girl', height: 160, start: 0.2 });
    const h = frontHead([160, 200], 160, pose.hipY ?? 60, pose.tilt ?? 0);
    faceOn(d, h.c, h.r, mood, { at: 0.5 });
    extra?.(d);
  });

export const CHAPTER_20_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 20,
  topicId: 'class3.arts.20',
  games: [
    {
      id: 'c3-arts-ch20-which-part',
      kind: 'quiz',
      title: bi('Which part of acting?', 'अभिनय का कौन-सा अंग?'),
      intro: bi('Look at the artist. Is it the body, words, costume, or deep feeling?', 'कलाकार को देखो। यह शरीर है, शब्द, वेशभूषा, या गहरी भावना?'),
      rounds: [
        { question: bi('Movement and action of the body is…', 'शरीर की गति और क्रिया है…'), options: [AAHAARYA.name, ANGIKA.name, VAACHIKA.name], answer: 1, why: bi('Angika is the body: movement, action, expression.', 'आंगिक है शरीर: गति, क्रिया, भाव।'), scene: one(DANCE_POSE, 'happy') },
        { question: bi('Telling the story in signs is…', 'संकेतों में कहानी कहना है…'), options: [VAACHIKA.name, SAATVIKA.name, AAHAARYA.name], answer: 0, why: bi('Vaachika is words: speech, songs, and for us signs too.', 'वाचिक है शब्द: बोली, गीत, और हमारे लिए संकेत भी।'), scene: one(SIGN_POSE, 'happy') },
        {
          question: bi('A crown and earrings are…', 'मुकुट और बालियाँ हैं…'),
          options: [ANGIKA.name, SAATVIKA.name, AAHAARYA.name],
          answer: 2,
          why: bi('Aahaarya is costume and jewellery.', 'आहार्य है वेशभूषा और आभूषण।'),
          scene: one(STAND, 'happy', d => {
            const h = frontHead([160, 200], 160);
            d.path([[h.c[0] - 18, h.c[1] - 12], [h.c[0] - 10, h.c[1] - 34], [h.c[0], h.c[1] - 20], [h.c[0] + 10, h.c[1] - 34], [h.c[0] + 18, h.c[1] - 12]], { stroke: 3, role: 'accent', at: 0.8 });
            [-1, 1].forEach(s => d.circle([h.c[0] + s * h.r * 1.1, h.c[1] + 6], 4, { stroke: 2, role: 'accent', at: 0.9 }));
          }),
        },
        {
          question: bi('An artist and the audience both feel it deeply. This is…', 'कलाकार और दर्शक दोनों इसे गहराई से महसूस करते हैं। यह है…'),
          options: [SAATVIKA.name, ANGIKA.name, VAACHIKA.name],
          answer: 0,
          why: bi('Saatvika is the deepest feeling, shared by all.', 'सात्विक सबसे गहरी, साझा भावना है।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [110, 200], pose: STAND, look: 'woman', height: 150, start: 0.2 });
            const h = frontHead([110, 200], 150);
            faceOn(d, h.c, h.r, 'sad', { at: 0.5 });
            front(d, { at: [240, 200], pose: STAND, look: 'boy', height: 110, start: 0.7 });
            const h2 = frontHead([240, 200], 110);
            faceOn(d, h2.c, h2.r, 'sad', { at: 1.0 });
            d.circle([h2.c[0] - 5, h2.c[1] + h2.r + 4], 3, { stroke: 1.5, fill: 'primary', fillOpacity: 1, at: 1.3 });
          }),
        },
        {
          question: bi('What is this artist holding?', 'यह कलाकार क्या पकड़े है?'),
          options: [bi('A bansuri', 'बाँसुरी'), bi('A drum', 'ढोल'), bi('A brush', 'ब्रश')],
          answer: 0,
          why: bi('A bamboo flute with holes: a bansuri.', 'छेदों वाली बाँस की बंसी: बाँसुरी।'),
          scene: one(PLAY, 'happy', d => {
            const h = frontHead([160, 200], 160);
            bansuri(d, [h.c[0] - h.r * 0.4, h.c[1] + h.r * 1.1], [h.c[0] + h.r * 5, h.c[1] + h.r * 1.8], 8, 0.8);
          }),
        },
        {
          question: bi('A rangoli for a festival is which art?', 'त्योहार की रंगोली कौन-सी कला है?'),
          options: [MUSIC, VISUAL, DANCE],
          answer: 1,
          why: bi('A rangoli is drawn and coloured: a visual art.', 'रंगोली बनाई और रंगी जाती है: दृश्य कला।'),
          scene: picture(d => {
            ground(d);
            rangoli(d, [160, 180], 70, 0.2);
            thing(d, 'diya', { at: [50, 186], size: 12, start: 1.2 });
            thing(d, 'diya', { at: [270, 186], size: 12, start: 1.3 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch20-true-false',
      kind: 'true_false',
      title: bi('True or false: all the arts', 'सही या गलत: सभी कलाएँ'),
      rounds: [
        { statement: bi('A bansuri is made from bamboo.', 'बाँसुरी बाँस से बनती है।'), isTrue: true, why: bi('It can also be made of paper or clay.', 'यह कागज़ या मिट्टी की भी बन सकती है।') },
        { statement: bi('Music, dance, theatre and visual arts have nothing in common.', 'संगीत, नृत्य, रंगमंच और दृश्य कला में कुछ साझा नहीं।'), isTrue: false, why: bi('Swara, laya, bhava and taala link them all.', 'स्वर, लय, भाव और ताल सबको जोड़ते हैं।') },
        { statement: bi('Abhinaya Darpana was written about 1000 years ago.', 'अभिनय दर्पण लगभग 1000 वर्ष पहले लिखा गया।'), isTrue: true, why: bi('Nandikeshwara wrote it.', 'इसे नंदिकेश्वर ने लिखा।') },
        { statement: bi('Aahaarya means the voice of the actor.', 'आहार्य का अर्थ अभिनेता की आवाज़ है।'), isTrue: false, why: bi('Aahaarya is costume and jewellery; Vaachika is words.', 'आहार्य वेशभूषा-आभूषण है; वाचिक शब्द है।') },
        { statement: bi('In a play, a bansuri can be used as a prop.', 'नाटक में बाँसुरी सामग्री के रूप में आ सकती है।'), isTrue: true, why: bi('The book says it is used in dance and drama too.', 'पुस्तक कहती है यह नृत्य और नाटक में भी आती है।') },
        { statement: bi('Only one child draws the nature picture.', 'प्रकृति का चित्र केवल एक बच्चा बनाता है।'), isTrue: false, why: bi('Each child in the group adds something.', 'समूह का हर बच्चा कुछ जोड़ता है।') },
      ],
    },
    {
      id: 'c3-arts-ch20-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      rounds: [
        { prompt: bi('Match the part of acting to its meaning.', 'अभिनय के अंग को अर्थ से मिलाओ।'), pairs: ABHINAYA.map(a => ({ left: a.name, right: a.meaning })), why: bi('Body, words, costume and deep feeling.', 'शरीर, शब्द, वेशभूषा और गहरी भावना।') },
        { prompt: bi('Match the link word to its meaning.', 'जोड़ने वाले शब्द को अर्थ से मिलाओ।'), pairs: LINKS.map(l => ({ left: l.name, right: l.meaning })), why: bi('These four are in every art.', 'ये चारों हर कला में हैं।') },
        {
          prompt: bi('Match the art to an example.', 'कला को उदाहरण से मिलाओ।'),
          pairs: [
            { left: MUSIC, right: bi('Playing a bansuri', 'बाँसुरी बजाना') },
            { left: DANCE, right: bi('Steps to a beat', 'थाप पर कदम') },
            { left: THEATRE, right: bi('Acting a story', 'कहानी का अभिनय') },
            { left: VISUAL, right: bi('Drawing a rangoli', 'रंगोली बनाना') },
          ],
          why: bi('Four arts, one festival.', 'चार कलाएँ, एक त्योहार।'),
        },
        {
          prompt: bi('Match the festival group to its task.', 'त्योहार के समूह को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Decoration group', 'सजावट समूह'), right: bi('Rangoli and paper cutouts', 'रंगोली और कागज़ की कटिंग') },
            { left: bi('Song group', 'गीत समूह'), right: bi('Sign a festival song', 'त्योहार गीत संकेतों में') },
            { left: bi('Rhythm group', 'ताल समूह'), right: bi('Beat on pots and spoons', 'बर्तनों-चम्मचों पर थाप') },
            { left: bi('Story group', 'कहानी समूह'), right: bi('Act a festival story', 'त्योहार की कहानी करो') },
          ],
          why: bi('Every group brings one art to the celebration.', 'हर समूह उत्सव में एक कला लाता है।'),
        },
        {
          prompt: bi('Match the thing to its use for the paper bansuri.', 'कागज़ की बाँसुरी के लिए चीज़ को उपयोग से मिलाओ।'),
          pairs: [
            { left: BANSURI_NEEDS[0], right: bi('Draw and roll it', 'बनाओ और मोड़ो') },
            { left: BANSURI_NEEDS[1], right: bi('Stick the edges', 'किनारे चिपकाओ') },
            { left: BANSURI_NEEDS[3], right: bi('Colour it in', 'रंग भरो') },
          ],
          why: bi('Paper, glue and colours make your bansuri.', 'कागज़, गोंद और रंग से बाँसुरी बनती है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch20-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Body or costume?', 'शरीर या वेशभूषा?'),
          bins: [ANGIKA.name, AAHAARYA.name],
          items: [
            { text: bi('A big jump', 'बड़ी छलाँग'), bin: 0 },
            { text: bi('A crown', 'मुकुट'), bin: 1 },
            { text: bi('A turning hand', 'घूमता हाथ'), bin: 0 },
            { text: bi('Painted face', 'रंगा चेहरा'), bin: 1 },
            { text: bi('A happy face', 'खुश चेहरा'), bin: 0 },
            { text: bi('Bangles', 'चूड़ियाँ'), bin: 1 },
          ],
          why: bi('Angika is what the body does; Aahaarya is what you wear.', 'आंगिक शरीर का काम; आहार्य जो पहनते हो।'),
        },
        {
          prompt: bi('Needed for the paper bansuri?', 'कागज़ की बाँसुरी के लिए चाहिए?'),
          bins: [bi('Needed', 'चाहिए'), bi('Not needed', 'नहीं चाहिए')],
          items: [
            { text: BANSURI_NEEDS[0], bin: 0 },
            { text: bi('A hammer', 'हथौड़ा'), bin: 1 },
            { text: BANSURI_NEEDS[1], bin: 0 },
            { text: bi('A football', 'फ़ुटबॉल'), bin: 1 },
            { text: BANSURI_NEEDS[2], bin: 0 },
            { text: BANSURI_NEEDS[3], bin: 0 },
          ],
          why: bi('Chart paper, glue, scissors and crayons are enough.', 'चार्ट पेपर, गोंद, कैंची और क्रेयॉन काफ़ी हैं।'),
        },
        {
          prompt: bi('Near nature, or festival?', 'प्रकृति के पास या त्योहार?'),
          bins: [bi('Near nature', 'प्रकृति के पास'), bi('Festival', 'त्योहार')],
          items: [
            { text: bi('A flower in the middle', 'बीच में फूल'), bin: 0 },
            { text: bi('Draw a rangoli', 'रंगोली बनाओ'), bin: 1 },
            { text: bi('Walk like in a forest', 'जंगल जैसे चलो'), bin: 0 },
            { text: bi('Special dishes', 'खास पकवान'), bin: 1 },
            { text: bi('Show flowing water', 'बहता पानी दिखाओ'), bin: 0 },
            { text: bi('Festival dresses', 'त्योहार के कपड़े'), bin: 1 },
          ],
          why: bi('Both join all the arts, with different themes.', 'दोनों सारी कलाएँ जोड़ते हैं, अलग विषयों पर।'),
        },
        {
          prompt: bi('Which art is it?', 'यह कौन-सी कला है?'),
          bins: [MUSIC, DANCE, VISUAL],
          items: [
            { text: bi('Bansuri tune', 'बाँसुरी की धुन'), bin: 0 },
            { text: bi('Steps and turns', 'कदम और घुमाव'), bin: 1 },
            { text: bi('Painting', 'चित्रकारी'), bin: 2 },
            { text: bi('Pot and spoon beat', 'बर्तन-चम्मच थाप'), bin: 0 },
            { text: bi('Swaying like a flute', 'बाँसुरी जैसे झूमना'), bin: 1 },
            { text: bi('Paper cutouts', 'कागज़ की कटिंग'), bin: 2 },
          ],
          why: bi('Music, dance and visual art often join in one activity.', 'संगीत, नृत्य और दृश्य कला अक्सर एक गतिविधि में जुड़ते हैं।'),
        },
        {
          prompt: bi('Words or deep feeling?', 'शब्द या गहरी भावना?'),
          bins: [VAACHIKA.name, SAATVIKA.name],
          items: [
            { text: bi('A signed line', 'संकेत में पंक्ति'), bin: 0 },
            { text: bi('Tears of joy', 'खुशी के आँसू'), bin: 1 },
            { text: bi('A song', 'गीत'), bin: 0 },
            { text: bi('The whole hall feels sad', 'पूरा हॉल उदास'), bin: 1 },
            { text: bi('A written card', 'लिखा कार्ड'), bin: 0 },
          ],
          why: bi('Vaachika is words; Saatvika is the feeling that fills everyone.', 'वाचिक शब्द है; सात्विक वह भावना जो सबमें भर जाए।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch20-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        { prompt: bi('Make a paper bansuri. Put the steps in order.', 'कागज़ की बाँसुरी बनाओ। कदम क्रम से लगाओ।'), items: [...BANSURI_STEPS], why: bi('Draw, roll, glue, then holes.', 'बनाओ, मोड़ो, चिपकाओ, फिर छेद।') },
        { prompt: bi('Put the four parts of acting in the book’s order.', 'अभिनय के चार अंग पुस्तक के क्रम में लगाओ।'), items: [...PARTS], why: bi('Angika, Vaachika, Aahaarya, Saatvika.', 'आंगिक, वाचिक, आहार्य, सात्विक।') },
        { prompt: bi('Put the four links in the book’s order.', 'चारों जोड़ने वाले शब्द पुस्तक के क्रम में लगाओ।'), items: [0, 1, 2, 3].map(i => link(i).name), why: bi('Swara, laya, bhava, taala.', 'स्वर, लय, भाव, ताल।') },
        {
          prompt: bi('Make a group nature picture. Put it in order.', 'समूह में प्रकृति चित्र। क्रम से लगाओ।'),
          items: [bi('Draw a flower in the middle', 'बीच में फूल बनाओ'), bi('Each child adds something', 'हर बच्चा कुछ जोड़े'), bi('It becomes a forest', 'वह जंगल बन जाता है'), bi('Make a story about it', 'उस पर कहानी बनाओ')],
          why: bi('Start small, add together, then tell a story.', 'छोटे से शुरू, मिलकर जोड़ो, फिर कहानी।'),
        },
        {
          prompt: bi('Plan a festival. Put the steps in order.', 'त्योहार की योजना। कदम क्रम से लगाओ।'),
          items: [bi('Pick a festival', 'त्योहार चुनो'), bi('Talk about how you prepare', 'तैयारी पर बात करो'), bi('Each group takes one art', 'हर समूह एक कला ले'), bi('Show it to everyone', 'सबको दिखाओ')],
          why: bi('Choose, plan, divide the arts, then share.', 'चुनो, योजना, कलाएँ बाँटो, फिर दिखाओ।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch20-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Your arts book is named ___.', 'तुम्हारी कला पुस्तक का नाम ___ है।'), options: [bi('Tabla', 'तबला'), bi('Bansuri', 'बाँसुरी'), bi('Sitar', 'सितार')], answer: 1, why: bi('Bansuri, the bamboo flute.', 'बाँसुरी, बाँस की बंसी।') },
        { sentence: bi('Costume and jewellery are called ___.', 'वेशभूषा और आभूषण को ___ कहते हैं।'), options: [ANGIKA.name, AAHAARYA.name, VAACHIKA.name], answer: 1, why: bi('Aahaarya is what an artist wears.', 'आहार्य वह है जो कलाकार पहनता है।') },
        { sentence: bi('Laya is the ___ of the rhythm.', 'लय ताल की ___ है।'), options: [bi('speed', 'गति'), bi('colour', 'रंग'), bi('smell', 'खुशबू')], answer: 0, why: bi('Laya tells how fast or slow the rhythm goes.', 'लय बताती है ताल कितनी तेज़ या धीमी है।') },
        { sentence: bi('Abhinaya Darpana was written by ___.', 'अभिनय दर्पण ___ ने लिखा।'), options: [bi('Vidushaka', 'विदूषक'), bi('Nandikeshwara', 'नंदिकेश्वर'), bi('Ekalavya', 'एकलव्य')], answer: 1, why: bi('Nandikeshwara wrote it about 1000 years ago.', 'नंदिकेश्वर ने इसे लगभग 1000 वर्ष पहले लिखा।') },
        { sentence: bi('For the paper bansuri, roll the paper into a ___.', 'कागज़ की बाँसुरी के लिए कागज़ को ___ की तरह मोड़ो।'), options: [bi('ball', 'गेंद'), bi('box', 'डिब्बे'), bi('tube', 'नली')], answer: 2, why: bi('A tube is the shape of a flute.', 'नली बाँसुरी का आकार है।') },
      ],
    },
  ],
};
