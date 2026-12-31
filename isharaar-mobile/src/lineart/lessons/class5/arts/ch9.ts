/**
 * Picture lessons for Class 5 Arts, chapter 9: View and Review (देखें और समीक्षा करें). Book: Bansuri, eebu109.pdf /
 * ehbu109.pdf. Lesson ids start with `c5-arts-ch9-`. Test: __tests__/lineart/class5/arts/chapter9.test.ts.
 *
 * Book order: why watch plays, folk theatre across India (Activity 9.1 Map the Drama), how to watch and review, kind
 * feedback, Critics' Corners (Activity 9.2), compare and learn, Vidushaka's goodbye.
 *
 * Never assumes the child can hear: the folk forms' 'singing' is called music (a fact about the form, not a task);
 * G1 Dialogues means the lines, signed or spoken; 'speak and listen like true performers' becomes 'express, move and
 * share'; audience reactions are things you can see (laughing faces, clapping hands, bored faces).
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  audience,
  badge,
  bubble,
  cap,
  card,
  cart,
  clock,
  cross,
  crown,
  faceOn,
  label,
  panel,
  stage,
  tick,
  vidushaka,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

export type Region = 'west' | 'north' | 'south' | 'central' | 'east';

export const REGIONS: Record<Region, Bi> = {
  west: cap('West India', 'पश्चिमी भारत'),
  north: cap('North India', 'उत्तर भारत'),
  south: cap('South India', 'दक्षिण भारत'),
  central: cap('Central India', 'मध्य भारत'),
  east: cap('East India', 'पूर्वी भारत'),
};

type IconKey = 'openAir' | 'drumDance' | 'ring' | 'tempStage' | 'mimic' | 'mime' | 'epic' | 'street' | 'temple' | 'comic' | 'travel' | 'devotion' | 'mask' | 'festival';

export interface FolkForm {
  readonly name: Bi;
  readonly states: Bi;
  readonly region: Region;
  readonly icon: IconKey;
}

/**
 * Folk theatre forms (page 85), in the book's order. Maach (Madhya Pradesh) is printed after the East list; we place it
 * in Central India by its state and keep its region out of scored game rounds.
 */
export const FOLK_FORMS: readonly FolkForm[] = [
  { name: cap('Bhavai', 'भवई'), states: cap('Gujarat', 'गुजरात'), region: 'west', icon: 'openAir' },
  { name: cap('Tamasha', 'तमाशा'), states: cap('Maharashtra', 'महाराष्ट्र'), region: 'west', icon: 'drumDance' },
  { name: cap('Garba theatre', 'गरबा रंगमंच'), states: cap('Gujarat', 'गुजरात'), region: 'west', icon: 'ring' },
  { name: cap('Nautanki', 'नौटंकी'), states: cap('Uttar Pradesh', 'उत्तर प्रदेश'), region: 'north', icon: 'tempStage' },
  { name: cap('Swang', 'स्वांग'), states: cap('Haryana, W. Uttar Pradesh', 'हरियाणा, प. उत्तर प्रदेश'), region: 'north', icon: 'mimic' },
  { name: cap('Bhand Pather', 'भांड पाथेर'), states: cap('Kashmir', 'कश्मीर'), region: 'north', icon: 'mime' },
  { name: cap('Yakshagana', 'यक्षगान'), states: cap('Karnataka', 'कर्नाटक'), region: 'south', icon: 'epic' },
  { name: cap('Therukoothu', 'थेरुकुथु'), states: cap('Tamil Nadu', 'तमिलनाडु'), region: 'south', icon: 'street' },
  { name: cap('Koodiyattam', 'कुटियट्टम'), states: cap('Kerala', 'केरल'), region: 'south', icon: 'temple' },
  { name: cap('Nacha', 'नाचा'), states: cap('Chhattisgarh', 'छत्तीसगढ़'), region: 'central', icon: 'comic' },
  { name: cap('Maach', 'माच'), states: cap('Madhya Pradesh', 'मध्य प्रदेश'), region: 'central', icon: 'festival' },
  { name: cap('Jatra', 'जात्रा'), states: cap('West Bengal, Odisha, Assam', 'प. बंगाल, ओडिशा, असम'), region: 'east', icon: 'travel' },
  { name: cap('Ankia Naat', 'अंकिया नाट'), states: cap('Assam', 'असम'), region: 'east', icon: 'devotion' },
  { name: cap('Chhau', 'छऊ'), states: cap('Odisha, Jharkhand, W. Bengal', 'ओडिशा, झारखंड, प. बंगाल'), region: 'east', icon: 'mask' },
];

/** How to watch and review a show (page 86). */
export const REVIEW_POINTERS = [
  cap('Watch carefully', 'ध्यान से देखो'),
  cap('Understand the story', 'कहानी समझो'),
  cap('Notice the audience', 'दर्शकों पर ध्यान दो'),
  cap('Make notes', 'टिप्पणी लिखो'),
  cap('Share your opinion', 'अपना विचार बताओ'),
] as const;

/** The Critics' Corners (Activity 9.2, page 87): what each group watches for. */
export const CRITICS_CORNERS = [
  cap('G1: Dialogues', 'समूह 1: संवाद'),
  cap('G2: Props used', 'समूह 2: मंच-सामग्री'),
  cap('G3: Acting', 'समूह 3: अभिनय'),
  cap('G4: Story and flow', 'समूह 4: कहानी और प्रवाह'),
  cap('G5: Entry, exit, position', 'समूह 5: प्रवेश, प्रस्थान, स्थिति'),
  cap('G6: Performance', 'समूह 6: प्रस्तुति'),
] as const;

/** Short corner names for the picture (G1 to G6, numbered by badges). */
const CORNER_SHORT = [
  cap('Dialogues', 'संवाद'),
  cap('Props', 'सामग्री'),
  cap('Acting', 'अभिनय'),
  cap('Story and flow', 'कहानी, प्रवाह'),
  cap('Entry and exit', 'प्रवेश, प्रस्थान'),
  cap('Performance', 'प्रस्तुति'),
] as const;

