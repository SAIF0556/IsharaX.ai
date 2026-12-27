/**
 * Picture lessons for Class 5 Arts, chapter 17: Dances of My Nation (राष्ट्रीय नृत्य). Book: Bansuri, eebu117.pdf /
 * ehbu117.pdf. Lesson ids start with `c5-arts-ch17-`. Test: __tests__/lineart/class5/arts/chapter17.test.ts.
 *
 * Book order: India has many dances (a dance collage, Activity 17.1), dances and their states on a map (17.2), a
 * spinning wheel of dance names (17.3), Mile Sur Mera Tumhara (17.4) and a patriotic group dance (17.5). The book
 * only names the dances on its wheel; for each one we add the region, costume, props and what it shows, in our own
 * words. We draw no map of India: dances sit around a compass by direction instead.
 *
 * Deaf learners: the video is watched for movement; songs are taught by meaning; the group dance keeps the beat by
 * watching a leader's hand or feeling a drum on the floor.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing, type FrontPose } from '@/lineart/gen/figures';
import { arrow, ask, badge, cap, childrenRow, FLAG, gly, hastaHand, heart, label, POSE, shake, TV } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts, used by the pictures, the checks, the games and the test.

export type DanceId = 'bhangra' | 'ghoomar' | 'garba' | 'lavani' | 'rauf' | 'kathakali' | 'yakshagana' | 'bihu' | 'chhau';
export type Dir = 'north' | 'south' | 'east' | 'west';
export interface Dance {
  name: Bi;
  state: Bi;
  costume: Bi;
  prop: Bi;
  shows: Bi;
  dir: Dir;
}
export const DANCES: Record<DanceId, Dance> = {
  bhangra: { name: cap('Bhangra', 'भांगड़ा'), state: cap('Punjab', 'पंजाब'), costume: cap('Kurta and turban', 'कुर्ता और पगड़ी'), prop: cap('Dhol drum', 'ढोल'), shows: cap('Joy of harvest', 'फ़सल की खुशी'), dir: 'north' },
  ghoomar: { name: cap('Ghoomar', 'घूमर'), state: cap('Rajasthan', 'राजस्थान'), costume: cap('Wide ghagra and veil', 'घाघरा और ओढ़नी'), prop: cap('A spinning skirt', 'घूमता घाघरा'), shows: cap('Festival celebration', 'त्योहार का उत्सव'), dir: 'west' },
  garba: { name: cap('Garba', 'गरबा'), state: cap('Gujarat', 'गुजरात'), costume: cap('Chaniya choli', 'चनिया चोली'), prop: cap('Clay pot lamp', 'दीप-घड़ा'), shows: cap('Nine nights of Navratri', 'नवरात्रि की नौ रातें'), dir: 'west' },
  lavani: { name: cap('Lavani', 'लावणी'), state: cap('Maharashtra', 'महाराष्ट्र'), costume: cap('Nine-yard saree', 'नौवारी साड़ी'), prop: cap('Dholki and ankle bells', 'ढोलकी और घुँघरू'), shows: cap('Stories with a fast beat', 'तेज़ ताल पर कहानियाँ'), dir: 'west' },
  rauf: { name: cap('Rauf', 'रऊफ'), state: cap('Jammu and Kashmir', 'जम्मू और कश्मीर'), costume: cap('Long pheran', 'लंबा फेरन'), prop: cap('Arms on shoulders', 'कंधों पर हाथ'), shows: cap('Festivals like Eid', 'ईद जैसे त्योहार'), dir: 'north' },
  kathakali: { name: cap('Kathakali', 'कथकली'), state: cap('Kerala', 'केरल'), costume: cap('Green face paint, crown', 'हरा चेहरा, मुकुट'), prop: cap('Big round skirt', 'बड़ा घेरदार वस्त्र'), shows: cap('Stories from the epics', 'महाकाव्यों की कथाएँ'), dir: 'south' },
  yakshagana: { name: cap('Yakshagana', 'यक्षगान'), state: cap('Karnataka', 'कर्नाटक'), costume: cap('Huge headdress', 'बड़ा मुकुट'), prop: cap('Drums', 'ढोल'), shows: cap('Epic dance-drama', 'महाकाव्य नृत्य-नाटक'), dir: 'south' },
  bihu: { name: cap('Bihu', 'बिहू'), state: cap('Assam', 'असम'), costume: cap('Mekhela chador', 'मेखला चादर'), prop: cap('Dhol and pepa', 'ढोल और पेपा'), shows: cap('Spring and new year', 'वसंत और नया साल'), dir: 'east' },
  chhau: { name: cap('Chhau', 'छऊ'), state: cap('Odisha, Jharkhand, West Bengal', 'ओडिशा, झारखंड, प. बंगाल'), costume: cap('Painted masks', 'रंगे मुखौटे'), prop: cap('Masks', 'मुखौटे'), shows: cap('Martial stories', 'वीर कथाएँ'), dir: 'east' },
};
export const DANCE_ORDER: readonly DanceId[] = ['bhangra', 'ghoomar', 'garba', 'lavani', 'rauf', 'kathakali', 'yakshagana', 'bihu', 'chhau'];
/** Dances on our version of the book's spinning wheel. */
export const WHEEL: readonly DanceId[] = ['bhangra', 'ghoomar', 'garba', 'lavani', 'kathakali', 'yakshagana', 'bihu', 'chhau'];
/** Activity 17.5: three or four groups, one stanza each. */
export const GROUPS = [3, 4] as const;
export const MILE_SUR: Bi = cap('Mile Sur Mera Tumhara', 'मिले सुर मेरा तुम्हारा');
export const VANDE: Bi = cap('Vande Mataram', 'वन्दे मातरम्');

