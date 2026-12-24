/**
 * Chapter games for Class 1 Hindi, chapter 12: The Puffed-up Roti (फूली रोटी). Book: Sarangi, ahsr112.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch12-`. Test: __tests__/chapterGames/class1/hindi/ch12.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, person, thing } from '@/lineart/gen/figures';
import { flames, puffedRoti, tawa, wobblyRoti } from '@/lineart/gen/class1/hindi/ch11to19-glyphs';
import { ending, firstLetter, hi, tail } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { BOWL_GIVER, FIND, FIRST_ROWS, INGREDIENTS, LOI_GIVER, OTI_ODD, OTI_WORDS, QA, RIDDLES, ROASTER, STORY_PEOPLE, YA_ODD, YA_WORDS } from '@/lineart/lessons/class1/hindi/ch12';

/** Sort words into two bins by a rule computed from the word. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const row = (letter: string) => FIRST_ROWS.find(r => r.letter === letter) ?? FIRST_ROWS[0];

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 12,
  topicId: 'class1.hindi.12',
  games: [
    {
      id: 'c1-hindi-ch12-story-quiz',
      kind: 'quiz',
      title: bi('Puffed-up roti quiz', 'फूली रोटी: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Where is जमाल’s माँ cooking?', 'जमाल की माँ कहाँ खाना बना रही थीं?'),
          options: [bi('In the kitchen', 'रसोई में'), bi('In the garden', 'बगीचे में'), bi('At school', 'स्कूल में')],
          answer: 0,
          why: bi('She is cooking in the kitchen (रसोई).', 'माँ रसोई में खाना पका रही हैं।'),
        },
        {
          question: bi('What does जमाल ask माँ for?', 'जमाल ने माँ से क्या माँगा?'),
          options: [hi('आटा'), hi('पानी'), hi('दूध')],
          answer: 0,
          why: bi('He wants to make a roti, so he asks for आटा.', 'उसका मन भी रोटी बनाने का था, तो आटा माँगा।'),
        },
        {
          question: bi('Why does जय give जमाल a कटोरी?', 'जय ने जमाल को कटोरी क्यों दी?'),
          options: [bi('To make the roti round', 'रोटी गोल करने के लिए'), bi('To drink water', 'पानी पीने के लिए'), bi('To play', 'खेलने के लिए')],
          answer: 0,
          why: bi('The roti was not round. The कटोरी makes it round.', 'रोटी गोल नहीं बन रही थी। कटोरी से वह गोल हो गई।'),
          scene: picture(d => {
            glyph(d, wobblyRoti, { at: [110, 120], size: 60 });
            thing(d, 'bowl', { at: [240, 120], size: 34 });
          }),
        },
        {
          question: bi('Who roasts the roti?', 'रोटी किसने सेंकी?'),
          options: STORY_PEOPLE.map(hi),
          answer: STORY_PEOPLE.indexOf(ROASTER),
          why: bi(`${ROASTER} roasts it on the तवा.`, `${ROASTER} ने रोटी सेंक दी।`),
          scene: picture(d => {
            person(d, { at: [90, 196], pose: 'squat', look: 'woman', height: 96 });
            glyph(d, flames, { at: [200, 184], size: 24 });
            glyph(d, tawa, { at: [200, 158], size: 40 });
            ground(d);
          }),
        },
        {
          question: bi('What happens to जमाल’s roti on the तवा?', 'तवे पर जमाल की रोटी का क्या हुआ?'),
          options: [bi('It puffs up', 'खूब फूली'), bi('It burns', 'जल गई'), bi('It breaks', 'टूट गई')],
          answer: 0,
          why: bi('It puffs up: a फूली रोटी!', 'जमाल की रोटी खूब फूली।'),
          scene: picture(d => {
            glyph(d, puffedRoti, { at: [160, 110], size: 70 });
          }),
        },
        {
          question: bi('What is the answer to the riddle about the door?', 'दरवाज़े वाली पहेली का उत्तर क्या है?'),
          options: [hi(RIDDLES[0]), hi(RIDDLES[1]), hi('चाबी')],
          answer: 0,
          why: bi('We hang a ताला on the door when we go out.', 'बाहर जाते समय दरवाज़े पर ताला लटकाते हैं।'),
          scene: picture(d => {
            d.rect([110, 40], [210, 196], { stroke: 3.5 });
            d.line([160, 40], [160, 196], { stroke: 2 });
            d.circle([150, 118], 5, { stroke: 2.5 });
            d.circle([170, 118], 5, { stroke: 2.5 });
            d.text([250, 120], '?', { size: 40, role: 'accent' });
            ground(d);
          }),
        },
      ],
    },
    {
      id: 'c1-hindi-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      rounds: [
        { statement: bi('जय is जमाल’s friend.', 'जय जमाल का मित्र है।'), isTrue: true, why: bi('जय is जमाल’s friend. He plays with the pots.', 'जय जमाल का मित्र है।') },
        { statement: bi(`${LOI_GIVER} gives जमाल a big roti.`, `${LOI_GIVER} ने जमाल को बड़ी रोटी दी।`), isTrue: false, why: bi('She gives him a small लोई.', 'माँ ने उसे छोटी-सी लोई दी।') },
        { statement: bi('जमाल puts dry आटा on the roti.', 'जमाल रोटी पर सूखा आटा डालता है।'), isTrue: true, why: bi('He puts dry आटा on it as he rolls.', 'बेलते समय वह थोड़ा सूखा आटा डालता है।') },
        { statement: bi('जमाल’s first roti is round.', 'जमाल की रोटी पहली बार में गोल बनी।'), isTrue: false, why: bi('It was not round. The कटोरी made it round.', 'रोटी गोल नहीं बन रही थी। कटोरी से गोल हुई।') },
        { statement: bi(`${BOWL_GIVER} gives जमाल a कटोरी.`, `${BOWL_GIVER} ने जमाल को कटोरी दी।`), isTrue: true, why: bi('जय gives the कटोरी to make it round.', 'रोटी गोल करने के लिए जय ने कटोरी दी।') },
        { statement: bi('जमाल and जय eat the roti happily.', 'जमाल और जय ने मज़े से रोटी खाई।'), isTrue: true, why: bi('The roti puffs up and they eat it happily.', 'रोटी फूली और दोनों खुशी से खाने लगे।') },
        { statement: bi('In the poem, the roti looks like a ball.', 'कविता में रोटी गेंद जैसी बन जाती है।'), isTrue: false, why: bi('The poem says it looks like a map (नक्शा).', 'कविता में रोटी नक्शा बन जाती है।') },
      ],
    },
    {
      id: 'c1-hindi-ch12-order',
      kind: 'order',
      title: bi('What happened first?', 'पहले क्या हुआ?'),
      rounds: [
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('जमाल asks for आटा', 'जमाल ने आटा माँगा'), bi('माँ gives a लोई', 'माँ ने लोई दी'), bi('जमाल rolls the roti', 'जमाल रोटी बेलने लगा')],
        },
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('The roti is not round', 'रोटी गोल नहीं बनी'), bi('जय gives a कटोरी', 'जय ने कटोरी दी'), bi('The roti is round', 'रोटी गोल हो गई')],
        },
        {
          prompt: bi('Put the story in order.', 'कहानी को क्रम में लगाओ।'),
          items: [bi('The roti is round', 'रोटी गोल हो गई'), bi('माँ roasts it', 'माँ ने रोटी सेंकी'), bi('It puffs up', 'रोटी खूब फूली'), bi('They eat it', 'दोनों ने रोटी खाई')],
        },
        {
          prompt: bi('How do we make chaat? Put it in order.', 'चाट कैसे बनाते हैं? क्रम में लगाओ।'),
          items: [bi('Wash hands', 'हाथ धोओ'), bi('Take a big bowl', 'बड़ी कटोरी लो'), bi('Mix it all', 'सब मिलाओ'), bi('Add salt', 'नमक मिलाओ')],
        },
        {
          prompt: bi('Put the steps of a roti in order.', 'रोटी बनने का क्रम लगाओ।'),
          items: [hi('आटा'), hi('लोई'), bi('Rolled roti', 'बेली रोटी'), hi('फूली रोटी')],
          why: bi('आटा → लोई → roll it → roast it: फूली रोटी.', 'आटा → लोई → बेली रोटी → सेंकने पर फूली रोटी।'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch12-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each question with its answer.', 'प्रश्न को उसके उत्तर से मिलाओ।'),
          pairs: QA.map(([q, a]) => ({ left: hi(q), right: hi(a) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('लोई'), right: bi('A ball of dough', 'आटे का गोला') },
            { left: hi('कटोरी'), right: bi('A small bowl', 'छोटा बर्तन') },
            { left: hi('बेलन'), right: bi('A rolling pin', 'रोटी बेलने की लकड़ी') },
            { left: hi('तवा'), right: bi('A flat pan', 'रोटी सेंकने का बर्तन') },
          ],
        },
        {
          prompt: bi('Match words that end the same way.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: [
            { left: hi(OTI_WORDS[0]), right: hi(OTI_WORDS[2]) },
            { left: hi(YA_WORDS[0]), right: hi(YA_WORDS[1]) },
            { left: hi('भालू'), right: hi('आलू') },
            { left: hi('फूली'), right: hi('भूली') },
          ],
          why: bi('Look at the last block of each pair.', 'हर जोड़ी का आखिरी टुकड़ा देखो।'),
        },
        {
          prompt: bi('Match the picture word with a letter in it.', 'चित्र के नाम को उसके अक्षर से मिलाओ।'),
          pairs: FIND.filter(f => f.word !== 'झोपड़ी').map(f => ({ left: hi(f.word), right: hi(f.letters[0]) })),
        },
        {
          prompt: bi('Match the riddle with its answer.', 'पहेली को उसके उत्तर से मिलाओ।'),
          pairs: [
            { left: bi('We hang it on the door', 'दरवाज़े पर लटकाते हैं'), right: hi(RIDDLES[0]) },
            { left: bi('Full of pictures, we read it', 'तस्वीरों से भरी, हम पढ़ते हैं'), right: hi(RIDDLES[1]) },
            { left: bi('It makes the roti round', 'रोटी गोल करती है'), right: hi('कटोरी') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch12-sort',
      kind: 'sort',
      title: bi('Sort by the first letter', 'पहले अक्षर से छाँटो'),
      intro: bi('Look at the first letter of each word.', 'हर शब्द का पहला अक्षर देखो।'),
      rounds: [
        { prompt: bi('Starts with ज or not?', 'ज से शुरू या नहीं?'), bins: [bi('Starts with ज', 'ज से शुरू'), bi('Does not', 'ज से नहीं')], items: byRule([...row('ज').words, row('ज').odd, 'बल'], w => firstLetter(w) === 'ज') },
        { prompt: bi('Starts with श or व?', 'श से या व से?'), bins: [hi('श'), hi('व')], items: byRule([...row('श').words, row('श').odd, 'वन'], w => firstLetter(w) === 'श') },
        { prompt: bi('Starts with ड or थ?', 'ड से या थ से?'), bins: [hi('ड'), hi('थ')], items: byRule([...row('ड').words, row('ड').odd, 'थाली'], w => firstLetter(w) === 'ड') },
        { prompt: bi('Starts with य or म?', 'य से या म से?'), bins: [hi('य'), hi('म')], items: byRule([...row('य').words, row('य').odd, 'माँ'], w => firstLetter(w) === 'य') },
        {
          prompt: bi('Food or kitchen thing?', 'खाने की चीज़ या बर्तन?'),
          bins: [bi('Food', 'खाने की चीज़'), bi('Pot or spoon', 'बर्तन')],
          items: byRule(['कद्दू', 'बैंगन', INGREDIENTS[3], 'कड़ाही', 'करछी', 'कटोरी'], w => ['कद्दू', 'बैंगन', INGREDIENTS[3]].includes(w)),
        },
      ],
    },
    {
      id: 'c1-hindi-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: hi('जमाल ने माँ से ___ माँगा।'), options: [hi('आटा'), hi('पानी'), hi('दूध')], answer: 0, why: bi('He asked for आटा to make a roti.', 'रोटी बनाने के लिए जमाल ने आटा माँगा।') },
        { sentence: hi('माँ ने उसे छोटी-सी ___ दे दी।'), options: [hi('लोई'), hi('कटोरी'), hi('रोटी')], answer: 0, why: bi('माँ gave him a small लोई.', 'माँ ने उसे छोटी-सी लोई दी।') },
        { sentence: hi('जय ने जमाल को ___ दी।'), options: [hi('लोई'), hi('कटोरी'), hi('रोटी')], answer: 1, why: bi('जय gave him a कटोरी.', 'जय ने जमाल को कटोरी दी।') },
        { sentence: hi('कटोरी घुमाने से रोटी ___ हो गई।'), options: [hi('गोल'), hi('लंबी'), hi('छोटी')], answer: 0, why: bi('The कटोरी cut it into a circle.', 'कटोरी से रोटी गोल हो गई।') },
        { sentence: hi('जमाल की रोटी खूब ___।'), options: [hi('फूली'), hi('टूटी'), hi('जली')], answer: 0, why: bi('It puffed up on the तवा.', 'तवे पर रोटी खूब फूली।') },
        {
          sentence: bi(`रोटी, छोटी, ___: they end the same way.`, `रोटी, छोटी, ___: इनका अंत एक जैसा है।`),
          options: [hi(OTI_WORDS[2]), hi(OTI_ODD), hi(YA_ODD)],
          answer: [OTI_WORDS[2], OTI_ODD, YA_ODD].findIndex(w => tail(w) === tail('रोटी') && ending(w) === ending('रोटी')),
          why: bi('चोटी ends with टी, like रोटी and छोटी.', 'चोटी के अंत में भी टी है।'),
        },
      ],
    },
  ],
};
