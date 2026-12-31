/**
 * Chapter games for Class 3 Arts, chapter 11: Let us Dance (आइए, नृत्य करें). Book: Bansuri – I, cebu111.pdf / chbu111.pdf.
 * Game ids start with `c3-arts-ch11-`. Test: __tests__/chapterGames/class3/arts/ch11.test.ts.
 * The games test the word DANCE, the parts of the foot, reading a four-beat line (taps and claps), the hand
 * shapes, the guess-the-action pictures and moving together. Beats are always seen or felt, never heard.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { beatLine, HAND_NAME, handShape, type BeatCell, type HandShape } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { BEAT_PATTERNS, BEATS_PER_ROUND, DANCE_LETTERS, HAND_SHAPES } from '@/lineart/lessons/class3/arts/ch11';
import type { Bi } from '@/lineart/scene';

/** A row of BEAT_PATTERNS. */
type Row = 0 | 1 | 2 | 3;

/** An item of a list, wrapping round. */
const pick = <T,>(a: readonly T[], i: number): T => a[((i % a.length) + a.length) % a.length] as T;

/** What you do on a beat, as an answer. */
const doOn = (c: BeatCell): Bi => (c === 'L' ? bi('Tap the left foot', 'बाएँ पैर से थाप') : c === 'R' ? bi('Tap the right foot', 'दाएँ पैर से थाप') : bi('Clap', 'ताली बजाओ'));

/** The beat line of a pattern, as a quiz picture. */
const lineScene = (row: Row) => picture(d => beatLine(d, BEAT_PATTERNS[row], 60, 260, 140, { repeat: true, s: 14 }));

/** Beat numbers (1-based) where `cell` falls in a pattern, written "Beats 1 and 2". */
const beatsOf = (row: Row, cell: BeatCell): number[] => BEAT_PATTERNS[row].flatMap((c, i) => (c === cell ? [i + 1] : []));
const beatsText = (b: number[]): Bi => bi(`Beats ${b.join(' and ')}`, `ताल ${b.join(' और ')}`);

const HAND_WHY: Record<HandShape, Bi> = {
  flower: bi('The fingers open wide, like the petals of a flower.', 'उँगलियाँ फूल की पंखुड़ियों की तरह खुली हैं।'),
  snake: bi('The joined fingers bend forward, like a snake’s hood.', 'जुड़ी उँगलियाँ साँप के फन की तरह आगे झुकी हैं।'),
  bird: bi('Two hands cross at the wrists and open like wings.', 'दो हाथ कलाई पर मिलकर पंखों की तरह खुलते हैं।'),
  fish: bi('One flat hand lies on the other. The thumbs are the fins.', 'एक हथेली दूसरी पर है। अँगूठे मछली के पंख हैं।'),
  parrot: bi('The first finger bends like a parrot’s beak.', 'पहली उँगली तोते की चोंच की तरह मुड़ी है।'),
  deer: bi('Two fingers stand up like an animal’s ears.', 'दो उँगलियाँ पशु के कानों की तरह खड़ी हैं।'),
};

