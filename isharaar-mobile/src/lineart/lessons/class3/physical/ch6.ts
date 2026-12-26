/**
 * Picture lessons for Class 3 Physical Education, chapter 6: Yoga for Daily Life (दैनिक जीवन के लिए योग).
 * Book: Khel Yoga, ceky106.pdf / chky106.pdf. Lesson ids start with `c3-physical-ch6-`.
 * Test: __tests__/lineart/class3/physical/chapter6.test.ts.
 *
 * The chapter is about being happy, healthy and kind; the eight parts of Ashtanga Yoga; Yama (Ahimsa, with the
 * story of Siddhartha and the swan); Niyama (Shaucha, with the story of Asha and the laddoos); washing hands;
 * and good habits for eating and sleeping. The stories are retold in our own words, and the tick-the-box
 * activities become checks. The hand-washing steps are a simple everyday routine, not a medical rule.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import type { Glyph } from '@/lineart/gen/figures';
import { arrowTo, ask, badge, ball, cap, card, cloth, cross, jointOf, kid, label, lying, paperBall, tick } from '@/lineart/gen/class3/physical/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** The eight parts of Ashtanga Yoga, in order. */
export const ASHTANGA = [
  cap('Yama', 'यम'),
  cap('Niyama', 'नियम'),
  cap('Asana', 'आसन'),
  cap('Pranayama', 'प्राणायाम'),
  cap('Pratyahara', 'प्रत्याहार'),
  cap('Dharana', 'धारणा'),
  cap('Dhyana', 'ध्यान'),
  cap('Samadhi', 'समाधि'),
] as const;

/** The five Yamas and the five Niyamas; Class 3 learns the first of each. */
export const YAMAS = ['Ahimsa', 'Satya', 'Asteya', 'Brahmacharya', 'Aparigraha'] as const;
export const NIYAMAS = ['Shaucha', 'Santosha', 'Tapas', 'Svadhyaya', 'Ishvarapranidhana'] as const;
export const CLASS3_YAMA = YAMAS[0];
export const CLASS3_NIYAMA = NIYAMAS[0];

/** Times to wash your hands (from the book's tick list), and our simple washing routine. */
export const WASH_TIMES = ['before eating', 'after eating', 'after playing in mud', 'after using the toilet'] as const;
export const WASH_STEPS = ['wet', 'soap and rub', 'rinse', 'dry'] as const;

const SECTIONS: Section[] = [
  { id: 'daily', title: cap('Happy, healthy and kind', 'प्रसन्न, स्वस्थ और दयालु'), ref: '6' },
  { id: 'ashtanga', title: cap('Ashtanga Yoga', 'अष्टांग योग'), ref: '6' },
  { id: 'yama', title: cap('Yama: good behaviour', 'यम: सद्व्यवहार'), ref: '6' },
  { id: 'niyama', title: cap('Niyama: good habits', 'नियम: अच्छी आदतें'), ref: '6' },
];

// ---------------------------------------------------------------------------------------------------
// Poses and small drawings.

export const CH6_POSES = {
  stand: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [10, -8], elbow: [12, 12] },
  give: { lean: 4, thigh: [6, -4], knee: [4, 4], shoulder: [70, -10], elbow: [10, 10] },
  kneel: { lean: 30, thigh: [80, 40], knee: [100, 80], shoulder: [60, 40], elbow: [20, 20] },
  run: { lean: 16, thigh: [50, -30], knee: [60, 50], shoulder: [-40, 50], elbow: [70, 70] },
  armsUp: { lean: 0, thigh: [4, -4], knee: [3, 3], shoulder: [160, 150], elbow: [5, 5] },
  carry: { lean: 6, thigh: [20, -14], knee: [6, 12], shoulder: [20, -6], elbow: [40, 10] },
  /** Hand up at the mouth (eating, brushing teeth, covering a cough). */
  mouth: { lean: 2, thigh: [4, -4], knee: [3, 3], shoulder: [60, -8], elbow: [140, 12] },
} satisfies Record<string, Partial<Pose>>;
const P = CH6_POSES;

/** A smiling face. */
function smiley(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  d.circle(c, r, { stroke: 2.5, ...o });
  d.circle([c[0] - r * 0.35, c[1] - r * 0.25], 1.8, { fill: 'ink', fillOpacity: 1, stroke: 1, ...o });
  d.circle([c[0] + r * 0.35, c[1] - r * 0.25], 1.8, { fill: 'ink', fillOpacity: 1, stroke: 1, ...o });
  d.path(
    Array.from({ length: 9 }, (_, i): Pt => {
      const a = ((20 + (140 * i) / 8) * Math.PI) / 180;
      return [c[0] + r * 0.55 * Math.cos(a), c[1] + r * 0.55 * Math.sin(a)];
    }),
    { stroke: 2.5, ...o },
  );
}

/** A heart. */
function heart(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  const pts: Pt[] = Array.from({ length: 25 }, (_, i) => {
    const t = (i / 24) * 2 * Math.PI;
    const x = 16 * Math.sin(t) ** 3;
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return [c[0] + (x * s) / 16, c[1] - (y * s) / 16];
  });
  d.poly(pts, { role: 'accent', fill: 'accent', fillOpacity: 0.5, stroke: 2, ...o });
}

/** A speech bubble with its tail pointing to `tail`. */
function speech(d: Draw, c: Pt, w: number, h: number, tail: Pt, o: Opts = {}): void {
  d.rect([c[0] - w / 2, c[1] - h / 2], [c[0] + w / 2, c[1] + h / 2], { stroke: 2, ...o });
  d.path([[c[0] - 8, c[1] + h / 2], tail, [c[0] + 4, c[1] + h / 2]], { stroke: 2, ...o });
}

