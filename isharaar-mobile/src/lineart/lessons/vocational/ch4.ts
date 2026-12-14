/**
 * Class 6 Vocational Education, chapter 4: Animation and Games (एनिमेशन और खेल). Book: Class_6_Books/vocational/fhkb104.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `vocational-ch4-`. Test: __tests__/lineart/vocational/chapter4.test.ts.
 *
 * The book is one project with ten activities: think about games, make a model, play online games, see
 * Scratch games, make sprites, program them, a birthday card, a storyboard, code the game, test it.
 * Every picture here is drawn from scratch (a cat-like sprite, blocks, monitors); nothing is traced.
 */
import { animal, front, ground, glyph, person, thing } from '@/lineart/gen/figures';
import {
  BULB,
  CROSS,
  FLAG,
  NOTE,
  PHONE,
  SPEAKER,
  SPRITE,
  TICK,
  arrow,
  blocks,
  card,
  flowRow,
  monitor,
  say,
  stepList,
} from '@/lineart/gen/vocational/kit456';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const b = (en: string, hi: string): Bi => ({ en, hi });

/** The eight groups of Scratch blocks the book lists (activity 9). */
export const BLOCK_GROUPS: Bi[] = [
  b('Motion', 'गति'),
  b('Looks', 'रूप'),
  b('Sound', 'ध्वनि'),
  b('Events', 'घटना'),
  b('Control', 'नियंत्रण'),
  b('Sensing', 'संवेदन'),
  b('Operators', 'संचालक'),
  b('Variables', 'चर'),
];

/** The parts of the storyboard card of the book (figure 4.11), top to bottom. */
export const STORYBOARD_PARTS: Bi[] = [
  b('Story name', 'कहानी का नाम'),
  b('Scene number', 'दृश्य क्रमांक'),
  b('Background', 'पृष्ठभूमि'),
  b('Characters', 'पात्र'),
  b('Actions', 'एक्शन्स'),
  b('Sound', 'ध्वनि'),
];

/** Activity 10: after you finish, you test in this order. */
export const TEST_ORDER: Bi[] = [
  b('Share', 'साझा करो'),
  b('Group plays', 'समूह खेले'),
  b('Take advice', 'सुझाव लो'),
  b('Improve', 'सुधार करो'),
];

const intro: Lesson = {
  id: 'vocational-ch4-coding',
  section: 'intro',
  title: b('What coding is', 'कोडिंग क्या है'),
  steps: [
    step(
      'games',
      b('On a phone or computer you play games and watch animations. Things move and answer when you press.', 'फोन या संगणक पर हम खेल खेलते और एनिमेशन देखते हैं। दबाने पर चीजें चलती और प्रतिक्रिया देती हैं।'),
      d => {
        monitor(d, 40, 50, 130, 96);
        d.circle([105, 98], 10, { role: 'accent', stroke: 2.5, dur: 0.3 });
        d.dot([[65, 98], [145, 98], [65, 98]], { role: 'primary', dur: 3, r: 6 });
        glyph(d, PHONE, { at: [240, 98], size: 38 });
        say(d, [105, 190], b('Computer', 'संगणक'));
        say(d, [240, 190], b('Phone', 'फोन'));
      },
      ['computer', 'game', 'animation', 'screen'],
    ),
    step(
      'programmer',
      b('A programmer makes games with coding. Coding means writing instructions for the computer.', 'प्रोग्रामर कोडिंग से खेल बनाता है। कोडिंग का अर्थ है संगणक के लिए निर्देश लिखना।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'stand', look: 'adult', height: 110 });
        card(d, 122, 90, 70, 36, b('Code', 'कोड'), { at: 0.6, role: 'primary' });
        arrow(d, [194, 108], [220, 108], { at: 1 });
        monitor(d, 222, 70, 70, 56, { at: 1.2 });
        say(d, [70, 214], b('Programmer', 'प्रोग्रामर'), { size: 13 });
      },
      ['coding', 'codes', 'instructions', 'computer'],
    ),
    step(
      'program',
      b('Many instructions, one after another, are called a program. The computer follows them in order.', 'निर्देशों की एक के बाद एक श्रृंखला को प्रोग्राम कहते हैं। संगणक उन्हें क्रम से मानता है।'),
      d => {
        [b('1  Go', '1  चलो'), b('2  Jump', '2  कूदो'), b('3  Say', '3  बोलो')].forEach((t, i) => {
          card(d, 40, 46 + i * 44, 100, 36, t, { at: i * 0.7 });
        });
        d.text([90, 40], b('Program', 'प्रोग्राम'), { size: 14, role: 'primary', at: 2 });
        arrow(d, [146, 110], [180, 110], { at: 2.2 });
        monitor(d, 184, 70, 100, 76, { at: 2.4 });
        glyph(d, SPRITE, { at: [234, 108], size: 20, start: 2.8 });
      },
      ['instructions', 'computer'],
      {
        question: b('A set of instructions for a computer is called a...', 'संगणक के लिए निर्देशों की श्रृंखला को क्या कहते हैं?'),
        options: [b('program', 'प्रोग्राम'), b('picture', 'चित्र'), b('folder', 'फोल्डर')],
        answer: 0,
        why: b('A series of instructions is a program.', 'निर्देशों की श्रृंखला को प्रोग्राम कहते हैं।'),
      },
    ),
  ],
};

