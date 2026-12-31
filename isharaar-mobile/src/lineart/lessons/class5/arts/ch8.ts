/**
 * Picture lessons for Class 5 Arts, chapter 8: Time, Team, Technique (समय, समूह और तकनीक). Book: Bansuri, eebu108.pdf /
 * ehbu108.pdf. Lesson ids start with `c5-arts-ch8-`. Test: __tests__/lineart/class5/arts/chapter8.test.ts.
 *
 * Book order: Step 1 storyboard and script (choosing the story; the Class 5B 'Jungle Adventure' tale), Step 2 planning
 * (tasks and teams), Step 3 timeline, Step 4 rehearsals (their order, and the tech team), Step 5 Get-set-SHOW (beating
 * nervousness, the team circle, things to avoid before a show, Somadeva's saying).
 *
 * Never assumes the child can hear: 'a song from music class' becomes 'a dance or a drum rhythm you can feel'; the music
 * and sound effects team gives drum beats you feel through the floor and light or flag cues; Class 5A's 'jungle sounds'
 * become shaking branches and flashing lights; 'humming or singing to calm down' becomes tapping a happy rhythm on a
 * drum; the children's lines are written speech bubbles; the Sanskrit prayer and saying are given by meaning only.
 */
import type { Draw } from '@/lineart/draw';
import { front, ground, person, thing } from '@/lineart/gen/figures';
import {
  arrow,
  ask,
  audience,
  badge,
  bubble,
  cap,
  card,
  clock,
  cross,
  crown,
  faceOn,
  headOf,
  label,
  panel,
  stage,
  tick,
} from '@/lineart/gen/class5/arts/ch1to9-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Bi, Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts from the book, used by the pictures, the checks, the games and the test.

/** What the class's story should be like (page 69). */
export const STORY_CHOICE = [
  cap('Interesting to everyone', 'सबको रोचक लगे'),
  cap('Short and simple', 'छोटी और सरल'),
  cap('Creative', 'रचनात्मक'),
  cap('Involves everyone', 'सबको शामिल करे'),
] as const;

/** The play lasts 5 to 8 minutes (page 69). */
export const PLAY_MINUTES = [5, 8] as const;

/** The teams for a play (page 73). 'Music and sound effects' is drawn with felt beats and light or flag cues. */
export const TEAMS = [
  cap('Story and script', 'कहानी एवं पटकथा'),
  cap('Stage set', 'मंच-सज्जा'),
  cap('Props', 'मंच-सामग्री'),
  cap('Make-up', 'रूप-सज्जा'),
  cap('Costume', 'वेशभूषा'),
  cap('Music and effects', 'संगीत एवं प्रभाव'),
  cap('Acting and dance', 'अभिनय एवं नृत्य'),
] as const;

/** The example timeline (page 74): days for each step; it adds up to 19 days. */
export const TIMELINE = [
  { steps: cap('Step 1: storyboard and script', 'चरण 1: कथापट्ट और पटकथा'), days: 3 },
  { steps: cap('Steps 2 and 3: plan and timeline', 'चरण 2 और 3: योजना और समय-सीमा'), days: 2 },
  { steps: cap('Step 4: rehearsals', 'चरण 4: पूर्वाभ्यास'), days: 12 },
  { steps: cap('Step 5: final run and show', 'चरण 5: अंतिम पूर्वाभ्यास और प्रस्तुति'), days: 2 },
] as const;

/** The show is at least 15 to 20 days after planning starts; with a fixed date, start 20 days before (page 74). */
export const SHOW_AFTER_DAYS = [15, 20] as const;

/** The order of rehearsals (page 75). */
export const REHEARSAL_ORDER = [
  cap('Script reading', 'पटकथा पठन'),
  cap('Casting', 'चरित्र-चयन'),
  cap('Scene blocking', 'दृश्य-निर्धारण'),
  cap('Practise scene by scene', 'दृश्य-दर-दृश्य अभ्यास'),
  cap('Full run-through', 'पूरे नाटक का अभ्यास'),
] as const;

/** Things to avoid before a show (page 80), each with what to do instead. */
export const BEFORE_SHOW = [
  { avoid: cap('A heavy meal', 'भारी भोजन'), instead: cap('Light, healthy snacks', 'हल्का, सेहतमंद नाश्ता') },
  { avoid: cap('Videos or games', 'वीडियो या खेल'), instead: cap('Keep your focus', 'ध्यान बनाए रखो') },
  { avoid: cap('Being late', 'देर से आना'), instead: cap('Arrive early', 'जल्दी पहुँचो') },
  { avoid: cap('Too little sleep', 'कम नींद'), instead: cap('Sleep well', 'अच्छी नींद लो') },
] as const;

const SECTIONS: Section[] = [
  { id: 'story', title: cap('Step 1: Storyboard and script', 'चरण 1: कथापट्ट और पटकथा'), ref: '8' },
  { id: 'plan', title: cap('Steps 2 and 3: Planning and timeline', 'चरण 2 और 3: योजना और समय-सीमा'), ref: '8' },
  { id: 'rehearse', title: cap('Step 4: Rehearsals', 'चरण 4: पूर्वाभ्यास'), ref: '8' },
  { id: 'show', title: cap('Step 5: Get-set-SHOW!', 'चरण 5: प्रस्तुति आरंभ करें!'), ref: '8' },
];

/** A lion's mane around the head of a front-view figure on `foot` with height `h`: a costume for the lion. */
function mane(d: Draw, foot: Pt, h: number, at: number): void {
  const { c, r } = headOf(foot, h);
  const pts: Pt[] = Array.from({ length: 17 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2;
    const rr = i % 2 ? r * 1.5 : r * 1.9;
    return [c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)];
  });
  d.path(pts, { role: 'accent', stroke: 2.5, at });
}

