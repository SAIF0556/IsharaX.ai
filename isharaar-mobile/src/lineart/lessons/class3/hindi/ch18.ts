/**
 * Picture lessons for Class 3 Hindi, chapter 18: We are many, yet one (हम अनेक किंतु एक). Book: Veena, chve118.pdf.
 * The poem's ideas told in pictures, one idea per step and in our own words (never its lines): many states, one
 * country; many kinds of dress; very many languages; many voices, one song; one land, walking in step. Then the
 * word play (rhymes, words made with भूमि, meanings), the children of the "read and know" pages (one of them,
 * गुरप्रीत, talks in sign language), and the reading song's garland and rivers.
 * Hindi is the language being learnt: its letters and words stay in Hindi in both fields; the English explains.
 * Lesson ids start with `c3-hindi-ch18-`. Test: __tests__/lineart/class3/hindi/chapter18.test.ts.
 */
import type { Draw } from '@/lineart/draw';
import { arc, front, glyph, ground, person, thing, type PersonLook } from '@/lineart/gen/figures';
import { dandiya, dhokla, flag, garland, hand, idli, roti } from '@/lineart/gen/class3/hindi/ch10to18-art';
import { arrow, b, bubble, card, cross, hi, lab, tick, xs } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

/** The poet. */
export const POET = 'द्वारिका प्रसाद माहेश्वरी';

/** Some states of India (those of the children on pages 151 and 152). */
export const STATES = ['मणिपुर', 'पंजाब', 'महाराष्ट्र', 'तमिलनाडु', 'गुजरात'] as const;

/** Words that end alike in the poem (page 148). */
export const RHYMES = [
  ['प्रदेश', 'देश', 'वेश'],
  ['रंग', 'अंग'],
  ['बोलियाँ', 'टोलियाँ'],
  ['हम', 'कदम'],
] as const;

/** Our own rhymes for the words of page 148. */
export const OWN_RHYMES = {
  बोली: ['टोली', 'होली', 'झोली', 'गोली'],
  राग: ['आग', 'बाग', 'साग', 'नाग'],
  एक: ['अनेक', 'नेक'],
} as const;

/** Words made by adding भूमि (land), page 149, with what they mean. */
export const BHOOMI = [
  ['मातृ', 'मातृभूमि', 'motherland', 'माँ जैसी अपनी धरती'],
  ['पितृ', 'पितृभूमि', 'land of our forefathers', 'पुरखों की धरती'],
  ['रण', 'रणभूमि', 'battlefield', 'युद्ध का मैदान'],
  ['जन्म', 'जन्मभूमि', 'the land where you were born', 'जहाँ जन्म हुआ'],
] as const;

/** Words and their meanings (page 150). */
export const MEANINGS = [
  ['कंठ', 'गला', 'throat'],
  ['पहनावा', 'वेश-भूषा', 'dress'],
  ['विविध', 'कई प्रकार के', 'of many kinds'],
  ['समक्ष', 'सामने', 'in front'],
] as const;

/** The children of pages 151 and 152: where each lives and what each likes. */
export const FRIENDS = [
  { name: 'अथोइबी', look: 'girl', place: 'मणिपुर', en: 'Manipur', likes: 'एरोम्बा', likesEn: 'eromba (a dish)' },
  { name: 'गुरप्रीत', look: 'boy', place: 'अमृतसर', en: 'Amritsar', likes: 'मक्के की रोटी, सरसों का साग', likesEn: 'maize roti and mustard greens' },
  { name: 'पूर्वा', look: 'girl', place: 'महाराष्ट्र', en: 'Maharashtra', likes: 'पूरणपोली', likesEn: 'puranpoli (a sweet flatbread)' },
  { name: 'वेंकट', look: 'boy', place: 'तमिलनाडु', en: 'Tamil Nadu', likes: 'इडली सांभर', likesEn: 'idli sambhar' },
  { name: 'हंसा', look: 'girl', place: 'गुजरात', en: 'Gujarat', likes: 'ढोकला-खांडवी', likesEn: 'dhokla and khandvi' },
  { name: 'यास्मीन', look: 'girl', place: 'लक्षद्वीप', en: 'Lakshadweep', likes: 'कदलक्का मिठाई', likesEn: 'kadalakka, a sweet' },
] as const;