const team: Lesson = {
  id: 'vocational-ch4-team',
  section: 'intro',
  title: b('Who makes a game', 'खेल कौन बनाता है'),
  steps: [
    step(
      'idea',
      b('Every game starts with an idea. Designers grow the idea and make it better.', 'हर खेल एक विचार से शुरू होता है। डिजाइनर विचार को विकसित और बेहतर करते हैं।'),
      d => {
        glyph(d, BULB, { at: [100, 100], size: 30 });
        arrow(d, [136, 100], [172, 100], { at: 0.8 });
        card(d, 176, 76, 100, 48, b('Better idea', 'बेहतर विचार'), { at: 1.2, role: 'primary' });
        say(d, [100, 170], b('Designer', 'डिजाइनर'));
      },
      [],
    ),
    step(
      'artist-programmer',
      b('Artists make the pictures. Programmers write the code that makes them move.', 'कलाकार चित्र बनाते हैं। प्रोग्रामर कोड लिखकर उन्हें चलाते हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 192], pose: 'hold', look: 'girl', height: 100 });
        thing(d, 'brush', { at: [124, 150], size: 14 });
        person(d, { at: [210, 192], pose: 'sit', look: 'boy', height: 100, start: 1 });
        monitor(d, 232, 110, 52, 40, { at: 1.2 });
        say(d, [90, 212], b('Artist', 'कलाकार'), { size: 13 });
        say(d, [226, 212], b('Programmer', 'प्रोग्रामर'), { size: 13 });
      },
      ['coding', 'character'],
      {
        question: b('Who writes the code?', 'कोड कौन लिखता है?'),
        options: [b('The programmer', 'प्रोग्रामर'), b('The artist', 'कलाकार')],
        answer: 0,
        why: b('Programmers write code. Artists make the pictures.', 'प्रोग्रामर कोड लिखते हैं। कलाकार चित्र बनाते हैं।'),
      },
    ),
  ],
};

const language: Lesson = {
  id: 'vocational-ch4-language',
  section: 'intro',
  title: b('Languages for devices', 'उपकरणों की भाषा'),
  steps: [
    step(
      'talk',
      b('We use languages to talk to each other. Programmers use a programming language to talk to devices.', 'हम बात करने के लिए भाषा का उपयोग करते हैं। प्रोग्रामर उपकरणों से बात करने के लिए प्रोग्रामिंग भाषा का उपयोग करते हैं।'),
      d => {
        ground(d);
        person(d, { at: [60, 190], pose: 'say', look: 'girl', height: 90 });
        person(d, { at: [130, 190], pose: 'stand', look: 'boy', height: 90, facing: 'left' });
        arrow(d, [160, 120], [188, 120], { at: 1, role: 'primary' });
        monitor(d, 192, 90, 80, 60, { at: 1.4 });
        glyph(d, PHONE, { at: [290, 120], size: 20, start: 1.6 });
      },
      ['language', 'computer'],
    ),
    step(
      'devices',
      b('Computers, phones, tablets, smartwatches, satellites and driverless cars all follow code.', 'संगणक, फोन, टैबलेट, स्मार्टवॉच, उपग्रह और चालकरहित कारें सब कोड से चलते हैं।'),
      d => {
        card(d, 108, 40, 104, 32, b('Code', 'कोड'), { role: 'primary' });
        [[44, 'Computer', 'संगणक'], [124, 'Phone', 'फोन'], [204, 'Watch', 'स्मार्टवॉच'], [284, 'Car', 'कार']].forEach(([x, en, hi], i) => {
          arrow(d, [160, 74], [x as number, 124], { at: 0.5 + i * 0.4 });
          card(d, (x as number) - 34, 128, 68, 40, b(en as string, hi as string), { at: 0.7 + i * 0.4, size: 12 });
        });
      },
      ['computer', 'language'],
    ),
    step(
      'visual',
      b('Scratch is a visual programming language. You join blocks, not long lines of code.', 'स्क्रैच एक विजुअल प्रोग्रामिंग भाषा है। इसमें लंबे कोड के बजाय ब्लॉक जोड़े जाते हैं।'),
      d => {
        d.text([80, 44], b('Long code', 'लंबा कोड'), { size: 14 });
        [60, 78, 96, 114, 132].forEach((y, i) => d.line([40, y], [40 + 70 - (i % 3) * 14, y], { role: 'grid', stroke: 3 }));
        d.text([240, 44], b('Blocks', 'ब्लॉक'), { size: 14, role: 'primary', at: 1 });
        blocks(d, 195, 60, 90, ['', '', ''], { at: 1.2, h: 32 });
        d.line([150, 60], [150, 160], { role: 'grid', dash: true });
      },
      ['scratch', 'block'],
    ),
  ],
};

