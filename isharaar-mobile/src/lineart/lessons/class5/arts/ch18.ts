/**
 * Picture lessons for Class 5 Arts, chapter 18: My Dance Expresses Emotions and Narrates Stories (नृत्य द्वारा
 * भावाभिव्यक्ति एवं कथावाचन). Book: Bansuri, eebu118.pdf / ehbu118.pdf. Lesson ids start with `c5-arts-ch18-`.
 * Test: __tests__/lineart/class5/arts/chapter18.test.ts.
 *
 * Book order: emotions on faces (Activity 18.1), eyes and eyebrows with hastas (18.2: Suchi, Pushpaputa, Utsanga,
 * Samputa), two opposite emotions (18.3), props, real and everyday (18.4), imaginary props such as the ball of
 * Panthattam and Kanduk (18.5), the five senses (18.6) and a storytelling dance (18.7).
 *
 * Deaf learners: hearing is named as one of the five senses, and we add that many Deaf people feel sound as
 * vibration; we never ask the child what they hear. The book's flute music for the ball dance becomes a 4-beat rhythm
 * to watch or count on the fingers; the story's music becomes beats on a drum or sticks to see and feel.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import { arrow, ask, beatLine, bubble, cap, childrenRow, face, hastaHand, label, type Mood, POSE, raisedHand, shake } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts, used by the pictures, the checks, the games and the test.

/** Activity 18.1: the book's seven emotion faces, with the face we draw for each. */
export const EMOTIONS: readonly { name: Bi; mood: Mood }[] = [
  { name: cap('Laugh', 'हास्य'), mood: 'laugh' },
  { name: cap('Wonder', 'विस्मय'), mood: 'wonder' },
  { name: cap('Disgust', 'विरुचि'), mood: 'disgust' },
  { name: cap('Sad', 'दुःख'), mood: 'sad' },
  { name: cap('Afraid', 'भय'), mood: 'scared' },
  { name: cap('Admiring', 'सराहना'), mood: 'love' },
  { name: cap('Angry', 'क्रोध'), mood: 'angry' },
];
export type EyeHastaId = 'suchi' | 'pushpaputa' | 'utsanga' | 'samputa';
/** Activity 18.2: eyes and a hasta for each feeling. */
export const EYE_HASTAS: Record<EyeHastaId, { hasta: Bi; feeling: Bi; eyes: Bi; means: Bi; mood: Mood }> = {
  suchi: { hasta: cap('Suchi', 'सुचि'), feeling: cap('Anger', 'क्रोध'), eyes: cap('Opened wide', 'फैले हुए'), means: cap('Go away!', 'दूर जाओ!'), mood: 'angry' },
  pushpaputa: { hasta: cap('Pushpaputa', 'पुष्पपुट'), feeling: cap('Joy', 'हर्ष'), eyes: cap('Sparkling', 'चमकते'), means: cap('Holding flowers', 'फूल पकड़ना'), mood: 'happy' },
  utsanga: { hasta: cap('Utsanga', 'उत्संग'), feeling: cap('Sadness', 'दुःख'), eyes: cap('Narrowed', 'सिकुड़े'), means: cap('Wanting a hug', 'गले लगने की चाह'), mood: 'sad' },
  samputa: { hasta: cap('Samputa', 'सम्पुट'), feeling: cap('Secrecy', 'छिपाना'), eyes: cap('To the corner', 'कनखियों से'), means: cap('Hiding something', 'कुछ छिपाना'), mood: 'calm' },
};
export const EYE_HASTA_ORDER: readonly EyeHastaId[] = ['suchi', 'pushpaputa', 'utsanga', 'samputa'];
/** Activity 18.3: pairs of opposite emotions. */
export const OPPOSITES: readonly (readonly [{ name: Bi; mood: Mood }, { name: Bi; mood: Mood }])[] = [
  [{ name: cap('Brave', 'साहस'), mood: 'brave' }, { name: cap('Afraid', 'भय'), mood: 'scared' }],
  [{ name: cap('Happy', 'आनंद'), mood: 'happy' }, { name: cap('Angry', 'क्रोध'), mood: 'angry' }],
];
/** Activity 18.4: props of dances and of daily life. */
export const PROPS = {
  garba: { dance: cap('Garba', 'गरबा'), state: cap('Gujarat', 'गुजरात'), prop: cap('Sticks', 'डांडिया') },
  cheraw: { dance: cap('Cheraw', 'चेराव'), state: cap('Mizoram', 'मिज़ोरम'), prop: cap('Bamboo poles', 'बाँस के डंडे') },
} as const;
/** Activity 18.5: imaginary ball dances. */
export const BALL_DANCES: readonly { name: Bi; form: Bi }[] = [
  { name: cap('Panthattam', 'पंथट्टम'), form: cap('Mohiniattam', 'मोहिनीअट्टम') },
  { name: cap('Kanduk', 'कंदुक'), form: cap('Manipuri', 'मणिपुरी') },
];
/** Activity 18.6: the five senses. */
export const SENSES: readonly Bi[] = [cap('Seeing', 'दृष्टि'), cap('Hearing', 'श्रवण'), cap('Smelling', 'गंध'), cap('Tasting', 'स्वाद'), cap('Touching', 'स्पर्श')];

