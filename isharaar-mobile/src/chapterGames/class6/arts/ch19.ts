/**
 * Chapter games for Class 6 Arts, chapter 19: Stories of Shadows and Puppets (छाया और कठपुतलियों की कहानियाँ).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `arts-ch19-`.
 * Test: __tests__/chapterGames/class6/arts/ch19.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { rodPuppet, sock, torch } from '@/lineart/gen/arts/ch19-22-kit';

export const CHAPTER_19_GAMES: ChapterGames = {
  klass: 6,
  subject: 'arts',
  chapter: 19,
  topicId: 'class6.arts.19',
  games: [
    {
      id: 'arts-ch19-puppet-quiz',
      kind: 'quiz',
      title: bi('Puppet quiz', 'पुतली प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who moves a puppet?', 'पुतली को कौन चलाता है?'),
          options: [bi('The puppeteer', 'पुतली कलाकार'), bi('The audience', 'दर्शक'), bi('The torch', 'टॉर्च')],
          answer: 0,
          why: bi('A puppet is lifeless. The puppeteer moves it.', 'पुतली निर्जीव होती है। कलाकार उसे चलाता है।'),
        },
        {
          question: bi('What is this puppet?', 'यह कौन-सी पुतली है?'),
          options: [bi('Sock puppet', 'मोजे की पुतली'), bi('Finger cup puppet', 'अँगुली की कप पुतली'), bi('Rod puppet', 'छड़ पुतली')],
          answer: 0,
          why: bi('A sock worn on the hand makes a sock puppet.', 'हाथ में पहना मोजा मोजे की पुतली बनाता है।'),
          scene: picture(d => {
            sock(d, [160, 200], 2.2);
          }),
        },
        {
          question: bi('How long should the stick of a rod puppet be?', 'छड़ पुतली की छड़ कितनी लंबी होनी चाहिए?'),
          options: [bi('At least 6 inches', 'कम से कम 6 इंच'), bi('1 inch', '1 इंच'), bi('3 inches', '3 इंच')],
          answer: 0,
          why: bi('The book says 6 inches or longer.', 'पुस्तक के अनुसार छड़ 6 इंच या उससे लंबी हो।'),
          scene: picture(d => {
            rodPuppet(d, [160, 120], 1.5, { role: 'accent' });
          }),
        },
        {
          question: bi('What shows in a shadow?', 'छाया में क्या दिखता है?'),
          options: [bi('The outline shape', 'बाहरी रूपरेखा'), bi('The colours', 'रंग'), bi('The face details', 'चेहरे की बारीकियाँ')],
          answer: 0,
          why: bi('Colour and face cannot be seen. Only the outline shows.', 'रंग और चेहरा नहीं दिखते। केवल रूपरेखा दिखती है।'),
          scene: picture(d => {
            torch(d, [80, 120]);
            d.rect([130, 100], [138, 140]);
            d.rect([220, 45], [228, 195]);
            d.line([224, 85], [224, 155], { stroke: 8 });
          }),
        },
        {
          question: bi('Which puppet is usually a foot bigger than the rest?', 'कौन-सी पुतली आमतौर पर बाकी से एक फुट बड़ी होती है?'),
          options: [bi('Ravana', 'रावण'), bi('Hanuman', 'हनुमान'), bi('Krishna', 'कृष्ण')],
          answer: 0,
          why: bi('The Ravana puppet of Odisha is one foot bigger.', 'ओडिशा की रावण पुतली एक फुट बड़ी होती है।'),
        },
        {
          question: bi('What is voice modulation?', 'स्वर का उतार-चढ़ाव क्या है?'),
          options: [bi('Changing your voice to fit the character', 'पात्र के अनुसार स्वर बदलना'), bi('Speaking very loudly always', 'हमेशा बहुत जोर से बोलना'), bi('Keeping quiet', 'चुप रहना')],
          answer: 0,
          why: bi('Your voice goes up and down to match the mood of the character.', 'पात्र के भाव के अनुसार स्वर ऊपर-नीचे होता है।'),
        },
      ],
    },
    {
      id: 'arts-ch19-true-false',
      kind: 'true_false',
      title: bi('True or false: puppets', 'सही या गलत: पुतलियाँ'),
      rounds: [
        {
          statement: bi('A paper cup can be worn on a finger as a puppet.', 'कागज का कप अँगुली पर पुतली की तरह पहना जा सकता है।'),
          isTrue: true,
          why: bi('The book makes a finger puppet from a paper cup.', 'पुस्तक में कागज के कप से अँगुली की पुतली बनाई गई है।'),
        },
        {
          statement: bi('For a sock puppet, tie the thumb together with the four fingers.', 'मोजे की पुतली में अँगूठे को चारों अँगुलियों के साथ बाँधते हैं।'),
          isTrue: false,
          why: bi('The four fingers are tied and the thumb is kept apart.', 'चारों अँगुलियाँ बाँधी जाती हैं और अँगूठा अलग रखा जाता है।'),
        },
        {
          statement: bi('A shadow puppet show needs one sharp light.', 'छाया पुतली के लिए एक तेज प्रकाश चाहिए।'),
          isTrue: true,
          why: bi('One steady light like a torch makes a clear shadow.', 'टॉर्च जैसा एक स्थिर प्रकाश साफ छाया बनाता है।'),
        },
        {
          statement: bi('Putul Nach puppets of Bengal are made of wood.', 'बंगाल की पुत्तुल नाच पुतलियाँ लकड़ी की होती हैं।'),
          isTrue: false,
          why: bi('Putul Nach puppets are made of clay.', 'पुत्तुल नाच पुतलियाँ चिकनी मिट्टी की होती हैं।'),
        },
        {
          statement: bi('Puppets have been used in India for over 3000 years.', 'भारत में पुतलियाँ 3000 वर्ष से अधिक समय से हैं।'),
          isTrue: true,
          why: bi('The book says puppets are over 3000 years old in India.', 'पुस्तक के अनुसार भारत में पुतलियाँ 3000 वर्ष से भी पुरानी हैं।'),
        },
        {
          statement: bi('An old man puppet should have a high, strong voice.', 'बूढ़े आदमी की पुतली की आवाज़ ऊँची और दमदार होनी चाहिए।'),
          isTrue: false,
          why: bi('An old man cannot have a high, strong voice.', 'बूढ़े आदमी का स्वर ऊँचा, दमदार नहीं हो सकता।'),
        },
      ],
    },
    {
      id: 'arts-ch19-match',
      kind: 'match',
      title: bi('Match the puppets', 'पुतलियाँ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the hand puppet to its state.', 'हाथ की पुतली को उसके राज्य से मिलाओ।'),
          pairs: [
            { left: bi('Sakhi Kundhei', 'सखी कुन्ढेई'), right: bi('Odisha', 'ओडिशा') },
            { left: bi('Pavakathakali', 'पावकथकली'), right: bi('Kerala', 'केरल') },
            { left: bi('Putul Nach', 'पुत्तुल नाच'), right: bi('Bengal', 'बंगाल') },
          ],
          why: bi('These are the hand puppets of three states.', 'ये तीन राज्यों की हाथ की पुतलियाँ हैं।'),
        },
        {
          prompt: bi('Match the shadow puppet to its state.', 'छाया पुतली को उसके राज्य से मिलाओ।'),
          pairs: [
            { left: bi('Tholu Bommalata', 'तोलू बोम्मालट्टा'), right: bi('Andhra Pradesh and Telangana', 'आंध्र प्रदेश और तेलंगाना') },
            { left: bi('Togalu Gombeyatta', 'तोगलु गोम्बयेट्टा'), right: bi('Karnataka', 'कर्नाटक') },
            { left: bi('Ravana Chhaya', 'रावण छाया'), right: bi('Odisha', 'ओडिशा') },
          ],
          why: bi('Each shadow puppet style belongs to its own state.', 'हर छाया पुतली शैली अपने राज्य की है।'),
        },
        {
          prompt: bi('Match the puppet to what it is made of.', 'पुतली को उसकी सामग्री से मिलाओ।'),
          pairs: [
            { left: bi('Putul Nach', 'पुत्तुल नाच'), right: bi('Clay', 'चिकनी मिट्टी') },
            { left: bi('Pavakathakali', 'पावकथकली'), right: bi('Wood', 'लकड़ी') },
            { left: bi('Tholu Bommalata', 'तोलू बोम्मालट्टा'), right: bi('Leather', 'चमड़ा') },
          ],
          why: bi('The book names the material of each puppet.', 'पुस्तक में हर पुतली की सामग्री बताई गई है।'),
        },
        {
          prompt: bi('Match the puppet to how you make it.', 'पुतली को उसे बनाने के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Finger puppet', 'अँगुली की पुतली'), right: bi('A paper cup on a finger', 'अँगुली पर कागज का कप') },
            { left: bi('Sock puppet', 'मोजे की पुतली'), right: bi('A sock on the hand', 'हाथ पर मोजा') },
            { left: bi('Rod puppet', 'छड़ पुतली'), right: bi('A picture glued on a stick', 'छड़ पर चिपका चित्र') },
            { left: bi('Shadow puppet', 'छाया पुतली'), right: bi('A torch behind a white cloth', 'सफेद कपड़े के पीछे टॉर्च') },
          ],
          why: bi('Each puppet has its own way of being made.', 'हर पुतली बनाने का अपना तरीका है।'),
        },
        {
          prompt: bi('Match the puppet to its stories.', 'पुतली को उसकी कथाओं से मिलाओ।'),
          pairs: [
            { left: bi('Pavakathakali', 'पावकथकली'), right: bi('Ramayana and Mahabharata', 'रामायण और महाभारत') },
            { left: bi('Putul Nach', 'पुत्तुल नाच'), right: bi('Krishna and Radha', 'कृष्ण और राधा') },
            { left: bi('Tholu Bommalata', 'तोलू बोम्मालट्टा'), right: bi('Hanuman stories', 'हनुमान कथाएँ') },
          ],
          why: bi('Each puppet style has its favourite stories.', 'हर पुतली शैली की अपनी प्रिय कथाएँ हैं।'),
        },
      ],
    },
    {
      id: 'arts-ch19-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में रखो'),
      rounds: [
        {
          prompt: bi('Make a sock puppet.', 'मोजे की पुतली बनाओ।'),
          items: [bi('Wear a sock on your hand', 'मोजा हाथ में पहनो'), bi('Tie the four fingers with a band', 'चारों अँगुलियाँ रबर बैंड से बाँधो'), bi('Add eyes, tongue and hair', 'आँख, जीभ और बाल जोड़ो'), bi('Give it a name and a mood', 'नाम और भाव दो')],
          why: bi('First wear the sock, then fix it, then decorate.', 'पहले मोजा पहनो, फिर बाँधो, फिर सजाओ।'),
        },
        {
          prompt: bi('Make a finger puppet.', 'अँगुली की पुतली बनाओ।'),
          items: [bi('Fold paper into a cup', 'कागज मोड़कर कप बनाओ'), bi('Cut it and glue it', 'काटो और गोंद लगाओ'), bi('Wear it on a finger', 'अँगुली पर पहनो'), bi('Draw face, hands and feet', 'चेहरा, हाथ और पैर बनाओ')],
          why: bi('The cup is made first, then worn and drawn on.', 'पहले कप बनता है, फिर पहना और सजाया जाता है।'),
        },
        {
          prompt: bi('Make a rod puppet show.', 'छड़ पुतली प्रदर्शन तैयार करो।'),
          items: [bi('Draw and cut the characters', 'पात्रों के चित्र बनाओ और काटो'), bi('Glue each picture on a stick', 'हर चित्र छड़ पर चिपकाओ'), bi('Make the show frame', 'प्रदर्शन चौखट बनाओ'), bi('Perform the story', 'कहानी प्रस्तुत करो')],
          why: bi('Make the puppets, then the frame, then perform.', 'पहले पुतलियाँ, फिर चौखट, फिर प्रस्तुति।'),
        },
        {
          prompt: bi('Set up a shadow puppet show.', 'छाया पुतली प्रदर्शन तैयार करो।'),
          items: [bi('Fix a white cloth on the frame', 'चौखट पर सफेद कपड़ा लगाओ'), bi('Keep a torch steady behind it', 'पीछे टॉर्च स्थिर रखो'), bi('Hold the puppet near the cloth', 'पुतली को कपड़े के पास पकड़ो'), bi('The audience sees the shadow', 'दर्शक छाया देखते हैं')],
          why: bi('Cloth first, then light, then the puppet makes the shadow.', 'पहले कपड़ा, फिर प्रकाश, फिर पुतली से छाया बनती है।'),
        },
        {
          prompt: bi('Work as a group.', 'समूह में काम करो।'),
          items: [bi('Make a group of 5 or 6 children', '5 या 6 बच्चों का समूह बनाओ'), bi('Choose a story with 3 or 4 characters', '3 या 4 पात्रों की कहानी चुनो'), bi('Write the script', 'कथानक लिखो'), bi('Make the puppets together', 'मिलकर पुतलियाँ बनाओ')],
          why: bi('A group forms first and then plans the story.', 'पहले समूह बनता है, फिर कहानी की योजना।'),
        },
      ],
    },
    {
      id: 'arts-ch19-sort',
      kind: 'sort',
      title: bi('Sort the ideas', 'विचारों को बाँटो'),
      rounds: [
        {
          prompt: bi('Worn on the hand or held on a stick?', 'हाथ में पहनी जाती है या छड़ पर पकड़ी जाती है?'),
          bins: [bi('Worn on the hand', 'हाथ में पहनी'), bi('Held on a stick', 'छड़ पर पकड़ी')],
          items: [
            { text: bi('Finger puppet', 'अँगुली की पुतली'), bin: 0 },
            { text: bi('Sock puppet', 'मोजे की पुतली'), bin: 0 },
            { text: bi('Glove puppet', 'दस्ताने की पुतली'), bin: 0 },
            { text: bi('Rod puppet', 'छड़ पुतली'), bin: 1 },
            { text: bi('Ravana Chhaya', 'रावण छाया'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which state do these puppets come from?', 'ये पुतलियाँ किस राज्य की हैं?'),
          bins: [bi('Odisha', 'ओडिशा'), bi('Kerala', 'केरल')],
          items: [
            { text: bi('Sakhi Kundhei', 'सखी कुन्ढेई'), bin: 0 },
            { text: bi('Sakhi Nach', 'सखी नाच'), bin: 0 },
            { text: bi('Ravana Chhaya', 'रावण छाया'), bin: 0 },
            { text: bi('Pavakathakali', 'पावकथकली'), bin: 1 },
            { text: bi('Pavakoothu', 'पावकूथू'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does it show in a shadow?', 'क्या यह छाया में दिखता है?'),
          bins: [bi('Shows', 'दिखता है'), bi('Does not show', 'नहीं दिखता')],
          items: [
            { text: bi('The outline shape', 'बाहरी रूपरेखा'), bin: 0 },
            { text: bi('The size', 'आकार'), bin: 0 },
            { text: bi('The colours', 'रंग'), bin: 1 },
            { text: bi('Face details', 'चेहरे की बारीकियाँ'), bin: 1 },
          ],
          why: bi('Only the outline shows, so the shape must tell who the character is.', 'केवल रूपरेखा दिखती है, इसलिए आकृति से पात्र पहचाना जाए।'),
        },
        {
          prompt: bi('Which voice fits?', 'कौन-सी आवाज़ उचित है?'),
          bins: [bi('Happy, high voice', 'खुशी भरी ऊँची आवाज़'), bi('Slow, low voice', 'धीमी, नीची आवाज़')],
          items: [
            { text: bi('A happy character', 'खुश पात्र'), bin: 0 },
            { text: bi('Good news', 'अच्छी खबर'), bin: 0 },
            { text: bi('A scary tale', 'डरावनी कहानी'), bin: 1 },
            { text: bi('A mysterious part', 'रहस्यमय भाग'), bin: 1 },
            { text: bi('An old man', 'बूढ़ा आदमी'), bin: 1 },
          ],
        },
        {
          prompt: bi('What does each show need?', 'हर प्रदर्शन के लिए क्या चाहिए?'),
          bins: [bi('Shadow show', 'छाया प्रदर्शन'), bi('Sock puppet', 'मोजे की पुतली')],
          items: [
            { text: bi('A torch', 'टॉर्च'), bin: 0 },
            { text: bi('A white cloth', 'सफेद कपड़ा'), bin: 0 },
            { text: bi('One steady light', 'एक स्थिर प्रकाश'), bin: 0 },
            { text: bi('A sock', 'मोजा'), bin: 1 },
            { text: bi('A rubber band', 'रबर बैंड'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'arts-ch19-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The ___ moves the puppet.', '___ पुतली को चलाता है।'),
          options: [bi('puppeteer', 'पुतली कलाकार'), bi('audience', 'दर्शक'), bi('screen', 'पर्दा')],
          answer: 0,
          why: bi('The puppeteer moves the puppet.', 'पुतली कलाकार पुतली को चलाता है।'),
        },
        {
          sentence: bi('A shadow show needs one sharp ___ , such as a torch.', 'छाया प्रदर्शन के लिए टॉर्च जैसा एक तेज ___ चाहिए।'),
          options: [bi('light', 'प्रकाश'), bi('sound', 'ध्वनि'), bi('colour', 'रंग')],
          answer: 0,
          why: bi('A single sharp light makes a clear shadow.', 'एक तेज प्रकाश साफ छाया बनाता है।'),
        },
        {
          sentence: bi('The stick of a rod puppet is at least ___ inches long.', 'छड़ पुतली की छड़ कम से कम ___ इंच लंबी हो।'),
          options: [bi('6', '6'), bi('1', '1'), bi('3', '3')],
          answer: 0,
          why: bi('The book asks for 6 inches or more.', 'पुस्तक में 6 इंच या अधिक कहा है।'),
        },
        {
          sentence: bi('The Ravana puppet is usually ___ bigger than the others.', 'रावण की पुतली आमतौर पर दूसरों से ___ बड़ी होती है।'),
          options: [bi('one foot', 'एक फुट'), bi('one inch', 'एक इंच'), bi('ten feet', 'दस फुट')],
          answer: 0,
          why: bi('It is one foot bigger than other puppets.', 'वह अन्य पुतलियों से एक फुट बड़ी होती है।'),
        },
        {
          sentence: bi('Shadow puppets in India are over ___ years old.', 'भारत में छाया पुतली ___ वर्ष से भी अधिक पुरानी है।'),
          options: [bi('2000', '2000'), bi('200', '200'), bi('20', '20')],
          answer: 0,
          why: bi('The book says over 2000 years.', 'पुस्तक के अनुसार 2000 वर्ष से भी अधिक।'),
        },
      ],
    },
  ],
};