/** Groups of 3 to 5; a class of 30 makes about 6 groups; each shows a 3-minute piece (page 87). */
export const GROUP_SIZE = [3, 5] as const;
export const CLASS_OF = { students: 30, groups: 6 } as const;
export const PIECE_MINUTES = 3;

/** The book's compare example (page 89): what was alike and what was different. */
export const COMPARE = {
  similar: [cap('Lots of humour', 'खूब हास्य'), cap('Dance', 'नृत्य')],
  different: [cap('Story: old tales or today', 'कहानी: पुराण या आज की'), cap('Actors: 5 or 12', 'कलाकार: 5 या 12')],
  actors: { they: 5, we: 12 },
} as const;

const SECTIONS: Section[] = [
  { id: 'watch', title: cap('Why watch plays?', 'नाटक क्यों देखें?'), ref: '9' },
  { id: 'folk', title: cap('Folk theatre of India', 'भारत के लोक नाट्य'), ref: '9.1' },
  { id: 'review', title: cap('Watch and review', 'देखो और समीक्षा करो'), ref: '9.2' },
  { id: 'compare', title: cap('Compare, learn and bow', 'तुलना करो, सीखो और झुको'), ref: '9' },
];

/** A small picture of what a folk form is like, inside a box about 90 wide and 90 tall, standing on `foot`. */
export function formIcon(d: Draw, key: IconKey, foot: Pt, at: number): void {
  const [x, y] = foot;
  const fig = (dx: number, pose: Parameters<typeof front>[1]['pose'], h = 60, look: 'boy' | 'girl' | 'adult' | 'woman' = 'adult', t = 0): void => {
    front(d, { at: [x + dx, y], pose, look, height: h, start: at + t });
  };
  switch (key) {
    case 'openAir':
      thing(d, 'sun', { at: [x + 30, y - 72], size: 10, start: at });
      fig(-24, 'stand', 60, 'adult', 0.2);
      fig(12, 'wave', 60, 'woman', 0.4);
      break;
    case 'drumDance':
      fig(-14, 'star', 66, 'woman');
      thing(d, 'drum', { at: [x + 26, y - 12], size: 14, start: at + 0.4 });
      break;
    case 'ring': {
      const pts = Array.from({ length: 25 }, (_, i) => [x + 40 * Math.cos((i / 24) * Math.PI * 2), y - 8 + 10 * Math.sin((i / 24) * Math.PI * 2)] as Pt);
      d.path(pts, { role: 'grid', stroke: 1.5, at });
      [-26, 0, 26].forEach((dx, i) => fig(dx, 'armsUp', 50, i % 2 ? 'boy' : 'girl', 0.2 + i * 0.1));
      break;
    }
    case 'tempStage':
      d.line([x - 40, y - 14], [x + 40, y - 14], { stroke: 3, at });
      [-34, 34].forEach(dx => d.line([x + dx, y - 14], [x + dx, y], { stroke: 2, at: at + 0.1 }));
      fig(0, 'wave', 60, 'adult', 0.3);
      break;
    case 'mimic':
      fig(-20, 'armsUp', 60, 'adult');
      fig(20, 'armsUp', 60, 'boy', 0.4);
      label(d, [x, y - 70], '=', { at: at + 0.6, size: 14 });
      break;
    case 'mime':
      fig(0, 'armsOut', 66, 'adult');
      faceOn(d, [x, y], 66, 'wonder', { at: at + 0.4 });
      d.rect([x - 36, y - 74], [x + 36, y - 8], { role: 'grid', stroke: 1.5, dash: true, at: at + 0.6 });
      break;
    case 'epic':
      fig(0, 'armsOut', 66, 'adult');
      crown(d, [x, y - 72], 9, { at: at + 0.4 });
      break;
    case 'street':
      thing(d, 'house', { at: [x - 26, y], size: 22, start: at });
      thing(d, 'house', { at: [x + 28, y], size: 22, start: at + 0.1 });
      fig(0, 'star', 54, 'boy', 0.3);
      break;
    case 'temple':
      d.poly([[x - 30, y - 40], [x, y - 72], [x + 30, y - 40]], { stroke: 2.5, at });
      d.rect([x - 26, y - 40], [x + 26, y], { stroke: 2.5, at: at + 0.1 });
      fig(0, 'namaste', 36, 'adult', 0.3);
      break;
    case 'comic':
      fig(0, 'star', 66, 'boy');
      faceOn(d, [x, y], 66, 'laugh', { at: at + 0.4 });
      break;
    case 'travel':
      cart(d, x - 4, y, 0.45, { at });
      fig(-2, 'wave', 34, 'adult', 0.4);
      break;
    case 'devotion':
      fig(-10, 'namaste', 60, 'adult');
      thing(d, 'diya', { at: [x + 28, y], size: 10, start: at + 0.4 });
      break;
    case 'mask':
      thing(d, 'mask', { at: [x - 20, y - 44], size: 16, start: at });
      fig(16, 'star', 60, 'boy', 0.3);
      break;
    case 'festival':
      d.line([x - 34, y - 60], [x + 34, y - 60], { stroke: 1.5, at });
      [-24, -8, 8, 24].forEach((dx, i) => d.poly([[x + dx - 5, y - 60], [x + dx + 5, y - 60], [x + dx, y - 50]], { role: 'accent', stroke: 1.5, fill: 'accent', fillOpacity: 0.6, at: at + 0.1 + i * 0.05 }));
      fig(0, 'armsUp', 50, 'woman', 0.4);
      break;
  }
}

/** Three folk forms side by side, each with its picture, name and state(s). */
function threeForms(d: Draw, forms: readonly FolkForm[], at: number): void {
  forms.forEach((f, i) => {
    const x = 56 + i * 104;
    formIcon(d, f.icon, [x, 140], at + i * 0.7);
    label(d, [x, 168], f.name, { at: at + 0.3 + i * 0.7, size: 14 });
    stateLines(d, f.states, [x, 190], at + 0.4 + i * 0.7);
  });
}

