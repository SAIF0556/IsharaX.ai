/**
 * Chapter games for Class 3 Maths, chapter 14: The Surajkund Fair (सूरजकुंड मेला). Book: Maths Mela, cemm114.pdf /
 * chmm114.pdf. Guide: docs/chapter-games-authoring.md section 7 (Classes 1 to 5). Game ids start with `c3-maths-ch14-`.
 * Test: __tests__/chapterGames/class3/maths/ch14.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { numFill, ordered, pairs, sorted, textQuiz, tf } from '@/lineart/gen/class3/maths/ch8to14-games';
import {
  BEADS,
  BEADS_6_2,
  EXITS,
  HEXAGON_FILL,
  MALAS_TO_CHECK,
  PAINTER_FEE,
  TILES,
  drawMala,
  isSymmetric,
  symmetricMalas,
  type Mala,
} from '@/lineart/lessons/class3/maths/ch14';

const YES = bi('Yes', 'हाँ');
const NO = bi('No', 'नहीं');

/** Malas for the picture quiz: the lesson's five, then one more of our own. */
export const QUIZ_MALAS: readonly Mala[] = [...MALAS_TO_CHECK, 'oxxooxxo'];

const fits = TILES.filter(t => t.fits).map(t => t.name);
const gaps = TILES.filter(t => !t.fits).map(t => t.name);