/** A calm turtle seen from the side, standing on `foot`. */
function turtle(d: Draw, foot: Pt, s: number, at: number): void {
  const [x, y] = foot;
  const shell: Pt[] = Array.from({ length: 13 }, (_, i) => {
    const a = Math.PI + (i / 12) * Math.PI;
    return [x + s * Math.cos(a), y - 6 + s * 0.7 * Math.sin(a)];
  });
  d.path(shell, { stroke: 3, at });
  d.line([x - s, y - 6], [x + s, y - 6], { stroke: 3, at: at + 0.2 });
  d.circle([x + s * 1.25, y - 10], s * 0.2, { stroke: 2.5, at: at + 0.3 });
  [-0.6, 0.6].forEach(f => d.line([x + s * f, y - 6], [x + s * f, y], { stroke: 3, at: at + 0.4 }));
  d.path([[x - s * 0.5, y - 6 - s * 0.35], [x, y - 6 - s * 0.55], [x + s * 0.5, y - 6 - s * 0.35]], { stroke: 1.5, at: at + 0.5 });
}

// ---------------------------------------------------------------------------------------------------
// Step 1: choosing the story

const chooseStory: Lesson = {
  id: 'c5-arts-ch8-choose-story',
  section: 'story',
  title: cap('Choose your play', 'अपना नाटक चुनो'),
  steps: [
    step(
      'big',
      cap('Now you get ready for a real show for a bigger audience. It needs careful planning, step by step.', 'अब तुम बड़े दर्शक समूह के सामने असली प्रस्तुति की तैयारी करोगे। इसके लिए क़दम-दर-क़दम ध्यान से योजना चाहिए।'),
      d => {
        stage(d, 30, 290, 14, 130, { at: 0 });
        [110, 160, 210].forEach((x, i) => front(d, { at: [x, 128], pose: i === 1 ? 'armsUp' : 'wave', look: i === 1 ? 'girl' : 'boy', height: 76, start: 0.3 + i * 0.2 }));
        audience(d, 30, 290, 160, 9, { at: 1 });
        audience(d, 20, 300, 204, 10, { at: 1.3 });
      },
      ['show', 'plan', 'audience'],
    ),
    step(
      'pick',
      cap('Step 1: as a class, agree on one story. Choose one that everyone finds fun. If you do not enjoy it, the audience will not either.', 'चरण 1: पूरी कक्षा मिलकर एक कहानी तय करो। ऐसी चुनो जो सबको मज़ेदार लगे। तुम्हें ही मज़ा न आए तो दर्शकों को भी नहीं आएगा।'),
      d => {
        ground(d, 200);
        [50, 100, 150, 200, 250].forEach((x, i) => front(d, { at: [x, 200], pose: 'armsUp', look: i % 2 ? 'girl' : 'boy', height: 90, start: i * 0.15 }));
        [50, 100, 150, 200, 250].forEach((x, i) => faceOn(d, [x, 200], 90, 'laugh', { at: 0.8 + i * 0.1 }));
        thing(d, 'book', { at: [280, 50], size: 22, start: 1.5 });
        tick(d, [240, 50], { at: 1.8 });
      },
      ['script', 'together'],
    ),
    step(
      'short',
      cap('Keep it short and simple: a play of 5 to 8 minutes, with props and costumes that are easy to handle.', 'इसे छोटा और सरल रखो: 5 से 8 मिनट का नाटक, ऐसी सामग्री और वेशभूषा के साथ जो सँभालने में आसान हो।'),
      d => {
        clock(d, [90, 110], 60, 0, 8, { at: 0 });
        d.path(Array.from({ length: 9 }, (_, i) => [90 + 50 * Math.sin((((5 + (i * 3) / 8) / 60) * Math.PI * 2)), 110 - 50 * Math.cos((((5 + (i * 3) / 8) / 60) * Math.PI * 2))] as Pt), { role: 'accent', stroke: 6, at: 0.6 });
        label(d, [90, 200], cap('5 to 8 minutes', '5 से 8 मिनट'), { at: 1, size: 16 });
        crown(d, [240, 80], 20, { at: 1.3 });
        thing(d, 'mask', { at: [240, 140], size: 20, start: 1.5 });
        label(d, [240, 200], cap('Easy props', 'सहज सामग्री'), { at: 1.7, size: 14 });
      },
      ['minute', 'time'],
    ),
    step(
      'everyone',
      cap('Make it creative: add a dance, or a drum rhythm you can feel. And involve everyone: some act, some work on the story or the props.', 'इसे रचनात्मक बनाओ: कोई नृत्य, या महसूस होने वाली ढोल की लय जोड़ो। और सबको शामिल करो: कुछ अभिनय करें, कुछ कहानी या सामग्री पर काम करें।'),
      d => {
        ground(d, 200);
        front(d, { at: [50, 200], pose: 'star', look: 'girl', height: 110, start: 0 });
        thing(d, 'drum', { at: [120, 180], size: 22, start: 0.4 });
        front(d, { at: [160, 200], pose: 'squat', look: 'boy', height: 100, start: 0.5 });
        thing(d, 'book', { at: [220, 150], size: 16, start: 0.8 });
        front(d, { at: [220, 200], pose: 'stand', look: 'girl', height: 100, start: 0.9 });
        crown(d, [276, 90], 12, { at: 1.1 });
        front(d, { at: [276, 200], pose: 'wave', look: 'boy', height: 100, start: 1.2 });
        STORY_CHOICE.forEach((t, i) => label(d, [84 + (i % 2) * 152, 24 + Math.floor(i / 2) * 22], t, { at: 1.5 + i * 0.2, size: 12 }));
      },
      ['dance', 'drum', 'team'],
      ask(
        cap('How long should your class play be?', 'तुम्हारी कक्षा का नाटक कितना लंबा हो?'),
        cap('5 to 8 minutes', '5 से 8 मिनट'),
        [cap('2 hours', '2 घंटे'), cap('A whole day', 'पूरा दिन')],
        cap('A short, simple play is easier to plan, practise and enjoy.', 'छोटा, सरल नाटक योजना, अभ्यास और आनंद के लिए आसान है।'),
        1,
      ),
    ),
  ],
};

