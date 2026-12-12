/**
 * Chapter games for Class 6 Social Science, chapter 2: Oceans and Continents (महासागर एवं महाद्वीप).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch2-`.
 * Test: __tests__/chapterGames/class6/social/ch2.test.ts.
 *
 * Every fact is from the chapter (fhes102): 3/4 water, five oceans and their order by size,
 * seven continents, islands, tsunami of 2004, Antarctica, and why oceans matter.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';

const blueEarth = picture(d => {
  thing(d, 'globe', { at: [160, 110], size: 60 });
});

const islandScene = picture(d => {
  d.line([40, 170], [280, 170], { stroke: 3 });
  d.line([110, 170], [130, 140], { stroke: 3 });
  d.line([130, 140], [190, 140], { stroke: 3 });
  d.line([190, 140], [210, 170], { stroke: 3 });
  thing(d, 'tree', { at: [160, 130], size: 16 });
  d.text([160, 205], bi('Land with water all around', 'चारों ओर जल से घिरी भूमि'), { size: 14 });
});

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 2,
  topicId: 'class6.social.2',
  games: [
    {
      id: 'social-ch2-blue-planet-quiz',
      kind: 'quiz',
      title: bi('Oceans and continents quiz', 'महासागर और महाद्वीप प्रश्नोत्तरी'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('How much of the Earth is covered by water?', 'पृथ्वी का कितना भाग जल से घिरा है?'),
          options: [bi('Three-fourths', 'तीन-चौथाई'), bi('One-fourth', 'एक-चौथाई'), bi('Half', 'आधा')],
          answer: 0,
          why: bi('Three-fourths of the Earth is water.', 'पृथ्वी का तीन-चौथाई भाग जल से घिरा है।'),
          scene: blueEarth,
        },
        {
          question: bi('Why is the Earth called the Blue Planet?', 'पृथ्वी को नीला ग्रह क्यों कहते हैं?'),
          options: [
            bi('Most of it is water', 'इसका अधिकांश भाग जल है'),
            bi('The sky is blue', 'आकाश नीला है'),
            bi('Most of it is ice', 'इसका अधिकांश भाग बर्फ है'),
          ],
          answer: 0,
          why: bi('From space, the water makes it look blue.', 'अंतरिक्ष से जल के कारण पृथ्वी नीली दिखती है।'),
        },
        {
          question: bi('Which is the largest ocean?', 'सबसे बड़ा महासागर कौन-सा है?'),
          options: [bi('Pacific Ocean', 'प्रशांत महासागर'), bi('Atlantic Ocean', 'अटलांटिक महासागर'), bi('Indian Ocean', 'हिंद महासागर')],
          answer: 0,
          why: bi('The Pacific is the largest ocean.', 'प्रशांत महासागर सबसे बड़ा है।'),
        },
        {
          question: bi('Which is the smallest ocean?', 'सबसे छोटा महासागर कौन-सा है?'),
          options: [bi('Arctic Ocean', 'आर्कटिक महासागर'), bi('Southern Ocean', 'दक्षिणी महासागर'), bi('Indian Ocean', 'हिंद महासागर')],
          answer: 0,
          why: bi('The Arctic is the smallest ocean.', 'आर्कटिक सबसे छोटा महासागर है।'),
        },
        {
          question: bi('The sea on the west of India is the...', 'भारत के पश्चिम में कौन-सा सागर है?'),
          options: [bi('Arabian Sea', 'अरब सागर'), bi('Bay of Bengal', 'बंगाल की खाड़ी'), bi('Arctic Ocean', 'आर्कटिक महासागर')],
          answer: 0,
          why: bi('The Arabian Sea is west; the Bay of Bengal is east.', 'पश्चिम में अरब सागर और पूर्व में बंगाल की खाड़ी है।'),
        },
        {
          question: bi('What is land surrounded by water on all sides?', 'चारों ओर जल से घिरी छोटी भूमि क्या कहलाती है?'),
          options: [bi('An island', 'द्वीप'), bi('A plateau', 'पठार'), bi('A valley', 'घाटी')],
          answer: 0,
          why: bi('A piece of land with water all around is an island.', 'चारों ओर जल से घिरे भूखंड को द्वीप कहते हैं।'),
          scene: islandScene,
        },
      ],
    },
    {
      id: 'social-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: oceans', 'सही या गलत: महासागर'),
      rounds: [
        {
          statement: bi('There are five oceans in the book.', 'पुस्तक में पाँच महासागर बताए गए हैं।'),
          isTrue: true,
          why: bi('Pacific, Atlantic, Indian, Southern and Arctic.', 'प्रशांत, अटलांटिक, हिंद, दक्षिणी और आर्कटिक।'),
        },
        {
          statement: bi('Ocean water is good to drink.', 'महासागर का जल पीने योग्य है।'),
          isTrue: false,
          why: bi('Ocean water is salty, so we cannot drink it.', 'महासागर का जल खारा है, इसे पी नहीं सकते।'),
        },
        {
          statement: bi('The oceans are all joined together.', 'सभी महासागर आपस में जुड़े हुए हैं।'),
          isTrue: true,
          why: bi('Sea water flows from one ocean to another.', 'समुद्री जल एक महासागर से दूसरे में बहता है।'),
        },
        {
          statement: bi('The Indian Ocean is the biggest ocean.', 'हिंद महासागर सबसे बड़ा महासागर है।'),
          isTrue: false,
          why: bi('The Pacific is the biggest. The Indian is third.', 'सबसे बड़ा प्रशांत है। हिंद तीसरे स्थान पर है।'),
        },
        {
          statement: bi('Oceans bring rain to the continents.', 'महासागर महाद्वीपों में वर्षा लाते हैं।'),
          isTrue: true,
          why: bi('Clouds from the oceans bring rain, like the monsoon.', 'महासागरों के बादल वर्षा लाते हैं, जैसे मानसून।'),
        },
        {
          statement: bi('Land covers more than half of the Earth.', 'पृथ्वी के आधे से अधिक भाग पर भूमि है।'),
          isTrue: false,
          why: bi('Land is only about one-fourth.', 'भूमि केवल लगभग एक-चौथाई भाग पर है।'),
        },
        {
          statement: bi('The oceans are called the lungs of the Earth.', 'महासागरों को पृथ्वी के फेफड़े कहा जाता है।'),
          isTrue: true,
          why: bi('Ocean plants make half of the oxygen.', 'महासागर के पौधे आधी ऑक्सीजन बनाते हैं।'),
        },
      ],
    },
    {
      id: 'social-ch2-order-oceans',
      kind: 'order',
      title: bi('Oceans from big to small', 'महासागर: बड़े से छोटे'),
      rounds: [
        {
          prompt: bi('Put the oceans from largest to smallest.', 'महासागरों को बड़े से छोटे क्रम में लगाओ।'),
          items: [
            bi('Pacific', 'प्रशांत'),
            bi('Atlantic', 'अटलांटिक'),
            bi('Indian', 'हिंद'),
            bi('Southern', 'दक्षिणी'),
            bi('Arctic', 'आर्कटिक'),
          ],
          why: bi('Pacific, Atlantic, Indian, Southern, Arctic.', 'प्रशांत, अटलांटिक, हिंद, दक्षिणी, आर्कटिक।'),
        },
        {
          prompt: bi('Put the first three oceans from largest to smallest.', 'पहले तीन महासागर बड़े से छोटे क्रम में लगाओ।'),
          items: [bi('Pacific', 'प्रशांत'), bi('Atlantic', 'अटलांटिक'), bi('Indian', 'हिंद')],
          why: bi('The Indian Ocean is third in size.', 'हिंद महासागर आकार में तीसरा है।'),
        },
        {
          prompt: bi('Put the last three oceans from largest to smallest.', 'अंतिम तीन महासागर बड़े से छोटे क्रम में लगाओ।'),
          items: [bi('Indian', 'हिंद'), bi('Southern', 'दक्षिणी'), bi('Arctic', 'आर्कटिक')],
          why: bi('The Arctic is the smallest.', 'आर्कटिक सबसे छोटा है।'),
        },
        {
          prompt: bi('Put the continents from big to small.', 'महाद्वीपों को बड़े से छोटे क्रम में लगाओ।'),
          items: [bi('Asia', 'एशिया'), bi('Africa', 'अफ्रीका'), bi('North America', 'उत्तरी अमेरिका'), bi('South America', 'दक्षिणी अमेरिका')],
          why: bi('Asia is the biggest; South America is the smallest of these four.', 'इन चारों में एशिया सबसे बड़ा और दक्षिणी अमेरिका सबसे छोटा है।'),
        },
        {
          prompt: bi('Put these continents from big to small.', 'इन महाद्वीपों को बड़े से छोटे क्रम में लगाओ।'),
          items: [bi('Africa', 'अफ्रीका'), bi('Antarctica', 'अंटार्कटिका'), bi('Europe', 'यूरोप'), bi('Australia', 'आस्ट्रेलिया')],
          why: bi('Australia is the smallest continent.', 'आस्ट्रेलिया सबसे छोटा महाद्वीप है।'),
        },
      ],
    },
    {
      id: 'social-ch2-match',
      kind: 'match',
      title: bi('Match the words', 'मिलान करो'),
      rounds: [
        {
          prompt: bi('Match the word with its meaning.', 'शब्द का अर्थ से मिलान करो।'),
          pairs: [
            { left: bi('Ocean', 'महासागर'), right: bi('Very large water body', 'सबसे बड़ी जलराशि') },
            { left: bi('Continent', 'महाद्वीप'), right: bi('Very large land mass', 'भूमि का बड़ा निरंतर विस्तार') },
            { left: bi('Island', 'द्वीप'), right: bi('Land with water all around', 'चारों ओर जल से घिरी भूमि') },
          ],
          why: bi('These are the three words of the chapter.', 'ये अध्याय के तीन मुख्य शब्द हैं।'),
        },
        {
          prompt: bi('Match the sea or islands with the place.', 'सागर या द्वीपों का स्थान से मिलान करो।'),
          pairs: [
            { left: bi('Arabian Sea', 'अरब सागर'), right: bi('West of India', 'भारत के पश्चिम में') },
            { left: bi('Bay of Bengal', 'बंगाल की खाड़ी'), right: bi('East of India', 'भारत के पूर्व में') },
            { left: bi('Lakshadweep', 'लक्षद्वीप'), right: bi('In the Arabian Sea', 'अरब सागर में') },
            { left: bi('Andaman and Nicobar', 'अंडमान और निकोबार'), right: bi('In the Bay of Bengal', 'बंगाल की खाड़ी में') },
          ],
          why: bi('Both island groups belong to India.', 'दोनों द्वीप समूह भारत के हैं।'),
        },
        {
          prompt: bi('Match the count with the number of continents.', 'गिनती का महाद्वीपों की संख्या से मिलान करो।'),
          pairs: [
            { left: bi('Commonly used list', 'सामान्य रूप से प्रयुक्त सूची'), right: bi('7 continents', '7 महाद्वीप') },
            { left: bi('Olympic rings', 'ओलंपिक के छल्ले'), right: bi('5 inhabited continents', '5 बसे महाद्वीप') },
            { left: bi('Smallest list', 'सबसे छोटी सूची'), right: bi('4 continents', '4 महाद्वीप') },
          ],
          why: bi('Continents can be counted from 4 to 7.', 'महाद्वीपों को 4 से 7 तक गिना जा सकता है।'),
        },
        {
          prompt: bi('Match each fact with its number.', 'हर तथ्य का संख्या से मिलान करो।'),
          pairs: [
            { left: bi('Share of the Earth that is water', 'पृथ्वी का जल वाला भाग'), right: bi('3/4', '3/4') },
            { left: bi('Share that is land', 'पृथ्वी का भूमि वाला भाग'), right: bi('1/4', '1/4') },
            { left: bi('Year of the big tsunami', 'बड़ी सुनामी का वर्ष'), right: bi('2004', '2004') },
            { left: bi('World Oceans Day, June', 'विश्व महासागर दिवस, जून'), right: bi('8', '8') },
          ],
          why: bi('These numbers are from the chapter.', 'ये संख्याएँ अध्याय से हैं।'),
        },
        {
          prompt: bi('Match the place with what it is.', 'स्थान का उसके प्रकार से मिलान करो।'),
          pairs: [
            { left: bi('Greenland', 'ग्रीनलैंड'), right: bi('Biggest island', 'सबसे बड़ा द्वीप') },
            { left: bi('Pacific', 'प्रशांत'), right: bi('Biggest ocean', 'सबसे बड़ा महासागर') },
            { left: bi('Asia', 'एशिया'), right: bi('Biggest continent', 'सबसे बड़ा महाद्वीप') },
          ],
          why: bi('Each is the biggest of its kind.', 'हर एक अपने प्रकार में सबसे बड़ा है।'),
        },
      ],
    },
    {
      id: 'social-ch2-sort',
      kind: 'sort',
      title: bi('Ocean or continent?', 'महासागर या महाद्वीप?'),
      rounds: [
        {
          prompt: bi('Sort the names.', 'नामों को बाँटो।'),
          bins: [bi('Ocean', 'महासागर'), bi('Continent', 'महाद्वीप')],
          items: [
            { text: bi('Pacific', 'प्रशांत'), bin: 0 },
            { text: bi('Africa', 'अफ्रीका'), bin: 1 },
            { text: bi('Indian', 'हिंद'), bin: 0 },
            { text: bi('Europe', 'यूरोप'), bin: 1 },
            { text: bi('Arctic', 'आर्कटिक'), bin: 0 },
            { text: bi('Antarctica', 'अंटार्कटिका'), bin: 1 },
          ],
          why: bi('Oceans are water. Continents are land.', 'महासागर जल हैं। महाद्वीप भूमि हैं।'),
        },
        {
          prompt: bi('Where is each one?', 'ये कहाँ हैं?'),
          bins: [bi('In the Arabian Sea', 'अरब सागर में'), bi('In the Bay of Bengal', 'बंगाल की खाड़ी में')],
          items: [
            { text: bi('Lakshadweep', 'लक्षद्वीप'), bin: 0 },
            { text: bi('Andaman', 'अंडमान'), bin: 1 },
            { text: bi('Nicobar', 'निकोबार'), bin: 1 },
          ],
          why: bi('Lakshadweep is west; Andaman and Nicobar are east.', 'लक्षद्वीप पश्चिम में और अंडमान-निकोबार पूर्व में है।'),
        },
        {
          prompt: bi('Does it help the ocean or harm it?', 'यह महासागर की मदद करता है या हानि?'),
          bins: [bi('Harms', 'हानि पहुँचाता'), bi('Helps', 'मदद करता')],
          items: [
            { text: bi('Throwing plastic', 'प्लास्टिक फेंकना'), bin: 0 },
            { text: bi('Catching too many fish', 'बहुत अधिक मछली पकड़ना'), bin: 0 },
            { text: bi('Keeping beaches clean', 'तट साफ रखना'), bin: 1 },
            { text: bi('Not using plastic bags', 'प्लास्टिक थैली न लेना'), bin: 1 },
          ],
          why: bi('Plastic and over-fishing hurt sea life.', 'प्लास्टिक और अधिक मछली पकड़ना समुद्री जीवन को हानि पहुँचाते हैं।'),
        },
        {
          prompt: bi('Is it water or land?', 'यह जल है या भूमि?'),
          bins: [bi('Water', 'जल'), bi('Land', 'भूमि')],
          items: [
            { text: bi('Arabian Sea', 'अरब सागर'), bin: 0 },
            { text: bi('Greenland', 'ग्रीनलैंड'), bin: 1 },
            { text: bi('Bay of Bengal', 'बंगाल की खाड़ी'), bin: 0 },
            { text: bi('Asia', 'एशिया'), bin: 1 },
            { text: bi('Southern Ocean', 'दक्षिणी महासागर'), bin: 0 },
          ],
          why: bi('Seas and bays are water; islands and continents are land.', 'सागर और खाड़ी जल हैं; द्वीप और महाद्वीप भूमि हैं।'),
        },
        {
          prompt: bi('Sort the sea life.', 'समुद्री जीवों को बाँटो।'),
          bins: [bi('Sea plants', 'समुद्री पौधे'), bi('Sea animals', 'समुद्री जीव')],
          items: [
            { text: bi('Seaweed', 'शैवाल'), bin: 0 },
            { text: bi('Dolphin', 'डॉल्फिन'), bin: 1 },
            { text: bi('Shark', 'शार्क'), bin: 1 },
            { text: bi('Algae', 'काई'), bin: 0 },
          ],
          why: bi('Algae and seaweed are plants.', 'शैवाल और समुद्री काई पौधे हैं।'),
        },
      ],
    },
    {
      id: 'social-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The Earth looks ___ from space.', 'अंतरिक्ष से पृथ्वी ___ दिखती है।'),
          options: [bi('blue', 'नीली'), bi('red', 'लाल'), bi('green', 'हरी')],
          answer: 0,
          why: bi('Water makes the Earth look blue.', 'जल के कारण पृथ्वी नीली दिखती है।'),
        },
        {
          sentence: bi('Land surrounded by water is an ___.', 'चारों ओर जल से घिरे भूखंड को ___ कहते हैं।'),
          options: [bi('island', 'द्वीप'), bi('ocean', 'महासागर'), bi('plain', 'मैदान')],
          answer: 0,
          why: bi('That is the meaning of island.', 'यही द्वीप का अर्थ है।'),
        },
        {
          sentence: bi('The biggest island is ___.', 'सबसे बड़ा द्वीप ___ है।'),
          options: [bi('Greenland', 'ग्रीनलैंड'), bi('Lakshadweep', 'लक्षद्वीप'), bi('Antarctica', 'अंटार्कटिका')],
          answer: 0,
          why: bi('Greenland is the largest island.', 'ग्रीनलैंड विश्व का सबसे बड़ा द्वीप है।'),
        },
        {
          sentence: bi('India set up its first Antarctic base, ___, in 1983.', 'भारत ने 1983 में अंटार्कटिका में पहला बेस ___ बनाया।'),
          options: [bi('Dakshin Gangotri', 'दक्षिण गंगोत्री'), bi('Lakshadweep', 'लक्षद्वीप'), bi('Sagar', 'सागर')],
          answer: 0,
          why: bi('Dakshin Gangotri was the first base.', 'दक्षिण गंगोत्री पहला वैज्ञानिक बेस स्टेशन था।'),
        },
        {
          sentence: bi('A tsunami is caused by an undersea ___.', 'सुनामी समुद्र के नीचे ___ से आती है।'),
          options: [bi('earthquake', 'भूकंप'), bi('rainfall', 'वर्षा'), bi('snowfall', 'हिमपात')],
          answer: 0,
          why: bi('A strong earthquake or volcano makes the huge waves.', 'तीव्र भूकंप या ज्वालामुखी से ऊँची लहरें उठती हैं।'),
        },
        {
          sentence: bi('The ___ Ocean is the biggest.', '___ महासागर सबसे बड़ा है।'),
          options: [bi('Pacific', 'प्रशांत'), bi('Arctic', 'आर्कटिक'), bi('Southern', 'दक्षिणी')],
          answer: 0,
          why: bi('Pacific is first in size.', 'प्रशांत आकार में पहले स्थान पर है।'),
        },
      ],
    },
  ],
};