const SECTIONS: Section[] = [
  { id: 'dances', title: cap('Dances of India', 'भारत के नृत्य'), ref: '17.1' },
  { id: 'together', title: cap('Dancing together', 'साथ मिलकर नृत्य'), ref: '17.4' },
];

// ---------------------------------------------------------------------------------------------------
// The dancers.

type Skirt = 'flare' | 'wide' | 'long';
type Head = 'turban' | 'veil' | 'crown' | 'mask' | 'paint';
const DRESS: Record<DanceId, { pose: FrontPose; skirt?: Skirt; head?: Head; look: 'boy' | 'girl' | 'adult' | 'woman' }> = {
  bhangra: { pose: { arms: [[150, 20], [150, 20]], legs: [[4, 0], [40, -70]] }, head: 'turban', look: 'adult' },
  ghoomar: { pose: { arms: [[150, -30], [70, -40]], legs: [[6, 0], [6, 0]] }, skirt: 'flare', head: 'veil', look: 'woman' },
  garba: { pose: { arms: [[40, -80], [40, -80]], legs: [[4, 0], [16, -20]], tilt: 6 }, skirt: 'flare', look: 'woman' },
  lavani: { pose: { arms: [[50, -120], [140, -40]], legs: [[8, 0], [8, 0]] }, skirt: 'long', look: 'woman' },
  rauf: { pose: { arms: [[14, 4], [80, 10]], legs: [[4, 0], [4, 0]] }, skirt: 'long', head: 'veil', look: 'woman' },
  kathakali: { pose: { arms: [[100, -60], [100, -60]], legs: [[26, 0], [26, 0]], hipY: 52 }, skirt: 'wide', head: 'crown', look: 'adult' },
  yakshagana: { pose: { arms: [[130, -40], [60, 20]], legs: [[20, 0], [20, 0]] }, skirt: 'wide', head: 'crown', look: 'adult' },
  bihu: { pose: { arms: [[110, -90], [110, -90]], legs: [[6, 0], [6, 0]], tilt: 6 }, skirt: 'long', look: 'woman' },
  chhau: { pose: { arms: [[90, 0], [155, 0]], legs: [[32, 0], [12, -30]], hipY: 54 }, head: 'mask', look: 'adult' },
};

