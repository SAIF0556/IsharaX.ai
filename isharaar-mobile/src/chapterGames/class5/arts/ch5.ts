/**
 * Chapter games for Class 5 Arts, chapter 5: Spreading the Message (संदेश का प्रचार-प्रसार). Book: Bansuri,
 * eebu105.pdf / ehbu105.pdf. Game ids start with `c5-arts-ch5-`. Test: __tests__/chapterGames/class5/arts/ch5.test.ts.
 * The games test what posters are for, emphasis, the order of importance, the eight poster steps, adverts and
 * invitation cards.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, thing } from '@/lineart/gen/figures';
import { label, newspaper, smallPrint, underline } from '@/lineart/gen/class5/arts/ch1to9-kit';
import { EMPHASIS_WAYS, POSTER_STEPS, POSTER_TOPICS, RANGU_POSTER } from '@/lineart/lessons/class5/arts/ch5';

const emphasis = bi('Emphasis', 'प्रमुखता');
const order = bi('Order of importance', 'प्राथमिकता क्रम');

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 5,
  topicId: 'class5.arts.5',
  games: [
    {
      id: 'c5-arts-ch5-poster-quiz',
      kind: 'quiz',
      title: bi('Read the poster', 'पोस्टर पढ़ो'),
      intro: bi('Look at each poster. Choose the right answer.', 'हर पोस्टर देखो। सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What do you notice first on this poster?', 'इस पोस्टर में सबसे पहले क्या दिखता है?'),
          options: [bi('The big drop', 'बड़ी बूँद'), bi('The small lines', 'छोटी रेखाएँ'), bi('The edge', 'किनारा')],
          answer: 0,
          why: bi('The drop is the biggest part, so it gets your eye first.', 'बूँद सबसे बड़ा भाग है, इसलिए पहले दिखती है।'),
          scene: picture(d => {
            d.rect([90, 10], [230, 230], { stroke: 2.5, at: 0 });
            thing(d, 'drop', { at: [160, 92], size: 56, start: 0.3 });
            smallPrint(d, 104, 216, 196, 3, { at: 0.8 });
          }),
        },
        {
          question: bi('How has the word WATER been given emphasis?', '‘पानी’ शब्द को प्रमुखता कैसे दी गई है?'),
          options: [bi('It is underlined', 'रेखांकित है'), bi('It is hidden', 'छिपा है'), bi('It is tiny', 'बहुत छोटा है')],
          answer: 0,
          why: bi('A strong line under a word makes it stand out.', 'शब्द के नीचे गाढ़ी रेखा उसे उभारती है।'),
          scene: picture(d => {
            label(d, [160, 110], bi('WATER', 'पानी'), { at: 0, size: 30 });
            underline(d, 90, 230, 124, { at: 0.6 });
          }),
        },
        {
          question: bi('Which part of the newspaper do we read first?', 'समाचार-पत्र का कौन-सा भाग पहले पढ़ते हैं?'),
          options: [bi('The small print', 'छोटे अक्षर'), bi('The big headline', 'बड़ा शीर्षक'), bi('The page edge', 'पन्ने का किनारा')],
          answer: 1,
          why: bi('Headlines are big and bold so they are read first.', 'शीर्षक बड़े और गाढ़े होते हैं ताकि पहले पढ़े जाएँ।'),
          scene: picture(d => {
            newspaper(d, [60, 20], [260, 220], { at: 0 });
          }),
        },
        {
          question: bi('On the missing-pet poster, what is most important?', 'लापता पालतू के पोस्टर में सबसे ज़रूरी क्या है?'),
          options: [bi('The phone number', 'फ़ोन नंबर'), bi('The margin', 'हाशिया'), bi('The pet’s photo', 'पालतू का चित्र')],
          answer: 2,
          why: bi('The photo gets the most space so people can spot the pet.', 'चित्र को सबसे ज़्यादा जगह मिलती है ताकि लोग पालतू को पहचान सकें।'),
          scene: picture(d => {
            d.rect([90, 10], [230, 230], { stroke: 2.5, at: 0 });
            d.rect([100, 20], [220, 130], { stroke: 2, at: 0.2 });
            animal(d, 'dog', { at: [160, 120], scale: 0.9, start: 0.4 });
            label(d, [160, 168], bi('MISSING!', 'लापता!'), { at: 0.8, size: 20 });
            smallPrint(d, 104, 216, 196, 2, { at: 1 });
          }),
        },
        {
          question: bi('This poster has big and small words. Which is the main message?', 'इस पोस्टर में बड़े और छोटे शब्द हैं। मुख्य संदेश कौन-सा है?'),
          options: [bi('Save the tiger', 'बाघ बचाइए'), bi('Page 2', 'पृष्ठ 2'), bi('Class 5', 'कक्षा 5')],
          answer: 0,
          why: bi('The biggest words carry the main message.', 'सबसे बड़े शब्द मुख्य संदेश देते हैं।'),
          scene: picture(d => {
            d.rect([70, 10], [250, 230], { stroke: 2.5, at: 0 });
            label(d, [160, 90], bi('Save the tiger', 'बाघ बचाइए'), { at: 0.2, size: 24 });
            label(d, [110, 200], bi('Page 2', 'पृष्ठ 2'), { at: 0.6, size: 12 });
            label(d, [210, 200], bi('Class 5', 'कक्षा 5'), { at: 0.7, size: 12 });
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: posters', 'सही या गलत: पोस्टर'),
      rounds: [
        {
          statement: bi('Posters use pictures and a few words to give a message quickly.', 'पोस्टर चित्रों और कुछ शब्दों से संदेश जल्दी देते हैं।'),
          isTrue: true,
          why: bi('Pictures and short words catch the eye at a glance.', 'चित्र और छोटे शब्द एक नज़र में ध्यान खींचते हैं।'),
        },
        {
          statement: bi('A good poster has long paragraphs of small text.', 'अच्छे पोस्टर में छोटे अक्षरों के लंबे अनुच्छेद होते हैं।'),
          isTrue: false,
          why: bi('Posters say a lot in just a few words.', 'पोस्टर कुछ ही शब्दों में बहुत कहते हैं।'),
        },
        {
          statement: bi('Emphasis gives one part more importance than the rest.', 'प्रमुखता एक भाग को बाकी से ज़्यादा महत्त्व देती है।'),
          isTrue: true,
          why: bi('The stand-out part pulls people’s eyes straight to the key idea.', 'उभरा हुआ भाग लोगों की आँखें सीधे मुख्य बात तक ले जाता है।'),
        },
        {
          statement: bi('In a newspaper, less important news is printed in the biggest letters.', 'समाचार-पत्र में कम ज़रूरी समाचार सबसे बड़े अक्षरों में छपते हैं।'),
          isTrue: false,
          why: bi('The main headlines are biggest. Less important news is smaller.', 'मुख्य शीर्षक सबसे बड़े होते हैं। कम ज़रूरी समाचार छोटे।'),
        },
        {
          statement: bi('On the A3 poster sheet, draw a 3 cm margin on all four sides.', 'A3 पोस्टर कागज़ पर चारों ओर 3 सेमी का हाशिया खींचो।'),
          isTrue: true,
          why: bi('The margin keeps the poster neat. Guide lines keep words straight.', 'हाशिया पोस्टर को साफ़ रखता है। रेखाएँ शब्दों को सीधा रखती हैं।'),
        },
        {
          statement: bi('Design principles are used only in posters, never in adverts.', 'डिज़ाइन सिद्धांत केवल पोस्टरों में होते हैं, विज्ञापनों में कभी नहीं।'),
          isTrue: false,
          why: bi('Adverts also use emphasis and the order of importance.', 'विज्ञापन भी प्रमुखता और प्राथमिकता क्रम का उपयोग करते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch5-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each part of the missing-pet poster to its importance.', 'लापता पालतू के पोस्टर के हर भाग को उसके महत्त्व से मिलाओ।'),
          pairs: RANGU_POSTER.map(r => ({ left: r.part, right: r.rank })),
          why: bi('The more important a part is, the more space it gets.', 'जो भाग जितना ज़रूरी, उसे उतनी ज़्यादा जगह।'),
        },
        {
          prompt: bi('Match each design idea to what it means.', 'हर डिज़ाइन विचार को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: emphasis, right: bi('One part stands out', 'एक भाग उभरता है') },
            { left: order, right: bi('Most to least important', 'सबसे से कम ज़रूरी') },
            { left: bi('Margin', 'हाशिया'), right: bi('Empty border round the edge', 'किनारे की खाली पट्टी') },
          ],
          why: bi('These ideas help you make a clear poster.', 'ये विचार साफ़ पोस्टर बनाने में मदद करते हैं।'),
        },
        {
          prompt: bi('Match each way of emphasis to an example.', 'प्रमुखता के हर तरीके को उदाहरण से मिलाओ।'),
          pairs: [
            { left: EMPHASIS_WAYS[0], right: bi('A huge drop picture', 'बूँद का बड़ा चित्र') },
            { left: EMPHASIS_WAYS[1], right: bi('A strong solid fill', 'गाढ़ा भरा रंग') },
            { left: EMPHASIS_WAYS[2], right: bi('A line under a word', 'शब्द के नीचे रेखा') },
          ],
          why: bi('Size, a bright colour and underlining all draw the eye.', 'आकार, चमकदार रंग और रेखांकन, सभी ध्यान खींचते हैं।'),
        },
        {
          prompt: bi('Match each way of sharing news to what it is.', 'सूचना देने के हर तरीके को उसके रूप से मिलाओ।'),
          pairs: [
            { left: bi('Poster', 'पोस्टर'), right: bi('A big sheet on a wall', 'दीवार पर बड़ा कागज़') },
            { left: bi('Invitation card', 'निमंत्रण पत्र'), right: bi('Given to each guest', 'हर मेहमान को दिया') },
            { left: bi('Online message', 'ऑनलाइन संदेश'), right: bi('Sent on a phone', 'फ़ोन पर भेजा') },
          ],
          why: bi('There are many ways to tell people about an event.', 'कार्यक्रम की सूचना देने के कई तरीके हैं।'),
        },
        {
          prompt: bi('Match each poster topic to a picture idea.', 'हर पोस्टर विषय को एक चित्र-विचार से मिलाओ।'),
          pairs: [
            { left: POSTER_TOPICS[0], right: bi('A zebra crossing', 'ज़ेबरा क्रॉसिंग') },
            { left: POSTER_TOPICS[2], right: bi('A dustbin', 'कूड़ेदान') },
            { left: POSTER_TOPICS[3], right: bi('Washing hands', 'हाथ धोना') },
            { left: POSTER_TOPICS[5], right: bi('Standing in a line', 'पंक्ति में खड़े होना') },
          ],
          why: bi('A clear picture tells the topic at once.', 'साफ़ चित्र तुरंत विषय बता देता है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch5-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'कार्डों को क्रम में लगाओ, पहला सबसे ऊपर।'),
      rounds: [
        {
          prompt: bi('Put the first poster steps in order.', 'पोस्टर के पहले चरण क्रम में लगाओ।'),
          items: POSTER_STEPS.slice(0, 4),
          why: bi('Message first, then pictures, words and their order.', 'पहले संदेश, फिर चित्र, शब्द और उनका क्रम।'),
        },
        {
          prompt: bi('Put the last poster steps in order.', 'पोस्टर के अंतिम चरण क्रम में लगाओ।'),
          items: POSTER_STEPS.slice(4, 8),
          why: bi('Plan and check the layout before drawing on the A3 sheet.', 'A3 कागज़ पर बनाने से पहले रूपरेखा बनाओ और जाँचो।'),
        },
        {
          prompt: bi('Put the missing-pet poster parts from most to least important.', 'लापता पालतू के पोस्टर के भाग सबसे से कम ज़रूरी क्रम में लगाओ।'),
          items: RANGU_POSTER.map(r => r.part),
          why: bi('Photo first, then the word MISSING, then the contact.', 'पहले चित्र, फिर ‘लापता’, फिर संपर्क।'),
        },
        {
          prompt: bi('Put the invitation card steps in order.', 'निमंत्रण पत्र के चरण क्रम में लगाओ।'),
          items: [
            bi('Choose the size and fold', 'आकार और मोड़ चुनो'),
            bi('Draw a border design', 'किनारे की सजावट बनाओ'),
            bi('Draw pictures of the event', 'कार्यक्रम के चित्र बनाओ'),
            bi('Write what, when and where', 'क्या, कब और कहाँ लिखो'),
          ],
          why: bi('Shape the card first, then decorate it and add the words.', 'पहले कार्ड का आकार, फिर सजावट और शब्द।'),
        },
        {
          prompt: bi('Put the advert activity in order.', 'विज्ञापन गतिविधि को क्रम में लगाओ।'),
          items: [
            bi('Collect old newspapers', 'पुराने समाचार-पत्र इकट्ठे करो'),
            bi('Cut out small adverts', 'छोटे विज्ञापन काटो'),
            bi('Paste them in your book', 'अपनी किताब में चिपकाओ'),
            bi('Mark emphasis and order', 'प्रमुखता और क्रम पर निशान लगाओ'),
          ],
          why: bi('You need the adverts in front of you before you can mark them.', 'निशान लगाने से पहले विज्ञापन तुम्हारे सामने होने चाहिए।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch5-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does it give a part emphasis or not?', 'यह किसी भाग को प्रमुखता देता है या नहीं?'),
          bins: [bi('Gives emphasis', 'प्रमुखता देता है'), bi('Does not', 'नहीं देता')],
          items: [
            { text: bi('Big size', 'बड़ा आकार'), bin: 0 },
            { text: bi('Bright colour', 'चमकदार रंग'), bin: 0 },
            { text: bi('Underline', 'रेखांकन'), bin: 0 },
            { text: bi('Tiny letters', 'बहुत छोटे अक्षर'), bin: 1 },
            { text: bi('Pale grey', 'फीका स्लेटी'), bin: 1 },
            { text: bi('Hidden in a corner', 'कोने में छिपा'), bin: 1 },
          ],
          why: bi('Emphasis makes a part bigger, brighter or marked.', 'प्रमुखता किसी भाग को बड़ा, चमकदार या चिह्नित बनाती है।'),
        },
        {
          prompt: bi('Is it a good poster topic from the book?', 'क्या यह किताब का पोस्टर विषय है?'),
          bins: [bi('Poster topic', 'पोस्टर विषय'), bi('Not a topic', 'विषय नहीं')],
          items: [
            ...POSTER_TOPICS.slice(0, 4).map(t => ({ text: t, bin: 0 })),
            { text: bi('My secret diary', 'मेरी गुप्त डायरी'), bin: 1 },
            { text: bi('A shopping list', 'खरीदारी की सूची'), bin: 1 },
          ],
          why: bi('Posters remind many people of important topics.', 'पोस्टर बहुत लोगों को ज़रूरी विषय याद दिलाते हैं।'),
        },
        {
          prompt: bi('On a missing-pet poster, is it big or small?', 'लापता पालतू के पोस्टर में यह बड़ा है या छोटा?'),
          bins: [bi('Big', 'बड़ा'), bi('Small', 'छोटा')],
          items: [
            { text: bi('Pet’s photo', 'पालतू का चित्र'), bin: 0 },
            { text: bi('The word MISSING', '‘लापता’ शब्द'), bin: 0 },
            { text: bi('Phone number', 'फ़ोन नंबर'), bin: 1 },
            { text: bi('Owners’ names', 'मालिकों के नाम'), bin: 1 },
          ],
          why: bi('The most important parts are biggest. Details are smaller.', 'सबसे ज़रूरी भाग सबसे बड़े होते हैं। विवरण छोटे।'),
        },
        {
          prompt: bi('Is it a planning step or a making step?', 'यह योजना का चरण है या बनाने का?'),
          bins: [bi('Planning', 'योजना'), bi('Making', 'बनाना')],
          items: [
            { text: POSTER_STEPS[0], bin: 0 },
            { text: POSTER_STEPS[3], bin: 0 },
            { text: POSTER_STEPS[4], bin: 0 },
            { text: POSTER_STEPS[6], bin: 1 },
            { text: POSTER_STEPS[7], bin: 1 },
          ],
          why: bi('Plan on rough paper first. Then make it on the A3 sheet.', 'पहले कच्चे कागज़ पर योजना, फिर A3 कागज़ पर बनाओ।'),
        },
        {
          prompt: bi('Is it a way to share news of an event?', 'क्या यह कार्यक्रम की सूचना देने का तरीका है?'),
          bins: [bi('Shares news', 'सूचना देता है'), bi('Does not', 'नहीं देता')],
          items: [
            { text: bi('Poster', 'पोस्टर'), bin: 0 },
            { text: bi('Invitation card', 'निमंत्रण पत्र'), bin: 0 },
            { text: bi('Online message', 'ऑनलाइन संदेश'), bin: 0 },
            { text: bi('Locked box', 'बंद डिब्बा'), bin: 1 },
            { text: bi('Blank page', 'खाली पन्ना'), bin: 1 },
          ],
          why: bi('Posters, cards and messages carry the news to many people.', 'पोस्टर, कार्ड और संदेश बहुत लोगों तक सूचना पहुँचाते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch5-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Giving one part more importance than the rest is called ___.', 'एक भाग को बाकी से ज़्यादा महत्त्व देना ___ कहलाता है।'),
          options: [bi('emphasis', 'प्रमुखता'), bi('margin', 'हाशिया'), bi('border', 'किनारा')],
          answer: 0,
          why: bi('Emphasis pulls the eye to the main message.', 'प्रमुखता आँखों को मुख्य संदेश तक ले जाती है।'),
        },
        {
          sentence: bi('The main headlines in a newspaper are big and ___.', 'समाचार-पत्र के मुख्य शीर्षक बड़े और ___ होते हैं।'),
          options: [bi('pale', 'फीके'), bi('bold', 'गाढ़े'), bi('hidden', 'छिपे')],
          answer: 1,
          why: bi('Big, bold headlines are read first.', 'बड़े, गाढ़े शीर्षक पहले पढ़े जाते हैं।'),
        },
        {
          sentence: bi('Draw a ___ cm margin on all four sides of the A3 sheet.', 'A3 कागज़ पर चारों ओर ___ सेमी का हाशिया खींचो।'),
          options: [bi('10', '10'), bi('1', '1'), bi('3', '3')],
          answer: 2,
          why: bi('The book asks for a 3 cm margin.', 'किताब 3 सेमी का हाशिया बताती है।'),
        },
        {
          sentence: bi('On the missing-pet poster, the pet’s ___ gets the most space.', 'लापता पालतू के पोस्टर में पालतू के ___ को सबसे ज़्यादा जगह मिलती है।'),
          options: [bi('photo', 'चित्र'), bi('name', 'नाम'), bi('food', 'भोजन')],
          answer: 0,
          why: bi('People need to see the pet to find it.', 'पालतू को ढूँढने के लिए लोगों को उसे देखना होगा।'),
        },
        {
          sentence: bi('Before the final poster, make a rough ___.', 'अंतिम पोस्टर से पहले एक प्रारंभिक ___ बनाओ।'),
          options: [bi('cake', 'केक'), bi('layout', 'रूपरेखा'), bi('kite', 'पतंग')],
          answer: 1,
          why: bi('A rough layout shows where words and pictures will go.', 'प्रारंभिक रूपरेखा दिखाती है कि शब्द और चित्र कहाँ आएँगे।'),
        },
      ],
    },
  ],
};
