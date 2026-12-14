/**
 * Chapter games for Class 6 Social Science, chapter 6: The Beginnings of Indian Civilisation (भारतीय सभ्यता का प्रारंभ).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch6-`.
 * Test: __tests__/chapterGames/class6/social/ch6.test.ts.
 *
 * Every answer follows the Hindi book (Class_6_Books/SST/fhes106.pdf). Numbers come from `FACTS` in the lessons file.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { boat, draw, label, sealStamp } from '@/lineart/gen/social/ch4-history-kit';
import { FACTS } from '@/lineart/lessons/social/ch6';

const m = (n: number) => bi(`${n} m`, `${n} मीटर`);
const city = (name: string) => FACTS.cities.find(c => c.name.en === name)!;

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 6,
  topicId: 'class6.social.6',
  games: [
    {
      id: 'social-ch6-harappa-quiz',
      kind: 'quiz',
      title: bi('Harappan quiz', 'हड़प्पा प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Why are its people called Harappans?', 'इसके निवासियों को हड़प्पावासी क्यों कहते हैं?'),
          options: [bi('Harappa was dug up first', 'हड़प्पा की खुदाई पहले हुई'), bi('A king was named Harappa', 'एक राजा का नाम हड़प्पा था'), bi('It was the biggest city', 'वह सबसे बड़ा नगर था')],
          answer: 0,
          why: bi('Harappa was the first city of this civilisation to be dug up.', 'हड़प्पा इस सभ्यता का खुदाई में मिला पहला नगर था।'),
        },
        {
          question: bi('Where is the famous Great Bath?', 'प्रसिद्ध महास्नानागार कहाँ है?'),
          options: [bi('Mohenjo-daro', 'मोहनजो-दड़ो'), bi('Dholavira', 'धौलावीरा'), bi('Lothal', 'लोथल')],
          answer: 0,
          why: bi('The Great Bath was found at Mohenjo-daro.', 'महास्नानागार मोहनजो-दड़ो में मिला है।'),
          scene: picture(d => {
            d.rect([90, 80], [230, 80 + 7 * 12], { stroke: 3, role: 'primary', fill: 'primary', fillOpacity: 0.2 });
            label(d, [160, 128], bi('Bath', 'स्नानागार'), { size: 14, role: 'primary' });
            label(d, [160, 190], bi(`${FACTS.bath.long} m × ${FACTS.bath.wide} m`, `${FACTS.bath.long} मी × ${FACTS.bath.wide} मी`), { size: 14 });
          }),
        },
        {
          question: bi('How long was the longest reservoir at Dholavira?', 'धौलावीरा का सबसे लंबा जलाशय कितना लंबा था?'),
          options: [m(FACTS.reservoir), m(FACTS.rockCut), m(FACTS.lothal.long)],
          answer: 0,
          why: bi(`The longest reservoir was ${FACTS.reservoir} metres long.`, `सबसे लंबा जलाशय ${FACTS.reservoir} मीटर लंबा था।`),
        },
        {
          question: bi('What was the big basin at Lothal probably used for?', 'लोथल का विशाल बेसिन संभवत: किसलिए था?'),
          options: [bi('A harbour for boats', 'नावों का बंदरगाह'), bi('A cricket ground', 'खेल का मैदान'), bi('A grain store', 'अनाज का गोदाम')],
          answer: 0,
          why: bi('Boats loaded and unloaded goods there.', 'वहाँ नावों से माल चढ़ाया और उतारा जाता था।'),
          scene: picture(d => {
            d.rect([60, 90], [260, 126], { stroke: 3, role: 'primary', fill: 'primary', fillOpacity: 0.2 });
            draw(d, boat, [120, 108], 9);
            draw(d, boat, [200, 108], 9);
            label(d, [160, 160], bi('Lothal basin', 'लोथल का बेसिन'), { size: 14 });
          }),
        },
        {
          question: bi('Which red stone beads did Harappans love most?', 'हड़प्पावासियों को कौन-से लाल पत्थर के मोती सबसे प्रिय थे?'),
          options: [bi('Carnelian', 'कार्नेलियन'), bi('Steatite', 'स्टीएटाइट'), bi('Bitumen', 'बिटुमन')],
          answer: 0,
          why: bi('Carnelian is a red stone found mostly in Gujarat.', 'कार्नेलियन लाल पत्थर है, जो अधिकतर गुजरात में मिलता है।'),
        },
        {
          question: bi('Seals were made of soft steatite. What was done to harden them?', 'मुहरें मुलायम स्टीएटाइट की थीं। उन्हें कठोर करने के लिए क्या किया जाता था?'),
          options: [bi('They were heated', 'उन्हें गरम किया जाता था'), bi('They were frozen', 'उन्हें ठंडा किया जाता था'), bi('They were painted', 'उन पर रंग किया जाता था')],
          answer: 0,
          why: bi('Steatite is soft, and heating makes it hard.', 'स्टीएटाइट मुलायम है, गरम करने पर कठोर हो जाता है।'),
          scene: picture(d => {
            draw(d, sealStamp, [160, 100], 50);
            label(d, [160, 190], bi('A seal', 'मुहर'), { size: 14 });
          }),
        },
        {
          question: bi('Which plant did Harappans grow first in Eurasia to weave cloth?', 'यूरेशिया में कपड़ा बुनने के लिए हड़प्पावासी पहले कौन-सा पौधा उगाते थे?'),
          options: [bi('Cotton', 'कपास'), bi('Wheat', 'गेहूँ'), bi('Banana', 'केला')],
          answer: 0,
          why: bi('They were first in Eurasia to grow cotton.', 'यूरेशिया में वे सबसे पहले कपास उगाते थे।'),
          scene: picture(d => {
            thing(d, 'plant', { at: [160, 110], size: 30 });
          }),
        },
      ],
    },
    {
      id: 'social-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: Harappans', 'सही या गलत: हड़प्पावासी'),
      rounds: [
        { statement: bi('Harappan cities had wide roads and drains.', 'हड़प्पा के नगरों में चौड़ी सड़कें और नालियाँ थीं।'), isTrue: true, why: bi('The cities were planned, with drains under the streets.', 'नगर सुनियोजित थे और सड़कों के नीचे नालियाँ थीं।') },
        { statement: bi('Harappans kept a big army and many weapons.', 'हड़प्पावासी बड़ी सेना और बहुत हथियार रखते थे।'), isTrue: false, why: bi('No army or weapons of war have been found.', 'सेना या युद्ध के हथियार नहीं मिले हैं।') },
        { statement: bi('The Sarasvati is a seasonal river today.', 'सरस्वती आज एक मौसमी नदी है।'), isTrue: true, why: bi('It flows only in the rainy season.', 'यह केवल वर्षा ऋतु में बहती है।') },
        { statement: bi('Harappan writing has been fully read.', 'हड़प्पा की लेखन-प्रणाली पूरी तरह पढ़ी जा चुकी है।'), isTrue: false, why: bi('The meaning of the signs is yet to be understood.', 'संकेतों का अर्थ अभी समझा जाना बाकी है।') },
        { statement: bi('Only a few Harappan houses had bathrooms.', 'हड़प्पा के केवल कुछ घरों में स्नानागार थे।'), isTrue: false, why: bi('Most houses had their own bathrooms.', 'अधिकांश घरों में अपने स्नानागार थे।') },
        { statement: bi('Harappans traded by land, river and sea.', 'हड़प्पावासी स्थल, नदी और समुद्र से व्यापार करते थे।'), isTrue: true, why: bi('They used all three routes.', 'वे तीनों मार्गों का उपयोग करते थे।') },
        { statement: bi('The civilisation ended because of a big war.', 'इस सभ्यता का अंत एक बड़े युद्ध से हुआ।'), isTrue: false, why: bi('No signs of war are found; less rain and a dry river fit better.', 'युद्ध के निशान नहीं मिले; कम वर्षा और सूखी नदी अधिक मेल खाती हैं।') },
      ],
    },
    {
      id: 'social-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each city with where it is today.', 'हर नगर को आज के उसके स्थान से मिलाओ।'),
          pairs: ['Dholavira', 'Rakhigarhi', 'Kalibangan', 'Mohenjo-daro'].map(n => ({ left: city(n).name, right: city(n).where })),
          why: bi('Dholavira is in Gujarat, Rakhigarhi in Haryana, Kalibangan in Rajasthan.', 'धौलावीरा गुजरात में, राखीगढ़ी हरियाणा में, कालीबंगा राजस्थान में है।'),
        },
        {
          prompt: bi('Match each thing with its use.', 'हर वस्तु को उसके उपयोग से मिलाओ।'),
          pairs: [
            { left: bi('Seal', 'मुहर'), right: bi('To know goods and traders', 'सामान और व्यापारी पहचानना') },
            { left: bi('Bead', 'मनका'), right: bi('Jewellery', 'आभूषण') },
            { left: bi('Weight stone', 'तौलने का पत्थर'), right: bi('To weigh goods', 'सामान तौलना') },
            { left: bi('Clay whistle', 'मिट्टी की सीटी'), right: bi('Play', 'खेल-मनोरंजन') },
          ],
        },
        {
          prompt: bi('Match each work with its example.', 'हर कार्य को उसके उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('Water management', 'जल प्रबंधन'), right: bi('Drains under streets', 'सड़कों के नीचे नालियाँ') },
            { left: bi('Town planning', 'नगर-योजना'), right: bi('Wide roads', 'चौड़ी सड़कें') },
            { left: bi('Sea trade', 'समुद्री व्यापार'), right: bi('Lothal harbour', 'लोथल का बंदरगाह') },
            { left: bi('Crafts', 'शिल्प'), right: bi('Shell bangles', 'शंख की चूड़ियाँ') },
            { left: bi('Farming', 'कृषि'), right: bi('Clay plough model', 'मिट्टी का हल') },
          ],
        },
        {
          prompt: bi('Match each material with what was made of it.', 'हर पदार्थ को उससे बनी वस्तु से मिलाओ।'),
          pairs: [
            { left: bi('Shell', 'शंख'), right: bi('Bangles', 'चूड़ियाँ') },
            { left: bi('Steatite', 'स्टीएटाइट'), right: bi('Seals', 'मुहरें') },
            { left: bi('Carnelian', 'कार्नेलियन'), right: bi('Beads', 'मोती') },
            { left: bi('Bronze', 'कांस्य'), right: bi('Mirror', 'दर्पण') },
          ],
        },
        {
          prompt: bi('Match each number with what it counts.', 'हर संख्या को उससे गिनी गई चीज से मिलाओ।'),
          pairs: [
            { left: bi(`${FACTS.bath.long} × ${FACTS.bath.wide} m`, `${FACTS.bath.long} × ${FACTS.bath.wide} मीटर`), right: bi('Great Bath', 'महास्नानागार') },
            { left: m(FACTS.reservoir), right: bi('Longest Dholavira reservoir', 'धौलावीरा का सबसे लंबा जलाशय') },
            { left: bi(`${FACTS.lothal.long} × ${FACTS.lothal.wide} m`, `${FACTS.lothal.long} × ${FACTS.lothal.wide} मीटर`), right: bi('Lothal basin', 'लोथल का बेसिन') },
            { left: bi(`${FACTS.wells}`, `${FACTS.wells}`), right: bi('Brick wells at Mohenjo-daro', 'मोहनजो-दड़ो के ईंट के कुएँ') },
          ],
        },
      ],
    },
    {
      id: 'social-ch6-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the story of the civilisation in order.', 'सभ्यता की कहानी को क्रम में लगाओ।'),
          items: [bi('Villages', 'गाँव'), bi('Towns', 'नगर'), bi('Big cities', 'महानगर'), bi('Cities empty', 'नगर खाली होने लगे'), bi('Small villages again', 'फिर छोटे गाँव')],
          why: bi('Villages grew into towns and big cities, then people went back to villages.', 'गाँव नगर और महानगर बने, फिर लोग गाँवों में लौट गए।'),
        },
        {
          prompt: bi('Put these years in order, earliest first.', 'इन वर्षों को क्रम में लगाओ, सबसे पुराना पहले।'),
          items: [bi(`${FACTS.townsFrom} BCE: villages become towns`, `${FACTS.townsFrom} सा.सं.पू.: गाँव नगर बने`), bi(`${FACTS.harappanFrom} BCE: big cities`, `${FACTS.harappanFrom} सा.सं.पू.: महानगर`), bi(`${FACTS.drySince} BCE: less rain`, `${FACTS.drySince} सा.सं.पू.: कम वर्षा`), bi(`${FACTS.declineAbout} BCE: decline`, `${FACTS.declineAbout} सा.सं.पू.: पतन`)],
          why: bi('BCE years count backwards, so a bigger number is older.', 'सा.सं.पू. के वर्ष उल्टे गिने जाते हैं, बड़ी संख्या पुरानी है।'),
        },
        {
          prompt: bi('Put the used water on its way out.', 'उपयोग किए पानी के बाहर जाने का क्रम लगाओ।'),
          items: [bi('Bathroom in the house', 'घर का स्नानागार'), bi('Small drain from the house', 'घर से छोटी नाली'), bi('Drain under the street', 'सड़क के नीचे नाली'), bi('Water flows out of the city', 'पानी नगर से बाहर')],
          why: bi('Used water ran into drains under the streets.', 'उपयोग किया पानी सड़कों के नीचे की नालियों में बहता था।'),
        },
        {
          prompt: bi('Put the Great Bath work in order.', 'महास्नानागार का काम क्रम में लगाओ।'),
          items: [bi('Fill with clean water', 'स्वच्छ पानी भरो'), bi('People use the bath', 'लोग स्नान करें'), bi('Empty it through the drain', 'नाली से खाली करो'), bi('Fill it again', 'फिर से भरो')],
          why: bi('The water was emptied from time to time and refilled with clean water.', 'पानी समय-समय पर खाली करके स्वच्छ पानी भरा जाता था।'),
        },
        {
          prompt: bi('Put trade by sea in order.', 'समुद्री व्यापार का क्रम लगाओ।'),
          items: [bi('Craft jewellery in the city', 'नगर में आभूषण बनाओ'), bi('Carry goods to the harbour', 'माल बंदरगाह ले जाओ'), bi('Load the boats', 'नावों में माल चढ़ाओ'), bi('Sail to far places', 'दूर स्थानों तक जाओ')],
          why: bi('Goods are made, taken to the harbour and loaded on boats.', 'माल बनता है, बंदरगाह पहुँचता है और नावों में चढ़ता है।'),
        },
      ],
    },
    {
      id: 'social-ch6-sort',
      kind: 'sort',
      title: bi('Sort the things', 'चीजों को बाँटो'),
      rounds: [
        {
          prompt: bi('Which city is in Pakistan and which in India today?', 'आज कौन-सा नगर पाकिस्तान में और कौन-सा भारत में है?'),
          bins: [bi('Pakistan', 'पाकिस्तान'), bi('India', 'भारत')],
          items: [
            { text: bi('Harappa', 'हड़प्पा'), bin: 0 },
            { text: bi('Mohenjo-daro', 'मोहनजो-दड़ो'), bin: 0 },
            { text: bi('Dholavira', 'धौलावीरा'), bin: 1 },
            { text: bi('Rakhigarhi', 'राखीगढ़ी'), bin: 1 },
            { text: bi('Kalibangan', 'कालीबंगा'), bin: 1 },
            { text: bi('Lothal', 'लोथल'), bin: 1 },
          ],
        },
        {
          prompt: bi('What was each thing made of?', 'हर वस्तु किससे बनी थी?'),
          bins: [bi('Stone', 'पत्थर'), bi('Bronze', 'कांस्य'), bi('Clay', 'मिट्टी')],
          items: [
            { text: bi('Weights', 'तौलने के पत्थर'), bin: 0 },
            { text: bi('Game board', 'खेल-बोर्ड'), bin: 0 },
            { text: bi('Mirror', 'दर्पण'), bin: 1 },
            { text: bi('Chisel', 'छैनी'), bin: 1 },
            { text: bi('Whistle', 'सीटी'), bin: 2 },
            { text: bi('Plough model', 'हल का प्रतिरूप'), bin: 2 },
          ],
        },
        {
          prompt: bi('Is it a food they grew, or from animals?', 'यह उगाया हुआ भोजन है या पशुओं से?'),
          bins: [bi('Grown', 'उगाया'), bi('From animals', 'पशुओं से')],
          items: [
            { text: bi('Wheat', 'गेहूँ'), bin: 0 },
            { text: bi('Barley', 'जौ'), bin: 0 },
            { text: bi('Pulses', 'दलहन'), bin: 0 },
            { text: bi('Fish', 'मछली'), bin: 1 },
            { text: bi('Meat', 'मांस'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a reason for the decline, or not found?', 'यह पतन का कारण है या नहीं मिला?'),
          bins: [bi('Reason agreed', 'मान्य कारण'), bi('No signs found', 'कोई निशान नहीं')],
          items: [
            { text: bi('Less rain', 'वर्षा की कमी'), bin: 0 },
            { text: bi('Dry weather', 'शुष्कता'), bin: 0 },
            { text: bi('Sarasvati dried up', 'सरस्वती का सूखना'), bin: 0 },
            { text: bi('War', 'युद्ध'), bin: 1 },
            { text: bi('Invasion', 'आक्रमण'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it about water works or about trade?', 'यह जल व्यवस्था का है या व्यापार का?'),
          bins: [bi('Water works', 'जल व्यवस्था'), bi('Trade', 'व्यापार')],
          items: [
            { text: bi('Drains', 'नालियाँ'), bin: 0 },
            { text: bi('Brick wells', 'ईंट के कुएँ'), bin: 0 },
            { text: bi('Reservoirs', 'जलाशय'), bin: 0 },
            { text: bi('Seals', 'मुहरें'), bin: 1 },
            { text: bi('Harbour', 'बंदरगाह'), bin: 1 },
            { text: bi('Carnelian beads', 'कार्नेलियन के मोती'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'social-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The civilisation is also called the Indus-___ civilisation.', 'इस सभ्यता को सिंधु-___ सभ्यता भी कहते हैं।'), options: [bi('Sarasvati', 'सरस्वती'), bi('Ganga', 'गंगा'), bi('Yamuna', 'यमुना')], answer: 0, why: bi('The Sarasvati river flowed in the east of the plains.', 'सरस्वती नदी मैदानों के पूर्व में बहती थी।') },
        { sentence: bi('The city is divided into the Upper Town and the ___ Town.', 'नगर ऊपरी नगर और ___ नगर में बँटा था।'), options: [bi('Lower', 'निचला'), bi('Middle', 'बीच का')], answer: 0, why: bi('Ordinary people lived in the Lower Town.', 'साधारण लोग निचले नगर में रहते थे।') },
        { sentence: bi('Mixing tin into copper makes ___.', 'तांबे में टिन मिलाने से ___ बनता है।'), options: [bi('bronze', 'कांस्य'), bi('iron', 'लोहा'), bi('steel', 'इस्पात')], answer: 0, why: bi('Bronze is harder than copper.', 'कांस्य तांबे से कठोर होता है।') },
        { sentence: bi('The Great Bath is at ___.', 'महास्नानागार ___ में है।'), options: [bi('Mohenjo-daro', 'मोहनजो-दड़ो'), bi('Lothal', 'लोथल'), bi('Kalibangan', 'कालीबंगा')], answer: 0, why: bi('It is the famous bath of Mohenjo-daro.', 'यह मोहनजो-दड़ो का प्रसिद्ध स्नानागार है।') },
        { sentence: bi('Harappan cities began to empty about ___ BCE.', 'हड़प्पा के नगर लगभग ___ सा.सं.पू. में खाली होने लगे।'), options: [bi(`${FACTS.declineAbout}`, `${FACTS.declineAbout}`), bi(`${FACTS.harappanFrom}`, `${FACTS.harappanFrom}`), bi(`${FACTS.townsFrom}`, `${FACTS.townsFrom}`)], answer: 0, why: bi('The decline began about 1900 BCE.', 'पतन लगभग 1900 सा.सं.पू. में शुरू हुआ।') },
        { sentence: bi('Harappans stored water in big ___.', 'हड़प्पावासी पानी बड़े ___ में जमा करते थे।'), options: [bi('reservoirs', 'जलाशयों'), bi('granaries', 'गोदामों')], answer: 0, why: bi('Dholavira had huge reservoirs.', 'धौलावीरा में विशाल जलाशय थे।') },
      ],
    },
  ],
};