/** The state names of a form, one per line, so long lists fit a narrow column. */
function stateLines(d: Draw, states: Bi, top: Pt, at: number): void {
  const en = states.en.split(', ');
  const hi = states.hi.split(', ');
  en.forEach((e, k) => label(d, [top[0], top[1] + k * 16], { en: e, hi: hi[k] ?? '' }, { at: at + k * 0.1, size: 12 }));
}

const byRegion = (r: Region): FolkForm[] => FOLK_FORMS.filter(f => f.region === r);

/** India's five regions as a simple diagram (not a map): north on top, south at the bottom. */
export function regionDiagram(d: Draw, at: number, mark?: Region): void {
  const spots: Record<Region, Pt> = { north: [160, 40], west: [58, 120], central: [160, 120], east: [262, 120], south: [160, 200] };
  (Object.keys(spots) as Region[]).forEach((r, i) => {
    const c = spots[r];
    card(d, c, REGIONS[r], { w: 86, at: at + i * 0.2, ...(mark === r ? { role: 'accent' as const } : {}) });
  });
  [[160, 52, 160, 108], [101, 120, 117, 120], [203, 120, 219, 120], [160, 132, 160, 188]].forEach(([x0, y0, x1, y1], i) =>
    d.line([x0 ?? 0, y0 ?? 0], [x1 ?? 0, y1 ?? 0], { role: 'grid', stroke: 1.5, at: at + 1 + i * 0.05 }),
  );
}

// ---------------------------------------------------------------------------------------------------
// Why watch plays?

