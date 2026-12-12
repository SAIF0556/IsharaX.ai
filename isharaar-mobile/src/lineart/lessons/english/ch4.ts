/**
 * Class 6 English, chapter 4: Sports and Wellness (खेल और स्वास्थ्य). Book: Class_6_Books/English/fepr104.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `english-ch4-`. Test: __tests__/lineart/english/chapter4.test.ts.
 * Three pieces: the story "Change of Heart", the poem "The Winner" and the passage "Yoga - A Way of Life".
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, personMoves, thing } from '@/lineart/gen/figures';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

const c = (en: string, hi: string): Bi => ({ en, hi });
/** Text centred at (x, y), size 14 unless given. */
const t = (d: Draw, x: number, y: number, s: string | Bi, size = 14, role: 'ink' | 'primary' | 'accent' = 'ink'): void => {
  d.text([x, y], s, { size, role });
};
/** A rounded-ish label box with text inside. */
const box = (d: Draw, a: Pt, b: Pt, s: string | Bi, role: 'ink' | 'primary' | 'accent' = 'ink', size = 14): void => {
  d.rect(a, b, { role, stroke: 2 });
  d.text([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 5], s, { size, role });
};
/** A scoreboard with two scores. */
const board = (d: Draw, x: number, y: number, a: number | string, b: number | string, start = 0): void => {
  d.rect([x - 40, y], [x + 40, y + 40], { stroke: 2, at: start });
  d.line([x, y], [x, y + 40], { role: 'grid', at: start });
  t(d, x - 20, y + 26, String(a), 18);
  t(d, x + 20, y + 26, String(b), 18);
};
/** A tick or a cross, drawn with lines (never colour alone). */
const tick = (d: Draw, x: number, y: number, role: 'primary' | 'accent' = 'primary'): void => {
  d.path([[x - 10, y], [x - 3, y + 8], [x + 10, y - 10]], { role, stroke: 3 });
};
const cross = (d: Draw, x: number, y: number): void => {
  d.line([x - 9, y - 9], [x + 9, y + 9], { role: 'accent', stroke: 3 });
  d.line([x - 9, y + 9], [x + 9, y - 9], { role: 'accent', stroke: 3 });
};
const heart = (d: Draw, x: number, y: number, s: number, role: 'primary' | 'accent' = 'accent'): void => {
  d.poly(
    [[x, y + s], [x - s, y - s * 0.1], [x - s * 0.8, y - s * 0.7], [x - s * 0.35, y - s * 0.8], [x, y - s * 0.4], [x + s * 0.35, y - s * 0.8], [x + s * 0.8, y - s * 0.7], [x + s, y - s * 0.1]],
    { role, stroke: 2.5 },
  );
};
const smile = (d: Draw, x: number, y: number, r: number, happy: boolean): void => {
  d.circle([x, y], r, { stroke: 2 });
  d.dot([[x - r * 0.35, y - r * 0.25]], { r: 2 });
  d.dot([[x + r * 0.35, y - r * 0.25]], { r: 2 });
  d.path(happy ? [[x - r * 0.45, y + r * 0.2], [x, y + r * 0.6], [x + r * 0.45, y + r * 0.2]] : [[x - r * 0.45, y + r * 0.6], [x, y + r * 0.2], [x + r * 0.45, y + r * 0.6]], { stroke: 2 });
};

export const SECTIONS = {
  story: c('Change of Heart (story)', 'हृदय परिवर्तन (कहानी)'),
  poem: c('The Winner (poem)', 'विजेता (कविता)'),
  yoga: c('Yoga: A Way of Life', 'योग: जीवन जीने का तरीका'),
  words: c('Words and grammar', 'शब्द और व्याकरण'),
};

// ---------------------------------------------------------------- Change of Heart
const wantsToWin: Lesson = {
  id: 'english-ch4-wants-to-win',
  section: 'story',
  title: c('Prabhat wants to win', 'प्रभात जीतना चाहता है'),
  steps: [
    step('win', c('Prabhat always wanted to win. He felt so good when he won.', 'प्रभात हमेशा जीतना चाहता था। जीतने पर उसे बहुत अच्छा लगता था।'), d => {
      ground(d);
      person(d, { at: [120, 196], pose: 'armsUp', look: 'boy', height: 110 });
      thing(d, 'star', { at: [200, 90], size: 18 });
      smile(d, 245, 110, 22, true);
      t(d, 120, 218, 'Prabhat', 16, 'primary');
      t(d, 245, 218, c('win = जीत', 'win = जीत'));
    }, ['sports', 'happy']),
    step('lose', c('Losing made him feel terrible. He could not accept defeat, not even at marbles.', 'हारने पर उसे बहुत बुरा लगता था। वह हार नहीं सह पाता था, कंचों में भी नहीं।'), d => {
      ground(d);
      person(d, { at: [100, 196], pose: 'squat', look: 'boy', height: 100 });
      [0, 1, 2].forEach(i => d.circle([170 + i * 22, 186], 8, { stroke: 2 }));
      smile(d, 245, 110, 22, false);
      t(d, 245, 218, c('defeat = हार', 'defeat = हार'));
      t(d, 175, 218, c('marbles', 'marbles'));
    }, ['feel']),
    step('sure', c('He played only when he was sure of winning. He did not play a game he might lose.', 'वह तभी खेलता था जब उसे जीत का पक्का भरोसा होता था। हारने वाला खेल वह नहीं खेलता था।'), d => {
      ground(d);
      person(d, { at: [80, 196], pose: 'hold', look: 'boy', height: 100 });
      tick(d, 80, 60);
      t(d, 80, 218, 'badminton', 14);
      d.after(0.8);
      person(d, { at: [230, 196], pose: 'stand', look: 'boy', height: 100 });
      cross(d, 230, 60);
      t(d, 230, 218, c('a game he may lose', 'हार सकने वाला खेल'), 13);
    }, ['badminton', 'game'], {
      question: c('When did Prabhat play a game?', 'प्रभात कब खेल खेलता था?'),
      options: [c('Only when sure of winning', 'जब जीत पक्की हो'), c('Every time', 'हर बार'), c('Only when losing', 'जब हार रहा हो')],
      answer: 0,
      why: c('He took part only when he was sure to win.', 'वह तभी खेलता था जब जीत पक्की होती थी।'),
    }),
  ],
};