/** A dancer of height `h` on `at`, in the dance's costume. */
export function dancer(d: Draw, id: DanceId, at: Pt, h: number, start: number): void {
  const k = h / 135;
  const [x, y] = at;
  const s = DRESS[id];
  front(d, { at, pose: s.pose, look: s.look, height: h, start });
  const t = start + 0.4;
  const hipY = y - k * (s.pose.hipY ?? 60);
  const hy = hipY - k * 63;
  const hx = x + Math.sin(((s.pose.tilt ?? 0) * Math.PI) / 180) * k * 63;
  const cloth = { stroke: 2.5, fill: 'tint' as const, fillOpacity: 1, at: t, dur: 0.3 };
  if (s.skirt === 'flare') d.poly([[x - 9 * k, hipY - 6 * k], [x + 9 * k, hipY - 6 * k], [x + 36 * k, y - 12 * k], [x - 36 * k, y - 12 * k]], cloth);
  if (s.skirt === 'long') d.poly([[x - 9 * k, hipY - 6 * k], [x + 9 * k, hipY - 6 * k], [x + 18 * k, y - 4 * k], [x - 18 * k, y - 4 * k]], cloth);
  if (s.skirt === 'wide') {
    const pts: Pt[] = Array.from({ length: 13 }, (_, i) => [x + 42 * k * Math.cos(Math.PI - (i / 12) * Math.PI), hipY + 6 * k + 30 * k * Math.sin((i / 12) * Math.PI)] as Pt);
    d.poly([[x - 10 * k, hipY - 8 * k], [x + 10 * k, hipY - 8 * k], ...pts.reverse()], cloth);
  }
  const op = { stroke: 2.5, at: t + 0.2, dur: 0.3 };
  if (s.head === 'turban') d.poly([[hx - 13 * k, hy - 3 * k], [hx - 12 * k, hy - 16 * k], [hx, hy - 22 * k], [hx + 12 * k, hy - 16 * k], [hx + 13 * k, hy - 3 * k]], { ...op, fill: 'accent', fillOpacity: 0.5 });
  if (s.head === 'veil') d.path([[hx - 16 * k, hy + 20 * k], [hx - 15 * k, hy - 8 * k], [hx, hy - 15 * k], [hx + 15 * k, hy - 8 * k], [hx + 24 * k, hy + 34 * k]], { ...op, role: 'accent' });
  if (s.head === 'crown') {
    const pts: Pt[] = Array.from({ length: 11 }, (_, i) => [hx + 24 * k * Math.cos(Math.PI - (i / 10) * Math.PI), hy - 8 * k - 24 * k * Math.sin((i / 10) * Math.PI)] as Pt);
    d.poly([[hx - 24 * k, hy - 8 * k], ...pts, [hx + 24 * k, hy - 8 * k]], { ...op, fill: 'accent', fillOpacity: 0.45 });
  }
  if (s.head === 'mask' || id === 'kathakali') {
    d.circle([hx, hy], 12 * k, { ...op, fill: id === 'kathakali' ? 'primary' : 'accent', fillOpacity: 0.55 });
    [-1, 1].forEach(f => d.line([hx + f * 6 * k, hy - 2 * k], [hx + f * 2 * k, hy - 2 * k], { ...op, stroke: 2 }));
  }
  if (id === 'ghoomar') {
    const cy = y - 40 * k;
    const pts: Pt[] = Array.from({ length: 17 }, (_, i) => [x + 48 * k * Math.cos(((200 + i * 18) * Math.PI) / 180), cy + 12 * k * Math.sin(((200 + i * 18) * Math.PI) / 180)]);
    d.path(pts, { ...op, role: 'primary', at: t + 0.6 });
    arrow(d, pts[pts.length - 2] ?? pts[0] ?? at, pts[pts.length - 1] ?? at, { ...op, role: 'primary', at: t + 0.9 });
  }
}

/** A prop beside the dancer. */
function prop(d: Draw, id: DanceId, at: Pt, start: number): void {
  if (id === 'bhangra' || id === 'yakshagana' || id === 'bihu') thing(d, 'drum', { at, size: 44, start });
  if (id === 'lavani') {
    thing(d, 'drum', { at, size: 34, start });
    thing(d, 'bell', { at: [at[0], at[1] + 36], size: 22, start: start + 0.3 });
  }
  if (id === 'bihu') d.path([[at[0] + 30, at[1] - 40], [at[0] + 44, at[1] - 30], [at[0] + 52, at[1] - 8]], { stroke: 4, role: 'accent', at: start + 0.3 });
  if (id === 'garba') {
    thing(d, 'pot', { at, size: 40, start });
    thing(d, 'diya', { at: [at[0], at[1] - 32], size: 24, start: start + 0.3 });
  }
  if (id === 'chhau') thing(d, 'mask', { at, size: 44, start });
  if (id === 'kathakali') hastaHand(d, [at[0], at[1] - 6], 40, { fingers: ['up', 'up', 'up', 'up'], thumb: 'in', at: start });
  if (id === 'ghoomar' || id === 'rauf') heart(d, at, 18, { at: start, role: 'primary' });
}