/** Languages two of the children speak (page 151), and गुरप्रीत's. */
export const LANGUAGES = [
  ['पूर्वा', 'मराठी'],
  ['वेंकट', 'तमिल'],
  ['गुरप्रीत', 'संकेत भाषा'],
] as const;

/** "Hello" in a few languages of India (our own list). */
export const GREETINGS = [
  ['नमस्ते', 'हिंदी', 'Hindi'],
  ['वणक्कम', 'तमिल', 'Tamil'],
  ['नमस्कार', 'मराठी', 'Marathi'],
  ['सत श्री अकाल', 'पंजाबी', 'Punjabi'],
  ['केम छो', 'गुजराती', 'Gujarati'],
] as const;

const G = 196;
const LOOKS: PersonLook[] = ['girl', 'boy', 'woman', 'adult', 'girl'];

/** A row of `n` people facing us, of different looks, `gap` apart. */
function row(d: Draw, n: number, gap: number, height: number, pose: 'stand' | 'armsOut' | 'wave', start = 0): number[] {
  const at = xs(n, gap);
  at.forEach((x, i) => front(d, { at: [x, G], pose, look: LOOKS[i % LOOKS.length] ?? 'boy', height, start: start + i * 0.2 }));
  return at;
}

/** A hand making a sign at `c`, with two short arcs to show it moving. */
function signing(d: Draw, c: Pt, size: number, start: number): void {
  glyph(d, hand, { at: c, size, start });
  d.path(arc([c[0], c[1] - size * 0.2], size * 1.5, -60, -20, 5), { role: 'accent', stroke: 2.5, at: start + 0.3 });
  d.path(arc([c[0], c[1] - size * 0.2], size * 1.5, 200, 240, 5), { role: 'accent', stroke: 2.5, at: start + 0.3 });
}

const states: Lesson = {
  id: 'c3-hindi-ch18-states',
  section: 'poem',
  title: b('Many states, one country', 'कई प्रदेश, एक देश'),
  steps: [
    step(
      'many',
      b('India has many प्रदेश (states). All of them together make one देश (country): भारत.', 'भारत में कई प्रदेश हैं। सब मिलकर एक देश बनाते हैं: भारत।'),
      d => {
        const spots: Pt[] = [[60, 40], [260, 40], [50, 200], [270, 200], [160, 210]];
        STATES.forEach((s, i) => {
          const at = spots[i] ?? [160, 120];
          card(d, at, 100, 32, hi(s), { size: 15, at: i * 0.3 });
          arrow(d, [at[0] + (160 - at[0]) * 0.3, at[1] + (120 - at[1]) * 0.3], [160 + (at[0] - 160) * 0.45, 120 + (at[1] - 120) * 0.45], { role: 'grid', stroke: 2, at: 1.6 + i * 0.1 });
        });
        card(d, [160, 120], 100, 46, hi('भारत'), { size: 24, mark: true, at: 2.4 });
      },
      ['state', 'country', 'india'],
    ),
    step(
      'together',
      b('We look different and live in different places, but we are all one: हम अनेक किंतु एक (we are many, yet one).', 'हमारे रूप-रंग अलग हैं, जगहें अलग हैं, पर हम सब एक हैं: हम अनेक किंतु एक।'),
      d => {
        row(d, 5, 56, 86, 'armsOut');
        glyph(d, flag, { at: [160, 90], size: 30, standing: true, start: 1.4 });
        ground(d);
      },
      ['different', 'together', 'india'],
      {
        question: b('What does हम अनेक किंतु एक mean?', 'हम अनेक किंतु एक का क्या अर्थ है?'),
        options: [b('we are many, yet one', 'हम बहुत हैं, फिर भी एक हैं'), b('we are all the same', 'हम सब एक जैसे दिखते हैं'), b('we each live alone', 'हम सब अकेले रहते हैं')],
        answer: 0,
        why: b('We are different in many ways, but we are one country.', 'हम कई तरह से अलग हैं, पर हमारा देश एक है।'),
      },
    ),
  ],
};