const meetsSurya: Lesson = {
  id: 'english-ch4-surya-and-friday',
  section: 'story',
  title: c('Surya and the last Friday', 'सूर्य और आखिरी शुक्रवार'),
  steps: [
    step('new', c('A new student, Surya, joined the school. He was an excellent badminton player.', 'स्कूल में नया छात्र सूर्य आया। वह बहुत अच्छा बैडमिंटन खिलाड़ी था।'), d => {
      thing(d, 'school', { at: [220, 190], size: 50 });
      ground(d);
      d.after(0.5);
      person(d, { at: [90, 196], pose: 'walk', look: 'boy', height: 105, move: { at: 0.5, dur: 1.5, translate: [40, 0] } });
      t(d, 110, 218, 'Surya', 16, 'primary');
    }, ['badminton']),
    step('friday', c('On the last Friday of each month, the coach conducted friendly matches. Teams were decided on Monday.', 'हर महीने के आखिरी शुक्रवार को कोच दोस्ताना मैच कराते थे। टीमें सोमवार को तय होती थीं।'), d => {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      days.forEach((n, i) => {
        const x = 40 + i * 54;
        d.rect([x, 80], [x + 48, 130], { stroke: i === 4 ? 4 : 2, role: i === 4 ? 'accent' : 'ink' });
        t(d, x + 24, 110, n, 16, i === 4 ? 'accent' : 'ink');
      });
      d.after(0.5);
      t(d, 64, 70, c('teams', 'टीमें'), 13);
      d.after(0.5);
      thing(d, 'whistle', { at: [256, 170], size: 16 });
      t(d, 256, 70, c('friendly matches', 'दोस्ताना मैच'), 13);
      t(d, 160, 200, c('last Friday of the month', 'महीने का आखिरी शुक्रवार'), 14, 'accent');
    }, ['friday', 'team', 'game'], {
      question: c('What are "friendly matches"?', '"friendly matches" क्या होते हैं?'),
      options: [c('Matches played without tough competition', 'बिना कड़ी प्रतिस्पर्धा के खेले मैच'), c('Matches to win a trophy', 'ट्रॉफी जीतने के मैच')],
      answer: 0,
      why: c('The book says friendly matches are played without competition.', 'किताब में दोस्ताना मैच बिना प्रतिस्पर्धा के खेले जाते हैं।'),
    }),
    step('court', c('Prabhat and Surya were chosen to play each other. Prabhat kept the score.', 'प्रभात और सूर्य एक-दूसरे के सामने खेलने के लिए चुने गए। प्रभात स्कोर लिखता था।'), d => {
      ground(d);
      thing(d, 'pole', { at: [160, 196], size: 14 });
      person(d, { at: [80, 196], pose: 'hold', look: 'boy', height: 105 });
      person(d, { at: [240, 196], pose: 'hold', look: 'boy', height: 105, facing: 'left' });
      t(d, 80, 218, 'Prabhat', 14, 'primary');
      t(d, 240, 218, 'Surya', 14, 'primary');
      board(d, 160, 40, 0, 0);
      t(d, 160, 92, c('score', 'स्कोर'), 13);
    }, ['badminton', 'team']),
    step('relaxed', c('Prabhat took the match very seriously. Surya was relaxed and smiling, and told jokes.', 'प्रभात मैच को बहुत गंभीरता से लेता था। सूर्य आराम से मुस्कुराता और मज़ाक करता था।'), d => {
      ground(d);
      person(d, { at: [90, 196], pose: 'stand', look: 'boy', height: 105 });
      smile(d, 90, 60, 18, false);
      t(d, 90, 218, c('serious', 'गंभीर'), 14);
      d.after(0.6);
      person(d, { at: [230, 196], pose: 'say', look: 'boy', height: 105, facing: 'left' });
      smile(d, 230, 60, 18, true);
      t(d, 230, 218, c('relaxed', 'आराम से'), 14);
    }, ['happy']),
  ],
};

