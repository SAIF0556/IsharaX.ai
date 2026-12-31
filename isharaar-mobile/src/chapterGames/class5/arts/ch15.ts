/**
 * Chapter games for Class 5 Arts, chapter 15: My Everyday Activities in Modes of Dance (नृत्य के विभिन्न रंगों में मेरी
 * दिनचर्या). Book: Bansuri, eebu115.pdf / ehbu115.pdf. Game ids start with `c5-arts-ch15-`.
 * Test: __tests__/chapterGames/class5/arts/ch15.test.ts. Hastas, arm shapes and eye paths are all things to see.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground } from '@/lineart/gen/figures';
import { choose, eyesFollow } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { ARM_MOVES, drawHasta, EYE_PATHS, HASTA_ORDER, HASTAS, STATUE_BEATS, STATUE_GROUP } from '@/lineart/lessons/class5/arts/ch15';
import type { Bi, Pt } from '@/lineart/scene';

const H = HASTAS;
const A = ARM_MOVES;
const item = (text: Bi, bin: number) => ({ text, bin });

export const CHAPTER_15_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 15,
  topicId: 'class5.arts.15',
  games: [
    {
      id: 'c5-arts-ch15-quiz',
      kind: 'quiz',
      title: bi('Name the hasta', 'हस्त-मुद्रा पहचानो'),
      intro: bi('Look at each hand gesture. Choose its name.', 'हर हस्त-मुद्रा देखो। उसका नाम चुनो।'),
      rounds: [
        {
          question: bi('Two fingers open apart. Which hasta is it?', 'दो उँगलियाँ खुली और अलग। यह कौन-सी मुद्रा है?'),
          ...choose(H.kartarimukha.name, [H.trishula.name, H.katakamukha.name], 0),
          why: bi('Kartarimukha opens like scissors.', 'करतरीमुख कैंची जैसा खुलता है।'),
          scene: picture(d => drawHasta(d, 'kartarimukha', [160, 110], 120, 0.2)),
        },
        {
          question: bi('Three fingers up, thumb on the little finger. Which hasta?', 'तीन उँगलियाँ ऊपर, अँगूठा कनिष्ठा पर। कौन-सी मुद्रा?'),
          ...choose(H.trishula.name, [H.tripataka.name, H.kartarimukha.name], 1),
          why: bi('Trishula shows three, or a trident.', 'त्रिशूला तीन या त्रिशूल दिखाती है।'),
          scene: picture(d => drawHasta(d, 'trishula', [160, 110], 120, 0.2)),
        },
        {
          question: bi('Flat hand, ring finger bent. Which hasta?', 'सीधा हाथ, अनामिका मुड़ी। कौन-सी मुद्रा?'),
          ...choose(H.tripataka.name, [H.trishula.name, H.dola.name], 2),
          why: bi('Tripataka can show a flag.', 'त्रिपताका ध्वज दिखा सकती है।'),
          scene: picture(d => drawHasta(d, 'tripataka', [160, 110], 120, 0.2)),
        },
        {
          question: bi('Arms crossed on the chest. Which hasta?', 'छाती पर क्रॉस बाँहें। कौन-सी मुद्रा?'),
          ...choose(H.utsanga.name, [H.dola.name, H.karkata.name], 0),
          why: bi('Utsanga shows hugging.', 'उत्संग गले लगाना दिखाता है।'),
          scene: picture(d => {
            ground(d);
            drawHasta(d, 'utsanga', [160, 126], 70, 0.2);
          }),
        },
        {
          question: bi('Which arm movement is this?', 'यह हाथ की कौन-सी गति है?'),
          ...choose(A.horizontal.name, [A.vertical.name, A.circle.name], 1),
          why: bi('Arms spread out to the sides on a flat line: horizontal.', 'हाथ सीधी रेखा में दोनों ओर फैले: क्षैतिजिक।'),
          scene: picture(d => {
            ground(d);
            d.line([60, 90], [260, 90], { stroke: 3, role: 'primary', dash: true, at: 0.2, dur: 0.8 });
            d.circle([160, 70], 12, { stroke: 3, at: 0.2 });
            d.line([160, 82], [160, 150], { stroke: 3, at: 0.3 });
            d.line([90, 90], [230, 90], { stroke: 3, at: 0.4 });
            d.line([160, 150], [146, 196], { stroke: 3, at: 0.5 });
            d.line([160, 150], [174, 196], { stroke: 3, at: 0.5 });
          }),
        },
        {
          question: bi('The eyes follow this line. Which eye movement is it?', 'नेत्र इस रेखा पर चलते हैं। यह कौन-सी नेत्र गति है?'),
          ...choose(EYE_PATHS[1] ?? bi('Circular', 'वृत्ताकार'), [EYE_PATHS[0] ?? bi('Diagonal', 'विकर्णाकार'), EYE_PATHS[3] ?? bi('Horizontal', 'क्षैतिज')], 2),
          why: bi('The eyes go round in a circle.', 'नेत्र गोल वृत्त में घूमते हैं।'),
          scene: picture(d => eyesFollow(d, [160, 110], 18, Array.from({ length: 25 }, (_, i) => [160 + 80 * Math.cos((i / 24) * 2 * Math.PI), 110 + 56 * Math.sin((i / 24) * 2 * Math.PI)] as Pt), { at: 0.2 })),
        },
      ],
    },
    {
      id: 'c5-arts-ch15-true-false',
      kind: 'true_false',
      title: bi('True or false: dance in daily life', 'सही या गलत: दिनचर्या में नृत्य'),
      rounds: [
        { statement: bi('A movement starts from a still point and ends in a stopping pose.', 'गति स्थिर बिंदु से शुरू होकर रुकने की मुद्रा में खत्म होती है।'), isTrue: true, why: bi('Still, move, stop.', 'स्थिर, गति, रुको।') },
        { statement: bi('In the statue game you keep moving after the signal.', 'मूर्ति खेल में संकेत के बाद भी चलते रहते हैं।'), isTrue: false, why: bi('At the signal you freeze in a dance pose.', 'संकेत मिलते ही नृत्य मुद्रा में मूर्ति बन जाते हैं।') },
        { statement: bi('Hand gestures can tell a story without words.', 'हस्त-मुद्राएँ बिना शब्दों के कहानी कह सकती हैं।'), isTrue: true, why: bi('Like sign language, hastas carry meaning.', 'सांकेतिक भाषा की तरह, मुद्राओं का अर्थ होता है।') },
        { statement: bi('Kartarimukha shows a hug.', 'करतरीमुख गले लगाना दिखाता है।'), isTrue: false, why: bi('Kartarimukha is scissors. Utsanga is a hug.', 'करतरीमुख कैंची है। उत्संग गले लगाना है।') },
        { statement: bi('In a semi-circular movement, one arm draws the letter C.', 'अर्ध-वृत्ताकार गति में एक हाथ C अक्षर बनाता है।'), isTrue: true, why: bi('Half a circle looks like a C.', 'आधा वृत्त C जैसा दिखता है।') },
        { statement: bi('Dancers use only their feet, never their eyes.', 'नर्तक सिर्फ़ पैरों का उपयोग करते हैं, नेत्रों का नहीं।'), isTrue: false, why: bi('Eyes and eyebrows show feelings in dance.', 'नृत्य में नेत्र और भौंहें भावनाएँ दिखाते हैं।') },
        { statement: bi('Eye movement practice makes the eye muscles stronger.', 'नेत्रों को घुमाने का अभ्यास उनकी मांसपेशियों को मज़बूत बनाता है।'), isTrue: true, why: bi('It exercises the eye muscles.', 'इससे नेत्रों की मांसपेशियों का व्यायाम होता है।') },
      ],
    },
    {
      id: 'c5-arts-ch15-match',
      kind: 'match',
      title: bi('Match the gestures and moves', 'मुद्राएँ और गतियाँ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each hasta to what it shows.', 'हर मुद्रा को उसके अर्थ से मिलाओ।'),
          pairs: (['tripataka', 'trishula', 'kartarimukha', 'katakamukha'] as const).map(h => ({ left: H[h].name, right: H[h].use })),
          why: bi('Flag, three, scissors, earrings.', 'ध्वज, तीन, कैंची, बाली।'),
        },
        {
          prompt: bi('Match each two-hand hasta to what it shows.', 'हर दो-हाथ मुद्रा को उसके अर्थ से मिलाओ।'),
          pairs: (['karkata', 'dola', 'swastika', 'utsanga'] as const).map(h => ({ left: H[h].name, right: H[h].use })),
          why: bi('Stretching, standing, a crocodile, a hug.', 'खींचना, खड़े होना, मगरमच्छ, गले लगाना।'),
        },
        {
          prompt: bi('Match each arm movement to how it goes.', 'हर हाथ की गति को उसके तरीके से मिलाओ।'),
          pairs: (['circle', 'semicircle', 'horizontal', 'diagonal', 'vertical'] as const).map(m => ({ left: A[m].name, right: A[m].how })),
          why: bi('Circle, C, out to the sides, up-and-down slant, straight up and down.', 'वृत्त, C, दोनों ओर, तिरछा, सीधे ऊपर-नीचे।'),
        },
        {
          prompt: bi('Match the everyday thing to its hasta.', 'रोज़ की चीज़ को उसकी मुद्रा से मिलाओ।'),
          pairs: [
            { left: bi('Cutting paper', 'कागज़ काटना'), right: H.kartarimukha.name },
            { left: bi('Waving a flag', 'झंडा लहराना'), right: H.tripataka.name },
            { left: bi('Hugging a friend', 'दोस्त को गले लगाना'), right: H.utsanga.name },
            { left: bi('Putting on earrings', 'बाली पहनना'), right: H.katakamukha.name },
          ],
          why: bi('Each hasta stands for something we do every day.', 'हर मुद्रा रोज़ की किसी चीज़ का प्रतीक है।'),
        },
        {
          prompt: bi('Match the statue game parts.', 'मूर्ति खेल के भाग मिलाओ।'),
          pairs: [
            { left: bi('Group size', 'समूह'), right: bi(`${STATUE_GROUP[0]} or ${STATUE_GROUP[1]} children`, `${STATUE_GROUP[0]} या ${STATUE_GROUP[1]} बच्चे`) },
            { left: bi('Rhythm', 'लय'), right: bi(`${STATUE_BEATS} beats`, `${STATUE_BEATS} मात्राएँ`) },
            { left: bi('Signal', 'संकेत'), right: bi('Freeze in a pose', 'मुद्रा में मूर्ति बनो') },
            { left: bi('Missed it', 'चूक गए'), right: bi('Act an emotion card', 'भाव की पर्ची का अभिनय') },
          ],
          why: bi('Groups dance to 4 beats, freeze at the signal, or act an emotion.', 'समूह 4 मात्राओं पर नाचते, संकेत पर रुकते, या भाव दिखाते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch15-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the statue game in order.', 'मूर्ति खेल को क्रम में लगाओ।'),
          items: [bi('Make groups of 4 or 5', '4–5 के समूह बनाओ'), bi('Dance to the beat', 'लय पर नाचो'), bi('See the signal', 'संकेत देखो'), bi('Freeze in a dance pose', 'नृत्य मुद्रा में रुको')],
          why: bi('Group, dance, watch for the signal, freeze.', 'समूह, नृत्य, संकेत, मूर्ति।'),
        },
        {
          prompt: bi('Put one movement in order.', 'एक गति को क्रम में लगाओ।'),
          items: [bi('Stand still', 'स्थिर खड़े रहो'), bi('Start to move', 'गति शुरू करो'), bi('Come back to stop', 'रुकने की मुद्रा में लौटो')],
          why: bi('Every move begins and ends with stillness.', 'हर गति स्थिरता से शुरू और खत्म होती है।'),
        },
        {
          prompt: bi('Order the eye practice levels.', 'नेत्र अभ्यास के स्तर क्रम में लगाओ।'),
          items: [bi('Eyes alone along lines', 'सिर्फ़ नेत्र, रेखाओं पर'), bi('Level 1: eyes and arms', 'स्तर 1: नेत्र और हाथ'), bi('Level 2: eyes, arms, feet', 'स्तर 2: नेत्र, हाथ, पैर')],
          why: bi('Start with the eyes, then add arms, then feet.', 'पहले नेत्र, फिर हाथ, फिर पैर।'),
        },
        {
          prompt: bi('Order the welcome dance.', 'स्वागत नृत्य क्रम में लगाओ।'),
          items: [bi('Choose music you enjoy', 'पसंद का संगीत चुनो'), bi('Dance with the class', 'कक्षा के साथ नाचो'), bi('Add hastas you learnt', 'सीखी मुद्राएँ जोड़ो'), bi('Share how you feel', 'अपना अनुभव बताओ')],
          why: bi('Music, dance, add gestures, then talk about it.', 'संगीत, नृत्य, मुद्राएँ, फिर बातचीत।'),
        },
        {
          prompt: bi('Make a hasta sentence. Order the steps.', 'मुद्राओं से वाक्य बनाओ। चरण क्रम में लगाओ।'),
          items: [bi('Think of a sentence', 'वाक्य सोचो'), bi('Choose the hastas', 'मुद्राएँ चुनो'), bi('Show it to the class', 'कक्षा को दिखाओ'), bi('Let them guess', 'उन्हें अनुमान लगाने दो')],
          why: bi('Plan, pick gestures, show, guess.', 'सोचो, चुनो, दिखाओ, अनुमान।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch15-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('One hand or two hands?', 'एक हाथ या दो हाथ?'),
          bins: [bi('One hand', 'एक हाथ'), bi('Two hands', 'दो हाथ')],
          items: HASTA_ORDER.map(h => item(H[h].name, H[h].hands === 1 ? 0 : 1)),
          why: bi('Tripataka, Trishula, Kartarimukha, Katakamukha use one hand; the rest use two.', 'त्रिपताका, त्रिशूला, करतरीमुख, कटकामुख एक हाथ; बाकी दो हाथ।'),
        },
        {
          prompt: bi('Moving or still?', 'गति या स्थिर?'),
          bins: [bi('Moving', 'गति'), bi('Still', 'स्थिर')],
          items: [
            item(bi('Running to school', 'स्कूल दौड़ना'), 0),
            item(bi('Sweeping the floor', 'झाड़ू लगाना'), 0),
            item(bi('Waving goodbye', 'हाथ हिलाकर विदा'), 0),
            item(bi('A statue pose', 'मूर्ति मुद्रा'), 1),
            item(bi('Waiting in a line', 'कतार में खड़े रहना'), 1),
            item(bi('Sitting for a photo', 'फ़ोटो के लिए बैठना'), 1),
          ],
          why: bi('Some actions move; some hold still. Dance uses both.', 'कुछ काम गति वाले, कुछ स्थिर। नृत्य में दोनों हैं।'),
        },
        {
          prompt: bi('Curved or straight arm movement?', 'घुमावदार या सीधी हाथ की गति?'),
          bins: [bi('Curved', 'घुमावदार'), bi('Straight', 'सीधी')],
          items: [item(A.circle.name, 0), item(A.semicircle.name, 0), item(A.horizontal.name, 1), item(A.diagonal.name, 1), item(A.vertical.name, 1)],
          why: bi('Circles and C shapes curve; the others go in straight lines.', 'वृत्त और C घुमावदार; बाकी सीधी रेखाएँ।'),
        },
        {
          prompt: bi('Is the statue game cue seen or felt?', 'मूर्ति खेल का संकेत दिखता है या महसूस होता है?'),
          bins: [bi('Seen', 'दिखता'), bi('Felt', 'महसूस')],
          items: [
            item(bi('Teacher’s raised hand', 'शिक्षक का उठा हाथ'), 0),
            item(bi('Lights switched off', 'बत्ती बंद'), 0),
            item(bi('A card held up', 'उठाया गया कार्ड'), 0),
            item(bi('Drum on the floor stops', 'फ़र्श पर ढोल रुकना'), 1),
            item(bi('A tap on the shoulder', 'कंधे पर थपकी'), 1),
          ],
          why: bi('A cue can reach the eyes or the body.', 'संकेत आँखों या शरीर तक पहुँच सकता है।'),
        },
        {
          prompt: bi('Hand gesture or arm movement?', 'हस्त-मुद्रा या हाथ की गति?'),
          bins: [bi('Hand gesture', 'हस्त-मुद्रा'), bi('Arm movement', 'हाथ की गति')],
          items: [item(H.tripataka.name, 0), item(H.katakamukha.name, 0), item(H.dola.name, 0), item(A.circle.name, 1), item(A.diagonal.name, 1), item(A.vertical.name, 1)],
          why: bi('Hastas are hand shapes; arm movements are paths the arms draw.', 'मुद्राएँ हाथ के आकार हैं; गतियाँ हाथों के बनाए रास्ते।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch15-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Kartarimukha looks like a pair of ___.', 'करतरीमुख ___ जैसा दिखता है।'), ...choose(bi('scissors', 'कैंची'), [bi('flags', 'झंडे'), bi('earrings', 'बाली')], 0), why: bi('Two fingers open like blades.', 'दो उँगलियाँ फलों की तरह खुलती हैं।') },
        { sentence: bi('Utsanga shows ___.', 'उत्संग ___ दिखाता है।'), ...choose(bi('hugging', 'गले लगाना'), [bi('cutting', 'काटना'), bi('running', 'दौड़ना')], 1), why: bi('Arms cross on the chest, like a hug.', 'बाँहें छाती पर क्रॉस, जैसे गले लगाना।') },
        { sentence: bi('A semi-circular arm movement looks like the letter ___.', 'अर्ध-वृत्ताकार हाथ की गति ___ अक्षर जैसी है।'), ...choose(bi('C', 'C'), [bi('L', 'L'), bi('T', 'T')], 2), why: bi('Half a circle is a C.', 'आधा वृत्त C है।') },
        { sentence: bi('In the statue game, you freeze in a ___ pose.', 'मूर्ति खेल में ___ मुद्रा में रुकते हो।'), ...choose(bi('dance', 'नृत्य'), [bi('sleeping', 'सोने की'), bi('sitting', 'बैठने की')], 0), why: bi('You hold a dance pose like a statue.', 'मूर्ति की तरह नृत्य मुद्रा में रुकते हो।') },
        { sentence: bi('The statue game keeps a rhythm of ___ beats.', 'मूर्ति खेल में ___ मात्राओं की लय होती है।'), ...choose(bi(String(STATUE_BEATS), String(STATUE_BEATS)), [bi('3', '3'), bi('7', '7')], 1), why: bi('The teacher keeps a 4-beat rhythm.', 'शिक्षक 4 मात्राओं की लय रखते हैं।') },
        { sentence: bi('When we use our eyes to dance, our ___ move too.', 'नृत्य में नेत्रों के साथ ___ भी चलती हैं।'), ...choose(bi('eyebrows', 'भौंहें'), [bi('ears', 'कान'), bi('heels', 'एड़ियाँ')], 2), why: bi('Eyes and eyebrows work together to show feelings.', 'नेत्र और भौंहें साथ मिलकर भाव दिखाते हैं।') },
      ],
    },
  ],
};