const blocksLesson: Lesson = {
  id: 'vocational-ch4-blocks',
  section: 'intro',
  title: b('Blocks in Scratch', 'स्क्रैच में ब्लॉक'),
  steps: [
    step(
      'stack',
      b('Blocks snap together like puzzle pieces. This code: press start, move 10 steps, say Hello.', 'ब्लॉक पहेली के टुकड़ों की तरह जुड़ते हैं। इस कोड में: स्टार्ट दबाओ, 10 कदम चलो, "हैलो" कहो।'),
      d => {
        glyph(d, FLAG, { at: [60, 70], size: 18 });
        blocks(d, 90, 50, 190, [b('When start is pressed', 'स्टार्ट दबाने पर'), b('Move 10 steps', '10 कदम चलो'), b('Say "Hello"', '"हैलो" कहो')], {
          every: 0.8,
          roles: ['accent', 'primary', 'primary'],
        });
        say(d, [185, 170], b('A code stack', 'कोड की कतार'), { size: 13, at: 2.6 });
      },
      ['block', 'codes', 'click'],
    ),
    step(
      'run',
      b('Press start. The cat moves 10 steps and says Hello.', 'स्टार्ट दबाओ। बिल्ली 10 कदम चलती है और "हैलो" कहती है।'),
      d => {
        ground(d, 170);
        glyph(d, SPRITE, { at: [80, 140], size: 24 });
        glyph(d, SPRITE, { at: [80, 140], size: 24, start: 0.8, move: { at: 0.8, dur: 1.2, translate: [90, 0] } });
        d.line([80, 182], [170, 182], { role: 'primary', stroke: 2.5, at: 0.8, dur: 1.2 });
        d.text([200, 82], b('Hello', 'हैलो'), { size: 16, at: 2.2 });
        d.path([[168, 112], [178, 96], [186, 98]], { role: 'grid', at: 2.2 });
        say(d, [125, 206], b('10 steps', '10 कदम'), { size: 14 });
      },
      ['click', 'button'],
    ),
    step(
      'groups',
      b('Blocks come in groups: motion, looks, sound, events, control, sensing, operators and variables.', 'ब्लॉक के समूह हैं: गति, रूप, ध्वनि, घटना, नियंत्रण, संवेदन, संचालक और चर।'),
      d => {
        BLOCK_GROUPS.forEach((g, i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          card(d, 44 + col * 120, 38 + row * 44, 110, 34, g, { at: i * 0.35, size: 13 });
        });
      },
      ['block'],
      {
        question: b('Which group of blocks moves a sprite?', 'कौन-सा ब्लॉक समूह स्प्राइट को चलाता है?'),
        options: [b('Motion', 'गति'), b('Sound', 'ध्वनि'), b('Variables', 'चर')],
        answer: 0,
        why: b('Motion blocks move the sprite.', 'गति ब्लॉक स्प्राइट को चलाते हैं।'),
      },
    ),
  ],
};

const safe: Lesson = {
  id: 'vocational-ch4-safe',
  section: 'intro',
  title: b('Staying safe', 'सुरक्षित रहना'),
  steps: [
    step(
      'internet',
      b('With your teacher, make a list of do and do not for the internet. Follow it. Ask your teacher if unsure.', 'शिक्षक के साथ अंतर्जाल के लिए "करें" और "ना करें" की सूची बनाओ। उसका पालन करो। संदेह हो तो शिक्षक से पूछो।'),
      d => {
        d.text([100, 44], b('Do', 'करें'), { size: 16, role: 'primary' });
        d.text([232, 44], b('Do not', 'ना करें'), { size: 16, role: 'accent' });
        d.line([166, 36], [166, 196], { role: 'grid', dash: true });
        glyph(d, TICK, { at: [48, 90], size: 12, start: 0.5 });
        d.text([66, 95], b('Ask the teacher', 'शिक्षक से पूछो'), { size: 13, anchor: 'start', at: 0.6 });
        glyph(d, TICK, { at: [48, 140], size: 12, start: 1.2 });
        d.text([66, 145], b('Follow the list', 'सूची मानो'), { size: 13, anchor: 'start', at: 1.3 });
        glyph(d, CROSS, { at: [182, 90], size: 12, start: 1.9 });
        d.text([198, 95], b('Share secrets', 'निजी बातें बताना'), { size: 13, anchor: 'start', at: 2 });
      },
      ['online', 'safe', 'rule'],
    ),
    step(
      'screen',
      b('Too much screen time is not good. Play outside too, and limit your screen time as your family says.', 'बहुत अधिक स्क्रीन समय अच्छा नहीं। बाहर भी खेलो और परिवार के कहे अनुसार स्क्रीन समय सीमित रखो।'),
      d => {
        ground(d);
        monitor(d, 36, 70, 80, 60);
        d.text([76, 168], b('Screen', 'स्क्रीन'), { size: 14 });
        d.line([150, 46], [150, 190], { role: 'grid', dash: true });
        person(d, { at: [210, 192], pose: 'kick', look: 'boy', height: 100 });
        thing(d, 'ball', { at: [262, 178], size: 11, start: 0.8 });
        d.text([232, 214], b('Play outside', 'बाहर खेलो'), { size: 14 });
      },
      ['screen', 'game'],
      {
        question: b('What should you do besides screen time?', 'स्क्रीन समय के अलावा क्या करना चाहिए?'),
        options: [b('Play outside', 'बाहर खेलना'), b('Watch more screens', 'और स्क्रीन देखना')],
        answer: 0,
        why: b('Outdoor play is good for body and mind.', 'बाहर खेलना शरीर और मस्तिष्क के लिए अच्छा है।'),
      },
    ),
  ],
};

