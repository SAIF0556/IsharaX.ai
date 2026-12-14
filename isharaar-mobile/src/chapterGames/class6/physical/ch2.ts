/**
 * Chapter games for Class 6 Physical Education, chapter 2: Motor Skills (गामक दक्षता).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `physical-ch2-`.
 * Test: __tests__/chapterGames/class6/physical/ch2.test.ts.
 */
import { picture } from '@/chapterGames/build';
import { fill, match, order, quiz, sort, tf } from '@/chapterGames/class6/physical/ch123-kit';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground, person } from '@/lineart/gen/figures';
import { cone, hoopFlat, tag } from '@/lineart/gen/physical/ch123-kit';

const squatScene = picture(d => {
  ground(d);
  person(d, { at: [120, 196], pose: 'squat', look: 'girl', height: 120 });
  d.rect([185, 150], [235, 196], { dash: true });
  tag(d, [210, 140], 'Invisible chair', 'अदृश्य कुर्सी', { size: 13 });
});

const hipScene = picture(d => {
  ground(d);
  front(d, { at: [160, 196], pose: 'handsOnHips', look: 'boy', height: 130 });
  d.circle([160, 142], 32, { dash: true });
});

const courseScene = picture(d => {
  cone(d, [90, 110], 7);
  cone(d, [130, 160], 7);
  cone(d, [170, 110], 7);
  hoopFlat(d, [230, 120], 18);
  hoopFlat(d, [272, 120], 18);
  d.text([160, 40], { en: 'Cones, then hoops', hi: 'पहले शंकु, फिर हूप' }, { size: 16 });
});