const cheating: Lesson = {
  id: 'english-ch4-cheating',
  section: 'story',
  title: c('The match and the scoreboard', 'मैच और स्कोरबोर्ड'),
  steps: [
    step('points', c('Surya was a real phenomenon. He won point after point, laughing all the time.', 'सूर्य सचमुच कमाल का खिलाड़ी था। वह हँसते हुए एक के बाद एक अंक जीतता गया।'), d => {
      ground(d);
      thing(d, 'pole', { at: [160, 196], size: 14 });
      person(d, { at: [250, 196], pose: 'hold', look: 'boy', height: 105, facing: 'left' });
      thing(d, 'star', { at: [250, 50], size: 14 });
      board(d, 80, 70, 3, 5, 0);
      d.after(1);
      d.rect([40, 70], [120, 110], { role: 'primary', stroke: 3, at: 1 });
      t(d, 80, 140, c('Surya wins points', 'सूर्य अंक जीतता है'), 13, 'primary');
    }, ['badminton', 'game']),
    step('cheat', c('Surya looked elsewhere. Prabhat changed the scoreboard. That is cheating.', 'सूर्य दूसरी ओर देख रहा था। प्रभात ने स्कोरबोर्ड बदल दिया। यह बेईमानी है।'), d => {
      ground(d);
      person(d, { at: [80, 196], pose: 'point', look: 'boy', height: 105 });
      person(d, { at: [260, 196], pose: 'stand', look: 'boy', height: 105 });
      t(d, 260, 218, c('looks away', 'दूसरी ओर देखता है'), 13);
      board(d, 160, 40, 3, 5, 0);
      d.rect([140, 40], [180, 80], { role: 'accent', stroke: 4, at: 0.8, dash: true });
      t(d, 160, 110, c('scoreboard changed', 'स्कोर बदला'), 13, 'accent');
      cross(d, 160, 150);
      t(d, 80, 218, 'Prabhat', 14, 'primary');
    }, ['change']),
    step('fun', c('Prabhat won by cheating. Surya said, "It\'s been fun. We should play again."', 'प्रभात बेईमानी से जीत गया। सूर्य ने कहा, "मज़ा आया। हमें फिर खेलना चाहिए।"'), d => {
      ground(d);
      person(d, { at: [90, 196], pose: 'armsUp', look: 'boy', height: 105 });
      smile(d, 90, 60, 18, true);
      person(d, { at: [240, 196], pose: 'say', look: 'boy', height: 105, facing: 'left' });
      d.rect([160, 40], [300, 70], { stroke: 2 });
      t(d, 230, 61, '"It\'s been fun."', 14);
    }, ['good'], {
      question: c('How did Prabhat win the match?', 'प्रभात मैच कैसे जीता?'),
      options: [c('By cheating', 'बेईमानी से'), c('By playing better', 'बेहतर खेलकर'), c('Surya was absent', 'सूर्य अनुपस्थित था')],
      answer: 0,
      why: c('He changed the scoreboard when Surya looked away.', 'सूर्य के दूसरी ओर देखते ही उसने स्कोरबोर्ड बदल दिया।'),
    }),
  ],
};

const change: Lesson = {
  id: 'english-ch4-change-of-heart',
  section: 'story',
  title: c('Prabhat changes his heart', 'प्रभात का हृदय परिवर्तन'),
  steps: [
    step('night', c('That night Prabhat could not sleep well. He had won, but he did not feel happy.', 'उस रात प्रभात ठीक से सो नहीं पाया। वह जीत गया था, पर खुश नहीं था।'), d => {
      thing(d, 'moon', { at: [250, 50], size: 20 });
      thing(d, 'star', { at: [200, 40], size: 8 });
      thing(d, 'bed', { at: [130, 190], size: 60 });
      smile(d, 90, 120, 18, false);
      t(d, 160, 218, c('won, but not happy', 'जीता, पर खुश नहीं'), 14);
    }, ['night', 'feel']),
    step('basket', c('Next day Surya played basketball. He was hopeless at it, but he enjoyed it. His smile stayed.', 'अगले दिन सूर्य बास्केटबॉल खेला। उसे खेलना नहीं आता था, पर उसे मज़ा आया। मुस्कान बनी रही।'), d => {
      ground(d);
      thing(d, 'goal', { at: [255, 196], size: 40 });
      person(d, { at: [100, 196], pose: 'throw', look: 'boy', height: 105 });
      thing(d, 'ball', { at: [160, 130], size: 10, move: { at: 0.6, dur: 1, translate: [40, -30] } });
      smile(d, 100, 60, 18, true);
      t(d, 100, 218, 'Surya', 14, 'primary');
      t(d, 230, 218, c('no basket, still fun', 'बास्केट नहीं, फिर भी मज़ा'), 13);
    }, ['play']),
    step('watch', c('Prabhat watched Surya for some days. Surya enjoyed everything equally.', 'प्रभात कुछ दिन सूर्य को ध्यान से देखता रहा। सूर्य हर काम का समान आनंद लेता था।'), d => {
      ground(d);
      person(d, { at: [80, 196], pose: 'stand', look: 'boy', height: 105 });
      d.circle([108, 100], 7, { stroke: 2 });
      d.circle([108, 100], 2, { stroke: 2 });
      person(d, { at: [240, 196], pose: 'kick', look: 'boy', height: 105, facing: 'left' });
      smile(d, 240, 60, 18, true);
      d.line([116, 100], [215, 100], { dash: true, stroke: 2, role: 'primary' });
      t(d, 80, 218, c('Prabhat watches', 'प्रभात देखता है'), 13);
    }, ['feel']),
    step('learn', c('He learnt: you do not need a scoreboard to enjoy a game. Enjoy it for its own sake.', 'उसने सीखा: खेल का मज़ा लेने के लिए स्कोरबोर्ड ज़रूरी नहीं। खेल का आनंद खेल के लिए लो।'), d => {
      board(d, 110, 80, 0, 0);
      cross(d, 110, 145);
      smile(d, 230, 100, 30, true);
      t(d, 230, 160, c('enjoy every moment', 'हर पल का आनंद'), 14, 'primary');
    }, ['good']),
    step('heart', c('Prabhat changed. He played hide and seek, and joked. Friends said he had a great sporting spirit.', 'प्रभात बदल गया। वह लुका-छिपी खेलता और मज़ाक करता था। दोस्त बोले, उसमें खेल-भावना है।'), d => {
      heart(d, 90, 100, 30, 'accent');
      t(d, 90, 160, c('must win', 'जीतना ज़रूरी'), 13);
      d.line([130, 100], [190, 100], { stroke: 3 });
      d.path([[180, 90], [190, 100], [180, 110]], { stroke: 3 });
      d.after(0.8);
      heart(d, 230, 100, 30, 'primary');
      t(d, 230, 160, c('enjoy the game', 'खेल का आनंद'), 13);
      t(d, 160, 205, 'Change of Heart', 16, 'primary');
    }, ['change', 'sports']),
  ],
};