const kinds: Lesson = {
  id: 'vocational-ch4-games',
  section: 'play',
  title: b('Games we play', 'हम कौन-से खेल खेलते हैं'),
  steps: [
    step(
      'in-out',
      b('Outdoor games are played outside, such as cricket. Indoor games are played inside, such as ludo and chess.', 'आउटडोर खेल बाहर खेले जाते हैं, जैसे क्रिकेट। इनडोर खेल घर के अंदर खेले जाते हैं, जैसे लूडो और शतरंज।'),
      d => {
        d.line([160, 36], [160, 200], { role: 'grid', dash: true });
        d.text([90, 44], b('Outdoor', 'आउटडोर'), { size: 15, role: 'primary' });
        d.text([230, 44], b('Indoor', 'इनडोर'), { size: 15, role: 'accent' });
        ground(d, 190, { at: 0 });
        person(d, { at: [70, 190], pose: 'throw', look: 'boy', height: 96 });
        thing(d, 'ball', { at: [124, 120], size: 10, start: 0.8 });
        thing(d, 'sun', { at: [135, 70], size: 12 });
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) d.rect([190 + c * 24, 90 + r * 24], [214 + c * 24, 114 + r * 24], { role: (r + c) % 2 ? 'grid' : 'ink', at: 1 });
      },
      ['game'],
      {
        question: b('Ludo is an...', 'लूडो एक कैसा खेल है?'),
        options: [b('indoor game', 'इनडोर खेल'), b('outdoor game', 'आउटडोर खेल')],
        answer: 0,
        why: b('Ludo is played inside the house.', 'लूडो घर के अंदर खेला जाता है।'),
      },
    ),
    step(
      'parts',
      b('Think about a game you like: why you play it, how many can play, and what rules it has.', 'अपने पसंदीदा खेल के बारे में सोचो: क्यों खेलते हैं, कितने खिलाड़ी हैं और कौन-से नियम हैं।'),
      d => {
        card(d, 108, 40, 104, 34, b('My game', 'मेरा खेल'), { role: 'primary' });
        [[52, 'Why?', 'क्यों?'], [160, 'Players', 'खिलाड़ी'], [268, 'Rules', 'नियम']].forEach(([x, en, hi], i) => {
          arrow(d, [160, 76], [x as number, 116], { at: 0.5 + i * 0.5 });
          card(d, (x as number) - 40, 118, 80, 38, b(en as string, hi as string), { at: 0.7 + i * 0.5 });
        });
      },
      ['game', 'rule', 'favourite'],
    ),
    step(
      'model',
      b('Make a model of your favourite game from craft things. For ludo, use cardboard and buttons for the board.', 'अपने पसंदीदा खेल का प्रारूप शिल्प सामग्री से बनाओ। लूडो के लिए कार्डबोर्ड और बटनों से बोर्ड बनाओ।'),
      d => {
        d.rect([80, 50], [240, 190], { role: 'ink', stroke: 3 });
        for (let i = 1; i < 4; i++) {
          d.line([80 + i * 40, 50], [80 + i * 40, 190], { role: 'grid', at: 0.3 });
          d.line([80, 50 + i * 35], [240, 50 + i * 35], { role: 'grid', at: 0.3 });
        }
        ([[100, 68], [180, 138], [220, 68], [140, 173]] as const).forEach((c, i) => {
          d.circle(c, 9, { role: i % 2 ? 'accent' : 'primary', at: 0.8 + i * 0.4, stroke: 2.5 });
          d.circle(c, 3, { role: 'ink', at: 0.8 + i * 0.4 });
        });
        say(d, [160, 212], b('Cardboard + buttons', 'कार्डबोर्ड + बटन'), { size: 13 });
      },
      ['model', 'game'],
    ),
  ],
};

const online: Lesson = {
  id: 'vocational-ch4-online',
  section: 'play',
  title: b('Online games', 'ऑनलाइन खेल'),
  steps: [
    step(
      'look',
      b('Play some online games. Look for rules, characters, a coloured background and music.', 'कुछ ऑनलाइन खेल खेलो। देखो: नियम, पात्र, रंगीन पृष्ठभूमि और संगीत हैं या नहीं।'),
      d => {
        monitor(d, 34, 52, 150, 112);
        d.rect([48, 66], [170, 134], { role: 'tint', fill: 'tint', fillOpacity: 0.2, at: 0.3 });
        glyph(d, SPRITE, { at: [108, 106], size: 20, start: 0.5 });
        glyph(d, NOTE, { at: [150, 84], size: 10, start: 0.9 });
        ([['Rules', 'नियम'], ['Characters', 'पात्र'], ['Background', 'पृष्ठभूमि'], ['Music', 'संगीत']] as const).forEach(([en, hi], i) => {
          glyph(d, TICK, { at: [212, 66 + i * 30], size: 9, start: 1 + i * 0.5 });
          d.text([226, 71 + i * 30], b(en, hi), { size: 13, anchor: 'start', at: 1.1 + i * 0.5 });
        });
      },
      ['online', 'game', 'character', 'background'],
    ),
    step(
      'interesting',
      b('Ask: was the game fun and a challenge? If not, how could you make it more fun?', 'सोचो: क्या खेल रोचक और चुनौतीपूर्ण था? यदि नहीं, तो उसे और रोचक कैसे बनाएँ?'),
      d => {
        ground(d);
        person(d, { at: [90, 192], pose: 'say', look: 'girl', height: 110 });
        glyph(d, BULB, { at: [190, 92], size: 24, start: 0.8 });
        d.text([240, 100], b('More fun?', 'और रोचक?'), { size: 15, at: 1.2 });
      },
      ['challenge', 'game'],
    ),
  ],
};

