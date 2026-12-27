/**
 * Chapter games for Class 4 Arts, chapter 17: Emotion and Expression in Dance (नृत्य में भाव और अभिव्यक्ति). Book:
 * Bansuri, debu117.pdf / dhbu117.pdf. Game ids start with `c4-arts-ch17-`. Test:
 * __tests__/chapterGames/class4/arts/ch17.test.ts.
 * The games test reading emotions from faces and bodies, matching situations to feelings (our suggested key)
 * and the feelings of animals in the Panchatantra stories.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { face, nth } from '@/lineart/gen/class4/arts/ch9to18-kit';
import { ANGER, ANIMAL_FEELINGS, EMOTIONS, FEAR, HAPPINESS, SADNESS, SITUATIONS } from '@/lineart/lessons/class4/arts/ch17';
import type { Bi } from '@/lineart/scene';

const E = EMOTIONS;
const emo = (i: number): Bi => nth(E, i).name;
const ALL = [emo(ANGER), emo(SADNESS), emo(HAPPINESS), emo(FEAR)];
const S = SITUATIONS;

export const CHAPTER_17_GAMES: ChapterGames = {
  klass: 4,
  subject: 'arts',
  chapter: 17,
  topicId: 'class4.arts.17',
  games: [
    {
      id: 'c4-arts-ch17-quiz',
      kind: 'quiz',
      title: bi('Read the face', 'चेहरा पढ़ो'),
      intro: bi('Look at each face and choose the emotion.', 'हर चेहरा देखो और भाव चुनो।'),
      rounds: E.map((e, i) => ({
        question: bi('Which emotion does this face show?', 'यह चेहरा कौन-सा भाव दिखाता है?'),
        options: ALL,
        answer: i,
        why: bi(
          ['Frowning brows and a tight mouth show anger.', 'Drooping mouth and brows show sadness.', 'A wide smile shows happiness.', 'Wide eyes and an open mouth show fear.'][i] ?? '',
          ['सिकुड़ी भौंहें और कसा मुँह गुस्सा दिखाते हैं।', 'झुका मुँह और भौंहें उदासी दिखाते हैं।', 'चौड़ी मुस्कान खुशी दिखाती है।', 'फैली आँखें और खुला मुँह डर दिखाते हैं।'][i] ?? '',
        ),
        scene: picture(d => face(d, [160, 120], 70, e.mood, { at: 0 })),
      })).concat([
        {
          question: bi('What do we call showing what we feel?', 'जो महसूस करते हैं उसे दिखाना क्या कहलाता है?'),
          options: [bi('Expressing emotion', 'भाव व्यक्त करना'), bi('Counting beats', 'मात्राएँ गिनना'), bi('Making props', 'सामान बनाना')],
          answer: 0,
          why: bi('What we feel, we express: that is expressing emotion.', 'जो महसूस करते हैं, उसे दिखाते हैं: यही भाव व्यक्त करना है।'),
          scene: picture(d => face(d, [160, 120], 70, 'happy', { at: 0 })),
        },
      ]),
    },
    {
      id: 'c4-arts-ch17-true-false',
      kind: 'true_false',
      title: bi('True or false: emotions', 'सही या गलत: भाव'),
      rounds: [
        {
          statement: bi('What is in your mind often shows on your face.', 'मन में जो होता है, अक्सर चेहरे पर दिखता है।'),
          isTrue: true,
          why: bi('The face is a mirror of the mind.', 'चेहरा मन का दर्पण है।'),
        },
        {
          statement: bi('In dance, only the face can show an emotion.', 'नृत्य में केवल चेहरा भाव दिखा सकता है।'),
          isTrue: false,
          why: bi('Footsteps, arms and hastas show it too.', 'कदम, बाँहें और हस्त भी दिखाते हैं।'),
        },
        {
          statement: bi('Shrinking back with wide eyes shows fear.', 'फैली आँखों से सिकुड़ना डर दिखाता है।'),
          isTrue: true,
          why: bi('The body pulls away from danger.', 'शरीर खतरे से दूर हटता है।'),
        },
        {
          statement: bi('Animals in stories have no feelings.', 'कहानियों के जानवरों में भाव नहीं होते।'),
          isTrue: false,
          why: bi('The lion grew angry and the animals were afraid.', 'शेर गुस्सा हुआ और जानवर डरे।'),
        },
        {
          statement: bi('Stamping feet can show anger in a dance.', 'नृत्य में पैर पटकना गुस्सा दिखा सकता है।'),
          isTrue: true,
          why: bi('Strong, heavy steps feel angry.', 'तेज़, भारी कदम गुस्से जैसे लगते हैं।'),
        },
      ],
    },
    {
      id: 'c4-arts-ch17-match',
      kind: 'match',
      title: bi('Match it up', 'जोड़ी बनाओ'),
      intro: bi('Tap a card on the left, then its partner on the right.', 'बाईं ओर का कार्ड छुओ, फिर दाईं ओर उसका साथी।'),
      rounds: [
        { prompt: bi('Match each emotion to a body movement.', 'हर भाव को शरीर की गति से मिलाओ।'), pairs: E.map(e => ({ left: e.name, right: e.body })) },
        {
          prompt: bi('Match each situation to a feeling.', 'हर स्थिति को एक भाव से मिलाओ।'),
          pairs: [0, 1, 4, 5].map(i => ({ left: nth(S, i).what, right: emo(nth(S, i).feel) })),
        },
        { prompt: bi('Match each animal moment to its feeling.', 'जानवर के हर पल को उसके भाव से मिलाओ।'), pairs: ANIMAL_FEELINGS.map(a => ({ left: a.who, right: emo(a.feel) })) },
        {
          prompt: bi('Match each part to what it shows.', 'हर अंग को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Face', 'चेहरा'), right: bi('Eyes, brows, mouth', 'आँखें, भौंहें, मुँह') },
            { left: bi('Feet', 'पैर'), right: bi('Stamping or light steps', 'पटकना या हल्के कदम') },
            { left: bi('Hands', 'हाथ'), right: bi('Hastas', 'हस्त') },
          ],
        },
        {
          prompt: bi('Match each emotion to a face.', 'हर भाव को चेहरे से मिलाओ।'),
          pairs: [
            { left: emo(HAPPINESS), right: bi('Wide smile', 'चौड़ी मुस्कान') },
            { left: emo(SADNESS), right: bi('Drooping mouth', 'झुका मुँह') },
            { left: emo(ANGER), right: bi('Frowning brows', 'सिकुड़ी भौंहें') },
            { left: emo(FEAR), right: bi('Wide eyes', 'फैली आँखें') },
          ],
        },
      ],
    },
    {
      id: 'c4-arts-ch17-order',
      kind: 'order',
      title: bi('Put it in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('Put the feelings of The Lion and the Hare in story order.', '“शेर और खरगोश” के भाव कहानी के क्रम में लगाओ।'),
          items: [bi('Animals fear the lion', 'जानवर शेर से डरते हैं'), bi('The hare goes bravely', 'खरगोश हिम्मत से जाता है'), bi('The lion rages at the well', 'शेर कुएँ पर गुस्सा होता है'), bi('The animals rejoice', 'जानवर खुश होते हैं')],
        },
        {
          prompt: bi('Put the guessing game in order.', 'अनुमान का खेल क्रम से लगाओ।'),
          items: [bi('Pick an animal', 'एक जानवर चुनो'), bi('Pick one of its feelings', 'उसका एक भाव चुनो'), bi('Show it with face and hasta', 'चेहरे और हस्त से दिखाओ'), bi('Friends guess the feeling', 'दोस्त भाव पहचानें')],
        },
        {
          prompt: bi('Put the pigeons’ feelings in order.', 'कबूतरों के भाव क्रम से लगाओ।'),
          items: [bi('Hungry, they come down', 'भूखे, नीचे आते हैं'), bi('Trapped: afraid and sad', 'फँसे: डरे और उदास'), bi('Together: hopeful', 'मिलकर: आशा'), bi('Free: happy', 'आज़ाद: खुश')],
        },
        {
          prompt: bi('Put the steps of an emotion dance in order.', 'भाव-नृत्य के चरण क्रम से लगाओ।'),
          items: [bi('Choose an emotion', 'एक भाव चुनो'), bi('Show it on your face', 'चेहरे पर दिखाओ'), bi('Add arms and hastas', 'बाँहें और हस्त जोड़ो'), bi('Add footsteps', 'कदम जोड़ो')],
        },
        {
          prompt: bi('Put the book’s four emojis in order.', 'किताब के चार इमोजी क्रम से लगाओ।'),
          items: ALL,
        },
      ],
    },
    {
      id: 'c4-arts-ch17-sort',
      kind: 'sort',
      title: bi('Sort it out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('A happy feeling or an unhappy one?', 'खुशी का भाव या दुख का?'),
          bins: [bi('Happy', 'खुश'), bi('Unhappy', 'दुखी')],
          items: S.map(s => ({ text: s.what, bin: s.feel === HAPPINESS ? 0 : 1 })),
        },
        {
          prompt: bi('Anger or fear?', 'गुस्सा या डर?'),
          bins: [emo(ANGER), emo(FEAR)],
          items: [
            { text: bi('Stamping feet', 'पैर पटकना'), bin: 0 },
            { text: bi('Fists clenched', 'मुट्ठियाँ भिंची'), bin: 0 },
            { text: bi('Frowning brows', 'सिकुड़ी भौंहें'), bin: 0 },
            { text: bi('Shrinking back', 'सिकुड़कर पीछे'), bin: 1 },
            { text: bi('Eyes wide open', 'आँखें फैली'), bin: 1 },
            { text: bi('Hiding the face', 'चेहरा छिपाना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Happiness or sadness?', 'खुशी या उदासी?'),
          bins: [emo(HAPPINESS), emo(SADNESS)],
          items: [
            { text: bi('Arms up, light steps', 'बाँहें ऊपर, हल्के कदम'), bin: 0 },
            { text: bi('A wide smile', 'चौड़ी मुस्कान'), bin: 0 },
            { text: bi('A little jump', 'छोटी छलाँग'), bin: 0 },
            { text: bi('Head down', 'सिर झुका'), bin: 1 },
            { text: bi('Slow, heavy walk', 'धीमी, भारी चाल'), bin: 1 },
            { text: bi('Drooping mouth', 'झुका मुँह'), bin: 1 },
          ],
        },
        {
          prompt: bi('Shown by the face or by the feet?', 'चेहरे से दिखे या पैरों से?'),
          bins: [bi('Face', 'चेहरा'), bi('Feet', 'पैर')],
          items: [
            { text: bi('A smile', 'मुस्कान'), bin: 0 },
            { text: bi('Raised brows', 'उठी भौंहें'), bin: 0 },
            { text: bi('Tears', 'आँसू'), bin: 0 },
            { text: bi('Stamping', 'पटकना'), bin: 1 },
            { text: bi('Tiptoeing', 'पंजों पर चलना'), bin: 1 },
            { text: bi('Jumping', 'कूदना'), bin: 1 },
          ],
        },
        {
          prompt: bi('Animal feeling: happy or unhappy?', 'जानवर का भाव: खुश या दुखी?'),
          bins: [bi('Happy', 'खुश'), bi('Unhappy', 'दुखी')],
          items: ANIMAL_FEELINGS.map(a => ({ text: a.who, bin: a.feel === HAPPINESS ? 0 : 1 })),
        },
      ],
    },
    {
      id: 'c4-arts-ch17-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('The face is the mirror of the ___.', 'चेहरा ___ का दर्पण है।'),
          options: [bi('mind', 'मन'), bi('feet', 'पैरों'), bi('sky', 'आकाश')],
          answer: 0,
          why: bi('What is in the mind shows on the face.', 'मन में जो है, वह चेहरे पर दिखता है।'),
        },
        {
          sentence: bi('A surprise gift from your parents makes you ___.', 'माता-पिता का अचानक उपहार तुम्हें ___ करता है।'),
          options: [bi('happy', 'खुश'), bi('angry', 'गुस्सा'), bi('afraid', 'डरा')],
          answer: 0,
          why: bi('A surprise gift brings joy.', 'अचानक उपहार खुशी लाता है।'),
        },
        {
          sentence: bi('A storm outside can make us feel ___.', 'बाहर की आँधी हमें ___ महसूस करा सकती है।'),
          options: [bi('afraid', 'डर'), bi('sleepy', 'नींद'), bi('hungry', 'भूख')],
          answer: 0,
          why: bi('Strong wind and lightning can be scary.', 'तेज़ हवा और बिजली डरा सकती हैं।'),
        },
        {
          sentence: bi('In a dance we show emotions with face, arms, feet and ___.', 'नृत्य में भाव चेहरे, बाँहों, पैरों और ___ से दिखाते हैं।'),
          options: [bi('hastas', 'हस्तों'), bi('glue', 'गोंद'), bi('paper', 'कागज़')],
          answer: 0,
          why: bi('Hastas are the hand gestures of dance.', 'हस्त नृत्य की हाथ-मुद्राएँ हैं।'),
        },
        {
          sentence: bi('The animals fear the lion; at the end they feel ___.', 'जानवर शेर से डरते हैं; अंत में वे ___ होते हैं।'),
          options: [bi('happy', 'खुश'), bi('sad', 'उदास'), bi('angry', 'नाराज़')],
          answer: 0,
          why: bi('Freed from the lion, they rejoice.', 'शेर से आज़ाद होकर वे खुश होते हैं।'),
        },
      ],
    },
  ],
};
