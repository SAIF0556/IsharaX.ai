/**
 * Chapter games for Class 6 Social Science, chapter 9: Family and Community (परिवार और समुदाय).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch9-`.
 * Test: __tests__/chapterGames/class6/social/ch9.test.ts.
 *
 * Every answer is from the Hindi book (Class_6_Books/SST/fhes109.pdf); numbers come from the lesson file's FACTS.
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front, thing } from '@/lineart/gen/figures';
import { label } from '@/lineart/gen/social/ch7-9-kit';
import { FACTS } from '@/lineart/lessons/social/ch9';

const both = (s: string) => bi(s, s);

export const CHAPTER_9_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 9,
  topicId: 'class6.social.9',
  games: [
    {
      id: 'social-ch9-family-quiz',
      kind: 'quiz',
      title: bi('Family and community quiz', 'परिवार और समुदाय: प्रश्नोत्तरी'),
      intro: bi('Choose one answer.', 'एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is the most basic and oldest unit of society?', 'समाज की सबसे मूलभूत और प्राचीन इकाई क्या है?'),
          options: [bi('The family', 'परिवार'), bi('The market', 'बाजार'), bi('The school', 'विद्यालय')],
          answer: 0,
          why: bi('The book calls the family the oldest unit of any society.', 'पुस्तक परिवार को किसी भी समाज की सबसे प्राचीन इकाई कहती है।'),
          scene: picture(d => {
            [110, 150, 190, 226].forEach((x, i) => front(d, { at: [x, 190], pose: 'stand', look: (['adult', 'woman', 'boy', 'girl'] as const)[i], height: i < 2 ? 70 : 50, start: 0.2 + i * 0.3 }));
          }),
        },
        {
          question: bi('In which family do many generations live together?', 'किस परिवार में अनेक पीढ़ियाँ साथ रहती हैं?'),
          options: [bi('Joint family', 'संयुक्त परिवार'), bi('Nuclear family', 'एकल परिवार')],
          answer: 0,
          why: bi('Grandparents, parents, uncles, aunts and cousins live together.', 'दादा-दादी, माता-पिता, चाचा-चाची और चचेरे भाई-बहन साथ रहते हैं।'),
        },
        {
          question: bi('What does "cooperation" mean?', '"सहयोग" का क्या अर्थ है?'),
          options: [bi('Working together', 'एक साथ काम करना'), bi('Working alone', 'अकेले काम करना'), bi('Resting', 'आराम करना')],
          answer: 0,
          why: bi('The book says cooperation means working together.', 'पुस्तक के अनुसार सहयोग का अर्थ है एक साथ काम करना।'),
        },
        {
          question: bi('Which festival was the family of Shalini preparing for?', 'शालिनी का परिवार किस त्योहार की तैयारी कर रहा था?'),
          options: [bi('Onam', 'ओणम'), bi('Holi', 'होली'), bi('Lohri', 'लोहड़ी')],
          answer: 0,
          why: bi('Shalini lives in Kerala; the family prepared for Onam.', 'शालिनी केरल में रहती है; परिवार ओणम की तैयारी में था।'),
        },
        {
          question: bi('In which state is Tenzing’s village?', 'तेनजिंग का गाँव किस राज्य में है?'),
          options: [bi('Meghalaya', 'मेघालय'), bi('Kerala', 'केरल'), bi('Gujarat', 'गुजरात')],
          answer: 0,
          why: bi('Tenzing lives in the hills of Meghalaya.', 'तेनजिंग मेघालय के पहाड़ों में रहता है।'),
        },
        {
          question: bi('What is the practice of working together to support someone in trouble, followed by the Bhil?', 'संकट में साथ देने के लिए मिलकर काम करने की भीलों की प्रथा क्या है?'),
          options: [bi('Halma', 'हलमा'), bi('Panchayat', 'पंचायत'), bi('Onam', 'ओणम')],
          answer: 0,
          why: bi('Halma is the Bhil practice of working together.', 'हलमा भीलों की मिलकर काम करने की प्रथा है।'),
          scene: picture(d => {
            thing(d, 'tree', { at: [110, 120], size: 34, start: 0.2 });
            thing(d, 'tree', { at: [210, 120], size: 34, start: 0.6 });
            label(d, [160, 200], bi('Bhil community, Jhabua', 'भील समुदाय, झाबुआ'), { size: 14, at: 1 });
          }),
        },
        {
          question: bi('How many children came to Kamal Parmar’s class?', 'कमल परमार की कक्षा में कितने बच्चे आने लगे?'),
          options: [both(String(FACTS.kamalChildren)), both('15'), both('1,500')],
          answer: 0,
          why: bi('The book says 150 children came regularly.', 'पुस्तक कहती है कि 150 बच्चे नियमित आने लगे।'),
        },
      ],
    },
    {
      id: 'social-ch9-true-false',
      kind: 'true_false',
      title: bi('True or false: family and community', 'सही या गलत: परिवार और समुदाय'),
      rounds: [
        { statement: bi('A nuclear family can be one parent and children.', 'एकल परिवार में केवल माता या पिता और बच्चे भी हो सकते हैं।'), isTrue: true, why: bi('The book says it is sometimes only one parent and the children.', 'पुस्तक कहती है कि कई बार यह माता या पिता और बच्चों तक सीमित होता है।') },
        { statement: bi('Hindi has very few words for relatives.', 'हिंदी में रिश्तेदारों के लिए बहुत कम शब्द हैं।'), isTrue: false, why: bi('Hindi has many: bua, tau, chacha, mausi, nana and more.', 'हिंदी में बहुत हैं: बुआ, ताऊ, चाचा, मौसी, नाना आदि।') },
        { statement: bi('Most Indian languages have one word for "cousin".', 'अधिकांश भारतीय भाषाओं में "कजिन" के लिए एक शब्द है।'), isTrue: false, why: bi('Cousins are simply brother and sister.', 'कजिन केवल भाई और बहन कहलाते हैं।') },
        { statement: bi('The family is also a school of values.', 'परिवार मूल्यों का विद्यालय भी है।'), isTrue: true, why: bi('Children learn non-violence, giving, service and sacrifice.', 'बच्चे अहिंसा, दान, सेवा और त्याग सीखते हैं।') },
        { statement: bi('Shalini got silk clothes for Onam.', 'शालिनी को ओणम पर रेशमी कपड़े मिले।'), isTrue: false, why: bi('She got plain cotton clothes, so everyone could have new ones.', 'उसे सादे सूती कपड़े मिले, ताकि सबको नए कपड़े मिल सकें।') },
        { statement: bi('Tenzing’s father helps with work at home.', 'तेनजिंग के पिता घर के कामों में हाथ बँटाते हैं।'), isTrue: true, why: bi('He cleans, tends the garden and sometimes cooks.', 'वे सफाई करते हैं, बगीचा सँभालते हैं और कभी खाना पकाते हैं।') },
        { statement: bi('The Bhil were paid for planting trees under halma.', 'हलमा में पेड़ लगाने के लिए भीलों को पारिश्रमिक मिला।'), isTrue: false, why: bi('They were not paid; it was their duty.', 'उन्हें पारिश्रमिक नहीं मिला; यह उनका कर्तव्य था।') },
        { statement: bi('Communities depend on each other.', 'समुदाय एक-दूसरे पर निर्भर होते हैं।'), isTrue: true, why: bi('For example, residents depend on traders and city workers.', 'जैसे निवासी व्यापारियों और नगर निगम के कामगारों पर निर्भर हैं।') },
      ],
    },
    {
      id: 'social-ch9-match',
      kind: 'match',
      title: bi('Match the pairs', 'जोड़े मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the person with the story.', 'व्यक्ति को कहानी से मिलाओ।'),
          pairs: [
            { left: bi('Shalini', 'शालिनी'), right: bi('Kerala, Onam', 'केरल, ओणम') },
            { left: bi('Tenzing', 'तेनजिंग'), right: bi('Meghalaya hills', 'मेघालय के पहाड़') },
            { left: bi('Kamal Parmar', 'कमल परमार'), right: bi('Ahmedabad', 'अहमदाबाद') },
          ],
          why: bi('Each story comes from a different place.', 'हर कहानी अलग स्थान की है।'),
        },
        {
          prompt: bi('Match the family member with the word.', 'पारिवारिक सदस्य को शब्द से मिलाओ।'),
          pairs: [
            { left: bi('Father’s brother', 'पिता का भाई'), right: bi('Chacha', 'चाचा') },
            { left: bi('Mother’s mother', 'माँ की माँ'), right: bi('Nani', 'नानी') },
            { left: bi('Mother’s father', 'माँ के पिता'), right: bi('Nana', 'नाना') },
          ],
          why: bi('These are Hindi names for relatives.', 'ये रिश्तों के हिंदी नाम हैं।'),
        },
        {
          prompt: bi('Match the value with its meaning.', 'मूल्य को उसके अर्थ से मिलाओ।'),
          pairs: [
            { left: bi('Cooperation', 'सहयोग'), right: bi('Working together', 'एक साथ काम करना') },
            { left: bi('Community', 'समुदाय'), right: bi('Linked group of people', 'जुड़े लोगों का समूह') },
            { left: bi('Halma', 'हलमा'), right: bi('Help in a crisis', 'संकट में सहायता') },
          ],
          why: bi('These are the chapter’s key words.', 'ये अध्याय के मुख्य शब्द हैं।'),
        },
        {
          prompt: bi('Match the community with its example.', 'समुदाय को उसके उदाहरण से मिलाओ।'),
          pairs: [
            { left: bi('School', 'विद्यालय'), right: bi('Sports, NCC, drama', 'खेल, एनसीसी, नाटक') },
            { left: bi('City', 'नगर'), right: bi('Residents’ association', 'आवासीय कल्याण समिति') },
            { left: bi('Village', 'गाँव'), right: bi('Help in farm work', 'खेती में सहायता') },
          ],
          why: bi('Communities are found in many places.', 'समुदाय अनेक स्थानों पर होते हैं।'),
        },
        {
          prompt: bi('Match the helper with the work.', 'सहायक को उसके काम से मिलाओ।'),
          pairs: [
            { left: bi('Traders', 'व्यापारी'), right: bi('Groceries', 'किराना') },
            { left: bi('City workers', 'नगर निगम के कामगार'), right: bi('Removing rubbish', 'कूड़े का निपटान') },
            { left: bi('Tenzing’s grandfather', 'तेनजिंग के दादा'), right: bi('Social work in the colony', 'कॉलोनी में सामाजिक कार्य') },
          ],
          why: bi('Each one helps others through their work.', 'हर कोई अपने काम से दूसरों की सहायता करता है।'),
        },
      ],
    },
    {
      id: 'social-ch9-sort',
      kind: 'sort',
      title: bi('Family or community?', 'परिवार या समुदाय?'),
      rounds: [
        {
          prompt: bi('Sort the examples.', 'उदाहरणों को बाँटो।'),
          bins: [bi('Family', 'परिवार'), bi('Community', 'समुदाय')],
          items: [
            { text: bi('Grandparents and parents at home', 'घर में दादा-दादी और माता-पिता'), bin: 0 },
            { text: bi('Brothers and sisters', 'भाई-बहन'), bin: 0 },
            { text: bi('Fair or festival of the village', 'गाँव का मेला या त्योहार'), bin: 1 },
            { text: bi('Residents’ association', 'आवासीय कल्याण समिति'), bin: 1 },
          ],
          why: bi('A family lives at home; a community is a wider group.', 'परिवार घर में रहता है; समुदाय बड़ा समूह है।'),
        },
        {
          prompt: bi('Sort the kinds of family.', 'परिवार के प्रकारों को बाँटो।'),
          bins: [bi('Joint family', 'संयुक्त परिवार'), bi('Nuclear family', 'एकल परिवार')],
          items: [
            { text: bi('Grandparents, parents, cousins', 'दादा-दादी, माता-पिता, चचेरे भाई-बहन'), bin: 0 },
            { text: bi('Uncles and aunts together', 'चाचा-चाची साथ'), bin: 0 },
            { text: bi('A couple and their children', 'दंपत्ति और उनके बच्चे'), bin: 1 },
            { text: bi('One parent and children', 'एक अभिभावक और बच्चे'), bin: 1 },
          ],
          why: bi('A joint family has many generations; a nuclear family is small.', 'संयुक्त परिवार में अनेक पीढ़ियाँ होती हैं; एकल परिवार छोटा होता है।'),
        },
        {
          prompt: bi('Sort the values.', 'मूल्यों को बाँटो।'),
          bins: [bi('Learned in the family', 'परिवार में सीखते हैं'), bi('Shown in the community', 'समुदाय में दिखते हैं')],
          items: [
            { text: bi('Non-violence', 'अहिंसा'), bin: 0 },
            { text: bi('Sharing with relatives', 'रिश्तेदारों से साझा करना'), bin: 0 },
            { text: bi('Halma for the earth', 'धरती के लिए हलमा'), bin: 1 },
            { text: bi('Teaching street children', 'सड़क के बच्चों को पढ़ाना'), bin: 1 },
            { text: bi('Food for flood victims', 'बाढ़ पीड़ितों को भोजन'), bin: 1 },
          ],
          why: bi('Children learn values at home and show them with others.', 'बच्चे घर में मूल्य सीखते हैं और दूसरों के साथ दिखाते हैं।'),
        },
        {
          prompt: bi('Sort what each one does.', 'हर एक का काम बाँटो।'),
          bins: [bi('Shalini’s story', 'शालिनी की कहानी'), bi('Tenzing’s story', 'तेनजिंग की कहानी')],
          items: [
            { text: bi('Onam shopping for all', 'सबके लिए ओणम की खरीददारी'), bin: 0 },
            { text: bi('Plain cotton clothes', 'सादे सूती कपड़े'), bin: 0 },
            { text: bi('Father helps at home', 'पिता घर में सहायता करते हैं'), bin: 1 },
            { text: bi('Grandfather files a complaint', 'दादा शिकायत दर्ज करते हैं'), bin: 1 },
            { text: bi('Mother works in a cooperative', 'माँ सहकारी संगठन में काम करती हैं'), bin: 1 },
          ],
          why: bi('Each story shows family cooperation.', 'दोनों कहानियाँ परिवार का सहयोग दिखाती हैं।'),
        },
        {
          prompt: bi('Sort the communities.', 'समुदायों को बाँटो।'),
          bins: [bi('Village or tribal', 'ग्राम या जनजातीय'), bi('Town or city', 'नगर')],
          items: [
            { text: bi('Bhil community', 'भील समुदाय'), bin: 0 },
            { text: bi('Sharing water and pasture', 'पानी और चरागाह साझा करना'), bin: 0 },
            { text: bi('Residents’ welfare association', 'आवासीय कल्याण समिति'), bin: 1 },
            { text: bi('Rules for waste and pets', 'अपशिष्ट और पालतू पशुओं के नियम'), bin: 1 },
          ],
          why: bi('Communities work differently in villages and cities.', 'गाँवों और नगरों में समुदाय अलग तरह से काम करते हैं।'),
        },
      ],
    },
    {
      id: 'social-ch9-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A group of linked people is called a ___.', 'जुड़े हुए लोगों के समूह को ___ कहते हैं।'),
          options: [bi('community', 'समुदाय'), bi('market', 'बाजार'), bi('festival', 'त्योहार')],
          answer: 0,
          why: bi('Linked people form a community.', 'जुड़े लोग समुदाय बनाते हैं।'),
        },
        {
          sentence: bi('Parents are responsible for making their children happy and ___ people.', 'माता-पिता बच्चों को खुशहाल और ___ बनाने के लिए उत्तरदायी होते हैं।'),
          options: [bi('responsible', 'जिम्मेदार'), bi('lazy', 'आलसी')],
          answer: 0,
          why: bi('Parents help children grow into responsible members of society.', 'माता-पिता बच्चों को समाज के जिम्मेदार सदस्य बनाते हैं।'),
        },
        {
          sentence: bi('The Tamil language has different words for older and younger ___.', 'तमिल में बड़े और छोटे ___ के लिए अलग शब्द हैं।'),
          options: [bi('siblings', 'भाई-बहन'), bi('neighbours', 'पड़ोसियों'), bi('teachers', 'अध्यापकों')],
          answer: 0,
          why: bi('The book gives this as an example.', 'पुस्तक इसे उदाहरण के रूप में देती है।'),
        },
        {
          sentence: bi('Tenzing’s mother says to save money for sudden ___.', 'तेनजिंग की माँ अचानक आने वाले ___ के लिए बचत को कहती हैं।'),
          options: [bi('expenses', 'खर्चों'), bi('guests', 'मेहमानों'), bi('holidays', 'छुट्टियों')],
          answer: 0,
          why: bi('She wants savings for future costs.', 'वे भविष्य के खर्चों के लिए बचत चाहती हैं।'),
        },
        {
          sentence: bi('Kamal Parmar taught the children from 5.30 pm to ___ pm.', 'कमल परमार बच्चों को शाम 5.30 से रात ___ बजे तक पढ़ाते थे।'),
          options: [both(FACTS.kamalTo), both('7.30'), both('11.30')],
          answer: 0,
          why: bi('He taught every day from 5.30 to 9.30 in the evening.', 'वे हर शाम 5.30 से 9.30 बजे तक पढ़ाते थे।'),
        },
        {
          sentence: bi('Residents’ associations depend on ___ workers to remove rubbish.', 'आवासीय समितियाँ कूड़ा हटाने के लिए ___ के कामगारों पर निर्भर हैं।'),
          options: [bi('city', 'नगर निगम'), bi('farm', 'खेत'), bi('school', 'विद्यालय')],
          answer: 0,
          why: bi('City workers dispose of the rubbish.', 'नगर निगम के कामगार कूड़े का निपटान करते हैं।'),
        },
      ],
    },
    {
      id: 'social-ch9-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Shalini’s story: put in order.', 'शालिनी की कहानी: क्रम में लगाओ।'),
          items: [bi('Family prepares for Onam', 'परिवार ओणम की तैयारी करता है'), bi('Parents buy clothes for everyone', 'माता-पिता सबके लिए कपड़े खरीदते हैं'), bi('Shalini gets plain cotton clothes', 'शालिनी को सादे सूती कपड़े मिलते हैं'), bi('Achamma explains sharing', 'अच्चम्मा साझा करना समझाती हैं')],
          why: bi('First the shopping, then the lesson of sharing.', 'पहले खरीददारी, फिर साझा करने की सीख।'),
        },
        {
          prompt: bi('Kamal Parmar’s story: put in order.', 'कमल परमार की कहानी: क्रम में लगाओ।'),
          items: [bi('He sees children on the street', 'वे सड़क पर बच्चों को देखते हैं'), bi('He starts teaching them daily', 'वे उन्हें रोज पढ़ाने लगते हैं'), bi('150 children come regularly', '150 बच्चे नियमित आते हैं'), bi('Teachers and older students join', 'अध्यापक और बड़े विद्यार्थी जुड़ते हैं')],
          why: bi('The class grew step by step.', 'कक्षा धीरे-धीरे बड़ी होती गई।'),
        },
        {
          prompt: bi('From the smallest to the biggest group.', 'सबसे छोटे से बड़े समूह तक क्रम में लगाओ।'),
          items: [bi('One person', 'एक व्यक्ति'), bi('Family', 'परिवार'), bi('Community', 'समुदाय')],
          why: bi('A family is part of a community.', 'परिवार समुदाय का हिस्सा है।'),
        },
        {
          prompt: bi('Tenzing’s grandfather and the storm: put in order.', 'तेनजिंग के दादा और तूफान: क्रम में लगाओ।'),
          items: [bi('A storm damages a neighbour’s house', 'तूफान से पड़ोसी के घर को नुकसान'), bi('He collects money from families', 'वे परिवारों से धन एकत्र करते हैं'), bi('The money is given for repairs', 'मरम्मत के लिए धन दिया जाता है')],
          why: bi('He gathered help first, then gave it for repairs.', 'पहले उन्होंने सहायता जुटाई, फिर मरम्मत के लिए दी।'),
        },
        {
          prompt: bi('Halma: put in order.', 'हलमा: क्रम में लगाओ।'),
          items: [bi('Water crisis near Jhabua', 'झाबुआ के पास जल संकट'), bi('Bhil follow the halma custom', 'भील हलमा परंपरा निभाते हैं'), bi('Trees planted and ponds dug', 'पेड़ लगाए और तालाब खोदे'), bi('Padma Shri in 2019', '2019 में पद्मश्री')],
          why: bi('A crisis led to community work and later an honour.', 'संकट से सामुदायिक कार्य हुआ और बाद में सम्मान मिला।'),
        },
      ],
    },
  ],
};