const SECTIONS: Section[] = [
  { id: 'feel', title: cap('Showing feelings', 'भाव दिखाना'), ref: '18.1' },
  { id: 'props', title: cap('Props, real and imaginary', 'असली और काल्पनिक सामग्री'), ref: '18.4' },
  { id: 'story', title: cap('Senses and stories', 'इंद्रियाँ और कहानियाँ'), ref: '18.6' },
];

// ---------------------------------------------------------------------------------------------------
// Small pictures.

/** Two cupped palms side by side (Pushpaputa). */
export function cuppedHands(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  const op = { stroke: 3, at, dur: 0.4 };
  d.path([[x - s, y - s * 0.3], [x - s * 0.9, y + s * 0.35], [x - s * 0.5, y + s * 0.7], [x, y + s * 0.75], [x + s * 0.5, y + s * 0.7], [x + s * 0.9, y + s * 0.35], [x + s, y - s * 0.3]], op);
  d.line([x, y + s * 0.75], [x, y + s * 0.15], { ...op, stroke: 2.5 });
  d.path([[x - s * 0.5, y + s * 0.7], [x - s * 0.55, y + s * 1.3]], op);
  d.path([[x + s * 0.5, y + s * 0.7], [x + s * 0.55, y + s * 1.3]], op);
}
/** One cupped hand closed over another, like a little box (Samputa). */
export function closedHands(d: Draw, c: Pt, s: number, at: number): void {
  const [x, y] = c;
  const op = { stroke: 3, at, dur: 0.4 };
  d.path([[x - s, y], [x - s * 0.8, y + s * 0.5], [x, y + s * 0.65], [x + s * 0.8, y + s * 0.5], [x + s, y]], op);
  d.path([[x - s * 1.05, y + s * 0.05], [x - s * 0.8, y - s * 0.5], [x, y - s * 0.7], [x + s * 0.8, y - s * 0.5], [x + s * 1.05, y + s * 0.05]], { ...op, at: at + 0.3 });
  [-0.4, 0, 0.4].forEach(f => d.line([x + f * s, y - s * 0.62], [x + f * s, y - s * 0.4], { ...op, stroke: 2, at: at + 0.5 }));
  d.circle([x, y + s * 0.15], s * 0.18, { ...op, role: 'primary', dash: true, at: at + 0.6 });
}
const UTSANGA: FrontPose = { arms: [[30, -150], [30, -150]], legs: [[4, 0], [4, 0]] };