const account: Lesson = {
  id: 'vocational-ch4-account',
  section: 'scratch',
  title: b('Start with Scratch', 'स्क्रैच शुरू करें'),
  steps: [
    step(
      'search',
      b('Open the Scratch website. To make an account, you log in there.', 'स्क्रैच की वेबसाइट खोलो। खाता बनाने के लिए वहाँ लॉगिन करना होता है।'),
      d => {
        monitor(d, 60, 44, 200, 130);
        d.rect([76, 60], [244, 80], { role: 'ink', at: 0.3 });
        d.text([160, 76], 'Scratch', { size: 14, at: 0.5 });
        glyph(d, SPRITE, { at: [130, 128], size: 22, start: 0.8 });
        card(d, 170, 112, 62, 30, b('Log in', 'लॉगिन'), { at: 1.2, role: 'primary', size: 13 });
      },
      ['scratch', 'website', 'click'],
    ),
    step(
      'email',
      b('Use an email id to open the account. Take permission from your teacher or a family member first.', 'ईमेल आईडी से खाता खोलो। पहले शिक्षक या परिवार के सदस्य से अनुमति लो।'),
      d => {
        ground(d);
        person(d, { at: [80, 192], pose: 'stand', look: 'adult', height: 110 });
        person(d, { at: [150, 192], pose: 'stand', look: 'girl', height: 90, facing: 'left' });
        card(d, 190, 90, 98, 40, 'email', { at: 0.8, role: 'primary' });
        glyph(d, TICK, { at: [200, 148], size: 10, start: 1.4 });
        d.text([214, 153], b('Permission', 'अनुमति'), { size: 13, anchor: 'start', at: 1.5 });
      },
      ['safe', 'help'],
      {
        question: b('Whose permission do you take to use an email id?', 'ईमेल आईडी के लिए किसकी अनुमति लेनी चाहिए?'),
        options: [b('Teacher or family member', 'शिक्षक या परिवार का सदस्य'), b('A stranger online', 'अंतर्जाल का कोई अजनबी')],
        answer: 0,
        why: b('Ask a trusted grown-up first.', 'पहले किसी भरोसेमंद बड़े से पूछो।'),
      },
    ),
    step(
      'create',
      b('Click the Create button to make the account. Now you can start using Scratch.', 'खाता बनाने के लिए "क्रिएट" बटन पर क्लिक करो। अब तुम स्क्रैच का उपयोग शुरू कर सकते हो।'),
      d => {
        monitor(d, 70, 50, 180, 110);
        card(d, 118, 90, 84, 34, b('Create', 'क्रिएट'), { at: 0.5, role: 'primary', size: 15 });
        d.path([[170, 150], [158, 130], [165, 128]], { role: 'accent', stroke: 3, at: 1 });
        glyph(d, TICK, { at: [232, 80], size: 10, start: 1.6 });
      },
      ['button', 'click', 'scratch'],
    ),
  ],
};

const sprites: Lesson = {
  id: 'vocational-ch4-sprites',
  section: 'scratch',
  title: b('Sprites and backdrops', 'स्प्राइट और बैकड्रॉप'),
  steps: [
    step(
      'stage',
      b('The sprite is the character. The backdrop is the background. Objects can be added too.', 'स्प्राइट पात्र है। बैकड्रॉप पृष्ठभूमि है। वस्तुएँ भी जोड़ी जा सकती हैं।'),
      d => {
        d.rect([50, 40], [270, 170], { role: 'ink', stroke: 3 });
        d.rect([52, 130], [268, 168], { role: 'tint', fill: 'tint', fillOpacity: 0.25, at: 0.3 });
        glyph(d, SPRITE, { at: [120, 112], size: 20, start: 0.6 });
        thing(d, 'ball', { at: [210, 140], size: 12, start: 1.1 });
        say(d, [120, 190], b('Sprite', 'स्प्राइट'), { size: 13, at: 0.8 });
        say(d, [210, 190], b('Object', 'वस्तु'), { size: 13, at: 1.2 });
        say(d, [160, 210], b('Backdrop = background', 'बैकड्रॉप = पृष्ठभूमि'), { size: 13, at: 1.6 });
      },
      ['character', 'background', 'scratch'],
    ),
    step(
      'costume',
      b('You can change the costume of a sprite. The same sprite then looks different.', 'स्प्राइट की पोशाक बदली जा सकती है। तब वही स्प्राइट अलग दिखता है।'),
      d => {
        glyph(d, SPRITE, { at: [100, 110], size: 28, hideAt: 1.2 });
        glyph(d, SPRITE, { at: [100, 110], size: 28, start: 1.4 });
        d.poly([[80, 90], [100, 62], [120, 90]], { role: 'accent', at: 1.5, stroke: 2.5 });
        arrow(d, [150, 110], [190, 110], { at: 0.6 });
        say(d, [100, 175], b('Before', 'पहले'), { size: 13 });
        card(d, 194, 90, 86, 40, b('New costume', 'नई पोशाक'), { at: 1.6, role: 'primary', size: 13 });
      },
      ['change', 'character'],
    ),
    step(
      'bring',
      b('Pick a built-in sprite, upload a picture from the internet or camera, or draw your own.', 'पहले से बना स्प्राइट चुनो, अंतर्जाल या कैमरे की छवि भेजो, या स्वयं बनाओ।'),
      d => {
        [[b('Built-in', 'पहले से बना'), 0], [b('Upload', 'छवि भेजो'), 1], [b('Draw', 'स्वयं बनाओ'), 2]].forEach(([t, i]) => {
          const x = 36 + (i as number) * 90;
          card(d, x, 70, 80, 80, null, { at: (i as number) * 0.7 });
          glyph(d, SPRITE, { at: [x + 40, 100], size: 18, start: (i as number) * 0.7 + 0.3, dash: i === 2 });
          say(d, [x + 40, 140], t as Bi, { size: 12 });
        });
      },
      ['character', 'learn'],
      {
        question: b('A sprite is...', 'स्प्राइट क्या है?'),
        options: [b('a character in the project', 'परियोजना का पात्र'), b('a kind of music', 'एक प्रकार का संगीत'), b('an email id', 'एक ईमेल आईडी')],
        answer: 0,
        why: b('A sprite is a character or object you can animate.', 'स्प्राइट वह पात्र या वस्तु है जिसे हम चला सकते हैं।'),
      },
    ),
  ],
};