const jungle: Lesson = {
  id: 'c5-arts-ch8-jungle',
  section: 'story',
  title: cap('The Jungle Adventure', 'जंगल की साहसिक यात्रा'),
  steps: [
    step(
      'roles',
      cap('Class 5B planned a grand play, The Jungle Adventure. Everyone wanted a role on stage: Aditya the lion, Meera the river, Nisha three roles!', 'कक्षा 5(ख) ने एक भव्य नाटक, ‘जंगल की साहसिक यात्रा’, सोचा। सब मंच पर भूमिका चाहते थे: आदित्य शेर, मीरा नदी, निशा तीन भूमिकाएँ!'),
      d => {
        ground(d, 200);
        front(d, { at: [60, 200], pose: 'handsOnHips', look: 'boy', height: 120, start: 0 });
        mane(d, [60, 200], 120, 0.4);
        front(d, { at: [160, 200], pose: 'armsOut', look: 'girl', height: 120, start: 0.6 });
        d.path([[110, 196], [130, 188], [150, 196], [170, 188], [190, 196], [210, 188]], { role: 'primary', stroke: 3, at: 0.9 });
        front(d, { at: [260, 200], pose: 'armsUp', look: 'girl', height: 120, start: 1.1 });
        [cap('Lion', 'शेर'), cap('River', 'नदी'), cap('Three roles!', 'तीन भूमिकाएँ!')].forEach((t, i) => label(d, [60 + i * 100, 224], t, { at: 0.5 + i * 0.5, size: 12 }));
      },
      ['lion', 'river', 'waterfall', 'parrot'],
    ),
    step(
      'forgot',
      cap('Three days before the show, the teacher asked who was doing the lights, music, set and costumes. Nobody! They forgot backstage work.', 'प्रस्तुति से तीन दिन पहले शिक्षक ने पूछा: प्रकाश, संगीत, मंच-सज्जा और वेशभूषा कौन देख रहा है? कोई नहीं! वे नेपथ्य का काम भूल गए थे।'),
      d => {
        ground(d, 200);
        person(d, { at: [60, 200], pose: 'point', look: 'woman', height: 130, start: 0 });
        bubble(d, [156, 34], 124, 30, [104, 66], { at: 0.4 });
        label(d, [156, 40], cap('Who does lights?', 'प्रकाश कौन?'), { at: 0.6, size: 13 });
        [170, 214, 258].forEach((x, i) => {
          front(d, { at: [x, 200], pose: 'stand', look: i % 2 ? 'girl' : 'boy', height: 100, start: 0.8 + i * 0.1 });
          faceOn(d, [x, 200], 100, 'wonder', { at: 1.1 + i * 0.1 });
        });
        card(d, [270, 84], cap('3 days left', '3 दिन बाकी'), { w: 84, at: 1.5 });
      },
      ['teacher', 'curtain', 'music'],
    ),
    step(
      'helpers',
      cap('No one would give up acting, so they asked Class 5A for help. 5A teased them a little, then agreed.', 'कोई अभिनय छोड़ना नहीं चाहता था, इसलिए उन्होंने कक्षा 5(क) से मदद माँगी। 5(क) ने थोड़ा चिढ़ाया, फिर मान गए।'),
      d => {
        ground(d, 200);
        [50, 94].forEach((x, i) => front(d, { at: [x, 200], pose: 'namaste', look: i ? 'girl' : 'boy', height: 100, start: i * 0.2 }));
        [204, 264].forEach((x, i) => {
          front(d, { at: [x, 200], pose: 'handsOnHips', look: i ? 'boy' : 'girl', height: 100, start: 0.6 + i * 0.2 });
          faceOn(d, [x, 200], 100, 'smile', { at: 1 + i * 0.1 });
        });
        arrow(d, [120, 120], [180, 120], { at: 1.3 });
        label(d, [72, 224], same('5B'), { at: 0.4, size: 14 });
        label(d, [234, 224], same('5A'), { at: 0.9, size: 14 });
        label(d, [150, 100], cap('Help?', 'मदद?'), { at: 1.4, size: 14 });
      },
      ['help', 'team'],
    ),
    step(
      'heroes',
      cap('5A became the real heroes: pulling curtains, shaking branches, flashing lights, handling props, even fixing a falling monkey tail!', '5(क) असली नायक बने: परदे खींचना, जंगल के लिए डालियाँ हिलाना और बत्तियाँ चमकाना, सामग्री सँभालना, गिरती बंदर-पूँछ भी ठीक करना!'),
      d => {
        stage(d, 70, 250, 20, 180, { at: 0 });
        front(d, { at: [160, 178], pose: 'star', look: 'boy', height: 110, start: 0.3 });
        d.path([[166, 120], [190, 140], [186, 168]], { stroke: 3, at: 0.6 });
        person(d, { at: [40, 200], pose: 'push', look: 'girl', height: 110, start: 0.8 });
        thing(d, 'tree', { at: [288, 190], size: 26, start: 1 });
        person(d, { at: [270, 200], pose: 'hold', look: 'boy', height: 100, facing: 'left', start: 1.1 });
        [[100, 40], [220, 40]].forEach(([x, y], i) => {
          d.circle([x ?? 0, y ?? 0], 7, { role: 'accent', stroke: 2, fill: 'accent', fillOpacity: 0.8, at: 1.4 + i * 0.1 });
          [0, 1, 2, 3].forEach(k => {
            const a = (k / 4) * Math.PI * 2 + 0.4;
            d.line([(x ?? 0) + 10 * Math.cos(a), (y ?? 0) + 10 * Math.sin(a)], [(x ?? 0) + 16 * Math.cos(a), (y ?? 0) + 16 * Math.sin(a)], { role: 'accent', stroke: 2, at: 1.5 + i * 0.1 });
          });
        });
      },
      ['curtain', 'monkey', 'help'],
    ),
    step(
      'lesson',
      cap('The show was a hit, and the backstage crew got cheers too. A stage shines thanks to the stars behind the curtain. Plan every part!', 'नाटक सफल रहा, और सबने नेपथ्य दल की भी सराहना की। मंच परदे के पीछे के सितारों से ही चमकता है। हर भाग की योजना बनाओ!'),
      d => {
        stage(d, 30, 290, 14, 150, { at: 0 });
        [90, 140, 180, 230].forEach((x, i) => front(d, { at: [x, 148], pose: 'namaste', look: i % 2 ? 'girl' : 'boy', height: 80, start: 0.3 + i * 0.1 }));
        [0, 1, 2].forEach(i => thing(d, 'star', { at: [100 + i * 60, 40], size: 10, start: 0.9 + i * 0.15 }));
        audience(d, 40, 280, 190, 8, { at: 1.3 });
        [40, 280].forEach((x, i) => [0, 1].forEach(k => d.line([x - 10 + k * 20, 168], [x - 6 + k * 12, 160], { stroke: 2, at: 1.8 + i * 0.1 })));
      },
      ['success', 'team', 'show'],
      ask(
        cap('What had Class 5B forgotten?', 'कक्षा 5(ख) क्या भूल गई थी?'),
        cap('The backstage work', 'नेपथ्य का काम'),
        [cap('Their acting roles', 'अपनी अभिनय भूमिकाएँ'), cap('The name of the play', 'नाटक का नाम')],
        cap('Everyone wanted to act, so no one planned lights, music, sets or costumes.', 'सब अभिनय करना चाहते थे, इसलिए प्रकाश, संगीत, सेट या वेशभूषा की योजना किसी ने नहीं बनाई।'),
        2,
      ),
    ),
  ],
};