/** A thought bubble (a cloud with small rings leading to `tail`). */
function thought(d: Draw, c: Pt, r: number, tail: Pt, o: Opts = {}): void {
  [-1, 0, 1].forEach(i => d.circle([c[0] + i * r * 0.8, c[1] + (i === 0 ? -r * 0.3 : 0)], r * 0.6, { stroke: 2, ...o }));
  d.circle([(c[0] + tail[0]) / 2, (c[1] + r * 0.6 + tail[1]) / 2], 3, { stroke: 2, ...o });
  d.circle(tail, 2, { stroke: 2, ...o });
}

/** An open hand, palm towards us, fingers up (mirror with `flip`). */
function hand(d: Draw, c: Pt, s: number, flip = false, o: Opts = {}): void {
  const k = flip ? -1 : 1;
  d.rect([c[0] - s * 0.5, c[1] - s * 0.3], [c[0] + s * 0.5, c[1] + s * 0.6], { stroke: 2.5, ...o });
  [-0.38, -0.13, 0.13, 0.38].forEach((fx, i) => {
    const len = [0.7, 0.85, 0.8, 0.6][i] ?? 0.7;
    d.line([c[0] + fx * s * k, c[1] - s * 0.3], [c[0] + fx * s * k, c[1] - s * (0.3 + len)], { stroke: 2.5, ...o });
  });
  d.line([c[0] + s * 0.5 * k, c[1] + s * 0.1], [c[0] + s * 0.9 * k, c[1] - s * 0.3], { stroke: 2.5, ...o });
}

/** A water tap on a wall, with drops falling to `y`. */
function tap(d: Draw, x: number, y: number, o: Opts = {}): void {
  d.path([[x - 40, 46], [x, 46], [x, 58]], { stroke: 4, ...o });
  d.line([x - 6, 40], [x + 6, 40], { stroke: 3, ...o });
  d.line([x, 40], [x, 46], { stroke: 3, ...o });
  [70, 84, 98].filter(dy => dy < y).forEach((dy, i) => d.circle([x + (i % 2 ? 3 : -3), dy], 2.5, { role: 'primary', fill: 'primary', fillOpacity: 0.8, stroke: 1.5, ...o }));
}

/** A bar of soap with bubbles. */
function soap(d: Draw, c: Pt, o: Opts = {}): void {
  d.rect([c[0] - 16, c[1] - 7], [c[0] + 16, c[1] + 7], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6, ...o });
  ([[-10, -16, 4], [4, -20, 5], [16, -14, 3]] as const).forEach(([dx, dy, r]) => d.circle([c[0] + dx, c[1] + dy], r, { role: 'primary', stroke: 1.5, ...o }));
}

/** A dustbin with a lid. */
function dustbin(d: Draw, x: number, o: Opts = {}): void {
  d.poly([[x - 18, 150], [x + 18, 150], [x + 14, 196], [x - 14, 196]], { stroke: 2.5, ...o });
  d.line([x - 22, 146], [x + 22, 146], { stroke: 3, ...o });
  [-6, 0, 6].forEach(dx => d.line([x + dx, 158], [x + dx * 0.8, 188], { role: 'grid', stroke: 1.5, ...o }));
}

/** A small crown on a head at `c` (for the princes in the story). */
function crown(d: Draw, c: Pt, o: Opts = {}): void {
  d.poly([[c[0] - 9, c[1]], [c[0] - 9, c[1] - 9], [c[0] - 4, c[1] - 4], [c[0], c[1] - 11], [c[0] + 4, c[1] - 4], [c[0] + 9, c[1] - 9], [c[0] + 9, c[1]]], { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2, ...o });
}

/** A toothbrush. */
const toothbrush: Glyph = p => {
  p.line([[-1, 0.1], [0.5, 0.1]], 'ink', 3);
  p.line([[0.5, -0.05], [1, -0.05], [1, 0.25], [0.5, 0.25]], 'primary', 2, true);
};

/** A laddoo: a round sweet. */
const laddoo = (d: Draw, c: Pt, o: Opts = {}): void => {
  d.circle(c, 6, { role: 'accent', fill: 'accent', fillOpacity: 0.6, stroke: 2, ...o });
};

/** A bed with a pillow (seen from the side); returns the mattress top. */
function bed(d: Draw, x0: number, x1: number, o: Opts = {}): number {
  const top = 158;
  d.rect([x0, top], [x1, top + 12], { stroke: 2.5, ...o });
  d.line([x0, top - 24], [x0, 196], { stroke: 3, ...o });
  d.line([x1, top], [x1, 196], { stroke: 3, ...o });
  d.rect([x0 + 4, top - 10], [x0 + 30, top], { stroke: 2, fill: 'tint', fillOpacity: 0.5, ...o });
  return top;
}

// ---------------------------------------------------------------------------------------------------
// Happy, healthy and kind