const sportingSpirit: Lesson = {
  id: 'english-ch4-sporting-spirit',
  section: 'story',
  title: c('Sporting spirit', 'खेल-भावना'),
  steps: [
    step('fair', c('Sporting spirit means being fair and respecting each player in a game.', 'खेल-भावना का मतलब है निष्पक्ष रहना और खेल के हर खिलाड़ी का सम्मान करना।'), d => {
      ground(d);
      person(d, { at: [100, 196], pose: 'wave', look: 'girl', height: 110 });
      person(d, { at: [220, 196], pose: 'wave', look: 'boy', height: 110, facing: 'left' });
      t(d, 160, 55, c('fair + respect', 'निष्पक्ष + सम्मान'), 16, 'primary');
    }, ['sports', 'team']),
    step('rules', c('It also means following the rules. Cheating is not sporting spirit.', 'इसका मतलब नियम मानना भी है। बेईमानी खेल-भावना नहीं है।'), d => {
      box(d, [60, 70], [150, 120], c('follow rules', 'नियम मानना'), 'primary', 13);
      tick(d, 105, 150);
      box(d, [180, 70], [270, 120], c('cheat', 'बेईमानी'), 'accent', 13);
      cross(d, 225, 150);
    }, ['good'], {
      question: c('Which one shows sporting spirit?', 'कौन-सा खेल-भावना दिखाता है?'),
      options: [c('Respecting every player', 'हर खिलाड़ी का सम्मान'), c('Changing the score', 'स्कोर बदलना'), c('Quitting when losing', 'हारते समय खेल छोड़ना')],
      answer: 0,
      why: c('Sporting spirit is being fair and respectful.', 'खेल-भावना यानी निष्पक्षता और सम्मान।'),
    }),
  ],
};

const storyWords: Lesson = {
  id: 'english-ch4-story-words',
  section: 'story',
  title: c('Words from the story', 'कहानी के शब्द'),
  steps: [
    step('opponent', c('"Opponent" is someone you compete with in a game.', '"Opponent" वह है जिससे तुम खेल में मुकाबला करते हो (प्रतिद्वंद्वी)।'), d => {
      ground(d);
      person(d, { at: [90, 196], pose: 'hold', look: 'girl', height: 105 });
      person(d, { at: [230, 196], pose: 'hold', look: 'boy', height: 105, facing: 'left' });
      thing(d, 'pole', { at: [160, 196], size: 12 });
      t(d, 160, 60, 'opponent', 18, 'primary');
      d.line([100, 80], [220, 80], { dash: true, stroke: 2 });
    }, ['team']),
    step('tally', c('A "tally of marks" is a record of the points in a game.', '"Tally of marks" खेल में अंकों का हिसाब (रिकॉर्ड) है।'), d => {
      [0, 1, 2, 3].forEach(i => d.line([80 + i * 14, 80], [80 + i * 14, 130], { stroke: 3, at: i * 0.3 }));
      d.line([70, 120], [140, 90], { stroke: 3, at: 1.2 });
      [0, 1].forEach(i => d.line([180 + i * 14, 80], [180 + i * 14, 130], { stroke: 3, at: 1.6 + i * 0.3 }));
      t(d, 160, 170, 'tally of marks', 18, 'primary');
    }, []),
    step('phen', c('A "phenomenon" is someone with special qualities. Surya was one on the court.', '"Phenomenon" खास गुणों वाला व्यक्ति है। कोर्ट पर सूर्य ऐसा ही था।'), d => {
      ground(d);
      front(d, { at: [160, 196], pose: 'star', height: 105 });
      thing(d, 'star', { at: [90, 70], size: 14 });
      thing(d, 'star', { at: [235, 70], size: 14 });
      t(d, 160, 218, 'phenomenon', 18, 'primary');
    }, ['sports'], {
      question: c('What does "defeat" mean?', '"Defeat" का क्या मतलब है?'),
      options: [c('loss', 'हार'), c('prize', 'इनाम'), c('start', 'शुरुआत')],
      answer: 0,
      why: c('Defeat is loss; the book says so.', 'Defeat यानी हार।'),
    }),
  ],
};

