/**
 * Picture lessons for Class 5 Arts, chapter 6: Create a Scene (दृश्य की परिकल्पना). Book: Bansuri, eebu106.pdf /
 * ehbu106.pdf. Lesson ids start with `c5-arts-ch6-`. Test: __tests__/lineart/class5/arts/chapter6.test.ts.
 *
 * Book order: the Theatre unit opens with notes for the teacher (skipped) and Vidushaka's welcome; then what a scene is,
 * stage dos and don'ts (stage etiquette), and building a scene that answers Where (set, props, costumes, a vegetable
 * market, Activity 6.1 Guess Where), When (time period and time of day, Activity 6.2 Time it Right) and Who (showing a
 * character's nature), ending with Activity 6.3 The Actual Scene.
 *
 * Never assumes the child can hear: 'speak clearly and loudly' becomes 'sign and act clearly and big, so the last row can
 * see'; sellers 'calling out' prices hold up price cards; dialogue is shown as written speech bubbles; the advanced level
 * of Guess Where is 'without any words, spoken or signed'.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  audience,
  backOfHead,
  box,
  bubble,
  cap,
  card,
  chair,
  crown,
  cross,
  faceOn,
  files,
  headOf,
  label,
  laptop,
  panel,
  spaceHelmet,
  stage,
  tick,
  vidushaka,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** Children of the child's age from old Indian stories, named by Vidushaka (page 54). */
export const YOUNG_HEROES = [cap('Nachiketa', 'नचिकेता'), cap('Dhruva', 'ध्रुव'), cap('Lava', 'लव'), cap('Kusha', 'कुश')] as const;

/** What a scene does (page 55). */
export const SCENE_TRAITS = [cap('Story moves on', 'कहानी आगे बढ़े'), cap('Place and time', 'स्थान और समय'), cap('Something dramatic', 'कुछ नाटकीय')] as const;

/** Stage etiquette (page 56): three things to do and three not to do. 'Speak clearly' is shown as sign and act clearly. */
export const STAGE_DOS = [cap('Sign and act clearly', 'साफ़ संकेत और अभिनय करो'), cap('Stay in character', 'भूमिका में बने रहो'), cap('Respect fellow actors', 'सह-कलाकारों का सम्मान करो')] as const;
export const STAGE_DONTS = [cap('Turn your back to the audience', 'दर्शकों की ओर पीठ करना'), cap('Chat backstage', 'नेपथ्य में बातें करना'), cap('Block other actors', 'दूसरों को ढकना')] as const;

/** The three questions every scene answers for the audience (page 57). */
export const SCENE_QUESTIONS = [cap('Where?', 'कहाँ?'), cap('When?', 'कब?'), cap('Who?', 'कौन?')] as const;

/** Set and props that show a place (page 57). */
export const PLACE_SETS = [
  { place: cap('House', 'घर'), set: cap('Chairs and a centre table', 'कुर्सियाँ और बीच में मेज़') },
  { place: cap('Office', 'कार्यालय'), set: cap('Tables with files and laptops', 'फ़ाइलों और लैपटॉप वाली मेज़ें') },
  { place: cap('Vegetable market', 'सब्ज़ी बाज़ार'), set: cap('Sellers on mats with baskets', 'चटाई पर टोकरियों के साथ विक्रेता') },
] as const;

/** Group size for Activity 6.1 Guess Where (page 58). */
export const GROUP_SIZE = [6, 7] as const;

/** The two levels of time in a scene (page 59). */
export const TIME_PERIODS = [cap('Long ago', 'ऐतिहासिक'), cap('Today', 'वर्तमान'), cap('Future', 'भविष्य')] as const;
export const TIMES_OF_DAY = [cap('Morning', 'प्रातःकाल'), cap('Evening', 'संध्याकाल'), cap('Night', 'रात्रिकाल')] as const;

const SECTIONS: Section[] = [
  { id: 'welcome', title: cap('Vidushaka welcomes you', 'विदूषक का स्वागत'), ref: '6' },
  { id: 'scene', title: cap('What is a scene?', 'दृश्य क्या है?'), ref: '6' },
  { id: 'stage', title: cap('Stage etiquette', 'मंच शिष्टाचार'), ref: '6' },
  { id: 'where', title: cap('Where: establishing place', 'कहाँ: स्थान-निर्धारण'), ref: '6.1' },
  { id: 'when', title: cap('When: establishing time', 'कब: समय-निर्धारण'), ref: '6.2' },
  { id: 'who', title: cap('Who: establishing character', 'कौन: चरित्र-निर्धारण'), ref: '6.3' },
];

/** A low table standing on `foot` (top at `foot` y minus 30). */
function lowTable(d: Draw, foot: Pt, w: number, at: number): void {
  const [x, y] = foot;
  d.line([x - w / 2, y - 30], [x + w / 2, y - 30], { stroke: 3, at });
  d.line([x - w / 2 + 6, y - 30], [x - w / 2 + 6, y], { stroke: 2.5, at });
  d.line([x + w / 2 - 6, y - 30], [x + w / 2 - 6, y], { stroke: 2.5, at });
}

/** A basket of vegetables on the ground at `foot`. */
function vegBasket(d: Draw, foot: Pt, at: number): void {
  thing(d, 'basket', { at: foot, size: 18, start: at });
  thing(d, 'carrot', { at: [foot[0] - 6, foot[1] - 22], size: 8, start: at + 0.2 });
  thing(d, 'apple', { at: [foot[0] + 7, foot[1] - 20], size: 7, start: at + 0.3 });
}

/** A balloon seller standing on `foot` holding a bunch of balloons. */
function balloonSeller(d: Draw, foot: Pt, h: number, at: number): void {
  front(d, { at: foot, pose: 'armsUp', look: 'adult', height: h, start: at });
  const top: Pt = [foot[0] + 14, foot[1] - h - 4];
  [[-14, -26], [0, -36], [14, -24]].forEach(([dx, dy], i) => {
    const c: Pt = [top[0] + (dx ?? 0), top[1] + (dy ?? 0)];
    d.line([top[0] - 14, top[1] + 10], [c[0], c[1] + 9], { stroke: 1.5, at: at + 0.5 });
    d.circle(c, 9, { role: i === 1 ? 'accent' : 'primary', stroke: 2.5, at: at + 0.6 + i * 0.1 });
  });
}

// ---------------------------------------------------------------------------------------------------
// Vidushaka's welcome