const whyWatch: Lesson = {
  id: 'c5-arts-ch9-why-watch',
  section: 'watch',
  title: cap('Why watch plays?', 'नाटक क्यों देखें?'),
  steps: [
    step(
      'any',
      cap('Theatre has many jobs: writing scripts, acting, making costumes and more. Whatever you choose, watching plays teaches you a lot.', 'रंगमंच में कई काम हैं: पटकथा लिखना, अभिनय, वेशभूषा बनाना और भी। जो भी चुनो, नाटक देखने से बहुत कुछ सीखते हो।'),
      d => {
        ground(d, 200);
        thing(d, 'pencil', { at: [50, 150], size: 22, start: 0 });
        front(d, { at: [130, 200], pose: 'star', look: 'girl', height: 110, start: 0.3 });
        thing(d, 'scissors', { at: [210, 150], size: 18, start: 0.6 });
        crown(d, [270, 150], 18, { at: 0.8 });
        [cap('Script', 'पटकथा'), cap('Acting', 'अभिनय'), cap('Costume', 'वेशभूषा')].forEach((t, i) => label(d, [50 + i * 100 + (i === 2 ? 40 : 0), 224], t, { at: 0.4 + i * 0.3, size: 13 }));
      },
      ['theatre', 'script', 'actor'],
    ),
    step(
      'learn',
      cap('Now that you can plan and perform, watch how others do it: their sets, props, make-up and costumes, and their acting.', 'अब तुम योजना बनाकर प्रस्तुति दे सकते हो, तो देखो दूसरे कैसे करते हैं: उनके सेट, सामग्री, रूप-सज्जा, वेशभूषा और अभिनय।'),
      d => {
        stage(d, 40, 280, 14, 140, { at: 0 });
        thing(d, 'tree', { at: [80, 138], size: 30, start: 0.3 });
        front(d, { at: [160, 138], pose: 'armsOut', look: 'adult', height: 90, start: 0.5 });
        crown(d, [160, 52], 10, { at: 0.8 });
        audience(d, 50, 270, 190, 8, { at: 1 });
      },
      ['audience', 'stage', 'actor'],
    ),
    step(
      'culture',
      cap('Plays also teach you about cultures, traditions and heroes of history. India has many folk theatre forms: watch them when they visit!', 'नाटक दूसरी संस्कृतियों, परंपराओं और इतिहास के नायकों के बारे में भी सिखाते हैं। भारत में कई लोक नाट्य हैं। अपने नगर में आएँ तो ज़रूर देखो!'),
      d => {
        [10, 112, 214].forEach((x, i) => panel(d, [x, 20], [x + 96, 170], null, { at: i * 0.4 }));
        formIcon(d, 'epic', [58, 150], 0.3);
        formIcon(d, 'ring', [160, 150], 0.7);
        formIcon(d, 'mask', [262, 150], 1.1);
        label(d, [160, 210], cap('Folk theatre', 'लोक नाट्य'), { at: 1.6, size: 16 });
      },
      ['culture', 'india', 'travel'],
      ask(
        cap('What can watching other plays teach you?', 'दूसरे नाटक देखकर क्या सीख सकते हो?'),
        cap('How they planned and other cultures', 'उनकी योजना और दूसरी संस्कृतियाँ'),
        [cap('Nothing at all', 'कुछ भी नहीं'), cap('Only how to sit still', 'केवल चुप बैठना')],
        cap('You see how others plan sets and costumes, and learn about cultures and history.', 'तुम देखते हो कि दूसरे सेट और वेशभूषा की योजना कैसे बनाते हैं, और संस्कृति व इतिहास सीखते हो।'),
        0,
      ),
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Folk theatre of India

const folkForms: Lesson = {
  id: 'c5-arts-ch9-folk-forms',
  section: 'folk',
  title: cap('Folk theatre across India', 'भारत भर के लोक नाट्य'),
  steps: [
    step(
      'west',
      cap('West: Bhavai (Gujarat) shows social issues in the open air. Tamasha (Maharashtra) mixes music, dance and fun. Garba theatre is at Navratri.', 'पश्चिम: भवई (गुजरात) खुले में सामाजिक मुद्दे दिखाता है। तमाशा (महाराष्ट्र) में संगीत, नृत्य और हास्य है। गरबा रंगमंच नवरात्रि में होता है।'),
      d => {
        label(d, [160, 24], REGIONS.west, { at: 0, size: 16 });
        threeForms(d, byRegion('west'), 0.3);
      },
      ['india', 'dance', 'festival'],
    ),
    step(
      'north',
      cap('North: Nautanki (Uttar Pradesh) mixes stories, music and dance on short-time stages. Swang copies people for fun. Bhand Pather uses mime.', 'उत्तर: नौटंकी (उत्तर प्रदेश) में कहानी, संगीत और नृत्य, थोड़े समय के मंचों पर। स्वांग मज़े से नकल करता है। भांड पाथेर में मूकाभिनय है।'),
      d => {
        label(d, [160, 24], REGIONS.north, { at: 0, size: 16 });
        threeForms(d, byRegion('north'), 0.3);
      },
      ['india', 'drama', 'stage'],
    ),
    step(
      'south',
      cap('South: Yakshagana (Karnataka) acts epic tales in dance. Therukoothu (Tamil Nadu) means street play. Koodiyattam (Kerala) is temple theatre.', 'दक्षिण: यक्षगान (कर्नाटक) नृत्य से महाकाव्य दिखाता है। थेरुकुथु (तमिलनाडु) यानी नुक्कड़ नाटक। कुटियट्टम (केरल) मंदिरों का प्राचीन रंगमंच है।'),
      d => {
        label(d, [160, 24], REGIONS.south, { at: 0, size: 16 });
        threeForms(d, byRegion('south'), 0.3);
      },
      ['india', 'temple', 'dance'],
    ),
    step(
      'east',
      cap('East: Jatra travels from place to place with exciting plots. Ankia Naat (Assam) is a one-act devotional play. Chhau mixes martial arts.', 'पूर्व: जात्रा नाटकीय कथानक के साथ जगह-जगह जाती है। अंकिया नाट (असम) भक्ति का एकांकी है। छऊ में युद्ध कला और कहानियाँ हैं।'),
      d => {
        label(d, [160, 24], REGIONS.east, { at: 0, size: 16 });
        threeForms(d, byRegion('east'), 0.3);
      },
      ['india', 'travel', 'drama'],
    ),
    step(
      'central',
      cap('Central: Nacha (Chhattisgarh) is all dance and funny stories. Maach (Madhya Pradesh) is musical theatre at festivals, on history and faith.', 'मध्य: नाचा (छत्तीसगढ़) नृत्य और हास्य कथाओं पर टिका है। माच (मध्य प्रदेश) त्योहारों पर संगीतमय नाट्य है, इतिहास और धर्म पर।'),
      d => {
        label(d, [160, 24], REGIONS.central, { at: 0, size: 16 });
        byRegion('central').forEach((f, i) => {
          const x = 100 + i * 120;
          formIcon(d, f.icon, [x, 140], 0.3 + i * 0.7);
          label(d, [x, 168], f.name, { at: 0.6 + i * 0.7, size: 14 });
          stateLines(d, f.states, [x, 190], 0.7 + i * 0.7);
        });
      },
      ['india', 'festival', 'dance'],
      ask(
        cap('Which form means street play?', 'किस विधा का अर्थ नुक्कड़ नाटक है?'),
        cap('Therukoothu', 'थेरुकुथु'),
        [cap('Garba theatre', 'गरबा रंगमंच'), cap('Nautanki', 'नौटंकी')],
        cap('Therukoothu from Tamil Nadu is played in the street with stories and dance.', 'तमिलनाडु का थेरुकुथु कहानी और नृत्य के साथ गली में खेला जाता है।'),
        2,
      ),
    ),
  ],
};

const mapDrama: Lesson = {
  id: 'c5-arts-ch9-map-drama',
  section: 'folk',
  title: cap('Map the drama', 'नाट्य विधाओं का मानचित्रण'),
  steps: [
    step(
      'tour',
      cap('Vidushaka is on an all-India tour! Travel with him and place each theatre form in its part of the country.', 'विदूषक अखिल भारतीय यात्रा पर है! उसके साथ चलो और हर नाट्य विधा को देश के उसके भाग में रखो।'),
      d => {
        regionDiagram(d, 0);
        vidushaka(d, [40, 226], 70, { pose: 'wave', at: 1.2 });
      },
      ['travel', 'india', 'map'],
    ),
    step(
      'match',
      cap('Match each form to its state. Yakshagana goes south to Karnataka; Nautanki goes north to Uttar Pradesh.', 'हर विधा को उसके राज्य से मिलाओ। यक्षगान दक्षिण में कर्नाटक जाता है; नौटंकी उत्तर में उत्तर प्रदेश।'),
      d => {
        regionDiagram(d, 0);
        card(d, [270, 40], cap('Nautanki', 'नौटंकी'), { w: 80, at: 1.2 });
        arrow(d, [228, 40], [207, 40], { at: 1.4 });
        card(d, [266, 200], cap('Yakshagana', 'यक्षगान'), { w: 92, at: 1.6 });
        arrow(d, [218, 200], [207, 200], { at: 1.8 });
      },
      ['map', 'state', 'india'],
      ask(
        cap('Yakshagana is from Karnataka. Which part of India is that?', 'यक्षगान कर्नाटक का है। यह भारत का कौन-सा भाग है?'),
        REGIONS.south,
        [REGIONS.north, REGIONS.west],
        cap('Karnataka is in South India, like Tamil Nadu and Kerala.', 'कर्नाटक दक्षिण भारत में है, तमिलनाडु और केरल की तरह।'),
        1,
      ),
    ),
    step(
      'yours',
      cap('Now add forms from your own state. Ask your family and teacher what folk theatre is played near you.', 'अब अपने राज्य की विधाएँ जोड़ो। परिवार और शिक्षक से पूछो कि तुम्हारे पास कौन-सा लोक नाट्य होता है।'),
      d => {
        regionDiagram(d, 0, 'central');
        thing(d, 'pencil', { at: [262, 210], size: 22, start: 1.4 });
        label(d, [160, 164], '+ ?', { at: 1.6, size: 16 });
      },
      ['state', 'culture', 'family'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Watch and review

const howToWatch: Lesson = {
  id: 'c5-arts-ch9-how-to-watch',
  section: 'review',
  title: cap('How to watch a show', 'प्रस्तुति कैसे देखें'),
  steps: [
    step(
      'carefully',
      cap('Theatre students make a better audience. Watch carefully, without distractions. Notice everything, from small props to costumes and acting.', 'रंगमंच के विद्यार्थी होकर तुम बेहतर दर्शक भी बनते हो। ध्यान से देखो, भटको मत। छोटी सामग्री से वेशभूषा और अभिनय तक, सब पर ध्यान दो।'),
      d => {
        stage(d, 40, 280, 14, 140, { at: 0 });
        front(d, { at: [130, 138], pose: 'armsOut', look: 'adult', height: 90, start: 0.3 });
        crown(d, [130, 52], 10, { at: 0.6 });
        thing(d, 'basket', { at: [210, 138], size: 14, start: 0.8 });
        audience(d, 60, 260, 190, 6, { at: 1 });
        [[130, 52], [210, 128]].forEach(([x, y], i) => d.circle([x ?? 0, y ?? 0], 20, { role: 'accent', stroke: 2, dash: true, at: 1.5 + i * 0.2 }));
      },
      ['audience', 'focus'],
    ),
    step(
      'story',
      cap('Understand the story and plot. If you miss the story, nothing else will make sense. Later you will write a short summary.', 'कहानी और कथानक समझो। कहानी छूट गई तो बाकी कुछ समझ नहीं आएगा। बाद में तुम एक छोटा सारांश लिखोगे।'),
      d => {
        [20, 120, 220].forEach((x, i) => panel(d, [x, 40], [x + 80, 120], i + 1, { at: i * 0.4 }));
        [60, 160, 260].forEach((x, i) => front(d, { at: [x, 116], pose: (['stand', 'armsUp', 'wave'] as const)[i] ?? 'stand', look: 'adult', height: 60, start: 0.2 + i * 0.4 }));
        arrow(d, [104, 80], [116, 80], { at: 1.4 });
        arrow(d, [204, 80], [216, 80], { at: 1.5 });
        thing(d, 'paper', { at: [160, 190], size: 22, start: 1.7 });
        label(d, [160, 232], cap('Summary', 'सारांश'), { at: 1.9, size: 13 });
      },
      ['summary', 'focus'],
    ),
    step(
      'audience',
      cap('Notice the audience too. Are they laughing at funny parts and clapping for good acting, or do they look bored?', 'दर्शकों पर भी ध्यान दो। क्या वे मज़ेदार भागों पर हँसते और अच्छे अभिनय पर ताली बजाते हैं, या ऊबे दिखते हैं?'),
      d => {
        ground(d, 200);
        front(d, { at: [60, 200], pose: 'stand', look: 'girl', height: 130, start: 0 });
        faceOn(d, [60, 200], 130, 'laugh', { at: 0.3 });
        front(d, { at: [160, 200], pose: 'clap', look: 'boy', height: 130, start: 0.6 });
        faceOn(d, [160, 200], 130, 'smile', { at: 0.9 });
        front(d, { at: [260, 200], pose: 'stand', look: 'adult', height: 130, start: 1.2 });
        faceOn(d, [260, 200], 130, 'tired', { at: 1.5 });
        [cap('Laughing', 'हँसना'), cap('Clapping', 'ताली'), cap('Bored', 'ऊबना')].forEach((t, i) => label(d, [60 + i * 100, 224], t, { at: 0.4 + i * 0.6, size: 13 }));
      },
      ['laugh', 'audience'],
    ),
    step(
      'notes',
      cap('Make notes in a few words during the show and add more after it. If you wait, you may forget. Always carry a note pad and a pencil.', 'प्रस्तुति के समय कुछ शब्दों में टिप्पणी लिखो और बाद में विस्तार दो। रुकोगे तो भूल सकते हो। हमेशा नोटपैड और पेंसिल साथ रखो।'),
      d => {
        d.rect([90, 30], [210, 200], { stroke: 2.5, at: 0 });
        [0, 1, 2, 3, 4].forEach(i => d.line([104, 60 + i * 28], [i % 2 ? 170 : 196, 60 + i * 28], { role: 'grid', stroke: 2, at: 0.3 + i * 0.2 }));
        thing(d, 'pencil', { at: [250, 120], size: 30, start: 1.4 });
      },
      ['notebook', 'pencil', 'memory'],
      ask(
        cap('Why make notes during the show?', 'प्रस्तुति के समय टिप्पणी क्यों लिखें?'),
        cap('So you do not forget', 'ताकि भूलो नहीं'),
        [cap('To skip watching', 'देखना छोड़ने को'), cap('To disturb others', 'दूसरों को परेशान करने को')],
        cap('Quick notes help you remember details to write about later.', 'छोटी टिप्पणियाँ बाद में लिखने के लिए बातें याद रखने में मदद करती हैं।'),
        0,
      ),
    ),
  ],
};

const kindFeedback: Lesson = {
  id: 'c5-arts-ch9-kind-feedback',
  section: 'review',
  title: cap('Share your opinion kindly', 'अपना विचार प्यार से बताओ'),
  steps: [
    step(
      'both',
      cap('Every show has good points and weak points. Share honestly what you felt. Friends may think differently, and that is fine.', 'हर प्रस्तुति में अच्छे और कमज़ोर बिंदु होते हैं। ईमानदारी से बताओ तुमने क्या महसूस किया। मित्र अलग सोच सकते हैं, यह ठीक है।'),
      d => {
        ground(d, 200);
        front(d, { at: [90, 200], pose: 'stand', look: 'girl', height: 120, start: 0 });
        front(d, { at: [230, 200], pose: 'stand', look: 'boy', height: 120, start: 0.3 });
        bubble(d, [90, 46], 90, 30, [90, 70], { thought: true, at: 0.6 });
        bubble(d, [230, 46], 90, 30, [230, 70], { thought: true, at: 0.9 });
        tick(d, [76, 46], { at: 1.1 });
        label(d, [104, 52], '+', { at: 1.2, size: 16 });
        cross(d, [216, 46], { role: 'accent', at: 1.4 });
        label(d, [244, 52], '−', { at: 1.5, size: 16 });
      },
      ['opinion', 'honest', 'different'],
    ),
    step(
      'praise',
      cap('Share good points with praise. Share weak points gently, so they do not hurt the actor but help them do better next time.', 'अच्छे बिंदु प्रशंसा के साथ बताओ। कमज़ोर बिंदु प्यार से बताओ, ताकि कलाकार को दुख न हो बल्कि वह अगली बार बेहतर करे।'),
      d => {
        ground(d, 200);
        front(d, { at: [80, 200], pose: 'clap', look: 'girl', height: 120, start: 0 });
        faceOn(d, [80, 200], 120, 'smile', { at: 0.3 });
        front(d, { at: [240, 200], pose: 'stand', look: 'boy', height: 120, start: 0.5 });
        faceOn(d, [240, 200], 120, 'smile', { at: 0.8 });
        bubble(d, [140, 40], 200, 50, [100, 80], { at: 1 });
        label(d, [140, 36], cap('Your lion was so brave!', 'तुम्हारा शेर बहुत बहादुर था!'), { at: 1.2, size: 13 });
        label(d, [140, 56], cap('Next time, face us more.', 'अगली बार हमारी ओर ज़्यादा देखो।'), { at: 1.4, size: 13 });
      },
      ['praise', 'positive', 'negative'],
      ask(
        cap('How should you share a weak point?', 'कमज़ोर बिंदु कैसे बताना चाहिए?'),
        cap('Gently, to help them improve', 'प्यार से, ताकि वे सुधरें'),
        [cap('Rudely, to make them sad', 'रूखेपन से, ताकि वे उदास हों'), cap('Never at all', 'कभी नहीं')],
        cap('Kind feedback hurts no one and helps the actor do better next time.', 'प्यार भरी प्रतिक्रिया किसी को दुख नहीं देती और कलाकार को अगली बार बेहतर करने में मदद करती है।'),
        0,
      ),
    ),
  ],
};

const critics: Lesson = {
  id: 'c5-arts-ch9-critics-corners',
  section: 'review',
  title: cap('Critics’ Corners', 'समीक्षा कोना'),
  steps: [
    step(
      'groups',
      cap('Make small groups of 3 to 5. A class of 30 makes about 6 groups. Each group prepares a 3-minute piece on a simple situation.', '3 से 5 सदस्यों के छोटे समूह बनाओ। 30 की कक्षा में लगभग 6 समूह बनेंगे। हर समूह किसी सरल स्थिति पर 3 मिनट की प्रस्तुति बनाता है।'),
      d => {
        ground(d, 200);
        [40, 76, 112].forEach((x, i) => front(d, { at: [x, 200], pose: 'stand', look: i % 2 ? 'girl' : 'boy', height: 80, start: i * 0.15 }));
        [196, 232, 268].forEach((x, i) => front(d, { at: [x, 200], pose: 'stand', look: i % 2 ? 'boy' : 'girl', height: 80, start: 0.5 + i * 0.15 }));
        clock(d, [160, 60], 30, 0, 3, { at: 1 });
        label(d, [160, 110], cap('3 minutes', '3 मिनट'), { at: 1.3, size: 14 });
        label(d, [76, 224], cap('Group 1', 'समूह 1'), { at: 0.4, size: 13 });
        label(d, [232, 224], cap('Group 2', 'समूह 2'), { at: 0.9, size: 13 });
      },
      ['group', 'minute'],
    ),
    step(
      'situation',
      cap('Pick any simple situation: a funny moment with a shopkeeper, or a water problem in the neighbourhood.', 'कोई भी सरल स्थिति चुनो: दुकानदार के साथ एक मज़ेदार पल, या मोहल्ले में पानी की समस्या।'),
      d => {
        panel(d, [10, 30], [154, 190], 1, { at: 0 });
        panel(d, [166, 30], [310, 190], 2, { at: 0.2 });
        d.rect([24, 120], [80, 150], { stroke: 2.5, at: 0.4 });
        front(d, { at: [52, 186], pose: 'stand', look: 'adult', height: 70, start: 0.5 });
        front(d, { at: [118, 186], pose: 'armsUp', look: 'boy', height: 90, start: 0.7 });
        faceOn(d, [118, 186], 90, 'laugh', { at: 1 });
        thing(d, 'bucket', { at: [210, 186], size: 18, start: 1.1 });
        front(d, { at: [270, 186], pose: 'handsOnHips', look: 'woman', height: 90, start: 1.3 });
        faceOn(d, [270, 186], 90, 'sad', { at: 1.6 });
        thing(d, 'drop', { at: [220, 70], size: 10, start: 1.7 });
        cross(d, [246, 70], { role: 'accent', at: 1.8 });
      },
      ['group', 'water'],
    ),
    step(
      'corners',
      cap('One group performs. The other groups sit in corners, and each watches only one thing, like the props or the acting, and makes notes on it.', 'एक समूह प्रस्तुति देता है। बाकी समूह कोनों में बैठते हैं, और हर समूह केवल एक चीज़ देखता है, जैसे सामग्री या अभिनय, और टिप्पणी लिखता है।'),
      d => {
        CORNER_SHORT.forEach((t, i) => {
          const x = i < 3 ? 16 : 204;
          const y = 50 + (i % 3) * 60;
          badge(d, [x, y], i + 1, { at: i * 0.2 });
          label(d, [x + 13, y + 5], t, { at: 0.1 + i * 0.2, size: 12, anchor: 'start' });
        });
        stage(d, 112, 192, 40, 150, { at: 1.4 });
        front(d, { at: [152, 148], pose: 'wave', look: 'boy', height: 70, start: 1.6 });
        label(d, [152, 190], cap('Performing', 'प्रस्तुति'), { at: 1.8, size: 13 });
      },
      ['group', 'focus', 'notebook'],
      ask(
        cap('What does the G2 group watch for?', 'समूह 2 किस पर ध्यान देता है?'),
        cap('The props used', 'उपयोग की गई सामग्री'),
        [cap('The dialogues', 'संवाद'), cap('The audience', 'दर्शक')],
        cap('Each corner watches one thing: G1 dialogues, G2 props, G3 acting, and so on.', 'हर कोना एक चीज़ देखता है: समूह 1 संवाद, समूह 2 सामग्री, समूह 3 अभिनय, आदि।'),
        1,
      ),
    ),
    step(
      'rotate',
      cap('Then the performers sit in G1, every other group moves to the next corner, and each group shares its review with the performers.', 'फिर प्रस्तुति देने वाले समूह 1 में बैठते हैं, बाकी हर समूह अगले कोने में जाता है, और हर समूह अपनी समीक्षा कलाकारों से साझा करता है।'),
      d => {
        const pts: Pt[] = [0, 1, 2, 3, 4, 5].map(i => {
          const a = -Math.PI / 2 + (i / 6) * Math.PI * 2;
          return [160 + 82 * Math.cos(a), 120 + 82 * Math.sin(a)];
        });
        pts.forEach((p, i) => badge(d, p, i + 1, { at: i * 0.2 }));
        pts.forEach((p, i) => {
          const q = pts[(i + 1) % 6] ?? p;
          arrow(d, [p[0] + (q[0] - p[0]) * 0.2, p[1] + (q[1] - p[1]) * 0.2], [p[0] + (q[0] - p[0]) * 0.8, p[1] + (q[1] - p[1]) * 0.8], { at: 1.3 + i * 0.1 });
        });
        label(d, [160, 126], cap('Move on', 'आगे बढ़ो'), { at: 2, size: 14 });
      },
      ['group', 'share'],
    ),
    step(
      'advanced',
      cap('Advanced: do the same for a live show you watched, using your notes. The circle time you have done all year was a review exercise too!', 'विकसित स्तर: अपनी टिप्पणियों से किसी देखी हुई सीधी प्रस्तुति के लिए यही करो। साल भर का घेरा समय भी समीक्षा अभ्यास ही था!'),
      d => {
        ground(d, 210);
        [70, 130, 190, 250].forEach((x, i) => front(d, { at: [x, 210], pose: 'sitCrossed', look: i % 2 ? 'girl' : 'boy', height: 90, start: i * 0.2 }));
        d.rect([120, 30], [200, 110], { stroke: 2.5, at: 1 });
        [0, 1, 2].forEach(i => d.line([132, 54 + i * 18], [i === 1 ? 170 : 188, 54 + i * 18], { role: 'grid', stroke: 2, at: 1.2 + i * 0.1 }));
      },
      ['circle', 'group'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Compare and learn, and goodbye

const compare: Lesson = {
  id: 'c5-arts-ch9-compare',
  section: 'compare',
  title: cap('Compare and learn', 'तुलना करो और सीखो'),
  steps: [
    step(
      'apples',
      cap('We compare things that are alike: Shimla apples with Kashmiri apples. We cannot compare apples with oranges!', 'हम मिलती-जुलती चीज़ों की तुलना करते हैं: शिमला के सेब की कश्मीरी सेब से। सेब की तुलना संतरे से नहीं कर सकते!'),
      d => {
        thing(d, 'apple', { at: [60, 100], size: 24, start: 0 });
        thing(d, 'apple', { at: [130, 100], size: 24, start: 0.2 });
        tick(d, [95, 50], { at: 0.5 });
        label(d, [60, 140], cap('Shimla', 'शिमला'), { at: 0.3, size: 13 });
        label(d, [130, 140], cap('Kashmir', 'कश्मीर'), { at: 0.4, size: 13 });
        d.line([160, 30], [160, 200], { role: 'grid', stroke: 1.5, dash: true, at: 0.7 });
        thing(d, 'apple', { at: [200, 100], size: 24, start: 0.9 });
        d.circle([270, 100], 22, { stroke: 3, at: 1 });
        [0, 1, 2, 3, 4, 5].forEach(i => {
          const a = (i / 6) * Math.PI * 2;
          d.line([270, 100], [270 + 16 * Math.cos(a), 100 + 16 * Math.sin(a)], { stroke: 1.5, at: 1.1 });
        });
        cross(d, [235, 50], { role: 'accent', at: 1.3 });
        label(d, [200, 140], cap('Apple', 'सेब'), { at: 1, size: 13 });
        label(d, [270, 140], cap('Orange', 'संतरा'), { at: 1.1, size: 13 });
      },
      ['compare', 'apple', 'orange', 'similar'],
    ),
    step(
      'plays',
      cap('You performed a play and watched another team’s. Those can be compared! List how they were alike and how they were different.', 'तुमने नाटक किया और दूसरे समूह का देखा। इनकी तुलना हो सकती है! लिखो वे कैसे समान थे और कैसे अलग।'),
      d => {
        d.rect([20, 20], [300, 210], { stroke: 2, at: 0 });
        d.line([160, 20], [160, 210], { stroke: 2, at: 0.1 });
        d.line([20, 52], [300, 52], { stroke: 2, at: 0.1 });
        label(d, [90, 42], cap('Alike', 'समानताएँ'), { at: 0.3, size: 14 });
        label(d, [230, 42], cap('Different', 'असमानताएँ'), { at: 0.4, size: 14 });
        COMPARE.similar.forEach((t, i) => label(d, [90, 86 + i * 34], t, { at: 0.6 + i * 0.3, size: 13 }));
        COMPARE.different.forEach((t, i) => label(d, [230, 86 + i * 34], t, { at: 1.2 + i * 0.3, size: 12 }));
        front(d, { at: [210, 200], pose: 'stand', look: 'adult', height: 40, start: 2 });
        [0, 1, 2].forEach(i => front(d, { at: [244 + i * 14, 200], pose: 'stand', look: 'boy', height: 40, start: 2.1 + i * 0.05 }));
        label(d, [230, 152], cap('5 vs 12', '5 बनाम 12'), { at: 2.3, size: 12 });
      },
      ['compare', 'same', 'different'],
      ask(
        cap('In the book’s example, which was different?', 'पुस्तक के उदाहरण में क्या अलग था?'),
        cap('The number of actors', 'कलाकारों की संख्या'),
        [cap('Both had humour', 'दोनों में हास्य'), cap('Both had dance', 'दोनों में नृत्य')],
        cap('They had 5 actors and we had 12; humour and dance were alike.', 'उनके 5 कलाकार थे और हमारे 12; हास्य और नृत्य समान थे।'),
        2,
      ),
    ),
    step(
      'write',
      cap('Then write a short note on what you felt and what you learnt.', 'फिर एक छोटा लेख लिखो कि तुमने क्या महसूस किया और क्या सीखा।'),
      d => {
        ground(d, 200);
        front(d, { at: [90, 200], pose: 'sitCrossed', look: 'girl', height: 120, start: 0 });
        thing(d, 'book', { at: [90, 168], size: 16, start: 0.4 });
        bubble(d, [220, 70], 130, 60, [120, 100], { thought: true, at: 0.8 });
        label(d, [220, 66], cap('I learnt…', 'मैंने सीखा…'), { at: 1.1, size: 14 });
      },
      ['summary', 'opinion'],
    ),
  ],
};

const goodbye: Lesson = {
  id: 'c5-arts-ch9-goodbye',
  section: 'compare',
  title: cap('Vidushaka says goodbye', 'विदूषक की विदाई'),
  steps: [
    step(
      'year',
      cap('Vidushaka waves: another year is over! Three years ago you were shy and curious. Now you express and move like true performers.', 'विदूषक हाथ हिलाता है: एक और वर्ष पूरा! तीन वर्ष पहले तुम शर्मीले और जिज्ञासु थे। अब तुम सच्चे कलाकारों की तरह भाव दिखाते और चलते हो।'),
      d => {
        ground(d, 210);
        vidushaka(d, [80, 210], 150, { pose: 'wave', at: 0 });
        front(d, { at: [190, 210], pose: 'stand', look: 'girl', height: 90, start: 1 });
        faceOn(d, [190, 210], 90, 'scared', { at: 1.2 });
        arrow(d, [212, 160], [236, 160], { at: 1.4 });
        front(d, { at: [270, 210], pose: 'star', look: 'girl', height: 120, start: 1.6 });
        faceOn(d, [270, 210], 120, 'laugh', { at: 1.9 });
      },
      ['actor', 'theatre'],
    ),
    step(
      'stage',
      cap('You made mistakes but had fun, and that matters. Chef, doctor or Vidushaka: the world is your stage and your heart is your script.', 'तुमसे गलतियाँ हुईं पर मज़ा आया, यही मायने रखता है। रसोइया, डॉक्टर या विदूषक: दुनिया तुम्हारा मंच है और दिल तुम्हारी पटकथा।'),
      d => {
        thing(d, 'globe', { at: [160, 110], size: 60, start: 0 });
        stage(d, 70, 250, 30, 190, { at: 0.5 });
        d.path(Array.from({ length: 21 }, (_, i) => {
          const t = (i / 20) * Math.PI * 2;
          return [160 + 9 * 16 * Math.sin(t) ** 3 / 16, 206 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.9] as Pt;
        }), { role: 'accent', stroke: 2.5, at: 1.2 });
      },
      ['heart', 'stage', 'script'],
    ),
    step(
      'bow',
      cap('Bow to the audience, young stars! The curtain comes down on this year, and your own show starts now. Keep acting every day.', 'झुककर अभिवादन करो, नन्हे सितारो! परदा गिरता है, पर तुम्हारी अपनी प्रस्तुति अभी शुरू होती है। रंगमंच की यात्रा रोज़ जारी रखो।'),
      d => {
        stage(d, 30, 290, 14, 160, { at: 0 });
        [90, 140, 190, 240].forEach((x, i) => front(d, { at: [x, 158], pose: 'namaste', look: i % 2 ? 'girl' : 'boy', height: 90, start: 0.3 + i * 0.1 }));
        [0, 1, 2].forEach(i => thing(d, 'star', { at: [110 + i * 50, 36], size: 10, start: 0.9 + i * 0.15 }));
        audience(d, 40, 280, 200, 8, { at: 1.3 });
      },
      ['theatre', 'success', 'stage'],
      ask(
        cap('What does Vidushaka say is your stage?', 'विदूषक के अनुसार तुम्हारा मंच क्या है?'),
        cap('The whole world', 'पूरी दुनिया'),
        [cap('Only the classroom', 'केवल कक्षा'), cap('Only the school hall', 'केवल विद्यालय का सभागार')],
        cap('Whatever you become, you can keep expressing yourself everywhere.', 'तुम जो भी बनो, हर जगह खुद को अभिव्यक्त कर सकते हो।'),
        0,
      ),
    ),
  ],
};

export const CHAPTER_9: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 9,
  topicId: 'class5.arts.9',
  title: chapterTitle(5, 'arts', 9),
  sections: SECTIONS,
  lessons: [whyWatch, folkForms, mapDrama, howToWatch, kindFeedback, critics, compare, goodbye],
};
