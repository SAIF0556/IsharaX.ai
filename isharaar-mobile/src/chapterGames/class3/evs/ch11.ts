/**
 * Chapter games for Class 3 EVS (The World Around Us), chapter 11: Making Things (कैसे बनीं ये वस्तुएँ?).
 * Book: Our Wondrous World, ceev111.pdf / chev111.pdf. Game ids start with `c3-evs-ch11-`.
 * Test: __tests__/chapterGames/class3/evs/ch11.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { brickMould, gullak, helmet, kiln, kulhad, neemLeaf, potterWheel, sieve } from '@/lineart/gen/class3/evs/kit';

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 3,
  subject: 'evs',
  chapter: 11,
  topicId: 'class3.world.11',
  games: [
    {
      id: 'c3-evs-ch11-quiz',
      kind: 'quiz',
      title: bi('Making things quiz', 'चीजें बनाना: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does the potter shape the pot on?', 'कुम्हार घड़े को किस पर आकार देते हैं?'),
          options: [bi('A stone wheel', 'पत्थर का चाक'), bi('A table', 'मेज'), bi('A plate', 'थाली')],
          answer: 0,
          why: bi('Appooppan puts the clay on a spinning stone wheel.', 'अपुप्पन मिट्टी को घूमते पत्थर के चाक पर रखते हैं।'),
          scene: picture(d => {
            ground(d);
            potterWheel(d, 160);
          }),
        },
        {
          question: bi('What is this big oven for pots called?', 'घड़ों के इस बड़े ओवन को क्या कहते हैं?'),
          options: [bi('Mould', 'साँचा'), bi('Kiln', 'भट्टी'), bi('Sieve', 'छलनी')],
          answer: 1,
          why: bi("The potter's oven is a kiln; its fire bakes the pots.", 'कुम्हार का ओवन भट्टी है; इसकी आग घड़े पकाती है।'),
          scene: picture(d => {
            ground(d);
            kiln(d, 160, { w: 80 });
          }),
        },
        {
          question: bi('What does Mini save in this?', 'मिनी इसमें क्या बचाती है?'),
          options: [bi('Water', 'पानी'), bi('Seeds', 'बीज'), bi('Money', 'पैसे')],
          answer: 2,
          why: bi('A gullak is a clay piggy bank for saving money.', 'गुल्लक पैसे बचाने का मिट्टी का बर्तन है।'),
          scene: picture(d => glyph(d, gullak, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('This clay cup is called a…', 'मिट्टी के इस कप को कहते हैं…'),
          options: [bi('Kulhad', 'कुल्हड़'), bi('Gullak', 'गुल्लक'), bi('Kiln', 'भट्टी')],
          answer: 0,
          why: bi('A kulhad is a cup made of clay.', 'कुल्हड़ मिट्टी का कप है।'),
          scene: picture(d => glyph(d, kulhad, { at: [160, 120], size: 60 })),
        },
        {
          question: bi('What do we use this for when making clay?', 'मिट्टी बनाते समय इसका क्या काम है?'),
          options: [bi('To bake it', 'पकाने के लिए'), bi('To take out stones', 'कंकड़ निकालने के लिए'), bi('To colour it', 'रंगने के लिए')],
          answer: 1,
          why: bi('A sieve removes pebbles, stones and leaves from soil.', 'छलनी मिट्टी से कंकड़, पत्थर और पत्ते निकालती है।'),
          scene: picture(d => glyph(d, sieve, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('Bricks get their shape in this. What is it?', 'ईंटें इसमें आकार पाती हैं। यह क्या है?'),
          options: [bi('A kiln', 'भट्टी'), bi('A wheel', 'चाक'), bi('A mould', 'साँचा')],
          answer: 2,
          why: bi('Like idli moulds, brick moulds give bricks their shape.', 'इडली के साँचे की तरह ईंट का साँचा ईंट को आकार देता है।'),
          scene: picture(d => glyph(d, brickMould, { at: [160, 120], size: 80 })),
        },
        {
          question: bi('The leaves on this neem branch make a…', 'नीम की टहनी पर पत्तियाँ बनाती हैं एक…'),
          options: [bi('Pattern', 'पैटर्न'), bi('Brick', 'ईंट'), bi('Kiln', 'भट्टी')],
          answer: 0,
          why: bi('Neem leaves are arranged in a pattern.', 'नीम की पत्तियों में एक पैटर्न होता है।'),
          scene: picture(d => glyph(d, neemLeaf, { at: [160, 120], size: 90 })),
        },
        {
          question: bi("Why does Rohan's father wear this?", 'रोहन के पिता इसे क्यों पहनते हैं?'),
          options: [bi('For safety', 'सुरक्षा के लिए'), bi('To look tall', 'लंबा दिखने के लिए'), bi('To keep rain off a pot', 'घड़े को बारिश से बचाने')],
          answer: 0,
          why: bi('He wears a helmet with a strap to stay safe at work.', 'काम पर सुरक्षित रहने के लिए वे पट्टे वाला हेलमेट पहनते हैं।'),
          scene: picture(d => glyph(d, helmet, { at: [160, 120], size: 70 })),
        },
      ],
    },
    {
      id: 'c3-evs-ch11-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम में लगाओ'),
      intro: bi('Put the cards in the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('How Appooppan makes a pot.', 'अपुप्पन घड़ा कैसे बनाते हैं।'), items: [bi('Wet the clay with water', 'मिट्टी में पानी डालो'), bi('Pound and knead it', 'कूटो और सानो'), bi('Shape it on the wheel', 'चाक पर आकार दो'), bi('Let it dry', 'सूखने दो'), bi('Bake it in the kiln', 'भट्टी में पकाओ')] },
        { prompt: bi('Make your own clay.', 'अपनी मिट्टी बनाओ।'), items: [bi('Collect wet, muddy soil', 'गीली मिट्टी इकट्ठा करो'), bi('Sieve out stones and leaves', 'छलनी से कंकड़-पत्ते निकालो'), bi('Soak it in a flat vessel', 'परात में भिगोओ'), bi('Throw away the top water', 'ऊपर का पानी फेंको'), bi('Make a dough ball', 'सानकर गोला बनाओ')] },
        { prompt: bi('How a brick is made.', 'ईंट कैसे बनती है।'), items: [bi('Take mud', 'मिट्टी लो'), bi('Shape it in a mould', 'साँचे में आकार दो'), bi('Bake it in a kiln', 'भट्टी में पकाओ'), bi('It becomes hard', 'यह सख्त हो जाती है')] },
        { prompt: bi('What Rohan saw.', 'रोहन ने क्या देखा।'), items: [bi('A few bricks are laid', 'कुछ ईंटें रखी गईं'), bi('The wall grows brick by brick', 'ईंट पर ईंट दीवार बढ़ी'), bi('The wall is finished', 'दीवार पूरी हुई'), bi('A big building stands', 'बड़ी इमारत बन गई')] },
        { prompt: bi("Mini's piggy bank.", 'मिनी की गुल्लक।'), items: [bi('Appooppan makes a clay gullak', 'अपुप्पन मिट्टी की गुल्लक बनाते हैं'), bi('It is baked in the kiln', 'भट्टी में पकती है'), bi('Mini makes patterns on it', 'मिनी उस पर पैटर्न बनाती है'), bi('Mini saves money in it', 'मिनी उसमें पैसे बचाती है')] },
      ],
    },
    {
      id: 'c3-evs-ch11-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the animal with its pattern.', 'जानवर को उसके पैटर्न से मिलाओ।'),
          pairs: [
            { left: bi('Leopard', 'तेंदुआ'), right: bi('Spots', 'धब्बे') },
            { left: bi('Squirrel', 'गिलहरी'), right: bi('Stripes on its back', 'पीठ पर धारियाँ') },
            { left: bi('Zebra', 'जेबरा'), right: bi('Black and white stripes', 'काली-सफेद धारियाँ') },
          ],
        },
        {
          prompt: bi('Match the person with the story.', 'व्यक्ति को कहानी से मिलाओ।'),
          pairs: [
            { left: bi('Appooppan', 'अपुप्पन'), right: bi('Shapes pots on the wheel', 'चाक पर घड़े बनाते हैं') },
            { left: bi('Ammu', 'अम्मू'), right: bi('Puts pots in the kiln', 'घड़े भट्टी में रखती हैं') },
            { left: bi('Mini', 'मिनी'), right: bi('Makes patterns and colours', 'पैटर्न और रंग भरती है') },
            { left: bi('Rohan', 'रोहन'), right: bi('Watches walls being built', 'दीवार बनते देखता है') },
          ],
        },
        {
          prompt: bi('Match the safety gear with the body part.', 'सुरक्षा की चीज को शरीर के भाग से मिलाओ।'),
          pairs: [
            { left: bi('Helmet with a strap', 'पट्टे वाला हेलमेट'), right: bi('Head', 'सिर') },
            { left: bi('Safety vest', 'सुरक्षा जैकेट'), right: bi('Body', 'शरीर') },
            { left: bi('Sturdy footwear', 'मजबूत जूते'), right: bi('Feet', 'पैर') },
          ],
        },
        {
          prompt: bi('Match the thing with what it is for.', 'चीज को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Gullak', 'गुल्लक'), right: bi('Saving money', 'पैसे बचाना') },
            { left: bi('Kulhad', 'कुल्हड़'), right: bi('Drinking', 'पीना') },
            { left: bi('Kiln', 'भट्टी'), right: bi('Baking pots and bricks', 'घड़े और ईंटें पकाना') },
            { left: bi('Mould', 'साँचा'), right: bi('Shaping bricks', 'ईंटों को आकार देना') },
          ],
        },
        {
          prompt: bi('Match the mud house part with what it does.', 'मिट्टी के घर के भाग को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Mud walls', 'मिट्टी की दीवारें'), right: bi('Keep it cool inside', 'अंदर ठंडा रखती हैं') },
            { left: bi('Cow dung floor', 'गोबर लिपा फर्श'), right: bi('Keeps insects out', 'कीड़े दूर रखता है') },
            { left: bi('Grass and wood', 'घास और लकड़ी'), right: bi('Natural building things', 'प्राकृतिक सामग्री') },
          ],
        },
      ],
    },
    {
      id: 'c3-evs-ch11-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Made by a potter or not?', 'कुम्हार ने बनाया या नहीं?'),
          bins: [bi('Potter makes it', 'कुम्हार बनाता है'), bi('Not clay', 'मिट्टी का नहीं')],
          items: [
            { text: bi('Water pot', 'पानी का घड़ा'), bin: 0 },
            { text: bi('Gullak', 'गुल्लक'), bin: 0 },
            { text: bi('Kulhad', 'कुल्हड़'), bin: 0 },
            { text: bi('Birdbath', 'बर्डबाथ'), bin: 0 },
            { text: bi('Helmet', 'हेलमेट'), bin: 1 },
            { text: bi('Glass window', 'काँच की खिड़की'), bin: 1 },
          ],
          why: bi('Pots, gullaks, kulhads and birdbaths are made of clay.', 'घड़े, गुल्लक, कुल्हड़ और बर्डबाथ मिट्टी से बनते हैं।'),
        },
        {
          prompt: bi('Pattern in nature or on a thing?', 'प्रकृति में पैटर्न या किसी चीज पर?'),
          bins: [bi('In nature', 'प्रकृति में'), bi('On a thing', 'चीज पर')],
          items: [
            { text: bi('Leopard spots', 'तेंदुए के धब्बे'), bin: 0 },
            { text: bi('Neem leaves', 'नीम की पत्तियाँ'), bin: 0 },
            { text: bi('Peacock feathers', 'मोर के पंख'), bin: 0 },
            { text: bi('Painted pot', 'रंगा हुआ घड़ा'), bin: 1 },
            { text: bi("Mini's gullak", 'मिनी की गुल्लक'), bin: 1 },
          ],
          why: bi('Animals and plants have patterns; artists copy them onto pots.', 'जीवों और पौधों पर पैटर्न होते हैं; कलाकार उन्हें घड़ों पर बनाते हैं।'),
        },
        {
          prompt: bi('Wet clay steps or baking steps?', 'गीली मिट्टी का काम या पकाने का?'),
          bins: [bi('Wet clay', 'गीली मिट्टी'), bi('Fire', 'आग')],
          items: [
            { text: bi('Add water', 'पानी डालो'), bin: 0 },
            { text: bi('Pound', 'कूटो'), bin: 0 },
            { text: bi('Knead', 'सानो'), bin: 0 },
            { text: bi('Put in the kiln', 'भट्टी में रखो'), bin: 1 },
            { text: bi('Bake till hard', 'सख्त होने तक पकाओ'), bin: 1 },
          ],
          why: bi('The clay is worked wet, then baked hard in the kiln.', 'पहले गीली मिट्टी पर काम, फिर भट्टी में पकाना।'),
        },
        {
          prompt: bi('Made with bricks or not?', 'ईंटों से बना या नहीं?'),
          bins: [bi('Bricks', 'ईंटें'), bi('Not bricks', 'ईंटें नहीं')],
          items: [
            { text: bi('Houses', 'घर'), bin: 0 },
            { text: bi('Schools', 'विद्यालय'), bin: 0 },
            { text: bi('Hospitals', 'अस्पताल'), bin: 0 },
            { text: bi('Kulhad', 'कुल्हड़'), bin: 1 },
            { text: bi('Safety vest', 'सुरक्षा जैकेट'), bin: 1 },
          ],
          why: bi('Bricks build houses, schools and hospitals.', 'ईंटों से घर, विद्यालय और अस्पताल बनते हैं।'),
        },
        {
          prompt: bi('Safe at a building site or not?', 'निर्माण स्थल पर सुरक्षित या नहीं?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Not safe', 'असुरक्षित')],
          items: [
            { text: bi('Helmet with a strap', 'पट्टे वाला हेलमेट'), bin: 0 },
            { text: bi('Safety vest', 'सुरक्षा जैकेट'), bin: 0 },
            { text: bi('Sturdy footwear', 'मजबूत जूते'), bin: 0 },
            { text: bi('Bare feet', 'नंगे पैर'), bin: 1 },
            { text: bi('No helmet', 'बिना हेलमेट'), bin: 1 },
          ],
          why: bi("Rohan's father always wears a helmet, a vest and sturdy footwear.", 'रोहन के पिता हमेशा हेलमेट, जैकेट और मजबूत जूते पहनते हैं।'),
        },
      ],
    },
    {
      id: 'c3-evs-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('Clay for pots should be very watery.', 'घड़े की मिट्टी बहुत पानी वाली होनी चाहिए।'), isTrue: false, why: bi('It must be neither too watery nor too dry.', 'मिट्टी न बहुत गीली हो, न बहुत सूखी।') },
        { statement: bi('Pots are baked in a kiln.', 'घड़े भट्टी में पकाए जाते हैं।'), isTrue: true, why: bi('The fire in the kiln bakes the pots.', 'भट्टी की आग घड़ों को पकाती है।') },
        { statement: bi('Mini uses the potter’s wheel herself.', 'मिनी खुद चाक चलाती है।'), isTrue: false, why: bi('She is too young; she makes patterns and colours.', 'वह छोटी है; वह पैटर्न बनाती और रंग भरती है।') },
        { statement: bi('Bricks are made of mud, like pots.', 'ईंटें घड़ों की तरह मिट्टी से बनती हैं।'), isTrue: true, why: bi('Bricks are shaped in moulds and baked hard.', 'ईंटें साँचों में बनकर पकाई जाती हैं।') },
        { statement: bi('Mud houses keep cool inside in warm places.', 'गर्म जगहों पर मिट्टी के घर अंदर से ठंडे रहते हैं।'), isTrue: true, why: bi('People in warm areas build mud houses to stay cool.', 'गर्म इलाकों में लोग ठंडक के लिए मिट्टी के घर बनाते हैं।') },
        { statement: bi('Cow dung lets insects into the house.', 'गोबर से घर में कीड़े आते हैं।'), isTrue: false, why: bi('Cow dung stops insects from entering.', 'गोबर कीड़ों को अंदर आने से रोकता है।') },
        { statement: bi('Artists get ideas for patterns from nature.', 'कलाकार पैटर्न के विचार प्रकृति से लेते हैं।'), isTrue: true, why: bi('Many pot painters copy shapes and colours from nature.', 'कई कलाकार प्रकृति के आकार और रंग घड़ों पर बनाते हैं।') },
      ],
    },
    {
      id: 'c3-evs-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Appooppan kneads the clay like ___.', 'अपुप्पन मिट्टी को ___ की तरह सानते हैं।'), options: [bi('dough', 'आटे'), bi('paper', 'कागज'), bi('cloth', 'कपड़े')], answer: 0, why: bi('He kneads the clay like dough before shaping it.', 'आकार देने से पहले वे मिट्टी को आटे की तरह सानते हैं।') },
        { sentence: bi("The potter's oven is called a ___.", 'कुम्हार के ओवन को ___ कहते हैं।'), options: [bi('mould', 'साँचा'), bi('kiln', 'भट्टी'), bi('wheel', 'चाक')], answer: 1, why: bi('A kiln has a very hot fire that bakes pots.', 'भट्टी की तेज आग घड़े पकाती है।') },
        { sentence: bi('A leopard has ___ on its body.', 'तेंदुए के शरीर पर ___ होते हैं।'), options: [bi('stripes', 'धारियाँ'), bi('feathers', 'पंख'), bi('spots', 'धब्बे')], answer: 2, why: bi('The book names spots on a leopard.', 'किताब में तेंदुए पर धब्बे बताए गए हैं।') },
        { sentence: bi('Rohan and his father live in ___.', 'रोहन और उसके पिता ___ में रहते हैं।'), options: [bi('Jaipur', 'जयपुर'), bi('a forest', 'जंगल'), bi('a boat', 'नाव')], answer: 0, why: bi('Rohan lives in Jaipur and watches buildings rise.', 'रोहन जयपुर में रहता है और इमारतें बनते देखता है।') },
        { sentence: bi('Instead of cement, many people use ___ on mud floors.', 'सीमेंट की जगह कई लोग फर्श पर ___ लीपते हैं।'), options: [bi('sand', 'रेत'), bi('cow dung', 'गोबर'), bi('paint', 'रंग')], answer: 1, why: bi('Cow dung makes smooth floors and keeps heat out.', 'गोबर से फर्श चिकना होता है और गर्मी बाहर रहती है।') },
        { sentence: bi('Rohan’s father wears a helmet with a ___.', 'रोहन के पिता ___ वाला हेलमेट पहनते हैं।'), options: [bi('flower', 'फूल'), bi('strap', 'पट्टे'), bi('bell', 'घंटी')], answer: 1, why: bi('A strap keeps the helmet on his head.', 'पट्टा हेलमेट को सिर पर टिकाए रखता है।') },
      ],
    },
  ],
};
