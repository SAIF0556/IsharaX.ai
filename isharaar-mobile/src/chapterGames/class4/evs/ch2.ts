/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 2: Exploring Our Neighbourhood (अपने परिवेश को जानना).
 * Book: Our Wondrous World, deev102.pdf / dhev102.pdf. Game ids start with `c4-evs-ch2-`.
 * Test: __tests__/chapterGames/class4/evs/ch2.test.ts.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { train } from '@/lineart/gen/social/ch7-9-kit';
import { atm, banner, building, carvedRock, directionCross, flyover, letterBox } from '@/lineart/gen/class4/evs/kit';
import { BUDGET, BUDGET_SPEND, NAVYA_MAP } from '@/lineart/lessons/class4/evs/ch2';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 2,
  topicId: 'class4.world.2',
  games: [
    {
      id: 'c4-evs-ch2-quiz',
      kind: 'quiz',
      title: bi('Neighbourhood quiz', 'पास-पड़ोस: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Navya sees this red box from the bus. What is it?', 'नव्या बस से यह लाल पेटी देखती है। यह क्या है?'),
          options: [bi('Postbox', 'डाकपेटी'), bi('ATM', 'ए.टी.एम.'), bi('Dustbin', 'कूड़ादान')],
          answer: 0,
          why: bi('We drop letters into a postbox. The postman collects them.', 'हम डाकपेटी में पत्र डालते हैं। डाकिया उन्हें ले जाता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, letterBox, { at: [160, 196], size: 64, standing: true });
          }),
        },
        {
          question: bi('This machine lets us take out money any time. What is it?', 'इस मशीन से हम कभी भी पैसे निकाल सकते हैं। यह क्या है?'),
          options: [bi('Television', 'टेलीविजन'), bi('ATM', 'ए.टी.एम.'), bi('Radio', 'रेडियो')],
          answer: 1,
          why: bi('ATM means Automated Teller Machine.', 'ए.टी.एम. का पूरा नाम ऑटोमेटेड टेलर मशीन है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, atm, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Vehicles go over busy roads on this high road. What is it called?', 'वाहन इस ऊँची सड़क से भीड़ वाली सड़कों के ऊपर जाते हैं। इसका नाम क्या है?'),
          options: [bi('Tunnel', 'सुरंग'), bi('Footpath', 'पगडंडी'), bi('Flyover', 'उपरिगामी सेतु')],
          answer: 2,
          why: bi('Flyovers carry vehicles over busy roads and crossings, so travel is faster.', 'उपरिगामी सेतु वाहनों को भीड़ वाली सड़कों के ऊपर से ले जाते हैं, इससे यात्रा तेज़ होती है।'),
          scene: picture(d => flyover(d, 100, 220, 100, 210)),
        },
        {
          question: bi('What was the banner at the hospital about?', 'चिकित्सालय के बैनर पर किस बारे में लिखा था?'),
          options: [bi('An eye check-up camp', 'नेत्र जाँच शिविर'), bi('A book fair', 'पुस्तक मेला')],
          answer: 0,
          why: bi('Many people came to the hospital for the eye check-up camp.', 'नेत्र जाँच शिविर के लिए बहुत लोग चिकित्सालय आए।'),
          scene: picture(d => {
            ground(d);
            building(d, 90, 120, 90, bi('Hospital', 'चिकित्सालय'), { mark: 'plus' });
            banner(d, 236, 110, 120, bi('Camp', 'शिविर'));
          }),
        },
        {
          question: bi('Long ago, how did people leave messages on rocks?', 'बहुत पहले लोग पत्थरों पर संदेश कैसे छोड़ते थे?'),
          options: [bi('By typing', 'टाइप करके'), bi('By carving pictures', 'चित्र उकेरकर'), bi('By phone', 'फोन से')],
          answer: 1,
          why: bi('People carved pictures on rocks and beat drums to share news.', 'लोग पत्थरों पर चित्र उकेरते और नगाड़े बजाकर खबर देते थे।'),
          scene: picture(d => glyph(d, carvedRock, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('What fast train does Navya see from the bus?', 'नव्या बस से कौन-सी तेज़ रेल देखती है?'),
          options: [bi('A toy train', 'खिलौना रेल'), bi('A goods train', 'मालगाड़ी'), bi('A metro train', 'मेट्रो रेल')],
          answer: 2,
          why: bi('Dada ji says metro trains travel very fast.', 'दादाजी बताते हैं कि मेट्रो रेल बहुत तेज़ चलती है।'),
          scene: picture(d => {
            d.line([16, 150], [304, 150], { stroke: 2.5 });
            train(d, 200, 146, 2);
          }),
        },
        {
          question: bi(`Where is the ${NAVYA_MAP.N.en.toLowerCase()} on Navya's map?`, `नव्या के मानचित्र पर ${NAVYA_MAP.N.hi} कहाँ है?`),
          options: [bi('North', 'उत्तर'), bi('South', 'दक्षिण'), bi('West', 'पश्चिम')],
          answer: 0,
          why: bi('It is at the top of the map. The top of a map is north.', 'यह मानचित्र में ऊपर है। मानचित्र में ऊपर उत्तर होता है।'),
          scene: picture(d => directionCross(d, [160, 116], 60, { size: 15 })),
        },
      ],
    },
    {
      id: 'c4-evs-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: our neighbourhood', 'सही या गलत: हमारा परिवेश'),
      rounds: [
        {
          statement: bi('The postman takes letters from the postbox to the post office.', 'डाकिया डाकपेटी से पत्र डाकघर ले जाता है।'),
          isTrue: true,
          why: bi('Then the post office sorts them by region and sends them on.', 'फिर डाकघर उन्हें क्षेत्र के अनुसार छाँटकर आगे भेजता है।'),
        },
        {
          statement: bi('In the past, a reply to a letter came in a few seconds.', 'पहले पत्र का उत्तर कुछ सेकंड में आ जाता था।'),
          isTrue: false,
          why: bi('A reply could take weeks. Phone messages take seconds.', 'उत्तर आने में कई सप्ताह लग जाते थे। फोन संदेश कुछ सेकंड लेते हैं।'),
        },
        {
          statement: bi('Banks keep money safe and help us save for the future.', 'बैंक धन सुरक्षित रखते हैं और भविष्य के लिए बचत में मदद करते हैं।'),
          isTrue: true,
          why: bi('Dada ji explains this to Navya outside the bank.', 'दादाजी बैंक के बाहर नव्या को यह समझाते हैं।'),
        },
        {
          statement: bi('On a map, east is on the left side.', 'मानचित्र पर पूर्व बाईं ओर होता है।'),
          isTrue: false,
          why: bi('East is on the right. West is on the left.', 'पूर्व दाईं ओर होता है। पश्चिम बाईं ओर होता है।'),
        },
        {
          statement: bi('Wrong news can spread very fast through quick messages.', 'तेज़ संदेशों से गलत समाचार भी बहुत जल्दी फैल सकते हैं।'),
          isTrue: true,
          why: bi('So we should check news is true before we share it.', 'इसलिए भेजने से पहले जाँचना चाहिए कि समाचार सच है।'),
        },
        {
          statement: bi('When Dada ji was young, there were ATMs everywhere.', 'जब दादाजी छोटे थे, तब हर जगह ए.टी.एम. थे।'),
          isTrue: false,
          why: bi('There were no ATMs. People waited in long queues at the bank.', 'तब ए.टी.एम. नहीं थे। लोग बैंक में लंबी कतारों में खड़े रहते थे।'),
        },
        {
          statement: bi('Planting trees helps keep a balance with nature as cities grow.', 'शहर बढ़ने पर पेड़ लगाने से प्रकृति के साथ संतुलन बना रहता है।'),
          isTrue: true,
          why: bi('Dada ji says planting trees keeps our environment safe.', 'दादाजी कहते हैं कि पेड़ लगाने से पर्यावरण सुरक्षित रहता है।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each place with the service it gives.', 'हर स्थान को उसकी सेवा से मिलाओ।'),
          pairs: [
            { left: bi('Hospital', 'चिकित्सालय'), right: bi('Treats sick people', 'बीमारों का उपचार') },
            { left: bi('Bank', 'बैंक'), right: bi('Keeps money safe', 'धन सुरक्षित रखता है') },
            { left: bi('Post office', 'डाकघर'), right: bi('Sends letters', 'पत्र भेजता है') },
            { left: bi('Police station', 'पुलिस थाना'), right: bi('Keeps us safe', 'सुरक्षा करता है') },
            { left: bi('Library', 'पुस्तकालय'), right: bi('Lends books', 'पुस्तकें पढ़ने देता है') },
          ],
          why: bi('Public places give services for health, safety and more.', 'सार्वजनिक स्थल स्वास्थ्य, सुरक्षा और कई सेवाएँ देते हैं।'),
        },
        {
          prompt: bi('Match each way of sending messages with its time.', 'संदेश भेजने के हर तरीके को उसके समय से मिलाओ।'),
          pairs: [
            { left: bi('Drums and rock carvings', 'नगाड़े और पत्थर पर चित्र'), right: bi('Long ago', 'बहुत पहले') },
            { left: bi('Messengers and pigeons', 'संदेशवाहक और कबूतर'), right: bi('Later', 'बाद में') },
            { left: bi('Postal service', 'डाक सेवा'), right: bi('Much later', 'बहुत बाद में') },
            { left: bi('Mobile phones and internet', 'मोबाइल फोन और इंटरनेट'), right: bi('Today', 'आज') },
          ],
        },
        {
          prompt: bi('Match the direction with its side on a map.', 'हर दिशा को मानचित्र पर उसकी ओर से मिलाओ।'),
          pairs: [
            { left: bi('North', 'उत्तर'), right: bi('Top', 'ऊपर') },
            { left: bi('South', 'दक्षिण'), right: bi('Bottom', 'नीचे') },
            { left: bi('East', 'पूर्व'), right: bi('Right', 'दाईं ओर') },
            { left: bi('West', 'पश्चिम'), right: bi('Left', 'बाईं ओर') },
          ],
        },
        {
          prompt: bi(`Match each direction with what Navya's map shows there.`, 'हर दिशा को नव्या के मानचित्र पर उस ओर के स्थान से मिलाओ।'),
          pairs: [
            { left: bi('North', 'उत्तर'), right: NAVYA_MAP.N },
            { left: bi('East', 'पूर्व'), right: NAVYA_MAP.E },
            { left: bi('South', 'दक्षिण'), right: NAVYA_MAP.S },
            { left: bi('West', 'पश्चिम'), right: NAVYA_MAP.W },
          ],
        },
        {
          prompt: bi('Match each person with their place of work.', 'हर व्यक्ति को उसके काम की जगह से मिलाओ।'),
          pairs: [
            { left: bi('Doctor', 'चिकित्सक'), right: bi('Hospital', 'चिकित्सालय') },
            { left: bi('Postman', 'डाकिया'), right: bi('Post office', 'डाकघर') },
            { left: bi('Constable', 'सिपाही'), right: bi('Police station', 'पुलिस थाना') },
            { left: bi('Nurse', 'नर्स'), right: bi('Health centre', 'स्वास्थ्य केंद्र') },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch2-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('How does a letter travel? Put the steps in order.', 'पत्र कैसे पहुँचता है? क्रम में लगाओ।'),
          items: [bi('Write the letter', 'पत्र लिखो'), bi('Drop it in the postbox', 'डाकपेटी में डालो'), bi('Postman takes it', 'डाकिया ले जाता है'), bi('Sorted at the post office', 'डाकघर में छँटाई'), bi('Sent to its place', 'गंतव्य पर भेजा जाता है')],
        },
        {
          prompt: bi('Put the ways of sending messages in order, oldest first.', 'संदेश भेजने के तरीके क्रम में लगाओ, सबसे पुराना पहले।'),
          items: [bi('Drums and rock carvings', 'नगाड़े और पत्थर पर चित्र'), bi('Messengers and pigeons', 'संदेशवाहक और कबूतर'), bi('Postal service', 'डाक सेवा'), bi('Telephone, radio and TV', 'टेलीफोन, रेडियो, टेलीविजन'), bi('Mobile phones and internet', 'मोबाइल फोन और इंटरनेट')],
        },
        {
          prompt: bi("Put Navya's trip home in order.", 'नव्या की घर वापसी क्रम में लगाओ।'),
          items: [bi('Meets Dada ji at the gate', 'द्वार पर दादाजी से मिलती है'), bi('Gets on the bus', 'बस में चढ़ती है'), bi('Sees the eye camp banner', 'नेत्र शिविर का बैनर देखती है'), bi('Stops at the ATM', 'ए.टी.एम. के पास रुकती है'), bi('Draws a map at home', 'घर पर मानचित्र बनाती है')],
        },
        {
          prompt: bi('Put the ways of trading in order, oldest first.', 'लेन-देन के तरीके क्रम में लगाओ, सबसे पुराना पहले।'),
          items: [bi('Barter: wheat for milk', 'वस्तु विनिमय: गेहूँ के बदले दूध'), bi('Money order by post', 'डाक से मनीऑर्डर'), bi('Money by mobile phone', 'मोबाइल फोन से पैसे')],
        },
        {
          prompt: bi('How did Navya draw her map? Put it in order.', 'नव्या ने मानचित्र कैसे बनाया? क्रम में लगाओ।'),
          items: [bi('See where the sun rises', 'देखो सूरज कहाँ उगता है'), bi('Mark that side as east', 'उस ओर को पूर्व मानो'), bi('Find the other directions', 'बाकी दिशाएँ पहचानो'), bi('Draw the places around home', 'घर के आस-पास के स्थान बनाओ')],
        },
      ],
    },
    {
      id: 'c4-evs-ch2-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Was it used in earlier times or is it used now?', 'यह पहले के समय का है या आज का?'),
          bins: [bi('Earlier', 'पहले'), bi('Now', 'अब')],
          items: [
            { text: bi('Handwritten letter', 'हाथ से लिखा पत्र'), bin: 0 },
            { text: bi('Pigeon carrier', 'कबूतर से संदेश'), bin: 0 },
            { text: bi('Money order', 'मनीऑर्डर'), bin: 0 },
            { text: bi('Video call', 'वीडियो कॉल'), bin: 1 },
            { text: bi('Email', 'ईमेल'), bin: 1 },
            { text: bi('Money sent by phone', 'फोन से भेजे पैसे'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does it help us send messages or travel?', 'यह संदेश भेजने में मदद करता है या यात्रा में?'),
          bins: [bi('Messages', 'संदेश'), bi('Travel', 'यात्रा')],
          items: [
            { text: bi('Postbox', 'डाकपेटी'), bin: 0 },
            { text: bi('Mobile phone', 'मोबाइल फोन'), bin: 0 },
            { text: bi('Telephone', 'टेलीफोन'), bin: 0 },
            { text: bi('Metro train', 'मेट्रो रेल'), bin: 1 },
            { text: bi('Flyover', 'उपरिगामी सेतु'), bin: 1 },
            { text: bi('Bus', 'बस'), bin: 1 },
            { text: bi('E-rickshaw', 'ई-रिक्शा'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which public place does each one belong to?', 'हर चीज़ किस सार्वजनिक स्थल की है?'),
          bins: [bi('Hospital', 'चिकित्सालय'), bi('Bank', 'बैंक'), bi('Post office', 'डाकघर')],
          items: [
            { text: bi('Doctor', 'चिकित्सक'), bin: 0 },
            { text: bi('Eye check-up camp', 'नेत्र जाँच शिविर'), bin: 0 },
            { text: bi('ATM', 'ए.टी.एम.'), bin: 1 },
            { text: bi('Passbook', 'पासबुक'), bin: 1 },
            { text: bi('Postman', 'डाकिया'), bin: 2 },
            { text: bi('Parcel', 'पार्सल'), bin: 2 },
          ],
        },
        {
          prompt: bi('Which side of a map is it on?', 'यह मानचित्र की किस ओर होता है?'),
          bins: [bi('Top or bottom', 'ऊपर या नीचे'), bi('Right or left', 'दाएँ या बाएँ')],
          items: [
            { text: bi('North', 'उत्तर'), bin: 0 },
            { text: bi('South', 'दक्षिण'), bin: 0 },
            { text: bi('East', 'पूर्व'), bin: 1 },
            { text: bi('West', 'पश्चिम'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a person or a vehicle at the police station?', 'पुलिस थाने में यह व्यक्ति है या वाहन?'),
          bins: [bi('Person', 'व्यक्ति'), bi('Vehicle', 'वाहन')],
          items: [
            { text: bi('Police officer', 'पुलिस अधिकारी'), bin: 0 },
            { text: bi('Constable', 'सिपाही'), bin: 0 },
            { text: bi('Patrolling jeep', 'गश्ती जीप'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('ATM stands for Automated Teller ___.', 'ए.टी.एम. का पूरा नाम ऑटोमेटेड टेलर ___ है।'),
          options: [bi('Machine', 'मशीन'), bi('Money', 'मनी'), bi('Market', 'मार्केट')],
          answer: 0,
          why: bi('An ATM lets us take out money any time.', 'ए.टी.एम. से हम कभी भी पैसे निकाल सकते हैं।'),
        },
        {
          sentence: bi('The sun rises in the ___.', 'सूरज ___ में उगता है।'),
          options: [bi('west', 'पश्चिम'), bi('east', 'पूर्व'), bi('north', 'उत्तर')],
          answer: 1,
          why: bi('Navya found east from the rising sun.', 'नव्या ने उगते सूरज से पूर्व दिशा पहचानी।'),
        },
        {
          sentence: bi('Long ago, people swapped goods. This was called ___.', 'बहुत पहले लोग चीज़ों की अदला-बदली करते थे। इसे ___ कहते थे।'),
          options: [bi('barter', 'वस्तु विनिमय'), bi('saving', 'बचत'), bi('a queue', 'कतार')],
          answer: 0,
          why: bi('A farmer could swap wheat for milk from a shepherd.', 'किसान चरवाहे से दूध के बदले गेहूँ दे सकता था।'),
        },
        {
          sentence: bi(`You have ₹${BUDGET.total} and save ₹${BUDGET.save}. You can spend ₹___.`, `तुम्हारे पास ₹${BUDGET.total} हैं और ₹${BUDGET.save} बचाते हो। खर्च के लिए ₹___ बचे।`),
          options: [same(String(BUDGET_SPEND)), same(String(BUDGET.total + BUDGET.save)), same(String(BUDGET.save))],
          answer: 0,
          why: bi(`${BUDGET.total} take away ${BUDGET.save} is ${BUDGET_SPEND}.`, `${BUDGET.total} में से ${BUDGET.save} घटाने पर ${BUDGET_SPEND} बचते हैं।`),
        },
        {
          sentence: bi('High roads that carry vehicles over busy crossings are called ___.', 'भीड़ वाले चौराहों के ऊपर से वाहनों को ले जाने वाली ऊँची सड़कें ___ कहलाती हैं।'),
          options: [bi('flyovers', 'उपरिगामी सेतु'), bi('footpaths', 'पगडंडियाँ'), bi('tunnels', 'सुरंगें')],
          answer: 0,
          why: bi('Flyovers save travellers time.', 'उपरिगामी सेतु यात्रियों का समय बचाते हैं।'),
        },
        {
          sentence: bi('Today we can send a message to anyone in ___.', 'आज हम किसी को भी ___ में संदेश भेज सकते हैं।'),
          options: [bi('weeks', 'कई सप्ताह'), bi('months', 'कई महीनों'), bi('seconds', 'कुछ सेकंड')],
          answer: 2,
          why: bi('The internet connects us with anyone, anywhere, in seconds.', 'इंटरनेट हमें कुछ ही सेकंड में कहीं भी किसी से जोड़ देता है।'),
        },
        {
          sentence: bi('Pigeons and ___ carried letters before the postal service.', 'डाक सेवा से पहले कबूतर और ___ पत्र ले जाते थे।'),
          options: [bi('messengers', 'संदेशवाहक'), bi('computers', 'कंप्यूटर'), bi('metro trains', 'मेट्रो रेल')],
          answer: 0,
          why: bi('Messengers and pigeons came before post offices.', 'संदेशवाहक और कबूतर डाकघरों से पहले थे।'),
        },
      ],
    },
  ],
};
