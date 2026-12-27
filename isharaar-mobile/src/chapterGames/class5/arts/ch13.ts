/**
 * Chapter games for Class 5 Arts, chapter 13: Building Blocks (स्वर-संरचना). Book: Bansuri, eebu113.pdf / ehbu113.pdf.
 * Game ids start with `c5-arts-ch13-`. Test: __tests__/chapterGames/class5/arts/ch13.test.ts.
 * Breath is a box of counts, sound is a wave, notes are steps and dots on a melody graph; nothing needs hearing.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { breathBox, choose, melody, noteStairs, num, SWARA, wave } from '@/lineart/gen/class5/arts/ch10to19-kit';
import {
  BREATH_COUNT,
  BREATH_PARTS,
  GEETHAMS,
  group,
  JOURNAL_ROWS,
  KHAMAJ,
  notes,
  PATTERN_1_SHAPE,
  PATTERN_4_SHAPE,
  PRACTICE_HOURS,
  PRACTICE_NAMES,
  SAPTA_SWARA,
  VEDIC_NOTES,
} from '@/lineart/lessons/class5/arts/ch13';
import type { Bi } from '@/lineart/scene';

const P = PRACTICE_NAMES;
const skipsOf = (used: readonly number[]) => [0, 1, 2, 3, 4, 5, 6, 7].filter(i => !used.includes(i));
const item = (text: Bi, bin: number) => ({ text, bin });

export const CHAPTER_13_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 13,
  topicId: 'class5.arts.13',
  games: [
    {
      id: 'c5-arts-ch13-quiz',
      kind: 'quiz',
      title: bi('Building blocks quiz', 'स्वर-संरचना प्रश्नोत्तरी'),
      intro: bi('Look at each picture. Choose one answer.', 'हर चित्र देखो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('This box shows a way of breathing. What is it called?', 'यह डिब्बा श्वास लेने का एक तरीका दिखाता है। इसे क्या कहते हैं?'),
          ...choose(bi('Box breathing', 'प्राणायाम (बॉक्स ब्रीदिंग)'), [bi('Riyaaz', 'रियाज़'), bi('Bandish', 'बंदिश')], 0),
          why: bi('In, hold, out, hold: four equal sides, like a box.', 'अंदर, रोको, बाहर, रोको: चार बराबर भुजाएँ, डिब्बे जैसी।'),
          scene: picture(d => breathBox(d, [160, 116], 130, BREATH_PARTS, { start: 0.2, every: 0.8, count: BREATH_COUNT })),
        },
        {
          question: bi('Which kind of sound has an even, steady wave like this?', 'किस ध्वनि की लहर ऐसी समान और स्थिर होती है?'),
          ...choose(bi('Naada (musical sound)', 'नाद (संगीतमय ध्वनि)'), [bi('Traffic noise', 'यातायात का शोर'), bi('A blaring horn', 'तेज़ भोंपू')], 1),
          why: bi('Musical sound vibrates in a regular, steady pattern.', 'संगीतमय ध्वनि नियमित, स्थिर ढंग से काँपती है।'),
          scene: picture(d => wave(d, 30, 290, 120, true, { at: 0.2, amp: 30, role: 'primary' })),
        },
        {
          question: bi('Which raga leaves out Ma and Ni?', 'कौन-सा राग म और नि छोड़ देता है?'),
          ...choose(GEETHAMS.varaVina.raga, [KHAMAJ.name, GEETHAMS.padumanabha.raga], 2),
          why: bi('Mohana uses only Sa, Re, Ga, Pa and Dha.', 'मोहना में सिर्फ़ सा, रे, ग, प और ध हैं।'),
          scene: picture(d => noteStairs(d, SWARA, { x0: 40, x1: 280, base: 200, rise: 20, start: 0.2, every: 0.15, skip: skipsOf(GEETHAMS.varaVina.up), size: 13 })),
        },
        {
          question: bi('These stairs go up and skip Re. Which raga is it?', 'ये सीढ़ियाँ ऊपर जाते हुए रे छोड़ती हैं। कौन-सा राग है?'),
          ...choose(KHAMAJ.name, [GEETHAMS.varaVina.raga, GEETHAMS.padumanabha.raga], 0),
          why: bi('Going up, Khamaj jumps from Sa straight to Ga. Re is skipped.', 'खमाज आरोह: सा ग म प ध नि सां। ऊपर जाते रे छूटता है।'),
          scene: picture(d => noteStairs(d, SWARA, { x0: 40, x1: 280, base: 200, rise: 20, start: 0.2, every: 0.15, skip: skipsOf(KHAMAJ.aroh), size: 13 })),
        },
        {
          question: bi('Read each dot’s height on the left. Which group is this?', 'हर बिंदु की ऊँचाई बाईं ओर पढ़ो। यह कौन-सा समूह है?'),
          ...choose(group(PATTERN_1_SHAPE, 1), [group(PATTERN_1_SHAPE, 0), notes([1, 2, 3, 1])], 1),
          why: bi('It starts on R, jumps up to M, then steps down to G and R.', 'यह रे से शुरू होकर म तक कूदता है, फिर ग और रे पर उतरता है।'),
          scene: picture(d => melody(d, [PATTERN_1_SHAPE.map(n => n + 1)], [], { x0: 110, x1: 270, base: 196, dy: 30, top: 4, start: 0.2, every: 0.5, names: SWARA })),
        },
        {
          question: bi('How many notes did Vedic chanting have at first?', 'शुरू में वैदिक गायन में कितने स्वर थे?'),
          ...choose(num(VEDIC_NOTES.length), [num(SAPTA_SWARA), num(5)], 2),
          why: bi('Three: Anudatta (lower), Udatta (middle) and Svarita (higher).', 'तीन: अनुदात्त (नीचा), उदात्त (मध्यम) और स्वरित (ऊँचा)।'),
          scene: picture(d => noteStairs(d, VEDIC_NOTES.map(v => v.name), { x0: 40, x1: 280, base: 196, rise: 40, start: 0.2, every: 0.5, size: 13 })),
        },
      ],
    },
    {
      id: 'c5-arts-ch13-true-false',
      kind: 'true_false',
      title: bi('True or false: building blocks', 'सही या गलत: स्वर-संरचना'),
      rounds: [
        { statement: bi('In box breathing, every part lasts 4 counts.', 'प्राणायाम में हर भाग 4 गिनती का होता है।'), isTrue: true, why: bi('In 4, hold 4, out 4, hold 4.', 'अंदर 4, रोको 4, बाहर 4, रोको 4।') },
        { statement: bi('Box breathing can help you calm down when you are angry.', 'गुस्सा आने पर प्राणायाम मन शांत करने में मदद करता है।'), isTrue: true, why: bi('Slow, even breathing calms the body.', 'धीमी, बराबर श्वास शरीर को शांत करती है।') },
        { statement: bi('Every dhwani (sound) is naada (musical sound).', 'हर ध्वनि नाद (संगीतमय ध्वनि) होती है।'), isTrue: false, why: bi('Only sound with a regular, steady vibration is naada. Traffic noise is not.', 'सिर्फ़ नियमित, स्थिर कंपन वाली ध्वनि नाद है। यातायात का शोर नहीं।') },
        { statement: bi('The seven notes grew from the chanting of the Samaveda.', 'सात स्वर सामवेद के गायन से विकसित हुए।'), isTrue: true, why: bi('Three Vedic notes slowly grew into seven.', 'तीन वैदिक स्वर धीरे-धीरे सात बने।') },
        { statement: bi('Raga Mohana uses all seven notes.', 'राग मोहना में सातों स्वर हैं।'), isTrue: false, why: bi('It uses only 5: Sa, Re, Ga, Pa, Dha.', 'इसमें सिर्फ़ 5 हैं: सा, रे, ग, प, ध।') },
        { statement: bi('Purandara Dasa composed Padumanabha.', 'पदुमनाभ की रचना पुरंदर दास ने की।'), isTrue: true, why: bi('It is a geetham in raga Malahari.', 'यह राग मल्लहरि में गीतम है।') },
        { statement: bi('Great artists practised only a few minutes a week.', 'महान कलाकार हफ़्ते में सिर्फ़ कुछ मिनट अभ्यास करते थे।'), isTrue: false, why: bi(`Many practised ${PRACTICE_HOURS[0]} to ${PRACTICE_HOURS[1]} hours a day.`, `कई ने रोज़ ${PRACTICE_HOURS[0]}–${PRACTICE_HOURS[1]} घंटे अभ्यास किया।`) },
      ],
    },
    {
      id: 'c5-arts-ch13-match',
      kind: 'match',
      title: bi('Match the music words', 'संगीत के शब्द मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each word to its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Dhwani', 'ध्वनि'), right: bi('Any sound', 'कोई भी आवाज़') },
            { left: bi('Naada', 'नाद'), right: bi('Musical sound', 'संगीतमय ध्वनि') },
            { left: bi('Riyaaz', 'रियाज़'), right: bi('Regular practice', 'नियमित अभ्यास') },
            { left: bi('Bandish', 'बंदिश'), right: bi('A fixed song in a raag', 'राग में बंधी रचना') },
          ],
          why: bi('Dhwani is sound, naada is musical sound, riyaaz is practice, a bandish is a composition.', 'ध्वनि आवाज़, नाद संगीतमय ध्वनि, रियाज़ अभ्यास, बंदिश रचना।'),
        },
        {
          prompt: bi('Match each Vedic note to its height.', 'हर वैदिक स्वर को उसकी ऊँचाई से मिलाओ।'),
          pairs: VEDIC_NOTES.map(v => ({ left: v.name, right: v.means })),
          why: bi('Anudatta lower, Udatta middle, Svarita higher.', 'अनुदात्त नीचा, उदात्त मध्यम, स्वरित ऊँचा।'),
        },
        {
          prompt: bi('Match each song to its raga.', 'हर गीत को उसके राग से मिलाओ।'),
          pairs: [
            { left: GEETHAMS.varaVina.name, right: GEETHAMS.varaVina.raga },
            { left: GEETHAMS.padumanabha.name, right: GEETHAMS.padumanabha.raga },
            { left: bi('Our bandish', 'हमारी बंदिश'), right: KHAMAJ.name },
          ],
          why: bi('Vara Vina in Mohana, Padumanabha in Malahari, the bandish in Khamaj.', 'वर वीणा मोहना में, पदुमनाभ मल्लहरि में, बंदिश खमाज में।'),
        },
        {
          prompt: bi('Match the box breathing parts.', 'प्राणायाम के भाग मिलाओ।'),
          pairs: [
            { left: bi('First side', 'पहली भुजा'), right: bi('Breathe in', 'श्वास लो') },
            { left: bi('Second side', 'दूसरी भुजा'), right: bi('Hold', 'रोको') },
            { left: bi('Third side', 'तीसरी भुजा'), right: bi('Breathe out', 'श्वास छोड़ो') },
            { left: bi('Each side', 'हर भुजा'), right: bi(`${BREATH_COUNT} counts`, `${BREATH_COUNT} गिनती`) },
          ],
          why: bi('In, hold, out, hold; 4 counts each.', 'अंदर, रोको, बाहर, रोको; हर एक 4 गिनती।'),
        },
        {
          prompt: bi('Match each word for going up or down.', 'ऊपर-नीचे जाने के शब्द मिलाओ।'),
          pairs: [
            { left: bi('Aroh', 'आरोह'), right: bi('Notes going up', 'ऊपर जाते स्वर') },
            { left: bi('Avroh', 'अवरोह'), right: bi('Notes coming down', 'नीचे आते स्वर') },
            { left: bi('Sthayi', 'स्थायी'), right: bi('First part of a bandish', 'बंदिश का पहला भाग') },
            { left: bi('Antara', 'अंतरा'), right: bi('Second part of a bandish', 'बंदिश का दूसरा भाग') },
          ],
          why: bi('Aroh climbs, avroh comes down; sthayi comes first, then antara.', 'आरोह चढ़ता, अवरोह उतरता; पहले स्थायी, फिर अंतरा।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch13-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the four parts of box breathing in order.', 'प्राणायाम के चार भाग क्रम में लगाओ।'),
          items: [bi('Breathe in for 4', '4 तक श्वास लो'), bi('Hold for 4', '4 तक रोको'), bi('Breathe out for 4', '4 तक श्वास छोड़ो'), bi('Hold again for 4', 'फिर 4 तक रोको')],
          why: bi('In, hold, out, hold, then start again.', 'अंदर, रोको, बाहर, रोको, फिर दोबारा।'),
        },
        {
          prompt: bi('Order the groups of this sargam pattern.', 'इस सरगम के समूह क्रम में लगाओ।'),
          items: [0, 1, 2, 3].map(k => group(PATTERN_1_SHAPE, k)),
          why: bi('Each group has the same shape, one step higher.', 'हर समूह का आकार वही है, एक सीढ़ी ऊपर।'),
        },
        {
          prompt: bi('Order these pairs.', 'इन जोड़ों को क्रम में लगाओ।'),
          items: [0, 1, 2, 3, 4].map(k => group(PATTERN_4_SHAPE, k)),
          why: bi('Each pair starts one step higher and steps down by one.', 'हर जोड़ा एक सीढ़ी ऊपर से शुरू होकर एक नीचे उतरता है।'),
        },
        {
          prompt: bi('Order the Vedic notes from low to high.', 'वैदिक स्वरों को नीचे से ऊपर लगाओ।'),
          items: VEDIC_NOTES.map(v => v.name),
          why: bi('Anudatta is lower, Udatta middle, Svarita higher.', 'अनुदात्त नीचा, उदात्त मध्यम, स्वरित ऊँचा।'),
        },
        {
          prompt: bi('Order the Khamaj aroh, going up.', 'खमाज का आरोह, ऊपर जाते हुए, क्रम में लगाओ।'),
          items: [0, 2, 3, 4, 5].map(i => SWARA[i] ?? bi('?', '?')),
          why: bi('Sa, then Ga (Re is skipped), Ma, Pa, Dha.', 'सा, फिर ग (रे छूटता है), म, प, ध।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch13-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Is it just a sound, or musical sound?', 'यह सिर्फ़ ध्वनि है या संगीतमय ध्वनि?'),
          bins: [bi('Dhwani (sound)', 'ध्वनि'), bi('Naada (musical)', 'नाद')],
          items: [
            item(bi('Traffic noise', 'यातायात का शोर'), 0),
            item(bi('A blaring horn', 'तेज़ भोंपू'), 0),
            item(bi('A train passing', 'गुज़रती रेलगाड़ी'), 0),
            item(bi('A veena being played', 'बजती वीणा'), 1),
            item(bi('A sung raag', 'गाया गया राग'), 1),
            item(bi('A flute tune', 'बाँसुरी की धुन'), 1),
          ],
          why: bi('Naada has a regular, steady vibration. Noise is uneven.', 'नाद का कंपन नियमित और स्थिर है। शोर असमान है।'),
        },
        {
          prompt: bi('Is it Carnatic or Hindustani, in this chapter?', 'इस अध्याय में यह कर्नाटक है या हिंदुस्तानी?'),
          bins: [bi('Carnatic', 'कर्नाटक'), bi('Hindustani', 'हिंदुस्तानी')],
          items: [
            item(GEETHAMS.varaVina.name, 0),
            item(GEETHAMS.padumanabha.name, 0),
            item(bi('Geetham', 'गीतम'), 0),
            item(KHAMAJ.name, 1),
            item(bi('Bandish', 'बंदिश'), 1),
            item(bi('Aroh and avroh', 'आरोह और अवरोह'), 1),
          ],
          why: bi('Geethams are Carnatic. The Khamaj bandish is Hindustani.', 'गीतम कर्नाटक संगीत के हैं। खमाज की बंदिश हिंदुस्तानी है।'),
        },
        {
          prompt: bi('Does Raga Mohana use this note?', 'क्या राग मोहना में यह स्वर है?'),
          bins: [bi('Uses it', 'है'), bi('Leaves it out', 'नहीं है')],
          items: [0, 1, 2, 3, 4, 5, 6].map(i => item(SWARA[i] ?? bi('?', '?'), (GEETHAMS.varaVina.up as readonly number[]).includes(i) ? 0 : 1)),
          why: bi('Mohana: Sa, Re, Ga, Pa, Dha. No Ma, no Ni.', 'मोहना: सा, रे, ग, प, ध। म और नि नहीं।'),
        },
        {
          prompt: bi('Does it go in a practice journal?', 'क्या यह अभ्यास पत्रिका में लिखते हैं?'),
          bins: [bi('Write it', 'लिखो'), bi('Not needed', 'ज़रूरी नहीं')],
          items: [
            ...JOURNAL_ROWS.slice(0, 4).map(r => item(r, 0)),
            item(bi('Your best friend’s phone', 'दोस्त का फ़ोन नंबर'), 1),
            item(bi('Today’s weather', 'आज का मौसम'), 1),
          ],
          why: bi('A journal tracks the date, time, length, what you practised and how you felt.', 'पत्रिका में तिथि, समय, अवधि, क्या अभ्यास किया और कैसा लगा, लिखते हैं।'),
        },
        {
          prompt: bi('Is it about breath or about practice?', 'यह श्वास के बारे में है या अभ्यास के?'),
          bins: [bi('Breath', 'श्वास'), bi('Practice', 'अभ्यास')],
          items: [
            item(bi('Hold for 4 counts', '4 गिनती तक रोको'), 0),
            item(bi('Like a car engine', 'गाड़ी के इंजन जैसी'), 0),
            item(bi('Smooth and steady', 'सुचारू और नियमित'), 0),
            item(P[0] ?? bi('riyaaz', 'रियाज़'), 1),
            item(P[2] ?? bi('saadhakam', 'साधना'), 1),
            item(bi(`${PRACTICE_HOURS[0]}–${PRACTICE_HOURS[1]} hours a day`, `रोज़ ${PRACTICE_HOURS[0]}–${PRACTICE_HOURS[1]} घंटे`), 1),
          ],
          why: bi('Breath powers singing. Practice makes it better each day.', 'श्वास गायन की शक्ति है। अभ्यास से रोज़ सुधार होता है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch13-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi(`Pattern: ${group(PATTERN_1_SHAPE, 0).en}, ${group(PATTERN_1_SHAPE, 1).en}, ___`, `सरगम: ${group(PATTERN_1_SHAPE, 0).hi}, ${group(PATTERN_1_SHAPE, 1).hi}, ___`), ...choose(group(PATTERN_1_SHAPE, 2), [group(PATTERN_1_SHAPE, 0), notes([2, 3, 4, 2])], 0), why: bi('Same shape, one step higher: start on G.', 'वही आकार, एक सीढ़ी ऊपर: ग से शुरू।') },
        { sentence: bi(`Pairs: ${group(PATTERN_4_SHAPE, 0).en}, ${group(PATTERN_4_SHAPE, 1).en}, ${group(PATTERN_4_SHAPE, 2).en}, ___`, `जोड़े: ${group(PATTERN_4_SHAPE, 0).hi}, ${group(PATTERN_4_SHAPE, 1).hi}, ${group(PATTERN_4_SHAPE, 2).hi}, ___`), ...choose(group(PATTERN_4_SHAPE, 3), [notes([3, 4]), group(PATTERN_4_SHAPE, 1)], 1), why: bi('Start one step higher, on P, then step down to M.', 'एक सीढ़ी ऊपर, प से शुरू, फिर म पर उतरो।') },
        { sentence: bi('Musical sound with a steady vibration is called ___.', 'स्थिर कंपन वाली संगीतमय ध्वनि को ___ कहते हैं।'), ...choose(bi('naada', 'नाद'), [bi('dhwani', 'ध्वनि'), bi('riyaaz', 'रियाज़')], 2), why: bi('Naada is musical sound.', 'नाद संगीतमय ध्वनि है।') },
        { sentence: bi('Our breath is like the ___ of a car.', 'हमारी श्वास गाड़ी के ___ जैसी है।'), ...choose(bi('engine', 'इंजन'), [bi('wheel', 'पहिए'), bi('horn', 'भोंपू')], 0), why: bi('An engine gives a car its power. Breath powers singing.', 'इंजन गाड़ी को शक्ति देता है। श्वास गायन को।') },
        { sentence: bi(`One cycle of the Khamaj bandish has ___ beats.`, `खमाज बंदिश के एक चक्र में ___ मात्राएँ हैं।`), ...choose(num(KHAMAJ.beats), [num(8), num(12)], 1), why: bi('Each line fits 16 beats.', 'हर पंक्ति 16 मात्राओं में आती है।') },
        { sentence: bi('Regular practice is also called ___.', 'नियमित अभ्यास को ___ भी कहते हैं।'), ...choose(P[2] ?? bi('saadhakam', 'साधना'), [bi('aroh', 'आरोह'), bi('tala', 'ताल')], 2), why: bi('Riyaaz, abhyaasa and saadhakam all mean practice.', 'रियाज़, अभ्यास और साधना, सबका अर्थ अभ्यास है।') },
      ],
    },
  ],
};
