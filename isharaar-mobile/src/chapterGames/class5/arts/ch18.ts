/**
 * Chapter games for Class 5 Arts, chapter 18: My Dance Expresses Emotions and Narrates Stories (नृत्य द्वारा
 * भावाभिव्यक्ति एवं कथावाचन). Book: Bansuri, eebu118.pdf / ehbu118.pdf. Game ids start with `c5-arts-ch18-`.
 * Test: __tests__/chapterGames/class5/arts/ch18.test.ts. Feelings are read from faces, eyes and hands.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { choose, face, hastaHand } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { BALL_DANCES, closedHands, cuppedHands, EMOTIONS, EYE_HASTAS, PROPS, SENSES } from '@/lineart/lessons/class5/arts/ch18';
import type { Bi } from '@/lineart/scene';

const E = (i: number): Bi => EMOTIONS[i]?.name ?? bi('?', '?');
const H = EYE_HASTAS;
const item = (text: Bi, bin: number) => ({ text, bin });
const big = (i: number) => picture(d => face(d, [160, 120], 80, EMOTIONS[i]?.mood ?? 'calm', { at: 0.2 }));

export const CHAPTER_18_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 18,
  topicId: 'class5.arts.18',
  games: [
    {
      id: 'c5-arts-ch18-quiz',
      kind: 'quiz',
      title: bi('Read the feeling', 'भाव पहचानो'),
      intro: bi('Look at the face or the hands. Choose the feeling or hasta.', 'चेहरा या हाथ देखो। भाव या मुद्रा चुनो।'),
      rounds: [
        { question: bi('Which feeling is this face showing?', 'यह चेहरा कौन-सा भाव दिखा रहा है?'), ...choose(E(1), [E(0), E(3)], 0), why: bi('Wide eyes, raised brows, round mouth: wonder.', 'फैली आँखें, उठी भौंहें, गोल मुँह: विस्मय।'), scene: big(1) },
        { question: bi('Which feeling is this face showing?', 'यह चेहरा कौन-सा भाव दिखा रहा है?'), ...choose(E(2), [E(5), E(1)], 1), why: bi('A wrinkled nose and twisted mouth show disgust.', 'सिकुड़ी नाक और टेढ़ा मुँह विरुचि दिखाते हैं।'), scene: big(2) },
        { question: bi('Which feeling is this face showing?', 'यह चेहरा कौन-सा भाव दिखा रहा है?'), ...choose(E(4), [E(6), E(0)], 2), why: bi('Wide eyes and a shaky mouth: afraid.', 'फैली आँखें और काँपता मुँह: भय।'), scene: big(4) },
        {
          question: bi('Index finger up. Which hasta is this?', 'तर्जनी ऊपर। यह कौन-सी मुद्रा है?'),
          ...choose(H.suchi.hasta, [H.samputa.hasta, H.pushpaputa.hasta], 0),
          why: bi('Suchi points the index finger.', 'सुचि में तर्जनी से इशारा होता है।'),
          scene: picture(d => hastaHand(d, [160, 118], 62, { fingers: ['up', 'fold', 'fold', 'fold'], thumb: 'in', at: 0.2 })),
        },
        {
          question: bi('Two cupped palms side by side. Which hasta?', 'दो जुड़ी हुई कटोरी जैसी हथेलियाँ। कौन-सी मुद्रा?'),
          ...choose(H.pushpaputa.hasta, [H.suchi.hasta, H.utsanga.hasta], 1),
          why: bi('Pushpaputa holds flowers in cupped hands.', 'पुष्पपुट में हथेलियों में फूल होते हैं।'),
          scene: picture(d => cuppedHands(d, [160, 100], 80, 0.2)),
        },
        {
          question: bi('One hand closed over the other. Which hasta?', 'एक हाथ दूसरे पर ढका। कौन-सी मुद्रा?'),
          ...choose(H.samputa.hasta, [H.pushpaputa.hasta, H.suchi.hasta], 2),
          why: bi('Samputa is like a closed box, hiding something.', 'सम्पुट बंद डिब्बे जैसा है, कुछ छिपाता है।'),
          scene: picture(d => closedHands(d, [160, 120], 90, 0.2)),
        },
      ],
    },
    {
      id: 'c5-arts-ch18-true-false',
      kind: 'true_false',
      title: bi('True or false: feelings in dance', 'सही या गलत: नृत्य में भाव'),
      rounds: [
        { statement: bi('Eyes can show what we feel.', 'नेत्र हमारे भाव दिखा सकते हैं।'), isTrue: true, why: bi('Eyes are like a mirror of our feelings.', 'नेत्र भावों के दर्पण जैसे हैं।') },
        { statement: bi('In sadness, the eyes open wide and sparkle.', 'दुःख में नेत्र फैलकर चमकते हैं।'), isTrue: false, why: bi('In sadness they narrow; in joy they sparkle.', 'दुःख में सिकुड़ते हैं; हर्ष में चमकते हैं।') },
        { statement: bi('Brave and afraid are opposite feelings.', 'साहस और भय विपरीत भाव हैं।'), isTrue: true, why: bi('One faces danger; the other runs from it.', 'एक खतरे का सामना करता है; दूसरा भागता है।') },
        { statement: bi('Cheraw dancers step between bamboo poles.', 'चेराव में नर्तक बाँस के डंडों के बीच कदम रखते हैं।'), isTrue: true, why: bi('Cheraw is the bamboo dance of Mizoram.', 'चेराव मिज़ोरम का बाँस नृत्य है।') },
        { statement: bi('Panthattam uses a real football.', 'पंथट्टम में असली फ़ुटबॉल होता है।'), isTrue: false, why: bi('The ball is imaginary.', 'गेंद काल्पनिक होती है।') },
        { statement: bi('Many Deaf people feel sounds as vibrations.', 'कई बधिर लोग ध्वनि को कंपन की तरह महसूस करते हैं।'), isTrue: true, why: bi('A drum on the floor can be felt through the feet.', 'फ़र्श पर ढोल पैरों से महसूस होता है।') },
      ],
    },
    {
      id: 'c5-arts-ch18-match',
      kind: 'match',
      title: bi('Match feelings and gestures', 'भाव और मुद्राएँ मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each hasta to its feeling.', 'हर मुद्रा को उसके भाव से मिलाओ।'),
          pairs: (['suchi', 'pushpaputa', 'utsanga', 'samputa'] as const).map(k => ({ left: H[k].hasta, right: H[k].feeling })),
          why: bi('Anger, joy, sadness, secrecy.', 'क्रोध, हर्ष, दुःख, छिपाना।'),
        },
        {
          prompt: bi('Match each feeling to its eyes.', 'हर भाव को उसके नेत्रों से मिलाओ।'),
          pairs: (['suchi', 'pushpaputa', 'utsanga', 'samputa'] as const).map(k => ({ left: H[k].feeling, right: H[k].eyes })),
          why: bi('Wide in anger, sparkling in joy, narrow in sadness, to the corner for secrets.', 'क्रोध में फैले, हर्ष में चमकते, दुःख में सिकुड़े, रहस्य में कनखियों से।'),
        },
        {
          prompt: bi('Match each feeling to its opposite.', 'हर भाव को उसके विपरीत से मिलाओ।'),
          pairs: [
            { left: bi('Brave', 'साहस'), right: bi('Afraid', 'भय') },
            { left: bi('Happy', 'आनंद'), right: bi('Angry', 'क्रोध') },
            { left: bi('Laughing', 'हँसना'), right: bi('Crying', 'रोना') },
          ],
          why: bi('Each pair shows two opposite feelings.', 'हर जोड़ा दो विपरीत भाव दिखाता है।'),
        },
        {
          prompt: bi('Match each prop to its dance or use.', 'हर सामग्री को उसके नृत्य या उपयोग से मिलाओ।'),
          pairs: [
            { left: PROPS.garba.prop, right: PROPS.garba.dance },
            { left: PROPS.cheraw.prop, right: PROPS.cheraw.dance },
            { left: bi('Dupatta', 'दुपट्टा'), right: bi('Peacock feathers', 'मोर के पंख') },
            { left: bi('Rubber bands', 'रबर बैंड'), right: bi('Dancing puppets', 'नाचती कठपुतलियाँ') },
          ],
          why: bi('Real props and everyday things both help a dance.', 'असली सामग्री और रोज़ की चीज़ें दोनों नृत्य में मदद करती हैं।'),
        },
        {
          prompt: bi('Match each ball dance to its dance form.', 'हर गेंद नृत्य को उसकी शैली से मिलाओ।'),
          pairs: [...BALL_DANCES.map(b => ({ left: b.name, right: b.form })), { left: bi('Krishna and friends', 'कृष्ण और मित्र'), right: bi('A ball game story', 'गेंद के खेल की कथा') }],
          why: bi('Panthattam is in Mohiniattam; Kanduk is in Manipuri.', 'पंथट्टम मोहिनीअट्टम में; कंदुक मणिपुरी में।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch18-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरण क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the imaginary ball dance.', 'काल्पनिक गेंद नृत्य का क्रम।'),
          items: [bi('Think of the ball story', 'गेंद की कहानी सोचो'), bi('Try throwing and catching moves', 'फेंकने-पकड़ने की गतियाँ करो'), bi('Add steps and hastas', 'कदम और हस्तक जोड़ो'), bi('Dance it on 4 beats', '4 मात्राओं पर नाचो')],
          why: bi('Story, moves, steps and hastas, then the beat.', 'कहानी, गतियाँ, कदम-हस्तक, फिर ताल।'),
        },
        {
          prompt: bi('Order the partner activity.', 'साथी गतिविधि का क्रम।'),
          items: [bi('Choose a partner', 'साथी चुनो'), bi('Talk about two feelings', 'दो भावों पर बात करो'), bi('Act them out', 'उनका अभिनय करो'), bi('Make a story together', 'मिलकर कहानी बनाओ')],
          why: bi('Pair up, discuss, act, then build a story.', 'जोड़ी, बातचीत, अभिनय, फिर कहानी।'),
        },
        {
          prompt: bi('Order the emotion caps.', 'भाव-ढक्कन का क्रम।'),
          items: [bi('Collect bottle caps', 'बोतल के ढक्कन इकट्ठे करो'), bi('Draw a feeling on each', 'हर एक पर भाव बनाओ'), bi('Share them', 'साझा करो'), bi('Swap with friends', 'दोस्तों से बदलो')],
          why: bi('Collect, draw, share, swap.', 'इकट्ठा करो, बनाओ, साझा करो, बदलो।'),
        },
        {
          prompt: bi('Order the story dance.', 'कहानी नृत्य का क्रम।'),
          items: [bi('Choose a story', 'कहानी चुनो'), bi('Find the feelings in it', 'उसके भाव खोजो'), bi('Add eyes, hastas and steps', 'नेत्र, हस्तक, कदम जोड़ो'), bi('Set a drum beat', 'ढोल की ताल रखो'), bi('Perform it', 'प्रस्तुत करो')],
          why: bi('Story, feelings, moves, beat, show.', 'कहानी, भाव, गतियाँ, ताल, प्रस्तुति।'),
        },
        {
          prompt: bi('Order the rain story by what happens first.', 'बारिश की कहानी को क्रम में लगाओ।'),
          items: [bi('See dark clouds', 'काले बादल दिखते हैं'), bi('Feel the first cool drops', 'पहली ठंडी बूँदें'), bi('Smell the wet soil', 'गीली मिट्टी की सुगंध'), bi('Dance in the rain', 'बारिश में नाचो')],
          why: bi('Clouds come, drops fall, the soil smells, we dance.', 'बादल, बूँदें, मिट्टी की गंध, नृत्य।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch18-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      rounds: [
        {
          prompt: bi('Pleasant or upsetting feeling?', 'सुखद या परेशान करने वाला भाव?'),
          bins: [bi('Pleasant', 'सुखद'), bi('Upsetting', 'परेशान करने वाला')],
          items: [item(E(0), 0), item(E(1), 0), item(E(5), 0), item(E(2), 1), item(E(3), 1), item(E(4), 1), item(E(6), 1)],
          why: bi('Laughing, wonder and admiring feel good; the rest are hard feelings.', 'हास्य, विस्मय, सराहना सुखद; बाकी कठिन भाव।'),
        },
        {
          prompt: bi('Real prop or imaginary prop?', 'असली सामग्री या काल्पनिक?'),
          bins: [bi('Real', 'असली'), bi('Imaginary', 'काल्पनिक')],
          items: [item(PROPS.garba.prop, 0), item(PROPS.cheraw.prop, 0), item(bi('Dupatta', 'दुपट्टा'), 0), item(bi('Panthattam ball', 'पंथट्टम की गेंद'), 1), item(bi('Kanduk ball', 'कंदुक की गेंद'), 1)],
          why: bi('Sticks, poles and dupattas are real; the ball dances use a ball no one can see.', 'डांडिया, डंडे, दुपट्टा असली; गेंद नृत्यों की गेंद दिखती नहीं।'),
        },
        {
          prompt: bi('Is it a sense or a dance move?', 'इंद्रिय या नृत्य की गति?'),
          bins: [bi('Sense', 'इंद्रिय'), bi('Dance move', 'नृत्य की गति')],
          items: [...SENSES.slice(0, 1).concat(SENSES.slice(2)).map(s => item(s, 0)), item(bi('Jump', 'उछलना'), 1), item(bi('Spin', 'घूमना'), 1), item(bi('Stamp', 'थाप'), 1)],
          why: bi('Senses take in the world; moves are what the body does in dance.', 'इंद्रियाँ दुनिया को जानती हैं; गतियाँ शरीर नृत्य में करता है।'),
        },
        {
          prompt: bi('Eyes or hands?', 'नेत्र या हाथ?'),
          bins: [bi('Eyes', 'नेत्र'), bi('Hands', 'हाथ')],
          items: [item(bi('Opened wide', 'फैले हुए'), 0), item(bi('To the corner', 'कनखियों से'), 0), item(bi('Sparkling', 'चमकते'), 0), item(H.suchi.hasta, 1), item(H.pushpaputa.hasta, 1), item(H.samputa.hasta, 1)],
          why: bi('Eyes widen, sparkle and glance; hands make hastas.', 'नेत्र फैलते, चमकते, झाँकते हैं; हाथ मुद्राएँ बनाते हैं।'),
        },
        {
          prompt: bi('In the rain story, which sense?', 'बारिश की कहानी में कौन-सी इंद्रिय?'),
          bins: [bi('Seeing', 'दृष्टि'), bi('Smelling', 'गंध'), bi('Touching', 'स्पर्श')],
          items: [item(bi('Dark clouds', 'काले बादल'), 0), item(bi('A rainbow', 'इंद्रधनुष'), 0), item(bi('Wet soil', 'गीली मिट्टी'), 1), item(bi('Flowers after rain', 'बारिश के बाद फूल'), 1), item(bi('Cool drops', 'ठंडी बूँदें'), 2), item(bi('Thunder shaking the floor', 'गरज से हिलता फ़र्श'), 2)],
          why: bi('We see clouds, smell soil, and feel drops and thunder.', 'बादल दिखते, मिट्टी की गंध, बूँदें और गरज महसूस।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch18-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Eyes are a mirror of our ___.', 'नेत्र हमारी ___ का दर्पण हैं।'), ...choose(bi('feelings', 'भावनाओं'), [bi('shoes', 'जूतों'), bi('books', 'किताबों')], 0), why: bi('Eyes show what we feel.', 'नेत्र भाव दिखाते हैं।') },
        { sentence: bi('In ___, the eyes sparkle.', '___ में नेत्र चमकते हैं।'), ...choose(bi('joy', 'हर्ष'), [bi('anger', 'क्रोध'), bi('sadness', 'दुःख')], 1), why: bi('Joyful eyes shine.', 'खुश नेत्र चमकते हैं।') },
        { sentence: bi('The opposite of brave is ___.', 'साहस का विपरीत ___ है।'), ...choose(bi('afraid', 'भय'), [bi('happy', 'आनंद'), bi('wonder', 'विस्मय')], 2), why: bi('Brave and afraid are opposites.', 'साहस और भय विपरीत हैं।') },
        { sentence: bi('Cheraw comes from ___.', 'चेराव ___ से है।'), ...choose(PROPS.cheraw.state, [PROPS.garba.state, bi('Kerala', 'केरल')], 0), why: bi('Cheraw is the bamboo dance of Mizoram.', 'चेराव मिज़ोरम का बाँस नृत्य है।') },
        { sentence: bi('Samputa looks like a closed ___.', 'सम्पुट बंद ___ जैसा दिखता है।'), ...choose(bi('box', 'डिब्बे'), [bi('window', 'खिड़की'), bi('ladder', 'सीढ़ी')], 1), why: bi('One hand covers the other like a lid.', 'एक हाथ दूसरे को ढक्कन की तरह ढकता है।') },
        { sentence: bi('A ___ can become a peacock’s feathers in dance.', 'नृत्य में ___ मोर के पंख बन सकता है।'), ...choose(bi('dupatta', 'दुपट्टा'), [bi('pencil', 'पेंसिल'), bi('spoon', 'चम्मच')], 2), why: bi('Spread out, a dupatta fans like a tail.', 'फैलाने पर दुपट्टा पूँछ जैसा फैलता है।') },
      ],
    },
  ],
};