const dress: Lesson = {
  id: 'c3-hindi-ch18-dress',
  section: 'poem',
  title: b('Many kinds of dress', 'तरह-तरह की वेश-भूषा'),
  steps: [
    step(
      'kinds',
      b('People in India wear many kinds of वेश-भूषा (dress): a sari, a kurta, a cap, a turban, a long skirt.', 'भारत में लोग तरह-तरह की वेश-भूषा पहनते हैं: साड़ी, कुर्ता, टोपी, पगड़ी, घाघरा।'),
      d => {
        const at = row(d, 4, 70, 100, 'stand');
        at.forEach((x, i) => d.rect([x - 16, G - 64], [x + 16, G - 30], { role: i % 2 ? 'primary' : 'accent', stroke: 2, fill: i % 2 ? 'primary' : 'accent', at: 1 + i * 0.2 }));
        lab(d, [160, 40], b('dress', 'वेश-भूषा'), { size: 20, at: 2 });
        ground(d);
      },
      ['dress', 'different'],
    ),
    step(
      'meaning',
      b('भारतीय वेश एक does not mean that everyone dresses the same. It means: many kinds of dress, but we are all Indian.', 'भारतीय वेश एक का अर्थ यह नहीं कि सबका पहनावा एक है। अर्थ है: पहनावे अनेक, पर सब भारतीय एक।'),
      d => {
        card(d, [160, 60], 280, 40, b('many dresses, one India', 'पहनावे अनेक, भारत एक'), { size: 18, mark: true });
        tick(d, [304, 60], 12, { at: 0.5 });
        card(d, [160, 150], 280, 40, b('all wear one dress', 'सबका एक ही पहनावा'), { size: 18, at: 0.8 });
        cross(d, [304, 150], 10, { at: 1.2 });
      },
      ['dress', 'india', 'same'],
      {
        question: b('What does भारतीय वेश एक mean?', 'भारतीय वेश एक का अर्थ क्या है?'),
        options: [b('many dresses, but all Indian', 'पहनावे अनेक, पर सब भारतीय'), b('all Indians wear one dress', 'सब भारतीयों का एक पहनावा')],
        answer: 0,
        why: b('India has many kinds of dress, and all Indians are one.', 'भारत में अनेक वेश-भूषाएँ हैं, और सब भारतीय एक हैं।'),
      },
    ),
  ],
};

const languages: Lesson = {
  id: 'c3-hindi-ch18-languages',
  section: 'poem',
  title: b('So many languages', 'हज़ारों बोलियाँ'),
  steps: [
    step(
      'hello',
      b(`India has very many languages. Hello alone has many forms: ${GREETINGS.map(([g]) => g).join(', ')}.`, `भारत में बहुत सारी भाषाएँ हैं। नमस्ते के ही कई रूप हैं: ${GREETINGS.map(([g]) => g).join(', ')}।`),
      d => {
        const at = row(d, 5, 60, 70, 'wave');
        GREETINGS.forEach(([g], i) => {
          const x = at[i] ?? 160;
          bubble(d, [Math.min(Math.max(x, 54), 266), i % 2 === 0 ? 40 : 96], 104, 30, hi(g), [x, G - 74], { size: 14, at: 1 + i * 0.3 });
        });
        ground(d);
      },
      ['language', 'hello', 'namaste'],
    ),
    step(
      'thousand',
      b('In बोलियाँ हजार हैं, हजार does not mean exactly 1000. It means very, very many.', 'बोलियाँ हजार हैं में हजार का अर्थ ठीक 1000 नहीं, बल्कि बहुत सारी है।'),
      d => {
        lab(d, [80, 110], '1000', { size: 40 });
        cross(d, [80, 96], 34, { at: 0.6 });
        Array.from({ length: 9 }, (_, i): Pt => [190 + (i % 3) * 44, 50 + Math.floor(i / 3) * 50]).forEach((c, i) => d.rect([c[0] - 16, c[1] - 12], [c[0] + 16, c[1] + 12], { role: 'accent', stroke: 2, at: 0.9 + i * 0.1 }));
        tick(d, [234, 210], 14, { at: 2 });
        lab(d, [80, 210], b('very many', 'बहुत सारी'), { size: 18, at: 2.2 });
      },
      ['language', 'several - english'],
      {
        question: b('In बोलियाँ हजार हैं, what does हजार mean?', 'बोलियाँ हजार हैं में हजार का अर्थ क्या है?'),
        options: [b('very many', 'बहुत सारी'), b('exactly 1000', 'ठीक हज़ार')],
        answer: 0,
        why: b('The poet means there are a great many languages.', 'कवि कहना चाहते हैं कि भाषाएँ बहुत सारी हैं।'),
      },
    ),
  ],
};