const aiImage: Lesson = {
  id: 'vocational-ch4-ai-image',
  section: 'scratch',
  title: b('Making a picture with AI', 'ए.आई. से चित्र बनाना'),
  steps: [
    step(
      'prompt',
      b('An AI image maker works from a text prompt: words you type. Say what you want in simple words.', 'ए.आई. इमेज जनरेटर लिखित संकेत (टेक्स्ट प्रॉम्प्ट) से काम करता है। सरल शब्दों में बताओ क्या चाहिए।'),
      d => {
        card(d, 30, 60, 120, 44, b('A cat flying in the sky', 'आसमान में उड़ती बिल्ली'), { at: 0.2, size: 12 });
        arrow(d, [154, 82], [180, 82], { at: 1 });
        d.rect([184, 40], [292, 150], { role: 'ink', stroke: 2.5, at: 1.2 });
        thing(d, 'cloud', { at: [240, 70], size: 22, start: 1.4 });
        glyph(d, SPRITE, { at: [240, 108], size: 16, start: 1.6 });
        say(d, [90, 130], b('Words', 'शब्द'), { size: 13 });
        say(d, [238, 172], b('Picture', 'चित्र'), { size: 13 });
      },
      ['learn', 'online'],
    ),
    step(
      'steps',
      b('Choose a tool with your teacher, type your idea, try styles, change it, then save the picture.', 'शिक्षक की सहायता से टूल चुनो, विचार लिखो, शैलियाँ आजमाओ, बदलाव करो और चित्र सहेजो।'),
      d => {
        stepList(d, [b('Choose a tool', 'टूल चुनो'), b('Type your idea', 'विचार लिखो'), b('Try styles', 'शैलियाँ देखो'), b('Change it', 'बदलाव करो'), b('Save it', 'चित्र सहेजो')], { y: 48, gap: 33, w: 200, every: 0.7, x: 54 });
      },
      ['order', 'step'],
      {
        question: b('What does an AI image maker need from you?', 'ए.आई. इमेज जनरेटर को तुमसे क्या चाहिए?'),
        options: [b('A text prompt', 'लिखित संकेत'), b('A password', 'पासवर्ड'), b('Your address', 'तुम्हारा पता')],
        answer: 0,
        why: b('You type a prompt. Never share private details.', 'तुम संकेत लिखते हो। निजी जानकारी कभी साझा मत करो।'),
      },
    ),
  ],
};

const animate: Lesson = {
  id: 'vocational-ch4-animate',
  section: 'scratch',
  title: b('Making a sprite move', 'स्प्राइट को चलाना'),
  steps: [
    step(
      'motion-looks',
      b('Join motion blocks and looks blocks. The sprite moves and also changes its look.', 'गति और रूप ब्लॉक जोड़ो। स्प्राइट चलता भी है और उसका रूप भी बदलता है।'),
      d => {
        blocks(d, 28, 56, 120, [b('Move 10 steps', '10 कदम चलो'), b('Next costume', 'अगली पोशाक')], { roles: ['primary', 'accent'], every: 0.7, size: 12 });
        ground(d, 170);
        glyph(d, SPRITE, { at: [190, 140], size: 20, hideAt: 1.5 });
        glyph(d, SPRITE, { at: [190, 140], size: 20, start: 1.6, move: { at: 1.6, dur: 1, translate: [70, 0] } });
        d.poly([[172, 118], [190, 94], [208, 118]], { role: 'accent', at: 1.7, stroke: 2.5, move: { at: 1.6, dur: 1, translate: [70, 0] } });
      },
      ['block', 'character'],
    ),
    step(
      'event-control',
      b('Event blocks start the code. Control blocks repeat it. Sound blocks add music.', 'घटना ब्लॉक कोड शुरू करते हैं। नियंत्रण ब्लॉक उसे दोहराते हैं। ध्वनि ब्लॉक संगीत जोड़ते हैं।'),
      d => {
        blocks(d, 28, 50, 150, [b('When start is pressed', 'स्टार्ट दबाने पर'), b('Repeat', 'दोहराओ'), b('Play music', 'संगीत बजाओ')], { roles: ['accent', 'primary', 'primary'], every: 0.7, size: 12 });
        glyph(d, NOTE, { at: [240, 120], size: 22, start: 2.2 });
        glyph(d, SPEAKER, { at: [240, 80], size: 18, start: 2.2 });
      },
      ['event', 'block'],
      {
        question: b('Which blocks start the code when you press start?', 'स्टार्ट दबाने पर कौन-से ब्लॉक कोड शुरू करते हैं?'),
        options: [b('Event blocks', 'घटना ब्लॉक'), b('Sound blocks', 'ध्वनि ब्लॉक'), b('Looks blocks', 'रूप ब्लॉक')],
        answer: 0,
        why: b('An event block starts the action.', 'घटना ब्लॉक कार्य को शुरू करता है।'),
      },
    ),
  ],
};

const birthday: Lesson = {
  id: 'vocational-ch4-birthday',
  section: 'scratch',
  title: b('A birthday card', 'जन्मदिन कार्ड'),
  steps: [
    step(
      'photo',
      b('Use your friend\'s name or picture as a sprite. Always take permission before taking a picture.', 'मित्र का नाम या चित्र स्प्राइट के रूप में लो। चित्र लेने से पहले अनुमति जरूर लो।'),
      d => {
        ground(d);
        person(d, { at: [80, 192], pose: 'stand', look: 'girl', height: 100 });
        person(d, { at: [160, 192], pose: 'stand', look: 'boy', height: 100, facing: 'left' });
        card(d, 200, 70, 90, 50, b('May I?', 'क्या मैं ले लूँ?'), { at: 0.8, size: 13 });
        glyph(d, TICK, { at: [244, 152], size: 12, start: 1.6 });
      },
      ['friend', 'birthday', 'safe'],
    ),
    step(
      'make',
      b('Combine motion, looks, control and event blocks to make a moving birthday message with music.', 'गति, रूप, नियंत्रण और घटना ब्लॉक मिलाकर संगीत वाला चलता जन्मदिन संदेश बनाओ।'),
      d => {
        card(d, 50, 44, 220, 110, null, { stroke: 3 });
        d.text([160, 90], b('Happy Birthday!', 'जन्मदिन मुबारक!'), { size: 20, role: 'primary', at: 0.6 });
        front(d, { at: [100, 150], pose: 'armsUp', look: 'girl', height: 54, start: 1.2 });
        glyph(d, NOTE, { at: [230, 124], size: 14, start: 1.6 });
        glyph(d, NOTE, { at: [250, 104], size: 10, start: 1.9 });
        say(d, [160, 186], b('Save and share with your friend', 'सहेजो और मित्र को भेजो'), { size: 13, at: 2.4 });
      },
      ['birthday', 'animation', 'tone'],
    ),
  ],
};