/** One dance: the dancer, its prop, its name and its state. */
function danceCard(d: Draw, id: DanceId): void {
  ground(d);
  if (id === 'rauf') {
    dancer(d, 'rauf', [70, 205], 140, 0.2);
    front(d, { at: [118, 205], pose: { arms: [[80, 10], [14, 4]], legs: [[4, 0], [4, 0]] }, look: 'woman', height: 140, start: 0.4 });
  } else dancer(d, id, [100, 205], 150, 0.2);
  const D = DANCES[id];
  label(d, [240, 46], D.name, { at: 1.0, size: 20 });
  if (id === 'chhau') {
    label(d, [240, 72], cap('Odisha, Jharkhand,', 'ओडिशा, झारखंड,'), { at: 1.2, size: 13, role: 'primary' });
    label(d, [240, 90], cap('West Bengal', 'पश्चिम बंगाल'), { at: 1.3, size: 13, role: 'primary' });
  } else label(d, [240, 74], D.state, { at: 1.2, size: 14, role: 'primary' });
  prop(d, id, [240, 150], 1.6);
}

// ---------------------------------------------------------------------------------------------------
// Dances of India

const many: Lesson = {
  id: 'c5-arts-ch17-many-dances',
  section: 'dances',
  title: cap('India has many dances', 'भारत के अनेक नृत्य'),
  steps: [
    step(
      'many',
      cap('India has many dance forms, and every region has more than one. Some are traditional, some folk, and some are part of rituals.', 'भारत में नृत्य की अनेक शैलियाँ हैं, और हर क्षेत्र में एक से अधिक। कुछ पारंपरिक हैं, कुछ लोक नृत्य, और कुछ अनुष्ठानों का भाग।'),
      d => {
        ground(d);
        dancer(d, 'bhangra', [60, 200], 120, 0.2);
        dancer(d, 'garba', [160, 200], 120, 0.8);
        dancer(d, 'kathakali', [260, 200], 120, 1.4);
      },
      ['india', 'dance', 'region'],
    ),
    step(
      'collage',
      cap('Make a dance collage: collect or draw pictures of dancers from calendars, books and videos. Then copy each dancer’s pose!', 'नृत्य कोलाज बनाओ: कैलेंडर, किताबों और वीडियो से नर्तकों के चित्र इकट्ठे करो या बनाओ। फिर हर नर्तक की मुद्रा की नकल करो!'),
      d => {
        d.rect([14, 24], [190, 226], { stroke: 2.5, at: 0.2 });
        ([[56, 110, 'ghoomar'], [146, 110, 'bihu'], [56, 214, 'chhau'], [146, 214, 'lavani']] as const).forEach(([x, y, id], i) => {
          d.rect([x - 38, y - 80], [x + 38, y + 4], { stroke: 2, role: 'grid', at: 0.4 + i * 0.4 });
          dancer(d, id, [x, y], 70, 0.5 + i * 0.4);
        });
        arrow(d, [200, 120], [226, 120], { at: 2.4 });
        ground(d);
        dancer(d, 'chhau', [268, 200], 110, 2.6);
      },
      ['picture', 'calendar', 'copy', 'dance'],
      ask(
        cap('What do you do after making your collage?', 'कोलाज बनाने के बाद क्या करते हो?'),
        cap('Copy the dancers’ poses', 'नर्तकों की मुद्राओं की नकल'),
        [cap('Throw it away', 'उसे फेंक देते हो'), cap('Hide it in a bag', 'बस्ते में छिपाते हो')],
        cap('You try the postures of the dancers in your pictures.', 'तुम अपने चित्रों के नर्तकों की मुद्राएँ करके देखते हो।'),
        0,
      ),
    ),
  ],
};