/** `same('5A')`: a text that is the same in both languages. */
function same(t: string): Bi {
  return { en: t, hi: t };
}

// ---------------------------------------------------------------------------------------------------
// Steps 2 and 3: planning teams and the timeline

const teams: Lesson = {
  id: 'c5-arts-ch8-teams',
  section: 'plan',
  title: cap('Make the teams', 'समूह बनाओ'),
  steps: [
    step(
      'list',
      cap('Step 2: first list every job a play needs. Compare your list with your friends’ lists to see if you missed anything.', 'चरण 2: पहले नाटक के हर काम की सूची बनाओ। मित्रों की सूची से मिलाओ कि कुछ छूटा तो नहीं।'),
      d => {
        d.rect([40, 14], [180, 226], { stroke: 2.5, at: 0 });
        TEAMS.forEach((t, i) => {
          badge(d, [58, 36 + i * 28], i + 1, { at: 0.2 + i * 0.2 });
          label(d, [74, 41 + i * 28], t, { at: 0.3 + i * 0.2, size: 12, anchor: 'start' });
        });
        thing(d, 'pencil', { at: [240, 120], size: 30, start: 1.8 });
      },
      ['list', 'team'],
    ),
    step(
      'size',
      cap('Share the jobs among friends. Big jobs need bigger teams: many props may need 4 or 5 people, but simple make-up needs just 1 or 2.', 'काम मित्रों में बाँटो। बड़े काम के लिए बड़ा समूह: बहुत सामग्री के लिए 4 या 5 लोग, पर सरल रूप-सज्जा के लिए 1 या 2 ही।'),
      d => {
        ground(d, 200);
        [30, 62, 94, 126, 158].forEach((x, i) => front(d, { at: [x, 200], pose: 'stand', look: i % 2 ? 'girl' : 'boy', height: 80, start: i * 0.1 }));
        crown(d, [40, 90], 10, { at: 0.6 });
        thing(d, 'basket', { at: [94, 100], size: 12, start: 0.7 });
        thing(d, 'mask', { at: [148, 90], size: 10, start: 0.8 });
        d.line([190, 40], [190, 200], { role: 'grid', stroke: 1.5, dash: true, at: 0.9 });
        front(d, { at: [250, 200], pose: 'stand', look: 'girl', height: 80, start: 1 });
        thing(d, 'brush', { at: [276, 140], size: 12, start: 1.2 });
        label(d, [94, 224], cap('Props: 4 or 5', 'सामग्री: 4 या 5'), { at: 1.3, size: 13 });
        label(d, [250, 224], cap('Make-up: 1 or 2', 'रूप-सज्जा: 1 या 2'), { at: 1.4, size: 13 });
      },
      ['team', 'work'],
      ask(
        cap('Which team needs more people?', 'किस समूह को ज़्यादा लोग चाहिए?'),
        cap('The one with the most work', 'जिसके पास सबसे ज़्यादा काम हो'),
        [cap('The one with the least work', 'जिसके पास सबसे कम काम हो'), cap('Every team the same', 'हर समूह बराबर')],
        cap('Team size depends on how much work there is, like many props.', 'समूह का आकार काम की मात्रा पर निर्भर है, जैसे बहुत सारी सामग्री।'),
        0,
      ),
    ),
  ],
};

