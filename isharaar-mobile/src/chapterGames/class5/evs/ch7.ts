/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 7: Energy — How Things Work (ऊर्जा — वस्तुएँ कैसे कार्य करती हैं?).
 * Book: Our Wondrous World, eeev107.pdf / ehev107.pdf. Game ids start with `c5-evs-ch7-`.
 * Test: __tests__/chapterGames/class5/evs/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { solarPanel } from '@/lineart/gen/science/ch11-treasures';
import { flame } from '@/lineart/gen/science/ch7-9-lab';
import { magnifier } from '@/lineart/gen/social/ch4-history-kit';
import { balloon, battery, pinwheel } from '@/lineart/gen/class5/evs/kit';
import { CHAINS, SAFETY } from '@/lineart/lessons/class5/evs/ch7';

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 7,
  topicId: 'class5.world.7',
  games: [
    {
      id: 'c5-evs-ch7-quiz',
      kind: 'quiz',
      title: bi('Energy quiz', 'ऊर्जा प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What pushes a released balloon forward?', 'छोड़े गए गुब्बारे को आगे क्या धकेलता है?'),
          options: [bi('Air rushing out', 'निकलती हवा'), bi('Sunlight', 'धूप'), bi('Electricity', 'विद्युत')],
          answer: 0,
          why: bi('Air escaping from the back pushes the balloon the other way.', 'पीछे से निकलती हवा गुब्बारे को उलटी ओर धकेलती है।'),
          scene: picture(d => {
            glyph(d, balloon, { at: [160, 120], size: 60 });
          }),
        },
        {
          question: bi('What does a solar panel turn sunlight into?', 'सौर पैनल धूप को किसमें बदलता है?'),
          options: [bi('Water', 'पानी'), bi('Electricity', 'विद्युत'), bi('Smoke', 'धुआँ')],
          answer: 1,
          why: bi('Solar electricity makes no smoke: it is clean energy.', 'सौर बिजली धुआँ नहीं बनाती: यह स्वच्छ ऊर्जा है।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'sun', { at: [60, 50], size: 22 });
            glyph(d, solarPanel, { at: [180, 150], size: 60 });
          }),
        },
        {
          question: bi('What makes a pinwheel spin?', 'फिरकी किससे घूमती है?'),
          options: [bi('A battery', 'बैटरी'), bi('Oil', 'तेल'), bi('Wind', 'पवन')],
          answer: 2,
          why: bi('Moving air pushes the blades round.', 'चलती हवा पंखुड़ियों को घुमाती है।'),
          scene: picture(d => {
            glyph(d, pinwheel, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('What is the fuel in a lit diya?', 'जलते दीपक में ईंधन क्या है?'),
          options: [bi('Oil', 'तेल'), bi('Clay', 'मिट्टी'), bi('Water', 'पानी')],
          answer: 0,
          why: bi('A diya with a dry wick soon goes out; oil keeps it burning.', 'सूखी बाती वाला दीपक जल्दी बुझता है; तेल उसे जलाए रखता है।'),
          scene: picture(d => {
            d.path([[120, 150], [140, 170], [180, 170], [200, 150]], { stroke: 3 });
            d.line([120, 150], [200, 150], { stroke: 2.5 });
            d.line([166, 150], [176, 130], { stroke: 2 });
            flame(d, [176, 130], 22, { at: 0.4 });
          }),
        },
        {
          question: bi('What does a battery do?', 'बैटरी क्या करती है?'),
          options: [bi('Makes smoke', 'धुआँ बनाती है'), bi('Stores energy', 'ऊर्जा संचित करती है'), bi('Cools water', 'पानी ठंडा करती है')],
          answer: 1,
          why: bi('A torch or toy uses the energy stored in its battery.', 'टॉर्च या खिलौना बैटरी में संचित ऊर्जा लेता है।'),
          scene: picture(d => {
            glyph(d, battery, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('How can you use this magnifying glass safely?', 'यह आवर्धक लेंस सुरक्षित रूप से कैसे चलाओगे?'),
          options: [bi('Only with an adult', 'केवल बड़ों के साथ'), bi('Point it at a friend', 'दोस्त की ओर करो'), bi('Look at the Sun', 'सूर्य को देखो')],
          answer: 0,
          why: bi('Focused sunlight can burn paper, skin and eyes.', 'केंद्रित धूप कागज़, त्वचा और आँखें जला सकती है।'),
          scene: picture(d => {
            glyph(d, magnifier, { at: [160, 120], size: 70 });
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: energy', 'सही या गलत: ऊर्जा'),
      rounds: [
        { statement: bi('Our brain uses energy even while we sleep.', 'सोते समय भी हमारा मस्तिष्क ऊर्जा लेता है।'), isTrue: true, why: bi('Thinking, sitting and sleeping all use energy from food.', 'सोचना, बैठना और सोना, सबमें भोजन की ऊर्जा लगती है।') },
        { statement: bi('Burning coal for electricity keeps the air clean.', 'बिजली के लिए कोयला जलाने से हवा साफ़ रहती है।'), isTrue: false, why: bi('It gives off smoke and harmful gases.', 'इससे धुआँ और हानिकारक गैसें निकलती हैं।') },
        { statement: bi('Water in a sunny cup gets warmer than water in shade.', 'धूप वाले कप का पानी छाया वाले से ज़्यादा गरम होता है।'), isTrue: true, why: bi('Sunlight gives heat energy.', 'धूप ऊष्मा ऊर्जा देती है।') },
        { statement: bi('An LED bulb needs more electricity than an old bulb for the same light.', 'उतने प्रकाश के लिए LED बल्ब पुराने बल्ब से ज़्यादा बिजली लेता है।'), isTrue: false, why: bi('LEDs use less: that is energy efficiency.', 'LED कम लेते हैं: यही ऊर्जा दक्षता है।') },
        { statement: bi('Animals get their energy from food, just like us.', 'जीव भी हमारी तरह भोजन से ऊर्जा पाते हैं।'), isTrue: true, why: bi('Every living thing runs on the energy in its food.', 'हर जीव अपने भोजन की ऊर्जा से चलता है।') },
        { statement: bi('It is fine to fix a broken wire yourself.', 'टूटा तार ख़ुद ठीक करना ठीक है।'), isTrue: false, why: bi('Stay away and tell an adult.', 'दूर रहो और बड़ों को बताओ।') },
        { statement: bi('An airport in Kerala runs fully on solar energy.', 'केरल का एक हवाई अड्डा पूरी तरह सौर ऊर्जा से चलता है।'), isTrue: true, why: bi('Cochin airport was the first in the world to do this.', 'कोचीन हवाई अड्डा ऐसा करने वाला विश्व में पहला था।') },
        { statement: bi('Sailing ships used electricity to cross the sea.', 'पाल वाले जहाज़ समुद्र पार करने के लिए बिजली लेते थे।'), isTrue: false, why: bi('Their big sails caught the wind.', 'उनकी बड़ी पालें हवा पकड़ती थीं।') },
      ],
    },
    {
      id: 'c5-evs-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        { prompt: bi('Match each source with its use.', 'हर स्रोत को उसके उपयोग से मिलाओ।'), pairs: CHAINS.map(c => ({ left: c.source, right: c.use })) },
        {
          prompt: bi('Match the device with what it gives.', 'उपकरण को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Fan', 'पंखा'), right: bi('Movement', 'गति') },
            { left: bi('Bulb', 'बल्ब'), right: bi('Light', 'प्रकाश') },
            { left: bi('Iron', 'इस्त्री'), right: bi('Heat', 'ऊष्मा') },
            { left: bi('Fridge', 'फ़्रिज'), right: bi('Cooling', 'ठंडक') },
          ],
        },
        {
          prompt: bi('Match the thing with its fuel.', 'चीज़ को उसके ईंधन से मिलाओ।'),
          pairs: [
            { left: bi('Car', 'कार'), right: bi('Petrol or diesel', 'पेट्रोल या डीज़ल') },
            { left: bi('Diya', 'दीपक'), right: bi('Oil', 'तेल') },
            { left: bi('Kitchen stove', 'रसोई का चूल्हा'), right: bi('Cooking gas', 'रसोई गैस') },
            { left: bi('Our body', 'हमारा शरीर'), right: bi('Food', 'भोजन') },
          ],
        },
        {
          prompt: bi('Match the toy with what moves it.', 'खिलौने को उसे चलाने वाली चीज़ से मिलाओ।'),
          pairs: [
            { left: bi('Pinwheel', 'फिरकी'), right: bi('Wind', 'पवन') },
            { left: bi('Water wheel', 'पानी का पहिया'), right: bi('Flowing water', 'बहता पानी') },
            { left: bi('Balloon rocket', 'गुब्बारा रॉकेट'), right: bi('Air rushing out', 'निकलती हवा') },
            { left: bi('Toy car', 'खिलौना कार'), right: bi('Battery', 'बैटरी') },
          ],
        },
        {
          prompt: bi('Match the place with its fact.', 'स्थान को उसके तथ्य से मिलाओ।'),
          pairs: [
            { left: bi('Bhadla, Rajasthan', 'भादला, राजस्थान'), right: bi('Huge solar park', 'विशाल सौर पार्क') },
            { left: bi('Cochin airport', 'कोचीन हवाई अड्डा'), right: bi('Runs on sunlight', 'धूप से चलता है') },
            { left: bi('Hill villages', 'पहाड़ी गाँव'), right: bi('Gharaat water mills', 'घराट पनचक्कियाँ') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch7-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Clean energy or smoky energy?', 'स्वच्छ ऊर्जा या धुएँ वाली ऊर्जा?'),
          bins: [bi('Clean', 'स्वच्छ'), bi('Smoky', 'धुएँ वाली')],
          items: [
            { text: bi('Solar panel', 'सौर पैनल'), bin: 0 },
            { text: bi('Burning coal', 'कोयला जलाना'), bin: 1 },
            { text: bi('Windmill', 'पवनचक्की'), bin: 0 },
            { text: bi('Wood fire', 'लकड़ी की आग'), bin: 1 },
            { text: bi('Falling water', 'गिरता पानी'), bin: 0 },
          ],
        },
        {
          prompt: bi('Safe or unsafe with electricity?', 'विद्युत के साथ सुरक्षित या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Unsafe', 'असुरक्षित')],
          items: [
            { text: bi('Tell an adult', 'बड़ों को बताओ'), bin: 0 },
            { text: bi('Poke a socket', 'सॉकेट में कुछ डालो'), bin: 1 },
            { text: bi('Play by a transformer', 'ट्रांसफ़ॉर्मर के पास खेलो'), bin: 1 },
            { text: bi('Keep away from fallen wires', 'गिरे तारों से दूर रहो'), bin: 0 },
            { text: bi('Touch a plugged-in wire', 'प्लग लगा तार छुओ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Runs on electricity or on fuel?', 'विद्युत से चलता है या ईंधन से?'),
          bins: [bi('Electricity', 'विद्युत'), bi('Fuel', 'ईंधन')],
          items: [
            { text: bi('Fan', 'पंखा'), bin: 0 },
            { text: bi('Diya', 'दीपक'), bin: 1 },
            { text: bi('Bulb', 'बल्ब'), bin: 0 },
            { text: bi('Scooter', 'स्कूटर'), bin: 1 },
            { text: bi('Fridge', 'फ़्रिज'), bin: 0 },
          ],
        },
        {
          prompt: bi('Light, heat or movement?', 'प्रकाश, ऊष्मा या गति?'),
          bins: [bi('Light', 'प्रकाश'), bi('Heat', 'ऊष्मा'), bi('Movement', 'गति')],
          items: [
            { text: bi('A torch', 'टॉर्च'), bin: 0 },
            { text: bi('Warm water in the sun', 'धूप में गरम पानी'), bin: 1 },
            { text: bi('A spinning windmill', 'घूमती पवनचक्की'), bin: 2 },
            { text: bi('A glowing bulb', 'जलता बल्ब'), bin: 0 },
            { text: bi('A hot iron', 'गरम इस्त्री'), bin: 1 },
            { text: bi('A running child', 'दौड़ता बच्चा'), bin: 2 },
          ],
        },
        {
          prompt: bi('Saves energy or wastes it?', 'ऊर्जा बचाता है या बर्बाद करता है?'),
          bins: [bi('Saves', 'बचाता है'), bi('Wastes', 'बर्बाद करता है')],
          items: [
            { text: bi('LED bulbs', 'LED बल्ब'), bin: 0 },
            { text: bi('Lights on in an empty room', 'ख़ाली कमरे में जलती बत्ती'), bin: 1 },
            { text: bi('Drying clothes in the sun', 'धूप में कपड़े सुखाना'), bin: 0 },
            { text: bi('Fan on with no one there', 'बिना किसी के चलता पंखा'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch7-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make a balloon rocket.', 'गुब्बारा रॉकेट बनाओ।'), items: [bi('Blow up the balloon', 'गुब्बारा फुलाओ'), bi('Tape it to a straw', 'स्ट्रॉ पर चिपकाओ'), bi('Thread a string through', 'धागा पिरोओ'), bi('Hold the string tight', 'धागा कसकर पकड़ो'), bi('Let go of the balloon', 'गुब्बारा छोड़ो')] },
        { prompt: bi('Make a pinwheel.', 'फिरकी बनाओ।'), items: [bi('Take a paper square', 'कागज़ का वर्ग लो'), bi('Draw both diagonals', 'दोनों विकर्ण बनाओ'), bi('Cut halfway along them', 'आधा काटो'), bi('Pin corners to a stick', 'कोने डंडी पर पिन करो'), bi('Hold it in the wind', 'हवा में पकड़ो')] },
        { prompt: bi('Do the sun and shade test.', 'धूप और छाया वाला प्रयोग करो।'), items: [bi('Fill two cups', 'दो कप भरो'), bi('One in sun, one in shade', 'एक धूप में, एक छाया में'), bi('Wait 15 to 20 minutes', '15 से 20 मिनट रुको'), bi('Touch both and compare', 'दोनों छूकर तुलना करो')] },
        { prompt: bi('Follow the energy chain.', 'ऊर्जा की कड़ी के क्रम में लगाओ।'), items: [CHAINS[1].source, CHAINS[1].type, CHAINS[1].use] },
        { prompt: bi('Make a water wheel.', 'पानी का पहिया बनाओ।'), items: [bi('Push spoons into a cup', 'कप में चम्मच लगाओ'), bi('Put a pencil through it', 'उसमें पेंसिल डालो'), bi('Rest it on a container', 'बर्तन पर टिकाओ'), bi('Pour water on it', 'उस पर पानी डालो')] },
      ],
    },
    {
      id: 'c5-evs-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('___ is what makes things move, glow, heat up or cool down.', '___ से चीज़ें चलती, चमकती, गरम या ठंडी होती हैं।'), options: [bi('Energy', 'ऊर्जा'), bi('Shade', 'छाया'), bi('Dust', 'धूल')], answer: 0, why: bi('Energy is behind every change around us.', 'हमारे आसपास हर बदलाव के पीछे ऊर्जा है।') },
        { sentence: bi('A plucked rubber band shakes fast: this is called ___.', 'खींचकर छोड़ा रबर बैंड तेज़ी से काँपता है: इसे ___ कहते हैं।'), options: [bi('melting', 'पिघलना'), bi('vibration', 'कंपन'), bi('drying', 'सूखना')], answer: 1, why: bi('You can see and feel the band vibrate.', 'बैंड का कंपन देखा और महसूस किया जा सकता है।') },
        { sentence: bi('Petrol and diesel are ___ for vehicles.', 'पेट्रोल और डीज़ल वाहनों के लिए ___ हैं।'), options: [bi('food', 'भोजन'), bi('toys', 'खिलौने'), bi('fuels', 'ईंधन')], answer: 2, why: bi('Fuel is to a car what food is to us.', 'ईंधन कार के लिए वैसा है जैसा भोजन हमारे लिए।') },
        { sentence: bi('Electricity from sun, wind or water is called ___ energy.', 'सूर्य, पवन या पानी से बनी बिजली ___ ऊर्जा कहलाती है।'), options: [bi('clean', 'स्वच्छ'), bi('dirty', 'गंदी'), bi('stored', 'संचित')], answer: 0, why: bi('It makes no smoke or waste.', 'इससे धुआँ या कचरा नहीं बनता।') },
        { sentence: bi('In hill villages, water mills called ___ grind grain.', 'पहाड़ी गाँवों में ___ नाम की पनचक्कियाँ अनाज पीसती हैं।'), options: [bi('windmills', 'पवनचक्कियाँ'), bi('gharaats', 'घराट'), bi('diyas', 'दीपक')], answer: 1, why: bi('Flowing water turns their wheels.', 'बहता पानी उनके पहिये घुमाता है।') },
        { sentence: bi('If you see a fallen pole, stay away and tell an ___.', 'गिरा खंभा दिखे तो दूर रहो और किसी ___ को बताओ।'), options: [bi('animal', 'जानवर'), bi('adult', 'बड़े'), bi('ant', 'चींटी')], answer: 1, why: bi(SAFETY[2].en, SAFETY[2].hi) },
      ],
    },
  ],
};