const northWest: Lesson = {
  id: 'c5-arts-ch17-north-and-west',
  section: 'dances',
  title: cap('Dances of the north and west', 'उत्तर और पश्चिम के नृत्य'),
  steps: [
    step(
      'bhangra',
      cap('Bhangra, Punjab: men wear a kurta, a turban and a tehmat. The big dhol drum sets the beat for the joy of harvest.', 'भांगड़ा, पंजाब: नर्तक कुर्ता, पगड़ी और तहमद पहनते हैं। बड़ा ढोल फ़सल कटाई की खुशी की ताल देता है।'),
      d => danceCard(d, 'bhangra'),
      ['punjab', 'turban', 'drum'],
    ),
    step(
      'ghoomar',
      cap('Ghoomar, Rajasthan: women wear a wide ghagra skirt and a veil. At festivals they spin round and round, and the skirt flares out.', 'घूमर, राजस्थान: महिलाएँ चौड़ा घाघरा और ओढ़नी पहनती हैं। त्योहारों पर वे गोल-गोल घूमती हैं और घाघरा फैल जाता है।'),
      d => danceCard(d, 'ghoomar'),
      ['rajasthan', 'skirt', 'spin', 'festival'],
    ),
    step(
      'garba',
      cap('Garba, Gujarat: dancers in bright chaniya choli clap as they circle a clay pot lamp, for the nine nights of Navratri.', 'गरबा, गुजरात: रंगीन चनिया चोली में नर्तक ताली बजाते हुए मिट्टी के दीप-घड़े के चारों ओर घूमते हैं, नवरात्रि की नौ रातें।'),
      d => danceCard(d, 'garba'),
      ['gujarat', 'lamp', 'circle', 'night'],
      ask(
        cap('Which dance circles a lamp at Navratri?', 'नवरात्रि में कौन-सा नृत्य दीपक के चारों ओर होता है?'),
        DANCES.garba.name,
        [DANCES.bhangra.name, DANCES.lavani.name],
        cap('Garba dancers move in a circle around a pot lamp.', 'गरबा में नर्तक दीप-घड़े के चारों ओर घेरे में चलते हैं।'),
        1,
      ),
    ),
    step(
      'lavani',
      cap('Lavani, Maharashtra: dancers wear a nine-yard saree and ankle bells. A dholki drum sets a fast beat as they act out stories.', 'लावणी, महाराष्ट्र: नर्तकियाँ नौवारी साड़ी और घुँघरू पहनती हैं। ढोलकी की तेज़ ताल पर वे कहानियाँ दिखाती हैं।'),
      d => danceCard(d, 'lavani'),
      ['maharashtra', 'bell', 'drum'],
    ),
    step(
      'rauf',
      cap('Rauf, Jammu and Kashmir: women in long pherans stand in rows, arms on each other’s shoulders, and step gently at festivals like Eid.', 'रऊफ, जम्मू और कश्मीर: लंबे फेरन पहने महिलाएँ पंक्तियों में, एक-दूसरे के कंधे पर हाथ रखकर, ईद जैसे त्योहारों पर धीरे कदम लेती हैं।'),
      d => danceCard(d, 'rauf'),
      ['festival', 'together', 'north'],
    ),
  ],
};

