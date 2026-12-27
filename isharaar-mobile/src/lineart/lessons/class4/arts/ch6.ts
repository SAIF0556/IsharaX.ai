/**
 * Picture lessons for Class 4 Arts, chapter 6: Imagine (कल्पना). Book: Bansuri, debu106.pdf / dhbu106.pdf.
 * Lesson ids start with `c4-arts-ch6-`. Test: __tests__/lineart/class4/arts/chapter6.test.ts.
 *
 * The chapter: imagination as a superpower, told through the story of young Arjun, who saved a Mahabharata play by
 * picturing a costume of leaves and bark; Scene 2, individual skills in a group, with the Panchatantra exercise
 * (Activity 6.1); object improvisation in a group (Activity 6.2); the two ways imagination works in theatre and what
 * visualisation means; and group scene building (Activity 6.3) with the points that help to visualise a scene.
 *
 * Nothing here needs hearing: the audience shows delight with raised, waving hands instead of clapping; the book's
 * "mic to speak" and "phone" uses of the bottle become a telescope and a rolling pin; and the actors' conversation
 * happens in signs, gestures or written cards.
 */
import type { Draw } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  badge,
  cap,
  card,
  cross,
  deer,
  hare,
  label,
  leafCostume,
  leafShape,
  lion,
  same,
  stageFrame,
  thoughtCloud,
  tick,
  tortoise,
  waveLine,
  well,
} from '@/lineart/gen/class4/arts/ch1to8-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** How long ago the Chitrapur play took place, in years (the story of Arjun). */
export const STORY_YEARS_AGO = 500;

/** What young Arjun used for the new costume, and what each became. */
export const COSTUME_PARTS = [
  { from: cap('Big leaves', 'बड़ी पत्तियाँ'), made: cap('The costume', 'परिधान') },
  { from: cap('Vines', 'बेलें'), made: cap('A belt and armlets', 'बेल्ट और बाजूबंद') },
  { from: cap('Turmeric and ash', 'हल्दी और राख'), made: cap('War paint', 'युद्ध का रंग') },
] as const;

/** Group size for the Panchatantra exercise (Activity 6.1). */
export const PANCHATANTRA_GROUP = 5;

/** The order in which children join the object scene (Activity 6.2). */
export const OBJECT_SCENE_STEPS: readonly Bi[] = [
  cap('The teacher picks an object', 'शिक्षक एक वस्तु चुनते हैं'),
  cap('One child acts with it', 'एक बच्चा उससे अभिनय करता है'),
  cap('A second child joins and they talk', 'दूसरा बच्चा जुड़ता है, दोनों बात करते हैं'),
  cap('A third child joins the scene', 'तीसरा बच्चा दृश्य में जुड़ता है'),
];

/** The two ways imagination works in theatre. */
export const IMAGINATION_WAYS = [
  cap('Think up a story and grow it', 'कहानी सोचो और उसे आगे बढ़ाओ'),
  cap('Picture how to show it on stage', 'सोचो कि मंच पर उसे कैसे दिखाएँ'),
] as const;

/** Points that help a team visualise a scene (Activity 6.3), in order. */
export const SCENE_POINTS: readonly Bi[] = [
  cap('What is on stage at the start?', 'शुरू में मंच पर क्या है?'),
  cap('When and where do actors enter?', 'अभिनेता कब और कहाँ से आएँगे?'),
  cap('Where and how do they talk?', 'वे कहाँ और कैसे बात करेंगे?'),
  cap('How does it end? Where do they exit?', 'अंत कैसे होगा? वे कहाँ से जाएँगे?'),
];

/** Broad themes for the advanced level of Activity 6.3. */
export const THEMES = [cap('Fear', 'डर'), cap('Anger', 'गुस्सा'), cap('Nature', 'प्रकृति'), cap('School', 'विद्यालय'), cap('Travel', 'यात्रा')] as const;

/** Planning time per team in Activity 6.3, in minutes. */
export const PLAN_MINUTES = 5;

