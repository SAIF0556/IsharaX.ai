/**
 * Chapter games for Class 1 Maths, chapter 1: Finding the Furry Cat! (Pre-number Concepts) (मेरी प्यारी बिल्ली
 * ढूँढ़ो (संख्या पूर्व अवधारणाएँ)). Book: Joyful Mathematics, aejm101.pdf / ahjm101.pdf.
 *
 * Where things are, before and after, and groups. The quiz rounds carry pictures (the same drawings as the lessons),
 * so a child who reads little can still answer by looking.
 */
import { bi, picture } from '@/chapterGames/build';
import { fillWord, nearNumbers, numberQuiz, wordQuiz } from '@/chapterGames/class1/maths/util';
import type { ChapterGames } from '@/chapterGames/types';
import { bedPicture, BOGIES_AFTER_RED, BOGIES_BEFORE_RED, boxPicture, FIRST_CHILD, hatPicture, matPicture, SECOND_CHILD, THIRD_CHILD, TRAIN, trainPicture } from '@/lineart/gen/class1/maths/pictures1';
import type { Bi } from '@/lineart/scene';

const where = bi('Where is the cat?', 'बिल्ली कहाँ है?');
const onBed = bi('On the bed', 'पलंग पर');
const underBed = bi('Under the bed', 'पलंग के नीचे');
const inBox = bi('Inside the box', 'डिब्बे के अंदर');
const outBox = bi('Outside the box', 'डिब्बे के बाहर');
const aboveHat = bi('Above the hat', 'टोपी के ऊपर');
const belowHat = bi('Below the hat', 'टोपी के नीचे');
const aboveMat = bi('On the mat', 'दरी पर');
const belowMat = bi('Below the mat', 'दरी के नीचे');

/** Train rounds: how many bogies, which one is red, and what to count. */
type Ask = 'after-engine' | 'before-red' | 'after-red';
export const TRAIN_ROUNDS: readonly { bogies: number; red: number; ask: Ask }[] = [
  { bogies: 4, red: 1, ask: 'after-engine' },
  { bogies: 6, red: 1, ask: 'before-red' },
  { bogies: 5, red: 3, ask: 'after-red' },
  { bogies: 6, red: 3, ask: 'before-red' },
  { bogies: 3, red: 0, ask: 'after-red' },
];

/** The right count for a train round. */
export function trainAnswer(r: { bogies: number; red: number; ask: Ask }): number {
  return r.ask === 'after-engine' ? r.bogies : r.ask === 'before-red' ? r.red : r.bogies - r.red - 1;
}

const ASK_TEXT: Record<Ask, Bi> = {
  'after-engine': bi('How many bogies are after the engine?', 'इंजन के पीछे कितने डिब्बे हैं?'),
  'before-red': bi('How many bogies are before the red bogie?', 'लाल डिब्बे के आगे कितने डिब्बे हैं?'),
  'after-red': bi('How many bogies are after the red bogie?', 'लाल डिब्बे के पीछे कितने डिब्बे हैं?'),
};

const ASK_WHY: Record<Ask, (n: number) => Bi> = {
  'after-engine': n => bi(`Count every bogie behind the engine: ${n}.`, `इंजन के पीछे के सब डिब्बे गिनो: ${n}।`),
  'before-red': n => bi(`Count from the engine up to the red bogie: ${n}.`, `इंजन से लाल डिब्बे तक गिनो: ${n}।`),
  'after-red': n => bi(`Count the bogies behind the red one: ${n}.`, `लाल डिब्बे के पीछे के डिब्बे गिनो: ${n}।`),
};

const above = bi('above', 'ऊपर');
const below = bi('below', 'नीचे');

