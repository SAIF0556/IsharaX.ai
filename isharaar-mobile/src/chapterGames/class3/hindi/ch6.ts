/**
 * Chapter games for Class 3 Hindi, chapter 6: Birbal’s Khichdi (बीरबल की खिचड़ी). Book: Veena, chve106.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c3-hindi-ch6-`. Test: __tests__/chapterGames/class3/hindi/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground, thing } from '@/lineart/gen/figures';
import { coinBag, handi, smallFire } from '@/lineart/gen/class3/hindi/ch1to9-glyphs';
import { hi } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { CHA_WORDS, CHHA_WORDS, CLEVER, DESCRIBE_FILL, JOIN_SENTENCES, KING, OPPOSITES, RIVER, RIVERS, SPELLINGS, WHO_SAID } from '@/lineart/lessons/class3/hindi/ch6';

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 3,
  subject: 'hindi',
  chapter: 6,
  topicId: 'class3.hindi.6',
  games: [
    {
      id: 'c3-hindi-ch6-story-quiz',
      kind: 'quiz',
      title: bi('बीरबल’s khichdi', 'बीरबल की खिचड़ी'),
      intro: bi('Questions on the story.', 'कहानी पर सवाल।'),
      rounds: [
        {
          question: bi('In which season does the story happen?', 'कहानी किस मौसम की है?'),
          options: [bi('winter', 'सर्दी'), bi('summer', 'गरमी'), bi('rainy season', 'बरसात')],
          answer: 0,
          why: bi('It was cold: people sat round a fire.', 'ठंड थी, लोग आग ताप रहे थे।'),
        },
        {
          question: bi('What did the king promise as a prize?', 'बादशाह ने इनाम में क्या देने को कहा?'),
          options: [bi('a bag of gold coins', 'थैली भर मोहरें'), bi('a horse', 'घोड़ा'), bi('a house', 'घर')],
          answer: 0,
          why: bi('मोहरें are gold coins.', 'मोहरें सोने के सिक्के हैं।'),
          scene: picture(d => {
            glyph(d, coinBag, { at: [160, 120], size: 50 });
          }),
        },
        {
          question: bi('What did the man look at all night?', 'आदमी रात भर क्या देखता रहा?'),
          options: [bi('a lamp in the palace', 'महल का दीपक'), bi('the moon', 'चाँद'), bi('a fire', 'आग')],
          answer: 0,
          why: bi('He watched the far palace lamp.', 'वह दूर महल का दीपक देखता रहा।'),
          scene: picture(d => {
            thing(d, 'diya', { at: [160, 130], size: 50 });
          }),
        },
        {
          question: bi(`Why did ${CLEVER} stay away from court?`, `${CLEVER} दरबार में क्यों नहीं आए?`),
          options: [bi('to show the king his mistake', 'बादशाह को गलती दिखाने'), bi('he was ill', 'वे बीमार थे'), bi('he was asleep', 'वे सो रहे थे')],
          answer: 0,
          why: bi('His "cooking" was a plan to help the man.', 'उनकी खिचड़ी आदमी की मदद की तरकीब थी।'),
        },
        {
          question: bi('Why can this khichdi never cook?', 'यह खिचड़ी कभी क्यों नहीं पकेगी?'),
          options: [bi('the pot is far above the fire', 'हाँडी आग से बहुत ऊपर है'), bi('there is no rice', 'चावल नहीं हैं'), bi('it is raining', 'बारिश हो रही है')],
          answer: 0,
          why: bi('Heat cannot reach a pot so far away.', 'इतनी दूर हाँडी तक गरमी नहीं पहुँचती।'),
          scene: picture(d => {
            d.path([[120, 196], [126, 30]], { stroke: 5 });
            d.path([[126, 30], [170, 32]], { stroke: 3 });
            glyph(d, handi, { at: [170, 50], size: 18 });
            glyph(d, smallFire, { at: [170, 196], size: 10, standing: true });
            ground(d);
          }),
        },
      ],
    },
    {
      id: 'c3-hindi-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false: the story', 'सही या गलत: कहानी'),
      intro: bi('Think about what happened.', 'सोचो, क्या हुआ था।'),
      rounds: [
        { statement: bi(`The man stood in the ${RIVER} all night.`, `आदमी रात भर ${RIVER} में खड़ा रहा।`), isTrue: true, why: bi('In the cold water, till morning.', 'ठंडे पानी में, सुबह तक।') },
        { statement: bi('The king gave the prize at once.', 'बादशाह ने तुरंत इनाम दे दिया।'), isTrue: false, why: bi('First he refused, saying the lamp warmed the man.', 'पहले मना किया, दीपक की गरमी का बहाना बनाया।') },
        { statement: bi(`${CLEVER} hung the pot high on a bamboo.`, `${CLEVER} ने हाँडी ऊँचे बाँस पर टाँगी।`), isTrue: true, why: bi('High above a tiny fire.', 'ज़रा-सी आग से बहुत ऊपर।') },
        { statement: bi('A lamp far away can keep a person warm.', 'दूर का दीपक किसी को गरमी दे सकता है।'), isTrue: false, why: bi('That was the king’s mistake.', 'यही बादशाह की गलती थी।') },
        { statement: bi('In the end the man got his prize with respect.', 'आखिर में आदमी को सम्मान से इनाम मिला।'), isTrue: true, why: bi('The king understood and gave the bag of coins.', 'बादशाह समझ गए और मोहरों की थैली दी।') },
      ],
    },
    {
      id: 'c3-hindi-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        { prompt: bi('Match each word with its opposite.', 'हर शब्द को उसके विपरीत से मिलाओ।'), pairs: OPPOSITES.map(([w, o]) => ({ left: hi(w), right: hi(o) })) },
        {
          prompt: bi('Match the word with its meaning.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('मोहरें'), right: bi('gold coins', 'सोने के सिक्के') },
            { left: hi('हाँडी'), right: bi('a cooking pot', 'पकाने का बर्तन') },
            { left: hi('दरबार'), right: bi('the king’s court', 'राजा की सभा') },
            { left: hi('चतुराई'), right: bi('cleverness', 'होशियारी') },
          ],
        },
        {
          prompt: bi('Who said it?', 'किसने कहा?'),
          pairs: [
            ...[WHO_SAID[3], WHO_SAID[1]].map(w => ({ left: bi(w.line[0], w.line[1]), right: hi(w.who) })),
            { left: bi('I am cooking khichdi.', 'मैं खिचड़ी पका रहा हूँ।'), right: hi(CLEVER) },
          ],
        },
        {
          prompt: bi('Match the wrong spelling with the right one.', 'गलत वर्तनी को सही से मिलाओ।'),
          pairs: SPELLINGS.map(([right, wrong]) => ({ left: hi(wrong), right: hi(right) })),
        },
        {
          prompt: bi('Match the person with what they did.', 'व्यक्ति को उसके काम से मिलाओ।'),
          pairs: [
            { left: hi(KING), right: bi('promised the prize', 'इनाम का वादा किया') },
            { left: hi(CLEVER), right: bi('hung the pot high', 'हाँडी ऊपर टाँगी') },
            { left: bi('the man', 'आदमी'), right: bi('stood in the river', 'नदी में खड़ा रहा') },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch6-sort',
      kind: 'sort',
      title: bi('Sort the words', 'शब्द छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does it start with च or छ?', 'च से शुरू या छ से?'),
          bins: [hi('च'), hi('छ')],
          items: [...CHA_WORDS.map(w => ({ text: hi(w), bin: 0 })), ...CHHA_WORDS.map(w => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('Right spelling or wrong?', 'सही वर्तनी या गलत?'),
          bins: [bi('right', 'सही'), bi('wrong', 'गलत')],
          items: [...SPELLINGS.map(([r]) => ({ text: hi(r), bin: 0 })), ...SPELLINGS.map(([, w]) => ({ text: hi(w), bin: 1 }))],
        },
        {
          prompt: bi('A food or a river?', 'खाने की चीज़ या नदी?'),
          bins: [bi('food', 'खाना'), bi('river', 'नदी')],
          items: [
            { text: hi('खिचड़ी'), bin: 0 },
            { text: hi('दाल'), bin: 0 },
            { text: hi('खीर'), bin: 0 },
            ...RIVERS.slice(0, 3).map(r => ({ text: hi(r), bin: 1 })),
          ],
        },
        {
          prompt: bi('Does it keep us warm or not?', 'गरमी देता है या नहीं?'),
          bins: [bi('warms us', 'गरमी देता है'), bi('does not', 'नहीं देता')],
          items: [
            { text: bi('a fire nearby', 'पास की आग'), bin: 0 },
            { text: bi('a warm blanket', 'गरम कंबल'), bin: 0 },
            { text: bi('a sweater', 'स्वेटर'), bin: 0 },
            { text: bi('a lamp far away', 'दूर का दीपक'), bin: 1 },
            { text: bi('cold river water', 'नदी का ठंडा पानी'), bin: 1 },
          ],
        },
        {
          prompt: bi('Describing word or naming word?', 'विशेषता वाला शब्द या नाम वाला?'),
          bins: [bi('describing', 'विशेषता'), bi('naming', 'नाम')],
          items: [
            { text: hi('साहसी'), bin: 0 },
            { text: hi('मीठा'), bin: 0 },
            { text: hi('लंबा'), bin: 0 },
            { text: hi('बीरबल'), bin: 1 },
            { text: hi('यमुना'), bin: 1 },
            { text: hi('हाँडी'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c3-hindi-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        ...JOIN_SENTENCES.slice(0, 3).map(([before, word, after]) => ({
          sentence: bi(`${before}___${after}`, `${before}___${after}`),
          options: [hi(word), ...['के', 'में', 'ने', 'का'].filter(x => x !== word).slice(0, 2).map(hi)],
          answer: 0,
          why: bi(`The joining word here is ${word}.`, `यहाँ जोड़ने वाला शब्द ${word} है।`),
        })),
        {
          sentence: bi(`Fill in: ${DESCRIBE_FILL[0][0]}`, DESCRIBE_FILL[0][0]),
          options: [hi(DESCRIBE_FILL[0][1]), hi('मीठा'), hi('हरे')],
          answer: 0,
          why: bi('साहसी means brave: a brave girl.', 'साहसी यानी बहादुर।'),
        },
        {
          sentence: bi(`Fill in: ${DESCRIBE_FILL[1][0]}`, DESCRIBE_FILL[1][0]),
          options: [hi(DESCRIBE_FILL[1][1]), hi('साहसी'), hi('मीठा')],
          answer: 0,
          why: bi('Leaves are green: हरे पत्ते.', 'पत्ते हरे होते हैं।'),
        },
      ],
    },
    {
      id: 'c3-hindi-ch6-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happened first?', 'पहले क्या हुआ?'),
          items: [bi('man boasts by the fire', 'आग के पास आदमी की बात'), bi('night in the river', 'नदी में रात'), bi('prize refused', 'इनाम से मना'), bi('pot on the bamboo', 'बाँस पर हाँडी'), bi('prize given', 'इनाम मिला')],
        },
        {
          prompt: bi('The king’s visit, in order.', 'बादशाह का जाना, क्रम से।'),
          items: [bi('बीरबल does not come', 'बीरबल नहीं आए'), bi('the king goes to see', 'बादशाह देखने गए'), bi('the king sees the pot', 'बादशाह ने हाँडी देखी'), bi('बीरबल explains', 'बीरबल ने समझाया')],
        },
        {
          prompt: bi('Make a sentence: the pot is far from the fire.', 'वाक्य बनाओ: हाँडी आग से दूर है।'),
          items: [hi('हाँडी'), hi('आग से'), hi('दूर'), hi('है')],
        },
        {
          prompt: bi('Make a sentence: बीरबल is very clever.', 'वाक्य बनाओ: बीरबल बहुत चतुर हैं।'),
          items: [hi('बीरबल'), hi('बहुत'), hi('चतुर'), hi('हैं')],
        },
        {
          prompt: bi('From morning to night.', 'सुबह से रात तक।'),
          items: [hi('सुबह'), hi('दोपहर'), hi('शाम'), hi('रात')],
        },
      ],
    },
    {
      id: 'c3-hindi-ch6-word-quiz',
      kind: 'quiz',
      title: bi('Words from the story', 'कहानी के शब्द'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which word starts with छ?', 'कौन-सा शब्द छ से शुरू होता है?'),
          options: [hi('छाता'), hi('चार'), hi('चाय')],
          answer: 0,
          why: bi('छाता starts with छ, the letter with the extra curl.', 'छाता छ से शुरू होता है।'),
        },
        {
          question: bi('Which spelling is right?', 'कौन-सी वर्तनी सही है?'),
          options: [hi('सुबह'), hi('सूबह'), hi('सुबा')],
          answer: 0,
          why: bi('सुबह has a short ु.', 'सुबह में छोटा ु है।'),
        },
        {
          question: bi('What is the opposite of ऊपर?', 'ऊपर का विपरीत क्या है?'),
          options: [hi('नीचे'), hi('दूर'), hi('लंबा')],
          answer: 0,
          why: bi('ऊपर is up; नीचे is down.', 'ऊपर का उलटा नीचे।'),
        },
        {
          question: bi('Which of these is a river?', 'इनमें नदी कौन-सी है?'),
          options: [hi('गंगा'), hi('खीर'), hi('हाँडी')],
          answer: 0,
          why: bi('गंगा is a river, like the यमुना.', 'गंगा यमुना की तरह एक नदी है।'),
        },
        {
          question: bi('What goes in भेलपूरी?', 'भेलपूरी में क्या डालते हैं?'),
          options: [hi('मुरमुरे'), hi('दूध'), hi('चीनी')],
          answer: 0,
          why: bi('Puffed rice (मुरमुरे), onion, tomato and lemon.', 'मुरमुरे, प्याज, टमाटर और नीबू।'),
        },
      ],
    },
  ],
};
