/**
 * Chapter games for Class 4 EVS (The World Around Us), chapter 3: Nature Trail (प्रकृति की पाठशाला).
 * Book: Our Wondrous World, deev103.pdf / dhev103.pdf. Game ids start with `c4-evs-ch3-`.
 * Test: __tests__/chapterGames/class4/evs/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { birdHead, claw, gaur, gharial, hornbill, owl, spectacledMonkey, turtle } from '@/lineart/gen/class4/evs/kit';
import { INSECT, INSECT_LEGS, TRAIL } from '@/lineart/lessons/class4/evs/ch3';

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 4,
  subject: 'evs',
  chapter: 3,
  topicId: 'class4.world.3',
  games: [
    {
      id: 'c4-evs-ch3-quiz',
      kind: 'quiz',
      title: bi('Nature trail quiz', 'प्रकृति की पाठशाला: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Something like a horn grows on this bird’s head. What is it?', 'इस पक्षी के सिर पर सींग जैसी संरचना है। यह कौन है?'),
          options: [bi('Hornbill', 'धनेश'), bi('Sparrow', 'गौरैया'), bi('Owl', 'उल्लू')],
          answer: 0,
          why: bi('The horn-like part on its head gives the hornbill its name.', 'सिर पर सींग जैसी संरचना से इसका नाम धनेश (हॉर्नबिल) पड़ा।'),
          scene: picture(d => glyph(d, hornbill, { at: [160, 110], size: 84 })),
        },
        {
          question: bi('This animal looks like a buffalo but has shorter horns. What is it?', 'यह जंतु भैंस जैसा है पर इसके सींग छोटे हैं। यह कौन है?'),
          options: [bi('Deer', 'हिरण'), bi('Gaur', 'गौर'), bi('Rabbit', 'खरगोश')],
          answer: 1,
          why: bi('Gaur look like buffaloes, but they are stronger.', 'गौर भैंसों जैसे दिखते हैं, पर अधिक ताकतवर होते हैं।'),
          scene: picture(d => {
            ground(d);
            glyph(d, gaur, { at: [160, 196], size: 64, standing: true });
          }),
        },
        {
          question: bi('This bird’s beak is sharp and curved. What does it use it for?', 'इस पक्षी की चोंच नुकीली और मुड़ी है। वह इसका क्या करता है?'),
          options: [bi('Drinking nectar', 'मकरंद पीना'), bi('Cracking seeds', 'बीज तोड़ना'), bi('Catching prey', 'शिकार पकड़ना')],
          answer: 2,
          why: bi('An eagle catches prey with its curved beak and sharp claws.', 'बाज मुड़ी चोंच और नुकीले पंजों से शिकार पकड़ता है।'),
          scene: picture(d => {
            glyph(d, birdHead('hook'), { at: [120, 110], size: 56 });
            glyph(d, claw, { at: [240, 120], size: 40 });
          }),
        },
        {
          question: bi('Which animal has pale rings round its eyes, like spectacles?', 'किस जंतु की आँखों के चारों ओर चश्मे जैसे सफ़ेद घेरे हैं?'),
          options: [bi('Spectacled monkey', 'चश्मेदार बंदर'), bi('Giant squirrel', 'विशाल गिलहरी')],
          answer: 0,
          why: bi('Tripura chose the spectacled monkey as its state animal.', 'चश्मेदार बंदर त्रिपुरा का राज्य पशु है।'),
          scene: picture(d => glyph(d, spectacledMonkey, { at: [160, 120], size: 64 })),
        },
        {
          question: bi('Which animal has a strong shell and webbed feet?', 'किस जंतु का कवच सख्त है और पैर झिल्लीदार हैं?'),
          options: [bi('Frog', 'मेंढक'), bi('Turtle', 'कछुआ'), bi('Fish', 'मछली')],
          answer: 1,
          why: bi('The shell keeps a turtle safe. Webbed feet help it swim.', 'कवच कछुए को सुरक्षित रखता है। झिल्लीदार पैर तैरने में मदद करते हैं।'),
          scene: picture(d => glyph(d, turtle, { at: [160, 120], size: 70 })),
        },
        {
          question: bi('This animal has a long, thin snout to catch fish. What is it?', 'इसका मुँह लंबा और पतला है, जिससे यह मछली पकड़ता है। यह कौन है?'),
          options: [bi('Crab', 'केकड़ा'), bi('Frog', 'मेंढक'), bi('Gharial', 'घड़ियाल')],
          answer: 2,
          why: bi('A gharial is a kind of crocodile with a long, narrow snout.', 'घड़ियाल मगरमच्छ परिवार का जीव है, जिसका मुँह लंबा और पतला होता है।'),
          scene: picture(d => glyph(d, gharial, { at: [160, 130], size: 130 })),
        },
        {
          question: bi('Which bird sees well at night?', 'कौन-सा पक्षी रात में अच्छी तरह देखता है?'),
          options: [bi('Owl', 'उल्लू'), bi('Peacock', 'मोर'), bi('Sunbird', 'शकरखोरा')],
          answer: 0,
          why: bi('Owls have sharp eyesight that helps them see at night.', 'उल्लू की तेज़ नज़र रात में देखने में मदद करती है।'),
          scene: picture(d => glyph(d, owl, { at: [160, 110], size: 70 })),
        },
      ],
    },
    {
      id: 'c4-evs-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: on the trail', 'सही या गलत: सैर में'),
      rounds: [
        {
          statement: bi(`The nature trail was at ${TRAIL.place.en}, ${TRAIL.state.en}.`, `प्रकृति की सैर ${TRAIL.state.hi} के ${TRAIL.place.hi} में थी।`),
          isTrue: true,
          why: bi('Abha Didi welcomed the students to Pachmarhi.', 'आभा दीदी ने विद्यार्थियों का पचमढ़ी में स्वागत किया।'),
        },
        {
          statement: bi('It is fine to feed the animals in a forest.', 'जंगल में पशुओं को खाना खिलाना ठीक है।'),
          isTrue: false,
          why: bi('A safety rule says: do not feed animals.', 'सुरक्षा नियम कहता है: पशुओं को खाना मत खिलाओ।'),
        },
        {
          statement: bi(`An insect has ${INSECT_LEGS} legs.`, `कीट के ${INSECT_LEGS} पैर होते हैं।`),
          isTrue: true,
          why: bi(`It has ${INSECT.legPairs} pairs of legs.`, `इसके ${INSECT.legPairs} जोड़ी पैर होते हैं।`),
        },
        {
          statement: bi('A sunbird has a short, strong beak to crack seeds.', 'शकरखोरा की चोंच बीज तोड़ने के लिए छोटी और कठोर होती है।'),
          isTrue: false,
          why: bi('A sunbird’s beak is long, for nectar. The sparrow cracks seeds.', 'शकरखोरा की चोंच मकरंद के लिए लंबी होती है। गौरैया बीज तोड़ती है।'),
        },
        {
          statement: bi('A frog is at home on land and in water too.', 'मेंढक धरती और पानी दोनों में रह सकते हैं।'),
          isTrue: true,
          why: bi('The book says frogs live on land and in water.', 'पुस्तक बताती है कि मेंढक धरती और पानी दोनों में रहते हैं।'),
        },
        {
          statement: bi('The lines on a leaf are called roots.', 'पत्ती पर बनी रेखाओं को जड़ कहते हैं।'),
          isTrue: false,
          why: bi('They are called veins.', 'इन्हें शिरा कहते हैं।'),
        },
        {
          statement: bi('If one part of the web of life goes, the web gets weak.', 'जीवन-तंतु का एक भाग हटने पर जाल कमज़ोर हो जाता है।'),
          isTrue: true,
          why: bi('Everything in nature is connected.', 'प्रकृति में सब कुछ जुड़ा हुआ है।'),
        },
      ],
    },
    {
      id: 'c4-evs-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each bird with what its beak does.', 'हर पक्षी को उसकी चोंच के काम से मिलाओ।'),
          pairs: [
            { left: bi('Eagle', 'बाज'), right: bi('Catches prey', 'शिकार पकड़ता है') },
            { left: bi('Sunbird', 'शकरखोरा'), right: bi('Drinks nectar', 'मकरंद पीता है') },
            { left: bi('Sparrow', 'गौरैया'), right: bi('Cracks seeds', 'बीज तोड़ती है') },
          ],
          why: bi('A beak’s shape tells us what a bird eats.', 'चोंच के आकार से पता चलता है कि पक्षी क्या खाता है।'),
        },
        {
          prompt: bi('Match each animal with how it moves.', 'हर जंतु को उसके चलने के तरीके से मिलाओ।'),
          pairs: [
            { left: bi('Fish', 'मछली'), right: bi('Swims', 'तैरती है') },
            { left: bi('Crab', 'केकड़ा'), right: bi('Walks', 'चलता है') },
            { left: bi('Frog', 'मेंढक'), right: bi('Jumps', 'कूदता है') },
            { left: bi('Bird', 'पक्षी'), right: bi('Flies', 'उड़ता है') },
          ],
        },
        {
          prompt: bi('Match each animal with its special feature.', 'हर जंतु को उसकी खास विशेषता से मिलाओ।'),
          pairs: [
            { left: bi('Elephant', 'हाथी'), right: bi('Long trunk', 'लंबी सूँड') },
            { left: bi('Hornbill', 'धनेश'), right: bi('Horn on its head', 'सिर पर सींग') },
            { left: bi('Turtle', 'कछुआ'), right: bi('Strong shell', 'सख्त कवच') },
            { left: bi('Owl', 'उल्लू'), right: bi('Sees at night', 'रात में देखता है') },
            { left: bi('Fish', 'मछली'), right: bi('Fins to swim', 'तैरने के लिए पंख') },
          ],
        },
        {
          prompt: bi('Match each food with a good tool to pick it up.', 'हर भोजन को उठाने के सही औज़ार से मिलाओ।'),
          pairs: [
            { left: bi('Grains', 'अनाज'), right: bi('Spoon', 'चम्मच') },
            { left: bi('Fruit pieces', 'फल के टुकड़े'), right: bi('Toothpick', 'टूथपिक') },
            { left: bi('Nuts', 'मेवे'), right: bi('Pair of sticks', 'दो डंडियाँ') },
          ],
          why: bi('Different foods need different tools, just as birds need different beaks.', 'अलग भोजन के लिए अलग औज़ार चाहिए, जैसे पक्षियों को अलग चोंच।'),
        },
        {
          prompt: bi('Match each link in the web of life.', 'जीवन-तंतु के हर संबंध को मिलाओ।'),
          pairs: [
            { left: bi('Tree', 'पेड़'), right: bi('Food for a bird', 'पक्षी का भोजन') },
            { left: bi('River', 'नदी'), right: bi('Home for a fish', 'मछली का घर') },
            { left: bi('Deer', 'हिरण'), right: bi('Food for a tiger', 'बाघ का भोजन') },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch3-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the nature trail in order.', 'प्रकृति की सैर को क्रम में लगाओ।'),
          items: [bi('Reach the forest gate', 'जंगल के द्वार पर पहुँचो'), bi('Meet Abha Didi', 'आभा दीदी से मिलो'), bi('Learn the safety rules', 'सुरक्षा नियम सीखो'), bi('Ride in the jeeps', 'जीप में बैठो'), bi('Stop at the pond', 'तालाब पर रुको')],
        },
        {
          prompt: bi('How do you make a leaf autograph?', 'पत्ती का हस्ताक्षर कैसे बनाओगे?'),
          items: [bi('Put the leaf vein side up', 'पत्ती की शिराएँ ऊपर रखो'), bi('Cover it with paper', 'उसे कागज़ से ढको'), bi('Rub a crayon over it', 'ऊपर से क्रेयॉन रगड़ो'), bi('See the leaf pattern', 'पत्ती का आकार देखो')],
        },
        {
          prompt: bi('Play the web of life game in order.', 'जीवन-तंतु का खेल क्रम में खेलो।'),
          items: [bi('Everyone gets a card', 'सबको एक कार्ड मिलता है'), bi('One player holds the yarn', 'एक खिलाड़ी धागा पकड़ता है'), bi('Pass it for each link', 'हर संबंध पर आगे बढ़ाओ'), bi('Take one player away', 'एक खिलाड़ी को हटाओ'), bi('See the web get weak', 'जाल कमज़ोर होते देखो')],
        },
        {
          prompt: bi('Keep a bird diary in order.', 'पक्षी डायरी क्रम से बनाओ।'),
          items: [bi('Go near a tree', 'पेड़ के पास जाओ'), bi('Sit quietly', 'चुपचाप बैठो'), bi('Watch one bird', 'एक पक्षी को देखो'), bi('Write what you saw', 'जो देखा वह लिखो')],
        },
        {
          prompt: bi('Order the insect’s body parts by count, fewest pairs first.', 'कीट के अंगों को जोड़ियों की गिनती से क्रम में लगाओ, सबसे कम पहले।'),
          items: [bi(`Feelers: ${INSECT.antennaPairs} pair`, `एंटीना: ${INSECT.antennaPairs} जोड़ी`), bi(`Wings: up to ${INSECT.wingPairs} pairs`, `पंख: ${INSECT.wingPairs} जोड़ी तक`), bi(`Legs: ${INSECT.legPairs} pairs`, `पैर: ${INSECT.legPairs} जोड़ी`)],
        },
      ],
    },
    {
      id: 'c4-evs-ch3-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Does it live on land or is it a bird in the sky?', 'यह धरती पर रहता है या आकाश का पक्षी है?'),
          bins: [bi('On land', 'धरती पर'), bi('In the sky', 'आकाश में')],
          items: [
            { text: bi('Elephant', 'हाथी'), bin: 0 },
            { text: bi('Gaur', 'गौर'), bin: 0 },
            { text: bi('Deer', 'हिरण'), bin: 0 },
            { text: bi('Rabbit', 'खरगोश'), bin: 0 },
            { text: bi('Eagle', 'बाज'), bin: 1 },
            { text: bi('Hornbill', 'धनेश'), bin: 1 },
            { text: bi('Sparrow', 'गौरैया'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it a forest rule to follow, or something not to do?', 'यह जंगल में करने की बात है या न करने की?'),
          bins: [bi('Do', 'करो'), bi('Do not', 'मत करो')],
          items: [
            { text: bi('Be careful', 'सावधान रहो'), bin: 0 },
            { text: bi('Stay with the group', 'समूह के साथ रहो'), bin: 0 },
            { text: bi('Tease animals', 'पशुओं को परेशान करना'), bin: 1 },
            { text: bi('Feed animals', 'पशुओं को खिलाना'), bin: 1 },
            { text: bi('Throw garbage', 'कचरा फेंकना'), bin: 1 },
            { text: bi('Bring polythene bags', 'पॉलीथीन थैली लाना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it an insect or not?', 'यह कीट है या नहीं?'),
          bins: [bi('Insect', 'कीट'), bi('Not an insect', 'कीट नहीं')],
          items: [
            { text: bi('Grasshopper', 'टिड्डा'), bin: 0 },
            { text: bi('Ant', 'चींटी'), bin: 0 },
            { text: bi('Butterfly', 'तितली'), bin: 0 },
            { text: bi('Bee', 'मधुमक्खी'), bin: 0 },
            { text: bi('Frog', 'मेंढक'), bin: 1 },
            { text: bi('Crab', 'केकड़ा'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does it live in or near water, or in the forest on land?', 'यह पानी में या पास रहता है, या जंगल की धरती पर?'),
          bins: [bi('Water', 'पानी'), bi('Land', 'धरती')],
          items: [
            { text: bi('Fish', 'मछली'), bin: 0 },
            { text: bi('Gharial', 'घड़ियाल'), bin: 0 },
            { text: bi('Turtle', 'कछुआ'), bin: 0 },
            { text: bi('Giant squirrel', 'विशाल गिलहरी'), bin: 1 },
            { text: bi('Elephant', 'हाथी'), bin: 1 },
            { text: bi('Deer', 'हिरण'), bin: 1 },
          ],
        },
        {
          prompt: bi('Is it about a lemon leaf’s look or its smell?', 'यह नीबू की पत्ती के रूप के बारे में है या गंध के?'),
          bins: [bi('Look and feel', 'रूप और छूना'), bi('Smell', 'गंध')],
          items: [
            { text: bi('Green', 'हरा'), bin: 0 },
            { text: bi('Oval', 'अंडाकार'), bin: 0 },
            { text: bi('Smooth', 'चिकना'), bin: 0 },
            { text: bi('Strong smell', 'तीव्र गंध'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-evs-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Abha Didi is a nature ___.', 'आभा दीदी एक प्रकृति ___ हैं।'),
          options: [bi('scientist', 'वैज्ञानिक'), bi('driver', 'चालक'), bi('painter', 'चित्रकार')],
          answer: 0,
          why: bi('She studies plants and animals.', 'वे पेड़-पौधों और जंतुओं का अध्ययन करती हैं।'),
        },
        {
          sentence: bi('The Indian Giant Squirrel is big and ___.', 'भारतीय विशाल गिलहरी बड़ी और ___ रंग की है।'),
          options: [bi('blue', 'नीले'), bi('red', 'लाल'), bi('white', 'सफ़ेद')],
          answer: 1,
          why: bi('The book calls it a big, red-coloured squirrel.', 'पुस्तक इसे बड़ी, लाल रंग की गिलहरी बताती है।'),
        },
        {
          sentence: bi('An insect has one pair of ___ to sense things.', 'कीट के पास आस-पास महसूस करने के लिए एक जोड़ी ___ होते हैं।'),
          options: [bi('wings', 'पंख'), bi('fins', 'मीनपंख'), bi('feelers', 'एंटीना')],
          answer: 2,
          why: bi('Feelers (antennae) help an insect sense its surroundings.', 'एंटीना कीट को आस-पास महसूस करने में मदद करते हैं।'),
        },
        {
          sentence: bi('___ has the spectacled monkey as its state animal.', 'चश्मेदार बंदर ___ का राज्य पशु है।'),
          options: [bi('Tripura', 'त्रिपुरा'), bi('Assam', 'असम'), bi('Sikkim', 'सिक्किम')],
          answer: 0,
          why: bi('Its pale eye patches look like spectacles.', 'इसकी आँखों के सफ़ेद घेरे चश्मे जैसे लगते हैं।'),
        },
        {
          sentence: bi('A sunbird drinks ___ from flowers.', 'शकरखोरा फूलों से ___ पीता है।'),
          options: [bi('milk', 'दूध'), bi('nectar', 'मकरंद'), bi('water', 'पानी')],
          answer: 1,
          why: bi('Its long beak reaches inside flowers.', 'इसकी लंबी चोंच फूलों के अंदर पहुँचती है।'),
        },
        {
          sentence: bi('The lines on a leaf are called ___.', 'पत्ती पर बनी रेखाओं को ___ कहते हैं।'),
          options: [bi('roots', 'जड़'), bi('stems', 'तना'), bi('veins', 'शिरा')],
          answer: 2,
          why: bi('Veins can run side by side or spread like a net.', 'शिराएँ साथ-साथ चल सकती हैं या जाल जैसी फैल सकती हैं।'),
        },
      ],
    },
  ],
};