const southEast: Lesson = {
  id: 'c5-arts-ch17-south-and-east',
  section: 'dances',
  title: cap('Dances of the south and east', 'दक्षिण और पूर्व के नृत्य'),
  steps: [
    step(
      'kathakali',
      cap('Kathakali, Kerala: a dance-drama with green face paint, a big round skirt and a tall crown. Eyes and hastas tell stories from the epics.', 'कथकली, केरल: हरे चेहरे, बड़े घेरदार वस्त्र और ऊँचे मुकुट वाला नृत्य-नाटक। नेत्र और हस्तक महाकाव्यों की कथाएँ कहते हैं।'),
      d => danceCard(d, 'kathakali'),
      ['kerala', 'face', 'paint', 'crown', 'eye'],
    ),
    step(
      'yakshagana',
      cap('Yakshagana, Karnataka: a dance-drama with a huge decorated headdress and bright costume. Drums keep the beat for epic stories.', 'यक्षगान, कर्नाटक: बड़े सजे मुकुट और चमकीली वेशभूषा वाला नृत्य-नाटक। ढोल की ताल पर महाकाव्यों की कथाएँ चलती हैं।'),
      d => danceCard(d, 'yakshagana'),
      ['karnataka', 'crown', 'drum'],
    ),
    step(
      'bihu',
      cap('Bihu, Assam: in spring, dancers in golden mekhela chador dance to the dhol and the pepa, a horn pipe, to welcome the new year.', 'बिहू, असम: वसंत में सुनहरी मेखला चादर पहने नर्तक ढोल और पेपा (सींग का बाजा) पर नए साल का स्वागत करते हैं।'),
      d => danceCard(d, 'bihu'),
      ['assam', 'spring', 'drum'],
      ask(
        cap('Which dance welcomes the new year in Assam?', 'असम में कौन-सा नृत्य नए साल का स्वागत करता है?'),
        DANCES.bihu.name,
        [DANCES.chhau.name, DANCES.kathakali.name],
        cap('Bihu is danced in spring for the Assamese new year.', 'बिहू वसंत में असमिया नए साल पर होता है।'),
        2,
      ),
    ),
    step(
      'chhau',
      cap('Chhau, from Odisha, Jharkhand and West Bengal: some styles use painted masks, and strong, martial steps act out stories.', 'छऊ, ओडिशा, झारखंड और पश्चिम बंगाल से: कुछ शैलियों में रंगे मुखौटे होते हैं, और ज़ोरदार, वीर कदम कथा दिखाते हैं।'),
      d => danceCard(d, 'chhau'),
      ['odisha', 'mask', 'east'],
    ),
  ],
};

