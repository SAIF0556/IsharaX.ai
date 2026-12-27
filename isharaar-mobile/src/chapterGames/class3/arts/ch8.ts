/**
 * Chapter games for Class 3 Arts, chapter 8: Travel Around (चलो घूमें). Book: Bansuri – I, cebu108.pdf / chbu108.pdf.
 * Game ids start with `c3-arts-ch8-`. Test: __tests__/chapterGames/class3/arts/ch8.test.ts.
 * The games test the languages and places of the songs, what each song is about (in our own words), dynamics as big
 * and small claps, counting in four, konnakol and Hindustani syllables, and the Odia four-beat cycle.
 * No round asks the child to listen or sing.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground } from '@/lineart/gen/figures';
import { matraRow } from '@/lineart/gen/arts/ch6to10-music';
import { bee, bodyBeat, cart, mouse } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { ODIA_CYCLE, SONGS, SYLLABLES } from '@/lineart/lessons/class3/arts/ch8';

const [odia, kashmiri, konkani, tamil] = SONGS;

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 8,
  topicId: 'class3.arts.8',
  games: [
    {
      id: 'c3-arts-ch8-travel-quiz',
      kind: 'quiz',
      title: bi('Travel around quiz', 'चलो घूमें: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which song is about this?', 'यह किस गीत के बारे में है?'),
          options: [kashmiri.language, odia.language, tamil.language],
          answer: 1,
          why: bi('The Odia folk song is about a bullock cart going to the village.', 'ओड़िया लोकगीत गाँव जाती बैलगाड़ी के बारे में है।'),
          scene: picture(d => {
            ground(d);
            cart(d, [110, 196], 120);
            animal(d, 'cow', { at: [250, 196], scale: 1.2 });
          }),
        },
        {
          question: bi('Which song has this insect?', 'किस गीत में यह कीट है?'),
          options: [konkani.language, kashmiri.language, odia.language],
          answer: 1,
          why: bi('The Kashmiri song is about a black bumblebee.', 'कश्मीरी गीत एक काले भौंरे के बारे में है।'),
          scene: picture(d => glyph(d, bee, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('What does the Konkani song tell this rat?', 'कोंकणी गीत इस चूहे से क्या कहता है?'),
          options: [bi('Keep away from the cat', 'बिल्ली से दूर रहो'), bi('Play with the cat', 'बिल्ली के साथ खेलो'), bi('Climb a tree', 'पेड़ पर चढ़ो')],
          answer: 0,
          why: bi('The song warns the rat never to play with the cat.', 'गीत चूहे को बिल्ली के साथ कभी न खेलने की चेतावनी देता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, mouse, { at: [80, 180], size: 34 });
            animal(d, 'cat', { at: [240, 196], scale: 1.4 });
          }),
        },
        {
          question: bi('The finder is close to the hidden bottle. Which clap?', 'खोजने वाला छिपी बोतल के पास है। कौन-सी ताली?'),
          options: [bi('Small and gentle', 'छोटी और धीमी'), bi('Big and strong', 'बड़ी और ज़ोरदार')],
          answer: 1,
          why: bi('Big claps mean near; small claps mean far.', 'बड़ी ताली यानी पास; छोटी ताली यानी दूर।'),
          scene: picture(d => bodyBeat(d, 'clap', [160, 120], 150)),
        },
        {
          question: bi('How many beats in one cycle of the Odia song?', 'ओड़िया गीत के एक चक्र में कितनी मात्राएँ?'),
          options: [bi('3', '3'), bi(String(ODIA_CYCLE), String(ODIA_CYCLE)), bi('7', '7')],
          answer: 1,
          why: bi('It keeps a four-beat cycle. Clap or twirl on beat 1.', 'यह चार मात्राओं का चक्र है। मात्रा 1 पर ताली या घूमो।'),
          scene: picture(d => matraRow(d, { n: ODIA_CYCLE, y: 90, marks: { 1: 'X' }, x0: 40, x1: 280 })),
        },
      ],
    },
    {
      id: 'c3-arts-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: travel around', 'सही या गलत: चलो घूमें'),
      rounds: [
        {
          statement: bi('People in India speak many languages.', 'भारत में लोग अनेक भाषाएँ बोलते हैं।'),
          isTrue: true,
          why: bi('This chapter alone has Odia, Kashmiri, Konkani and Tamil songs.', 'केवल इस अध्याय में ओड़िया, कश्मीरी, कोंकणी और तमिल गीत हैं।'),
        },
        {
          statement: bi('Konnakol is a kind of drum.', 'कोन्नकोल एक तरह का ढोल है।'),
          isTrue: false,
          why: bi('Konnakol is rhythm made with spoken syllables.', 'कोन्नकोल बोले गए बोलों से बनी लय है।'),
        },
        {
          statement: bi('The Tamil song is about a little bird.', 'तमिल गीत एक छोटी चिड़िया के बारे में है।'),
          isTrue: true,
          why: bi('The bird flies fast, eats grain and whistles from rooftops.', 'चिड़िया तेज़ उड़ती, दाना खाती और छत से सीटी बजाती है।'),
        },
        {
          statement: bi('Dynamics means making music bigger or smaller, loud or soft.', 'गतिशीलता का अर्थ संगीत को बड़ा या छोटा, ज़ोरदार या धीमा करना है।'),
          isTrue: true,
          why: bi('In our game, big claps were loud and small claps were soft.', 'हमारे खेल में बड़ी तालियाँ ज़ोरदार और छोटी तालियाँ धीमी थीं।'),
        },
        {
          statement: bi('The Konkani song comes from Kashmir.', 'कोंकणी गीत कश्मीर का है।'),
          isTrue: false,
          why: bi('The Konkani song is from Goa.', 'कोंकणी गीत गोवा का है।'),
        },
        {
          statement: bi('Ek, do, teen, char counts four beats.', 'एक, दो, तीन, चार से चार मात्राएँ गिनते हैं।'),
          isTrue: true,
          why: bi('Each word is one beat, then start again.', 'हर शब्द एक मात्रा है, फिर दोबारा शुरू करो।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch8-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each language to its place.', 'हर भाषा को उसकी जगह से मिलाओ।'),
          pairs: SONGS.map(s => ({ left: s.language, right: s.place })),
          why: bi('Each song comes from a different part of India.', 'हर गीत भारत के अलग भाग से है।'),
        },
        {
          prompt: bi('Match each language to what its song is about.', 'हर भाषा को उसके गीत के विषय से मिलाओ।'),
          pairs: SONGS.map(s => ({ left: s.language, right: s.about })),
          why: bi('Cart, bee, rat and bird: one for each song.', 'गाड़ी, भौंरा, चूहा और चिड़िया: हर गीत का एक।'),
        },
        {
          prompt: bi('Match the counting word to its number.', 'गिनती के शब्द को संख्या से मिलाओ।'),
          pairs: SYLLABLES.count.en.map((w, i) => ({ left: bi(w, SYLLABLES.count.hi[i] ?? w), right: bi(String(i + 1), String(i + 1)) })),
          why: bi('Ek, do, teen, char are one, two, three, four.', 'एक, दो, तीन, चार यानी 1, 2, 3, 4।'),
        },
        {
          prompt: bi('Match the style to its syllables.', 'शैली को उसके बोलों से मिलाओ।'),
          pairs: [
            { left: bi('Konnakol', 'कोन्नकोल'), right: bi('tha dhi dhom num', 'त धि धोम नम') },
            { left: bi('Hindustani', 'हिंदुस्तानी'), right: bi('dha dha te te', 'धा धा ते टे') },
            { left: bi('Counting', 'गिनती'), right: bi('ek do teen char', 'एक दो तीन चार') },
          ],
          why: bi('Each style has its own syllables for four beats.', 'हर शैली में चार मात्राओं के अपने बोल हैं।'),
        },
        {
          prompt: bi('Match the game move to its meaning.', 'खेल की क्रिया को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Big claps', 'बड़ी तालियाँ'), right: bi('You are near', 'तुम पास हो') },
            { left: bi('Small claps', 'छोटी तालियाँ'), right: bi('You are far', 'तुम दूर हो') },
            { left: bi('Everyone cheers', 'सब खुश होते हैं'), right: bi('You found it!', 'तुमने ढूँढ लिया!') },
          ],
          why: bi('The size of the claps guides the finder.', 'तालियों का आकार खोजने वाले को राह दिखाता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch8-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put them in the right order.', 'इन्हें सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Play the finding game.', 'खोजने का खेल खेलो।'),
          items: [bi('One child goes outside', 'एक बच्चा बाहर जाता है'), bi('The class hides a bottle', 'कक्षा बोतल छिपाती है'), bi('The child comes back', 'बच्चा लौटता है'), bi('Claps guide the child to it', 'तालियाँ बच्चे को राह दिखाती हैं')],
          why: bi('Hide it first, then guide with big and small claps.', 'पहले छिपाओ, फिर बड़ी-छोटी तालियों से राह दिखाओ।'),
        },
        { prompt: bi('Count four.', 'चार गिनो।'), items: SYLLABLES.count.en.map((w, i) => bi(w, SYLLABLES.count.hi[i] ?? w)), why: bi('Ek, do, teen, char.', 'एक, दो, तीन, चार।') },
        { prompt: bi('Put the konnakol syllables in order.', 'कोन्नकोल के बोल क्रम से लगाओ।'), items: SYLLABLES.konnakol.en.map((w, i) => bi(w, SYLLABLES.konnakol.hi[i] ?? w)), why: bi('Tha dhi dhom num.', 'त धि धोम नम।') },
        {
          prompt: bi('The bullock cart’s journey.', 'बैलगाड़ी की यात्रा।'),
          items: [bi('The cart sets off', 'गाड़ी चल पड़ती है'), bi('It passes hills and a river', 'पहाड़ और नदी के पास से गुज़रती है'), bi('Children dance under a mango tree', 'आम के पेड़ के नीचे बच्चे नाचते हैं'), bi('It reaches the village', 'गाँव पहुँच जाती है')],
          why: bi('The song follows the ride to the village.', 'गीत गाँव तक की यात्रा के साथ चलता है।'),
        },
        {
          prompt: bi('Learn a song from an elder.', 'किसी बड़े से गीत सीखो।'),
          items: [bi('Ask an elder for a song', 'किसी बड़े से गीत पूछो'), bi('Find out what it means', 'उसका अर्थ जानो'), bi('Draw a picture of it', 'उसका चित्र बनाओ'), bi('Show it to the class', 'कक्षा को दिखाओ')],
          why: bi('Ask, understand, draw, then share.', 'पूछो, समझो, चित्र बनाओ, फिर दिखाओ।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch8-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Big clap or small clap?', 'बड़ी ताली या छोटी ताली?'),
          bins: [bi('Big', 'बड़ी'), bi('Small', 'छोटी')],
          items: [
            { text: bi('Finder right next to it', 'खोजने वाला ठीक पास'), bin: 0 },
            { text: bi('Finder at the far door', 'खोजने वाला दूर दरवाज़े पर'), bin: 1 },
            { text: bi('Finder one step away', 'खोजने वाला एक कदम दूर'), bin: 0 },
            { text: bi('Finder walking away', 'खोजने वाला दूर जाता'), bin: 1 },
          ],
          why: bi('Near is big; far is small.', 'पास यानी बड़ी; दूर यानी छोटी।'),
        },
        {
          prompt: bi('Is it a bird?', 'क्या यह पक्षी है?'),
          bins: [bi('Bird', 'पक्षी'), bi('Not a bird', 'पक्षी नहीं')],
          items: [
            { text: bi('The Tamil song’s chittu', 'तमिल गीत की चिट्टू'), bin: 0 },
            { text: bi('The bumblebee', 'भौंरा'), bin: 1 },
            { text: bi('The rat', 'चूहा'), bin: 1 },
            { text: bi('The cat', 'बिल्ली'), bin: 1 },
          ],
          why: bi('Only the little bird is a bird; the bee is an insect.', 'केवल छोटी चिड़िया पक्षी है; भौंरा कीट है।'),
        },
        {
          prompt: bi('South India or North India style?', 'दक्षिण भारत या उत्तर भारत की शैली?'),
          bins: [bi('South', 'दक्षिण'), bi('North', 'उत्तर')],
          items: [
            { text: bi('Konnakol', 'कोन्नकोल'), bin: 0 },
            { text: bi('tha dhi dhom num', 'त धि धोम नम'), bin: 0 },
            { text: bi('Hindustani bols', 'हिंदुस्तानी बोल'), bin: 1 },
            { text: bi('dha dha te te', 'धा धा ते टे'), bin: 1 },
          ],
          why: bi('Konnakol is from the South; Hindustani style from the North.', 'कोन्नकोल दक्षिण से; हिंदुस्तानी शैली उत्तर से।'),
        },
        {
          prompt: bi('Seen in the Odia song or not?', 'ओड़िया गीत में दिखा या नहीं?'),
          bins: [bi('In the song', 'गीत में'), bi('Not in it', 'गीत में नहीं')],
          items: [
            { text: bi('Hills', 'पहाड़'), bin: 0 },
            { text: bi('A river', 'नदी'), bin: 0 },
            { text: bi('A mango tree', 'आम का पेड़'), bin: 0 },
            { text: bi('A spaceship', 'अंतरिक्ष यान'), bin: 1 },
            { text: bi('Snow and ice', 'बर्फ़'), bin: 1 },
          ],
          why: bi('The ride passes hills, a river and a mango tree.', 'यात्रा पहाड़, नदी और आम के पेड़ के पास से गुज़रती है।'),
        },
        {
          prompt: bi('Hands or voice?', 'हाथ या आवाज़?'),
          bins: [bi('Hands', 'हाथ'), bi('Voice', 'आवाज़')],
          items: [
            { text: bi('Claps', 'तालियाँ'), bin: 0 },
            { text: bi('Dandia sticks', 'डांडिया की डंडियाँ'), bin: 0 },
            { text: bi('Konnakol', 'कोन्नकोल'), bin: 1 },
            { text: bi('Snaps', 'चुटकी'), bin: 0 },
          ],
          why: bi('Konnakol uses the voice; we can tap it with hands instead.', 'कोन्नकोल में आवाज़ लगती है; हम इसे हाथों से थपथपा सकते हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The Kashmiri song is about a ___.', 'कश्मीरी गीत एक ___ के बारे में है।'),
          options: [bi('bumblebee', 'भौंरे'), bi('train', 'रेलगाड़ी'), bi('river', 'नदी')],
          answer: 0,
          why: bi('A black bumblebee joins a celebration.', 'एक काला भौंरा उत्सव में आता है।'),
        },
        {
          sentence: bi('The Konkani song comes from ___.', 'कोंकणी गीत ___ का है।'),
          options: [bi('Kashmir', 'कश्मीर'), bi('Goa', 'गोवा'), bi('Odisha', 'ओडिशा')],
          answer: 1,
          why: bi('Konkani is spoken in Goa.', 'कोंकणी गोवा में बोली जाती है।'),
        },
        {
          sentence: bi('When the finder is far, clap ___.', 'जब खोजने वाला दूर हो, तो ___ ताली बजाओ।'),
          options: [bi('big', 'बड़ी'), bi('not at all', 'बिल्कुल नहीं'), bi('small', 'छोटी')],
          answer: 2,
          why: bi('Small claps mean far away.', 'छोटी तालियों का अर्थ है दूर।'),
        },
        {
          sentence: bi('The Odia song keeps a cycle of ___ beats.', 'ओड़िया गीत ___ मात्राओं का चक्र रखता है।'),
          options: [bi('four', 'चार'), bi('six', 'छह'), bi('ten', 'दस')],
          answer: 0,
          why: bi('Clap or twirl on beat 1 of each four-beat cycle.', 'हर चार-मात्रा चक्र की मात्रा 1 पर ताली या घूमो।'),
        },
        {
          sentence: bi('In the Tamil song, the bird whistles from the ___.', 'तमिल गीत में चिड़िया ___ से सीटी बजाती है।'),
          options: [bi('river', 'नदी'), bi('rooftop', 'छत'), bi('cave', 'गुफा')],
          answer: 1,
          why: bi('It sits on rooftops and whistles.', 'वह छत पर बैठकर सीटी बजाती है।'),
        },
      ],
    },
  ],
};