const storyboard: Lesson = {
  id: 'vocational-ch4-storyboard',
  section: 'design',
  title: b('The storyboard', 'स्टोरीबोर्ड'),
  steps: [
    step(
      'what',
      b('A storyboard is a plan of what will show on screen. It works like a road map.', 'स्टोरीबोर्ड यह योजना है कि स्क्रीन पर क्या दिखेगा। यह एक रोडमैप की तरह है।'),
      d => {
        [0, 1, 2].forEach(i => {
          card(d, 36 + i * 92, 70, 80, 70, null, { at: i * 0.8 });
          if (i < 2) arrow(d, [118 + i * 92, 105], [126 + i * 92, 105], { at: i * 0.8 + 0.4 });
        });
        glyph(d, SPRITE, { at: [76, 108], size: 14, start: 0.3 });
        glyph(d, SPRITE, { at: [168, 108], size: 14, start: 1.1 });
        glyph(d, SPRITE, { at: [260, 108], size: 14, start: 1.9 });
        say(d, [160, 170], b('Plan first, then make', 'पहले योजना, फिर निर्माण'), { size: 14, at: 2.4 });
      },
      ['storyboard', 'plan'],
    ),
    step(
      'parts',
      b('A storyboard card tells the story name, scene number, background, characters, actions and sound.', 'स्टोरीबोर्ड में कहानी का नाम, दृश्य क्रमांक, पृष्ठभूमि, पात्र, एक्शन्स और ध्वनि लिखे जाते हैं।'),
      d => {
        STORYBOARD_PARTS.forEach((p, i) => {
          card(d, 60, 38 + i * 28, 200, 24, p, { at: i * 0.5, size: 13 });
        });
      },
      ['storyboard', 'character', 'background'],
    ),
    step(
      'example',
      b('Example scene: Sonu the dog jumps towards Rakesh. The glass of milk falls on the notebook.', 'उदाहरण दृश्य: कुत्ता सोनू राकेश की ओर कूदता है। दूध का गिलास नोटबुक पर गिर जाता है।'),
      d => {
        ground(d);
        d.line([170, 150], [290, 150], { stroke: 3 });
        d.line([180, 150], [180, 196], { role: 'grid' });
        d.line([280, 150], [280, 196], { role: 'grid' });
        person(d, { at: [135, 192], pose: 'sit', look: 'boy', height: 80 });
        animal(d, 'dog', { at: [50, 190], action: 'jump', scale: 0.7, move: { at: 0.5, dur: 1.4, translate: [40, -6] } });
        thing(d, 'glass', { at: [256, 137], size: 10 });
        thing(d, 'book', { at: [205, 141], size: 12 });
      },
      ['storyboard', 'character'],
      {
        question: b('What is a storyboard for?', 'स्टोरीबोर्ड किसलिए है?'),
        options: [b('To plan what shows on screen', 'स्क्रीन पर क्या दिखेगा, इसकी योजना'), b('To play music', 'संगीत बजाने के लिए'), b('To save the game', 'खेल सहेजने के लिए')],
        answer: 0,
        why: b('It is a plan made before coding.', 'यह कोडिंग से पहले बनाई गई योजना है।'),
      },
    ),
  ],
};

const code: Lesson = {
  id: 'vocational-ch4-code-game',
  section: 'design',
  title: b('Coding the game', 'खेल की कोडिंग'),
  steps: [
    step(
      'plan',
      b('First set the stage: a backdrop and sprites. Then code the sprites. Then set the game rules.', 'पहले मंच बनाओ: पृष्ठभूमि और स्प्राइट। फिर स्प्राइट की कोडिंग करो। फिर खेल के नियम बनाओ।'),
      d => {
        flowRow(d, [b('Stage', 'मंच'), b('Code sprites', 'स्प्राइट कोड'), b('Game rules', 'खेल के नियम')], { y: 80, h: 64, size: 13 });
      },
      ['coding', 'scratch', 'rule'],
    ),
    step(
      'rules',
      b('Control blocks set the rules. "If" blocks and loops make the game react to the player.', 'नियंत्रण ब्लॉक खेल के नियम बनाते हैं। "यदि" ब्लॉक और लूप खेल को खिलाड़ी के अनुसार चलाते हैं।'),
      d => {
        blocks(d, 40, 46, 150, [b('Repeat', 'दोहराओ'), b('If touching ball', 'यदि गेंद छुए'), b('Say "Win!"', '"जीत!" कहो')], { roles: ['primary', 'primary', 'accent'], every: 0.7, size: 12 });
        glyph(d, SPRITE, { at: [236, 100], size: 18, start: 2.4 });
        thing(d, 'ball', { at: [270, 130], size: 10, start: 2.4 });
      },
      ['rule', 'block'],
      {
        question: b('Which blocks set the rules of the game?', 'खेल के नियम कौन-से ब्लॉक बनाते हैं?'),
        options: [b('Control blocks', 'नियंत्रण ब्लॉक'), b('Looks blocks', 'रूप ब्लॉक')],
        answer: 0,
        why: b('Control blocks define the rules.', 'नियंत्रण ब्लॉक नियम बनाते हैं।'),
      },
    ),
    step(
      'sound',
      b('Sound blocks add sound effects and background music. They make the game more exciting.', 'ध्वनि ब्लॉक ध्वनि प्रभाव और पृष्ठभूमि संगीत जोड़ते हैं। इससे खेल रोमांचक बनता है।'),
      d => {
        glyph(d, SPEAKER, { at: [100, 110], size: 34 });
        glyph(d, NOTE, { at: [190, 84], size: 16, start: 0.6 });
        glyph(d, NOTE, { at: [230, 126], size: 16, start: 1 });
        glyph(d, NOTE, { at: [270, 90], size: 16, start: 1.4 });
      },
      ['tone', 'game'],
    ),
  ],
};

