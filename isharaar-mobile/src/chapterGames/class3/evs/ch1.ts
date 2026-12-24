/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 1: Family and Friends (मेरा परिवार और मित्र).
 * Book: Our Wondrous World, ceev101.pdf / chev101.pdf. Game ids start with `c3-evs-ch1-`.
 * Test: __tests__/chapterGames/class3/evs/ch1.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { comb, iceCream, pakodas, peacock, rangoli } from '@/lineart/gen/class3/evs/kit';
import { BELA_FAMILY, REST_MINUTES } from '@/lineart/lessons/class3/evs/ch1';

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 1,
  topicId: 'class3.world.1',
  games: [
    {
      id: 'c3-evs-ch1-quiz',
      kind: 'quiz',
      title: bi("Bela's family quiz", 'बेला का परिवार: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi("Who is Bela's little brother?", 'बेला का छोटा भाई कौन है?'),
          options: [bi('Bishu', 'बिशु'), bi('Banku', 'बंकू'), bi('Shiru', 'शीरू')],
          answer: 0,
          why: bi('Bishu is the little one. Banku is the elder brother.', 'बिशु सबसे छोटा है। बंकू बड़ा भाई है।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [110, 196], look: 'boy', height: 100 });
            person(d, { at: [200, 196], look: 'boy', height: 58 });
          }),
        },
        {
          question: bi('Who is Shiru?', 'शीरू कौन है?'),
          options: [bi('The family dog', 'परिवार का कुत्ता'), bi("Bela's friend", 'बेला की मित्र'), bi('A neighbour', 'एक पड़ोसी')],
          answer: 0,
          why: bi('Shiru is the dog. He is a member of the family.', 'शीरू कुत्ता है। वह परिवार का सदस्य है।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'dog', { at: [160, 196], scale: 1, action: 'run', time: 0.2 });
          }),
        },
        {
          question: bi('What does the family eat on rainy days?', 'बरसात के दिनों में परिवार क्या खाता है?'),
          options: [bi('Hot pakodas and tea', 'गरम पकौड़े और चाय'), bi('Ice cream', 'आइसक्रीम'), bi('Sweets', 'मिठाई')],
          answer: 0,
          why: bi('Mother and Dadiji make pakodas and tea when it rains.', 'बरसात में माँ और दादीजी पकौड़े और चाय बनाती हैं।'),
          scene: picture(d => {
            thing(d, 'rain', { at: [80, 70], size: 40 });
            glyph(d, pakodas, { at: [200, 130], size: 50 });
          }),
        },
        {
          question: bi("What does Dadiji do with Bela's hair?", 'दादीजी बेला के बालों के साथ क्या करती हैं?'),
          options: [bi('Oils and braids it', 'तेल लगाकर चोटी बनाती हैं'), bi('Cuts it short', 'छोटे काटती हैं'), bi('Washes it', 'धोती हैं')],
          answer: 0,
          why: bi('Dadiji oils and braids her hair before school.', 'दादीजी स्कूल से पहले तेल लगाकर चोटी बनाती हैं।'),
          scene: picture(d => {
            glyph(d, comb, { at: [160, 110], size: 60 });
          }),
        },
        {
          question: bi('What does Munni make with dried flowers?', 'मुन्नी सूखे फूलों से क्या बनाती है?'),
          options: [bi('Rangoli colours', 'रंगोली के रंग'), bi('Sweets', 'मिठाइयाँ'), bi('Paper boats', 'कागज की नाव')],
          answer: 0,
          why: bi('Munni makes rangoli with colours from dried flowers.', 'मुन्नी सूखे फूलों के रंगों से रंगोली बनाती है।'),
          scene: picture(d => {
            glyph(d, rangoli, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('Which bird dances in the rain song?', 'वर्षा-गीत में कौन-सा पक्षी नाचता है?'),
          options: [bi('Peacock', 'मोर'), bi('Parrot', 'तोता'), bi('Hen', 'मुर्गी')],
          answer: 0,
          why: bi('The song says peacocks dance with bright feathers.', 'गीत में मोर अपने सुंदर पंख फैलाकर नाचता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, peacock, { at: [160, 150], size: 60 });
          }),
        },
        {
          question: bi('What did Dadaji buy the children in the park?', 'पार्क में दादाजी ने बच्चों को क्या दिलाया?'),
          options: [bi('A ball', 'एक गेंद'), bi('Ice cream', 'आइसक्रीम'), bi('Pakodas', 'पकौड़े')],
          answer: 1,
          why: bi(`After a rest of ${REST_MINUTES} minutes, he bought them ice cream.`, `${REST_MINUTES} मिनट आराम के बाद उन्होंने आइसक्रीम दिलाई।`),
          scene: picture(d => {
            glyph(d, iceCream, { at: [160, 110], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c3-evs-ch1-true-false',
      kind: 'true_false',
      title: bi('True or false: family and friends', 'सही या गलत: परिवार और मित्र'),
      rounds: [
        { statement: bi('Bela has two brothers.', 'बेला के दो भाई हैं।'), isTrue: true, why: bi('Her brothers are Banku and Bishu.', 'उसके भाई बंकू और बिशु हैं।') },
        { statement: bi('Banku and Bela tease Shiru.', 'बंकू और बेला शीरू को तंग करते हैं।'), isTrue: false, why: bi('They never hurt Shiru. They share food with him.', 'वे शीरू को कभी तंग नहीं करते। उसे खाना खिलाते हैं।') },
        { statement: bi('All families are the same size.', 'सभी परिवार एक जितने बड़े होते हैं।'), isTrue: false, why: bi('A family can have a few or many members.', 'परिवार में कम या अधिक सदस्य हो सकते हैं।') },
        { statement: bi('Animals like cows and goats can be part of a family.', 'गाय और बकरी जैसे पशु भी परिवार का हिस्सा हो सकते हैं।'), isTrue: true, why: bi('Families love and care for animals too.', 'परिवार पशुओं से भी प्यार करते हैं और उनका ध्यान रखते हैं।') },
        { statement: bi('In Bela\'s family, only mother does the housework.', 'बेला के परिवार में घर का काम केवल माँ करती हैं।'), isTrue: false, why: bi('Her parents help each other, and the children help too.', 'माता-पिता एक-दूसरे की मदद करते हैं, बच्चे भी मदद करते हैं।') },
        { statement: bi('Some relatives do not live with us.', 'कुछ रिश्तेदार हमारे साथ नहीं रहते।'), isTrue: true, why: bi('They are related to us through our mother or father.', 'वे माता या पिता के कारण हमारे रिश्तेदार होते हैं।') },
        { statement: bi('Grandparents and sick people may need special care.', 'दादा-दादी और बीमार लोगों को विशेष देखभाल की जरूरत हो सकती है।'), isTrue: true, why: bi('Small children, elders and the sick need extra care.', 'छोटे बच्चों, बड़ों और बीमार लोगों को अधिक देखभाल चाहिए।') },
      ],
    },
    {
      id: 'c3-evs-ch1-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each person with how they help.', 'हर व्यक्ति को उसकी मदद से मिलाओ।'),
          pairs: [
            { left: bi('Dadiji', 'दादीजी'), right: bi("Braids Bela's hair", 'बेला की चोटी बनाती हैं') },
            { left: bi('Dadaji', 'दादाजी'), right: bi('Looks after the garden', 'बगीचे की देखभाल करते हैं') },
            { left: bi('Banku', 'बंकू'), right: bi('Chops vegetables', 'सब्जियाँ काटता है') },
            { left: bi('Kusum Mausi', 'कुसुम मौसी'), right: bi('Makes festival sweets', 'त्योहार की मिठाई बनाती हैं') },
          ],
          why: bi('In this family, everyone helps in some way.', 'इस परिवार में हर कोई किसी न किसी तरह मदद करता है।'),
        },
        {
          prompt: bi('Match the name with the relation.', 'नाम को रिश्ते से मिलाओ।'),
          pairs: [
            { left: bi('Mausi', 'मौसी'), right: bi("Mother's sister", 'माँ की बहन') },
            { left: bi('Dadiji', 'दादीजी'), right: bi('Grandmother', 'दादी') },
            { left: bi('Dadaji', 'दादाजी'), right: bi('Grandfather', 'दादा') },
            { left: bi('Bhaiya', 'भैया'), right: bi('Elder brother', 'बड़ा भाई') },
          ],
          why: bi('These are the names Bela uses in her family.', 'ये नाम बेला अपने परिवार में बोलती है।'),
        },
        {
          prompt: bi('Match the work with the thing we use.', 'काम को उसकी चीज़ से मिलाओ।'),
          pairs: [
            { left: bi('Cooking', 'खाना पकाना'), right: bi('Pot', 'बर्तन') },
            { left: bi('Mending', 'मरम्मत'), right: bi('Needle and thread', 'सुई-धागा') },
            { left: bi('Cleaning', 'सफाई'), right: bi('Broom', 'झाड़ू') },
            { left: bi('Watering plants', 'पौधों को पानी'), right: bi('Watering can', 'पानी का डिब्बा') },
            { left: bi('Shopping', 'सामान लाना'), right: bi('Bag', 'थैला') },
          ],
        },
        {
          prompt: bi('Match the game with what you need.', 'खेल को उसकी जरूरत से मिलाओ।'),
          pairs: [
            { left: bi('Pitthoo', 'पिट्ठू'), right: bi('Stones and a ball', 'पत्थर और गेंद') },
            { left: bi('Snakes and ladders', 'साँप-सीढ़ी'), right: bi('A board', 'एक बोर्ड') },
            { left: bi('Chhupan-chhupai', 'छुपन-छुपाई'), right: bi('Places to hide', 'छिपने की जगह') },
            { left: bi('Peek-a-boo', 'पीका-बू'), right: bi('Hands to hide your face', 'चेहरा छिपाने को हाथ') },
          ],
        },
        {
          prompt: bi('Match the rain song pictures.', 'वर्षा-गीत के चित्र मिलाओ।'),
          pairs: [
            { left: bi('Dark clouds', 'काले बादल'), right: bi('In the sky', 'आसमान में') },
            { left: bi('Paper boats', 'कागज की नाव'), right: bi('In puddles', 'पानी में') },
            { left: bi('Birds', 'चिड़ियाँ'), right: bi('Huddled on trees', 'पेड़ों पर') },
            { left: bi('Peacocks', 'मोर'), right: bi('Dance with bright feathers', 'पंख फैलाकर नाचते हैं') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch1-order',
      kind: 'order',
      title: bi('What happens next?', 'आगे क्या हुआ?'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the pitthoo game in order.', 'पिट्ठू के खेल को क्रम में लगाओ।'),
          items: [bi('They reach the park', 'वे पार्क पहुँचते हैं'), bi('They make two teams', 'वे दो टीमें बनाते हैं'), bi('Dadaji hits the stones', 'दादाजी पत्थरों पर मारते हैं'), bi('They pile the stones again', 'वे पत्थर फिर जमाते हैं'), bi('They rest and eat ice cream', 'वे आराम करके आइसक्रीम खाते हैं')],
        },
        {
          prompt: bi("Put Bela's morning in order.", 'बेला की सुबह को क्रम में लगाओ।'),
          items: [bi('Dadiji oils her hair', 'दादीजी बालों में तेल लगाती हैं'), bi('Dadiji braids her hair', 'दादीजी चोटी बनाती हैं'), bi('Bela goes to school', 'बेला स्कूल जाती है')],
        },
        {
          prompt: bi('Put the rainy day in order.', 'बरसात के दिन को क्रम में लगाओ।'),
          items: [bi('Dark clouds come', 'काले बादल आते हैं'), bi('It starts to rain', 'बारिश शुरू होती है'), bi('They sit under the shelter', 'वे छप्पर के नीचे बैठते हैं'), bi('They eat hot pakodas', 'वे गरम पकौड़े खाते हैं')],
        },
        {
          prompt: bi('Put peek-a-boo in order.', 'पीका-बू को क्रम में लगाओ।'),
          items: [bi('Cover your face', 'चेहरा ढको'), bi('Wait a moment', 'थोड़ा रुको'), bi('Show your face: peek-a-boo!', 'चेहरा दिखाओ: पीका-बू!')],
        },
        {
          prompt: bi('Put chhupan-chhupai in order.', 'छुपन-छुपाई को क्रम में लगाओ।'),
          items: [bi('One child closes their eyes', 'एक बच्चा आँखें बंद करता है'), bi('The others hide', 'बाकी छिप जाते हैं'), bi('The child counts', 'वह बच्चा गिनती करता है'), bi('The child looks for them', 'वह सबको ढूँढता है')],
        },
      ],
    },
    {
      id: 'c3-evs-ch1-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi("Who lives in Bela's home?", 'बेला के घर में कौन रहता है?'),
          bins: [bi("Bela's family", 'बेला का परिवार'), bi('Friends and neighbours', 'मित्र और पड़ोसी')],
          items: [
            { text: BELA_FAMILY.children[1], bin: 0 },
            { text: BELA_FAMILY.elders[2], bin: 0 },
            { text: BELA_FAMILY.pet, bin: 0 },
            { text: BELA_FAMILY.children[2], bin: 0 },
            { text: bi('Munni', 'मुन्नी'), bin: 1 },
            { text: bi('Kusum Mausi', 'कुसुम मौसी'), bin: 1 },
            { text: bi('Tara', 'तारा'), bin: 1 },
          ],
          why: bi('Munni, Kusum Mausi and Tara are friends who live nearby.', 'मुन्नी, कुसुम मौसी और तारा पास रहने वाले मित्र हैं।'),
        },
        {
          prompt: bi('How should we treat animals?', 'पशुओं के साथ कैसा व्यवहार करें?'),
          bins: [bi('Kind', 'अच्छा'), bi('Unkind', 'बुरा')],
          items: [
            { text: bi('Share food', 'खाना बाँटना'), bin: 0 },
            { text: bi('Play gently', 'प्यार से खेलना'), bin: 0 },
            { text: bi('Give water', 'पानी देना'), bin: 0 },
            { text: bi('Tease them', 'तंग करना'), bin: 1 },
            { text: bi('Hurt them', 'चोट पहुँचाना'), bin: 1 },
          ],
          why: bi('We should never hurt or tease animals.', 'हमें पशुओं को कभी तंग या चोट नहीं पहुँचानी चाहिए।'),
        },
        {
          prompt: bi('Is it in the rain song?', 'क्या यह वर्षा-गीत में है?'),
          bins: [bi('In the song', 'गीत में है'), bi('Not in the song', 'गीत में नहीं')],
          items: [
            { text: bi('Dark clouds', 'काले बादल'), bin: 0 },
            { text: bi('Paper boats', 'कागज की नाव'), bin: 0 },
            { text: bi('Dancing peacocks', 'नाचते मोर'), bin: 0 },
            { text: bi('Snow', 'बर्फ'), bin: 1 },
            { text: bi('Kites', 'पतंगें'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who needs special care?', 'किसे विशेष देखभाल चाहिए?'),
          bins: [bi('Needs special care', 'विशेष देखभाल चाहिए'), bi('Can help others', 'दूसरों की मदद कर सकता है')],
          items: [
            { text: bi('A small baby', 'छोटा शिशु'), bin: 0 },
            { text: bi('A sick person', 'बीमार व्यक्ति'), bin: 0 },
            { text: bi('Grandparents with sore legs', 'पैरों में दर्द वाले दादा-दादी'), bin: 0 },
            { text: bi('A healthy child of your age', 'तुम्हारी उम्र का स्वस्थ बच्चा'), bin: 1 },
          ],
        },
        {
          prompt: bi('What is housework and what is play?', 'कौन-सा घर का काम है और कौन-सा खेल?'),
          bins: [bi('Housework', 'घर का काम'), bi('Play', 'खेल')],
          items: [
            { text: bi('Cooking food', 'खाना पकाना'), bin: 0 },
            { text: bi('Cleaning the house', 'घर की सफाई'), bin: 0 },
            { text: bi('Mending clothes', 'कपड़ों की मरम्मत'), bin: 0 },
            { text: bi('Pitthoo', 'पिट्ठू'), bin: 1 },
            { text: bi('Snakes and ladders', 'साँप-सीढ़ी'), bin: 1 },
            { text: bi('Chhupan-chhupai', 'छुपन-छुपाई'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch1-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Shiru is a ___ in Bela\'s family.', 'शीरू बेला के परिवार में एक ___ है।'), options: [bi('dog', 'कुत्ता'), bi('cat', 'बिल्ली'), bi('parrot', 'तोता')], answer: 0, why: bi('Shiru is the family dog.', 'शीरू परिवार का कुत्ता है।') },
        { sentence: bi('On rainy days, they sit under a small ___ in the garden.', 'बरसात में वे बगीचे में छोटे ___ के नीचे बैठते हैं।'), options: [bi('shelter', 'छप्पर'), bi('tree', 'पेड़'), bi('bus', 'बस')], answer: 0, why: bi('They made a small shelter in the garden.', 'उन्होंने बगीचे में छोटा छप्पर बनाया है।') },
        { sentence: bi("Mother's sister is called ___.", 'माँ की बहन को ___ कहते हैं।'), options: [bi('Mausi', 'मौसी'), bi('Dadiji', 'दादीजी'), bi('Bhaiya', 'भैया')], answer: 0, why: bi('We call mother\'s sister Mausi.', 'माँ की बहन मौसी कहलाती हैं।') },
        { sentence: bi('Munni makes ___ with colours from dried flowers.', 'मुन्नी सूखे फूलों के रंगों से ___ बनाती है।'), options: [bi('rangoli', 'रंगोली'), bi('pakodas', 'पकौड़े'), bi('kites', 'पतंग')], answer: 0, why: bi('Munni is very good at making rangoli.', 'मुन्नी बहुत सुंदर रंगोली बनाती है।') },
        { sentence: bi('In the park, the children played ___ with stones and a ball.', 'पार्क में बच्चों ने पत्थरों और गेंद से ___ खेला।'), options: [bi('pitthoo', 'पिट्ठू'), bi('chess', 'शतरंज'), bi('peek-a-boo', 'पीका-बू')], answer: 0, why: bi('Pitthoo is played by piling stones and hitting them with a ball.', 'पिट्ठू में पत्थर जमाते हैं और गेंद से गिराते हैं।') },
        { sentence: bi('Dadaji asked them to rest for ___ minutes.', 'दादाजी ने उन्हें ___ मिनट आराम करने को कहा।'), options: [bi(String(REST_MINUTES), String(REST_MINUTES)), bi(String(REST_MINUTES / 2), String(REST_MINUTES / 2)), bi(String(REST_MINUTES * 3), String(REST_MINUTES * 3))], answer: 0, why: bi(`They rested for about ${REST_MINUTES} minutes.`, `उन्होंने लगभग ${REST_MINUTES} मिनट आराम किया।`) },
      ],
    },
  ],
};
