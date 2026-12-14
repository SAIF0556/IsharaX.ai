/**
 * Chapter games for Class 6 Hindi, chapter 3: The First Drop (पहली बूँद).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `hindi-ch3-`.
 * Test: __tests__/chapterGames/class6/hindi/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 6,
  subject: 'hindi',
  chapter: 3,
  topicId: 'class6.hindi.3',
  games: [
    {
      id: 'hindi-ch3-poem-quiz',
      kind: 'quiz',
      title: bi('Poem quiz', 'कविता प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who wrote "Pahli Boond"?', '"पहली बूँद" किसने लिखी?'),
          options: [bi('Gopalkrishna Kaul', 'गोपालकृष्ण कौल'), bi('Sohanlal Dwivedi', 'सोहनलाल द्विवेदी'), bi('Sudarshan', 'सुदर्शन')],
          answer: 0,
          why: bi('The poet is Gopalkrishna Kaul.', 'इस कविता के कवि गोपालकृष्ण कौल हैं।'),
        },
        {
          question: bi('Who stretches into new life when the drop falls?', 'बूँद गिरने पर नव-जीवन की अँगड़ाई कौन लेता है?'),
          options: [bi('the sprout', 'अंकुर'), bi('the cloud', 'बादल'), bi('the nagada', 'नगाड़ा')],
          answer: 0,
          why: bi('A sprout comes out of the earth.', 'धरती से अंकुर फूट पड़ता है।'),
          scene: picture(d => {
            d.line([30, 170], [290, 170], { role: 'ink', stroke: 3 });
            thing(d, 'plant', { at: [160, 165], size: 26 });
          }),
        },
        {
          question: bi('In the poem the black pupil of the eye is the:', 'कविता में आँख की काली पुतली कौन है?'),
          options: [bi('cloud', 'बादल'), bi('raindrop', 'बारिश की बूँद'), bi('old earth', 'वृद्ध धरती')],
          answer: 0,
          why: bi('Dark clouds are called the black pupils.', 'काले बादलों को काली पुतली कहा गया है।'),
        },
        {
          question: bi('What do the clouds beat to wake the earth?', 'धरती को जगाने के लिए बादल क्या बजाते हैं?'),
          options: [bi('nagada', 'नगाड़ा'), bi('flute', 'बाँसुरी'), bi('sitar', 'सितार')],
          answer: 0,
          why: bi('The roar of clouds is like a nagada.', 'बादलों की गर्जना नगाड़े जैसी है।'),
          scene: picture(d => {
            thing(d, 'cloud', { at: [100, 70], size: 38 });
            thing(d, 'drum', { at: [210, 130], size: 36 });
          }),
        },
        {
          question: bi('What does the "old earth" want to become again?', 'बूढ़ी धरती फिर से क्या बनना चाहती है?'),
          options: [bi('shasya-shyamala (green, full of crops)', 'शस्य-श्यामला'), bi('dry', 'सूखी'), bi('cold', 'ठंडी')],
          answer: 0,
          why: bi('She wants to be green and rich in crops again.', 'वह फिर से हरी-भरी होना चाहती है।'),
        },
        {
          question: bi('Which season begins in the poem?', 'कविता में किस ऋतु का पहला दिन है?'),
          options: [bi('the rains (pavas)', 'वर्षा (पावस)'), bi('winter', 'सर्दी'), bi('summer', 'गर्मी')],
          answer: 0,
          why: bi('"Pavas ka pratham diwas" is the first day of the rains.', '"पावस का प्रथम दिवस" वर्षा ऋतु का पहला दिन है।'),
          scene: picture(d => {
            thing(d, 'cloud', { at: [160, 60], size: 40 });
            thing(d, 'rain', { at: [160, 140], size: 30 });
          }),
        },
      ],
    },
    {
      id: 'hindi-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: First Drop', 'सही या गलत: पहली बूँद'),
      rounds: [
        { statement: bi('"Ambar" means the sky.', '"अंबर" का अर्थ आकाश है।'), isTrue: true, why: bi('Ambar is another word for sky.', 'अंबर आकाश का दूसरा नाम है।') },
        { statement: bi('"Ashru" means a flower.', '"अश्रु" का अर्थ फूल है।'), isTrue: false, why: bi('Ashru means a tear.', 'अश्रु का अर्थ आँसू है।') },
        { statement: bi('"Jaladhar" can mean a cloud or the sea.', '"जलधर" का अर्थ बादल या समुद्र हो सकता है।'), isTrue: true, why: bi('Both hold water.', 'दोनों जल धारण करते हैं।') },
        { statement: bi('The poem is about the last drop of winter.', 'कविता सर्दी की आखिरी बूँद के बारे में है।'), isTrue: false, why: bi('It is about the first drop of the rains.', 'यह वर्षा की पहली बूँद के बारे में है।') },
        { statement: bi('Doob is a kind of grass.', 'दूब एक प्रकार की घास है।'), isTrue: true, why: bi('The book says so.', 'पुस्तक में यही अर्थ है।') },
        { statement: bi('In "ghada phoota", phoota means sprouted.', '"घड़ा फूटा" में फूटा का अर्थ अंकुरित हुआ है।'), isTrue: false, why: bi('Here it means broke.', 'यहाँ इसका अर्थ टूटा है।') },
        { statement: bi('A nagada is often played at festivals like Holi.', 'नगाड़ा होली जैसे उत्सवों में बजाया जाता है।'), isTrue: true, why: bi('It is a folk festival instrument.', 'यह लोक उत्सवों का वाद्य है।') },
      ],
    },
    {
      id: 'hindi-ch3-word-match',
      kind: 'match',
      title: bi('Match the words', 'शब्द और अर्थ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the poem line words with their meanings.', 'कविता के शब्दों को भावार्थ से मिलाओ।'),
          pairs: [
            { left: bi('jaladhar', 'जलधर'), right: bi('cloud', 'बादल') },
            { left: bi('ambar', 'अंबर'), right: bi('sky', 'आकाश') },
            { left: bi('hari doob', 'हरी दूब'), right: bi('green grass', 'हरी घास') },
            { left: bi('tarunai', 'तरुणाई'), right: bi('youth', 'जवानी') },
          ],
          why: bi('These are the meanings given in the book.', 'पुस्तक में यही भावार्थ हैं।'),
        },
        {
          prompt: bi('Match the poem word with the plain word.', 'कविता के शब्द को सरल शब्द से मिलाओ।'),
          pairs: [
            { left: bi('nayan', 'नयन'), right: bi('eye', 'आँख') },
            { left: bi('ashru', 'अश्रु'), right: bi('tear', 'आँसू') },
            { left: bi('dhara', 'धरा'), right: bi('earth', 'धरती') },
          ],
        },
        {
          prompt: bi('Match the use of "phoot".', '"फूट" के प्रयोग का अर्थ मिलाओ।'),
          pairs: [
            { left: bi('ankur phoota', 'अंकुर फूटा'), right: bi('sprouted', 'अंकुरित हुआ') },
            { left: bi('ghada phoota', 'घड़ा फूटा'), right: bi('broke', 'टूट गया') },
            { left: bi('phoot daalna', 'फूट डालना'), right: bi('split people', 'आपस में बाँटना') },
          ],
        },
        {
          prompt: bi('Match the instrument with how it is played.', 'वाद्य को उसके बजाने के ढंग से मिलाओ।'),
          pairs: [
            { left: bi('nagada', 'नगाड़ा'), right: bi('struck with sticks', 'चोट करके') },
            { left: bi('dholak', 'ढोलक'), right: bi('struck with hands', 'थाप देकर') },
            { left: bi('damru', 'डमरू'), right: bi('shaken to strike', 'हिलाकर बजाना') },
          ],
        },
        {
          prompt: bi('Match the pair.', 'जोड़े मिलाओ।'),
          pairs: [
            { left: bi('jal + dhar', 'जल + धर'), right: bi('jaladhar', 'जलधर') },
            { left: bi('indra + dhanush', 'इंद्र + धनुष'), right: bi('indradhanush', 'इंद्रधनुष') },
            { left: bi('nav + jeevan', 'नव + जीवन'), right: bi('nav-jeevan', 'नव-जीवन') },
          ],
        },
      ],
    },
    {
      id: 'hindi-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The first ___ fell on the earth.', 'पहली ___ धरा पर आई।'), options: [bi('drop', 'बूँद'), bi('leaf', 'पत्ती'), bi('stone', 'पत्थर')], answer: 0, why: bi('The poem is called "Pahli Boond".', 'कविता का नाम "पहली बूँद" है।') },
        { sentence: bi('The sky is like blue ___ .', 'यह अंबर नीले ___ जैसा है।'), options: [bi('eyes', 'नयनों'), bi('hills', 'पहाड़ों')], answer: 0, why: bi('"Neele nayanon-sa yeh ambar".', '"नीले नयनों-सा यह अंबर" कविता की पंक्ति है।') },
        { sentence: bi('Jaladhar means one that holds ___ .', 'जलधर का अर्थ है ___ को धारण करने वाला।'), options: [bi('water', 'जल'), bi('fire', 'अग्नि'), bi('air', 'वायु')], answer: 0, why: bi('Jal means water, dhar means holds.', 'जल का अर्थ पानी, धर का अर्थ धारण करना है।') },
        { sentence: bi('The clouds shed tears of ___ .', 'बादल ___ के आँसू बहाते हैं।'), options: [bi('kindness', 'करुणा'), bi('anger', 'क्रोध')], answer: 0, why: bi('The poem says "karuna-vigalit ashru".', 'कविता में "करुणा-विगलित अश्रु" है।') },
        { sentence: bi('A ___ sound comes from the nagada pair, one thin, one thick.', 'नगाड़े की जोड़ी में एक पतली, दूसरी ___ ध्वनि होती है।'), options: [bi('thick', 'मोटी'), bi('silent', 'मौन')], answer: 0, why: bi('The two nagadas sound different.', 'दोनों नगाड़ों की ध्वनि अलग होती है।') },
        { sentence: bi('The rainbow is called ___ .', 'बहुरंगी छटा को ___ कहते हैं।'), options: [bi('indradhanush', 'इंद्रधनुष'), bi('chandrama', 'चंद्रमा'), bi('suryodaya', 'सूर्योदय')], answer: 0, why: bi('The coloured arc is the indradhanush.', 'रंगीन चाप को इंद्रधनुष कहते हैं।') },
      ],
    },
    {
      id: 'hindi-ch3-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('Order what happens in the poem.', 'कविता की घटनाओं को क्रम से लगाओ।'),
          items: [bi('The first drop falls', 'पहली बूँद गिरती है'), bi('A sprout comes out', 'अंकुर फूटता है'), bi('Green doob smiles', 'हरी दूब मुसकाती है'), bi('The earth turns green', 'धरती हरी-भरी होती है')],
        },
        {
          prompt: bi('Order how rain forms.', 'वर्षा बनने का क्रम लगाओ।'),
          items: [bi('Sea water rises as vapour', 'समुद्र का जल भाप बनता है'), bi('Clouds form', 'बादल बनते हैं'), bi('Clouds thunder', 'बादल गरजते हैं'), bi('Rain falls', 'बारिश गिरती है')],
        },
        {
          prompt: bi('Order the picture of the sky.', 'आसमान के दृश्य का क्रम लगाओ।'),
          items: [bi('Sea flies up as clouds', 'सागर बादल बनकर उड़ता है'), bi('Lightning gives wings', 'बिजली पंख लगाती है'), bi('Nagada of thunder', 'गर्जना का नगाड़ा'), bi('Clouds shed tears', 'बादल आँसू बहाते हैं')],
        },
        {
          prompt: bi('Order the seed story.', 'बीज की कहानी का क्रम लगाओ।'),
          items: [bi('Seed in the dry earth', 'सूखी धरती में बीज'), bi('Drop of rain falls', 'बारिश की बूँद गिरती है'), bi('Sprout breaks out', 'अंकुर फूटता है'), bi('Plant grows green', 'पौधा हरा-भरा होता है')],
        },
        {
          prompt: bi('Order from the sky down to the earth.', 'आकाश से धरती तक का क्रम लगाओ।'),
          items: [bi('ambar (sky)', 'अंबर'), bi('jaladhar (cloud)', 'जलधर'), bi('boond (drop)', 'बूँद'), bi('ankur (sprout)', 'अंकुर')],
        },
      ],
    },
    {
      id: 'hindi-ch3-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द बाँटो'),
      rounds: [
        {
          prompt: bi('Sky or earth?', 'आकाश या धरती?'),
          bins: [bi('In the sky', 'आकाश में'), bi('On the earth', 'धरती पर')],
          items: [
            { text: bi('cloud', 'बादल'), bin: 0 },
            { text: bi('lightning', 'बिजली'), bin: 0 },
            { text: bi('rainbow', 'इंद्रधनुष'), bin: 0 },
            { text: bi('sprout', 'अंकुर'), bin: 1 },
            { text: bi('doob grass', 'दूब'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which instruments are struck?', 'कौन-से वाद्य चोट करके बजते हैं?'),
          bins: [bi('Struck', 'चोट करके'), bi('Blown', 'फूँककर')],
          items: [
            { text: bi('nagada', 'नगाड़ा'), bin: 0 },
            { text: bi('dholak', 'ढोलक'), bin: 0 },
            { text: bi('damru', 'डमरू'), bin: 0 },
            { text: bi('flute', 'बाँसुरी'), bin: 1 },
            { text: bi('shehnai', 'शहनाई'), bin: 1 },
          ],
        },
        {
          prompt: bi('Another name for the same thing.', 'एक ही चीज़ के नाम: आकाश या आँख?'),
          bins: [bi('Means sky', 'आकाश के नाम'), bi('Means eye', 'आँख के नाम')],
          items: [
            { text: bi('ambar', 'अंबर'), bin: 0 },
            { text: bi('aasman', 'आसमान'), bin: 0 },
            { text: bi('nayan', 'नयन'), bin: 1 },
            { text: bi('netra', 'नेत्र'), bin: 1 },
          ],
        },
        {
          prompt: bi('What does "phoot" mean here?', '"फूट" का क्या अर्थ है?'),
          bins: [bi('Sprouted or broke', 'अंकुरित या टूटना'), bi('Split between people', 'आपसी बिखराव')],
          items: [
            { text: bi('ankur phoota', 'अंकुर फूटा'), bin: 0 },
            { text: bi('ghada phoota', 'घड़ा फूटा'), bin: 0 },
            { text: bi('phoot daalna', 'फूट डालना'), bin: 1 },
            { text: bi('phoot daalo, raj karo', 'फूट डालो और राज करो'), bin: 1 },
          ],
        },
        {
          prompt: bi('Rain gives what? Sort the results.', 'बारिश का असर क्या है?'),
          bins: [bi('Good for the earth', 'धरती के लिए अच्छा'), bi('Not in the poem', 'कविता में नहीं')],
          items: [
            { text: bi('thirst quenched', 'प्यास बुझती है'), bin: 0 },
            { text: bi('green grass', 'हरी घास'), bin: 0 },
            { text: bi('new life', 'नया जीवन'), bin: 0 },
            { text: bi('a big flood', 'बड़ी बाढ़'), bin: 1 },
            { text: bi('a snowfall', 'बर्फ़बारी'), bin: 1 },
          ],
        },
      ],
    },
  ],
};
