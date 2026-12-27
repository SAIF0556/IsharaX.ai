/**
 * Picture lessons for Class 3 Physical Education, chapter 7: Yogic Practices (योग साधना).
 * Book: Khel Yoga, ceky107.pdf / chky107.pdf. Lesson ids start with `c3-physical-ch7-`.
 * Test: __tests__/lineart/class3/physical/chapter7.test.ts.
 *
 * Covers the mimic poses, the warm-up and cool-down, heel walking and frog jumps, the four basic postures (each
 * with its Sthiti and Vishranti), the five Class 3 asanas in steps, breath awareness with Chin-Mudra, Om as a
 * hum you can feel, the eye exercises and the Krida Yoga games. Asanas are named in English and Hindi, each
 * with one plain "how it helps" line and no medical claims. Sound games are adapted: the teacher shows cards
 * instead of calling words, names are shown with name signs, and the long Om is paired with a raised hand.
 * Shabda Grahi (guess who clapped) and Sundar-Uttam (copy the teacher's tone) are left out, being sound-only;
 * the prayers and the annual plan are for teachers and are left out too.
 */
import type { Draw, Opts } from '@/lineart/draw';
import { arc, front, frontPose, ground } from '@/lineart/gen/figures';
import type { FrontPose } from '@/lineart/gen/figures';
import { arrowTo, ask, badge, cap, card, cross, fpose, frontHand, GROUND, kid, label, lying, mat, prone, sitSide, skel, spot, teacher, tick } from '@/lineart/gen/class3/physical/kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pose } from '@/lineart/figure/rig';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book.

/** The four basic postures, each with its starting posture (Sthiti) and its rest (Vishranti). */
export const BASIC_POSTURES = [
  { kind: cap('Standing', 'खड़े होकर'), sthiti: cap('Tadasana', 'ताड़ासन'), vishranti: cap('Shithila Tadasana', 'शिथिल ताड़ासन') },
  { kind: cap('Sitting', 'बैठकर'), sthiti: cap('Dandasana', 'दंडासन'), vishranti: cap('Shithila Dandasana', 'शिथिल दंडासन') },
  { kind: cap('Prone', 'पेट के बल'), sthiti: cap('Lying on the tummy', 'पेट के बल लेटना'), vishranti: cap('Makarasana', 'मकरासन') },
  { kind: cap('Supine', 'पीठ के बल'), sthiti: cap('Lying on the back', 'पीठ के बल लेटना'), vishranti: cap('Shavasana', 'शवासन') },
] as const;

/** The five Class 3 asanas, in the book's order, with the basic posture each starts from (index above). */
export const ASANAS = [
  { name: cap('Vrikshasana', 'वृक्षासन'), from: 0 },
  { name: cap('Sukhasana', 'सुखासन'), from: 1 },
  { name: cap('Vajrasana', 'वज्रासन'), from: 1 },
  { name: cap('Bhujangasana', 'भुजंगासन'), from: 2 },
  { name: cap('Pavanamuktasana', 'पवनमुक्तासन'), from: 3 },
] as const;

/** Om's three sounds and where you feel each one buzz. */
export const OM_PARTS = [
  { sound: 'A', place: 'lower tummy' },
  { sound: 'U', place: 'chest' },
  { sound: 'M', place: 'head' },
] as const;
export const OM_ROUNDS = 5;

/** Palming: how long the cupped palms rest over the closed eyes. */
export const PALMING_SECONDS = { min: 10, max: 15 } as const;

/** The Mind Game: every multiple of this number is replaced by the word Bharat. */
export const MIND_GAME_EVERY = 5;
export function mindGameSay(n: number): string {
  return n % MIND_GAME_EVERY === 0 ? 'Bharat' : String(n);
}

const SECTIONS: Section[] = [
  { id: 'ready', title: cap('Getting ready', 'तैयारी'), ref: '7' },
  { id: 'postures', title: cap('Basic postures', 'मूल स्थितियाँ'), ref: '7' },
  { id: 'asanas', title: cap('Asanas', 'आसन'), ref: '7' },
  { id: 'breath', title: cap('Breath and calm', 'श्वास और शांति'), ref: '7' },
  { id: 'krida', title: cap('Krida Yoga games', 'क्रीड़ा योग के खेल'), ref: '7' },
];

// ---------------------------------------------------------------------------------------------------
// Poses and small drawings.

export const CH7_POSES = {
  walk: { lean: 4, thigh: [22, -16], knee: [6, 14], shoulder: [-20, 20], elbow: [16, 16] },
  frogJump: { lean: 20, thigh: [40, 20], knee: [60, 40], shoulder: [150, 120], elbow: [10, 10] },
} satisfies Record<string, Partial<Pose>>;
const P = CH7_POSES;

const FLOOR = 186;
const SIT = frontPose('sitCrossed');
/** Sukhasana from the front with one leg still out to the side (the figure's left leg). */
const HALF_CROSSED = fpose('sitCrossed', { legs: [SIT.legs[0], [80, 0]] });
const RELAXED = fpose('stand', { arms: [[20, 10], [20, 10]], legs: [[12, 0], [12, 0]] });
/** Arms straight up, leaning in so the palms meet above the head. */
const PALMS_JOINED: FrontPose['arms'] = [
  [194, 0],
  [194, 0],
];

/** A name tag under a picture. */
const tag = (d: Draw, x: number, text: { en: string; hi: string }, at: number, y = 222): void => label(d, [x, y], text, { size: 13, at });

/** Wavy lines on both sides of `c`: a buzz you can feel. */
function buzz(d: Draw, c: Pt, r: number, o: Opts = {}): void {
  [1, 2].forEach(i => {
    d.path(arc(c, r + i * 6, -40, 40, 6), { role: 'accent', stroke: 2, ...o });
    d.path(arc(c, r + i * 6, 140, 220, 6), { role: 'accent', stroke: 2, ...o });
  });
}

/** A pair of eyes centred on `c`, pupils looking by `look` (each -1..1). */
function eyes(d: Draw, c: Pt, look: Pt = [0, 0], o: Opts = {}): void {
  [-1, 1].forEach(side => {
    const e: Pt = [c[0] + side * 34, c[1]];
    const pts: Pt[] = Array.from({ length: 21 }, (_, i) => {
      const a = (i / 20) * 2 * Math.PI;
      return [e[0] + 26 * Math.cos(a), e[1] + 14 * Math.sin(a)];
    });
    d.poly(pts, { stroke: 2.5, ...o });
    d.circle([e[0] + look[0] * 14, e[1] + look[1] * 6], 7, { fill: 'ink', fillOpacity: 1, stroke: 1.5, ...o });
  });
}

