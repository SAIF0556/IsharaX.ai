/**
 * Chapter games for Class 3 Arts, chapter 13: I Play and Dance (आइए, नृत्य करते हुए खेलें). Book: Bansuri – I, cebu113.pdf / chbu113.pdf.
 * Game ids start with `c3-arts-ch13-`. Test: __tests__/chapterGames/class3/arts/ch13.test.ts.
 * The games test the movement patterns (read from foot rows), dance shapes, instruments and props, the three
 * groups, the three-beat rhythm and groups of 2, 3 and 4 beats.
 */
import { bi, picture, same } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';
import { childFromAbove, dholak, FOOT_MOVE_WORD, harmonium, manjira, moveRow, type FootMove } from '@/lineart/gen/class3/arts/ch11to20-kit';
import { DANCE_SHAPES, GROUP_BEATS, INSTRUMENTS, PROPS, TAP_HEEL, TAP_TOE, THREE_BEATS } from '@/lineart/lessons/class3/arts/ch13';
import type { Bi } from '@/lineart/scene';

const W = FOOT_MOVE_WORD;

/** A row of foot moves as the quiz picture (words hidden, so the child reads the shaded part). */
const movesScene = (moves: readonly FootMove[]) => picture(d => moveRow(d, moves, 50, 270, 160, { s: 20, words: false }));

/** The moves written as words: "tap, tap, toe, tap". */
const said = (moves: readonly FootMove[]): Bi => ({
  en: moves.map(m => W[m].en.toLowerCase()).join(', '),
  hi: moves.map(m => W[m].hi).join(', '),
});