const meetVidushaka: Lesson = {
  id: 'c5-arts-ch6-vidushaka',
  section: 'welcome',
  title: cap('Meet Vidushaka', 'विदूषक से मिलो'),
  steps: [
    step(
      'hello',
      cap('Namaste! Vidushaka, the jolly friend from old Indian theatre, welcomes you to your third year of theatre.', 'नमस्ते! पुराने भारतीय नाटकों का हँसमुख मित्र विदूषक नाट्यकला के तीसरे वर्ष में तुम्हारा स्वागत करता है।'),
      d => {
        stage(d, 20, 300, 14, 226, { at: 0 });
        vidushaka(d, [130, 220], 150, { pose: 'namaste', at: 0.5 });
        bubble(d, [240, 70], 96, 34, [168, 100], { at: 1.8 });
        label(d, [240, 76], cap('Namaste!', 'नमस्ते!'), { at: 2, size: 16 });
      },
      ['theatre', 'friend'],
    ),
    step(
      'year',
      cap('This year, you and your friends make a whole play yourselves: a story, costumes and props, practice, and the show.', 'इस वर्ष तुम मित्रों के साथ मिलकर स्वयं पूरा नाटक बनाओगे: कहानी, वेशभूषा और सामग्री, अभ्यास और प्रस्तुति।'),
      d => {
        const xs = [10, 88, 166, 244];
        xs.forEach((x, i) => panel(d, [x, 40], [x + 70, 160], i + 1, { at: i * 0.6 }));
        thing(d, 'book', { at: [45, 104], size: 22, start: 0.3 });
        crown(d, [123, 92], 16, { at: 0.9 });
        thing(d, 'mask', { at: [123, 130], size: 14, start: 1 });
        front(d, { at: [190, 150], pose: 'wave', look: 'girl', height: 60, start: 1.5 });
        front(d, { at: [216, 150], pose: 'armsOut', look: 'boy', height: 60, start: 1.6 });
        d.line([250, 128], [308, 128], { stroke: 2, at: 2.1 });
        front(d, { at: [279, 128], pose: 'armsUp', look: 'boy', height: 44, start: 2.2 });
        audience(d, 258, 300, 140, 3, { at: 2.4 });
        [cap('Story', 'कहानी'), cap('Costume', 'वेशभूषा'), cap('Practise', 'अभ्यास'), cap('Show', 'प्रस्तुति')].forEach((t, i) => label(d, [(xs[i] ?? 0) + 35, 186], t, { at: 0.4 + i * 0.6, size: 13 }));
      },
      ['play', 'drama'],
    ),
    step(
      'heroes',
      cap('Vidushaka says children can do great things. Nachiketa, Dhruva, Lava and Kusha in old stories were your age!', 'विदूषक कहता है कि बच्चे बड़े काम कर सकते हैं। पुरानी कथाओं के नचिकेता, ध्रुव, लव और कुश तुम्हारी आयु के थे!'),
      d => {
        ground(d, 190);
        YOUNG_HEROES.forEach((n, i) => {
          const x = 46 + i * 76;
          front(d, { at: [x, 190], pose: i % 2 ? 'handsOnHips' : 'wave', look: 'boy', height: 100, start: 0.3 + i * 0.4 });
          label(d, [x, 214], n, { at: 0.5 + i * 0.4, size: 14 });
        });
      },
      ['history'],
      ask(
        cap('Who will make the play this year?', 'इस वर्ष नाटक कौन बनाएगा?'),
        cap('You and your friends', 'तुम और तुम्हारे मित्र'),
        [cap('Only the teacher', 'केवल शिक्षक'), cap('Vidushaka alone', 'अकेला विदूषक')],
        cap('Vidushaka and your teacher help at every step, but the play is yours.', 'विदूषक और शिक्षक हर कदम पर मदद करेंगे, पर नाटक तुम्हारा है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// What is a scene?

const whatScene: Lesson = {
  id: 'c5-arts-ch6-what-scene',
  section: 'scene',
  title: cap('What is a scene?', 'दृश्य क्या है?'),
  steps: [
    step(
      'part',
      cap('A scene is one part of a play or a film. When something dramatic happens on the road, people say, "What a scene!"', 'दृश्य किसी नाटक या फ़िल्म का एक भाग होता है। सड़क पर कुछ नाटकीय हो तो लोग कहते हैं, “क्या दृश्य है!”'),
      d => {
        [0, 1, 2, 3].forEach(i => panel(d, [14 + i * 76, 60], [80 + i * 76, 150], i + 1, { at: i * 0.3 }));
        d.rect([90, 60], [156, 150], { role: 'accent', stroke: 4, fill: 'accent', fillOpacity: 0.15, at: 1.4 });
        front(d, { at: [114, 144], pose: 'armsUp', look: 'girl', height: 50, start: 1.6 });
        front(d, { at: [136, 144], pose: 'star', look: 'boy', height: 50, start: 1.7 });
        arrow(d, [123, 200], [123, 158], { role: 'accent', at: 2 });
        label(d, [123, 220], cap('One scene', 'एक दृश्य'), { at: 2.1, size: 14 });
        label(d, [160, 40], cap('A whole play', 'पूरा नाटक'), { at: 0.2, size: 14 });
      },
      ['play', 'movie', 'drama'],
    ),
    step(
      'traits',
      cap('A scene moves the story forward, happens in one place and time, and has something interesting or dramatic.', 'दृश्य कहानी को आगे बढ़ाता है, एक स्थान और समय पर होता है, और उसमें कुछ रोचक या नाटकीय होता है।'),
      d => {
        [10, 114, 218].forEach((x, i) => box(d, [x, 40], [x + 92, 150], { at: i * 0.6 }));
        arrow(d, [26, 96], [86, 96], { at: 0.3 });
        thing(d, 'house', { at: [138, 120], size: 20, start: 0.9 });
        d.circle([180, 92], 15, { stroke: 2.5, at: 1 });
        d.line([180, 92], [180, 82], { stroke: 2, at: 1.1 });
        d.line([180, 92], [188, 96], { stroke: 2, at: 1.1 });
        d.poly([[264, 62], [270, 84], [292, 84], [274, 98], [282, 122], [264, 106], [246, 122], [254, 98], [236, 84], [258, 84]], { role: 'accent', stroke: 2.5, at: 1.5 });
        SCENE_TRAITS.forEach((t, i) => label(d, [56 + i * 104, 176 + (i % 2) * 24], t, { at: 0.4 + i * 0.6, size: 13 }));
      },
      ['place', 'time'],
      ask(
        cap('Which is true of a scene?', 'दृश्य के बारे में क्या सही है?'),
        cap('It is set in one place and time', 'वह एक स्थान और समय पर होता है'),
        [cap('It has no story at all', 'उसमें कोई कहानी नहीं होती'), cap('It must be very long', 'वह बहुत लंबा होना चाहिए')],
        cap('A scene happens in a place and a time, and it moves the story along.', 'दृश्य किसी स्थान और समय पर होता है, और कहानी को आगे बढ़ाता है।'),
        2,
      ),
    ),
    step(
      'questions',
      cap('While watching, the audience wonders: Where is it happening? When? Who are these people? A good scene answers all three.', 'देखते समय दर्शक सोचते हैं: यह कहाँ हो रहा है? कब? ये लोग कौन हैं? अच्छा दृश्य तीनों का उत्तर देता है।'),
      d => {
        stage(d, 30, 290, 14, 140, { at: 0 });
        front(d, { at: [140, 138], pose: 'wave', look: 'woman', height: 80, start: 0.4 });
        front(d, { at: [180, 138], pose: 'stand', look: 'boy', height: 70, start: 0.5 });
        audience(d, 50, 270, 200, 6, { at: 0.8 });
        SCENE_QUESTIONS.forEach((q, i) => {
          const c: Pt = [70 + i * 90, 168];
          bubble(d, c, 60, 24, [c[0] + 4, 190], { thought: true, at: 1.2 + i * 0.4 });
          label(d, [c[0], c[1] + 5], q, { at: 1.3 + i * 0.4, size: 14 });
        });
      },
      ['audience', 'place', 'time'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Stage etiquette: dos and don'ts

const stageDos: Lesson = {
  id: 'c5-arts-ch6-stage-dos',
  section: 'stage',
  title: cap('Do this on stage', 'मंच पर यह करो'),
  steps: [
    step(
      'clear',
      cap('Sign and act clearly and big, so that even the last row of the audience can see you well.', 'साफ़ और बड़े हाव-भाव से संकेत और अभिनय करो, ताकि अंतिम पंक्ति के दर्शक भी तुम्हें अच्छे से देख सकें।'),
      d => {
        stage(d, 40, 280, 10, 120, { at: 0 });
        front(d, { at: [160, 118], pose: 'star', look: 'girl', height: 96, start: 0.3 });
        audience(d, 70, 250, 150, 6, { at: 0.8 });
        audience(d, 60, 260, 196, 7, { at: 1 });
        arrow(d, [276, 196], [196, 80], { role: 'accent', at: 1.5 });
        label(d, [292, 226], cap('Last row', 'अंतिम पंक्ति'), { at: 1.6, size: 12 });
      },
      ['stage', 'audience'],
    ),
    step(
      'character',
      cap('Stay in character. On stage you are the person you play, even when it is not your turn. Enter and leave in character too.', 'भूमिका में बने रहो। मंच पर तुम वही पात्र हो, तब भी जब तुम्हारी बारी न हो। प्रवेश और प्रस्थान भी भूमिका के अनुसार करो।'),
      d => {
        stage(d, 20, 300, 10, 200, { at: 0 });
        front(d, { at: [110, 198], pose: 'handsOnHips', look: 'adult', height: 130, start: 0.3 });
        const { c, r } = headOf([110, 198], 130);
        crown(d, [c[0], c[1] - r * 1.6], r * 0.9, { at: 0.8 });
        front(d, { at: [220, 198], pose: 'wave', look: 'girl', height: 110, start: 1 });
        label(d, [110, 224], cap('Still the king', 'अब भी राजा'), { at: 1.4, size: 13 });
        label(d, [220, 224], cap('Her turn', 'उसकी बारी'), { at: 1.5, size: 13 });
      },
      ['character', 'stage'],
    ),
    step(
      'respect',
      cap('Respect your fellow actors. Wait for your turn, support the others, and know where to stand and where to walk.', 'अपने सह-कलाकारों का सम्मान करो। अपनी बारी की प्रतीक्षा करो, दूसरों का साथ दो, और जानो कि कहाँ खड़े होना और चलना है।'),
      d => {
        stage(d, 20, 300, 10, 200, { at: 0 });
        front(d, { at: [110, 198], pose: 'armsOut', look: 'boy', height: 110, start: 0.3 });
        front(d, { at: [220, 198], pose: 'stand', look: 'girl', height: 110, start: 0.5 });
        faceOn(d, [220, 198], 110, 'calm', { at: 0.9 });
        cross(d, [110, 212], { role: 'accent', at: 1.2 });
        cross(d, [220, 212], { role: 'accent', at: 1.3 });
        label(d, [220, 64], cap('Waits', 'प्रतीक्षा'), { at: 1.5, size: 13 });
        label(d, [160, 232], cap('Marks on the floor', 'फ़र्श पर निशान'), { at: 1.6, size: 12 });
      },
      ['respect', 'wait', 'turn'],
      ask(
        cap('Why should you sign and act big and clear on stage?', 'मंच पर बड़े और साफ़ संकेत और अभिनय क्यों करें?'),
        cap('So the last row can see', 'ताकि अंतिम पंक्ति देख सके'),
        [cap('To finish the play faster', 'नाटक जल्दी खत्म करने को'), cap('To hide from the audience', 'दर्शकों से छिपने को')],
        cap('Everyone in the audience, even far back, should see what happens.', 'सभी दर्शक, दूर बैठे भी, देख सकें कि क्या हो रहा है।'),
        0,
      ),
    ),
  ],
};

const stageDonts: Lesson = {
  id: 'c5-arts-ch6-stage-donts',
  section: 'stage',
  title: cap('Do not do this on stage', 'मंच पर यह मत करो'),
  steps: [
    step(
      'back',
      cap('Keep facing the people watching, just angled a little to one side. A turned back hides your face and your signs.', 'देखने वालों की ओर मुँह रखो, बस थोड़ा-सा तिरछे। मुड़ी हुई पीठ तुम्हारा चेहरा और संकेत छिपा देती है।'),
      d => {
        d.line([20, 160], [300, 160], { stroke: 3, at: 0 });
        front(d, { at: [90, 158], pose: 'stand', look: 'boy', height: 110, start: 0.2 });
        backOfHead(d, [90, 158], 110, { at: 0.7 });
        cross(d, [140, 60], { role: 'accent', at: 1 });
        person(d, { at: [230, 158], pose: 'wave', look: 'girl', height: 110, facing: 'left', start: 1.2 });
        tick(d, [280, 60], { at: 1.6 });
        audience(d, 40, 280, 196, 7, { at: 1.8 });
      },
      ['back', 'audience'],
    ),
    step(
      'backstage',
      cap('Do not chat backstage. While you wait to go on, or after your part, sit quietly. Chatting distracts everyone.', 'नेपथ्य में बातें मत करो। मंच पर जाने की प्रतीक्षा में या अपनी भूमिका के बाद शांत बैठो। बातें सबका ध्यान भटकाती हैं।'),
      d => {
        d.line([20, 200], [300, 200], { stroke: 3, at: 0 });
        d.line([150, 20], [150, 200], { role: 'primary', stroke: 4, at: 0.2 });
        label(d, [80, 30], cap('Backstage', 'नेपथ्य'), { at: 0.3, size: 14 });
        label(d, [230, 30], cap('Stage', 'मंच'), { at: 0.3, size: 14 });
        front(d, { at: [60, 198], pose: 'sitCrossed', look: 'girl', height: 90, start: 0.6 });
        front(d, { at: [112, 198], pose: 'sitCrossed', look: 'boy', height: 90, start: 0.8 });
        front(d, { at: [226, 198], pose: 'armsOut', look: 'woman', height: 130, start: 1.3 });
        tick(d, [86, 66], { at: 1.7 });
        label(d, [86, 226], cap('Sit quietly', 'शांत बैठो'), { at: 1.8, size: 13 });
      },
      ['quiet', 'sit', 'wait'],
    ),
    step(
      'block',
      cap('Do not block others. The audience must see every actor. Check that no one is standing in front of you.', 'दूसरों को मत ढको। दर्शकों को हर कलाकार दिखना चाहिए। देखो कि तुम्हारे आगे कोई खड़ा न हो।'),
      d => {
        d.line([14, 150], [306, 150], { stroke: 3, at: 0 });
        d.line([160, 30], [160, 150], { role: 'grid', stroke: 1.5, dash: true, at: 0 });
        front(d, { at: [84, 140], pose: 'stand', look: 'girl', height: 84, start: 0.2 });
        front(d, { at: [90, 150], pose: 'armsOut', look: 'boy', height: 100, start: 0.4 });
        cross(d, [134, 40], { role: 'accent', at: 0.9 });
        front(d, { at: [210, 150], pose: 'wave', look: 'girl', height: 96, start: 1.1 });
        front(d, { at: [270, 150], pose: 'armsOut', look: 'boy', height: 100, start: 1.2 });
        tick(d, [296, 40], { at: 1.6 });
        audience(d, 30, 290, 190, 7, { at: 1.8 });
      },
      ['audience', 'back'],
    ),
    step(
      'etiquette',
      cap('These dos and don’ts are called stage etiquette. They make the show pleasant for the actors and the audience.', 'इन ‘क्या करें और क्या न करें’ को मंच शिष्टाचार कहते हैं। ये प्रस्तुति को कलाकारों और दर्शकों के लिए सुखद बनाते हैं।'),
      d => {
        STAGE_DOS.forEach((t, i) => {
          tick(d, [24, 28 + i * 28], { at: i * 0.3 });
          label(d, [44, 34 + i * 28], t, { at: 0.1 + i * 0.3, size: 13, anchor: 'start' });
        });
        label(d, [24, 128], cap('Do not:', 'यह मत करो:'), { at: 0.95, size: 13, anchor: 'start' });
        STAGE_DONTS.forEach((t, i) => {
          cross(d, [24, 156 + i * 28], { role: 'accent', at: 1 + i * 0.3 });
          label(d, [44, 162 + i * 28], t, { at: 1.1 + i * 0.3, size: 13, anchor: 'start' });
        });
      },
      ['stage', 'respect'],
      ask(
        cap('What should you do while you wait backstage?', 'नेपथ्य में प्रतीक्षा करते समय क्या करना चाहिए?'),
        cap('Sit quietly', 'शांत बैठना'),
        [cap('Chat with friends', 'मित्रों से बातें करना'), cap('Walk across the stage', 'मंच पर इधर-उधर चलना')],
        cap('Chatting backstage distracts the actors on stage and the audience.', 'नेपथ्य में बातें करने से मंच के कलाकारों और दर्शकों का ध्यान भटकता है।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Where: establishing place

const where: Lesson = {
  id: 'c5-arts-ch6-where',
  section: 'where',
  title: cap('Where: show the place', 'कहाँ: स्थान दिखाओ'),
  steps: [
    step(
      'house',
      cap('Arrange the set and props to show the place. A few chairs around a centre table can make a house.', 'सेट और सामग्री ऐसे रखो कि स्थान दिख जाए। बीच की मेज़ के आसपास कुछ कुर्सियाँ एक घर बना सकती हैं।'),
      d => {
        stage(d, 20, 300, 14, 200, { at: 0 });
        chair(d, [100, 198], 26, { at: 0.5 });
        lowTable(d, [160, 198], 60, 0.8);
        thing(d, 'bowl', { at: [160, 164], size: 10, start: 1 });
        chair(d, [220, 198], 26, { flip: true, at: 1.1 });
        label(d, [160, 226], cap('A house', 'एक घर'), { at: 1.4, size: 14 });
      },
      ['place', 'chair'],
    ),
    step(
      'office',
      cap('Tables with files, papers or laptops make an office. Costumes help too: neat formal clothes for an office, easy clothes for a park.', 'फ़ाइलों, काग़ज़ों या लैपटॉप वाली मेज़ें कार्यालय बनाती हैं। वेशभूषा भी मदद करती है: कार्यालय के लिए औपचारिक, उद्यान के लिए आरामदायक कपड़े।'),
      d => {
        ground(d, 200);
        d.line([160, 30], [160, 200], { role: 'grid', stroke: 1.5, dash: true, at: 0 });
        lowTable(d, [70, 200], 80, 0.2);
        laptop(d, [60, 170], 14, { at: 0.5 });
        files(d, [96, 170], 12, { at: 0.6 });
        front(d, { at: [124, 200], pose: 'stand', look: 'adult', height: 110, start: 0.8 });
        d.path([[120, 120], [124, 132], [128, 120]], { stroke: 2, at: 1 });
        thing(d, 'tree', { at: [206, 200], size: 34, start: 1.2 });
        front(d, { at: [270, 200], pose: 'wave', look: 'girl', height: 100, start: 1.4 });
        label(d, [80, 226], cap('Office', 'कार्यालय'), { at: 1.6, size: 14 });
        label(d, [240, 226], cap('Park', 'उद्यान'), { at: 1.7, size: 14 });
      },
      ['office', 'park'],
    ),
    step(
      'market',
      cap('Cannot bring carts and shops? Let the actors show the place. For a vegetable market, sellers sit on mats with baskets.', 'गाड़ियाँ और दुकानें नहीं ला सकते? अभिनेता ही स्थान दिखाएँ। सब्ज़ी बाज़ार के लिए विक्रेता चटाई पर टोकरियाँ लेकर बैठें।'),
      d => {
        ground(d, 180);
        thing(d, 'mat', { at: [90, 180], size: 60, start: 0.2 });
        front(d, { at: [70, 176], pose: 'sitCrossed', look: 'woman', height: 90, start: 0.4 });
        vegBasket(d, [118, 178], 0.8);
        thing(d, 'mat', { at: [230, 180], size: 60, start: 1 });
        front(d, { at: [210, 176], pose: 'sitCrossed', look: 'adult', height: 90, start: 1.2 });
        vegBasket(d, [258, 178], 1.5);
        label(d, [160, 226], cap('A vegetable market', 'एक सब्ज़ी बाज़ार'), { at: 1.9, size: 14 });
      },
      ['market', 'basket', 'mat'],
    ),
    step(
      'prices',
      cap('Sellers hold up price cards and show prices on their fingers. Buyers pay money. Add a balloon seller or an ice-cream seller too!', 'विक्रेता दाम के कार्ड दिखाएँ और उँगलियों से दाम बताएँ। ख़रीदार पैसे दें। गुब्बारे वाला या आइसक्रीम वाला भी जोड़ो!'),
      d => {
        ground(d, 210);
        thing(d, 'mat', { at: [70, 210], size: 54, start: 0 });
        front(d, { at: [56, 206], pose: 'sitCrossed', look: 'woman', height: 90, start: 0 });
        vegBasket(d, [100, 208], 0);
        card(d, [56, 96], same('₹20'), { at: 0.5 });
        person(d, { at: [150, 210], pose: 'hold', look: 'boy', height: 110, facing: 'left', start: 0.8 });
        d.circle([128, 150], 5, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.8, at: 1.2 });
        balloonSeller(d, [250, 210], 120, 1.4);
      },
      ['balloon', 'ice cream'],
      ask(
        cap('How can actors show a vegetable market with no shops?', 'बिना दुकानों के अभिनेता सब्ज़ी बाज़ार कैसे दिखाएँ?'),
        cap('Sit on mats with baskets', 'चटाई पर टोकरियाँ लेकर बैठें'),
        [cap('Bring a real cart', 'असली गाड़ी लाएँ'), cap('Stand still in a line', 'एक पंक्ति में स्थिर खड़े रहें')],
        cap('The actors and what they do show the place when big props cannot come on stage.', 'जब बड़ी सामग्री मंच पर न आ सके, तब अभिनेता और उनके काम स्थान दिखाते हैं।'),
        2,
      ),
    ),
  ],
};

/** `same('₹20')`: a text that is the same in both languages. */
function same(t: string): Bi {
  return { en: t, hi: t };
}

const guessWhere: Lesson = {
  id: 'c5-arts-ch6-guess-where',
  section: 'where',
  title: cap('Activity: Guess where', 'गतिविधि: सोचो—कहाँ?'),
  steps: [
    step(
      'groups',
      cap('Make groups of 6 or 7. Each group gets a secret place to act out, and the other groups guess the place.', '6 या 7 के समूह बनाओ। हर समूह को अभिनय के लिए एक गुप्त स्थान मिलता है, और दूसरे समूह उसका अनुमान लगाते हैं।'),
      d => {
        ground(d, 200);
        [0, 1, 2, 3, 4, 5].forEach(i => front(d, { at: [40 + i * 34, 200], pose: i === 2 ? 'armsUp' : 'stand', look: i % 2 ? 'girl' : 'boy', height: 76, start: i * 0.15 }));
        d.rect([244, 60], [300, 110], { stroke: 2.5, at: 1 });
        d.line([244, 60], [272, 84], { stroke: 1.5, at: 1.1 });
        d.line([300, 60], [272, 84], { stroke: 1.5, at: 1.1 });
        label(d, [272, 102], '?', { at: 1.2, size: 18 });
        label(d, [272, 134], cap('Secret place', 'गुप्त स्थान'), { at: 1.3, size: 12 });
      },
      ['group', 'guess'],
    ),
    step(
      'objects',
      cap('Use object improvisation: one thing can stand for another. A school bag can be a sack of vegetables, and pencils can be beans!', 'वस्तु के अन्य उपयोग का अभ्यास करो: एक वस्तु दूसरी बन सकती है। स्कूल बस्ता सब्ज़ी की बोरी, और पेंसिलें फलियाँ बन सकती हैं!'),
      d => {
        thing(d, 'bag', { at: [60, 90], size: 30, start: 0.2 });
        arrow(d, [104, 80], [184, 80], { at: 0.6 });
        thing(d, 'bag', { at: [240, 90], size: 30, start: 0.8 });
        thing(d, 'carrot', { at: [232, 46], size: 10, start: 1 });
        thing(d, 'carrot', { at: [250, 48], size: 10, start: 1.1 });
        thing(d, 'pencil', { at: [60, 170], size: 30, start: 1.4 });
        arrow(d, [104, 170], [184, 170], { at: 1.7 });
        [0, 1, 2].forEach(i => d.path([[214 + i * 22, 150], [222 + i * 22, 170], [218 + i * 22, 192]], { role: 'primary', stroke: 5, at: 1.9 + i * 0.1 }));
        label(d, [240, 138], cap('Sack', 'बोरी'), { at: 1.2, size: 13 });
        label(d, [240, 218], cap('Beans', 'फलियाँ'), { at: 2.2, size: 13 });
      },
      ['group'],
    ),
    step(
      'basic',
      cap('Basic level: act out a place you know well, like a railway station, a bus stand, a park or an office. Use acting, simple costumes and signs.', 'आधारभूत स्तर: रेलवे स्टेशन, बस स्टैंड, उद्यान या कार्यालय जैसा परिचित स्थान दिखाओ। अभिनय, साधारण वेशभूषा और संकेतों का उपयोग करो।'),
      d => {
        [10, 88, 166, 244].forEach((x, i) => box(d, [x, 40], [x + 68, 150], { at: i * 0.3 }));
        d.line([16, 130], [72, 130], { stroke: 2, at: 0.3 });
        d.line([16, 140], [72, 140], { stroke: 2, at: 0.3 });
        [22, 34, 46, 58, 70].forEach(x => d.line([x - 2, 126], [x - 2, 144], { stroke: 1.5, at: 0.4 }));
        d.circle([44, 80], 16, { stroke: 2, at: 0.4 });
        d.line([44, 80], [44, 70], { stroke: 2, at: 0.5 });
        d.line([44, 80], [52, 84], { stroke: 2, at: 0.5 });
        d.line([110, 60], [110, 140], { stroke: 2.5, at: 0.6 });
        d.rect([100, 56], [146, 76], { stroke: 2, at: 0.7 });
        label(d, [123, 71], same('BUS'), { at: 0.8, size: 12 });
        d.line([118, 120], [146, 120], { stroke: 2.5, at: 0.8 });
        thing(d, 'tree', { at: [200, 140], size: 26, start: 0.9 });
        lowTable(d, [278, 140], 50, 1.2);
        laptop(d, [276, 110], 10, { at: 1.3 });
        [cap('Railway station', 'रेलवे स्टेशन'), cap('Bus stand', 'बस स्टैंड'), cap('Park', 'उद्यान'), cap('Office', 'कार्यालय')].forEach((t, i) =>
          label(d, [44 + i * 78, 172 + (i % 2) * 22], t, { at: 0.5 + i * 0.3, size: 12 }),
        );
      },
      ['station', 'bus', 'park', 'office'],
    ),
    step(
      'advanced',
      cap('Advanced level: act with no words at all, spoken or signed. Use only your body, face and props. Try a forest or the ocean!', 'विकसित स्तर: बिना किसी शब्द के, न बोलकर न संकेत से, अभिनय करो। केवल शरीर, चेहरे और सामग्री का उपयोग करो। जंगल या समुद्र आज़माओ!'),
      d => {
        ground(d, 200);
        front(d, { at: [70, 200], pose: 'tree', look: 'girl', height: 130, start: 0.2 });
        front(d, { at: [120, 200], pose: 'armsUp', look: 'boy', height: 120, start: 0.4 });
        label(d, [95, 226], cap('Forest', 'जंगल'), { at: 0.8, size: 14 });
        [150, 166, 182].forEach((y, i) => d.path([[190, y], [210, y - 8], [230, y], [250, y - 8], [270, y], [290, y - 8], [306, y]], { role: 'primary', stroke: 2.5, at: 1 + i * 0.15 }));
        front(d, { at: [248, 150], pose: 'armsOut', look: 'boy', height: 90, start: 1.2 });
        label(d, [248, 226], cap('Ocean', 'समुद्र'), { at: 1.6, size: 14 });
      },
      ['forest', 'ocean'],
      ask(
        cap('At the advanced level, how do you show the place?', 'विकसित स्तर पर स्थान कैसे दिखाते हैं?'),
        cap('With body, face and props', 'शरीर, चेहरे और सामग्री से'),
        [cap('By telling its name', 'उसका नाम बताकर'), cap('By writing it on a board', 'उसे बोर्ड पर लिखकर')],
        cap('With no words, the body, the face and the props must show the place.', 'बिना शब्दों के शरीर, चेहरा और सामग्री ही स्थान दिखाते हैं।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// When: establishing time

const when: Lesson = {
  id: 'c5-arts-ch6-when',
  section: 'when',
  title: cap('When: show the time', 'कब: समय दिखाओ'),
  steps: [
    step(
      'period',
      cap('Time has two levels. First, the time period: long ago, today or the future. Costumes, props and language show it.', 'समय के दो स्तर होते हैं। पहला, काल: ऐतिहासिक, वर्तमान या भविष्य। वेशभूषा, सामग्री और भाषा इसे दिखाते हैं।'),
      d => {
        ground(d, 196);
        const heads = [60, 160, 260].map(x => headOf([x, 196], 130));
        front(d, { at: [60, 196], pose: 'handsOnHips', look: 'adult', height: 130, start: 0.2 });
        crown(d, [60, (heads[0]?.c[1] ?? 0) - 18], 10, { at: 0.6 });
        front(d, { at: [160, 196], pose: 'wave', look: 'girl', height: 130, start: 0.8 });
        thing(d, 'bag', { at: [186, 150], size: 12, start: 1.1 });
        front(d, { at: [260, 196], pose: 'stand', look: 'boy', height: 130, start: 1.3 });
        spaceHelmet(d, heads[2]?.c ?? [260, 80], 16, { at: 1.6 });
        TIME_PERIODS.forEach((t, i) => label(d, [60 + i * 100, 222], t, { at: 0.5 + i * 0.6, size: 14 }));
      },
      ['history', 'present', 'future'],
    ),
    step(
      'day',
      cap('Second, the time of day: morning, evening or night. Actions and dialogue show it.', 'दूसरा, दिन का समय: प्रातःकाल, संध्याकाल या रात्रिकाल। कार्य और संवाद इसे दिखाते हैं।'),
      d => {
        [10, 114, 218].forEach((x, i) => box(d, [x, 30], [x + 92, 160], { at: i * 0.5 }));
        d.line([18, 130], [94, 130], { stroke: 2, at: 0.2 });
        thing(d, 'sun', { at: [56, 112], size: 20, start: 0.3 });
        arrow(d, [84, 110], [84, 76], { at: 0.4 });
        d.line([122, 130], [198, 130], { stroke: 2, at: 0.7 });
        thing(d, 'sun', { at: [184, 118], size: 16, start: 0.8 });
        arrow(d, [140, 80], [140, 112], { at: 0.9 });
        thing(d, 'moon', { at: [244, 76], size: 20, start: 1.2 });
        thing(d, 'star', { at: [284, 60], size: 8, start: 1.3 });
        thing(d, 'star', { at: [272, 110], size: 6, start: 1.4 });
        TIMES_OF_DAY.forEach((t, i) => label(d, [56 + i * 104, 186], t, { at: 0.3 + i * 0.5, size: 14 }));
      },
      ['morning', 'evening', 'night'],
    ),
    step(
      'breakfast',
      cap('A child gulps breakfast in a hurry, worried about being late for school. What time is it? Morning!', 'एक बच्चा विद्यालय की देर की चिंता में जल्दी-जल्दी नाश्ता करता है। कौन-सा समय है? प्रातःकाल!'),
      d => {
        ground(d, 200);
        person(d, { at: [90, 200], pose: 'eat', look: 'boy', height: 110, start: 0.2 });
        lowTable(d, [150, 200], 60, 0.4);
        thing(d, 'bowl', { at: [150, 164], size: 12, start: 0.6 });
        thing(d, 'bag', { at: [214, 196], size: 16, start: 0.8 });
        thing(d, 'sun', { at: [270, 50], size: 22, start: 1 });
        thing(d, 'school', { at: [280, 200], size: 30, start: 1.2 });
        label(d, [150, 226], cap('Morning', 'प्रातःकाल'), { at: 1.5, size: 14 });
      },
      ['breakfast', 'late', 'morning'],
      ask(
        cap('Eating breakfast in a hurry before school shows which time?', 'विद्यालय से पहले जल्दी-जल्दी नाश्ता किस समय को दिखाता है?'),
        cap('Morning', 'प्रातःकाल'),
        [cap('Evening', 'संध्याकाल'), cap('Night', 'रात्रिकाल')],
        cap('Breakfast and rushing to school happen in the morning.', 'नाश्ता और विद्यालय की जल्दी सुबह होती है।'),
        1,
      ),
    ),
    step(
      'yawn',
      cap('Someone shows a very tiring day and yawns again and again. Now it is late in the day: evening or night.', 'कोई बहुत थका देने वाला दिन दिखाता है और बार-बार जम्हाई लेता है। अब दिन ढल चुका है: संध्याकाल या रात्रिकाल।'),
      d => {
        ground(d, 200);
        front(d, { at: [110, 200], pose: 'armsUp', look: 'adult', height: 150, start: 0.2 });
        faceOn(d, [110, 200], 150, 'tired', { at: 0.7 });
        thing(d, 'bed', { at: [230, 200], size: 50, start: 1 });
        thing(d, 'moon', { at: [270, 50], size: 18, start: 1.3 });
        label(d, [200, 100], cap('Yawn!', 'जम्हाई!'), { at: 0.9, size: 14 });
      },
      ['yawn', 'night'],
    ),
    step(
      'inside',
      cap('Do not tell the audience the time. Let it come out in the scene. Ramesh asks Radha where she is going so early in the morning.', 'दर्शकों को समय की घोषणा मत करो। उसे दृश्य में ही आने दो। रमेश राधा से पूछता है कि वह सुबह-सुबह कहाँ जा रही है।'),
      d => {
        card(d, [64, 26], cap('It is morning.', 'सुबह है।'), { w: 104, at: 0 });
        cross(d, [130, 26], { role: 'accent', at: 0.3 });
        ground(d, 220);
        thing(d, 'sun', { at: [292, 160], size: 16, start: 0.5 });
        person(d, { at: [80, 220], pose: 'say', look: 'adult', height: 100, start: 0.7 });
        person(d, { at: [220, 220], pose: 'walk', look: 'girl', height: 100, facing: 'left', start: 0.9 });
        bubble(d, [190, 80], 130, 30, [110, 112], { at: 1.3 });
        label(d, [190, 86], cap('So early, Radha?', 'इतनी सुबह, राधा?'), { at: 1.5, size: 13 });
        tick(d, [282, 80], { at: 1.8 });
      },
      ['morning', 'early'],
    ),
    step(
      'guess',
      cap('Activity: in the same groups, show a time of day in a short scene. The other groups guess the time.', 'गतिविधि: उन्हीं समूहों में एक छोटे दृश्य से दिन का समय दिखाओ। दूसरे समूह समय का अनुमान लगाएँ।'),
      d => {
        stage(d, 30, 290, 14, 140, { at: 0 });
        front(d, { at: [130, 138], pose: 'armsUp', look: 'girl', height: 80, start: 0.3 });
        front(d, { at: [190, 138], pose: 'stand', look: 'boy', height: 80, start: 0.4 });
        audience(d, 60, 260, 196, 5, { at: 0.7 });
        bubble(d, [80, 166], 50, 24, [70, 190], { thought: true, at: 1 });
        label(d, [80, 172], '?', { at: 1.1, size: 16 });
      },
      ['group', 'guess', 'time'],
      ask(
        cap('How should the audience learn the time of a scene?', 'दर्शकों को दृश्य का समय कैसे पता चले?'),
        cap('From what the actors do', 'कलाकारों के कामों से'),
        [cap('From an announcement', 'घोषणा से'), cap('It does not matter', 'इससे फ़र्क नहीं पड़ता')],
        cap('The time should be part of the scene, shown in action or in dialogue.', 'समय दृश्य का ही भाग हो, कार्य या संवाद में दिखे।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Who: establishing character

const who: Lesson = {
  id: 'c5-arts-ch6-who',
  section: 'who',
  title: cap('Who: show the character', 'कौन: चरित्र दिखाओ'),
  steps: [
    step(
      'look',
      cap('Actors get the most attention on stage. Costume and props show a character’s basic look, like a hard-working woman off to her office.', 'मंच पर सबसे ज़्यादा ध्यान कलाकारों पर होता है। वेशभूषा और सामग्री पात्र की मूल छवि दिखाते हैं, जैसे कार्यालय जाती मेहनती महिला।'),
      d => {
        ground(d, 210);
        front(d, { at: [140, 210], pose: 'stand', look: 'woman', height: 170, start: 0.2 });
        thing(d, 'bag', { at: [176, 140], size: 14, start: 0.8 });
        files(d, [104, 136], 12, { at: 1 });
        label(d, [250, 110], cap('Works hard', 'मेहनती'), { at: 1.3, size: 14 });
      },
      ['character', 'actor'],
    ),
    step(
      'inside',
      cap('The story also needs to show more: she is very kind and always ready to help, even when busy. How can a scene show that?', 'कहानी को और भी दिखाना है: वह बहुत दयालु है और व्यस्त होते हुए भी सदा मदद को तैयार रहती है। दृश्य यह कैसे दिखाए?'),
      d => {
        ground(d, 210);
        front(d, { at: [100, 210], pose: 'stand', look: 'woman', height: 170, start: 0 });
        bubble(d, [230, 80], 120, 70, [130, 70], { thought: true, at: 0.5 });
        d.path([[230, 102], [210, 82], [212, 68], [222, 64], [230, 72], [238, 64], [248, 68], [250, 82], [230, 102]], { role: 'accent', stroke: 3, at: 0.9 });
        label(d, [230, 140], cap('Kind? Helpful?', 'दयालु? मददगार?'), { at: 1.3, size: 14 });
      },
      ['help', 'character'],
    ),
    step(
      'talk',
      cap('Way 1: two other characters talk about her. Her neighbours share how she helped their son with his maths exam.', 'उपाय 1: दो अन्य पात्र उसके बारे में बात करें। पड़ोसी बताएँ कि उसने उनके बेटे की गणित की परीक्षा में कैसे मदद की।'),
      d => {
        ground(d, 210);
        person(d, { at: [80, 210], pose: 'say', look: 'adult', height: 100, start: 0.2 });
        person(d, { at: [200, 210], pose: 'say', look: 'woman', height: 100, facing: 'left', start: 0.4 });
        bubble(d, [140, 50], 120, 44, [104, 100], { at: 0.9 });
        label(d, [120, 58], same('2 + 3 = 5'), { at: 1.1, size: 14 });
        tick(d, [184, 50], { at: 1.3 });
        front(d, { at: [280, 210], pose: 'armsUp', look: 'boy', height: 90, start: 1.5 });
      },
      ['maths', 'exam', 'help'],
    ),
    step(
      'act',
      cap('Way 2: show her in action, stopping on the road to help a hurt dog. Way 3: think of your own way!', 'उपाय 2: उसे काम करते दिखाओ, सड़क पर रुककर एक घायल कुत्ते की मदद करते हुए। उपाय 3: अपना कोई उपाय सोचो!'),
      d => {
        ground(d, 200);
        person(d, { at: [70, 200], pose: 'bend', look: 'woman', height: 130, start: 0.2 });
        animal(d, 'dog', { at: [230, 200], scale: 1, action: 'sit', start: 0.6, facing: 'left' });
        label(d, [230, 226], cap('Hurt dog', 'घायल कुत्ता'), { at: 1.1, size: 13 });
        box(d, [238, 30], [310, 90], { at: 1.4 });
        label(d, [274, 56], cap('Way 3', 'उपाय 3'), { at: 1.6, size: 13 });
        label(d, [274, 76], '?', { at: 1.7, size: 16 });
      },
      ['dog', 'wound', 'help'],
      ask(
        cap('How can a scene show that a character is kind?', 'दृश्य कैसे दिखाए कि पात्र दयालु है?'),
        cap('Show her helping a hurt dog', 'उसे घायल कुत्ते की मदद करते दिखाओ'),
        [cap('Give her a bigger hat', 'उसे बड़ी टोपी दो'), cap('Make her stand still', 'उसे स्थिर खड़ा रखो')],
        cap('What a character does, or what others say about her, shows her nature.', 'पात्र क्या करता है, या दूसरे उसके बारे में क्या कहते हैं, यह उसका स्वभाव दिखाता है।'),
        0,
      ),
    ),
    step(
      'many',
      cap('A scene has many characters. One may be short-tempered, another very funny. Talk in your group about how to show each one.', 'दृश्य में अनेक पात्र होते हैं। कोई जल्दी गुस्सा होने वाला, कोई बहुत मज़ेदार। समूह में चर्चा करो कि हर एक को कैसे दिखाएँ।'),
      d => {
        ground(d, 190);
        const kinds = ['angry', 'laugh', 'calm'] as const;
        kinds.forEach((k, i) => {
          const foot: Pt = [60 + i * 100, 190];
          front(d, { at: foot, pose: i === 0 ? 'handsOnHips' : i === 1 ? 'star' : 'stand', look: i === 1 ? 'girl' : 'boy', height: 140, start: i * 0.5 });
          faceOn(d, foot, 140, k, { at: 0.3 + i * 0.5 });
        });
        [cap('Short-tempered', 'गुस्सैल'), cap('Very funny', 'बहुत मज़ेदार'), cap('Calm', 'शांत')].forEach((t, i) => label(d, [60 + i * 100, 216], t, { at: 0.4 + i * 0.5, size: 13 }));
      },
      ['character', 'group', 'laugh'],
    ),
  ],
};

const actualScene: Lesson = {
  id: 'c5-arts-ch6-actual-scene',
  section: 'who',
  title: cap('Activity: The actual scene!', 'गतिविधि: वास्तविक दृश्य!'),
  steps: [
    step(
      'plan',
      cap('Put it all together. In your groups, pick a topic, plan and practise a whole scene, then show it to the other groups.', 'सब कुछ जोड़ो। अपने समूहों में एक विषय चुनो, पूरे दृश्य की योजना बनाओ और अभ्यास करो, फिर दूसरे समूहों को दिखाओ।'),
      d => {
        [10, 114, 218].forEach((x, i) => panel(d, [x, 40], [x + 92, 160], i + 1, { at: i * 0.6 }));
        d.rect([38, 80], [76, 130], { stroke: 2, at: 0.3 });
        label(d, [57, 112], '?', { at: 0.4, size: 16 });
        front(d, { at: [146, 150], pose: 'armsOut', look: 'girl', height: 70, start: 0.8 });
        front(d, { at: [180, 150], pose: 'wave', look: 'boy', height: 70, start: 0.9 });
        d.line([226, 120], [302, 120], { stroke: 2, at: 1.3 });
        front(d, { at: [264, 120], pose: 'armsUp', look: 'girl', height: 54, start: 1.4 });
        audience(d, 236, 292, 138, 3, { at: 1.6 });
        [cap('Pick a topic', 'विषय चुनो'), cap('Practise', 'अभ्यास करो'), cap('Show it', 'प्रस्तुत करो')].forEach((t, i) => label(d, [56 + i * 104, 186], t, { at: 0.4 + i * 0.6, size: 13 }));
      },
      ['group', 'play'],
    ),
    step(
      'four',
      cap('Make sure your scene has all four: stage etiquette, the place, the time and the characters.', 'ध्यान रखो कि तुम्हारे दृश्य में चारों हों: मंच शिष्टाचार, स्थान, समय और पात्र।'),
      d => {
        const rows: Bi[] = [cap('Stage etiquette', 'मंच शिष्टाचार'), cap('Where: the place', 'कहाँ: स्थान'), cap('When: the time', 'कब: समय'), cap('Who: the characters', 'कौन: पात्र')];
        rows.forEach((t, i) => {
          d.rect([60, 30 + i * 46], [86, 56 + i * 46], { stroke: 2.5, at: i * 0.4 });
          tick(d, [73, 43 + i * 46], { at: 0.2 + i * 0.4 });
          label(d, [100, 49 + i * 46], t, { at: 0.1 + i * 0.4, size: 14, anchor: 'start' });
        });
      },
      ['place', 'time', 'character'],
      ask(
        cap('Which four things must your scene show?', 'तुम्हारे दृश्य में कौन-सी चार बातें हों?'),
        cap('Etiquette, place, time, characters', 'शिष्टाचार, स्थान, समय, पात्र'),
        [cap('Only costumes and props', 'केवल वेशभूषा और सामग्री'), cap('Only the name of the play', 'केवल नाटक का नाम')],
        cap('A full scene follows stage etiquette and shows where, when and who.', 'पूरा दृश्य मंच शिष्टाचार मानता है और कहाँ, कब, कौन दिखाता है।'),
        1,
      ),
    ),
    step(
      'review',
      cap('Then talk it over: which scene showed all four best? What was hard to show? How could it be better?', 'फिर चर्चा करो: किस दृश्य ने चारों को सबसे अच्छे से दिखाया? क्या दिखाना कठिन था? इसे और अच्छा कैसे बनाएँ?'),
      d => {
        ground(d, 200);
        [0, 1, 2, 3].forEach(i => front(d, { at: [50 + i * 74, 200], pose: 'sitCrossed', look: i % 2 ? 'girl' : 'boy', height: 100, start: i * 0.2 }));
        thing(d, 'star', { at: [86, 50], size: 18, start: 1 });
        bubble(d, [200, 60], 70, 30, [190, 120], { thought: true, at: 1.2 });
        label(d, [200, 66], cap('Better?', 'बेहतर?'), { at: 1.4, size: 13 });
      },
      ['group', 'friend'],
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 6,
  topicId: 'class5.arts.6',
  title: chapterTitle(5, 'arts', 6),
  sections: SECTIONS,
  lessons: [meetVidushaka, whatScene, stageDos, stageDonts, where, guessWhere, when, who, actualScene],
};