const song: Lesson = {
  id: 'c3-hindi-ch18-song',
  section: 'poem',
  title: b('Many voices, one song', 'कंठ अनेक, गीत एक'),
  steps: [
    step(
      'voices',
      b('कंठ means the throat (गला). Each of us has our own voice and tune (राग).', 'कंठ यानी गला। हर किसी की अपनी आवाज़ और अपना राग है।'),
      d => {
        const at = row(d, 4, 70, 96, 'stand');
        at.forEach((x, i) => d.path(arc([x + 10, G - 82], 14 + i * 2, -50, 30, 5), { role: i % 2 ? 'primary' : 'accent', stroke: 3, at: 1 + i * 0.3 }));
        ground(d);
      },
      ['throat', 'voice'],
    ),
    step(
      'one',
      b('Many voices, many tunes, and yet we all join in one song: our songs and words for the country are one.', 'कंठ अनेक, राग अनेक, फिर भी हम सब मिलकर एक गीत गाते हैं।'),
      d => {
        const at = row(d, 4, 70, 96, 'armsOut');
        at.forEach((x, i) => arrow(d, [x, G - 104], [160 + (x - 160) * 0.3, 74], { role: 'grid', stroke: 2, at: 1 + i * 0.15 }));
        card(d, [160, 50], 140, 40, b('one song', 'एक गीत'), { size: 20, mark: true, at: 1.8 });
        ground(d);
      },
      ['sing', 'together', 'song'],
      {
        question: b('What does कंठ mean?', 'कंठ का अर्थ क्या है?'),
        options: [hi('गला'), hi('हाथ'), hi('पैर')],
        answer: 0,
        why: b('कंठ is the throat, where the voice comes from.', 'कंठ यानी गला, जहाँ से आवाज़ निकलती है।'),
      },
    ),
  ],
};

const march: Lesson = {
  id: 'c3-hindi-ch18-march',
  section: 'poem',
  title: b('Walking in step', 'मिलाकर कदम'),
  steps: [
    step(
      'land',
      b('Our land is one: it is our मातृभूमि (motherland), the land of our mothers and fathers before us.', 'हमारी धरती एक है: यह हमारी मातृभूमि है, हमारे पुरखों की पितृभूमि।'),
      d => {
        thing(d, 'mountain', { at: [60, G], size: 50 });
        thing(d, 'river', { at: [160, 170], size: 40, start: 0.3 });
        thing(d, 'tree', { at: [260, G], size: 50, start: 0.6 });
        thing(d, 'sun', { at: [270, 40], size: 20, start: 0.9 });
        lab(d, [160, 40], hi('मातृभूमि'), { size: 22, role: 'accent', at: 1.2 });
        ground(d);
      },
      ['land', 'mother', 'father'],
    ),
    step(
      'step',
      b('We all walk together, in step (मिला कदम), towards one goal.', 'हम सब कदम मिलाकर एक लक्ष्य की ओर चलते हैं।'),
      d => {
        glyph(d, flag, { at: [290, G], size: 26, standing: true });
        xs(4, 46, 130).forEach((x, i) =>
          person(d, { at: [x - 30, G], pose: 'walk', look: LOOKS[i] ?? 'boy', height: 90, start: 0.3 + i * 0.1, move: { at: 0.8, dur: 2.4, translate: [70, 0] } }),
        );
        lab(d, [140, 40], b('one goal', 'एक लक्ष्य'), { size: 20, at: 3.2 });
        ground(d);
      },
      ['walk', 'step', 'goal'],
      {
        question: b('In मिला कदम, who walks in step?', 'मिला कदम में कौन कदम मिलाकर चलते हैं?'),
        options: [b('all Indians, together', 'सब भारतीय, मिलकर'), b('only soldiers', 'केवल सैनिक'), b('only the poet', 'केवल कवि')],
        answer: 0,
        why: b('The poem says all of us walk together to one goal.', 'कविता कहती है कि हम सब मिलकर एक लक्ष्य की ओर चलते हैं।'),
      },
    ),
  ],
};

