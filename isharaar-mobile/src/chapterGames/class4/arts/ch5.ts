/**
 * Chapter games for Class 4 Arts, chapter 5: Explore! (अन्वेषण!). Book: Bansuri, debu105.pdf / dhbu105.pdf.
 * Game ids start with `c4-arts-ch5-`. Test: __tests__/chapterGames/class4/arts/ch5.test.ts.
 * The games test Vidushaka, exploring, teamwork and focus, the "Ram says" rule (shown on cards, never heard), and
 * the animal walks with their Panchatantra exercises.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, glyph } from '@/lineart/gen/figures';
import { bear, card, jesterCap, upsideDown } from '@/lineart/gen/class4/arts/ch1to8-kit';
import { ANIMAL_SPEEDS, BASIC_MOVES, CAVE_STEPS, RECALL } from '@/lineart/lessons/class4/arts/ch5';

const ramCard = (text: string, hi: string) => picture(d => card(d, [160, 120], 240, 60, bi(text, hi), { textSize: 20 }));

export const CHAPTER_5_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 5,
  topicId: 'class4.arts.5',
  games: [
    {
      id: 'c4-arts-ch5-ram-says-quiz',
      kind: 'quiz',
      title: bi('Ram says: follow or not?', 'राम कहता है: मानें या नहीं?'),
      intro: bi('Read each card. Follow it only if it starts with "Ram says".', 'हर कार्ड पढ़ो। वह “राम कहता है” से शुरू हो, तभी मानो।'),
      rounds: [
        {
          question: bi('The teacher shows this card. What do you do?', 'शिक्षक यह कार्ड दिखाते हैं। तुम क्या करोगे?'),
          options: [bi('Jump', 'कूदूँगा'), bi('Keep doing the last action', 'पिछली क्रिया करता रहूँगा')],
          answer: 0,
          why: bi('The card starts with "Ram says", so you follow it.', 'कार्ड “राम कहता है” से शुरू होता है, इसलिए मानो।'),
          scene: ramCard('Ram says: jump', 'राम कहता है: कूदो'),
        },
        {
          question: bi('The teacher shows this card. What do you do?', 'शिक्षक यह कार्ड दिखाते हैं। तुम क्या करोगे?'),
          options: [bi('Look up', 'ऊपर देखूँगा'), bi('Keep doing the last action', 'पिछली क्रिया करता रहूँगा')],
          answer: 1,
          why: bi('There is no "Ram says", so do not follow it.', '“राम कहता है” नहीं है, इसलिए मत मानो।'),
          scene: ramCard('Look up', 'ऊपर देखो'),
        },
        {
          question: bi('The teacher shows this card. What do you do?', 'शिक्षक यह कार्ड दिखाते हैं। तुम क्या करोगे?'),
          options: [bi('Keep doing the last action', 'पिछली क्रिया करता रहूँगा'), bi('Make a happy face', 'खुश चेहरा बनाऊँगा')],
          answer: 1,
          why: bi('"Ram says" is there, so make the happy face.', '“राम कहता है” लिखा है, इसलिए खुश चेहरा बनाओ।'),
          scene: ramCard('Ram says: happy face', 'राम कहता है: खुश चेहरा'),
        },
        {
          question: bi('The teacher shows this card. What do you do?', 'शिक्षक यह कार्ड दिखाते हैं। तुम क्या करोगे?'),
          options: [bi('Clap', 'ताली बजाऊँगा'), bi('Keep doing the last action', 'पिछली क्रिया करता रहूँगा')],
          answer: 1,
          why: bi('No "Ram says": this is the trap that caught half of Raju\u2019s group!', '“राम कहता है” नहीं: इसी जाल में राजू का आधा समूह फँसा था!'),
          scene: ramCard('Clap your hands', 'ताली बजाओ'),
        },
        {
          question: bi('Who is this friend in a jester\u2019s cap?', 'जोकर की टोपी वाला यह मित्र कौन है?'),
          options: [bi('Raju', 'राजू'), bi('Vidushaka', 'विदूषक'), bi('Ram', 'राम')],
          answer: 1,
          why: bi('Vidushaka is the funny character from Sanskrit theatre who guides you.', 'विदूषक संस्कृत रंगमंच का मज़ेदार पात्र है जो तुम्हें राह दिखाता है।'),
          scene: picture(d => {
            front(d, { at: [160, 220], pose: 'wave', height: 170 });
            glyph(d, jesterCap, { at: [160, 220 - 170 * 0.93], size: 17, standing: true });
          }),
        },
        {
          question: bi('This animal hangs from a branch and moves very slowly. How should you walk as it?', 'यह जानवर डाल से लटकता है और बहुत धीरे चलता है। उसकी तरह कैसे चलोगे?'),
          options: [ANIMAL_SPEEDS[1].speed, ANIMAL_SPEEDS[0].speed],
          answer: 1,
          why: bi('A sloth is slow, so its walk is slow too.', 'स्लॉथ धीमा है, इसलिए उसकी चाल भी धीमी है।'),
          scene: picture(d => {
            d.line([60, 60], [260, 60], { stroke: 4 });
            glyph(d, upsideDown(bear), { at: [160, 110], size: 44 });
          }),
        },
      ],
    },
    {
      id: 'c4-arts-ch5-true-false',
      kind: 'true_false',
      title: bi('True or false: explore!', 'सही या गलत: अन्वेषण!'),
      rounds: [
        {
          statement: bi('Exploring means finding out.', 'अन्वेषण का अर्थ है पता लगाना।'),
          isTrue: true,
          why: bi('We find out more about a story, the audience and how to do better.', 'हम कहानी, दर्शकों और बेहतर करने के बारे में पता लगाते हैं।'),
        },
        {
          statement: bi('In a team, nobody needs to focus on their own part.', 'समूह में किसी को अपने काम पर ध्यान देने की ज़रूरत नहीं।'),
          isTrue: false,
          why: bi('Theatre is teamwork, but each person must stay focused too.', 'रंगमंच समूह-कार्य है, पर हर व्यक्ति को एकाग्र भी रहना है।'),
        },
        {
          statement: bi('Vidushaka comes from Sanskrit theatre.', 'विदूषक संस्कृत रंगमंच से आया है।'),
          isTrue: true,
          why: bi('He joined scenes with humour and tricks.', 'वह हास्य और करतबों से दृश्यों को जोड़ता था।'),
        },
        {
          statement: bi('Raju stopped because Ram said stop.', 'राजू इसलिए रुका क्योंकि राम ने रुकने को कहा।'),
          isTrue: false,
          why: bi('Raju kept going: Ram never said stop!', 'राजू करता रहा: राम ने रुकने को कहा ही नहीं था!'),
        },
        {
          statement: bi('A dog walks faster than a sloth.', 'कुत्ता स्लॉथ से तेज़ चलता है।'),
          isTrue: true,
          why: bi('A sloth is slow; a dog is fast.', 'स्लॉथ धीमा है; कुत्ता तेज़।'),
        },
        {
          statement: bi('Near the sleeping lion\u2019s cave, you should stamp loudly.', 'सोते शेर की गुफा के पास पैर पटककर चलना चाहिए।'),
          isTrue: false,
          why: bi('Creep past carefully so the lion stays asleep.', 'सावधानी से दबे पाँव निकलो ताकि शेर सोता रहे।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch5-order',
      kind: 'order',
      title: bi('In the right order', 'सही क्रम में'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('The lion\u2019s cave exercise.', 'शेर की गुफा वाला अभ्यास।'),
          items: [...CAVE_STEPS],
          why: bi('Look for food, creep past, see the signal, then run.', 'भोजन खोजो, दबे पाँव निकलो, संकेत देखो, फिर भागो।'),
        },
        {
          prompt: bi('The Raju story.', 'राजू की कहानी।'),
          items: [
            bi('Ram says: touch your nose', 'राम कहता है: नाक छुओ'),
            bi('Ram says: pat head, rub belly', 'राम कहता है: सिर थपथपाओ, पेट रगड़ो'),
            bi('A card says: clap your hands', 'कार्ड: ताली बजाओ'),
            bi('Raju keeps patting and rubbing', 'राजू थपथपाता और रगड़ता रहता है'),
          ],
          why: bi('Easy first, then the tricky one, then the trap, then Raju\u2019s joke.', 'पहले आसान, फिर कठिन, फिर जाल, फिर राजू का मज़ाक।'),
        },
        {
          prompt: bi('Freeze like an animal.', 'जानवर की तरह थम जाओ।'),
          items: [
            bi('Think of an animal', 'एक जानवर सोचो'),
            bi('Walk round the room like it', 'उसकी तरह कमरे में चलो'),
            bi('See the FREEZE card', 'रुको कार्ड देखो'),
            bi('Stop still as that animal', 'उसी जानवर की तरह थम जाओ'),
          ],
          why: bi('Think, walk, watch for the signal, then freeze.', 'सोचो, चलो, संकेत देखो, फिर थम जाओ।'),
        },
        {
          prompt: bi('The deer\u2019s escape scene.', 'हिरनों के बचने का दृश्य।'),
          items: [
            bi('The deer see the angry lion', 'हिरन गुस्साए शेर को देखते हैं'),
            bi('They make a plan together', 'वे मिलकर योजना बनाते हैं'),
            bi('They keep the baby in the middle', 'वे बच्चे को बीच में रखते हैं'),
            bi('They escape as a group', 'वे समूह में बच निकलते हैं'),
          ],
          why: bi('See the danger, plan, protect the baby, escape together.', 'ख़तरा देखो, योजना बनाओ, बच्चे को बचाओ, साथ भागो।'),
        },
        {
          prompt: bi('A theatre show and after it.', 'रंगमंच प्रस्तुति और उसके बाद।'),
          items: [
            bi('Work on the story as a team', 'समूह में कहानी पर काम करो'),
            bi('Perform for the audience', 'दर्शकों के लिए प्रस्तुति दो'),
            bi('Find out what they liked', 'पता करो उन्हें क्या अच्छा लगा'),
            bi('Make the next show better', 'अगली प्रस्तुति बेहतर बनाओ'),
          ],
          why: bi('Exploring goes on after the show: find out and improve.', 'अन्वेषण प्रस्तुति के बाद भी चलता है: पता करो और सुधारो।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch5-match',
      kind: 'match',
      title: bi('Match them up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        {
          prompt: bi('Match each idea from last year to what you did.', 'पिछले वर्ष के हर विचार को तुम्हारे काम से मिलाओ।'),
          pairs: RECALL.map(r => ({ left: r.idea, right: r.how })),
          why: bi('Vidushaka asks you to recall these three ideas.', 'विदूषक इन तीन विचारों को याद करने को कहता है।'),
        },
        {
          prompt: bi('Match each move to the animal.', 'हर क्रिया को जानवर से मिलाओ।'),
          pairs: [
            { left: bi('Walk heavily', 'भारी कदमों से चलना'), right: bi('Elephant', 'हाथी') },
            { left: bi('Sniff the ground', 'ज़मीन सूँघना'), right: bi('Dog', 'कुत्ता') },
            { left: bi('Peck at seeds', 'दाना चुगना'), right: bi('Bird', 'पक्षी') },
            { left: bi('Crawl slowly', 'धीरे रेंगना'), right: bi('Tortoise', 'कछुआ') },
          ],
          why: bi('Copy how each animal really moves.', 'हर जानवर जैसे चलता है, वैसे ही नकल करो।'),
        },
        {
          prompt: bi('Match each animal to its speed.', 'हर जानवर को उसकी गति से मिलाओ।'),
          pairs: [
            ...ANIMAL_SPEEDS.map(a => ({ left: a.animal, right: a.speed })),
            { left: bi('Tortoise', 'कछुआ'), right: bi('Very slow', 'बहुत धीमा') },
          ],
          why: bi('Friends guess your animal from how fast you move.', 'तुम्हारी चाल की गति से मित्र जानवर का अनुमान लगाते हैं।'),
        },
        {
          prompt: bi('Match each seen signal to what it stands for.', 'हर दिखने वाले संकेत को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('FREEZE card held up', 'रुको कार्ड उठाया'), right: bi('Stop still', 'थम जाओ') },
            { left: bi('A card with "Ram says"', '“राम कहता है” वाला कार्ड'), right: bi('Follow it', 'उसे मानो') },
            { left: bi('The teacher waves a cloth', 'शिक्षक कपड़ा हिलाते हैं'), right: bi('The lion wakes', 'शेर जागता है') },
          ],
          why: bi('Seen signals replace sounds, so everyone can play.', 'दिखने वाले संकेत आवाज़ की जगह लेते हैं, ताकि सब खेल सकें।'),
        },
        {
          prompt: bi('Match each group to its shape.', 'हर समूह को उसकी आकृति से मिलाओ।'),
          pairs: [
            { left: bi('3 children', '3 बच्चे'), right: bi('Triangle', 'त्रिभुज') },
            { left: bi('4 children', '4 बच्चे'), right: bi('Rectangle', 'आयत') },
            { left: bi('6 children in a ring', 'घेरे में 6 बच्चे'), right: bi('Circle', 'वृत्त') },
          ],
          why: bi('Each child stands at a corner or on the round line.', 'हर बच्चा एक कोने पर या गोल रेखा पर खड़ा होता है।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch5-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर कार्ड को सही समूह में रखो।'),
      rounds: [
        {
          prompt: bi('Follow the card or not?', 'कार्ड मानें या नहीं?'),
          bins: [bi('Follow', 'मानो'), bi('Do not follow', 'मत मानो')],
          items: [
            { text: bi('Ram says: walk', 'राम कहता है: चलो'), bin: 0 },
            { text: bi('Ram says: jump', 'राम कहता है: कूदो'), bin: 0 },
            { text: bi('Ram says: sit', 'राम कहता है: बैठो'), bin: 0 },
            { text: bi('Walk', 'चलो'), bin: 1 },
            { text: bi('Stop', 'रुको'), bin: 1 },
            { text: bi('Look up', 'ऊपर देखो'), bin: 1 },
          ],
          why: bi('Only cards that start with "Ram says" count.', 'केवल “राम कहता है” से शुरू होने वाले कार्ड मान्य हैं।'),
        },
        {
          prompt: bi('Basic or advanced?', 'आसान या कठिन स्तर?'),
          bins: [bi('Basic', 'आसान'), bi('Advanced', 'कठिन')],
          items: [
            { text: BASIC_MOVES[0], bin: 0 },
            { text: BASIC_MOVES[2], bin: 0 },
            { text: BASIC_MOVES[5], bin: 0 },
            { text: bi('Make a triangle in a group', 'समूह में त्रिभुज बनाओ'), bin: 1 },
            { text: bi('Make a letter in a group', 'समूह में अक्षर बनाओ'), bin: 1 },
          ],
          why: bi('Basic moves are alone. Advanced ones need a group.', 'आसान क्रियाएँ अकेले होती हैं। कठिन क्रियाओं के लिए समूह चाहिए।'),
        },
        {
          prompt: bi('Fast or slow?', 'तेज़ या धीमा?'),
          bins: [ANIMAL_SPEEDS[1].speed, ANIMAL_SPEEDS[0].speed],
          items: [
            { text: bi('Dog', 'कुत्ता'), bin: 0 },
            { text: bi('Horse', 'घोड़ा'), bin: 0 },
            { text: bi('Deer', 'हिरन'), bin: 0 },
            { text: bi('Sloth', 'स्लॉथ'), bin: 1 },
            { text: bi('Tortoise', 'कछुआ'), bin: 1 },
            { text: bi('Snail', 'घोंघा'), bin: 1 },
          ],
          why: bi('Match your walk to the animal\u2019s speed.', 'अपनी चाल को जानवर की गति से मिलाओ।'),
        },
        {
          prompt: bi('Teamwork or individual focus?', 'समूह-कार्य या व्यक्तिगत एकाग्रता?'),
          bins: [bi('Teamwork', 'समूह-कार्य'), bi('Individual focus', 'व्यक्तिगत एकाग्रता')],
          items: [
            { text: bi('Solve problems together', 'मिलकर समस्या सुलझाना'), bin: 0 },
            { text: bi('Share the joy of success', 'सफलता की खुशी बाँटना'), bin: 0 },
            { text: bi('Know your own part well', 'अपना काम अच्छी तरह जानना'), bin: 1 },
            { text: bi('Do not get distracted', 'ध्यान न भटकाना'), bin: 1 },
          ],
          why: bi('Theatre needs both: a team, and each person focused.', 'रंगमंच में दोनों चाहिए: समूह, और हर व्यक्ति एकाग्र।'),
        },
        {
          prompt: bi('Herd or flock?', 'झुंड: ज़मीन पर या आसमान में?'),
          bins: [bi('Herd (on land)', 'ज़मीन वाला झुंड'), bi('Flock (in the air)', 'उड़ने वाला झुंड')],
          items: [
            { text: bi('Deer', 'हिरन'), bin: 0 },
            { text: bi('Elephants', 'हाथी'), bin: 0 },
            { text: bi('Cows', 'गायें'), bin: 0 },
            { text: bi('Parrots', 'तोते'), bin: 1 },
            { text: bi('Pigeons', 'कबूतर'), bin: 1 },
          ],
          why: bi('Animals on land move in herds; birds fly in flocks.', 'ज़मीन के जानवर झुंड में चलते हैं; पक्षी झुंड में उड़ते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch5-fill-blank',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('Exploring means ___.', 'अन्वेषण का अर्थ है ___।'),
          options: [bi('finding out', 'पता लगाना'), bi('sleeping', 'सोना'), bi('hiding', 'छिपना')],
          answer: 0,
          why: bi('In theatre we keep finding out how to do better.', 'रंगमंच में हम बेहतर करने के तरीके खोजते रहते हैं।'),
        },
        {
          sentence: bi('Theatre is ___: everyone helps each other.', 'रंगमंच ___ है: सब एक-दूसरे की मदद करते हैं।'),
          options: [bi('teamwork', 'समूह-कार्य'), bi('homework', 'गृहकार्य'), bi('a race', 'दौड़')],
          answer: 0,
          why: bi('Problems and joys are shared by the whole group.', 'समस्याएँ और खुशियाँ पूरा समूह बाँटता है।'),
        },
        {
          sentence: bi('Follow a card only if it starts with "___ says".', 'कार्ड तभी मानो जब वह “___ कहता है” से शुरू हो।'),
          options: [bi('Ram', 'राम'), bi('Raju', 'राजू'), bi('Vidushaka', 'विदूषक')],
          answer: 0,
          why: bi('The game is called "Ram says".', 'खेल का नाम “राम कहता है” है।'),
        },
        {
          sentence: bi('A sloth moves very ___.', 'स्लॉथ बहुत ___ चलता है।'),
          options: [bi('fast', 'तेज़'), bi('slowly', 'धीरे')],
          answer: 1,
          why: bi('So when you act a sloth, move slowly.', 'इसलिए स्लॉथ बनो तो धीरे चलो।'),
        },
        {
          sentence: bi('The deer plan to save the ___ deer.', 'हिरन ___ हिरन को बचाने की योजना बनाते हैं।'),
          options: [bi('baby', 'बच्चे'), bi('old', 'बूढ़े'), bi('lost', 'खोए')],
          answer: 0,
          why: bi('They work together to protect the baby from the lion.', 'वे मिलकर बच्चे को शेर से बचाते हैं।'),
        },
      ],
    },
  ],
};
