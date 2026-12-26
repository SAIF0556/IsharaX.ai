/**
 * Chapter games for Class 4 Hindi, chapter 5: The Sky Fell (आसमान गिरा). Book: Veena, dhve105.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch5-`. Test: __tests__/chapterGames/class4/hindi/ch5.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, thing } from '@/lineart/gen/figures';
import { bear, fox, jackfruit, lion, openWindow, rabbit } from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { CHARACTERS, IDIOMS, MATRA_CHANGES, QUESTION_WORDS, WORD_PAIRS } from '@/lineart/lessons/class4/hindi/ch5';

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 5,
  topicId: 'class4.hindi.5',
  games: [
    {
      id: 'c4-hindi-ch5-story-quiz',
      kind: 'quiz',
      title: bi('The sky fell', 'आसमान गिरा'),
      intro: bi('Questions on the story.', 'कहानी पर सवाल।'),
      rounds: [
        {
          question: bi('Who did the frightened rabbit meet first?', 'डरकर भागते खरगोश को सबसे पहले कौन मिला?'),
          options: [hi('शेर'), hi('लोमड़ी'), hi('भालू'), hi('हाथी')],
          answer: 1,
          why: bi('First the fox, then the bear, then the elephant.', 'पहले लोमड़ी, फिर भालू, फिर हाथी।'),
          scene: picture(d => {
            ground(d);
            glyph(d, rabbit, { at: [220, 196], size: 30, standing: true });
            glyph(d, fox, { at: [110, 196], size: 36, standing: true });
          }),
        },
        {
          question: bi('What did the lion do when told the sky was falling?', 'आसमान गिरने की बात सुनकर शेर ने क्या किया?'),
          options: [bi('ran with them', 'सबके साथ भागा'), bi('walked away', 'चला गया'), bi('stopped them and asked', 'सबको रोककर पूछा')],
          answer: 2,
          why: bi('It roared “Stop!” and asked where.', 'उसने दहाड़कर “रुको!” कहा और पूछा।'),
          scene: picture(d => {
            ground(d);
            glyph(d, lion, { at: [160, 196], size: 60, standing: true });
          }),
        },
        {
          question: bi('Who said “So this was your sky!”?', '“तो यही तुम्हारा आसमान था।” किसने कहा?'),
          options: [hi('हाथी'), hi('लोमड़ी'), hi('शेर'), hi('भालू')],
          answer: 2,
          why: bi('The lion said it, and everyone laughed.', 'शेर ने कहा, और सब हँस पड़े।'),
        },
        {
          question: bi('Where was the rabbit sleeping?', 'खरगोश कहाँ सो रहा था?'),
          options: [bi('under a tree', 'पेड़ के नीचे'), bi('in a hole', 'बिल में'), bi('by a river', 'नदी किनारे')],
          answer: 0,
          why: bi('It slept under a tree; fruit fell from it.', 'वह पेड़ के नीचे सोया था, वहीं फल गिरा।'),
        },
        {
          question: bi('What made the thud (धम्म)?', 'धम्म किससे हुआ?'),
          options: [bi('the sky', 'आसमान'), bi('a big fruit', 'एक बड़ा फल'), bi('a bear', 'भालू')],
          answer: 1,
          why: bi('A big fruit fell from the tree.', 'पेड़ से बड़ा फल गिरा था।'),
          scene: picture(d => glyph(d, jackfruit, { at: [160, 120], size: 70 })),
        },
      ],
    },
    {
      id: 'c4-hindi-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: the sky fell', 'सही या गलत: आसमान गिरा'),
      intro: bi('Think about the story.', 'कहानी के बारे में सोचो।'),
      rounds: [
        { statement: bi('The rabbit looked around and saw the sky falling.', 'खरगोश ने देखा कि आसमान गिर रहा है।'), isTrue: false, why: bi('It saw nothing; it only thought so.', 'उसे कुछ नहीं दिखा, बस ऐसा लगा।') },
        { statement: bi('The bear heard it from the fox.', 'भालू ने यह बात लोमड़ी से सुनी।'), isTrue: true, why: bi('The fox told the bear.', 'लोमड़ी ने भालू से कहा।') },
        { statement: bi('The elephant ran at the front.', 'हाथी सबसे आगे भाग रहा था।'), isTrue: false, why: bi('The rabbit was in front; the elephant was last.', 'खरगोश आगे था, हाथी सबसे पीछे।') },
        { statement: bi('The lion went to the tree to see for itself.', 'शेर खुद देखने पेड़ तक गया।'), isTrue: true, why: bi('Checking showed the truth.', 'देखने से सच पता चला।') },
        { statement: bi('In the end everyone laughed.', 'अंत में सब हँसने लगे।'), isTrue: true, why: bi('The “sky” was only a fruit.', '“आसमान” बस एक फल था।') },
        { statement: bi('In Sohra the house got wet because a tap was open.', 'सोहरा में नल खुला रहने से घर गीला हुआ।'), isTrue: false, why: bi('A cloud came in through the open window.', 'खुली खिड़की से बादल आया।') },
      ],
    },
    {
      id: 'c4-hindi-ch5-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        { prompt: bi('Match the saying with its meaning.', 'मुहावरे को अर्थ से मिलाओ।'), pairs: IDIOMS.map(i => ({ left: hi(i.idiom), right: bi(i.en, i.hi) })) },
        { prompt: bi('Match the question word with its meaning.', 'प्रश्न शब्द को अर्थ से मिलाओ।'), pairs: QUESTION_WORDS.slice(0, 5).map(q => ({ left: hi(q.word), right: bi(q.en, q.hi) })) },
        { prompt: bi('Match the word pair with its meaning.', 'शब्द-युग्म को अर्थ से मिलाओ।'), pairs: WORD_PAIRS.slice(1).map(w => ({ left: hi(w.pair), right: bi(w.en, w.hi) })) },
        { prompt: bi('Add or take away a matra.', 'मात्रा लगाओ या हटाओ।'), pairs: MATRA_CHANGES.slice(0, 5).map(m => ({ left: hi(m.from), right: hi(m.to) })) },
        {
          prompt: bi('Match the mark with its name.', 'चिह्न को नाम से मिलाओ।'),
          pairs: [
            { left: bi(',', ','), right: hi('अल्प विराम') },
            { left: bi('?', '?'), right: hi('प्रश्नवाचक चिह्न') },
            { left: bi('!', '!'), right: hi('विस्मयादिबोधक चिह्न') },
            { left: bi('।', '।'), right: hi('पूर्ण विराम') },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch5-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Did it run, or did it stop the others?', 'भागा या दूसरों को रोका?'),
          bins: [bi('ran', 'भागा'), bi('stopped them', 'रोका')],
          items: [...CHARACTERS.slice(0, 4).map(c => ({ text: hi(c), bin: 0 })), { text: hi(CHARACTERS[4]), bin: 1 }],
        },
        {
          prompt: bi('Which mark ends the sentence: ? or ।', 'वाक्य के अंत में कौन-सा चिह्न: ? या ।'),
          bins: [bi('?', '?'), bi('।', '।')],
          items: [
            { text: hi('ये पुस्तकें किसकी हैं'), bin: 0 },
            { text: hi('तुम कहाँ जा रहे हो'), bin: 0 },
            { text: hi('फल किसने तोड़ा'), bin: 0 },
            { text: hi('खरगोश सो रहा था'), bin: 1 },
            { text: hi('सब हँसने लगे'), bin: 1 },
            { text: hi('शेर पेड़ तक गया'), bin: 1 },
          ],
        },
        {
          prompt: bi('Was a matra added or taken away?', 'मात्रा लगी या हटी?'),
          bins: [bi('added', 'लगी'), bi('taken away', 'हटी')],
          items: [
            { text: hi('बस → बीस'), bin: 0 },
            { text: hi('यह → यही'), bin: 0 },
            { text: hi('फल → फूल'), bin: 0 },
            { text: hi('चला → चल'), bin: 1 },
            { text: hi('सेब → सब'), bin: 1 },
            { text: hi('कही → कह'), bin: 1 },
          ],
        },
        {
          prompt: bi('Who is a big animal, who is small?', 'कौन बड़ा जानवर, कौन छोटा?'),
          bins: [bi('big', 'बड़ा'), bi('small', 'छोटा')],
          items: [
            { text: hi('हाथी'), bin: 0 },
            { text: hi('भालू'), bin: 0 },
            { text: hi('शेर'), bin: 0 },
            { text: hi('खरगोश'), bin: 1 },
            { text: hi('गिलहरी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Which question word asks about a place or a time?', 'कौन-सा प्रश्न शब्द जगह पूछता है, कौन समय?'),
          bins: [bi('place', 'जगह'), bi('time', 'समय')],
          items: [
            { text: hi('पेड़ कहाँ है?'), bin: 0 },
            { text: hi('शेर कहाँ मिला?'), bin: 0 },
            { text: hi('बिल कहाँ है?'), bin: 0 },
            { text: hi('फल कब गिरा?'), bin: 1 },
            { text: hi('तुम कब उठे?'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch5-order',
      kind: 'order',
      title: bi('What happened next?', 'आगे क्या हुआ?'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        { prompt: bi('Who joined the run, in order?', 'कौन किस क्रम में भागा?'), items: CHARACTERS.slice(0, 4).map(c => hi(c)) },
        {
          prompt: bi('The story, from the start.', 'कहानी, शुरू से।'),
          items: [bi('a fruit falls: धम्म!', 'फल गिरा: धम्म!'), bi('the rabbit runs', 'खरगोश भागा'), bi('everyone runs', 'सब भागे'), bi('the lion asks', 'शेर ने पूछा'), bi('all laugh', 'सब हँसे')],
        },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('खरगोश'), hi('पेड़ के नीचे'), hi('सो रहा'), hi('था')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('शेर ने'), hi('सबको'), hi('रोक'), hi('दिया')] },
        { prompt: bi('Who told whom? From the first teller.', 'किसने किसे बताया? पहले कहने वाले से।'), items: [hi('खरगोश'), hi('लोमड़ी'), hi('भालू'), hi('हाथी'), hi('शेर')] },
      ],
    },
    {
      id: 'c4-hindi-ch5-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('“पेड़ के नीचे ___ सो रहा था?”', '“पेड़ के नीचे ___ सो रहा था?”'), options: [hi('कौन'), hi('कब'), hi('कहाँ')], answer: 0, why: bi('We ask कौन about a person or animal.', 'किसी के बारे में कौन से पूछते हैं।') },
        { sentence: bi('“फल ___ गिरा?” (asking about time)', '“फल ___ गिरा?” (समय)'), options: [hi('क्या'), hi('कब'), hi('कौन')], answer: 1, why: bi('कब asks when.', 'कब से समय पूछते हैं।') },
        { sentence: bi('The rabbit looked ___ (here and there).', 'खरगोश ने ___ देखा।'), options: [hi('कभी-कभी'), hi('लंबे-चौड़े'), hi('इधर-उधर')], answer: 2, why: bi('इधर-उधर means here and there.', 'इधर-उधर यानी चारों ओर।') },
        { sentence: bi('She worked hard to win: she ___.', 'जीतने के लिए उसने ___।'), options: [hi('ज़मीन-आसमान एक किया'), hi('आसमान सिर पर उठाया'), hi('आसमान गिराया')], answer: 0, why: bi('ज़मीन-आसमान एक करना means to try very hard.', 'ज़मीन-आसमान एक करना यानी बहुत कोशिश।') },
        { sentence: bi('“अरे___ कितना बड़ा फल!”', '“अरे___ कितना बड़ा फल!”'), options: [bi('!', '!'), bi('?', '?'), bi(',', ',')], answer: 0, why: bi('Surprise takes the ! mark.', 'हैरानी में ! लगता है।') },
        { sentence: bi('Add ी to बस: ___', 'बस में ी लगाओ: ___'), options: [hi('बीस'), hi('बास'), hi('बुस')], answer: 0, why: bi('ब + ी + स = बीस (twenty).', 'ब + ी + स = बीस।') },
      ],
    },
    {
      id: 'c4-hindi-ch5-picture-quiz',
      kind: 'quiz',
      title: bi('Who is this?', 'यह कौन है?'),
      intro: bi('Look at the picture and choose.', 'चित्र देखो और चुनो।'),
      rounds: [
        { question: bi('Who is this, with long ears?', 'लंबे कानों वाला यह कौन है?'), options: [hi('खरगोश'), hi('भालू'), hi('शेर')], answer: 0, why: bi('A rabbit has long ears.', 'खरगोश के कान लंबे होते हैं।'), scene: picture(d => { ground(d); glyph(d, rabbit, { at: [160, 196], size: 60, standing: true }); }) },
        { question: bi('Who is this, with a bushy tail?', 'घनी पूँछ वाली यह कौन है?'), options: [hi('हाथी'), hi('लोमड़ी'), hi('खरगोश')], answer: 1, why: bi('A fox has a bushy tail and a pointed snout.', 'लोमड़ी की पूँछ घनी, मुँह नुकीला।'), scene: picture(d => { ground(d); glyph(d, fox, { at: [160, 196], size: 70, standing: true }); }) },
        { question: bi('Who is this, big and round with round ears?', 'गोल कानों वाला यह बड़ा जानवर कौन है?'), options: [hi('शेर'), hi('लोमड़ी'), hi('भालू')], answer: 2, why: bi('A bear is big and round.', 'भालू बड़ा और गोल-मटोल होता है।'), scene: picture(d => { ground(d); glyph(d, bear, { at: [160, 196], size: 70, standing: true }); }) },
        { question: bi('Who is this, with a mane?', 'अयाल वाला यह कौन है?'), options: [hi('शेर'), hi('भालू'), hi('हाथी')], answer: 0, why: bi('A lion has a big mane.', 'शेर के गले में अयाल होती है।'), scene: picture(d => { ground(d); glyph(d, lion, { at: [160, 196], size: 70, standing: true }); }) },
        { question: bi('Who ran last of all?', 'सबसे पीछे कौन भागा?'), options: [hi('खरगोश'), hi('हाथी'), hi('लोमड़ी')], answer: 1, why: bi('The elephant joined last.', 'हाथी सबसे बाद में मिला।'), scene: picture(d => { ground(d); animal(d, 'elephant', { at: [160, 196], scale: 1.6 }); }) },
        { question: bi('What came in through this window?', 'इस खिड़की से क्या आया?'), options: [bi('a cloud', 'बादल'), bi('a bird', 'चिड़िया'), bi('a cat', 'बिल्ली')], answer: 0, why: bi('In Sohra, low clouds drift into houses.', 'सोहरा में बादल घर में आ जाते हैं।'), scene: picture(d => { glyph(d, openWindow, { at: [200, 120], size: 80 }); thing(d, 'cloud', { at: [90, 110], size: 34 }); }) },
      ],
    },
  ],
};
