/**
 * Class 6 Physical Education, chapter 3: Basic Skills of Kho-Kho (खो-खो के आधारभूत कौशल). Book: Class_6_Books/Physical/fhky103.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `physical-ch3-`. Test: __tests__/lineart/physical/chapter3.test.ts.
 */
import { ground, person, personMoves, thing } from '@/lineart/gen/figures';
import { arrowTo, badge, cone, dot, tag } from '@/lineart/gen/physical/ch123-kit';
import { court, sitterAt, squareX } from '@/lineart/gen/physical/ch3-court';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';

const bi = (en: string, hi: string) => ({ en, hi });
const opt = bi;

/** Facts from the book that the games and the test share. */
export const FACTS = {
  /** Sub-junior court: 14 m by 24 m. */
  court: [14, 24] as const,
  /** Squares along the central lane, and players on the field per team. */
  squares: 8,
  teamOnField: 9,
  /** Three ways of giving kho. */
  khoWays: 3,
  /** Chain formation: 3 in front, 2 in the middle, 3 behind. */
  chain: [3, 2, 3] as const,
  /** Fake-kho game: three real kho and two fake kho make five. */
  realKho: 3,
  fakeKho: 2,
  /** Move-to-safety game: the start and finish lines are 20 m apart. */
  safetyMetres: 20,
  /** Modified shuttle run: two parallel lines of 10 m. */
  shuttleMetres: 10,
  /** Pole shuttle: the team sits 4 m from the pole. */
  poleMetres: 4,
};

/** Side-view runner/chaser pair used in several steps. */
const lessons: Lesson[] = [];