const rhymes: Lesson = {
  id: 'c3-hindi-ch18-rhymes',
  section: 'words',
  title: b('Words that end alike', 'समान ध्वनि वाले शब्द'),
  steps: [
    step(
      'poem',
      b(`Words in the poem that end alike: ${RHYMES.map(r => r.join(', ')).join('; ')}.`, `कविता के एक जैसे अंत वाले शब्द: ${RHYMES.map(r => r.join(', ')).join('; ')}।`),
      d => {
        RHYMES.forEach((r, i) => {
          const y = 36 + i * 54;
          r.forEach((w, j) => card(d, [70 + j * 100, y], 90, 40, hi(w), { size: 18, mark: j === 0, at: i * 0.6 + j * 0.2 }));
        });
      },
      ['rhyme', 'word'],
    ),
    step(
      'own',
      b(`Make your own: बोली, ${OWN_RHYMES['बोली'].join(', ')}; राग, ${OWN_RHYMES['राग'].join(', ')}.`, `अपने मन से: बोली, ${OWN_RHYMES['बोली'].join(', ')}; राग, ${OWN_RHYMES['राग'].join(', ')}।`),
      d => {
        card(d, [44, 60], 72, 40, hi('बोली'), { size: 18, mark: true });
        OWN_RHYMES['बोली'].forEach((w, i) => card(d, [114 + i * 59, 60], 54, 36, hi(w), { size: 16, at: 0.4 + i * 0.2 }));
        card(d, [44, 160], 72, 40, hi('राग'), { size: 18, mark: true, at: 1.4 });
        OWN_RHYMES['राग'].forEach((w, i) => card(d, [114 + i * 59, 160], 54, 36, hi(w), { size: 16, at: 1.8 + i * 0.2 }));
      },
      ['rhyme', 'word'],
      {
        question: b('Which word ends like राग?', 'कौन-सा शब्द राग जैसी ध्वनि पर खत्म होता है?'),
        options: [hi('बाग'), hi('बोली'), hi('देश')],
        answer: 0,
        why: b('राग and बाग both end in ाग.', 'राग और बाग, दोनों के अंत में ाग है।'),
      },
    ),
  ],
};

const bhoomi: Lesson = {
  id: 'c3-hindi-ch18-bhoomi',
  section: 'words',
  title: b('New words with भूमि', 'भूमि से नए शब्द'),
  steps: [
    step(
      'join',
      b(`भूमि means land. Join it to make new words: ${BHOOMI.map(([a, w]) => `${a} + भूमि = ${w}`).join(', ')}.`, `भूमि यानी धरती। जोड़कर नए शब्द बनाओ: ${BHOOMI.map(([a, w]) => `${a} + भूमि = ${w}`).join(', ')}।`),
      d => {
        BHOOMI.forEach(([a, w], i) => {
          const y = 34 + i * 54;
          card(d, [50, y], 70, 36, hi(a), { size: 18, at: i * 0.6 });
          lab(d, [98, y + 6], '+', { size: 20, at: i * 0.6 + 0.1 });
          card(d, [144, y], 70, 36, hi('भूमि'), { size: 18, at: i * 0.6 + 0.2 });
          lab(d, [190, y + 6], '=', { size: 20, at: i * 0.6 + 0.3 });
          lab(d, [254, y + 7], hi(w), { size: 20, role: 'accent', at: i * 0.6 + 0.4 });
        });
      },
      ['land', 'word'],
    ),
    step(
      'mean',
      b(BHOOMI.map(([, w, en]) => `${w}: ${en}`).join('; ') + '.', BHOOMI.map(([, w, , h]) => `${w}: ${h}`).join('; ') + '।'),
      d => {
        BHOOMI.forEach(([, w], i) => {
          const at: Pt = [i % 2 === 0 ? 80 : 240, i < 2 ? 50 : 150];
          card(d, at, 130, 36, hi(w), { size: 18, mark: i === 0, at: i * 0.5 });
        });
        glyph(d, flag, { at: [80, 110], size: 16, standing: true, start: 0.3 });
        thing(d, 'house', { at: [240, 222], size: 26, start: 1.8 });
      },
      ['land', 'mother', 'father'],
      {
        question: b('रण + भूमि = ?', 'रण + भूमि = ?'),
        options: [hi('रणभूमि'), hi('मातृभूमि'), hi('जन्मभूमि')],
        answer: 0,
        why: b('रणभूमि means a battlefield.', 'रणभूमि यानी युद्ध का मैदान।'),
      },
    ),
  ],
};