const happy: Lesson = {
  id: 'c3-physical-ch6-being-happy',
  section: 'daily',
  title: cap('Being happy', 'प्रसन्न रहना'),
  steps: [
    step(
      'enjoy',
      cap('Many things make us happy: playing with friends, gardening, colouring, singing and dancing.', 'कई काम हमें खुश करते हैं: मित्रों के साथ खेलना, बागवानी, रंग भरना, गाना और नाचना।'),
      d => {
        ground(d);
        person(d, { at: [60, 196], pose: 'throw', height: 100, start: 0.2 });
        person(d, { at: [150, 196], pose: 'catch', height: 96, look: 'girl', facing: 'left', start: 0.4 });
        ball(d, [105, 110], 6, { at: 0.6 });
        person(d, { at: [240, 196], pose: 'dig', height: 100, start: 0.8 });
        thing(d, 'plant', { at: [292, 196], size: 18, start: 1.1 });
      },
      ['happy', 'play', 'friend', 'garden'],
    ),
    step(
      'share',
      cap('Tell a friend about a happy moment. What else makes you happy?', 'किसी मित्र को अपना कोई खुशी का पल बताओ। तुम्हें और क्या खुश करता है?'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'say', height: 110, start: 0.2 });
        person(d, { at: [220, 196], pose: 'stand', height: 106, look: 'girl', facing: 'left', start: 0.3 });
        speech(d, [150, 54], 70, 44, [118, 86], { at: 0.6 });
        smiley(d, [150, 54], 15, { at: 0.9 });
      },
      ['share', 'happy'],
      ask(
        cap('Which of these makes friends happy?', 'इनमें से क्या मित्रों को खुश करता है?'),
        cap('Playing together', 'साथ मिलकर खेलना'),
        [cap('Fighting', 'लड़ाई करना'), cap('Breaking their toys', 'उनके खिलौने तोड़ना')],
        cap('Playing and sharing together makes everyone happy.', 'साथ खेलने और बाँटने से सब खुश होते हैं।'),
      ),
    ),
  ],
};

const healthy: Lesson = {
  id: 'c3-physical-ch6-being-healthy',
  section: 'daily',
  title: cap('Being healthy', 'स्वस्थ रहना'),
  steps: [
    step(
      'food',
      cap('Eat healthy food cooked at home.', 'घर का बना पौष्टिक भोजन खाओ।'),
      d => {
        ground(d);
        thing(d, 'table', { at: [210, 196], size: 46, start: 0.1 });
        person(d, { at: [130, 196], pose: 'sit', height: 110, start: 0.3 });
        thing(d, 'bowl', { at: [196, 140], size: 12, start: 0.6 });
        thing(d, 'apple', { at: [226, 138], size: 9, start: 0.7 });
      },
      ['food', 'healthy lifestyle'],
    ),
    step(
      'move',
      cap('Move every day: run, cycle, swim or play games outside.', 'रोज़ शरीर चलाओ: दौड़ो, साइकिल चलाओ, तैरो या बाहर खेलो।'),
      d => {
        ground(d);
        kid(d, 90, P.run, { height: 110, at: 0.2 });
        front(d, { at: [230, 196], pose: 'star', height: 116, look: 'girl', start: 0.5 });
      },
      ['exercise', 'play'],
    ),
    step(
      'sleep',
      cap('Sleep well at night, so your body can rest for the next day.', 'रात को अच्छी नींद लो, ताकि शरीर अगले दिन के लिए आराम कर ले।'),
      d => {
        const top = bed(d, 60, 260, { at: 0.1 });
        lying(d, 82, top, {}, { at: 0.4 });
        thing(d, 'moon', { at: [270, 60], size: 18, start: 0.8 });
      },
      ['sleep', 'night'],
      ask(
        cap('Which of these helps you stay healthy?', 'इनमें से क्या तुम्हें स्वस्थ रखता है?'),
        cap('Sleeping well at night', 'रात को अच्छी नींद'),
        [cap('Skipping meals', 'खाना छोड़ देना'), cap('Sitting all day', 'दिन भर बैठे रहना')],
        cap('Good food, daily play and good sleep keep us healthy.', 'अच्छा भोजन, रोज़ खेल और अच्छी नींद हमें स्वस्थ रखते हैं।'),
      ),
    ),
  ],
};

