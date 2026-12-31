/**
 * Chapter games for Class 5 Arts, chapter 17: Dances of My Nation (राष्ट्रीय नृत्य). Book: Bansuri, eebu117.pdf /
 * ehbu117.pdf. Game ids start with `c5-arts-ch17-`. Test: __tests__/chapterGames/class5/arts/ch17.test.ts.
 * Dances are told apart by what you see: costume, props, the shape of the movement.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { ground, thing } from '@/lineart/gen/figures';
import { choose } from '@/lineart/gen/class5/arts/ch10to19-kit';
import { DANCES, dancer, GROUPS, MILE_SUR, VANDE, type DanceId } from '@/lineart/lessons/class5/arts/ch17';

const D = DANCES;
const item = (text: ReturnType<typeof bi>, bin: number) => ({ text, bin });
const pairState = (id: DanceId) => ({ left: D[id].name, right: D[id].state });
const show = (id: DanceId) =>
  picture(d => {
    ground(d);
    dancer(d, id, [160, 205], 170, 0.2);
  });

export const CHAPTER_17_GAMES: ChapterGames = {
  klass: 5,
  subject: 'arts',
  chapter: 17,
  topicId: 'class5.arts.17',
  games: [
    {
      id: 'c5-arts-ch17-quiz',
      kind: 'quiz',
      title: bi('Which dance is it?', 'यह कौन-सा नृत्य है?'),
      intro: bi('Look at the costume and the pose. Choose the dance.', 'वेशभूषा और मुद्रा देखो। नृत्य चुनो।'),
      rounds: [
        {
          question: bi('Turban, arms up, one knee lifted. Which dance?', 'पगड़ी, हाथ ऊपर, एक घुटना उठा। कौन-सा नृत्य?'),
          ...choose(D.bhangra.name, [D.bihu.name, D.garba.name], 0),
          why: bi('Bhangra dancers of Punjab wear turbans and leap with arms raised.', 'पंजाब के भांगड़ा नर्तक पगड़ी पहनकर हाथ उठाकर उछलते हैं।'),
          scene: show('bhangra'),
        },
        {
          question: bi('Green face, tall crown, wide skirt. Which dance?', 'हरा चेहरा, ऊँचा मुकुट, घेरदार वस्त्र। कौन-सा नृत्य?'),
          ...choose(D.kathakali.name, [D.lavani.name, D.ghoomar.name], 1),
          why: bi('Kathakali of Kerala uses green face paint and a big crown.', 'केरल की कथकली में हरा चेहरा और बड़ा मुकुट होता है।'),
          scene: show('kathakali'),
        },
        {
          question: bi('A veil and a skirt that spins out. Which dance?', 'ओढ़नी और घूमकर फैलता घाघरा। कौन-सा नृत्य?'),
          ...choose(D.ghoomar.name, [D.chhau.name, D.bhangra.name], 2),
          why: bi('Ghoomar dancers of Rajasthan spin so the ghagra flares.', 'राजस्थान की घूमर में घूमने से घाघरा फैलता है।'),
          scene: show('ghoomar'),
        },
        {
          question: bi('A mask and a strong, warrior pose. Which dance?', 'मुखौटा और वीर मुद्रा। कौन-सा नृत्य?'),
          ...choose(D.chhau.name, [D.garba.name, D.rauf.name], 0),
          why: bi('Chhau uses masks in some styles and martial steps.', 'छऊ की कुछ शैलियों में मुखौटे और वीर कदम होते हैं।'),
          scene: show('chhau'),
        },
        {
          question: bi('Bright skirt, clapping in a circle round a pot lamp. Which dance?', 'रंगीन घाघरा, दीप-घड़े के चारों ओर ताली। कौन-सा नृत्य?'),
          ...choose(D.garba.name, [D.yakshagana.name, D.lavani.name], 1),
          why: bi('Garba circles a lamp at Navratri.', 'गरबा नवरात्रि में दीपक के चारों ओर होता है।'),
          scene: picture(d => {
            ground(d);
            dancer(d, 'garba', [120, 205], 170, 0.2);
            thing(d, 'pot', { at: [250, 170], size: 44, start: 0.8 });
            thing(d, 'diya', { at: [250, 134], size: 26, start: 1.0 });
          }),
        },
      ],
    },
    {
      id: 'c5-arts-ch17-true-false',
      kind: 'true_false',
      title: bi('True or false: dances of India', 'सही या गलत: भारत के नृत्य'),
      rounds: [
        { statement: bi('Every region of India has more than one dance form.', 'भारत के हर क्षेत्र में एक से अधिक नृत्य शैली है।'), isTrue: true, why: bi('Some are traditional, some folk, some ritual.', 'कुछ पारंपरिक, कुछ लोक, कुछ अनुष्ठानिक।') },
        { statement: bi('Bihu is a dance of Kerala.', 'बिहू केरल का नृत्य है।'), isTrue: false, why: bi('Bihu is from Assam.', 'बिहू असम का है।') },
        { statement: bi('Bhangra shows the joy of harvest.', 'भांगड़ा फ़सल की खुशी दिखाता है।'), isTrue: true, why: bi('It is danced in Punjab at harvest time.', 'यह पंजाब में फ़सल के समय होता है।') },
        { statement: bi(`${MILE_SUR.en} shows people of many languages joining together.`, `‘${MILE_SUR.hi}’ में अनेक भाषाओं के लोग साथ आते हैं।`), isTrue: true, why: bi('It is about the unity of India.', 'यह भारत की एकता के बारे में है।') },
        { statement: bi('In the patriotic dance, one person dances the whole song alone.', 'देशभक्ति नृत्य में एक ही व्यक्ति पूरा गीत अकेले नाचता है।'), isTrue: false, why: bi(`${GROUPS[0]} or ${GROUPS[1]} groups take a stanza each, then dance together.`, `${GROUPS[0]} या ${GROUPS[1]} समूह एक-एक अंतरा लेते हैं, फिर साथ नाचते हैं।`) },
        { statement: bi('Yakshagana is a dance-drama from Karnataka.', 'यक्षगान कर्नाटक का नृत्य-नाटक है।'), isTrue: true, why: bi('It tells epic stories with big headdresses.', 'यह बड़े मुकुटों के साथ महाकाव्य कथाएँ कहता है।') },
      ],
    },
    {
      id: 'c5-arts-ch17-match',
      kind: 'match',
      title: bi('Match dances and states', 'नृत्य और राज्य मिलाओ'),
      rounds: [
        { prompt: bi('Match each dance to its state.', 'हर नृत्य को उसके राज्य से मिलाओ।'), pairs: (['bhangra', 'garba', 'bihu', 'kathakali'] as const).map(pairState), why: bi('Punjab, Gujarat, Assam, Kerala.', 'पंजाब, गुजरात, असम, केरल।') },
        { prompt: bi('Match each dance to its state.', 'हर नृत्य को उसके राज्य से मिलाओ।'), pairs: (['ghoomar', 'lavani', 'yakshagana', 'rauf'] as const).map(pairState), why: bi('Rajasthan, Maharashtra, Karnataka, Jammu and Kashmir.', 'राजस्थान, महाराष्ट्र, कर्नाटक, जम्मू और कश्मीर।') },
        {
          prompt: bi('Match each dance to its costume.', 'हर नृत्य को उसकी वेशभूषा से मिलाओ।'),
          pairs: (['bhangra', 'garba', 'lavani', 'bihu'] as const).map(id => ({ left: D[id].name, right: D[id].costume })),
          why: bi('Each dance has its own dress.', 'हर नृत्य की अपनी पोशाक है।'),
        },
        {
          prompt: bi('Match each dance to what it shows.', 'हर नृत्य को उसके भाव से मिलाओ।'),
          pairs: (['bhangra', 'garba', 'bihu', 'kathakali'] as const).map(id => ({ left: D[id].name, right: D[id].shows })),
          why: bi('Harvest, Navratri, spring, epic stories.', 'फ़सल, नवरात्रि, वसंत, महाकाव्य कथाएँ।'),
        },
        {
          prompt: bi('Match each dance to its prop.', 'हर नृत्य को उसकी सामग्री से मिलाओ।'),
          pairs: (['garba', 'chhau', 'bihu', 'lavani'] as const).map(id => ({ left: D[id].name, right: D[id].prop })),
          why: bi('Pot lamp, masks, dhol and pepa, dholki and bells.', 'दीप-घड़ा, मुखौटे, ढोल-पेपा, ढोलकी-घुँघरू।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch17-order',
      kind: 'order',
      title: bi('Put the steps in order', 'चरण क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Order the patriotic group dance.', 'देशभक्ति समूह नृत्य का क्रम।'),
          items: [bi('Make groups', 'समूह बनाओ'), bi('Each group picks a stanza', 'हर समूह अंतरा चुने'), bi('Find gestures for the meaning', 'अर्थ के लिए मुद्राएँ खोजो'), bi('Add steps on the beat', 'मात्रा पर कदम जोड़ो'), bi('All dance the whole song', 'सब मिलकर पूरा गीत नाचें')],
          why: bi('Groups, stanzas, gestures, steps, then all together.', 'समूह, अंतरे, मुद्राएँ, कदम, फिर सब साथ।'),
        },
        {
          prompt: bi('Order the dance wheel game.', 'नृत्य पहिया खेल का क्रम।'),
          items: [bi('Write dance names on a wheel', 'पहिए पर नृत्यों के नाम लिखो'), bi('Spin the wheel', 'पहिया घुमाओ'), bi('Wait for it to stop', 'रुकने तक रुको'), bi('Name the state under the arrow', 'तीर वाले नृत्य का राज्य बताओ')],
          why: bi('Make, spin, stop, answer.', 'बनाओ, घुमाओ, रुको, बताओ।'),
        },
        {
          prompt: bi('Order the dance collage.', 'नृत्य कोलाज का क्रम।'),
          items: [bi('Collect dance pictures', 'नृत्य के चित्र इकट्ठे करो'), bi('Paste or draw them', 'चिपकाओ या बनाओ'), bi('Copy the dancers’ poses', 'नर्तकों की मुद्राओं की नकल करो')],
          why: bi('Collect, make the collage, then try the poses.', 'इकट्ठा करो, कोलाज बनाओ, फिर मुद्राएँ करो।'),
        },
        {
          prompt: bi(`Order the ${MILE_SUR.en} activity.`, `‘${MILE_SUR.hi}’ गतिविधि का क्रम।`),
          items: [bi('Watch the video', 'वीडियो देखो'), bi('Spot moves you know', 'जानी हुई गतियाँ पहचानो'), bi('Pick one step and one arm move', 'एक कदम और एक हाथ की गति चुनो'), bi('Make your own dance', 'अपना नृत्य बनाओ')],
          why: bi('Watch, spot, pick, create.', 'देखो, पहचानो, चुनो, बनाओ।'),
        },
        {
          prompt: bi('Order these places from north to south.', 'इन जगहों को उत्तर से दक्षिण के क्रम में लगाओ।'),
          items: [D.rauf.state, D.bhangra.state, D.lavani.state, D.kathakali.state],
          why: bi('Kashmir is farthest north; Kerala is in the far south.', 'कश्मीर सबसे उत्तर में; केरल सुदूर दक्षिण में।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch17-sort',
      kind: 'sort',
      title: bi('Sort the dances', 'नृत्य छाँटो'),
      rounds: [
        {
          prompt: bi('North and west, or south and east?', 'उत्तर-पश्चिम या दक्षिण-पूर्व?'),
          bins: [bi('North or west', 'उत्तर या पश्चिम'), bi('South or east', 'दक्षिण या पूर्व')],
          items: [item(D.bhangra.name, 0), item(D.garba.name, 0), item(D.ghoomar.name, 0), item(D.kathakali.name, 1), item(D.bihu.name, 1), item(D.yakshagana.name, 1)],
          why: bi('Punjab, Gujarat and Rajasthan; Kerala, Assam and Karnataka.', 'पंजाब, गुजरात, राजस्थान; केरल, असम, कर्नाटक।'),
        },
        {
          prompt: bi('Dance-drama with stories, or festival folk dance?', 'कथा वाला नृत्य-नाटक या त्योहार का लोक नृत्य?'),
          bins: [bi('Dance-drama', 'नृत्य-नाटक'), bi('Festival folk dance', 'लोक नृत्य')],
          items: [item(D.kathakali.name, 0), item(D.yakshagana.name, 0), item(D.chhau.name, 0), item(D.bihu.name, 1), item(D.garba.name, 1), item(D.bhangra.name, 1)],
          why: bi('Kathakali, Yakshagana and Chhau act out stories; the others celebrate festivals.', 'कथकली, यक्षगान, छऊ कथा दिखाते हैं; बाकी त्योहार मनाते हैं।'),
        },
        {
          prompt: bi('Is it worn or held?', 'पहना जाता है या पकड़ा/बजाया?'),
          bins: [bi('Worn', 'पहना'), bi('Held or played', 'पकड़ा या बजाया')],
          items: [item(bi('Turban', 'पगड़ी'), 0), item(bi('Ghagra', 'घाघरा'), 0), item(bi('Ankle bells', 'घुँघरू'), 0), item(bi('Dhol drum', 'ढोल'), 1), item(bi('Pepa horn', 'पेपा'), 1), item(bi('Pot lamp', 'दीप-घड़ा'), 1)],
          why: bi('Costumes are worn; instruments and lamps are held or played.', 'पोशाक पहनी जाती है; वाद्य और दीपक पकड़े या बजाए जाते हैं।'),
        },
        {
          prompt: bi('Seen in a dance, or not?', 'नृत्य में दिखता है या नहीं?'),
          bins: [bi('Part of a dance', 'नृत्य का भाग'), bi('Not part of it', 'भाग नहीं')],
          items: [item(bi('Hand gestures', 'हस्त-मुद्राएँ'), 0), item(bi('Costume', 'वेशभूषा'), 0), item(bi('Steps on the beat', 'मात्रा पर कदम'), 0), item(bi('A homework sheet', 'गृहकार्य पत्र'), 1), item(bi('A bus ticket', 'बस का टिकट'), 1)],
          why: bi('Gestures, costume and steps make a dance.', 'मुद्राएँ, वेशभूषा और कदम नृत्य बनाते हैं।'),
        },
        {
          prompt: bi('How do we keep the beat in the group dance?', 'समूह नृत्य में मात्रा कैसे पकड़ें?'),
          bins: [bi('Watch', 'देखकर'), bi('Feel', 'महसूस करके')],
          items: [item(bi('A leader’s hand', 'नायक का हाथ'), 0), item(bi('Friends’ steps', 'दोस्तों के कदम'), 0), item(bi('Counting on fingers', 'उँगलियों पर गिनती'), 0), item(bi('Drum through the floor', 'फ़र्श से ढोल'), 1), item(bi('A hand on the drum', 'ढोल पर हाथ'), 1)],
          why: bi('The beat can come through the eyes or the body.', 'मात्रा आँखों या शरीर से आ सकती है।'),
        },
      ],
    },
    {
      id: 'c5-arts-ch17-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        { sentence: bi('Garba is danced for the nine nights of ___.', 'गरबा ___ की नौ रातों में होता है।'), ...choose(bi('Navratri', 'नवरात्रि'), [bi('Onam', 'ओणम'), bi('Bihu', 'बिहू')], 0), why: bi('Garba belongs to Navratri in Gujarat.', 'गरबा गुजरात में नवरात्रि का नृत्य है।') },
        { sentence: bi('Kathakali comes from ___.', 'कथकली ___ से है।'), ...choose(D.kathakali.state, [D.bihu.state, D.bhangra.state], 1), why: bi('Kathakali is the dance-drama of Kerala.', 'कथकली केरल का नृत्य-नाटक है।') },
        { sentence: bi('Ghoomar dancers ___ so their skirts flare out.', 'घूमर नर्तकियाँ ___ हैं ताकि घाघरा फैले।'), ...choose(bi('spin', 'घूमती'), [bi('sit', 'बैठती'), bi('sleep', 'सोती')], 2), why: bi('Ghoomar means turning round and round.', 'घूमर यानी गोल-गोल घूमना।') },
        { sentence: bi('Some Chhau styles use painted ___.', 'छऊ की कुछ शैलियों में रंगे ___ होते हैं।'), ...choose(bi('masks', 'मुखौटे'), [bi('pots', 'घड़े'), bi('kites', 'पतंग')], 0), why: bi('The masks show the story’s characters.', 'मुखौटे कथा के पात्र दिखाते हैं।') },
        { sentence: bi(`${VANDE.en} honours our ___.`, `${VANDE.hi} हमारी ___ का सम्मान करता है।`), ...choose(bi('motherland', 'मातृभूमि'), [bi('school', 'पाठशाला'), bi('team', 'टीम')], 1), why: bi('It bows to India as a mother.', 'यह भारत को माँ मानकर नमन करता है।') },
        { sentence: bi('Bihu welcomes the new year in ___.', 'बिहू ___ में नए साल का स्वागत करता है।'), ...choose(D.bihu.state, [D.garba.state, D.ghoomar.state], 2), why: bi('Bihu is danced in Assam in spring.', 'बिहू असम में वसंत में होता है।') },
      ],
    },
  ],
};