/** Closed eyes: two curved lids. */
function closedEyes(d: Draw, c: Pt, o: Opts = {}): void {
  [-1, 1].forEach(side => d.path(arc([c[0] + side * 34, c[1] - 6], 22, 30, 150, 8), { stroke: 2.5, ...o }));
}

/** Chin-Mudra seen close up: index fingertip touching the thumb tip, three fingers straight. */
function chinMudra(d: Draw, c: Pt, s: number, o: Opts = {}): void {
  d.rect([c[0] - s * 0.5, c[1]], [c[0] + s * 0.5, c[1] + s * 0.9], { stroke: 2.5, ...o });
  [-0.1, 0.17, 0.42].forEach(fx => d.line([c[0] + fx * s, c[1]], [c[0] + fx * s, c[1] - s * 0.85], { stroke: 2.5, ...o }));
  d.circle([c[0] - s * 0.55, c[1] - s * 0.25], s * 0.28, { role: 'accent', stroke: 3, ...o });
}

/** A palm up (a cup) or a palm down (a dome) at `c`. */
function palm(d: Draw, c: Pt, up: boolean, o: Opts = {}): void {
  d.path(arc(c, 9, up ? 0 : 180, up ? 180 : 360, 8), { role: 'accent', stroke: 3, ...o });
}

/** A seated child from the front (Sukhasana), height 130, on `x`. */
const seated = (d: Draw, x: number, at: number, o: { look?: 'boy' | 'girl'; height?: number } = {}): void => {
  front(d, { at: [x, GROUND], pose: 'sitCrossed', height: o.height ?? 130, look: o.look, start: at });
};

/** A downward-dog "mountain": hands and feet on the mat, hips high. */
function mountain(d: Draw, x: number, floor: number, o: Opts = {}): void {
  const hip: Pt = [x, floor - 74];
  const sh: Pt = [x - 40, floor - 34];
  skel(d, { head: [sh[0] - 6, sh[1] + 14], torso: [hip, sh], limbs: [[hip, [x + 20, floor - 38], [x + 40, floor - 2]], [sh, [sh[0] - 14, floor - 16], [sh[0] - 26, floor - 2]]] }, o);
}

/** Butterfly from the front: soles together, knees out, with up-and-down arrows at the knees. */
function butterfly(d: Draw, x: number, at: number): void {
  front(d, { at: [x, GROUND], pose: fpose('sitCrossed', { legs: [[70, -130], [70, -130]] }), height: 130, start: at });
  [-1, 1].forEach(s => {
    arrowTo(d, [x + s * 46, GROUND - 12], [x + s * 46, GROUND - 40], { role: 'accent', at: at + 0.5 });
    arrowTo(d, [x + s * 60, GROUND - 40], [x + s * 60, GROUND - 12], { role: 'accent', at: at + 0.6 });
  });
}

/** Sitting from the side with the near leg folded under (Vajrasana) and the far leg still straight. */
function halfVajra(d: Draw, hipX: number, floor: number, o: Opts = {}): void {
  const hip: Pt = [hipX, floor - 10];
  const sh: Pt = [hipX, floor - 60];
  skel(d, { head: [hipX, floor - 76], torso: [hip, sh], limbs: [[hip, [hipX + 34, floor - 4], [hipX - 2, floor - 3], [hipX - 10, floor - 3]], [sh, [hipX + 10, floor - 40], [hipX + 30, floor - 12]]] }, o);
  d.path([hip, [hipX + 36, floor - 4], [hipX + 72, floor - 4], [hipX + 74, floor - 14]], { role: 'primary', stroke: 3.5, ...o });
}

// ---------------------------------------------------------------------------------------------------
// Getting ready

const mimic: Lesson = {
  id: 'c3-physical-ch7-mimic-poses',
  section: 'ready',
  title: cap('Be a mountain, a tree, a butterfly', 'पर्वत, पेड़, तितली बनो'),
  steps: [
    step(
      'mountain',
      cap('Asana is the third part of Ashtanga Yoga. Many asanas copy nature. Be a mountain: hands and feet down, hips high.', 'आसन अष्टांग योग का तीसरा अंग है। कई आसन प्रकृति की नकल हैं। पर्वत बनो: हाथ और पैर नीचे, कूल्हे ऊपर।'),
      d => {
        mat(d, [160, FLOOR], 200, { at: 0.1 });
        mountain(d, 170, FLOOR, { at: 0.3 });
        d.path([[60, 60], [110, 20], [160, 60]], { role: 'grid', stroke: 2, at: 0.8 });
      },
      ['mountain', 'yoga'],
    ),
    step(
      'tree',
      cap('Be a tree: stand on one leg and reach your arms up like branches.', 'पेड़ बनो: एक पैर पर खड़े हो और बाँहें डालियों की तरह ऊपर उठाओ।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: fpose('tree', { arms: PALMS_JOINED }), height: 130, start: 0.2 });
      },
      ['tree', 'balance'],
    ),
    step(
      'butterfly',
      cap('Be a butterfly: sit with the soles of your feet together and flap your knees like wings.', 'तितली बनो: तलवे आपस में मिलाकर बैठो और घुटनों को पंखों की तरह ऊपर-नीचे करो।'),
      d => {
        ground(d);
        butterfly(d, 160, 0.2);
      },
      ['butterfly', 'knee'],
    ),
    step(
      'crocodile',
      cap('Now relax like a crocodile: lie on your tummy with your head resting on your folded arms.', 'अब मगरमच्छ की तरह आराम करो: पेट के बल लेटो, सिर मुड़ी बाँहों पर टिका हो।'),
      d => {
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        prone(d, 150, FLOOR, { arms: 'pillow' }, { at: 0.3 });
      },
      ['crocodile', 'relax'],
      ask(
        cap('Which animal do we copy to relax on our tummy?', 'पेट के बल आराम करते समय किसकी नकल करते हैं?'),
        cap('A crocodile', 'मगरमच्छ'),
        [cap('A frog', 'मेंढक'), cap('A butterfly', 'तितली')],
        cap('Lying like a crocodile is called Makarasana.', 'मगरमच्छ की तरह लेटने को मकरासन कहते हैं।'),
      ),
    ),
  ],
};

