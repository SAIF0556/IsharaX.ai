/**
 * Chapter games for Class 3 Physical Education, chapter 6: Yoga for Daily Life (दैनिक जीवन के लिए योग).
 * Book: Khel Yoga, ceky106.pdf / chky106.pdf. Game ids start with `c3-physical-ch6-`.
 * Test: __tests__/chapterGames/class3/physical/ch6.test.ts.
 *
 * The games test being happy, healthy and kind; the eight parts of Ashtanga Yoga; Ahimsa and the story of
 * Siddhartha; Shaucha and the story of Asha and the laddoos; washing hands; and good daily habits.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, ground, person, thing } from '@/lineart/gen/figures';
import { badge, ball, kid, paperBall } from '@/lineart/gen/class3/physical/kit';
import { ASHTANGA, CH6_POSES } from '@/lineart/lessons/class3/physical/ch6';

const P = CH6_POSES;

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 3,
  subject: 'physical',
  chapter: 6,
  topicId: 'class3.physical.6',
  games: [
    {
      id: 'c3-physical-ch6-quiz',
      kind: 'quiz',
      title: bi('Yoga for daily life quiz', 'दैनिक जीवन के लिए योग: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which of these keeps you healthy?', 'इनमें से क्या तुम्हें स्वस्थ रखता है?'),
          options: [bi('Playing outside every day', 'रोज़ बाहर खेलना'), bi('Sitting all day', 'दिन भर बैठे रहना'), bi('Sleeping very late', 'बहुत देर से सोना')],
          answer: 0,
          why: bi('Daily play, good food and good sleep keep us healthy.', 'रोज़ खेल, अच्छा भोजन और अच्छी नींद हमें स्वस्थ रखते हैं।'),
          scene: picture(d => {
            ground(d);
            kid(d, 100, P.run, { height: 110 });
            ball(d, [200, 188], 8);
          }),
        },
        {
          question: bi('A friend gives you a book. What do you say?', 'कोई मित्र तुम्हें किताब देता है। तुम क्या कहोगे?'),
          options: [bi('Thank you!', 'धन्यवाद!'), bi('Nothing', 'कुछ नहीं'), bi('Go away', 'चले जाओ')],
          answer: 0,
          why: bi('Saying thank you is a kind habit that makes others happy.', 'धन्यवाद कहना एक अच्छी आदत है जिससे दूसरे खुश होते हैं।'),
          scene: picture(d => {
            ground(d);
            kid(d, 110, P.give, { height: 108 });
            kid(d, 210, P.give, { height: 104, look: 'girl', facing: 'left' });
            thing(d, 'book', { at: [160, 118], size: 12 });
          }),
        },
        {
          question: bi('How many parts does Ashtanga Yoga have?', 'अष्टांग योग के कितने अंग हैं?'),
          options: [bi(String(ASHTANGA.length), String(ASHTANGA.length)), bi('2', '2'), bi('5', '5')],
          answer: 0,
          why: bi('Ashtanga means eight parts, from Yama to Samadhi.', 'अष्टांग मतलब आठ अंग, यम से समाधि तक।'),
          scene: picture(d => {
            ASHTANGA.forEach((_, i) => {
              const x = 30 + i * 34;
              const y = 196 - (i + 1) * 18;
              d.path([[x, y + 18], [x, y], [x + 34, y]], { stroke: 2.5 });
              badge(d, [x + 17, y - 14], '?');
            });
            d.line([30, 196], [302, 196], { stroke: 2.5 });
          }),
        },
        {
          question: bi('You see a hurt bird. What would Siddhartha do?', 'तुम्हें एक घायल पक्षी दिखता है। सिद्धार्थ क्या करते?'),
          options: [bi('Care for it until it is well', 'ठीक होने तक देखभाल'), bi('Walk past it', 'आगे निकल जाना'), bi('Throw stones at it', 'उस पर पत्थर फेंकना')],
          answer: 0,
          why: bi('Being kind to birds and animals is Ahimsa.', 'पशु-पक्षियों पर दया करना अहिंसा है।'),
          scene: picture(d => {
            ground(d);
            kid(d, 120, P.kneel, { height: 104 });
            animal(d, 'bird', { at: [200, 196], scale: 0.8, facing: 'left' });
          }),
        },
        {
          question: bi('Asha wants to eat a laddoo. What must she do first?', 'आशा लड्डू खाना चाहती है। पहले उसे क्या करना चाहिए?'),
          options: [bi('Wash her hands', 'हाथ धोना'), bi('Run around', 'इधर-उधर दौड़ना'), bi('Play in the mud', 'मिट्टी में खेलना')],
          answer: 0,
          why: bi('Clean hands keep dirt out of our food.', 'साफ़ हाथ भोजन को गंदगी से बचाते हैं।'),
          scene: picture(d => {
            ground(d);
            kid(d, 150, P.mouth, { height: 110, look: 'girl' });
            d.circle([164, 104], 6, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2 });
          }),
        },
        {
          question: bi('Where does this paper go?', 'यह कागज़ कहाँ जाएगा?'),
          options: [bi('In the dustbin', 'कूड़ेदान में'), bi('On the floor', 'ज़मीन पर'), bi('Under the desk', 'मेज़ के नीचे')],
          answer: 0,
          why: bi('Keeping our surroundings clean is part of Shaucha.', 'आस-पास साफ़ रखना शौच का हिस्सा है।'),
          scene: picture(d => {
            ground(d);
            person(d, { at: [120, 196], pose: 'hold', height: 110 });
            paperBall(d, [170, 128], 7);
            d.poly([[202, 150], [238, 150], [234, 196], [206, 196]], { stroke: 2.5 });
            d.line([198, 146], [242, 146], { stroke: 3 });
          }),
        },
      ],
    },
    {
      id: 'c3-physical-ch6-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        {
          prompt: bi("Siddhartha's story: put it in order.", 'सिद्धार्थ की कहानी: क्रम में लगाओ।'),
          items: [bi('An arrow hits a swan', 'एक हंस को तीर लगता है'), bi('Siddhartha runs to help', 'सिद्धार्थ मदद को दौड़ते हैं'), bi('He cares for it for days', 'कई दिन देखभाल करते हैं'), bi('The swan flies home', 'हंस घर उड़ जाता है')],
          why: bi('Hurt, help, care, and then freedom.', 'चोट, मदद, देखभाल, और फिर आज़ादी।'),
        },
        {
          prompt: bi("Asha's story: put it in order.", 'आशा की कहानी: क्रम में लगाओ।'),
          items: [bi('Mother buys laddoos at the fair', 'माँ मेले में लड्डू खरीदती हैं'), bi('Mother says: wash hands first', 'माँ कहती हैं: पहले हाथ धोना'), bi('Asha eats with dirty hands', 'आशा गंदे हाथों से खाती है'), bi('Next day: a stomach ache', 'अगले दिन: पेट दर्द')],
          why: bi('Asha forgot the advice, and learned why it matters.', 'आशा सलाह भूल गई, और समझ गई कि वह क्यों ज़रूरी है।'),
        },
        {
          prompt: bi('Washing hands: put it in order.', 'हाथ धोना: क्रम में लगाओ।'),
          items: [bi('Wet your hands', 'हाथ गीले करो'), bi('Rub them with soap', 'साबुन से मलो'), bi('Rinse with clean water', 'साफ़ पानी से धोओ'), bi('Dry with a clean cloth', 'साफ़ कपड़े से सुखाओ')],
          why: bi('Wet, soap, rinse, dry.', 'गीला, साबुन, धोना, सुखाना।'),
        },
        {
          prompt: bi('The first parts of Ashtanga Yoga: put them in order.', 'अष्टांग योग के पहले अंग: क्रम में लगाओ।'),
          items: ASHTANGA.slice(0, 4).map(p => bi(p.en, p.hi)),
          why: bi('Yama and Niyama come first, then Asana and Pranayama.', 'पहले यम और नियम, फिर आसन और प्राणायाम।'),
        },
        {
          prompt: bi('The last parts of Ashtanga Yoga: put them in order.', 'अष्टांग योग के अंतिम अंग: क्रम में लगाओ।'),
          items: ASHTANGA.slice(4).map(p => bi(p.en, p.hi)),
          why: bi('Pratyahara, Dharana, Dhyana and then Samadhi end the eight.', 'प्रत्याहार, धारणा, ध्यान और फिर समाधि से आठ पूरे होते हैं।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: daily yoga', 'सही या गलत: दैनिक योग'),
      rounds: [
        { statement: bi('Ashtanga Yoga has eight parts.', 'अष्टांग योग के आठ अंग हैं।'), isTrue: true, why: bi('Ashta means eight.', 'अष्ट मतलब आठ।') },
        { statement: bi('Yama means good habits and Niyama means good behaviour.', 'यम मतलब अच्छी आदतें और नियम मतलब अच्छा व्यवहार।'), isTrue: false, why: bi('It is the other way round: Yama is behaviour, Niyama is habits.', 'उल्टा है: यम व्यवहार है, नियम आदतें।') },
        { statement: bi('Ahimsa means not hurting others, even in our thoughts.', 'अहिंसा मतलब दूसरों को चोट न पहुँचाना, सोच में भी।'), isTrue: true, why: bi('No hurting by what we do, say or think.', 'काम, बात या सोच से चोट नहीं।') },
        { statement: bi('Shaucha is only about a clean body.', 'शौच केवल साफ़ शरीर के बारे में है।'), isTrue: false, why: bi('Shaucha means a clean body, mind and surroundings.', 'शौच मतलब साफ़ शरीर, मन और आस-पास।') },
        { statement: bi('Devadatta was the kind prince in the story.', 'कहानी में देवदत्त दयालु राजकुमार थे।'), isTrue: false, why: bi('Siddhartha was kind; Devadatta hurt the swan.', 'सिद्धार्थ दयालु थे; देवदत्त ने हंस को चोट पहुँचाई।') },
        { statement: bi('Watching TV just before sleep is a good habit.', 'सोने से ठीक पहले टीवी देखना अच्छी आदत है।'), isTrue: false, why: bi('Read or look at a story book, then sleep early.', 'कहानी की किताब पढ़ो या देखो, फिर जल्दी सो जाओ।') },
        { statement: bi('Good habits grow stronger when we do them every day.', 'रोज़ करने से अच्छी आदतें पक्की होती हैं।'), isTrue: true, why: bi('Like water slowly shaping a stone, daily practice makes a habit stay.', 'जैसे पानी धीरे-धीरे पत्थर को आकार देता है, रोज़ के अभ्यास से आदत टिकती है।') },
      ],
    },
    {
      id: 'c3-physical-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Yama', 'यम'), right: bi('Good behaviour', 'अच्छा व्यवहार') },
            { left: bi('Niyama', 'नियम'), right: bi('Good habits', 'अच्छी आदतें') },
            { left: bi('Ahimsa', 'अहिंसा'), right: bi('Not hurting others', 'किसी को चोट नहीं') },
            { left: bi('Shaucha', 'शौच'), right: bi('Keeping clean', 'स्वच्छ रहना') },
          ],
          why: bi('Class 3 learns one Yama, Ahimsa, and one Niyama, Shaucha.', 'कक्षा 3 में एक यम, अहिंसा, और एक नियम, शौच, सीखते हैं।'),
        },
        {
          prompt: bi('Match each person in the stories.', 'कहानियों के हर पात्र को मिलाओ।'),
          pairs: [
            { left: bi('Siddhartha', 'सिद्धार्थ'), right: bi('Gentle and kind', 'कोमल और दयालु') },
            { left: bi('Devadatta', 'देवदत्त'), right: bi('Hurt the swan', 'हंस को चोट पहुँचाई') },
            { left: bi('Asha', 'आशा'), right: bi('Loved sweets', 'मिठाई पसंद थी') },
            { left: bi("Asha's mother", 'आशा की माँ'), right: bi('Said: wash hands first', 'कहा: पहले हाथ धोना') },
          ],
          why: bi('Each story shows a Yama or a Niyama.', 'हर कहानी एक यम या नियम दिखाती है।'),
        },
        {
          prompt: bi('Match each number with its part of Yoga.', 'हर संख्या को योग के अंग से मिलाओ।'),
          pairs: ASHTANGA.slice(0, 4).map((p, i) => ({ left: bi(String(i + 1), String(i + 1)), right: bi(p.en, p.hi) })),
          why: bi('Yama is first and Niyama second; Asana and Pranayama follow.', 'यम पहला और नियम दूसरा; फिर आसन और प्राणायाम।'),
        },
        {
          prompt: bi('Match each clean habit with what it keeps clean.', 'हर स्वच्छ आदत को मिलाओ कि वह क्या साफ़ रखती है।'),
          pairs: [
            { left: bi('Take a bath', 'नहाना'), right: bi('Body', 'शरीर') },
            { left: bi('Speak kind words', 'मीठा बोलना'), right: bi('Mind', 'मन') },
            { left: bi('Use the dustbin', 'कूड़ेदान का प्रयोग'), right: bi('Surroundings', 'आस-पास') },
          ],
          why: bi('Shaucha has three parts: body, mind and surroundings.', 'शौच के तीन भाग: शरीर, मन और आस-पास।'),
        },
        {
          prompt: bi('Match each moment with a kind act.', 'हर मौके को दयालु काम से मिलाओ।'),
          pairs: [
            { left: bi('An elder has a heavy bag', 'बड़े के पास भारी थैला'), right: bi('Help carry it', 'उठाने में मदद') },
            { left: bi('A friend falls down', 'मित्र गिर जाता है'), right: bi('Help them up', 'उठने में मदद') },
            { left: bi('Someone helps you', 'कोई तुम्हारी मदद करता है'), right: bi('Say thank you', 'धन्यवाद कहो') },
            { left: bi('Birds look thirsty', 'पक्षी प्यासे हैं'), right: bi('Put out water', 'पानी रखो') },
          ],
          why: bi('Small kind acts make others happy.', 'छोटे दयालु काम दूसरों को खुश करते हैं।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch6-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      rounds: [
        {
          prompt: bi('Healthy habit or not healthy?', 'स्वस्थ आदत है या नहीं?'),
          bins: [bi('Healthy', 'स्वस्थ'), bi('Not healthy', 'स्वस्थ नहीं')],
          items: [
            { text: bi('Home-cooked food', 'घर का बना भोजन'), bin: 0 },
            { text: bi('Playing in the park', 'पार्क में खेलना'), bin: 0 },
            { text: bi('A good night’s sleep', 'रात की अच्छी नींद'), bin: 0 },
            { text: bi('Wasting food', 'भोजन बर्बाद करना'), bin: 1 },
            { text: bi('TV until late', 'देर रात तक टीवी'), bin: 1 },
            { text: bi('Eating with dirty hands', 'गंदे हाथों से खाना'), bin: 1 },
          ],
          why: bi('Good food, play, sleep and clean hands keep us well.', 'अच्छा भोजन, खेल, नींद और साफ़ हाथ हमें ठीक रखते हैं।'),
        },
        {
          prompt: bi('Kind or unkind?', 'दयालु या निर्दयी?'),
          bins: [bi('Kind', 'दयालु'), bi('Unkind', 'निर्दयी')],
          items: [
            { text: bi('Feeding birds', 'पक्षियों को दाना'), bin: 0 },
            { text: bi('Sharing with siblings', 'भाई-बहनों से बाँटना'), bin: 0 },
            { text: bi('Respecting elders', 'बड़ों का आदर'), bin: 0 },
            { text: bi('Hurting an animal', 'जानवर को चोट'), bin: 1 },
            { text: bi('Saying mean words', 'बुरे शब्द कहना'), bin: 1 },
            { text: bi('Laughing at a fall', 'गिरने पर हँसना'), bin: 1 },
          ],
          why: bi('Kindness to people, animals and plants is Ahimsa.', 'लोगों, पशुओं और पौधों पर दया अहिंसा है।'),
        },
        {
          prompt: bi('What does it keep clean?', 'यह क्या साफ़ रखता है?'),
          bins: [bi('Body', 'शरीर'), bi('Mind', 'मन'), bi('Surroundings', 'आस-पास')],
          items: [
            { text: bi('Brushing teeth', 'दाँत साफ़ करना'), bin: 0 },
            { text: bi('Washing hands', 'हाथ धोना'), bin: 0 },
            { text: bi('Staying calm', 'शांत रहना'), bin: 1 },
            { text: bi('Polite words', 'विनम्र शब्द'), bin: 1 },
            { text: bi('Waste in the dustbin', 'कचरा कूड़ेदान में'), bin: 2 },
            { text: bi('A tidy classroom', 'साफ़-सुथरी कक्षा'), bin: 2 },
          ],
          why: bi('Shaucha means a clean body, a clean mind and clean surroundings.', 'शौच मतलब साफ़ शरीर, साफ़ मन और साफ़ आस-पास।'),
        },
        {
          prompt: bi('Is it a Yama or a Niyama?', 'यह यम है या नियम?'),
          bins: [bi('Yama', 'यम'), bi('Niyama', 'नियम')],
          items: [
            { text: bi('Ahimsa', 'अहिंसा'), bin: 0 },
            { text: bi('Satya', 'सत्य'), bin: 0 },
            { text: bi('Asteya', 'अस्तेय'), bin: 0 },
            { text: bi('Shaucha', 'शौच'), bin: 1 },
            { text: bi('Santosha', 'संतोष'), bin: 1 },
            { text: bi('Tapas', 'तप'), bin: 1 },
          ],
          why: bi('There are five Yamas and five Niyamas; Ahimsa and Shaucha come first.', 'पाँच यम और पाँच नियम हैं; अहिंसा और शौच पहले आते हैं।'),
        },
        {
          prompt: bi('Wash your hands or not needed?', 'हाथ धोने हैं या ज़रूरी नहीं?'),
          bins: [bi('Wash hands', 'हाथ धोओ'), bi('Not needed', 'ज़रूरी नहीं')],
          items: [
            { text: bi('Before eating', 'खाने से पहले'), bin: 0 },
            { text: bi('After eating', 'खाने के बाद'), bin: 0 },
            { text: bi('After playing in mud', 'मिट्टी में खेलने के बाद'), bin: 0 },
            { text: bi('After using the toilet', 'शौचालय के बाद'), bin: 0 },
            { text: bi('After washing them', 'हाथ धोने के बाद'), bin: 1 },
          ],
          why: bi('Wash before and after food, after mud play and after the toilet.', 'खाने से पहले-बाद, मिट्टी में खेलने और शौचालय के बाद हाथ धोओ।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Ashtanga Yoga has ___ parts.', 'अष्टांग योग के ___ अंग हैं।'), options: [bi('eight', 'आठ'), bi('two', 'दो'), bi('ten', 'दस')], answer: 0, why: bi('Ashta means eight.', 'अष्ट मतलब आठ।') },
        { sentence: bi('Ahimsa means not to ___ others.', 'अहिंसा मतलब दूसरों को ___ न पहुँचाना।'), options: [bi('hurt', 'चोट'), bi('help', 'मदद'), bi('meet', 'मिलना')], answer: 0, why: bi('No hurting in what we do, say or think.', 'काम, बात या सोच से चोट नहीं।') },
        { sentence: bi('Shaucha means keeping body, mind and surroundings ___.', 'शौच मतलब शरीर, मन और आस-पास ___ रखना।'), options: [bi('clean', 'साफ़'), bi('busy', 'व्यस्त'), bi('dark', 'अँधेरा')], answer: 0, why: bi('Shaucha is about cleanliness.', 'शौच स्वच्छता के बारे में है।') },
        { sentence: bi('Siddhartha cared for the hurt ___.', 'सिद्धार्थ ने घायल ___ की देखभाल की।'), options: [bi('swan', 'हंस'), bi('dog', 'कुत्ते'), bi('horse', 'घोड़े')], answer: 0, why: bi('He looked after the swan until it could fly.', 'हंस के उड़ने लायक होने तक उन्होंने देखभाल की।') },
        { sentence: bi('Asha should have washed her ___ before eating.', 'आशा को खाने से पहले अपने ___ धोने चाहिए थे।'), options: [bi('hands', 'हाथ'), bi('shoes', 'जूते'), bi('books', 'किताबें')], answer: 0, why: bi('Hands that touch many things carry dirt.', 'बहुत सी चीज़ें छूने वाले हाथों पर गंदगी होती है।') },
        { sentence: bi('Put waste only in the ___.', 'कचरा केवल ___ में डालो।'), options: [bi('dustbin', 'कूड़ेदान'), bi('river', 'नदी'), bi('road', 'सड़क')], answer: 0, why: bi('A dustbin keeps our surroundings clean.', 'कूड़ेदान हमारे आस-पास को साफ़ रखता है।') },
      ],
    },
  ],
};