const wheel: Lesson = {
  id: 'c5-arts-ch17-dance-wheel',
  section: 'dances',
  title: cap('Where is each dance from?', 'कौन-सा नृत्य कहाँ का?'),
  steps: [
    step(
      'directions',
      cap('Dances come from every part of India. Find each dance’s state on a map of India in your atlas.', 'नृत्य भारत के हर भाग से आते हैं। अपने एटलस में भारत के मानचित्र पर हर नृत्य का राज्य खोजो।'),
      d => {
        thing(d, 'compass', { at: [160, 128], size: 30, start: 0.2 });
        const name = (id: DanceId): Bi => DANCES[id].name;
        const state = (id: DanceId): Bi => (id === 'chhau' ? cap('Odisha', 'ओडिशा') : id === 'rauf' ? cap('J and K', 'ज. और क.') : DANCES[id].state);
        const line = (id: DanceId): Bi => cap(`${name(id).en} · ${state(id).en}`, `${name(id).hi} · ${state(id).hi}`);
        (['bhangra', 'rauf'] as const).forEach((id, i) => label(d, [160, 28 + i * 20], line(id), { at: 0.6 + i * 0.2, size: 12 }));
        (['kathakali', 'yakshagana'] as const).forEach((id, i) => label(d, [160, 204 + i * 20], line(id), { at: 2.2 + i * 0.2, size: 12 }));
        (['ghoomar', 'garba', 'lavani'] as const).forEach((id, i) => {
          label(d, [60, 88 + i * 36], name(id), { at: 1.0 + i * 0.2, size: 13 });
          label(d, [60, 104 + i * 36], state(id), { at: 1.1 + i * 0.2, size: 12, role: 'primary' });
        });
        (['bihu', 'chhau'] as const).forEach((id, i) => {
          label(d, [262, 106 + i * 36], name(id), { at: 1.6 + i * 0.2, size: 13 });
          label(d, [262, 122 + i * 36], state(id), { at: 1.7 + i * 0.2, size: 12, role: 'primary' });
        });
      },
      ['map', 'north', 'south', 'east', 'west', 'state'],
    ),
    step(
      'wheel',
      cap('Make a spinning wheel with dance names and an arrow. Spin it. When it stops, name the state of the dance under the arrow.', 'नृत्यों के नाम और एक तीर वाला घूमने वाला पहिया बनाओ। घुमाओ। रुकने पर तीर के नीचे वाले नृत्य का राज्य बताओ।'),
      d => {
        const c: Pt = [160, 128];
        d.circle(c, 98, { stroke: 3, at: 0.2 });
        WHEEL.forEach((id, i) => {
          const a0 = ((i * 45 - 90 - 22.5) * Math.PI) / 180;
          const a = ((i * 45 - 90) * Math.PI) / 180;
          d.line(c, [c[0] + 98 * Math.cos(a0), c[1] + 98 * Math.sin(a0)], { stroke: 2, role: 'grid', at: 0.3 });
          label(d, [c[0] + 64 * Math.cos(a), c[1] + 64 * Math.sin(a) + 4], DANCES[id].name, { at: 0.5 + i * 0.15, size: 12 });
        });
        d.circle(c, 6, { fill: 'ink', fillOpacity: 1, at: 0.4 });
        arrow(d, [160, 6], [160, 40], { at: 1.8, role: 'primary' });
        d.path(Array.from({ length: 9 }, (_, i) => [c[0] + 110 * Math.cos(((20 + i * 6) * Math.PI) / 180), c[1] + 110 * Math.sin(((20 + i * 6) * Math.PI) / 180)] as Pt), { stroke: 2.5, role: 'accent', at: 1.4 });
      },
      ['wheel', 'arrow', 'spin', 'state'],
      ask(
        cap('The arrow stops on Bihu. Which state is it from?', 'तीर बिहू पर रुका। यह किस राज्य का है?'),
        DANCES.bihu.state,
        [DANCES.garba.state, DANCES.kathakali.state],
        cap('Bihu is the spring dance of Assam.', 'बिहू असम का वसंत नृत्य है।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Dancing together

const mileSur: Lesson = {
  id: 'c5-arts-ch17-mile-sur',
  section: 'together',
  title: cap('Mile Sur Mera Tumhara', 'मिले सुर मेरा तुम्हारा'),
  steps: [
    step(
      'unity',
      cap('Watch the video Mile Sur Mera Tumhara. Its name means “my tune and yours meet”: people of many languages joining as one India.', '‘मिले सुर मेरा तुम्हारा’ वीडियो देखो। इसके नाम का अर्थ है “मेरा और तुम्हारा सुर मिलते हैं”: अनेक भाषाओं के लोग एक भारत बनकर।'),
      d => {
        ground(d);
        (['bhangra', 'bihu', 'garba', 'yakshagana'] as const).forEach((id, i) => dancer(d, id, [50 + i * 74, 205], 110, 0.2 + i * 0.4));
        heart(d, [160, 40], 20, { at: 2.0, role: 'primary' });
      },
      ['video', 'india', 'language', 'together'],
      ask(
        cap('What does Mile Sur Mera Tumhara celebrate?', '‘मिले सुर मेरा तुम्हारा’ किसका उत्सव है?'),
        cap('India’s people joining as one', 'भारत के लोगों का एक होना'),
        [cap('Only one state', 'सिर्फ़ एक राज्य'), cap('A cricket match', 'एक क्रिकेट मैच')],
        cap('People from many regions and languages join together in it.', 'इसमें अनेक क्षेत्रों और भाषाओं के लोग साथ आते हैं।'),
        1,
      ),
    ),
    step(
      'spot',
      cap('As you watch, spot arm movements and steps you know. Then make your own dance with one step and one arm move from the video.', 'देखते हुए वे हाथ की गतियाँ और कदम पहचानो जो तुम जानते हो। फिर वीडियो के एक कदम और एक हाथ की गति से अपना नृत्य बनाओ।'),
      d => {
        gly(d, TV, [90, 120], 64, { start: 0.2 });
        dancer(d, 'bihu', [90, 146], 66, 0.6);
        arrow(d, [168, 110], [204, 110], { at: 1.2 });
        ground(d);
        front(d, { at: [260, 200], pose: { arms: [[110, -90], [110, -90]], legs: [[6, 0], [6, 0]], tilt: 6 }, look: 'boy', height: 120, start: 1.4 });
      },
      ['video', 'arm', 'step', 'copy'],
    ),
  ],
};

const patriotic: Lesson = {
  id: 'c5-arts-ch17-patriotic-dance',
  section: 'together',
  title: cap('A patriotic group dance', 'देशभक्ति समूह नृत्य'),
  steps: [
    step(
      'celebrate',
      cap('Celebrations feel incomplete without dance. Dance brings people of every age together, on national festivals too.', 'नृत्य के बिना उत्सव अधूरे लगते हैं। नृत्य हर उम्र के लोगों को साथ लाता है, राष्ट्रीय पर्वों पर भी।'),
      d => {
        ground(d);
        gly(d, FLAG, [160, 52], 44, { start: 0.2 });
        front(d, { at: [50, 205], pose: POSE.joy, look: 'adult', height: 120, start: 0.6 });
        childrenRow(d, [120, 200], { poses: [POSE.sway, POSE.swayBack], height: 90, at: 0.9, every: 0.3 });
        front(d, { at: [262, 205], pose: POSE.armsOut, look: 'woman', height: 120, start: 1.5 });
      },
      ['national', 'festival', 'dance', 'together'],
    ),
    step(
      'groups',
      cap(`Make ${GROUPS[0]} or ${GROUPS[1]} groups. Each group takes one stanza of a patriotic song, such as ${VANDE.en}, or one in your own language.`, `${GROUPS[0]} या ${GROUPS[1]} समूह बनाओ। हर समूह किसी देशभक्ति गीत का एक अंतरा ले, जैसे ${VANDE.hi}, या अपनी भाषा का कोई गीत।`),
      d => {
        [60, 160, 260].forEach((x, i) => {
          badge(d, [x, 44], i + 1, { at: 0.2 + i * 0.4 });
          d.rect([x - 34, 64], [x + 34, 104], { stroke: 2, at: 0.3 + i * 0.4 });
          [0, 1, 2].forEach(r => d.line([x - 24, 76 + r * 10], [x + 24, 76 + r * 10], { stroke: 2, role: 'grid', at: 0.4 + i * 0.4 }));
        });
        ground(d);
        childrenRow(d, [36, 84, 136, 184, 236, 284], { pose: POSE.stand, height: 80, at: 1.6, every: 0.1 });
      },
      ['group', 'national', 'language'],
    ),
    step(
      'meaning',
      cap(`Learn what your stanza means first. ${VANDE.en} means “Mother, I bow to you”: it honours our motherland. Show it with hastas and signs.`, `पहले अपने अंतरे का अर्थ जानो। ${VANDE.hi} का अर्थ है “माँ, तुम्हें नमन”: मातृभूमि का सम्मान। इसे हस्तक और संकेतों से दिखाओ।`),
      d => {
        ground(d);
        front(d, { at: [110, 205], pose: { arms: [[25, -110], [25, -110]], legs: [[3, 0], [3, 0]] }, look: 'girl', height: 140, start: 0.2 });
        heart(d, [44, 100], 16, { at: 0.8, role: 'primary' });
        gly(d, FLAG, [240, 110], 90, { start: 1.2 });
      },
      ['mother', 'respect', 'love', 'country'],
      ask(
        cap(`What does ${VANDE.en} honour?`, `${VANDE.hi} किसका सम्मान करता है?`),
        cap('Our motherland', 'हमारी मातृभूमि'),
        [cap('A football team', 'एक फ़ुटबॉल टीम'), cap('A new school bag', 'नया स्कूल बस्ता')],
        cap('It bows to India as a mother.', 'यह भारत को माँ मानकर नमन करता है।'),
        0,
      ),
    ),
    step(
      'perform',
      cap('Add steps on the beat: watch a leader’s hand or feel the drum. Each group shows its stanza, then all groups dance the whole song.', 'मात्रा पर कदम जोड़ो: नायक का हाथ देखो या ढोल महसूस करो। हर समूह अपना अंतरा दिखाए, फिर सब मिलकर पूरा गीत नाचें।'),
      d => {
        ground(d);
        thing(d, 'drum', { at: [46, 180], size: 34, start: 0.2 });
        shake(d, [46, 180], 28, { at: 0.5 });
        childrenRow(d, [110, 158, 206, 254, 298], { poses: [POSE.armsUp, POSE.joy, POSE.armsUp, POSE.joy, POSE.armsUp], height: 90, at: 0.8, every: 0.2 });
        gly(d, FLAG, [200, 48], 40, { start: 2.0 });
      },
      ['group', 'together', 'drum', 'beat'],
    ),
  ],
};

export const CHAPTER_17: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 17,
  topicId: 'class5.arts.17',
  title: chapterTitle(5, 'arts', 17),
  sections: SECTIONS,
  lessons: [many, northWest, southEast, wheel, mileSur, patriotic],
};
