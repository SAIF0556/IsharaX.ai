/**
 * Chapter games for Class 3 Physical Education, chapter 7: Yogic Practices (योग साधना).
 * Book: Khel Yoga, ceky107.pdf / chky107.pdf. Game ids start with `c3-physical-ch7-`.
 * Test: __tests__/chapterGames/class3/physical/ch7.test.ts.
 *
 * The games test the basic postures (Sthiti and Vishranti), the order of steps in the five asanas, Chin-Mudra
 * and the A-U-M hum, the eye exercises, warming up and cooling down, and the card cues of the Krida Yoga games.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, ground } from '@/lineart/gen/figures';
import { cap, fpose, lying, mat, prone, sitSide } from '@/lineart/gen/class3/physical/kit';
import { ASANAS, BASIC_POSTURES, MIND_GAME_EVERY, OM_ROUNDS, PALMING_SECONDS } from '@/lineart/lessons/class3/physical/ch7';

const FLOOR = 186;
const asana = (i: number): { en: string; hi: string } => ASANAS[i]?.name ?? cap('', '');

export const CHAPTER_7_GAMES: ChapterGames = {
  klass: 3,
  subject: 'physical',
  chapter: 7,
  topicId: 'class3.physical.7',
  games: [
    {
      id: 'c3-physical-ch7-quiz',
      kind: 'quiz',
      title: bi('Yogic practices quiz', 'योग साधना: प्रश्नोत्तरी'),
      intro: bi('Look at each picture and choose one answer.', 'हर चित्र देखो और एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('Which asana is this?', 'यह कौन सा आसन है?'),
          options: [bi(asana(0).en, asana(0).hi), bi(asana(2).en, asana(2).hi), bi(asana(3).en, asana(3).hi)],
          answer: 0,
          why: bi('Standing on one leg with the foot on the other thigh is the tree pose.', 'एक पैर पर, दूसरा पैर जाँघ पर: यह वृक्षासन है।'),
          scene: picture(d => {
            ground(d);
            front(d, { at: [160, 196], pose: fpose('tree', { arms: [[194, 0], [194, 0]] }), height: 140 });
          }),
        },
        {
          question: bi('Which asana is this?', 'यह कौन सा आसन है?'),
          options: [bi(asana(3).en, asana(3).hi), bi(asana(1).en, asana(1).hi), bi(asana(4).en, asana(4).hi)],
          answer: 0,
          why: bi('Lifting the chest from the tummy, like a cobra, is Bhujangasana.', 'पेट के बल से छाती उठाना, नाग की तरह, भुजंगासन है।'),
          scene: picture(d => {
            mat(d, [160, FLOOR], 220);
            prone(d, 150, FLOOR, { chest: 32 });
          }),
        },
        {
          question: bi('Which asana is this?', 'यह कौन सा आसन है?'),
          options: [bi(asana(2).en, asana(2).hi), bi(asana(0).en, asana(0).hi), bi(asana(4).en, asana(4).hi)],
          answer: 0,
          why: bi('Sitting on both heels with a straight back is Vajrasana.', 'सीधी कमर के साथ दोनों एड़ियों पर बैठना वज्रासन है।'),
          scene: picture(d => {
            mat(d, [160, FLOOR], 180);
            sitSide(d, 140, FLOOR, 'vajra');
          }),
        },
        {
          question: bi('This is the rest after lying on the back. What is it called?', 'पीठ के बल लेटने के बाद का यह आराम क्या कहलाता है?'),
          options: [bi(BASIC_POSTURES[3].vishranti.en, BASIC_POSTURES[3].vishranti.hi), bi(BASIC_POSTURES[2].vishranti.en, BASIC_POSTURES[2].vishranti.hi), bi(BASIC_POSTURES[0].sthiti.en, BASIC_POSTURES[0].sthiti.hi)],
          answer: 0,
          why: bi('Shavasana: the whole body loose and still.', 'शवासन: पूरा शरीर ढीला और शांत।'),
          scene: picture(d => {
            mat(d, [160, FLOOR], 220);
            lying(d, 82, FLOOR, { arms: 'side' });
          }),
        },
        {
          question: bi('Which asana starts from Dandasana, the sitting Sthiti?', 'कौन सा आसन दंडासन, यानी बैठने की स्थिति, से शुरू होता है?'),
          options: [bi(asana(1).en, asana(1).hi), bi(asana(0).en, asana(0).hi), bi(asana(3).en, asana(3).hi)],
          answer: 0,
          why: bi('Sukhasana and Vajrasana both start sitting with legs straight out.', 'सुखासन और वज्रासन दोनों पैर सीधे आगे करके बैठने से शुरू होते हैं।'),
          scene: picture(d => {
            mat(d, [160, FLOOR], 180);
            sitSide(d, 120, FLOOR, 'danda');
          }),
        },
        {
          question: bi('After an eye exercise, how do you rest your eyes?', 'आँखों के व्यायाम के बाद आँखों को कैसे आराम देते हो?'),
          options: [bi('Warm palms over closed eyes', 'बंद आँखों पर गरम हथेलियाँ'), bi('Rub them hard', 'ज़ोर से मलकर'), bi('Stare at the sun', 'सूरज को देखकर')],
          answer: 0,
          why: bi('Palming: cup warm palms over closed eyes, without pressing.', 'पामिंग: बंद आँखों पर गरम हथेलियाँ, बिना दबाए।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch7-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरणों को क्रम में लगाओ'),
      intro: bi('Move the cards so the first step is at the top.', 'कार्ड ऐसे लगाओ कि पहला चरण सबसे ऊपर हो।'),
      rounds: [
        {
          prompt: bi('Vrikshasana: put the steps in order.', 'वृक्षासन: चरणों को क्रम में लगाओ।'),
          items: [bi('Stand in Tadasana', 'ताड़ासन में खड़े हो'), bi('Foot on the other thigh', 'पैर दूसरी जाँघ पर'), bi('Join palms above the head', 'सिर के ऊपर हथेलियाँ जोड़ो'), bi('Hands down, then the foot', 'हाथ नीचे, फिर पैर')],
          why: bi('Start tall, lift the foot, raise the arms, then come back down.', 'सीधे खड़े हो, पैर उठाओ, बाँहें उठाओ, फिर वापस आओ।'),
        },
        {
          prompt: bi('Bhujangasana: put the steps in order.', 'भुजंगासन: चरणों को क्रम में लगाओ।'),
          items: [bi('Lie on your tummy', 'पेट के बल लेटो'), bi('Hands beside the chest', 'हाथ छाती के पास'), bi('Lift up to the navel', 'नाभि तक उठो'), bi('Forehead down', 'माथा नीचे'), bi('Rest in Makarasana', 'मकरासन में आराम')],
          why: bi('Lie down, place the hands, rise slowly, come down, then rest.', 'लेटो, हाथ रखो, धीरे उठो, नीचे आओ, फिर आराम।'),
        },
        {
          prompt: bi('Pavanamuktasana: put the steps in order.', 'पवनमुक्तासन: चरणों को क्रम में लगाओ।'),
          items: [bi('Lie on your back', 'पीठ के बल लेटो'), bi('Legs straight up', 'पैर सीधे ऊपर'), bi('Hug the bent knees', 'मुड़े घुटने पकड़ो'), bi('Let go and rest', 'छोड़ो और आराम करो')],
          why: bi('Up, hug, then release into Shavasana.', 'ऊपर, पकड़ो, फिर छोड़कर शवासन।'),
        },
        {
          prompt: bi('Om: put the sounds in order.', 'ॐ: ध्वनियों को क्रम में लगाओ।'),
          items: [bi('A', 'अ'), bi('U', 'उ'), bi('M', 'म')],
          why: bi(`A, then U, then M; do ${OM_ROUNDS} rounds.`, `अ, फिर उ, फिर म; ${OM_ROUNDS} चक्र करो।`),
        },
        {
          prompt: bi('Palming: put the steps in order.', 'पामिंग: चरणों को क्रम में लगाओ।'),
          items: [bi('Rub your palms warm', 'हथेलियाँ रगड़कर गरम करो'), bi('Close your eyes', 'आँखें बंद करो'), bi('Cup palms over the eyes', 'आँखों पर हथेलियाँ रखो'), bi(`Wait ${PALMING_SECONDS.min} to ${PALMING_SECONDS.max} seconds`, `${PALMING_SECONDS.min} से ${PALMING_SECONDS.max} सेकंड रुको`)],
          why: bi('Warm, close, cover gently, then wait a little.', 'गरम करो, बंद करो, धीरे से ढको, फिर थोड़ा रुको।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch7-true-false',
      kind: 'true_false',
      title: bi('True or false: yogic practices', 'सही या गलत: योग साधना'),
      rounds: [
        { statement: bi('Asana is the third part of Ashtanga Yoga.', 'आसन अष्टांग योग का तीसरा अंग है।'), isTrue: true, why: bi('Yama, Niyama, then Asana.', 'यम, नियम, फिर आसन।') },
        { statement: bi('Every asana starts in a Sthiti and ends with a Vishranti.', 'हर आसन स्थिति से शुरू होकर विश्रांति पर खत्म होता है।'), isTrue: true, why: bi('Start in the base posture, end by relaxing.', 'मूल स्थिति से शुरू, आराम पर खत्म।') },
        { statement: bi('In palming, press hard on your eyes.', 'पामिंग में आँखों को ज़ोर से दबाओ।'), isTrue: false, why: bi('Cup the palms gently; never press the eyes.', 'हथेलियाँ धीरे से रखो; आँखों को कभी मत दबाओ।') },
        { statement: bi('In eye exercises, only the eyes move, not the head.', 'आँखों के व्यायाम में केवल आँखें घूमती हैं, सिर नहीं।'), isTrue: true, why: bi('Keep the back straight and the head still.', 'कमर सीधी और सिर स्थिर रखो।') },
        { statement: bi('In Chin-Mudra, the index fingertip touches the thumb tip.', 'चिन-मुद्रा में तर्जनी की नोक अँगूठे की नोक को छूती है।'), isTrue: true, why: bi('The other three fingers stay straight.', 'बाकी तीन उँगलियाँ सीधी रहती हैं।') },
        { statement: bi('We warm up after the game is over.', 'खेल खत्म होने के बाद वार्म-अप करते हैं।'), isTrue: false, why: bi('Warm up before play and cool down after it.', 'खेल से पहले वार्म-अप और बाद में कूल-डाउन।') },
        { statement: bi('In Patanjali Says, move even when there is no card.', 'पतंजलि कहते हैं में बिना कार्ड के भी हिलो।'), isTrue: false, why: bi('Move only after the "Patanjali says" card.', 'केवल "पतंजलि कहते हैं" कार्ड के बाद हिलो।') },
      ],
    },
    {
      id: 'c3-physical-ch7-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match each Sthiti with its Vishranti.', 'हर स्थिति को उसकी विश्रांति से मिलाओ।'),
          pairs: BASIC_POSTURES.map(p => ({ left: bi(p.sthiti.en, p.sthiti.hi), right: bi(p.vishranti.en, p.vishranti.hi) })),
          why: bi('Each basic posture has its own rest.', 'हर मूल स्थिति का अपना आराम है।'),
        },
        {
          prompt: bi('Match each asana with how it starts.', 'हर आसन को उसकी शुरुआत से मिलाओ।'),
          pairs: [0, 1, 3, 4].map(i => {
            const a = ASANAS[i] ?? ASANAS[0];
            const from = BASIC_POSTURES[a.from] ?? BASIC_POSTURES[0];
            return { left: bi(a.name.en, a.name.hi), right: bi(from.kind.en, from.kind.hi) };
          }),
          why: bi('Standing, sitting, on the tummy, or on the back.', 'खड़े, बैठे, पेट के बल, या पीठ के बल।'),
        },
        {
          prompt: bi('Match each Om sound with where you feel it.', 'ॐ की हर ध्वनि को कंपन की जगह से मिलाओ।'),
          pairs: [
            { left: bi('A', 'अ'), right: bi('Lower tummy', 'पेट का निचला भाग') },
            { left: bi('U', 'उ'), right: bi('Chest', 'छाती') },
            { left: bi('M', 'म'), right: bi('Head', 'सिर') },
          ],
          why: bi('The buzz moves up from the tummy to the head.', 'कंपन पेट से सिर की ओर ऊपर जाता है।'),
        },
        {
          prompt: bi('Match each pose with what it copies.', 'हर मुद्रा को उससे मिलाओ जिसकी वह नकल है।'),
          pairs: [
            { left: bi('Hands and feet down, hips high', 'हाथ-पैर नीचे, कूल्हे ऊपर'), right: bi('Mountain', 'पर्वत') },
            { left: bi('One leg, arms up', 'एक पैर, बाँहें ऊपर'), right: bi('Tree', 'पेड़') },
            { left: bi('Knees flapping', 'घुटने ऊपर-नीचे'), right: bi('Butterfly', 'तितली') },
            { left: bi('Lying on the tummy', 'पेट के बल लेटना'), right: bi('Crocodile', 'मगरमच्छ') },
          ],
          why: bi('Many asanas copy animals, trees and mountains.', 'कई आसन पशुओं, पेड़ों और पर्वतों की नकल हैं।'),
        },
        {
          prompt: bi('Match each Krida Yoga card with what to do.', 'क्रीड़ा योग के हर कार्ड को काम से मिलाओ।'),
          pairs: [
            { left: bi('Japa card', 'जपा कार्ड'), right: bi('Palms up', 'हथेलियाँ ऊपर') },
            { left: bi('Tapa card', 'तपा कार्ड'), right: bi('Palms down', 'हथेलियाँ नीचे') },
            { left: bi('"Patanjali says" card', '"पतंजलि कहते हैं" कार्ड'), right: bi('Do the action', 'क्रिया करो') },
            { left: bi('Bharat card', 'भारत कार्ड'), right: bi(`Shown on multiples of ${MIND_GAME_EVERY}`, `${MIND_GAME_EVERY} के गुणज पर`) },
          ],
          why: bi('Cards we can see take the place of spoken words.', 'दिखने वाले कार्ड बोले गए शब्दों की जगह लेते हैं।'),
        },
      ],
    },
    {
      id: 'c3-physical-ch7-sort',
      kind: 'sort',
      title: bi('Sort the cards', 'कार्ड छाँटो'),
      rounds: [
        {
          prompt: bi('Does the asana start standing, sitting or lying?', 'आसन खड़े, बैठे या लेटकर शुरू होता है?'),
          bins: [bi('Standing', 'खड़े'), bi('Sitting', 'बैठे'), bi('Lying', 'लेटकर')],
          items: [
            { text: bi(asana(0).en, asana(0).hi), bin: 0 },
            { text: bi(asana(1).en, asana(1).hi), bin: 1 },
            { text: bi(asana(2).en, asana(2).hi), bin: 1 },
            { text: bi(asana(3).en, asana(3).hi), bin: 2 },
            { text: bi(asana(4).en, asana(4).hi), bin: 2 },
          ],
          why: bi('Vrikshasana stands; Sukhasana and Vajrasana sit; the other two lie down.', 'वृक्षासन खड़े; सुखासन और वज्रासन बैठकर; बाकी दो लेटकर।'),
        },
        {
          prompt: bi('Is it a Sthiti or a Vishranti?', 'यह स्थिति है या विश्रांति?'),
          bins: [bi('Sthiti', 'स्थिति'), bi('Vishranti', 'विश्रांति')],
          items: [
            { text: bi('Tadasana', 'ताड़ासन'), bin: 0 },
            { text: bi('Dandasana', 'दंडासन'), bin: 0 },
            { text: bi('Lying on the back', 'पीठ के बल लेटना'), bin: 0 },
            { text: bi('Shavasana', 'शवासन'), bin: 1 },
            { text: bi('Makarasana', 'मकरासन'), bin: 1 },
            { text: bi('Shithila Tadasana', 'शिथिल ताड़ासन'), bin: 1 },
          ],
          why: bi('Sthiti is the start; Vishranti is the rest.', 'स्थिति शुरुआत है; विश्रांति आराम।'),
        },
        {
          prompt: bi('Warm-up or cool-down?', 'वार्म-अप या कूल-डाउन?'),
          bins: [bi('Warm-up', 'वार्म-अप'), bi('Cool-down', 'कूल-डाउन')],
          items: [
            { text: bi('Circle your arms', 'बाँहों से गोले बनाओ'), bin: 0 },
            { text: bi('Roll your shoulders', 'कंधे घुमाओ'), bin: 0 },
            { text: bi('Heel walking', 'एड़ी के बल चलना'), bin: 0 },
            { text: bi('Walk slowly after play', 'खेल के बाद धीरे चलो'), bin: 1 },
            { text: bi('Rest in Shavasana', 'शवासन में आराम'), bin: 1 },
            { text: bi('Slow breaths', 'धीमी साँसें'), bin: 1 },
          ],
          why: bi('Get moving before play; slow down after it.', 'खेल से पहले शरीर चलाओ; बाद में धीमे हो जाओ।'),
        },
        {
          prompt: bi('Japa card or Tapa card?', 'जपा कार्ड या तपा कार्ड?'),
          bins: [bi('Japa', 'जपा'), bi('Tapa', 'तपा')],
          items: [
            { text: bi('Palms up', 'हथेलियाँ ऊपर'), bin: 0 },
            { text: bi('Hands open like a cup', 'हाथ कटोरे जैसे खुले'), bin: 0 },
            { text: bi('Palms down', 'हथेलियाँ नीचे'), bin: 1 },
            { text: bi('Hands flat like a roof', 'हाथ छत जैसे सपाट'), bin: 1 },
          ],
          why: bi('Japa: palms up. Tapa: palms down.', 'जपा: हथेलियाँ ऊपर। तपा: हथेलियाँ नीचे।'),
        },
        {
          prompt: bi(`Mind Game: show the number or the Bharat card?`, `मन का खेल: संख्या या भारत कार्ड?`),
          bins: [bi('Number', 'संख्या'), bi('Bharat card', 'भारत कार्ड')],
          items: [
            { text: bi('4', '4'), bin: 0 },
            { text: bi('7', '7'), bin: 0 },
            { text: bi('12', '12'), bin: 0 },
            { text: bi('5', '5'), bin: 1 },
            { text: bi('10', '10'), bin: 1 },
            { text: bi('15', '15'), bin: 1 },
          ],
          why: bi(`Every multiple of ${MIND_GAME_EVERY} becomes Bharat.`, `${MIND_GAME_EVERY} का हर गुणज भारत बन जाता है।`),
        },
      ],
    },
    {
      id: 'c3-physical-ch7-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Asana is the ___ part of Ashtanga Yoga.', 'आसन अष्टांग योग का ___ अंग है।'), options: [bi('third', 'तीसरा'), bi('first', 'पहला'), bi('eighth', 'आठवाँ')], answer: 0, why: bi('Yama, Niyama, then Asana.', 'यम, नियम, फिर आसन।') },
        { sentence: bi('In Vajrasana, you sit on your ___.', 'वज्रासन में तुम अपनी ___ पर बैठते हो।'), options: [bi('heels', 'एड़ियों'), bi('hands', 'हथेलियों'), bi('toes', 'उँगलियों')], answer: 0, why: bi('Both legs fold back under you.', 'दोनों पैर पीछे मुड़ते हैं।') },
        { sentence: bi('In Bhujangasana, lift your body up to the ___.', 'भुजंगासन में शरीर को ___ तक उठाओ।'), options: [bi('navel', 'नाभि'), bi('knees', 'घुटनों'), bi('feet', 'पंजों')], answer: 0, why: bi('The tummy stays on the mat.', 'पेट चटाई पर रहता है।') },
        { sentence: bi('In Chin-Mudra, the index finger touches the ___.', 'चिन-मुद्रा में तर्जनी ___ को छूती है।'), options: [bi('thumb', 'अँगूठे'), bi('nose', 'नाक'), bi('knee', 'घुटने')], answer: 0, why: bi('Fingertip to thumb tip.', 'उँगली की नोक अँगूठे की नोक से।') },
        { sentence: bi('The "mmm" hum is felt in the ___.', '"म्म्म" का कंपन ___ में महसूस होता है।'), options: [bi('head', 'सिर'), bi('feet', 'पैरों'), bi('hands', 'हाथों')], answer: 0, why: bi('A in the tummy, U in the chest, M in the head.', 'अ पेट में, उ छाती में, म सिर में।') },
        { sentence: bi(`Palm your eyes for ${PALMING_SECONDS.min} to ___ seconds.`, `आँखों पर ${PALMING_SECONDS.min} से ___ सेकंड तक हथेलियाँ रखो।`), options: [bi(String(PALMING_SECONDS.max), String(PALMING_SECONDS.max)), bi('100', '100'), bi('2', '2')], answer: 0, why: bi('A short, gentle rest for the eyes.', 'आँखों के लिए छोटा, हल्का आराम।') },
      ],
    },
  ],
};
