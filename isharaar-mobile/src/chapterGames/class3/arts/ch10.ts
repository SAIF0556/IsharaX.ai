/**
 * Chapter games for Class 3 Arts, chapter 10: Celebratory Notes (उत्सव मनाएँ). Book: Bansuri – I, cebu110.pdf /
 * chbu110.pdf. Game ids start with `c3-arts-ch10-`. Test: __tests__/chapterGames/class3/arts/ch10.test.ts.
 * The games test each song's festival, language and meaning (in our own words), the Buddha prayer's repeating
 * pattern, keherva's 8 beats and the values in the prayer for strength. No lyrics appear and no round asks the child
 * to listen or sing.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, thing } from '@/lineart/gen/figures';
import { matraRow } from '@/lineart/gen/arts/ch6to10-music';
import { deepak, heart } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { LANGUAGES, ONE_LAND, REFUGES, SONGS, STRENGTH_WISHES } from '@/lineart/lessons/class3/arts/ch10';

const [diwali, newYear, christmas, eid, buddha] = SONGS;

export const CHAPTER_10_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 10,
  topicId: 'class3.arts.10',
  games: [
    {
      id: 'c3-arts-ch10-festival-quiz',
      kind: 'quiz',
      title: bi('Festival songs quiz', 'त्योहारों के गीत: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which festival is this song about?', 'यह गीत किस त्योहार के बारे में है?'),
          options: [christmas.occasion, diwali.occasion, eid.occasion],
          answer: 1,
          why: bi('Rows of lit lamps: Diwali, the festival of lights.', 'जलते दीयों की कतारें: दिवाली, रोशनी का त्योहार।'),
          scene: picture(d => [60, 130, 200, 270].forEach((x, i) => deepak(d, [x, 170], 50, { flame: true, at: i * 0.3 }))),
        },
        {
          question: bi('This song tells of a sleigh ride in snow. What is it?', 'इस गीत में बर्फ़ में स्लेज की सैर है। यह कौन-सा है?'),
          options: [christmas.title, diwali.title, ONE_LAND.title],
          answer: 0,
          why: bi('Jingle Bells is a Christmas song about a horse-drawn sleigh.', 'जिंगल बेल्स घोड़े से खिंची स्लेज का क्रिसमस गीत है।'),
          scene: picture(d => {
            animal(d, 'horse', { at: [180, 196], scale: 0.9, action: 'run', facing: 'right' });
            thing(d, 'bell', { at: [90, 100], size: 30, start: 1 });
          }),
        },
        {
          question: bi('In which language is the New Year song?', 'नए साल का गीत किस भाषा में है?'),
          options: [LANGUAGES.christmas, LANGUAGES.diwali, LANGUAGES.newYear],
          answer: 2,
          why: bi('The New Year song is in Sanskrit.', 'नए साल का गीत संस्कृत में है।'),
        },
        {
          question: bi('Which song is about hugging and letting go of hate?', 'कौन-सा गीत गले मिलने और नफ़रत छोड़ने के बारे में है?'),
          options: [newYear.title, eid.title, christmas.title],
          answer: 1,
          why: bi('The Eid song is about unity and love.', 'ईद का गीत एकता और प्रेम का है।'),
          scene: picture(d => {
            thing(d, 'moon', { at: [100, 110], size: 70 });
            heart(d, [220, 110], 40, { at: 1, role: 'accent' });
          }),
        },
        {
          question: bi('How many beats does keherva have?', 'कहरवा में कितनी मात्राएँ होती हैं?'),
          options: [bi('6', '6'), bi('8', '8'), bi('4', '4')],
          answer: 1,
          why: bi('Keherva has 8 beats; count the boxes.', 'कहरवा में 8 मात्राएँ हैं; खाने गिनो।'),
          scene: picture(d => {
            matraRow(d, { n: 8, y: 100, marks: { 1: 'X' }, cuts: [5], start: 0.2 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch10-true-false',
      kind: 'true_false',
      title: bi('True or false: songs of joy', 'सही या गलत: खुशी के गीत'),
      rounds: [
        {
          statement: bi('Diwali is called the festival of lights.', 'दिवाली को रोशनी का त्योहार कहते हैं।'),
          isTrue: true,
          why: bi('Lamps glow in every home at Diwali.', 'दिवाली पर हर घर में दीये जलते हैं।'),
        },
        {
          statement: bi('Carolling means one person rides alone in the snow.', 'कैरल गाने का अर्थ है एक व्यक्ति का अकेले बर्फ़ में घूमना।'),
          isTrue: false,
          why: bi('Carolling is a group sharing Christmas songs together.', 'कैरल में समूह मिलकर क्रिसमस गीत बाँटता है।'),
        },
        {
          statement: bi('The Buddha prayer has three lines, said twice.', 'बुद्ध की प्रार्थना में तीन पंक्तियाँ हैं, जो दो बार आती हैं।'),
          isTrue: true,
          why: bi('One line each for Buddha, Dhamma and Sangha; the set repeats.', 'बुद्ध, धम्म और संघ की एक-एक पंक्ति; समूह दोहराया जाता है।'),
        },
        {
          statement: bi('The song of one land says the rivers stay apart forever.', 'एक देश का गीत कहता है कि नदियाँ हमेशा अलग रहती हैं।'),
          isTrue: false,
          why: bi('The rivers all reach the sea and become one.', 'सब नदियाँ सागर में मिलकर एक हो जाती हैं।'),
        },
        {
          statement: bi('The prayer for strength asks us to forgive friends.', 'शक्ति की प्रार्थना दोस्तों को माफ़ करने को कहती है।'),
          isTrue: true,
          why: bi('It asks us to forgive a friend who makes a mistake.', 'यह कहती है कि भूल करने वाले दोस्त को माफ़ करो।'),
        },
        {
          statement: bi('The Eid song asks us to take blessings from elders.', 'ईद का गीत बड़ों का आशीर्वाद लेने को कहता है।'),
          isTrue: true,
          why: bi('It names grandparents and asks for their blessings.', 'यह दादा-दादी, नाना-नानी का आशीर्वाद लेने को कहता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch10-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match the song to its festival.', 'गीत को उसके त्योहार से मिलाओ।'),
          pairs: [
            { left: diwali.title, right: diwali.occasion },
            { left: christmas.title, right: christmas.occasion },
            { left: eid.title, right: eid.occasion },
            { left: newYear.title, right: newYear.occasion },
          ],
          why: bi('Each song belongs to one festival.', 'हर गीत एक त्योहार का है।'),
        },
        {
          prompt: bi('Match the festival to what the song is about.', 'त्योहार को गीत के विषय से मिलाओ।'),
          pairs: [
            { left: diwali.occasion, right: diwali.about },
            { left: christmas.occasion, right: christmas.about },
            { left: eid.occasion, right: eid.about },
            { left: newYear.occasion, right: newYear.about },
          ],
          why: bi('The meanings tell us what each festival is like.', 'अर्थ बताते हैं कि हर त्योहार कैसा है।'),
        },
        {
          prompt: bi('Match the song to its language.', 'गीत को उसकी भाषा से मिलाओ।'),
          pairs: [
            { left: diwali.title, right: LANGUAGES.diwali },
            { left: newYear.title, right: LANGUAGES.newYear },
            { left: christmas.title, right: LANGUAGES.christmas },
          ],
          why: bi('Hindi, Sanskrit and English songs.', 'हिंदी, संस्कृत और अंग्रेज़ी के गीत।'),
        },
        {
          prompt: bi('Match the song to who made it.', 'गीत को उसके रचनाकार से मिलाओ।'),
          pairs: [
            { left: newYear.title, right: bi('Swami Tejomayananda', 'स्वामी तेजोमयानंद') },
            { left: christmas.title, right: bi('James Lord Pierpont', 'जेम्स लॉर्ड पियरपॉन्ट') },
            { left: ONE_LAND.title, right: bi('Pt. Vinay Chandra Maudgalya', 'पं. विनय चंद्र मौद्गल्य') },
            { left: bi('Humko Man Ki Shakti Dena', 'हमको मन की शक्ति देना'), right: bi('Gulzar and Vasant Desai', 'गुलज़ार और वसंत देसाई') },
          ],
          why: bi('The book names the maker of each song.', 'किताब हर गीत के रचनाकार का नाम बताती है।'),
        },
        {
          prompt: bi('Match each shelter in the Buddha prayer to its meaning.', 'बुद्ध की प्रार्थना की हर शरण को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Buddha', 'बुद्ध'), right: bi('The teacher', 'शिक्षक') },
            { left: bi('Dhamma', 'धम्म'), right: bi('His teaching', 'उनकी शिक्षा') },
            { left: bi('Sangha', 'संघ'), right: bi('The community', 'समुदाय') },
          ],
          why: bi(`The prayer seeks shelter in ${REFUGES.length} things.`, `प्रार्थना ${REFUGES.length} की शरण माँगती है।`),
        },
      ],
    },
    {
      id: 'c3-arts-ch10-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put them in the right order.', 'इन्हें सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the songs in the book’s order.', 'गीतों को किताब के क्रम में लगाओ।'),
          items: [diwali.occasion, newYear.occasion, christmas.occasion, eid.occasion, buddha.occasion],
          why: bi('Diwali, New Year, Christmas, Eid, then the Buddha prayer.', 'दिवाली, नया साल, क्रिसमस, ईद, फिर बुद्ध की प्रार्थना।'),
        },
        {
          prompt: bi('Put the Buddha prayer’s shelters in order.', 'बुद्ध की प्रार्थना की शरणों को क्रम में लगाओ।'),
          items: [...REFUGES],
          why: bi('Buddha, then his teaching, then the community.', 'बुद्ध, फिर उनकी शिक्षा, फिर संघ।'),
        },
        {
          prompt: bi('Put the keherva bols in order.', 'कहरवा के बोल क्रम में लगाओ।'),
          items: [bi('dha', 'धा'), bi('ge', 'गे'), bi('na', 'न'), bi('ti', 'ति')],
          why: bi('Keherva starts dha ge na ti.', 'कहरवा धा गे न ति से शुरू होता है।'),
        },
        {
          prompt: bi('Put the prayer for strength in its order.', 'शक्ति की प्रार्थना को उसके क्रम में लगाओ।'),
          items: [...STRENGTH_WISHES.slice(0, 4)],
          why: bi('A strong mind, win over yourself, be fair, then forgive.', 'मन की शक्ति, खुद को जीतो, बराबरी, फिर माफ़ी।'),
        },
        {
          prompt: bi('Rivers in the song of one land, start to end.', 'एक देश के गीत की नदियाँ, शुरू से अंत तक।'),
          items: [...ONE_LAND.rivers.slice(0, 4)],
          why: bi('The song names Ganga, Yamuna, Brahmaputra, Krishna, then Kaveri.', 'गीत में गंगा, यमुना, ब्रह्मपुत्र, कृष्णा, फिर कावेरी आती हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch10-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Diwali or Christmas?', 'दिवाली या क्रिसमस?'),
          bins: [diwali.occasion, christmas.occasion],
          items: [
            { text: bi('Rows of diyas', 'दीयों की कतारें'), bin: 0 },
            { text: bi('Rangoli', 'रंगोली'), bin: 0 },
            { text: bi('Sparklers', 'फुलझड़ियाँ'), bin: 0 },
            { text: bi('Sleigh in snow', 'बर्फ़ में स्लेज'), bin: 1 },
            { text: bi('Carolling', 'कैरल'), bin: 1 },
          ],
          why: bi('Lamps and rangoli for Diwali; sleighs and carols for Christmas.', 'दीये और रंगोली दिवाली के; स्लेज और कैरल क्रिसमस के।'),
        },
        {
          prompt: bi('Does the prayer for strength ask for it?', 'क्या शक्ति की प्रार्थना यह माँगती है?'),
          bins: [bi('Asks for it', 'माँगती है'), bi('Does not', 'नहीं माँगती')],
          items: [
            { text: STRENGTH_WISHES[0], bin: 0 },
            { text: STRENGTH_WISHES[3], bin: 0 },
            { text: STRENGTH_WISHES[4], bin: 0 },
            { text: bi('Tell lies', 'झूठ बोलो'), bin: 1 },
            { text: bi('Stay angry', 'नाराज़ रहो'), bin: 1 },
          ],
          why: bi('It asks for a strong mind, forgiving and truth.', 'यह मन की शक्ति, माफ़ी और सच माँगती है।'),
        },
        {
          prompt: bi('Flower or river in the song of one land?', 'एक देश के गीत में फूल या नदी?'),
          bins: [bi('Flower', 'फूल'), bi('River', 'नदी')],
          items: [
            { text: ONE_LAND.flowers[0], bin: 0 },
            { text: ONE_LAND.flowers[1], bin: 0 },
            { text: ONE_LAND.flowers[3], bin: 0 },
            { text: ONE_LAND.rivers[0], bin: 1 },
            { text: ONE_LAND.rivers[4], bin: 1 },
          ],
          why: bi('Many flowers make one garland; many rivers meet one sea.', 'कई फूल एक माला; कई नदियाँ एक सागर।'),
        },
        {
          prompt: bi('Eid or New Year?', 'ईद या नया साल?'),
          bins: [eid.occasion, newYear.occasion],
          items: [
            { text: bi('Mehendi and bangles', 'मेहँदी और चूड़ियाँ'), bin: 0 },
            { text: bi('Hug and let go of hate', 'गले मिलो, नफ़रत छोड़ो'), bin: 0 },
            { text: bi('Wish for success', 'सफलता की कामना'), bin: 1 },
            { text: bi('Sanskrit song', 'संस्कृत गीत'), bin: 1 },
          ],
          why: bi('Eid: love and getting ready; New Year: good wishes in Sanskrit.', 'ईद: प्रेम और सजना; नया साल: संस्कृत में शुभकामना।'),
        },
        {
          prompt: bi('Festival song or prayer?', 'त्योहार का गीत या प्रार्थना?'),
          bins: [bi('Festival', 'त्योहार'), bi('Prayer', 'प्रार्थना')],
          items: [
            { text: diwali.title, bin: 0 },
            { text: christmas.title, bin: 0 },
            { text: buddha.title, bin: 1 },
            { text: bi('Humko Man Ki Shakti Dena', 'हमको मन की शक्ति देना'), bin: 1 },
          ],
          why: bi('Two prayers: to Lord Buddha and for strength of mind.', 'दो प्रार्थनाएँ: भगवान बुद्ध की और मन की शक्ति की।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch10-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Diwali is the festival of ___.', 'दिवाली ___ का त्योहार है।'),
          options: [bi('lights', 'रोशनी'), bi('snow', 'बर्फ़'), bi('kites', 'पतंगों')],
          answer: 0,
          why: bi('Lamps light up every home.', 'हर घर दीयों से रोशन होता है।'),
        },
        {
          sentence: bi('In the Christmas song, one ___ pulls the sleigh.', 'क्रिसमस गीत में एक ___ स्लेज खींचता है।'),
          options: [bi('cow', 'गाय'), bi('horse', 'घोड़ा'), bi('dog', 'कुत्ता')],
          answer: 1,
          why: bi('It is a one-horse sleigh ride.', 'यह एक घोड़े वाली स्लेज की सैर है।'),
        },
        {
          sentence: bi('Many rivers meet the ___ and become one.', 'कई नदियाँ ___ में मिलकर एक हो जाती हैं।'),
          options: [bi('sky', 'आकाश'), bi('desert', 'रेगिस्तान'), bi('sea', 'सागर')],
          answer: 2,
          why: bi('The song shows unity: all rivers join the sea.', 'गीत एकता दिखाता है: सब नदियाँ सागर से मिलती हैं।'),
        },
        {
          sentence: bi('The patriotic song moves in the ___ taala.', 'देशभक्ति गीत ___ ताल में चलता है।'),
          options: [bi('dadra', 'दादरा'), bi('keherva', 'कहरवा'), bi('aadi', 'आदि')],
          answer: 1,
          why: bi('Keherva: dha ge na ti na ka dhi na.', 'कहरवा: धा गे न ति न क धि न।'),
        },
        {
          sentence: bi('The prayer asks us to win over ___ first.', 'प्रार्थना कहती है कि पहले ___ को जीतो।'),
          options: [bi('ourselves', 'खुद'), bi('a race', 'दौड़'), bi('a game', 'खेल')],
          answer: 0,
          why: bi('Before others, win over yourself.', 'दूसरों से पहले खुद को जीतो।'),
        },
      ],
    },
  ],
};