const pastPerfect: Lesson = {
  id: 'english-ch4-past-perfect',
  section: 'words',
  title: c('Old action and new action', 'पुरानी क्रिया और नई क्रिया'),
  steps: [
    step('two', c('Two actions in the past: the first (old) one and the second (new) one.', 'भूतकाल की दो क्रियाएँ: पहली (पुरानी) और दूसरी (नई)।'), d => {
      d.line([30, 110], [290, 110], { stroke: 3 });
      d.path([[280, 100], [290, 110], [280, 120]], { stroke: 3 });
      box(d, [40, 60], [140, 95], c('first (old)', 'पहली (पुरानी)'), 'primary', 13);
      d.after(0.7);
      box(d, [180, 60], [280, 95], c('second (new)', 'दूसरी (नई)'), 'accent', 13);
      t(d, 90, 135, '1', 20, 'primary');
      t(d, 230, 135, '2', 20, 'accent');
    }, ['verb', 'before', 'after']),
    step('example', c('"Everyone was discussing the game and how Prabhat had played." Playing came first.', '"Everyone was discussing the game and how Prabhat had played." खेलना पहले हुआ।'), d => {
      box(d, [30, 70], [140, 110], 'had played', 'primary', 16);
      t(d, 85, 135, c('first (old)', 'पहली'), 13, 'primary');
      d.line([140, 90], [180, 90], { stroke: 3 });
      d.path([[172, 82], [180, 90], [172, 98]], { stroke: 3 });
      d.after(0.7);
      box(d, [180, 70], [300, 110], 'was discussing', 'accent', 15);
      t(d, 240, 135, c('second (new)', 'दूसरी'), 13, 'accent');
    }, ['verb', 'good']),
    step('form', c('The first (old) action uses "had" and the verb\'s past form. It is the past perfect.', 'पहली (पुरानी) क्रिया में "had" और क्रिया का भूतकाल रूप आता है। यह past perfect है।'), d => {
      ['had finished', 'had played', 'had won'].forEach((w, i) => {
        d.after(0.5);
        box(d, [80, 50 + i * 45], [240, 85 + i * 45], w, 'primary', 18);
      });
    }, ['verbs', 'verb'], {
      question: c('Which is past perfect?', 'इनमें past perfect कौन-सा है?'),
      options: [c('had won', 'had won'), c('was winning', 'was winning'), c('will win', 'will win')],
      answer: 0,
      why: c('Past perfect is "had" plus the past form.', 'Past perfect = "had" + क्रिया का भूतकाल रूप।'),
    }),
    step('homework', c('"Prabhat had already finished his homework before going to the match." Homework first, match next.', 'पहले होमवर्क पूरा हुआ, फिर मैच के लिए गया। पहली क्रिया: had finished।'), d => {
      ground(d);
      thing(d, 'book', { at: [80, 150], size: 26 });
      t(d, 80, 110, c('1 homework', '1 होमवर्क'), 14, 'primary');
      d.line([115, 150], [170, 150], { stroke: 3, at: 0.8 });
      d.path([[162, 142], [170, 150], [162, 158]], { stroke: 3, at: 0.8 });
      person(d, { at: [240, 196], pose: 'walk', look: 'boy', height: 100, start: 1.2 });
      t(d, 240, 80, c('2 match', '2 मैच'), 14, 'accent');
    }, ['before', 'after']),
  ],
};

const magicWords: Lesson = {
  id: 'english-ch4-magic-words',
  section: 'words',
  title: c('Please, thank you, sorry', 'कृपया, धन्यवाद, क्षमा'),
  steps: [
    step('please', c('To ask for something, say "Could you please ...".', 'कुछ माँगना हो तो कहो "Could you please ..."।'), d => {
      ground(d);
      front(d, { at: [90, 196], pose: 'namaste', height: 110 });
      front(d, { at: [230, 196], pose: 'stand', height: 110, look: 'girl' });
      d.rect([100, 40], [300, 80], { stroke: 2 });
      t(d, 200, 66, 'Could you please ...', 16, 'primary');
    }, ['good']),
    step('sorry', c('When you make a mistake, say "I\'m sorry, that was my fault."', 'गलती हो जाए तो कहो "I\'m sorry, that was my fault."'), d => {
      ground(d);
      front(d, { at: [90, 196], pose: 'stand', height: 110 });
      front(d, { at: [230, 196], pose: 'stand', height: 110, look: 'girl' });
      thing(d, 'glass', { at: [160, 140], size: 12 });
      d.rect([20, 30], [300, 70], { stroke: 2 });
      t(d, 160, 56, 'I\'m sorry, that was my fault.', 15, 'accent');
    }, ['feel']),
    step('thanks', c('To thank someone, say "Thank you. I truly appreciate your help."', 'धन्यवाद देना हो तो कहो "Thank you. I truly appreciate your help."'), d => {
      ground(d);
      front(d, { at: [90, 196], pose: 'wave', height: 110 });
      front(d, { at: [230, 196], pose: 'stand', height: 110, look: 'girl' });
      d.rect([20, 30], [300, 70], { stroke: 2 });
      t(d, 160, 56, 'Thank you. I truly appreciate it.', 15, 'primary');
    }, ['happy'], {
      question: c('You spilled water on a friend\'s desk. What do you say?', 'तुमने दोस्त की मेज़ पर पानी गिरा दिया। क्या कहोगे?'),
      options: [c('I\'m sorry, that was my fault.', 'I\'m sorry, that was my fault.'), c('Thank you very much.', 'Thank you very much.'), c('Could you please help?', 'Could you please help?')],
      answer: 0,
      why: c('We say sorry for a mistake.', 'गलती पर हम "sorry" कहते हैं।'),
    }),
  ],
};

