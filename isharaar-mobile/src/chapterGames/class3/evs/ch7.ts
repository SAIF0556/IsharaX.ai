/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 7: Water — A Precious Gift (पानी है अनमोल).
 * Book: Our Wondrous World, ceev107.pdf / chev107.pdf. Game ids start with `c3-evs-ch7-`.
 * Test: __tests__/chapterGames/class3/evs/ch7.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { tap } from '@/lineart/gen/science/ch11-treasures';
import { glyph, ground } from '@/lineart/gen/figures';
import { handPump, rainLines, tanker, vesselOf, wellPulley } from '@/lineart/gen/class3/evs/kit';
import { BIRDBATH_STEPS } from '@/lineart/lessons/class3/evs/ch7';

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 7,
  topicId: 'class3.world.7',
  games: [
    {
      id: 'c3-evs-ch7-quiz',
      kind: 'quiz',
      title: bi('Water quiz', 'पानी: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What kind of rain is this?', 'यह कैसी बारिश है?'),
          options: [bi('Light rain', 'हल्की बारिश'), bi('Heavy rain', 'तेज बारिश'), bi('No rain', 'बारिश नहीं')],
          answer: 1,
          why: bi('In heavy rain you see lines or sheets of water, not drops.', 'तेज बारिश में बूँदें नहीं, पानी की धाराएँ दिखती हैं।'),
          scene: picture(d => {
            ground(d);
            rainLines(d, 40, 280, 30, 196, { heavy: true });
          }),
        },
        {
          question: bi('How is the rain falling here?', 'यहाँ बारिश कैसे गिर रही है?'),
          options: [bi('Straight down', 'सीधी'), bi('Slanting', 'तिरछी'), bi('Going up', 'ऊपर की ओर')],
          answer: 1,
          why: bi('The lines lean to one side, so the rain is slanting.', 'रेखाएँ एक ओर झुकी हैं, इसलिए बारिश तिरछी है।'),
          scene: picture(d => {
            ground(d);
            rainLines(d, 60, 220, 30, 196, { heavy: true, slant: 60 });
          }),
        },
        {
          question: bi('What is this used for?', 'इसका क्या उपयोग है?'),
          options: [bi('Drawing water from a well', 'कुएँ से पानी निकालना'), bi('Storing grain', 'अनाज रखना'), bi('Cooking food', 'खाना बनाना')],
          answer: 0,
          why: bi('A pulley helps pull a bucket of water up from a well.', 'घिरनी कुएँ से पानी की बाल्टी ऊपर खींचने में मदद करती है।'),
          scene: picture(d => {
            ground(d);
            wellPulley(d, 160);
          }),
        },
        {
          question: bi('What is this?', 'यह क्या है?'),
          options: [bi('A tap', 'नल'), bi('A hand pump', 'हैंडपंप'), bi('A tanker', 'टैंकर')],
          answer: 1,
          why: bi('A hand pump draws water up from under the ground.', 'हैंडपंप जमीन के नीचे से पानी खींचता है।'),
          scene: picture(d => {
            ground(d);
            handPump(d, 170);
          }),
        },
        {
          question: bi('This lorry brings water to homes. What is it called?', 'यह गाड़ी घरों में पानी लाती है। इसे क्या कहते हैं?'),
          options: [bi('A bus', 'बस'), bi('An auto', 'ऑटो'), bi('A water tanker', 'पानी का टैंकर')],
          answer: 2,
          why: bi('Some homes get their water delivered by a tanker.', 'कुछ घरों में पानी टैंकर से आता है।'),
          scene: picture(d => {
            ground(d);
            tanker(d, 160);
          }),
        },
        {
          question: bi('This clay vessel has a long neck. What is it?', 'मिट्टी के इस बर्तन की गर्दन लंबी है। यह क्या है?'),
          options: [bi('A surahi', 'सुराही'), bi('A bucket', 'बाल्टी'), bi('A glass bottle', 'काँच की बोतल')],
          answer: 0,
          why: bi('A surahi is a clay vessel used to store water.', 'सुराही पानी रखने का मिट्टी का बर्तन है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, vesselOf('surahi'), { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('The tap is dry today. What helps when this happens?', 'आज नल सूखा है। ऐसे में क्या काम आता है?'),
          options: [bi('Stored water', 'जमा किया पानी'), bi('An empty bottle', 'खाली बोतल'), bi('A dirty bucket', 'गंदी बाल्टी')],
          answer: 0,
          why: bi('Surya and Barkha had stored two buckets of water.', 'सूर्या और बरखा ने दो बाल्टी पानी जमा किया था।'),
          scene: picture(d => {
            ground(d);
            glyph(d, tap, { at: [100, 100], size: 40 });
          }),
        },
      ],
    },
    {
      id: 'c3-evs-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the problem with what helps.', 'समस्या को उसके हल से मिलाओ।'),
          pairs: [
            { left: bi('The pipeline burst', 'पाइपलाइन फट गई'), right: bi('Stored water', 'जमा किया पानी') },
            { left: bi('Birds are hot in summer', 'गर्मी में पक्षी परेशान'), right: bi('A birdbath', 'बर्डबाथ') },
            { left: bi('People feel thirsty', 'लोगों को प्यास लगी'), right: bi('Pots of water outside', 'बाहर पानी के घड़े') },
            { left: bi('Used water is left', 'इस्तेमाल किया पानी बचा'), right: bi('Water the plants', 'पौधों को पानी दो') },
          ],
        },
        {
          prompt: bi('Match where rainwater goes.', 'मिलाओ, बारिश का पानी कहाँ जाता है।'),
          pairs: [
            { left: bi('On soil', 'मिट्टी पर'), right: bi('Soaks in', 'समा जाता है') },
            { left: bi('In a dip on the road', 'सड़क के गड्ढे में'), right: bi('Makes a puddle', 'गड्ढा भर जाता है') },
            { left: bi('In a stream', 'धारा में'), right: bi('Joins a river', 'नदी में मिलता है') },
            { left: bi('On hard ground in the sun', 'धूप में सख्त जमीन पर'), right: bi('Dries up', 'सूख जाता है') },
          ],
        },
        {
          prompt: bi('Match the way of getting water.', 'पानी पाने का तरीका मिलाओ।'),
          pairs: [
            { left: bi('Well', 'कुआँ'), right: bi('Pulley and bucket', 'घिरनी और बाल्टी') },
            { left: bi('Roof tank', 'छत की टंकी'), right: bi('Pipes and taps', 'पाइप और नल') },
            { left: bi('Tanker', 'टैंकर'), right: bi('Brought by a lorry', 'गाड़ी से आता है') },
          ],
        },
        {
          prompt: bi('Match the birdbath part with its job.', 'बर्डबाथ की चीज़ को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Stones', 'कंकड़'), right: bi('Birds sit on them', 'पक्षी बैठते हैं') },
            { left: bi('Small pebbles', 'छोटे कंकड़'), right: bi('Help insects drink', 'कीटों को मदद') },
            { left: bi('Scrubber', 'स्क्रबर'), right: bi('Cleans it', 'साफ करता है') },
            { left: bi('Fresh water', 'साफ पानी'), right: bi('Drink and cool down', 'पीना और ठंडक') },
          ],
        },
        {
          prompt: bi('Match the use of water.', 'पानी के उपयोग मिलाओ।'),
          pairs: [
            { left: bi('Clean water', 'साफ पानी'), right: bi('Drinking', 'पीना') },
            { left: bi('Used water', 'इस्तेमाल किया पानी'), right: bi('Watering plants', 'पौधों को पानी') },
            { left: bi('Pots outside homes', 'घर के बाहर घड़े'), right: bi('For thirsty people', 'प्यासे लोगों के लिए') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch7-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('What can we do with used water?', 'इस्तेमाल किए पानी से क्या कर सकते हैं?'),
          bins: [bi('Yes, reuse', 'हाँ, फिर से'), bi('No', 'नहीं')],
          items: [
            { text: bi('Water plants', 'पौधों को पानी'), bin: 0 },
            { text: bi('Flush toilets', 'शौचालय में'), bin: 0 },
            { text: bi('Drink it', 'पीना'), bin: 1 },
            { text: bi('Cook with it', 'खाना बनाना'), bin: 1 },
          ],
          why: bi('Used water is dirty: not for drinking or cooking, but fine for plants and toilets.', 'इस्तेमाल किया पानी गंदा है: पीने-पकाने के लिए नहीं, पौधों-शौचालय के लिए ठीक।'),
        },
        {
          prompt: bi('Clay or metal vessel?', 'मिट्टी का बर्तन या धातु का?'),
          bins: [bi('Clay', 'मिट्टी'), bi('Metal', 'धातु')],
          items: [
            { text: bi('Clay pot', 'मिट्टी का घड़ा'), bin: 0 },
            { text: bi('Surahi', 'सुराही'), bin: 0 },
            { text: bi('Copper vessel', 'ताँबे का बर्तन'), bin: 1 },
            { text: bi('Brass pot', 'पीतल का घड़ा'), bin: 1 },
            { text: bi('Steel pot', 'स्टील का घड़ा'), bin: 1 },
            { text: bi('Aluminium pot', 'एल्यूमीनियम का बर्तन'), bin: 1 },
          ],
          why: bi('Copper, brass, steel and aluminium are metals; surahis and pots can be clay.', 'ताँबा, पीतल, स्टील, एल्यूमीनियम धातुएँ हैं; घड़ा और सुराही मिट्टी के।'),
        },
        {
          prompt: bi('Where is the water found?', 'पानी कहाँ मिलता है?'),
          bins: [bi('Under the ground', 'जमीन के नीचे'), bi('On the ground', 'जमीन के ऊपर')],
          items: [
            { text: bi('Well', 'कुआँ'), bin: 0 },
            { text: bi('Borewell', 'बोरवेल'), bin: 0 },
            { text: bi('River', 'नदी'), bin: 1 },
            { text: bi('Pond', 'तालाब'), bin: 1 },
            { text: bi('Lake', 'झील'), bin: 1 },
          ],
          why: bi('Wells get water stored under the ground; rivers, ponds and lakes are on top.', 'कुओं में जमीन के नीचे का पानी आता है; नदी, तालाब, झील ऊपर हैं।'),
        },
        {
          prompt: bi('Saves water or wastes water?', 'पानी बचाता है या बर्बाद करता है?'),
          bins: [bi('Saves', 'बचाता है'), bi('Wastes', 'बर्बाद करता है')],
          items: [
            { text: bi('Store water in a bucket', 'बाल्टी में पानी जमा करना'), bin: 0 },
            { text: bi('Reuse water for plants', 'पौधों में फिर से उपयोग'), bin: 0 },
            { text: bi('Use less soap', 'कम साबुन'), bin: 0 },
            { text: bi('Leave the tap running', 'नल खुला छोड़ना'), bin: 1 },
            { text: bi('Add lots of soap', 'बहुत साबुन डालना'), bin: 1 },
          ],
          why: bi('Water is precious, so we store it, reuse it and use less soap.', 'पानी अनमोल है, इसलिए हम उसे जमा करते, फिर से उपयोग करते और कम साबुन डालते हैं।'),
        },
        {
          prompt: bi('Light rain or heavy rain?', 'हल्की बारिश या तेज बारिश?'),
          bins: [bi('Light', 'हल्की'), bi('Heavy', 'तेज')],
          items: [
            { text: bi('Small drops', 'छोटी बूँदें'), bin: 0 },
            { text: bi('Few drops', 'कुछ बूँदें'), bin: 0 },
            { text: bi('Lines of water', 'पानी की धाराएँ'), bin: 1 },
            { text: bi('Sheets of water', 'पानी की चादरें'), bin: 1 },
          ],
          why: bi('In very heavy rain you see lines or sheets of water instead of drops.', 'बहुत तेज बारिश में बूँदों की जगह पानी की धाराएँ दिखती हैं।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch7-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('How does water reach us? Put it in order.', 'पानी हम तक कैसे पहुँचता है? क्रम लगाओ।'), items: [bi('Rain falls', 'बारिश होती है'), bi('It fills rivers and wells', 'नदियाँ और कुएँ भरते हैं'), bi('We bring it home', 'हम घर लाते हैं'), bi('We store it', 'हम जमा करते हैं'), bi('We use it', 'हम उपयोग करते हैं')] },
        { prompt: bi('Make a birdbath. Put it in order.', 'बर्डबाथ बनाओ। क्रम लगाओ।'), items: [...BIRDBATH_STEPS] },
        { prompt: bi('Follow the water to the tap. Put it in order.', 'नल तक पानी का रास्ता। क्रम लगाओ।'), items: [bi('Big pipes from far away', 'दूर से बड़े पाइप'), bi('The tank on the roof', 'छत की टंकी'), bi('Pipes in the house', 'घर के पाइप'), bi('The tap', 'नल')] },
        { prompt: bi('Water under the ground. Put it in order.', 'जमीन के नीचे का पानी। क्रम लगाओ।'), items: [bi('Rain falls on soil', 'मिट्टी पर बारिश'), bi('It soaks in', 'पानी समा जाता है'), bi('It is stored under the ground', 'जमीन के नीचे जमा होता है'), bi('It comes into wells', 'कुओं में आता है')] },
        { prompt: bi('What happened to Surya and Barkha? Put it in order.', 'सूर्या और बरखा के साथ क्या हुआ? क्रम लगाओ।'), items: [bi('They stored two buckets', 'दो बाल्टी पानी जमा किया'), bi('The pipeline burst', 'पाइपलाइन फट गई'), bi('No water in the taps', 'नलों में पानी नहीं'), bi('They used the stored water', 'जमा पानी काम आया')] },
      ],
    },
    {
      id: 'c3-evs-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Rain comes down but never goes up.', 'बारिश नीचे आती है पर कभी ऊपर नहीं जाती।'), isTrue: true, why: bi('That is the answer to the riddle.', 'यही पहेली का उत्तर है।') },
        { statement: bi('Water in our wells comes from under the ground.', 'हमारे कुओं का पानी जमीन के नीचे से आता है।'), isTrue: true, why: bi('Rainwater soaks in and is stored between rocks and soil.', 'बारिश का पानी चट्टानों और मिट्टी के बीच जमा होता है।') },
        { statement: bi('Streams never join rivers.', 'धाराएँ कभी नदियों में नहीं मिलतीं।'), isTrue: false, why: bi('Water flowing in a stream later joins rivers.', 'धारा का पानी आगे जाकर नदियों में मिलता है।') },
        { statement: bi('Long ago there were taps everywhere.', 'बहुत पहले हर जगह नल थे।'), isTrue: false, why: bi('There were no pipes or taps, so people made vessels.', 'पाइप या नल नहीं थे, इसलिए लोगों ने बर्तन बनाए।') },
        { statement: bi('We can drink dirty, used water.', 'हम गंदा, इस्तेमाल किया पानी पी सकते हैं।'), isTrue: false, why: bi('Used water is not for drinking or cooking.', 'इस्तेमाल किया पानी पीने या पकाने के लिए नहीं है।') },
        { statement: bi('In some places people walk a long way to get water.', 'कुछ जगहों पर लोग पानी के लिए बहुत दूर जाते हैं।'), isTrue: true, why: bi('Where it rains very little, water is far away.', 'जहाँ बहुत कम बारिश होती है, वहाँ पानी दूर होता है।') },
        { statement: bi('A birdbath should be very deep.', 'बर्डबाथ बहुत गहरा होना चाहिए।'), isTrue: false, why: bi('It should be less than 10 cm deep.', 'वह 10 से.मी. से कम गहरा होना चाहिए।') },
      ],
    },
    {
      id: 'c3-evs-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Surya and Barkha found a ___ on the roof.', 'सूर्या और बरखा को छत पर एक ___ मिली।'), options: [bi('tank', 'टंकी'), bi('well', 'कुआँ'), bi('river', 'नदी')], answer: 0, why: bi('The pipes led to a tank on the roof.', 'पाइप छत की टंकी तक जाते थे।') },
        { sentence: bi('Water is drawn from a well with a ___.', 'कुएँ से पानी ___ से निकालते हैं।'), options: [bi('kite', 'पतंग'), bi('pulley', 'घिरनी'), bi('spoon', 'चम्मच')], answer: 1, why: bi('A pulley, a hand pump or an electric pump can be used.', 'घिरनी, हैंडपंप या बिजली का पंप काम आता है।') },
        { sentence: bi('After we use water, it becomes ___.', 'उपयोग के बाद पानी ___ हो जाता है।'), options: [bi('sweet', 'मीठा'), bi('cold', 'ठंडा'), bi('dirty', 'गंदा')], answer: 2, why: bi('Water gets dirty when it cleans things.', 'चीजें साफ करने से पानी गंदा हो जाता है।') },
        { sentence: bi('We should not add too much ___ to water.', 'पानी में बहुत ज़्यादा ___ नहीं डालना चाहिए।'), options: [bi('soap', 'साबुन'), bi('ice', 'बर्फ'), bi('salt', 'नमक')], answer: 0, why: bi('Too much soap and chemicals harm this precious gift.', 'ज़्यादा साबुन और रसायन इस अनमोल उपहार को खराब करते हैं।') },
        { sentence: bi('Keep some ___ in a birdbath for birds to perch.', 'बर्डबाथ में पक्षियों के बैठने के लिए कुछ ___ रखो।'), options: [bi('leaves', 'पत्ते'), bi('stones', 'कंकड़'), bi('seeds', 'बीज')], answer: 1, why: bi('Birds stand on the stones to drink.', 'पक्षी कंकड़ों पर बैठकर पानी पीते हैं।') },
        { sentence: bi('Clean the birdbath ___ a week.', 'बर्डबाथ हफ्ते में ___ बार साफ करो।'), options: [bi('once', 'एक'), bi('twice', 'दो'), bi('ten times', 'दस')], answer: 1, why: bi('Clean it twice a week with a garden scrubber.', 'बगीचे वाले स्क्रबर से हफ्ते में दो बार साफ करो।') },
      ],
    },
  ],
};
