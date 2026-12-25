/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 9: Different Lands, Different Lives (जैसा देश, वैसा भेष).
 * Book: Our Wondrous World, deev109.pdf / dhev109.pdf. Game ids start with `c4-evs-ch9-`.
 * Test: __tests__/chapterGames/class4/evs/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { cactus, camel, conch, domeTemple, fort, slopedHouse, starfish, yak } from '@/lineart/gen/class4/evs/kit';
import { TRIPS } from '@/lineart/lessons/class4/evs/ch9';

const land = (i: 0 | 1 | 2 | 3) => bi(TRIPS[i].land.en, TRIPS[i].land.hi);

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 9,
  topicId: 'class4.world.9',
  games: [
    {
      id: 'c4-evs-ch9-quiz',
      kind: 'quiz',
      title: bi('Different lands quiz', 'जैसा देश, वैसा भेष: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This animal is called the ship of the desert. What is it?', 'इस जंतु को रेगिस्तान का जहाज कहते हैं। यह क्या है?'),
          options: [bi('Camel', 'ऊँट'), bi('Yak', 'याक'), bi('Cow', 'गाय')],
          answer: 0,
          why: bi('Camels live in the desert of Rajasthan.', 'ऊँट राजस्थान के रेगिस्तान में रहते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, camel, { at: [160, 146], size: 60 });
          }),
        },
        {
          question: bi('Where does this plant store water?', 'यह पौधा पानी कहाँ जमा करता है?'),
          options: [bi('In its stem', 'अपने तने में'), bi('In its flowers', 'अपने फूलों में'), bi('In the clouds', 'बादलों में')],
          answer: 0,
          why: bi('The cactus lives on very little water.', 'कैक्टस बहुत कम पानी में जीवित रहता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, cactus, { at: [160, 140], size: 56 });
          }),
        },
        {
          question: bi('Nayan rode this animal in Sikkim. What is it?', 'नयन ने सिक्किम में इस जंतु की सवारी की। यह क्या है?'),
          options: [bi('Yak', 'याक'), bi('Camel', 'ऊँट'), bi('Dolphin', 'डॉल्फ़िन')],
          answer: 0,
          why: bi('Yaks are used for travel in the mountains.', 'पहाड़ों पर यात्रा के लिए याक का उपयोग होता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, yak, { at: [160, 150], size: 60 });
          }),
        },
        {
          question: bi('This temple in Amritsar has a sarovar around it. What is it?', 'अमृतसर के इस मंदिर के चारों ओर सरोवर है। यह क्या है?'),
          options: [bi('The Golden Temple', 'स्वर्ण मंदिर'), bi('Jaisalmer Fort', 'जैसलमेर का किला'), bi('Jagannath Temple', 'जगन्नाथ मंदिर')],
          answer: 0,
          why: bi('Its langar serves free meals to everyone.', 'इसका लंगर सबको मुफ़्त भोजन देता है।'),
          scene: picture(d => {
            glyph(d, domeTemple, { at: [160, 120], size: 80 });
          }),
        },
        {
          question: bi('This desert fort has walls of golden sandstone. Which fort?', 'इस रेगिस्तानी किले की दीवारें सुनहरे बलुआ पत्थर की हैं। कौन-सा किला?'),
          options: [bi('Jaisalmer Fort', 'जैसलमेर का किला'), bi('A sand castle', 'रेत का घर'), bi('The Golden Temple', 'स्वर्ण मंदिर')],
          answer: 0,
          why: bi('People still live inside Jaisalmer Fort.', 'जैसलमेर के किले में आज भी लोग रहते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, fort, { at: [160, 140], size: 90 });
          }),
        },
        {
          question: bi('This shell is blown during pooja. What is it called?', 'पूजा में यह शंख बजाया जाता है। इसे क्या कहते हैं?'),
          options: [bi('Shankh', 'शंख'), bi('Starfish', 'तारा मछली'), bi('Coral', 'मूँगा')],
          answer: 0,
          why: bi('Chandni found shells on the beach at Puri.', 'चाँदनी को पुरी के समुद्र तट पर सीपियाँ मिलीं।'),
          scene: picture(d => {
            glyph(d, conch, { at: [120, 120], size: 46 });
            glyph(d, starfish, { at: [230, 120], size: 34 });
          }),
        },
        {
          question: bi('Why do houses in Sikkim have roofs like this?', 'सिक्किम के घरों की छतें ऐसी क्यों होती हैं?'),
          options: [bi('Sloping roofs suit the hills', 'ढलान वाली छत पहाड़ों के लिए ठीक'), bi('To store water', 'पानी जमा करने के लिए'), bi('To keep out sand', 'रेत रोकने के लिए')],
          answer: 0,
          why: bi('Traditional houses there are wooden with sloping roofs.', 'वहाँ के पारंपरिक घर लकड़ी के और ढलान वाली छत के होते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, slopedHouse, { at: [160, 150], size: 60 });
          }),
        },
      ],
    },
    {
      id: 'c4-evs-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      rounds: [
        { statement: bi('A desert gets very little rain.', 'रेगिस्तान में बहुत कम वर्षा होती है।'), isTrue: true, why: bi('It is a dry place.', 'यह एक सूखी जगह है।') },
        { statement: bi('The soil in the plains of Amritsar is rich and fertile.', 'अमृतसर के मैदानों की मिट्टी उपजाऊ है।'), isTrue: true, why: bi('Many people there are farmers.', 'वहाँ बहुत लोग खेती करते हैं।') },
        { statement: bi('Mountains are usually hot.', 'पहाड़ प्रायः गर्म होते हैं।'), isTrue: false, why: bi('Mountains are usually cold, and many peaks have snow.', 'पहाड़ प्रायः ठंडे होते हैं और कई चोटियों पर बर्फ़ होती है।') },
        { statement: bi('Many people on the coast live by fishing.', 'तटीय क्षेत्रों में बहुत लोग मछली पकड़कर जीते हैं।'), isTrue: true, why: bi('Chandni saw fishermen in boats.', 'चाँदनी ने मछुआरों को नावों में देखा।') },
        { statement: bi('Cyclones often hit the coast of Odisha.', 'ओडिशा के तट पर अक्सर चक्रवात आते हैं।'), isTrue: true, why: bi('Early warnings help save people.', 'समय पर चेतावनी से लोग बचते हैं।') },
        { statement: bi('Desert houses have tankas to store grain.', 'रेगिस्तान के घरों में अनाज रखने के लिए टाँके होते हैं।'), isTrue: false, why: bi('Tankas store water.', 'टाँकों में पानी जमा होता है।') },
        { statement: bi('Chaam is a mask dance of Sikkim.', 'छाम सिक्किम का मुखौटा नृत्य है।'), isTrue: true, why: bi('People dance it at Loosong and Namsoong.', 'लोग इसे लूसोंग व नामसूंग पर करते हैं।') },
      ],
    },
    {
      id: 'c4-evs-ch9-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each friend with the land they visited.', 'हर मित्र को उसकी देखी जगह से मिलाओ।'),
          pairs: TRIPS.map(t => ({ left: bi(t.friend.en, t.friend.hi), right: bi(t.land.en, t.land.hi) })),
        },
        {
          prompt: bi('Match each food with its land.', 'हर भोजन को उसकी जगह से मिलाओ।'),
          pairs: [
            { left: bi('Makki di roti', 'मक्के की रोटी'), right: land(0) },
            { left: bi('Dal-bati-churma', 'दाल-बाटी-चूरमा'), right: land(1) },
            { left: bi('Dalma', 'दालमा'), right: land(2) },
            { left: bi('Thukpa', 'थुकपा'), right: land(3) },
          ],
        },
        {
          prompt: bi('Match each place with what is famous there.', 'हर जगह को उसकी प्रसिद्ध चीज़ से मिलाओ।'),
          pairs: [
            { left: bi('Amritsar', 'अमृतसर'), right: bi('Golden Temple', 'स्वर्ण मंदिर') },
            { left: bi('Jaisalmer', 'जैसलमेर'), right: bi('Desert fort', 'रेगिस्तानी किला') },
            { left: bi('Puri', 'पुरी'), right: bi('Rath Yatra', 'रथ यात्रा') },
            { left: bi('Gangtok', 'गंगटोक'), right: bi('View of Kangchenjunga', 'कंचनजंगा का दृश्य') },
          ],
        },
        {
          prompt: bi('Match each animal with where it lives.', 'हर जंतु को उसके रहने की जगह से मिलाओ।'),
          pairs: [
            { left: bi('Camel', 'ऊँट'), right: land(1) },
            { left: bi('Dolphin', 'डॉल्फ़िन'), right: bi('Sea', 'समुद्र') },
            { left: bi('Yak', 'याक'), right: land(3) },
          ],
        },
        {
          prompt: bi('Match what people wear or play.', 'लोग क्या पहनते या बजाते हैं, मिलाओ।'),
          pairs: [
            { left: bi('Rajasthan women', 'राजस्थान की महिलाएँ'), right: bi('Ghaghra', 'घाघरा') },
            { left: bi('Rajasthan men', 'राजस्थान के पुरुष'), right: bi('Turban', 'पगड़ी') },
            { left: bi('Sikkim', 'सिक्किम'), right: bi('Bakhu', 'बख़ू') },
            { left: bi('Odisha', 'ओडिशा'), right: bi('Sambalpuri saree', 'संबलपुरी साड़ी') },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch9-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi("Chandni's day at Puri: put it in order.", 'पुरी में चाँदनी का दिन: क्रम में लगाओ।'),
          items: [bi('Saw fishermen in boats', 'नावों में मछुआरे देखे'), bi('Collected sea shells', 'सीपियाँ इकट्ठी कीं'), bi('Went for a boat ride', 'नाव की सैर की'), bi('Enjoyed sand art', 'रेत कला देखी'), bi('Watched an Odissi dance', 'ओडिसी नृत्य देखा')],
        },
        {
          prompt: bi('The friends shared in this order: put it right.', 'मित्रों ने इस क्रम में बताया: सही लगाओ।'),
          items: [bi('Chandni: a beach in Odisha', 'चाँदनी: ओडिशा का समुद्र तट'), bi('Ritika: the desert', 'ऋतिका: रेगिस्तान'), bi('Gurpreet: Amritsar', 'गुरप्रीत: अमृतसर'), bi('Nayan: Sikkim', 'नयन: सिक्किम')],
        },
        {
          prompt: bi('Keep people safe from a cyclone: put the steps in order.', 'चक्रवात से लोगों को बचाओ: चरण क्रम में लगाओ।'),
          items: [bi('Study the cyclone', 'चक्रवात का अध्ययन'), bi('Give early warnings', 'समय पर चेतावनी'), bi('Prepare in advance', 'पहले से तैयारी'), bi('Manage well', 'अच्छा प्रबंधन')],
        },
        {
          prompt: bi('From low to high: put the places in order.', 'नीचे से ऊँचे तक: जगहें क्रम में लगाओ।'),
          items: [bi('Seashore', 'समुद्र तट'), bi('Valley', 'घाटी'), bi('Mountain slope', 'पहाड़ की ढलान'), bi('Snowy peak', 'बर्फ़ीली चोटी')],
        },
        {
          prompt: bi("Nayan's day in Gangtok: put it in order.", 'गंगटोक में नयन का दिन: क्रम में लगाओ।'),
          items: [bi('Locals guide them to a spot', 'स्थानीय लोग जगह दिखाते हैं'), bi('Sunlight turns the peaks gold', 'धूप चोटियों को सुनहरा करती है'), bi('They eat warm thukpa', 'वे गर्म थुकपा खाते हैं')],
        },
      ],
    },
    {
      id: 'c4-evs-ch9-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Desert or mountains?', 'रेगिस्तान या पहाड़?'),
          bins: [land(1), land(3)],
          items: [
            { text: bi('Cactus', 'कैक्टस'), bin: 0 },
            { text: bi('Camel', 'ऊँट'), bin: 0 },
            { text: bi('Khejri', 'खेजड़ी'), bin: 0 },
            { text: bi('Yak', 'याक'), bin: 1 },
            { text: bi('Pine', 'चीड़'), bin: 1 },
            { text: bi('Snow', 'बर्फ़'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sea creature or desert animal?', 'समुद्री जीव या रेगिस्तानी जंतु?'),
          bins: [bi('Sea', 'समुद्र'), land(1)],
          items: [
            { text: bi('Crab', 'केकड़ा'), bin: 0 },
            { text: bi('Starfish', 'तारा मछली'), bin: 0 },
            { text: bi('Sea turtle', 'समुद्री कछुआ'), bin: 0 },
            { text: bi('Lizard', 'छिपकली'), bin: 1 },
            { text: bi('Python', 'अजगर'), bin: 1 },
            { text: bi('Eagle', 'चील'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which land does this food come from?', 'यह भोजन किस जगह का है?'),
          bins: [land(0), land(2), land(3)],
          items: [
            { text: bi('Sarson da saag', 'सरसों का साग'), bin: 0 },
            { text: bi('Lassi', 'लस्सी'), bin: 0 },
            { text: bi('Pakhala', 'पखाला'), bin: 1 },
            { text: bi('Chhena poda', 'छेनापोड़ा'), bin: 1 },
            { text: bi('Sel roti', 'सेल रोटी'), bin: 2 },
            { text: bi('Thukpa', 'थुकपा'), bin: 2 },
          ],
        },
        {
          prompt: bi('Mountain tree or desert plant?', 'पहाड़ी पेड़ या रेगिस्तानी पौधा?'),
          bins: [land(3), land(1)],
          items: [
            { text: bi('Oak', 'ओक'), bin: 0 },
            { text: bi('Walnut', 'अखरोट'), bin: 0 },
            { text: bi('Chestnut', 'शाहबलूत'), bin: 0 },
            { text: bi('Babool', 'बबूल'), bin: 1 },
            { text: bi('Cactus', 'कैक्टस'), bin: 1 },
          ],
        },
        {
          prompt: bi('Coast or desert?', 'तट या रेगिस्तान?'),
          bins: [land(2), land(1)],
          items: [
            { text: bi('Fishing boats', 'मछली पकड़ने की नावें'), bin: 0 },
            { text: bi('Sand art on the beach', 'समुद्र तट पर रेत कला'), bin: 0 },
            { text: bi('Cyclones', 'चक्रवात'), bin: 0 },
            { text: bi('Tankas for water', 'पानी के टाँके'), bin: 1 },
            { text: bi('Mud houses', 'मिट्टी के घर'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'रिक्त स्थान भरो'),
      rounds: [
        {
          sentence: bi('People call the camel a ship that sails on the ___.', 'ऊँट को ___ का जहाज कहते हैं।'),
          options: [bi('desert', 'रेगिस्तान'), bi('sea', 'समुद्र'), bi('mountains', 'पहाड़')],
          answer: 0,
          why: bi('It carries people across the sand.', 'यह रेत पर लोगों को ले जाता है।'),
        },
        {
          sentence: bi('Makki di roti is made with ___ flour.', 'मक्के की रोटी ___ के आटे से बनती है।'),
          options: [bi('corn', 'मकई'), bi('rice', 'चावल'), bi('millet', 'बाजरे')],
          answer: 0,
          why: bi('It is eaten with sarson da saag.', 'इसे सरसों के साग के साथ खाते हैं।'),
        },
        {
          sentence: bi('The langar at the Golden Temple serves free ___ to all.', 'स्वर्ण मंदिर का लंगर सबको मुफ़्त ___ देता है।'),
          options: [bi('meals', 'भोजन'), bi('clothes', 'कपड़े'), bi('books', 'किताबें')],
          answer: 0,
          why: bi('Volunteers cook, serve and wash the dishes.', 'स्वयंसेवक खाना पकाते, परोसते और बर्तन धोते हैं।'),
        },
        {
          sentence: bi('Puri is famous for the Rath ___.', 'पुरी ___ यात्रा के लिए प्रसिद्ध है।'),
          options: [bi('Yatra', 'रथ'), bi('Utsav', 'उत्सव'), bi('Mela', 'मेला')],
          answer: 0,
          why: bi('Crowds pull huge chariots of the deities.', 'भीड़ देवताओं के विशाल रथ खींचती है।'),
        },
        {
          sentence: bi('Many Himalayan peaks are covered in ___.', 'हिमालय की कई चोटियाँ ___ से ढकी हैं।'),
          options: [bi('snow', 'बर्फ़'), bi('sand', 'रेत'), bi('grass', 'घास')],
          answer: 0,
          why: bi('Mountains are usually cold.', 'पहाड़ प्रायः ठंडे होते हैं।'),
        },
        {
          sentence: bi('Loosong and Namsoong marks the Sikkimese New ___.', 'लूसोंग व नामसूंग सिक्किमी नव ___ का पर्व है।'),
          options: [bi('Year', 'वर्ष'), bi('Moon', 'चाँद'), bi('Home', 'घर')],
          answer: 0,
          why: bi('It also honours the hard work of farmers.', 'इसमें किसानों की मेहनत का सम्मान भी होता है।'),
        },
      ],
    },
  ],
};