/** Taps before the first clap in a pattern. */
const tapsBeforeClap = (row: Row): number => BEAT_PATTERNS[row].indexOf('clap');
const ORDER_WORDS: Record<BeatCell, Bi> = {
  L: bi('Tap the left foot', 'बाएँ पैर से थाप'),
  R: bi('Tap the right foot', 'दाएँ पैर से थाप'),
  clap: bi('Clap', 'ताली'),
  hand: bi('Raise a hand', 'हाथ उठाओ'),
  dot: bi('Beat', 'ताल'),
};
/** A pattern as order cards; a repeated clap becomes "Clap again" so no two cards read the same. */
const orderCards = (row: Row): Bi[] => {
  let claps = 0;
  return BEAT_PATTERNS[row].map(c => {
    if (c !== 'clap') return ORDER_WORDS[c];
    claps += 1;
    return claps === 1 ? ORDER_WORDS.clap : bi('Clap again', 'फिर से ताली');
  });
};

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 11,
  topicId: 'class3.arts.11',
  games: [
    {
      id: 'c3-arts-ch11-hand-quiz',
      kind: 'quiz',
      title: bi('Name the hand shape', 'हस्त मुद्रा पहचानो'),
      intro: bi('Look at the hands in each picture. Choose what they show.', 'हर चित्र में हाथ देखो। चुनो कि वे क्या दिखाते हैं।'),
      rounds: HAND_SHAPES.map((kind, i) => {
        const wrong = [pick(HAND_SHAPES, i + 1), pick(HAND_SHAPES, i + 3)].map(k => HAND_NAME[k]);
        const pos = i % 3;
        const options = [...wrong.slice(0, pos), HAND_NAME[kind], ...wrong.slice(pos)];
        return {
          question: bi('What does this hand shape show?', 'यह हस्त मुद्रा क्या दिखाती है?'),
          options,
          answer: pos,
          why: HAND_WHY[kind],
          scene: picture(d => handShape(d, kind, [160, 110], 60)),
        };
      }),
    },
    {
      id: 'c3-arts-ch11-beat-quiz',
      kind: 'quiz',
      title: bi('Read the beat line', 'ताल की रेखा पढ़ो'),
      intro: bi('Each dot is one beat. The picture above it shows what to do.', 'हर बिंदु एक ताल है। उसके ऊपर का चित्र बताता है कि क्या करना है।'),
      rounds: [
        {
          question: bi('What do you do on beat 2?', 'ताल 2 पर क्या करोगे?'),
          options: [doOn('L'), doOn(BEAT_PATTERNS[0][1]), doOn('clap')],
          answer: 1,
          why: bi('Beat 2 shows R: the right foot taps.', 'ताल 2 पर R है: दायाँ पैर थाप देता है।'),
          scene: lineScene(0),
        },
        {
          question: bi('Which beats does the left foot tap?', 'बायाँ पैर किन तालों पर थाप देता है?'),
          options: [beatsText(beatsOf(1, 'L')), beatsText(beatsOf(1, 'R')), beatsText([1, 3])],
          answer: 0,
          why: bi('L L R R: the left foot taps first, on beats 1 and 2.', 'L L R R: बायाँ पैर पहले, ताल 1 और 2 पर थाप देता है।'),
          scene: lineScene(1),
        },
        {
          question: bi('What do you do on beat 4?', 'ताल 4 पर क्या करोगे?'),
          options: [doOn('R'), doOn('L'), doOn(BEAT_PATTERNS[2][3])],
          answer: 2,
          why: bi('Beat 4 shows two hands: a clap.', 'ताल 4 पर दो हाथ हैं: ताली।'),
          scene: lineScene(2),
        },
        {
          question: bi('How many taps come before the first clap?', 'पहली ताली से पहले कितनी थाप हैं?'),
          options: [same(String(tapsBeforeClap(3) - 1)), same(String(tapsBeforeClap(3))), same(String(tapsBeforeClap(3) + 1))],
          answer: 1,
          why: bi('Tap, tap, then clap, clap: 2 taps come first.', 'थाप, थाप, फिर ताली, ताली: पहले 2 थाप।'),
          scene: lineScene(3),
        },
        {
          question: bi('How many beats are in one round?', 'एक चक्र में कितनी ताल हैं?'),
          options: [same(String(BEATS_PER_ROUND - 1)), same(String(BEATS_PER_ROUND * 2)), same(String(BEATS_PER_ROUND))],
          answer: 2,
          why: bi('Count the dots: 1, 2, 3, 4.', 'बिंदु गिनो: 1, 2, 3, 4।'),
          scene: lineScene(2),
        },
        {
          question: bi('After beat 4, where does the arrow take you?', 'ताल 4 के बाद तीर कहाँ ले जाता है?'),
          options: [bi('Back to beat 1', 'वापस ताल 1 पर'), bi('To beat 5', 'ताल 5 पर'), bi('Stop dancing', 'नाचना बंद')],
          answer: 0,
          why: bi('The arrow goes back. Start again at beat 1.', 'तीर वापस जाता है। फिर ताल 1 से शुरू करो।'),
          scene: lineScene(0),
        },
      ],
    },
    {
      id: 'c3-arts-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: let us dance', 'सही या गलत: आइए, नृत्य करें'),
      rounds: [
        { statement: bi('In the word DANCE, N stands for Narrate.', 'DANCE शब्द में N का अर्थ है वर्णन करना।'), isTrue: true, why: bi('D is Do, A is Actions, N is Narrate, C is Compose, E is Enjoy.', 'D करना, A कार्य करना, N वर्णन करना, C संरचना करना, E आनंद लेना।') },
        { statement: bi('The heel is the front part of the foot.', 'एड़ी पैर का आगे वाला भाग है।'), isTrue: false, why: bi('The toe is in front. The heel is at the back.', 'अँगूठा आगे है। एड़ी पीछे है।') },
        { statement: bi('In a group dance, everyone moves on the same beat.', 'समूह नृत्य में सब एक ही ताल पर चलते हैं।'), isTrue: true, why: bi('Moving together is very important in a group.', 'समूह में साथ-साथ चलना बहुत ज़रूरी है।') },
        { statement: bi('The flying bird hand shape uses only one hand.', 'उड़ते पक्षी की मुद्रा केवल एक हाथ से बनती है।'), isTrue: false, why: bi('Both hands cross at the wrists, like two wings.', 'दोनों हाथ कलाई पर मिलते हैं, दो पंखों की तरह।') },
        { statement: bi('Na, dhin, dhin, na fills four beats.', 'ना, धिन, धिन, ना चार मात्राएँ भरता है।'), isTrue: true, why: bi('There is one bol on each beat: 4 bols, 4 beats.', 'हर मात्रा पर एक बोल है: 4 बोल, 4 मात्राएँ।') },
        { statement: bi('You can keep a beat only by hearing music.', 'ताल केवल संगीत सुनकर ही रखी जा सकती है।'), isTrue: false, why: bi('You can see a beat (a raised hand, dots) or feel it (a drum on the floor).', 'ताल देखी जा सकती है (उठा हाथ, बिंदु) या महसूस की जा सकती है (ज़मीन पर ढोल)।') },
      ],
    },
    {
      id: 'c3-arts-ch11-match',
      kind: 'match',
      title: bi('Match them', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each letter of DANCE to its word.', 'DANCE के हर अक्षर को उसके शब्द से मिलाओ।'),
          pairs: DANCE_LETTERS.map(l => ({ left: same(l.letter), right: l.word })),
          why: bi('D is Do, A is Actions, N is Narrate, C is Compose, E is Enjoy.', 'D करना, A कार्य करना, N वर्णन करना, C संरचना करना, E आनंद लेना।'),
        },
        {
          prompt: bi('Match the hand shape to what the fingers do.', 'हस्त मुद्रा को उँगलियों के काम से मिलाओ।'),
          pairs: [
            { left: HAND_NAME.flower, right: bi('Fingers open wide', 'उँगलियाँ पूरी खुली') },
            { left: HAND_NAME.snake, right: bi('Fingers bend like a hood', 'उँगलियाँ फन की तरह झुकी') },
            { left: HAND_NAME.fish, right: bi('One flat hand on the other', 'एक हथेली दूसरी पर') },
            { left: HAND_NAME.parrot, right: bi('A finger bent like a beak', 'उँगली चोंच की तरह मुड़ी') },
          ],
          why: bi('Each hand shape copies the thing it shows.', 'हर मुद्रा उसी चीज़ की नकल करती है जिसे वह दिखाती है।'),
        },
        {
          prompt: bi('Match the part of the foot to where it is.', 'पैर के भाग को उसकी जगह से मिलाओ।'),
          pairs: [
            { left: bi('Toe', 'अँगूठा'), right: bi('In front', 'आगे') },
            { left: bi('Heel', 'एड़ी'), right: bi('At the back', 'पीछे') },
            { left: bi('Flat foot', 'तलवा'), right: bi('The whole bottom', 'नीचे का पूरा भाग') },
          ],
          why: bi('We tap with the toe or the heel, then put the flat foot down.', 'हम अँगूठे या एड़ी से थाप देते हैं, फिर तलवा रखते हैं।'),
        },
        {
          prompt: bi('Match what you see to the action.', 'जो दिखता है उसे कार्य से मिलाओ।'),
          pairs: [
            { left: bi('Holds a broom', 'हाथ में झाड़ू'), right: bi('Sweeping', 'झाड़ू लगाना') },
            { left: bi('Palms together', 'हथेलियाँ जुड़ी'), right: bi('Namaste', 'नमस्ते') },
            { left: bi('Arms up, mouth open', 'हाथ ऊपर, मुँह खुला'), right: bi('Yawning', 'जम्हाई लेना') },
            { left: bi('Holds a bucket', 'हाथ में बाल्टी'), right: bi('Carrying water', 'पानी ले जाना') },
          ],
          why: bi('The body and the things it holds tell us the action.', 'शरीर और हाथ की चीज़ें हमें कार्य बताती हैं।'),
        },
        {
          prompt: bi('Pattern 3 is tap, clap, tap, clap. Match each beat to what you do.', 'पैटर्न 3 है थाप, ताली, थाप, ताली। हर ताल को उसके काम से मिलाओ।'),
          pairs: [0, 1, 2].map(i => ({ left: bi(`Beat ${i + 1}`, `ताल ${i + 1}`), right: doOn(pick(BEAT_PATTERNS[2], i)) })),
          why: bi('Beat 1 is the left foot, beat 2 a clap, beat 3 the right foot.', 'ताल 1 पर बायाँ पैर, ताल 2 पर ताली, ताल 3 पर दायाँ पैर।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch11-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('Put the words of DANCE in order, from D to E.', 'DANCE के शब्दों को D से E तक क्रम से लगाओ।'),
          items: DANCE_LETTERS.map(l => l.word),
          why: bi('D is Do, A is Actions, N is Narrate, C is Compose, E is Enjoy.', 'D करना, A कार्य करना, N वर्णन करना, C संरचना करना, E आनंद लेना।'),
        },
        {
          prompt: bi('Pattern 3: tap, clap, tap, clap. Put the moves in order.', 'पैटर्न 3: थाप, ताली, थाप, ताली। चालें क्रम से लगाओ।'),
          items: orderCards(2),
          why: bi('The feet and the hands take turns.', 'पैर और हाथ बारी-बारी से चलते हैं।'),
        },
        {
          prompt: bi('Pattern 4: tap, tap, clap, clap. Put the moves in order.', 'पैटर्न 4: थाप, थाप, ताली, ताली। चालें क्रम से लगाओ।'),
          items: orderCards(3),
          why: bi('First the two feet tap, then the hands clap twice.', 'पहले दोनों पैर थाप देते हैं, फिर हाथ दो बार ताली बजाते हैं।'),
        },
        {
          prompt: bi('A group dance: put the steps in order.', 'समूह नृत्य: कदम क्रम से लगाओ।'),
          items: [
            bi('Make a circle with friends', 'दोस्तों के साथ घेरा बनाओ'),
            bi('Watch the beat together', 'साथ में ताल देखो'),
            bi('Tap and clap on each beat', 'हर ताल पर थाप और ताली'),
            bi('Share your joy', 'अपनी खुशी बाँटो'),
          ],
          why: bi('First get ready, then dance together, then share the fun.', 'पहले तैयार हो, फिर साथ में नाचो, फिर मज़ा बाँटो।'),
        },
        {
          prompt: bi('Tap the toe, then the flat foot. Put the steps in order.', 'पहले अँगूठा, फिर तलवा। कदम क्रम से लगाओ।'),
          items: [
            bi('Stand on both feet', 'दोनों पैरों पर खड़े हो'),
            bi('Tap the toe on the floor', 'अँगूठे से ज़मीन पर थाप'),
            bi('Put the flat foot down', 'तलवा नीचे रखो'),
          ],
          why: bi('The toe touches first. Then the whole foot comes down.', 'पहले अँगूठा छूता है। फिर पूरा पैर नीचे आता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch11-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Is it done with the feet or with the hands?', 'यह पैरों से होता है या हाथों से?'),
          bins: [bi('Feet', 'पैर'), bi('Hands', 'हाथ')],
          items: [
            { text: bi('Tap the toe', 'अँगूठे से थाप'), bin: 0 },
            { text: bi('Stamp', 'पैर पटकना'), bin: 0 },
            { text: bi('Heel tap', 'एड़ी से थाप'), bin: 0 },
            { text: bi('Clap', 'ताली'), bin: 1 },
            { text: HAND_NAME.flower, bin: 1 },
            { text: HAND_NAME.fish, bin: 1 },
          ],
          why: bi('Taps and stamps use the feet. Claps and hand shapes use the hands.', 'थाप और पटकना पैरों से। ताली और मुद्राएँ हाथों से।'),
        },
        {
          prompt: bi('Pattern 2 is L L R R. Which foot taps on each beat?', 'पैटर्न 2 है L L R R। हर ताल पर कौन-सा पैर थाप देता है?'),
          bins: [bi('Left foot', 'बायाँ पैर'), bi('Right foot', 'दायाँ पैर')],
          items: BEAT_PATTERNS[1].map((c, i) => ({ text: bi(`Beat ${i + 1}`, `ताल ${i + 1}`), bin: c === 'L' ? 0 : 1 })),
          why: bi('The left foot taps twice, then the right foot taps twice.', 'बायाँ पैर दो बार, फिर दायाँ पैर दो बार थाप देता है।'),
        },
        {
          prompt: bi('Pattern 4 is tap, tap, clap, clap. Tap or clap on each beat?', 'पैटर्न 4 है थाप, थाप, ताली, ताली। हर ताल पर थाप या ताली?'),
          bins: [bi('Tap', 'थाप'), bi('Clap', 'ताली')],
          items: BEAT_PATTERNS[3].map((c, i) => ({ text: bi(`Beat ${i + 1}`, `ताल ${i + 1}`), bin: c === 'clap' ? 1 : 0 })),
          why: bi('Beats 1 and 2 are taps. Beats 3 and 4 are claps.', 'ताल 1 और 2 पर थाप। ताल 3 और 4 पर ताली।'),
        },
        {
          prompt: bi('Does the hand shape use one hand or two?', 'मुद्रा एक हाथ से बनती है या दो से?'),
          bins: [bi('One hand', 'एक हाथ'), bi('Two hands', 'दो हाथ')],
          items: HAND_SHAPES.map(k => ({ text: HAND_NAME[k], bin: k === 'bird' || k === 'fish' ? 1 : 0 })),
          why: bi('The flying bird and the fish need both hands.', 'उड़ता पक्षी और मछली दोनों हाथों से बनते हैं।'),
        },
        {
          prompt: bi('How can you find the beat without sound?', 'बिना आवाज़ के ताल कैसे पता करोगे?'),
          bins: [bi('See it', 'देखकर'), bi('Feel it', 'महसूस करके')],
          items: [
            { text: bi('A friend raises a hand', 'दोस्त हाथ उठाता है'), bin: 0 },
            { text: bi('Dots on a beat line', 'ताल की रेखा पर बिंदु'), bin: 0 },
            { text: bi('A flag goes up', 'झंडा ऊपर जाता है'), bin: 0 },
            { text: bi('A drum on the floor', 'ज़मीन पर रखा ढोल'), bin: 1 },
            { text: bi('The floor shakes', 'ज़मीन काँपती है'), bin: 1 },
          ],
          why: bi('We see a hand, dots or a flag. We feel a drum through the floor.', 'हाथ, बिंदु या झंडा दिखता है। ढोल ज़मीन से महसूस होता है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The E in DANCE stands for ___.', 'DANCE में E का अर्थ है ___।'),
          options: [bi('Eat', 'खाना'), DANCE_LETTERS[4].word, bi('End', 'अंत')],
          answer: 1,
          why: bi('E is for Enjoy: dancing is fun.', 'E का अर्थ आनंद लेना है: नाचना मज़ेदार है।'),
        },
        {
          sentence: bi('The ___ is at the back of the foot.', 'पैर के पीछे वाला भाग ___ है।'),
          options: [bi('heel', 'एड़ी'), bi('toe', 'अँगूठा')],
          answer: 0,
          why: bi('The toe is in front. The heel is at the back.', 'अँगूठा आगे है। एड़ी पीछे है।'),
        },
        {
          sentence: bi('One round of this dance has ___ beats.', 'इस नृत्य के एक चक्र में ___ मात्राएँ हैं।'),
          options: [same(String(BEATS_PER_ROUND - 1)), same(String(BEATS_PER_ROUND)), same(String(BEATS_PER_ROUND * 2))],
          answer: 1,
          why: bi('The beat line has four dots: 1, 2, 3, 4.', 'ताल की रेखा पर चार बिंदु हैं: 1, 2, 3, 4।'),
        },
        {
          sentence: bi('For a flying bird, cross both hands at the ___.', 'उड़ते पक्षी के लिए दोनों हाथ ___ पर मिलाओ।'),
          options: [bi('knees', 'घुटनों'), bi('toes', 'अँगूठों'), bi('wrists', 'कलाई')],
          answer: 2,
          why: bi('The hands meet at the wrists. The fingers open like wings.', 'हाथ कलाई पर मिलते हैं। उँगलियाँ पंखों की तरह खुलती हैं।'),
        },
        {
          sentence: bi('In a group dance, we move ___.', 'समूह नृत्य में हम ___ चलते हैं।'),
          options: [bi('together', 'साथ-साथ'), bi('alone', 'अकेले')],
          answer: 0,
          why: bi('Everyone moves on the same beat.', 'सब एक ही ताल पर चलते हैं।'),
        },
      ],
    },
  ],
};