export const CHAPTER_1_GAMES: ChapterGames = {
  klass: 1,
  subject: 'maths',
  chapter: 1,
  topicId: 'class1.maths.1',
  games: [
    {
      id: 'c1-maths-ch1-where-cat',
      kind: 'quiz',
      title: bi('Where is the cat?', 'बिल्ली कहाँ है?'),
      intro: bi('Look at the picture. Find the cat.', 'चित्र देखो। बिल्ली ढूँढ़ो।'),
      rounds: [
        wordQuiz(where, [onBed, underBed], onBed, bi('The cat sits on top of the bed.', 'बिल्ली पलंग के ऊपर बैठी है।'), picture(d => bedPicture(d, 'on'))),
        wordQuiz(where, [onBed, underBed], underBed, bi('The bed is above the cat.', 'पलंग बिल्ली के ऊपर है।'), picture(d => bedPicture(d, 'under'))),
        wordQuiz(where, [outBox, inBox], inBox, bi('Only its head shows. The rest is in the box.', 'बस सिर दिखता है। बाकी बिल्ली डिब्बे में है।'), picture(d => boxPicture(d, 'inside'))),
        wordQuiz(where, [inBox, outBox], outBox, bi('The cat sits next to the box.', 'बिल्ली डिब्बे के पास बैठी है।'), picture(d => boxPicture(d, 'outside'))),
        wordQuiz(bi('Where does the cat hop?', 'बिल्ली कहाँ से कूदती है?'), [belowHat, aboveHat], aboveHat, bi('The cat goes high over the hat.', 'बिल्ली टोपी के ऊपर से जाती है।'), picture(d => hatPicture(d))),
        wordQuiz(bi('Where does the cat hide?', 'बिल्ली कहाँ छिपी है?'), [aboveMat, belowMat], belowMat, bi('We see a bump and a tail. The cat is below the mat.', 'उभार और पूँछ दिखती है। बिल्ली दरी के नीचे है।'), picture(d => matPicture(d))),
      ],
    },
    {
      id: 'c1-maths-ch1-train-count',
      kind: 'quiz',
      title: bi('Count the bogies', 'डिब्बे गिनो'),
      intro: bi('The engine is at the front. Count the bogies.', 'इंजन सबसे आगे है। डिब्बे गिनो।'),
      rounds: TRAIN_ROUNDS.map((r, i) => {
        const n = trainAnswer(r);
        return numberQuiz(
          ASK_TEXT[r.ask],
          n,
          nearNumbers(n, i, 0),
          ASK_WHY[r.ask](n),
          picture(d => {
            trainPicture(d, r.bogies, { red: r.ask === 'after-engine' ? undefined : r.red });
          }),
        );
      }),
    },
    {
      id: 'c1-maths-ch1-opposites',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      intro: bi('Join each card to its partner.', 'हर कार्ड को उसके साथी से मिलाओ।'),
      rounds: [
        {
          prompt: bi('Match each word to its opposite.', 'हर शब्द को उसके उल्टे शब्द से मिलाओ।'),
          pairs: [
            { left: bi('Inside', 'अंदर'), right: bi('Outside', 'बाहर') },
            { left: bi('Above', 'ऊपर'), right: bi('Below', 'नीचे') },
            { left: bi('Before', 'आगे'), right: bi('After', 'पीछे') },
          ],
          why: bi('Each pair says the opposite place.', 'हर जोड़ा उल्टी जगह बताता है।'),
        },
        {
          prompt: bi('Match each word to its opposite.', 'हर शब्द को उसके उल्टे शब्द से मिलाओ।'),
          pairs: [
            { left: bi('Top', 'सबसे ऊपर'), right: bi('Bottom', 'सबसे नीचे') },
            { left: bi('On', 'पर'), right: bi('Under', 'के नीचे') },
            { left: bi('First', 'पहला'), right: bi('Last', 'आख़िरी') },
          ],
          why: bi('Each pair says the opposite place.', 'हर जोड़ा उल्टी जगह बताता है।'),
        },
        {
          prompt: bi('Where is it on your face?', 'यह चेहरे पर कहाँ है?'),
          pairs: [
            { left: bi('Eyebrows', 'भौहें'), right: bi('Above the eyes', 'आँखों के ऊपर') },
            { left: bi('Smile', 'मुस्कान'), right: bi('Below the nose', 'नाक के नीचे') },
            { left: bi('Eyes', 'आँखें'), right: bi('Below the eyebrows', 'भौहों के नीचे') },
          ],
          why: bi('Top to bottom: eyebrows, eyes, nose, smile.', 'ऊपर से नीचे: भौहें, आँखें, नाक, मुस्कान।'),
        },
        {
          prompt: bi('Where is each colour on our flag?', 'झंडे पर हर रंग कहाँ है?'),
          pairs: [
            { left: bi('Saffron', 'केसरिया'), right: bi('At the top', 'सबसे ऊपर') },
            { left: bi('White', 'सफ़ेद'), right: bi('In the middle', 'बीच में') },
            { left: bi('Green', 'हरा'), right: bi('At the bottom', 'सबसे नीचे') },
          ],
          why: bi('Saffron is at the top and green at the bottom.', 'केसरिया सबसे ऊपर और हरा सबसे नीचे है।'),
        },
        {
          prompt: bi(`Our train: an engine and ${TRAIN.bogies} bogies.`, `हमारी रेल: एक इंजन और ${TRAIN.bogies} डिब्बे।`),
          pairs: [
            { left: bi('Engine', 'इंजन'), right: bi('At the front', 'सबसे आगे') },
            { left: bi('Red bogie', 'लाल डिब्बा'), right: bi('In the middle', 'बीच में') },
            { left: bi('Last bogie', 'आख़िरी डिब्बा'), right: bi('At the back', 'सबसे पीछे') },
          ],
          why: bi(
            `The engine pulls from the front. The red bogie has ${BOGIES_BEFORE_RED} before it and ${BOGIES_AFTER_RED} after it.`,
            `इंजन आगे से खींचता है। लाल डिब्बे के आगे ${BOGIES_BEFORE_RED} और पीछे ${BOGIES_AFTER_RED} डिब्बे हैं।`,
          ),
        },
      ],
    },
    {
      id: 'c1-maths-ch1-top-to-bottom',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order.', 'कार्ड क्रम से लगाओ।'),
      rounds: [
        {
          prompt: bi('Our flag, top to bottom.', 'हमारा झंडा, ऊपर से नीचे।'),
          items: [bi('Saffron', 'केसरिया'), bi('White', 'सफ़ेद'), bi('Green', 'हरा')],
          why: bi('Saffron at the top, white in the middle, green at the bottom.', 'सबसे ऊपर केसरिया, बीच में सफ़ेद, सबसे नीचे हरा।'),
        },
        {
          prompt: bi('A face, top to bottom.', 'चेहरा, ऊपर से नीचे।'),
          items: [bi('Eyebrows', 'भौहें'), bi('Eyes', 'आँखें'), bi('Nose', 'नाक'), bi('Smile', 'मुस्कान')],
          why: bi('Eyebrows are above the eyes. The smile is below the nose.', 'भौहें आँखों के ऊपर हैं। मुस्कान नाक के नीचे है।'),
        },
        {
          prompt: bi('The children train, front to back.', 'बच्चों की रेल, आगे से पीछे।'),
          items: [FIRST_CHILD.name, SECOND_CHILD.name, THIRD_CHILD.name],
          why: bi(`No one is before ${FIRST_CHILD.name.en}. ${SECOND_CHILD.name.en} is after him.`, `${FIRST_CHILD.name.hi} के आगे कोई नहीं। ${SECOND_CHILD.name.hi} उसके पीछे है।`),
        },
        {
          prompt: bi('The train, front to back.', 'रेल, आगे से पीछे।'),
          items: [bi('Engine', 'इंजन'), bi('First bogie', 'पहला डिब्बा'), bi('Red bogie', 'लाल डिब्बा'), bi('Last bogie', 'आख़िरी डिब्बा')],
          why: bi('The engine goes first. The last bogie is at the back.', 'इंजन सबसे आगे है। आख़िरी डिब्बा सबसे पीछे है।'),
        },
        {
          prompt: bi('A child, top to bottom.', 'एक बच्चा, ऊपर से नीचे।'),
          items: [bi('Cap', 'टोपी'), bi('Face', 'चेहरा'), bi('Shoes', 'जूते')],
          why: bi('The cap is on the head. The shoes are on the feet.', 'टोपी सिर पर है। जूते पैरों में हैं।'),
        },
      ],
    },
    {
      id: 'c1-maths-ch1-sort-places',
      kind: 'sort',
      title: bi('Sort by place', 'जगह से छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Above or below the nose?', 'नाक के ऊपर या नीचे?'),
          bins: [bi('Above the nose', 'नाक के ऊपर'), bi('Below the nose', 'नाक के नीचे')],
          items: [
            { text: bi('Eyes', 'आँखें'), bin: 0 },
            { text: bi('Smile', 'मुस्कान'), bin: 1 },
            { text: bi('Eyebrows', 'भौहें'), bin: 0 },
            { text: bi('Chin', 'ठोड़ी'), bin: 1 },
            { text: bi('Hair', 'बाल'), bin: 0 },
          ],
          why: bi('Eyes, eyebrows and hair are above the nose.', 'आँखें, भौहें और बाल नाक के ऊपर हैं।'),
        },
        {
          prompt: bi('Up in the sky or on the ground?', 'आसमान में या ज़मीन पर?'),
          bins: [bi('In the sky', 'आसमान में'), bi('On the ground', 'ज़मीन पर')],
          items: [
            { text: bi('Sun', 'सूरज'), bin: 0 },
            { text: bi('Cow', 'गाय'), bin: 1 },
            { text: bi('Clouds', 'बादल'), bin: 0 },
            { text: bi('Car', 'कार'), bin: 1 },
            { text: bi('Moon', 'चाँद'), bin: 0 },
            { text: bi('House', 'घर'), bin: 1 },
          ],
          why: bi('The sun, moon and clouds are up above us.', 'सूरज, चाँद और बादल हमारे ऊपर हैं।'),
        },
        {
          prompt: bi(`The red bogie is bogie ${TRAIN.red + 1}.`, `लाल डिब्बा, डिब्बा ${TRAIN.red + 1} है।`),
          bins: [bi('Before the red bogie', 'लाल डिब्बे के आगे'), bi('After the red bogie', 'लाल डिब्बे के पीछे')],
          items: [
            { text: bi('Engine', 'इंजन'), bin: 0 },
            ...Array.from({ length: TRAIN.bogies }, (_, i) => i)
              .filter(i => i !== TRAIN.red)
              .map(i => ({ text: bi(`Bogie ${i + 1}`, `डिब्बा ${i + 1}`), bin: i < TRAIN.red ? 0 : 1 })),
          ],
          why: bi('The engine and the bogies near it come before the red bogie.', 'इंजन और उसके पास के डिब्बे लाल डिब्बे के आगे हैं।'),
        },
        {
          prompt: bi('Above or below your neck?', 'गर्दन के ऊपर या नीचे?'),
          bins: [bi('Above the neck', 'गर्दन के ऊपर'), bi('Below the neck', 'गर्दन के नीचे')],
          items: [
            { text: bi('Ears', 'कान'), bin: 0 },
            { text: bi('Hands', 'हाथ'), bin: 1 },
            { text: bi('Nose', 'नाक'), bin: 0 },
            { text: bi('Knees', 'घुटने'), bin: 1 },
            { text: bi('Feet', 'पैर'), bin: 1 },
          ],
          why: bi('The head is above the neck. Hands and feet are below it.', 'सिर गर्दन के ऊपर है। हाथ और पैर उसके नीचे हैं।'),
        },
        {
          prompt: bi('Where does it grow?', 'यह कहाँ उगता है?'),
          bins: [bi('Under the ground', 'ज़मीन के नीचे'), bi('Above the ground', 'ज़मीन के ऊपर')],
          items: [
            { text: bi('Roots', 'जड़ें'), bin: 0 },
            { text: bi('Flowers', 'फूल'), bin: 1 },
            { text: bi('Carrot', 'गाजर'), bin: 0 },
            { text: bi('Leaves', 'पत्तियाँ'), bin: 1 },
            { text: bi('Potato', 'आलू'), bin: 0 },
          ],
          why: bi('Roots, carrots and potatoes grow under the ground.', 'जड़ें, गाजर और आलू ज़मीन के नीचे उगते हैं।'),
        },
      ],
    },
    {
      id: 'c1-maths-ch1-fill-word',
      kind: 'fill_blank',
      title: bi('Fill the word', 'सही शब्द भरो'),
      intro: bi('Pick the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        fillWord(bi('Eyebrows are ___ the eyes.', 'भौहें आँखों के ___ हैं।'), [above, below], above, bi('Eyebrows sit higher than the eyes.', 'भौहें आँखों से ऊँची होती हैं।')),
        fillWord(bi('The smile is ___ the nose.', 'मुस्कान नाक के ___ है।'), [above, below], below, bi('The mouth is lower than the nose.', 'मुँह नाक से नीचे होता है।')),
        fillWord(
          bi('Saffron is at the ___ of our flag.', 'हमारे झंडे में केसरिया रंग ___ है।'),
          [bi('top', 'सबसे ऊपर'), bi('middle', 'बीच में'), bi('bottom', 'सबसे नीचे')],
          bi('top', 'सबसे ऊपर'),
          bi('Saffron is the top band. Green is the bottom band.', 'केसरिया सबसे ऊपर की पट्टी है। हरा सबसे नीचे।'),
        ),
        fillWord(
          bi('The engine is ___ all the bogies.', 'इंजन सब डिब्बों के ___ है।'),
          [bi('before', 'आगे'), bi('after', 'पीछे')],
          bi('before', 'आगे'),
          bi('The engine is at the front. It pulls the bogies.', 'इंजन सबसे आगे है। वह डिब्बों को खींचता है।'),
        ),
        fillWord(
          bi('We put garbage ___ the dustbin.', 'हम कूड़ा कूड़ेदान के ___ डालते हैं।'),
          [bi('inside', 'अंदर'), bi('outside', 'बाहर')],
          bi('inside', 'अंदर'),
          bi('Garbage goes in the dustbin. This keeps our place clean.', 'कूड़ा कूड़ेदान में जाता है। इससे जगह साफ़ रहती है।'),
        ),
        fillWord(
          bi('The Ashoka Chakra is in the ___ of the flag.', 'अशोक चक्र झंडे के ___ है।'),
          [bi('corner', 'कोने पर'), bi('middle', 'बीच में')],
          bi('middle', 'बीच में'),
          bi('It sits in the centre of the white band.', 'वह सफ़ेद पट्टी के ठीक बीच में है।'),
        ),
      ],
    },
  ],
};
