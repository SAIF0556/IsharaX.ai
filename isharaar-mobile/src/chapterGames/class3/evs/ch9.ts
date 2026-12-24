/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 9: Staying Healthy and Happy (स्वस्थ रहो, प्रसन्न रहो).
 * Book: Our Wondrous World, ceev109.pdf / chev109.pdf. Game ids start with `c3-evs-ch9-`.
 * Test: __tests__/chapterGames/class3/evs/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person } from '@/lineart/gen/figures';
import { monkey } from '@/lineart/gen/social/ch7-9-kit';
import { car, chessBoard, datun, soap, toothbrush } from '@/lineart/gen/class3/evs/kit';

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 9,
  topicId: 'class3.world.9',
  games: [
    {
      id: 'c3-evs-ch9-quiz',
      kind: 'quiz',
      title: bi('Healthy and happy quiz', 'स्वस्थ और प्रसन्न: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What do we use this for?', 'इसका उपयोग किसलिए करते हैं?'),
          options: [bi('Brushing teeth', 'दाँत साफ करना'), bi('Combing hair', 'बाल बनाना'), bi('Washing clothes', 'कपड़े धोना')],
          answer: 0,
          why: bi('A toothbrush cleans our teeth.', 'टूथब्रश से दाँत साफ होते हैं।'),
          scene: picture(d => glyph(d, toothbrush, { at: [160, 120], size: 90 })),
        },
        {
          question: bi('What should we wash our hands with?', 'हाथ किससे धोने चाहिए?'),
          options: [bi('Only water', 'केवल पानी'), bi('Soap and water', 'साबुन और पानी'), bi('Mud', 'मिट्टी')],
          answer: 1,
          why: bi('Soap removes dirt and germs from our hands.', 'साबुन हाथों की गंदगी और कीटाणु हटाता है।'),
          scene: picture(d => glyph(d, soap, { at: [160, 130], size: 60 })),
        },
        {
          question: bi('Dadu cleans his teeth with this. What is it?', 'दादू इससे दाँत साफ करते हैं। यह क्या है?'),
          options: [bi('A comb', 'कंघी'), bi('A pencil', 'पेंसिल'), bi('A datun', 'दातून')],
          answer: 2,
          why: bi('A datun is a twig chewed into a brush.', 'दातून एक टहनी है जिसे चबाकर ब्रश बनाते हैं।'),
          scene: picture(d => glyph(d, datun, { at: [160, 120], size: 100 })),
        },
        {
          question: bi('Why do monkeys groom each other?', 'बंदर एक-दूसरे को साफ क्यों करते हैं?'),
          options: [bi('To keep free of insects', 'कीड़ों से बचने के लिए'), bi('To get food', 'खाना पाने के लिए'), bi('To sleep', 'सोने के लिए')],
          answer: 0,
          why: bi('Grooming keeps their bodies free from insects.', 'इससे उनके शरीर पर कीड़े नहीं रहते।'),
          scene: picture(d => {
            ground(d);
            glyph(d, monkey, { at: [120, 160], size: 40 });
            glyph(d, monkey, { at: [200, 160], size: 40 });
          }),
        },
        {
          question: bi('What does Harpreet play with her grandmother?', 'हरप्रीत अपनी दादी के साथ क्या खेलती है?'),
          options: [bi('Kabaddi', 'कबड्डी'), bi('Chess', 'शतरंज'), bi('Football', 'फुटबॉल')],
          answer: 1,
          why: bi('Her knees hurt, but she loves to play chess.', 'घुटनों में दर्द है, पर उन्हें शतरंज खेलना पसंद है।'),
          scene: picture(d => glyph(d, chessBoard, { at: [160, 120], size: 60 })),
        },
        {
          question: bi('A stranger says "Get in the car." What do you do?', 'अनजान व्यक्ति कहे "गाड़ी में बैठो।" तुम क्या करोगे?'),
          options: [bi('Say no and stay away', 'मना करो, दूर रहो'), bi('Get in the car', 'गाड़ी में बैठो'), bi('Take a sweet', 'मिठाई ले लो')],
          answer: 0,
          why: bi('Never go with a stranger; say no.', 'अनजान के साथ कभी मत जाओ; मना कर दो।'),
          scene: picture(d => {
            ground(d);
            glyph(d, car, { at: [100, 196], size: 50, standing: true });
            person(d, { at: [240, 196], look: 'girl', height: 84, facing: 'left' });
          }),
        },
        {
          question: bi('After running fast, what happens?', 'तेज दौड़ने के बाद क्या होता है?'),
          options: [bi('We feel cold', 'ठंड लगती है'), bi('We fall asleep', 'नींद आती है'), bi('We breathe faster', 'साँस तेज चलती है')],
          answer: 2,
          why: bi('Exercise makes us breathe faster and deeper.', 'व्यायाम से साँस तेज और गहरी चलती है।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [160, 196], look: 'boy', height: 96, pose: 'run' });
          }),
        },
      ],
    },
    {
      id: 'c3-evs-ch9-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Is it safe to play here?', 'क्या यहाँ खेलना सुरक्षित है?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Unsafe', 'असुरक्षित')],
          items: [
            { text: bi('A park', 'पार्क'), bin: 0 },
            { text: bi('A schoolground', 'विद्यालय का मैदान'), bin: 0 },
            { text: bi('A busy road', 'भीड़-भाड़ वाली सड़क'), bin: 1 },
            { text: bi('A roof without railings', 'बिना रेलिंग की छत'), bin: 1 },
            { text: bi('A construction site', 'निर्माण की जगह'), bin: 1 },
          ],
          why: bi('Parks and schoolgrounds are safe; roads, open roofs and building sites are not.', 'पार्क और मैदान सुरक्षित हैं; सड़क, खुली छत और निर्माण की जगह नहीं।'),
        },
        {
          prompt: bi('Healthy habit or not?', 'अच्छी आदत या नहीं?'),
          bins: [bi('Healthy habit', 'अच्छी आदत'), bi('Not healthy', 'अच्छी नहीं')],
          items: [
            { text: bi('Brush teeth twice a day', 'दिन में दो बार ब्रश'), bin: 0 },
            { text: bi('Wash hands with soap', 'साबुन से हाथ धोना'), bin: 0 },
            { text: bi('Play outside', 'बाहर खेलना'), bin: 0 },
            { text: bi('Sleep only 3 hours', 'केवल 3 घंटे सोना'), bin: 1 },
            { text: bi('Eat with dirty hands', 'गंदे हाथों से खाना'), bin: 1 },
            { text: bi('Never trim nails', 'नाखून कभी न काटना'), bin: 1 },
          ],
          why: bi('Clean habits, play and enough sleep keep us healthy.', 'सफाई, खेल और पूरी नींद हमें स्वस्थ रखते हैं।'),
        },
        {
          prompt: bi('What to say to a stranger?', 'अनजान व्यक्ति से क्या कहें?'),
          bins: [bi('Good answer', 'सही जवाब'), bi('Not safe', 'सुरक्षित नहीं')],
          items: [
            { text: bi('No, thank you', 'नहीं, धन्यवाद'), bin: 0 },
            { text: bi('No, I do not know you', 'नहीं, मैं आपको नहीं जानता'), bin: 0 },
            { text: bi('I know my way home', 'मुझे घर का रास्ता पता है'), bin: 0 },
            { text: bi('Yes, give me sweets', 'हाँ, मिठाई दो'), bin: 1 },
            { text: bi('Yes, I will come with you', 'हाँ, मैं आपके साथ चलूँगा'), bin: 1 },
          ],
          why: bi('We do not talk to or go with strangers.', 'हम अनजान लोगों से बात नहीं करते, उनके साथ नहीं जाते।'),
        },
        {
          prompt: bi('Outdoor game or indoor game?', 'बाहर का खेल या अंदर का?'),
          bins: [bi('Outdoor', 'बाहर'), bi('Indoor', 'अंदर')],
          items: [
            { text: bi('Football', 'फुटबॉल'), bin: 0 },
            { text: bi('Kabaddi', 'कबड्डी'), bin: 0 },
            { text: bi('Kho-kho', 'खो-खो'), bin: 0 },
            { text: bi('Cricket', 'क्रिकेट'), bin: 0 },
            { text: bi('Chess', 'शतरंज'), bin: 1 },
          ],
          why: bi('Football, kabaddi, kho-kho and cricket need open ground; chess is played sitting down.', 'फुटबॉल, कबड्डी, खो-खो, क्रिकेट मैदान में; शतरंज बैठकर खेलते हैं।'),
        },
        {
          prompt: bi('Used for the home cleaner or not?', 'घर के क्लीनर में डलता है या नहीं?'),
          bins: [bi('Goes in', 'डलता है'), bi('Does not', 'नहीं डलता')],
          items: [
            { text: bi('Orange peels', 'संतरे के छिलके'), bin: 0 },
            { text: bi('Lemon peels', 'नींबू के छिलके'), bin: 0 },
            { text: bi('Cloves', 'लौंग'), bin: 0 },
            { text: bi('White vinegar', 'सफेद सिरका'), bin: 0 },
            { text: bi('Milk', 'दूध'), bin: 1 },
            { text: bi('Sugar', 'चीनी'), bin: 1 },
          ],
          why: bi('The cleaner is made with peels, cloves or bay leaves and vinegar.', 'क्लीनर छिलकों, लौंग या तेजपत्ते और सिरके से बनता है।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch9-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the move with the animal.', 'हरकत को जानवर से मिलाओ।'),
          pairs: [
            { left: bi('Walk', 'चलो'), right: bi('Like a duck', 'बत्तख की तरह') },
            { left: bi('Jump', 'फुदको'), right: bi('Like a frog', 'मेंढक की तरह') },
            { left: bi('Run', 'दौड़ो'), right: bi('Like a cat', 'बिल्ली की तरह') },
          ],
        },
        {
          prompt: bi("Match the activity with Moyna's hours.", 'काम को मोयना के घंटों से मिलाओ।'),
          pairs: [
            { left: bi('Sleeping', 'सोना'), right: bi('8 hours', '8 घंटे') },
            { left: bi('Studying', 'पढ़ाई'), right: bi('6 hours', '6 घंटे') },
            { left: bi('Watching TV', 'टीवी देखना'), right: bi('1 hour', '1 घंटा') },
            { left: bi('Playing outside', 'बाहर खेलना'), right: bi('2 hours', '2 घंटे') },
          ],
        },
        {
          prompt: bi('Match the thing with what it cleans.', 'चीज़ को उससे मिलाओ जो वह साफ करती है।'),
          pairs: [
            { left: bi('Toothbrush', 'टूथब्रश'), right: bi('Teeth', 'दाँत') },
            { left: bi('Comb', 'कंघी'), right: bi('Hair', 'बाल') },
            { left: bi('Soap', 'साबुन'), right: bi('Hands', 'हाथ') },
            { left: bi('Peel cleaner', 'छिलकों का क्लीनर'), right: bi('Floors', 'फर्श') },
          ],
        },
        {
          prompt: bi('Match the animal with how it keeps clean.', 'जानवर को उसकी सफाई के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Monkeys', 'बंदर'), right: bi('Groom each other', 'एक-दूसरे को साफ करते हैं') },
            { left: bi('Birds', 'पक्षी'), right: bi('Clean feathers with beaks', 'चोंच से पंख साफ') },
            { left: bi('Children', 'बच्चे'), right: bi('Shower with soap', 'साबुन से नहाते हैं') },
          ],
        },
        {
          prompt: bi('Match the twig with the story.', 'दातून को कहानी से मिलाओ।'),
          pairs: [
            { left: bi('Neem twig', 'नीम की दातून'), right: bi('Too bitter for Moyna', 'मोयना को बहुत कड़वी') },
            { left: bi('Babool twig', 'बबूल की दातून'), right: bi('Tasted better', 'स्वाद ठीक') },
            { left: bi('A fresh twig', 'ताजी टहनी'), right: bi('Dadu gets one daily', 'दादू रोज लेते हैं') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch9-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make the home cleaner. Put it in order.', 'घर का क्लीनर बनाओ। क्रम लगाओ।'), items: [bi('Fill a jar with peels', 'डिब्बे में छिलके भरो'), bi('Pour in white vinegar', 'सफेद सिरका डालो'), bi('Close the lid', 'ढक्कन बंद करो'), bi('Keep it in the sun 2 weeks', '2 हफ्ते धूप में रखो'), bi('Strain the liquid', 'घोल छान लो')] },
        { prompt: bi('Clean the floor. Put it in order.', 'फर्श साफ करो। क्रम लगाओ।'), items: [bi('Take a bucket of water', 'एक बाल्टी पानी लो'), bi('Add one cup of cleaner', 'एक प्याला क्लीनर डालो'), bi('Mix it', 'मिलाओ'), bi('Wipe the floor', 'फर्श पोंछो')] },
        { prompt: bi('A day: put it in order.', 'दिन का क्रम लगाओ।'), items: [bi('Wake up', 'उठो'), bi('Brush your teeth', 'दाँत साफ करो'), bi('Go to school', 'स्कूल जाओ'), bi('Brush before bed', 'सोने से पहले ब्रश करो'), bi('Sleep', 'सो जाओ')] },
        { prompt: bi("Dadu's datun: put it in order.", 'दादू की दातून: क्रम लगाओ।'), items: [bi('Get a fresh twig', 'ताजी टहनी लो'), bi('Chew one end', 'एक सिरा चबाओ'), bi('It becomes a brush', 'वह ब्रश बन जाता है'), bi('Clean your teeth', 'दाँत साफ करो')] },
        { prompt: bi("Moyna's day: most hours to fewest.", 'मोयना का दिन: सबसे ज्यादा से सबसे कम घंटे।'), items: [bi('Sleeping: 8', 'सोना: 8'), bi('Studying: 6', 'पढ़ाई: 6'), bi('Playing: 2', 'खेलना: 2'), bi('Watching TV: 1', 'टीवी: 1')] },
      ],
    },
    {
      id: 'c3-evs-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('We should drink 6 to 8 glasses of water a day.', 'हमें दिन में 6 से 8 गिलास पानी पीना चाहिए।'), isTrue: true, why: bi('The daily routine says 6–8 glasses of water.', 'दिनचर्या में 6–8 गिलास पानी लिखा है।') },
        { statement: bi('We need to brush our teeth only once a week.', 'हमें हफ्ते में केवल एक बार ब्रश करना चाहिए।'), isTrue: false, why: bi('We brush twice every day: morning and night.', 'हम रोज दो बार ब्रश करते हैं: सुबह और रात।') },
        { statement: bi('Moyna found the neem twig too bitter.', 'मोयना को नीम की दातून बहुत कड़वी लगी।'), isTrue: true, why: bi('She liked the babool twig better.', 'उसे बबूल की दातून ज्यादा ठीक लगी।') },
        { statement: bi('Exercise makes the heart work harder and better.', 'व्यायाम से दिल ज्यादा और बेहतर काम करता है।'), isTrue: true, why: bi('Exercise is good for the body.', 'व्यायाम शरीर के लिए अच्छा है।') },
        { statement: bi('A busy road is a safe place to play.', 'भीड़-भाड़ वाली सड़क खेलने की सुरक्षित जगह है।'), isTrue: false, why: bi('A busy road is unsafe; play in a park or schoolground.', 'सड़क असुरक्षित है; पार्क या मैदान में खेलो।') },
        { statement: bi('We should go with a stranger who offers sweets.', 'मिठाई देने वाले अनजान के साथ जाना चाहिए।'), isTrue: false, why: bi('Say "No, thank you" and do not go with strangers.', '"नहीं, धन्यवाद" कहो और अनजान के साथ मत जाओ।') },
        { statement: bi("All of Moyna's hours add up to 24.", 'मोयना के सारे घंटे जोड़कर 24 होते हैं।'), isTrue: true, why: bi('8 + 2 + 6 + 2 + 2 + 1 + 1 + 2 = 24 hours in a day.', '8 + 2 + 6 + 2 + 2 + 1 + 1 + 2 = 24 घंटे।') },
      ],
    },
    {
      id: 'c3-evs-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('We should sleep for at least ___ hours.', 'हमें कम से कम ___ घंटे सोना चाहिए।'), options: [bi('8', '8'), bi('2', '2'), bi('4', '4')], answer: 0, why: bi('The book says sleep well for at least 8 hours.', 'किताब कहती है कम से कम 8 घंटे अच्छी नींद लो।') },
        { sentence: bi('After you use the ___, always clean your hands with soap.', '___ के बाद हर बार हाथों पर साबुन लगाओ।'), options: [bi('television', 'टीवी देखने'), bi('toilet', 'शौचालय'), bi('swing', 'झूले')], answer: 1, why: bi('Germs from the toilet and from outside stick to our hands.', 'शौचालय और बाहर के कीटाणु हाथों पर लग जाते हैं।') },
        { sentence: bi('Birds clean their feathers with their ___.', 'पक्षी अपने पंख अपनी ___ से साफ करते हैं।'), options: [bi('feet', 'टाँगों'), bi('tails', 'पूँछ'), bi('beaks', 'चोंच')], answer: 2, why: bi('Birds use their beaks to clean their feathers.', 'पक्षी चोंच से पंख साफ करते हैं।') },
        { sentence: bi('The jar of peels stays in the sun for about ___ weeks.', 'छिलकों का डिब्बा लगभग ___ हफ्ते धूप में रहता है।'), options: [bi('2', '2'), bi('10', '10'), bi('20', '20')], answer: 0, why: bi('After about two weeks you strain it.', 'लगभग दो हफ्ते बाद छान लेते हैं।') },
        { sentence: bi("Harpreet's grandmother says the mind and ___ should be active.", 'दादी कहती हैं कि मन और ___ दोनों सक्रिय रहने चाहिए।'), options: [bi('body', 'शरीर'), bi('bag', 'बस्ता'), bi('house', 'घर')], answer: 0, why: bi('She walks a little and plays chess to stay active.', 'वे थोड़ा चलती हैं और शतरंज खेलती हैं।') },
        { sentence: bi('A day has ___ hours.', 'एक दिन में ___ घंटे होते हैं।'), options: [bi('12', '12'), bi('24', '24'), bi('8', '8')], answer: 1, why: bi("Moyna's circle has 24 slices, one for each hour.", 'मोयना के गोले में 24 टुकड़े हैं, हर घंटे का एक।') },
      ],
    },
  ],
};
