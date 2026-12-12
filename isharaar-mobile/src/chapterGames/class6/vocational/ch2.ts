/**
 * Chapter games for Class 6 Vocational Education, chapter 2: Biodiversity Register (जैव विविधता विवरणिका).
 * Book: Class_6_Books/vocational/fhkb102.pdf. Guide: docs/chapter-games-authoring.md. Game ids start with `vocational-ch2-`.
 * Test: __tests__/chapterGames/class6/vocational/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, thing } from '@/lineart/gen/figures';
import { LENS, NOTEBOOK } from '@/lineart/gen/vocational/ch1-common';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi, scene?: ReturnType<typeof picture>) => ({ question, options, answer, why, ...(scene ? { scene } : {}) });
const tf = (statement: Bi, isTrue: boolean, why: Bi) => ({ statement, isTrue, why });
const fb = (sentence: Bi, options: Bi[], answer: number, why: Bi) => ({ sentence, options, answer, why });

const lensPic = picture(d => {
  glyph(d, LENS, { at: [110, 110], size: 40 });
  thing(d, 'plant', { at: [220, 150], size: 26 });
  d.text([160, 40], bi('Look at the picture', 'चित्र को देखिए'), { size: 15 });
});
const bookPic = picture(d => {
  glyph(d, NOTEBOOK, { at: [100, 115], size: 50 });
  thing(d, 'tree', { at: [200, 160], size: 22 });
  animal(d, 'bird', { at: [255, 115], scale: 0.7 });
  d.text([160, 40], bi('Look at the picture', 'चित्र को देखिए'), { size: 15 });
});

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 6,
  subject: 'vocational',
  chapter: 2,
  topicId: 'class6.vocational.2',
  games: [
    {
      id: 'vocational-ch2-register-quiz',
      kind: 'quiz',
      title: bi('Biodiversity register quiz', 'जैव विविधता विवरणिका प्रश्नोत्तरी'),
      intro: bi('Choose the best answer.', 'सबसे अच्छा उत्तर चुनो।'),
      rounds: [
        q(bi('What is biodiversity?', 'जैव विविधता क्या है?'), [bi('The variety of living things', 'सजीव वस्तुओं की विविधता'), bi('A kind of soil', 'एक प्रकार की मिट्टी'), bi('A farm tool', 'खेती का औजार')], 0, bi('It means many kinds of living things.', 'इसका अर्थ है अनेक प्रकार के जीव।')),
        q(bi('What is a biodiversity register used for?', 'जैव विविधता विवरणिका किसलिए है?'), [bi('To record living things of a place', 'किसी स्थान के जीवों को लिखने के लिए'), bi('To sell crops', 'फसल बेचने के लिए'), bi('To make compost', 'खाद बनाने के लिए')], 0, bi('It documents the living things of an area.', 'इसमें क्षेत्र के जीवों का प्रलेखन होता है।'), bookPic),
        q(bi('Which name is the same in every language?', 'कौन-सा नाम सभी भाषाओं में समान है?'), [bi('Scientific name', 'वैज्ञानिक नाम'), bi('Local name', 'स्थानीय नाम'), bi('Nickname', 'उपनाम')], 0, bi('Scientists everywhere use it.', 'सभी वैज्ञानिक इसी का उपयोग करते हैं।')),
        q(bi('Alphonso, Kesar and Dashehari are...', 'अल्फांसो, केसर और दशहरी आम की...'), [bi('varieties of mango', 'किस्में हैं'), bi('names of seasons', 'ऋतुएँ हैं'), bi('names of weeds', 'खरपतवार हैं')], 0, bi('Variety means different kinds of one plant.', 'विविधता का अर्थ एक पौधे की भिन्न किस्में हैं।')),
        q(bi('What does a hand lens help us do?', 'आवर्धक लेंस से हम क्या कर पाते हैं?'), [bi('See small details', 'छोटी बारीकियाँ देखना'), bi('Water plants', 'पौधों को पानी देना'), bi('Dig soil', 'मिट्टी खोदना')], 0, bi('A lens makes small things look big.', 'लेंस छोटी चीजों को बड़ा दिखाता है।'), lensPic),
        q(bi('Who gives a GI tag?', 'जीआई टैग कौन देता है?'), [bi('The government', 'सरकार'), bi('A shop', 'दुकान'), bi('A school', 'विद्यालय')], 0, bi('It shows a plant of a special area.', 'यह विशेष क्षेत्र के पौधे की पहचान है।')),
        q(bi('When should we visit places to see changes?', 'बदलाव देखने के लिए स्थानों पर कब जाएँ?'), [bi('In different seasons', 'अलग-अलग मौसम में'), bi('Only once', 'केवल एक बार'), bi('Never', 'कभी नहीं')], 0, bi('Visits in many seasons show changes.', 'अलग-अलग मौसम में जाने से बदलाव दिखते हैं।')),
      ],
    },
    {
      id: 'vocational-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: biodiversity', 'सही या गलत: जैव विविधता'),
      rounds: [
        tf(bi('Microbes in the soil are also living things.', 'मिट्टी के सूक्ष्मजीव भी सजीव हैं।'), true, bi('Biodiversity includes tiny living things.', 'जैव विविधता में सूक्ष्मजीव भी आते हैं।')),
        tf(bi('We may pick any plant on a field trip.', 'क्षेत्र भ्रमण में कोई भी पौधा तोड़ सकते हैं।'), false, bi('Never harm any plant.', 'किसी पौधे को नुकसान न पहुँचाएँ।')),
        tf(bi('Wear shoes and cover hands and legs.', 'जूते पहनें और हाथ-पैर ढकें।'), true, bi('This protects us from mosquito bites.', 'इससे मच्छरों के काटने से बचाव होता है।')),
        tf(bi('Leave rubbish behind after the visit.', 'भ्रमण के बाद कूड़ा वहीं छोड़ दें।'), false, bi('Rubbish harms living things.', 'कूड़ा जीवों को हानि पहुँचाता है।')),
        tf(bi('Each group has at most 5 students.', 'हर समूह में अधिकतम 5 विद्यार्थी होते हैं।'), true, bi('The book says at most five students.', 'पुस्तक में अधिकतम पाँच विद्यार्थी लिखा है।')),
        tf(bi('Local names are the same in all languages.', 'स्थानीय नाम सभी भाषाओं में एक जैसे होते हैं।'), false, bi('Local names differ; scientific names do not.', 'स्थानीय नाम अलग होते हैं, वैज्ञानिक नहीं।')),
        tf(bi('A habitat that changes can make species disappear.', 'आवास बदलने से प्रजातियाँ विलुप्त हो सकती हैं।'), true, bi('Species lose their home.', 'प्रजातियाँ अपना घर खो देती हैं।')),
      ],
    },
    {
      id: 'vocational-ch2-match-words',
      kind: 'match',
      title: bi('Match the words', 'शब्दों को मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Variety', 'विविधता'), right: bi('Different kinds of one plant', 'एक पौधे की भिन्न किस्में') },
            { left: bi('Crop season', 'फसल का मौसम'), right: bi('When a crop is grown', 'जब फसल उगाई जाती है') },
            { left: bi('Scientific name', 'वैज्ञानिक नाम'), right: bi('Same in all languages', 'सभी भाषाओं में समान') },
          ],
        },
        {
          prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Pest', 'कीट'), right: bi('Harms plants', 'पौधों को हानि पहुँचाता है') },
            { left: bi('Pesticide', 'कीटनाशक'), right: bi('Controls pests', 'कीटों को रोकता है') },
            { left: bi('Weedicide', 'खरपतवारनाशक'), right: bi('Controls weeds', 'खरपतवार को रोकता है') },
            { left: bi('GI tag', 'जीआई टैग'), right: bi('Special area, high quality', 'विशेष क्षेत्र, उच्च गुणवत्ता') },
          ],
        },
        {
          prompt: bi('Match each part of the register with its example.', 'विवरणिका के भाग को उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('Crop plant', 'फसल पौधा'), right: bi('Onion', 'प्याज') },
            { left: bi('Fruit plant', 'फलदार पौधा'), right: bi('Mango', 'आम') },
            { left: bi('Fodder plant', 'चारा पौधा'), right: bi('Napier grass', 'नेपियर घास') },
            { left: bi('Weed', 'खरपतवार'), right: bi('Bermuda grass', 'बरमूडा घास') },
          ],
        },
        {
          prompt: bi('Match each place with what we may see.', 'स्थान को उससे मिलाओ जो वहाँ दिख सकता है।'),
          pairs: [
            { left: bi('Pond', 'तालाब'), right: bi('Fish and frogs', 'मछली और मेंढक') },
            { left: bi('Field', 'खेत'), right: bi('Crop plants', 'फसल के पौधे') },
            { left: bi('Garden', 'उद्यान'), right: bi('Flowers and butterflies', 'फूल और तितलियाँ') },
          ],
        },
        {
          prompt: bi('Match each way of finding out with its tool.', 'जानकारी के तरीके को साधन से मिलाओ।'),
          pairs: [
            { left: bi('Ask', 'पूछना'), right: bi('Teacher or elder', 'शिक्षक या बुजुर्ग') },
            { left: bi('Read', 'पढ़ना'), right: bi('Library book', 'पुस्तकालय की पुस्तक') },
            { left: bi('Point a camera', 'कैमरा दिखाना'), right: bi('Google Lens', 'गूगल लेंस') },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch2-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Making the register: put the steps in order.', 'विवरणिका बनाना: क्रम लगाओ।'),
          items: [bi('Choose places to visit', 'देखने के स्थान चुनो'), bi('Plan the visits', 'भ्रमण की योजना बनाओ'), bi('Visit and note', 'जाकर अवलोकन लिखो'), bi('Fill the tables', 'तालिकाएँ भरो'), bi('Present what you found', 'अपनी खोज प्रस्तुत करो')],
          why: bi('We choose, plan, visit, fill and then present.', 'पहले चुनते, योजना बनाते, जाते, भरते और फिर प्रस्तुत करते हैं।'),
        },
        {
          prompt: bi('Using Google Lens: put the steps in order.', 'गूगल लेंस का उपयोग: क्रम लगाओ।'),
          items: [bi('Open the Lens app', 'लेंस ऐप खोलो'), bi('Click the Lens icon', 'लेंस आइकन पर क्लिक करो'), bi('Point the camera at the plant', 'कैमरा पौधे की ओर करो'), bi('Press the shutter button', 'शटर बटन दबाओ')],
          why: bi('Open the app, then point and press.', 'पहले ऐप खोलो, फिर कैमरा करके बटन दबाओ।'),
        },
        {
          prompt: bi('A crop through the year: put in order.', 'फसल का क्रम लगाओ।'),
          items: [bi('Sow', 'बुवाई'), bi('Grow', 'वृद्धि'), bi('Harvest', 'कटाई')],
          why: bi('A crop is sown, grows and is harvested.', 'फसल बोई जाती है, बढ़ती है, फिर काटी जाती है।'),
        },
        {
          prompt: bi('Before a field trip: put the steps in order.', 'भ्रमण से पहले: क्रम लगाओ।'),
          items: [bi('Make a list of questions', 'प्रश्नों की सूची बनाओ'), bi('Make groups of 5', '5 के समूह बनाओ'), bi('Wear shoes, cover arms', 'जूते पहनो, हाथ ढको'), bi('Take notebook and lens', 'नोटबुक और लेंस लो')],
          why: bi('Prepare questions, groups and kit before leaving.', 'जाने से पहले प्रश्न, समूह और सामान तैयार करो।'),
        },
        {
          prompt: bi('Writing an entry: put the steps in order.', 'प्रविष्टि लिखना: क्रम लगाओ।'),
          items: [bi('Write the date and place', 'तारीख और स्थान लिखो'), bi('Write the habitat and weather', 'आवास और मौसम लिखो'), bi('Write the plant name', 'पौधे का नाम लिखो'), bi('Draw a sketch', 'रेखाचित्र बनाओ')],
          why: bi('First the visit details, then the plant details.', 'पहले भ्रमण का विवरण, फिर पौधे का।'),
        },
      ],
    },
    {
      id: 'vocational-ch2-sort',
      kind: 'sort',
      title: bi('Sort the register parts', 'विवरणिका की बातें बाँटो'),
      rounds: [
        {
          prompt: bi('Sort: which part of the register?', 'बाँटो: विवरणिका का कौन-सा भाग?'),
          bins: [bi('Fruit plant', 'फलदार पौधा'), bi('Weed', 'खरपतवार'), bi('Insect', 'कीट')],
          items: [
            { text: bi('Mango', 'आम'), bin: 0 },
            { text: bi('Bermuda grass', 'बरमूडा घास'), bin: 1 },
            { text: bi('Aphid', 'एफिड'), bin: 2 },
            { text: bi('Banana', 'केला'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort: do or do not on a field trip.', 'बाँटो: भ्रमण में करें या न करें।'),
          bins: [bi('Do', 'करें'), bi('Do not', 'न करें')],
          items: [
            { text: bi('Wear shoes', 'जूते पहनना'), bin: 0 },
            { text: bi('Disturb animals', 'जीवों को परेशान करना'), bin: 1 },
            { text: bi('Take rubbish back', 'कूड़ा वापस ले जाना'), bin: 0 },
            { text: bi('Harm plants', 'पौधों को नुकसान'), bin: 1 },
            { text: bi('Cover arms and legs', 'हाथ-पैर ढकना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort: scientific or local name?', 'बाँटो: वैज्ञानिक या स्थानीय नाम?'),
          bins: [bi('Scientific name', 'वैज्ञानिक नाम'), bi('Local name', 'स्थानीय नाम')],
          items: [
            { text: bi('Allium cepa', 'एलियम सेपा'), bin: 0 },
            { text: bi('Kanda (Marathi)', 'कांदा (मराठी)'), bin: 1 },
            { text: bi('Mangifera indica', 'मैंगीफेरा इंडिका'), bin: 0 },
            { text: bi('Pyaaz (Hindi)', 'प्याज (हिंदी)'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort: where to look or not?', 'बाँटो: देखने का स्थान या नहीं?'),
          bins: [bi('Rich in life', 'जीवन से भरा'), bi('Not suitable', 'उपयुक्त नहीं')],
          items: [
            { text: bi('Pond', 'तालाब'), bin: 0 },
            { text: bi('Garden', 'उद्यान'), bin: 0 },
            { text: bi('Closed cupboard', 'बंद अलमारी'), bin: 1 },
            { text: bi('Field', 'खेत'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort: ways to find out or not?', 'बाँटो: जानकारी का तरीका या नहीं?'),
          bins: [bi('Good way', 'ठीक तरीका'), bi('Not a good way', 'ठीक तरीका नहीं')],
          items: [
            { text: bi('Ask a teacher', 'शिक्षक से पूछना'), bin: 0 },
            { text: bi('Read a book', 'पुस्तक पढ़ना'), bin: 0 },
            { text: bi('Share personal details online', 'अंतर्जाल पर निजी जानकारी देना'), bin: 1 },
            { text: bi('Use an app with help', 'सहायता से ऐप चलाना'), bin: 0 },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        fb(bi('The register records the living things of a ___.', 'विवरणिका किसी ___ के जीवों को दर्ज करती है।'), [bi('place', 'स्थान'), bi('machine', 'मशीन')], 0, bi('It documents one area.', 'यह एक क्षेत्र का प्रलेखन है।')),
        fb(bi('Different kinds of one plant are called ___.', 'एक पौधे की भिन्न किस्मों को ___ कहते हैं।'), [bi('varieties', 'विविधता'), bi('tools', 'औजार'), bi('seasons', 'ऋतुएँ')], 0, bi('Mango has many varieties.', 'आम की कई किस्में हैं।')),
        fb(bi('A ___ is used to control pests.', 'कीटों को रोकने के लिए ___ का उपयोग होता है।'), [bi('pesticide', 'कीटनाशक'), bi('notebook', 'नोटबुक')], 0, bi('Pesticides control harmful pests.', 'कीटनाशक हानिकारक कीटों को रोकते हैं।')),
        fb(bi('Alphonso mango has a ___ tag.', 'अल्फांसो आम को ___ टैग मिला है।'), [bi('GI', 'जीआई'), bi('price', 'मूल्य')], 0, bi('It shows where it comes from.', 'यह उसके मूल स्थान को बताता है।')),
        fb(bi('Take a ___ to see small details.', 'बारीकियाँ देखने के लिए ___ ले जाइए।'), [bi('hand lens', 'आवर्धक लेंस'), bi('spade', 'फावड़ा')], 0, bi('A lens magnifies small things.', 'लेंस छोटी चीजों को बड़ा दिखाता है।')),
      ],
    },
  ],
};
