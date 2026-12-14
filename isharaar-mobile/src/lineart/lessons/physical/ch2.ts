/**
 * Class 6 Physical Education, chapter 2: Motor Skills (गामक दक्षता). Book: Class_6_Books/Physical/fhky102.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `physical-ch2-`. Test: __tests__/lineart/physical/chapter2.test.ts.
 */
import { front, ground, person, personMoves, sidePose, thing } from '@/lineart/gen/figures';
import { arrowTo, cobraUp, cone, hoopFlat, lyingLegUp, plank, tag } from '@/lineart/gen/physical/ch123-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

const bi = (en: string, hi: string) => ({ en, hi });
const opt = bi;
const pts = (...a: Array<[number, number]>) => a;

/** Facts from the book that the games and the test share. */
export const FACTS = {
  /** Warm-up lasts about 5 to 10 minutes; so does cool-down. */
  warmMinutes: [5, 10] as const,
  coolMinutes: [5, 10] as const,
  /** The four motor-skill goals of the unit. */
  goals: 4,
  /** Cooperation game: a 16 ft by 10 ft area, 5 players and a captain per team. */
  area: { feet: [16, 10] as const, players: 5 },
  /** Centre ball: the ball is picked by the first of two numbered players. */
  pushUpDistanceMetres: 5,
  /** Balance game: a pair of players holds a plank; crocodile run. */
  tictactoeInARow: 3,
};

const intro: Lesson[] = [
  {
    id: 'physical-ch2-motor-skills',
    section: 'intro',
    title: bi('What motor skills are', 'गामक दक्षता क्या है'),
    steps: [
      step(
        'work',
        bi('Motor skill is how well our muscles and nerves work together. It includes balance, speed and reacting fast.', 'गामक दक्षता यह है कि हमारी मांसपेशियाँ और तंत्रिकाएँ कितनी अच्छी तरह साथ काम करती हैं। इसमें संतुलन, चपलता और प्रतिक्रिया आते हैं।'),
        d => {
          ground(d);
          personMoves(d, { at: [90, 196], poses: ['stand', 'run', 'jump', 'stand'], every: 0.6, look: 'girl', height: 110 });
          front(d, { at: [225, 196], pose: 'oneLeg', look: 'boy', height: 110, start: 0.4 });
          tag(d, [160, 40], 'Muscles and nerves work together', 'मांसपेशी और तंत्रिका साथ काम करती हैं', { start: 1, size: 13 });
        },
        ['motor skills', 'body', 'fitness'],
      ),
      step(
        'four',
        bi('Four goals: lasting long (endurance), strength, flexibility and balance.', 'चार लक्ष्य: सहनशक्ति, शक्ति, लचीलापन और संतुलन।'),
        d => {
          ground(d);
          const xs: [number, number, number, number] = [55, 125, 195, 265];
          personMoves(d, { at: [xs[0], 150], poses: ['run', 'walk'], every: 0.5, height: 70, look: 'boy' });
          front(d, { at: [xs[1], 150], pose: 'armsUp', height: 70, look: 'boy', start: 0.6 });
          front(d, { at: [xs[2], 150], pose: 'sideBend', height: 70, look: 'girl', start: 1.2 });
          front(d, { at: [xs[3], 150], pose: 'oneLeg', height: 70, look: 'boy', start: 1.8 });
          const names: Array<[string, string]> = [['Endurance', 'सहनशक्ति'], ['Strength', 'शक्ति'], ['Flexibility', 'लचीलापन'], ['Balance', 'संतुलन']];
          names.forEach(([en, hi], i) => tag(d, [xs[i] ?? 0, 178], en, hi, { start: i * 0.6 + 0.3, size: 12 }));
          ground(d);
        },
        ['balance', 'strength', 'flexibility', 'fitness'],
        {
          question: bi('Which one is about standing steady?', 'स्थिर खड़े रहने का संबंध किससे है?'),
          options: [opt('Balance', 'संतुलन'), opt('Strength', 'शक्ति'), opt('Endurance', 'सहनशक्ति')],
          answer: 0,
          why: bi('Balance means staying steady and in control.', 'संतुलन का अर्थ स्थिर और नियंत्रण में रहना है।'),
        },
      ),
    ],
  },
];