export const CHAPTER_14_GAMES: ChapterGames = {
  klass: 3,
  subject: 'maths',
  chapter: 14,
  topicId: 'class3.maths.14',
  games: [
    {
      id: 'c3-maths-ch14-malas',
      kind: 'quiz',
      title: bi('Is the mala symmetrical?', 'क्या माला सममित है?'),
      intro: bi('Fold the mala at the dashed line in your mind. Do the halves match?', 'माला को मन में बिंदुदार रेखा पर मोड़ो। क्या आधे भाग मिलते हैं?'),
      rounds: QUIZ_MALAS.map((m, i) =>
        textQuiz(
          bi('Is this mala symmetrical?', 'क्या यह माला सममित है?'),
          isSymmetric(m) ? YES : NO,
          [isSymmetric(m) ? NO : YES],
          isSymmetric(m)
            ? bi('Bead by bead, the top half matches the bottom half.', 'ऊपरी आधा भाग निचले आधे से मोती-मोती मिलता है।')
            : bi('Some beads in the top half do not match the bottom half.', 'ऊपरी आधे के कुछ मोती निचले आधे से नहीं मिलते।'),
          i % 2,
          picture(d => drawMala(d, m, 160, 50, 0, 20, true)),
        ),
      ),
    },
    {
      id: 'c3-maths-ch14-numbers',
      kind: 'fill_blank',
      title: bi('Fair numbers', 'मेले की संख्याएँ'),
      intro: bi('Fill in the missing number.', 'छूटी हुई संख्या भरो।'),
      rounds: [
        numFill(
          bi(
            `With ${BEADS.a} round and ${BEADS.b} square beads, ___ symmetrical malas can be made.`,
            `${BEADS.a} गोल और ${BEADS.b} चौकोर मोतियों से ___ सममित मालाएँ बनती हैं।`,
          ),
          symmetricMalas(BEADS.a, BEADS.b).length,
          [4, 8],
          bi('The top half has 2 round and 2 square beads: 6 ways to put them.', 'ऊपरी आधे में 2 गोल और 2 चौकोर मोती: इन्हें रखने के 6 तरीके।'),
          0,
        ),
        numFill(
          bi(
            `With ${BEADS_6_2.a} round and ${BEADS_6_2.b} square beads, ___ symmetrical malas can be made.`,
            `${BEADS_6_2.a} गोल और ${BEADS_6_2.b} चौकोर मोतियों से ___ सममित मालाएँ बनती हैं।`,
          ),
          symmetricMalas(BEADS_6_2.a, BEADS_6_2.b).length,
          [2, 6],
          bi('The one square bead in the top half can go in 4 places.', 'ऊपरी आधे का एक चौकोर मोती 4 जगह आ सकता है।'),
          1,
        ),
        numFill(
          bi('A hexagon can be filled with ___ triangles.', 'एक षट्भुज को ___ त्रिभुज भर सकते हैं।'),
          HEXAGON_FILL.triangle,
          [3, 4],
          bi('Lines from the centre to the 6 corners make 6 triangles.', 'केंद्र से 6 कोनों तक रेखाएँ 6 त्रिभुज बनाती हैं।'),
          2,
        ),
        numFill(
          bi('A hexagon can be filled with ___ rhombuses.', 'एक षट्भुज को ___ समचतुर्भुज भर सकते हैं।'),
          HEXAGON_FILL.rhombus,
          [2, 6],
          bi('Each rhombus is 2 of the 6 triangles: 6 ÷ 2 = 3.', 'हर समचतुर्भुज 6 में से 2 त्रिभुज है: 6 ÷ 2 = 3।'),
          0,
        ),
        numFill(
          bi('A hexagon can be filled with ___ trapeziums.', 'एक षट्भुज को ___ समलंब भर सकते हैं।'),
          HEXAGON_FILL.trapezium,
          [3, 6],
          bi('A line across the middle cuts the hexagon into 2 trapeziums.', 'बीच से आड़ी रेखा षट्भुज को 2 समलंबों में बाँटती है।'),
          1,
        ),
        numFill(
          bi('The fair map shows ___ exits.', 'मेले के मानचित्र में ___ निकास हैं।'),
          EXITS,
          [1, 3],
          bi('One exit is at the top and one on the right.', 'एक निकास ऊपर है और एक दाईं ओर।'),
          2,
        ),
      ],
    },
    {
      id: 'c3-maths-ch14-true-false',
      kind: 'true_false',
      title: bi('True or false?', 'सही या गलत?'),
      intro: bi('Read each sentence. Is it true or false?', 'हर वाक्य पढ़ो। यह सही है या गलत?'),
      rounds: [
        tf(
          bi('In a symmetrical mala, both halves match bead by bead.', 'सममित माला में दोनों आधे भाग मोती-मोती मिलते हैं।'),
          true,
          bi('That is what symmetrical means: the halves are the same.', 'सममित का यही अर्थ है: आधे भाग एक जैसे हैं।'),
        ),
        tf(
          bi("Avi's mask is symmetrical.", 'अवि का मुखौटा सममित है।'),
          false,
          bi('His eye holes do not match, so he sees with one eye only.', 'उसके आँख वाले छेद मेल नहीं खाते, वह एक आँख से ही देखता है।'),
        ),
        tf(
          bi('A mirror can finish half a picture of a teapot.', 'दर्पण चायदानी के आधे चित्र को पूरा कर सकता है।'),
          false,
          bi('The spout is on one side only, so the halves are not the same.', 'टोंटी केवल एक ओर है, इसलिए आधे भाग एक जैसे नहीं हैं।'),
        ),
        tf(
          bi('Round tiles leave gaps between them.', 'गोल टाइलें बीच में खाली जगह छोड़ती हैं।'),
          true,
          bi("Dada ji's foot got stuck in such a gap.", 'दादाजी का पैर ऐसी ही जगह में फँस गया था।'),
        ),
        tf(
          bi('Square tiles can cover a path with no gaps.', 'वर्ग टाइलें रास्ते को बिना खाली जगह के ढक सकती हैं।'),
          true,
          bi('Their straight sides meet all the way along.', 'उनकी सीधी भुजाएँ पूरी तरह मिलती हैं।'),
        ),
        tf(
          bi(`The painter painted Soni's whole face for ₹${PAINTER_FEE}.`, `चित्रकार ने ₹${PAINTER_FEE} में सोनी का पूरा चेहरा रँगा।`),
          false,
          bi('He painted only half, so Soni gave him only half a note.', 'उसने केवल आधा रँगा, इसलिए सोनी ने उसे आधा नोट दिया।'),
        ),
      ],
    },
    {
      id: 'c3-maths-ch14-sort',
      kind: 'sort',
      title: bi('Sort them', 'छाँटो'),
      intro: bi('Put each card in the right group.', 'हर पत्रक को सही समूह में रखो।'),
      rounds: [
        sorted(
          bi('Do copies of this tile fit with no gaps?', 'क्या इस टाइल की प्रतियाँ बिना खाली जगह के बैठती हैं?'),
          [bi('No gaps', 'कोई खाली जगह नहीं'), bi('Leaves gaps', 'खाली जगह छोड़ती है')],
          [fits, [...gaps, bi('Oval', 'अंडाकार')]],
          bi('Shapes with straight sides like these meet edge to edge.', 'ऐसी सीधी भुजाओं वाली आकृतियाँ किनारे से किनारा मिलाती हैं।'),
        ),
        sorted(
          bi('Can a mirror finish half of it?', 'क्या दर्पण इसका आधा भाग पूरा कर सकता है?'),
          [bi('Symmetrical', 'सममित'), bi('Not symmetrical', 'सममित नहीं')],
          [
            [bi('Butterfly', 'तितली'), bi('Kite', 'पतंग'), bi("Soni's mask", 'सोनी का मुखौटा')],
            [bi('Teapot', 'चायदानी'), bi("Avi's mask", 'अवि का मुखौटा')],
          ],
        ),
        sorted(
          bi('Where is each rangoli design from?', 'हर रंगोली किस राज्य की है?'),
          [bi('Tamil Nadu', 'तमिलनाडु'), bi('Kerala', 'केरल'), bi('Uttarakhand', 'उत्तराखंड')],
          [[bi('Kolam', 'कोलम')], [bi('Pookalam', 'पुक्कलम')], [bi('Aipan', 'ऐपण')]],
        ),
        sorted(
          bi('On the fair map, is it a way in or out, or a place to visit?', 'मेले के मानचित्र पर यह आने-जाने का रास्ता है या घूमने की जगह?'),
          [bi('Way in or out', 'आने-जाने का रास्ता'), bi('Place to visit', 'घूमने की जगह')],
          [
            [bi('Entry', 'प्रवेश'), bi('Exit', 'निकास')],
            [bi('Giant wheel', 'विशाल झूला'), bi('Pond', 'तालाब'), bi('Chaupal', 'चौपाल')],
          ],
        ),
        sorted(
          bi('How many pieces fill the hexagon?', 'षट्भुज को कितने टुकड़े भरते हैं?'),
          [bi('3 or fewer', '3 या कम'), bi('More than 3', '3 से अधिक')],
          [[bi('Rhombuses', 'समचतुर्भुज'), bi('Trapeziums', 'समलंब')], [bi('Triangles', 'त्रिभुज')]],
          bi(
            `Rhombuses ${HEXAGON_FILL.rhombus}, trapeziums ${HEXAGON_FILL.trapezium}, triangles ${HEXAGON_FILL.triangle}.`,
            `समचतुर्भुज ${HEXAGON_FILL.rhombus}, समलंब ${HEXAGON_FILL.trapezium}, त्रिभुज ${HEXAGON_FILL.triangle}।`,
          ),
        ),
      ],
    },
    {
      id: 'c3-maths-ch14-order',
      kind: 'order',
      title: bi('What comes first?', 'पहले क्या आता है?'),
      intro: bi('Put the cards in order, first at the top.', 'पत्रकों को क्रम में रखो, पहला सबसे ऊपर।'),
      rounds: [
        ordered(bi('Make a cat mask.', 'बिल्ली का मुखौटा बनाओ।'), [
          bi('Fold the paper in half', 'कागज़ आधा मोड़ो'),
          bi('Draw half a cat at the fold', 'मोड़ पर आधी बिल्ली बनाओ'),
          bi('Cut it out', 'उसे काटो'),
          bi('Open it and cut the eye holes', 'खोलो और आँखों के छेद काटो'),
          bi('Colour it and tie a string', 'रंग भरो और धागा बाँधो'),
        ]),
        ordered(bi('Walk from the entry to the chaupal.', 'प्रवेश से चौपाल तक चलो।'), [
          bi('Start at the entry', 'प्रवेश से शुरू करो'),
          bi('Walk up the middle lane', 'बीच वाले रास्ते पर ऊपर चलो'),
          bi('Stop at the crossing', 'चौराहे पर रुको'),
          bi('Turn left', 'बाएँ मुड़ो'),
          bi('Reach the chaupal', 'चौपाल पहुँचो'),
        ]),
        ordered(bi('Play the mirror game.', 'दर्पण का खेल खेलो।'), [
          bi('Soni puts four counters', 'सोनी चार गोटियाँ रखती है'),
          bi('Avi puts his counters', 'अवि अपनी गोटियाँ रखता है'),
          bi('Stand a mirror on the line', 'रेखा पर दर्पण खड़ा करो'),
          bi('Check that both sides match', 'देखो दोनों ओर मिलती हैं या नहीं'),
        ]),
        ordered(bi('Fewest pieces first: fill the hexagon.', 'सबसे कम टुकड़े पहले: षट्भुज भरो।'), [
          bi(`${HEXAGON_FILL.trapezium} trapeziums`, `${HEXAGON_FILL.trapezium} समलंब`),
          bi(`${HEXAGON_FILL.rhombus} rhombuses`, `${HEXAGON_FILL.rhombus} समचतुर्भुज`),
          bi(`${HEXAGON_FILL.triangle} triangles`, `${HEXAGON_FILL.triangle} त्रिभुज`),
        ]),
        ordered(bi("Tell the painter's story in order.", 'चित्रकार की कहानी क्रम से बताओ।'), [
          bi("He paints half of Soni's face", 'वह सोनी का आधा चेहरा रँगता है'),
          bi('He says a mirror shows the rest', 'वह कहता है बाकी दर्पण दिखाएगा'),
          bi('Soni gives him half a note', 'सोनी उसे आधा नोट देती है'),
          bi('She says a mirror shows the rest', 'वह कहती है बाकी दर्पण दिखाएगा'),
        ]),
      ],
    },
    {
      id: 'c3-maths-ch14-match',
      kind: 'match',
      title: bi('Match them', 'मिलान करो'),
      intro: bi('Join each card on the left to its partner.', 'बाईं ओर के हर पत्रक को उसके जोड़ीदार से मिलाओ।'),
      rounds: [
        pairs(bi('How many fill the hexagon?', 'षट्भुज को कितने भरते हैं?'), [
          [bi('Triangles', 'त्रिभुज'), bi(String(HEXAGON_FILL.triangle), String(HEXAGON_FILL.triangle))],
          [bi('Rhombuses', 'समचतुर्भुज'), bi(String(HEXAGON_FILL.rhombus), String(HEXAGON_FILL.rhombus))],
          [bi('Trapeziums', 'समलंब'), bi(String(HEXAGON_FILL.trapezium), String(HEXAGON_FILL.trapezium))],
        ]),
        pairs(bi('Match each mala to its count.', 'हर माला को उसकी गिनती से मिलाओ।'), [
          [bi('Beads in each mala', 'हर माला में मोती'), bi(String(BEADS.a + BEADS.b), String(BEADS.a + BEADS.b))],
          [
            bi(`Symmetrical, ${BEADS.a} + ${BEADS.b}`, `सममित, ${BEADS.a} + ${BEADS.b}`),
            bi(String(symmetricMalas(BEADS.a, BEADS.b).length), String(symmetricMalas(BEADS.a, BEADS.b).length)),
          ],
          [
            bi(`Symmetrical, ${BEADS_6_2.a} + ${BEADS_6_2.b}`, `सममित, ${BEADS_6_2.a} + ${BEADS_6_2.b}`),
            bi(String(symmetricMalas(BEADS_6_2.a, BEADS_6_2.b).length), String(symmetricMalas(BEADS_6_2.a, BEADS_6_2.b).length)),
          ],
        ]),
        pairs(bi('What do you do at each place?', 'हर जगह क्या करते हो?'), [
          [bi('Parking', 'पार्किंग'), bi('Leave the car', 'गाड़ी खड़ी करो')],
          [bi('ATM', 'एटीएम'), bi('Take out money', 'पैसे निकालो')],
          [bi('Restaurant', 'भोजनालय'), bi('Eat food', 'खाना खाओ')],
          [bi('Exit', 'निकास'), bi('Go out', 'बाहर जाओ')],
        ]),
        pairs(bi('Match each design to its state.', 'हर रंगोली को उसके राज्य से मिलाओ।'), [
          [bi('Kolam', 'कोलम'), bi('Tamil Nadu', 'तमिलनाडु')],
          [bi('Pookalam', 'पुक्कलम'), bi('Kerala', 'केरल')],
          [bi('Aipan', 'ऐपण'), bi('Uttarakhand', 'उत्तराखंड')],
        ]),
        pairs(bi("Where does Avi put his counter to mirror Soni's?", 'सोनी की गोटी का प्रतिबिंब बनाने को अवि गोटी कहाँ रखे?'), [
          [bi('Soni: next to the line', 'सोनी: रेखा के पास'), bi('Avi: next to the line', 'अवि: रेखा के पास')],
          [bi('Soni: at the far edge', 'सोनी: दूर किनारे पर'), bi('Avi: at the far edge', 'अवि: दूर किनारे पर')],
          [bi('Soni: top row', 'सोनी: सबसे ऊपर की पंक्ति'), bi('Avi: top row', 'अवि: सबसे ऊपर की पंक्ति')],
        ]),
      ],
    },
  ],
};
