/**
 * Chapter games for Class 5 Arts, chapter 16: Dancing with Rhythm and Tempos (लय के साथ नृत्य). Book: Bansuri,
 * eebu116.pdf / ehbu116.pdf. Game ids start with `c5-arts-ch16-`. Test: __tests__/chapterGames/class5/arts/ch16.test.ts.
 * Every beat is a dot, a clap or a dancer's foot on a line: nothing to hear.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { beatLine, choose, FOOT_WORD, footMove, footRow, type BeatCell } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { DOUBLE_STEPS, JUMPS, RHYTHM, SYLLABLE, TEMPO, THREE_1, THREE_2, WALK_BEATS } from '@/lineart/lessons/class5/arts/ch16';
import type { Bi } from '@/lineart/scene';

const F = FOOT_WORD;
const item = (text: Bi, bin: number) => ({ text, bin });

export const CHAPTER_16_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 16,
  topicId: 'class5.arts.16',
  games: [
    {
      id: 'c5-arts-ch16-quiz',
      kind: 'quiz',
      title: bi('Read the dancer’s feet', 'नर्तक के पैर पढ़ो'),
      intro: bi('Look at the dancer or the beats. Choose the answer.', 'नर्तक या मात्राएँ देखो। उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which foot move is this?', 'यह पैर की कौन-सी गति है?'),
          ...choose(F.jump, [F.stamp, F.turn], 0),
          why: bi('Both feet are off the ground: a jump.', 'दोनों पैर ज़मीन से ऊपर: उछलना।'),
          scene: picture(d => footMove(d, 'jump', 'R', [160, 200], 150, { at: 0.2 })),
        },
        {
          question: bi('Which foot move is this?', 'यह पैर की कौन-सी गति है?'),
          ...choose(F.turn, [F.cross, F.heel], 1),
          why: bi('The arrow goes round the body: a turn.', 'तीर शरीर के चारों ओर घूमता है: घूमना।'),
          scene: picture(d => footMove(d, 'turn', 'R', [160, 210], 150, { at: 0.2 })),
        },
        {
          question: bi('Which foot move is this?', 'यह पैर की कौन-सी गति है?'),
          ...choose(F.heel, [F.step, F.jump], 2),
          why: bi('Only the heel touches the floor in front.', 'सामने सिर्फ़ एड़ी ज़मीन छूती है।'),
          scene: picture(d => footMove(d, 'heel', 'R', [160, 210], 150, { at: 0.2 })),
        },
        {
          question: bi('Both rows last the same time. Which row has the faster tempo?', 'दोनों पंक्तियाँ बराबर समय की हैं। किसकी लय तेज़ है?'),
          ...choose(bi('The lower row', 'नीचे वाली'), [bi('The upper row', 'ऊपर वाली'), bi('Both the same', 'दोनों बराबर')], 0),
          why: bi('More beats fit in the same time, so it is faster.', 'उसी समय में ज़्यादा मात्राएँ, इसलिए तेज़।'),
          scene: picture(d => {
            beatLine(d, ['dot', 'dot', 'dot', 'dot'], 40, 280, 80, { at: 0.2, words: false });
            beatLine(d, Array(8).fill('dot') as BeatCell[], 40, 280, 180, { at: 2.0, every: 0.25, words: false });
          }),
        },
        {
          question: bi('How many beats does this pattern use?', 'इस क्रम में कितनी मात्राएँ हैं?'),
          ...choose(bi('3', '3'), [bi('4', '4'), bi('8', '8')], 1),
          why: bi('Cross, stamp, stamp: a 3-beat di combination.', 'क्रॉस, थाप, थाप: 3 मात्रा का दी युग्म।'),
          scene: picture(d => footRow(d, THREE_1, 70, 250, 150, { at: 0.2, h: 80, words: false, numbers: false })),
        },
        {
          question: bi('Which hand moves set this rhythm?', 'यह ताल किन हाथों की गतियों से बनी है?'),
          ...choose(bi('Clap, clap, snap, snap', 'ताली, ताली, चुटकी, चुटकी'), [bi('Snap, clap, snap, clap', 'चुटकी, ताली, चुटकी, ताली'), bi('Clap, snap, snap, snap', 'ताली, चुटकी, चुटकी, चुटकी')], 2),
          why: bi('Two claps, then two snaps.', 'दो ताली, फिर दो चुटकी।'),
          scene: picture(d => beatLine(d, ['clap', 'clap', 'snap', 'snap'], 60, 260, 170, { at: 0.2, s: 14, words: false })),
        },
      ],
    },
    {
      id: 'c5-arts-ch16-true-false',
      kind: 'true_false',
      title: bi('True or false: rhythm and tempo', 'सही या गलत: ताल और लय'),
      rounds: [
        { statement: bi('Rhythm means keeping a steady beat.', 'ताल का अर्थ है नियमित मात्रा बनाए रखना।'), isTrue: true, why: bi('The beats come evenly, again and again.', 'मात्राएँ बराबर दूरी पर बार-बार आती हैं।') },
        { statement: bi('Tempo is how fast or slow the rhythm goes.', 'लय बताती है कि ताल कितनी तेज़ या धीमी है।'), isTrue: true, why: bi('A change in speed is a change in tempo.', 'गति बदलना लय बदलना है।') },
        { statement: bi('At double speed, you take 8 steps in 8 beats.', 'दुगुनी गति पर 8 मात्राओं में 8 कदम लेते हो।'), isTrue: false, why: bi(`You take ${DOUBLE_STEPS} steps: two on each beat.`, `${DOUBLE_STEPS} कदम: हर मात्रा पर दो।`) },
        { statement: bi('When the teacher stops, you stop the beat too.', 'शिक्षक रुकें तो तुम भी ताल रोक देते हो।'), isTrue: false, why: bi('You keep the same beat going with claps or stamps.', 'तुम ताली या थाप से वही ताल चलाते रहते हो।') },
        { statement: bi('Jumps in this chapter use 4 beats.', 'इस अध्याय में उछलना 4 मात्राओं पर है।'), isTrue: true, why: bi('Jump, stamp, cross, stamp: 4 beats (jham).', 'उछलना, थाप, क्रॉस, थाप: 4 मात्राएँ (झम)।') },
        { statement: bi('In Tempo 2, each arm movement takes 8 notes.', 'लय 2 में हाथ की हर गति 8 स्वरों पर होती है।'), isTrue: false, why: bi('Tempo 2 uses 4 notes a move, twice as fast.', 'लय 2 में हर गति पर 4 स्वर, दुगुनी तेज़।') },
      ],
    },
    {
      id: 'c5-arts-ch16-match',
      kind: 'match',
      title: bi('Match the beats', 'मात्राएँ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: RHYTHM, right: bi('A steady beat', 'नियमित मात्रा') },
            { left: TEMPO, right: bi('Speed of the rhythm', 'ताल की गति') },
            { left: bi('Double speed', 'दुगुनी गति'), right: bi('Two steps a beat', 'हर मात्रा पर दो कदम') },
          ],
          why: bi('Rhythm is the beat; tempo is its speed.', 'ताल मात्रा है; लय उसकी गति।'),
        },
        {
          prompt: bi('Match each syllable to its moves.', 'हर बोल को उसकी गति से मिलाओ।'),
          pairs: [
            { left: SYLLABLE.jham, right: bi('Jumps on 4 beats', '4 मात्राओं पर उछलना') },
            { left: SYLLABLE.thei, right: bi('Spins on 4 beats', '4 मात्राओं पर घूमना') },
            { left: SYLLABLE.di, right: bi('Feet on 3 beats', '3 मात्राओं पर पैर') },
          ],
          why: bi('jham for jumps, thei for spins, di for 3-beat combinations.', 'झम उछलने के लिए, थेई घूमने के लिए, दी 3 मात्रा के युग्म के लिए।'),
        },
        {
          prompt: bi('Match the first three jump beats (right start).', 'उछलने की पहली तीन मात्राएँ मिलाओ (दाएँ से)।'),
          pairs: JUMPS.slice(0, 3).map(([m, s], i) => ({ left: bi(`Beat ${i + 1}`, `मात्रा ${i + 1}`), right: bi(`${F[m].en} ${s === 'R' ? 'right' : 'left'}`, `${s === 'R' ? 'दायाँ' : 'बायाँ'} ${F[m].hi}`) })),
          why: bi('Jump right, stamp right, cross left; beat 4 is another stamp.', 'दायाँ उछलना, दायाँ थाप, बायाँ क्रॉस; मात्रा 4 फिर थाप।'),
        },
        {
          prompt: bi('Match Tempo 2 arm moves to their notes.', 'लय 2 की हाथ की गतियों को स्वरों से मिलाओ।'),
          pairs: [
            { left: bi('Sa Re Ga Ma', 'सा रे ग म'), right: bi('Arms go up', 'हाथ ऊपर') },
            { left: bi('Pa Dha Ni Sa', 'प ध नि सां'), right: bi('Arms come down', 'हाथ नीचे') },
            { left: bi('Sa Ni Dha Pa', 'सां नि ध प'), right: bi('Arms up again', 'हाथ फिर ऊपर') },
            { left: bi('Ma Ga Re Sa', 'म ग रे सा'), right: bi('Arms down again', 'हाथ फिर नीचे') },
          ],
          why: bi('Up, down, up, down: four notes each.', 'ऊपर, नीचे, ऊपर, नीचे: हर बार चार स्वर।'),
        },
        {
          prompt: bi('Match the pace to the steps in 8 beats.', 'गति को 8 मात्राओं के कदमों से मिलाओ।'),
          pairs: [
            { left: bi('Steady walk', 'स्थिर चाल'), right: bi(`${WALK_BEATS} steps`, `${WALK_BEATS} कदम`) },
            { left: bi('Double speed', 'दुगुनी गति'), right: bi(`${DOUBLE_STEPS} steps`, `${DOUBLE_STEPS} कदम`) },
            { left: bi('Standing still', 'स्थिर खड़े'), right: bi('0 steps', '0 कदम') },
          ],
          why: bi('The beats stay the same; the number of steps changes.', 'मात्राएँ वही रहती हैं; कदमों की संख्या बदलती है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch16-order',
      kind: 'order',
      title: bi('Put the moves in order', 'गतियाँ क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the jumps (start on the right).', 'उछलने का क्रम (दाएँ से)।'),
          items: [bi('Jump right', 'दाएँ उछलो'), bi('Stamp right', 'दाएँ थाप'), bi('Cross left', 'बायाँ क्रॉस'), bi('Stamp right again', 'फिर दाएँ थाप')],
          why: bi('Jump, stamp, cross, stamp.', 'उछलना, थाप, क्रॉस, थाप।'),
        },
        {
          prompt: bi('Order Tempo 1 (beats 1 to 4).', 'लय 1 का क्रम (मात्रा 1 से 4)।'),
          items: [bi('Step right', 'दायाँ पद'), bi('Step left', 'बायाँ पद'), bi('Right heel', 'दाईं एड़ी'), bi('Stamp right', 'दाएँ थाप')],
          why: bi('Step, step, heel, stamp.', 'पद, पद, एड़ी, थाप।'),
        },
        {
          prompt: bi('Order combination 2 (3 beats, di).', 'युग्म 2 का क्रम (3 मात्राएँ, दी)।'),
          items: THREE_2.map(([m, s]) => bi(`${F[m].en} ${s === 'R' ? 'right' : 'left'}`, `${s === 'R' ? 'दायाँ' : 'बायाँ'} ${F[m].hi}`)),
          why: bi('Heel front, stamp, stamp.', 'एड़ी सामने, थाप, थाप।'),
        },
        {
          prompt: bi('Order the walking practice.', 'चलने के अभ्यास का क्रम।'),
          items: [bi('Set the beat with claps', 'ताली से ताल बाँधो'), bi('Walk 8 beats slowly', '8 मात्रा धीरे चलो'), bi('Walk 8 beats at double speed', '8 मात्रा दुगुनी गति से'), bi('Talk about the difference', 'अंतर पर बात करो')],
          why: bi('Set the beat, walk slow, walk fast, compare.', 'ताल, धीमा, तेज़, तुलना।'),
        },
        {
          prompt: bi('Order combination 1 (3 beats, di).', 'युग्म 1 का क्रम (3 मात्राएँ, दी)।'),
          items: THREE_1.map(([m, s]) => bi(`${F[m].en} ${s === 'R' ? 'right' : 'left'}`, `${s === 'R' ? 'दायाँ' : 'बायाँ'} ${F[m].hi}`)),
          why: bi('Cross, then stamp, stamp.', 'क्रॉस, फिर थाप, थाप।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch16-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Hands or feet?', 'हाथ या पैर?'),
          bins: [bi('Hands', 'हाथ'), bi('Feet', 'पैर')],
          items: [item(bi('Clap', 'ताली'), 0), item(bi('Snap', 'चुटकी'), 0), item(bi('Arm circle', 'हाथ का वृत्त'), 0), item(F.stamp, 1), item(F.heel, 1), item(F.cross, 1)],
          why: bi('Claps, snaps and arm circles use the hands; stamps, heels and crosses use the feet.', 'ताली, चुटकी, हाथ का वृत्त हाथों से; थाप, एड़ी, क्रॉस पैरों से।'),
        },
        {
          prompt: bi('Slow tempo or fast tempo?', 'धीमी लय या तेज़ लय?'),
          bins: [bi('Slow', 'धीमी'), bi('Fast', 'तेज़')],
          items: [
            item(bi('8 steps in 8 beats', '8 मात्रा में 8 कदम'), 0),
            item(bi('16 steps in 8 beats', '8 मात्रा में 16 कदम'), 1),
            item(bi('8 notes for one arm move', 'एक गति पर 8 स्वर'), 0),
            item(bi('4 notes for one arm move', 'एक गति पर 4 स्वर'), 1),
            item(bi('A snail', 'घोंघा'), 0),
            item(bi('A flying bird', 'उड़ती चिड़िया'), 1),
          ],
          why: bi('More moves in the same time is a faster tempo.', 'उसी समय में ज़्यादा गतियाँ यानी तेज़ लय।'),
        },
        {
          prompt: bi('4 beats or 3 beats?', '4 मात्राएँ या 3?'),
          bins: [bi('4 beats', '4 मात्राएँ'), bi('3 beats', '3 मात्राएँ')],
          items: [item(bi('Jumps (jham)', 'उछलना (झम)'), 0), item(bi('Spins (thei)', 'घूमना (थेई)'), 0), item(bi('Clap clap snap snap', 'ताली ताली चुटकी चुटकी'), 0), item(bi('Cross stamp stamp (di)', 'क्रॉस थाप थाप (दी)'), 1), item(bi('Heel stamp stamp (di)', 'एड़ी थाप थाप (दी)'), 1)],
          why: bi('The di combinations are the 3-beat ones.', 'दी युग्म 3 मात्रा के हैं।'),
        },
        {
          prompt: bi('Can you see it or feel it?', 'देख सकते हो या महसूस?'),
          bins: [bi('See', 'देखो'), bi('Feel', 'महसूस')],
          items: [item(bi('Teacher’s hand beats', 'शिक्षक के हाथ की मात्रा'), 0), item(bi('Dots on a beat line', 'मात्रा रेखा पर बिंदु'), 0), item(bi('Friends clapping', 'ताली बजाते दोस्त'), 0), item(bi('Drum through the floor', 'फ़र्श से ढोल'), 1), item(bi('A friend’s stamp', 'दोस्त की थाप'), 1)],
          why: bi('A beat can reach you through your eyes or your body.', 'मात्रा आँखों या शरीर से पहुँच सकती है।'),
        },
        {
          prompt: bi('Jump move or spin move?', 'उछलने की गति या घूमने की?'),
          bins: [bi('Jumps', 'उछलना'), bi('Spins', 'घूमना')],
          items: [item(bi('Jump on the right', 'दाएँ पर उछलना'), 0), item(bi('Cross the left', 'बायाँ क्रॉस'), 0), item(bi('Turn with a step', 'पद के साथ घूमना'), 1), item(bi('Step, step, step', 'पद, पद, पद'), 1)],
          why: bi('Jumps: jump, stamp, cross, stamp. Spins: turn, then steps.', 'उछलना: उछलो, थाप, क्रॉस, थाप। घूमना: घूमो, फिर पद।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch16-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Keeping a steady beat is called ___.', 'नियमित मात्रा बनाए रखना ___ है।'), ...choose(RHYTHM, [TEMPO, bi('Spin', 'घूमना')], 0), why: bi('Rhythm is a steady beat.', 'ताल नियमित मात्रा है।') },
        { sentence: bi('The speed of the rhythm is its ___.', 'ताल की गति उसकी ___ है।'), ...choose(TEMPO, [RHYTHM, bi('Heel', 'एड़ी')], 1), why: bi('Tempo is the speed.', 'लय गति है।') },
        { sentence: bi(`At double speed you take ___ steps in ${WALK_BEATS} beats.`, `दुगुनी गति पर ${WALK_BEATS} मात्राओं में ___ कदम।`), ...choose(bi(String(DOUBLE_STEPS), String(DOUBLE_STEPS)), [bi('8', '8'), bi('4', '4')], 2), why: bi('Two steps on each of 8 beats.', '8 मात्राओं में हर पर दो कदम।') },
        { sentence: bi('The syllable for spins is ___.', 'घूमने का बोल ___ है।'), ...choose(SYLLABLE.thei, [SYLLABLE.jham, SYLLABLE.di], 0), why: bi('thei for spins, jham for jumps.', 'घूमने के लिए थेई, उछलने के लिए झम।') },
        { sentence: bi('Feet go R L R R, then ___ for beats 5 to 8.', 'पैर दा बा दा दा, फिर मात्रा 5 से 8 पर ___।'), ...choose(bi('L R L L', 'बा दा बा बा'), [bi('R R L L', 'दा दा बा बा'), bi('R L R L', 'दा बा दा बा')], 1), why: bi('The second half mirrors the first.', 'दूसरा भाग पहले का उलटा है।') },
        { sentence: bi('A di combination has ___ beats.', 'दी युग्म में ___ मात्राएँ होती हैं।'), ...choose(bi('3', '3'), [bi('4', '4'), bi('8', '8')], 2), why: bi('Cross or heel, then stamp, stamp.', 'क्रॉस या एड़ी, फिर थाप, थाप।') },
      ],
    },
  ],
};