/** Simple sense-organ icons: an eye, an ear, a nose, a mouth, a hand. */
function senseIcon(d: Draw, i: number, c: Pt, at: number): void {
  const [x, y] = c;
  const op = { stroke: 3, at, dur: 0.4 };
  if (i === 0) {
    d.path([[x - 20, y], [x - 8, y - 10], [x + 8, y - 10], [x + 20, y], [x + 8, y + 10], [x - 8, y + 10], [x - 20, y]], op);
    d.circle([x, y], 5, { ...op, fill: 'ink', fillOpacity: 1 });
  } else if (i === 1) {
    d.path([[x + 4, y - 20], [x - 8, y - 18], [x - 14, y - 6], [x - 10, y + 8], [x - 2, y + 12], [x - 2, y + 20]], op);
    d.path([[x - 2, y - 10], [x - 6, y - 2], [x - 2, y + 4]], { ...op, stroke: 2 });
    shake(d, [x - 4, y], 15, { at: at + 0.4 });
  } else if (i === 2) {
    d.path([[x, y - 20], [x - 8, y + 8], [x - 2, y + 12], [x + 2, y + 12], [x + 8, y + 8], [x, y - 20]], op);
  } else if (i === 3) {
    d.path([[x - 18, y - 4], [x, y + 8], [x + 18, y - 4]], op);
    d.path([[x - 8, y + 4], [x - 6, y + 16], [x + 6, y + 16], [x + 8, y + 4]], { ...op, role: 'primary' });
  } else raisedHand(d, [x, y + 10], 12, { at });
}

// ---------------------------------------------------------------------------------------------------
// Showing feelings

const emotions: Lesson = {
  id: 'c5-arts-ch18-emotions',
  section: 'feel',
  title: cap('Faces show feelings', 'चेहरे पर भाव'),
  steps: [
    step(
      'faces',
      cap('When you meet friends in class, their faces show many feelings. Here are seven. Can you make each face yourself?', 'कक्षा में दोस्तों से मिलते हो, तो उनके चेहरों पर कई भाव दिखते हैं। यहाँ सात हैं। क्या तुम हर भाव चेहरे पर बना सकते हो?'),
      d => {
        const at: Pt[] = [[44, 62], [116, 62], [188, 62], [260, 62], [80, 158], [152, 158], [224, 158]];
        EMOTIONS.forEach((e, i) => {
          const p = at[i] ?? [160, 120];
          face(d, p, 26, e.mood, { at: 0.2 + i * 0.3 });
          label(d, [p[0], p[1] + 46], e.name, { at: 0.3 + i * 0.3, size: 13 });
        });
      },
      ['emotion', 'face', 'friend'],
      ask(
        cap('Which feeling opens the eyes and mouth wide, as at something amazing?', 'किस भाव में कुछ अद्भुत देखकर आँखें और मुँह खुल जाते हैं?'),
        cap('Wonder', 'विस्मय'),
        [cap('Disgust', 'विरुचि'), cap('Sad', 'दुःख')],
        cap('Wonder is the feeling of amazement.', 'विस्मय अचरज का भाव है।'),
        1,
      ),
    ),
    step(
      'good-and-hard',
      cap('Feelings come in happy times and in hard times. Dance lets you act out both, and share what you feel.', 'भाव सुखद समय में भी आते हैं और कठिन समय में भी। नृत्य से तुम दोनों का अभिनय कर सकते हो और अपना मन बता सकते हो।'),
      d => {
        ground(d);
        front(d, { at: [80, 205], pose: POSE.joy, look: 'girl', height: 120, start: 0.2 });
        face(d, [80, 40], 18, 'happy', { at: 0.6 });
        thing(d, 'flower', { at: [130, 120], size: 34, start: 0.8 });
        front(d, { at: [240, 205], pose: UTSANGA, look: 'boy', height: 120, start: 1.4 });
        face(d, [240, 40], 18, 'sad', { at: 1.8 });
        thing(d, 'rain', { at: [284, 84], size: 28, start: 2.0 });
      },
      ['feeling', 'happy', 'sad', 'dance'],
    ),
  ],
};