const sportspersons: Lesson = {
  id: 'english-ch4-sportspersons',
  section: 'story',
  title: c('Two Indian sportspersons', 'दो भारतीय खिलाड़ी'),
  steps: [
    step('deepika', c('Deepika Kumari, an archer from Jharkhand, won a gold medal at the 2010 Commonwealth Games.', 'झारखंड की तीरंदाज़ दीपिका कुमारी ने 2010 राष्ट्रमंडल खेलों में स्वर्ण पदक जीता।'), d => {
      ground(d);
      front(d, { at: [100, 196], pose: 'armsOut', height: 110, look: 'girl' });
      thing(d, 'arrow', { at: [220, 110], size: 40 });
      d.circle([280, 110], 18, { stroke: 2 });
      d.circle([280, 110], 8, { stroke: 2 });
      t(d, 160, 218, 'Deepika Kumari', 16, 'primary');
    }, ['sports']),
    step('neeraj', c('Neeraj Chopra, from Haryana, threw the javelin. He won Olympic gold, and silver at Paris 2024.', 'हरियाणा के नीरज चोपड़ा भाला फेंकते हैं। उन्होंने ओलंपिक स्वर्ण और पेरिस 2024 में रजत जीता।'), d => {
      ground(d);
      person(d, { at: [100, 196], pose: 'throw', look: 'boy', height: 110 });
      thing(d, 'arrow', { at: [200, 120], size: 40, move: { at: 0.5, dur: 1.2, translate: [40, -30] } });
      t(d, 160, 218, 'Neeraj Chopra', 16, 'primary');
    }, ['sports'], {
      question: c('Which sport does Neeraj Chopra play?', 'नीरज चोपड़ा कौन-सा खेल खेलते हैं?'),
      options: [c('Javelin throw', 'भाला फेंक'), c('Archery', 'तीरंदाज़ी'), c('Badminton', 'बैडमिंटन')],
      answer: 0,
      why: c('He is a javelin thrower.', 'वे भाला फेंकने वाले खिलाड़ी हैं।'),
    }),
  ],
};

// ---------------------------------------------------------------- The Winner
const evening: Lesson = {
  id: 'english-ch4-winner-evening',
  section: 'poem',
  title: c('The Winner: an evening of play', 'विजेता: खेल की एक शाम'),
  steps: [
    step('creek', c('"Evenings, we play ball next to the creek." A creek is a small body of water.', '"Evenings, we play ball next to the creek." Creek पानी की छोटी धारा है।'), d => {
      ground(d);
      d.path([[30, 175], [110, 165], [190, 180], [290, 168]], { stroke: 3, role: 'primary' });
      d.path([[40, 185], [120, 176], [200, 190], [280, 180]], { stroke: 2, role: 'primary', dash: true });
      t(d, 160, 222, 'creek', 16, 'primary');
      person(d, { at: [100, 150], pose: 'throw', look: 'girl', height: 70 });
      person(d, { at: [250, 150], pose: 'catch', look: 'boy', height: 70, facing: 'left' });
      thing(d, 'ball', { at: [175, 80], size: 8, move: { at: 0.4, dur: 1, translate: [30, 0] } });
    }, ['evening', 'play']),
    step('breath', c('"We run so fast I can\'t even catch my breath." Running fast makes you breathless.', '"We run so fast I can\'t even catch my breath." तेज़ दौड़ने से साँस फूल जाती है।'), d => {
      ground(d);
      personMoves(d, { at: [120, 196], poses: ['run', 'jump', 'run'], every: 0.5, look: 'girl', height: 110 });
      personMoves(d, { at: [220, 196], poses: ['jump', 'run', 'jump'], every: 0.5, look: 'boy', height: 110 });
      t(d, 170, 40, c('out of breath', 'साँस फूलना'), 16, 'accent');
    }, ['runs', 'catch'], {
      question: c('Why can\'t the speaker catch her breath?', 'बोलने वाली को साँस क्यों नहीं मिलती?'),
      options: [c('She runs very fast', 'वह बहुत तेज़ दौड़ती है'), c('She is sleeping', 'वह सो रही है'), c('She is sad', 'वह उदास है')],
      answer: 0,
      why: c('Running fast makes you breathless.', 'तेज़ दौड़ने से साँस फूलती है।'),
    }),
    step('dusk', c('"When blue dark turns to black" means the evening sky changes from blue to black. It is night.', '"When blue dark turns to black" यानी शाम का आसमान नीले से काला होने लगता है। रात आ गई।'), d => {
      d.rect([30, 40], [150, 160], { stroke: 2 });
      thing(d, 'sun', { at: [90, 100], size: 18 });
      t(d, 90, 182, c('blue sky', 'नीला आसमान'), 13);
      d.after(0.8);
      d.rect([170, 40], [290, 160], { stroke: 4, fill: 'ink', fillOpacity: 0.15 });
      thing(d, 'moon', { at: [230, 90], size: 18 });
      thing(d, 'star', { at: [265, 60], size: 7 });
      t(d, 230, 182, c('black sky', 'काला आसमान'), 13);
    }, ['evening', 'night', 'blue']),
    step('over', c('"Cold grass aches our feet, trees creep close - game\'s over. Night wins!" Playtime has ended.', 'ठंडी घास से पैर दुखते हैं, पेड़ पास आते लगते हैं। खेल खत्म। "Night wins!"'), d => {
      ground(d);
      thing(d, 'tree', { at: [60, 196], size: 30 });
      thing(d, 'tree', { at: [260, 196], size: 30 });
      thing(d, 'moon', { at: [160, 50], size: 18 });
      person(d, { at: [150, 196], pose: 'walk', look: 'girl', height: 90 });
      t(d, 160, 220, c('game\'s over', 'खेल खत्म'), 15, 'primary');
    }, ['night', 'close'], {
      question: c('Why does "Night" win?', '"Night" क्यों जीतती है?'),
      options: [c('The time for play has ended', 'खेल का समय खत्म हो गया'), c('The children are rich', 'बच्चे अमीर हैं'), c('Night is a team', 'रात एक टीम है')],
      answer: 0,
      why: c('When it is dark, the game must stop.', 'अँधेरा होते ही खेल रोकना पड़ता है।'),
    }),
  ],
};

