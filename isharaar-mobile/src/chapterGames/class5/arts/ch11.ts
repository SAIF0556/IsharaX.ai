/**
 * Chapter games for Class 5 Arts, chapter 11: Music Around Me (कण-कण में संगीत). Book: Bansuri, eebu111.pdf / ehbu111.pdf.
 * Game ids start with `c5-arts-ch11-`. Test: __tests__/chapterGames/class5/arts/ch11.test.ts.
 * The games ask about the music chart, the seven words for describing music (each drawn as a shape: height, spacing,
 * size, stacked notes) and the two songs. Nothing needs hearing.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';
import { choose, FLAG, gly, num } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { swarStairs } from '@/lineart/gen/arts/ch6to10-music';
import { CHART, CHART_ROWS, FAST_BEATS, MUSIC_WORDS, RHYTHM, SLOW_BEATS, SONGS } from '@/lineart/lessons/class5/arts/ch11';
import type { Bi } from '@/lineart/scene';

const SWARAS = ['Sa', 'Re', 'Ga', 'Ma', 'Pa', 'Dha', 'Ni'];
const W = MUSIC_WORDS;

/** A row of `n` dots across the picture (close dots when n is large). */
const dotsScene = (n: number) =>
  picture(d => {
    d.line([30, 120], [290, 120], { role: 'grid', stroke: 2 });
    for (let i = 0; i < n; i++) d.circle([50 + (220 * i) / (n - 1), 120], 8, { fill: 'ink', fillOpacity: 1, at: 0.2 + i * 0.2, dur: 0.15 });
  });

const GAPS = RHYTHM.filter(b => !b).length;

const seeOrFeel = (text: Bi, bin: number) => ({ text, bin });