const warmUp: Lesson = {
  id: 'c3-physical-ch7-warm-up-cool-down',
  section: 'ready',
  title: cap('Warm up and cool down', 'वार्म-अप और कूल-डाउन'),
  steps: [
    step(
      'neck',
      cap('Warm up before you play. Move your head slowly: look up and down, then left and right.', 'खेलने से पहले वार्म-अप करो। सिर धीरे-धीरे घुमाओ: ऊपर-नीचे देखो, फिर बाएँ-दाएँ।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: 'stand', height: 130, start: 0.2 });
        arrowTo(d, [160, 44], [160, 28], { role: 'accent', at: 0.6 });
        arrowTo(d, [140, 66], [118, 66], { role: 'accent', at: 0.8 });
        arrowTo(d, [180, 66], [202, 66], { role: 'accent', at: 0.8 });
      },
      ['warm', 'neck', 'slow'],
    ),
    step(
      'arms',
      cap('Roll your shoulders, circle your arms and bend gently to each side.', 'कंधे घुमाओ, बाँहों से गोले बनाओ और धीरे से दोनों ओर झुको।'),
      d => {
        ground(d);
        front(d, { at: [100, GROUND], pose: 'armsOut', height: 120, start: 0.2 });
        [-1, 1].forEach(s => d.path(arc([100 + s * 56, 98], 14, 0, 300, 10), { role: 'accent', stroke: 2.5, at: 0.6 }));
        front(d, { at: [240, GROUND], pose: 'sideBend', height: 120, look: 'girl', start: 0.9 });
      },
      ['shoulder', 'circle'],
    ),
    step(
      'cool',
      cap('Cool down after play: walk slowly, stretch gently, then rest on your back and breathe slowly.', 'खेल के बाद कूल-डाउन: धीरे चलो, हल्का खिंचाव करो, फिर पीठ के बल लेटकर धीरे साँस लो।'),
      d => {
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        lying(d, 82, FLOOR, { arms: 'side' }, { at: 0.3 });
        label(d, [160, 90], cap('Slow breaths', 'धीमी साँसें'), { size: 15, at: 0.8 });
      },
      ['cool', 'rest', 'breathe'],
      ask(
        cap('When do we cool down?', 'कूल-डाउन कब करते हैं?'),
        cap('After play', 'खेल के बाद'),
        [cap('Before play', 'खेल से पहले'), cap('Never', 'कभी नहीं')],
        cap('Warm up before play, and cool down after it.', 'खेल से पहले वार्म-अप, और बाद में कूल-डाउन।'),
      ),
    ),
  ],
};

