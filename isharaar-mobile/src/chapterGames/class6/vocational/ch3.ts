/**
 * Chapter games for Class 6 Vocational Education, chapter 3: Maker Skills (निर्माता कौशल).
 * Book: Class_6_Books/vocational/fhkb103.pdf. Guide: docs/chapter-games-authoring.md. Game ids start with `vocational-ch3-`.
 * Test: __tests__/chapterGames/class6/vocational/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { BIKE, bike, ring, wheel } from '@/lineart/gen/vocational/ch3-art';
import type { Bi } from '@/lineart/scene';

const q = (question: Bi, options: Bi[], answer: number, why: Bi, scene?: ReturnType<typeof picture>) => ({ question, options, answer, why, ...(scene ? { scene } : {}) });
const tf = (statement: Bi, isTrue: boolean, why: Bi) => ({ statement, isTrue, why });
const fb = (sentence: Bi, options: Bi[], answer: number, why: Bi) => ({ sentence, options, answer, why });

const wheelPic = picture(d => {
  wheel(d, [100, 110], 30, { spin: 360 });
  wheel(d, [220, 110], 30, { spin: 360 });
  d.line([100, 110], [220, 110], { stroke: 4, role: 'accent' });
  d.text([160, 190], bi('Two wheels joined by a rod', 'छड़ से जुड़े दो पहिये'), { size: 15 });
});
const seesawPic = picture(d => {
  d.poly([[150, 170], [170, 170], [160, 145]], { stroke: 3 });
  d.line([60, 155], [260, 135], { stroke: 5, role: 'accent', move: { at: 0.6, dur: 1.2, rotate: { c: [160, 145], deg: 8 } } });
  d.text([160, 205], bi('A see-saw', 'झूला (सी-सॉ)'), { size: 16 });
});
const pedalPic = picture(d => {
  bike(d);
  d.after(0.4);
  ring(d, BIKE.bb, 14);
  d.text([160, 215], bi('Which part is circled?', 'गोले में कौन-सा भाग है?'), { size: 15 });
});

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 6,
  subject: 'vocational',
  chapter: 3,
  topicId: 'class6.vocational.3',
  games: [
    {
      id: 'vocational-ch3-maker-quiz',
      kind: 'quiz',
      title: bi('Maker skills quiz', 'निर्माता कौशल प्रश्नोत्तरी'),
      intro: bi('Choose the best answer.', 'सबसे अच्छा उत्तर चुनो।'),
      rounds: [
        q(bi('What do simple machines do?', 'सरल मशीनें क्या करती हैं?'), [bi('Make work easier', 'कार्य सुगम बनाती हैं'), bi('Make work harder', 'कार्य कठिन बनाती हैं'), bi('Stop work', 'कार्य रोकती हैं')], 0, bi('They help us do hard work with less effort.', 'वे कम प्रयास में कठिन कार्य कराती हैं।')),
        q(bi('Which simple machine is this?', 'यह कौन-सी सरल मशीन है?'), [bi('Wheel and axle', 'पहिया और धुरी'), bi('Pulley', 'घिरनी'), bi('Screw', 'पेंच')], 0, bi('Wheels joined by a rod are wheel and axle.', 'छड़ से जुड़े पहिये पहिया और धुरी हैं।'), wheelPic),
        q(bi('Which simple machine is this?', 'यह कौन-सी सरल मशीन है?'), [bi('Lever', 'उत्तोलक'), bi('Wedge', 'पच्चर'), bi('Wheel', 'पहिया')], 0, bi('It turns on a fixed point, the fulcrum.', 'यह स्थिर बिंदु (फुलक्रम) पर घूमता है।'), seesawPic),
        q(bi('What is the fixed point of a lever called?', 'उत्तोलक के स्थिर बिंदु को क्या कहते हैं?'), [bi('Fulcrum', 'फुलक्रम'), bi('Axle', 'धुरी'), bi('Thread', 'चूड़ी')], 0, bi('A lever turns on its fulcrum or hinge.', 'उत्तोलक फुलक्रम या हिंज पर घूमता है।')),
        q(bi('What turns a propeller boat forward?', 'प्रोपेलर नाव को आगे कौन बढ़ाता है?'), [bi('Fins pushing the water', 'पानी को धकेलते पंखे'), bi('A screw', 'पेंच'), bi('A kickstand', 'किकस्टैंड')], 0, bi('The turning fins push water back.', 'घूमते पंखे पानी को पीछे धकेलते हैं।')),
        q(bi('What is this part of the bicycle?', 'साइकिल का यह भाग कौन-सा है?'), [bi('Pedal', 'पैडल'), bi('Brake', 'ब्रेक'), bi('Saddle', 'सैडल')], 0, bi('The rider pushes the pedals.', 'चालक पैडल पर बल लगाता है।'), pedalPic),
        q(bi('Which part slows or stops the cycle?', 'कौन-सा भाग साइकिल को धीमा या बंद करता है?'), [bi('Brake', 'ब्रेक'), bi('Chain', 'चेन'), bi('Handlebar', 'हैंडलबार')], 0, bi('Brakes slow or stop the cycle.', 'ब्रेक साइकिल को धीमा या बंद करते हैं।')),
        q(bi('How often should we check the air in tyres?', 'टायरों की हवा कब जाँचें?'), [bi('Regularly', 'नियमित रूप से'), bi('Never', 'कभी नहीं'), bi('Only in the rain', 'केवल बारिश में')], 0, bi('Regular checks stop a flat tyre.', 'नियमित जाँच से सपाट टायर से बचाव होता है।')),
      ],
    },
    {
      id: 'vocational-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false: machines', 'सही या गलत: मशीनें'),
      rounds: [
        tf(bi('A big bus is made of small machines.', 'बड़ी बस छोटी मशीनों से बनी होती है।'), true, bi('Wheels and levers are in a bus too.', 'बस में भी पहिये और उत्तोलक होते हैं।')),
        tf(bi('A cutter can be used without a teacher.', 'कटर बिना शिक्षक के चला सकते हैं।'), false, bi('Use a cutter with your teacher.', 'कटर शिक्षक के साथ चलाइए।')),
        tf(bi('A pulley can lift a very heavy load.', 'घिरनी बहुत भारी वस्तु उठा सकती है।'), true, bi('The book says a pulley lifts heavy things.', 'पुस्तक में लिखा है कि घिरनी भारी वस्तुएँ उठाती है।')),
        tf(bi('A windmill changes wind energy into motion.', 'पवनचक्की हवा की ऊर्जा को गति में बदलती है।'), true, bi('The blades turn when the wind blows.', 'हवा चलने पर पंखे घूमते हैं।')),
        tf(bi('A catapult may be aimed at a person.', 'गुलेल किसी व्यक्ति की ओर तान सकते हैं।'), false, bi('Never hurt yourself or others with a toy.', 'खिलौने से किसी को चोट न पहुँचाएँ।')),
        tf(bi('Oil on moving parts helps wheels turn freely.', 'चलने वाले भागों पर तेल लगाने से पहिये आसानी से घूमते हैं।'), true, bi('Oil reduces rubbing.', 'तेल से घिसाव कम होता है।')),
        tf(bi('The kickstand slows the cycle.', 'किकस्टैंड साइकिल को धीमा करता है।'), false, bi('It keeps the cycle standing upright.', 'यह साइकिल को सीधा खड़ा रखता है।')),
      ],
    },
    {
      id: 'vocational-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each machine with an example.', 'हर मशीन को उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('Lever', 'उत्तोलक'), right: bi('See-saw', 'झूला') },
            { left: bi('Wheel and axle', 'पहिया और धुरी'), right: bi('Car wheels', 'कार के पहिये') },
            { left: bi('Inclined plane', 'ढलान युक्त सतह'), right: bi('A ramp', 'ढलान') },
          ],
        },
        {
          prompt: bi('Match each toy with its main machine.', 'हर खिलौने को उसकी मुख्य मशीन से मिलाओ।'),
          pairs: [
            { left: bi('Catapult', 'गुलेल'), right: bi('Lever', 'उत्तोलक') },
            { left: bi('Rubber band boat', 'रबड़ बैंड नाव'), right: bi('Propeller', 'प्रोपेलर') },
            { left: bi('Rubber band car', 'रबड़ बैंड कार'), right: bi('Wheel and axle', 'पहिया और धुरी') },
            { left: bi('Windmill', 'पवनचक्की'), right: bi('Propeller and wheel', 'प्रोपेलर और पहिया') },
          ],
        },
        {
          prompt: bi('Match each bicycle part with its job.', 'साइकिल के भाग को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Brake', 'ब्रेक'), right: bi('Slows or stops', 'धीमा या बंद करता है') },
            { left: bi('Chain', 'चेन'), right: bi('Carries effort to back wheel', 'पिछले पहिये तक बल पहुँचाती है') },
            { left: bi('Saddle', 'सैडल'), right: bi('Rider sits', 'चालक बैठता है') },
            { left: bi('Kickstand', 'किकस्टैंड'), right: bi('Keeps cycle upright', 'साइकिल को खड़ा रखता है') },
          ],
        },
        {
          prompt: bi('Match each bicycle part with its job.', 'साइकिल के भाग को उसके कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Spokes', 'स्पोक्स'), right: bi('Join rim to hub', 'रिम को हब से जोड़ते हैं') },
            { left: bi('Tyre', 'टायर'), right: bi('Grip and cushion', 'पकड़ और गद्दी देता है') },
            { left: bi('Handlebar', 'हैंडलबार'), right: bi('Hold and steer', 'पकड़ना और चलाना') },
          ],
        },
        {
          prompt: bi('Match each problem with its fix.', 'हर समस्या को उसके समाधान से मिलाओ।'),
          pairs: [
            { left: bi('Rust', 'जंग'), right: bi('Clean, oil or paint', 'साफ करो, तेल या पेंट लगाओ') },
            { left: bi('Loose part', 'ढीला भाग'), right: bi('Tighten with a tool', 'उपकरण से कसो') },
            { left: bi('Wheel will not turn', 'पहिया नहीं घूमता'), right: bi('Oil the moving parts', 'चलने वाले भागों में तेल') },
            { left: bi('Flat tyre', 'सपाट टायर'), right: bi('Fill with air', 'हवा भरो') },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch3-order',
      kind: 'order',
      title: bi('Build it in order', 'क्रम से बनाओ'),
      rounds: [
        {
          prompt: bi('Rubber band car: put the steps in order.', 'रबड़ बैंड कार: क्रम लगाओ।'),
          items: [bi('Cut the straw to length', 'पाइप को नाप से काटो'), bi('Make the bottle cap wheels', 'ढक्कनों के पहिये बनाओ'), bi('Join the axle pieces', 'धुरी के टुकड़े जोड़ो'), bi('Wind the rubber band', 'रबड़ बैंड लपेटो'), bi('Let the car go', 'कार को छोड़ो')],
          why: bi('The car is built first, then wound and released.', 'पहले कार बनती है, फिर बैंड लपेटकर छोड़ते हैं।'),
        },
        {
          prompt: bi('Air balloon car: put the steps in order.', 'हवा गुब्बारा कार: क्रम लगाओ।'),
          items: [bi('Stick chopsticks on the bottle', 'बोतल पर चॉपस्टिक चिपकाओ'), bi('Fix cap wheels', 'ढक्कन के पहिये लगाओ'), bi('Fix the balloon on a pipe', 'गुब्बारा पाइप पर लगाओ'), bi('Blow up, press with thumb', 'फुलाओ, अँगूठे से दबाओ'), bi('Take your finger off', 'उँगली हटाओ')],
          why: bi('Build first, then fill the balloon and release.', 'पहले बनाओ, फिर गुब्बारा फुलाकर छोड़ो।'),
        },
        {
          prompt: bi('Catapult: put the steps in order.', 'गुलेल: क्रम लगाओ।'),
          items: [bi('Pile 5 or 6 sticks, bind with bands', '5-6 स्टिक रखकर बैंड लगाओ'), bi('Join two more sticks at one end', 'दो और स्टिक एक सिरे पर जोड़ो'), bi('Join the two parts', 'दोनों भाग जोड़ो'), bi('Put the spoon on top', 'ऊपर चम्मच लगाओ')],
          why: bi('The base is made before the spoon is added.', 'चम्मच से पहले आधार बनता है।'),
        },
        {
          prompt: bi('Windmill model: put the steps in order.', 'पवनचक्की: क्रम लगाओ।'),
          items: [bi('Make a cardboard box', 'कार्डबोर्ड का बॉक्स बनाओ'), bi('Pass the pipe through', 'पाइप आर-पार डालो'), bi('Put round pieces on the ends', 'सिरों पर गोल टुकड़े लगाओ'), bi('Make the paper fan', 'कागज का पंखा बनाओ'), bi('Join all the pieces', 'सब टुकड़े जोड़ो')],
          why: bi('The frame comes first, the fan joins last.', 'पहले ढाँचा बनता है, पंखा अंत में जुड़ता है।'),
        },
        {
          prompt: bi('Planning an exhibition: put in order.', 'प्रदर्शनी की योजना: क्रम लगाओ।'),
          items: [bi('Decide the aim', 'उद्देश्य तय करो'), bi('Choose a theme', 'विषय चुनो'), bi('Choose a place', 'स्थान चुनो'), bi('Arrange the toys with labels', 'लेबल सहित खिलौने सजाओ'), bi('Collect feedback', 'प्रतिपुष्टि एकत्र करो')],
          why: bi('Aim and theme come before the layout.', 'लेआउट से पहले उद्देश्य और विषय तय होते हैं।'),
        },
      ],
    },
    {
      id: 'vocational-ch3-sort',
      kind: 'sort',
      title: bi('Sort the machines and parts', 'मशीनें और भाग बाँटो'),
      rounds: [
        {
          prompt: bi('Sort: which simple machine?', 'बाँटो: कौन-सी सरल मशीन?'),
          bins: [bi('Lever', 'उत्तोलक'), bi('Wheel and axle', 'पहिया और धुरी'), bi('Pulley', 'घिरनी')],
          items: [
            { text: bi('See-saw', 'झूला'), bin: 0 },
            { text: bi('Car wheels', 'कार के पहिये'), bin: 1 },
            { text: bi('Rope over a wheel', 'पहिये पर रस्सी'), bin: 2 },
            { text: bi('Spoon opening a lid', 'ढक्कन खोलता चम्मच'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort: toy material or tool?', 'बाँटो: खिलौने की सामग्री या उपकरण?'),
          bins: [bi('Material', 'सामग्री'), bi('Tool', 'उपकरण')],
          items: [
            { text: bi('Ice cream stick', 'आइसक्रीम स्टिक'), bin: 0 },
            { text: bi('Scissors', 'कैंची'), bin: 1 },
            { text: bi('Bottle cap', 'बोतल का ढक्कन'), bin: 0 },
            { text: bi('Metre scale', 'मीटर स्केल'), bin: 1 },
            { text: bi('Balloon', 'गुब्बारा'), bin: 0 },
          ],
        },
        {
          prompt: bi('Sort: safe or unsafe?', 'बाँटो: सुरक्षित या असुरक्षित?'),
          bins: [bi('Safe', 'सुरक्षित'), bi('Unsafe', 'असुरक्षित')],
          items: [
            { text: bi('Use a cutter with a teacher', 'शिक्षक के साथ कटर चलाना'), bin: 0 },
            { text: bi('Clean the place after work', 'काम के बाद जगह साफ करना'), bin: 0 },
            { text: bi('Hit a friend with a toy', 'खिलौने से दोस्त को मारना'), bin: 1 },
            { text: bi('Leave sharp tools lying about', 'तेज औजार इधर-उधर छोड़ना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort: tool for a cycle or a toy?', 'बाँटो: साइकिल या खिलौने का उपकरण?'),
          bins: [bi('Cycle repair', 'साइकिल सुधार'), bi('Toy making', 'खिलौना बनाना')],
          items: [
            { text: bi('Spanner', 'स्पैनर'), bin: 0 },
            { text: bi('Air pump', 'एयर पंप'), bin: 0 },
            { text: bi('Glue', 'गोंद'), bin: 1 },
            { text: bi('Chain brush', 'चेन ब्रश'), bin: 0 },
            { text: bi('Rubber band', 'रबड़ बैंड'), bin: 1 },
          ],
        },
        {
          prompt: bi('Sort: moving part or fixed part?', 'बाँटो: चलने वाला या स्थिर भाग?'),
          bins: [bi('Turns or moves', 'घूमता या चलता है'), bi('Stays fixed', 'स्थिर रहता है')],
          items: [
            { text: bi('Wheel', 'पहिया'), bin: 0 },
            { text: bi('Pedal', 'पैडल'), bin: 0 },
            { text: bi('Frame', 'फ्रेम'), bin: 1 },
            { text: bi('Chain', 'चेन'), bin: 0 },
            { text: bi('Seat post', 'सीट पोस्ट'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'vocational-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        fb(bi('A lever turns on a fixed point called the ___.', 'उत्तोलक जिस स्थिर बिंदु पर घूमता है, उसे ___ कहते हैं।'), [bi('fulcrum', 'फुलक्रम'), bi('wedge', 'पच्चर')], 0, bi('The fulcrum is the turning point.', 'फुलक्रम घूमने का बिंदु है।')),
        fb(bi('A ___ is a wheel with fins.', '___ पंखे वाला पहिया है।'), [bi('propeller', 'प्रोपेलर'), bi('screw', 'पेंच'), bi('pulley', 'घिरनी')], 0, bi('Its fins push water or air.', 'इसके पंखे पानी या हवा को धकेलते हैं।')),
        fb(bi('The ___ carries the effort to the back wheel.', '___ ऊर्जा को पिछले पहिये तक पहुँचाती है।'), [bi('chain', 'चेन'), bi('light', 'लाइट')], 0, bi('Pedals turn the chain.', 'पैडल चेन को घुमाते हैं।')),
        fb(bi('Check the air in the ___ often.', 'हवा का दबाव ___ में नियमित जाँचिए।'), [bi('tyres', 'टायरों'), bi('saddle', 'सैडल')], 0, bi('A flat tyre needs air.', 'सपाट टायर में हवा चाहिए।')),
        fb(bi('Put a ___ with the maker name on each toy.', 'हर खिलौने पर निर्माता के नाम का ___ लगाइए।'), [bi('label', 'लेबल'), bi('wedge', 'पच्चर')], 0, bi('A label tells who made it.', 'लेबल बताता है कि किसने बनाया।')),
      ],
    },
  ],
};
