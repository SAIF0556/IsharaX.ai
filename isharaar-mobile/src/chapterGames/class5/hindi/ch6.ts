/**
 * Chapter games for Class 5 Hindi, chapter 6: The Clever Painter (चतुर चित्रकार). Book: Veena, ehve106.pdf.
 * Hindi words being learnt stay in Hindi in both fields; the English explains. Game ids start with
 * `c5-hindi-ch6-`. Test: __tests__/chapterGames/class5/hindi/ch6.test.ts.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { glyph, ground } from '@/lineart/gen/figures';
import { boat, easel, lion, mango, uprightFrog, wave } from '@/lineart/gen/class5/hindi/ch1to6-glyphs';
import { hi } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import {
  COME_VERBS,
  FOREST_CARE,
  FOREST_HARM,
  FROG_EVENTS,
  GO_VERBS,
  HIDDEN,
  IDIOMS,
  LION_QUALITIES,
  MOVES,
  PAINTER_QUALITIES,
  PRONOUN_SWAPS,
  RHYMES,
  STORY_EVENTS,
} from '@/lineart/lessons/class5/hindi/ch6';

export const CHAPTER_6_GAMES: ChapterGames = {
  klass: 5,
  subject: 'hindi',
  chapter: 6,
  topicId: 'class5.hindi.6',
  games: [
    {
      id: 'c5-hindi-ch6-story-quiz',
      kind: 'quiz',
      title: bi('The Clever Painter', 'चतुर चित्रकार'),
      intro: bi('Questions on the poem and the folk tale.', 'कविता और लोककथा पर सवाल।'),
      rounds: [
        {
          question: bi('Where was the painter painting?', 'चित्रकार कहाँ चित्र बना रहा था?'),
          options: [bi('in a quiet, lonely spot', 'एक सुनसान जगह में'), bi('in a busy market', 'भीड़ भरे बाज़ार में'), bi('in his school', 'अपने स्कूल में')],
          answer: 0,
          why: bi('He was all alone in the forest.', 'वह जंगल में बिलकुल अकेला था।'),
        },
        {
          question: bi('What did the painter offer the lion?', 'चित्रकार ने शेर से क्या कहा?'),
          options: [bi('to give him food', 'उसे खाना देगा'), bi('to paint his picture', 'उसका चित्र बनाएगा'), bi('to sing him a song', 'उसे गाना सुनाएगा')],
          answer: 1,
          why: bi('Painting him kept the lion still and busy.', 'चित्र के बहाने शेर शांत बैठ गया।'),
        },
        {
          question: bi('What did the painter call the lion?', 'चित्रकार ने शेर को क्या कहकर पुकारा?'),
          options: [hi('जंगल के सरदार'), hi('यमराज'), hi('डरपोक')],
          answer: 0,
          why: bi('Praise kept the lion pleased and off guard.', 'तारीफ़ से शेर खुश रहा और चौकन्ना नहीं रहा।'),
        },
        {
          question: bi('What was lying at the edge of the lake?', 'झील के किनारे क्या रखा था?'),
          options: [bi('a bicycle', 'एक साइकिल'), bi('a rope', 'एक रस्सी'), bi('a boat and a bamboo pole', 'एक नाव और एक बाँस')],
          answer: 2,
          why: bi('He used the boat and the pole to get away.', 'नाव और बाँस से वह दूर निकल गया।'),
          scene: picture(d => {
            d.path(wave([30, 170], [300, 170], 3, 7), { role: 'primary', stroke: 2.5 });
            glyph(d, boat, { at: [160, 140], size: 70 });
          }),
        },
        {
          question: bi('What did the lion shout at the painter?', 'शेर ने चित्रकार को क्या कहा?'),
          options: [hi('मित्र'), hi('कायर, डरपोक'), hi('चतुर')],
          answer: 1,
          why: bi('He was angry at being tricked.', 'धोखा खाकर वह नाराज़ था।'),
        },
        {
          question: bi('Why did the two frogs go back home?', 'दोनों मेंढक घर क्यों लौट गए?'),
          options: [bi('it began to rain', 'बारिश होने लगी'), bi('a snake came', 'एक साँप आ गया'), bi('each saw only his own city', 'हर एक को अपना ही शहर दिखा')],
          answer: 2,
          why: bi('Standing the wrong way, they thought both cities were alike.', 'उलटे खड़े होकर उन्हें दोनों शहर एक जैसे लगे।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch6-true-false',
      kind: 'true_false',
      title: bi('True or false', 'सही या गलत'),
      intro: bi('Think about the poem and the folk tale.', 'कविता और लोककथा के बारे में सोचो।'),
      rounds: [
        { statement: bi('The painter was painting in a busy town.', 'चित्रकार भीड़ भरे शहर में चित्र बना रहा था।'), isTrue: false, why: bi('He was alone in a lonely spot.', 'वह एक सुनसान जगह पर अकेला था।') },
        { statement: bi('The lion sat down to have his picture made.', 'शेर अपना चित्र बनवाने के लिए बैठ गया।'), isTrue: true, why: bi('He believed the painter.', 'उसने चित्रकार की बात मान ली।') },
        { statement: bi('The painter finished the whole picture of the lion.', 'चित्रकार ने शेर का पूरा चित्र बना दिया।'), isTrue: false, why: bi('He drew only the front, then slipped away.', 'उसने आगे का हिस्सा बनाया और खिसक गया।') },
        { statement: bi('The painter got away in a boat.', 'चित्रकार नाव से बच निकला।'), isTrue: true, why: bi('A boat was waiting by the lake.', 'झील के किनारे नाव रखी थी।') },
        { statement: bi('Each frog saw the other frog’s city.', 'हर मेंढक ने दूसरे का शहर देखा।'), isTrue: false, why: bi('Each one saw his own city.', 'हर एक ने अपना ही शहर देखा।') },
        { statement: bi('Practice makes us better at a skill.', 'अभ्यास से हम किसी काम में कुशल बनते हैं।'), isTrue: true, why: bi('Doing it again and again builds skill.', 'बार-बार करने से कुशलता आती है।') },
      ],
    },
    {
      id: 'c5-hindi-ch6-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़ी मिलाओ'),
      intro: bi('Tap a card on the left, then its partner.', 'बाईं ओर का कार्ड छुओ, फिर उसकी जोड़ी।'),
      rounds: [
        {
          prompt: bi('Match the idiom with its meaning.', 'मुहावरे को उसके अर्थ से मिलाओ।'),
          pairs: IDIOMS.map(m => ({ left: hi(m.phrase), right: bi(m.en, m.hi) })),
        },
        {
          prompt: bi('Match the word with how someone moved.', 'शब्द को आने-जाने के ढंग से मिलाओ।'),
          pairs: MOVES.map(m => ({ left: hi(m.verb), right: m.how })),
        },
        {
          prompt: bi('Match each sentence with its pronoun form.', 'हर वाक्य को उसके सर्वनाम वाले रूप से मिलाओ।'),
          pairs: PRONOUN_SWAPS.map(s => ({ left: hi(s.noun), right: hi(s.pronoun) })),
        },
        {
          prompt: bi('Match the words that end alike.', 'एक जैसे अंत वाले शब्द मिलाओ।'),
          pairs: [RHYMES[0], RHYMES[1], RHYMES[3], RHYMES[4]].map(r => ({ left: hi(r?.[0] ?? ''), right: hi(r?.[1] ?? '') })),
        },
        {
          prompt: bi('Match the word with the tree hidden in it.', 'शब्द को उसमें छिपे पेड़ से मिलाओ।'),
          pairs: HIDDEN.map(h => ({ left: hi(h.word), right: hi(h.tree) })),
        },
      ],
    },
    {
      id: 'c5-hindi-ch6-sort',
      kind: 'sort',
      title: bi('Sort them out', 'छाँटो'),
      intro: bi('Put each card in the right box.', 'हर कार्ड को सही डिब्बे में रखो।'),
      rounds: [
        {
          prompt: bi('Does it describe the painter or the lion?', 'यह चित्रकार की विशेषता है या शेर की?'),
          bins: [hi('चित्रकार'), hi('शेर')],
          items: [...PAINTER_QUALITIES.map(q => ({ text: hi(q), bin: 0 })), ...LION_QUALITIES.map(q => ({ text: hi(q), bin: 1 }))],
          why: bi('The painter was wise and brave; the lion strong but easily fooled.', 'चित्रकार बुद्धिमान और साहसी; शेर शक्तिशाली पर भोला।'),
        },
        {
          prompt: bi('Is it a word for coming or for going?', 'यह आने का शब्द है या जाने का?'),
          bins: [bi('coming', 'आना'), bi('going', 'जाना')],
          items: [...COME_VERBS.slice(1).map(v => ({ text: hi(v), bin: 0 })), ...GO_VERBS.slice(1).map(v => ({ text: hi(v), bin: 1 }))],
          why: bi('पहुँचना and प्रवेश करना bring you in; रवाना होना and खिसकना take you away.', 'पहुँचना, प्रवेश करना आने के लिए; रवाना होना, खिसकना जाने के लिए।'),
        },
        {
          prompt: bi('Does it keep the forest safe or harm it?', 'इससे जंगल सुरक्षित रहता है या उसे नुकसान होता है?'),
          bins: [bi('keeps it safe', 'सुरक्षित'), bi('harms it', 'नुकसान')],
          items: [...FOREST_CARE.map(t => ({ text: t, bin: 0 })), ...FOREST_HARM.map(t => ({ text: t, bin: 1 }))],
          why: bi('Trees, clean water and calm animals make a healthy forest.', 'पेड़, साफ़ पानी और निडर जानवर जंगल को स्वस्थ रखते हैं।'),
        },
        {
          prompt: bi('Is it from the poem or from the folk tale?', 'यह कविता से है या लोककथा से?'),
          bins: [bi('the poem', 'कविता'), bi('the folk tale', 'लोककथा')],
          items: [
            { text: bi('a lion', 'शेर'), bin: 0 },
            { text: bi('an easel', 'चित्र बनाने का स्टैंड'), bin: 0 },
            { text: bi('a boat on a lake', 'झील में नाव'), bin: 0 },
            { text: bi('two frogs', 'दो मेंढक'), bin: 1 },
            { text: bi('Osaka and Kyoto', 'ओसाका और क्योटो'), bin: 1 },
            { text: bi('a hilltop', 'पहाड़ी की चोटी'), bin: 1 },
          ],
          why: bi('The poem is about a painter and a lion; the tale about two frogs in Japan.', 'कविता चित्रकार और शेर की है; लोककथा जापान के दो मेंढकों की।'),
        },
        {
          prompt: bi('Does it help in danger or not?', 'खतरे में यह काम आता है या नहीं?'),
          bins: [bi('helps', 'काम आता है'), bi('does not help', 'काम नहीं आता')],
          items: [
            { text: bi('staying calm', 'शांत रहना'), bin: 0 },
            { text: bi('making a plan', 'योजना बनाना'), bin: 0 },
            { text: bi('patience', 'धैर्य'), bin: 0 },
            { text: bi('panic', 'घबराहट'), bin: 1 },
            { text: bi('anger', 'गुस्सा'), bin: 1 },
            { text: bi('showing off', 'घमंड'), bin: 1 },
          ],
          why: bi('A cool head finds a way out; panic and anger do not.', 'ठंडा दिमाग रास्ता निकालता है; घबराहट और गुस्सा नहीं।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch6-order',
      kind: 'order',
      title: bi('Put them in order', 'क्रम से लगाओ'),
      intro: bi('Drag the cards into the right order.', 'कार्डों को सही क्रम में लगाओ।'),
      rounds: [
        {
          prompt: bi('What happened first in the poem, and then?', 'कविता में पहले क्या हुआ, फिर क्या?'),
          items: STORY_EVENTS.filter((_, i) => i !== 4),
          why: bi('The lion comes, the trick, the escape, then the last word.', 'शेर आया, चाल चली, चित्रकार बचा, फिर आखिरी बात।'),
        },
        {
          prompt: bi('Order the frogs’ journey.', 'मेंढकों की यात्रा को क्रम से लगाओ।'),
          items: [...FROG_EVENTS],
          why: bi('They set out, meet, rest, climb, and go home.', 'वे चले, मिले, सुस्ताए, चढ़े और लौट गए।'),
        },
        {
          prompt: bi('Order what the lion did.', 'शेर ने जो किया, उसे क्रम से लगाओ।'),
          items: [
            bi('comes up to the painter', 'चित्रकार के पास आता है'),
            bi('sits down to be painted', 'चित्र के लिए बैठ जाता है'),
            bi('turns his back', 'पीठ फेर लेता है'),
            bi('waits with eyes shut', 'आँखें मूँदे इंतज़ार करता है'),
            bi('shouts at the boat', 'नाव की ओर चिल्लाता है'),
          ],
          why: bi('He came, sat, turned, waited, and was left shouting.', 'आया, बैठा, मुड़ा, इंतज़ार किया, और चिल्लाता रह गया।'),
        },
        {
          prompt: bi('Order the mangoes when each takes double.', 'हर व्यक्ति दूना ले, तो आमों को क्रम से लगाओ।'),
          items: [hi('1'), hi('2'), hi('4'), hi('8'), hi('16')],
          why: bi('Each number is double the one before.', 'हर संख्या पिछली की दूनी है।'),
        },
        {
          prompt: bi('Put the akshars in order to spell चित्रकार.', 'अक्षरों को क्रम से लगाकर चित्रकार लिखो।'),
          items: [hi('चि'), hi('त्र'), hi('का'), hi('र')],
          why: bi('चि + त्र + का + र = चित्रकार.', 'चि + त्र + का + र = चित्रकार।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch6-fill',
      kind: 'fill_blank',
      title: bi('Fill the gap', 'खाली जगह भरो'),
      intro: bi('Choose the word that fits.', 'सही शब्द चुनो।'),
      rounds: [
        {
          sentence: bi('शेर को देखकर चित्रकार के होश ___ गए।', 'शेर को देखकर चित्रकार के होश ___ गए।'),
          options: [hi('बैठ'), hi('उड़'), hi('खा')],
          answer: 1,
          why: bi('होश उड़ना means to be badly scared.', 'होश उड़ना यानी बहुत डर जाना।'),
        },
        {
          sentence: bi('शेर ने ___ खाया और झुँझला उठा।', 'शेर ने ___ खाया और झुँझला उठा।'),
          options: [hi('धोखा'), hi('खाना'), hi('पानी')],
          answer: 0,
          why: bi('धोखा खाना means to be tricked.', 'धोखा खाना यानी छले जाना।'),
        },
        {
          sentence: bi('नाव में बैठकर चित्रकार ने राहत की ___ ली।', 'नाव में बैठकर चित्रकार ने राहत की ___ ली।'),
          options: [hi('नींद'), hi('बात'), hi('साँस')],
          answer: 2,
          why: bi('राहत की साँस लेना: to breathe with relief.', 'राहत की साँस लेना यानी चैन मिलना।'),
        },
        {
          sentence: bi('चित्रकार चुपके से ___ गया।', 'चित्रकार चुपके से ___ गया।'),
          options: [hi('खिसक'), hi('पहुँच'), hi('आ')],
          answer: 0,
          why: bi('खिसकना is to slip away unseen.', 'खिसकना यानी बिना दिखे हट जाना।'),
        },
        {
          sentence: bi('चित्रकार और शेर मिले। ___ जंगल में थे।', 'चित्रकार और शेर मिले। ___ जंगल में थे।'),
          options: [hi('वह'), hi('वे'), hi('मैं')],
          answer: 1,
          why: bi('वे stands for two or more people.', 'वे दो या ज़्यादा के लिए आता है।'),
        },
        {
          sentence: bi('बार-बार ___ करने से कुशलता आती है।', 'बार-बार ___ करने से कुशलता आती है।'),
          options: [hi('आराम'), hi('झगड़ा'), hi('अभ्यास')],
          answer: 2,
          why: bi('अभ्यास means practice.', 'अभ्यास यानी किसी काम को बार-बार करना।'),
        },
      ],
    },
    {
      id: 'c5-hindi-ch6-picture-quiz',
      kind: 'quiz',
      title: bi('Look and choose', 'देखो और चुनो'),
      intro: bi('Look at the picture. Choose the right answer.', 'चित्र देखो। सही उत्तर चुनो।'),
      rounds: [
        {
          question: bi('The poet calls him the friend of यमराज. Who is he?', 'कवि इसे यमराज का मित्र कहता है। यह कौन है?'),
          options: [hi('हाथी'), hi('शेर'), hi('भालू')],
          answer: 1,
          why: bi('The lion is dangerous enough to kill.', 'शेर इतना खतरनाक है कि जान ले सकता है।'),
          scene: picture(d => {
            ground(d);
            glyph(d, lion(), { at: [160, 196 - 0.85 * 70], size: 70 });
          }),
        },
        {
          question: bi('What had the painter drawn before he ran?', 'भागने से पहले चित्रकार ने क्या बनाया था?'),
          options: [bi('the lion’s face', 'शेर का चेहरा'), bi('the lion’s back', 'शेर की पीठ'), bi('a river', 'एक नदी')],
          answer: 0,
          why: bi('He said the front was done.', 'उसने कहा था कि आगे का हिस्सा बन गया।'),
          scene: picture(d => {
            ground(d);
            glyph(d, easel('lion'), { at: [160, 196], size: 80, standing: true });
          }),
        },
        {
          question: bi('What is the lion doing?', 'शेर क्या कर रहा है?'),
          options: [bi('running after the boat', 'नाव के पीछे दौड़ रहा है'), bi('waiting with eyes shut', 'आँखें मूँदे इंतज़ार कर रहा है'), bi('eating', 'खाना खा रहा है')],
          answer: 1,
          why: bi('He sat with his back turned, eyes shut.', 'वह पीठ फेरे, आँखें मूँदे बैठा था।'),
          scene: picture(d => {
            ground(d);
            glyph(d, lion({ sit: true, shut: true }), { at: [160, 196 - 0.85 * 70], size: 70 });
          }),
        },
        {
          question: bi('How did the painter get away?', 'चित्रकार कैसे बच निकला?'),
          options: [bi('on a horse', 'घोड़े पर'), bi('by bus', 'बस से'), bi('by boat', 'नाव से')],
          answer: 2,
          why: bi('He pushed the boat out with a bamboo pole.', 'उसने बाँस से नाव आगे बढ़ाई।'),
          scene: picture(d => {
            d.path(wave([30, 170], [300, 170], 3, 7), { role: 'primary', stroke: 2.5 });
            d.path(wave([40, 184], [300, 184], 3, 7), { role: 'primary', stroke: 2.5 });
            glyph(d, boat, { at: [160, 140], size: 70 });
          }),
        },
        {
          question: bi('Why did the frogs stand up on the hill?', 'मेंढक पहाड़ी पर खड़े क्यों हुए?'),
          options: [bi('to catch flies', 'मक्खी पकड़ने को'), bi('to see the far cities', 'दूर के शहर देखने को'), bi('to dance', 'नाचने को')],
          answer: 1,
          why: bi('They wished to see the cities from up high.', 'वे ऊँचाई से शहर देखना चाहते थे।'),
          scene: picture(d => {
            d.poly([[60, 196], [160, 120], [260, 196]], { stroke: 2.5, fill: 'tint' });
            glyph(d, uprightFrog(false), { at: [142, 90], size: 30 });
            glyph(d, uprightFrog(true), { at: [178, 90], size: 30 });
          }),
        },
        {
          question: bi('1, 2, 4 mangoes… each takes double. What comes next?', '1, 2, 4 आम… हर कोई दूना लेता है। आगे कितने?'),
          options: [hi('5'), hi('6'), hi('8')],
          answer: 2,
          why: bi('Double 4 is 8.', '4 का दूना 8 है।'),
          scene: picture(d => {
            [1, 2, 4].forEach((n, row) => {
              Array.from({ length: n }, (_, k) => 160 + (k - (n - 1) / 2) * 30).forEach(x =>
                glyph(d, mango, { at: [x, 60 + row * 60], size: 14 }),
              );
            });
          }),
        },
      ],
    },
  ],
};
