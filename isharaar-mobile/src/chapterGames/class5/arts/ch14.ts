/**
 * Chapter games for Class 5 Arts, chapter 14: Ideas and Inspiration (विचार और प्रेरणा). Book: Bansuri, eebu114.pdf /
 * ehbu114.pdf. Game ids start with `c5-arts-ch14-`. Test: __tests__/chapterGames/class5/arts/ch14.test.ts.
 * Music for a feeling is a beat pattern you see; songs are known by meaning, language and poet; nothing needs hearing.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { choose, CROC, EKTARA, face, GLOBE, gly, MONKEY, num, RADIO } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { MUSIC_FOR, musicPattern, PATTAMMAL, PURNA_DAS, RESPONSES, SONGS, STORY } from '@/lineart/lessons/class5/arts/ch14';
import type { Bi } from '@/lineart/scene';

const M = MUSIC_FOR;
const item = (text: Bi, bin: number) => ({ text, bin });

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 14,
  topicId: 'class5.arts.14',
  games: [
    {
      id: 'c5-arts-ch14-quiz',
      kind: 'quiz',
      title: bi('Ideas and inspiration quiz', 'विचार और प्रेरणा प्रश्नोत्तरी'),
      intro: bi('Look at each picture. Choose one answer.', 'हर चित्र देखो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Quick, bouncy beats like these. Which feeling do they give?', 'ऐसी तेज़, उछलती मात्राएँ। ये कैसी भावना देती हैं?'),
          ...choose(M.bouncy.feeling, [M.sinking.feeling, M.sudden.feeling], 0),
          why: bi('Quick bouncing beats feel happy and playful.', 'तेज़ उछलती मात्राएँ प्रसन्न और चंचल लगती हैं।'),
          scene: picture(d => musicPattern(d, 'bouncy', 40, 280, 120, 0.2)),
        },
        {
          question: bi('Slow beats sinking lower. Which feeling do they give?', 'धीमी, नीचे जाती मात्राएँ। ये कैसी भावना देती हैं?'),
          ...choose(M.sinking.feeling, [M.bouncy.feeling, M.even.feeling], 1),
          why: bi('Slow, sinking beats feel sad.', 'धीमी, नीचे जाती मात्राएँ दुखी लगती हैं।'),
          scene: picture(d => musicPattern(d, 'sinking', 60, 260, 110, 0.2)),
        },
        {
          question: bi('Which part of the story is this?', 'यह कहानी का कौन-सा भाग है?'),
          ...choose(STORY[2]?.part ?? bi('The trick', 'चाल'), [STORY[0]?.part ?? bi('Fruits', 'फल'), STORY[4]?.part ?? bi('Safe', 'सुरक्षित')], 2),
          why: bi('The monkey rides on the crocodile in the river and is scared.', 'बंदर नदी में मगरमच्छ की पीठ पर है और डरा हुआ है।'),
          scene: picture(d => {
            d.line([0, 160], [320, 160], { stroke: 2, role: 'primary', at: 0.2 });
            gly(d, CROC, [160, 160], 90, { start: 0.3 });
            gly(d, MONKEY, [150, 128], 22, { start: 0.7 });
            face(d, [60, 60], 22, 'scared', { at: 1.2 });
          }),
        },
        {
          question: bi('DK Pattammal sang on this on 15 August 1947. What is it?', '15 अगस्त 1947 को डी. के. पट्टम्मल ने इस पर गाया। यह क्या है?'),
          ...choose(bi('All India Radio', 'आकाशवाणी'), [bi('A cinema', 'सिनेमा'), bi('A temple bell', 'मंदिर की घंटी')], 0),
          why: bi('She was invited to sing on All India Radio on Independence Day.', 'स्वतंत्रता दिवस पर उन्हें आकाशवाणी पर गाने बुलाया गया।'),
          scene: picture(d => gly(d, RADIO, [160, 120], 80, { start: 0.2 })),
        },
        {
          question: bi('A Baul musician plays this. Who is a famous Baul?', 'बाउल संगीतकार यह बजाते हैं। एक प्रसिद्ध बाउल कौन हैं?'),
          ...choose(PURNA_DAS.name, [PATTAMMAL.name, SONGS.kodagana.by], 1),
          why: bi('Purna Das Baul is an eighth-generation Baul from Bengal.', 'पूर्ण दास बाउल बंगाल के आठवीं पीढ़ी के बाउल हैं।'),
          scene: picture(d => gly(d, EKTARA, [160, 118], 90, { start: 0.2 })),
        },
        {
          question: bi('Purna Das Baul took his music around the world. To how many countries?', 'पूर्ण दास बाउल अपना संगीत दुनिया भर में ले गए। कितने देशों में?'),
          ...choose(bi(`More than ${PURNA_DAS.countries}`, `${PURNA_DAS.countries} से अधिक`), [bi('About 10', 'लगभग 10'), bi('Only 2', 'सिर्फ़ 2')], 2),
          why: bi(`He performed in more than ${PURNA_DAS.countries} countries.`, `उन्होंने ${PURNA_DAS.countries} से अधिक देशों में प्रस्तुति दी।`),
          scene: picture(d => gly(d, GLOBE, [160, 115], 80, { start: 0.2 })),
        },
      ],
    },
    {
      id: 'c5-arts-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false: ideas and inspiration', 'सही या गलत: विचार और प्रेरणा'),
      rounds: [
        { statement: bi('A Sanskrit line says even animals can respond to music.', 'एक संस्कृत पंक्ति कहती है कि जानवर भी संगीत पर प्रतिक्रिया कर सकते हैं।'), isTrue: true, why: bi('A child, an animal and a snake can all enjoy music.', 'बच्चा, जानवर और साँप, सब संगीत का आनंद ले सकते हैं।') },
        { statement: bi('Only people who can hear can respond to music.', 'सिर्फ़ सुन सकने वाले ही संगीत पर प्रतिक्रिया कर सकते हैं।'), isTrue: false, why: bi('Music can be seen and felt as a shake. Anyone can move with it.', 'संगीत दिखता है और कंपन बनकर महसूस होता है। कोई भी उसके साथ हिल सकता है।') },
        { statement: bi('In the story, the monkey really left his heart in the tree.', 'कहानी में बंदर सच में अपना हृदय पेड़ पर छोड़ आया था।'), isTrue: false, why: bi('It was a clever trick to get back to the shore.', 'यह किनारे लौटने की चतुर चाल थी।') },
        { statement: bi('Aakash Ganga is a Gujarati song.', '‘आकाश गंगा’ गुजराती गीत है।'), isTrue: true, why: bi('It says the sky and the stars belong to everyone.', 'यह कहता है कि आकाश और तारे सबके हैं।') },
        { statement: bi('Kodagana Koli Nungitta is a Tamil song.', '‘कोडगन कोळि नुंगित्ता’ तमिल गीत है।'), isTrue: false, why: bi('It is in Kannada, by Shishunala Sharifa.', 'यह कन्नड़ में है, शिशुनाला शरीफा का।') },
        { statement: bi('No woman sang Ragam Thanam Pallavi on stage before DK Pattammal.', 'डी. के. पट्टम्मल मंच पर रागम तानम पल्लवी गाने वाली पहली महिला थीं।'), isTrue: true, why: bi('It is a hard form of Carnatic music.', 'यह कर्नाटक संगीत की कठिन शैली है।') },
        { statement: bi('Purna Das Baul was born in 1919.', 'पूर्ण दास बाउल का जन्म 1919 में हुआ।'), isTrue: false, why: bi(`He was born in ${PURNA_DAS.born}. DK Pattammal was born in ${PATTAMMAL.born}.`, `उनका जन्म ${PURNA_DAS.born} में हुआ। डी. के. पट्टम्मल का ${PATTAMMAL.born} में।`) },
      ],
    },
    {
      id: 'c5-arts-ch14-match',
      kind: 'match',
      title: bi('Match them up', 'मिलान करो'),
      rounds: [
        {
          prompt: bi('Match each feeling to its music.', 'हर भावना को उसके संगीत से मिलाओ।'),
          pairs: (['bouncy', 'sinking', 'sudden', 'even'] as const).map(k => ({ left: M[k].feeling, right: M[k].name })),
          why: bi('Happy bounces, sad sinks, scared jumps, calm stays even.', 'प्रसन्न उछलता, दुख डूबता, डर चौंकाता, शांति एक-सी रहती है।'),
        },
        {
          prompt: bi('Match each song to its language.', 'हर गीत को उसकी भाषा से मिलाओ।'),
          pairs: [
            { left: SONGS.aakash.name, right: SONGS.aakash.language },
            { left: SONGS.kodagana.name, right: SONGS.kodagana.language },
            { left: bi('Baul songs', 'बाउल गीत'), right: bi('Bengali', 'बांग्ला') },
          ],
          why: bi('Aakash Ganga is Gujarati, Kodagana is Kannada, Baul songs are Bengali.', 'आकाश गंगा गुजराती, कोडगन कन्नड़, बाउल गीत बांग्ला।'),
        },
        {
          prompt: bi('Match each musician to a fact.', 'हर संगीतकार को एक बात से मिलाओ।'),
          pairs: [
            { left: PATTAMMAL.name, right: bi('Sang on radio, 15 Aug 1947', '15 अगस्त 1947 को रेडियो पर गाया') },
            { left: PURNA_DAS.name, right: bi('Baul from Bengal', 'बंगाल के बाउल') },
            { left: SONGS.kodagana.by, right: bi('Poet of a Kannada song', 'कन्नड़ गीत के कवि') },
          ],
          why: bi('Pattammal sang for India’s freedom, Purna Das is a Baul, Sharifa was a poet.', 'पट्टम्मल ने आज़ादी पर गाया, पूर्ण दास बाउल हैं, शरीफा कवि थे।'),
        },
        {
          prompt: bi('Match each story part to its feeling.', 'कहानी के हर भाग को उसकी भावना से मिलाओ।'),
          pairs: STORY.slice(0, 4).map(s => ({ left: s.part, right: s.feeling })),
          why: bi('Each part of the story has its own feeling, and its own music.', 'कहानी के हर भाग की अपनी भावना और अपना संगीत है।'),
        },
        {
          prompt: bi('Match each number to what it counts.', 'हर संख्या को उससे मिलाओ जो वह गिनती है।'),
          pairs: [
            { left: num(PATTAMMAL.born), right: bi('Pattammal was born', 'पट्टम्मल का जन्म') },
            { left: num(PURNA_DAS.born), right: bi('Purna Das was born', 'पूर्ण दास का जन्म') },
            { left: num(PURNA_DAS.generation), right: bi('Generations of Bauls', 'बाउल पीढ़ियाँ') },
            { left: num(PURNA_DAS.countries), right: bi('Countries he played in', 'देश जहाँ उन्होंने गाया') },
          ],
          why: bi('1919 and 1933 are birth years; 8 generations; 168 countries.', '1919 और 1933 जन्म वर्ष; 8 पीढ़ियाँ; 168 देश।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch14-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the story of the Monkey and the Crocodile in order.', 'बंदर और मगरमच्छ की कहानी क्रम में लगाओ।'),
          items: STORY.map(s => s.part),
          why: bi('Friendship, the wife’s wish, the trick, the clever answer, safe at home.', 'मित्रता, पत्नी की इच्छा, चाल, चतुर जवाब, सुरक्षित घर।'),
        },
        {
          prompt: bi('Order these years, earliest first.', 'इन वर्षों को क्रम में लगाओ, सबसे पहला पहले।'),
          items: [bi('1919: Pattammal is born', '1919: पट्टम्मल का जन्म'), bi('1933: Purna Das is born', '1933: पूर्ण दास का जन्म'), bi('1947: India becomes free', '1947: भारत आज़ाद हुआ')],
          why: bi('1919 comes before 1933, and 1933 before 1947.', '1919, फिर 1933, फिर 1947।'),
        },
        {
          prompt: bi('How do you respond to music in Activity 14.1?', 'गतिविधि 14.1 में संगीत पर प्रतिक्रिया कैसे करते हैं?'),
          items: [bi('Stand in your own space', 'अपनी जगह खड़े हो'), bi('Close your eyes', 'आँखें बंद करो'), bi('Feel the music play', 'संगीत को महसूस करो'), bi('Let your body move', 'शरीर को हिलने दो'), bi('Open your eyes and share', 'आँखें खोलो और बताओ')],
          why: bi('Get ready, feel, move, then talk about how you felt.', 'तैयार हो, महसूस करो, हिलो, फिर अपना अनुभव बताओ।'),
        },
        {
          prompt: bi('Prepare a talk on a musician. Put the steps in order.', 'किसी संगीतकार पर प्रस्तुति की तैयारी के चरण क्रम में लगाओ।'),
          items: [bi('Pick a musician', 'संगीतकार चुनो'), bi('Find out about their life', 'उनके जीवन के बारे में पता करो'), bi('Make a poster', 'पोस्टर बनाओ'), bi('Present it to the class', 'कक्षा में प्रस्तुत करो')],
          why: bi('Choose, learn, prepare, present.', 'चुनो, जानो, तैयार करो, प्रस्तुत करो।'),
        },
        {
          prompt: bi('Order the music from calmest to most startling.', 'संगीत को सबसे शांत से सबसे चौंकाने वाले तक लगाओ।'),
          items: [M.even.name, M.bouncy.name, M.sudden.name],
          why: bi('Even beats are calm, bouncy beats are lively, a sudden huge beat startles.', 'एक-सी मात्राएँ शांत, उछलती जीवंत, अचानक बड़ी थाप चौंकाती है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch14-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Who is it about?', 'यह किसके बारे में है?'),
          bins: [PATTAMMAL.name, PURNA_DAS.name],
          items: [
            item(bi('Carnatic singer', 'कर्नाटक गायिका'), 0),
            item(bi('Born in 1919', 'जन्म 1919'), 0),
            item(bi('Sang for India’s freedom', 'आज़ादी के लिए गाया'), 0),
            item(bi('Baul from Bengal', 'बंगाल के बाउल'), 1),
            item(bi('Born in 1933', 'जन्म 1933'), 1),
            item(bi('Sings in hospitals', 'अस्पतालों में गाते हैं'), 1),
          ],
          why: bi('Pattammal: Carnatic, 1919, freedom songs. Purna Das: Baul, 1933, hospitals.', 'पट्टम्मल: कर्नाटक, 1919, देशभक्ति। पूर्ण दास: बाउल, 1933, अस्पताल।'),
        },
        {
          prompt: bi('Is it a way to respond to music?', 'क्या यह संगीत पर प्रतिक्रिया का तरीका है?'),
          bins: [bi('Responding', 'प्रतिक्रिया'), bi('Not responding', 'प्रतिक्रिया नहीं')],
          items: [
            ...RESPONSES.slice(0, 4).map(r => item(r, 0)),
            item(bi('Fall asleep', 'सो जाना'), 1),
            item(bi('Walk away', 'चले जाना'), 1),
          ],
          why: bi('Tapping, nodding, swaying and moving fingers all respond to music.', 'थपथपाना, सिर हिलाना, झूमना, उँगलियाँ चलाना, सब प्रतिक्रिया हैं।'),
        },
        {
          prompt: bi('Which song is it about?', 'यह किस गीत के बारे में है?'),
          bins: [bi('Aakash Ganga', 'आकाश गंगा'), bi('Kodagana Koli', 'कोडगन कोळि')],
          items: [
            item(SONGS.aakash.language, 0),
            item(bi('Sky and stars for all', 'आकाश, तारे सबके'), 0),
            item(bi('Words divide us', 'शब्द हमें बाँटते हैं'), 0),
            item(SONGS.kodagana.language, 1),
            item(SONGS.kodagana.by, 1),
            item(bi('A puzzle song', 'पहेली गीत'), 1),
          ],
          why: bi('Aakash Ganga is about sharing the sky. Kodagana is a Kannada puzzle song.', 'आकाश गंगा आकाश बाँटने की बात करता है। कोडगन कन्नड़ पहेली गीत है।'),
        },
        {
          prompt: bi('Is the feeling happy or not?', 'भावना प्रसन्न है या नहीं?'),
          bins: [bi('Happy', 'प्रसन्न'), bi('Not happy', 'प्रसन्न नहीं')],
          items: [
            item(bi('Sharing sweet fruits', 'मीठे फल बाँटना'), 0),
            item(bi('Safe in the tree', 'पेड़ पर सुरक्षित'), 0),
            item(bi('Becoming friends', 'मित्र बनना'), 0),
            item(bi('Being tricked', 'धोखा मिलना'), 1),
            item(bi('Scared mid-river', 'नदी के बीच डर'), 1),
            item(bi('Jealous wife', 'जलन करती पत्नी'), 1),
          ],
          why: bi('Friendship and safety feel happy; tricks and fear do not.', 'मित्रता और सुरक्षा प्रसन्नता देती है; चाल और डर नहीं।'),
        },
        {
          prompt: bi('Can you see it or feel it?', 'इसे देख सकते हो या महसूस कर सकते हो?'),
          bins: [bi('See it', 'देखो'), bi('Feel it', 'महसूस करो')],
          items: [
            item(bi('Beats close together', 'पास-पास मात्राएँ'), 0),
            item(bi('How many drums play', 'कितने ढोल बज रहे'), 0),
            item(bi('Dancers swaying', 'झूमते नर्तक'), 0),
            item(bi('Drum shaking your hand', 'हाथ पर ढोल का कंपन'), 1),
            item(bi('Floor shaking your feet', 'पैरों में फ़र्श का कंपन'), 1),
          ],
          why: bi('We see beats and players. We feel the shake through hands and feet.', 'मात्राएँ और वादक दिखते हैं। कंपन हाथ-पैर से महसूस होता है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch14-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The story of the Monkey and the Crocodile is from the ___.', 'बंदर और मगरमच्छ की कहानी ___ से है।'), ...choose(bi('Panchatantra', 'पंचतंत्र'), [bi('Samaveda', 'सामवेद'), bi('Radio', 'रेडियो')], 0), why: bi('It is a Panchatantra story.', 'यह पंचतंत्र की कहानी है।') },
        { sentence: bi('The crocodile’s wife wanted the monkey’s ___.', 'मगरमच्छ की पत्नी को बंदर का ___ चाहिए था।'), ...choose(bi('heart', 'हृदय'), [bi('tail', 'पूँछ'), bi('tree', 'पेड़')], 1), why: bi('She thought his heart would taste even sweeter than the fruits.', 'उसे लगा हृदय फलों से भी मीठा होगा।') },
        { sentence: bi('Kodagana Koli Nungitta was written by ___.', '‘कोडगन कोळि नुंगित्ता’ ___ ने लिखा।'), ...choose(SONGS.kodagana.by, [PURNA_DAS.name, PATTAMMAL.name], 2), why: bi('Shishunala Sharifa was a Kannada poet.', 'शिशुनाला शरीफा कन्नड़ कवि थे।') },
        { sentence: bi('Purna Das Baul is a ___ generation Baul.', 'पूर्ण दास बाउल ___ पीढ़ी के बाउल हैं।'), ...choose(bi('eighth', 'आठवीं'), [bi('first', 'पहली'), bi('third', 'तीसरी')], 0), why: bi(`His family has been Bauls for ${PURNA_DAS.generation} generations.`, `उनका परिवार ${PURNA_DAS.generation} पीढ़ियों से बाउल है।`) },
        { sentence: bi('Aakash Ganga says only ___ divide us.', '‘आकाश गंगा’ कहता है कि सिर्फ़ ___ हमें बाँटते हैं।'), ...choose(bi('words', 'शब्द'), [bi('rivers', 'नदियाँ'), bi('stars', 'तारे')], 1), why: bi('Words like “ours” and “yours” divide us; the sky is for all.', '‘हमारा’, ‘तुम्हारा’ जैसे शब्द बाँटते हैं; आकाश सबका है।') },
        { sentence: bi('A Deaf child can feel music through a drum or the ___.', 'बधिर बच्चा ढोल या ___ से संगीत महसूस कर सकता है।'), ...choose(bi('floor', 'फ़र्श'), [bi('window', 'खिड़की'), bi('book', 'किताब')], 2), why: bi('The shake of music travels through drums and floors.', 'संगीत का कंपन ढोल और फ़र्श से आता है।') },
      ],
    },
  ],
};
