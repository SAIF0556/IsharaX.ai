/**
 * Class 6 Physical Education, chapter 1: Importance of Physical Education and Wellness (शारीरिक शिक्षा और आरोग्य का महत्व). Book: Class_6_Books/Physical/fhky101.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `physical-ch1-`. Test: __tests__/lineart/physical/chapter1.test.ts.
 */
import { front, ground, person, personMoves, thing, glyph } from '@/lineart/gen/figures';
import { arrowTo, badge, cone, heartGlyph, hoopFlat, stones, tag } from '@/lineart/gen/physical/ch123-kit';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

const bi = (en: string, hi: string) => ({ en, hi });
const opt = (en: string, hi: string) => ({ en, hi });

/** Facts from the book that the games and the test share. */
export const FACTS = {
  /** Sat Kankar: seven flat stones, a line about 15 feet away, three chances each. */
  stones: 7,
  lineFeet: 15,
  chances: 3,
  /** Ice-water: more than three freezes make you the next chaser. */
  freezes: 3,
  /** Number game: each team is numbered 1 to 10. */
  teamNumbers: 10,
  /** Every game in the unit has these four parts. */
  parts: 4,
};

const intro: Lesson[] = [
  {
    id: 'physical-ch1-why-play',
    section: 'intro',
    title: bi('Why we play', 'हम खेलते क्यों हैं'),
    steps: [
      step(
        'fun',
        bi('Regular play and exercise give us happy feelings. We learn to live with others.', 'नियमित खेल और व्यायाम हमें खुशी देते हैं। हम दूसरों के साथ मिलजुल कर रहना सीखते हैं।'),
        d => {
          ground(d);
          person(d, { at: [95, 196], pose: 'throw', look: 'boy', height: 105 });
          person(d, { at: [225, 196], pose: 'catch', look: 'girl', height: 105, facing: 'left' });
          thing(d, 'ball', { at: [160, 90], size: 10, start: 0.6 });
          tag(d, [160, 40], 'Play is fun', 'खेल में आनंद है', { start: 1 });
        },
        ['sports', 'game', 'health'],
      ),
      step(
        'care',
        bi('We take care of each other. Playing keeps our body and mind strong.', 'हम एक-दूसरे की देखभाल करते हैं। खेल से शरीर और मन मज़बूत होते हैं।'),
        d => {
          ground(d);
          front(d, { at: [110, 196], pose: 'wave', look: 'girl', height: 105 });
          front(d, { at: [210, 196], pose: 'wave', look: 'boy', height: 105 });
          glyph(d, heartGlyph, { at: [160, 75], size: 20, start: 0.8 });
          tag(d, [160, 40], 'Care', 'देखभाल', { start: 1.2 });
        },
        ['body', 'exercise'],
      ),
      step(
        'safe',
        bi('Safety first. We play in ways that keep us from getting hurt.', 'सुरक्षा प्रथम। हम ऐसे खेलते हैं कि चोट न लगे।'),
        d => {
          ground(d);
          person(d, { at: [120, 196], pose: 'stand', look: 'girl', height: 105 });
          thing(d, 'whistle', { at: [220, 170], size: 16, start: 0.6 });
          cone(d, [265, 196], 10, { start: 0.8 });
          tag(d, [160, 40], 'Safety first', 'सुरक्षा प्रथम', { start: 1 });
        },
        ['coach', 'health'],
        {
          question: bi('What do we think about first when we play?', 'खेलते समय हम सबसे पहले क्या सोचते हैं?'),
          options: [opt('Safety', 'सुरक्षा'), opt('Winning only', 'सिर्फ़ जीतना')],
          answer: 0,
          why: bi('The book says: safety first.', 'पुस्तक कहती है: सुरक्षा प्रथम।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch1-four-parts',
    section: 'intro',
    title: bi('Four parts of every game', 'हर खेल के चार भाग'),
    steps: [
      step(
        'boxes',
        bi('Each game has four parts. First warm-up. Then the game. Then cool-down. Last, free thinking.', 'हर खेल के चार भाग हैं। पहले वार्म-अप। फिर खेल। फिर कूल-डाउन। अंत में मुक्तचिंतन।'),
        d => {
          const boxes: Array<[number, number, string, string]> = [
            [30, 40, 'Warm-up', 'वार्म-अप'],
            [170, 40, 'Game', 'खेल'],
            [30, 120, 'Cool-down', 'कूल-डाउन'],
            [170, 120, 'Free thinking', 'मुक्तचिंतन'],
          ];
          boxes.forEach(([x, y, en, hi], i) => {
            d.at(i * 0.8);
            d.rect([x, y], [x + 120, y + 60], { stroke: 2.5 });
            badge(d, [x + 18, y + 18], i + 1);
            tag(d, [x + 70, y + 42], en, hi);
          });
        },
        ['exercise', 'fitness'],
        {
          question: bi('Which part comes first?', 'सबसे पहले कौन-सा भाग आता है?'),
          options: [opt('Warm-up', 'वार्म-अप'), opt('Cool-down', 'कूल-डाउन'), opt('Free thinking', 'मुक्तचिंतन')],
          answer: 0,
          why: bi('We get the body ready before the game.', 'खेल से पहले शरीर को तैयार करते हैं।'),
        },
      ),
    ],
  },
];

const iceWater: Lesson[] = [
  {
    id: 'physical-ch1-ice-water',
    section: 'ice-water',
    title: bi('Ice and Water (Barf-Paani)', 'बर्फ-पानी'),
    steps: [
      step(
        'chaser',
        bi('One player is chosen to give the turn. This chaser runs after the others.', 'दांव देने के लिए एक खिलाड़ी चुना जाता है। वह दूसरों का पीछा करता है।'),
        d => {
          ground(d);
          person(d, { at: [70, 196], pose: 'run', look: 'boy', height: 100, role: 'primary', far: 'primary', move: { at: 0.4, dur: 1.4, translate: [60, 0] } });
          person(d, { at: [220, 196], pose: 'run', look: 'girl', height: 100, move: { at: 0.4, dur: 1.4, translate: [40, 0] } });
          tag(d, [90, 60], 'Chaser', 'दांव देने वाला', { role: 'primary' });
        },
        ['game'],
      ),
      step(
        'ice',
        bi('If the chaser touches you, freeze on the spot. You are now ice.', 'यदि दांव देने वाला छू ले, तो उसी जगह स्थिर हो जाओ। अब तुम बर्फ़ हो।'),
        d => {
          ground(d);
          person(d, { at: [100, 196], pose: 'run', look: 'boy', height: 100, role: 'primary', far: 'primary' });
          person(d, { at: [215, 196], pose: 'stand', look: 'girl', height: 100, dash: true, start: 0.8 });
          tag(d, [215, 60], 'Ice: stay still', 'बर्फ़: स्थिर रहो', { start: 1.2 });
        },
        ['game'],
      ),
      step(
        'water',
        bi('A free player touches an ice player. Now that player is water again and can run.', 'एक मुक्त खिलाड़ी बर्फ़ बने खिलाड़ी को छूता है। वह फिर पानी बन जाता है और दौड़ सकता है।'),
        d => {
          ground(d);
          person(d, { at: [110, 196], pose: 'push', look: 'boy', height: 100 });
          person(d, { at: [190, 196], pose: 'stand', look: 'girl', height: 100, dash: true, hideAt: 1.6 });
          person(d, { at: [190, 196], pose: 'run', look: 'girl', height: 100, start: 1.6, move: { at: 1.8, dur: 1, translate: [60, 0] } });
          tag(d, [160, 48], 'Touch: ice becomes water', 'छूने से बर्फ़ पानी बनती है', { start: 1 });
        },
        ['game'],
      ),
      step(
        'rule',
        bi('If a player is frozen more than 3 times, that player gives the next turn.', 'यदि किसी खिलाड़ी को 3 बार से अधिक बर्फ़ बनाया जाए, तो अगला दांव वही देता है।'),
        d => {
          ground(d);
          [0, 1, 2, 3].forEach(i => {
            d.at(i * 0.7);
            d.circle([80 + i * 55, 45], 14, { role: i < 3 ? 'ink' : 'accent' });
            d.text([80 + i * 55, 50], String(i + 1), { size: 14 });
          });
          person(d, { at: [160, 196], pose: 'run', look: 'girl', height: 95, start: 3, role: 'primary', far: 'primary' });
          tag(d, [160, 85], 'More than 3: new chaser', '3 से अधिक: नया दांव', { start: 3.2 });
        },
        ['game'],
        {
          question: bi('After how many freezes does a player become the next chaser?', 'कितनी बार से अधिक बर्फ़ बनने पर खिलाड़ी अगला दांव देता है?'),
          options: [opt('More than 3 times', '3 बार से अधिक'), opt('Once', 'एक बार'), opt('Never', 'कभी नहीं')],
          answer: 0,
          why: bi('More than three freezes means the next turn is yours.', '3 बार से अधिक बर्फ़ बनने पर अगला दांव उसका होता है।'),
        },
      ),
    ],
  },
];

const satKankar: Lesson[] = [
  {
    id: 'physical-ch1-sat-kankar',
    section: 'sat-kankar',
    title: bi('Sat Kankar (seven stones)', 'सात कांकर'),
    steps: [
      step(
        'tower',
        bi(`Make two teams. Pile ${FACTS.stones} flat stones one on top of another. Mark a line about ${FACTS.lineFeet} feet away.`, `दो दल बनाओ। ${FACTS.stones} चपटे पत्थर एक-दूसरे के ऊपर रखो। लगभग ${FACTS.lineFeet} फीट दूर एक रेखा बनाओ।`),
        d => {
          ground(d);
          stones(d, [230, 196], FACTS.stones, 30, 8);
          d.line([70, 196], [70, 170], { dash: true, stroke: 2.5, at: 0.8 });
          arrowTo(d, [75, 186], [195, 186], { dash: true, at: 1 });
          tag(d, [135, 170], `${FACTS.lineFeet} ft`, `${FACTS.lineFeet} फीट`, { at: 1.2 });
          tag(d, [230, 120], `${FACTS.stones} stones`, `${FACTS.stones} पत्थर`, { at: 0.6 });
        },
        ['game'],
      ),
      step(
        'hit',
        bi(`A player throws a ball at the tower. Each player gets ${FACTS.chances} chances.`, `एक खिलाड़ी गेंद से दुर्ग पर प्रहार करता है। हर खिलाड़ी को ${FACTS.chances} अवसर मिलते हैं।`),
        d => {
          ground(d);
          stones(d, [240, 196], FACTS.stones, 30, 8);
          person(d, { at: [80, 196], pose: 'throw', look: 'boy', height: 105 });
          thing(d, 'ball', { at: [130, 100], size: 8, move: { at: 0.8, dur: 1, translate: [90, 60] } });
          tag(d, [160, 40], `${FACTS.chances} chances`, `${FACTS.chances} अवसर`, { start: 1.5 });
        },
        ['game', 'score'],
        {
          question: bi('How many chances does each player get?', 'हर खिलाड़ी को कितने अवसर मिलते हैं?'),
          options: [opt('3', '3'), opt('7', '7'), opt('15', '15')],
          answer: 0,
          why: bi('Each player gets three chances to hit the tower.', 'हर खिलाड़ी को दुर्ग पर प्रहार के तीन अवसर मिलते हैं।'),
        },
      ),
      step(
        'out',
        bi('A fielder catches the ball after one bounce: the thrower is out. A ball that hits a player also makes that player out.', 'क्षेत्ररक्षक गेंद को टप्पे के बाद लपक ले तो फेंकने वाला आउट। गेंद से लगने पर भी खिलाड़ी आउट।'),
        d => {
          ground(d);
          person(d, { at: [90, 196], pose: 'throw', look: 'boy', height: 100 });
          person(d, { at: [230, 196], pose: 'catch', look: 'girl', height: 100, facing: 'left' });
          thing(d, 'ball', { at: [150, 120], size: 8, move: { at: 0.6, dur: 1, translate: [60, 30] } });
          tag(d, [160, 40], 'Caught: out', 'पकड़ा: आउट', { start: 1.8 });
        },
        ['catch', 'umpire'],
      ),
      step(
        'rebuild',
        bi('After the hit, the team runs to build the tower again and shouts "Sat Kankar". Done before anyone is out: 1 point.', 'प्रहार के बाद दल दुर्ग फिर बनाने दौड़ता है और "सात कांकर" बोलता है। किसी के आउट होने से पहले बन गया: 1 अंक।'),
        d => {
          ground(d);
          person(d, { at: [95, 196], pose: 'dig', look: 'boy', height: 95 });
          person(d, { at: [135, 196], pose: 'dig', look: 'girl', height: 95 });
          stones(d, [210, 196], FACTS.stones, 30, 8, { at: 1 });
          tag(d, [160, 45], 'Shout: Sat Kankar!', 'बोलो: सात कांकर!', { start: 2 });
          tag(d, [250, 130], '+1', '+1', { start: 2.4, role: 'accent', size: 18 });
        },
        ['score', 'win'],
      ),
    ],
  },
];

const aerobic: Lesson[] = [
  {
    id: 'physical-ch1-aerobic',
    section: 'aerobic',
    title: bi('Aerobic exercise', 'ऐरोबिक व्यायाम'),
    steps: [
      step(
        'jump',
        bi('Aerobic exercise is long, lively movement like jumping and dance. It makes us feel happy.', 'ऐरोबिक व्यायाम जैसे कूदना और नृत्य लंबी, ऊर्जावान गतिविधियाँ हैं। इनसे आनंद मिलता है।'),
        d => {
          ground(d);
          personMoves(d, { at: [95, 196], poses: ['stand', 'jump', 'stand', 'jump'], every: 0.6, look: 'girl', height: 105 });
          front(d, { at: [215, 196], pose: 'star', look: 'boy', height: 105, start: 0.4 });
          tag(d, [160, 40], 'Move for a long time', 'लंबे समय तक चलो', { start: 1 });
        },
        ['exercise', 'fitness'],
      ),
      step(
        'heart',
        bi('Our heart beats faster and we breathe faster. We use more oxygen.', 'हृदय-दर और श्वसन-दर बढ़ जाती है। हम अधिक ऑक्सीजन का उपयोग करते हैं।'),
        d => {
          glyph(d, heartGlyph, { at: [110, 100], size: 35 });
          glyph(d, heartGlyph, { at: [110, 100], size: 45, start: 1, dash: true });
          tag(d, [110, 165], 'Heart beats faster', 'हृदय तेज़ धड़कता है', { start: 0.5 });
          arrowTo(d, [190, 120], [270, 120], { at: 1.5 });
          arrowTo(d, [270, 90], [190, 90], { at: 2 });
          tag(d, [230, 75], 'Air in and out', 'साँस अंदर-बाहर', { start: 2, size: 13 });
        },
        ['heart', 'health'],
        {
          question: bi('What happens to the heart rate in aerobic exercise?', 'ऐरोबिक व्यायाम में हृदय-दर का क्या होता है?'),
          options: [opt('It goes up', 'बढ़ती है'), opt('It stops', 'रुक जाती है'), opt('It stays the same', 'वैसी ही रहती है')],
          answer: 0,
          why: bi('Aerobic exercise raises heart rate and breathing rate.', 'ऐरोबिक व्यायाम हृदय-दर और श्वसन-दर बढ़ाता है।'),
        },
      ),
      step(
        'strong',
        bi('Regular exercise and healthy food make bones and muscles strong.', 'नियमित व्यायाम और पौष्टिक आहार से अस्थियाँ और मांसपेशियाँ सुदृढ़ होती हैं।'),
        d => {
          ground(d);
          front(d, { at: [110, 196], pose: 'armsUp', look: 'boy', height: 110 });
          thing(d, 'apple', { at: [215, 165], size: 18, start: 0.6 });
          thing(d, 'banana', { at: [260, 168], size: 18, start: 0.9 });
          tag(d, [220, 120], 'Healthy food', 'पौष्टिक आहार', { start: 1.2 });
        },
        ['health', 'fitness'],
      ),
    ],
  },
];

const mimic: Lesson[] = [
  {
    id: 'physical-ch1-mimic',
    section: 'mimic',
    title: bi('Copy the leader (Anukaran)', 'अनुकरण'),
    steps: [
      step(
        'follow',
        bi('One player is the leader and does body moves. The others copy the leader.', 'एक खिलाड़ी नेता बनकर शारीरिक क्रियाएँ करता है। बाकी उसकी नकल करते हैं।'),
        d => {
          ground(d);
          front(d, { at: [70, 196], pose: 'tree', look: 'girl', height: 95, role: 'primary', far: 'primary' });
          front(d, { at: [160, 196], pose: 'tree', look: 'boy', height: 95, start: 0.8 });
          front(d, { at: [250, 196], pose: 'tree', look: 'boy', height: 95, start: 1.2 });
          tag(d, [70, 60], 'Leader', 'नेता', { role: 'primary' });
          tag(d, [205, 60], 'Copy', 'नकल', { start: 1.2 });
        },
        ['game', 'exercise'],
      ),
      step(
        'moves',
        bi('Copy the speed and direction too: animal walks, rolling, jumping, stretching, balancing on one leg.', 'गति और दिशा की भी नकल करो: पशुओं जैसी चाल, लुढ़कना, कूदना, खिंचाव, एक पैर पर संतुलन।'),
        d => {
          ground(d);
          personMoves(d, { at: [90, 196], poses: ['stand', 'squat', 'jump'], every: 0.7, look: 'boy', height: 100 });
          front(d, { at: [220, 196], pose: 'oneLeg', look: 'girl', height: 100, start: 1 });
          tag(d, [160, 40], 'Move like the leader', 'नेता की तरह करो', { start: 1.2 });
        },
        ['exercise'],
      ),
      step(
        'swap',
        bi('After some time, change roles. Everyone gets a chance to lead.', 'कुछ समय बाद भूमिका बदलो। सबको नेता बनने का अवसर मिले।'),
        d => {
          ground(d);
          front(d, { at: [100, 196], pose: 'wave', look: 'girl', height: 100, role: 'primary', far: 'primary' });
          front(d, { at: [220, 196], pose: 'wave', look: 'boy', height: 100 });
          arrowTo(d, [130, 90], [190, 90], { at: 0.8 });
          arrowTo(d, [190, 70], [130, 70], { at: 1.3 });
          tag(d, [160, 45], 'Swap', 'बदलो', { start: 1.6 });
        },
        ['game'],
        {
          question: bi('What do we do after some time in this game?', 'इस खेल में कुछ समय बाद हम क्या करते हैं?'),
          options: [opt('Change the leader', 'नेता बदलते हैं'), opt('Stop for the day', 'उस दिन के लिए रुक जाते हैं')],
          answer: 0,
          why: bi('Everyone should get a turn to lead.', 'सबको नेतृत्व का अवसर मिलना चाहिए।'),
        },
      ),
    ],
  },
];

const numberGame: Lesson[] = [
  {
    id: 'physical-ch1-number-game',
    section: 'number-game',
    title: bi('The Number Game (Ankon ka Khel)', 'अंकों का खेल'),
    steps: [
      step(
        'circle',
        bi('Make a circle and two teams. Put a cone in the centre. Each team gets the numbers 1 to 10.', 'वृत्त बनाकर दो दल बनाओ। बीच में शंकु रखो। दोनों दलों को 1 से 10 अंक दो।'),
        d => {
          d.circle([160, 115], 70, { dash: true });
          cone(d, [160, 125], 9, { start: 0.5 });
          const spots: Array<[number, number, string]> = [[160, 45, 'A1'], [230, 115, 'A2'], [160, 185, 'A3'], [90, 115, 'B1'], [110, 66, 'B2'], [210, 164, 'B3']];
          spots.forEach(([x, y, t], i) => {
            d.at(0.8 + i * 0.3);
            d.circle([x, y], 7);
            d.text([x + (x > 160 ? 22 : x < 160 ? -22 : 0), y + (x === 160 ? (y < 115 ? -10 : 18) : 5)], t, { size: 13 });
          });
        },
        ['game'],
      ),
      step(
        'run',
        bi('The teacher calls a number. The two players with that number run to the cone.', 'शिक्षक एक अंक पुकारते हैं। उस अंक वाले दोनों खिलाड़ी शंकु की ओर दौड़ते हैं।'),
        d => {
          cone(d, [160, 125], 9);
          d.circle([60, 115], 8, { role: 'primary' });
          d.circle([260, 115], 8);
          arrowTo(d, [76, 115], [138, 115], { at: 0.6, role: 'primary' });
          arrowTo(d, [244, 115], [182, 115], { at: 0.6 });
          tag(d, [160, 60], 'Number 3!', 'अंक 3!', { start: 0.2, size: 20 });
        },
        ['runner', 'race'],
      ),
      step(
        'score',
        bi('The team that touches the cone first gets points. The team with more points wins.', 'जो दल पहले शंकु को छूता है, उसे अंक मिलते हैं। अधिक अंक वाला दल जीतता है।'),
        d => {
          ground(d);
          person(d, { at: [120, 196], pose: 'push', look: 'boy', height: 100 });
          cone(d, [185, 196], 9);
          tag(d, [160, 60], 'First to touch: +1', 'पहले छुआ: +1', { start: 0.8, role: 'accent', size: 16 });
        },
        ['score', 'win'],
        {
          question: bi('Who wins the Number Game?', 'अंकों का खेल कौन जीतता है?'),
          options: [opt('The team with more points', 'अधिक अंक वाला दल'), opt('The team with fewer players', 'कम खिलाड़ी वाला दल')],
          answer: 0,
          why: bi('More points means the win.', 'अधिक अंक पाने वाला दल विजेता होता है।'),
        },
      ),
    ],
  },
];

const hoop: Lesson[] = [
  {
    id: 'physical-ch1-hula-hoop',
    section: 'hoop',
    title: bi('Hula hoop jump', 'हूला हूप कूद'),
    steps: [
      step(
        'jump',
        bi('The hoop lies on the ground in front of the first player. Jump into it with both feet.', 'हूप पहले खिलाड़ी के सामने भूमि पर रखा है। दोनों पैरों से उसके अंदर कूदो।'),
        d => {
          ground(d);
          hoopFlat(d, [190, 196], 40);
          personMoves(d, { at: [90, 196], poses: ['stand', 'jump'], every: 0.7, look: 'girl', height: 100, move: { at: 1.4, dur: 0.8, translate: [100, 0] } });
        },
        ['game'],
      ),
      step(
        'lift',
        bi('Pick up the hoop and put it in front of you. Jump again with both feet together.', 'हूप को उठाकर अपने सामने रखो। दोनों पैर साथ रखकर फिर कूदो।'),
        d => {
          ground(d);
          person(d, { at: [110, 196], pose: 'hold', look: 'girl', height: 100 });
          hoopFlat(d, [200, 196], 40, { start: 0.8 });
          arrowTo(d, [150, 150], [195, 185], { at: 1.2 });
        },
        ['game'],
      ),
      step(
        'return',
        bi('Repeat to the end point. Run back to the start and pass the hoop to your partner.', 'अंतिम बिंदु तक दोहराओ। शुरू की रेखा तक दौड़कर हूप साथी को दो।'),
        d => {
          ground(d);
          person(d, { at: [250, 196], pose: 'run', look: 'girl', height: 100, facing: 'left', move: { at: 0.4, dur: 1.4, translate: [-100, 0] } });
          person(d, { at: [60, 196], pose: 'hold', look: 'boy', height: 100, start: 1 });
          tag(d, [160, 45], 'Pass the hoop', 'हूप साथी को दो', { start: 1.6 });
        },
        ['relay race', 'win'],
        {
          question: bi('What do we praise most in this game?', 'इस खेल में हम सबसे अधिक किसकी सराहना करते हैं?'),
          options: [opt('The effort', 'प्रयास की'), opt('Only the result', 'सिर्फ़ परिणाम की')],
          answer: 0,
          why: bi('The book says: praise the effort, not the result.', 'पुस्तक कहती है: प्रयास की सराहना करें, परिणाम की नहीं।'),
        },
      ),
    ],
  },
  {
    id: 'physical-ch1-good-values',
    section: 'hoop',
    title: bi('Playing well together', 'मिलकर अच्छा खेलना'),
    steps: [
      step(
        'treat',
        bi('Treat others the way you want to be treated. If someone is treated badly, say so.', 'दूसरों के साथ वैसा व्यवहार करो जैसा तुम अपने लिए चाहते हो। किसी से बुरा व्यवहार हो तो बताओ।'),
        d => {
          ground(d);
          front(d, { at: [110, 196], pose: 'namaste', look: 'girl', height: 105 });
          front(d, { at: [210, 196], pose: 'namaste', look: 'boy', height: 105 });
          glyph(d, heartGlyph, { at: [160, 60], size: 18, start: 0.8 });
        },
        ['body'],
      ),
      step(
        'cheer',
        bi('Be happy for others when they win. Clap for a good play by the other team too.', 'दूसरों की जीत पर खुश रहो। दूसरे दल के अच्छे खेल पर भी ताली बजाओ।'),
        d => {
          ground(d);
          front(d, { at: [90, 196], pose: 'clap', look: 'girl', height: 105 });
          front(d, { at: [160, 196], pose: 'clap', look: 'boy', height: 105, start: 0.3 });
          front(d, { at: [230, 196], pose: 'armsUp', look: 'boy', height: 105, start: 0.6, role: 'primary', far: 'primary' });
          thing(d, 'star', { at: [230, 52], size: 14, start: 1 });
        },
        ['win', 'winner victor champion', 'medal'],
        {
          question: bi('The other team plays very well. What should we do?', 'दूसरा दल बहुत अच्छा खेलता है। हमें क्या करना चाहिए?'),
          options: [opt('Praise them', 'उनकी सराहना करें'), opt('Be angry', 'गुस्सा करें')],
          answer: 0,
          why: bi('Fair play means respecting how others play.', 'निष्पक्ष खेल में दूसरों के प्रदर्शन का सम्मान होता है।'),
        },
      ),
    ],
  },
];

export const CHAPTER_1: Chapter = {
  subject: 'physical',
  number: 1,
  topicId: 'class6.physical.1',
  title: { en: 'Importance of Physical Education and Wellness', hi: 'शारीरिक शिक्षा और आरोग्य का महत्व' },
  sections: [
    { id: 'intro', title: bi('Why we play', 'खेल क्यों'), ref: '1' },
    { id: 'ice-water', title: bi('Ice and Water', 'बर्फ-पानी'), ref: '1' },
    { id: 'sat-kankar', title: bi('Sat Kankar', 'सात कांकर'), ref: '1' },
    { id: 'aerobic', title: bi('Aerobic exercise', 'ऐरोबिक व्यायाम'), ref: '1' },
    { id: 'mimic', title: bi('Copy the leader', 'अनुकरण'), ref: '1' },
    { id: 'number-game', title: bi('The Number Game', 'अंकों का खेल'), ref: '1' },
    { id: 'hoop', title: bi('Hula hoop jump', 'हूला हूप कूद'), ref: '1' },
  ],
  lessons: [...intro, ...iceWater, ...satKankar, ...aerobic, ...mimic, ...numberGame, ...hoop],
};