const toesScene = picture(d => {
  ground(d);
  person(d, { at: [150, 196], pose: 'bend', look: 'boy', height: 120 });
  d.text([160, 40], { en: 'Knees stay straight', hi: 'घुटने सीधे रहें' }, { size: 16 });
});

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 6,
  subject: 'physical',
  chapter: 2,
  topicId: 'class6.physical.2',
  games: [
    quiz('physical-ch2-motor-quiz', ['Motor skills quiz', 'गामक दक्षता प्रश्नोत्तरी'], [
      {
        q: ['What does warm-up do to the body?', 'वार्म-अप शरीर के साथ क्या करता है?'],
        o: [['Raises temperature and heart rate', 'तापमान और हृदय गति बढ़ाता है'], ['Makes the body sleepy', 'शरीर को सुस्त करता है'], ['Stops the heart', 'हृदय को रोकता है']],
        a: 0,
        why: ['Warm-up gets the body ready and lowers injury risk.', 'वार्म-अप शरीर को तैयार करता है और चोट का डर कम करता है।'],
      },
      {
        q: ['How long is a warm-up?', 'वार्म-अप कितनी देर का होता है?'],
        o: [['About 5 to 10 minutes', 'लगभग 5 से 10 मिनट'], ['About 1 hour', 'लगभग 1 घंटा'], ['2 seconds', '2 सेकंड']],
        a: 0,
        why: ['The book says 5 to 10 minutes.', 'पुस्तक के अनुसार 5 से 10 मिनट।'],
      },
      {
        q: ['Which is a goal of motor skills?', 'इनमें से कौन गामक दक्षता का लक्ष्य है?'],
        o: [['Balance', 'संतुलन'], ['Sleeping', 'सोना'], ['Shouting', 'चिल्लाना']],
        a: 0,
        why: ['Endurance, strength, flexibility and balance are the four goals.', 'सहनशक्ति, शक्ति, लचीलापन और संतुलन चार लक्ष्य हैं।'],
      },
      {
        q: ['In a squat, what do you imagine?', 'उठक-बैठक में तुम क्या कल्पना करते हो?'],
        o: [['Sitting on an invisible chair', 'अदृश्य कुर्सी पर बैठना'], ['Climbing a tree', 'पेड़ पर चढ़ना'], ['Lying down', 'लेट जाना']],
        a: 0,
        why: ['Go down slowly, back straight.', 'पीठ सीधी रखकर धीरे-धीरे नीचे जाओ।'],
        scene: squatScene,
      },
      {
        q: ['What are these hips doing?', 'ये नितंब क्या कर रहे हैं?'],
        o: [['Making big circles', 'बड़े वृत्त बना रहे हैं'], ['Jumping', 'कूद रहे हैं'], ['Standing still', 'स्थिर हैं']],
        a: 0,
        why: ['Hip circles go right first, then left.', 'नितंब परिक्रमण पहले दाएँ, फिर बाएँ होता है।'],
        scene: hipScene,
      },
      {
        q: ['In "touch the ground", what must stay straight?', '"भूमि का स्पर्श" में क्या सीधा रहना चाहिए?'],
        o: [['The knees', 'घुटने'], ['The head only', 'सिर'], ['Nothing', 'कुछ नहीं']],
        a: 0,
        why: ['Try to touch the floor without bending your knees.', 'घुटने मोड़े बिना भूमि छूने का प्रयास करो।'],
        scene: toesScene,
      },
      {
        q: ['In the obstacle race, what comes after the cones?', 'बाधा दौड़ में शंकुओं के बाद क्या आता है?'],
        o: [['Jumping through hoops', 'हूपों में कूदना'], ['Sitting down', 'बैठ जाना'], ['Going home', 'घर जाना']],
        a: 0,
        why: ['Run zig-zag through cones, then jump through hoops.', 'शंकुओं के बीच जिग-जैग दौड़ो, फिर हूपों में कूदो।'],
        scene: courseScene,
      },
    ]),
    tf('physical-ch2-rules-tf', ['True or false: warm-up and stretching', 'सही या गलत: वार्म-अप और खिंचाव'], [
      [['We should stretch before and after a game.', 'हमें खेल से पहले और बाद में विस्तारण करना चाहिए।'], true, ['It prepares the joints and helps recovery.', 'इससे संधियाँ तैयार होती हैं और शरीर ठीक होता है।']],
      [['Hold your breath while stretching.', 'विस्तारण करते समय साँस रोक लेनी चाहिए।'], false, ['Breathe slowly and deeply.', 'धीरे-धीरे गहरी साँस लेनी चाहिए।']],
      [['Stretch to compete with others.', 'दूसरों से प्रतिस्पर्धा के लिए विस्तारण करना चाहिए।'], false, ['Stay within your own limits.', 'अपनी सीमा में रहना चाहिए।']],
      [['Cool-down lowers body heat and heart rate.', 'कूल-डाउन से शरीर का तापमान और हृदय दर घटती है।'], true, ['The body rests step by step.', 'शरीर धीरे-धीरे आराम पाता है।']],
      [['Jogging is a warm-up exercise.', 'जॉगिंग वार्म-अप का व्यायाम है।'], true, ['So are shuttle runs and high-knee runs.', 'शटल दौड़ और घुटने ऊँचे कर दौड़ना भी हैं।']],
      [['Strong pain is a sign of injury.', 'तीव्र दर्द चोट का संकेत है।'], true, ['Tell your teacher at once.', 'तुरंत शिक्षक को बताओ।']],
    ]),
    match('physical-ch2-match', ['Match the stretch', 'खिंचाव मिलाओ'], [
      {
        p: ['Match each stretch with its main action.', 'हर खिंचाव को उसके मुख्य काम से मिलाओ।'],
        pairs: [
          [['Overhead arm stretch', 'ऊर्ध्व बाहू विस्तारण'], ['Fingers locked, push up', 'अँगुलियाँ बाँधकर ऊपर धकेलो']],
          [['Hip circles', 'नितंब परिक्रमण'], ['Hands on waist, big circles', 'हाथ कमर पर, बड़े वृत्त']],
          [['Squat', 'उठक-बैठक'], ['Sit on an invisible chair', 'अदृश्य कुर्सी पर बैठो']],
        ],
      },
      {
        p: ['Match the stretch with where you do it.', 'खिंचाव को उसकी स्थिति से मिलाओ।'],
        pairs: [
          [['Calf stretch', 'पिंडली विस्तारण'], ['Hands on a wall', 'हाथ दीवार पर']],
          [['Hamstring stretch', 'हैमस्ट्रिंग विस्तारण'], ['Lying on your back', 'पीठ के बल लेटकर']],
          [['Stomach muscle stretch', 'उदरस्थ पेशी विस्तारण'], ['Lying on your tummy', 'पेट के बल लेटकर']],
          [['Inner-thigh stretch', 'ऊसंधि विस्तारण'], ['Soles of feet together', 'तलवे आपस में मिलाकर']],
        ],
      },
      {
        p: ['Match the game with how it is won.', 'खेल को उसकी जीत से मिलाओ।'],
        pairs: [
          [['Obstacle race', 'बाधा दौड़'], ['Team finishes first', 'जो दल पहले पूरा करे']],
          [['Tic-Tac-Toe relay', 'टिक-टैक-टो रिले'], ['Three balls in a row', 'तीन गेंदें एक पंक्ति में']],
          [['Push-up and ball', 'मकर गति और गेंद'], ['Hold position longest', 'स्थिति सबसे देर रखे']],
        ],
      },
      {
        p: ['Match the game with its skill.', 'खेल को उसके कौशल से मिलाओ।'],
        pairs: [
          [['Shivam Says', 'शिवम कहें'], ['Listening and reacting', 'सुनना और प्रतिक्रिया']],
          [['Balance with a thing on the head', 'सिर पर वस्तु संतुलन'], ['Balance', 'संतुलन']],
          [['Cooperation game', 'सहयोग से सफलता'], ['Team planning', 'दल की योजना']],
          [['Crocodile run', 'मकर दौड़'], ['Strength and coordination', 'शक्ति और समन्वय']],
        ],
      },
      {
        p: ['Match the number with the fact.', 'अंक को बात से मिलाओ।'],
        pairs: [
          [['5 to 10', '5 से 10'], ['Minutes of warm-up', 'वार्म-अप के मिनट']],
          [['16 and 10', '16 और 10'], ['Feet of the cone area', 'शंकु क्षेत्र के फीट']],
          [['5', '5'], ['Players in each team (and a captain)', 'हर दल में खिलाड़ी (और कप्तान)']],
        ],
      },
    ]),
    order('physical-ch2-order', ['Put in order', 'क्रम से लगाओ'], [
      {
        p: ['Order a practice session.', 'अभ्यास सत्र को क्रम से लगाओ।'],
        items: [['Warm-up', 'वार्म-अप'], ['Stretching', 'विस्तारण'], ['The game', 'खेल'], ['Cool-down', 'कूल-डाउन']],
      },
      {
        p: ['Squat: put the steps in order.', 'उठक-बैठक: चरणों को क्रम से लगाओ।'],
        items: [['Stand with feet apart', 'पैरों में दूरी रखकर खड़े हो'], ['Fingers behind your head', 'अँगुलियाँ सिर के पीछे'], ['Keep head and back straight', 'सिर और पीठ सीधी रखो'], ['Slowly go down', 'धीरे-धीरे नीचे जाओ']],
      },
      {
        p: ['Obstacle race: put the steps in order.', 'बाधा दौड़: चरणों को क्रम से लगाओ।'],
        items: [['Run zig-zag through cones', 'शंकुओं के बीच जिग-जैग दौड़ो'], ['Jump through the hoops', 'हूपों में कूदो'], ['Run back to the start', 'शुरू की रेखा तक दौड़ो'], ['Clap the next player', 'अगले साथी को ताली दो']],
      },
      {
        p: ['Touch the ground: put the steps in order.', 'भूमि का स्पर्श: चरणों को क्रम से लगाओ।'],
        items: [['Stand, feet apart', 'खड़े हो, पैर दूर'], ['Raise arms by your ears', 'भुजाएँ कानों के पास उठाओ'], ['Bend slowly forward', 'धीरे-धीरे आगे झुको'], ['Touch the floor with palms', 'हथेलियों से भूमि छुओ']],
      },
      {
        p: ['Centre Ball: put the steps in order.', 'केंद्र की गेंद: चरणों को क्रम से लगाओ।'],
        items: [['Give each player a number', 'हर खिलाड़ी को अंक दो'], ['Teacher calls a number', 'शिक्षक अंक पुकारते हैं'], ['Two players run for the ball', 'दो खिलाड़ी गेंद के लिए दौड़ते हैं'], ['Winner gets out untouched', 'जीतने वाला बिना छुए बाहर आता है']],
      },
    ]),
    sort('physical-ch2-sort', ['Sort it out', 'छाँटो'], [
      {
        p: ['Is it a warm-up or a cool-down action?', 'यह वार्म-अप है या कूल-डाउन?'],
        bins: [['Warm-up', 'वार्म-अप'], ['Cool-down', 'कूल-डाउन']],
        items: [[['Jogging', 'जॉगिंग'], 0], [['Shuttle run', 'शटल दौड़'], 0], [['Running with high knees', 'घुटने ऊँचे कर दौड़ना'], 0], [['Gentle stretching with deep breaths', 'गहरी साँस के साथ धीमा खिंचाव'], 1], [['Lowering the heart rate slowly', 'हृदय दर धीरे-धीरे घटाना'], 1]],
      },
      {
        p: ['Standing stretch or floor stretch?', 'खड़े होकर या भूमि पर?'],
        bins: [['Standing', 'खड़े होकर'], ['On the floor', 'भूमि पर']],
        items: [[['Overhead arm stretch', 'ऊर्ध्व बाहू विस्तारण'], 0], [['Hip circles', 'नितंब परिक्रमण'], 0], [['Calf stretch at a wall', 'दीवार पर पिंडली विस्तारण'], 0], [['Hamstring stretch', 'हैमस्ट्रिंग विस्तारण'], 1], [['Stomach muscle stretch', 'उदरस्थ पेशी विस्तारण'], 1], [['Inner-thigh stretch', 'ऊसंधि विस्तारण'], 1]],
      },
      {
        p: ['What should we do, and what not?', 'क्या करना चाहिए, क्या नहीं?'],
        bins: [['Do', 'करो'], ['Do not', 'मत करो']],
        items: [[['Breathe slowly and deeply', 'धीरे-धीरे गहरी साँस लो'], 0], [['Stay within your limit', 'अपनी सीमा में रहो'], 0], [['Tell the teacher about pain', 'दर्द के बारे में शिक्षक को बताओ'], 0], [['Compete while stretching', 'खिंचाव में प्रतिस्पर्धा करो'], 1], [['Ignore strong pain', 'तीव्र दर्द को अनदेखा करो'], 1]],
      },
      {
        p: ['Is it a sign of injury?', 'क्या यह चोट का संकेत है?'],
        bins: [['Injury sign', 'चोट का संकेत'], ['Not a sign', 'संकेत नहीं']],
        items: [[['Strong pain', 'तीव्र दर्द'], 0], [['Blood', 'रक्त'], 0], [['Skin turns blue', 'त्वचा नीली पड़ना'], 0], [['A happy smile', 'खुशी की मुस्कान'], 1], [['Feeling full of energy', 'ऊर्जा महसूस करना'], 1]],
      },
      {
        p: ['What does the game need?', 'खेल में क्या चाहिए?'],
        bins: [['Balls', 'गेंद'], ['Cones or hoops', 'शंकु या हूप']],
        items: [[['Centre Ball', 'केंद्र की गेंद'], 0], [['Tic-Tac-Toe dribble relay', 'टिक-टैक-टो ड्रिबल रिले'], 0], [['Push-up and ball', 'मकर गति और गेंद'], 0], [['Obstacle race', 'बाधा दौड़'], 1], [['Cooperation game', 'सहयोग से सफलता'], 1]],
      },
    ]),
    fill('physical-ch2-fill', ['Fill in the blank', 'खाली जगह भरो'], [
      { s: ['Warm-up raises the body ___ and heart rate.', 'वार्म-अप शरीर का ___ और हृदय गति बढ़ाता है।'], o: [['temperature', 'तापमान'], ['weight', 'भार']], a: 0, why: ['The body becomes warm and ready.', 'शरीर गर्म और तैयार होता है।'] },
      { s: ['While stretching, breathe slowly and ___.', 'विस्तारण में धीरे-धीरे और ___ साँस लो।'], o: [['deeply', 'गहरी'], ['loudly', 'ज़ोर से']], a: 0, why: ['Deep breaths relax the muscles.', 'गहरी साँस मांसपेशियों को शांत करती है।'] },
      { s: ['In the cooperation game, each team has 5 players and a ___.', 'सहयोग से सफलता में हर दल में 5 खिलाड़ी और एक ___ होता है।'], o: [['captain', 'कप्तान'], ['judge', 'निर्णायक']], a: 0, why: ['The captain arranges the cones.', 'कप्तान शंकु सजाता है।'] },
      { s: ['Three balls in a ___ win Tic-Tac-Toe.', 'तीन गेंदें एक ___ में हों तो टिक-टैक-टो जीतते हैं।'], o: [['row', 'पंक्ति'], ['bag', 'थैले']], a: 0, why: ['The row can be across, up and down or slanting.', 'पंक्ति आड़ी, खड़ी या तिरछी हो सकती है।'] },
      { s: ['In the calf stretch, the back ___ stays on the floor.', 'पिंडली विस्तारण में पीछे की ___ भूमि पर रहती है।'], o: [['heel', 'एड़ी'], ['knee', 'घुटना']], a: 0, why: ['That is how you feel the stretch.', 'तभी खिंचाव महसूस होता है।'] },
    ]),
  ],
};