lessons.push({
  id: 'physical-ch3-kho-kho',
  section: 'intro',
  title: bi('What kho-kho is', 'खो-खो क्या है'),
  steps: [
    step(
      'teams',
      bi('Kho-kho is an Indian game. Two teams play. One team tries to get the other team out. The others try to stay safe.', 'खो-खो एक भारतीय खेल है। दो दल खेलते हैं। एक दल विपक्षी को आउट करने की कोशिश करता है। दूसरा बचता है।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'run', look: 'boy', height: 105, move: { at: 0.4, dur: 1.5, translate: [90, 0] } });
        person(d, { at: [180, 196], pose: 'run', look: 'girl', height: 105, move: { at: 0.4, dur: 1.5, translate: [80, 0] } });
        tag(d, [120, 50], 'Chaser', 'अनुधावक', { start: 1.5, size: 14 });
        tag(d, [235, 50], 'Runner', 'धावक', { start: 1.8, size: 14 });
      },
      ['kabaddi', 'competition', 'athlete sportsperson'],
    ),
    step(
      'needs',
      bi('The game needs a quick body, speed, strong legs and team spirit. Players take turns to chase and to defend.', 'खेल में चपलता, तेज़ गति, पैरों की शक्ति और दलीय भाव चाहिए। खिलाड़ी बारी-बारी से पीछा और रक्षा करते हैं।'),
      d => {
        ground(d);
        personMoves(d, { at: [85, 196], poses: ['stand', 'run', 'jump'], every: 0.6, look: 'girl', height: 105 });
        personMoves(d, { at: [235, 196], poses: ['stand', 'wave', 'catch'], every: 0.6, look: 'boy', height: 105 });
        tag(d, [160, 50], 'Speed and team spirit', 'गति और दलीय भाव', { start: 1.2, size: 14 });
      },
      ['fitness', 'exercise'],
    ),
    step(
      'parts',
      bi('Every skill in this unit has four parts: warm-up, the skill, cool-down, and thinking back.', 'इस इकाई के हर कौशल के चार भाग हैं: वार्म-अप, कौशल, कूल-डाउन और मुक्तचिंतन।'),
      d => {
        const names: Array<[string, string]> = [['Warm-up', 'वार्म-अप'], ['Skill', 'कौशल'], ['Cool-down', 'कूल-डाउन'], ['Think back', 'मुक्तचिंतन']];
        names.forEach(([en, hi], i) => {
          const x = 66 + i * 62;
          badge(d, [x, 90], i + 1, { start: i * 0.6 });
          tag(d, [x, 130], en, hi, { start: i * 0.6 + 0.2, size: 12 });
          if (i < 3) arrowTo(d, [x + 16, 90], [x + 46, 90], { start: i * 0.6 + 0.4 });
        });
      },
      ['exercise'],
      {
        question: bi('How many parts does each skill have?', 'हर कौशल के कितने भाग हैं?'),
        options: [opt('4', '4'), opt('2', '2'), opt('3', '3')],
        answer: 0,
        why: bi('Warm-up, skill, cool-down and thinking back.', 'वार्म-अप, कौशल, कूल-डाउन और मुक्तचिंतन।'),
      },
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-court',
  section: 'intro',
  title: bi('The kho-kho court', 'खो-खो का मैदान'),
  steps: [
    step(
      'frame',
      bi('Look from above. The sub-junior court is 24 m long and 14 m wide. A pole stands at each end.', 'ऊपर से देखो। सब जूनियर मैदान 24 मी लंबा और 14 मी चौड़ा होता है। हर सिरे पर एक पोल है।'),
      d => {
        court(d, { frame: true });
      },
      ['competition'],
      {
        question: bi('How wide is the court?', 'मैदान कितना चौड़ा है?'),
        options: [opt('14 m', '14 मी'), opt('24 m', '24 मी'), opt('8 m', '8 मी')],
        answer: 0,
        why: bi('It is 24 m long and 14 m wide.', 'यह 24 मी लंबा और 14 मी चौड़ा है।'),
      },
    ),
    step(
      'lanes',
      bi('A central lane joins the two poles. Cross lanes make 8 squares. One player sits in each square.', 'केंद्रीय रेखा दोनों पोल को जोड़ती है। क्रॉस-लेन से 8 वर्ग बनते हैं। हर वर्ग में एक खिलाड़ी बैठता है।'),
      d => {
        court(d, { sitters: true, names: true });
      },
      ['sideline - english'],
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-sitting',
  section: 'sitting',
  title: bi('Sitting skill (baithak)', 'सिटिंग (बैठक)'),
  steps: [
    step(
      'stance',
      bi('Stance: stand in your own square. Keep your eyes to the front.', 'स्टांस: अपने वर्ग में खड़े हो। नज़र सामने रखो।'),
      d => {
        ground(d);
        person(d, { at: [160, 196], pose: 'stand', look: 'girl', height: 115 });
        d.line([95, 196], [95, 190], { stroke: 3 });
        d.line([225, 196], [225, 190], { stroke: 3 });
        arrowTo(d, [200, 90], [250, 90], { start: 0.8 });
        tag(d, [160, 52], 'Eyes front', 'दृष्टि सामने', { start: 0.8 });
      },
    ),
    step(
      'sit',
      bi('Sit on your toes in the square. Put your palms on the ground. Make a bridge with fingers and thumbs. Lean a little forward.', 'वर्ग में पंजों के बल बैठो। हथेलियाँ भूमि पर रखो। अँगुलियों और अँगूठे से सेतु बनाओ। थोड़ा आगे झुको।'),
      d => {
        ground(d);
        personMoves(d, { at: [130, 196], poses: ['stand', 'squat', 'bend'], every: 0.9, look: 'girl', height: 115 });
        badge(d, [220, 80], 1, { start: 0.2 });
        badge(d, [220, 110], 2, { start: 0.9 });
        badge(d, [220, 140], 3, { start: 1.8 });
        tag(d, [262, 85], 'Stand', 'खड़े', { start: 0.2, size: 12 });
        tag(d, [262, 115], 'Sit', 'बैठो', { start: 0.9, size: 12 });
        tag(d, [262, 145], 'Lean', 'झुको', { start: 1.8, size: 12 });
      },
      ['back', 'foot', 'heel'],
      {
        question: bi('Where should your weight be?', 'शरीर का भार कहाँ रहे?'),
        options: [opt('Balanced on both shoulders and hands', 'दोनों कंधों और हाथों पर संतुलित'), opt('Only on the heels', 'केवल एड़ियों पर'), opt('Only on one hand', 'केवल एक हाथ पर')],
        answer: 0,
        why: bi('The weight is balanced on both shoulders and hands.', 'भार दोनों कंधों और हाथों पर संतुलित रहता है।'),
      },
    ),
    step(
      'where',
      bi('In the game, the sitters sit in the squares along the central lane, on alternate sides.', 'खेल में बैठे खिलाड़ी केंद्रीय रेखा के वर्गों में बारी-बारी से दोनों तरफ बैठते हैं।'),
      d => {
        court(d, { sitters: true });
      },
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-chasing',
  section: 'chasing',
  title: bi('Chasing', 'चेजिंग (पीछा करना)'),
  steps: [
    step(
      'start',
      bi('A chase starts from the sitting position you learned before.', 'पीछा करना बैठने की स्थिति से शुरू होता है, जो हमने पहले सीखी।'),
      d => {
        ground(d);
        personMoves(d, { at: [110, 196], poses: ['squat', 'bend', 'run'], every: 0.9, look: 'boy', height: 115 });
        arrowTo(d, [170, 150], [250, 150], { start: 2 });
      },
      ['sprint'],
    ),
    step(
      'foot',
      bi('Footwork: to go left, move the left foot first. To go right, move the right foot first.', 'पदविन्यास: बाएँ जाने के लिए बायाँ पैर पहले निकालो। दाएँ जाने के लिए दायाँ पैर पहले।'),
      d => {
        dot(d, [160, 150], 9);
        arrowTo(d, [145, 150], [75, 150], { start: 0.4, stroke: 3 });
        arrowTo(d, [175, 150], [245, 150], { start: 1.4, stroke: 3 });
        tag(d, [80, 120], 'Left foot first', 'पहले बायाँ पैर', { start: 0.4, size: 13 });
        tag(d, [240, 120], 'Right foot first', 'पहले दायाँ पैर', { start: 1.4, size: 13 });
      },
      ['foot work'],
      {
        question: bi('To go to the right, which foot moves first?', 'दाएँ जाने के लिए कौन-सा पैर पहले चलता है?'),
        options: [opt('Right foot', 'दायाँ पैर'), opt('Left foot', 'बायाँ पैर')],
        answer: 0,
        why: bi('Right foot first to go right.', 'दाएँ जाने के लिए दायाँ पैर पहले।'),
      },
    ),
    step(
      'run',
      bi('Run with your head up and your body straight. Swing your arms front and back. Keep your eyes on the defender.', 'सिर ऊपर और शरीर सीधा रखकर दौड़ो। भुजाओं को आगे-पीछे घुमाओ। नज़र रक्षक पर रखो।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'run', look: 'boy', height: 115, move: { at: 0.4, dur: 1.5, translate: [60, 0] } });
        person(d, { at: [250, 196], pose: 'stand', look: 'girl', height: 105, facing: 'left' });
        tag(d, [250, 62], 'Defender', 'रक्षक', { start: 0.5, size: 14 });
      },
      ['defender', 'sprint'],
    ),
    step(
      'whistle',
      bi('Game: sit in kho-kho stance. Run on a long whistle. Sit on a short whistle. A wrong sit or stand is a mistake.', 'खेल: खो-खो बैठक में बैठो। लंबी सीटी पर दौड़ो। छोटी सीटी पर बैठो। गलत सीटी पर बैठना या उठना गलत है।'),
      d => {
        thing(d, 'whistle', { at: [90, 100], size: 22 });
        tag(d, [90, 150], 'Long: run', 'लंबी: दौड़ो', { size: 14 });
        thing(d, 'whistle', { at: [230, 100], size: 14, start: 0.8 });
        tag(d, [230, 150], 'Short: sit', 'छोटी: बैठो', { start: 0.8, size: 14 });
      },
      ['whistle'],
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-giving-kho',
  section: 'kho',
  title: bi('Giving "kho"', '"खो" देना'),
  steps: [
    step(
      'touch',
      bi('Touch your teammate on the back and say "kho". The touch and the word must happen together.', 'साथी की पीठ को छूकर "खो" बोलो। छूना और बोलना एक ही समय होना चाहिए।'),
      d => {
        ground(d);
        person(d, { at: [210, 196], pose: 'squat', look: 'boy', height: 100, facing: 'left' });
        person(d, { at: [110, 196], pose: 'push', look: 'girl', height: 110, move: { at: 0.4, dur: 1, translate: [30, 0] } });
        tag(d, [120, 60], '"Kho!"', '"खो!"', { start: 1.4, size: 18 });
      },
      ['coach'],
      {
        question: bi('When do you touch and say "kho"?', 'छूना और "खो" बोलना कब होता है?'),
        options: [opt('At the same time', 'एक ही समय पर'), opt('One after the other', 'एक के बाद एक'), opt('Only say it', 'केवल बोलना')],
        answer: 0,
        why: bi('The touch and the word happen together.', 'छूना और बोलना साथ-साथ होता है।'),
      },
    ),
    step(
      'foot',
      bi('While giving kho, at least one foot must stay behind the cross lane.', '"खो" देते समय कम से कम एक पैर क्रॉस-लेन के पीछे होना चाहिए।'),
      d => {
        d.line([160, 50], [160, 190], { stroke: 3 });
        tag(d, [160, 40], 'Cross lane', 'क्रॉस-लेन', { size: 13 });
        d.path([[100, 140], [140, 140], [140, 156], [100, 156], [100, 140]], { at: 0.3 });
        d.path([[175, 140], [215, 140], [215, 156], [175, 156], [175, 140]], { at: 0.8, dash: true });
        tag(d, [120, 178], 'Foot behind', 'पैर पीछे', { start: 0.5, size: 13 });
        tag(d, [235, 178], 'Over the line', 'रेखा के पार', { start: 1, size: 13 });
      },
      ['foul'],
    ),
    step(
      'ways',
      bi('There are three ways to give kho: normal touch, early kho and late kho.', '"खो" देने के तीन तरीके हैं: सामान्य स्पर्श, अर्ली "खो" और लेट "खो"।'),
      d => {
        const names: Array<[string, string]> = [['Normal touch', 'सामान्य स्पर्श'], ['Early kho', 'अर्ली "खो"'], ['Late kho', 'लेट "खो"']];
        names.forEach(([en, hi], i) => {
          const y = 70 + i * 44;
          badge(d, [60, y], i + 1, { start: i * 0.6 });
          tag(d, [100, y + 5], en, hi, { start: i * 0.6 + 0.2, anchor: 'start', size: 16 });
        });
      },
      ['timing'],
      {
        question: bi('How many ways are there to give kho?', '"खो" देने के कितने तरीके हैं?'),
        options: [opt('3', '3'), opt('2', '2'), opt('4', '4')],
        answer: 0,
        why: bi('Normal touch, early kho and late kho.', 'सामान्य स्पर्श, अर्ली "खो" और लेट "खो"।'),
      },
    ),
    step(
      'guess',
      bi('Watch your teammates. Guess who will give you kho, so you stand up fast.', 'साथियों पर ध्यान दो। अनुमान लगाओ कि "खो" कौन देगा, ताकि जल्दी उठ सको।'),
      d => {
        court(d, { sitters: true });
        arrowTo(d, [sitterAt(2)[0] + 6, sitterAt(2)[1] + 6], [sitterAt(3)[0] - 6, sitterAt(3)[1] - 4], { start: 0.6 });
        tag(d, [160, 190], 'Who gives kho?', '"खो" कौन देगा?', { start: 1, size: 14 });
      },
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-straight-run',
  section: 'straight',
  title: bi('Running in a straight line', 'सीधी रेखा में दौड़ना'),
  steps: [
    step(
      'form',
      bi('Good running form: chest and head straight, body upright. Keep your arms straight, level with the ground.', 'दौड़ने का उचित स्वरूप: छाती और सिर सीधे, शरीर उन्नत। हाथों की गति सीधी और मैदान के समानांतर।'),
      d => {
        ground(d);
        personMoves(d, { at: [160, 196], poses: ['run', 'walk', 'run'], every: 0.5, look: 'girl', height: 115 });
        tag(d, [160, 50], 'Head and chest straight', 'सिर और छाती सीधे', { start: 0.6, size: 14 });
      },
      ['sprint', 'track'],
      {
        question: bi('How do you keep your head and chest?', 'सिर और छाती कैसे रखो?'),
        options: [opt('Straight', 'सीधे'), opt('Bent down', 'झुके हुए')],
        answer: 0,
        why: bi('A straight body helps you run fast.', 'सीधा शरीर तेज़ दौड़ने में मदद करता है।'),
      },
    ),
    step(
      'cones',
      bi('Place cones to make a running path. Keep your eyes on the end point to stay in a straight line.', 'शंकु रखकर धावनपथ बनाओ। सीधी रेखा में रहने के लिए नज़र अंतिम बिंदु पर रखो।'),
      d => {
        for (let i = 0; i < 5; i++) {
          cone(d, [60 + i * 50, 80], 7, { start: i * 0.2 });
          cone(d, [60 + i * 50, 160], 7, { start: i * 0.2 });
        }
        arrowTo(d, [40, 120], [280, 120], { start: 1, stroke: 3 });
        tag(d, [160, 195], 'Eyes on the end', 'नज़र अंत पर', { start: 1.4, size: 14 });
      },
    ),
    step(
      'shuttle',
      bi('Shuttle run: two lines 10 m long. Sit in stance. On the whistle run to the end line and come back.', 'शटल रन: 10 मी की दो रेखाएँ। बैठक में बैठो। सीटी पर अंतिम रेखा तक दौड़ो और लौटो।'),
      d => {
        d.line([40, 100], [280, 100], { stroke: 2.5 });
        d.line([40, 140], [280, 140], { stroke: 2.5 });
        tag(d, [160, 170], '10 m', '10 मी', { size: 14 });
        arrowTo(d, [60, 120], [260, 120], { start: 0.5 });
        arrowTo(d, [260, 128], [60, 128], { start: 1.5 });
        tag(d, [160, 70], 'Go and return', 'जाओ और लौटो', { start: 1.8, size: 14 });
      },
      ['race', 'whistle'],
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-dodging',
  section: 'dodging',
  title: bi('Dodging (chakma dena)', 'डॉजिंग (चकमा देना)'),
  steps: [
    step(
      'what',
      bi('Dodging is a skill for the runner. Quick steps and agility help you escape the chaser.', 'चकमा देना रक्षक (धावक) का कौशल है। तेज़ कदम और चपलता से अनुधावक से बचते हैं।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'run', look: 'boy', height: 110, move: { at: 0.4, dur: 1.5, translate: [40, 0] } });
        person(d, { at: [250, 196], pose: 'run', look: 'girl', height: 110, facing: 'left', move: { at: 0.4, dur: 1.5, translate: [-40, 0] } });
        tag(d, [95, 62], 'Runner', 'धावक', { size: 14 });
        tag(d, [250, 62], 'Chaser', 'अनुधावक', { size: 14 });
      },
      ['defender', 'sprint'],
    ),
    step(
      'lean',
      bi('Lean: bend your body one way, then run the other way. The chaser is fooled and you find a safe path.', 'झुकाव: शरीर एक दिशा में झुकाओ, दूसरी दिशा में दौड़ो। अनुधावक भ्रमित होता है और तुम सुरक्षित रास्ता पाते हो।'),
      d => {
        dot(d, [160, 160], 9);
        arrowTo(d, [150, 150], [100, 100], { start: 0.4, dash: true });
        arrowTo(d, [170, 150], [225, 100], { start: 1.3, stroke: 3 });
        tag(d, [95, 85], 'Lean here', 'यहाँ झुको', { start: 0.4, size: 13 });
        tag(d, [235, 85], 'Run here', 'यहाँ दौड़ो', { start: 1.3, size: 13 });
      },
    ),
    step(
      'pivot',
      bi('Pivot: turn fast on your toes or heel. The chaser cannot guess where you will go next.', 'पिवॉट: पंजे या एड़ी पर तेज़ी से मुड़ो। अनुधावक नहीं जान पाता कि तुम आगे कहाँ जाओगे।'),
      d => {
        d.circle([160, 130], 6);
        d.path([[160, 190], [160, 140]], { stroke: 3, at: 0.2 });
        arrowTo(d, [160, 128], [230, 96], { start: 1 });
        tag(d, [160, 205], 'Fast turn', 'तेज़ मोड़', { start: 0.5, size: 14 });
      },
      ['heel', 'timing'],
    ),
    step(
      'speed',
      bi('Change speed: the chaser follows at the same speed, then suddenly goes faster or slower to catch the runner.', 'गति बदलना: अनुधावक समान गति से पीछा करता है, फिर अचानक तेज़ या धीमा होकर धावक को पकड़ता है।'),
      d => {
        ground(d);
        person(d, { at: [200, 196], pose: 'run', look: 'boy', height: 105, move: { at: 0.4, dur: 2, translate: [60, 0] } });
        personMoves(d, { at: [80, 196], poses: ['walk', 'run'], every: 1, look: 'girl', height: 105 });
        tag(d, [80, 62], 'Chaser', 'अनुधावक', { size: 14 });
        tag(d, [240, 62], 'Runner', 'धावक', { size: 14 });
      },
      ['sprint', 'timing'],
      {
        question: bi('How does a chaser catch a runner by speed?', 'गति से अनुधावक धावक को कैसे पकड़ता है?'),
        options: [opt('Suddenly goes faster or slower', 'अचानक तेज़ या धीमा होकर'), opt('Always runs slowly', 'हमेशा धीमा दौड़कर')],
        answer: 0,
        why: bi('A sudden change of speed surprises the runner.', 'गति में अचानक बदलाव धावक को चौंका देता है।'),
      },
    ),
    step(
      'safety',
      bi('Game: mark a start line and a finish line 20 m apart. Runners must reach the finish without being out. Each runner who arrives scores a point.', 'खेल: 20 मी पर प्रारंभिक और अंतिम रेखा बनाओ। धावक आउट हुए बिना अंतिम रेखा तक पहुँचें। हर पहुँचने वाले का एक अंक।'),
      d => {
        d.line([50, 70], [50, 160], { stroke: 3 });
        d.line([270, 70], [270, 160], { stroke: 3 });
        tag(d, [160, 185], '20 m', '20 मी', { size: 14 });
        dot(d, [60, 115], 7);
        dot(d, [160, 115], 7, { stroke: 3 });
        arrowTo(d, [75, 115], [250, 115], { start: 0.6 });
        tag(d, [50, 55], 'Start', 'शुरू', { size: 13 });
        tag(d, [270, 55], 'Finish', 'अंतिम', { size: 13 });
        tag(d, [160, 95], 'Chaser', 'अनुधावक', { size: 12 });
      },
      ['score', 'race'],
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-zigzag',
  section: 'zigzag',
  title: bi('Zig-zag running', 'जिग-जैग दौड़'),
  steps: [
    step(
      'two',
      bi('Kho-kho uses two kinds of zig-zag run: a straight one and a slanting one.', 'खो-खो में दो प्रकार की जिग-जैग दौड़ होती है: एक सीधी और दूसरी तिरछी।'),
      d => {
        const xs = [60, 100, 140];
        xs.forEach((x, i) => cone(d, [x, i % 2 ? 150 : 80], 6));
        d.path([[50, 115], [100, 85], [140, 145], [190, 100]], { at: 0.3 });
        tag(d, [160, 190], 'Zig-zag path', 'जिग-जैग रास्ता', { start: 1, size: 14 });
      },
    ),
    step(
      'slow',
      bi('Start slowly. Walk, then jog the zig-zag. Watch your turns and where you put your feet.', 'धीरे शुरू करो। चलो, फिर जिग-जैग में दौड़ो। मोड़ और पैर रखने पर ध्यान दो।'),
      d => {
        const pts: Array<[number, number]> = [[60, 80], [110, 150], [160, 80], [210, 150], [260, 80]];
        pts.forEach(p => cone(d, p, 7));
        arrowTo(d, [60, 100], [100, 135], { start: 0.4 });
        arrowTo(d, [120, 135], [150, 100], { start: 0.9 });
        arrowTo(d, [170, 100], [200, 135], { start: 1.4 });
      },
      ['timing'],
    ),
    step(
      'fast',
      bi('Then go faster, but stay in control. Keep your feet together and turn quickly around each cone.', 'फिर तेज़ दौड़ो, पर नियंत्रण रखो। हर शंकु पर तेज़ी से मुड़ो।'),
      d => {
        ground(d);
        personMoves(d, { at: [130, 196], poses: ['walk', 'run'], every: 1, look: 'girl', height: 115 });
        tag(d, [220, 100], 'Slow, then fast', 'धीमे, फिर तेज़', { start: 0.3, size: 14 });
      },
      ['sprint'],
      {
        question: bi('How do you start the zig-zag run?', 'जिग-जैग दौड़ कैसे शुरू करते हो?'),
        options: [opt('Slowly', 'धीरे'), opt('As fast as possible', 'जितना हो सके तेज़')],
        answer: 0,
        why: bi('Start slowly, then speed up in control.', 'धीरे शुरू करो, फिर नियंत्रण में गति बढ़ाओ।'),
      },
    ),
    step(
      'signal',
      bi('The teacher can show a random sign. React at once and change direction.', 'शिक्षक यादृच्छिक संकेत दे सकते हैं। तुरंत प्रतिक्रिया करो और दिशा बदलो।'),
      d => {
        person(d, { at: [90, 196], pose: 'point', look: 'adult', height: 115 });
        ground(d);
        arrowTo(d, [150, 120], [230, 80], { start: 1 });
        arrowTo(d, [150, 130], [230, 160], { start: 1.6, dash: true });
        tag(d, [235, 120], '?', '?', { start: 1, size: 22 });
      },
      ['coach', 'timing'],
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-pole-turn',
  section: 'pole',
  title: bi('Pole turn', 'पोल टर्न (स्तंभ पर घूमना)'),
  steps: [
    step(
      'why',
      bi('A pole turn is a quick turn on the pole. Chasers use it to touch or get the runners out.', 'पोल पर घूमना तेज़ मुड़ने का कौशल है। अनुधावक इससे धावकों को छूकर आउट करते हैं।'),
      d => {
        d.circle([160, 115], 7, { stroke: 3 });
        d.path([[80, 175], [120, 155], [147, 125]], { at: 0.3, stroke: 3 });
        d.path([[170, 105], [190, 85], [225, 70]], { at: 1, stroke: 3 });
        tag(d, [160, 150], 'Pole', 'पोल', { size: 14 });
      },
    ),
    step(
      'approach',
      bi('Reach the pole in control and balanced. Run, and keep your eyes on the pole when you turn.', 'पोल के पास नियंत्रित और संतुलित पहुँचो। दौड़ो और मुड़ते समय नज़र पोल पर रखो।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'run', look: 'boy', height: 110, move: { at: 0.4, dur: 1.4, translate: [70, 0] } });
        thing(d, 'pole', { at: [250, 196], size: 10 });
        tag(d, [250, 70], 'Pole', 'पोल', { size: 14 });
      },
      ['sprint'],
    ),
    step(
      'turn',
      bi('Plant the foot near the pole. Pivot on it. Swing the other foot round, away from the pole, towards the new direction.', 'पोल के पास वाला पैर रखो। उस पर घूमो। दूसरे पैर को पोल से दूर रखकर मुड़ने की दिशा में घुमाओ।'),
      d => {
        d.circle([160, 115], 7, { stroke: 3 });
        d.path([[95, 160], [125, 150], [145, 125]], { at: 0.3, stroke: 3 });
        d.path([[175, 105], [200, 85], [235, 80]], { at: 1.2, stroke: 3 });
        arrowTo(d, [150, 105], [190, 95], { start: 0.8 });
        badge(d, [100, 130], 1, { start: 0.3 });
        badge(d, [160, 160], 2, { start: 0.8 });
        badge(d, [225, 105], 3, { start: 1.2 });
      },
      ['foot work', 'heel'],
    ),
    step(
      'push',
      bi('As you turn with the flow, push on the pole the opposite way.', 'जैसे ही तुम प्रवाह की दिशा में मुड़ो, पोल पर उसके विपरीत धक्का लगाओ।'),
      d => {
        d.circle([160, 115], 7, { stroke: 3 });
        arrowTo(d, [120, 115], [150, 115], { start: 0.3, stroke: 3 });
        arrowTo(d, [200, 80], [230, 100], { start: 1 });
        tag(d, [110, 140], 'Push', 'धक्का', { start: 0.3, size: 14 });
        tag(d, [235, 75], 'Turn', 'घूमो', { start: 1, size: 14 });
      },
      ['dive'],
      {
        question: bi('What do you do on the pole while turning?', 'घूमते समय पोल पर क्या करते हो?'),
        options: [opt('Push it the opposite way', 'विपरीत दिशा में धक्का'), opt('Let go and stop', 'छोड़कर रुकना')],
        answer: 0,
        why: bi('The push helps the turn.', 'धक्का घूमने में मदद करता है।'),
      },
    ),
    step(
      'shuttle',
      bi('Pole shuttle game: sit 4 m from the pole. Run to the pole, go round, come back and give kho to the next player.', 'पोल शटल दौड़: पोल से 4 मी दूर बैठो। पोल तक दौड़ो, चक्र लगाओ, लौटकर अगले को "खो" दो।'),
      d => {
        thing(d, 'pole', { at: [260, 150], size: 8 });
        dot(d, [100, 150], 6);
        dot(d, [75, 150], 6);
        dot(d, [50, 150], 6);
        arrowTo(d, [110, 140], [240, 140], { start: 0.6 });
        arrowTo(d, [240, 160], [110, 160], { start: 1.3 });
        tag(d, [180, 190], '4 m', '4 मी', { size: 14 });
      },
      ['relay race', 'timing'],
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-pole-dive',
  section: 'dive',
  title: bi('Pole dive', 'पोल डाइव'),
  steps: [
    step(
      'approach',
      bi('Run fast to the pole, then keep a steady and safe speed as you get close.', 'पोल की ओर तेज़ दौड़ो। पास पहुँचकर गति नियमित और सुरक्षित रखो।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'run', look: 'boy', height: 110, move: { at: 0.4, dur: 1.5, translate: [90, 0] } });
        thing(d, 'pole', { at: [255, 196], size: 10 });
        tag(d, [255, 70], 'Pole', 'पोल', { size: 14 });
      },
      ['dive', 'sprint'],
    ),
    step(
      'left',
      bi('Dive on the left side: left foot beside the pole, right hand holds the pole. Lean low towards the dive.', 'बाएँ ओर से डाइव: बायाँ पंजा पोल के बगल में, दाएँ हाथ से पोल पकड़ो। डाइव की ओर नीचे झुको।'),
      d => {
        ground(d);
        thing(d, 'pole', { at: [210, 196], size: 10 });
        personMoves(d, { at: [140, 196], poses: ['run', 'bend'], every: 0.9, look: 'girl', height: 105 });
        tag(d, [100, 60], 'Left foot by pole', 'बायाँ पंजा पोल पर', { start: 0.3, size: 13 });
        tag(d, [230, 60], 'Right hand holds', 'दायाँ हाथ पकड़े', { start: 0.9, size: 13 });
      },
      ['dive', 'foot'],
    ),
    step(
      'right',
      bi('Diving on the right side is the opposite: right foot beside the pole, left hand holds the pole.', 'दाएँ ओर से डाइव उल्टा है: दायाँ पैर पोल के बगल में, बाएँ हाथ से पोल पकड़ो।'),
      d => {
        d.circle([160, 115], 7, { stroke: 3 });
        d.text([100, 70], { en: 'Left side', hi: 'बायाँ ओर' }, { size: 14 });
        d.text([220, 70], { en: 'Right side', hi: 'दायाँ ओर' }, { size: 14, at: 0.8 });
        arrowTo(d, [130, 150], [148, 125], { start: 0.3 });
        arrowTo(d, [190, 150], [172, 125], { start: 0.8 });
        tag(d, [105, 175], 'Left foot, right hand', 'बायाँ पैर, दायाँ हाथ', { size: 12, start: 0.3 });
        tag(d, [225, 195], 'Right foot, left hand', 'दायाँ पैर, बायाँ हाथ', { size: 12, start: 0.8 });
      },
      ['hip'],
      {
        question: bi('Diving on the right: which hand holds the pole?', 'दाएँ ओर डाइव में कौन-सा हाथ पोल पकड़ता है?'),
        options: [opt('Left hand', 'बायाँ हाथ'), opt('Right hand', 'दायाँ हाथ')],
        answer: 0,
        why: bi('Right foot by the pole, left hand on the pole.', 'दायाँ पैर पोल के पास, बायाँ हाथ पोल पर।'),
      },
    ),
    step(
      'out',
      bi('As the dive ends, push off the pole with your outer foot and both hands. Swing the outer foot round to come out.', 'डाइव पूरी होते समय बाहरी पैर और दोनों हाथों से पोल को धक्का दो। बाहर निकलने के लिए बाहरी पैर घुमाओ।'),
      d => {
        d.circle([160, 115], 7, { stroke: 3 });
        arrowTo(d, [135, 135], [152, 122], { start: 0.3, stroke: 3 });
        d.path([[175, 125], [210, 140], [240, 120]], { at: 1, stroke: 3 });
        tag(d, [120, 165], 'Push', 'धक्का', { size: 14, start: 0.3 });
        tag(d, [240, 160], 'Come out', 'बाहर निकलो', { size: 14, start: 1.2 });
      },
    ),
    step(
      'safe',
      bi('Stay safe. Do not hit your head or feet on the pole. Use careful footwork.', 'सुरक्षित रहो। सिर या पैर को पोल से मत टकराने दो। पदविन्यास सावधानी से करो।'),
      d => {
        thing(d, 'pole', { at: [160, 170], size: 12 });
        d.circle([160, 85], 20, { dash: true });
        d.line([145, 70], [175, 100], { stroke: 4 });
        d.line([175, 70], [145, 100], { stroke: 4 });
        tag(d, [160, 195], 'Mind your head', 'सिर बचाओ', { size: 14 });
      },
      ['foul'],
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-covering',
  section: 'covering',
  title: bi('Covering chase', 'कवरिंग चेज'),
  steps: [
    step(
      'idea',
      bi('Covering helps chasers keep a good distance and work together to chase the runner well.', 'कवरिंग से अनुधावक उचित दूरी रखते हैं और मिलकर धावक का प्रभावी ढंग से पीछा करते हैं।'),
      d => {
        dot(d, [90, 150], 7);
        dot(d, [90, 90], 7);
        dot(d, [250, 120], 7, { stroke: 3 });
        arrowTo(d, [105, 145], [230, 125], { start: 0.5 });
        arrowTo(d, [105, 95], [230, 115], { start: 1 });
        tag(d, [250, 150], 'Runner', 'धावक', { size: 14 });
        tag(d, [90, 180], 'Chasers', 'अनुधावक', { size: 14 });
      },
      ['defender'],
    ),
    step(
      'move',
      bi('The chaser walks straight to the runner. At a chance, he dashes straight, left or right.', 'अनुधावक सीधे धावक की ओर चलता है। अवसर मिलते ही तेज़ी से सीधे, बाएँ या दाएँ लपकता है।'),
      d => {
        dot(d, [70, 130], 7);
        dot(d, [250, 130], 7, { stroke: 3 });
        arrowTo(d, [85, 130], [170, 130], { start: 0.4 });
        arrowTo(d, [180, 125], [235, 90], { start: 1.1, dash: true });
        arrowTo(d, [180, 130], [235, 130], { start: 1.4 });
        arrowTo(d, [180, 135], [235, 170], { start: 1.7, dash: true });
        tag(d, [70, 160], 'Chaser', 'अनुधावक', { size: 13 });
        tag(d, [250, 195], 'Runner', 'धावक', { size: 13 });
      },
    ),
    step(
      'relay',
      bi('Relay: get kho, walk 3 steps on the cross lane, attack left, touch the cone at 45 degrees, then return to give kho.', 'रिले: "खो" मिलने पर क्रॉस लाइन में 3 कदम चलो, बाएँ आक्रमण करो, 45° पर रखे शंकु को छुओ, लौटकर "खो" दो।'),
      d => {
        court(d, { sitters: false });
        cone(d, [130, 80], 7, { start: 0.3 });
        d.path([[squareX(2), 115], [squareX(2), 100], [130, 85]], { at: 0.5, stroke: 3 });
        arrowTo(d, [128, 88], [squareX(3) - 2, 100], { start: 1.2, dash: true });
        tag(d, [130, 62], '45°', '45°', { size: 14, start: 0.3 });
      },
      ['relay race', 'toss'],
    ),
    step(
      'hands',
      bi('When you get kho, both your hands must be outside the central lane.', '"खो" मिलते समय अनुधावक के दोनों हाथ केंद्रीय रेखा से बाहर होने चाहिए।'),
      d => {
        d.line([40, 115], [280, 115], { stroke: 3 });
        tag(d, [160, 140], 'Central lane', 'केंद्रीय रेखा', { size: 14 });
        d.circle([110, 85], 8);
        d.circle([210, 85], 8, { at: 0.4 });
        tag(d, [160, 60], 'Hands outside', 'हाथ बाहर', { start: 0.8, size: 14 });
      },
      ['foul'],
      {
        question: bi('When you get kho, where are your hands?', '"खो" मिलते समय हाथ कहाँ होने चाहिए?'),
        options: [opt('Outside the central lane', 'केंद्रीय रेखा से बाहर'), opt('On the central lane', 'केंद्रीय रेखा पर')],
        answer: 0,
        why: bi('Both hands stay outside the central lane.', 'दोनों हाथ केंद्रीय रेखा से बाहर रहते हैं।'),
      },
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-chain-kho',
  section: 'chain',
  title: bi('Chain kho', 'चेन "खो"'),
  steps: [
    step(
      'idea',
      bi('In a chain, the chasers block the runner so the runner is held to one side and cannot cross the central lane.', 'चेन में अनुधावक मिलकर रुकावट बनाते हैं, ताकि धावक एक दिशा में सीमित रहे और केंद्रीय रेखा पार न कर सके।'),
      d => {
        d.line([40, 120], [280, 120], { stroke: 3 });
        [80, 120, 160, 200].forEach((x, i) => dot(d, [x, 100], 7, { start: i * 0.2 }));
        dot(d, [260, 90], 7, { stroke: 3, start: 1 });
        arrowTo(d, [245, 90], [215, 90], { start: 1.4, dash: true });
        tag(d, [160, 150], 'Central lane', 'केंद्रीय रेखा', { size: 13 });
      },
      ['defender'],
    ),
    step(
      'place',
      bi('Know your own place in the chain. Your place depends on the order you stand in at the start of the match.', 'चेन में अपना स्थान जानो। स्थान मैच की शुरुआत में खड़े होने के क्रम से तय होता है।'),
      d => {
        for (let i = 0; i < 5; i++) {
          dot(d, [70 + i * 45, 120], 8, { start: i * 0.3 });
          badge(d, [70 + i * 45, 80], i + 1, { start: i * 0.3 });
        }
      },
    ),
    step(
      'unit',
      bi('Move forward together as one unit. Practise slowly first. Use hand signs and calls to start and to change place.', 'एक इकाई की तरह साथ आगे बढ़ो। पहले धीमे अभ्यास करो। शुरू करने और स्थान बदलने के लिए हाथ और आवाज़ के संकेत लो।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'point', look: 'adult', height: 110 });
        arrowTo(d, [150, 120], [250, 120], { start: 0.5, stroke: 3 });
        tag(d, [200, 90], 'Together', 'साथ-साथ', { start: 0.5, size: 14 });
      },
      ['team', 'timing'],
    ),
    step(
      'three',
      bi('3-2-3 chain: three chasers in front, two in the middle, three behind. It makes a strong guard.', '3-2-3 चेन: आगे तीन, बीच में दो और पीछे तीन अनुधावक। इससे मज़बूत रक्षा बनती है।'),
      d => {
        const rows: Array<[number, number]> = [[3, 80], [2, 140], [3, 200]];
        rows.forEach(([n, x], r) => {
          for (let i = 0; i < n; i++) {
            const y = 120 + (i - (n - 1) / 2) * 38;
            dot(d, [x, y], 8, { start: r * 0.5 + i * 0.1 });
          }
        });
        tag(d, [80, 195], '3', '3', { size: 16 });
        tag(d, [140, 195], '2', '2', { size: 16 });
        tag(d, [200, 195], '3', '3', { size: 16 });
        arrowTo(d, [220, 120], [270, 120], { start: 1.8 });
      },
      ['team'],
      {
        question: bi('How many chasers stand in the middle of a 3-2-3 chain?', '3-2-3 चेन में बीच में कितने अनुधावक होते हैं?'),
        options: [opt('2', '2'), opt('3', '3'), opt('8', '8')],
        answer: 0,
        why: bi('3 in front, 2 in the middle, 3 behind.', 'आगे 3, बीच में 2, पीछे 3।'),
      },
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-fake-kho',
  section: 'fake',
  title: bi('Fake "kho"', 'फेक "खो"'),
  steps: [
    step(
      'idea',
      bi('A fake kho is a trick. It misleads the runner and gives you a chance to get the runner out.', 'फेक "खो" एक चाल है। यह धावकों को गुमराह करती है और उन्हें आउट करने का अवसर देती है।'),
      d => {
        court(d, { sitters: true });
        arrowTo(d, [sitterAt(3)[0], sitterAt(3)[1] + 8], [sitterAt(3)[0] + 18, 150], { start: 0.5, dash: true });
        tag(d, [160, 190], 'A trick to mislead', 'गुमराह करने की चाल', { start: 0.8, size: 14 });
      },
      ['defender', 'timing'],
    ),
    step(
      'time',
      bi('Timing and surprise matter. Fit the fake kho into the game so play does not stop.', 'समय और अप्रत्याशितता महत्वपूर्ण हैं। फेक "खो" खेल में ऐसे लगाओ कि खेल रुके नहीं।'),
      d => {
        ground(d);
        personMoves(d, { at: [100, 196], poses: ['squat', 'push', 'run'], every: 0.6, look: 'boy', height: 105 });
        tag(d, [225, 100], 'Surprise!', 'चौंकाओ!', { start: 1.5, size: 18 });
      },
      ['timing'],
      {
        question: bi('What makes a fake kho work?', 'फेक "खो" को क्या सफल बनाता है?'),
        options: [opt('Timing and surprise', 'समय और अप्रत्याशितता'), opt('Shouting loudly', 'ज़ोर से चिल्लाना')],
        answer: 0,
        why: bi('The runner must not guess it.', 'धावक को अनुमान नहीं लगना चाहिए।'),
      },
    ),
    step(
      'game',
      bi('Game "Emperor of fake kho": a team gives 3 real kho and 2 fake kho, then shouts "Pancham". The first team to finish wins.', 'खेल "फेक खो के सम्राट": दल 3 असली और 2 फेक "खो" देकर "पंचम" बोलता है। पहले पूरा करने वाला दल जीतता है।'),
      d => {
        for (let i = 0; i < 5; i++) {
          const real = i !== 1 && i !== 3;
          d.circle([60 + i * 50, 110], 14, { stroke: real ? 3 : 1.5, dash: !real, at: i * 0.4 });
          tag(d, [60 + i * 50, 150], real ? 'Real' : 'Fake', real ? 'असली' : 'फेक', { size: 12, start: i * 0.4 });
        }
        tag(d, [160, 190], '3 + 2 = 5', '3 + 2 = 5', { size: 16, start: 2 });
      },
      ['win', 'score'],
    ),
  ],
});

lessons.push({
  id: 'physical-ch3-toe-tap',
  section: 'toe',
  title: bi('Toe-tapping', 'टो-टैपिंग (पंजों को छूना)'),
  steps: [
    step(
      'ready',
      bi('Sit ready. Watch the runner\'s speed and direction. Guess the next step.', 'तैयार बैठो। धावक की गति और दिशा पर ध्यान दो। उसके अगले कदम का अनुमान लगाओ।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'squat', look: 'boy', height: 100 });
        person(d, { at: [225, 196], pose: 'run', look: 'girl', height: 110, facing: 'left', move: { at: 0.4, dur: 1.2, translate: [-40, 0] } });
        tag(d, [225, 60], 'Runner', 'धावक', { size: 14 });
      },
      ['timing'],
    ),
    step(
      'reach',
      bi('As the runner comes close, stretch one hand out and tap the runner\'s toes.', 'जैसे धावक पास आए, एक हाथ बढ़ाकर धावक के पैर के पंजों को छुओ।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'squat', look: 'boy', height: 100 });
        person(d, { at: [160, 196], pose: 'run', look: 'girl', height: 110, facing: 'left' });
        arrowTo(d, [130, 175], [155, 186], { start: 0.6 });
        tag(d, [160, 62], 'Tap the toes', 'पंजे छुओ', { start: 0.6, size: 14 });
      },
      ['foot', 'timing'],
    ),
    step(
      'cones',
      bi('Cone game: three cones sit 1 m from the line. Run to the cone you are told, and touch it without crossing the line.', 'शंकु पकड़ना: तीन शंकु रेखा से 1 मी पर हैं। बताए शंकु तक दौड़ो और रेखा पार किए बिना छुओ।'),
      d => {
        d.line([40, 120], [280, 120], { stroke: 3, dash: true });
        tag(d, [160, 142], 'Do not cross', 'रेखा पार न करें', { size: 13 });
        [90, 160, 230].forEach((x, i) => cone(d, [x, 105], 8, { start: i * 0.3 }));
        d.line([40, 185], [280, 185], { stroke: 2.5 });
        tag(d, [100, 205], 'Start', 'शुरू', { size: 12 });
        arrowTo(d, [60, 180], [60, 135], { start: 1 });
      },
      ['race'],
      {
        question: bi('What must you not do in the cone game?', 'शंकु वाले खेल में क्या नहीं करना है?'),
        options: [opt('Cross the restricted line', 'प्रतिबंधित रेखा पार करना'), opt('Touch the cone', 'शंकु छूना')],
        answer: 0,
        why: bi('You touch the cone without crossing the line.', 'रेखा पार किए बिना शंकु छूना है।'),
      },
    ),
  ],
});

export const CHAPTER_3: Chapter = {
  subject: 'physical',
  number: 3,
  topicId: 'class6.physical.3',
  title: { en: 'Basic Skills of Kho-Kho', hi: 'खो-खो के आधारभूत कौशल' },
  sections: [
    { id: 'intro', title: bi('Kho-kho and its court', 'खो-खो और उसका मैदान'), ref: '3' },
    { id: 'sitting', title: bi('Sitting', 'सिटिंग (बैठक)'), ref: '3' },
    { id: 'chasing', title: bi('Chasing', 'चेजिंग'), ref: '3' },
    { id: 'kho', title: bi('Giving kho', '"खो" देना'), ref: '3' },
    { id: 'straight', title: bi('Straight run', 'सीधी रेखा में दौड़ना'), ref: '3' },
    { id: 'dodging', title: bi('Dodging', 'डॉजिंग'), ref: '3' },
    { id: 'zigzag', title: bi('Zig-zag run', 'जिग-जैग दौड़'), ref: '3' },
    { id: 'pole', title: bi('Pole turn', 'पोल टर्न'), ref: '3' },
    { id: 'dive', title: bi('Pole dive', 'पोल डाइव'), ref: '3' },
    { id: 'covering', title: bi('Covering chase', 'कवरिंग चेज'), ref: '3' },
    { id: 'chain', title: bi('Chain kho', 'चेन "खो"'), ref: '3' },
    { id: 'fake', title: bi('Fake kho', 'फेक "खो"'), ref: '3' },
    { id: 'toe', title: bi('Toe-tapping', 'टो-टैपिंग'), ref: '3' },
  ],
  lessons,
};