const kind: Lesson = {
  id: 'c3-physical-ch6-being-kind',
  section: 'daily',
  title: cap('Being kind', 'दयालु बनना'),
  steps: [
    step(
      'elders',
      cap('Help elders. Carry a heavy bag for a grandparent and walk beside them.', 'बड़ों की मदद करो। दादा-दादी का भारी थैला उठाओ और उनके साथ चलो।'),
      d => {
        ground(d);
        person(d, { at: [130, 196], pose: 'walk', look: 'adult', height: 130, start: 0.2 });
        person(d, { at: [200, 196], pose: 'hold', height: 100, holding: 'bag', start: 0.4 });
      },
      ['help', 'old aged elderly'],
    ),
    step(
      'thanks',
      cap('Share with your brothers and sisters, be friendly, and say thank you.', 'भाई-बहनों के साथ बाँटो, मित्रता से रहो, और धन्यवाद कहो।'),
      d => {
        ground(d);
        kid(d, 110, P.give, { height: 108, at: 0.2 });
        kid(d, 210, P.give, { height: 104, look: 'girl', facing: 'left', at: 0.3 });
        ball(d, [160, 120], 7, { at: 0.6 });
        speech(d, [250, 50], 90, 32, [222, 84], { at: 0.9 });
        label(d, [250, 55], cap('Thank you!', 'धन्यवाद!'), { size: 14, at: 1.1 });
      },
      ['share', 'thank you'],
    ),
    step(
      'animals',
      cap('Be kind to animals and birds. Put out water and grain for them.', 'पशु-पक्षियों पर दया करो। उनके लिए पानी और दाना रखो।'),
      d => {
        ground(d);
        kid(d, 90, P.kneel, { height: 104, at: 0.2 });
        thing(d, 'bowl', { at: [150, 186], size: 14, start: 0.5 });
        animal(d, 'bird', { at: [200, 196], scale: 0.7, start: 0.8 });
        animal(d, 'bird', { at: [250, 196], scale: 0.6, facing: 'left', start: 1 });
      },
      ['animals', 'birds', 'water'],
      ask(
        cap('A friend falls and gets hurt. What do you do?', 'कोई मित्र गिरकर चोट खा लेता है। तुम क्या करोगे?'),
        cap('Help them up', 'उसे उठने में मदद'),
        [cap('Laugh at them', 'उस पर हँसना'), cap('Walk away', 'चले जाना')],
        cap('Kind people help others when they are hurt.', 'दयालु लोग चोट लगने पर दूसरों की मदद करते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Ashtanga Yoga

/** The eight parts in two columns of four, with number badges; `bright` parts are drawn in accent. */
function eightParts(d: Draw, bright: readonly number[] = [], at = 0.1): void {
  if (bright.length) d.rect([22, 38], [150, 120], { role: 'accent', stroke: 2.5, dash: true, at: at + 1 });
  ASHTANGA.forEach((name, i) => {
    const col = i < 4 ? 0 : 1;
    const row = i % 4;
    const x = 40 + col * 150;
    const y = 58 + row * 44;
    const on = bright.includes(i);
    badge(d, [x, y], i + 1, { at: at + i * 0.12, role: on ? 'accent' : 'grid' });
    label(d, [x + 18, y + 5], name, { size: 15, anchor: 'start', at: at + i * 0.12, role: on ? 'accent' : 'ink' });
  });
}

const ashtanga: Lesson = {
  id: 'c3-physical-ch6-ashtanga-yoga',
  section: 'ashtanga',
  title: cap('The eight parts of Yoga', 'योग के आठ अंग'),
  steps: [
    step(
      'eight',
      cap('Yoga helps us be happy, healthy and good. It has eight parts, so it is called Ashtanga Yoga.', 'योग हमें प्रसन्न, स्वस्थ और अच्छा बनाता है। इसके आठ अंग हैं, इसलिए इसे अष्टांग योग कहते हैं।'),
      d => {
        Array.from({ length: 8 }, (_, i) => i).forEach(i => {
          const x = 30 + i * 34;
          const y = 196 - (i + 1) * 18;
          d.path([[x, y + 18], [x, y], [x + 34, y]], { stroke: 2.5, at: 0.1 + i * 0.1 });
          badge(d, [x + 17, y - 14], i + 1, { at: 0.2 + i * 0.1 });
        });
        d.line([30, 196], [302, 196], { stroke: 2.5, at: 0.1 });
      },
      ['yoga', '8 eight'],
    ),
    step(
      'names',
      cap('Try to remember their names. We will learn more about each part in later classes.', 'इनके नाम याद करने की कोशिश करो। हर अंग के बारे में आगे की कक्षाओं में और सीखेंगे।'),
      d => eightParts(d),
      ['yoga'],
    ),
    step(
      'start',
      cap('This year we start with the first two: Yama, good behaviour, and Niyama, good habits.', 'इस वर्ष हम पहले दो से शुरू करते हैं: यम, अच्छा व्यवहार, और नियम, अच्छी आदतें।'),
      d => eightParts(d, [0, 1]),
      ['rule', 'habit'],
      ask(
        cap('How many parts does Ashtanga Yoga have?', 'अष्टांग योग के कितने अंग हैं?'),
        cap('Eight', 'आठ'),
        [cap('Two', 'दो'), cap('Five', 'पाँच')],
        cap('Ashtanga means eight parts, starting with Yama and Niyama.', 'अष्टांग मतलब आठ अंग, जो यम और नियम से शुरू होते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Yama: Ahimsa and the story of Siddhartha

const ahimsa: Lesson = {
  id: 'c3-physical-ch6-ahimsa',
  section: 'yama',
  title: cap('Ahimsa: do not hurt', 'अहिंसा: चोट मत पहुँचाओ'),
  steps: [
    step(
      'yama',
      cap(`Yama means friendly rules, like sharing toys. There are ${YAMAS.length} Yamas; in Class 3 we learn Ahimsa.`, `यम मतलब मित्रता के नियम, जैसे खिलौने बाँटना। यम ${YAMAS.length} हैं; कक्षा 3 में हम अहिंसा सीखते हैं।`),
      d => {
        ground(d);
        kid(d, 110, P.give, { height: 108, at: 0.2 });
        kid(d, 210, P.give, { height: 104, look: 'girl', facing: 'left', at: 0.3 });
        ball(d, [160, 120], 7, { at: 0.6 });
        label(d, [160, 52], cap('Ahimsa', 'अहिंसा'), { size: 20, at: 1 });
      },
      ['rule', 'share'],
    ),
    step(
      'three',
      cap('Ahimsa means we do not hurt anyone by what we do, what we say, or even what we think.', 'अहिंसा मतलब हम अपने काम, अपनी बात, या अपनी सोच से भी किसी को चोट न पहुँचाएँ।'),
      d => {
        card(d, [62, 110], 90, 120, { at: 0.1 });
        card(d, [160, 110], 90, 120, { at: 0.1 });
        card(d, [258, 110], 90, 120, { at: 0.1 });
        hand(d, [62, 108], 30, false, { at: 0.3 });
        speech(d, [160, 96], 56, 34, [150, 128], { at: 0.6 });
        heart(d, [160, 96], 10, { at: 0.8 });
        thought(d, [258, 92], 16, [248, 130], { at: 1 });
        heart(d, [258, 90], 9, { at: 1.2 });
        label(d, [62, 160], cap('Do', 'काम'), { size: 14, at: 0.4 });
        label(d, [160, 160], cap('Say', 'बात'), { size: 14, at: 0.7 });
        label(d, [258, 160], cap('Think', 'सोच'), { size: 14, at: 1.1 });
      },
      ['hurt', 'kind kindhearted'],
    ),
    step(
      'all',
      cap('Be kind to everyone: people, animals, birds, insects and plants.', 'सबके प्रति दयालु रहो: लोग, पशु, पक्षी, कीड़े और पौधे।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'hold', height: 104, look: 'girl', holding: 'bucket', start: 0.2 });
        thing(d, 'plant', { at: [134, 196], size: 20, start: 0.5 });
        animal(d, 'cow', { at: [210, 196], scale: 0.8, start: 0.7 });
        animal(d, 'butterfly', { at: [150, 80], scale: 0.5, start: 0.9 });
        animal(d, 'bird', { at: [280, 196], scale: 0.6, facing: 'left', start: 1 });
      },
      ['animals', 'kind kindhearted'],
      ask(
        cap('What does Ahimsa mean?', 'अहिंसा का अर्थ क्या है?'),
        cap('Not hurting anyone', 'किसी को चोट न पहुँचाना'),
        [cap('Winning every game', 'हर खेल जीतना'), cap('Keeping all the toys', 'सारे खिलौने रख लेना')],
        cap('Ahimsa: no hurting in what we do, say or think.', 'अहिंसा: काम, बात या सोच से किसी को चोट नहीं।'),
      ),
    ),
  ],
};

/** A prince: a child figure with a small crown. */
function prince(d: Draw, x: number, pose: Partial<Pose>, o: { facing?: 'left' | 'right'; at?: number; height?: number } = {}): void {
  const h = o.height ?? 112;
  const p = kid(d, x, pose, { height: h, facing: o.facing, at: o.at });
  const head = jointOf(p, [x, 196], h, 'head', o.facing);
  crown(d, [head[0], head[1] - 9], { at: (o.at ?? 0) + 0.3 });
}

const siddhartha: Lesson = {
  id: 'c3-physical-ch6-siddharthas-kindness',
  section: 'yama',
  title: cap("Siddhartha's kindness", 'सिद्धार्थ की दयालुता'),
  steps: [
    step(
      'princes',
      cap('Long ago there were two princes. Siddhartha was gentle and kind. His brother Devadatta was rough and unkind.', 'बहुत समय पहले दो राजकुमार थे। सिद्धार्थ कोमल और दयालु थे। उनका भाई देवदत्त कठोर और रूखा था।'),
      d => {
        ground(d);
        prince(d, 100, P.stand, { at: 0.2 });
        prince(d, 220, P.stand, { facing: 'left', at: 0.4 });
        label(d, [100, 40], cap('Siddhartha', 'सिद्धार्थ'), { size: 14, at: 0.8 });
        label(d, [220, 40], cap('Devadatta', 'देवदत्त'), { size: 14, at: 0.9 });
      },
      ['kind kindhearted', 'storytelling'],
    ),
    step(
      'swan',
      cap("One day Devadatta's arrow hit a swan flying overhead. The hurt swan fell to the ground.", 'एक दिन देवदत्त का तीर ऊपर उड़ते एक हंस को लगा। घायल हंस ज़मीन पर गिर पड़ा।'),
      d => {
        ground(d);
        prince(d, 70, P.stand, { at: 0.1 });
        d.path([[240, 50], [250, 100], [230, 160]], { role: 'grid', dash: true, stroke: 2, at: 0.4 });
        animal(d, 'bird', { at: [230, 196], scale: 0.8, start: 0.8 });
        thing(d, 'arrow', { at: [256, 176], size: 12, rotate: 30, start: 1 });
      },
      ['birds', 'arrow', 'hurt'],
    ),
    step(
      'care',
      cap('Siddhartha ran to help. He gently cared for the swan for many days until it was well.', 'सिद्धार्थ मदद के लिए दौड़े। उन्होंने कई दिनों तक हंस की प्यार से देखभाल की, जब तक वह ठीक न हो गया।'),
      d => {
        ground(d);
        prince(d, 130, P.kneel, { height: 104, at: 0.2 });
        animal(d, 'bird', { at: [210, 196], scale: 0.8, facing: 'left', start: 0.4 });
        thing(d, 'bowl', { at: [176, 188], size: 10, start: 0.6 });
        [230, 260, 290].forEach((x, i) => thing(d, 'sun', { at: [x, 50], size: 11, start: 0.9 + i * 0.2 }));
      },
      ['help', 'careful'],
    ),
    step(
      'free',
      cap('When the swan was strong again, Siddhartha set it free to fly back to its family.', 'जब हंस फिर से ताकतवर हो गया, सिद्धार्थ ने उसे अपने परिवार के पास उड़ जाने दिया।'),
      d => {
        ground(d);
        prince(d, 90, P.armsUp, { at: 0.2 });
        arrowTo(d, [130, 120], [220, 70], { role: 'grid', at: 0.5 });
        animal(d, 'bird', { at: [240, 84], scale: 0.6, start: 0.8 });
        animal(d, 'bird', { at: [284, 64], scale: 0.5, start: 1 });
      },
      ['fly', 'family'],
      ask(
        cap('What did Siddhartha do for the hurt swan?', 'सिद्धार्थ ने घायल हंस के लिए क्या किया?'),
        cap('Cared for it until it was well', 'ठीक होने तक देखभाल की'),
        [cap('Kept it in a cage', 'पिंजरे में बंद किया'), cap('Left it on the ground', 'ज़मीन पर छोड़ दिया')],
        cap('Caring for a hurt bird is Ahimsa in action.', 'घायल पक्षी की देखभाल करना अहिंसा है।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Niyama: Shaucha, the laddoos story, clean hands and good habits

const shaucha: Lesson = {
  id: 'c3-physical-ch6-shaucha',
  section: 'niyama',
  title: cap('Shaucha: keep clean', 'शौच: स्वच्छ रहो'),
  steps: [
    step(
      'niyama',
      cap(`Niyama means good habits we do every day. There are ${NIYAMAS.length} Niyamas; in Class 3 we learn Shaucha, keeping clean.`, `नियम मतलब रोज़ की अच्छी आदतें। नियम ${NIYAMAS.length} हैं; कक्षा 3 में हम शौच, यानी स्वच्छता, सीखते हैं।`),
      d => {
        ground(d);
        kid(d, 120, P.mouth, { height: 116, at: 0.2 });
        glyph(d, toothbrush, { at: [138, 96], size: 10, facing: 'left', start: 0.6 });
        label(d, [240, 80], cap('Shaucha', 'शौच'), { size: 20, at: 0.9 });
        thing(d, 'sun', { at: [240, 124], size: 14, start: 1.1 });
      },
      ['habit', 'cleanliness'],
    ),
    step(
      'body',
      cap('Keep your body clean: brush your teeth, take a bath and wash your hands every day.', 'शरीर साफ़ रखो: रोज़ दाँत साफ़ करो, नहाओ और हाथ धोओ।'),
      d => {
        card(d, [62, 120], 90, 130, { at: 0.1 });
        card(d, [160, 120], 90, 130, { at: 0.1 });
        card(d, [258, 120], 90, 130, { at: 0.1 });
        glyph(d, toothbrush, { at: [62, 110], size: 26, start: 0.3 });
        thing(d, 'bucket', { at: [160, 112], size: 26, start: 0.6 });
        hand(d, [244, 118], 22, true, { at: 0.9 });
        soap(d, [270, 150], { at: 1.1 });
        label(d, [62, 172], cap('Teeth', 'दाँत'), { size: 13, at: 0.4 });
        label(d, [160, 172], cap('Bath', 'नहाना'), { size: 13, at: 0.7 });
        label(d, [258, 172], cap('Hands', 'हाथ'), { size: 13, at: 1 });
      },
      ['wash', 'hand', 'water'],
    ),
    step(
      'mind',
      cap('Keep your mind clean too: stay calm, speak kind words and be polite to all.', 'मन भी साफ़ रखो: शांत रहो, मीठा बोलो और सबसे विनम्रता से बात करो।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'say', height: 110, look: 'girl', start: 0.2 });
        person(d, { at: [220, 196], pose: 'stand', height: 106, facing: 'left', start: 0.3 });
        speech(d, [160, 56], 60, 40, [126, 90], { at: 0.6 });
        heart(d, [160, 56], 11, { at: 0.9 });
      },
      ['kind kindhearted', 'respect'],
    ),
    step(
      'around',
      cap('Keep your surroundings clean: put waste only in the dustbin.', 'आस-पास साफ़ रखो: कचरा केवल कूड़ेदान में डालो।'),
      d => {
        ground(d);
        person(d, { at: [120, 196], pose: 'hold', height: 110, start: 0.2 });
        paperBall(d, [170, 128], 6, { at: 0.5 });
        arrowTo(d, [176, 134], [206, 146], { role: 'accent', at: 0.7 });
        dustbin(d, 220, { at: 0.3 });
        tick(d, [280, 90], { at: 1.1 });
      },
      ['dustbin', 'waste', 'clean tidy'],
      ask(
        cap('What does Shaucha mean?', 'शौच का अर्थ क्या है?'),
        cap('Keeping clean', 'स्वच्छ रहना'),
        [cap('Running fast', 'तेज़ दौड़ना'), cap('Eating sweets', 'मिठाई खाना')],
        cap('Shaucha: a clean body, a clean mind and clean surroundings.', 'शौच: साफ़ शरीर, साफ़ मन और साफ़ आस-पास।'),
      ),
    ),
  ],
};

/** A sweet stall at the fair: a table with laddoos on it. */
function stall(d: Draw, x: number, o: Opts = {}): void {
  d.rect([x - 40, 140], [x + 40, 148], { stroke: 2.5, ...o });
  d.line([x - 34, 148], [x - 34, 196], { stroke: 2.5, ...o });
  d.line([x + 34, 148], [x + 34, 196], { stroke: 2.5, ...o });
  d.path([[x - 44, 90], [x, 72], [x + 44, 90]], { role: 'accent', stroke: 2.5, ...o });
  d.line([x - 40, 90], [x - 40, 140], { stroke: 2, ...o });
  d.line([x + 40, 90], [x + 40, 140], { stroke: 2, ...o });
  ([[-20, 133], [-6, 133], [8, 133], [-13, 122], [1, 122]] as const).forEach(([dx, y]) => laddoo(d, [x + dx, y], o));
}

const laddoos: Lesson = {
  id: 'c3-physical-ch6-laddoos-in-the-fair',
  section: 'niyama',
  title: cap('Laddoos at the fair', 'मेले में लड्डू'),
  steps: [
    step(
      'fair',
      cap('Asha loved sweets. At a village fair, her mother bought her some laddoos.', 'आशा को मिठाई बहुत पसंद थी। गाँव के मेले में माँ ने उसके लिए कुछ लड्डू खरीदे।'),
      d => {
        ground(d);
        stall(d, 240, { at: 0.1 });
        person(d, { at: [80, 196], pose: 'stand', look: 'woman', height: 136, start: 0.4 });
        person(d, { at: [140, 196], pose: 'point', look: 'girl', height: 96, start: 0.6 });
      },
      ['sweet', 'fair'],
    ),
    step(
      'warn',
      cap('"Eat them at home after you wash your hands," said her mother. "Your hands have touched many things here."', '"घर जाकर हाथ धोने के बाद खाना," माँ ने कहा। "यहाँ तुम्हारे हाथों ने बहुत सी चीज़ें छुई हैं।"'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'say', look: 'woman', height: 136, start: 0.2 });
        person(d, { at: [170, 196], pose: 'stand', look: 'girl', height: 96, facing: 'left', start: 0.3 });
        speech(d, [210, 60], 100, 60, [112, 68], { at: 0.6 });
        hand(d, [196, 62], 18, false, { at: 0.8 });
        ([[224, 48], [232, 62], [222, 74]] as Pt[]).forEach((c, i) => d.circle(c, 3, { role: 'primary', fill: 'primary', fillOpacity: 0.8, stroke: 1.5, at: 1 + i * 0.1 }));
      },
      ['wash', 'hand', 'family'],
    ),
    step(
      'ate',
      cap('But when her mother was busy talking, Asha ate a laddoo with unwashed hands.', 'पर जब माँ बातों में व्यस्त थीं, आशा ने बिना हाथ धोए एक लड्डू खा लिया।'),
      d => {
        ground(d);
        person(d, { at: [70, 196], pose: 'say', look: 'woman', height: 136, facing: 'left', start: 0.1 });
        kid(d, 200, P.mouth, { height: 100, look: 'girl', at: 0.3 });
        laddoo(d, [213, 108], { at: 0.6 });
        ([[204, 118], [212, 120], [208, 124]] as Pt[]).forEach((c, i) => d.circle(c, 1.8, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1, at: 0.8 + i * 0.05 }));
        cross(d, [270, 70], { at: 1.1 });
      },
      ['eat', 'hand'],
    ),
    step(
      'ache',
      cap('The next day she had a stomach ache and went to a doctor. She remembered: wash your hands first, then eat.', 'अगले दिन उसके पेट में दर्द हुआ और उसे डॉक्टर के पास जाना पड़ा। उसे याद आया: पहले हाथ धोओ, फिर खाओ।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'sit', look: 'girl', height: 100, start: 0.2 });
        person(d, { at: [190, 196], pose: 'say', look: 'adult', height: 126, facing: 'left', start: 0.4 });
        label(d, [190, 218], cap('Doctor', 'डॉक्टर'), { size: 14, at: 0.7 });
        hand(d, [270, 120], 18, false, { at: 0.9 });
        tap(d, 270, 100, { at: 0.9 });
        tick(d, [270, 170], { at: 1.2 });
      },
      ['stomach', 'doctor', 'wash'],
      ask(
        cap('What should Asha have done before eating?', 'खाने से पहले आशा को क्या करना चाहिए था?'),
        cap('Washed her hands', 'हाथ धोने चाहिए थे'),
        [cap('Eaten faster', 'जल्दी खाना था'), cap('Eaten two laddoos', 'दो लड्डू खाने थे')],
        cap('Hands pick up dirt we cannot see, so wash them before you eat.', 'हाथों पर ऐसी गंदगी लगती है जो दिखती नहीं, इसलिए खाने से पहले हाथ धोओ।'),
      ),
    ),
  ],
};

const cleanHands: Lesson = {
  id: 'c3-physical-ch6-clean-hands',
  section: 'niyama',
  title: cap('Clean hands', 'साफ़ हाथ'),
  steps: [
    step(
      'when',
      cap('Wash your hands before and after eating, after playing in mud, and after using the toilet.', 'खाने से पहले और बाद में, मिट्टी में खेलने के बाद, और शौचालय जाने के बाद हाथ धोओ।'),
      d => {
        card(d, [62, 110], 90, 120, { at: 0.1 });
        card(d, [160, 110], 90, 120, { at: 0.1 });
        card(d, [258, 110], 90, 120, { at: 0.1 });
        thing(d, 'bowl', { at: [62, 108], size: 22, start: 0.3 });
        d.poly([[128, 120], [140, 100], [170, 96], [192, 112], [180, 128], [140, 130]], { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2, at: 0.6 });
        d.path([[244, 80], [244, 112], [276, 112], [270, 128], [250, 128], [244, 112]], { stroke: 2.5, at: 0.9 });
        d.rect([236, 72], [252, 112], { stroke: 2.5, at: 0.9 });
        label(d, [62, 156], cap('Eating', 'खाना'), { size: 13, at: 0.4 });
        label(d, [160, 156], cap('Mud', 'मिट्टी'), { size: 13, at: 0.7 });
        label(d, [258, 156], cap('Toilet', 'शौचालय'), { size: 13, at: 1 });
      },
      ['wash', 'hand', 'food'],
    ),
    step(
      'rub',
      cap('Wet your hands. Rub them with soap: palms, backs, between the fingers and under the nails.', 'हाथ गीले करो। साबुन से मलो: हथेली, हाथ का पिछला भाग, उँगलियों के बीच और नाखूनों के नीचे।'),
      d => {
        tap(d, 160, 100, { at: 0.1 });
        hand(d, [140, 140], 26, false, { at: 0.3 });
        hand(d, [180, 140], 26, true, { at: 0.3 });
        soap(d, [250, 170], { at: 0.6 });
        ([[150, 104], [170, 110], [160, 160], [134, 170]] as const).forEach(([x, y], i) => d.circle([x, y], 3 + (i % 2), { role: 'primary', stroke: 1.5, at: 0.8 + i * 0.1 }));
        badge(d, [36, 60], 1, { at: 0.2 });
        label(d, [54, 65], cap('Wet', 'गीला'), { size: 13, anchor: 'start', at: 0.2 });
        badge(d, [36, 96], 2, { at: 0.6 });
        label(d, [54, 101], cap('Soap', 'साबुन'), { size: 13, anchor: 'start', at: 0.6 });
      },
      ['wash', 'soap', 'water'],
    ),
    step(
      'rinse',
      cap('Rinse off the soap with clean water. Dry your hands with a clean cloth.', 'साफ़ पानी से साबुन धो डालो। साफ़ कपड़े से हाथ सुखाओ।'),
      d => {
        tap(d, 110, 120, { at: 0.1 });
        hand(d, [96, 150], 24, false, { at: 0.2 });
        hand(d, [126, 150], 24, true, { at: 0.2 });
        glyph(d, cloth, { at: [240, 130], size: 34, start: 0.6 });
        badge(d, [36, 60], 3, { at: 0.2 });
        label(d, [54, 65], cap('Rinse', 'धोओ'), { size: 13, anchor: 'start', at: 0.2 });
        badge(d, [206, 60], 4, { at: 0.6 });
        label(d, [224, 65], cap('Dry', 'सुखाओ'), { size: 13, anchor: 'start', at: 0.6 });
      },
      ['water', 'hand'],
    ),
    step(
      'slogan',
      cap('Trace your hand on paper and write your own slogan about clean hands inside it.', 'कागज़ पर अपना हाथ बनाओ और उसके अंदर साफ़ हाथों के बारे में अपना नारा लिखो।'),
      d => {
        hand(d, [160, 140], 90, false, { at: 0.1, role: 'primary' });
        label(d, [160, 150], cap('Clean', 'साफ़'), { size: 16, at: 1 });
        label(d, [160, 172], cap('hands!', 'हाथ!'), { size: 16, at: 1.1 });
      },
      ['hand', 'cleanliness'],
      ask(
        cap('When should you wash your hands?', 'हाथ कब धोने चाहिए?'),
        cap('Before and after eating', 'खाने से पहले और बाद में'),
        [cap('Only on Sundays', 'केवल रविवार को'), cap('Never', 'कभी नहीं')],
        cap('Wash before and after meals, after mud play and after the toilet.', 'खाने से पहले-बाद, मिट्टी में खेलने और शौचालय के बाद हाथ धोओ।'),
      ),
    ),
  ],
};

const habits: Lesson = {
  id: 'c3-physical-ch6-good-habits',
  section: 'niyama',
  title: cap('Good habits every day', 'रोज़ की अच्छी आदतें'),
  steps: [
    step(
      'eat',
      cap('Eat together with your family. Enjoy the food on your plate and do not waste it.', 'परिवार के साथ मिलकर खाओ। थाली का भोजन खुशी से खाओ और उसे बर्बाद मत करो।'),
      d => {
        ground(d);
        thing(d, 'table', { at: [176, 196], size: 46, start: 0.1 });
        person(d, { at: [56, 196], pose: 'sit', look: 'woman', height: 126, start: 0.3 });
        person(d, { at: [276, 196], pose: 'sit', look: 'girl', height: 100, facing: 'left', start: 0.4 });
        thing(d, 'bowl', { at: [162, 140], size: 12, start: 0.6 });
        thing(d, 'bowl', { at: [192, 140], size: 12, start: 0.7 });
      },
      ['family', 'food', 'waste'],
    ),
    step(
      'sleep',
      cap('At bedtime, read or look at a story book and sleep early. Keep the TV and phone off.', 'सोते समय कहानी की किताब पढ़ो या देखो और जल्दी सो जाओ। टीवी और फ़ोन बंद रखो।'),
      d => {
        const top = bed(d, 40, 200, { at: 0.1 });
        lying(d, 62, top, {}, { at: 0.3 });
        thing(d, 'book', { at: [110, 136], size: 12, start: 0.5 });
        d.rect([236, 90], [272, 150], { stroke: 2.5, at: 0.7 });
        d.circle([254, 142], 3, { stroke: 1.5, at: 0.7 });
        cross(d, [254, 118], { at: 1 });
        thing(d, 'moon', { at: [120, 50], size: 16, start: 0.9 });
      },
      ['sleep', 'early', 'television', 'cell mobile'],
    ),
    step(
      'morning',
      cap('Wake up early, before the sun rises. Cover your mouth when you cough.', 'सुबह जल्दी, सूरज उगने से पहले उठो। खाँसते समय मुँह ढको।'),
      d => {
        ground(d);
        d.path(
          Array.from({ length: 13 }, (_, i): Pt => {
            const a = (Math.PI * i) / 12;
            return [50 - 30 * Math.cos(a), 196 - 30 * Math.sin(a)];
          }),
          { role: 'accent', stroke: 3, at: 0.1 },
        );
        front(d, { at: [140, 196], pose: 'armsUp', height: 110, look: 'girl', start: 0.3 });
        kid(d, 250, P.mouth, { height: 110, at: 0.7 });
        label(d, [250, 50], cap('Cough? Cover.', 'खाँसी? मुँह ढको।'), { size: 14, at: 1 });
      },
      ['morning', 'sun', 'cough', 'mouth'],
      ask(
        cap('What is a good thing to do at bedtime?', 'सोने के समय क्या करना अच्छा है?'),
        cap('Look at a story book', 'कहानी की किताब देखना'),
        [cap('Watch TV late', 'देर तक टीवी देखना'), cap('Play on a phone', 'फ़ोन पर खेलना')],
        cap('A story and an early night help you wake up fresh.', 'कहानी और जल्दी सोने से सुबह ताज़गी से उठते हो।'),
      ),
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  klass: 3,
  subject: 'physical',
  number: 6,
  topicId: 'class3.physical.6',
  title: chapterTitle(3, 'physical', 6),
  sections: SECTIONS,
  lessons: [happy, healthy, kind, ashtanga, ahimsa, siddhartha, shaucha, laddoos, cleanHands, habits],
};
