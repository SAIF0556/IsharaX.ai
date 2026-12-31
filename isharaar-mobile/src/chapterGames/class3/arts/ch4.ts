/**
 * Chapter games for Class 3 Arts, chapter 4: People Around Us (हमारे आस-पास के लोग). Book: Bansuri – I, cebu104.pdf / chbu104.pdf.
 * Game ids start with `c3-arts-ch4-`. Test: __tests__/chapterGames/class3/arts/ch4.test.ts.
 * The games test that people look different, clothes for weather and occasions, patterns as repeated shapes,
 * the parts of a face, and comparing hands.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { face, frock, hand, patternBand } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { FACE_PARTS, FACES, OCCASIONS } from '@/lineart/lessons/class3/arts/ch4';

export const CHAPTER_4_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 4,
  topicId: 'class3.arts.4',
  games: [
    {
      id: 'c3-arts-ch4-people-quiz',
      kind: 'quiz',
      title: bi('People around us quiz', 'हमारे आस-पास के लोग: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is the same in these two faces?', 'इन दोनों चेहरों में क्या एक जैसा है?'),
          options: [bi('The hair', 'बाल'), bi('Both have two eyes', 'दोनों की दो आँखें हैं'), bi('The nose', 'नाक')],
          answer: 1,
          why: bi('Hair and noses differ, but both faces have two eyes.', 'बाल और नाक अलग हैं, पर दोनों चेहरों की दो आँखें हैं।'),
          scene: picture(d => {
            face(d, [100, 116], 50, FACES[0]?.look, { at: 0, every: 0.1 });
            face(d, [220, 116], 50, FACES[1]?.look, { at: 0.6, every: 0.1 });
          }),
        },
        {
          question: bi('What comes next in this pattern?', 'इस पैटर्न में आगे क्या आएगा?'),
          options: [bi('A circle', 'वृत्त'), bi('A square', 'वर्ग'), bi('A star', 'तारा')],
          answer: 0,
          why: bi('The circle repeats again and again, so a circle comes next.', 'वृत्त बार-बार दोहराया गया है, इसलिए आगे वृत्त आएगा।'),
          scene: picture(d => patternBand(d, 'circles', 30, 260, 120, 40, { role: 'ink', stroke: 3 })),
        },
        {
          question: bi('Which shape repeats on this dress?', 'इस पोशाक पर कौन-सा आकार दोहराया गया है?'),
          options: [bi('Circles', 'वृत्त'), bi('Squares', 'वर्ग'), bi('Triangles', 'त्रिभुज')],
          answer: 2,
          why: bi('Small triangles repeat in a row: a pattern.', 'छोटे त्रिभुज कतार में दोहराए गए हैं: एक पैटर्न।'),
          scene: picture(d => frock(d, 160, 30, 210, 80, ['triangles', 'triangles'])),
        },
        {
          question: bi('Which hand is bigger?', 'कौन-सा हाथ बड़ा है?'),
          options: [bi('The left one', 'बायाँ'), bi('The right one', 'दायाँ')],
          answer: 1,
          why: bi('The right hand is an adult’s hand. It is bigger.', 'दायाँ हाथ बड़े व्यक्ति का है। वह बड़ा है।'),
          scene: picture(d => {
            hand(d, [90, 210], 1.05);
            hand(d, [226, 210], 1.6, { at: 0.6 });
          }),
        },
        {
          question: bi('What is missing on this face?', 'इस चेहरे पर क्या नहीं है?'),
          options: [bi('Eyes', 'आँखें'), bi('Ears', 'कान'), bi('Nose and lips', 'नाक और होंठ')],
          answer: 2,
          why: bi('It has eyes and ears. Add the nose and the lips.', 'इसमें आँखें और कान हैं। नाक और होंठ जोड़ो।'),
          scene: picture(d => face(d, [160, 120], 70, { hair: 'none' }, { parts: 3, every: 0.2 })),
        },
      ],
    },
    {
      id: 'c3-arts-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: people around us', 'सही या गलत: हमारे आस-पास के लोग'),
      rounds: [
        {
          statement: bi('Every person looks a little different.', 'हर व्यक्ति थोड़ा अलग दिखता है।'),
          isTrue: true,
          why: bi('Eyes, noses, hair and faces differ from person to person.', 'हर व्यक्ति की आँखें, नाक, बाल और चेहरा अलग होते हैं।'),
        },
        {
          statement: bi('We wear woollen clothes to stay cool in summer.', 'गर्मी में ठंडक के लिए हम ऊनी कपड़े पहनते हैं।'),
          isTrue: false,
          why: bi('Wool keeps us warm. In summer we wear cotton.', 'ऊन हमें गर्म रखती है। गर्मी में हम सूती कपड़े पहनते हैं।'),
        },
        {
          statement: bi('A pattern is made by repeating a shape.', 'आकार को दोहराने से पैटर्न बनता है।'),
          isTrue: true,
          why: bi('The same shape again and again in order makes a pattern.', 'एक ही आकार को क्रम से बार-बार बनाने पर पैटर्न बनता है।'),
        },
        {
          statement: bi('An adult’s hand is smaller than a child’s hand.', 'बड़े व्यक्ति का हाथ बच्चे के हाथ से छोटा होता है।'),
          isTrue: false,
          why: bi('An adult’s hand is bigger, but both have five fingers.', 'बड़े का हाथ बड़ा होता है, पर दोनों में पाँच उँगलियाँ होती हैं।'),
        },
        {
          statement: bi('You can draw a face in your own style.', 'तुम अपने ढंग से चेहरा बना सकते हो।'),
          isTrue: true,
          why: bi('Use any material and style you like.', 'अपनी पसंद की कोई भी सामग्री और ढंग अपनाओ।'),
        },
        {
          statement: bi('People wear the same clothes for every occasion.', 'लोग हर अवसर पर एक जैसे कपड़े पहनते हैं।'),
          isTrue: false,
          why: bi('A mela, a wedding and a party each have their own clothes.', 'मेले, विवाह और पार्टी के लिए अलग-अलग कपड़े होते हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch4-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each occasion to what you might wear.', 'हर अवसर को पहनने के कपड़ों से मिलाओ।'),
          pairs: OCCASIONS.map(o => ({ left: o.place, right: o.wear })),
          why: bi('Different occasions, different clothes.', 'अलग अवसर, अलग कपड़े।'),
        },
        {
          prompt: bi('Match the weather to the clothes.', 'मौसम को कपड़ों से मिलाओ।'),
          pairs: [
            { left: bi('Summer', 'गर्मी'), right: bi('Cotton shirt', 'सूती कमीज़') },
            { left: bi('Winter', 'सर्दी'), right: bi('Woollen sweater', 'ऊनी स्वेटर') },
            { left: bi('Rain', 'बारिश'), right: bi('Raincoat', 'बरसाती') },
          ],
          why: bi('Clothes protect us from heat, cold and rain.', 'कपड़े हमें गर्मी, सर्दी और बारिश से बचाते हैं।'),
        },
        {
          prompt: bi('Match the face part to how many we have.', 'चेहरे के भाग को उसकी गिनती से मिलाओ।'),
          pairs: [
            { left: bi('Eyes', 'आँखें'), right: bi('Two', 'दो') },
            { left: bi('Nose', 'नाक'), right: bi('One', 'एक') },
            { left: bi('Fingers on one hand', 'एक हाथ की उँगलियाँ'), right: bi('Five', 'पाँच') },
          ],
          why: bi('Count them on your own face and hand.', 'अपने चेहरे और हाथ पर गिनकर देखो।'),
        },
        {
          prompt: bi('Match the pattern to its shape.', 'पैटर्न को उसके आकार से मिलाओ।'),
          pairs: [
            { left: bi('• • • •', '• • • •'), right: bi('Dots', 'बिंदु') },
            { left: bi('/\\/\\/\\', '/\\/\\/\\'), right: bi('Zigzag line', 'टेढ़ी-मेढ़ी रेखा') },
            { left: bi('o o o o', 'o o o o'), right: bi('Circles', 'वृत्त') },
          ],
          why: bi('Each pattern repeats one mark or shape.', 'हर पैटर्न एक निशान या आकार दोहराता है।'),
        },
        {
          prompt: bi('Match the traditional dress to its look.', 'पारंपरिक पोशाक को उसके रूप से मिलाओ।'),
          pairs: [
            { left: bi('Kurta', 'कुर्ता'), right: bi('Long shirt with buttons', 'बटन वाली लंबी कमीज़') },
            { left: bi('Sari', 'साड़ी'), right: bi('Long cloth wrapped around', 'लपेटा हुआ लंबा कपड़ा') },
            { left: bi('Frock', 'फ्रॉक'), right: bi('Dress with a wide skirt', 'चौड़े घेरे वाली पोशाक') },
          ],
          why: bi('Look at the shape of each dress.', 'हर पोशाक का आकार देखो।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch4-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the steps in the right order.', 'चरणों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Draw a face.', 'चेहरा बनाओ।'),
          items: [FACE_PARTS[0], FACE_PARTS[1], FACE_PARTS[3], FACE_PARTS[5]],
          why: bi('Start with the face shape, then add the parts, hair last.', 'पहले चेहरे का आकार, फिर भाग, अंत में बाल।'),
        },
        {
          prompt: bi('Trace your hand.', 'अपने हाथ की रूपरेखा बनाओ।'),
          items: [bi('Put paper on the table', 'मेज़ पर कागज़ रखो'), bi('Spread your hand on it', 'उस पर हाथ फैलाओ'), bi('Draw around it with a pencil', 'पेंसिल से चारों ओर रेखा खींचो'), bi('Lift your hand and look', 'हाथ उठाओ और देखो')],
          why: bi('Paper, hand, line around, then lift.', 'कागज़, हाथ, चारों ओर रेखा, फिर हाथ उठाओ।'),
        },
        {
          prompt: bi('Make a pattern on a dress.', 'पोशाक पर पैटर्न बनाओ।'),
          items: [bi('Draw the dress', 'पोशाक का चित्र बनाओ'), bi('Choose one shape', 'एक आकार चुनो'), bi('Repeat it in a row', 'उसे कतार में दोहराओ'), bi('Colour it', 'रंग भरो')],
          why: bi('A pattern comes from repeating one shape.', 'एक आकार दोहराने से पैटर्न बनता है।'),
        },
        {
          prompt: bi('Draw the body, top to bottom.', 'शरीर ऊपर से नीचे तक बनाओ।'),
          items: [bi('Face', 'चेहरा'), bi('Body and arms', 'धड़ और बाँहें'), bi('Hands and fingers', 'हाथ और उँगलियाँ'), bi('Legs and feet', 'टाँगें और पैर')],
          why: bi('Go from the head down to the feet.', 'सिर से नीचे पैरों की ओर बढ़ो।'),
        },
        {
          prompt: bi('Get ready for a birthday party.', 'जन्मदिन की पार्टी के लिए तैयार हो जाओ।'),
          items: [bi('Take a bath', 'नहाओ'), bi('Put on party clothes', 'पार्टी के कपड़े पहनो'), bi('Comb your hair', 'बाल सँवारो'), bi('Go to the party', 'पार्टी में जाओ')],
          why: bi('Get clean, dress up, then go.', 'साफ़ हो जाओ, तैयार हो, फिर जाओ।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch4-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Summer clothes or winter clothes?', 'गर्मी के कपड़े या सर्दी के कपड़े?'),
          bins: [bi('Summer', 'गर्मी'), bi('Winter', 'सर्दी')],
          items: [
            { text: bi('Cotton shirt', 'सूती कमीज़'), bin: 0 },
            { text: bi('Woollen sweater', 'ऊनी स्वेटर'), bin: 1 },
            { text: bi('Cap made of wool', 'ऊनी टोपी'), bin: 1 },
            { text: bi('Thin cotton frock', 'पतली सूती फ्रॉक'), bin: 0 },
            { text: bi('Shawl', 'शॉल'), bin: 1 },
          ],
          why: bi('Thin cotton for heat, thick wool for cold.', 'गर्मी में पतला सूती, सर्दी में मोटा ऊनी।'),
        },
        {
          prompt: bi('Is it a part of the face?', 'क्या यह चेहरे का भाग है?'),
          bins: [bi('Face', 'चेहरा'), bi('Not face', 'चेहरा नहीं')],
          items: [
            { text: bi('Nose', 'नाक'), bin: 0 },
            { text: bi('Lips', 'होंठ'), bin: 0 },
            { text: bi('Toes', 'पैर की उँगलियाँ'), bin: 1 },
            { text: bi('Eyes', 'आँखें'), bin: 0 },
            { text: bi('Knees', 'घुटने'), bin: 1 },
          ],
          why: bi('Eyes, nose and lips are on the face. Toes and knees are on the legs.', 'आँखें, नाक और होंठ चेहरे पर हैं। घुटने और पैर की उँगलियाँ टाँगों पर हैं।'),
        },
        {
          prompt: bi('Pattern or not a pattern?', 'पैटर्न है या नहीं?'),
          bins: [bi('Pattern', 'पैटर्न'), bi('Not a pattern', 'पैटर्न नहीं')],
          items: [
            { text: bi('o o o o o', 'o o o o o'), bin: 0 },
            { text: bi('/\\/\\/\\/\\', '/\\/\\/\\/\\'), bin: 0 },
            { text: bi('A single dot', 'एक अकेला बिंदु'), bin: 1 },
            { text: bi('* * * * *', '* * * * *'), bin: 0 },
            { text: bi('A messy scribble', 'बेतरतीब घसीट'), bin: 1 },
          ],
          why: bi('A pattern repeats. One dot or a scribble does not repeat.', 'पैटर्न दोहराता है। एक बिंदु या घसीट नहीं दोहराती।'),
        },
        {
          prompt: bi('Special occasion or every day?', 'खास अवसर या रोज़?'),
          bins: [bi('Special', 'खास'), bi('Every day', 'रोज़')],
          items: [
            { text: bi('Wedding', 'विवाह'), bin: 0 },
            { text: bi('Going to school', 'स्कूल जाना'), bin: 1 },
            { text: bi('Birthday party', 'जन्मदिन की पार्टी'), bin: 0 },
            { text: bi('Sleeping at night', 'रात को सोना'), bin: 1 },
            { text: bi('Festival', 'त्योहार'), bin: 0 },
          ],
          why: bi('Special days often have special clothes.', 'खास दिनों के लिए अक्सर खास कपड़े होते हैं।'),
        },
        {
          prompt: bi('Where do you meet them: family or school?', 'इनसे कहाँ मिलते हो: परिवार या स्कूल?'),
          bins: [bi('Family', 'परिवार'), bi('School', 'स्कूल')],
          items: [
            { text: bi('Mother', 'माँ'), bin: 0 },
            { text: bi('Teacher', 'शिक्षक'), bin: 1 },
            { text: bi('Grandfather', 'दादाजी'), bin: 0 },
            { text: bi('Classmate', 'सहपाठी'), bin: 1 },
            { text: bi('Sister', 'बहन'), bin: 0 },
          ],
          why: bi('Family is at home. Teachers and classmates are at school.', 'परिवार घर पर है। शिक्षक और सहपाठी स्कूल में हैं।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A shape repeated again and again makes a ___.', 'बार-बार दोहराया गया आकार ___ बनाता है।'),
          options: [bi('pattern', 'पैटर्न'), bi('face', 'चेहरा'), bi('hand', 'हाथ')],
          answer: 0,
          why: bi('Repeating makes a pattern.', 'दोहराने से पैटर्न बनता है।'),
        },
        {
          sentence: bi('In winter we wear clothes made of ___.', 'सर्दी में हम ___ के कपड़े पहनते हैं।'),
          options: [bi('paper', 'कागज़'), bi('wool', 'ऊन'), bi('glass', 'काँच')],
          answer: 1,
          why: bi('Wool keeps us warm.', 'ऊन हमें गर्म रखती है।'),
        },
        {
          sentence: bi('One hand has ___ fingers.', 'एक हाथ में ___ उँगलियाँ होती हैं।'),
          options: [bi('three', 'तीन'), bi('ten', 'दस'), bi('five', 'पाँच')],
          answer: 2,
          why: bi('A thumb and four fingers make five.', 'एक अँगूठा और चार उँगलियाँ मिलकर पाँच।'),
        },
        {
          sentence: bi('All people look ___.', 'सभी लोग ___ दिखते हैं।'),
          options: [bi('the same', 'एक जैसे'), bi('different', 'अलग-अलग')],
          answer: 1,
          why: bi('Faces, eyes and hair are different for each person.', 'हर व्यक्ति के चेहरे, आँखें और बाल अलग होते हैं।'),
        },
        {
          sentence: bi('For a wedding, many people wear a ___ dress.', 'विवाह में बहुत लोग ___ वेशभूषा पहनते हैं।'),
          options: [bi('traditional', 'पारंपरिक'), bi('swimming', 'तैराकी की'), bi('sleeping', 'सोने की')],
          answer: 0,
          why: bi('Weddings often have traditional clothes like a kurta or sari.', 'विवाह में अक्सर कुर्ता या साड़ी जैसी पारंपरिक वेशभूषा होती है।'),
        },
      ],
    },
  ],
};
