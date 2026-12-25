/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 5: Our Vibrant Country (हमारा जीवंत देश).
 * Book: Our Wondrous World, eeev105.pdf / ehev105.pdf. Game ids start with `c5-evs-ch5-`.
 * Test: __tests__/chapterGames/class5/evs/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { dhol, headgear, lionFace, spectacles, tiger, tricolour } from '@/lineart/gen/class5/evs/kit';
import { DANCES, FLAG, FREEDOM_YEAR, MANGO, REPUBLIC_YEAR, STATUE_OF_UNITY_M } from '@/lineart/lessons/class5/evs/ch5';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 5,
  topicId: 'class5.world.5',
  games: [
    {
      id: 'c5-evs-ch5-quiz',
      kind: 'quiz',
      title: bi('Our country quiz', 'हमारा देश प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The top band of our flag stands for what?', 'हमारे ध्वज की ऊपरी पट्टी किसका प्रतीक है?'),
          options: [bi('Strength and courage', 'शक्ति और साहस'), bi('Peace and truth', 'शांति और सत्य'), bi('Growth', 'वृद्धि')],
          answer: 0,
          why: bi('The top band is saffron: strength and courage.', 'ऊपरी पट्टी केसरिया है: शक्ति और साहस।'),
          scene: picture(d => {
            tricolour(d, [80, 50], [240, 170]);
            d.line([60, 70], [76, 70], { stroke: 3, role: 'accent' });
            d.text([44, 76], '?', { size: 18 });
          }),
        },
        {
          question: bi('Which is our national animal?', 'हमारा राष्ट्रीय पशु कौन-सा है?'),
          options: [bi('Lion', 'शेर'), bi('Elephant', 'हाथी'), bi('Tiger', 'बाघ')],
          answer: 2,
          why: bi('The tiger, with black stripes on orange.', 'नारंगी पर काली धारियों वाला बाघ।'),
          scene: picture(d => {
            ground(d);
            glyph(d, tiger, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Where do wild lions live in India today?', 'आज भारत में जंगली शेर कहाँ रहते हैं?'),
          options: [bi('Sundarbans', 'सुंदरबन'), bi('Gir forests, Gujarat', 'गिर वन, गुजरात'), bi('Ladakh', 'लद्दाख़')],
          answer: 1,
          why: bi('Only the Gir forests of Gujarat have wild lions now.', 'अब केवल गुजरात के गिर वनों में जंगली शेर हैं।'),
          scene: picture(d => {
            glyph(d, lionFace, { at: [160, 120], size: 70 });
          }),
        },
        {
          question: bi('These spectacles on a note are the symbol of which mission?', 'नोट पर यह चश्मा किस अभियान का प्रतीक है?'),
          options: [bi('Swachh Bharat', 'स्वच्छ भारत'), bi('Jal Shakti', 'जल शक्ति'), bi('Save Tigers', 'बाघ बचाओ')],
          answer: 0,
          why: bi('They are drawn from Gandhi ji’s spectacles, for a clean India.', 'ये गांधीजी के चश्मे से बने हैं, स्वच्छ भारत के लिए।'),
          scene: picture(d => {
            glyph(d, spectacles, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('Which state is known for this kind of pagri?', 'इस तरह की पगड़ी किस राज्य से जुड़ी है?'),
          options: [bi('Kerala', 'केरल'), bi('Assam', 'असम'), bi('Rajasthan', 'राजस्थान')],
          answer: 2,
          why: bi('Men in Rajasthan wear a colourful saafa or pagri.', 'राजस्थान में पुरुष रंग-बिरंगा साफ़ा या पगड़ी पहनते हैं।'),
          scene: picture(d => {
            glyph(d, headgear('pagri'), { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('How can a Deaf child enjoy this drum?', 'बधिर बच्चा इस ढोल का आनंद कैसे ले सकता है?'),
          options: [bi('Feel its beat by touch', 'छूकर उसकी थाप महसूस करे'), bi('Not at all', 'बिल्कुल नहीं'), bi('Only by looking at it', 'केवल देखकर')],
          answer: 0,
          why: bi('Each beat shakes the drum and floor, and we can feel it.', 'हर थाप ढोल और फ़र्श को कँपाती है, जिसे हम महसूस कर सकते हैं।'),
          scene: picture(d => {
            glyph(d, dhol, { at: [160, 120], size: 80 });
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: India', 'सही या गलत: भारत'),
      rounds: [
        { statement: bi(`India became free on 15 August ${FREEDOM_YEAR}.`, `भारत 15 अगस्त ${FREEDOM_YEAR} को स्वतंत्र हुआ।`), isTrue: true, why: bi('We celebrate Independence Day on that date.', 'उस दिन हम स्वतंत्रता दिवस मनाते हैं।') },
        { statement: bi('Republic Day marks the day India became free.', 'गणतंत्र दिवस आज़ादी मिलने का दिन है।'), isTrue: false, why: bi(`It marks the Constitution, followed from 26 January ${REPUBLIC_YEAR}.`, `यह 26 जनवरी ${REPUBLIC_YEAR} से लागू संविधान का दिन है।`) },
        { statement: bi('More than a thousand languages are used in India.', 'भारत में एक हज़ार से ज़्यादा भाषाएँ प्रयोग होती हैं।'), isTrue: true, why: bi('Few countries in the world use as many languages as India.', 'दुनिया में बहुत कम देशों में भारत जितनी भाषाएँ हैं।') },
        { statement: bi('The National Emblem shows three tigers.', 'राष्ट्रीय प्रतीक में तीन बाघ हैं।'), isTrue: false, why: bi('It shows three lions with the Ashoka Chakra below.', 'इसमें तीन शेर हैं और नीचे अशोक चक्र।') },
        { statement: bi('A forest has more kinds of living things than most gardens.', 'ज़्यादातर उपवनों से वन में अधिक प्रकार के जीव होते हैं।'), isTrue: true, why: bi('That diversity helps a forest care for itself.', 'यही विविधता वन को अपनी देखभाल में मदद करती है।') },
        { statement: bi('Helmets are needed only by soldiers.', 'हेलमेट केवल सैनिकों के लिए हैं।'), isTrue: false, why: bi('Builders, miners and two-wheeler riders need them too.', 'निर्माण-कर्मी, खनिक और दोपहिया सवारों को भी चाहिए।') },
        { statement: bi(`The Statue of Unity is ${STATUE_OF_UNITY_M} metres tall.`, `एकता की प्रतिमा ${STATUE_OF_UNITY_M} मीटर ऊँची है।`), isTrue: true, why: bi('It is the tallest statue in the world, in Gujarat.', 'यह गुजरात में विश्व की सबसे ऊँची प्रतिमा है।') },
        { statement: bi('Some notes have raised prints that can be felt.', 'कुछ नोटों पर उभरी छपाई होती है जिसे छुआ जा सकता है।'), isTrue: true, why: bi('They help people with low vision tell notes apart.', 'इससे कम देखने वाले लोग नोट पहचानते हैं।') },
      ],
    },
    {
      id: 'c5-evs-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        { prompt: bi('Match each part of the flag with its meaning.', 'ध्वज के हर भाग को उसके अर्थ से मिलाओ।'), pairs: FLAG.map(f => ({ left: f.part, right: f.means })) },
        { prompt: bi('Match each dance with its state.', 'हर नृत्य को उसके राज्य से मिलाओ।'), pairs: DANCES.map(x => ({ left: x.dance, right: x.state })) },
        { prompt: bi('Match the language with its word for mango.', 'भाषा को आम के लिए उसके शब्द से मिलाओ।'), pairs: MANGO.slice(1, 4).map(m => ({ left: m.lang, right: m.word })) },
        {
          prompt: bi('Match the date with the event.', 'तिथि को घटना से मिलाओ।'),
          pairs: [
            { left: bi(`15 August ${FREEDOM_YEAR}`, `15 अगस्त ${FREEDOM_YEAR}`), right: bi('India became free', 'भारत स्वतंत्र हुआ') },
            { left: bi(`26 January ${REPUBLIC_YEAR}`, `26 जनवरी ${REPUBLIC_YEAR}`), right: bi('Constitution followed', 'संविधान लागू हुआ') },
            { left: bi('Every 26 January', 'हर 26 जनवरी'), right: bi('Republic Day parade', 'गणतंत्र दिवस परेड') },
          ],
        },
        {
          prompt: bi('Match the headgear with who wears it.', 'सिर के पहनावे को पहनने वाले से मिलाओ।'),
          pairs: [
            { left: bi('Topi', 'टोपी'), right: bi('People of Himachal', 'हिमाचल के लोग') },
            { left: bi('Saafa', 'साफ़ा'), right: bi('Men of Rajasthan', 'राजस्थान के पुरुष') },
            { left: bi('Hard hat', 'सख़्त टोपी'), right: bi('Builders', 'निर्माण-कर्मी') },
            { left: bi('Road helmet', 'सड़क हेलमेट'), right: bi('Cyclists and riders', 'साइकिल व बाइक सवार') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch5-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Mountain or river? (from the National Anthem)', 'पर्वत या नदी? (राष्ट्रगान से)'),
          bins: [bi('Mountain', 'पर्वत'), bi('River', 'नदी')],
          items: [
            { text: bi('Vindhya', 'विंध्य'), bin: 0 },
            { text: bi('Ganga', 'गंगा'), bin: 1 },
            { text: bi('Himachal', 'हिमाचल'), bin: 0 },
            { text: bi('Yamuna', 'यमुना'), bin: 1 },
          ],
          why: bi('The anthem names the Vindhya and Himalaya ranges and the Ganga and Yamuna rivers.', 'राष्ट्रगान में विंध्य, हिमाचल पर्वत और गंगा, यमुना नदियाँ हैं।'),
        },
        {
          prompt: bi('Old practice or new technology?', 'पुरानी परंपरा या नई तकनीक?'),
          bins: [bi('Old practice', 'पुरानी परंपरा'), bi('New technology', 'नई तकनीक')],
          items: [
            { text: bi('Yoga', 'योग'), bin: 0 },
            { text: bi('Rockets', 'रॉकेट'), bin: 1 },
            { text: bi('Ayurveda', 'आयुर्वेद'), bin: 0 },
            { text: bi('Paying by phone', 'फ़ोन से भुगतान'), bin: 1 },
            { text: bi('Meditation', 'ध्यान'), bin: 0 },
            { text: bi('Fast trains', 'तेज़ ट्रेनें'), bin: 1 },
          ],
        },
        {
          prompt: bi('Garden or forest?', 'उपवन या वन?'),
          bins: [bi('Garden', 'उपवन'), bi('Forest', 'वन')],
          items: [
            { text: bi('Few kinds of plants', 'कम प्रकार के पौधे'), bin: 0 },
            { text: bi('Many animals and insects', 'अनेक पशु और कीट'), bin: 1 },
            { text: bi('Needs watering daily', 'रोज़ पानी चाहिए'), bin: 0 },
            { text: bi('Looks after itself', 'अपनी देखभाल ख़ुद'), bin: 1 },
          ],
        },
        {
          prompt: bi('Drum or not a drum?', 'ढोल है या नहीं?'),
          bins: [bi('Drum', 'ढोल'), bi('Not a drum', 'ढोल नहीं')],
          items: [
            { text: bi('Tabla', 'तबला'), bin: 0 },
            { text: bi('Sitar', 'सितार'), bin: 1 },
            { text: bi('Mridangam', 'मृदंग'), bin: 0 },
            { text: bi('Shehnai', 'शहनाई'), bin: 1 },
            { text: bi('Nagara', 'नगाड़ा'), bin: 0 },
          ],
        },
        {
          prompt: bi('National symbol or state symbol?', 'राष्ट्रीय प्रतीक या राज्य का प्रतीक?'),
          bins: [bi('National', 'राष्ट्रीय'), bi('Differs by state', 'राज्य-अनुसार अलग')],
          items: [
            { text: bi('Tiger', 'बाघ'), bin: 0 },
            { text: bi('Peacock', 'मोर'), bin: 0 },
            { text: bi('State bird', 'राज्य पक्षी'), bin: 1 },
            { text: bi('State flower', 'राज्य पुष्प'), bin: 1 },
            { text: bi('Three-lion emblem', 'तीन शेरों वाला प्रतीक'), bin: 0 },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch5-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Read the flag from top to bottom.', 'ध्वज को ऊपर से नीचे पढ़ो।'), items: [bi('Saffron band', 'केसरिया पट्टी'), bi('White band with chakra', 'चक्र वाली सफ़ेद पट्टी'), bi('Green band', 'हरी पट्टी')] },
        { prompt: bi('Put these in time order.', 'समय के क्रम में लगाओ।'), items: [bi('People struggle for freedom', 'लोग आज़ादी के लिए लड़ते हैं'), bi(`India becomes free (${FREEDOM_YEAR})`, `भारत स्वतंत्र होता है (${FREEDOM_YEAR})`), bi(`Constitution followed (${REPUBLIC_YEAR})`, `संविधान लागू (${REPUBLIC_YEAR})`)] },
        { prompt: bi('Republic Day in school.', 'विद्यालय में गणतंत्र दिवस।'), items: [bi('Gather round the flagpole', 'ध्वज-स्तंभ के पास जुटो'), bi('Head teacher pulls the rope', 'प्रधानाध्यापक डोरी खींचते हैं'), bi('The flag opens out', 'ध्वज खुल जाता है'), bi('Stand for the anthem', 'राष्ट्रगान के लिए खड़े हो')] },
        { prompt: bi('Find the hidden picture on a note.', 'नोट पर छिपा चित्र ढूँढो।'), items: [bi('Take a note', 'एक नोट लो'), bi('Hold it up to the light', 'रोशनी की ओर पकड़ो'), bi('Look at the clear patch', 'साफ़ हिस्से को देखो'), bi('See the small picture', 'छोटा चित्र देखो')] },
        { prompt: bi('Run a cultural fair.', 'सांस्कृतिक मेला लगाओ।'), items: [bi('Form groups', 'समूह बनाओ'), bi('Give each a state', 'हर एक को राज्य दो'), bi('Find out about it', 'उसके बारे में पता करो'), bi('Set up booths', 'स्टॉल लगाओ'), bi('Share in a circle', 'घेरे में बताओ')] },
      ],
    },
    {
      id: 'c5-evs-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('We celebrate Republic Day on 26 ___.', 'हम गणतंत्र दिवस 26 ___ को मनाते हैं।'), options: [bi('August', 'अगस्त'), bi('January', 'जनवरी'), bi('October', 'अक्टूबर')], answer: 1, why: bi(`The Constitution was followed from 26 January ${REPUBLIC_YEAR}.`, `संविधान 26 जनवरी ${REPUBLIC_YEAR} से लागू हुआ।`) },
        { sentence: bi('The ___ is our national bird.', '___ हमारा राष्ट्रीय पक्षी है।'), options: [bi('peacock', 'मोर'), bi('crow', 'कौआ'), bi('parrot', 'तोता')], answer: 0, why: bi('It has a crown and fans out its tail.', 'इसके सिर पर मुकुट है और यह पूँछ फैलाता है।') },
        { sentence: bi('The Constitution is a special book of ___.', 'संविधान ___ की विशेष पुस्तक है।'), options: [bi('songs', 'गीतों'), bi('maps', 'मानचित्रों'), bi('rules', 'नियमों')], answer: 2, why: bi('Rules help a country run smoothly and keep people safe.', 'नियम देश को सही चलाते और लोगों को सुरक्षित रखते हैं।') },
        { sentence: bi('In Tamil, a mango is called ___.', 'तमिल में आम को ___ कहते हैं।'), options: [bi('amba', 'आंबा'), bi('mampalam', 'मांपलम'), bi('mamidi', 'मामिडि')], answer: 1, why: bi('Amba is Marathi; mamidi is Telugu.', 'आंबा मराठी है; मामिडि तेलुगु।') },
        { sentence: bi('Riders of two-wheelers must wear a ___.', 'दोपहिया सवारों को ___ पहनना चाहिए।'), options: [bi('helmet', 'हेलमेट'), bi('topi', 'टोपी'), bi('scarf', 'दुपट्टा')], answer: 0, why: bi('A helmet prevents serious head injuries.', 'हेलमेट सिर की गंभीर चोटों से बचाता है।') },
        { sentence: bi('Kathakali comes from ___.', 'कथकली ___ से है।'), options: [bi('Odisha', 'ओडिशा'), bi('Manipur', 'मणिपुर'), bi('Kerala', 'केरल')], answer: 2, why: bi('Odissi is from Odisha and Manipuri from Manipur.', 'ओडिसी ओडिशा से और मणिपुरी मणिपुर से है।') },
      ],
    },
  ],
};
