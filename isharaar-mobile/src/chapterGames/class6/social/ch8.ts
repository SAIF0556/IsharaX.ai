/**
 * Chapter games for Class 6 Social Science, chapter 8: Unity in Diversity, or 'Many in the One' (विविधता में एकता या 'एक में अनेक').
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch8-`.
 * Test: __tests__/chapterGames/class6/social/ch8.test.ts.
 *
 * Every answer is from the Hindi book (Class_6_Books/SST/fhes108.pdf); numbers come from the lesson file's FACTS.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { bonfire, cloth, label, pongalPot } from '@/lineart/gen/social/ch7-9-kit';
import { FACTS } from '@/lineart/lessons/social/ch8';

const num = (x: number): string => x.toLocaleString('en-US');
const both = (s: string) => bi(s, s);

export const CHAPTER_8_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 8,
  topicId: 'class6.social.8',
  games: [
    {
      id: 'social-ch8-diversity-quiz',
      kind: 'quiz',
      title: bi('Unity in diversity quiz', 'विविधता में एकता: प्रश्नोत्तरी'),
      intro: bi('Look at the picture. Choose one answer.', 'चित्र देखो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('How many scripts were counted in the People of India survey?', "'भारत के लोग' सर्वेक्षण में कितनी लिपियाँ गिनी गईं?"),
          options: [both(String(FACTS.scripts)), both(num(FACTS.languages)), both(num(FACTS.communities))],
          answer: 0,
          why: bi('325 languages are written in 25 scripts.', '325 भाषाएँ 25 लिपियों में लिखी जाती हैं।'),
        },
        {
          question: bi('About what share of the world lives in India?', 'विश्व की जनसंख्या का लगभग कितना भाग भारत में रहता है?'),
          options: [bi('8 per cent', '8 प्रतिशत'), bi('18 per cent', '18 प्रतिशत'), bi('48 per cent', '48 प्रतिशत')],
          answer: 1,
          why: bi('The book says about 18 per cent.', 'पुस्तक के अनुसार लगभग 18 प्रतिशत।'),
        },
        {
          question: bi('Which long, unstitched garment is worn in most parts of India?', 'भारत के अधिकांश भागों में कौन-सा लंबा, बिना सिला वस्त्र पहना जाता है?'),
          options: [bi('Sari', 'साड़ी'), bi('Shirt', 'कमीज'), bi('Cap', 'टोपी')],
          answer: 0,
          why: bi('The sari is one garment with hundreds of forms.', 'साड़ी एक वस्त्र है, जिसके सैकड़ों रूप हैं।'),
          scene: picture(d => {
            glyph(d, cloth, { at: [160, 110], size: 70, start: 0.2 });
          }),
        },
        {
          question: bi('Which festival is around 14 January and marks the harvest?', '14 जनवरी के आसपास फसल कटाई का कौन-सा पर्व मनाया जाता है?'),
          options: [bi('Makar Sankranti', 'मकर संक्रांति'), bi('Holi', 'होली'), bi('Dussehra', 'दशहरा')],
          answer: 0,
          why: bi('Makar Sankranti marks the harvest of crops.', 'मकर संक्रांति फसलों की कटाई का पर्व है।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [160, 90], size: 36, start: 0.2 });
            label(d, [160, 170], bi('around 14 January', '14 जनवरी के आसपास'), { size: 15, at: 0.8 });
          }),
        },
        {
          question: bi('What is Makar Sankranti called in Punjab?', 'पंजाब में मकर संक्रांति को क्या कहते हैं?'),
          options: [bi('Lohri', 'लोहड़ी'), bi('Pongal', 'पोंगल'), bi('Bihu', 'बिहू')],
          answer: 0,
          why: bi('In Punjab it is Lohri, with a bonfire.', 'पंजाब में यह लोहड़ी है, जिसमें अलाव जलता है।'),
          scene: picture(d => {
            glyph(d, bonfire, { at: [160, 110], size: 50, start: 0.2 });
          }),
        },
        {
          question: bi('In Tamil Nadu, what is cooked in a new pot until it boils over?', 'तमिलनाडु में नई हाँडी में क्या पकाते हैं, जब तक वह उफन न जाए?'),
          options: [bi('Rice (Pongal)', 'चावल (पोंगल)'), bi('Roti', 'रोटी'), bi('Tea', 'चाय')],
          answer: 0,
          why: bi('At Pongal, rice is cooked until it boils over.', 'पोंगल में चावल उफनने तक पकाया जाता है।'),
          scene: picture(d => {
            glyph(d, pongalPot, { at: [160, 110], size: 50, start: 0.2 });
          }),
        },
        {
          question: bi('Which book has stories with animals as main characters?', 'किस ग्रंथ की कथाओं में पशु मुख्य पात्र हैं?'),
          options: [bi('Panchatantra', 'पंचतंत्र'), bi('Mahabharata', 'महाभारत'), bi('Rigveda', 'ऋग्वेद')],
          answer: 0,
          why: bi('The Panchatantra teaches life skills through animal stories.', 'पंचतंत्र पशु-कथाओं से जीवन-कौशल सिखाता है।'),
        },
      ],
    },
    {
      id: 'social-ch8-true-false',
      kind: 'true_false',
      title: bi('True or false: unity in diversity', 'सही या गलत: विविधता में एकता'),
      rounds: [
        { statement: bi('Diversity divides the people of India.', 'विविधता भारत के लोगों को बाँटती है।'), isTrue: false, why: bi('The book says diversity enriches; it does not divide.', 'पुस्तक कहती है: विविधता समृद्ध करती है, बाँटती नहीं।') },
        { statement: bi('Rice, wheat and dals are eaten almost all over India.', 'चावल, गेहूँ और दालें लगभग पूरे भारत में खाई जाती हैं।'), isTrue: true, why: bi('These staple foods are common across the country.', 'ये मुख्य अनाज पूरे देश में सामान्य हैं।') },
        { statement: bi('A sari is a stitched garment.', 'साड़ी एक सिला हुआ वस्त्र है।'), isTrue: false, why: bi('A sari is a long unstitched cloth.', 'साड़ी लंबा, बिना सिला वस्त्र है।') },
        { statement: bi('The same festival can have different names in different regions.', 'एक ही त्योहार के अलग-अलग क्षेत्रों में अलग नाम हो सकते हैं।'), isTrue: true, why: bi('Makar Sankranti is Lohri, Bihu, Pongal and more.', 'मकर संक्रांति को लोहड़ी, बिहू, पोंगल आदि कहते हैं।') },
        { statement: bi('The Panchatantra was never retold in other languages.', 'पंचतंत्र का दूसरी भाषाओं में रूपांतरण कभी नहीं हुआ।'), isTrue: false, why: bi('It has over 200 versions in more than 50 languages.', 'इसके 50 से अधिक भाषाओं में 200 से अधिक रूपांतरण हैं।') },
        { statement: bi('Many Indians live away from where they were born.', 'अनेक भारतीय अपने जन्म स्थान से दूर रहते हैं।'), isTrue: true, why: bi('They can be called migrants (pravasi).', 'उन्हें प्रवासी कहा जा सकता है।') },
        { statement: bi('Only one version of the Mahabharata exists.', 'महाभारत का केवल एक ही रूप है।'), isTrue: false, why: bi('Over 100 folk versions were found in Tamil Nadu alone.', 'अकेले तमिलनाडु में इसके 100 से अधिक लोक रूप मिले।') },
      ],
    },
    {
      id: 'social-ch8-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the place with the harvest festival.', 'स्थान को फसल के पर्व से मिलाओ।'),
          pairs: [
            { left: bi('Punjab', 'पंजाब'), right: bi('Lohri', 'लोहड़ी') },
            { left: bi('Assam', 'असम'), right: bi('Bihu', 'बिहू') },
            { left: bi('Gujarat', 'गुजरात'), right: bi('Uttarayan', 'उत्तरायण') },
            { left: bi('Tamil Nadu', 'तमिलनाडु'), right: bi('Pongal', 'पोंगल') },
          ],
          why: bi('One harvest festival, four names.', 'एक फसल का पर्व, चार नाम।'),
        },
        {
          prompt: bi('Match the number with what it counts.', 'संख्या को उसकी गिनती से मिलाओ।'),
          pairs: [
            { left: both(num(FACTS.communities)), right: bi('communities surveyed', 'सर्वेक्षित समुदाय') },
            { left: both(num(FACTS.languages)), right: bi('languages counted', 'गिनी गई भाषाएँ') },
            { left: both(String(FACTS.scripts)), right: bi('scripts used', 'प्रयुक्त लिपियाँ') },
          ],
          why: bi('These are the numbers of the People of India project.', 'ये "भारत के लोग" परियोजना की संख्याएँ हैं।'),
        },
        {
          prompt: bi('Match the silk sari with its kind.', 'रेशमी साड़ी के नाम को पहचानो।'),
          pairs: [
            { left: bi('Banarasi', 'बनारसी'), right: bi('Silk sari', 'रेशमी साड़ी') },
            { left: bi('Kanjivaram', 'कांजीवरम'), right: bi('Silk sari too', 'यह भी रेशमी साड़ी') },
            { left: bi('Cotton', 'कपास'), right: bi('Thread for saris', 'साड़ी का धागा') },
          ],
          why: bi('Saris are made of cotton or silk thread.', 'साड़ियाँ कपास या रेशम के धागे से बनती हैं।'),
        },
        {
          prompt: bi('Match the epic with its hero.', 'महाकाव्य को उसके नायक से मिलाओ।'),
          pairs: [
            { left: bi('Ramayana', 'रामायण'), right: bi('Shri Ram', 'श्री राम') },
            { left: bi('Mahabharata', 'महाभारत'), right: bi('The Pandavas', 'पांडव') },
            { left: bi('Panchatantra', 'पंचतंत्र'), right: bi('Animal stories', 'पशुओं की कथाएँ') },
          ],
          why: bi('Each is a famous story collection.', 'ये तीनों प्रसिद्ध कथा-संग्रह हैं।'),
        },
        {
          prompt: bi('Match the helper with the hero.', 'सहायक को नायक से मिलाओ।'),
          pairs: [
            { left: bi('Shri Krishna', 'श्री कृष्ण'), right: bi('helps the Pandavas', 'पांडवों की सहायता करते हैं') },
            { left: bi('Lakshman', 'लक्ष्मण'), right: bi('Ram\'s brother', 'राम के भाई') },
            { left: bi('Hanuman', 'हनुमान'), right: bi('helps Ram', 'राम की सहायता करते हैं') },
          ],
          why: bi('Krishna helps in the Mahabharata; the others help Ram.', 'महाभारत में कृष्ण सहायक हैं; अन्य राम के सहायक हैं।'),
        },
      ],
    },
    {
      id: 'social-ch8-sort',
      kind: 'sort',
      title: bi('Unity or diversity?', 'एकता या विविधता?'),
      rounds: [
        {
          prompt: bi('Food: sort what is common and what differs.', 'भोजन: क्या समान है और क्या अलग, बाँटो।'),
          bins: [bi('Unity (common)', 'एकता (समान)'), bi('Diversity (different)', 'विविधता (अलग)')],
          items: [
            { text: bi('Rice and wheat', 'चावल और गेहूँ'), bin: 0 },
            { text: bi('Turmeric and cumin', 'हल्दी और जीरा'), bin: 0 },
            { text: bi('Thousands of dishes', 'हजारों व्यंजन'), bin: 1 },
            { text: bi('Local recipes', 'स्थानीय पकवान'), bin: 1 },
          ],
          why: bi('Same ingredients, countless dishes.', 'वही सामग्री, अनगिनत व्यंजन।'),
        },
        {
          prompt: bi('The sari: sort what is common and what differs.', 'साड़ी: क्या समान है और क्या अलग, बाँटो।'),
          bins: [bi('Unity (common)', 'एकता (समान)'), bi('Diversity (different)', 'विविधता (अलग)')],
          items: [
            { text: bi('It is a sari', 'वह साड़ी ही है'), bin: 0 },
            { text: bi('A long unstitched cloth', 'लंबा बिना सिला वस्त्र'), bin: 0 },
            { text: bi('Many designs', 'अनेक डिजाइन'), bin: 1 },
            { text: bi('Many colours', 'अनेक रंग'), bin: 1 },
            { text: bi('Many ways to wear', 'पहनने के अनेक तरीके'), bin: 1 },
          ],
          why: bi('One garment, many forms.', 'एक वस्त्र, अनेक रूप।'),
        },
        {
          prompt: bi('Festivals: sort what is common and what differs.', 'त्योहार: क्या समान है और क्या अलग, बाँटो।'),
          bins: [bi('Unity (common)', 'एकता (समान)'), bi('Diversity (different)', 'विविधता (अलग)')],
          items: [
            { text: bi('Harvest time', 'फसल कटाई का समय'), bin: 0 },
            { text: bi('Around 14 January', '14 जनवरी के आसपास'), bin: 0 },
            { text: bi('Lohri', 'लोहड़ी'), bin: 1 },
            { text: bi('Bihu', 'बिहू'), bin: 1 },
            { text: bi('Pongal', 'पोंगल'), bin: 1 },
          ],
          why: bi('The same time and meaning, but different names.', 'समय और अर्थ वही, पर नाम अलग।'),
        },
        {
          prompt: bi('Stories: sort what is common and what differs.', 'कथाएँ: क्या समान है और क्या अलग, बाँटो।'),
          bins: [bi('Unity (common)', 'एकता (समान)'), bi('Diversity (different)', 'विविधता (अलग)')],
          items: [
            { text: bi('The same epics', 'वही महाकाव्य'), bin: 0 },
            { text: bi('Shared values and cares', 'साझा मूल्य और चिंताएँ'), bin: 0 },
            { text: bi('Folk versions', 'लोक रूप'), bin: 1 },
            { text: bi('Tribal versions', 'जनजातीय रूप'), bin: 1 },
            { text: bi('Many languages', 'अनेक भाषाएँ'), bin: 1 },
          ],
          why: bi('One epic is retold in many forms.', 'एक महाकाव्य अनेक रूपों में कहा गया है।'),
        },
        {
          prompt: bi('India: sort what is common and what differs.', 'भारत: क्या समान है और क्या अलग, बाँटो।'),
          bins: [bi('Unity (common)', 'एकता (समान)'), bi('Diversity (different)', 'विविधता (अलग)')],
          items: [
            { text: bi('A shared culture', 'साझा संस्कृति'), bin: 0 },
            { text: bi('325 languages', '325 भाषाएँ'), bin: 1 },
            { text: bi('25 scripts', '25 लिपियाँ'), bin: 1 },
            { text: bi('4,635 communities', '4,635 समुदाय'), bin: 1 },
          ],
          why: bi('India has many communities under one shared culture.', 'अनेक समुदाय एक साझा संस्कृति में हैं।'),
        },
      ],
    },
    {
      id: 'social-ch8-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Diversity does not divide, it ___.', 'विविधता बाँटती नहीं, ___ करती है।'),
          options: [bi('enriches', 'समृद्ध'), bi('weakens', 'कमजोर'), bi('confuses', 'भ्रमित')],
          answer: 0,
          why: bi('Diversity makes us richer.', 'विविधता हमें समृद्ध करती है।'),
        },
        {
          sentence: bi('Rice, wheat and millets are called main ___.', 'चावल, गेहूँ और बाजरा ___ कहलाते हैं।'),
          options: [bi('grains', 'मुख्य अनाज'), bi('spices', 'मसाले'), bi('oils', 'तेल')],
          answer: 0,
          why: bi('They are the staple foods of most Indians.', 'ये अधिकांश भारतीयों का प्रमुख भोजन हैं।'),
        },
        {
          sentence: bi('The sari is mostly made of cotton or ___ thread.', 'साड़ी मुख्यतः कपास या ___ के धागे से बनती है।'),
          options: [bi('silk', 'रेशम'), bi('iron', 'लोहे'), bi('paper', 'कागज')],
          answer: 0,
          why: bi('Saris are made of cotton or silk.', 'साड़ियाँ कपास या रेशम से बनती हैं।'),
        },
        {
          sentence: bi('Printed cotton cloth called ___ was popular in Europe.', 'यूरोप में ___ नामक छपा सूती कपड़ा लोकप्रिय हुआ।'),
          options: [bi('chhint', 'छींट'), bi('khadi', 'खादी'), bi('wool', 'ऊन')],
          answer: 0,
          why: bi('Chhint was so popular that England and France banned it.', 'छींट इतनी लोकप्रिय थी कि इंग्लैंड और फ्रांस ने उस पर रोक लगाई।'),
        },
        {
          sentence: bi('The Ramayana and the Mahabharata are two great ___.', 'रामायण और महाभारत दो ___ हैं।'),
          options: [bi('epics', 'महाकाव्य'), bi('maps', 'मानचित्र'), bi('festivals', 'त्योहार')],
          answer: 0,
          why: bi('An epic is a long poem about heroes.', 'महाकाव्य नायकों की कथा कहने वाली लंबी कविता है।'),
        },
        {
          sentence: bi('The Panchatantra is about ___ years old.', 'पंचतंत्र का मूल संस्कृत पाठ लगभग ___ वर्ष पुराना है।'),
          options: [both('2,200'), both('220'), both('22,000')],
          answer: 0,
          why: bi('The book says about 2,200 years.', 'पुस्तक कहती है: लगभग 2,200 वर्ष।'),
        },
      ],
    },
    {
      id: 'social-ch8-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('The chhint story: put it in order.', 'छींट की कहानी: क्रम में लगाओ।'),
          items: [bi('India makes fine cotton cloth', 'भारत महीन सूती कपड़ा बनाता है'), bi('Chhint becomes popular in Europe', 'यूरोप में छींट लोकप्रिय होती है'), bi('European cloth prices fall', 'यूरोप में कपड़ों के दाम गिरते हैं'), bi('England and France ban chhint', 'इंग्लैंड और फ्रांस छींट पर रोक लगाते हैं')],
          why: bi('Popularity lowered prices, so the ban followed.', 'लोकप्रियता से दाम गिरे, तब रोक लगी।'),
        },
        {
          prompt: bi('How the epics spread: put in order.', 'महाकाव्यों का प्रसार: क्रम में लगाओ।'),
          items: [bi('Written in Sanskrit', 'संस्कृत में रचे गए'), bi('Translated and retold for 2,000+ years', '2,000 से अधिक वर्षों तक अनुवाद और रूपांतरण'), bi('Folk versions in many communities', 'अनेक समुदायों में लोक रूप बने')],
          why: bi('One Sanskrit epic became many folk versions.', 'एक संस्कृत महाकाव्य से अनेक लोक रूप बने।'),
        },
        {
          prompt: bi('The Ramayana story: put in order.', 'रामायण की कथा: क्रम में लगाओ।'),
          items: [bi('Ravana takes Sita', 'रावण सीता का अपहरण करता है'), bi('Ram gets help from Lakshman and Hanuman', 'राम को लक्ष्मण और हनुमान की सहायता मिलती है'), bi('Ram defeats Ravana', 'राम रावण को हराते हैं')],
          why: bi('Ravana took Sita first; Ram then defeated him.', 'पहले रावण ने सीता का अपहरण किया, फिर राम ने उसे हराया।'),
        },
        {
          prompt: bi('From small to big: put in order.', 'छोटे से बड़ा: क्रम में लगाओ।'),
          items: [both(String(FACTS.scripts)), both(num(FACTS.languages)), both(num(FACTS.communities))],
          why: bi('25 scripts, 325 languages, 4,635 communities.', '25 लिपियाँ, 325 भाषाएँ, 4,635 समुदाय।'),
        },
        {
          prompt: bi('The Nilgiri stone: put in order.', 'नीलगिरि की शिला: क्रम में लगाओ।'),
          items: [bi('The Pandavas pass through the forest', 'पांडव जंगल से गुजरते हैं'), bi('Their story is passed on by word of mouth', 'उनकी कथा मौखिक रूप से आगे बढ़ती है'), bi('The Irula keep a carved stone in a temple', 'इरूला मंदिर में नक्काशीदार शिला रखते हैं')],
          why: bi('The stone reminds people of the old story.', 'शिला लोगों को पुरानी कथा याद दिलाती है।'),
        },
      ],
    },
  ],
};
