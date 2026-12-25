/**
 * Chapter games for Class 5 EVS (The World Around Us), chapter 3: The Mystery of Food (भोजन का रहस्य).
 * Book: Our Wondrous World, eeev103.pdf / ehev103.pdf. Game ids start with `c5-evs-ch3-`.
 * Test: __tests__/chapterGames/class5/evs/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { cavityTooth, fridge, idlis, microbe, microscope, redChilli, tin, toothShape } from '@/lineart/gen/class5/evs/kit';
import { GHEE_STEPS, METHODS, NEEDS, PRODUCTS, TEETH } from '@/lineart/lessons/class5/evs/ch3';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 5,
  subject: 'evs',
  chapter: 3,
  topicId: 'class5.world.3',
  games: [
    {
      id: 'c5-evs-ch3-quiz',
      kind: 'quiz',
      title: bi('Food detective quiz', 'भोजन जासूस प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What do we use to see microbes?', 'सूक्ष्मजीव देखने के लिए हम क्या काम में लेते हैं?'),
          options: [bi('A microscope', 'सूक्ष्मदर्शी'), bi('A mirror', 'दर्पण'), bi('A torch', 'टॉर्च')],
          answer: 0,
          why: bi('Microbes are too small to see with our eyes alone.', 'सूक्ष्मजीव इतने छोटे हैं कि केवल आँखों से नहीं दिखते।'),
          scene: picture(d => {
            ground(d);
            glyph(d, microscope, { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('Chillies dry in the sun. What does the sun take away?', 'मिर्चें धूप में सूखती हैं। धूप क्या ले जाती है?'),
          options: [bi('Colour', 'रंग'), bi('Moisture', 'नमी'), bi('Taste', 'स्वाद')],
          answer: 1,
          why: bi('Without moisture, microbes cannot grow on the chillies.', 'नमी के बिना मिर्चों पर सूक्ष्मजीव नहीं बढ़ सकते।'),
          scene: picture(d => {
            thing(d, 'sun', { at: [260, 50], size: 24 });
            [80, 140, 200].forEach((x, i) => glyph(d, redChilli, { at: [x, 150], size: 30, rotate: i * 20 - 20, start: i * 0.2 }));
          }),
        },
        {
          question: bi('Why is milk kept in this?', 'दूध इसमें क्यों रखा जाता है?'),
          options: [bi('To make it sweet', 'मीठा करने के लिए'), bi('To dry it', 'सुखाने के लिए'), bi('Cold slows microbes', 'ठंड सूक्ष्मजीवों को धीमा करती है')],
          answer: 2,
          why: bi('A fridge is too cold for microbes to grow fast.', 'फ्रिज इतना ठंडा है कि सूक्ष्मजीव तेज़ी से नहीं बढ़ते।'),
          scene: picture(d => {
            glyph(d, fridge, { at: [160, 210], size: 90, standing: true });
            thing(d, 'bottle', { at: [140, 170], size: 18, start: 0.5 });
          }),
        },
        {
          question: bi('What makes idli batter rise?', 'इडली का घोल किससे फूलता है?'),
          options: [bi('Salt', 'नमक'), bi('Microbes from the air', 'हवा के सूक्ष्मजीव'), bi('Ice', 'बर्फ़')],
          answer: 1,
          why: bi('Good microbes from the air make the batter fluffy.', 'हवा के अच्छे सूक्ष्मजीव घोल को फुला देते हैं।'),
          scene: picture(d => {
            glyph(d, idlis, { at: [160, 140], size: 80 });
            [120, 160, 200].forEach((x, i) => glyph(d, microbe, { at: [x, 50 + (i % 2) * 14], size: 14, start: 0.4 + i * 0.1 }));
          }),
        },
        {
          question: bi('Which tooth is this? It is wide, with a flat bumpy top.', 'यह कौन-सा दाँत है? यह चौड़ा है और ऊपर से सपाट उभरा है।'),
          options: [TEETH[0].name, TEETH[1].name, TEETH[3].name],
          answer: 2,
          why: bi('Molars are the wide teeth at the back. They grind food.', 'चर्वणक पीछे के चौड़े दाँत हैं। वे भोजन पीसते हैं।'),
          scene: picture(d => glyph(d, toothShape('molar'), { at: [160, 120], size: 70 })),
        },
        {
          question: bi('What is wrong with this tooth?', 'इस दाँत में क्या ख़राबी है?'),
          options: [bi('It has a cavity', 'इसमें दंत क्षय है'), bi('It is too long', 'यह बहुत लंबा है'), bi('Nothing', 'कुछ नहीं')],
          answer: 0,
          why: bi('A cavity is a hole in a tooth. Rinse, brush and eat fewer sweets.', 'दंत क्षय दाँत में छेद है। कुल्ला करो, ब्रश करो और मिठाई कम खाओ।'),
          scene: picture(d => glyph(d, cavityTooth, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('How do factories keep food safe for a long time?', 'कारख़ाने भोजन को लंबे समय तक सुरक्षित कैसे रखते हैं?'),
          options: [bi('Airtight cans', 'हवाबंद डिब्बे'), bi('Open bowls', 'खुले कटोरे'), bi('Warm rooms', 'गरम कमरे')],
          answer: 0,
          why: bi('No air gets into a sealed can, so microbes stay out.', 'बंद डिब्बे में हवा नहीं जाती, इसलिए सूक्ष्मजीव बाहर रहते हैं।'),
          scene: picture(d => {
            ground(d);
            [110, 160, 210].forEach((x, i) => glyph(d, tin, { at: [x, 196], size: 36, standing: true, start: i * 0.2 }));
          }),
        },
      ],
    },
    {
      id: 'c5-evs-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: food', 'सही या गलत: भोजन'),
      rounds: [
        { statement: bi('Mould is made of thousands of microbes.', 'फफूँद हज़ारों सूक्ष्मजीवों से बनी होती है।'), isTrue: true, why: bi('We can see mould only because so many microbes grow together.', 'इतने सारे सूक्ष्मजीव साथ बढ़ते हैं, तभी फफूँद दिखती है।') },
        { statement: bi('All microbes are harmful.', 'सभी सूक्ष्मजीव हानिकारक होते हैं।'), isTrue: false, why: bi('Some help make curd and idli, and help us digest food.', 'कुछ दही और इडली बनाने और भोजन पचाने में मदद करते हैं।') },
        { statement: bi('Oil on a pickle keeps air out.', 'अचार पर तेल हवा को बाहर रखता है।'), isTrue: true, why: bi('Without air, microbes cannot grow in the pickle.', 'हवा के बिना अचार में सूक्ष्मजीव नहीं बढ़ते।') },
        { statement: bi('Microbes grow faster in a cold fridge.', 'ठंडे फ्रिज में सूक्ष्मजीव तेज़ी से बढ़ते हैं।'), isTrue: false, why: bi('Cold slows microbes down.', 'ठंड सूक्ष्मजीवों को धीमा करती है।') },
        { statement: bi('Ghee needs a fridge, but butter does not.', 'घी को फ्रिज चाहिए, मक्खन को नहीं।'), isTrue: false, why: bi('It is the other way round: butter has water, ghee has almost none.', 'उलटा है: मक्खन में पानी है, घी में लगभग नहीं।') },
        { statement: bi('Chewing food well makes more saliva.', 'भोजन अच्छी तरह चबाने से ज़्यादा लार बनती है।'), isTrue: true, why: bi('Saliva mixes with food and helps digest it.', 'लार भोजन में मिलकर उसे पचाने में मदद करती है।') },
        { statement: bi('It is safe to laugh with food in your mouth.', 'मुँह में भोजन रखकर हँसना सुरक्षित है।'), isTrue: false, why: bi('Food can go down the wrong way and make you choke.', 'भोजन ग़लत रास्ते में जाकर दम घोंट सकता है।') },
        { statement: bi('India is the largest producer of millets in the world.', 'भारत दुनिया में मोटे अनाज (बाजरा) का सबसे बड़ा उत्पादक है।'), isTrue: true, why: bi('Millets are rich in nutrients.', 'बाजरा पोषक तत्वों से भरपूर है।') },
      ],
    },
    {
      id: 'c5-evs-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका जोड़ा।'),
      rounds: [
        {
          prompt: bi('Match each tooth with its job.', 'हर दाँत को उसके काम से मिलाओ।'),
          pairs: TEETH.map(t => ({ left: t.name, right: t.job })),
          why: bi('Incisors cut, canines tear, premolars crush, molars grind.', 'कृंतक काटते, रदनक फाड़ते, अग्रचर्वणक कुचलते, चर्वणक पीसते हैं।'),
        },
        {
          prompt: bi('Match the food with what it becomes.', 'भोजन को उससे बनने वाली चीज़ से मिलाओ।'),
          pairs: [PRODUCTS[0], PRODUCTS[1], PRODUCTS[3], PRODUCTS[4], PRODUCTS[5]].map(p => ({ left: p.item, right: p.product })),
        },
        {
          prompt: bi('Match the way of saving food with what it takes away.', 'भोजन बचाने के तरीके को उससे हटने वाली चीज़ से मिलाओ।'),
          pairs: METHODS.slice(0, 3).map(m => ({ left: m.name, right: NEEDS[m.removes] ?? NEEDS[0] })),
          why: bi('Each way takes away something microbes need.', 'हर तरीका सूक्ष्मजीवों की कोई ज़रूरत हटा देता है।'),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Mould', 'फफूँद'), right: bi('Patches of microbes on food', 'भोजन पर सूक्ष्मजीवों के धब्बे') },
            { left: bi('Cavity', 'दंत क्षय'), right: bi('A hole in a tooth', 'दाँत में छेद') },
            { left: bi('Saliva', 'लार'), right: bi('Juice in the mouth', 'मुँह का रस') },
            { left: bi('Choking', 'दम घुटना'), right: bi('Food stuck in the throat', 'गले में अटका भोजन') },
          ],
        },
        {
          prompt: bi('Match the fruit with a fact about it.', 'फल को उसकी एक बात से मिलाओ।'),
          pairs: [
            { left: bi('Amla', 'आँवला'), right: bi('Comes in winter', 'सर्दी में आता है') },
            { left: bi('Jamun', 'जामुन'), right: bi('Comes in summer', 'गर्मी में आता है') },
            { left: bi('Lychee', 'लीची'), right: bi('Comes once a year', 'साल में एक बार आती है') },
            { left: bi('Local mango', 'स्थानीय आम'), right: bi('Fresh: short trip to us', 'ताज़ा: छोटा रास्ता') },
          ],
        },
      ],
    },
    {
      id: 'c5-evs-ch3-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Do these microbes help us or harm us?', 'ये सूक्ष्मजीव मदद करते हैं या नुकसान?'),
          bins: [bi('Help', 'मदद'), bi('Harm', 'नुकसान')],
          items: [
            { text: bi('Set milk into curd', 'दूध से दही जमाना'), bin: 0 },
            { text: bi('Mould on bread', 'ब्रेड पर फफूँद'), bin: 1 },
            { text: bi('Make idli batter rise', 'इडली का घोल फुलाना'), bin: 0 },
            { text: bi('Spoil a tiffin', 'टिफ़िन ख़राब करना'), bin: 1 },
            { text: bi('Help digest food', 'भोजन पचाने में मदद'), bin: 0 },
            { text: bi('Cause an upset stomach', 'पेट ख़राब करना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which way keeps each food?', 'हर भोजन किस तरीके से बचता है?'),
          bins: [bi('Drying', 'सुखाना'), bi('Oil or pickling', 'तेल या अचार'), bi('Cold', 'ठंडा')],
          items: [
            { text: bi('Chilli powder', 'मिर्च पाउडर'), bin: 0 },
            { text: bi('Mango pickle', 'आम का अचार'), bin: 1 },
            { text: bi('Milk', 'दूध'), bin: 2 },
            { text: bi('Papad', 'पापड़'), bin: 0 },
            { text: bi('Lemon pickle', 'नींबू का अचार'), bin: 1 },
            { text: bi('Butter', 'मक्खन'), bin: 2 },
          ],
        },
        {
          prompt: bi('Good habit or bad habit for teeth?', 'दाँतों के लिए अच्छी आदत या बुरी आदत?'),
          bins: [bi('Good', 'अच्छी'), bi('Bad', 'बुरी')],
          items: [
            { text: bi('Rinse after eating', 'खाने के बाद कुल्ला'), bin: 0 },
            { text: bi('Lots of sweets', 'बहुत मिठाई'), bin: 1 },
            { text: bi('Brush every day', 'रोज़ ब्रश'), bin: 0 },
            { text: bi('Never see a dentist', 'दंत चिकित्सक के पास कभी नहीं'), bin: 1 },
            { text: bi('Check-ups', 'जाँच करवाना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Safe or unsafe way to eat?', 'खाने का सुरक्षित या असुरक्षित तरीका?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Unsafe', 'असुरक्षित')],
          items: [
            { text: bi('Small bites', 'छोटे कौर'), bin: 0 },
            { text: bi('Gulping food', 'भोजन निगलना'), bin: 1 },
            { text: bi('Chewing well', 'अच्छी तरह चबाना'), bin: 0 },
            { text: bi('Talking with a full mouth', 'भरे मुँह से बात'), bin: 1 },
            { text: bi('Eating slowly', 'धीरे खाना'), bin: 0 },
          ],
        },
        {
          prompt: bi('Spoils fast or keeps long?', 'जल्दी ख़राब या लंबे समय तक ठीक?'),
          bins: [bi('Spoils fast', 'जल्दी ख़राब'), bi('Keeps long', 'लंबे समय तक ठीक')],
          items: [
            { text: bi('Bread left out', 'बाहर रखी ब्रेड'), bin: 0 },
            { text: bi('Oily pickle', 'तेल वाला अचार'), bin: 1 },
            { text: bi('Uttapam in a tiffin', 'टिफ़िन में उत्तपम'), bin: 0 },
            { text: bi('Ghee', 'घी'), bin: 1 },
            { text: bi('Dried chillies', 'सूखी मिर्च'), bin: 1 },
            { text: bi('Cut tomato left out', 'बाहर रखा कटा टमाटर'), bin: 0 },
          ],
          why: bi('Food with moisture and air spoils fast. Dry, oily or sealed food keeps.', 'नमी और हवा वाला भोजन जल्दी ख़राब होता है। सूखा, तेल वाला या बंद भोजन टिकता है।'),
        },
      ],
    },
    {
      id: 'c5-evs-ch3-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Make ghee from butter.', 'मक्खन से घी बनाओ।'), items: [...GHEE_STEPS] },
        {
          prompt: bi('Order the teeth from front to back.', 'दाँतों को आगे से पीछे क्रम में लगाओ।'),
          items: TEETH.map(t => t.name),
        },
        {
          prompt: bi('What happens to a bite of food?', 'भोजन के एक कौर का क्या होता है?'),
          items: [bi('Take a small bite', 'छोटा कौर लो'), bi('Chew it into pieces', 'चबाकर टुकड़े करो'), bi('It becomes mush with saliva', 'लार से लुगदी बनती है'), bi('Swallow it', 'निगल लो')],
        },
        {
          prompt: bi('Put the tomato test in order.', 'टमाटर वाला प्रयोग क्रम से लगाओ।'),
          items: [bi('Cut a tomato into slices', 'टमाटर के टुकड़े काटो'), bi('Lay them on a tray', 'थाली में रखो'), bi('Put the tray in sunlight', 'थाली धूप में रखो'), bi('They shrink and dry', 'वे सिकुड़कर सूखते हैं')],
        },
        {
          prompt: bi("How did Disha's uttapam spoil?", 'दिशा का उत्तपम कैसे ख़राब हुआ?'),
          items: [bi('Left in a tiffin', 'टिफ़िन में छूटा'), bi('Microbes landed on it', 'सूक्ष्मजीव उस पर आए'), bi('They grew for three days', 'तीन दिन तक बढ़ते रहे'), bi('Patches and a bad smell', 'धब्बे और बदबू')],
        },
      ],
    },
    {
      id: 'c5-evs-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('Tiny living things that spoil food are called ___.', 'भोजन ख़राब करने वाले नन्हे सजीव ___ कहलाते हैं।'), options: [bi('insects', 'कीट'), bi('microbes', 'सूक्ष्मजीव'), bi('seeds', 'बीज')], answer: 1, why: bi('Microbes are so small that we need a microscope.', 'सूक्ष्मजीव इतने छोटे हैं कि सूक्ष्मदर्शी चाहिए।') },
        { sentence: bi('Microbes need moisture, air and the right ___ to grow.', 'सूक्ष्मजीवों को बढ़ने के लिए नमी, हवा और सही ___ चाहिए।'), options: [bi('colour', 'रंग'), bi('size', 'आकार'), bi('warmth', 'तापमान')], answer: 2, why: bi('Take away any one, and they stop growing.', 'इनमें से एक भी हटाओ, तो वे बढ़ना बंद कर देते हैं।') },
        { sentence: bi('Paati adds ___ to the pickle to keep air out.', 'हवा रोकने के लिए पाटी अचार में ___ डालती हैं।'), options: [bi('oil', 'तेल'), bi('water', 'पानी'), bi('milk', 'दूध')], answer: 0, why: bi('An oil layer stops air from reaching the pickle.', 'तेल की परत हवा को अचार तक नहीं पहुँचने देती।') },
        { sentence: bi('Curd has good microbes that help us ___ food.', 'दही में अच्छे सूक्ष्मजीव हैं, जो भोजन ___ में मदद करते हैं।'), options: [bi('cook', 'पकाने'), bi('digest', 'पचाने'), bi('buy', 'ख़रीदने')], answer: 1, why: bi('They join the microbes in the stomach.', 'वे पेट के सूक्ष्मजीवों से मिल जाते हैं।') },
        { sentence: bi('Pointed ___ tear food.', 'नुकीले ___ भोजन फाड़ते हैं।'), options: [bi('molars', 'चर्वणक'), bi('incisors', 'कृंतक'), bi('canines', 'रदनक')], answer: 2, why: bi('Canines have one sharp point.', 'रदनक में एक नुकीली नोक होती है।') },
        { sentence: bi('A hole in a tooth is called a ___.', 'दाँत में छेद को ___ कहते हैं।'), options: [bi('cavity', 'दंत क्षय'), bi('canine', 'रदनक'), bi('mould', 'फफूँद')], answer: 0, why: bi('A dentist can treat a cavity.', 'दंत चिकित्सक दंत क्षय का इलाज कर सकते हैं।') },
      ],
    },
  ],
};
