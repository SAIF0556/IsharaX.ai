/**
 * A complete chapter of games used by the tests (and the worked example in docs/chapter-games-authoring.md):
 * Class 6 Science chapter 4, Exploring Magnets. Test data only; the real chapter lives in
 * src/chapterGames/class6/science/ch4.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { thing } from '@/lineart/gen/figures';

const magnetPicture = picture(d => {
  thing(d, 'magnet', { at: [110, 120], size: 40 });
  d.after(0.6);
  thing(d, 'ball', { at: [230, 140], size: 14 });
  d.text([160, 215], bi('Which one sticks?', 'कौन-सा चिपकेगा?'), { size: 16 });
});

export const FIXTURE: ChapterGames = {
  klass: 6,
  subject: 'science',
  chapter: 4,
  topicId: 'class6.science.4',
  games: [
    {
      id: 'science-ch4-magnet-quiz',
      kind: 'quiz',
      title: bi('Magnet quiz', 'चुंबक प्रश्नोत्तरी'),
      intro: bi('Look at each question and choose one answer.', 'हर प्रश्न देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which of these does a magnet pull?', 'चुंबक इनमें से किसे खींचता है?'),
          options: [bi('An iron nail', 'लोहे की कील'), bi('A wooden spoon', 'लकड़ी का चम्मच'), bi('A rubber', 'रबड़')],
          answer: 0,
          why: bi('Iron is a magnetic material.', 'लोहा चुंबकीय पदार्थ है।'),
          scene: magnetPicture,
        },
        {
          question: bi('How many poles does a bar magnet have?', 'छड़ चुंबक के कितने ध्रुव होते हैं?'),
          options: [bi('1', '1'), bi('2', '2'), bi('4', '4')],
          answer: 1,
          why: bi('Every magnet has a north and a south pole.', 'हर चुंबक में उत्तर और दक्षिण ध्रुव होते हैं।'),
        },
        {
          question: bi('Two north poles are brought close. What happens?', 'दो उत्तर ध्रुव पास लाए गए। क्या होगा?'),
          options: [bi('They pull', 'वे खींचेंगे'), bi('They push away', 'वे दूर धकेलेंगे')],
          answer: 1,
          why: bi('Like poles repel each other.', 'समान ध्रुव एक-दूसरे को दूर धकेलते हैं।'),
        },
        {
          question: bi('A freely hanging magnet points to...', 'स्वतंत्र रूप से लटका चुंबक किस ओर रुकता है?'),
          options: [bi('North and south', 'उत्तर-दक्षिण'), bi('East and west', 'पूर्व-पश्चिम'), bi('Any way', 'किसी भी ओर')],
          answer: 0,
          why: bi('A hanging magnet always rests north and south.', 'लटका हुआ चुंबक सदा उत्तर-दक्षिण दिशा में रुकता है।'),
        },
        {
          question: bi('Where is the pull of a bar magnet strongest?', 'छड़ चुंबक का खिंचाव कहाँ सबसे अधिक होता है?'),
          options: [bi('In the middle', 'बीच में'), bi('At the ends', 'सिरों पर')],
          answer: 1,
          why: bi('Most iron filings stick near the poles.', 'लोहे का बुरादा ध्रुवों के पास सबसे अधिक चिपकता है।'),
        },
      ],
    },
    {
      id: 'science-ch4-true-false',
      kind: 'true_false',
      title: bi('True or false: magnets', 'सही या गलत: चुंबक'),
      rounds: [
        { statement: bi('A magnet pulls a plastic pen.', 'चुंबक प्लास्टिक के पेन को खींचता है।'), isTrue: false, why: bi('Plastic is not magnetic.', 'प्लास्टिक चुंबकीय नहीं है।') },
        { statement: bi('Unlike poles attract.', 'असमान ध्रुव एक-दूसरे को आकर्षित करते हैं।'), isTrue: true, why: bi('North and south pull each other.', 'उत्तर और दक्षिण ध्रुव एक-दूसरे को खींचते हैं।') },
        { statement: bi('A compass needle is a small magnet.', 'कंपास की सुई एक छोटा चुंबक है।'), isTrue: true, why: bi('That is why it points north.', 'इसीलिए वह उत्तर की ओर रुकती है।') },
        { statement: bi('Cutting a magnet gives one pole only.', 'चुंबक को काटने पर एक ही ध्रुव मिलता है।'), isTrue: false, why: bi('Each piece has two poles.', 'हर टुकड़े में दो ध्रुव होते हैं।') },
        { statement: bi('Magnets lose power if dropped often.', 'बार-बार गिराने से चुंबक कमजोर हो जाता है।'), isTrue: true, why: bi('Keep magnets safely in pairs.', 'चुंबक जोड़े में संभालकर रखो।') },
      ],
    },
    {
      id: 'science-ch4-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: Array.from({ length: 5 }, (_, k) => ({
        prompt: bi('Match each word with its meaning.', 'हर शब्द को उसके अर्थ से मिलाओ।'),
        pairs: [
          { left: bi('Pole', 'ध्रुव'), right: bi('End of a magnet', 'चुंबक का सिरा') },
          { left: bi('Compass', 'कंपास'), right: bi('Shows direction', 'दिशा बताता है') },
          { left: bi('Iron', 'लोहा'), right: bi('Magnetic', 'चुंबकीय') },
          ...(k % 2 ? [{ left: bi('Wood', 'लकड़ी'), right: bi('Not magnetic', 'अचुंबकीय') }] : []),
        ],
      })),
    },
    {
      id: 'science-ch4-order',
      kind: 'order',
      title: bi('Make a compass', 'कंपास बनाओ'),
      rounds: Array.from({ length: 5 }, () => ({
        prompt: bi('Put the steps in order.', 'चरणों को क्रम में लगाओ।'),
        items: [bi('Rub a needle on a magnet', 'सुई को चुंबक पर रगड़ो'), bi('Put it on a cork', 'उसे कॉर्क पर रखो'), bi('Float the cork in water', 'कॉर्क को पानी में तैराओ')],
        why: bi('The needle becomes a magnet first.', 'पहले सुई चुंबक बनती है।'),
      })),
    },
    {
      id: 'science-ch4-sort',
      kind: 'sort',
      title: bi('Magnetic or not?', 'चुंबकीय या नहीं?'),
      rounds: Array.from({ length: 5 }, () => ({
        prompt: bi('Sort the things.', 'वस्तुओं को बाँटो।'),
        bins: [bi('Magnetic', 'चुंबकीय'), bi('Not magnetic', 'अचुंबकीय')],
        items: [
          { text: bi('Iron key', 'लोहे की चाबी'), bin: 0 },
          { text: bi('Glass', 'काँच'), bin: 1 },
          { text: bi('Steel pin', 'स्टील की पिन'), bin: 0 },
          { text: bi('Cloth', 'कपड़ा'), bin: 1 },
        ],
      })),
    },
    {
      id: 'science-ch4-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Like poles ___ each other.', 'समान ध्रुव एक-दूसरे को ___ हैं।'), options: [bi('repel', 'प्रतिकर्षित करते'), bi('attract', 'आकर्षित करते')], answer: 0, why: bi('Like poles push away.', 'समान ध्रुव दूर धकेलते हैं।') },
        { sentence: bi('A magnet has ___ poles.', 'चुंबक के ___ ध्रुव होते हैं।'), options: [bi('two', 'दो'), bi('three', 'तीन')], answer: 0, why: bi('North and south.', 'उत्तर और दक्षिण।') },
        { sentence: bi('A compass needle points ___.', 'कंपास की सुई ___ की ओर रुकती है।'), options: [bi('east', 'पूर्व'), bi('north', 'उत्तर')], answer: 1, why: bi('It lines up north and south.', 'वह उत्तर-दक्षिण में रुकती है।') },
        { sentence: bi('Iron is a ___ material.', 'लोहा एक ___ पदार्थ है।'), options: [bi('magnetic', 'चुंबकीय'), bi('soft', 'नरम')], answer: 0, why: bi('A magnet pulls iron.', 'चुंबक लोहे को खींचता है।') },
        { sentence: bi('Unlike poles ___ each other.', 'असमान ध्रुव एक-दूसरे को ___ हैं।'), options: [bi('repel', 'प्रतिकर्षित करते'), bi('attract', 'आकर्षित करते')], answer: 1, why: bi('North pulls south.', 'उत्तर ध्रुव दक्षिण ध्रुव को खींचता है।') },
      ],
    },
  ],
};