const timeline: Lesson = {
  id: 'c5-arts-ch8-timeline',
  section: 'plan',
  title: cap('Plan the timeline', 'समय-सीमा तय करो'),
  steps: [
    step(
      'close',
      cap('Step 3: give each step the right time. If the show is too close, there is no time to rehearse or get costumes, and actors forget lines.', 'चरण 3: हर चरण को सही समय दो। प्रस्तुति बहुत पास हो तो पूर्वाभ्यास या वेशभूषा का समय नहीं, और कलाकार संवाद भूलते हैं।'),
      d => {
        ground(d, 200);
        front(d, { at: [90, 200], pose: 'armsUp', look: 'boy', height: 130, start: 0 });
        faceOn(d, [90, 200], 130, 'wonder', { at: 0.4 });
        card(d, [220, 60], cap('Show: tomorrow!', 'प्रस्तुति: कल!'), { w: 120, at: 0.6 });
        thing(d, 'paper', { at: [220, 140], size: 24, start: 1 });
        cross(d, [260, 120], { role: 'accent', at: 1.3 });
      },
      ['timeline', 'late'],
    ),
    step(
      'far',
      cap('If the show is too far off, the team gets bored with too many rehearsals, and other things get in the way, like someone falling ill.', 'प्रस्तुति बहुत दूर हो तो बहुत ज़्यादा पूर्वाभ्यास से समूह ऊब जाता है, और दूसरी बातें आड़े आती हैं, जैसे कोई बीमार पड़ जाए।'),
      d => {
        ground(d, 200);
        front(d, { at: [90, 200], pose: 'stand', look: 'girl', height: 130, start: 0 });
        faceOn(d, [90, 200], 130, 'tired', { at: 0.4 });
        card(d, [220, 60], cap('Show: in 3 months', 'प्रस्तुति: 3 महीने बाद'), { w: 150, at: 0.6 });
        thing(d, 'bed', { at: [230, 200], size: 40, start: 1 });
        thing(d, 'thermometer', { at: [270, 130], size: 16, start: 1.2 });
      },
      ['timeline', 'rehearsal'],
    ),
    step(
      'example',
      cap('An example: 3 days for storyboard and script, 2 for planning and timeline, 12 for rehearsals, and 2 for the final run and the show.', 'एक उदाहरण: कथापट्ट और पटकथा के लिए 3 दिन, योजना और समय-सीमा के 2, पूर्वाभ्यास के 12, और अंतिम पूर्वाभ्यास व प्रस्तुति के 2।'),
      d => {
        let x = 20;
        TIMELINE.forEach((t, i) => {
          const w = t.days * 14;
          d.rect([x, 70], [x + w, 110], { stroke: 2, fill: 'ink', fillOpacity: 0.1 + i * 0.12, at: i * 0.5 });
          label(d, [x + w / 2, 96], `${t.days}`, { at: 0.2 + i * 0.5, size: 16 });
          badge(d, [x + w / 2, 134], i + 1, { at: 0.3 + i * 0.5 });
          x += w;
        });
        label(d, [160, 50], cap('Days', 'दिन'), { at: 2, size: 14 });
        label(d, [160, 180], cap('3 + 2 + 12 + 2 = 19 days', '3 + 2 + 12 + 2 = 19 दिन'), { at: 2.3, size: 16 });
      },
      ['plan', 'day'],
      ask(
        cap('In the example, which step takes the most days?', 'उदाहरण में किस चरण में सबसे ज़्यादा दिन लगते हैं?'),
        cap('Rehearsals, 12 days', 'पूर्वाभ्यास, 12 दिन'),
        [cap('Script, 3 days', 'पटकथा, 3 दिन'), cap('The show, 2 days', 'प्रस्तुति, 2 दिन')],
        cap('Rehearsals need the most time and the most hard work.', 'पूर्वाभ्यास में सबसे ज़्यादा समय और मेहनत लगती है।'),
        2,
      ),
    ),
    step(
      'twenty',
      cap('Keep the show at least 15 to 20 days after you start planning. If the date is fixed, begin work 20 days before it.', 'प्रस्तुति योजना शुरू करने से कम से कम 15 से 20 दिन बाद रखो। तिथि पहले से तय हो तो 20 दिन पहले काम शुरू करो।'),
      d => {
        d.rect([60, 30], [260, 200], { stroke: 2.5, at: 0 });
        d.line([60, 60], [260, 60], { stroke: 2, at: 0.1 });
        for (let i = 0; i < 20; i++) {
          const c: Pt = [80 + (i % 5) * 40, 80 + Math.floor(i / 5) * 32];
          d.circle(c, 3, { stroke: 1.5, at: 0.2 + i * 0.03 });
          if (i < 19) tick(d, [c[0], c[1]], { at: 0.4 + i * 0.05, stroke: 1.5 });
        }
        thing(d, 'star', { at: [240, 176], size: 12, start: 1.6 });
        label(d, [160, 52], cap('20 days', '20 दिन'), { at: 0.1, size: 14 });
        label(d, [160, 224], cap('Show day', 'प्रस्तुति का दिन'), { at: 1.8, size: 13 });
      },
      ['day', 'show', 'plan'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Step 4: rehearsals and the tech team

const rehearsals: Lesson = {
  id: 'c5-arts-ch8-rehearsals',
  section: 'rehearse',
  title: cap('Rehearse in order', 'क्रम से पूर्वाभ्यास'),
  steps: [
    step(
      'reading',
      cap('Step 4 takes the most time and work. First, script reading: the whole team sits together and takes turns with a few lines, again and again.', 'चरण 4 में सबसे ज़्यादा समय और मेहनत लगती है। पहले पटकथा पठन: पूरा समूह साथ बैठकर बारी-बारी कुछ पंक्तियाँ पढ़ता है, बार-बार।'),
      d => {
        ground(d, 200);
        [50, 110, 170, 230].forEach((x, i) => {
          front(d, { at: [x, 200], pose: 'sitCrossed', look: i % 2 ? 'girl' : 'boy', height: 100, start: i * 0.2 });
          thing(d, 'paper', { at: [x, 150], size: 12, start: 0.6 + i * 0.1 });
        });
        bubble(d, [110, 60], 90, 30, [110, 100], { at: 1.2 });
        label(d, [110, 66], cap('My turn!', 'मेरी बारी!'), { at: 1.4, size: 13 });
      },
      ['script', 'rehearsal', 'turn'],
    ),
    step(
      'order',
      cap('Then casting (giving roles), scene blocking (where each actor stands and moves), practising scene by scene, and a full run-through.', 'फिर चरित्र-चयन (भूमिकाएँ देना), दृश्य-निर्धारण (कौन कहाँ खड़ा हो और चले), दृश्य-दर-दृश्य अभ्यास, और पूरे नाटक का अभ्यास।'),
      d => {
        REHEARSAL_ORDER.forEach((t, i) => {
          badge(d, [40, 30 + i * 40], i + 1, { at: i * 0.4 });
          label(d, [60, 36 + i * 40], t, { at: 0.1 + i * 0.4, size: 14, anchor: 'start' });
        });
        d.line([230, 180], [300, 180], { stroke: 2, at: 2 });
        [[245, 150], [285, 130]].forEach(([x, y], i) => cross(d, [x ?? 0, y ?? 0], { role: 'accent', at: 2.1 + i * 0.1 }));
        arrow(d, [245, 150], [280, 136], { at: 2.3 });
      },
      ['rehearsal', 'order'],
      ask(
        cap('What comes right after script reading?', 'पटकथा पठन के ठीक बाद क्या आता है?'),
        cap('Casting', 'चरित्र-चयन'),
        [cap('The full run-through', 'पूरे नाटक का अभ्यास'), cap('The show', 'प्रस्तुति')],
        cap('Read the script, give out roles, then block and practise the scenes.', 'पटकथा पढ़ो, भूमिकाएँ दो, फिर दृश्य तय करके अभ्यास करो।'),
        1,
      ),
    ),
    step(
      'tech',
      cap('While actors rehearse, the tech team is just as busy: set and props made of cardboard or borrowed, costumes made from what you have.', 'जब कलाकार पूर्वाभ्यास करते हैं, तकनीकी समूह भी उतना ही व्यस्त है: गत्ते से बनी या उधार ली सामग्री, उपलब्ध चीज़ों से बनी वेशभूषा।'),
      d => {
        ground(d, 200);
        front(d, { at: [60, 200], pose: 'squat', look: 'girl', height: 110, start: 0 });
        thing(d, 'scissors', { at: [100, 160], size: 14, start: 0.3 });
        d.rect([120, 120], [180, 200], { stroke: 2.5, at: 0.4 });
        crown(d, [150, 150], 18, { at: 0.7 });
        front(d, { at: [240, 200], pose: 'armsOut', look: 'boy', height: 110, start: 0.9 });
        thing(d, 'drum', { at: [280, 170], size: 18, start: 1.2 });
      },
      ['borrow', 'crown', 'team'],
    ),
    step(
      'nobuy',
      cap('Plan costumes that need no buying or renting. A crown can be cut from cardboard! The effects team plans drum beats and light or flag cues.', 'ऐसी वेशभूषा सोचो जिसे ख़रीदना या किराए पर लेना न पड़े। मुकुट गत्ते से बन सकता है! प्रभाव समूह ढोल की थाप और झंडी के संकेत तय करता है।'),
      d => {
        crown(d, [80, 90], 40, { at: 0 });
        label(d, [80, 160], cap('Cardboard crown', 'गत्ते का मुकुट'), { at: 0.5, size: 13 });
        thing(d, 'drum', { at: [200, 110], size: 30, start: 0.8 });
        d.line([270, 60], [270, 150], { stroke: 2.5, at: 1.1 });
        d.poly([[270, 60], [300, 72], [270, 84]], { role: 'accent', stroke: 2.5, fill: 'accent', fillOpacity: 0.7, at: 1.2 });
        label(d, [236, 190], cap('Beats and flag cues', 'थाप और झंडी के संकेत'), { at: 1.5, size: 13 });
      },
      ['drum', 'crown', 'borrow'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Step 5: Get-set-SHOW

const nerves: Lesson = {
  id: 'c5-arts-ch8-nerves',
  section: 'show',
  title: cap('Feeling nervous?', 'घबराहट हो रही है?'),
  steps: [
    step(
      'fine',
      cap('Nervous before the show? That is fine. Even actors who have performed for years feel it, and a little of it can help you do better.', 'प्रस्तुति से पहले घबराहट? यह ठीक है। सालों से अभिनय करने वाले भी इसे महसूस करते हैं, और थोड़ी घबराहट बेहतर करने में मदद कर सकती है।'),
      d => {
        ground(d, 200);
        front(d, { at: [110, 200], pose: 'stand', look: 'girl', height: 150, start: 0 });
        faceOn(d, [110, 200], 150, 'wonder', { at: 0.4 });
        front(d, { at: [220, 200], pose: 'stand', look: 'adult', height: 150, start: 0.8 });
        faceOn(d, [220, 200], 150, 'wonder', { at: 1.2 });
        [[80, 50], [250, 50]].forEach(([x, y], i) => d.path([[x ?? 0, y ?? 0], [(x ?? 0) + 6, (y ?? 0) + 10], [(x ?? 0) - 2, (y ?? 0) + 16]], { role: 'primary', stroke: 2, at: 1.4 + i * 0.1 }));
      },
      ['nervous', 'show'],
    ),
    step(
      'practise',
      cap('The best cure for nerves is practice, and more practice. Do a final run-through like the real show, and ask teachers to watch and advise.', 'घबराहट का सबसे अच्छा इलाज है अभ्यास, और ज़्यादा अभ्यास। असली प्रस्तुति जैसा अंतिम पूर्वाभ्यास करो, और शिक्षकों से देखकर सुझाव लो।'),
      d => {
        stage(d, 30, 230, 14, 150, { at: 0 });
        [90, 130, 170].forEach((x, i) => front(d, { at: [x, 148], pose: i === 1 ? 'armsUp' : 'wave', look: i % 2 ? 'girl' : 'boy', height: 80, start: 0.3 + i * 0.1 }));
        front(d, { at: [280, 210], pose: 'clap', look: 'woman', height: 110, start: 0.9 });
        bubble(d, [270, 60], 80, 30, [276, 90], { at: 1.3 });
        label(d, [270, 66], cap('Good!', 'अच्छा!'), { at: 1.5, size: 14 });
      },
      ['practice', 'rehearsal', 'teacher'],
    ),
    step(
      'arts',
      cap('Use the arts to calm down: tap a happy rhythm on a drum, picture your scenes with eyes closed, jump and shake, or sketch your actions.', 'कलाओं से मन शांत करो: ढोल पर खुशी की लय थपथपाओ, आँखें बंद कर दृश्यों की कल्पना करो, उछलो-हिलो, या अपने कामों के चित्र बनाओ।'),
      d => {
        [10, 88, 166, 244].forEach((x, i) => panel(d, [x, 30], [x + 70, 150], null, { at: i * 0.4 }));
        thing(d, 'drum', { at: [45, 100], size: 20, start: 0.2 });
        front(d, { at: [123, 144], pose: 'stand', look: 'girl', height: 90, start: 0.6 });
        faceOn(d, [123, 144], 90, 'calm', { at: 0.9 });
        front(d, { at: [201, 144], pose: 'star', look: 'boy', height: 90, start: 1 });
        thing(d, 'brush', { at: [279, 90], size: 18, start: 1.4 });
        [cap('Music', 'संगीत'), cap('Theatre', 'रंगमंच'), cap('Dance', 'नृत्य'), cap('Visual arts', 'दृश्य कला')].forEach((t, i) => label(d, [45 + i * 78, 176 + (i % 2) * 22], t, { at: 0.3 + i * 0.4, size: 13 }));
      },
      ['music', 'dance', 'paint', 'calm'],
      ask(
        cap('What is the strongest way to fight nervousness?', 'घबराहट से लड़ने का सबसे मज़बूत तरीका क्या है?'),
        cap('Practice, and more practice', 'अभ्यास, और ज़्यादा अभ्यास'),
        [cap('Skipping rehearsals', 'पूर्वाभ्यास छोड़ना'), cap('Hiding backstage', 'नेपथ्य में छिपना')],
        cap('The better you know every detail of the play, the calmer you feel.', 'नाटक की हर बात जितनी अच्छी तरह जानोगे, उतना शांत महसूस करोगे।'),
        0,
      ),
    ),
  ],
};

const teamCircle: Lesson = {
  id: 'c5-arts-ch8-team-circle',
  section: 'show',
  title: cap('The team circle', 'समूह का घेरा'),
  steps: [
    step(
      'breathe',
      cap('Sit in a circle holding hands. Breathe in slowly through your nose and out through your mouth, like a calm turtle. Do it two or three times.', 'हाथ पकड़कर घेरे में बैठो। नाक से धीरे साँस लो और मुँह से छोड़ो, शांत कछुए की तरह। दो-तीन बार करो।'),
      d => {
        ground(d, 200);
        [60, 120, 180, 240].forEach((x, i) => {
          front(d, { at: [x, 200], pose: 'sitCrossed', look: i % 2 ? 'girl' : 'boy', height: 100, start: i * 0.2 });
        });
        [90, 150, 210].forEach((x, i) => d.line([x - 16, 170], [x + 16, 170], { stroke: 2.5, at: 0.9 + i * 0.1 }));
        turtle(d, [150, 80], 30, 1.3);
        label(d, [160, 110], cap('Calm turtle', 'शांत कछुआ'), { at: 1.8, size: 13 });
      },
      ['breathe', 'calm', 'together'],
    ),
    step(
      'prayer',
      cap('Then share a team prayer from the Upanishads. It means: may we go ahead together, enjoy, work with energy, learn well and never quarrel.', 'फिर उपनिषद की एक सामूहिक प्रार्थना करो। अर्थ: हम साथ आगे बढ़ें, आनंद लें, ऊर्जा से काम करें, अच्छा सीखें और कभी न झगड़ें।'),
      d => {
        ground(d, 200);
        [60, 120, 180, 240].forEach((x, i) => front(d, { at: [x, 200], pose: 'namaste', look: i % 2 ? 'girl' : 'boy', height: 110, start: i * 0.2 }));
        [0, 1, 2].forEach(i => thing(d, 'star', { at: [100 + i * 60, 40], size: 10, start: 1 + i * 0.2 }));
      },
      ['prayer', 'together', 'trust'],
      ask(
        cap('What is the team prayer about?', 'समूह की प्रार्थना किस बारे में है?'),
        cap('Working well together', 'मिलकर अच्छा काम करना'),
        [cap('Winning a prize alone', 'अकेले इनाम जीतना'), cap('Eating a big meal', 'बड़ा भोजन करना')],
        cap('It wishes that the team moves ahead, works and learns together in peace.', 'यह कामना करती है कि समूह शांति से साथ आगे बढ़े, काम करे और सीखे।'),
        1,
      ),
    ),
    step(
      'trust',
      cap('This builds good team energy. Your friends are with you, and everyone wants the show to go well. Trust your team!', 'इससे समूह में अच्छी ऊर्जा बनती है। तुम्हारे मित्र तुम्हारे साथ हैं, और सब चाहते हैं कि प्रस्तुति अच्छी हो। अपने समूह पर भरोसा करो!'),
      d => {
        ground(d, 200);
        [70, 130, 190, 250].forEach((x, i) => {
          front(d, { at: [x, 200], pose: 'armsUp', look: i % 2 ? 'girl' : 'boy', height: 120, start: i * 0.2 });
          faceOn(d, [x, 200], 120, 'laugh', { at: 0.6 + i * 0.1 });
        });
      },
      ['trust', 'team', 'success'],
    ),
  ],
};

const beforeShow: Lesson = {
  id: 'c5-arts-ch8-before-show',
  section: 'show',
  title: cap('Before the show', 'प्रस्तुति से पहले'),
  steps: [
    step(
      'avoid',
      cap('Before a show, eat a light snack, not a heavy meal. Skip videos and games that steal focus. Do not be late. Sleep well the night before.', 'प्रस्तुति से पहले भारी भोजन नहीं, हल्का नाश्ता लो। ध्यान भटकाने वाले वीडियो और खेल नहीं। देर मत करो। पिछली रात अच्छी नींद लो।'),
      d => {
        const xs = [10, 88, 166, 244];
        xs.forEach((x, i) => panel(d, [x, 30], [x + 70, 140], null, { at: i * 0.4 }));
        thing(d, 'food', { at: [45, 90], size: 20, start: 0.2 });
        d.rect([105, 70], [141, 100], { stroke: 2.5, at: 0.6 });
        d.poly([[118, 78], [130, 85], [118, 92]], { stroke: 2, at: 0.7 });
        clock(d, [201, 85], 20, 9, 0, { at: 1 });
        thing(d, 'bed', { at: [279, 110], size: 26, start: 1.4 });
        thing(d, 'moon', { at: [296, 52], size: 8, start: 1.5 });
        BEFORE_SHOW.forEach((b, i) => {
          label(d, [(xs[i] ?? 0) + 35, 166 + (i % 2) * 24], i < 2 ? b.avoid : b.instead, { at: 0.3 + i * 0.4, size: 12 });
        });
        [0, 1].forEach(i => cross(d, [(xs[i] ?? 0) + 60, 46], { role: 'accent', at: 0.5 + i * 0.4 }));
        tick(d, [(xs[2] ?? 0) + 60, 46], { at: 1.3 });
        tick(d, [(xs[3] ?? 0) + 60, 46], { at: 1.7 });
      },
      ['food', 'video', 'sleep', 'early'],
      ask(
        cap('Why should you sleep well before the show?', 'प्रस्तुति से पहले अच्छी नींद क्यों लें?'),
        cap('To remember lines and stay focused', 'संवाद याद रहें और ध्यान बना रहे'),
        [cap('To skip the show', 'प्रस्तुति छोड़ने को'), cap('To arrive late', 'देर से पहुँचने को')],
        cap('Good rest keeps your energy, memory and focus high.', 'अच्छा आराम ऊर्जा, याददाश्त और ध्यान को ऊँचा रखता है।'),
        0,
      ),
    ),
    step(
      'saying',
      cap('About 1000 years ago, Somadeva wrote in his book of folk tales that nothing is out of reach for someone who works hard and is brave.', 'लगभग 1000 वर्ष पहले सोमदेव ने अपनी लोककथाओं की पुस्तक में लिखा कि मेहनती और साहसी व्यक्ति के लिए कुछ भी पहुँच से बाहर नहीं।'),
      d => {
        ground(d, 210);
        thing(d, 'mountain', { at: [200, 210], size: 90, start: 0 });
        thing(d, 'star', { at: [200, 70], size: 14, start: 0.5 });
        person(d, { at: [50, 210], pose: 'walk', look: 'girl', height: 110, start: 0.8 });
      },
      ['hard', 'work', 'success'],
    ),
    step(
      'think',
      cap('After the show, think back: which step was most fun, and which was hardest? Did you stick to the plan? Is backstage work as hard as acting?', 'प्रस्तुति के बाद सोचो: कौन-सा चरण सबसे मज़ेदार था, कौन-सा सबसे कठिन? क्या योजना पर टिके रहे? क्या नेपथ्य का काम अभिनय जितना कठिन है?'),
      d => {
        ground(d, 200);
        front(d, { at: [80, 200], pose: 'stand', look: 'boy', height: 130, start: 0 });
        bubble(d, [210, 80], 150, 80, [110, 90], { thought: true, at: 0.4 });
        stage(d, 150, 270, 52, 104, { at: 0.8 });
        label(d, [210, 140], '?', { at: 1.2, size: 18 });
      },
      ['plan', 'work', 'hard'],
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 5,
  subject: 'arts',
  number: 8,
  topicId: 'class5.arts.8',
  title: chapterTitle(5, 'arts', 8),
  sections: SECTIONS,
  lessons: [chooseStory, jungle, teams, timeline, rehearsals, nerves, teamCircle, beforeShow],
};