const eyesHastas: Lesson = {
  id: 'c5-arts-ch18-eyes-and-hastas',
  section: 'feel',
  title: cap('Eyes and hands show feelings', 'नेत्र और हाथ भाव दिखाते हैं'),
  steps: [
    step(
      'anger',
      cap('Eyes are a mirror of feelings. In anger, open the eyes wide and point with Suchi, the index finger, to say “go away!”', 'नेत्र भावों का दर्पण हैं। क्रोध में नेत्र फैलाओ और तर्जनी वाली सुचि मुद्रा से इशारा करो: “दूर जाओ!”'),
      d => {
        face(d, [90, 110], 48, 'angry', { at: 0.2 });
        hastaHand(d, [236, 96], 46, { fingers: ['up', 'fold', 'fold', 'fold'], thumb: 'in', at: 1.0 });
        label(d, [236, 200], EYE_HASTAS.suchi.hasta, { at: 1.6, size: 16 });
      },
      ['eye', 'emotion', 'point', 'hand'],
    ),
    step(
      'joy',
      cap('In joy, the eyes sparkle. Cup both hands in Pushpaputa, as if you are holding lovely flowers.', 'हर्ष में नेत्र चमकते हैं। दोनों हथेलियाँ पुष्पपुट मुद्रा में जोड़ो, मानो सुंदर फूल पकड़े हो।'),
      d => {
        face(d, [90, 110], 48, 'happy', { at: 0.2 });
        cuppedHands(d, [236, 130], 50, 1.0);
        thing(d, 'flower', { at: [220, 100], size: 30, start: 1.4 });
        thing(d, 'flower', { at: [252, 94], size: 30, start: 1.6 });
        label(d, [236, 222], EYE_HASTAS.pushpaputa.hasta, { at: 1.8, size: 16 });
      },
      ['eye', 'happy', 'flower', 'hand'],
    ),
    step(
      'sad',
      cap('In sadness, the eyes narrow and look down. Fold your arms in Utsanga, wishing to be hugged.', 'दुःख में नेत्र सिकुड़कर नीचे देखते हैं। उत्संग मुद्रा में बाँहें मोड़ो, मानो गले लगना चाहते हो।'),
      d => {
        face(d, [90, 110], 48, 'sad', { at: 0.2 });
        ground(d);
        front(d, { at: [236, 205], pose: UTSANGA, look: 'girl', height: 150, start: 1.0 });
        label(d, [236, 228], EYE_HASTAS.utsanga.hasta, { at: 1.6, size: 16 });
      },
      ['eye', 'sad', 'hug'],
    ),
    step(
      'secret',
      cap('Hiding a secret? Slide your eyes to the corner and close one hand over the other in Samputa, like a little box.', 'कोई रहस्य छिपाना है? कनखियों से देखो और सम्पुट मुद्रा में एक हाथ दूसरे पर ढक लो, छोटे डिब्बे की तरह।'),
      d => {
        face(d, [90, 110], 48, 'calm', { at: 0.2 });
        [-16, 16].forEach(dx => d.circle([90 + dx + 8, 100], 5, { fill: 'primary', fillOpacity: 1, at: 0.8 }));
        arrow(d, [96, 60], [140, 60], { at: 0.9, role: 'primary' });
        closedHands(d, [236, 120], 52, 1.2);
        label(d, [236, 210], EYE_HASTAS.samputa.hasta, { at: 1.8, size: 16 });
      },
      ['eye', 'secret', 'box', 'hand'],
      ask(
        cap('Which hasta goes with angry eyes to say “go away”?', 'क्रोधित नेत्रों के साथ “दूर जाओ” कहने वाली मुद्रा कौन-सी है?'),
        EYE_HASTAS.suchi.hasta,
        [EYE_HASTAS.pushpaputa.hasta, EYE_HASTAS.samputa.hasta],
        cap('Suchi points the index finger, as if telling someone to leave.', 'सुचि में तर्जनी से इशारा होता है, जैसे किसी को जाने को कहना।'),
        2,
      ),
    ),
  ],
};