export const CHAPTER_11_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 11,
  topicId: 'class5.arts.11',
  games: [
    {
      id: 'c5-arts-ch11-quiz',
      kind: 'quiz',
      title: bi('Music around me quiz', 'कण-कण में संगीत प्रश्नोत्तरी'),
      intro: bi('Look at each picture. Choose one answer.', 'हर चित्र देखो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The beats are close together. What is the tempo?', 'मात्राएँ पास-पास हैं। लय कैसी है?'),
          ...choose(bi('Fast', 'तेज़'), [bi('Slow', 'धीमी'), bi('Stopped', 'रुकी हुई')], 1),
          why: bi('Close beats come one after another quickly: a fast tempo.', 'पास-पास मात्राएँ जल्दी-जल्दी आती हैं: तेज़ लय।'),
          scene: dotsScene(FAST_BEATS + 2),
        },
        {
          question: bi('Which note on the stairs has the highest pitch?', 'सीढ़ी पर किस स्वर की तारता सबसे ऊँची है?'),
          ...choose(bi('Ni', 'नि'), [bi('Sa', 'सा'), bi('Ma', 'म')], 2),
          why: bi('Ni is on the top step. Higher steps mean higher notes.', 'नि सबसे ऊपर के पायदान पर है। ऊँचा पायदान, ऊँचा स्वर।'),
          scene: picture(d => {
            swarStairs(d, SWARAS, { x0: 40, x1: 280, base: 200, rise: 22, start: 0.2 });
          }),
        },
        {
          question: bi('The marks grow bigger and bigger. What is the music doing?', 'निशान बड़े होते जा रहे हैं। संगीत क्या कर रहा है?'),
          ...choose(bi('Getting louder', 'तेज़ हो रहा है'), [bi('Getting softer', 'धीमा हो रहा है'), bi('Getting higher', 'ऊँचा हो रहा है')], 0),
          why: bi('In dynamics, bigger marks show louder music.', 'गतिविज्ञान में बड़े निशान तेज़ आवाज़ दिखाते हैं।'),
          scene: picture(d => [5, 9, 13, 17, 21].forEach((r, i) => d.circle([50 + i * 55, 120], r, { stroke: 2.5, at: 0.2 + i * 0.3 }))),
        },
        {
          question: bi('An empty box is a gap. How many gaps does this rhythm have?', 'खाली खाना विराम है। इस ताल में कितने विराम हैं?'),
          ...choose(num(GAPS), [num(GAPS - 1), num(RHYTHM.length - GAPS)], 1),
          why: bi(`Count the empty boxes: ${GAPS}. The filled boxes are beats.`, `खाली खाने गिनो: ${GAPS}। भरे खाने मात्राएँ हैं।`),
          scene: picture(d =>
            RHYTHM.forEach((on, i) => {
              const x = 30 + i * 33;
              d.rect([x, 100], [x + 27, 136], { stroke: 2.5, at: 0.2 + i * 0.3, ...(on ? { fill: 'ink' as const, fillOpacity: 0.75 } : { dash: true }) });
            }),
          ),
        },
        {
          question: bi('Which song is about this?', 'कौन-सा गीत इसके बारे में है?'),
          ...choose(SONGS.flag.name, [SONGS.chamba.name, bi('Mi Dolkara', 'मी डोलकर')], 0),
          why: bi('Vallathol’s Flag Song wishes the flag to rise higher.', 'वल्लथोल का ध्वज गीत चाहता है कि ध्वज और ऊँचा उठे।'),
          scene: picture(d => gly(d, FLAG, [160, 110], 70, { start: 0.2 })),
        },
        {
          question: bi('Chamba Kitni Door is a hill song. Which state is it from?', '‘चंबा कितनी दूर’ पहाड़ी गीत है। यह किस राज्य का है?'),
          ...choose(bi('Himachal Pradesh', 'हिमाचल प्रदेश'), [bi('Kerala', 'केरल'), bi('Maharashtra', 'महाराष्ट्र')], 2),
          why: bi('This Pahari folk song comes from Himachal Pradesh.', 'यह हिमाचल प्रदेश का पहाड़ी लोकगीत है।'),
          scene: picture(d => {
            ground(d);
            thing(d, 'mountain', { at: [120, 196], size: 60, start: 0.2 });
            thing(d, 'mountain', { at: [220, 196], size: 46, start: 0.5 });
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch11-true-false',
      kind: 'true_false',
      title: bi('True or false: describing music', 'सही या गलत: संगीत का वर्णन'),
      rounds: [
        { statement: bi('Pitch tells if a note is high or low.', 'तारता बताती है कि स्वर ऊँचा है या नीचा।'), isTrue: true, why: bi('High and low is pitch.', 'ऊँचा और नीचा तारता है।') },
        { statement: bi('Tempo tells how loud the music is.', 'लय बताती है कि संगीत कितना तेज़ (ज़ोर से) है।'), isTrue: false, why: bi('Tempo is speed. Loud and soft is dynamics.', 'लय गति है। ज़ोर और धीमी आवाज़ गतिविज्ञान है।') },
        { statement: bi('A rhythm can have gaps of silence between beats.', 'ताल में मात्राओं के बीच विराम हो सकते हैं।'), isTrue: true, why: bi('Rhythm is beats and gaps in a pattern.', 'ताल मात्राओं और विराम का क्रम है।') },
        { statement: bi('In harmony, only one note plays at a time.', 'हारमनी में एक समय पर सिर्फ़ एक स्वर बजता है।'), isTrue: false, why: bi('Harmony is two or more notes at the same time.', 'हारमनी में दो या ज़्यादा स्वर एक साथ होते हैं।') },
        { statement: bi('The Flag Song was written in Malayalam.', 'ध्वज गीत मलयालम में लिखा गया।'), isTrue: true, why: bi('Vallathol wrote it in Malayalam, the language of Kerala.', 'वल्लथोल ने इसे केरल की भाषा मलयालम में लिखा।') },
        { statement: bi('Chamba Kitni Door is a song about the sea.', '‘चंबा कितनी दूर’ समुद्र के बारे में गीत है।'), isTrue: false, why: bi('It is a hill song about nature and love.', 'यह प्रकृति और प्रेम पर पहाड़ी गीत है।') },
        { statement: bi('You can feel music, like a drum beat through the floor.', 'तुम संगीत महसूस कर सकते हो, जैसे ज़मीन से ढोल की थाप।'), isTrue: true, why: bi('A drum makes the floor shake. You can feel each beat.', 'ढोल से ज़मीन काँपती है। हर थाप महसूस होती है।') },
      ],
    },
    {
      id: 'c5-arts-ch11-match',
      kind: 'match',
      title: bi('Match the music words', 'संगीत के शब्द मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: (['pitch', 'melody', 'rhythm', 'tempo'] as const).map(k => ({ left: W[k].name, right: W[k].means })),
          why: bi('Pitch high-low, melody a tune, rhythm beats and gaps, tempo speed.', 'तारता ऊँचा-नीचा, राग धुन, ताल मात्रा और विराम, लय गति।'),
        },
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: (['harmony', 'timbre', 'dynamics'] as const).map(k => ({ left: W[k].name, right: W[k].means })),
          why: bi('Harmony notes together, timbre what makes it different, dynamics loud-soft.', 'हारमनी साथ स्वर, नाद की जाति पहचान, गतिविज्ञान तेज़-धीमी आवाज़।'),
        },
        {
          prompt: bi('Match what you see to the music word.', 'जो दिखता है उसे संगीत के शब्द से मिलाओ।'),
          pairs: [
            { left: bi('Beats far apart', 'दूर-दूर मात्राएँ'), right: bi('Slow tempo', 'धीमी लय') },
            { left: bi('Beats close together', 'पास-पास मात्राएँ'), right: bi('Fast tempo', 'तेज़ लय') },
            { left: bi('Marks growing bigger', 'बड़े होते निशान'), right: bi('Getting louder', 'आवाज़ तेज़ होना') },
            { left: bi('Two notes stacked', 'एक पर एक दो स्वर'), right: W.harmony.name },
            { left: bi('Notes climbing up', 'ऊपर चढ़ते स्वर'), right: bi('Higher pitch', 'ऊँची तारता') },
          ],
          why: bi('Each music idea has a shape you can see.', 'संगीत के हर विचार का एक आकार है जो दिखता है।'),
        },
        {
          prompt: bi('Match the song facts.', 'गीत की बातें मिलाओ।'),
          pairs: [
            { left: SONGS.flag.name, right: SONGS.flag.language },
            { left: SONGS.chamba.name, right: SONGS.chamba.language },
            { left: SONGS.flag.by, right: bi('A poet who loved India', 'भारत से प्रेम करने वाले कवि') },
            { left: bi('Shimla', 'शिमला'), right: bi('A hill town in a song', 'गीत में एक पहाड़ी शहर') },
          ],
          why: bi('One song is from Kerala, one from the hills of Himachal.', 'एक गीत केरल का है, एक हिमाचल के पहाड़ों का।'),
        },
        {
          prompt: bi('Match the chart rows for 7 am.', 'प्रातः 7 बजे की सारणी की पंक्तियाँ मिलाओ।'),
          pairs: [
            { left: CHART_ROWS[1] ?? bi('Place', 'स्थान'), right: CHART[0].place },
            { left: CHART_ROWS[2] ?? bi('Event', 'आयोजन'), right: CHART[0].event },
            { left: CHART_ROWS[3] ?? bi('Sound/music', 'ध्वनि/संगीत'), right: CHART[0].kind },
            { left: CHART_ROWS[4] ?? bi('I feel', 'मुझे लगा'), right: CHART[0].feel },
          ],
          why: bi('At 7 am the alarm rings by the bed, and the child feels grumpy.', 'प्रातः 7 बजे बिस्तर के पास घंटी बजती है, और बच्चा चिड़चिड़ा होता है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch11-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the notes from low to high.', 'स्वरों को नीचे से ऊपर के क्रम में लगाओ।'),
          items: [bi('Sa', 'सा'), bi('Re', 'रे'), bi('Ga', 'ग'), bi('Ma', 'म'), bi('Pa', 'प')],
          why: bi('Sa is the lowest step. Each next note is one step higher.', 'सा सबसे नीचे है। हर अगला स्वर एक पायदान ऊँचा है।'),
        },
        {
          prompt: bi('Order the notes from high to low.', 'स्वरों को ऊपर से नीचे के क्रम में लगाओ।'),
          items: [bi('Ni', 'नि'), bi('Dha', 'ध'), bi('Pa', 'प'), bi('Ma', 'म')],
          why: bi('Coming down the stairs: Ni, Dha, Pa, Ma.', 'सीढ़ी से नीचे आते हुए: नि, ध, प, म।'),
        },
        {
          prompt: bi('How do you make and share a music chart?', 'संगीत सारणी कैसे बनाते और साझा करते हैं?'),
          items: [bi('Draw a chart of your day', 'अपने दिन की सारणी बनाओ'), bi('Mark the times and places', 'समय और स्थान लिखो'), bi('Write how each one feels', 'हर बार कैसा लगा, लिखो'), bi('Share it with a classmate', 'सहपाठी के साथ साझा करो'), bi('Find what is the same', 'देखो क्या एक जैसा है')],
          why: bi('Make the chart, fill it, then share and compare.', 'सारणी बनाओ, भरो, फिर साझा करो और मिलाओ।'),
        },
        {
          prompt: bi('Order from softest to loudest.', 'सबसे धीमी से सबसे तेज़ आवाज़ तक लगाओ।'),
          items: [bi('Very soft', 'बहुत धीमी'), bi('Soft', 'धीमी'), bi('Loud', 'तेज़'), bi('Very loud', 'बहुत तेज़')],
          why: bi('Dynamics go from soft to loud, like marks growing bigger.', 'गतिविज्ञान धीमी से तेज़ की ओर, जैसे निशान बड़े होते हैं।'),
        },
        {
          prompt: bi('Order these steps from slowest tempo to fastest.', 'इन चालों को सबसे धीमी लय से सबसे तेज़ तक लगाओ।'),
          items: [bi('Walking slowly', 'धीरे चलना'), bi('Walking', 'चलना'), bi('Walking quickly', 'तेज़ चलना'), bi('Running', 'दौड़ना')],
          why: bi('The steps come closer together as you speed up.', 'तेज़ होने पर कदम पास-पास आते हैं।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch11-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Is it about speed or about high and low?', 'यह गति के बारे में है या ऊँचे-नीचे के?'),
          bins: [bi('Tempo (speed)', 'लय (गति)'), bi('Pitch (high, low)', 'तारता (ऊँचा, नीचा)')],
          items: [
            { text: bi('Fast', 'तेज़'), bin: 0 },
            { text: bi('Slow', 'धीमी'), bin: 0 },
            { text: bi('Beats close together', 'पास-पास मात्राएँ'), bin: 0 },
            { text: bi('High note', 'ऊँचा स्वर'), bin: 1 },
            { text: bi('Low note', 'नीचा स्वर'), bin: 1 },
            { text: bi('Top of the stairs', 'सीढ़ी के ऊपर'), bin: 1 },
          ],
          why: bi('Tempo is speed. Pitch is how high or low.', 'लय गति है। तारता ऊँचाई या नीचाई है।'),
        },
        {
          prompt: bi('Which song does it belong to?', 'यह किस गीत की बात है?'),
          bins: [bi('Flag Song', 'ध्वज गीत'), bi('Chamba song', 'चंबा गीत')],
          items: [
            { text: SONGS.flag.language, bin: 0 },
            { text: SONGS.flag.by, bin: 0 },
            { text: SONGS.flag.theme, bin: 0 },
            { text: SONGS.chamba.language, bin: 1 },
            { text: bi('Pahari folk song', 'पहाड़ी लोकगीत'), bin: 1 },
            { text: SONGS.chamba.theme, bin: 1 },
          ],
          why: bi('The Flag Song is from Kerala. The Chamba song is from Himachal.', 'ध्वज गीत केरल का है। चंबा गीत हिमाचल का है।'),
        },
        {
          prompt: bi('Do you see this music, or feel it?', 'यह संगीत तुम देखते हो या महसूस करते हो?'),
          bins: [bi('See it', 'देखो'), bi('Feel it', 'महसूस करो')],
          items: [
            seeOrFeel(bi('A drummer playing', 'ढोल बजाता व्यक्ति'), 0),
            seeOrFeel(bi('Children dancing', 'नाचते बच्चे'), 0),
            seeOrFeel(bi('Song words on a screen', 'स्क्रीन पर गीत के शब्द'), 0),
            seeOrFeel(bi('A phone alarm buzzing', 'फ़ोन की घंटी का कंपन'), 1),
            seeOrFeel(bi('A hand on a drum', 'ढोल पर रखा हाथ'), 1),
            seeOrFeel(bi('The floor shaking', 'ज़मीन का काँपना'), 1),
          ],
          why: bi('Some music reaches the eyes. Some reaches the body as a shake.', 'कुछ संगीत आँखों तक पहुँचता है। कुछ शरीर तक कंपन बनकर।'),
        },
        {
          prompt: bi('In the rhythm picture, is each box a beat or a gap?', 'ताल के चित्र में हर खाना मात्रा है या विराम?'),
          bins: [bi('Beat', 'मात्रा'), bi('Gap', 'विराम')],
          items: RHYTHM.map((on, i) => ({ text: bi(`Box ${i + 1}`, `खाना ${i + 1}`), bin: on ? 0 : 1 })),
          why: bi(`Filled boxes are beats. Boxes ${RHYTHM.flatMap((b, i) => (b ? [] : [i + 1])).join(', ')} are empty gaps.`, `भरे खाने मात्राएँ हैं। खाने ${RHYTHM.flatMap((b, i) => (b ? [] : [i + 1])).join(', ')} खाली विराम हैं।`),
        },
        {
          prompt: bi('In the book’s chart, was it a sound or music?', 'किताब की सारणी में यह ध्वनि थी या संगीत?'),
          bins: [CHART[0].kind, CHART[1].kind],
          items: [
            { text: CHART[0].event, bin: 0 },
            { text: CHART[1].event, bin: 1 },
            { text: CHART[0].feel, bin: 0 },
            { text: CHART[1].feel, bin: 1 },
          ],
          why: bi('The alarm was a sound and felt grumpy. The radio prayers were music and felt calm.', 'घंटी ध्वनि थी और चिड़चिड़ा लगा। रेडियो की प्रार्थना संगीत थी और शांत लगा।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch11-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The speed of music is called ___.', 'संगीत की गति को ___ कहते हैं।'), ...choose(W.tempo.name, [W.pitch.name, W.timbre.name], 0), why: bi('Tempo means speed: fast or slow.', 'लय का अर्थ है गति: तेज़ या धीमी।') },
        { sentence: bi('A tune made of notes in a pattern is a ___.', 'स्वरों के क्रम से बनी धुन ___ है।'), ...choose(W.melody.name, [W.dynamics.name, W.harmony.name], 1), why: bi('A melody is notes in a pattern.', 'राग (धुन) स्वरों का क्रम है।') },
        { sentence: bi('Louder and softer is called ___.', 'तेज़ और धीमी आवाज़ को ___ कहते हैं।'), ...choose(W.dynamics.name, [W.rhythm.name, W.tempo.name], 2), why: bi('Dynamics is about how loud or soft.', 'गतिविज्ञान आवाज़ की तीव्रता के बारे में है।') },
        { sentence: bi('Vallathol wrote the Flag Song in ___.', 'वल्लथोल ने ध्वज गीत ___ में लिखा।'), ...choose(SONGS.flag.language, [SONGS.chamba.language, bi('Marathi', 'मराठी')], 0), why: bi('Malayalam is the language of Kerala, Vallathol’s home.', 'मलयालम केरल की भाषा है, जहाँ वल्लथोल रहते थे।') },
        { sentence: bi('Chamba Kitni Door is a folk song from ___.', '‘चंबा कितनी दूर’ ___ का लोकगीत है।'), ...choose(bi('Himachal Pradesh', 'हिमाचल प्रदेश'), [bi('Kerala', 'केरल'), bi('Assam', 'असम')], 1), why: bi('It is a Pahari song from the hills of Himachal Pradesh.', 'यह हिमाचल प्रदेश के पहाड़ों का गीत है।') },
        { sentence: bi(`The fast row fits ___ beats where the slow row fits ${SLOW_BEATS}.`, `जहाँ धीमी पंक्ति में ${SLOW_BEATS} मात्राएँ हैं, वहीं तेज़ पंक्ति में ___ हैं।`), ...choose(num(FAST_BEATS), [num(SLOW_BEATS), num(SLOW_BEATS + 1)], 2), why: bi('Twice as fast fits twice as many beats.', 'दुगुनी तेज़ लय में दुगुनी मात्राएँ आती हैं।') },
      ],
    },
  ],
};