const SECTIONS: Section[] = [
  { id: 'imagine', title: cap('Imagine: the story of Arjun', 'कल्पना: अर्जुन की कहानी'), ref: '6' },
  { id: 'skills', title: cap('Individual skills in a group', 'समूह में व्यक्तिगत कौशल'), ref: '6' },
  { id: 'object', title: cap('Object improvisation in a group', 'वस्तु आधारित अभ्यास: समूह'), ref: '6' },
  { id: 'visualise', title: cap('Visualise and build a scene', 'प्रत्यक्षीकरण और दृश्य निर्माण'), ref: '6' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** A superhero flying to the right with arms stretched ahead and a cape behind; `c` is the head. */
function flyer(d: Draw, c: Pt, at: number): void {
  const [x, y] = c;
  d.poly([[x - 12, y + 2], [x - 54, y - 12], [x - 44, y + 4]], { stroke: 2, role: 'accent', fill: 'accent', fillOpacity: 0.3, at: at + 0.4 });
  d.circle([x, y], 7, { stroke: 2.5, at });
  d.path([[x - 8, y + 3], [x - 40, y + 7]], { stroke: 3, at: at + 0.1 });
  d.path([[x - 12, y + 1], [x + 16, y - 14]], { stroke: 2.5, at: at + 0.2 });
  d.path([[x - 12, y + 2], [x + 20, y - 9]], { stroke: 2.5, at: at + 0.2 });
  d.path([[x - 40, y + 7], [x - 64, y + 3]], { stroke: 2.5, at: at + 0.3 });
  d.path([[x - 40, y + 7], [x - 62, y + 14]], { stroke: 2.5, at: at + 0.3 });
}

/** Audience heads in a row, with raised waving hands: the seen way to show delight. */
function delightedAudience(d: Draw, x0: number, y: number, n: number, at: number): void {
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 34;
    d.circle([x, y], 10, { stroke: 2.5, at: at + i * 0.08 });
    d.path([[x + 9, y + 4], [x + 16, y - 16]], { stroke: 2.5, at: at + 0.4 + i * 0.08 });
    d.path([[x + 12, y - 22], [x + 16, y - 16], [x + 20, y - 22]], { stroke: 2, role: 'accent', at: at + 0.6 + i * 0.08 });
  }
}

/** A water bottle used as a trophy: held up on a base, with two handles. */
function bottleTrophy(d: Draw, c: Pt, at: number): void {
  thing(d, 'bottle', { at: c, size: 22, start: at });
  d.path([[c[0] - 10, c[1] - 6], [c[0] - 22, c[1] - 10], [c[0] - 20, c[1] + 4], [c[0] - 10, c[1] + 6]], { stroke: 2.5, role: 'accent', at: at + 0.3 });
  d.path([[c[0] + 10, c[1] - 6], [c[0] + 22, c[1] - 10], [c[0] + 20, c[1] + 4], [c[0] + 10, c[1] + 6]], { stroke: 2.5, role: 'accent', at: at + 0.3 });
  d.rect([c[0] - 16, c[1] + 22], [c[0] + 16, c[1] + 30], { stroke: 2.5, at: at + 0.4 });
}

/** A water bottle used as a telescope: lying down, with an eye at the narrow end. */
function bottleTelescope(d: Draw, c: Pt, at: number): void {
  thing(d, 'bottle', { at: c, size: 22, start: at, rotate: -90 });
  d.path([[c[0] - 34, c[1] - 6], [c[0] - 28, c[1] - 10], [c[0] - 22, c[1] - 6]], { stroke: 2, at: at + 0.3 });
  d.circle([c[0] - 28, c[1] - 6], 2, { fill: 'ink', stroke: 1, at: at + 0.3 });
  [20, 30].forEach((r, i) => d.path([[c[0] + 20 + r * 0.3, c[1] - r * 0.4], [c[0] + 20 + r * 0.5, c[1]], [c[0] + 20 + r * 0.3, c[1] + r * 0.4]], { stroke: 1.5, role: 'grid', at: at + 0.5 + i * 0.1 }));
}

/** A water bottle used as a rolling pin over a flat round of dough. */
function bottleRollingPin(d: Draw, c: Pt, at: number): void {
  d.path(Array.from({ length: 25 }, (_, i) => [c[0] + 30 * Math.cos((i / 24) * Math.PI * 2), c[1] + 10 + 8 * Math.sin((i / 24) * Math.PI * 2)] as Pt), { stroke: 2.5, fill: 'tint', at });
  thing(d, 'bottle', { at: [c[0], c[1] - 2], size: 20, start: at + 0.3, rotate: 90 });
}

// ---------------------------------------------------------------------------------------------------
// The story of Arjun

const arjun: Lesson = {
  id: 'c4-arts-ch6-arjun',
  section: 'imagine',
  title: cap('Arjun saves the play', 'अर्जुन ने नाटक बचाया'),
  steps: [
    step(
      'power',
      cap('Imagination is like a superpower. If you can picture things in detail, you get new ideas, new stories and ways to solve problems.', 'कल्पना एक महाशक्ति जैसी है। अगर तुम चीज़ों को बारीकी से सोच पाओ, तो नए विचार, नई कहानियाँ और समस्याओं के हल मिलते हैं।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [80, 214], pose: 'stand', height: 120, start: 0.2 });
        thoughtCloud(d, [210, 80], 90, 50, [100, 100], { at: 0.8 });
        thing(d, 'star', { at: [160, 80], size: 14, start: 1.4 });
        thing(d, 'book', { at: [212, 80], size: 16, start: 1.6 });
        thing(d, 'kite', { at: [262, 76], size: 16, start: 1.8 });
      },
      ['idea', 'solve', 'problem'],
    ),
    step(
      'play',
      cap('500 years ago, in Chitrapur, a village watched a grand Mahabharata play. Just before Arjuna\u2019s entry, his actor tripped and tore his costume.', 'लगभग 500 वर्ष पहले चित्रपुर में गाँव वालों ने महाभारत का एक भव्य नाटक देखा। अर्जुन के प्रवेश से ठीक पहले उसका अभिनेता गिरा और परिधान फट गया।'),
      d => {
        stageFrame(d, [10, 30], [310, 214], { at: 0.2 });
        person(d, { at: [160, 214], pose: 'squat', height: 100, start: 0.8 });
        d.path([[148, 150], [156, 158], [150, 166], [158, 174]], { stroke: 2.5, role: 'accent', at: 1.6 });
        label(d, [160, 54], same('?!'), { at: 1.8, size: 20 });
      },
      ['play', 'actor', 'tear'],
    ),
    step(
      'idea',
      cap('Arjun, a boy helping backstage, closed his eyes. He pictured a costume of leaves and bark, like forest sages once wore.', 'मंच के पीछे मदद करने वाले लड़के अर्जुन ने आँखें बंद कीं। उसने पत्तियों और छाल के परिधान की कल्पना की, जैसा जंगल के ऋषि पहनते थे।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [80, 214], pose: 'stand', height: 120, start: 0.2 });
        d.line([73, 104], [79, 104], { stroke: 2, at: 0.6 });
        d.line([81, 104], [87, 104], { stroke: 2, at: 0.6 });
        thoughtCloud(d, [220, 100], 80, 70, [100, 100], { at: 0.9 });
        front(d, { at: [220, 160], pose: 'stand', height: 100, start: 1.4 });
        leafCostume(d, [220, 160], 100, { at: 1.8 });
      },
      ['sage', 'leaf', 'forest'],
    ),
    step(
      'make',
      cap('He gathered big leaves, bark strips and vines. Tied leaves made the costume, vines a belt and armlets; turmeric and ash became war paint.', 'उसने बड़ी पत्तियाँ, छाल और बेलें जुटाईं। बँधी पत्तियों से परिधान, बेलों से बेल्ट व बाजूबंद बने; हल्दी और राख युद्ध का रंग बनीं।'),
      d => {
        leafShape(d, [50, 70], 18, 50, { tilt: 20, role: 'primary', veins: true, at: 0.2 });
        leafShape(d, [90, 70], 18, 50, { tilt: -15, role: 'primary', veins: true, at: 0.4 });
        [0, 1, 2].forEach(i => d.rect([140 + i * 18, 40], [150 + i * 18, 110], { stroke: 2.5, fill: 'tint', at: 0.6 + i * 0.1 }));
        d.path(Array.from({ length: 30 }, (_, i) => [230 + 30 * Math.cos(i * 0.5) * (1 - i / 40), 75 + 30 * Math.sin(i * 0.5) * (1 - i / 40)] as Pt), { stroke: 2.5, role: 'primary', at: 1 });
        thing(d, 'bowl', { at: [100, 175], size: 30, start: 1.4 });
        d.circle([100, 165], 14, { stroke: 1.5, fill: 'accent', fillOpacity: 0.6, at: 1.6 });
        thing(d, 'bowl', { at: [220, 175], size: 30, start: 1.6 });
        d.circle([220, 165], 14, { stroke: 1.5, fill: 'grid', at: 1.8 });
        label(d, [70, 128], cap('Leaves', 'पत्तियाँ'), { at: 0.5, size: 13 });
        label(d, [168, 128], cap('Bark', 'छाल'), { at: 0.9, size: 13 });
        label(d, [234, 128], cap('Vines', 'बेलें'), { at: 1.2, size: 13 });
        label(d, [100, 214], cap('Turmeric', 'हल्दी'), { at: 1.7, size: 13 });
        label(d, [220, 214], cap('Ash', 'राख'), { at: 1.9, size: 13 });
      },
      ['leaf', 'belt', 'turmeric'],
    ),
    step(
      'hero',
      cap('The actor went on stage in the new costume. The amazed audience waved their hands. Quick-thinking Arjun became the hero of the day.', 'अभिनेता नए परिधान में मंच पर आया। चकित दर्शकों ने हाथ हिलाकर खुशी जताई। तेज़ सोच वाला अर्जुन उस दिन का नायक बन गया।'),
      d => {
        stageFrame(d, [40, 20], [280, 140], { at: 0.2 });
        front(d, { at: [160, 140], pose: 'armsOut', height: 100, start: 0.5 });
        leafCostume(d, [160, 140], 100, { at: 0.9 });
        delightedAudience(d, 76, 190, 6, 1.4);
      },
      ['hero', 'audience', 'amazed'],
      ask(
        cap('What did Arjun make the new costume from?', 'अर्जुन ने नया परिधान किससे बनाया?'),
        cap('Leaves, bark and vines', 'पत्तियाँ, छाल और बेलें'),
        [cap('Shiny new cloth', 'चमकदार नया कपड़ा'), cap('Paper and glue', 'कागज़ और गोंद')],
        cap('He used what nature gave him, and his imagination.', 'उसने प्रकृति की चीज़ों और अपनी कल्पना का उपयोग किया।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Scene 2: individual skills in a group, Activity 6.1

const teamSkills: Lesson = {
  id: 'c4-arts-ch6-team-skills',
  section: 'skills',
  title: cap('Everyone has a special skill', 'हर किसी के पास खास कौशल'),
  steps: [
    step(
      'learn',
      cap('Arjun\u2019s story teaches two things: imagination helps, and one person\u2019s special skill can make a big difference to a team.', 'अर्जुन की कहानी दो बातें सिखाती है: कल्पना मदद करती है, और एक व्यक्ति का खास कौशल समूह के लिए बड़ा अंतर ला सकता है।'),
      d => {
        badge(d, [60, 60], 1, { at: 0.2 });
        thoughtCloud(d, [150, 60], 60, 34, [120, 110], { at: 0.4 });
        badge(d, [60, 160], 2, { at: 1 });
        [140, 180, 220, 260].forEach((x, i) => d.circle([x, 160], 12, { stroke: 2.5, role: i === 2 ? 'accent' : 'ink', fill: i === 2 ? 'accent' : undefined, fillOpacity: 0.3, at: 1.2 + i * 0.1 }));
        thing(d, 'star', { at: [220, 130], size: 10, start: 1.8 });
      },
      ['skill', 'team', 'different'],
    ),
    step(
      'goal',
      cap('A team works towards one goal, but not everyone can do the same job. Each person adds what they are good at.', 'समूह एक लक्ष्य की ओर काम करता है, पर सब एक ही काम नहीं कर सकते। हर कोई वही देता है जिसमें वह अच्छा है।'),
      d => {
        ground(d, 214, { at: 0 });
        ([['brush', 50], ['scissors', 125], ['book', 200], ['mask', 275]] as const).forEach(([t, x], i) => {
          front(d, { at: [x, 214], pose: 'stand', height: 100, start: 0.2 + i * 0.3 });
          thing(d, t, { at: [x, 74], size: 18, start: 0.5 + i * 0.3 });
        });
        d.line([30, 40], [290, 40], { stroke: 2, role: 'grid', dash: true, at: 1.6 });
        thing(d, 'star', { at: [160, 30], size: 12, start: 1.8 });
      },
      ['team', 'special', 'skill'],
    ),
    step(
      'animals',
      cap('Activity 6.1: in groups of five, each child takes an animal and lists that animal\u2019s special qualities.', 'गतिविधि 6.1: पाँच-पाँच के समूह में हर बच्चा एक पशु चुनता है और उस पशु के खास गुणों की सूची बनाता है।'),
      d => {
        ground(d, 150, { at: 0 });
        animal(d, 'elephant', { at: [40, 150], scale: 0.9, start: 0.2 });
        glyph(d, deer, { at: [100, 150], size: 26, standing: true, start: 0.4 });
        animal(d, 'bird', { at: [160, 120], scale: 0.8, start: 0.6 });
        glyph(d, tortoise, { at: [220, 140], size: 22, start: 0.8 });
        animal(d, 'frog', { at: [280, 140], scale: 0.8, start: 1 });
        ([
          [40, cap('Strong', 'ताकतवर')],
          [100, cap('Fast', 'तेज़')],
          [160, cap('Sees far', 'दूर देखे')],
          [220, cap('Hard shell', 'कड़ा कवच')],
          [280, cap('Jumps', 'कूदे')],
        ] as const).forEach(([x, t], i) => label(d, [x, 180 + (i % 2) * 22], t, { at: 1.2 + i * 0.15, size: 12 }));
      },
      ['quality', 'elephant', 'group'],
    ),
    step(
      'plan',
      cap('Together, plan a new way to escape the angry lion, not the hare\u2019s trick with the well. Use every animal\u2019s skill.', 'मिलकर गुस्साए शेर से बचने का नया तरीका सोचो, कुएँ वाली खरगोश की चाल नहीं। हर पशु के कौशल का उपयोग करो।'),
      d => {
        ground(d, 210, { at: 0 });
        glyph(d, well, { at: [60, 210], size: 34, standing: true, start: 0.2 });
        glyph(d, hare, { at: [104, 210], size: 18, standing: true, start: 0.3 });
        cross(d, [80, 130], { at: 0.6 });
        card(d, [220, 60], 140, 40, cap('New plan', 'नई योजना'), { at: 1, textSize: 16 });
        animal(d, 'elephant', { at: [180, 210], scale: 0.7, start: 1.2 });
        glyph(d, tortoise, { at: [240, 204], size: 16, start: 1.3 });
        glyph(d, lion, { at: [290, 210], size: 24, standing: true, start: 1.5 });
        tick(d, [220, 110], { at: 1.8 });
      },
      ['plan', 'lion', 'escape'],
      ask(
        cap('In Activity 6.1, what must your escape plan be?', 'गतिविधि 6.1 में बचने की योजना कैसी होनी चाहिए?'),
        cap('New, not the hare\u2019s trick', 'नई, खरगोश की चाल नहीं'),
        [cap('The same as the hare\u2019s', 'खरगोश जैसी ही'), cap('Made by one child alone', 'अकेले एक बच्चे की')],
        cap('Think of a fresh plan that uses each animal\u2019s skill.', 'ऐसी नई योजना सोचो जिसमें हर पशु का कौशल काम आए।'),
        2,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 6.2 Object improvisation: group

const objectPlay: Lesson = {
  id: 'c4-arts-ch6-object-play',
  section: 'object',
  title: cap('One object, many uses', 'एक वस्तु, अनेक उपयोग'),
  steps: [
    step(
      'recall',
      cap('Recall last year\u2019s game: the teacher picks an object, and each child acts using it as something else. No idea may be repeated.', 'पिछले वर्ष का खेल याद करो: शिक्षक एक वस्तु चुनते हैं, हर बच्चा उसे कुछ और मानकर अभिनय करता है। कोई विचार दोहराया नहीं जाता।'),
      d => {
        d.rect([40, 90], [120, 120], { stroke: 2.5, at: 0.2 });
        label(d, [80, 140], cap('Pencil box', 'पेंसिल बॉक्स'), { at: 0.4, size: 13 });
        arrow(d, [130, 90], [180, 60], { at: 0.8 });
        arrow(d, [130, 120], [180, 150], { at: 0.8 });
        d.rect([190, 40], [270, 80], { stroke: 2.5, fill: 'tint', at: 1 });
        d.path([[190, 54], [270, 54]], { stroke: 2, at: 1.1 });
        d.circle([230, 62], 4, { stroke: 2, role: 'accent', at: 1.2 });
        label(d, [230, 96], cap('Treasure box', 'ख़ज़ाने का डिब्बा'), { at: 1.2, size: 12 });
        d.rect([196, 130], [264, 168], { stroke: 2.5, at: 1.4 });
        d.poly([[186, 168], [274, 168], [280, 178], [180, 178]], { stroke: 2.5, at: 1.5 });
        label(d, [230, 196], cap('Laptop', 'लैपटॉप'), { at: 1.6, size: 12 });
      },
      ['different', 'new', 'same'],
    ),
    step(
      'bottle',
      cap('Say the teacher picks a water bottle. It could become a trophy, a telescope, a rolling pin, and much more.', 'मान लो शिक्षक पानी की बोतल चुनते हैं। वह ट्रॉफी, दूरबीन, बेलन और बहुत कुछ बन सकती है।'),
      d => {
        thing(d, 'bottle', { at: [160, 60], size: 26, start: 0.2 });
        bottleTrophy(d, [60, 150], 0.8);
        bottleTelescope(d, [170, 160], 1.2);
        bottleRollingPin(d, [270, 160], 1.6);
        label(d, [60, 206], cap('Trophy', 'ट्रॉफी'), { at: 1, size: 13 });
        label(d, [160, 206], cap('Telescope', 'दूरबीन'), { at: 1.4, size: 13 });
        label(d, [270, 206], cap('Rolling pin', 'बेलन'), { at: 1.8, size: 13 });
      },
      ['bottle', 'water', 'telescope'],
    ),
    step(
      'join',
      cap('One child acts with the bottle. A second child joins; they talk about the pretend object in signs and gestures. Then a third joins.', 'एक बच्चा बोतल से अभिनय करता है। दूसरा जुड़ता है; दोनों संकेतों और हाव-भाव से उस काल्पनिक वस्तु पर बात करते हैं। फिर तीसरा आता है।'),
      d => {
        ground(d, 214, { at: 0 });
        person(d, { at: [70, 214], pose: 'hold', height: 110, start: 0.2, holding: 'bottle' });
        badge(d, [70, 60], 1, { at: 0.4 });
        person(d, { at: [160, 214], pose: 'wave', height: 110, start: 1, facing: 'left' });
        badge(d, [160, 60], 2, { at: 1.2 });
        person(d, { at: [250, 214], pose: 'point', height: 110, start: 1.8, facing: 'left' });
        badge(d, [250, 60], 3, { at: 2 });
      },
      ['friend', 'show', 'group'],
    ),
    step(
      'clear',
      cap('You need imagination and sharp eyes. Show each action so clearly that everyone understands, or the scene stops making sense.', 'इसके लिए कल्पना और ध्यान से देखना चाहिए। हर क्रिया इतनी साफ़ दिखाओ कि सब समझ जाएँ, नहीं तो दृश्य का अर्थ नहीं बनता।'),
      d => {
        ground(d, 214, { at: 0 });
        person(d, { at: [80, 214], pose: 'hold', height: 120, start: 0.2 });
        bottleTelescope(d, [118, 104], 0.4);
        [190, 230, 270].forEach((x, i) => {
          d.circle([x, 170], 12, { stroke: 2.5, at: 0.8 + i * 0.1 });
          d.path([[x - 5, 168], [x - 2, 168]], { stroke: 2, at: 0.9 + i * 0.1 });
        });
        tick(d, [230, 120], { at: 1.6 });
        label(d, [230, 210], cap('Telescope!', 'दूरबीन!'), { at: 1.8, size: 14 });
      },
      ['clear', 'eye', 'show'],
      ask(
        cap('In the object game, what is not allowed?', 'वस्तु वाले खेल में क्या मना है?'),
        cap('Repeating an idea', 'किसी विचार को दोहराना'),
        [cap('Using the object as something new', 'वस्तु को कुछ नया मानना'), cap('Acting clearly', 'साफ़ अभिनय करना')],
        cap('Every child must find a new use for the object.', 'हर बच्चे को वस्तु का नया उपयोग ढूँढ़ना है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Visualisation

const visualise: Lesson = {
  id: 'c4-arts-ch6-visualise',
  section: 'visualise',
  title: cap('What is visualisation?', 'प्रत्यक्षीकरण क्या है?'),
  steps: [
    step(
      'two',
      cap('In theatre, imagination works in two ways: you think up a story and grow it, and you picture how to show it so it looks good on stage.', 'रंगमंच में कल्पना दो तरह से काम करती है: कहानी सोचकर उसे बढ़ाना, और यह देखना कि मंच पर वह कैसे अच्छी दिखेगी।'),
      d => {
        badge(d, [40, 50], 1, { at: 0.2 });
        thoughtCloud(d, [130, 60], 60, 34, [90, 120], { at: 0.4 });
        thing(d, 'book', { at: [130, 60], size: 16, start: 0.8 });
        badge(d, [40, 150], 2, { at: 1.2 });
        stageFrame(d, [150, 110], [300, 200], { at: 1.4 });
        front(d, { at: [225, 200], pose: 'armsOut', height: 60, start: 1.8 });
      },
      ['idea', 'stage', 'show'],
    ),
    step(
      'see',
      cap('Visualising is making pictures in your mind of things you have never seen. "I am a superhero" is only an idea.', 'प्रत्यक्षीकरण का अर्थ है मन में उन चीज़ों के चित्र बनाना जो कभी नहीं देखीं। “मैं महानायक हूँ” केवल एक विचार है।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [70, 214], pose: 'stand', height: 110, start: 0.2 });
        d.line([63, 113], [69, 113], { stroke: 2, at: 0.4 });
        d.line([71, 113], [77, 113], { stroke: 2, at: 0.4 });
        thoughtCloud(d, [210, 90], 90, 60, [90, 110], { at: 0.8 });
        card(d, [210, 90], 130, 34, cap('Superhero', 'महानायक'), { at: 1.3, textSize: 15 });
      },
      ['picture', 'mind', 'see'],
    ),
    step(
      'fly',
      cap('But seeing yourself fly across the sky and the ocean to save the weak, that is visualising.', 'पर जब तुम ख़ुद को आसमान और समुद्र के पार उड़कर कमज़ोरों को बचाते देखते हो, तो वह प्रत्यक्षीकरण है।'),
      d => {
        ground(d, 214, { at: 0 });
        front(d, { at: [50, 214], pose: 'stand', height: 100, start: 0.2 });
        d.line([44, 122], [49, 122], { stroke: 2, at: 0.3 });
        d.line([51, 122], [56, 122], { stroke: 2, at: 0.3 });
        thoughtCloud(d, [204, 108], 92, 66, [70, 120], { at: 0.6 });
        d.path(waveLine([140, 150], [270, 150], 6, 5), { stroke: 2.5, role: 'primary', at: 1 });
        flyer(d, [196, 100], 1.2);
        thing(d, 'cloud', { at: [150, 70], size: 14, start: 1.2 });
        front(d, { at: [262, 146], pose: 'armsUp', height: 34, start: 1.8 });
      },
      ['fly', 'sky', 'ocean'],
    ),
    step(
      'details',
      cap('If you can also see what you wear, what is around you as you fly, and how you talk to others, you visualise very well.', 'अगर यह भी दिखे कि तुमने क्या पहना है, उड़ते समय आस-पास क्या है और तुम दूसरों से कैसे बात करते हो, तो तुम्हारा प्रत्यक्षीकरण बहुत अच्छा है।'),
      d => {
        thoughtCloud(d, [164, 116], 116, 76, [30, 226], { at: 0.2 });
        front(d, { at: [120, 168], pose: 'armsOut', height: 90, start: 0.6 });
        d.poly([[108, 96], [132, 96], [150, 166], [90, 166]], { stroke: 2, role: 'accent', dash: true, at: 1 });
        animal(d, 'bird', { at: [204, 80], scale: 0.6, start: 1.3 });
        thing(d, 'cloud', { at: [244, 116], size: 16, start: 1.4 });
        front(d, { at: [220, 176], pose: 'wave', height: 50, start: 1.7, facing: 'left' });
        label(d, [74, 150], cap('Cape', 'लबादा'), { at: 1.1, size: 12 });
      },
      ['dress', 'see', 'clear'],
      ask(
        cap('What is visualisation?', 'प्रत्यक्षीकरण क्या है?'),
        cap('Pictures in your mind', 'मन में चित्र बनाना'),
        [cap('Copying a drawing', 'चित्र की नकल करना'), cap('Saying a name', 'कोई नाम कहना')],
        cap('You see the scene and its details in your mind.', 'तुम मन में दृश्य और उसके विवरण देखते हो।'),
        1,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Activity 6.3 Group scene building

const sceneBuilding: Lesson = {
  id: 'c4-arts-ch6-scene-building',
  section: 'visualise',
  title: cap('Build a scene as a team', 'समूह में दृश्य बनाओ'),
  steps: [
    step(
      'plan',
      cap('Activity 6.3: in teams of four or five, plan, discuss and decide what to perform. Make up a story quickly, then picture its details.', 'गतिविधि 6.3: चार या पाँच के समूह में योजना बनाओ, चर्चा करो और तय करो कि क्या अभिनय करोगे। जल्दी कहानी बनाओ, फिर उसके विवरण सोचो।'),
      d => {
        card(d, [160, 110], 110, 40, cap('Our story', 'हमारी कहानी'), { at: 0.6, textSize: 15 });
        ([[160, 40], [250, 90], [230, 180], [90, 180], [70, 90]] as const).forEach(([x, y], i) => d.circle([x, y], 14, { stroke: 2.5, at: 0.2 + i * 0.08 }));
        label(d, [280, 30], cap(`${PLAN_MINUTES} min`, `${PLAN_MINUTES} मिनट`), { at: 1, size: 13 });
      },
      ['group', 'plan', 'decide'],
    ),
    step(
      'start',
      cap('First points: what is on stage when it starts, like a table and chair? When and from where do the actors enter?', 'पहले बिंदु: शुरू में मंच पर क्या है, जैसे मेज़ और कुर्सी? अभिनेता कब और कहाँ से प्रवेश करेंगे?'),
      d => {
        stageFrame(d, [20, 30], [300, 210], { at: 0.2 });
        thing(d, 'table', { at: [180, 210], size: 30, start: 0.6 });
        d.path([[216, 210], [216, 176], [236, 176], [236, 210]], { stroke: 2.5, at: 0.8 });
        d.path([[236, 176], [236, 150]], { stroke: 2.5, at: 0.8 });
        badge(d, [200, 120], 1, { at: 1 });
        person(d, { at: [70, 210], pose: 'walk', height: 90, start: 1.4 });
        arrow(d, [40, 104], [110, 104], { at: 1.6 });
        badge(d, [76, 76], 2, { at: 1.6 });
      },
      ['stage', 'chair', 'enter'],
    ),
    step(
      'end',
      cap('Next: where and how will actors talk to each other? How does the scene end, and from where do they exit?', 'फिर: अभिनेता कहाँ और कैसे बात करेंगे? दृश्य कैसे समाप्त होगा और वे कहाँ से बाहर जाएँगे?'),
      d => {
        stageFrame(d, [20, 30], [300, 210], { at: 0.2 });
        person(d, { at: [130, 210], pose: 'wave', height: 90, start: 0.4 });
        person(d, { at: [190, 210], pose: 'point', height: 90, start: 0.6, facing: 'left' });
        badge(d, [160, 60], 3, { at: 0.8 });
        arrow(d, [220, 110], [290, 110], { at: 1.4 });
        badge(d, [250, 80], 4, { at: 1.4 });
      },
      ['actor', 'exit', 'finish'],
    ),
    step(
      'levels',
      cap('Basic: the teacher gives each team an object. Advanced: a broad theme, like fear, anger, nature, school or travel.', 'प्रारंभिक स्तर: शिक्षक हर समूह को एक वस्तु देते हैं। विकसित स्तर: एक व्यापक विषय, जैसे डर, गुस्सा, प्रकृति, विद्यालय या यात्रा।'),
      d => {
        card(d, [80, 40], 120, 36, cap('Basic', 'प्रारंभिक'), { at: 0.2, textSize: 15 });
        thing(d, 'bottle', { at: [80, 120], size: 30, start: 0.5 });
        label(d, [80, 180], cap('An object', 'एक वस्तु'), { at: 0.7, size: 13 });
        card(d, [230, 40], 140, 36, cap('Advanced', 'विकसित'), { at: 1, textSize: 15 });
        THEMES.forEach((t, i) => label(d, [230, 80 + i * 26], t, { at: 1.2 + i * 0.15, size: 13 }));
      },
      ['theme', 'fear', 'nature'],
    ),
    step(
      'panchatantra',
      cap('Or pick part of a Panchatantra story and act it your own way. You may change the animals and their roles.', 'या पंचतंत्र की किसी कहानी का एक भाग चुनकर अपने ढंग से खेलो। तुम पशु और उनकी भूमिकाएँ बदल सकते हो।'),
      d => {
        ground(d, 200, { at: 0 });
        glyph(d, lion, { at: [70, 200], size: 34, standing: true, start: 0.2 });
        glyph(d, hare, { at: [130, 200], size: 20, standing: true, start: 0.4 });
        arrow(d, [160, 160], [200, 160], { at: 0.8 });
        animal(d, 'elephant', { at: [240, 200], scale: 0.8, start: 1 });
        glyph(d, tortoise, { at: [290, 194], size: 16, start: 1.2 });
      },
      ['change', 'lion', 'elephant'],
    ),
    step(
      'feedback',
      cap('While a team acts, others watch and note: Is the story clear? Do actors enter and exit with confidence? Are props used well? Do all join in?', 'जब एक समूह अभिनय करे, बाकी देखें और लिखें: कहानी साफ़ है? प्रवेश-निकास आत्मविश्वास से है? सामग्री का अच्छा उपयोग है? सब भाग ले रहे हैं?'),
      d => {
        stageFrame(d, [20, 20], [200, 130], { at: 0.2 });
        front(d, { at: [90, 130], pose: 'armsOut', height: 60, start: 0.4 });
        front(d, { at: [140, 130], pose: 'wave', height: 60, start: 0.5 });
        d.rect([220, 30], [300, 130], { stroke: 2.5, at: 0.8 });
        [56, 80, 104].forEach((y, i) => {
          d.line([232, y], [270, y], { stroke: 1.5, role: 'grid', at: 1 + i * 0.15 });
          tick(d, [286, y], { at: 1.1 + i * 0.15 });
        });
        [40, 80, 120, 160].forEach((x, i) => d.circle([x, 190], 11, { stroke: 2.5, at: 1.4 + i * 0.08 }));
      },
      ['audience', 'clear', 'actor'],
      ask(
        cap('In the advanced level, what does each team get?', 'विकसित स्तर में हर समूह को क्या मिलता है?'),
        cap('A broad theme', 'एक व्यापक विषय'),
        [cap('A water bottle', 'पानी की बोतल'), cap('A written script', 'लिखी हुई पटकथा')],
        cap('A theme like fear or travel leaves more room for imagination.', 'डर या यात्रा जैसा विषय कल्पना को अधिक जगह देता है।'),
        1,
      ),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 4,
  subject: 'arts',
  number: 6,
  topicId: 'class4.arts.6',
  title: chapterTitle(4, 'arts', 6),
  sections: SECTIONS,
  lessons: [arjun, teamSkills, objectPlay, visualise, sceneBuilding],
};