const heelFrog: Lesson = {
  id: 'c3-physical-ch7-heel-walk-frog-jump',
  section: 'ready',
  title: cap('Heel walking and frog jumps', 'एड़ी के बल चलना और मेंढक कूद'),
  steps: [
    step(
      'heels',
      cap('Walk on your heels with your toes lifted. How does it feel different from normal walking?', 'पंजे उठाकर एड़ियों के बल चलो। सामान्य चलने से यह कैसे अलग लगता है?'),
      d => {
        ground(d);
        kid(d, 140, P.walk, { height: 120, at: 0.2 });
        d.circle([160, GROUND - 2], 9, { role: 'accent', stroke: 2.5, at: 0.7 });
        d.circle([124, GROUND - 2], 9, { role: 'accent', stroke: 2.5, at: 0.7 });
        tag(d, 250, cap('Heels', 'एड़ियाँ'), 0.9, 120);
        arrowTo(d, [234, 128], [176, 186], { role: 'accent', at: 1 });
      },
      ['heel', 'walk'],
    ),
    step(
      'frog',
      cap('Now be a frog: squat down with hands on the ground, then jump forward and land softly.', 'अब मेंढक बनो: हाथ ज़मीन पर रखकर बैठो, फिर आगे कूदो और धीरे से उतरो।'),
      d => {
        ground(d);
        front(d, { at: [70, GROUND], pose: fpose('squat', { arms: [[8, 0], [8, 0]] }), height: 110, start: 0.2 });
        d.path(arc([170, GROUND - 10], 70, 200, 340, 12), { role: 'grid', dash: true, stroke: 2, at: 0.6 });
        kid(d, 250, P.frogJump, { height: 104, y: GROUND - 20, at: 0.9 });
      },
      ['frog', 'jump'],
      ask(
        cap('How should you land after a frog jump?', 'मेंढक कूद के बाद कैसे उतरना चाहिए?'),
        cap('Softly, with bent knees', 'धीरे से, घुटने मोड़कर'),
        [cap('On my head', 'सिर के बल'), cap('With stiff legs', 'अकड़ी टाँगों से')],
        cap('Bent knees make a soft, safe landing.', 'मुड़े घुटने उतरना नरम और सुरक्षित बनाते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Basic postures

const postures: Lesson = {
  id: 'c3-physical-ch7-basic-postures',
  section: 'postures',
  title: cap('Four basic postures', 'चार मूल स्थितियाँ'),
  steps: [
    step(
      'standing',
      cap('Every asana starts in a Sthiti and ends with a rest, the Vishranti. Standing: Tadasana, then Shithila Tadasana.', 'हर आसन एक स्थिति से शुरू होकर विश्रांति पर खत्म होता है। खड़े: ताड़ासन, फिर शिथिल ताड़ासन।'),
      d => {
        ground(d);
        front(d, { at: [90, GROUND], pose: 'stand', height: 140, start: 0.2 });
        front(d, { at: [230, GROUND], pose: RELAXED, height: 140, start: 0.6 });
        tag(d, 90, cap('Sthiti', 'स्थिति'), 0.3, 216);
        tag(d, 230, cap('Vishranti', 'विश्रांति'), 0.7, 216);
      },
      ['stand', 'relax'],
    ),
    step(
      'sitting',
      cap('Sitting: Dandasana, legs straight out and back tall. Rest in Shithila Dandasana, leaning back on your hands.', 'बैठकर: दंडासन, पैर सीधे आगे और कमर सीधी। हाथों के सहारे पीछे झुककर शिथिल दंडासन में आराम।'),
      d => {
        mat(d, [80, FLOOR], 130, { at: 0.1 });
        mat(d, [240, FLOOR], 130, { at: 0.1 });
        sitSide(d, 50, FLOOR, 'danda', { at: 0.2 });
        sitSide(d, 220, FLOOR, 'relaxed', { at: 0.6 });
        tag(d, 80, cap('Sthiti', 'स्थिति'), 0.3, 214);
        tag(d, 240, cap('Vishranti', 'विश्रांति'), 0.7, 214);
      },
      ['sit', 'back'],
    ),
    step(
      'prone',
      cap('Prone, on your tummy: lie flat. Rest in Makarasana, the crocodile, with your head on your folded arms.', 'पेट के बल: सीधे लेटो। मकरासन, यानी मगरमच्छ, में मुड़ी बाँहों पर सिर रखकर आराम।'),
      d => {
        mat(d, [150, 104], 200, { at: 0.1 });
        prone(d, 140, 104, { arms: 'chest' }, { at: 0.2 });
        mat(d, [150, FLOOR], 200, { at: 0.5 });
        prone(d, 140, FLOOR, { arms: 'pillow' }, { at: 0.6 });
        tag(d, 284, cap('Sthiti', 'स्थिति'), 0.3, 100);
        tag(d, 284, cap('Vishranti', 'विश्रांति'), 0.7, 182);
      },
      ['stomach', 'crocodile'],
    ),
    step(
      'supine',
      cap('Supine, on your back: lie straight. Rest in Shavasana: arms loose, feet apart, whole body soft.', 'पीठ के बल: सीधे लेटो। शवासन में आराम: बाँहें ढीली, पैर अलग, पूरा शरीर नरम।'),
      d => {
        mat(d, [140, 104], 200, { at: 0.1 });
        lying(d, 62, 104, { arms: 'side' }, { at: 0.2 });
        mat(d, [140, FLOOR], 200, { at: 0.5 });
        lying(d, 62, FLOOR, { arms: 'side' }, { at: 0.6 });
        tag(d, 284, cap('Sthiti', 'स्थिति'), 0.3, 100);
        tag(d, 284, cap('Vishranti', 'विश्रांति'), 0.7, 182);
      },
      ['back', 'rest'],
      ask(
        cap('What is the rest at the end of an asana called?', 'आसन के अंत के आराम को क्या कहते हैं?'),
        cap('Vishranti', 'विश्रांति'),
        [cap('Sthiti', 'स्थिति'), cap('Krida', 'क्रीड़ा')],
        cap('Sthiti is where we start; Vishranti is where we relax.', 'स्थिति से शुरू करते हैं; विश्रांति में आराम करते हैं।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Asanas

const vriksha: Lesson = {
  id: 'c3-physical-ch7-vrikshasana',
  section: 'asanas',
  title: cap('Vrikshasana (tree pose)', 'वृक्षासन'),
  steps: [
    step(
      'start',
      cap('Vrikshasana helps you practise balance and focus. Start in Tadasana: stand tall, feet together.', 'वृक्षासन से संतुलन और एकाग्रता का अभ्यास होता है। ताड़ासन से शुरू करो: सीधे खड़े, पैर साथ।'),
      d => {
        ground(d);
        front(d, { at: [160, GROUND], pose: 'stand', height: 140, start: 0.2 });
      },
      ['tree', 'balance', 'focus'],
    ),
    step(
      'foot',
      cap('Lift your left foot and rest it high on the inside of your right thigh.', 'बायाँ पैर उठाकर दाईं जाँघ के अंदर की ओर ऊपर टिकाओ।'),
      d => {
        badge(d, [30, 30], 1);
        ground(d);
        front(d, { at: [160, GROUND], pose: fpose('tree', { arms: [[14, 4], [14, 4]] }), height: 140, start: 0.2 });
      },
      ['balance'],
    ),
    step(
      'palms',
      cap('Raise both arms and join your palms above your head. Look at one point and hold for a few seconds.', 'दोनों बाँहें उठाकर सिर के ऊपर हथेलियाँ मिलाओ। एक बिंदु को देखते हुए कुछ सेकंड रुको।'),
      d => {
        badge(d, [30, 30], 2);
        ground(d);
        front(d, { at: [160, GROUND], pose: fpose('tree', { arms: PALMS_JOINED }), height: 140, start: 0.2 });
        d.circle([286, 90], 5, { role: 'accent', fill: 'accent', fillOpacity: 1, stroke: 1.5, at: 0.6 });
        d.line([176, 72], [280, 90], { role: 'grid', dash: true, stroke: 1.5, at: 0.7 });
      },
      ['palm', 'focus'],
    ),
    step(
      'down',
      cap('Bring your hands down, then your foot. Rest in Shithila Tadasana, then do it again on the other leg.', 'पहले हाथ नीचे लाओ, फिर पैर। शिथिल ताड़ासन में आराम करो, फिर दूसरे पैर से करो।'),
      d => {
        badge(d, [30, 30], 3);
        ground(d);
        front(d, { at: [160, GROUND], pose: RELAXED, height: 140, start: 0.2 });
      },
      ['relax'],
      ask(
        cap('In Vrikshasana, where does the raised foot rest?', 'वृक्षासन में उठा हुआ पैर कहाँ टिकता है?'),
        cap('High on the other thigh', 'दूसरी जाँघ पर ऊपर'),
        [cap('On the floor in front', 'आगे ज़मीन पर'), cap('On a chair', 'कुर्सी पर')],
        cap('Foot on the inner thigh, palms joined above: a tall, steady tree.', 'पैर जाँघ के अंदर, हथेलियाँ ऊपर जुड़ी: एक सीधा, स्थिर पेड़।'),
      ),
    ),
  ],
};

const sukha: Lesson = {
  id: 'c3-physical-ch7-sukhasana',
  section: 'asanas',
  title: cap('Sukhasana (easy pose)', 'सुखासन'),
  steps: [
    step(
      'start',
      cap('Sukhasana is a calm, comfortable way to sit. Start in Dandasana: legs straight out, back tall.', 'सुखासन बैठने का शांत, आरामदायक तरीका है। दंडासन से शुरू करो: पैर सीधे आगे, कमर सीधी।'),
      d => {
        mat(d, [160, FLOOR], 180, { at: 0.1 });
        sitSide(d, 120, FLOOR, 'danda', { at: 0.2 });
      },
      ['sit', 'calm'],
    ),
    step(
      'right',
      cap('Fold your right leg and tuck the foot under your left thigh.', 'दायाँ पैर मोड़कर पंजा बाईं जाँघ के नीचे रखो।'),
      d => {
        badge(d, [30, 30], 1);
        ground(d);
        front(d, { at: [160, GROUND], pose: HALF_CROSSED, height: 130, start: 0.2 });
      },
      ['sit'],
    ),
    step(
      'left',
      cap('Fold your left leg and tuck the foot under your right thigh. Keep your back straight.', 'बायाँ पैर मोड़कर पंजा दाईं जाँघ के नीचे रखो। कमर सीधी रखो।'),
      d => {
        badge(d, [30, 30], 2);
        ground(d);
        seated(d, 160, 0.2);
        d.line([200, 60], [200, 160], { role: 'accent', stroke: 2, dash: true, at: 0.7 });
        tick(d, [224, 70], { at: 0.9 });
      },
      ['sit', 'back'],
    ),
    step(
      'undo',
      cap('Unfold the left leg, then the right. Rest in Shithila Dandasana.', 'पहले बायाँ पैर खोलो, फिर दायाँ। शिथिल दंडासन में आराम करो।'),
      d => {
        badge(d, [30, 30], 3);
        mat(d, [160, FLOOR], 180, { at: 0.1 });
        sitSide(d, 130, FLOOR, 'relaxed', { at: 0.2 });
      },
      ['relax'],
      ask(
        cap('What should your back be like in Sukhasana?', 'सुखासन में कमर कैसी होनी चाहिए?'),
        cap('Straight and tall', 'सीधी और तनी हुई'),
        [cap('Bent forward', 'आगे झुकी'), cap('Lying down', 'लेटी हुई')],
        cap('Sit tall in Sukhasana, in class and at home too.', 'सुखासन में सीधे बैठो, कक्षा में और घर पर भी।'),
      ),
    ),
  ],
};

const vajra: Lesson = {
  id: 'c3-physical-ch7-vajrasana',
  section: 'asanas',
  title: cap('Vajrasana (kneeling pose)', 'वज्रासन'),
  steps: [
    step(
      'start',
      cap('Vajrasana helps you sit still with a straight back. Start in Dandasana: legs straight out.', 'वज्रासन से सीधी कमर के साथ स्थिर बैठने में मदद मिलती है। दंडासन से शुरू करो: पैर सीधे आगे।'),
      d => {
        mat(d, [160, FLOOR], 180, { at: 0.1 });
        sitSide(d, 120, FLOOR, 'danda', { at: 0.2 });
      },
      ['sit', 'straight'],
    ),
    step(
      'right',
      cap('Fold your right leg back and bring the right heel under your right buttock.', 'दायाँ पैर पीछे मोड़कर दाईं एड़ी को दाएँ कूल्हे के नीचे लाओ।'),
      d => {
        badge(d, [30, 30], 1);
        mat(d, [160, FLOOR], 180, { at: 0.1 });
        halfVajra(d, 120, FLOOR, { at: 0.2 });
      },
      ['heel', 'knee'],
    ),
    step(
      'left',
      cap('Fold your left leg the same way, so you sit on both heels. Rest your hands on your knees.', 'बायाँ पैर भी ऐसे ही मोड़ो, ताकि दोनों एड़ियों पर बैठो। हाथ घुटनों पर रखो।'),
      d => {
        badge(d, [30, 30], 2);
        mat(d, [160, FLOOR], 180, { at: 0.1 });
        sitSide(d, 140, FLOOR, 'vajra', { at: 0.2 });
      },
      ['heel', 'sit'],
    ),
    step(
      'undo',
      cap('Unfold the right leg, then the left. Rest in Shithila Dandasana.', 'पहले दायाँ पैर खोलो, फिर बायाँ। शिथिल दंडासन में आराम करो।'),
      d => {
        badge(d, [30, 30], 3);
        mat(d, [160, FLOOR], 180, { at: 0.1 });
        sitSide(d, 130, FLOOR, 'relaxed', { at: 0.2 });
      },
      ['relax'],
      ask(
        cap('In Vajrasana, what do you sit on?', 'वज्रासन में किस पर बैठते हो?'),
        cap('My heels', 'अपनी एड़ियों पर'),
        [cap('A chair', 'कुर्सी पर'), cap('My hands', 'अपने हाथों पर')],
        cap('Both legs fold back and you sit on your heels.', 'दोनों पैर पीछे मुड़ते हैं और तुम एड़ियों पर बैठते हो।'),
      ),
    ),
  ],
};

const bhujanga: Lesson = {
  id: 'c3-physical-ch7-bhujangasana',
  section: 'asanas',
  title: cap('Bhujangasana (cobra pose)', 'भुजंगासन'),
  steps: [
    step(
      'start',
      cap('Bhujangasana, the cobra, gently stretches the front of your body. Lie on your tummy, hands beside your chest.', 'भुजंगासन, यानी नाग, शरीर के अगले हिस्से में हल्का खिंचाव देता है। पेट के बल लेटो, हाथ छाती के पास।'),
      d => {
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        prone(d, 150, FLOOR, { arms: 'chest' }, { at: 0.2 });
      },
      ['stomach', 'palm'],
    ),
    step(
      'rise',
      cap('Slowly lift your head and chest up to your navel and look up. Keep your elbows close to your body.', 'धीरे-धीरे सिर और छाती को नाभि तक उठाओ और ऊपर देखो। कोहनियाँ शरीर के पास रखो।'),
      d => {
        badge(d, [30, 30], 1);
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        prone(d, 150, FLOOR, { chest: 32 }, { at: 0.2 });
        arrowTo(d, [60, 160], [60, 124], { role: 'accent', at: 0.7 });
      },
      ['slow', 'head'],
    ),
    step(
      'down',
      cap('Slowly come down until your forehead touches the mat.', 'धीरे-धीरे नीचे आओ जब तक माथा चटाई को न छुए।'),
      d => {
        badge(d, [30, 30], 2);
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        prone(d, 150, FLOOR, { arms: 'chest' }, { at: 0.2 });
        arrowTo(d, [60, 124], [60, 160], { role: 'accent', at: 0.6 });
      },
      ['slow'],
    ),
    step(
      'rest',
      cap('Stretch your arms over your head, then rest in Makarasana with your head on your folded arms.', 'बाँहें सिर के ऊपर फैलाओ, फिर मुड़ी बाँहों पर सिर रखकर मकरासन में आराम करो।'),
      d => {
        badge(d, [30, 30], 3);
        mat(d, [160, 104], 220, { at: 0.1 });
        prone(d, 170, 104, { arms: 'forward' }, { at: 0.2 });
        mat(d, [160, FLOOR], 220, { at: 0.5 });
        prone(d, 150, FLOOR, { arms: 'pillow' }, { at: 0.6 });
      },
      ['relax', 'crocodile'],
      ask(
        cap('In Bhujangasana, how far do you lift your body?', 'भुजंगासन में शरीर कितना उठाते हो?'),
        cap('Up to the navel', 'नाभि तक'),
        [cap('All the way to standing', 'पूरा खड़े होने तक'), cap('Not at all', 'बिलकुल नहीं')],
        cap('Your tummy and legs stay on the mat while the chest lifts.', 'छाती उठती है, पर पेट और पैर चटाई पर रहते हैं।'),
      ),
    ),
  ],
};

const pavana: Lesson = {
  id: 'c3-physical-ch7-pavanamuktasana',
  section: 'asanas',
  title: cap('Pavanamuktasana (knee hug)', 'पवनमुक्तासन'),
  steps: [
    step(
      'start',
      cap('Pavanamuktasana is a gentle knee hug that stretches your back. Lie on your back.', 'पवनमुक्तासन घुटनों को धीरे से गले लगाना है, जिससे पीठ में खिंचाव आता है। पीठ के बल लेटो।'),
      d => {
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        lying(d, 82, FLOOR, { arms: 'side' }, { at: 0.2 });
      },
      ['back', 'knee'],
    ),
    step(
      'legs',
      cap('Raise both legs straight up, to a right angle.', 'दोनों पैर सीधे ऊपर उठाओ, समकोण तक।'),
      d => {
        badge(d, [30, 30], 1);
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        lying(d, 82, FLOOR, { arms: 'side', legs: [90, 90] }, { at: 0.2 });
      },
      ['knee'],
    ),
    step(
      'hug',
      cap('Bend your knees, hold them with your hands and lift your head towards your knees.', 'घुटने मोड़ो, उन्हें हाथों से पकड़ो और सिर को घुटनों की ओर उठाओ।'),
      d => {
        badge(d, [30, 30], 2);
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        lying(d, 82, FLOOR, { arms: 'knees', legs: [125, 20], headUp: true }, { at: 0.2 });
      },
      ['knee', 'head'],
    ),
    step(
      'rest',
      cap('Put your head down, let go of your knees and lower your legs. Rest in Shavasana.', 'सिर नीचे रखो, घुटने छोड़ो और पैर नीचे लाओ। शवासन में आराम करो।'),
      d => {
        badge(d, [30, 30], 3);
        mat(d, [160, FLOOR], 220, { at: 0.1 });
        lying(d, 82, FLOOR, { arms: 'side' }, { at: 0.2 });
        label(d, [200, 110], cap('Shavasana', 'शवासन'), { size: 15, at: 0.7 });
      },
      ['rest', 'relax'],
      ask(
        cap('In Pavanamuktasana, what do your hands hold?', 'पवनमुक्तासन में हाथ क्या पकड़ते हैं?'),
        cap('My bent knees', 'मुड़े हुए घुटने'),
        [cap('My toes', 'पैरों की उँगलियाँ'), cap('The mat', 'चटाई')],
        cap('Bend the knees, hug them and bring your head towards them.', 'घुटने मोड़ो, उन्हें पकड़ो और सिर उनकी ओर लाओ।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Breath and calm

const breath: Lesson = {
  id: 'c3-physical-ch7-breath-and-chin-mudra',
  section: 'breath',
  title: cap('Feel your breath', 'अपनी साँस महसूस करो'),
  steps: [
    step(
      'nose',
      cap('Hold your index finger just under your nose. Can you feel the air come out and go in?', 'तर्जनी उँगली नाक के ठीक नीचे रखो। क्या हवा बाहर आती और अंदर जाती महसूस होती है?'),
      d => {
        d.circle([110, 110], 56, { stroke: 3, at: 0.1 });
        d.circle([92, 92], 3, { fill: 'ink', fillOpacity: 1, stroke: 1.5, at: 0.1 });
        d.circle([128, 92], 3, { fill: 'ink', fillOpacity: 1, stroke: 1.5, at: 0.1 });
        d.path([[110, 98], [103, 118], [114, 120]], { stroke: 2.5, at: 0.2 });
        d.rect([100, 132], [232, 142], { stroke: 2.5, fill: 'tint', fillOpacity: 0.6, at: 0.4 });
        [-1, 1].forEach((k, i) => d.path([[108 + k * 3, 122], [108 + k * 6, 126], [108 + k * 4, 130]], { role: 'primary', stroke: 2, at: 0.7 + i * 0.2 }));
        tag(d, 268, cap('Finger', 'उँगली'), 0.5, 142);
      },
      ['breathe', 'nose'],
    ),
    step(
      'mudra',
      cap('Chin-Mudra: touch the tip of your index finger to the tip of your thumb. Rest both hands on your thighs.', 'चिन-मुद्रा: तर्जनी की नोक को अँगूठे की नोक से मिलाओ। दोनों हाथ जाँघों पर रखो।'),
      d => {
        chinMudra(d, [110, 120], 70, { at: 0.2 });
        tag(d, 100, cap('Chin-Mudra', 'चिन-मुद्रा'), 0.5, 214);
        seated(d, 240, 0.6, { height: 110 });
        const hands = [frontHand(SIT, [240, GROUND], 110, 0), frontHand(SIT, [240, GROUND], 110, 1)];
        hands.forEach(h => d.circle(h, 5, { role: 'accent', stroke: 2.5, at: 1 }));
      },
      ['thumb', 'palm'],
    ),
    step(
      'tummy',
      cap('Keep the left hand in Chin-Mudra and put your right palm on your tummy. Watch it rise and fall as you breathe.', 'बायाँ हाथ चिन-मुद्रा में रखो और दाईं हथेली पेट पर। साँस के साथ पेट को उठते-गिरते देखो।'),
      d => {
        seated(d, 150, 0.1);
        d.circle([150, 168], 9, { role: 'accent', stroke: 2.5, at: 0.4 });
        arrowTo(d, [196, 176], [196, 150], { role: 'accent', at: 0.7 });
        arrowTo(d, [212, 150], [212, 176], { role: 'accent', at: 0.9 });
        label(d, [262, 160], cap('In, out', 'अंदर, बाहर'), { size: 14, at: 1 });
      },
      ['stomach', 'breathe'],
      ask(
        cap('Which fingertips touch in Chin-Mudra?', 'चिन-मुद्रा में किन उँगलियों की नोक मिलती है?'),
        cap('Index finger and thumb', 'तर्जनी और अँगूठा'),
        [cap('Little finger and thumb', 'छोटी उँगली और अँगूठा'), cap('No fingers', 'कोई नहीं')],
        cap('Noticing the breath like this gets us ready for Pranayama, the fourth part.', 'ऐसे साँस पर ध्यान देना प्राणायाम, यानी चौथे अंग, की तैयारी है।'),
      ),
    ),
  ],
};

/** A seated child with a hand on one place, and a buzz there. */
function omStep(d: Draw, place: Pt, sound: string): void {
  seated(d, 150, 0.1);
  d.circle(place, 8, { role: 'accent', fill: 'accent', fillOpacity: 0.4, stroke: 2, at: 0.4 });
  buzz(d, place, 10, { at: 0.7 });
  label(d, [262, 80], sound, { size: 30, at: 0.5 });
}

const om: Lesson = {
  id: 'c3-physical-ch7-om-hum',
  section: 'breath',
  title: cap('Om: a hum you can feel', 'ॐ: एक गूँज जो महसूस हो'),
  steps: [
    step(
      'ready',
      cap('Om has three sounds: A, U and M. Sit tall in Sukhasana. Breathe in deeply before each sound.', 'ॐ में तीन ध्वनियाँ हैं: अ, उ और म। सुखासन में सीधे बैठो। हर ध्वनि से पहले गहरी साँस लो।'),
      d => {
        seated(d, 150, 0.1);
        ['A', 'U', 'M'].forEach((s, i) => label(d, [250, 70 + i * 50], s, { size: 26, at: 0.5 + i * 0.2 }));
      },
      ['sit', 'breathe'],
    ),
    step(
      'a',
      cap('Breathe out with a long "aaa" and rest a hand on your lower tummy. Feel it buzz there.', 'लंबी "आ" के साथ साँस छोड़ो और हाथ पेट के निचले हिस्से पर रखो। वहाँ कंपन महसूस करो।'),
      d => omStep(d, [150, 176], 'A'),
      ['stomach', 'vibration'],
    ),
    step(
      'u',
      cap('Breathe in, then out with a long "ooo", a hand on your chest. The buzz moves up.', 'साँस लो, फिर लंबी "ऊ" के साथ छोड़ो, हाथ छाती पर। कंपन ऊपर आता है।'),
      d => omStep(d, [150, 152], 'U'),
      ['vibration'],
    ),
    step(
      'm',
      cap(`Breathe in, then hum "mmm" with your lips closed, a hand on your head. Do ${OM_ROUNDS} rounds of A, U, M.`, `साँस लो, फिर होंठ बंद करके "म्म्म" गुनगुनाओ, हाथ सिर पर। अ, उ, म के ${OM_ROUNDS} चक्र करो।`),
      d => omStep(d, [150, 112], 'M'),
      ['head', 'vibration'],
      ask(
        cap('Where do you feel the "mmm" hum?', '"म्म्म" का कंपन कहाँ महसूस होता है?'),
        cap('In my head', 'सिर में'),
        [cap('In my feet', 'पैरों में'), cap('Nowhere', 'कहीं नहीं')],
        cap('A buzzes low in the tummy, U in the chest, and M in the head.', 'अ पेट में, उ छाती में, और म सिर में गूँजता है।'),
      ),
    ),
  ],
};

const eyeLesson: Lesson = {
  id: 'c3-physical-ch7-eye-exercises',
  section: 'breath',
  title: cap('Eye exercises', 'आँखों के व्यायाम'),
  steps: [
    step(
      'palming',
      cap(`Palming rests tired eyes. Rub your palms warm, cup them over closed eyes without pressing, and wait ${PALMING_SECONDS.min} to ${PALMING_SECONDS.max} seconds.`, `पामिंग थकी आँखों को आराम देती है। हथेलियाँ रगड़कर गरम करो, बंद आँखों पर बिना दबाए रखो, ${PALMING_SECONDS.min} से ${PALMING_SECONDS.max} सेकंड रुको।`),
      d => {
        d.circle([160, 120], 70, { stroke: 3, at: 0.1 });
        closedEyes(d, [160, 110], { at: 0.3 });
        [-1, 1].forEach(s => d.path(arc([160 + s * 34, 108], 30, 180, 360, 10), { role: 'accent', stroke: 3.5, at: 0.7 }));
      },
      ['eye', 'palm', 'warm'],
    ),
    step(
      'side',
      cap('Open your eyes slowly. Look to the right corner, then to the left. Do it 5 times.', 'धीरे से आँखें खोलो। दाएँ कोने में देखो, फिर बाएँ। 5 बार करो।'),
      d => {
        eyes(d, [160, 110], [1, 0], { at: 0.1, hideAt: 0.8 });
        eyes(d, [160, 110], [-1, 0], { at: 0.8 });
        arrowTo(d, [210, 170], [110, 170], { role: 'accent', at: 0.6 });
      },
      ['eye'],
    ),
    step(
      'updown',
      cap('Look all the way down, then slowly up. Do it 5 times, then rest with palming.', 'पूरा नीचे देखो, फिर धीरे से ऊपर। 5 बार करो, फिर पामिंग से आराम।'),
      d => {
        eyes(d, [160, 110], [0, 1], { at: 0.1, hideAt: 0.8 });
        eyes(d, [160, 110], [0, -1], { at: 0.8 });
        arrowTo(d, [270, 150], [270, 70], { role: 'accent', at: 0.6 });
      },
      ['eye', 'slow'],
    ),
    step(
      'diagonal',
      cap('Look up to the right, then down to the left, 3 times. Then up to the left and down to the right, 3 times.', 'ऊपर दाईं ओर, फिर नीचे बाईं ओर देखो, 3 बार। फिर ऊपर बाईं और नीचे दाईं ओर, 3 बार।'),
      d => {
        eyes(d, [160, 110], [0.8, -0.8], { at: 0.1, hideAt: 0.8 });
        eyes(d, [160, 110], [-0.8, 0.8], { at: 0.8 });
        arrowTo(d, [250, 60], [70, 170], { role: 'accent', at: 0.6 });
      },
      ['eye'],
    ),
    step(
      'circle',
      cap('Move your eyes in a slow circle, 5 times each way. Only your eyes move, not your head.', 'आँखों को धीरे-धीरे गोल घुमाओ, हर दिशा में 5 बार। केवल आँखें घूमें, सिर नहीं।'),
      d => {
        eyes(d, [160, 110], [0, -1], { at: 0.1 });
        d.path(arc([160, 110], 92, 0, 330, 16, 60), { role: 'accent', stroke: 2.5, at: 0.5 });
        arrowTo(d, [240, 80], [252, 108], { role: 'accent', at: 0.9 });
      },
      ['eye', 'circle'],
      ask(
        cap('What do you do after each eye exercise?', 'हर आँख के व्यायाम के बाद क्या करते हो?'),
        cap('Rest the eyes with palming', 'पामिंग से आँखों को आराम'),
        [cap('Rub my eyes hard', 'आँखें ज़ोर से मलना'), cap('Look at a screen', 'स्क्रीन देखना')],
        cap('Warm, cupped palms over closed eyes, with no pressing.', 'बंद आँखों पर गरम हथेलियाँ, बिना दबाए।'),
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Krida Yoga

/** A word card held up instead of a spoken word. */
function wordCard(d: Draw, c: Pt, text: { en: string; hi: string }, o: Opts = {}): void {
  card(d, c, 104, 46, { fill: 'tint', fillOpacity: 0.4, ...o });
  label(d, [c[0], c[1] + 6], text, { size: 15, ...o });
}

/** Children seated in a circle (seen from above). */
function circleOf(d: Draw, c: Pt, r: number, n: number, at: number): Pt[] {
  const pts = Array.from({ length: n }, (_, i): Pt => {
    const a = ((-90 + (360 * i) / n) * Math.PI) / 180;
    return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
  });
  pts.forEach((p, i) => spot(d, p, 'A', { at: at + i * 0.05 }));
  return pts;
}

const krida1: Lesson = {
  id: 'c3-physical-ch7-japa-tapa-and-patanjali-says',
  section: 'krida',
  title: cap('Japa-Tapa and Patanjali Says', 'जपा-तपा और पतंजलि कहते हैं'),
  steps: [
    step(
      'japa',
      cap('Japa-Tapa: sit in a circle. In the book the teacher calls the words; our teacher shows a card. Japa: palms up.', 'जपा-तपा: घेरे में बैठो। किताब में शिक्षक शब्द बोलते हैं; हमारे शिक्षक कार्ड दिखाते हैं। जपा: हथेलियाँ ऊपर।'),
      d => {
        wordCard(d, [70, 60], cap('Japa', 'जपा'), { at: 0.1 });
        seated(d, 200, 0.3, { height: 120 });
        [0, 1].forEach(w => palm(d, frontHand(SIT, [200, GROUND], 120, w as 0 | 1), true, { at: 0.8 }));
      },
      ['card', 'palm'],
    ),
    step(
      'tapa',
      cap('Tapa card: palms down. The cards come in any order. Anyone who turns the wrong way is out.', 'तपा का कार्ड: हथेलियाँ नीचे। कार्ड किसी भी क्रम में आते हैं। गलत करने वाला बाहर।'),
      d => {
        wordCard(d, [70, 60], cap('Tapa', 'तपा'), { at: 0.1 });
        seated(d, 200, 0.3, { height: 120 });
        [0, 1].forEach(w => palm(d, frontHand(SIT, [200, GROUND], 120, w as 0 | 1), false, { at: 0.8 }));
      },
      ['card', 'palm', 'focus'],
    ),
    step(
      'says',
      cap('Rishi Patanjali Says: do the action only when the teacher first holds up the "Patanjali says" card.', 'ऋषि पतंजलि कहते हैं: कोई क्रिया तभी करो जब शिक्षक पहले "पतंजलि कहते हैं" का कार्ड उठाएँ।'),
      d => {
        ground(d);
        teacher(d, 70, 'down', { height: 130, at: 0.1 });
        wordCard(d, [76, 40], cap('Patanjali says', 'पतंजलि कहते हैं'), { at: 0.3 });
        front(d, { at: [230, GROUND], pose: fpose('tree', { arms: PALMS_JOINED }), height: 120, look: 'girl', start: 0.7 });
        tick(d, [290, 60], { at: 1.1 });
      },
      ['card', 'tree'],
    ),
    step(
      'nocard',
      cap('No card? Do not move! A player who moves without the card is out.', 'कार्ड नहीं? मत हिलो! बिना कार्ड के हिलने वाला खिलाड़ी बाहर।'),
      d => {
        ground(d);
        teacher(d, 60, 'down', { height: 130, at: 0.1 });
        front(d, { at: [170, GROUND], pose: 'stand', height: 116, start: 0.4 });
        tick(d, [170, 40], { at: 0.8 });
        front(d, { at: [260, GROUND], pose: 'armsUp', height: 116, look: 'girl', start: 0.5 });
        cross(d, [260, 34], { at: 1 });
      },
      ['focus'],
      ask(
        cap('The teacher shows an action but no card. What do you do?', 'शिक्षक कोई क्रिया दिखाते हैं पर कार्ड नहीं। तुम क्या करोगे?'),
        cap('Stay still', 'स्थिर रहूँगा'),
        [cap('Copy the action', 'क्रिया की नकल'), cap('Run away', 'भाग जाऊँगा')],
        cap('Move only after the "Patanjali says" card.', 'केवल "पतंजलि कहते हैं" कार्ड के बाद हिलो।'),
      ),
    ),
  ],
};

const krida2: Lesson = {
  id: 'c3-physical-ch7-memory-and-breath-games',
  section: 'krida',
  title: cap('Chain of Names, Mind Game, Power of Breath', 'नामों की माला, मन का खेल, श्वास की शक्ति'),
  steps: [
    step(
      'names',
      cap('Chain of Names: in a circle, show the name signs of everyone before you, then add your own.', 'नामों की माला: घेरे में, अपने से पहले सबके नाम-संकेत दिखाओ, फिर अपना जोड़ो।'),
      d => {
        const pts = circleOf(d, [160, 124], 80, 8, 0.1);
        pts.slice(0, 4).forEach((p, i) => badge(d, [p[0] + (p[0] >= 160 ? 18 : -18), p[1]], i + 1, { at: 0.6 + i * 0.2 }));
        d.path(arc([160, 124], 66, -90, 45, 10), { role: 'accent', stroke: 2.5, at: 0.8 });
      },
      ['name', 'memory', 'circle'],
    ),
    step(
      'bharat',
      cap(`Mind Game: count round the circle on your fingers. On every multiple of ${MIND_GAME_EVERY}, hold up the Bharat card instead.`, `मन का खेल: घेरे में उँगलियों पर गिनो। ${MIND_GAME_EVERY} के हर गुणज पर संख्या की जगह भारत का कार्ड उठाओ।`),
      d => {
        [3, 4, 5, 6, 7].forEach((n, i) => {
          const x = 40 + i * 60;
          const word = mindGameSay(n);
          card(d, [x, 120], 52, 64, { at: 0.2 + i * 0.2, role: word === 'Bharat' ? 'accent' : 'ink' });
          label(d, [x, word === 'Bharat' ? 126 : 132], word === 'Bharat' ? cap('Bharat', 'भारत') : word, { size: word === 'Bharat' ? 13 : 24, at: 0.2 + i * 0.2 });
        });
        tick(d, [160, 178], { at: 1.3 });
      },
      ['number', 'focus'],
    ),
    step(
      'breath',
      cap('Power of Breath: breathe in deeply and jog round the circle humming one long Om, hand up. When your breath ends, stop.', 'श्वास की शक्ति: गहरी साँस लो और हाथ उठाकर एक लंबा ॐ गुनगुनाते हुए घेरे में दौड़ो। साँस खत्म हो, तो रुको।'),
      d => {
        circleOf(d, [160, 124], 70, 8, 0.1);
        d.path(arc([160, 124], 92, -90, 60, 14), { role: 'accent', stroke: 2.5, dash: true, at: 0.5 });
        spot(d, [160 + 92 * Math.cos(Math.PI / 3), 124 + 92 * Math.sin(Math.PI / 3)], 'B', { r: 10, at: 1.1 });
        label(d, [272, 40], cap('Next!', 'अगला!'), { size: 15, at: 1.3 });
      },
      ['breathe', 'circle'],
      ask(
        cap(`In the Mind Game, what do you show for ${MIND_GAME_EVERY * 2}?`, `मन के खेल में ${MIND_GAME_EVERY * 2} पर क्या दिखाते हो?`),
        cap('The Bharat card', 'भारत का कार्ड'),
        [cap(String(MIND_GAME_EVERY * 2), String(MIND_GAME_EVERY * 2)), cap('Nothing', 'कुछ नहीं')],
        cap(`${MIND_GAME_EVERY * 2} is a multiple of ${MIND_GAME_EVERY}, so it becomes Bharat.`, `${MIND_GAME_EVERY * 2}, ${MIND_GAME_EVERY} का गुणज है, इसलिए वह भारत बन जाता है।`),
      ),
    ),
  ],
};

export const CHAPTER_7: Chapter = {
  klass: 3,
  subject: 'physical',
  number: 7,
  topicId: 'class3.physical.7',
  title: chapterTitle(3, 'physical', 7),
  sections: SECTIONS,
  lessons: [mimic, warmUp, heelFrog, postures, vriksha, sukha, vajra, bhujanga, pavana, breath, om, eyeLesson, krida1, krida2],
};