const opposites: Lesson = {
  id: 'c5-arts-ch18-opposites',
  section: 'feel',
  title: cap('Two opposite feelings', 'दो विपरीत भाव'),
  steps: [
    step(
      'pairs',
      cap('Some feelings are opposites: brave and afraid, happy and angry. Show one, then flip to the other.', 'कुछ भाव विपरीत होते हैं: साहस और भय, आनंद और क्रोध। एक दिखाओ, फिर दूसरा।'),
      d => {
        OPPOSITES.forEach(([a, b], i) => {
          const y = 66 + i * 100;
          face(d, [80, y], 30, a.mood, { at: 0.2 + i * 1.2 });
          label(d, [80, y + 48], a.name, { at: 0.3 + i * 1.2, size: 13 });
          arrow(d, [124, y], [196, y], { at: 0.6 + i * 1.2 });
          arrow(d, [196, y + 6], [124, y + 6], { at: 0.7 + i * 1.2 });
          face(d, [240, y], 30, b.mood, { at: 0.8 + i * 1.2 });
          label(d, [240, y + 48], b.name, { at: 0.9 + i * 1.2, size: 13 });
        });
      },
      ['feeling', 'fear', 'happy'],
      ask(
        cap('What is the opposite of brave?', 'साहस का विपरीत भाव क्या है?'),
        cap('Afraid', 'भय'),
        [cap('Happy', 'आनंद'), cap('Wonder', 'विस्मय')],
        cap('Brave and afraid are a pair of opposite feelings.', 'साहस और भय विपरीत भावों का जोड़ा है।'),
        0,
      ),
    ),
    step(
      'partner',
      cap('With a partner, show one pleasant feeling and one that upset you. Act out what happened so your friend understands.', 'साथी के साथ एक सुखद भाव और एक परेशान करने वाला भाव दिखाओ। जो हुआ उसका अभिनय करो ताकि दोस्त समझ सके।'),
      d => {
        ground(d);
        front(d, { at: [90, 205], pose: POSE.joy, look: 'girl', height: 120, start: 0.2 });
        front(d, { at: [230, 205], pose: POSE.stand, look: 'boy', height: 120, start: 0.5 });
        bubble(d, [100, 40], 120, 50, [96, 78], { at: 0.9 });
        face(d, [70, 40], 16, 'happy', { at: 1.1 });
        face(d, [130, 40], 16, 'sad', { at: 1.4 });
      },
      ['friend', 'feeling', 'share'],
    ),
    step(
      'make-story',
      cap('Notice which senses each feeling uses: your eyes, your hands, your skin. Then team up and turn your feelings into a short story.', 'देखो हर भाव में कौन-सी इंद्रियाँ काम आईं: नेत्र, हाथ, त्वचा। फिर मिलकर अपने भावों से एक छोटी कहानी बनाओ।'),
      d => {
        ground(d);
        childrenRow(d, [70, 160, 250], { poses: [POSE.armsOut, POSE.sway, POSE.joy], height: 100, at: 0.2, every: 0.3 });
        thing(d, 'book', { at: [160, 50], size: 44, start: 1.4 });
      },
      ['eye', 'hand', 'touch', 'friend'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Props

const props: Lesson = {
  id: 'c5-arts-ch18-props',
  section: 'props',
  title: cap('My dance has props', 'मेरे नृत्य की सामग्री'),
  steps: [
    step(
      'emotion-caps',
      cap('Draw feelings, like emojis, on bottle caps or any material. Share and swap your emotion caps with friends.', 'बोतल के ढक्कनों या किसी भी सामग्री पर भाव (इमोजी) बनाओ। अपने भाव-ढक्कन दोस्तों से साझा करो और बदलो।'),
      d => {
        (['happy', 'sad', 'angry', 'wonder', 'scared'] as const).forEach((m, i) => {
          const p: Pt = [40 + i * 60, i % 2 === 0 ? 90 : 150];
          d.circle(p, 26, { stroke: 3, at: 0.2 + i * 0.3 });
          face(d, p, 18, m, { at: 0.3 + i * 0.3 });
        });
        arrow(d, [120, 214], [200, 214], { at: 2.0 });
        arrow(d, [200, 224], [120, 224], { at: 2.1 });
      },
      ['bottle', 'cap', 'draw', 'share'],
    ),
    step(
      'dance-props',
      cap('Many dances use props: sticks in Garba of Gujarat, and bamboo poles in Cheraw of Mizoram. Props help shape a dance.', 'कई नृत्यों में सामग्री होती है: गुजरात के गरबा में डांडिया, मिज़ोरम के चेराव में बाँस के डंडे। सामग्री नृत्य रचना में मदद करती है।'),
      d => {
        ground(d);
        front(d, { at: [70, 200], pose: { arms: [[150, -20], [150, -20]], legs: [[4, 0], [16, -20]] }, look: 'girl', height: 120, start: 0.2 });
        d.line([50, 54], [84, 92], { stroke: 4, role: 'accent', at: 0.8 });
        d.line([90, 54], [56, 92], { stroke: 4, role: 'accent', at: 0.9 });
        label(d, [70, 226], PROPS.garba.dance, { at: 1.0, size: 13 });
        d.line([150, 186], [306, 186], { stroke: 5, role: 'accent', at: 1.4 });
        d.line([150, 198], [306, 198], { stroke: 5, role: 'accent', at: 1.5 });
        arrow(d, [228, 160], [228, 182], { at: 1.8, role: 'primary' });
        front(d, { at: [228, 186], pose: { arms: [[110, -40], [110, -40]], legs: [[4, 0], [34, -64]] }, look: 'girl', height: 100, start: 2.0 });
        label(d, [228, 226], PROPS.cheraw.dance, { at: 2.2, size: 13 });
      },
      ['stick', 'bamboo', 'mizoram', 'dance'],
      ask(
        cap('Which dance uses bamboo poles?', 'किस नृत्य में बाँस के डंडे होते हैं?'),
        PROPS.cheraw.dance,
        [PROPS.garba.dance, cap('Bihu', 'बिहू')],
        cap('In Cheraw of Mizoram, dancers step between moving bamboo poles.', 'मिज़ोरम के चेराव में नर्तक चलते बाँसों के बीच कदम रखते हैं।'),
        1,
      ),
    ),
    step(
      'everyday',
      cap('Everyday things can be props too. A dupatta can become a peacock’s feathers, and rubber bands can make puppets dance.', 'रोज़ की चीज़ें भी सामग्री बन सकती हैं। दुपट्टा मोर के पंख बन सकता है, और रबर बैंड से कठपुतलियाँ नाच सकती हैं।'),
      d => {
        ground(d);
        [-60, -40, -20, 0, 20, 40, 60].forEach((a, i) => {
          const r = (a * Math.PI) / 180;
          const tip: Pt = [90 + 80 * Math.sin(r), 150 - 80 * Math.cos(r)];
          d.line([90, 150], tip, { stroke: 2.5, role: 'accent', at: 0.2 + i * 0.08 });
          d.circle(tip, 5, { stroke: 2, role: 'primary', at: 0.3 + i * 0.08 });
        });
        front(d, { at: [90, 205], pose: { arms: [[100, -10], [100, -10]], legs: [[6, 0], [6, 0]] }, look: 'girl', height: 110, start: 0.9 });
        raisedHand(d, [240, 60], 16, { at: 1.4 });
        [-10, 0, 10].forEach((dx, i) => d.line([240 + dx, 50], [234 + dx * 1.6, 130], { stroke: 1.5, role: 'grid', at: 1.6 + i * 0.1 }));
        front(d, { at: [236, 205], pose: POSE.joy, look: 'boy', height: 72, start: 1.9 });
      },
      ['peacock', 'puppet', 'draw'],
    ),
  ],
};

const ball: Lesson = {
  id: 'c5-arts-ch18-imaginary-ball',
  section: 'props',
  title: cap('Playing with a ball that isn’t there', 'काल्पनिक गेंद से खेल'),
  steps: [
    step(
      'ball-dances',
      cap('Props can be imaginary too. Panthattam in Mohiniattam and Kanduk in Manipuri show dancers playing with a ball no one can see.', 'सामग्री काल्पनिक भी हो सकती है। मोहिनीअट्टम का पंथट्टम और मणिपुरी का कंदुक बिना दिखने वाली गेंद से खेल दिखाते हैं।'),
      d => {
        ground(d);
        front(d, { at: [110, 205], pose: { arms: [[160, -20], [120, -40]], legs: [[4, 0], [16, -20]] }, look: 'woman', height: 140, start: 0.2 });
        d.circle([170, 46], 14, { stroke: 2.5, dash: true, role: 'primary', at: 0.8 });
        d.path(Array.from({ length: 9 }, (_, i) => [130 + i * 15, 70 - 40 * Math.sin((i / 8) * Math.PI)] as Pt), { stroke: 2, role: 'grid', dash: true, at: 1.0 });
        label(d, [250, 120], BALL_DANCES[0]?.name ?? cap('Panthattam', 'पंथट्टम'), { at: 1.4, size: 14 });
        label(d, [250, 150], BALL_DANCES[1]?.name ?? cap('Kanduk', 'कंदुक'), { at: 1.6, size: 14 });
      },
      ['ball', 'dance'],
      ask(
        cap('What kind of ball do Panthattam dancers play with?', 'पंथट्टम में नर्तक कैसी गेंद से खेलते हैं?'),
        cap('An imaginary ball', 'काल्पनिक गेंद'),
        [cap('A football', 'फ़ुटबॉल'), cap('A cricket ball', 'क्रिकेट गेंद')],
        cap('The ball is not real: the dancer’s moves and eyes make us see it.', 'गेंद असली नहीं: नर्तक की गति और नेत्र उसे दिखाते हैं।'),
        2,
      ),
    ),
    step(
      'krishna',
      cap('Think of Krishna and his friends playing ball. Show throwing, catching and bouncing an imaginary ball, with steps and hastas.', 'कृष्ण और उनके मित्रों का गेंद खेलना सोचो। काल्पनिक गेंद फेंकना, पकड़ना, उछालना कदमों और हस्तकों से दिखाओ।'),
      d => {
        ground(d);
        childrenRow(d, [60, 160, 260], { poses: [{ arms: [[150, -30], [40, 0]], legs: [[4, 0], [12, 0]] }, { arms: [[120, -60], [120, -60]], legs: [[6, 0], [6, 0]] }, { arms: [[60, 0], [100, -40]], legs: [[20, -30], [4, 0]] }], height: 110, at: 0.2, every: 0.3 });
        d.circle([110, 60], 10, { stroke: 2.5, dash: true, role: 'primary', at: 1.2 });
        arrow(d, [74, 80], [100, 66], { at: 1.2, role: 'primary' });
        arrow(d, [122, 66], [148, 84], { at: 1.5, role: 'primary' });
        d.circle([210, 150], 10, { stroke: 2.5, dash: true, role: 'primary', at: 1.9 });
        arrow(d, [176, 120], [200, 144], { at: 1.9, role: 'primary' });
        arrow(d, [220, 144], [244, 116], { at: 2.2, role: 'primary' });
      },
      ['krishna', 'friend', 'throw', 'catch', 'ball'],
    ),
    step(
      'beat',
      cap('Dance your ball game on a steady 4-beat rhythm. Watch a friend tap a drum, or count 1 2 3 4 on your fingers.', 'अपना गेंद-खेल 4 मात्रा की स्थिर ताल पर नाचो। दोस्त को ढोल पर थाप देते देखो, या उँगलियों पर 1 2 3 4 गिनो।'),
      d => {
        beatLine(d, ['dot', 'dot', 'dot', 'dot'], 60, 260, 200, { at: 0.2, every: 0.5, words: false });
        [1, 2, 3, 4].forEach((n, i) => raisedHand(d, [60 + i * 66.7, 140], 12, { at: 0.4 + i * 0.5, fingers: n }));
        d.circle([160, 50], 14, { stroke: 2.5, dash: true, role: 'primary', at: 2.4 });
      },
      ['ball', 'beat', 'drum', 'number'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Senses and stories

const sensesStory: Lesson = {
  id: 'c5-arts-ch18-senses-and-story',
  section: 'story',
  title: cap('Five senses and a story dance', 'पाँच इंद्रियाँ और कहानी नृत्य'),
  steps: [
    step(
      'senses',
      cap('We have five senses: seeing, hearing, smelling, tasting and touching. Many Deaf people feel sounds as vibrations in the body.', 'हमारी पाँच इंद्रियाँ हैं: दृष्टि, श्रवण, गंध, स्वाद और स्पर्श। कई बधिर लोग ध्वनि को शरीर में कंपन की तरह महसूस करते हैं।'),
      d => {
        SENSES.forEach((s, i) => {
          const x = 36 + i * 62;
          senseIcon(d, i, [x, 110], 0.2 + i * 0.4);
          label(d, [x, 166], s, { at: 0.4 + i * 0.4, size: 12 });
        });
      },
      ['see', 'smell', 'taste', 'touch', 'vibration'],
      ask(
        cap('Which of these is one of the five senses?', 'इनमें से कौन-सी पाँच इंद्रियों में से है?'),
        cap('Touching', 'स्पर्श'),
        [cap('Jumping', 'उछलना'), cap('Spinning', 'घूमना')],
        cap('Touch is a sense; jumping and spinning are dance moves.', 'स्पर्श इंद्रिय है; उछलना और घूमना नृत्य की गतियाँ हैं।'),
        1,
      ),
    ),
    step(
      'nature',
      cap('Pick a nature story from your region, like the first rain. What do you see, smell, taste and feel? Show each in your dance.', 'अपने क्षेत्र की प्रकृति की कोई कहानी चुनो, जैसे पहली बारिश। तुम क्या देखते, सूँघते, चखते और महसूस करते हो? हर एक नृत्य में दिखाओ।'),
      d => {
        thing(d, 'rain', { at: [96, 70], size: 48, start: 0.2 });
        front(d, { at: [236, 215], pose: POSE.armsUp, look: 'girl', height: 140, start: 0.9 });
        face(d, [292, 60], 16, 'happy', { at: 1.4 });
        ([cap('see clouds', 'बादल देखो'), cap('smell wet soil', 'गीली मिट्टी सूँघो'), cap('feel cool drops', 'ठंडी बूँदें महसूस करो')] as const).forEach((t, i) =>
          label(d, [96, 160 + i * 24], t, { at: 1.6 + i * 0.3, size: 13 }),
        );
      },
      ['nature', 'rain', 'cloud', 'soil', 'smell'],
    ),
    step(
      'story-dance',
      cap('Now dance a whole story with feelings, eyes, hastas, arm moves, steps, jumps, spins and tempos. Keep the beat with a drum or sticks.', 'अब पूरी कहानी नाचो: भाव, नेत्र, हस्तक, हाथ की गतियाँ, कदम, उछाल, घुमाव और लय। ढोल या छड़ियों से ताल रखो।'),
      d => {
        ground(d);
        thing(d, 'drum', { at: [48, 180], size: 30, start: 0.2 });
        shake(d, [48, 180], 24, { at: 0.4 });
        childrenRow(d, [110, 170, 230, 290], { poses: [POSE.statue, POSE.diagonal, POSE.joy, POSE.armsUp], height: 96, at: 0.6, every: 0.4 });
        (['wonder', 'scared', 'brave', 'happy'] as const).forEach((m, i) => face(d, [110 + i * 60, 50], 14, m, { at: 0.8 + i * 0.4 }));
      },
      ['dance', 'emotion', 'drum', 'stick'],
      ask(
        cap('How can Deaf dancers keep the beat in the story dance?', 'कहानी नृत्य में बधिर नर्तक ताल कैसे रखें?'),
        cap('Watch or feel a drum', 'ढोल देखकर या महसूस करके'),
        [cap('Ignore the beat', 'ताल छोड़ दें'), cap('Close their eyes', 'आँखें बंद करें')],
        cap('A drum or sticks give a beat you can see and feel through the floor.', 'ढोल या छड़ियाँ ऐसी ताल देती हैं जो दिखती है और फ़र्श से महसूस होती है।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_18: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 18,
  topicId: 'class5.arts.18',
  title: chapterTitle(5, 'arts', 18),
  sections: SECTIONS,
  lessons: [emotions, eyesHastas, opposites, props, ball, sensesStory],
};
