/**
 * Chapter games for Class 1 Hindi, chapter 9: The Potato Road (आलू की सड़क). Book: Sarangi, ahsr109.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c1-hindi-ch9-`. Test: __tests__/chapterGames/class1/hindi/ch9.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph } from '@/lineart/gen/figures';
import { bear, sack } from '@/lineart/gen/class1/hindi/ch1to10-glyphs';
import { akshars, firstLetter, hi, MATRA, nth } from '@/lineart/gen/class1/hindi/ch1to10-kit';
import { potato } from '@/lineart/gen/science/ch3-food';
import { LU, LU_STARTS, SENTENCES, STORY } from '@/lineart/lessons/class1/hindi/ch9';

const byRule = (words: readonly string[], inFirst: (w: string) => boolean) => words.map(w => ({ text: hi(w), bin: inFirst(w) ? 0 : 1 }));
const partsOf = (w: string) => akshars(w).map(hi);
const join = (w: string) => akshars(w).join(' + ');
const sentence = (i: number) => bi(nth(SENTENCES, i).en, nth(SENTENCES, i).hi);

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 1,
  subject: 'hindi',
  chapter: 9,
  topicId: 'class1.hindi.9',
  games: [
    {
      id: 'c1-hindi-ch9-story-quiz',
      kind: 'quiz',
      title: bi('आलू की सड़क: quiz', 'आलू की सड़क: प्रश्न'),
      intro: bi('Look and choose one answer.', 'देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which tree was the monkey sitting on?', 'बंदर कौन-से पेड़ पर बैठा था?'),
          options: [hi(STORY.tree), hi('बेर')],
          answer: 0,
          why: bi('A peepal tree.', 'पीपल के पेड़ पर।'),
        },
        {
          question: bi('Where was the bear going?', 'भालू कहाँ जा रहा था?'),
          options: [hi(STORY.goingTo), hi('दादी के घर')],
          answer: 0,
          why: bi('To Nani’s house, far away.', 'दूर नानी के घर।'),
        },
        {
          question: bi('What did the bear put in the sack?', 'भालू ने बोरे में क्या रखा था?'),
          options: [hi(STORY.inSack), hi('मूली')],
          answer: 0,
          why: bi('A sackful of potatoes.', 'बोरा-भर आलू।'),
          scene: picture(d => {
            glyph(d, sack, { at: [130, 120], size: 46 });
            [200, 236, 272].forEach((x, i) => glyph(d, potato, { at: [x, 180], size: 12, start: d.t + 0.4 + i * 0.3 }));
          }),
        },
        {
          question: bi('Why did the potatoes fall out?', 'बोरे से आलू क्यों गिरे?'),
          options: [bi('The sack had a hole', 'बोरे में छेद था'), bi('The bear threw them', 'भालू ने फेंके')],
          answer: 0,
          why: bi('There was a hole in the sack.', 'बोरे में छेद था।'),
        },
        {
          question: bi('How can the monkey find the bear?', 'बंदर भालू का पता कैसे लगाएगा?'),
          options: [bi('Follow the potatoes', 'आलू के पीछे चलकर'), bi('Wait on the tree', 'पेड़ पर बैठकर')],
          answer: 0,
          why: bi('The potatoes on the road show the way.', 'रास्ते में पड़े आलू रास्ता बताते हैं।'),
          scene: picture(d => {
            glyph(d, bear, { at: [270, 196], size: 22, standing: true });
            [60, 100, 140, 180, 220].forEach(x => glyph(d, potato, { at: [x, 190], size: 7 }));
            d.line([16, 196], [304, 196], { role: 'grid', stroke: 2 });
          }),
        },
        {
          question: bi('Which word starts with ब?', 'कौन-सा शब्द ब से शुरू होता है?'),
          options: [hi('बस्ता'), hi('जलेबी'), hi('डमरू')],
          answer: 0,
          why: bi('बस्ता = ब + स्ता.', 'बस्ता = ब + स्ता।'),
        },
      ],
    },
    {
      id: 'c1-hindi-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      rounds: [
        { statement: bi('The bear was going to Nani’s house.', 'भालू नानी के घर जा रहा था।'), isTrue: true, why: bi('Nani’s house was far away.', 'नानी का घर दूर था।') },
        { statement: bi('The sack was full of mangoes.', 'बोरे में आम भरे थे।'), isTrue: false, why: bi('It was full of potatoes.', 'बोरे में आलू थे।') },
        { statement: bi('The bear answered the monkey.', 'भालू ने बंदर को उत्तर दिया।'), isTrue: false, why: bi('The bear just walked on.', 'भालू बस आगे बढ़ता गया।') },
        { statement: bi('The monkey was happy at the end.', 'अंत में बंदर खुश हुआ।'), isTrue: true, why: bi('Now he could find the bear.', 'अब वह भालू का पता लगा सकता था।') },
        { statement: bi('ऊन starts with ऊ.', 'ऊन ऊ से शुरू होता है।'), isTrue: firstLetter('ऊन') === 'ऊ', why: bi('ऊन = ऊ + न.', 'ऊन = ऊ + न।') },
        { statement: bi(`फूल has the sign ${MATRA['उ']}.`, `फूल में ${MATRA['उ']} की मात्रा है।`), isTrue: 'फूल'.includes(MATRA['उ']), why: bi(`फूल has ${MATRA['ऊ']}: फू = फ + ${MATRA['ऊ']}.`, `फूल में ${MATRA['ऊ']} है: फू = फ + ${MATRA['ऊ']}।`) },
      ],
    },
    {
      id: 'c1-hindi-ch9-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi(`Add ${LU}: match the two.`, `${LU} जोड़ो: जोड़ी मिलाओ।`),
          pairs: ['भा', ...LU_STARTS.slice(0, 2)].map(s => ({ left: hi(`${s} + ${LU}`), right: hi(s + LU) })),
        },
        {
          prompt: bi(`Add ${LU}: match the two.`, `${LU} जोड़ो: जोड़ी मिलाओ।`),
          pairs: LU_STARTS.slice(2).map(s => ({ left: hi(`${s} + ${LU}`), right: hi(s + LU) })),
        },
        {
          prompt: bi('Match the word with its first letter.', 'शब्द को उसके पहले अक्षर से मिलाओ।'),
          pairs: ['उल्लू', 'ऊन', 'बस्ता', 'भालू'].map(w => ({ left: hi(w), right: hi(firstLetter(w)) })),
        },
        {
          prompt: bi('Who did what?', 'किसने क्या किया?'),
          pairs: [
            { left: hi('भालू'), right: bi('Carried the sack', 'बोरा ले गया') },
            { left: hi('बंदर'), right: bi('Sat on the tree', 'पेड़ पर बैठा') },
            { left: hi('आलू'), right: bi('Fell on the road', 'रास्ते में गिरे') },
          ],
        },
        {
          prompt: bi('Match the word with what it is.', 'शब्द को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: hi('बोरा'), right: bi('A big sack', 'बड़ा थैला') },
            { left: hi('ऊन'), right: bi('Soft yarn for sweaters', 'स्वेटर बुनने का धागा') },
            { left: hi('बालू'), right: bi('Sand', 'रेत') },
            { left: hi('सुराही'), right: bi('A clay water pot', 'पानी का मटका') },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch9-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        { prompt: bi('Put the pictures’ sentences in story order.', 'वाक्यों को कहानी के क्रम में लगाओ।'), items: [sentence(0), sentence(1), sentence(2)] },
        {
          prompt: bi('What happened? Put it in order.', 'क्या हुआ? क्रम से लगाओ।'),
          items: [bi('Bear fills a sack', 'भालू ने बोरा भरा'), bi('Potatoes drop out', 'आलू गिरते गए'), bi('Monkey asks a question', 'बंदर ने पूछा'), bi('Monkey climbs down', 'बंदर नीचे उतरा')],
        },
        { prompt: bi('Put the parts in order to make कुरता.', 'कुरता बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('कुरता'), why: bi(`${join('कुरता')} = कुरता.`, `${join('कुरता')} = कुरता।`) },
        { prompt: bi('Put the parts in order to make सुराही.', 'सुराही बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('सुराही'), why: bi(`${join('सुराही')} = सुराही.`, `${join('सुराही')} = सुराही।`) },
        { prompt: bi('Put the parts in order to make जलेबी.', 'जलेबी बनाने के लिए अक्षरों को क्रम में लगाओ।'), items: partsOf('जलेबी'), why: bi(`${join('जलेबी')} = जलेबी.`, `${join('जलेबी')} = जलेबी।`) },
      ],
    },
    {
      id: 'c1-hindi-ch9-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      rounds: [
        { prompt: bi('Starts with उ or ऊ?', 'उ से या ऊ से?'), bins: [hi('उ'), hi('ऊ')], items: byRule(['उल्लू', 'उल्टा', 'उड़ना', 'ऊन', 'ऊँट', 'ऊपर'], w => firstLetter(w) === 'उ') },
        { prompt: bi(`Sign ${MATRA['उ']} or sign ${MATRA['ऊ']}?`, `${MATRA['उ']} की मात्रा या ${MATRA['ऊ']} की?`), bins: [hi(`◌${MATRA['उ']}`), hi(`◌${MATRA['ऊ']}`)], items: byRule(['कु', 'सु', 'गु', 'फू', 'सू', 'लू'], p => p.includes(MATRA['उ'])) },
        { prompt: bi(`Ends in ${LU} or not?`, `अंत में ${LU} है या नहीं?`), bins: [bi(`Ends in ${LU}`, `अंत में ${LU}`), bi('Something else', 'कुछ और')], items: byRule(['भालू', 'आलू', 'बालू', 'बंदर', 'बोरा', 'सड़क'], w => w.endsWith(LU)) },
        { prompt: bi('Starts with ब or not?', 'ब से शुरू होता है या नहीं?'), bins: [bi('Starts with ब', 'ब से शुरू'), bi('Something else', 'कुछ और')], items: byRule(['बस्ता', 'बंदर', 'बोरा', 'जलेबी', 'भालू', 'तारा'], w => firstLetter(w) === 'ब') },
        {
          prompt: bi('In the story or not?', 'कहानी में है या नहीं?'),
          bins: [bi('In the story', 'कहानी में'), bi('Not in it', 'कहानी में नहीं')],
          items: [
            { text: hi('भालू'), bin: 0 },
            { text: hi('बंदर'), bin: 0 },
            { text: hi('आलू'), bin: 0 },
            { text: hi('पीपल'), bin: 0 },
            { text: hi('हाथी'), bin: 1 },
            { text: hi('मूली'), bin: 1 },
          ],
        },
      ],
    },
    {
      id: 'c1-hindi-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('The bear was going to ___.', 'भालू ___ जा रहा था।'), options: [hi(STORY.goingTo), hi('दादी के घर')], answer: 0, why: bi('To Nani’s house.', 'नानी के घर।') },
        { sentence: bi('There was a ___ in the sack.', 'बोरे में ___ था।'), options: [hi('छेद'), hi('पत्ता')], answer: 0, why: bi('A hole: the potatoes fell out.', 'छेद था, इसलिए आलू गिरे।') },
        { sentence: bi('The monkey sat on a ___ tree.', 'बंदर ___ के पेड़ पर बैठा था।'), options: [hi(STORY.tree), hi('बेर'), hi('आम')], answer: 0, why: bi('A peepal tree.', 'पीपल का पेड़।') },
        { sentence: bi(`का + ${LU} = ___`, `का + ${LU} = ___`), options: [hi('कालू'), hi('भालू'), hi('बालू')], answer: 0, why: bi(`का + ${LU} = कालू.`, `का + ${LU} = कालू।`) },
        { sentence: bi('___ starts with उ.', '___ उ से शुरू होता है।'), options: [hi('उल्लू'), hi('ऊन')], answer: 0, why: bi('उल्लू = उ + ल्लू. ऊन starts with ऊ.', 'उल्लू = उ + ल्लू। ऊन ऊ से शुरू होता है।') },
      ],
    },
  ],
};