const poemCraft: Lesson = {
  id: 'english-ch4-winner-craft',
  section: 'poem',
  title: c('How the poet writes', 'कवि कैसे लिखता है'),
  steps: [
    step('pattern', c('The poet puts one word on each line: I / can\'t / even / catch / my / breath. It shows the children gasping.', 'कवि हर पंक्ति में एक शब्द रखता है। इससे बच्चों का हाँफना दिखता है।'), d => {
      ['I', 'can\'t', 'even', 'catch', 'my', 'breath'].forEach((w, i) => {
        d.after(0.4);
        t(d, 120, 50 + i * 28, w, 18);
      });
      t(d, 230, 120, c('out of breath', 'साँस फूलना'), 14, 'accent');
    }, ['line', 'catch']),
    step('person', c('"Night wins!" gives a human quality to night. This is personification.', '"Night wins!" में रात को इंसान की तरह दिखाया गया है। इसे मानवीकरण (personification) कहते हैं।'), d => {
      thing(d, 'moon', { at: [100, 100], size: 28 });
      smile(d, 112, 100, 11, true);
      thing(d, 'star', { at: [190, 70], size: 10 });
      front(d, { at: [240, 190], pose: 'armsUp', height: 90 });
      t(d, 160, 215, 'Night wins!', 16, 'primary');
    }, ['night'], {
      question: c('"The sun played hide-and-seek with the clouds" is...', '"The sun played hide-and-seek with the clouds" क्या है?'),
      options: [c('personification', 'मानवीकरण (personification)'), c('a riddle', 'एक पहेली'), c('a number', 'एक संख्या')],
      answer: 0,
      why: c('The sun is given a human action.', 'सूरज को इंसान जैसा काम करते दिखाया गया।'),
    }),
    step('water', c('A creek is a water body. Other water bodies: river, lake, pond, sea.', 'Creek एक जल-स्रोत है। और जल-स्रोत: river, lake, pond, sea।'), d => {
      d.circle([160, 110], 36, { stroke: 3, role: 'primary' });
      t(d, 160, 105, 'water', 14, 'primary');
      t(d, 160, 122, 'bodies', 14, 'primary');
      [['river', 50, 50], ['lake', 270, 50], ['pond', 50, 180], ['sea', 270, 180]].forEach(([w, x, y], i) => {
        d.after(0.4);
        d.line([160 + (Number(x) - 160) * 0.25, 110 + (Number(y) - 110) * 0.25], [Number(x) + (x === 50 ? 30 : -30), Number(y) + (y === 50 ? 10 : -10)], { stroke: 2, dash: i % 2 === 0 });
        t(d, Number(x), Number(y), String(w), 16);
      });
    }, []),
  ],
};

// ---------------------------------------------------------------- Yoga
const yogaMeaning: Lesson = {
  id: 'english-ch4-yoga-meaning',
  section: 'yoga',
  title: c('What yoga means', 'योग का अर्थ'),
  steps: [
    step('join', c('The word "yoga" comes from the Sanskrit "yuj". It means to join or to unite.', '"योग" शब्द संस्कृत के "युज" से आया है। इसका अर्थ है जोड़ना।'), d => {
      front(d, { at: [160, 190], pose: 'tree', height: 120 });
      t(d, 70, 80, c('mind', 'मन'), 16);
      t(d, 250, 80, c('body', 'शरीर'), 16);
      d.line([95, 80], [130, 80], { stroke: 2, dash: true });
      d.line([190, 80], [220, 80], { stroke: 2, dash: true });
    }, ['yoga', 'body', 'mind']),
    step('ancient', c('Yoga started in ancient India. Sage Patanjali wrote it down in the Yoga Sutras.', 'योग प्राचीन भारत में शुरू हुआ। ऋषि पतंजलि ने इसे योग सूत्र में लिखा।'), d => {
      ground(d);
      front(d, { at: [120, 196], pose: 'sitCrossed', height: 100 });
      thing(d, 'book', { at: [240, 130], size: 28 });
      t(d, 240, 180, 'Yoga Sutras', 14, 'primary');
      t(d, 120, 218, 'Patanjali', 14, 'primary');
    }, ['yoga']),
    step('unity', c('Yoga shows unity: mind and body, thought and action, human and nature.', 'योग एकता दिखाता है: मन और शरीर, विचार और कर्म, मनुष्य और प्रकृति।'), d => {
      [['mind', 'body', 55], ['thought', 'action', 105], ['human', 'nature', 155]].forEach(([a, b, y], i) => {
        d.after(0.5);
        t(d, 70, Number(y), String(a), 16);
        d.line([115, Number(y) - 5], [205, Number(y) - 5], { stroke: 3, role: 'primary' });
        t(d, 250, Number(y), String(b), 16);
        if (i === 2) t(d, 160, 205, c('unity', 'एकता'), 16, 'accent');
      });
    }, ['yoga', 'body', 'mind'], {
      question: c('What does "yuj" mean?', '"युज" का क्या अर्थ है?'),
      options: [c('to join', 'जोड़ना'), c('to run', 'दौड़ना'), c('to sleep', 'सोना')],
      answer: 0,
      why: c('Yoga means to join or unite.', 'योग का अर्थ है जोड़ना।'),
    }),
  ],
};

