/**
 * Chapter games for Class 5 Arts, chapter 10: Sing and Play (गायन एवं वादन). Book: Bansuri, eebu110.pdf / ehbu110.pdf.
 * Game ids start with `c5-arts-ch10-`. Test: __tests__/chapterGames/class5/arts/ch10.test.ts.
 * The games ask about the two songs (by meaning), solo / duet / trio, performing together, the cup pattern,
 * beatboxing and a cappella. Nothing depends on hearing: beats are seen as pictures and counted.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import { BOAT, choose, childrenRow, clapHands, CUP_DOWN, CUP_UP, gly, num, POSE, tapHand, arrow, label } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { BEATBOX, CUP_PATTERN, CUP_WORD, GROUP_SIZES, SONGS, type CupMove } from '@/lineart/lessons/class5/arts/ch10';

/** Children in a row, as a quiz picture. */
const groupScene = (n: number) =>
  picture(d => {
    ground(d);
    const xs = Array.from({ length: n }, (_, i) => 160 + (i - (n - 1) / 2) * 72);
    childrenRow(d, xs, { pose: POSE.sing, height: 100, at: 0.2 });
  });

/** One beat of the cup pattern, big, with its number. */
const cupScene = (beat: number) =>
  picture(d => {
    const move: CupMove = CUP_PATTERN[beat - 1] ?? 'clap';
    label(d, [160, 40], bi(`Beat ${beat}`, `मात्रा ${beat}`), { size: 18 });
    if (move === 'clap') clapHands(d, [160, 120], 30, { at: 0.3 });
    else if (move === 'tap') tapHand(d, [160, 140], 28, { at: 0.3 });
    else if (move === 'lift') {
      gly(d, CUP_UP, [150, 120], 30, { start: 0.3 });
      arrow(d, [205, 160], [205, 90], { at: 0.6 });
    } else {
      gly(d, CUP_DOWN, [160, 130], 30, { start: 0.3 });
      d.line([110, 165], [210, 165], { stroke: 3, at: 0.3 });
    }
  });

