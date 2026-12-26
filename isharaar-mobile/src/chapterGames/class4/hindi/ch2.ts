/**
 * Chapter games for Class 4 Hindi, chapter 2: The Garden Snail (बगीचे का घोंघा). Book: Veena, dhve102.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c4-hindi-ch2-`. Test: __tests__/chapterGames/class4/hindi/ch2.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { animal, glyph, ground, thing } from '@/lineart/gen/figures';
import { banyan, dryLeaf, palmTree, squirrel, stone, wallWithHole } from '@/lineart/gen/class4/hindi/ch1to7-glyphs';
import { hi } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import { DAYS_ACROSS, FEATURES, HOURS_IN_DAY, NEW_WORDS, SAYINGS, hoursIn } from '@/lineart/lessons/class4/hindi/ch2';

export const CHAPTER_2_GAMES: ChapterGames = {
  klass: 4,
  subject: 'hindi',
  chapter: 2,
  topicId: 'class4.hindi.2',
  games: [
    {
      id: 'c4-hindi-ch2-story-quiz',
      kind: 'quiz',
      title: bi('The garden snail', 'बगीचे का घोंघा'),
      intro: bi('Questions on the story.', 'कहानी पर सवाल।'),
      rounds: [
        {
          question: bi('How long did the snail take to cross the garden?', 'घोंघे को बगीचा पार करने में कितना समय लगता था?'),
          options: [bi(`${DAYS_ACROSS} days`, `${DAYS_ACROSS} दिन`), bi('2 hours', '2 घंटे'), bi('2 weeks', '2 हफ़्ते')],
          answer: 0,
          why: bi('A snail is very slow.', 'घोंघा बहुत धीरे चलता है।'),
        },
        {
          question: bi('How did the snail get out of the garden?', 'घोंघा बगीचे से बाहर कैसे निकला?'),
          options: [bi('through a hole in the wall', 'दीवार के छेद से'), bi('over the gate', 'फाटक के ऊपर से'), bi('on a bird’s back', 'चिड़िया की पीठ पर')],
          answer: 0,
          why: bi('There was a hole in the garden wall.', 'बगीचे की दीवार में एक छेद था।'),
          scene: picture(d => {
            ground(d);
            glyph(d, wallWithHole, { at: [160, 196], size: 70, standing: true });
          }),
        },
        {
          question: bi('Where did the snail pack its things?', 'घोंघे ने अपना सामान कहाँ बाँधा?'),
          options: [bi('in its shell', 'अपने शंख में'), bi('in a bag', 'थैले में'), bi('in a leaf', 'पत्ते में')],
          answer: 0,
          why: bi('A snail carries its shell everywhere.', 'घोंघा अपना शंख हमेशा साथ रखता है।'),
          scene: picture(d => {
            animal(d, 'snail', { at: [160, 170], scale: 2 });
          }),
        },
        {
          question: bi('Why did the snail want to go out?', 'घोंघा बाहर क्यों जाना चाहता था?'),
          options: [bi('to see the world outside', 'बाहर की दुनिया देखने'), bi('the garden was ugly', 'बगीचा सुंदर नहीं था'), bi('it was hungry', 'उसे भूख लगी थी')],
          answer: 0,
          why: bi('It kept wondering what lay outside.', 'वह सोचता रहता था कि बाहर क्या है।'),
        },
        {
          question: bi('Why did the stone look like a mountain to it?', 'घोंघे को पत्थर पहाड़ जैसा क्यों लगा?'),
          options: [bi('it had never seen anything so big', 'उसने इतनी बड़ी चीज़ कभी नहीं देखी थी'), bi('the stone was as big as a mountain', 'पत्थर सच में पहाड़ जितना था'), bi('it was snowy', 'उस पर बर्फ़ थी')],
          answer: 0,
          why: bi('In the garden there was nothing so big.', 'बगीचे में इतनी बड़ी कोई चीज़ नहीं थी।'),
          scene: picture(d => {
            ground(d);
            glyph(d, stone, { at: [160, 196], size: 70, standing: true });
            animal(d, 'snail', { at: [160, 120], scale: 0.5 });
          }),
        },
        {
          question: bi('What did the snail decide at the end?', 'अंत में घोंघे ने क्या तय किया?'),
          options: [bi('to stay in the new world', 'नई दुनिया में ही रहना'), bi('to go back home', 'घर लौट जाना'), bi('to sleep under the leaf', 'पत्ते के नीचे सोना')],
          answer: 0,
          why: bi('It found the world wonderful.', 'उसे दुनिया अद्भुत लगी।'),
        },
      ],
    },
    {
      id: 'c4-hindi-ch2-true-false',
      kind: 'true_false',
      title: bi('True or false: the snail', 'सही या गलत: घोंघा'),
      intro: bi('Think about the story.', 'कहानी के बारे में सोचो।'),
      rounds: [
        { statement: bi('The snail knew every corner of the garden.', 'घोंघा बगीचे का कोना-कोना जानता था।'), isTrue: true, why: bi('It had lived there all its life.', 'वह सारी उम्र वहीं रहा था।') },
        { statement: bi('Its mother told it to go out.', 'माँ ने उसे बाहर जाने को कहा।'), isTrue: false, why: bi('She said never to go there.', 'माँ ने वहाँ कभी न जाने को कहा था।') },
        { statement: bi('It left after the sun had set.', 'वह सूरज डूबने के बाद निकला।'), isTrue: false, why: bi('It left before sunrise.', 'वह सूरज निकलने से पहले निकला।') },
        { statement: bi('A dry leaf fell on the snail.', 'घोंघे पर सूखा पत्ता गिरा।'), isTrue: true, why: bi('It cried उई! and then laughed.', 'वह उई! चिल्लाया, फिर हँसा।') },
        { statement: bi('The snail had seen a palm tree before.', 'घोंघे ने पहले भी खजूर का पेड़ देखा था।'), isTrue: false, why: bi('It had seen only plants and small trees.', 'उसने पौधे और छोटे पेड़ ही देखे थे।') },
        { statement: bi('Outside, everything moved fast.', 'बाहर सब कुछ तेज़ी से चलता था।'), isTrue: true, why: bi('The ball rolled and the dog ran.', 'गेंद लुढ़की और कुत्ता भागा।') },
      ],
    },
    {
      id: 'c4-hindi-ch2-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('When did the snail say it?', 'घोंघे ने यह कब कहा?'),
          pairs: SAYINGS.map(s => ({ left: bi(s.say.en, s.say.hi), right: bi(s.when.en, s.when.hi) })),
        },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: NEW_WORDS.map(w => ({ left: hi(w.word), right: bi(w.en, w.hi) })),
        },
        {
          prompt: bi('What was it like?', 'वह कैसा था?'),
          pairs: FEATURES.slice(0, 4).map(f => ({ left: hi(f.thing), right: bi(f.en, f.hi) })),
        },
        {
          prompt: bi('Who did what?', 'किसने क्या किया?'),
          pairs: [
            { left: hi('गिलहरी'), right: bi('hopped up a tree', 'फुदककर पेड़ पर चढ़ी') },
            { left: hi('कुत्ता'), right: bi('ran after the ball', 'गेंद के पीछे भागा') },
            { left: hi('घोंघा'), right: bi('climbed the stone', 'पत्थर पर चढ़ा') },
            { left: hi('लाल चींटे'), right: bi('went here and there', 'इधर-उधर आ-जा रहे थे') },
          ],
        },
        {
          prompt: bi('Match the feeling with the word.', 'भाव को शब्द से मिलाओ।'),
          pairs: [
            { left: bi('something lovely', 'कुछ सुंदर'), right: hi('वाह!') },
            { left: bi('a sudden fright', 'अचानक डर'), right: hi('उई!') },
            { left: bi('well done', 'बहुत अच्छे'), right: hi('शाबाश!') },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch2-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Inside the garden or outside?', 'बगीचे के भीतर या बाहर?'),
          bins: [bi('inside', 'भीतर'), bi('outside', 'बाहर')],
          items: [
            { text: hi('छोटे पौधे'), bin: 0 },
            { text: hi('छोटे पेड़'), bin: 0 },
            { text: hi('बड़ा मैदान'), bin: 1 },
            { text: hi('खजूर का पेड़'), bin: 1 },
            { text: hi('बड़ का पेड़'), bin: 1 },
            { text: hi('लाल चींटे'), bin: 1 },
          ],
        },
        {
          prompt: bi('Fast or slow?', 'तेज़ या धीमा?'),
          bins: [bi('fast', 'तेज़'), bi('slow', 'धीमा')],
          items: [
            { text: hi('कुत्ता'), bin: 0 },
            { text: hi('लुढ़कती गेंद'), bin: 0 },
            { text: hi('गिलहरी'), bin: 0 },
            { text: hi('घोंघा'), bin: 1 },
            { text: hi('कछुआ'), bin: 1 },
          ],
        },
        {
          prompt: bi('Would you say वाह! or उई!?', 'तुम वाह! कहोगे या उई!?'),
          bins: [hi('वाह!'), hi('उई!')],
          items: [
            { text: bi('a rainbow', 'इंद्रधनुष'), bin: 0 },
            { text: bi('a tasty mango', 'मीठा आम'), bin: 0 },
            { text: bi('a pretty flower', 'सुंदर फूल'), bin: 0 },
            { text: bi('a thorn in the foot', 'पैर में काँटा'), bin: 1 },
            { text: bi('very cold water', 'बहुत ठंडा पानी'), bin: 1 },
            { text: bi('a bee sting', 'मधुमक्खी का डंक'), bin: 1 },
          ],
        },
        {
          prompt: bi('A naming word or a describing word?', 'नाम बताने वाला शब्द या विशेषता बताने वाला?'),
          bins: [bi('names a thing', 'नाम'), bi('tells what it is like', 'विशेषता')],
          items: [
            { text: hi('पत्ता'), bin: 0 },
            { text: hi('मैदान'), bin: 0 },
            { text: hi('पत्थर'), bin: 0 },
            { text: hi('सूखा'), bin: 1 },
            { text: hi('लंबा-चौड़ा'), bin: 1 },
            { text: hi('लाल'), bin: 1 },
          ],
        },
        {
          prompt: bi('Tall and thin, or wide?', 'लंबा-पतला या फैला हुआ?'),
          bins: [bi('tall and thin', 'लंबा-पतला'), bi('wide', 'फैला हुआ')],
          items: [
            { text: hi('खजूर का पेड़'), bin: 0 },
            { text: hi('नारियल का पेड़'), bin: 0 },
            { text: hi('बड़ का पेड़'), bin: 1 },
            { text: hi('बड़ा मैदान'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c4-hindi-ch2-order',
      kind: 'order',
      title: bi('What happened next?', 'आगे क्या हुआ?'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The story, from the start.', 'कहानी, शुरू से।'),
          items: [bi('lives in the garden', 'बगीचे में रहता है'), bi('packs its shell', 'शंख में सामान बाँधता है'), bi('goes through the hole', 'छेद से निकलता है'), bi('sees the big field', 'बड़ा मैदान देखता है'), bi('decides to stay', 'यहीं रहने का तय करता है')],
        },
        {
          prompt: bi('What it met outside, in order.', 'बाहर किससे मिला, क्रम से।'),
          items: [hi('मैदान'), hi('सूखा पत्ता'), hi('पत्थर'), hi('खजूर का पेड़'), hi('बड़ का पेड़')],
        },
        {
          prompt: bi('The four वाह! moments, in order.', 'चारों वाह!, क्रम से।'),
          items: SAYINGS.map(s => bi(s.when.en, s.when.hi)),
        },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('घोंघा'), hi('पत्थर पर'), hi('चढ़'), hi('गया')] },
        { prompt: bi('Make a sentence.', 'वाक्य बनाओ।'), items: [hi('दुनिया'), hi('कितनी'), hi('अद्भुत'), hi('है!')] },
      ],
    },
    {
      id: 'c4-hindi-ch2-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        { sentence: bi('___ the lights went out.', '___ बत्ती चली गई।'), options: [hi('अचानक'), hi('छोर'), hi('अद्भुत')], answer: 0, why: bi('अचानक means suddenly.', 'अचानक यानी एकदम से।') },
        { sentence: bi('Hold the other ___ of the rope.', 'रस्सी का दूसरा ___ पकड़ो।'), options: [hi('छोर'), hi('आश्चर्य'), hi('अचानक')], answer: 0, why: bi('छोर means end.', 'छोर यानी किनारा।') },
        { sentence: bi('The magic show was ___!', 'जादू का खेल ___ था!'), options: [hi('अद्भुत'), hi('छोर'), hi('धीमा')], answer: 0, why: bi('अद्भुत means wonderful.', 'अद्भुत यानी अनोखा।') },
        { sentence: bi('We were filled with ___ to see snow.', 'बर्फ़ देखकर हमें ___ हुआ।'), options: [hi('आश्चर्य'), hi('छोर'), hi('पत्थर')], answer: 0, why: bi('आश्चर्य means surprise.', 'आश्चर्य यानी हैरानी।') },
        { sentence: bi('The snail carries its ___ on its back.', 'घोंघा अपनी पीठ पर ___ रखता है।'), options: [hi('शंख'), hi('थैला'), hi('पत्ता')], answer: 0, why: bi('Its shell is its home.', 'शंख ही उसका घर है।') },
        {
          sentence: bi(`${DAYS_ACROSS} days = ___ hours.`, `${DAYS_ACROSS} दिन = ___ घंटे।`),
          options: [hoursIn(DAYS_ACROSS), HOURS_IN_DAY, DAYS_ACROSS + HOURS_IN_DAY].map(n => bi(String(n), String(n))),
          answer: 0,
          why: bi(`${DAYS_ACROSS} × ${HOURS_IN_DAY} = ${hoursIn(DAYS_ACROSS)}.`, `${DAYS_ACROSS} × ${HOURS_IN_DAY} = ${hoursIn(DAYS_ACROSS)}।`),
        },
      ],
    },
    {
      id: 'c4-hindi-ch2-picture-quiz',
      kind: 'quiz',
      title: bi('What did the snail see?', 'घोंघे ने क्या देखा?'),
      intro: bi('Look at the picture and choose its name.', 'चित्र देखो और नाम चुनो।'),
      rounds: [
        {
          question: bi('Which tree is this? It reaches the sky.', 'यह कौन-सा पेड़ है? आसमान तक जाता है।'),
          options: [hi('खजूर'), hi('बड़'), hi('आम')],
          answer: 0,
          why: bi('The date palm is tall and thin.', 'खजूर का पेड़ लंबा और पतला होता है।'),
          scene: picture(d => {
            glyph(d, palmTree, { at: [160, 200], size: 85, standing: true });
          }),
        },
        {
          question: bi('Which tree is this? It spreads very wide.', 'यह कौन-सा पेड़ है? बहुत फैला हुआ है।'),
          options: [hi('बड़'), hi('खजूर'), hi('नीम')],
          answer: 0,
          why: bi('A banyan has roots hanging from its branches.', 'बड़ की डालियों से जड़ें लटकती हैं।'),
          scene: picture(d => {
            glyph(d, banyan, { at: [160, 200], size: 100, standing: true });
          }),
        },
        {
          question: bi('Who is this, hopping up trees?', 'यह कौन है, जो पेड़ पर फुदकती है?'),
          options: [hi('गिलहरी'), hi('घोंघा'), hi('चींटा')],
          answer: 0,
          why: bi('A squirrel has a big bushy tail.', 'गिलहरी की पूँछ घनी होती है।'),
          scene: picture(d => {
            glyph(d, squirrel, { at: [160, 190], size: 70, standing: true });
          }),
        },
        {
          question: bi('What fell on the snail?', 'घोंघे पर क्या गिरा?'),
          options: [hi('सूखा पत्ता'), hi('पत्थर'), hi('गेंद')],
          answer: 0,
          why: bi('A dry leaf covered it like the sky.', 'सूखे पत्ते ने उसे ढक लिया।'),
          scene: picture(d => {
            glyph(d, dryLeaf, { at: [160, 110], size: 80 });
          }),
        },
        {
          question: bi('What did the dog run after?', 'कुत्ता किसके पीछे भागा?'),
          options: [hi('गेंद'), hi('गिलहरी'), hi('घोंघा')],
          answer: 0,
          why: bi('The ball was rolling away.', 'गेंद लुढ़कती जा रही थी।'),
          scene: picture(d => {
            ground(d);
            animal(d, 'dog', { at: [110, 196], scale: 1, action: 'run' });
            thing(d, 'ball', { at: [230, 184], size: 14 });
          }),
        },
      ],
    },
  ],
};