const yogaBenefits: Lesson = {
  id: 'english-ch4-yoga-benefits',
  section: 'yoga',
  title: c('Benefits of yoga', 'योग के लाभ'),
  steps: [
    step('body', c('Asanas (postures) stretch and strengthen muscles. They give flexibility and balance.', 'आसन (मुद्राएँ) माँसपेशियों को खींचते और मज़बूत करते हैं। लचीलापन और संतुलन बढ़ता है।'), d => {
      front(d, { at: [70, 190], pose: 'tree', height: 105 });
      d.after(0.6);
      front(d, { at: [160, 190], pose: 'triangle', height: 105 });
      d.after(0.6);
      front(d, { at: [250, 190], pose: 'oneLeg', height: 105 });
      t(d, 160, 215, c('strength, flexibility, balance', 'ताकत, लचीलापन, संतुलन'), 14, 'primary');
    }, ['yoga', 'exercise', 'body']),
    step('calm', c('Breathing and meditation calm the mind. They lessen stress and give better sleep.', 'साँस के अभ्यास और ध्यान मन को शांत करते हैं। तनाव घटता है और नींद अच्छी आती है।'), d => {
      front(d, { at: [130, 190], pose: 'sitCrossed', height: 110 });
      [0, 1, 2].forEach(i => d.circle([190 + i * 14, 110 - i * 14], 4 + i * 3, { role: 'primary', stroke: 2, at: i * 0.4 }));
      thing(d, 'moon', { at: [260, 60], size: 16 });
      t(d, 235, 150, c('calm, sleep', 'शांति, नींद'), 14, 'primary');
    }, ['mind', 'health']),
    step('heart', c('Yoga helps the heart and the immune system. It can help burn calories.', 'योग हृदय और रोग-प्रतिरोधक क्षमता में मदद करता है। इससे कैलोरी भी जलती है।'), d => {
      heart(d, 110, 100, 36, 'accent');
      t(d, 110, 170, c('healthy heart', 'स्वस्थ हृदय'), 14);
      d.after(0.6);
      d.circle([230, 100], 30, { stroke: 3, role: 'primary' });
      tick(d, 230, 100);
      t(d, 230, 170, c('strong body', 'मज़बूत शरीर'), 14);
    }, ['health', 'wellness']),
    step('app', c('On 20 June 2021 the WHO launched the mYoga app, with free videos and audio to teach yoga.', '20 जून 2021 को WHO ने mYoga ऐप शुरू किया, जिसमें योग सिखाने के मुफ़्त वीडियो और ऑडियो हैं।'), d => {
      d.rect([120, 30], [200, 170], { stroke: 3 });
      front(d, { at: [160, 140], pose: 'tree', height: 70 });
      t(d, 160, 190, 'WHO mYoga', 16, 'primary');
      t(d, 250, 100, c('free', 'मुफ़्त'), 14, 'accent');
    }, ['yoga'], {
      question: c('Which is a benefit of yoga?', 'इनमें योग का लाभ कौन-सा है?'),
      options: [c('Calmer mind, less stress', 'शांत मन, कम तनाव'), c('More noise', 'ज़्यादा शोर'), c('Less sleep', 'कम नींद')],
      answer: 0,
      why: c('Breathing and meditation relax the mind.', 'साँस और ध्यान मन को आराम देते हैं।'),
    }),
  ],
};

const practiceWords: Lesson = {
  id: 'english-ch4-practice-practise',
  section: 'words',
  title: c('practice and practise', 'practice और practise'),
  steps: [
    step('noun', c('"Practice" with c is a noun. It is the actual doing: "a regular practice of stretching".', '"Practice" (c से) संज्ञा है। यह अभ्यास का नाम है: "a regular practice of stretching"।'), d => {
      box(d, [90, 60], [230, 110], 'practice', 'primary', 22);
      t(d, 160, 140, c('noun = a name', 'संज्ञा = नाम'), 15);
      t(d, 160, 175, 'a daily practice', 16);
    }, ['practice']),
    step('verb', c('"Practise" with s is a verb. It is doing again and again: "I practise yoga every day".', '"Practise" (s से) क्रिया है। इसका अर्थ बार-बार करना है: "I practise yoga every day"।'), d => {
      box(d, [90, 60], [230, 110], 'practise', 'accent', 22);
      t(d, 160, 140, c('verb = an action', 'क्रिया = काम'), 15);
      front(d, { at: [260, 190], pose: 'tree', height: 80 });
      t(d, 130, 175, 'I practise yoga', 16);
    }, ['practice', 'verb'], {
      question: c('I ___ deep breathing when I feel stressed.', 'खाली जगह भरो: I ___ deep breathing when I feel stressed.'),
      options: [c('practise', 'practise'), c('practice', 'practice')],
      answer: 0,
      why: c('Here we need a verb, so "practise".', 'यहाँ क्रिया चाहिए, इसलिए "practise"।'),
    }),
    step('advice', c('Same idea: "advice" (c) is a noun and "advise" (s) is a verb.', 'यही नियम: "advice" (c) संज्ञा है और "advise" (s) क्रिया।'), d => {
      box(d, [40, 70], [150, 115], 'advice', 'primary', 20);
      t(d, 95, 140, c('noun', 'संज्ञा'), 14);
      box(d, [170, 70], [280, 115], 'advise', 'accent', 20);
      t(d, 225, 140, c('verb', 'क्रिया'), 14);
    }, ['noun', 'verb']),
  ],
};

export const CHAPTER_4: Chapter = {
  subject: 'english',
  number: 4,
  topicId: 'class6.english.4',
  title: { en: 'Sports and Wellness', hi: 'खेल और स्वास्थ्य' },
  sections: [
    { id: 'story', title: SECTIONS.story, ref: '4' },
    { id: 'poem', title: SECTIONS.poem, ref: '4' },
    { id: 'yoga', title: SECTIONS.yoga, ref: '4' },
    { id: 'words', title: SECTIONS.words, ref: '4' },
  ],
  lessons: [wantsToWin, meetsSurya, cheating, change, sportingSpirit, storyWords, sportspersons, evening, poemCraft, yogaMeaning, yogaBenefits, pastPerfect, magicWords, practiceWords],
};
