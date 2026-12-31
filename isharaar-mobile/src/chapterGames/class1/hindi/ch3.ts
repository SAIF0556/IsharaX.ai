/**
 * Chapter games for Class 1 Hindi, chapter 3: Reena’s Day (रीना का दिन). Book: Sarangi, ahsr103.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch3-`. Test: __tests__/chapterGames/class1/hindi/ch3.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, glyph, ground, thing } from '@/lineart/gen/figures';
import { owl } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { firstLetter, hi, nth } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { DAY, type DayId, FRIEND, GREETINGS, HOMES } from '@/lineart/lessons/class1/hindi/ch3';

/** Steps of Reena's day, in the story's order. */
const steps = (...ids: DayId[]) =>
  DAY.filter(s => (ids as readonly string[]).includes(s.id)).map(s => bi(s.en, s.hi));
/** Sort items into two bins by a rule. */
const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const home = (en: string) => nth(HOMES.filter(h => h.en === en), 0);

export const CHAPTER_3_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 3,
  topicId: 'class1.hindi.3',
  games: [
    {
      id: 'c1-hindi-ch3-day-order',
      kind: 'order',
      title: bi('Reena’s day in order', 'रीना का दिन: क्रम से'),
      rounds: [
        { prompt: bi('What does रीना do first?', 'रीना पहले क्या करती है?'), items: steps('wake', 'bed', 'teeth', 'bath') },
        { prompt: bi('Put the morning in order.', 'सुबह के काम क्रम से लगाओ।'), items: steps('hair', 'eat', 'school') },
        { prompt: bi('Put the school day in order.', 'स्कूल की बातें क्रम से लगाओ।'), items: steps('school', 'friend', 'class') },
        { prompt: bi('Put the evening in order.', 'शाम की बातें क्रम से लगाओ।'), items: steps('home', 'brother', 'sleep') },
        {
          prompt: bi('Put the greetings in the order of the day.', 'अभिवादन को दिन के क्रम से लगाओ।'),
          items: [hi(GREETINGS.morning), bi(`${GREETINGS.anyTime} at school`, `स्कूल में ${GREETINGS.anyTime}`), hi(GREETINGS.night)],
          why: bi('Morning, school, then night.', 'पहले सुबह, फिर स्कूल, फिर रात।'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch3-story-quiz',
      kind: 'quiz',
      title: bi('Reena’s day quiz', 'रीना का दिन: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What does रीना say to दीपा in the morning?', 'सुबह रीना दीपा से क्या कहती है?'),
          options: [hi(GREETINGS.morning), hi(GREETINGS.night)],
          answer: 0,
          why: bi(`In the morning they say ${GREETINGS.morning}.`, `सुबह वे ${GREETINGS.morning} कहती हैं।`),
          scene: picture(d => {
            thing(d, 'sun', { at: [160, 70], size: 30 });
          }),
        },
        {
          question: bi('Who is रीना’s friend?', 'रीना की सहेली कौन है?'),
          options: [hi(FRIEND), hi('मीना'), hi('दादी')],
          answer: 0,
          why: bi(`She meets her friend ${FRIEND} on the way.`, `रास्ते में वह अपनी सहेली ${FRIEND} से मिलती है।`),
        },
        {
          question: bi('What do the children do when the teacher comes?', 'अध्यापिका आती हैं तो बच्चे क्या करते हैं?'),
          options: [bi(`Stand and say ${GREETINGS.anyTime}`, `खड़े होकर ${GREETINGS.anyTime}`), bi('Go to sleep', 'सो जाते हैं'), bi('Run home', 'घर भागते हैं')],
          answer: 0,
          why: bi(`They stand up and say ${GREETINGS.anyTime}.`, `वे खड़े होकर ${GREETINGS.anyTime} करते हैं।`),
          scene: picture(d => {
            [80, 130, 180].forEach((x, i) => front(d, { at: [x, 196], pose: 'namaste', height: 76, start: i * 0.2 }));
            front(d, { at: [260, 196], pose: 'namaste', height: 116 });
            ground(d);
          }),
        },
        {
          question: bi('What does रीना do first at home?', 'घर आकर रीना पहले क्या करती है?'),
          options: [bi('Washes her hands and face', 'हाथ-मुँह धोती है'), bi('Goes to sleep', 'सो जाती है'), bi('Eats पराठे', 'पराठे खाती है')],
          answer: 0,
          why: bi('She washes her hands and face.', 'वह हाथ-मुँह धोती है।'),
        },
        {
          question: bi('Who puts रीना to sleep?', 'रीना को कौन सुलाती हैं?'),
          options: [hi('दादी'), hi(FRIEND), bi('The teacher', 'अध्यापिका')],
          answer: 0,
          why: bi(`दादी says ${GREETINGS.night} and puts her to sleep.`, `दादी ${GREETINGS.night} कहकर उसे सुलाती हैं।`),
        },
        {
          question: bi('Where does the owl live?', 'उल्लू कहाँ रहता है?'),
          options: [hi(home('owl').home), hi(home('fish').home), hi(home('cow').home)],
          answer: 0,
          why: bi(`The owl lives in a tree hollow (${home('owl').home}).`, `उल्लू पेड़ के ${home('owl').home} में रहता है।`),
          scene: picture(d => {
            glyph(d, owl, { at: [160, 170], size: 40, standing: true });
          }),
        },
      ],
    },
    {
      id: 'c1-hindi-ch3-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the animal with its home.', 'जीव को उसके घर से मिलाओ।'),
          pairs: HOMES.slice(0, 3).map(h => ({ left: hi(h.animal), right: hi(h.home) })),
        },
        {
          prompt: bi('Match the animal with its home.', 'जीव को उसके घर से मिलाओ।'),
          pairs: HOMES.slice(3).map(h => ({ left: hi(h.animal), right: hi(h.home) })),
        },
        {
          prompt: bi('When do we say it?', 'कब कहते हैं?'),
          pairs: [
            { left: hi(GREETINGS.morning), right: bi('In the morning', 'सुबह') },
            { left: hi(GREETINGS.night), right: bi('At night', 'रात को') },
            { left: hi(GREETINGS.anyTime), right: bi('To the teacher', 'अध्यापिका से') },
          ],
        },
        {
          prompt: bi('Match the part of the home with its use.', 'घर के हिस्से को उसके काम से मिलाओ।'),
          pairs: [
            { left: hi('रसोई'), right: bi('We cook here', 'खाना बनता है') },
            { left: hi('कमरा'), right: bi('We sleep here', 'हम सोते हैं') },
            { left: hi('आँगन'), right: bi('Open to the sky', 'ऊपर खुला आसमान') },
            { left: hi('छत'), right: bi('The top of the house', 'घर का सबसे ऊपरी भाग') },
          ],
        },
        {
          prompt: bi('What do we use it for?', 'यह किस काम आता है?'),
          pairs: [
            { left: hi('दातुन'), right: bi('To clean teeth', 'दाँत साफ़ करने') },
            { left: hi('साबुन'), right: bi('To have a bath', 'नहाने') },
            { left: hi('कंघी'), right: bi('To comb hair', 'बाल बनाने') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch3-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Morning or night?', 'सुबह या रात?'),
          bins: [bi('Morning', 'सुबह'), bi('Night', 'रात')],
          items: [
            { text: hi(GREETINGS.morning), bin: 0 },
            { text: bi('Wake up', 'उठना'), bin: 0 },
            { text: bi('Go to school', 'स्कूल जाना'), bin: 0 },
            { text: hi(GREETINGS.night), bin: 1 },
            { text: bi('Go to sleep', 'सोना'), bin: 1 },
            { text: bi('The moon', 'चाँद'), bin: 1 },
          ],
        },
        {
          prompt: bi('At school or at home?', 'स्कूल में या घर में?'),
          bins: [bi('School', 'स्कूल'), bi('Home', 'घर')],
          items: [
            { text: bi('Prayer', 'प्रार्थना'), bin: 0 },
            { text: bi('Teacher', 'अध्यापिका'), bin: 0 },
            { text: bi('Class', 'कक्षा'), bin: 0 },
            { text: hi('रसोई'), bin: 1 },
            { text: hi('आँगन'), bin: 1 },
            { text: bi('Little brother', 'छोटा भाई'), bin: 1 },
          ],
        },
        {
          prompt: bi('Does it live in a tree?', 'क्या यह पेड़ पर रहता है?'),
          bins: [bi('In a tree', 'पेड़ पर'), bi('Not in a tree', 'पेड़ पर नहीं')],
          items: HOMES.map(h => ({ text: hi(h.animal), bin: h.up ? 0 : 1 })),
        },
        {
          prompt: bi('To get ready or to eat?', 'तैयार होने के लिए या खाने के लिए?'),
          bins: [bi('Get ready', 'तैयार होना'), bi('Eat', 'खाना')],
          items: [
            { text: hi('साबुन'), bin: 0 },
            { text: hi('दातुन'), bin: 0 },
            { text: hi('कंघी'), bin: 0 },
            { text: hi('पराठे'), bin: 1 },
            { text: hi('सब्ज़ी'), bin: 1 },
            { text: hi('खीर'), bin: 1 },
          ],
        },
        {
          prompt: bi('Starts with स or not?', 'स से शुरू होता है या नहीं?'),
          bins: [hi('स'), bi('Not स', 'स नहीं')],
          items: byRule([GREETINGS.morning, 'साबुन', 'सब्ज़ी', 'रीना', FRIEND, 'नमस्ते'], w => firstLetter(w) === 'स'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch3-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('रीना wakes up late.', 'रीना देर से उठती है।'), isTrue: false, why: bi('She wakes up early every day.', 'वह हर दिन सुबह जल्दी उठती है।') },
        { statement: bi('रीना cleans her teeth with a नीम twig.', 'रीना नीम की दातुन से दाँत साफ़ करती है।'), isTrue: true, why: bi('She uses a नीम दातुन.', 'वह नीम की दातुन से दाँत साफ़ करती है।') },
        { statement: bi(`रीना meets ${FRIEND} on the way to school.`, `स्कूल जाते हुए रीना ${FRIEND} से मिलती है।`), isTrue: true, why: bi(`They say ${GREETINGS.morning} and walk to school.`, `दोनों ${GREETINGS.morning} कहकर स्कूल जाती हैं।`) },
        { statement: bi(`The teacher says ${GREETINGS.night} in class.`, `अध्यापिका कक्षा में ${GREETINGS.night} कहती हैं।`), isTrue: false, why: bi(`She smiles and says ${GREETINGS.anyTime}.`, `वे मुस्कुराकर ${GREETINGS.anyTime} करती हैं।`) },
        { statement: bi('The fish lives in a nest.', 'मछली घोंसले में रहती है।'), isTrue: false, why: bi(`The fish lives in a pond (${home('fish').home}).`, `मछली ${home('fish').home} में रहती है।`) },
        { statement: bi('Food is cooked in the रसोई.', 'खाना रसोई में बनता है।'), isTrue: true, why: bi('The रसोई is the kitchen.', 'रसोई में खाना बनता है।') },
      ],
    },
    {
      id: 'c1-hindi-ch3-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('In the morning we say ___.', 'सुबह हम ___ कहते हैं।'), options: [hi(GREETINGS.morning), hi(GREETINGS.night)], answer: 0, why: bi(`${GREETINGS.morning}: good morning.`, `सुबह ${GREETINGS.morning} कहते हैं।`) },
        { sentence: bi('At night दादी says ___.', 'रात को दादी ___ कहती हैं।'), options: [hi(GREETINGS.night), hi(GREETINGS.morning)], answer: 0, why: bi(`${GREETINGS.night}: good night.`, `रात को ${GREETINGS.night} कहते हैं।`) },
        { sentence: bi('रीना takes a bath with ___.', 'रीना ___ से नहाती है।'), options: [hi('साबुन'), hi('कंघी'), hi('दातुन')], answer: 0, why: bi('She takes a bath with soap (साबुन).', 'वह साबुन से नहाती है।') },
        { sentence: bi('The rabbit lives in a ___.', 'खरगोश ___ में रहता है।'), options: [hi(home('rabbit').home), hi(home('bird').home), hi(home('fish').home)], answer: 0, why: bi(`A burrow (${home('rabbit').home}) is a hole in the ground.`, `${home('rabbit').home} ज़मीन में होता है।`) },
        { sentence: bi('रीना eats पराठे and ___.', 'रीना पराठे और ___ खाती है।'), options: [hi('सब्ज़ी'), hi('खीर'), hi('फल')], answer: 0, why: bi('माँ makes पराठे and सब्ज़ी.', 'माँ पराठे और सब्ज़ी बनाती हैं।') },
      ],
    },
  ],
};