const meanings: Lesson = {
  id: 'c3-hindi-ch18-meanings',
  section: 'words',
  title: b('Word meanings', 'शब्दों के अर्थ'),
  steps: [
    step(
      'throat-dress',
      b('कंठ = गला (the throat). पहनावा = वेश-भूषा (the clothes we wear).', 'कंठ = गला। पहनावा = वेश-भूषा।'),
      d => {
        front(d, { at: [80, G], pose: 'stand', look: 'boy', height: 120 });
        arrow(d, [140, 90], [92, 96], { role: 'accent', stroke: 3, at: 0.5 });
        lab(d, [80, 228], b('कंठ = गला', 'कंठ = गला'), { size: 18, at: 0.8 });
        front(d, { at: [240, G], pose: 'stand', look: 'woman', height: 120, start: 1 });
        d.rect([224, G - 80], [256, G - 40], { role: 'primary', stroke: 2, fill: 'primary', at: 1.3 });
        lab(d, [240, 228], b('पहनावा = वेश-भूषा', 'पहनावा = वेश-भूषा'), { size: 16, at: 1.6 });
      },
      ['throat', 'neck', 'dress'],
    ),
    step(
      'kinds-front',
      b('विविध = कई प्रकार के (of many kinds). समक्ष = सामने (in front of).', 'विविध = कई प्रकार के। समक्ष = सामने।'),
      d => {
        d.circle([40, 70], 16, { role: 'ink', stroke: 2.5 });
        d.rect([70, 54], [102, 86], { role: 'primary', stroke: 2.5, at: 0.2 });
        d.poly([[130, 86], [146, 54], [162, 86]], { role: 'accent', stroke: 2.5, at: 0.4 });
        lab(d, [100, 130], b('विविध', 'विविध'), { size: 18, at: 0.6 });
        person(d, { at: [200, G], pose: 'stand', look: 'girl', height: 90, start: 1 });
        thing(d, 'tree', { at: [280, G], size: 50, start: 1.2 });
        arrow(d, [216, G - 60], [254, G - 60], { role: 'accent', stroke: 2.5, at: 1.5 });
        lab(d, [240, 60], b('समक्ष', 'समक्ष'), { size: 18, at: 1.6 });
        ground(d);
      },
      ['different', 'visible'],
      {
        question: b('What does समक्ष mean?', 'समक्ष का अर्थ क्या है?'),
        options: [hi('सामने'), hi('पीछे'), hi('ऊपर')],
        answer: 0,
        why: b('समक्ष means in front of.', 'समक्ष यानी सामने।'),
      },
    ),
  ],
};

/** A friend standing at `x`, with the name above and the place below. */
function friend(d: Draw, i: number, x: number, start: number): void {
  const f = FRIENDS[i];
  if (!f) {
    return;
  }
  front(d, { at: [x, G], pose: 'stand', look: f.look, height: 90, start });
  lab(d, [x, 84], hi(f.name), { size: 18, at: start + 0.2 });
  lab(d, [x, 222], hi(f.place), { size: 15, role: 'accent', at: start + 0.3 });
}