const warm: Lesson[] = [
  {
    id: 'physical-ch2-warm-up',
    section: 'warm-cool',
    title: bi('Warm-up (Ushmikaran)', 'वार्म-अप (ऊष्मीकरण)'),
    steps: [
      step(
        'why',
        bi('Warm-up makes the body warmer and the heart beat faster. The body is ready and we get hurt less.', 'वार्म-अप से शरीर का तापमान और हृदय गति बढ़ती है। शरीर तैयार होता है और चोट का डर कम होता है।'),
        d => {
          ground(d);
          thing(d, 'thermometer', { at: [90, 130], size: 30 });
          arrowTo(d, [90, 90], [90, 60], { at: 0.8 });
          front(d, { at: [220, 196], pose: 'armsUp', look: 'girl', height: 110, start: 0.4 });
          tag(d, [160, 40], 'Body gets ready', 'शरीर तैयार होता है', { start: 1.2 });
        },
        ['exercise', 'heart', 'health'],
      ),
      step(
        'how',
        bi('Do 5 to 10 minutes of light to fast exercise: jogging, shuttle run, running with high knees. Then stretch.', '5 से 10 मिनट हल्का से तीव्र व्यायाम करो: जॉगिंग, शटल दौड़, घुटने ऊँचे कर दौड़ना। फिर विस्तारण करो।'),
        d => {
          ground(d);
          personMoves(d, { at: [100, 196], poses: ['run', 'walk', 'run', 'walk'], every: 0.5, look: 'boy', height: 105 });
          tag(d, [215, 100], '5 to 10', '5 से 10', { start: 0.5, size: 24 });
          tag(d, [215, 130], 'minutes', 'मिनट', { start: 0.7 });
          arrowTo(d, [190, 160], [260, 160], { at: 1 });
        },
        ['exercise', 'sprint'],
        {
          question: bi('How long should a warm-up be?', 'वार्म-अप कितनी देर का होना चाहिए?'),
          options: [opt('About 5 to 10 minutes', 'लगभग 5 से 10 मिनट'), opt('1 hour', '1 घंटा'), opt('No time', 'बिलकुल नहीं')],
          answer: 0,
          why: bi('The book says 5 to 10 minutes.', 'पुस्तक के अनुसार 5 से 10 मिनट।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch2-stretch-rules',
    section: 'warm-cool',
    title: bi('Why and how to stretch', 'विस्तारण क्यों और कैसे'),
    steps: [
      step(
        'why',
        bi('Stretch before and after a game. It gets the joints ready and helps the body recover.', 'खेल से पहले और बाद में विस्तारण करो। इससे संधियाँ तैयार होती हैं और शरीर ठीक होता है।'),
        d => {
          ground(d);
          front(d, { at: [110, 196], pose: 'armsUp', look: 'girl', height: 110 });
          front(d, { at: [210, 196], pose: 'sideBend', look: 'boy', height: 110, start: 0.6 });
          tag(d, [160, 40], 'Before and after', 'पहले और बाद में', { start: 1 });
        },
        ['exercise', 'fitness'],
      ),
      step(
        'breathe',
        bi('Breathe slowly and deeply while you stretch. A relaxed mind and muscles stretch better.', 'खिंचाव के समय धीरे-धीरे गहरी साँस लो। शांत मन और मांसपेशियाँ बेहतर खिंचती हैं।'),
        d => {
          ground(d);
          front(d, { at: [120, 196], pose: 'armsUp', look: 'girl', height: 110 });
          arrowTo(d, [190, 150], [260, 150], { at: 0.8 });
          arrowTo(d, [260, 120], [190, 120], { at: 1.4 });
          tag(d, [225, 95], 'Slow, deep breaths', 'धीमी गहरी साँस', { start: 1.4, size: 13 });
        },
        ['exercise', 'health'],
      ),
      step(
        'own',
        bi('Know your own limit. Do not try to compete with others while stretching.', 'अपनी सीमा पहचानो। विस्तारण में दूसरों से प्रतिस्पर्धा मत करो।'),
        d => {
          ground(d);
          front(d, { at: [100, 196], pose: 'sideBend', look: 'girl', height: 105 });
          front(d, { at: [220, 196], pose: 'armsUp', look: 'boy', height: 105, start: 0.4 });
          d.line([145, 105], [175, 135], { at: 1.2, stroke: 4, role: 'accent' });
          d.line([175, 105], [145, 135], { at: 1.2, stroke: 4, role: 'accent' });
          tag(d, [160, 40], 'No competing', 'प्रतिस्पर्धा नहीं', { start: 1.2 });
        },
        ['competition', 'exercise'],
        {
          question: bi('While stretching, what should we not do?', 'विस्तारण करते समय हमें क्या नहीं करना चाहिए?'),
          options: [opt('Compete with others', 'दूसरों से प्रतिस्पर्धा'), opt('Breathe slowly', 'धीमी साँस लेना')],
          answer: 0,
          why: bi('Stay within your own limits.', 'अपनी सीमा में रहो।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch2-cool-down',
    section: 'warm-cool',
    title: bi('Cool-down (Shitalikaran)', 'कूल-डाउन (शीतलीकरण)'),
    steps: [
      step(
        'why',
        bi('Cool-down slowly lowers the body heat and heart rate. The body rests step by step and the mind becomes calm.', 'कूल-डाउन से शरीर का तापमान और हृदय दर धीरे-धीरे घटती है। शरीर आराम पाता है और मन शांत होता है।'),
        d => {
          ground(d);
          thing(d, 'thermometer', { at: [90, 130], size: 30 });
          arrowTo(d, [90, 60], [90, 90], { at: 0.8 });
          front(d, { at: [220, 196], pose: 'sitCrossed', look: 'girl', height: 110, start: 0.4 });
          tag(d, [160, 40], 'Body slows down', 'शरीर शांत होता है', { start: 1.2 });
        },
        ['health', 'heart'],
      ),
      step(
        'how',
        bi('After the game, stretch gently for 5 to 10 minutes. Add deep breathing.', 'खेल के बाद 5 से 10 मिनट धीरे-धीरे विस्तारण करो। गहरी साँस भी लो।'),
        d => {
          ground(d);
          front(d, { at: [110, 196], pose: 'sideBend', look: 'boy', height: 105 });
          front(d, { at: [210, 196], pose: 'sitCrossed', look: 'girl', height: 105, start: 0.5 });
          tag(d, [160, 40], '5 to 10 minutes', '5 से 10 मिनट', { start: 1, size: 16 });
        },
        ['exercise', 'fitness'],
        {
          question: bi('When do we cool down?', 'कूल-डाउन कब करते हैं?'),
          options: [opt('After the activity', 'गतिविधि के बाद'), opt('Before the activity', 'गतिविधि से पहले')],
          answer: 0,
          why: bi('Cool-down slows the body after exercise.', 'कूल-डाउन व्यायाम के बाद शरीर को शांत करता है।'),
        },
      ),
    ],
  },
];

const upper: Lesson = {
  id: 'physical-ch2-stretch-upper',
  section: 'stretches',
  title: bi('Stretches: arms, shoulders, chest', 'खिंचाव: भुजाएँ, कंधे, वक्ष'),
  steps: [
    step(
      'overhead',
      bi('Overhead arm stretch. Stand with feet apart. Lift both arms, lock your fingers and push up, palms to the sky.', 'ऊर्ध्व बाहू विस्तारण। पैरों में दूरी रखकर खड़े हो। हाथ ऊपर उठाकर अँगुलियाँ बाँधो और ऊपर धकेलो।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: { arms: [[172, -4], [172, -4]], legs: [[12, 0], [12, 0]] }, look: 'girl', height: 130 });
        arrowTo(d, [215, 85], [215, 45], { at: 0.8 });
        tag(d, [90, 80], 'Push up', 'ऊपर धकेलो', { start: 1 });
      },
      ['exercise', 'hand', 'shoulder'],
    ),
    step(
      'behind',
      bi('Back-of-shoulder stretch. Take your arms behind you, lock your fingers and push the arms back.', 'पृष्ठ स्कंध विस्तारण। भुजाएँ पीठ की ओर ले जाओ, अँगुलियाँ बाँधो और पीछे धकेलो।'),
      d => {
        ground(d);
        person(d, { at: [140, 196], pose: { ...sidePose('stand'), shoulder: [-35, -35], elbow: [0, 0] }, look: 'boy', height: 125 });
        arrowTo(d, [100, 120], [60, 130], { at: 0.8 });
        tag(d, [75, 105], 'Back', 'पीछे', { start: 1 });
      },
      ['shoulder', 'back', 'exercise'],
    ),
    step(
      'triceps',
      bi('Over the head. Bend one arm behind your head. Hold the elbow with the other hand and pull gently. Do the other arm too.', 'सिर के ऊपर से खिंचाव। एक भुजा कोहनी से मोड़ो। दूसरे हाथ से कोहनी पकड़कर खींचो। फिर दूसरी भुजा से करो।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: { arms: [[165, -140], [120, -60]], legs: [[12, 0], [12, 0]] }, look: 'girl', height: 130 });
        arrowTo(d, [215, 70], [190, 70], { at: 0.8 });
        tag(d, [240, 75], 'Pull', 'खींचो', { start: 1 });
      },
      ['arm', 'shoulder', 'exercise'],
    ),
    step(
      'chest',
      bi('Chest stretch. Open your arms wide as if for a hug. Take them back as far as you can.', 'वक्ष विस्तारण। गले लगने की तरह भुजाएँ फैलाओ। उन्हें जितना हो सके पीछे ले जाओ।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: { arms: [[100, 0], [100, 0]], legs: [[12, 0], [12, 0]] }, look: 'boy', height: 130 });
        arrowTo(d, [100, 100], [60, 100], { at: 0.8 });
        arrowTo(d, [220, 100], [260, 100], { at: 0.8 });
        tag(d, [160, 40], 'Open wide', 'चौड़ा खोलो', { start: 1 });
      },
      ['exercise', 'body'],
      {
        question: bi('In the chest stretch, what do the arms do?', 'वक्ष विस्तारण में भुजाएँ क्या करती हैं?'),
        options: [opt('Open wide and go back', 'चौड़ी खुलकर पीछे जाती हैं'), opt('Hang down', 'नीचे लटकती हैं')],
        answer: 0,
        why: bi('Open the arms like a hug and take them back.', 'गले लगने की तरह भुजाएँ खोलकर पीछे ले जाओ।'),
      },
    ),
  ],
};

const waist: Lesson = {
  id: 'physical-ch2-stretch-waist',
  section: 'stretches',
  title: bi('Stretches: hips, waist, legs', 'खिंचाव: नितंब, कमर, पैर'),
  steps: [
    step(
      'hips',
      bi('Hip circles. Hands on your waist, legs straight. Move your hips in big circles: right first, then left.', 'नितंब परिक्रमण। हाथ कमर पर, पैर सीधे। नितंबों को बड़े वृत्त में घुमाओ: पहले दाएँ, फिर बाएँ।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: 'handsOnHips', look: 'girl', height: 130 });
        d.circle([160, 142], 32, { dash: true, at: 0.8 });
        tag(d, [255, 142], 'Circle', 'वृत्त', { start: 1 });
      },
      ['hip', 'waist', 'exercise'],
    ),
    step(
      'twist',
      bi('Twist your trunk. Arms out level with the ground, lower body still. Turn the upper body right, then left.', 'धड़ घुमाओ। भुजाएँ भूमि के समानांतर, निचला शरीर स्थिर। ऊपरी शरीर दाएँ, फिर बाएँ घुमाओ।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: { arms: [[90, 0], [90, 0]], legs: [[12, 0], [12, 0]] }, look: 'boy', height: 130 });
        arrowTo(d, [120, 60], [60, 70], { at: 0.8 });
        arrowTo(d, [200, 60], [260, 70], { at: 0.8 });
        tag(d, [160, 45], 'Turn', 'घुमाओ', { start: 1 });
      },
      ['waist', 'exercise', 'body'],
    ),
    step(
      'squat',
      bi('Squat. Fingers behind your head, back straight. Go down slowly as if sitting on an invisible chair.', 'उठक-बैठक। अँगुलियाँ सिर के पीछे, पीठ सीधी। अदृश्य कुर्सी पर बैठने की तरह धीरे-धीरे नीचे जाओ।'),
      d => {
        ground(d);
        personMoves(d, { at: [130, 196], poses: ['stand', 'squat'], every: 0.9, look: 'girl', height: 125 });
        d.rect([205, 150], [255, 196], { dash: true, at: 1.2 });
        tag(d, [230, 140], 'Invisible chair', 'अदृश्य कुर्सी', { start: 1.4, size: 12 });
      },
      ['thigh', 'knee', 'exercise'],
      {
        question: bi('In a squat, how do you sit down?', 'उठक-बैठक में कैसे नीचे जाते हैं?'),
        options: [opt('Slowly, back straight', 'धीरे-धीरे, पीठ सीधी'), opt('Fast, back bent', 'तेज़, पीठ झुकी')],
        answer: 0,
        why: bi('Keep the head and back straight and go down slowly.', 'सिर और पीठ सीधी रखकर धीरे-धीरे नीचे जाओ।'),
      },
    ),
    step(
      'quad',
      bi('Front-of-thigh stretch. Bend one leg back. Hold the ankle and pull it near your hip. Balance on the other leg. Then change legs.', 'जाँघ के आगे का विस्तारण। एक पैर पीछे मोड़ो। टखना पकड़कर नितंब की ओर खींचो। दूसरे पैर पर संतुलन रखो। फिर पैर बदलो।'),
      d => {
        ground(d);
        person(d, { at: [150, 196], pose: { ...sidePose('stand'), thigh: [0, 0], knee: [0, 140], shoulder: [-50, 10], elbow: [-40, 0] }, look: 'girl', height: 125 });
        arrowTo(d, [215, 175], [185, 150], { at: 0.8 });
        tag(d, [245, 185], 'Pull', 'खींचो', { at: 1 });
      },
      ['thigh', 'ankle', 'knee', 'balance'],
    ),
  ],
};

const bend: Lesson = {
  id: 'physical-ch2-stretch-bend',
  section: 'stretches',
  title: bi('Stretches: bending down', 'खिंचाव: झुकना'),
  steps: [
    step(
      'floor',
      bi('Touch the ground. Raise both arms by your ears. Bend slowly forward and try to touch the floor without bending your knees.', 'भूमि का स्पर्श। दोनों भुजाएँ कानों के पास उठाओ। धीरे-धीरे झुको और घुटने मोड़े बिना भूमि छूने का प्रयास करो।'),
      d => {
        ground(d);
        personMoves(d, { at: [140, 196], poses: ['armsUp', 'bend'], every: 1, look: 'boy', height: 120 });
        arrowTo(d, [215, 80], [215, 160], { at: 1 });
        tag(d, [245, 60], 'Down', 'नीचे', { start: 1.2 });
      },
      ['back', 'hand', 'knee', 'exercise'],
    ),
    step(
      'calf',
      bi('Calf stretch. Stand one hand-length from a wall, hands on the wall. Bend the front knee. Keep the back heel on the floor.', 'पिंडली विस्तारण। दीवार से एक हाथ की दूरी पर खड़े हो, हाथ दीवार पर। आगे का घुटना मोड़ो। पीछे की एड़ी भूमि पर रखो।'),
      d => {
        ground(d);
        d.line([245, 40], [245, 196], { stroke: 4 });
        person(d, { at: [120, 196], pose: 'push', look: 'girl', height: 120 });
        tag(d, [150, 60], 'Heel on floor', 'एड़ी भूमि पर', { start: 1 });
        tag(d, [270, 30], 'Wall', 'दीवार', { start: 1, size: 12 });
      },
      ['calf', 'heel', 'foot', 'exercise'],
    ),
    step(
      'toes',
      bi('Cross-leg toe touch. Feet together. Cross one foot in front of the other. Bend down and touch your toes.', 'क्रॉस लेग पंजा छूना। पैर मिलाकर खड़े हो। एक पैर दूसरे के आगे ले जाओ। झुककर पंजे छुओ।'),
      d => {
        ground(d);
        person(d, { at: [140, 196], pose: 'bend', look: 'boy', height: 120 });
        arrowTo(d, [250, 100], [250, 160], { at: 0.8 });
        tag(d, [250, 85], 'Touch toes', 'पंजे छुओ', { start: 1 });
      },
      ['foot', 'back', 'exercise'],
      {
        question: bi('In the calf stretch, which part stays on the floor?', 'पिंडली विस्तारण में कौन-सा भाग भूमि पर रहता है?'),
        options: [opt('The back heel', 'पीछे की एड़ी'), opt('Only the toes', 'सिर्फ़ पंजे')],
        answer: 0,
        why: bi('Keep the back heel on the floor to feel the stretch.', 'खिंचाव महसूस करने के लिए पीछे की एड़ी भूमि पर रखो।'),
      },
    ),
  ],
};

const floor: Lesson = {
  id: 'physical-ch2-stretch-floor',
  section: 'stretches',
  title: bi('Stretches: sitting and lying', 'खिंचाव: बैठकर और लेटकर'),
  steps: [
    step(
      'low',
      bi('Crouch stretch. Sit low on your feet. Stretch one leg straight out with the toes up. The other foot stays on its toes.', 'झुककर पैर का विस्तारण। पंजों पर नीचे बैठो। एक पैर सीधा बाहर निकालो, अँगूठा ऊपर। दूसरा पैर पंजे पर रहे।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: { arms: [[60, -20], [60, -20]], legs: [[60, -110], [75, -10]], hipY: 30 }, look: 'girl', height: 120 });
        tag(d, [160, 40], 'One leg straight', 'एक पैर सीधा', { start: 0.8 });
      },
      ['foot', 'thigh', 'exercise'],
    ),
    step(
      'groin',
      bi('Inner-thigh stretch. Sit and bring the soles of your feet together. Hold your feet. Elbows rest on the inner thighs. Keep your back straight.', 'ऊसंधि का विस्तारण। बैठकर तलवे आपस में मिलाओ। पैर पकड़ो, कोहनियाँ भीतरी जाँघों पर। पीठ सीधी रखो।'),
      d => {
        ground(d);
        front(d, { at: [160, 196], pose: { arms: [[40, -60], [40, -60]], legs: [[75, -150], [75, -150]], hipY: 10 }, look: 'boy', height: 125 });
        tag(d, [160, 40], 'Soles together', 'तलवे साथ', { start: 0.8 });
      },
      ['thigh', 'foot', 'back', 'hip'],
    ),
    step(
      'hamstring',
      bi('Back-of-thigh stretch. Lie on your back. Lift one leg. Hold behind the knee and pull it towards your chest.', 'जाँघ के पीछे का विस्तारण। पीठ के बल लेटो। एक पैर उठाओ। घुटने के नीचे पकड़कर छाती की ओर खींचो।'),
      d => {
        ground(d);
        lyingLegUp(d, [150, 196]);
        arrowTo(d, [225, 115], [190, 100], { at: 0.8 });
        tag(d, [245, 140], 'To chest', 'छाती की ओर', { start: 1, size: 13 });
      },
      ['thigh', 'knee', 'back', 'exercise'],
      {
        question: bi('In the back-of-thigh stretch, where do you pull the leg?', 'जाँघ के पीछे के विस्तारण में पैर कहाँ खींचते हैं?'),
        options: [opt('Towards the chest', 'छाती की ओर'), opt('Behind the head', 'सिर के पीछे')],
        answer: 0,
        why: bi('Pull the bent leg towards your chest.', 'मुड़े पैर को छाती की ओर खींचो।'),
      },
    ),
    step(
      'belly',
      bi('Stomach-muscle stretch. Lie on your tummy, hands near your ears. Push up on straight arms. Shoulders stay in line with the ears.', 'उदरस्थ पेशियों का विस्तारण। पेट के बल लेटो, हाथ कानों के पास। भुजाएँ सीधी करके ऊपर उठो। कंधे कानों की सीध में।'),
      d => {
        ground(d);
        cobraUp(d, [150, 196]);
        arrowTo(d, [210, 150], [210, 110], { at: 0.8 });
        tag(d, [240, 95], 'Push up', 'ऊपर उठो', { start: 1, size: 13 });
      },
      ['back', 'shoulder', 'exercise'],
    ),
  ],
};

const run: Lesson[] = [
  {
    id: 'physical-ch2-hurdles',
    section: 'run-balance',
    title: bi('Obstacle race (Badha Daud)', 'बाधा दौड़'),
    steps: [
      step(
        'course',
        bi('Two teams. Put cones and hoops in a straight line. The first player runs in a zig-zag through the cones.', 'दो दल बनाओ। शंकु और हूला हूप एक सीधी रेखा में रखो। पहला खिलाड़ी शंकुओं के बीच जिग-जैग दौड़ता है।'),
        d => {
          d.line([40, 80], [40, 150], { stroke: 3 });
          tag(d, [70, 175], 'Start', 'आरंभ', { size: 13 });
          pts([90, 90], [130, 140], [170, 90]).forEach(([x, y], i) => cone(d, [x, y + 10], 7, { at: 0.2 + i * 0.2 }));
          hoopFlat(d, [225, 115], 18, { at: 0.8 });
          hoopFlat(d, [268, 115], 18, { at: 0.9 });
          d.path([[45, 115], [75, 140], [110, 85], [150, 140], [190, 85], [205, 115]], { role: 'primary', at: 1.2, dur: 2, dash: true });
        },
        ['race', 'hurdles', 'runner'],
      ),
      step(
        'finish',
        bi('Then jump through the hoops, run back to the start and clap the next player\'s hand. The team that finishes first wins.', 'फिर हूपों के अंदर कूदो, शुरू की रेखा तक दौड़कर साथी के हाथ पर ताली दो। जो दल पहले पूरा करे वह जीतता है।'),
        d => {
          ground(d);
          personMoves(d, { at: [90, 196], poses: ['jump', 'stand', 'jump'], every: 0.5, look: 'boy', height: 100 });
          person(d, { at: [250, 196], pose: 'wave', look: 'girl', height: 100, facing: 'left', start: 0.5 });
          tag(d, [160, 45], 'Clap the next hand', 'साथी के हाथ पर ताली', { start: 1.2, size: 13 });
        },
        ['relay race', 'win', 'hand'],
        {
          question: bi('How does the next runner know it is time to go?', 'अगला खिलाड़ी कैसे जानता है कि उसे दौड़ना है?'),
          options: [opt('A clap on the hand', 'हाथ पर ताली से'), opt('A shout from far', 'दूर से चिल्लाने से')],
          answer: 0,
          why: bi('The runner gives a clap on the next player\'s hand.', 'दौड़ पूरी करने वाला अगले साथी के हाथ पर ताली देता है।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch2-injury-signs',
    section: 'run-balance',
    title: bi('Spotting an injury', 'चोट की पहचान'),
    steps: [
      step(
        'signs',
        bi('Warning signs of an injury: trouble moving, turning blue, blood, strong pain, or a pained face.', 'चोट के संकेत: चलने-फिरने में असुविधा, नीला पड़ना, रक्त, तीव्र दर्द, चेहरे के भाव।'),
        d => {
          ground(d);
          person(d, { at: [120, 196], pose: 'squat', look: 'boy', height: 100 });
          tag(d, [215, 80], 'Pain', 'दर्द', { start: 0.6, size: 16 });
          tag(d, [215, 115], 'Blood', 'रक्त', { start: 1, size: 16 });
          tag(d, [215, 150], 'Cannot move', 'चल नहीं पाना', { start: 1.4, size: 13 });
        },
        ['health', 'body'],
      ),
      step(
        'tell',
        bi('If you see any of these signs, tell your teacher at once.', 'इनमें से कोई संकेत दिखे तो तुरंत शिक्षक को बताओ।'),
        d => {
          ground(d);
          person(d, { at: [100, 196], pose: 'say', look: 'girl', height: 105 });
          person(d, { at: [230, 196], pose: 'stand', look: 'adult', height: 125, facing: 'left', start: 0.5 });
          thing(d, 'whistle', { at: [160, 80], size: 14, start: 1 });
          tag(d, [160, 40], 'Tell the teacher', 'शिक्षक को बताओ', { start: 1.2 });
        },
        ['coach', 'health'],
        {
          question: bi('You see someone with strong pain. What do you do?', 'किसी को तीव्र दर्द है। तुम क्या करोगे?'),
          options: [opt('Tell the teacher', 'शिक्षक को बताऊँगा'), opt('Keep playing', 'खेलता रहूँगा')],
          answer: 0,
          why: bi('A teacher must know about an injury.', 'चोट की सूचना शिक्षक को देना आवश्यक है।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch2-balance',
    section: 'run-balance',
    title: bi('Balance activity', 'संतुलन क्रिया'),
    steps: [
      step(
        'head',
        bi('Put a soft small thing on your head. Walk straight from the start line without dropping it.', 'सिर पर कोई नर्म छोटी वस्तु रखो। बिना गिराए शुरू की रेखा से सीधे चलो।'),
        d => {
          ground(d);
          person(d, { at: [90, 196], pose: 'walk', look: 'girl', height: 105, move: { at: 0.5, dur: 2, translate: [100, 0] } });
          thing(d, 'ball', { at: [90, 82], size: 7, move: { at: 0.5, dur: 2, translate: [100, 0] } });
          d.line([45, 190], [45, 205], { stroke: 3 });
          d.line([275, 190], [275, 205], { stroke: 3 });
        },
        ['balance', 'head'],
      ),
      step(
        'win',
        bi('The first to reach the last line wins. Think: which body parts helped you stay steady?', 'जो सबसे पहले अंतिम रेखा पर पहुँचे वह जीतता है। सोचो: किन अंगों ने तुम्हें स्थिर रखा?'),
        d => {
          ground(d);
          d.line([260, 120], [260, 200], { stroke: 3 });
          person(d, { at: [230, 196], pose: 'stand', look: 'girl', height: 105 });
          thing(d, 'ball', { at: [230, 82], size: 7 });
          thing(d, 'star', { at: [260, 100], size: 12, start: 0.8 });
        },
        ['balance', 'win', 'race'],
        {
          question: bi('Who wins the balance walk?', 'संतुलन की चाल में कौन जीतता है?'),
          options: [opt('First to the last line without dropping', 'बिना गिराए सबसे पहले अंतिम रेखा पर'), opt('The slowest', 'जो सबसे धीमा')],
          answer: 0,
          why: bi('Walk straight, keep the thing up, reach first.', 'सीधे चलो, वस्तु न गिरे, सबसे पहले पहुँचो।'),
        },
      ),
    ],
  },
];

const react: Lesson[] = [
  {
    id: 'physical-ch2-shivam-says',
    section: 'react',
    title: bi('Shivam Says', 'शिवम कहें'),
    steps: [
      step(
        'circle',
        bi('Stand in a circle, a little apart. Follow your teacher\'s orders. Each order begins with "Shivam says".', 'एक-दूसरे से दूरी रखकर वृत्त में खड़े हो। शिक्षक के आदेश मानो। आदेश "शिवम कहें" से शुरू होता है।'),
        d => {
          d.circle([160, 125], 70, { dash: true });
          pts([160, 55], [230, 125], [160, 195], [90, 125], [111, 76], [209, 174]).forEach(([x, y], i) => d.circle([x, y], 8, { at: 0.3 + i * 0.2 }));
          tag(d, [160, 128], 'Shivam says', 'शिवम कहें', { start: 1.6, size: 16 });
        },
        ['game', 'coach'],
      ),
      step(
        'obey',
        bi('The teacher says "Shivam says, touch your toes". Do it and hold the position until the next order.', 'शिक्षक कहते हैं "शिवम कहें, पंजे छुओ"। ऐसा करो और अगले आदेश तक उसी स्थिति में रहो।'),
        d => {
          ground(d);
          person(d, { at: [210, 196], pose: 'stand', look: 'adult', height: 125, facing: 'left' });
          person(d, { at: [100, 196], pose: 'bend', look: 'girl', height: 105, start: 0.8 });
          tag(d, [100, 110], 'Touch toes!', 'पंजे छुओ!', { at: 0.4 });
        },
        ['coach', 'foot', 'timing'],
        {
          question: bi('What do you do after following the order?', 'आदेश मानने के बाद क्या करते हो?'),
          options: [opt('Hold the position until the next order', 'अगले आदेश तक उसी स्थिति में रहते हैं'), opt('Sit down at once', 'तुरंत बैठ जाते हैं')],
          answer: 0,
          why: bi('Stay still and feel the muscle stretch.', 'स्थिर रहो और मांसपेशी का खिंचाव महसूस करो।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch2-head-torso-feet',
    section: 'react',
    title: bi('Head, Torso, Feet and Target', 'सिर, धड़, पैर और लक्ष्य'),
    steps: [
      step(
        'line',
        bi('Draw a straight line. Place balls on it one metre apart. Pairs stand facing each other at a safe distance.', 'एक सीधी रेखा खींचो। उस पर एक-एक मीटर पर गेंदें रखो। जोड़ी बनाकर सुरक्षित दूरी पर आमने-सामने खड़े हो।'),
        d => {
          ground(d);
          [90, 160, 230].forEach((x, i) => thing(d, 'ball', { at: [x, 188], size: 8, start: 0.3 + i * 0.2 }));
          person(d, { at: [60, 150], pose: 'stand', look: 'boy', height: 70, start: 0.2 });
          person(d, { at: [260, 150], pose: 'stand', look: 'girl', height: 70, facing: 'left', start: 0.2 });
          tag(d, [160, 40], '1 metre apart', '1 मीटर की दूरी', { start: 1 });
        },
        ['ball', 'game'],
      ),
      step(
        'call',
        bi('The teacher calls a body part. Touch that part quickly. If the teacher says "target", grab the ball.', 'शिक्षक शरीर का भाग पुकारते हैं। उसे तुरंत छुओ। यदि शिक्षक "लक्ष्य" कहें तो गेंद पकड़ो।'),
        d => {
          ground(d);
          front(d, { at: [100, 196], pose: 'handsOnHips', look: 'girl', height: 105 });
          thing(d, 'ball', { at: [225, 188], size: 8 });
          tag(d, [100, 60], 'Head!', 'सिर!', { start: 0.5, size: 18 });
          tag(d, [225, 150], 'Target!', 'लक्ष्य!', { start: 1.2, size: 18, role: 'accent' });
        },
        ['head', 'ball', 'timing', 'body'],
        {
          question: bi('The teacher says "target". What do you do?', 'शिक्षक "लक्ष्य" कहते हैं। तुम क्या करोगे?'),
          options: [opt('Grab the ball', 'गेंद पकड़ूँगा'), opt('Touch my head', 'सिर छूऊँगा')],
          answer: 0,
          why: bi('"Target" means catch the ball; the first to catch wins the round.', '"लक्ष्य" का अर्थ गेंद पकड़ना है; जो पहले पकड़े वह चक्र जीतता है।'),
        },
      ),
    ],
  },
];

const team: Lesson[] = [
  {
    id: 'physical-ch2-cooperation',
    section: 'team',
    title: bi('Success through cooperation', 'सहयोग से सफलता'),
    steps: [
      step(
        'area',
        bi('Two teams: 5 players and a captain each. In a 16 ft by 10 ft area, the captain arranges all the cones in a set time.', 'दो दल: हर दल में 5 खिलाड़ी और एक कप्तान। 16 फीट × 10 फीट क्षेत्र में कप्तान तय समय में शंकु सजाता है।'),
        d => {
          d.rect([80, 45], [280, 170], { stroke: 3 });
          tag(d, [180, 192], '16 ft', '16 फीट', { at: 0.5 });
          tag(d, [72, 112], '10 ft', '10 फीट', { at: 0.7, anchor: 'end' });
          pts([120, 80], [180, 80], [240, 80], [150, 130], [210, 130]).forEach(([x, y], i) => cone(d, [x, y + 8], 7, { at: 1 + i * 0.2 }));
          tag(d, [180, 32], 'Captain arranges the cones', 'कप्तान शंकु सजाता है', { at: 2, size: 13 });
        },
        ['team', 'coach'],
      ),
      step(
        'copy',
        bi('The captain notes the time and the cones are taken away. Now the whole team puts them back in the same order.', 'कप्तान समय लिखता है और शंकु हटा दिए जाते हैं। अब पूरा दल उन्हें उसी क्रम में फिर रखता है।'),
        d => {
          ground(d);
          [60, 115, 170].forEach((x, i) => person(d, { at: [x, 196], pose: 'hold', look: i === 1 ? 'girl' : 'boy', height: 100, start: i * 0.3 }));
          [230, 260].forEach((x, i) => cone(d, [x, 196], 9, { at: 1 + i * 0.3 }));
          tag(d, [160, 40], 'Everyone helps', 'सब मिलकर करते हैं', { at: 1.4 });
        },
        ['team', 'timing'],
      ),
      step(
        'plan',
        bi('Before you play, talk for 1 to 2 minutes and make a plan. The team that finishes first wins.', 'खेलने से पहले 1 से 2 मिनट चर्चा करके योजना बनाओ। जो दल पहले पूरा करे वह जीतता है।'),
        d => {
          ground(d);
          front(d, { at: [100, 196], pose: 'wave', look: 'girl', height: 105 });
          front(d, { at: [220, 196], pose: 'wave', look: 'boy', height: 105, start: 0.4 });
          tag(d, [160, 40], '1 to 2 minutes: plan', '1 से 2 मिनट: योजना', { at: 0.8, size: 13 });
        },
        ['team', 'win', 'competition'],
        {
          question: bi('What should a team do before it starts?', 'शुरू करने से पहले दल को क्या करना चाहिए?'),
          options: [opt('Talk and make a plan', 'चर्चा करके योजना बनानी चाहिए'), opt('Start without talking', 'बिना बात किए शुरू करना चाहिए')],
          answer: 0,
          why: bi('A short talk about the plan helps the team win together.', 'योजना पर छोटी चर्चा दल को साथ जीतने में मदद करती है।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch2-centre-ball',
    section: 'team',
    title: bi('Centre Ball', 'केंद्र की गेंद'),
    steps: [
      step(
        'setup',
        bi('Make groups A and B and a big circle. Put a ball in a small circle in the centre. Every player has a number; the two teams have the same numbers.', 'समूह अ और ब बनाओ और एक बड़ा वृत्त बनाओ। बीच के छोटे वृत्त में गेंद रखो। हर खिलाड़ी का अंक है; दोनों दलों के अंक समान हैं।'),
        d => {
          d.circle([160, 125], 80, { dash: true });
          d.circle([160, 125], 16);
          thing(d, 'ball', { at: [160, 125], size: 8, start: 0.5 });
          pts([160, 36], [240, 125], [160, 214], [80, 125]).forEach(([x, y], i) => {
            d.at(0.8 + i * 0.3);
            d.circle([x, y], 7);
          });
        },
        ['ball', 'game'],
      ),
      step(
        'call',
        bi('The teacher calls a number. The two players with that number run to pick up the ball.', 'शिक्षक एक अंक पुकारते हैं। उस अंक वाले दोनों खिलाड़ी गेंद उठाने दौड़ते हैं।'),
        d => {
          d.circle([160, 125], 80, { dash: true });
          d.circle([160, 125], 16);
          thing(d, 'ball', { at: [160, 125], size: 8 });
          d.circle([90, 125], 7, { role: 'primary' });
          d.circle([230, 125], 7);
          arrowTo(d, [100, 125], [138, 125], { at: 0.6, role: 'primary' });
          arrowTo(d, [220, 125], [182, 125], { at: 0.6 });
          tag(d, [160, 40], 'Number 2!', 'अंक 2!', { at: 0.2, size: 20 });
        },
        ['runner', 'ball', 'race'],
      ),
      step(
        'point',
        bi('The player who gets the ball must leave the big circle before the other player touches them. Then the team gets 1 point.', 'जो खिलाड़ी गेंद उठाए, उसे दूसरे खिलाड़ी के छूने से पहले बड़े वृत्त से बाहर आना है। तब दल को 1 अंक मिलता है।'),
        d => {
          d.circle([160, 125], 70, { dash: true });
          thing(d, 'ball', { at: [160, 125], size: 8, hideAt: 0.8 });
          d.circle([160, 125], 7, { role: 'primary', move: { at: 0.8, dur: 1.2, translate: [-130, 0] } });
          d.circle([200, 125], 7, { move: { at: 0.8, dur: 0.8, translate: [-30, 0] } });
          tag(d, [160, 40], '+1', '+1', { at: 2, size: 24, role: 'accent' });
        },
        ['score', 'win', 'ball'],
        {
          question: bi('When does a team get the point?', 'दल को अंक कब मिलता है?'),
          options: [opt('Ball out before a touch', 'छूने से पहले गेंद बाहर'), opt('Ball is touched', 'गेंद को छुआ जाए')],
          answer: 0,
          why: bi('The ball must get out of the big circle before the other player touches the carrier.', 'दूसरे खिलाड़ी के छूने से पहले गेंद बड़े वृत्त से बाहर ले जानी है।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch2-tic-tac-toe',
    section: 'team',
    title: bi('Tic-Tac-Toe dribble relay', 'टिक-टैक-टो ड्रिबल रिले'),
    steps: [
      step(
        'grid',
        bi('Two teams stand in lines. Draw 9 squares like a Tic-Tac-Toe grid. Each team talks for one minute about its moves.', 'दो दल पंक्ति में खड़े होते हैं। टिक-टैक-टो की तरह 9 घेरे बनाओ। हर दल एक मिनट चालों पर चर्चा करता है।'),
        d => {
          d.rect([85, 45], [235, 165], { stroke: 2 });
          d.line([135, 45], [135, 165], { stroke: 2, at: 0.3 });
          d.line([185, 45], [185, 165], { stroke: 2, at: 0.4 });
          d.line([85, 85], [235, 85], { stroke: 2, at: 0.5 });
          d.line([85, 125], [235, 125], { stroke: 2, at: 0.6 });
        },
        ['game', 'team'],
      ),
      step(
        'dribble',
        bi('At the whistle, the first player of each team dribbles a ball to a circle, places it, and runs back to clap the next player.', 'सीटी पर हर दल का पहला खिलाड़ी गेंद ड्रिबल करके घेरे में रखता है और वापस आकर साथी को ताली देता है।'),
        d => {
          ground(d);
          person(d, { at: [80, 196], pose: 'run', look: 'boy', height: 100, move: { at: 0.4, dur: 1.5, translate: [100, 0] } });
          thing(d, 'ball', { at: [130, 190], size: 8, move: { at: 0.4, dur: 1.5, translate: [100, 0] } });
          thing(d, 'whistle', { at: [270, 60], size: 14 });
        },
        ['dribble', 'ball', 'relay race'],
      ),
      step(
        'three',
        bi('The first team to put three balls in a row wins. The row can go across, up and down, or slanting.', 'जो दल पहले तीन गेंदें एक पंक्ति में रखे वह जीतता है। पंक्ति आड़ी, खड़ी या तिरछी हो सकती है।'),
        d => {
          d.rect([85, 45], [235, 165], { stroke: 2 });
          d.line([135, 45], [135, 165], { stroke: 2 });
          d.line([185, 45], [185, 165], { stroke: 2 });
          d.line([85, 85], [235, 85], { stroke: 2 });
          d.line([85, 125], [235, 125], { stroke: 2 });
          pts([110, 65], [160, 105], [210, 145]).forEach(([x, y], i) => thing(d, 'ball', { at: [x, y], size: 9, start: 0.4 + i * 0.4 }));
          d.line([100, 55], [220, 155], { dash: true, role: 'accent', at: 2 });
        },
        ['win', 'game', 'ball'],
        {
          question: bi('How many balls in a row win the game?', 'कितनी गेंदें एक पंक्ति में होने पर दल जीतता है?'),
          options: [opt('3', '3'), opt('2', '2'), opt('9', '9')],
          answer: 0,
          why: bi('Three in a row wins; if no row forms, the game is a draw.', 'तीन एक पंक्ति में हों तो जीत; पंक्ति न बने तो खेल बराबरी पर।'),
        },
      ),
    ],
  },
];

const strength: Lesson[] = [
  {
    id: 'physical-ch2-push-up-ball',
    section: 'strength',
    title: bi('Push-up position and ball', 'मकर गति और गेंद'),
    steps: [
      step(
        'pos',
        bi('Two players come into push-up position. Body weight on toes and palms. They face each other about 5 metres apart.', 'दो खिलाड़ी पुश-अप स्थिति में आते हैं। भार पंजे और हथेलियों पर। वे लगभग 5 मीटर दूर आमने-सामने होते हैं।'),
        d => {
          ground(d);
          plank(d, [135, 196], 1);
          plank(d, [185, 196], -1, { start: 0.4 });
          tag(d, [160, 60], 'About 5 m', 'लगभग 5 मीटर', { at: 1 });
        },
        ['exercise', 'strength'],
      ),
      step(
        'push',
        bi('They push the ball to each other, one after the other. The pair that holds the position longest wins.', 'वे बारी-बारी से गेंद एक-दूसरे की ओर धकेलते हैं। जो जोड़ा सबसे लंबे समय तक स्थिति बनाए रखे वह जीतता है।'),
        d => {
          ground(d);
          plank(d, [100, 196], 1);
          plank(d, [220, 196], -1);
          thing(d, 'ball', { at: [130, 188], size: 8, move: { at: 0.6, dur: 1.4, translate: [60, 0] } });
          tag(d, [160, 60], 'Hold as long as you can', 'जितना देर हो सके रुको', { at: 1.8, size: 13 });
        },
        ['strength', 'win', 'ball'],
        {
          question: bi('Who wins this game?', 'इस खेल में कौन जीतता है?'),
          options: [opt('Pair that holds longest', 'जो जोड़ा सबसे देर रुके'), opt('First pair to stop', 'जो जोड़ा पहले रुके')],
          answer: 0,
          why: bi('The game builds body strength and a strong mind.', 'यह खेल शारीरिक शक्ति और मानसिक दृढ़ता बढ़ाता है।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch2-crocodile-run',
    section: 'strength',
    title: bi('Crocodile run (Makar Daud)', 'मकर दौड़'),
    steps: [
      step(
        'pair',
        bi('Make pairs of similar weight. One player takes the plank position. The partner carefully holds that player\'s ankles.', 'समान भार के जोड़े बनाओ। एक खिलाड़ी प्लैंक स्थिति में आता है। दूसरा सावधानी से उसके टखने पकड़ता है।'),
        d => {
          ground(d);
          plank(d, [215, 196], 1, { at: 0.2 });
          person(d, { at: [85, 196], pose: 'bend', look: 'girl', height: 100, start: 0.6 });
          tag(d, [160, 60], 'Hold the ankles', 'टखने पकड़ो', { at: 1.2 });
        },
        ['ankle', 'team'],
      ),
      step(
        'go',
        bi('The player in plank walks forward on the hands. The pair works together to the end line. Then they swap roles and come back.', 'प्लैंक वाला खिलाड़ी हाथों से आगे चलता है। जोड़ी मिलकर अंतिम रेखा तक जाती है। फिर भूमिका बदलकर लौटती है।'),
        d => {
          ground(d);
          plank(d, [160, 196], 1, { move: { at: 0.5, dur: 1.5, translate: [70, 0] } });
          person(d, { at: [30, 196], pose: 'bend', look: 'girl', height: 100, move: { at: 0.5, dur: 1.5, translate: [70, 0] } });
          d.line([290, 190], [290, 205], { stroke: 3 });
        },
        ['race', 'relay race', 'strength'],
        {
          question: bi('What do the pair do at the end line?', 'अंतिम रेखा पर जोड़ी क्या करती है?'),
          options: [opt('Change roles and return', 'भूमिका बदलकर लौटती है'), opt('Stop and rest', 'रुककर आराम करती है')],
          answer: 0,
          why: bi('They swap roles and go back to the start.', 'वे भूमिका बदलकर शुरू की रेखा तक लौटते हैं।'),
        },
      ),
    ],
  },
];

export const CHAPTER_2: Chapter = {
  subject: 'physical',
  number: 2,
  topicId: 'class6.physical.2',
  title: { en: 'Motor Skills', hi: 'गामक दक्षता' },
  sections: [
    { id: 'intro', title: bi('Motor skills', 'गामक दक्षता का परिचय'), ref: '2' },
    { id: 'warm-cool', title: bi('Warm-up and cool-down', 'वार्म-अप और कूल-डाउन'), ref: '2' },
    { id: 'stretches', title: bi('Stretching exercises', 'खिंचाव के व्यायाम'), ref: '2' },
    { id: 'run-balance', title: bi('Running and balance', 'दौड़ और संतुलन'), ref: '2' },
    { id: 'react', title: bi('Listening and reacting', 'सुनना और प्रतिक्रिया'), ref: '2' },
    { id: 'team', title: bi('Team games', 'दलीय खेल'), ref: '2' },
    { id: 'strength', title: bi('Strength games', 'शक्ति के खेल'), ref: '2' },
  ],
  lessons: [...intro, ...warm, upper, waist, bend, floor, ...run, ...react, ...team, ...strength],
};