const [ONE_TWO_THREE, THA_KI_TA, STEP_TAP_STEP] = THREE_BEATS;
const joined = (bols: readonly Bi[]): Bi => ({ en: bols.map(b => b.en).join(', '), hi: bols.map(b => b.hi).join(', ') });

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 3,
  subject: 'arts',
  chapter: 13,
  topicId: 'class3.arts.13',
  games: [
    {
      id: 'c3-arts-ch13-feet-quiz',
      kind: 'quiz',
      title: bi('Read the feet', 'पैर पढ़ो'),
      intro: bi('The shaded part touches the floor. Which pattern do the feet show?', 'छायांकित भाग ज़मीन छूता है। पैर कौन-सा पैटर्न दिखाते हैं?'),
      rounds: [
        {
          question: bi('Which pattern is this?', 'यह कौन-सा पैटर्न है?'),
          options: [said(TAP_TOE), said(['tap', 'tap', 'heel', 'tap']), said(['toe', 'tap', 'tap', 'tap'])],
          answer: 0,
          why: bi('The toe is shaded on beat 3 only.', 'केवल मात्रा 3 पर पंजा छायांकित है।'),
          scene: movesScene(TAP_TOE),
        },
        {
          question: bi('Which pattern is this?', 'यह कौन-सा पैटर्न है?'),
          options: [said(['tap', 'heel', 'heel', 'tap', 'tap']), said(TAP_HEEL), said(['tap', 'tap', 'toe', 'toe', 'tap'])],
          answer: 1,
          why: bi('The heel is shaded on beats 3 and 4.', 'मात्रा 3 और 4 पर एड़ी छायांकित है।'),
          scene: movesScene(TAP_HEEL),
        },
        {
          question: bi('How many beats does this pattern have?', 'इस पैटर्न में कितनी मात्राएँ हैं?'),
          options: [same('3'), same('4'), same('5')],
          answer: 2,
          why: bi('Count the dots: tap, tap, heel, heel, tap is 5 beats.', 'बिंदु गिनो: थाप, थाप, एड़ी, एड़ी, थाप = 5 मात्राएँ।'),
          scene: movesScene(TAP_HEEL),
        },
        {
          question: bi('Which three-beat rhythm do the feet show?', 'पैर तीन मात्रा का कौन-सा ठेका दिखाते हैं?'),
          options: [joined(ONE_TWO_THREE), joined(STEP_TAP_STEP), said(['tap', 'tap', 'tap'])],
          answer: 1,
          why: bi('A step on beat 1, a tap on beat 2, a step on beat 3.', 'मात्रा 1 पर कदम, 2 पर थाप, 3 पर कदम।'),
          scene: movesScene(['step', 'tap', 'step']),
        },
        {
          question: bi('Which shape are the dancers making?', 'नर्तक कौन-सी आकृति बना रहे हैं?'),
          options: [DANCE_SHAPES.line, DANCE_SHAPES.spiral, DANCE_SHAPES.circle],
          answer: 2,
          why: bi('Everyone stands round one middle point: a circle.', 'सब एक बीच के बिंदु के चारों ओर हैं: घेरा।'),
          scene: picture(d => {
            for (let i = 0; i < 8; i++) {
              const a = (i / 8) * Math.PI * 2;
              childFromAbove(d, [160 + 80 * Math.cos(a), 120 + 80 * Math.sin(a)], a + Math.PI / 2, { at: i * 0.1 });
            }
          }),
        },
        {
          question: bi('Which shape are the dancers making?', 'नर्तक कौन-सी आकृति बना रहे हैं?'),
          options: [DANCE_SHAPES.line, DANCE_SHAPES.circle, DANCE_SHAPES.spiral],
          answer: 0,
          why: bi('The dancers stand side by side in a row: a line.', 'नर्तक एक कतार में साथ-साथ खड़े हैं: पंक्ति।'),
          scene: picture(d => [40, 88, 136, 184, 232, 280].forEach((x, i) => childFromAbove(d, [x, 120], Math.PI / 2, { at: i * 0.1 }))),
        },
      ],
    },
    {
      id: 'c3-arts-ch13-instrument-quiz',
      kind: 'quiz',
      title: bi('Name the instrument', 'वाद्ययंत्र का नाम बताओ'),
      intro: bi('Look at the picture and choose its name.', 'चित्र देखो और उसका नाम चुनो।'),
      rounds: [
        {
          question: bi('What is this instrument?', 'यह कौन-सा वाद्ययंत्र है?'),
          options: [INSTRUMENTS.harmonium, INSTRUMENTS.dholak, INSTRUMENTS.manjira],
          answer: 1,
          why: bi('A dholak is a drum that lies on its side, with ropes around it.', 'ढोलक एक ढोल है जो लेटा रहता है और उस पर रस्सियाँ होती हैं।'),
          scene: picture(d => dholak(d, [160, 120], 160)),
        },
        {
          question: bi('What is this instrument?', 'यह कौन-सा वाद्ययंत्र है?'),
          options: [INSTRUMENTS.harmonium, INSTRUMENTS.tabla, INSTRUMENTS.dholak],
          answer: 0,
          why: bi('A harmonium is a box with keys in front.', 'हारमोनियम एक बक्सा है जिसके आगे बटन (कुंजियाँ) होते हैं।'),
          scene: picture(d => harmonium(d, [160, 130], 170)),
        },
        {
          question: bi('What is this instrument?', 'यह कौन-सा वाद्ययंत्र है?'),
          options: [INSTRUMENTS.tabla, INSTRUMENTS.harmonium, INSTRUMENTS.manjira],
          answer: 2,
          why: bi('Manjira are two small cymbals joined by a cord.', 'मंजीरा डोरी से जुड़ी दो छोटी झाँझें हैं।'),
          scene: picture(d => manjira(d, [160, 120], 36)),
        },
        {
          question: bi('What is this instrument?', 'यह कौन-सा वाद्ययंत्र है?'),
          options: [INSTRUMENTS.manjira, INSTRUMENTS.tabla, INSTRUMENTS.dholak],
          answer: 1,
          why: bi('A tabla is a pair of small drums played with the hands.', 'तबला हाथों से बजने वाले दो छोटे ढोल हैं।'),
          scene: picture(d => thing(d, 'tabla', { at: [160, 120], size: 60 })),
        },
        {
          question: bi('Which kitchen things can make a beat?', 'रसोई की कौन-सी चीज़ें ताल बना सकती हैं?'),
          options: [bi('A pot and a spoon', 'बर्तन और चम्मच'), bi('A towel', 'तौलिया'), bi('Flour', 'आटा')],
          answer: 0,
          why: bi('Tap a pot with a spoon: you see the hit and feel the pot shake.', 'चम्मच से बर्तन पर थाप दो: चोट दिखती है और बर्तन का कंपन महसूस होता है।'),
          scene: picture(d => {
            thing(d, 'pot', { at: [130, 150], size: 50 });
            thing(d, 'spoon', { at: [230, 110], size: 40 });
          }),
        },
      ],
    },
    {
      id: 'c3-arts-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false: play and dance', 'सही या गलत: खेलो और नाचो'),
      rounds: [
        { statement: bi('A dance pattern repeats again and again.', 'नृत्य का पैटर्न बार-बार दोहराया जाता है।'), isTrue: true, why: bi('Tap, tap, toe, tap, then again from beat 1.', 'थाप, थाप, पंजा, थाप, फिर मात्रा 1 से दोबारा।') },
        { statement: bi('Only real instruments can make a beat.', 'केवल असली वाद्ययंत्र ही ताल बना सकते हैं।'), isTrue: false, why: bi('Kitchen pots and spoons can make a beat too.', 'रसोई के बर्तन और चम्मच भी ताल बना सकते हैं।') },
        { statement: bi('You can feel a drum’s beat with your hand.', 'ढोल की ताल हाथ से महसूस की जा सकती है।'), isTrue: true, why: bi('The drum shakes on every beat.', 'ढोल हर थाप पर काँपता है।') },
        { statement: bi('A ribbon and a ring can be dance props.', 'फीता और रिंग नृत्य की सामग्री हो सकते हैं।'), isTrue: true, why: bi('Dancers swing a ribbon or spin a ring.', 'नर्तक फीता घुमाते हैं या रिंग घुमाते हैं।') },
        { statement: bi('Tha, ki, ta is a rhythm of four beats.', 'त, कि, ट चार मात्रा का ठेका है।'), isTrue: false, why: bi('Tha, ki, ta has three beats.', 'त, कि, ट में तीन मात्राएँ हैं।') },
        { statement: bi('Dancing together in a group needs a lot of practice.', 'समूह में साथ नाचने के लिए बहुत अभ्यास चाहिए।'), isTrue: true, why: bi('Practice helps everyone move on the same beat.', 'अभ्यास से सब एक ही ताल पर चलते हैं।') },
      ],
    },
    {
      id: 'c3-arts-ch13-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each group to its job.', 'हर समूह को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Group 1', 'समूह 1'), right: bi('Dances to the song', 'गीत पर नाचता है') },
            { left: bi('Group 2', 'समूह 2'), right: bi('Signs the song', 'गीत संकेतों में दिखाता है') },
            { left: bi('Group 3', 'समूह 3'), right: bi('Gives the beat', 'ताल देता है') },
          ],
          why: bi('Three groups, one dance: they watch each other to keep together.', 'तीन समूह, एक नृत्य: साथ रहने के लिए वे एक-दूसरे को देखते हैं।'),
        },
        {
          prompt: bi('Match the group to how many beats it counts.', 'समूह को उसकी मात्राओं से मिलाओ।'),
          pairs: [
            { left: bi('Group 1', 'समूह 1'), right: same('1, 2') },
            { left: bi('Group 2', 'समूह 2'), right: same('1, 2, 3') },
            { left: bi('Group 3', 'समूह 3'), right: same('1, 2, 3, 4') },
          ],
          why: bi(`The groups count ${GROUP_BEATS.join(', ')} beats.`, `समूह ${GROUP_BEATS.join(', ')} मात्राएँ गिनते हैं।`),
        },
        {
          prompt: bi('Match the shape to how it looks.', 'आकृति को उसके रूप से मिलाओ।'),
          pairs: [
            { left: DANCE_SHAPES.circle, right: bi('Round, all around a middle', 'गोल, बीच के चारों ओर') },
            { left: DANCE_SHAPES.spiral, right: bi('Round and getting smaller', 'गोल और छोटा होता') },
            { left: DANCE_SHAPES.line, right: bi('Side by side in a row', 'कतार में साथ-साथ') },
          ],
          why: bi('Dancers can make all three shapes.', 'नर्तक ये तीनों आकृतियाँ बना सकते हैं।'),
        },
        {
          prompt: bi('Match the prop or instrument to the move.', 'सामग्री या वाद्य को चाल से मिलाओ।'),
          pairs: [
            { left: PROPS.ribbon, right: bi('Swing it to make waves', 'घुमाकर लहरें बनाओ') },
            { left: PROPS.ring, right: bi('Spin it round the waist', 'कमर पर घुमाओ') },
            { left: INSTRUMENTS.dholak, right: bi('Hit it to give the beat', 'थाप देकर ताल दो') },
            { left: bi('Pot and spoon', 'बर्तन और चम्मच'), right: bi('Tap the pot with the spoon', 'चम्मच से बर्तन पर थाप') },
          ],
          why: bi('Props move with the dancer. Instruments give the beat.', 'सामग्री नर्तक के साथ चलती है। वाद्य ताल देते हैं।'),
        },
        {
          prompt: bi('Match the beat to the three ways of doing it.', 'मात्रा को तीनों तरीकों से मिलाओ।'),
          pairs: [
            { left: ONE_TWO_THREE[0], right: THA_KI_TA[0] },
            { left: ONE_TWO_THREE[1], right: THA_KI_TA[1] },
            { left: ONE_TWO_THREE[2], right: THA_KI_TA[2] },
          ],
          why: bi('One is tha, two is ki, three is ta.', 'एक = त, दो = कि, तीन = ट।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch13-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Is it an instrument or a dance prop?', 'यह वाद्ययंत्र है या नृत्य सामग्री?'),
          bins: [bi('Instrument', 'वाद्ययंत्र'), bi('Prop', 'सामग्री')],
          items: [
            { text: INSTRUMENTS.dholak, bin: 0 },
            { text: PROPS.ribbon, bin: 1 },
            { text: INSTRUMENTS.tabla, bin: 0 },
            { text: PROPS.ring, bin: 1 },
            { text: INSTRUMENTS.harmonium, bin: 0 },
            { text: INSTRUMENTS.manjira, bin: 0 },
          ],
          why: bi('Instruments give the music and beat. Props are held while dancing.', 'वाद्य संगीत और ताल देते हैं। सामग्री नाचते समय पकड़ी जाती है।'),
        },
        {
          prompt: bi('Which beats of tap, tap, toe, tap use the whole foot, and which only the toe?', 'थाप, थाप, पंजा, थाप में किन मात्राओं में पूरा पैर है, किसमें केवल पंजा?'),
          bins: [bi('Whole foot', 'पूरा पैर'), bi('Toe', 'पंजा')],
          items: TAP_TOE.map((m, i) => ({ text: bi(`Beat ${i + 1}`, `मात्रा ${i + 1}`), bin: m === 'toe' ? 1 : 0 })),
          why: bi('Only beat 3 is the toe.', 'केवल मात्रा 3 पर पंजा है।'),
        },
        {
          prompt: bi('In tap, tap, heel, heel, tap: whole foot or heel?', 'थाप, थाप, एड़ी, एड़ी, थाप में: पूरा पैर या एड़ी?'),
          bins: [bi('Whole foot', 'पूरा पैर'), bi('Heel', 'एड़ी')],
          items: TAP_HEEL.map((m, i) => ({ text: bi(`Beat ${i + 1}`, `मात्रा ${i + 1}`), bin: m === 'heel' ? 1 : 0 })),
          why: bi('Beats 3 and 4 are heels.', 'मात्रा 3 और 4 पर एड़ी है।'),
        },
        {
          prompt: bi('Is it a three-beat or a four-beat rhythm?', 'यह तीन मात्रा का ठेका है या चार का?'),
          bins: [bi('3 beats', '3 मात्रा'), bi('4 beats', '4 मात्रा')],
          items: [
            { text: joined(THA_KI_TA), bin: 0 },
            { text: same('1, 2, 3, 4'), bin: 1 },
            { text: joined(STEP_TAP_STEP), bin: 0 },
            { text: said(TAP_TOE), bin: 1 },
            { text: joined(ONE_TWO_THREE), bin: 0 },
          ],
          why: bi('Count the parts: three parts are 3 beats, four parts are 4.', 'हिस्से गिनो: तीन हिस्से = 3 मात्रा, चार = 4।'),
        },
        {
          prompt: bi('How can a Deaf dancer know the beat?', 'बधिर नर्तक ताल कैसे जान सकता है?'),
          bins: [bi('See it', 'देखकर'), bi('Feel it', 'महसूस करके')],
          items: [
            { text: bi('A raised hand', 'उठा हुआ हाथ'), bin: 0 },
            { text: bi('The floor shakes', 'ज़मीन काँपती है'), bin: 1 },
            { text: bi('A dot lights up', 'बिंदु चमकता है'), bin: 0 },
            { text: bi('Hand on the drum', 'ढोल पर हाथ'), bin: 1 },
            { text: bi('The spoon hits the pot', 'चम्मच बर्तन पर लगता है'), bin: 0 },
          ],
          why: bi('A beat can be seen with the eyes or felt with the body.', 'ताल आँखों से देखी या शरीर से महसूस की जा सकती है।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch13-order',
      kind: 'order',
      title: bi('Put the beats in order', 'मात्राएँ क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('Build the pattern tap, tap, toe, tap.', 'थाप, थाप, पंजा, थाप पैटर्न बनाओ।'),
          items: [bi('Beat 1: tap', 'मात्रा 1: थाप'), bi('Beat 2: tap', 'मात्रा 2: थाप'), bi('Beat 3: toe', 'मात्रा 3: पंजा'), bi('Beat 4: tap', 'मात्रा 4: थाप')],
          why: bi('Two taps, the toe, then a tap.', 'दो थाप, पंजा, फिर थाप।'),
        },
        {
          prompt: bi('Build the pattern tap, tap, heel, heel, tap.', 'थाप, थाप, एड़ी, एड़ी, थाप पैटर्न बनाओ।'),
          items: [bi('Beats 1 and 2: tap', 'मात्रा 1 और 2: थाप'), bi('Beats 3 and 4: heel', 'मात्रा 3 और 4: एड़ी'), bi('Beat 5: tap', 'मात्रा 5: थाप')],
          why: bi('Two taps, two heels, one tap.', 'दो थाप, दो एड़ी, एक थाप।'),
        },
        {
          prompt: bi('Put tha, ki, ta in order.', 'त, कि, ट को क्रम से लगाओ।'),
          items: [THA_KI_TA[0], THA_KI_TA[1], THA_KI_TA[2]],
          why: bi('Tha on 1, ki on 2, ta on 3.', 'त 1 पर, कि 2 पर, ट 3 पर।'),
        },
        {
          prompt: bi('Count up and back down.', 'ऊपर और फिर नीचे गिनो।'),
          items: [same('1, 2'), same('3, 4'), same('4, 3'), same('2, 1')],
          why: bi('1, 2, 3, 4, then 4, 3, 2, 1.', '1, 2, 3, 4, फिर 4, 3, 2, 1।'),
        },
        {
          prompt: bi('Put the groups in order, from the fewest beats to the most.', 'समूहों को कम मात्रा से ज़्यादा के क्रम में लगाओ।'),
          items: GROUP_BEATS.map((n, i) => bi(`Group ${i + 1}: ${n} beats`, `समूह ${i + 1}: ${n} मात्रा`)),
          why: bi('Group 1 counts 2, group 2 counts 3, group 3 counts 4.', 'समूह 1 दो गिनता है, समूह 2 तीन, समूह 3 चार।'),
        },
      ],
    },
    {
      id: 'c3-arts-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('In tap, tap, toe, tap, beat 3 is the ___.', 'थाप, थाप, पंजा, थाप में मात्रा 3 पर ___ है।'),
          options: [bi('toe', 'पंजा'), bi('heel', 'एड़ी'), bi('clap', 'ताली')],
          answer: 0,
          why: bi('Only beat 3 is a toe touch.', 'केवल मात्रा 3 पर पंजा छूता है।'),
        },
        {
          sentence: bi('A shape that goes round and gets smaller is a ___.', 'गोल घूमकर छोटी होती आकृति ___ है।'),
          options: [DANCE_SHAPES.line, DANCE_SHAPES.spiral, DANCE_SHAPES.circle],
          answer: 1,
          why: bi('A spiral winds inwards.', 'सर्पिल अंदर की ओर घूमता है।'),
        },
        {
          sentence: bi('Step, tap, step is a rhythm of ___ beats.', 'कदम, थाप, कदम ___ मात्रा का ठेका है।'),
          options: [same('2'), same('3'), same('4')],
          answer: 1,
          why: bi('Step, tap, step: three beats.', 'कदम, थाप, कदम: तीन मात्राएँ।'),
        },
        {
          sentence: bi('A ribbon held while dancing is a dance ___.', 'नाचते समय पकड़ा फीता नृत्य की ___ है।'),
          options: [bi('prop', 'सामग्री'), bi('song', 'गीत')],
          answer: 0,
          why: bi('A prop is a thing you dance with.', 'सामग्री वह चीज़ है जिसके साथ नाचते हैं।'),
        },
        {
          sentence: bi('Put your hand on a drum to ___ the beat.', 'ताल ___ के लिए ढोल पर हाथ रखो।'),
          options: [bi('smell', 'सूँघने'), bi('feel', 'महसूस करने'), bi('taste', 'चखने')],
          answer: 1,
          why: bi('The drum shakes on every beat, and the hand feels it.', 'ढोल हर थाप पर काँपता है और हाथ उसे महसूस करता है।'),
        },
      ],
    },
  ],
};