const friends: Lesson = {
  id: 'c3-hindi-ch18-friends',
  section: 'friends',
  title: b('Friends from many states', 'अलग-अलग प्रदेशों के मित्र'),
  steps: [
    step(
      'athoibi',
      b(`${FRIENDS[0].name} lives in ${FRIENDS[0].en}. She likes to eat ${FRIENDS[0].likesEn}.`, `${FRIENDS[0].name} ${FRIENDS[0].place} में रहती है। उसे खाने में ${FRIENDS[0].likes} पसंद है।`),
      d => {
        friend(d, 0, 110, 0);
        thing(d, 'bowl', { at: [220, 160], size: 30, start: 0.8 });
        lab(d, [220, 120], hi(FRIENDS[0].likes), { size: 16, at: 1 });
        ground(d);
      },
      ['manipur', 'food', 'favourite'],
    ),
    step(
      'purva-venkat',
      b(`${FRIENDS[2].name} (${FRIENDS[2].en}) speaks Marathi and likes ${FRIENDS[2].likesEn}. ${FRIENDS[3].name} (${FRIENDS[3].en}) speaks Tamil and likes ${FRIENDS[3].likesEn}.`, `${FRIENDS[2].name} (${FRIENDS[2].place}) मराठी बोलती है, उसे ${FRIENDS[2].likes} पसंद है। ${FRIENDS[3].name} (${FRIENDS[3].place}) तमिल बोलता है, उसे ${FRIENDS[3].likes}।`),
      d => {
        friend(d, 2, 60, 0);
        glyph(d, roti, { at: [130, 150], size: 22, start: 0.6 });
        friend(d, 3, 200, 1);
        glyph(d, idli, { at: [275, 150], size: 30, start: 1.6 });
        ground(d);
      },
      ['maharashtra', 'tamil nadu', 'marathi'],
    ),
    step(
      'hansa-yasmin',
      b(`${FRIENDS[4].name} (${FRIENDS[4].en}) loves the garba-dandiya dance and ${FRIENDS[4].likesEn}. ${FRIENDS[5].name} (${FRIENDS[5].en}) loves ${FRIENDS[5].likesEn}.`, `${FRIENDS[4].name} (${FRIENDS[4].place}) को गरबा-डांडिया और ${FRIENDS[4].likes} पसंद है। ${FRIENDS[5].name} (${FRIENDS[5].place}) को ${FRIENDS[5].likes}।`),
      d => {
        friend(d, 4, 60, 0);
        glyph(d, dandiya, { at: [130, 110], size: 18, start: 0.5 });
        glyph(d, dhokla, { at: [130, 170], size: 22, start: 0.7 });
        friend(d, 5, 210, 1);
        d.path(arc([280, 172], 30, 0, 360, 16, 8), { role: 'ink', stroke: 2.5, at: 1.6 });
        ([[268, 162], [290, 162], [279, 150]] as Pt[]).forEach(c => d.circle(c, 9, { role: 'accent', stroke: 2, fill: 'accent', at: 1.8 }));
        ground(d);
      },
      ['gujarat', 'dance', 'sweet'],
      {
        question: b(`Which dance does ${FRIENDS[4].name} love?`, `${FRIENDS[4].name} को कौन-सा नृत्य पसंद है?`),
        options: [hi('गरबा-डांडिया'), hi('भांगड़ा'), hi('कथक')],
        answer: 0,
        why: b(`${FRIENDS[4].name} is from Gujarat, the home of garba-dandiya.`, `${FRIENDS[4].name} गुजरात की है, उसे गरबा-डांडिया पसंद है।`),
      },
    ),
  ],
};