/** Beat number (1-based) of the first `move` in the cup pattern. */
const beatOf = (move: CupMove): number => CUP_PATTERN.indexOf(move) + 1;

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 10,
  topicId: 'class5.arts.10',
  games: [
    {
      id: 'c5-arts-ch10-quiz',
      kind: 'quiz',
      title: bi('Sing and play quiz', 'गायन एवं वादन प्रश्नोत्तरी'),
      intro: bi('Look at each picture. Choose one answer.', 'हर चित्र देखो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Three children perform together. What is this group called?', 'तीन बच्चे साथ में प्रस्तुति देते हैं। इस समूह को क्या कहते हैं?'),
          ...choose(GROUP_SIZES[2].name, [GROUP_SIZES[1].name, GROUP_SIZES[0].name], 2),
          why: bi('Count the children: 3. Three people make a trio.', 'बच्चे गिनो: 3। तीन लोग त्रयी बनाते हैं।'),
          scene: groupScene(GROUP_SIZES[2].n),
        },
        {
          question: bi('Two children perform together. What is this called?', 'दो बच्चे साथ में प्रस्तुति देते हैं। इसे क्या कहते हैं?'),
          ...choose(GROUP_SIZES[1].name, [GROUP_SIZES[0].name, GROUP_SIZES[2].name], 0),
          why: bi('Two people together make a duet.', 'दो लोग मिलकर युगल बनाते हैं।'),
          scene: groupScene(GROUP_SIZES[1].n),
        },
        {
          question: bi('In our cup pattern, what do you do on this beat?', 'हमारे कप पैटर्न में इस मात्रा पर क्या करते हो?'),
          ...choose(CUP_WORD.lift, [CUP_WORD.clap, CUP_WORD.tap], 1),
          why: bi(`On beat ${beatOf('lift')} you lift the cup. The arrow points up.`, `मात्रा ${beatOf('lift')} पर कप उठाते हो। तीर ऊपर की ओर है।`),
          scene: cupScene(beatOf('lift')),
        },
        {
          question: bi('Mi Dolkara is a song of the sea. Which language is it in?', '‘मी डोलकर’ समुद्र का गीत है। यह किस भाषा में है?'),
          ...choose(SONGS.sea.language, [SONGS.prayer.language, bi('Bengali', 'बांग्ला')], 2),
          why: bi('Mi Dolkara is a Marathi folk song about fisherfolk.', '‘मी डोलकर’ मछुआरों के बारे में एक मराठी लोकगीत है।'),
          scene: picture(d => gly(d, BOAT, [160, 120], 90, { start: 0.2 })),
        },
        {
          question: bi('What kind of song is Itni Shakti Hame Dena Daata?', '‘इतनी शक्ति हमें देना दाता’ कैसा गीत है?'),
          ...choose(bi('A prayer song', 'प्रार्थना गीत'), [bi('A fishing song', 'मछुआरों का गीत'), bi('A lullaby', 'लोरी')], 0),
          why: bi('It is a prayer. It asks God for strength and a good path.', 'यह प्रार्थना है। यह भगवान से शक्ति और नेक रास्ता माँगती है।'),
          scene: picture(d => {
            ground(d);
            [100, 160, 220].forEach((x, i) => front(d, { at: [x, 196], pose: 'namaste', look: i % 2 ? 'boy' : 'girl', height: 110, start: 0.2 + i * 0.2 }));
          }),
        },
        {
          question: bi(`A beatbox pattern is ${BEATBOX.join(', ')}. Which drum does B copy?`, `मुख वाद्य पैटर्न ${BEATBOX.join(', ')} है। B किस ढोल की नकल है?`),
          ...choose(bi('A big drum', 'बड़ा ढोल'), [bi('A small drum', 'छोटा ढोल'), bi('A flute', 'बाँसुरी')], 1),
          why: bi('B copies the big drum. T and C copy small drums.', 'B बड़े ढोल की नकल है। T और C छोटे ढोल की।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: singing together', 'सही या गलत: साथ में गाना'),
      rounds: [
        { statement: bi('In a group, everyone starts at the same time.', 'समूह में सब एक साथ शुरू करते हैं।'), isTrue: true, why: bi('The leader counts the beats, then all begin together.', 'शिक्षक मात्राएँ गिनते हैं, फिर सब साथ शुरू करते हैं।') },
        { statement: bi('In a group, each person can choose a different speed.', 'समूह में हर व्यक्ति अलग लय चुन सकता है।'), isTrue: false, why: bi('Everyone keeps the same speed, or the group falls apart.', 'सबकी लय एक-सी रहती है, नहीं तो समूह बिखर जाता है।') },
        { statement: bi('A solo is performed by one person alone.', 'एकल प्रस्तुति एक व्यक्ति अकेले देता है।'), isTrue: true, why: bi('Solo means one person.', 'एकल का अर्थ है एक व्यक्ति।') },
        { statement: bi('Mi Dolkara calls the fisherfolk the kings of the sea.', '‘मी डोलकर’ मछुआरों को समुद्र के राजा कहता है।'), isTrue: true, why: bi('The song is full of pride in the sea and its fisherfolk.', 'गीत समुद्र और मछुआरों पर गर्व से भरा है।') },
        { statement: bi('A cappella music needs a harmonium.', 'कैपेला संगीत में हारमोनियम ज़रूरी है।'), isTrue: false, why: bi('A cappella uses voices only. No instrument plays.', 'कैपेला में सिर्फ़ आवाज़ होती है। कोई वाद्य नहीं बजता।') },
        { statement: bi(`The cup pattern fits a song with ${CUP_PATTERN.length} beats.`, `कप पैटर्न ${CUP_PATTERN.length} मात्रा वाले गीत पर बैठता है।`), isTrue: true, why: bi(`The pattern has ${CUP_PATTERN.length} beats, so any ${CUP_PATTERN.length}-beat song fits.`, `पैटर्न में ${CUP_PATTERN.length} मात्राएँ हैं, इसलिए ${CUP_PATTERN.length} मात्रा का कोई भी गीत बैठता है।`) },
        { statement: bi('Beatboxing means playing a real drum with sticks.', 'मुख वाद्य का अर्थ है असली ढोल को डंडियों से बजाना।'), isTrue: false, why: bi('In beatboxing the mouth copies the drum. No drum is used.', 'मुख वाद्य में मुँह ढोल की नकल करता है। ढोल नहीं होता।') },
      ],
    },
    {
      id: 'c5-arts-ch10-match',
      kind: 'match',
      title: bi('Match the word to its meaning', 'शब्द को उसके अर्थ से मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each group to its size.', 'हर समूह को उसके आकार से मिलाओ।'),
          pairs: [
            { left: GROUP_SIZES[0].name, right: bi('One person alone', 'अकेला एक व्यक्ति') },
            { left: GROUP_SIZES[1].name, right: bi('Two people', 'दो लोग') },
            { left: GROUP_SIZES[2].name, right: bi('Three people', 'तीन लोग') },
            { left: bi('Whole class', 'पूरी कक्षा'), right: bi('Many people together', 'बहुत सारे लोग साथ') },
          ],
          why: bi('Solo 1, duet 2, trio 3, and a group is many.', 'एकल 1, युगल 2, त्रयी 3, और समूह में बहुत लोग।'),
        },
        {
          prompt: bi('Match each word to what it means.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('A cappella', 'कैपेला'), right: bi('Voices only', 'सिर्फ़ आवाज़') },
            { left: bi('Beatboxing', 'मुख वाद्य'), right: bi('Drum beats made by the mouth', 'मुँह से ढोल की थाप') },
            { left: bi('Karaoke', 'कराओके'), right: bi('A recorded music track', 'रिकॉर्ड किया हुआ संगीत') },
            { left: bi('Section', 'अंतरा'), right: bi('One part of a song', 'गीत का एक भाग') },
          ],
          why: bi('Each word names a way to make music together.', 'हर शब्द साथ में संगीत बनाने का एक तरीका है।'),
        },
        {
          prompt: bi('Match each song to what it is about.', 'हर गीत को उसके विषय से मिलाओ।'),
          pairs: [
            { left: SONGS.prayer.name, right: bi('Strength and a good path', 'शक्ति और नेक रास्ता') },
            { left: SONGS.sea.name, right: bi('Fisherfolk and the sea', 'मछुआरे और समुद्र') },
            { left: bi('Cup song', 'कप गीत'), right: bi('Claps, taps and a cup', 'ताली, थाप और कप') },
          ],
          why: bi('A prayer, a sea song and a rhythm game with cups.', 'एक प्रार्थना, एक समुद्र गीत और कप का लय खेल।'),
        },
        {
          prompt: bi('Match each cup move to its beat.', 'हर कप चाल को उसकी मात्रा से मिलाओ।'),
          pairs: (['clap', 'tap', 'lift', 'down'] as const).map(m => ({ left: CUP_WORD[m], right: bi(`First on beat ${beatOf(m)}`, `पहली बार मात्रा ${beatOf(m)} पर`) })),
          why: bi('Look at the pattern: clap, clap, tap, tap, tap, clap, lift, down.', 'पैटर्न देखो: ताली, ताली, थाप, थाप, थाप, ताली, उठाओ, रखो।'),
        },
        {
          prompt: bi('Match each cup move to what your hands do.', 'हर कप चाल को हाथों के काम से मिलाओ।'),
          pairs: [
            { left: CUP_WORD.clap, right: bi('Two palms meet', 'दोनों हथेलियाँ मिलती हैं') },
            { left: CUP_WORD.tap, right: bi('A flat hand hits the table', 'खुला हाथ मेज़ पर पड़ता है') },
            { left: CUP_WORD.lift, right: bi('The cup goes up', 'कप ऊपर उठता है') },
            { left: CUP_WORD.down, right: bi('The cup is set down upside down', 'कप उल्टा करके रखा जाता है') },
          ],
          why: bi('Each move is a picture you can see and copy.', 'हर चाल एक चित्र है जिसे देखकर नकल कर सकते हो।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch10-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('How does a group perform together?', 'समूह साथ में प्रस्तुति कैसे देता है?'),
          items: [bi('The leader counts the beats', 'शिक्षक मात्राएँ गिनते हैं'), bi('Everyone starts together', 'सब साथ शुरू करते हैं'), bi('All keep the same speed', 'सब एक-सी लय रखते हैं'), bi('Everyone stops together', 'सब साथ रुकते हैं')],
          why: bi('Count in, start together, keep together, stop together.', 'गिनो, साथ शुरू करो, साथ चलो, साथ रुको।'),
        },
        {
          prompt: bi('How do groups sing a song in sections?', 'समूह खंडों में गीत कैसे गाते हैं?'),
          items: [bi('Split the class into groups', 'कक्षा को समूहों में बाँटो'), bi('Each group practises one part', 'हर समूह एक अंतरे का अभ्यास करे'), bi('The groups join', 'समूह जुड़ें'), bi('Perform the whole song', 'पूरा गीत प्रस्तुत करो')],
          why: bi('First practise the parts, then put them together.', 'पहले भागों का अभ्यास, फिर उन्हें जोड़ना।'),
        },
        {
          prompt: bi('Put the last four cup moves in order (beats 5 to 8).', 'कप की आखिरी चार चालें क्रम में लगाओ (मात्रा 5 से 8)।'),
          items: CUP_PATTERN.slice(4).map(m => CUP_WORD[m]),
          why: bi('Beat 5 taps, beat 6 claps, beat 7 lifts the cup, beat 8 puts it down.', 'मात्रा 5 थाप, 6 ताली, 7 कप उठाना, 8 कप रखना।'),
        },
        {
          prompt: bi('Order the groups from fewest to most people.', 'समूहों को सबसे कम से सबसे ज़्यादा लोगों तक लगाओ।'),
          items: [...GROUP_SIZES.map(g => g.name), bi('Whole class', 'पूरी कक्षा')],
          why: bi('Solo 1, duet 2, trio 3, then the whole class.', 'एकल 1, युगल 2, त्रयी 3, फिर पूरी कक्षा।'),
        },
        {
          prompt: bi('How does a group make an a cappella song?', 'समूह कैपेला गीत कैसे बनाता है?'),
          items: [bi('Find the parts in the song', 'गीत के भाग पहचानो'), bi('Share out the parts', 'भाग आपस में बाँटो'), bi('Practise each part alone', 'हर भाग अलग से अभ्यास करो'), bi('Put the parts together', 'सब भाग साथ में जोड़ो')],
          why: bi('Find, share, practise, then join the parts.', 'पहचानो, बाँटो, अभ्यास करो, फिर जोड़ो।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch10-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Is there an instrument or track, or voices only?', 'कोई वाद्य या ट्रैक है, या सिर्फ़ आवाज़?'),
          bins: [bi('Voices only', 'सिर्फ़ आवाज़'), bi('Instrument or track', 'वाद्य या ट्रैक')],
          items: [
            { text: bi('A cappella', 'कैपेला'), bin: 0 },
            { text: bi('Beatboxing', 'मुख वाद्य'), bin: 0 },
            { text: bi('Singing with karaoke', 'कराओके के साथ गाना'), bin: 1 },
            { text: bi('Singing with a harmonium', 'हारमोनियम के साथ गाना'), bin: 1 },
          ],
          why: bi('A cappella and beatboxing use only the voice.', 'कैपेला और मुख वाद्य में सिर्फ़ आवाज़ होती है।'),
        },
        {
          prompt: bi('Hands only, or does it use the cup?', 'सिर्फ़ हाथ, या कप भी?'),
          bins: [bi('Hands only', 'सिर्फ़ हाथ'), bi('Uses the cup', 'कप से')],
          items: (['clap', 'tap', 'lift', 'down'] as const).map(m => ({ text: CUP_WORD[m], bin: m === 'clap' || m === 'tap' ? 0 : 1 })),
          why: bi('Claps and taps are hands only. Lift and down move the cup.', 'ताली और थाप सिर्फ़ हाथ हैं। उठाना और रखना कप से है।'),
        },
        {
          prompt: bi('Good group habit or not?', 'समूह की अच्छी आदत या नहीं?'),
          bins: [bi('Do it', 'करो'), bi('Do not', 'मत करो')],
          items: [
            { text: bi('Start together', 'साथ शुरू करना'), bin: 0 },
            { text: bi('Keep the same speed', 'एक-सी लय रखना'), bin: 0 },
            { text: bi('Stop together', 'साथ रुकना'), bin: 0 },
            { text: bi('Start late', 'देर से शुरू करना'), bin: 1 },
            { text: bi('Rush ahead', 'आगे भागना'), bin: 1 },
          ],
          why: bi('A group starts, moves and stops together.', 'समूह साथ शुरू करता है, साथ चलता है और साथ रुकता है।'),
        },
        {
          prompt: bi('Which song is it about?', 'यह किस गीत के बारे में है?'),
          bins: [bi('Prayer song', 'प्रार्थना गीत'), bi('Sea song', 'समुद्र का गीत')],
          items: [
            { text: SONGS.prayer.language, bin: 0 },
            { text: bi('Asks God for strength', 'भगवान से शक्ति माँगता है'), bin: 0 },
            { text: bi('Light of knowledge', 'ज्ञान की रोशनी'), bin: 0 },
            { text: SONGS.sea.language, bin: 1 },
            { text: bi('Fisherfolk', 'मछुआरे'), bin: 1 },
            { text: bi('Kings of the sea', 'समुद्र के राजा'), bin: 1 },
          ],
          why: bi('One is a Hindi prayer. One is a Marathi sea song.', 'एक हिंदी प्रार्थना है। एक मराठी समुद्र गीत है।'),
        },
        {
          prompt: bi('Fewer than 3 people, or 3 or more?', '3 से कम लोग, या 3 या ज़्यादा?'),
          bins: [bi('Fewer than 3', '3 से कम'), bi('3 or more', '3 या ज़्यादा')],
          items: [
            ...GROUP_SIZES.map(g => ({ text: g.name, bin: g.n < 3 ? 0 : 1 })),
            { text: bi('Whole class', 'पूरी कक्षा'), bin: 1 },
          ],
          why: bi('Solo is 1 and duet is 2. Trio is 3 and a class is more.', 'एकल 1 और युगल 2 है। त्रयी 3 है और कक्षा उससे ज़्यादा।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Two people performing together make a ___.', 'साथ में प्रस्तुति देने वाले दो लोग ___ बनाते हैं।'), ...choose(GROUP_SIZES[1].name, [GROUP_SIZES[0].name, GROUP_SIZES[2].name], 1), why: bi('Duet means two.', 'युगल का अर्थ है दो।') },
        { sentence: bi('In a cup song you tap, clap and turn a ___.', 'कप गीत में तुम थाप देते हो, ताली बजाते हो और ___ घुमाते हो।'), ...choose(bi('cup', 'कप'), [bi('drum', 'ढोल'), bi('book', 'किताब')], 0), why: bi('A paper cup is lifted, turned and put down.', 'कागज़ का कप उठाया, घुमाया और रखा जाता है।') },
        { sentence: bi('Making drum beats with your mouth is called ___.', 'मुँह से ढोल की थाप बनाना ___ कहलाता है।'), ...choose(bi('beatboxing', 'मुख वाद्य'), [bi('a cappella', 'कैपेला'), bi('karaoke', 'कराओके')], 2), why: bi('Beatboxing copies drums with the mouth.', 'मुख वाद्य में मुँह से ढोल की नकल होती है।') },
        { sentence: bi('Mi Dolkara is a folk song in ___.', '‘मी डोलकर’ ___ भाषा का लोकगीत है।'), ...choose(SONGS.sea.language, [SONGS.prayer.language, bi('Tamil', 'तमिल')], 0), why: bi('It is a Marathi song of the fisherfolk.', 'यह मछुआरों का मराठी गीत है।') },
        { sentence: bi('Before the group starts, the leader counts the ___.', 'समूह के शुरू करने से पहले शिक्षक ___ गिनते हैं।'), ...choose(bi('beats', 'मात्राएँ'), [bi('chairs', 'कुर्सियाँ'), bi('songs', 'गीत')], 1), why: bi('Counting the beats tells everyone when to start.', 'मात्राएँ गिनने से सबको पता चलता है कि कब शुरू करना है।') },
        { sentence: bi(`Our cup pattern has ___ beats.`, `हमारे कप पैटर्न में ___ मात्राएँ हैं।`), ...choose(num(CUP_PATTERN.length), [num(CUP_PATTERN.length / 2), num(CUP_PATTERN.length + 4)], 2), why: bi('Count them: clap, clap, tap, tap, tap, clap, lift, down.', 'गिनो: ताली, ताली, थाप, थाप, थाप, ताली, उठाओ, रखो।') },
      ],
    },
  ],
};

