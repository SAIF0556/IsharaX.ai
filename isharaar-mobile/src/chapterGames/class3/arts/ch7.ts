/**
 * Chapter games for Class 3 Arts, chapter 7: Feel the Rhythm (लय को महसूस करें). Book: Bansuri – I, cebu107.pdf /
 * chbu107.pdf. Game ids start with `c3-arts-ch7-`. Test: __tests__/chapterGames/class3/arts/ch7.test.ts.
 * The games test steady and unsteady beats (as dots), body rhythms by number, claps, keherva, aadi tala and dadra,
 * the terms taala, laya, sam and aavartan, laya as a heartbeat, the seven notes, pitch, the Naradiya Shiksha animals
 * and the meaning of the chapter's songs. No round asks the child to listen, sing or name a sound.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { matraRow, swarStairs } from '@/lineart/gen/arts/ch6to10-music';
import { beatDots, bodyBeat } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { BODY_NUMBERS, HIGH_SA, NOTE_ANIMALS, NOTES, TAALAS, TERMS } from '@/lineart/lessons/class3/arts/ch7';

const [clap, snap, stomp, mouth] = BODY_NUMBERS;

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 7,
  topicId: 'class3.arts.7',
  games: [
    {
      id: 'c3-arts-ch7-rhythm-quiz',
      kind: 'quiz',
      title: bi('Rhythm quiz', 'लय: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Is this beat steady?', 'क्या यह थाप एक-सी है?'),
          options: [bi('Yes, the gaps are the same', 'हाँ, अंतर बराबर है'), bi('No, the gaps change', 'नहीं, अंतर बदलता है')],
          answer: 1,
          why: bi('Some dots are close and some far apart: not steady.', 'कुछ बिंदु पास हैं, कुछ दूर: एक-सी नहीं।'),
          scene: picture(d => beatDots(d, 6, 40, 280, 120, { gaps: [0, 0.3, 2, 2.4, 4.5, 5], every: 0.2 })),
        },
        {
          question: bi('Which number is this move?', 'यह क्रिया किस संख्या की है?'),
          options: [bi('1', '1'), bi('3', '3'), bi('4', '4')],
          answer: 1,
          why: bi('A stomp is number 3. You feel it through the floor.', 'पैर पटकना संख्या 3 है। इसे फर्श से महसूस करते हैं।'),
          scene: picture(d => bodyBeat(d, 'stomp', [160, 110], 150)),
        },
        {
          question: bi('How many beats are in this taala?', 'इस ताल में कितनी मात्राएँ हैं?'),
          options: [bi('6', '6'), bi('8', '8'), bi('4', '4')],
          answer: 0,
          why: bi('Count the boxes: 6. This is dadra.', 'खाने गिनो: 6। यह दादरा है।'),
          scene: picture(d => matraRow(d, { n: 6, y: 90, marks: { 1: 'X' }, cuts: [4], x0: 40, x1: 280 })),
        },
        {
          question: bi('Which box is the sam?', 'सम कौन-सा खाना है?'),
          options: [bi('Box 1', 'खाना 1'), bi('Box 5', 'खाना 5'), bi('Box 8', 'खाना 8')],
          answer: 0,
          why: bi('The sam is the first beat, marked X.', 'सम पहली मात्रा है, जिस पर X बना है।'),
          scene: picture(d => matraRow(d, { n: 8, y: 90, marks: { 1: 'X' }, cuts: [5] })),
        },
        {
          question: bi('Which step is the highest note?', 'कौन-सा पायदान सबसे ऊँचा स्वर है?'),
          options: [bi(NOTES[0], NOTES[0]), bi(HIGH_SA, HIGH_SA), bi(NOTES[3], NOTES[3])],
          answer: 1,
          why: bi('The high Sa is on the top step.', 'ऊँचा सा सबसे ऊपर के पायदान पर है।'),
          scene: picture(d => swarStairs(d, [...NOTES, HIGH_SA], { x0: 30, x1: 290, base: 210, rise: 22, every: 0.1 })),
        },
        {
          question: bi('This picture shows which body move?', 'यह चित्र कौन-सी क्रिया दिखाता है?'),
          options: [clap?.name ?? bi('Clap', 'ताली'), snap?.name ?? bi('Snap', 'चुटकी'), mouth?.name ?? bi('Mouth sound', 'मुँह से ध्वनि')],
          answer: 2,
          why: bi('Puffed cheeks and a round mouth: a mouth sound, number 4.', 'फूले गाल और गोल मुँह: मुँह से ध्वनि, संख्या 4।'),
          scene: picture(d => bodyBeat(d, 'mouth', [160, 120], 160)),
        },
      ],
    },
    {
      id: 'c3-arts-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: rhythm', 'सही या गलत: लय'),
      rounds: [
        {
          statement: bi('A clock ticks with a steady beat.', 'घड़ी एक-सी थाप से टिक करती है।'),
          isTrue: true,
          why: bi('The gap between ticks is always the same.', 'टिक के बीच का अंतर हमेशा बराबर होता है।'),
        },
        {
          statement: bi('Car horns in traffic keep a steady beat.', 'ट्रैफ़िक में हॉर्न एक-सी थाप रखते हैं।'),
          isTrue: false,
          why: bi('Horns come at uneven times.', 'हॉर्न असमान समय पर बजते हैं।'),
        },
        {
          statement: bi('Keherva and aadi tala both have 8 beats.', 'कहरवा और आदि ताल दोनों में 8 मात्राएँ हैं।'),
          isTrue: true,
          why: bi('Both have 8 beats. Dadra has 6.', 'दोनों में 8 मात्राएँ हैं। दादरा में 6।'),
        },
        {
          statement: bi('Your heartbeat is slower when you run.', 'दौड़ते समय धड़कन धीमी होती है।'),
          isTrue: false,
          why: bi('It gets faster when you run and slower when you sleep.', 'दौड़ने पर तेज़, सोने पर धीमी होती है।'),
        },
        {
          statement: bi('Indian music has seven notes.', 'भारतीय संगीत में सात स्वर हैं।'),
          isTrue: true,
          why: bi('Sa Re Ga Ma Pa Dha Ni.', 'सा रे ग म प ध नि।'),
        },
        {
          statement: bi('In a silent clap, the hands touch hard.', 'बिना आवाज़ की ताली में हाथ ज़ोर से टकराते हैं।'),
          isTrue: false,
          why: bi('In a silent clap the hands open apart and do not touch.', 'बिना आवाज़ की ताली में हाथ अलग खुलते हैं, छूते नहीं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch7-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each body move to its number.', 'हर क्रिया को उसकी संख्या से मिलाओ।'),
          pairs: BODY_NUMBERS.map(b => ({ left: b.name, right: bi(String(b.n), String(b.n)) })),
          why: bi('Clap 1, snap 2, stomp 3, mouth sound 4.', 'ताली 1, चुटकी 2, पैर पटकना 3, मुँह से ध्वनि 4।'),
        },
        {
          prompt: bi('Match each music word to its meaning.', 'संगीत के हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: TERMS.map(t => ({ left: t.word, right: t.means })),
          why: bi('These are four common words in Indian music.', 'ये भारतीय संगीत के चार आम शब्द हैं।'),
        },
        {
          prompt: bi('Match each note to its animal.', 'हर स्वर को उसके पशु-पक्षी से मिलाओ।'),
          pairs: NOTE_ANIMALS.slice(0, 4).map(n => ({ left: bi(n.note, n.note), right: n.animal })),
          why: bi('The Naradiya Shiksha links each note to an animal or bird.', 'नारदीय शिक्षा हर स्वर को एक पशु या पक्षी से जोड़ती है।'),
        },
        {
          prompt: bi('Match the taala to its beats.', 'ताल को उसकी मात्राओं से मिलाओ।'),
          pairs: [
            { left: TAALAS.dadra.name, right: bi('6 beats', '6 मात्राएँ') },
            { left: TAALAS.keherva.name, right: bi('8 beats: dha ge na ti ...', '8 मात्राएँ: धा गे न ति ...') },
            { left: TAALAS.aadi.name, right: bi('8 beats: ta ka dhi mi ...', '8 मात्राएँ: त क धि मि ...') },
          ],
          why: bi('Count the beats and look at the first bols.', 'मात्राएँ गिनो और पहले बोल देखो।'),
        },
        {
          prompt: bi('Match the song to its meaning.', 'गीत को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Hum Honge Kamyab', 'हम होंगे कामयाब'), right: bi('One day we will succeed', 'एक दिन हम सफल होंगे') },
            { left: bi('Sanskrit birthday song', 'संस्कृत जन्मदिन गीत'), right: bi('Joy and a long life', 'खुशी और लंबी आयु') },
            { left: bi('Shyamale Meenakshi', 'श्यामले मीनाक्षी'), right: bi('Praise of Goddess Meenakshi', 'देवी मीनाक्षी की स्तुति') },
          ],
          why: bi('Each song has its own meaning.', 'हर गीत का अपना अर्थ है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch7-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put them in the right order.', 'इन्हें सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the notes in order, going up.', 'स्वरों को ऊपर जाते क्रम में लगाओ।'),
          items: [bi('Sa', 'सा'), bi('Re', 'रे'), bi('Ga', 'ग'), bi('Ma', 'म'), bi('Pa', 'प')],
          why: bi('Sa Re Ga Ma Pa: each one a step higher.', 'सा रे ग म प: हर एक पायदान ऊँचा।'),
        },
        {
          prompt: bi('Do the moves in the order 1 2 3 4.', 'क्रिया 1 2 3 4 के क्रम में करो।'),
          items: BODY_NUMBERS.map(b => b.name),
          why: bi('Clap, snap, stomp, then the mouth sound.', 'ताली, चुटकी, पैर पटकना, फिर मुँह से ध्वनि।'),
        },
        {
          prompt: bi('The claps on beat 4, round by round.', 'हर चक्कर में मात्रा 4 की ताली।'),
          items: [bi('Clap on the right', 'दाईं ओर ताली'), bi('Clap on the left', 'बाईं ओर ताली'), bi('Clap above your head', 'सिर के ऊपर ताली'), bi('Silent clap', 'बिना आवाज़ की ताली')],
          why: bi('Right, left, above, then silent.', 'दाएँ, बाएँ, ऊपर, फिर बिना आवाज़।'),
        },
        {
          prompt: bi('Touch these in the song’s order.', 'गीत के क्रम में इन्हें छुओ।'),
          items: [bi('Head', 'सिर'), bi('Shoulders', 'कंधे'), bi('Knees', 'घुटने'), bi('Toes', 'पैर की उँगलियाँ')],
          why: bi('From the top of the body down to the feet.', 'शरीर के ऊपर से नीचे पैरों तक।'),
        },
        {
          prompt: bi('Order these by speed, slowest first.', 'इन्हें गति के क्रम में लगाओ, सबसे धीमा पहले।'),
          items: [bi('Heartbeat while sleeping', 'सोते समय धड़कन'), bi('Heartbeat while sitting', 'बैठे समय धड़कन'), bi('Heartbeat while walking', 'चलते समय धड़कन'), bi('Heartbeat while running', 'दौड़ते समय धड़कन')],
          why: bi('The more you move, the faster your heart beats.', 'जितना ज़्यादा हिलो, दिल उतना तेज़ धड़कता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Steady beat or not steady?', 'एक-सी थाप या असमान?'),
          bins: [bi('Steady', 'एक-सी'), bi('Not steady', 'असमान')],
          items: [
            { text: bi('Clock ticking', 'घड़ी की टिक-टिक'), bin: 0 },
            { text: bi('Tap dripping', 'नल का टपकना'), bin: 0 },
            { text: bi('Leaves in the wind', 'हवा में पत्तियाँ'), bin: 1 },
            { text: bi('Cooker whistle', 'कुकर की सीटी'), bin: 1 },
            { text: bi('Horns in traffic', 'ट्रैफ़िक के हॉर्न'), bin: 1 },
            { text: bi('Your heartbeat', 'तुम्हारी धड़कन'), bin: 0 },
          ],
          why: bi('Steady beats have the same gap each time.', 'एक-सी थाप में हर बार अंतर बराबर होता है।'),
        },
        {
          prompt: bi('Hands or feet?', 'हाथ या पैर?'),
          bins: [bi('Hands', 'हाथ'), bi('Feet', 'पैर')],
          items: [
            { text: clap?.name ?? bi('Clap', 'ताली'), bin: 0 },
            { text: snap?.name ?? bi('Snap', 'चुटकी'), bin: 0 },
            { text: stomp?.name ?? bi('Stomp', 'पैर पटको'), bin: 1 },
            { text: bi('Tap your toes', 'पंजे थपथपाओ'), bin: 1 },
          ],
          why: bi('Claps and snaps use hands; stomps use feet.', 'ताली और चुटकी हाथ से; पैर पटकना पैर से।'),
        },
        {
          prompt: bi('6 beats or 8 beats?', '6 मात्राएँ या 8 मात्राएँ?'),
          bins: [bi('6 beats', '6 मात्राएँ'), bi('8 beats', '8 मात्राएँ')],
          items: [
            { text: TAALAS.dadra.name, bin: 0 },
            { text: TAALAS.keherva.name, bin: 1 },
            { text: TAALAS.aadi.name, bin: 1 },
          ],
          why: bi('Dadra has 6; keherva and aadi tala have 8.', 'दादरा में 6; कहरवा और आदि ताल में 8।'),
        },
        {
          prompt: bi('Fast or slow?', 'तेज़ या धीमा?'),
          bins: [bi('Fast', 'तेज़'), bi('Slow', 'धीमा')],
          items: [
            { text: bi('Heart while running', 'दौड़ते समय दिल'), bin: 0 },
            { text: bi('Heart while sleeping', 'सोते समय दिल'), bin: 1 },
            { text: bi('Dots close together', 'पास-पास बिंदु'), bin: 0 },
            { text: bi('Dots far apart', 'दूर-दूर बिंदु'), bin: 1 },
          ],
          why: bi('Close beats are fast; far-apart beats are slow.', 'पास की थापें तेज़; दूर की थापें धीमी।'),
        },
        {
          prompt: bi('Bird or animal?', 'पक्षी या पशु?'),
          bins: [bi('Bird', 'पक्षी'), bi('Animal', 'पशु')],
          items: [
            { text: NOTE_ANIMALS[0].animal, bin: 0 },
            { text: NOTE_ANIMALS[1].animal, bin: 1 },
            { text: NOTE_ANIMALS[3].animal, bin: 0 },
            { text: NOTE_ANIMALS[4].animal, bin: 0 },
            { text: NOTE_ANIMALS[6].animal, bin: 1 },
          ],
          why: bi('Peacock, heron and cuckoo are birds; bull and elephant are animals.', 'मोर, बगुला और कोयल पक्षी हैं; बैल और हाथी पशु।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The first beat of a taala is called the ___.', 'ताल की पहली मात्रा को ___ कहते हैं।'),
          options: [bi('sam', 'सम'), bi('laya', 'लय'), bi('bol', 'बोल')],
          answer: 0,
          why: bi('Every round of the taala starts at the sam.', 'ताल का हर चक्कर सम से शुरू होता है।'),
        },
        {
          sentence: bi('Laya is steady, like your ___.', 'लय तुम्हारी ___ जैसी एक-सी है।'),
          options: [bi('shadow', 'परछाईं'), bi('heartbeat', 'धड़कन'), bi('shoes', 'जूते')],
          answer: 1,
          why: bi('Feel your heartbeat: it is a steady laya.', 'अपनी धड़कन महसूस करो: यह एक-सी लय है।'),
        },
        {
          sentence: bi('One full round of a taala is an ___.', 'ताल का एक पूरा चक्कर ___ है।'),
          options: [bi('alankar', 'अलंकार'), bi('saptak', 'सप्तक'), bi('aavartan', 'आवर्तन')],
          answer: 2,
          why: bi('An aavartan is one cycle of the taala.', 'आवर्तन ताल का एक चक्र है।'),
        },
        {
          sentence: bi('Pitch tells how ___ or low a note is.', 'पिच बताती है कि स्वर कितना ___ या नीचा है।'),
          options: [bi('high', 'ऊँचा'), bi('heavy', 'भारी'), bi('wet', 'गीला')],
          answer: 0,
          why: bi('High notes are drawn high, low notes low.', 'ऊँचे स्वर ऊपर, नीचे स्वर नीचे बनाए जाते हैं।'),
        },
        {
          sentence: bi('In the Naradiya Shiksha, Ni is the ___.', 'नारदीय शिक्षा में नि ___ है।'),
          options: [NOTE_ANIMALS[0].animal, NOTE_ANIMALS[6].animal, NOTE_ANIMALS[2].animal],
          answer: 1,
          why: bi('Ni is linked to the elephant.', 'नि हाथी से जुड़ा है।'),
        },
      ],
    },
  ],
};