const test: Lesson = {
  id: 'vocational-ch4-test',
  section: 'design',
  title: b('Test and improve', 'जाँचो और सुधारो'),
  steps: [
    step(
      'share',
      b('Share your game with the Share button. Ask others in your group to play it. Listen to their advice.', 'शेयर बटन से अपना खेल प्रकाशित करो। समूह के साथियों से खेलने को कहो। उनके सुझाव सुनो।'),
      d => {
        flowRow(d, TEST_ORDER, { y: 84, h: 60, size: 12, gap: 12 });
      },
      ['game', 'help', 'online'],
      {
        question: b('What do you do first?', 'सबसे पहले क्या करते हो?'),
        options: [b('Share the game', 'खेल साझा करना'), b('Improve it', 'सुधार करना')],
        answer: 0,
        why: b('Share first, then ask others to play and advise you.', 'पहले साझा करो, फिर दूसरों से खेलकर सुझाव लो।'),
      },
    ),
    step(
      'instructions',
      b('Write simple instructions for new players: the game name, its parts and its rules.', 'नए खिलाड़ियों के लिए सरल निर्देश लिखो: खेल का नाम, उसके घटक और नियम।'),
      d => {
        stepList(d, [b('Game name', 'खेल का नाम'), b('Parts of the game', 'खेल के घटक'), b('Rules to play', 'खेलने के नियम')], { y: 70, gap: 42, w: 210, x: 50, every: 0.8 });
      },
      ['instructions', 'rule', 'game'],
    ),
    step(
      'learn',
      b('Learn from classmates. Ask for help. You may find new blocks and new ideas.', 'सहपाठियों से सीखो। सहायता माँगो। तुम्हें नए ब्लॉक और नए विचार मिल सकते हैं।'),
      d => {
        ground(d);
        person(d, { at: [80, 192], pose: 'point', look: 'girl', height: 100 });
        monitor(d, 130, 90, 70, 54, { at: 0.5 });
        person(d, { at: [260, 192], pose: 'stand', look: 'boy', height: 100, facing: 'left' });
        glyph(d, BULB, { at: [165, 66], size: 14, start: 1.2 });
      },
      ['friend', 'learn', 'help'],
    ),
  ],
};

const health: Lesson = {
  id: 'vocational-ch4-health',
  section: 'care',
  title: b('Take care of body and mind', 'शरीर और मन का ध्यान'),
  steps: [
    step(
      'body',
      b('Stay healthy and active, eat nutritious food, sleep well and take short breaks from work.', 'स्वस्थ और सक्रिय रहो, पौष्टिक भोजन खाओ, अच्छी नींद लो और काम में अल्पविराम लो।'),
      d => {
        [b('Be active', 'सक्रिय रहो'), b('Healthy food', 'पौष्टिक भोजन'), b('Good sleep', 'अच्छी नींद'), b('Short breaks', 'अल्पविराम')].forEach((t, i) => {
          card(d, 40 + (i % 2) * 124, 56 + Math.floor(i / 2) * 64, 116, 50, t, { at: i * 0.6 });
        });
      },
      ['safe'],
    ),
    step(
      'mind',
      b('Share your feelings, do things that make you happy, stay in touch with classmates and be kind.', 'अपनी भावनाएँ प्रकट करो, खुशी देने वाले कार्य करो, सहपाठियों से जुड़े रहो और सहानुभूति रखो।'),
      d => {
        [b('Share feelings', 'भावनाएँ बताओ'), b('Do happy things', 'खुशी के कार्य'), b('Meet classmates', 'सहपाठियों से मिलो'), b('Be kind', 'सहानुभूति रखो')].forEach((t, i) => {
          card(d, 40 + (i % 2) * 124, 56 + Math.floor(i / 2) * 64, 116, 50, t, { at: i * 0.6 });
        });
      },
      ['friend', 'help'],
      {
        question: b('Which one is good for your body and mind?', 'शरीर और मस्तिष्क के लिए कौन-सा अच्छा है?'),
        options: [b('Good sleep', 'अच्छी नींद'), b('No breaks at all', 'कोई विराम न लेना')],
        answer: 0,
        why: b('Sleep and breaks keep us healthy.', 'नींद और विराम हमें स्वस्थ रखते हैं।'),
      },
    ),
  ],
};

export const CHAPTER_4: Chapter = {
  subject: 'vocational',
  number: 4,
  topicId: 'class6.vocational.4',
  title: { en: 'Animation and Games', hi: 'एनिमेशन और खेल' },
  sections: [
    { id: 'intro', title: b('About coding', 'कोडिंग के बारे में'), ref: '4' },
    { id: 'play', title: b('Games we play', 'हम जो खेल खेलते हैं'), ref: '4' },
    { id: 'scratch', title: b('Making with Scratch', 'स्क्रैच से बनाना'), ref: '4' },
    { id: 'design', title: b('Plan, code and test', 'योजना, कोड और जाँच'), ref: '4' },
    { id: 'care', title: b('Looking after yourself', 'अपना ध्यान रखना'), ref: '4' },
  ],
  lessons: [intro, team, language, blocksLesson, safe, kinds, online, account, sprites, aiImage, animate, birthday, storyboard, code, test, health],
};
