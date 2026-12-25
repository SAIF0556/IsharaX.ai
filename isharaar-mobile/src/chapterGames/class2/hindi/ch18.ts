/**
 * Chapter games for Class 2 Hindi, chapter 18: The Lion and the Mouse (शेर और चूहे की दोस्ती). Book: Sarangi,
 * bhsr118.pdf. Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c2-hindi-ch18-`. Test: __tests__/chapterGames/class2/hindi/ch18.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, thing } from '@/lineart/gen/figures';
import { cot, mouse, net } from '@/lineart/gen/class2/hindi/ch10to18-glyphs';
import { akshars, hi, partsWithLetter } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { lion } from '@/lineart/gen/hindi/ch12-art';
import { NOT_TRA, TRA, TRA_WORDS, WHO_DID } from '@/lineart/lessons/class2/hindi/ch18';

const words = (list: readonly string[]) => list.map(hi);
const sorted = (list: ReadonlyArray<readonly [string, 0 | 1]>) => list.map(([w, bin]) => ({ text: hi(w), bin }));
const hasTra = (w: string): 0 | 1 => (partsWithLetter(w, TRA).length > 0 ? 0 : 1);

export const CHAPTER_18_GAMES: ChapterGames = {
  klass: 2,
  subject: 'hindi',
  chapter: 18,
  topicId: 'class2.hindi.18',
  games: [
    {
      id: 'c2-hindi-ch18-quiz',
      kind: 'quiz',
      title: bi('The lion and the mouse', 'शेर और चूहा'),
      intro: bi('Choose the right answer.', 'सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Who is this?', 'यह कौन है?'),
          options: words(['चूहा', 'खरगोश', 'बिल्ली']),
          answer: 0,
          why: bi('A small round body, round ear, long tail: a mouse.', 'छोटा गोल शरीर, गोल कान, लंबी पूँछ: चूहा।'),
          scene: picture(d => glyph(d, mouse, { at: [160, 190], size: 60, standing: true })),
        },
        {
          question: bi('What is the lion caught in?', 'शेर किसमें फँसा है?'),
          options: words(['जाल', 'पिंजरा', 'गड्ढा']),
          answer: 0,
          why: bi('The hunter’s net: जाल.', 'शिकारी का जाल।'),
          scene: picture(d => {
            glyph(d, lion, { at: [160, 196 - 0.85 * 80], size: 80 });
            glyph(d, net, { at: [166, 140], size: 70 });
          }),
        },
        { question: bi('Whose tail went under the lion’s paw?', 'शेर के पंजे के नीचे किसकी पूँछ आई?'), options: words(['बंदर की', 'चूहे की', 'हिरण की']), answer: 1, why: bi('The little mouse’s tail.', 'नन्हे चूहे की पूँछ।') },
        { question: bi('How did the mouse cut the net?', 'चूहे ने जाल कैसे काटा?'), options: [bi('With scissors', 'कैंची से'), bi('With a knife', 'चाकू से'), bi('With sharp teeth', 'पैने दाँतों से')], answer: 2, why: bi('He gnawed it with his sharp teeth.', 'उसने पैने दाँतों से कुतरा।') },
        {
          question: bi('Four legs, cannot walk, gives everyone rest. What is it?', 'चार पाँव, चल नहीं पाती, सबको आराम देती है। क्या है?'),
          options: words(['चारपाई', 'पतंग', 'आसमान']),
          answer: 0,
          why: bi('A चारपाई (cot) has four legs.', 'चारपाई के चार पाँव होते हैं।'),
          scene: picture(d => glyph(d, cot, { at: [160, 190], size: 110, standing: true })),
        },
        {
          question: bi('No wings, yet it flies on a string. What is it?', 'पंख नहीं, फिर भी डोर से उड़ती है। क्या है?'),
          options: words(['चारपाई', 'पतंग', 'चिड़िया']),
          answer: 1,
          why: bi('A kite flies on its string.', 'पतंग डोर से उड़ती है।'),
          scene: picture(d => thing(d, 'kite', { at: [160, 110], size: 60 })),
        },
      ],
    },
    {
      id: 'c2-hindi-ch18-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The lion let the mouse go.', 'शेर ने चूहे को छोड़ दिया।'), isTrue: true, why: bi('He lifted his foot.', 'उसने पैर हटा लिया।') },
        { statement: bi('The elephant came and cut the net.', 'हाथी ने आकर जाल काटा।'), isTrue: false, why: bi('No big animal came; the mouse did it.', 'कोई बड़ा जानवर नहीं आया; चूहे ने काटा।') },
        { statement: bi('A hunter spread the net.', 'जाल शिकारी ने बिछाया।'), isTrue: true, why: bi('To catch animals.', 'जानवर पकड़ने को।') },
        { statement: bi('A friend hitting you is safe.', 'मित्र का मारना सुरक्षित है।'), isTrue: false, why: bi('Being hurt is unsafe.', 'चोट पहुँचाना असुरक्षित है।') },
        { statement: bi('Father playing with you is safe.', 'पिताजी का साथ खेलना सुरक्षित है।'), isTrue: true, why: bi('No danger, no hurt.', 'कोई खतरा नहीं, कोई चोट नहीं।') },
        { statement: bi('दोस्त has the letter त्र.', 'दोस्त में त्र है।'), isTrue: false, why: bi('दोस्त has स्त, not त्र.', 'दोस्त में स्त है, त्र नहीं।') },
      ],
    },
    {
      id: 'c2-hindi-ch18-fill-blank',
      kind: 'fill_blank',
      title: bi('Who did it?', 'किसने किया?'),
      intro: bi('Fill in who did it in the story.', 'कहानी याद करके भरो।'),
      rounds: [
        { sentence: bi('___ शान से चला जा रहा था।', '___ शान से चला जा रहा था।'), options: words([WHO_DID.walkedProudly, 'चूहा', 'शिकारी']), answer: 0, why: bi('The lion walked proudly.', 'शेर शान से चल रहा था।') },
        { sentence: bi('___ ने अपना पैर हटाया।', '___ ने अपना पैर हटाया।'), options: words(['चूहे', 'शेर', 'शिकारी']), answer: 1, why: bi('The lion lifted his foot.', 'शेर ने पैर हटाया।') },
        { sentence: bi('___ ने जाल बिछाया।', '___ ने जाल बिछाया।'), options: words(['शेर', 'चूहे', WHO_DID.spreadNet]), answer: 2, why: bi('The hunter spread the net.', 'शिकारी ने जाल बिछाया।') },
        { sentence: bi('___ भागा-भागा आया।', '___ भागा-भागा आया।'), options: words([WHO_DID.cameRunning, 'हाथी', 'भालू']), answer: 0, why: bi('The mouse came running.', 'चूहा भागा-भागा आया।') },
        { sentence: bi('मि___ (a friend)', 'मि___'), options: words(['त', TRA, 'र']), answer: 1, why: bi('मित्र is written with त्र.', 'मित्र में त्र है।') },
      ],
    },
    {
      id: 'c2-hindi-ch18-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      rounds: [
        {
          prompt: bi('What happened first?', 'पहले क्या हुआ?'),
          items: [bi('Tail under the paw', 'पंजे के नीचे पूँछ'), bi('Lion lets mouse go', 'शेर ने छोड़ा'), bi('Lion caught in net', 'शेर जाल में फँसा'), bi('Mouse cuts the net', 'चूहे ने जाल काटा')],
          why: bi('A kindness first, then the mouse returned it.', 'पहले शेर ने भलाई की, फिर चूहे ने।'),
        },
        { prompt: bi('Make the word शिकारी.', 'शब्द बनाओ: शिकारी'), items: words(akshars('शिकारी')), why: bi('शि + का + री = शिकारी.', 'शि + का + री = शिकारी।') },
        { prompt: bi('Make the word त्रिकोण.', 'शब्द बनाओ: त्रिकोण'), items: words(akshars('त्रिकोण')), why: bi('त्रि + को + ण = त्रिकोण.', 'त्रि + को + ण = त्रिकोण।') },
        { prompt: bi('Make the word खरगोश.', 'शब्द बनाओ: खरगोश'), items: words(akshars('खरगोश')), why: bi('ख + र + गो + श = खरगोश.', 'ख + र + गो + श = खरगोश।') },
        { prompt: bi('Make the sentence.', 'वाक्य बनाओ।'), items: words(['चूहे ने', 'जाल', 'काटा']), why: bi('चूहे ने जाल काटा.', 'चूहे ने जाल काटा।') },
      ],
    },
    {
      id: 'c2-hindi-ch18-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('What can each one do for a friend?', 'कौन दोस्त के लिए क्या कर सकता है?'),
          pairs: [
            { left: hi('चूहा'), right: bi('gnaw a net', 'जाल कुतरना') },
            { left: hi('बंदर'), right: bi('pick fruit from trees', 'पेड़ से फल तोड़ना') },
            { left: hi('चिड़िया'), right: bi('look from up high', 'ऊपर से देखना') },
          ],
          why: bi('Each animal helps in its own way.', 'हर जानवर अपने ढंग से मदद करता है।'),
        },
        {
          prompt: bi('Riddle and answer', 'पहेली और उत्तर'),
          pairs: [
            { left: bi('flies on a string', 'डोर से उड़े'), right: hi('पतंग') },
            { left: bi('pearls overhead', 'सिर पर मोती'), right: hi('आसमान') },
            { left: bi('four legs, gives rest', 'चार पाँव, आराम दे'), right: hi('चारपाई') },
          ],
        },
        {
          prompt: bi('Word and meaning', 'शब्द और अर्थ'),
          pairs: [
            { left: hi('मित्र'), right: bi('a friend', 'दोस्त') },
            { left: hi('पैने'), right: bi('sharp', 'तेज़ धार वाले') },
            { left: hi('आज़ाद'), right: bi('free', 'छूटा हुआ') },
            { left: hi('शिकारी'), right: bi('a hunter', 'जानवर पकड़ने वाला') },
          ],
        },
        {
          prompt: bi('How many play?', 'कितने खेलते हैं?'),
          pairs: [
            { left: hi('रस्सी कूद'), right: bi('alone', 'अकेले') },
            { left: hi('बैडमिंटन'), right: bi('in a pair', 'जोड़े में') },
            { left: hi('कबड्डी'), right: bi('in a group', 'समूह में') },
          ],
        },
        {
          prompt: bi('Opposites', 'उल्टे शब्द'),
          pairs: [
            { left: hi('सुरक्षित'), right: hi('असुरक्षित') },
            { left: hi('बड़ा'), right: hi('छोटा') },
            { left: hi('आज़ाद'), right: bi('trapped', 'फँसा हुआ') },
          ],
        },
      ],
    },
    {
      id: 'c2-hindi-ch18-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Does the word have त्र?', 'क्या शब्द में त्र है?'), bins: [bi('Has त्र', 'त्र है'), bi('No त्र', 'त्र नहीं')], items: [...TRA_WORDS.slice(0, 3), ...NOT_TRA.slice(0, 3)].map(w => ({ text: hi(w), bin: hasTra(w) })) },
        { prompt: bi('Does the word have त्र?', 'क्या शब्द में त्र है?'), bins: [bi('Has त्र', 'त्र है'), bi('No त्र', 'त्र नहीं')], items: ['त्रिशूल', 'अचार', 'वस्त्र', 'मित्र', 'कमल'].map(w => ({ text: hi(w), bin: hasTra(w) })) },
        { prompt: bi('Safe or unsafe?', 'सुरक्षित या असुरक्षित?'), bins: [bi('Safe', 'सुरक्षित'), bi('Unsafe', 'असुरक्षित')], items: [{ text: bi('Father plays with you', 'पिताजी साथ खेलें'), bin: 0 }, { text: bi('A friend hits you', 'मित्र मारे'), bin: 1 }, { text: bi('Lost in the market', 'बाज़ार में हाथ छूटे'), bin: 1 }, { text: bi('Mother hugs you', 'माँ गले लगाए'), bin: 0 }] },
        { prompt: bi('Did it help the lion?', 'क्या इसने शेर की मदद की?'), bins: [bi('Helped', 'मदद की'), bi('Did not', 'नहीं की')], items: sorted([['चूहा', 0], ['हाथी', 1], ['भालू', 1], ['लोमड़ी', 1]]) },
        { prompt: bi('Played alone or in a group?', 'अकेले या समूह में?'), bins: [bi('Alone', 'अकेले'), bi('Group', 'समूह में')], items: sorted([['रस्सी कूद', 0], ['कबड्डी', 1], ['पतंग उड़ाना', 0], ['खो-खो', 1], ['क्रिकेट', 1]]) },
      ],
    },
  ],
};