const sign: Lesson = {
  id: 'c3-hindi-ch18-sign',
  section: 'friends',
  title: b('Gurpreet talks in signs', 'गुरप्रीत की संकेत भाषा'),
  steps: [
    step(
      'signs',
      b(`${FRIENDS[1].name} lives in ${FRIENDS[1].en}. He does not talk with his voice: he talks in संकेत भाषा (sign language), with his hands.`, `${FRIENDS[1].name} ${FRIENDS[1].place} में रहता है। वह बोल नहीं सकता: वह हाथों से, संकेत भाषा में बात करता है।`),
      d => {
        friend(d, 1, 110, 0);
        signing(d, [150, 120], 14, 0.8);
        signing(d, [70, 130], 12, 1.2);
        card(d, [240, 60], 130, 36, hi('संकेत भाषा'), { size: 18, mark: true, at: 1.6 });
        ground(d);
      },
      ['sign language', 'hand', 'punjab'],
    ),
    step(
      'food',
      b(`He likes to eat ${FRIENDS[1].likesEn}. Sign language is a full language, just like Hindi or Tamil.`, `उसे खाने में ${FRIENDS[1].likes} पसंद है। संकेत भाषा भी हिंदी या तमिल जैसी पूरी भाषा है।`),
      d => {
        glyph(d, roti, { at: [90, 110], size: 40 });
        thing(d, 'bowl', { at: [210, 120], size: 40, start: 0.5 });
        [190, 210, 230].forEach((x, i) => d.circle([x, 112 + (i % 2) * 6], 9, { role: 'primary', stroke: 2, fill: 'primary', at: 0.8 }));
        lab(d, [90, 190], b('maize roti', 'मक्के की रोटी'), { size: 16, at: 0.3 });
        lab(d, [210, 190], b('mustard greens', 'सरसों का साग'), { size: 16, at: 0.8 });
      },
      ['bread', 'food', 'like'],
      {
        question: b(`How does ${FRIENDS[1].name} talk?`, `${FRIENDS[1].name} कैसे बात करता है?`),
        options: [b('in sign language', 'संकेत भाषा में'), b('in Tamil', 'तमिल में'), b('only by writing', 'केवल लिखकर')],
        answer: 0,
        why: b('He talks with his hands, in sign language.', 'वह हाथों से, संकेत भाषा में बात करता है।'),
      },
    ),
  ],
};

const garlandLesson: Lesson = {
  id: 'c3-hindi-ch18-garland',
  section: 'friends',
  title: b('One garland, one sea', 'एक माला, एक सागर'),
  steps: [
    step(
      'flowers',
      b('Many kinds of flowers, on one thread, make one माला (garland). We too are many, but one.', 'तरह-तरह के फूल एक धागे में पिरोकर एक माला बनती है। हम भी अनेक हैं, पर एक हैं।'),
      d => {
        glyph(d, garland, { at: [160, 120], size: 90, start: 0.6 });
        [40, 280].forEach((x, i) => thing(d, 'flower', { at: [x, 210], size: 22, start: i * 0.2 }));
      },
      ['flower', 'garland'],
    ),
    step(
      'rivers',
      b('Many rivers, like गंगा, यमुना and कावेरी, all flow into one सागर (sea).', 'गंगा, यमुना, कावेरी जैसी कई नदियाँ एक सागर में जाकर मिलती हैं।'),
      d => {
        [40, 120, 200].forEach((y, i) => d.path([[20, y], [90, y + (120 - y) * 0.4], [170, 120 + (y - 120) * 0.2], [220, 120]], { role: 'primary', stroke: 4, at: i * 0.4 }));
        d.rect([220, 30], [306, 210], { role: 'primary', stroke: 2.5, fill: 'primary', at: 1.4 });
        lab(d, [263, 124], hi('सागर'), { size: 18, at: 1.8 });
        (['गंगा', 'यमुना', 'कावेरी'] as const).forEach((r, i) => lab(d, [60, [28, 108, 228][i] ?? 120], hi(r), { size: 15, at: i * 0.4 + 0.2 }));
      },
      ['river', 'sea'],
      {
        question: b('Many flowers on one thread make a ...?', 'कई फूल एक धागे में पिरोकर क्या बनता है?'),
        options: [hi('माला'), hi('पेड़'), hi('बाग')],
        answer: 0,
        why: b('Different flowers, one garland: many, yet one.', 'अलग-अलग फूल, एक माला: अनेक, फिर भी एक।'),
      },
    ),
  ],
};

export const CHAPTER_18: Chapter = {
  klass: 3,
  subject: 'hindi',
  number: 18,
  topicId: 'class3.hindi.18',
  title: chapterTitle(3, 'hindi', 18),
  sections: [
    { id: 'poem', title: b('The poem: many, yet one', 'कविता: अनेक, फिर भी एक'), ref: '18' },
    { id: 'words', title: b('Word play', 'शब्दों का खेल'), ref: '18' },
    { id: 'friends', title: b('Read and know', 'पढ़िए और जानिए'), ref: '18' },
  ],
  lessons: [states, dress, languages, song, march, rhymes, bhoomi, meanings, friends, sign, garlandLesson],
};
