/**
 * Chapter games for Class 4 Arts, chapter 8: Look Around (आस-पास देखें). Book: Bansuri, debu108.pdf / dhbu108.pdf.
 * Game ids start with `c4-arts-ch8-`. Test: __tests__/chapterGames/class4/arts/ch8.test.ts.
 * The games test where story ideas come from, the nature-theme story and its feedback, showing nature through
 * movement (not sound), Huli Vesha and Pasu Nritya, and the art-in-the-Olympics trivia.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, glyph, thing } from '@/lineart/gen/figures';
import { beastCostume, medal, tigerMask, tigerStripes } from '@/lineart/gen/class4/arts/ch1to8-kit';
import { FEEDBACK_POINTS, FOLK_FORMS, INSPIRATIONS, NATURE_THEMES, PUPPY_STORY } from '@/lineart/lessons/class4/arts/ch8';

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 8,
  topicId: 'class4.arts.8',
  games: [
    {
      id: 'c4-arts-ch8-look-quiz',
      kind: 'quiz',
      title: bi('Look and answer', 'देखो और उत्तर दो'),
      intro: bi('Look at each picture, then pick the best answer.', 'हर चित्र देखो, फिर सबसे सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This performer is painted with stripes and wears this mask. Which art form is it?', 'इस कलाकार पर धारियाँ रँगी हैं और यह मुखौटा है। यह कौन-सी कला है?'),
          options: [FOLK_FORMS[0].name, FOLK_FORMS[1].name],
          answer: 0,
          why: bi('Huli Vesha is the tiger dance-drama.', 'हुली वेशा बाघ पर आधारित नृत्य-नाटक है।'),
          scene: picture(d => {
            front(d, { at: [160, 226], pose: 'armsOut', height: 190 });
            glyph(d, tigerMask, { at: [160, 226 - 190 * 0.91], size: 22 });
            tigerStripes(d, [160, 226], 190);
          }),
        },
        {
          question: bi('Two dancers share this huge costume. Which art form is it?', 'दो नर्तक यह बड़ा परिधान पहनते हैं। यह कौन-सी कला है?'),
          options: [FOLK_FORMS[0].name, FOLK_FORMS[1].name],
          answer: 1,
          why: bi('Pasu Nritya is the animal mask dance of Odisha.', 'पशु नृत्य ओडिशा का पशु मुखौटा नृत्य है।'),
          scene: picture(d => beastCostume(d, [150, 120], 200)),
        },
        {
          question: bi('Which nature theme does this picture show?', 'यह चित्र कौन-सा प्रकृति-विषय दिखाता है?'),
          options: [NATURE_THEMES[0], NATURE_THEMES[2], NATURE_THEMES[3]],
          answer: 0,
          why: bi('Dark clouds, rain and lightning make a thunderstorm.', 'काले बादल, बारिश और बिजली से आँधी-तूफ़ान बनता है।'),
          scene: picture(d => {
            thing(d, 'rain', { at: [160, 110], size: 70 });
            d.path([[150, 160], [166, 186], [152, 186], [170, 216]], { stroke: 3, role: 'accent' });
          }),
        },
        {
          question: bi('Which nature theme does this picture show?', 'यह चित्र कौन-सा प्रकृति-विषय दिखाता है?'),
          options: [NATURE_THEMES[0], NATURE_THEMES[2], NATURE_THEMES[3]],
          answer: 1,
          why: bi('A hot sun and cracked, dry ground mean a drought.', 'तेज़ धूप और फटी सूखी ज़मीन का अर्थ सूखा है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [160, 70], size: 40 });
            d.line([40, 170], [280, 170], { stroke: 3 });
            d.path([[90, 170], [104, 186], [96, 194], [112, 214]], { stroke: 2.5 });
            d.path([[200, 170], [190, 188], [204, 198], [196, 216]], { stroke: 2.5 });
          }),
        },
        {
          question: bi('Artists won this at the Olympics from 1912 to 1948. What is it?', '1912 से 1948 तक कलाकारों ने ओलंपिक में यह जीता। यह क्या है?'),
          options: [bi('A medal', 'पदक'), bi('A mask', 'मुखौटा'), bi('A costume', 'परिधान')],
          answer: 0,
          why: bi('Over 150 medals went to art inspired by sport.', 'खेल से प्रेरित कला को 150 से अधिक पदक मिले।'),
          scene: picture(d => glyph(d, medal, { at: [160, 120], size: 70 })),
        },
      ],
    },
    {
      id: 'c4-arts-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: look around', 'सही या गलत: आस-पास देखें'),
      rounds: [
        {
          statement: bi('People, animals and nature can all inspire stories.', 'लोग, पशु और प्रकृति सब कहानियों की प्रेरणा दे सकते हैं।'),
          isTrue: true,
          why: bi('Ideas are all around us.', 'विचार हमारे चारों ओर हैं।'),
        },
        {
          statement: bi('Long ago, plays were held only in big indoor halls.', 'बहुत पहले नाटक केवल बड़े बंद सभागारों में होते थे।'),
          isTrue: false,
          why: bi('Over 2600 years ago, plays were held in the open air.', '2600 से अधिक वर्ष पहले नाटक खुले में होते थे।'),
        },
        {
          statement: bi('A team can show rain with fluttering fingers.', 'समूह गिरती उँगलियों से बारिश दिखा सकता है।'),
          isTrue: true,
          why: bi('Movement shows nature so everyone can see it.', 'हलचल से प्रकृति सबको दिखती है।'),
        },
        {
          statement: bi('Huli Vesha is based on the elephant.', 'हुली वेशा हाथी पर आधारित है।'),
          isTrue: false,
          why: bi('It is based on the tiger and its movements.', 'यह बाघ और उसकी चाल पर आधारित है।'),
        },
        {
          statement: bi('In Pasu Nritya, the costume animal is bigger than the real one.', 'पशु नृत्य में परिधान वाला पशु असली से बड़ा होता है।'),
          isTrue: true,
          why: bi('The huge costume is carried by two dancers.', 'बड़ा परिधान दो नर्तक उठाते हैं।'),
        },
        {
          statement: bi('Artists have never been part of the Olympics.', 'कलाकार कभी ओलंपिक का भाग नहीं रहे।'),
          isTrue: false,
          why: bi('From 1912 to 1948 there were art competitions too.', '1912 से 1948 तक कला प्रतियोगिताएँ भी होती थीं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch8-order',
      kind: 'order',
      title: bi('In the right order', 'सही क्रम में'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The puppy in the storm.', 'तूफ़ान में पिल्ला।'),
          items: [...PUPPY_STORY],
          why: bi('A problem, brave helpers, a rescue and a safe end.', 'समस्या, बहादुर मददगार, बचाव और सुरक्षित अंत।'),
        },
        {
          prompt: bi('Where the book looks for ideas.', 'किताब विचार कहाँ खोजती है।'),
          items: [...INSPIRATIONS],
          why: bi('People first, then animals, then nature.', 'पहले लोग, फिर पशु, फिर प्रकृति।'),
        },
        {
          prompt: bi('From oldest to newest.', 'सबसे पुराने से नए तक।'),
          items: [
            bi('Plays in the open air', 'खुले में नाटक'),
            bi('Art in the Olympics, 1912', 'ओलंपिक में कला, 1912'),
            bi('Last art medals, 1948', 'कला के अंतिम पदक, 1948'),
            bi('Your nature play today', 'आज तुम्हारा प्रकृति-नाटक'),
          ],
          why: bi('Open-air plays came over 2600 years ago.', 'खुले में नाटक 2600 से अधिक वर्ष पहले होते थे।'),
        },
        {
          prompt: bi('Making a nature story.', 'प्रकृति की कहानी बनाना।'),
          items: [
            bi('Form a team of 4 or 5', '4 या 5 का समूह बनाओ'),
            bi('Get a nature theme', 'प्रकृति-विषय पाओ'),
            bi('Make up a simple story', 'सरल कहानी बनाओ'),
            bi('Act the scene', 'दृश्य खेलो'),
            bi('Share feedback', 'प्रतिक्रिया दो'),
          ],
          why: bi('Plan, act, then learn from feedback.', 'योजना, अभिनय, फिर प्रतिक्रिया से सीखो।'),
        },
        {
          prompt: bi('Feedback points, as in the book.', 'प्रतिक्रिया के बिंदु, किताब के क्रम में।'),
          items: [...FEEDBACK_POINTS],
          why: bi('Theme, characters, how nature was shown, then neatness.', 'विषय, पात्र, प्रकृति का चित्रण, फिर साफ़-सुथरापन।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch8-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each to where it happens.', 'हर एक को उसकी जगह से मिलाओ।'),
          pairs: [
            ...FOLK_FORMS.map(f => ({ left: f.name, right: f.place })),
            { left: bi('Plays long ago', 'बहुत पहले के नाटक'), right: bi('Among trees and mountains', 'पेड़ों और पहाड़ों के बीच') },
          ],
          why: bi('Different parts of India have their own animal art forms.', 'भारत के अलग-अलग भागों की अपनी पशु-कलाएँ हैं।'),
        },
        {
          prompt: bi('Match each to what makes it special.', 'हर एक को उसकी खासियत से मिलाओ।'),
          pairs: [
            { left: FOLK_FORMS[0].name, right: bi('Tiger stripes and mask', 'बाघ की धारियाँ और मुखौटा') },
            { left: FOLK_FORMS[1].name, right: bi('Two dancers, one costume', 'दो नर्तक, एक परिधान') },
            { left: bi('Olympic art', 'ओलंपिक कला'), right: bi('Medals for art', 'कला के लिए पदक') },
          ],
          why: bi('Each shows people, animals or sport in its own way.', 'हर एक लोगों, पशुओं या खेल को अपने ढंग से दिखाता है।'),
        },
        {
          prompt: bi('Match each nature theme to a picture idea.', 'हर प्रकृति-विषय को उसके चित्र-विचार से मिलाओ।'),
          pairs: [
            { left: NATURE_THEMES[0], right: bi('Rain and lightning', 'बारिश और बिजली') },
            { left: NATURE_THEMES[1], right: bi('Water and trees in a desert', 'मरुस्थल में पानी और पेड़') },
            { left: NATURE_THEMES[2], right: bi('Cracked, dry land', 'फटी सूखी ज़मीन') },
            { left: NATURE_THEMES[3], right: bi('Flowing water', 'बहता पानी') },
          ],
          why: bi('Each theme gives your story a different setting.', 'हर विषय कहानी को अलग माहौल देता है।'),
        },
        {
          prompt: bi('Match each part of nature to a body move.', 'प्रकृति के हर भाग को शरीर की हलचल से मिलाओ।'),
          pairs: [
            { left: bi('Rain', 'बारिश'), right: bi('Fingers fluttering down', 'नीचे गिरती उँगलियाँ') },
            { left: bi('Wind', 'हवा'), right: bi('Arms swaying', 'झूमते हाथ') },
            { left: bi('River', 'नदी'), right: bi('A blue cloth rippling', 'लहराता नीला कपड़ा') },
          ],
          why: bi('Bodies and props can recreate nature for all to see.', 'शरीर और सामग्री से प्रकृति सबको दिख सकती है।'),
        },
        {
          prompt: bi('Match the year to what happened.', 'वर्ष को घटना से मिलाओ।'),
          pairs: [
            { left: bi('2600+ years ago', '2600+ वर्ष पहले'), right: bi('Plays in the open air', 'खुले में नाटक') },
            { left: bi('1912', '1912'), right: bi('Art joins the Olympics', 'ओलंपिक में कला आई') },
            { left: bi('1948', '1948'), right: bi('Last Olympic art medals', 'ओलंपिक के अंतिम कला-पदक') },
          ],
          why: bi('Theatre and art have a long history.', 'रंगमंच और कला का लंबा इतिहास है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch8-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Huli Vesha or Pasu Nritya?', 'हुली वेशा या पशु नृत्य?'),
          bins: [FOLK_FORMS[0].name, FOLK_FORMS[1].name],
          items: [
            { text: bi('Tiger mask', 'बाघ का मुखौटा'), bin: 0 },
            { text: bi('Painted stripes', 'रँगी धारियाँ'), bin: 0 },
            { text: bi('Honours Goddess Durga', 'देवी दुर्गा का सम्मान'), bin: 0 },
            { text: bi('Two dancers, one costume', 'दो नर्तक, एक परिधान'), bin: 1 },
            { text: bi('Popular in Odisha', 'ओडिशा में लोकप्रिय'), bin: 1 },
            { text: bi('Honours the forest goddess', 'वन देवी का सम्मान'), bin: 1 },
          ],
          why: bi('One is the tiger dance, the other the huge animal costume.', 'एक बाघ नृत्य है, दूसरा बड़ा पशु-परिधान।'),
        },
        {
          prompt: bi('Nature theme or not?', 'प्रकृति-विषय या नहीं?'),
          bins: [bi('Nature theme', 'प्रकृति-विषय'), bi('Not nature', 'प्रकृति नहीं')],
          items: [
            { text: NATURE_THEMES[0], bin: 0 },
            { text: NATURE_THEMES[1], bin: 0 },
            { text: NATURE_THEMES[3], bin: 0 },
            { text: bi('Traffic jam', 'ट्रैफ़िक जाम'), bin: 1 },
            { text: bi('Shopping mall', 'शॉपिंग मॉल'), bin: 1 },
          ],
          why: bi('The activity uses themes from nature.', 'यह गतिविधि प्रकृति के विषयों पर है।'),
        },
        {
          prompt: bi('Could be a character in a nature story?', 'प्रकृति-कहानी का पात्र हो सकता है?'),
          bins: [bi('Yes', 'हाँ'), bi('Not really', 'शायद नहीं')],
          items: [
            { text: bi('A sparrow', 'गौरैया'), bin: 0 },
            { text: bi('A fish', 'मछली'), bin: 0 },
            { text: bi('A firefly', 'जुगनू'), bin: 0 },
            { text: bi('A puppy', 'पिल्ला'), bin: 0 },
            { text: bi('A computer', 'कंप्यूटर'), bin: 1 },
          ],
          why: bi('Birds, fish, insects and animals suit nature stories.', 'पक्षी, मछलियाँ, कीट और पशु प्रकृति-कहानियों के लिए ठीक हैं।'),
        },
        {
          prompt: bi('Good feedback or not?', 'अच्छी प्रतिक्रिया या नहीं?'),
          bins: [bi('Helpful', 'मददगार'), bi('Not helpful', 'मददगार नहीं')],
          items: [
            { text: bi('The storm was the main idea', 'तूफ़ान ही मुख्य विचार था'), bin: 0 },
            { text: bi('Every character helped', 'हर पात्र ने मदद की'), bin: 0 },
            { text: bi('The exit was confusing', 'निकास उलझा हुआ था'), bin: 0 },
            { text: bi('I did not like his shirt', 'मुझे उसकी कमीज़ पसंद नहीं'), bin: 1 },
            { text: bi('It was boring, that\u2019s all', 'बस बोरिंग था'), bin: 1 },
          ],
          why: bi('Useful feedback looks at the story and how it was shown.', 'उपयोगी प्रतिक्रिया कहानी और प्रस्तुति को देखती है।'),
        },
        {
          prompt: bi('Shown by moving, or by holding a prop?', 'हलचल से दिखाया या सामग्री से?'),
          bins: [bi('Body movement', 'शरीर की हलचल'), bi('A prop', 'सामग्री')],
          items: [
            { text: bi('Fluttering fingers for rain', 'बारिश के लिए उँगलियाँ'), bin: 0 },
            { text: bi('Swaying arms for wind', 'हवा के लिए झूमते हाथ'), bin: 0 },
            { text: bi('A blue cloth for a river', 'नदी के लिए नीला कपड़ा'), bin: 1 },
            { text: bi('A green scarf for leaves', 'पत्तियों के लिए हरा दुपट्टा'), bin: 1 },
          ],
          why: bi('Both movement and props can bring nature into class.', 'हलचल और सामग्री दोनों से प्रकृति कक्षा में आ सकती है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch8-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Long ago, plays were held in the open ___.', 'बहुत पहले नाटक खुली ___ में होते थे।'),
          options: [bi('air', 'हवा'), bi('box', 'डिब्बे'), bi('sea', 'समुद्र')],
          answer: 0,
          why: bi('Among trees and mountains, before halls were built.', 'सभागारों से पहले, पेड़ों और पहाड़ों के बीच।'),
        },
        {
          sentence: bi('Huli Vesha is a dance-drama about the ___.', 'हुली वेशा ___ पर आधारित नृत्य-नाटक है।'),
          options: [bi('tiger', 'बाघ'), bi('peacock', 'मोर'), bi('fish', 'मछली')],
          answer: 0,
          why: bi('The performer shows a tiger\u2019s energy and power.', 'कलाकार बाघ की ऊर्जा और शक्ति दिखाता है।'),
        },
        {
          sentence: bi('Pasu Nritya is a folk art form of ___.', 'पशु नृत्य ___ की लोक-कला है।'),
          options: [bi('Odisha', 'ओडिशा'), bi('Kerala', 'केरल'), bi('Punjab', 'पंजाब')],
          answer: 0,
          why: bi('It is the animal mask dance of Odisha.', 'यह ओडिशा का पशु मुखौटा नृत्य है।'),
        },
        {
          sentence: bi('In the storm story, three children save a ___.', 'तूफ़ान की कहानी में तीन बच्चे एक ___ को बचाते हैं।'),
          options: [bi('puppy', 'पिल्ले'), bi('kite', 'पतंग'), bi('tree', 'पेड़')],
          answer: 0,
          why: bi('They brave the rain and bring the puppy home.', 'वे बारिश में निकलकर पिल्ले को घर लाते हैं।'),
        },
        {
          sentence: bi('From 1912 to 1948, ___ also won Olympic medals.', '1912 से 1948 तक ___ ने भी ओलंपिक पदक जीते।'),
          options: [bi('artists', 'कलाकारों'), bi('robots', 'रोबोटों')],
          answer: 0,
          why: bi('Art inspired by sport had its own medal events.', 'खेल से प्रेरित कला की अपनी पदक प्रतियोगिताएँ थीं।'),
        },
      ],
    },
  ],
};
