/**
 * Picture lessons for Class 3 Arts, chapter 8: Travel Around (चलो घूमें). Book: Bansuri – I, cebu108.pdf / chbu108.pdf.
 * Lesson ids start with `c3-arts-ch8-`. Test: __tests__/lineart/class3/arts/chapter8.test.ts.
 *
 * Book order: Activity 1 a song in a new language (from elders); Activity 2 dynamics (a hide-and-find game: louder
 * when the finder is near, softer when far); Activity 3 an Odia bullock-cart folk song in a four-beat cycle; Activity 4
 * rhythm syllables (ek do teen char, konnakol, Hindustani bols); Activities 5-7 songs in Kashmiri (a bumblebee),
 * Konkani (a rat and a cat) and Tamil (a little bird).
 *
 * Adaptations for Deaf and hard-of-hearing learners: songs are given only as their meaning in our own words, with a
 * picture of what they describe. Dynamics become big and small: in the finding game the group makes big claps when
 * the finder is near and small claps when far, so loud and soft are seen. Konnakol (rhythm said with the voice) is
 * explained, then done by tapping syllable boxes or with sticks. The child is never asked to listen or sing.
 */
import { animal, front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { chips, matraRow } from '@/lineart/gen/arts/ch6to10-music';
import { arrow, ask, bee, bodyBeat, cap, cart, flower, label, mouse, vibes } from '@/lineart/gen/class3/arts/ch1to10-kit';
import { chapterTitle } from '@/lineart/lessons/subjects';
import { step, type Chapter, type Lesson, type Section } from '@/lineart/lessons/types';
import type { Pt } from '@/lineart/scene';

// ---------------------------------------------------------------------------------------------------
// Facts, used by the pictures, the checks, the games and the test.

/** The chapter's songs: language, where it is spoken, and what the song is about. */
export const SONGS = [
  { language: cap('Odia', 'ओड़िया'), place: cap('Odisha', 'ओडिशा'), about: cap('A bullock cart going to the village', 'गाँव जाती बैलगाड़ी') },
  { language: cap('Kashmiri', 'कश्मीरी'), place: cap('Kashmir', 'कश्मीर'), about: cap('A black bumblebee at a celebration', 'उत्सव में आया काला भौंरा') },
  { language: cap('Konkani', 'कोंकणी'), place: cap('Goa', 'गोवा'), about: cap('A rat told to keep away from a cat', 'बिल्ली से दूर रहने की सीख पाता चूहा') },
  { language: cap('Tamil', 'तमिल'), place: cap('Tamil Nadu', 'तमिलनाडु'), about: cap('A little bird flying across the sky', 'आकाश में उड़ती छोटी चिड़िया') },
] as const;

/** Activity 4: counting syllables and rhythm syllables, four to a cycle. */
export const SYLLABLES = {
  count: { en: ['ek', 'do', 'teen', 'char'], hi: ['एक', 'दो', 'तीन', 'चार'] },
  konnakol: { en: ['tha', 'dhi', 'dhom', 'num'], hi: ['त', 'धि', 'धोम', 'नम'] },
  hindustani: { en: ['dha', 'dha', 'te', 'te'], hi: ['धा', 'धा', 'ते', 'टे'] },
} as const;

/** The Odia song keeps a cycle of this many beats. */
export const ODIA_CYCLE = 4;

const SECTIONS: Section[] = [
  { id: 'languages', title: cap('Songs in many languages', 'अनेक भाषाओं में गीत'), ref: '8' },
  { id: 'dynamics', title: cap('Big and small: dynamics', 'बड़ा और छोटा: गतिशीलता'), ref: '8' },
  { id: 'rhythm', title: cap('Rhythm syllables', 'लय के बोल'), ref: '8' },
  { id: 'songs', title: cap('Songs from across India', 'भारत भर के गीत'), ref: '8' },
];

/** Syllable labels under matra cells, Roman for English and Devanagari for Hindi. */
function sylLabels(d: Parameters<typeof label>[0], cell: (i: number) => Pt, en: readonly string[], hi: readonly string[], at: number): void {
  en.forEach((t, i) => label(d, [cell(i)[0], cell(i)[1] + 36], cap(t, hi[i] ?? t), { at: at + i * 0.2, size: 14, role: 'primary' }));
}

// ---------------------------------------------------------------------------------------------------
// Songs in many languages (Activity 1)

const languages: Lesson = {
  id: 'c3-arts-ch8-languages',
  section: 'languages',
  title: cap('Many languages, many songs', 'अनेक भाषाएँ, अनेक गीत'),
  steps: [
    step(
      'many',
      cap('People in India speak many languages. This chapter has songs in Odia, Kashmiri, Konkani and Tamil.', 'भारत में लोग अनेक भाषाएँ बोलते हैं। इस अध्याय में ओड़िया, कश्मीरी, कोंकणी और तमिल के गीत हैं।'),
      d => {
        chips(d, SONGS.map(s => s.language), { y: 50, x0: 20, x1: 300, h: 34, start: 0.2 });
        chips(d, SONGS.map(s => s.place), { y: 140, x0: 10, x1: 310, h: 34, start: 1.6, size: 12 });
        [57, 128, 199, 270].forEach((x, i) => arrow(d, [x, 90], [x, 134], { at: 1.4 + i * 0.1, role: 'grid' }));
      },
      ['language', 'india', 'state', 'map'],
      ask(
        cap('Where is Konkani spoken?', 'कोंकणी कहाँ बोली जाती है?'),
        SONGS[2].place,
        [SONGS[0].place, SONGS[3].place],
        cap('The Konkani song in this chapter is a folk song from Goa.', 'इस अध्याय का कोंकणी गीत गोवा का लोकगीत है।'),
        1,
      ),
    ),
    step(
      'elders',
      cap('Ask a grandparent or an elder for a song from your home. Ask them to tell you what it means, then draw it.', 'दादा-दादी या किसी बड़े से अपने घर का कोई गीत पूछो। उनसे उसका अर्थ जानो, फिर उसका चित्र बनाओ।'),
      d => {
        ground(d);
        front(d, { at: [80, 196], look: 'adult', pose: 'wave', height: 120, start: 0.2 });
        front(d, { at: [160, 196], look: 'girl', pose: 'stand', height: 90, start: 0.8 });
        d.rect([210, 60], [300, 140], { stroke: 2.5, at: 1.4 });
        thing(d, 'sun', { at: [240, 86], size: 12, start: 1.8 });
        flower(d, [274, 112], 14, 6, { at: 2 });
        thing(d, 'pencil', { at: [256, 170], size: 18, rotate: -45, start: 2.2 });
      },
      ['grandmother', 'grandfather', 'language', 'draw'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Dynamics: big and small (Activity 2)

const dynamics: Lesson = {
  id: 'c3-arts-ch8-dynamics',
  section: 'dynamics',
  title: cap('The finding game: big and small', 'खोजने का खेल: बड़ा और छोटा'),
  steps: [
    step(
      'hide',
      cap('One child waits outside. The class hides a water bottle or a duster somewhere in the room.', 'एक बच्चा बाहर रुकता है। कक्षा कमरे में कहीं पानी की बोतल या डस्टर छिपा देती है।'),
      d => {
        ground(d);
        d.path([[20, 196], [20, 60], [70, 60], [70, 196]], { stroke: 3, at: 0.2 });
        front(d, { at: [45, 196], look: 'boy', pose: 'stand', height: 90, start: 0.4 });
        thing(d, 'table', { at: [210, 176], size: 40, start: 1 });
        thing(d, 'bottle', { at: [250, 186], size: 16, start: 1.6 });
        arrow(d, [280, 120], [256, 166], { at: 2, role: 'accent' });
      },
      ['bottle', 'game', 'find'],
    ),
    step(
      'near',
      cap('When the finder comes near the bottle, everyone claps big and strong, with wide arms. Big claps mean near.', 'जब खोजने वाला बोतल के पास आता है, सब बाँहें फैलाकर बड़ी और ज़ोरदार ताली बजाते हैं। बड़ी ताली यानी पास।'),
      d => {
        ground(d);
        thing(d, 'bottle', { at: [270, 186], size: 16, start: 0.2 });
        person(d, { at: [230, 196], look: 'boy', pose: 'walk', height: 90, start: 0.4 });
        bodyBeat(d, 'clap', [90, 110], 140, { at: 1 });
        vibes(d, [90, 90], 56, { at: 1.6 });
        label(d, [90, 220], cap('Near: big', 'पास: बड़ा'), { at: 1.8 });
      },
      ['big', 'loud', 'hand'],
      ask(
        cap('The finder is very close. How should the class clap?', 'खोजने वाला बहुत पास है। कक्षा कैसे ताली बजाए?'),
        cap('Big and strong', 'बड़ी और ज़ोरदार'),
        [cap('Small and gentle', 'छोटी और धीमी'), cap('Not at all', 'बिल्कुल नहीं')],
        cap('Big claps tell the finder they are near.', 'बड़ी तालियाँ बताती हैं कि खोजने वाला पास है।'),
        0,
      ),
    ),
    step(
      'far',
      cap('When the finder walks away, clap small and gentle. In music this change, loud and soft, is called dynamics.', 'जब खोजने वाला दूर जाए, तो छोटी और धीमी ताली बजाओ। संगीत में ज़ोर और धीमेपन के इस बदलाव को गतिशीलता कहते हैं।'),
      d => {
        ground(d);
        thing(d, 'bottle', { at: [290, 186], size: 16, start: 0.2 });
        front(d, { at: [40, 196], look: 'boy', pose: 'stand', height: 90, start: 0.4 });
        bodyBeat(d, 'clap', [180, 130], 60, { at: 1 });
        label(d, [180, 220], cap('Far: small', 'दूर: छोटा'), { at: 1.6 });
      },
      ['far', 'small', 'soft'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Rhythm syllables (Activity 4) and the Odia four-beat cycle (Activity 3)

const syllables: Lesson = {
  id: 'c3-arts-ch8-syllables',
  section: 'rhythm',
  title: cap('Counting rhythm in four', 'चार में लय गिनना'),
  steps: [
    step(
      'count',
      cap('Count a steady four: ek, do, teen, char. Tap one box for each beat, then start again at ek.', 'एक-सी चार गिनो: एक, दो, तीन, चार। हर मात्रा पर एक खाना छुओ, फिर एक से दोबारा शुरू करो।'),
      d => {
        const { cell } = matraRow(d, { n: 4, y: 80, marks: { 1: 'X' }, x0: 40, x1: 280, start: 0.2 });
        sylLabels(d, cell, SYLLABLES.count.en, SYLLABLES.count.hi, 1);
        arrow(d, [270, 180], [50, 180], { at: 2, role: 'grid' });
      },
      ['four', 'beat', 'number'],
    ),
    step(
      'konnakol',
      cap('In konnakol, from South India, rhythm is spoken with syllables like tha dhi dhom num. We tap them on boxes or with sticks.', 'दक्षिण भारत के कोन्नकोल में लय को त धि धोम नम जैसे बोलों से बोला जाता है। हम इन्हें खानों पर या डंडियों से थपथपाते हैं।'),
      d => {
        const { cell } = matraRow(d, { n: 4, y: 70, marks: { 1: 'X' }, x0: 40, x1: 280, start: 0.2 });
        sylLabels(d, cell, SYLLABLES.konnakol.en, SYLLABLES.konnakol.hi, 1);
        d.line([110, 210], [150, 160], { stroke: 4, at: 2 });
        d.line([210, 210], [170, 160], { stroke: 4, at: 2.1 });
        vibes(d, [160, 160], 20, { at: 2.4 });
      },
      ['stick', 'rhythm', 'tamil'],
      ask(
        cap('What is konnakol?', 'कोन्नकोल क्या है?'),
        cap('Rhythm made with spoken syllables', 'बोले गए बोलों से बनी लय'),
        [cap('A kind of drum', 'एक तरह का ढोल'), cap('A dance with sticks', 'डंडियों वाला नृत्य')],
        cap('Konnakol uses syllables such as tha dhi dhom num to make rhythm.', 'कोन्नकोल में त धि धोम नम जैसे बोलों से लय बनती है।'),
        2,
      ),
    ),
    step(
      'hindustani',
      cap('In the Hindustani style of the North we can count four with dha dha te te. Try it with claps or dandia sticks.', 'उत्तर की हिंदुस्तानी शैली में चार को धा धा ते टे से गिन सकते हैं। इसे तालियों या डांडिया की डंडियों से करो।'),
      d => {
        const { cell } = matraRow(d, { n: 4, y: 80, marks: { 1: 'X' }, x0: 40, x1: 280, start: 0.2 });
        sylLabels(d, cell, SYLLABLES.hindustani.en, SYLLABLES.hindustani.hi, 1);
        bodyBeat(d, 'clap', [160, 190], 50, { at: 2 });
      },
      ['rhythm', 'stick', 'beat'],
    ),
  ],
};

// ---------------------------------------------------------------------------------------------------
// Songs from across India (Activities 3, 5, 6, 7): meanings in our own words

const odia: Lesson = {
  id: 'c3-arts-ch8-odia-song',
  section: 'songs',
  title: cap('The Odia bullock-cart song', 'ओड़िया बैलगाड़ी गीत'),
  steps: [
    step(
      'cart',
      cap('In this Odia folk song, a bullock cart rolls slowly and happily towards a lovely village.', 'इस ओड़िया लोकगीत में एक बैलगाड़ी धीरे-धीरे, खुशी से एक सुंदर गाँव की ओर जा रही है।'),
      d => {
        ground(d);
        cart(d, [110, 196], 110, { at: 0.2 });
        animal(d, 'cow', { at: [236, 196], scale: 1.2 });
        thing(d, 'house', { at: [292, 170], size: 24, start: 1.6 });
      },
      ['village', 'journey', 'slow'],
    ),
    step(
      'journey',
      cap('On the way there are hills on one side and a river on the other. Birds, flowers, and children dancing under a mango tree.', 'रास्ते में एक ओर पहाड़ हैं, दूसरी ओर नदी। चिड़ियाँ, फूल, और आम के पेड़ के नीचे नाचते बच्चे।'),
      d => {
        d.path([[10, 110], [50, 50], [80, 90], [110, 60], [150, 110]], { stroke: 3, at: 0.2 });
        d.path([[180, 30], [210, 46], [240, 38], [270, 54], [310, 46]], { role: 'primary', stroke: 3, at: 0.6 });
        d.path([[180, 46], [210, 62], [240, 54], [270, 70], [310, 62]], { role: 'primary', stroke: 3, at: 0.6 });
        animal(d, 'bird', { at: [120, 150], scale: 0.9 });
        flower(d, [40, 170], 14, 5, { at: 1.2 });
        thing(d, 'tree', { at: [200, 160], size: 36, start: 1.4 });
        front(d, { at: [250, 216], look: 'girl', pose: 'armsUp', height: 60, start: 1.8 });
        front(d, { at: [290, 216], look: 'boy', pose: 'star', height: 60, start: 2 });
      },
      ['mountain', 'river', 'mango', 'dance'],
      ask(
        cap('Where is the bullock cart going?', 'बैलगाड़ी कहाँ जा रही है?'),
        cap('To a lovely village', 'एक सुंदर गाँव की ओर'),
        [cap('To a big city', 'बड़े शहर की ओर'), cap('Into the sea', 'समुद्र में')],
        cap('The song is about a happy ride home to the village.', 'गीत गाँव की ओर खुशी भरी यात्रा के बारे में है।'),
        0,
      ),
    ),
    step(
      'cycle',
      cap(`The song keeps a cycle of ${ODIA_CYCLE} beats. Clap or twirl on beat 1 of every cycle.`, `यह गीत ${ODIA_CYCLE} मात्राओं के चक्र में चलता है। हर चक्र की मात्रा 1 पर ताली बजाओ या घूमो।`),
      d => {
        matraRow(d, { n: ODIA_CYCLE * 2, y: 70, marks: { 1: 'X', 5: 'X' }, cuts: [5], shade: [1, 5], start: 0.2 });
        ground(d);
        front(d, { at: [60, 196], look: 'girl', pose: 'clap', height: 80, start: 1.4 });
        front(d, { at: [190, 196], look: 'girl', pose: 'clap', height: 80, start: 1.8 });
      },
      ['four', 'beat', 'cycle'],
    ),
  ],
};

const more: Lesson = {
  id: 'c3-arts-ch8-more-songs',
  section: 'songs',
  title: cap('A bee, a rat and a little bird', 'भौंरा, चूहा और छोटी चिड़िया'),
  steps: [
    step(
      'bumbro',
      cap('“Bumbro Bumbro” is a song from Kashmir about a black bumblebee that joins a celebration. Add body percussion to it!', '“बुम्ब्रो बुम्ब्रो” कश्मीर का गीत है, एक काले भौंरे के बारे में जो उत्सव में आ जाता है। इसमें शरीर की थाप जोड़ो!'),
      d => {
        glyph(d, bee, { at: [100, 90], size: 50, start: 0.2 });
        d.path([[150, 100], [180, 80], [210, 110], [240, 70]], { role: 'grid', stroke: 2, dash: true, at: 0.8 });
        [250, 290].forEach((x, i) => flower(d, [x, 60], 16, 6, { at: 1.2 + i * 0.3 }));
        bodyBeat(d, 'clap', [100, 190], 46, { at: 1.8 });
        bodyBeat(d, 'snap', [170, 190], 46, { at: 2.1 });
        bodyBeat(d, 'stomp', [240, 190], 46, { at: 2.4 });
      },
      ['flower', 'fly', 'hand'],
      ask(
        cap('What is the Kashmiri song about?', 'कश्मीरी गीत किसके बारे में है?'),
        SONGS[1].about,
        [SONGS[2].about, SONGS[0].about],
        cap('The bumblebee comes to join a celebration.', 'भौंरा एक उत्सव में शामिल होने आता है।'),
        1,
      ),
    ),
    step(
      'rat',
      cap('A Konkani folk song from Goa gives a rat a warning: the cat is not a friend, so keep your distance!', 'गोवा का एक कोंकणी लोकगीत चूहे को सावधान करता है: बिल्ली दोस्त नहीं है, उससे दूर रहो!'),
      d => {
        ground(d);
        glyph(d, mouse, { at: [80, 180], size: 30, start: 0.2 });
        animal(d, 'cat', { at: [250, 196], scale: 1.3 });
        arrow(d, [110, 160], [50, 160], { at: 1.2, role: 'accent' });
        label(d, [160, 60], cap('Keep away!', 'दूर रहो!'), { at: 1.6, size: 16 });
      },
      ['mouse', 'cat', 'goa', 'far'],
    ),
    step(
      'bird',
      cap('A Tamil song praises a pretty little bird. It flies fast across the sky, eats grain in the fields and whistles from rooftops.', 'एक तमिल गीत सुंदर छोटी चिड़िया की प्रशंसा करता है। वह आकाश में तेज़ उड़ती, खेतों में दाना खाती और छत से सीटी बजाती है।'),
      d => {
        animal(d, 'bird', { at: [70, 60], scale: 1.4 });
        arrow(d, [100, 60], [150, 50], { at: 0.6, role: 'grid' });
        thing(d, 'house', { at: [240, 150], size: 46, start: 1 });
        animal(d, 'bird', { at: [240, 82], scale: 1 });
        [40, 60, 80, 100, 120].forEach((x, i) => d.line([x, 200], [x + 4, 176], { role: 'primary', stroke: 2, at: 1.6 + i * 0.1 }));
      },
      ['sky', 'fly', 'grain', 'roof'],
    ),
  ],
};

export const CHAPTER_8: Chapter = {
  klass: 3,
  subject: 'arts',
  number: 8,
  topicId: 'class3.arts.8',
  title: chapterTitle(3, 'arts', 8),
  sections: SECTIONS,
  lessons: [languages, dynamics, syllables, odia, more],
};
