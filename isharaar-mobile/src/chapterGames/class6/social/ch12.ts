/**
 * Chapter games for Class 6 Social Science, chapter 12: Grassroots Democracy – Part 3: Local Government in Urban Areas (आधारभूत लोकतंत्र — भाग 3: नगरीय क्षेत्रों में स्थानीय सरकार).
 * Guide: docs/chapter-games-authoring.md. Game ids start with `social-ch12-`.
 * Test: __tests__/chapterGames/class6/social/ch12.test.ts.
 *
 * Every answer follows the Hindi book (Class_6_Books/SST/fhes112.pdf). Quiz pictures use the civics
 * helpers shared by chapters 10 to 12 (`lineart/gen/social/ch10-civics.ts`).
 */
import { bi, picture } from '@/chapterGames/build';
import type { ChapterGames } from '@/chapterGames/types';
import { front } from '@/lineart/gen/figures';
import { G, arrow, box, iconLabel, label } from '@/lineart/gen/social/ch10-civics';

export const CHAPTER_12_GAMES: ChapterGames = {
  klass: 6,
  subject: 'social',
  chapter: 12,
  topicId: 'class6.social.12',
  games: [
    {
      id: 'social-ch12-city-quiz',
      kind: 'quiz',
      title: bi('City government quiz', 'नगर शासन: प्रश्नोत्तरी'),
      intro: bi('Look at each question. Choose one answer.', 'हर प्रश्न देखो। एक उत्तर चुनो।'),
      rounds: [
        {
          question: bi('What is local government in a city called?', 'नगर में स्थानीय सरकार को क्या कहते हैं?'),
          options: [bi('Urban local body', 'नगरीय स्थानीय निकाय'), bi('Gram Sabha', 'ग्राम सभा'), bi('High Court', 'उच्च न्यायालय')],
          answer: 0,
          why: bi('Local government structures in cities are urban local bodies.', 'नगरों में स्थानीय सरकार की संरचनाएँ नगरीय स्थानीय निकाय हैं।'),
          scene: picture(d => {
            iconLabel(d, G.city, [160, 100], 50, bi('City', 'नगर'), { at: 0 });
          }),
        },
        {
          question: bi('What is a small unit of a city called?', 'नगर की छोटी इकाई को क्या कहते हैं?'),
          options: [bi('Ward', 'वार्ड'), bi('Village', 'गाँव'), bi('Block', 'खंड')],
          answer: 0,
          why: bi('Cities and towns are divided into wards.', 'नगरों और कस्बों को वार्डों में बाँटा जाता है।'),
          scene: picture(d => {
            d.rect([60, 50], [260, 190], { role: 'ink', stroke: 3, at: 0 });
            d.line([160, 50], [160, 190], { role: 'ink', stroke: 2, at: 0.4 });
            d.line([60, 120], [260, 120], { role: 'ink', stroke: 2, at: 0.6 });
          }),
        },
        {
          question: bi('Which body is at the top in a city of more than 10 lakh people?', '10 लाख से अधिक जनसंख्या वाले नगर में सर्वोच्च संस्था कौन-सी है?'),
          options: [bi('Municipal Corporation', 'नगर निगम'), bi('Nagar Panchayat', 'नगर पंचायत'), bi('Ward committee', 'वार्ड समिति')],
          answer: 0,
          why: bi('Only cities above 10 lakh have a Municipal Corporation at the top.', '10 लाख से अधिक के नगरों में ही नगर निगम सर्वोच्च होता है।'),
        },
        {
          question: bi('Which body is at the top in a town with fewer than 1 lakh people?', '1 लाख से कम जनसंख्या वाले कस्बे में सर्वोच्च संस्था कौन-सी है?'),
          options: [bi('Nagar Panchayat', 'नगर पंचायत'), bi('Municipal Corporation', 'नगर निगम'), bi('Nagarpalika', 'नगरपालिका')],
          answer: 0,
          why: bi('Towns under 1 lakh have a Nagar Panchayat.', '1 लाख से कम के नगरों और कस्बों में नगर पंचायत होती है।'),
        },
        {
          question: bi('Ward committees help with which activity?', 'वार्ड समितियाँ किस गतिविधि में सहायता करती हैं?'),
          options: [bi('Health camps', 'स्वास्थ्य शिविर'), bi('Making national laws', 'राष्ट्रीय कानून बनाना'), bi('Running the army', 'सेना चलाना')],
          answer: 0,
          why: bi('They help with health camps and campaigns against single-use plastic.', 'वे स्वास्थ्य शिविर और एकल उपयोग प्लास्टिक के विरुद्ध अभियान में सहायता करती हैं।'),
          scene: picture(d => {
            iconLabel(d, G.hospital, [160, 100], 46, bi('Camp', 'शिविर'), { at: 0 });
          }),
        },
        {
          question: bi('Children see a water pipe leaking in the lane. What helps most?', 'गली में पानी का पाइप रिस रहा है। सबसे अच्छी मदद क्या है?'),
          options: [bi('Report it at once', 'तुरंत सूचना देना'), bi('Wait and watch', 'प्रतीक्षा करना'), bi('Ignore it', 'अनदेखा करना')],
          answer: 0,
          why: bi('A quick report stops precious water from being wasted.', 'शीघ्र सूचना से बहुमूल्य जल व्यर्थ नहीं जाता।'),
          scene: picture(d => {
            iconLabel(d, G.pipe, [80, 100], 36, bi('Leak', 'रिसाव'), { at: 0 });
            arrow(d, [130, 100], [190, 100], { at: 1 });
            iconLabel(d, G.office, [240, 100], 36, bi('Report', 'सूचना'), { at: 1.4 });
          }),
        },
      ],
    },
    {
      id: 'social-ch12-true-false',
      kind: 'true_false',
      title: bi('True or false: city bodies', 'सही या गलत: नगर निकाय'),
      rounds: [
        {
          statement: bi('The Madras Corporation is the oldest municipal corporation in India.', 'मद्रास कॉरपोरेशन भारत का सबसे प्राचीन नगर निगम है।'),
          isTrue: true,
          why: bi('It was set up in 1688.', 'यह 1688 में स्थापित हुआ।'),
        },
        {
          statement: bi('Urban local bodies work only under a higher authority for every matter.', 'नगरीय स्थानीय निकाय हर बात में किसी उच्च प्राधिकरण के अधीन ही कार्य करते हैं।'),
          isTrue: false,
          why: bi('They have the freedom to manage their own area and problems.', 'उन्हें अपने क्षेत्र और समस्याओं के प्रबंधन की स्वायत्तता होती है।'),
        },
        {
          statement: bi('Members of urban local bodies are elected by the citizens.', 'नगरीय स्थानीय निकायों के सदस्य नागरिकों द्वारा निर्वाचित होते हैं।'),
          isTrue: true,
          why: bi('Elected members represent the local citizens.', 'निर्वाचित सदस्य स्थानीय नागरिकों का प्रतिनिधित्व करते हैं।'),
        },
        {
          statement: bi('Citizens have no duty to help urban local bodies.', 'नगरीय निकायों की सहायता करना नागरिकों का कर्तव्य नहीं है।'),
          isTrue: false,
          why: bi('Citizens must care for their area. It is a participatory democracy.', 'नागरिकों को अपने क्षेत्र की देखभाल करनी चाहिए। यह सहभागी लोकतंत्र है।'),
        },
        {
          statement: bi('Indore has been named the cleanest city for seven years in a row.', 'इंदौर को लगातार सात वर्षों से सबसे स्वच्छ नगर घोषित किया गया है।'),
          isTrue: true,
          why: bi('The book says this under the Swachh Survekshan scheme.', 'पुस्तक के अनुसार यह स्वच्छ सर्वेक्षण योजना के अंतर्गत हुआ।'),
        },
        {
          statement: bi('A city has fewer kinds of communities than a village.', 'नगर में गाँव से कम प्रकार के समुदाय होते हैं।'),
          isTrue: false,
          why: bi('Cities are more complex and varied.', 'नगर अधिक जटिल और विविध होते हैं।'),
        },
      ],
    },
    {
      id: 'social-ch12-match',
      kind: 'match',
      title: bi('Match the body', 'संस्था से जोड़ी मिलाओ'),
      rounds: [
        {
          prompt: bi('Match the population with the body.', 'जनसंख्या को संस्था से जोड़ो।'),
          pairs: [
            { left: bi('More than 10 lakh', '10 लाख से अधिक'), right: bi('Municipal Corporation', 'नगर निगम') },
            { left: bi('1 to 10 lakh', '1 से 10 लाख'), right: bi('Nagarpalika', 'नगरपालिका') },
            { left: bi('Less than 1 lakh', '1 लाख से कम'), right: bi('Nagar Panchayat', 'नगर पंचायत') },
          ],
          why: bi('The body depends on the number of people.', 'संस्था जनसंख्या पर निर्भर करती है।'),
        },
        {
          prompt: bi('Match the rural body with the urban body.', 'ग्रामीण संस्था को उसकी नगरीय जोड़ी से मिलाओ।'),
          pairs: [
            { left: bi('Gram Sabha', 'ग्राम सभा'), right: bi('People of the ward', 'वार्ड के लोग') },
            { left: bi('Gram Panchayat', 'ग्राम पंचायत'), right: bi('Ward committee', 'वार्ड समिति') },
            { left: bi('Zila Panchayat', 'जिला पंचायत'), right: bi('Municipal Corporation', 'नगर निगम') },
          ],
          why: bi('Figure 12.2 shows these levels side by side.', 'चित्र 12.2 में ये स्तर साथ-साथ दिखाए गए हैं।'),
        },
        {
          prompt: bi('Match the year with the event.', 'वर्ष को घटना से जोड़ो।'),
          pairs: [
            { left: bi('1688', '1688'), right: bi('Madras Corporation set up', 'मद्रास कॉरपोरेशन की स्थापना') },
            { left: bi('1792', '1792'), right: bi('Power to levy local taxes', 'स्थानीय कर लगाने की शक्ति') },
            { left: bi('1865', '1865'), right: bi('Bombay Municipal Corporation', 'बॉम्बे म्यूनिसिपल कॉरपोरेशन') },
          ],
          why: bi('These years are given in the chapter.', 'ये वर्ष अध्याय में दिए गए हैं।'),
        },
        {
          prompt: bi('Match the Indore service with its kind.', 'इंदौर की सेवा को उसके प्रकार से जोड़ो।'),
          pairs: [
            { left: bi('Fire services', 'अग्निशमन सेवाएँ'), right: bi('Safety', 'सुरक्षा') },
            { left: bi('Marriage certificate', 'विवाह प्रमाणपत्र'), right: bi('Records', 'अभिलेख') },
            { left: bi('Water tanker', 'जल टैंकर'), right: bi('Water supply', 'जल आपूर्ति') },
            { left: bi('Ambulance', 'एंबुलेंस'), right: bi('Health', 'स्वास्थ्य') },
          ],
          why: bi('Indore Municipal Corporation gives all of these services.', 'इंदौर नगर निगम ये सभी सेवाएँ देता है।'),
        },
        {
          prompt: bi('Match the new name with the old name.', 'नए नाम को पुराने नाम से जोड़ो।'),
          pairs: [
            { left: bi('Greater Chennai Corporation', 'ग्रेटर चेन्नई कॉरपोरेशन'), right: bi('Madras Corporation', 'मद्रास कॉरपोरेशन') },
            { left: bi('Brihanmumbai Corporation', 'बृहन्मुंबई कॉरपोरेशन'), right: bi('Bombay Corporation', 'बॉम्बे कॉरपोरेशन') },
            { left: bi('Nagarpalika', 'नगरपालिका'), right: bi('Municipal Council', 'म्यूनिसिपल काउंसिल') },
          ],
          why: bi('The chapter gives these names.', 'अध्याय में ये नाम दिए गए हैं।'),
        },
      ],
    },
    {
      id: 'social-ch12-sort',
      kind: 'sort',
      title: bi('Whose duty?', 'किसका कार्य?'),
      rounds: [
        {
          prompt: bi('Sort the work.', 'कार्यों को बाँटो।'),
          bins: [bi('Urban local body', 'नगरीय निकाय'), bi('Citizens', 'नागरिक')],
          items: [
            { text: bi('Collect the waste', 'कूड़ा एकत्र करना'), bin: 0 },
            { text: bi('Mend roads', 'सड़कें बनाना'), bin: 0 },
            { text: bi('Separate waste as told', 'निर्देश के अनुसार कूड़ा अलग करना'), bin: 1 },
            { text: bi('Report a leak', 'रिसाव की सूचना देना'), bin: 1 },
          ],
          why: bi('Both must do their part in a participatory democracy.', 'सहभागी लोकतंत्र में दोनों को अपना भाग निभाना है।'),
        },
        {
          prompt: bi('Sort the bodies by place.', 'संस्थाओं को स्थान के अनुसार बाँटो।'),
          bins: [bi('Rural', 'ग्रामीण'), bi('Urban', 'नगरीय')],
          items: [
            { text: bi('Gram Panchayat', 'ग्राम पंचायत'), bin: 0 },
            { text: bi('Panchayat Samiti', 'पंचायत समिति'), bin: 0 },
            { text: bi('Municipal Corporation', 'नगर निगम'), bin: 1 },
            { text: bi('Ward committee', 'वार्ड समिति'), bin: 1 },
          ],
          why: bi('Figure 12.2 shows rural bodies on the left and urban on the right.', 'चित्र 12.2 में ग्रामीण संस्थाएँ बाएँ और नगरीय दाएँ हैं।'),
        },
        {
          prompt: bi('Is it a service or a payment?', 'यह सेवा है या भुगतान?'),
          bins: [bi('Service', 'सेवा'), bi('Payment', 'भुगतान')],
          items: [
            { text: bi('Fire services', 'अग्निशमन सेवा'), bin: 0 },
            { text: bi('Ambulance', 'एंबुलेंस'), bin: 0 },
            { text: bi('Property tax', 'संपत्ति कर'), bin: 1 },
            { text: bi('Water charge', 'जल शुल्क'), bin: 1 },
          ],
          why: bi('Some services need a payment.', 'कुछ सेवाओं के लिए भुगतान करना पड़ता है।'),
        },
        {
          prompt: bi('Village or city?', 'गाँव या नगर?'),
          bins: [bi('Village', 'गाँव'), bi('City', 'नगर')],
          items: [
            { text: bi('Everyone knows each other', 'सब एक-दूसरे को जानते हैं'), bin: 0 },
            { text: bi('Calm surroundings', 'शांत वातावरण'), bin: 0 },
            { text: bi('Tall buildings', 'ऊँचे भवन'), bin: 1 },
            { text: bi('Busy and crowded', 'व्यस्त और भीड़-भाड़ वाला'), bin: 1 },
          ],
          why: bi('This is how Anita and Sameer describe them.', 'अनीता और समीर ने ऐसा बताया।'),
        },
        {
          prompt: bi('Sort the cities by their top body.', 'नगरों को उनकी सर्वोच्च संस्था से बाँटो।'),
          bins: [bi('Municipal Corporation', 'नगर निगम'), bi('Nagar Panchayat', 'नगर पंचायत')],
          items: [
            { text: bi('City of 20 lakh', '20 लाख का नगर'), bin: 0 },
            { text: bi('City of 15 lakh', '15 लाख का नगर'), bin: 0 },
            { text: bi('Town of 50,000', '50,000 का कस्बा'), bin: 1 },
            { text: bi('Town of 80,000', '80,000 का कस्बा'), bin: 1 },
          ],
          why: bi('Above 10 lakh: corporation. Below 1 lakh: Nagar Panchayat.', '10 लाख से अधिक: नगर निगम। 1 लाख से कम: नगर पंचायत।'),
        },
      ],
    },
    {
      id: 'social-ch12-order',
      kind: 'order',
      title: bi('Put in order', 'क्रम में लगाओ'),
      rounds: [
        {
          prompt: bi('Put the events from the earliest to the latest.', 'घटनाओं को पुरानी से नई के क्रम में लगाओ।'),
          items: [bi('1688: Madras Corporation', '1688: मद्रास कॉरपोरेशन'), bi('1792: Act gives tax power', '1792: कर लगाने की शक्ति'), bi('1865: Bombay Corporation', '1865: बॉम्बे कॉरपोरेशन')],
          why: bi('1688, then 1792, then 1865.', 'पहले 1688, फिर 1792, फिर 1865।'),
        },
        {
          prompt: bi('Put the bodies from the smallest to the biggest city.', 'संस्थाओं को छोटे से बड़े नगर के क्रम में लगाओ।'),
          items: [bi('Nagar Panchayat', 'नगर पंचायत'), bi('Nagarpalika', 'नगरपालिका'), bi('Municipal Corporation', 'नगर निगम')],
          why: bi('Under 1 lakh, 1 to 10 lakh, over 10 lakh.', '1 लाख से कम, 1 से 10 लाख, 10 लाख से अधिक।'),
        },
        {
          prompt: bi('Put the levels from the top to the base of the pyramid.', 'पिरामिड के स्तरों को ऊपर से आधार की ओर लगाओ।'),
          items: [bi('Union government', 'संघ सरकार'), bi('State government', 'राज्य सरकार'), bi('Local government', 'स्थानीय सरकार')],
          why: bi('The local level is the base, close to the people.', 'स्थानीय स्तर आधार है, जनता के निकट।'),
        },
        {
          prompt: bi('A leak is found. Put the steps in order.', 'रिसाव मिला। चरण क्रम में लगाओ।'),
          items: [bi('Child sees the leak', 'बच्चा रिसाव देखता है'), bi('Child tells the officials', 'बच्चा अधिकारियों को बताता है'), bi('The leak is mended', 'रिसाव ठीक होता है'), bi('Water is saved', 'जल बच जाता है')],
          why: bi('Quick reports stop water from being wasted.', 'शीघ्र सूचना से जल का अपव्यय रुकता है।'),
        },
        {
          prompt: bi('Put the places from the smallest to the largest unit.', 'इकाइयों को छोटी से बड़ी के क्रम में लगाओ।'),
          items: [bi('Ward', 'वार्ड'), bi('Town', 'कस्बा'), bi('Big city', 'महानगर')],
          why: bi('A town is divided into wards.', 'कस्बे को वार्डों में बाँटा जाता है।'),
        },
      ],
    },
    {
      id: 'social-ch12-fill',
      kind: 'fill_blank',
      title: bi('Fill in the blank', 'खाली जगह भरो'),
      rounds: [
        {
          sentence: bi('A city is divided into small units called ___.', 'नगर को छोटी इकाइयों में बाँटा जाता है, जिन्हें ___ कहते हैं।'),
          options: [bi('wards', 'वार्ड'), bi('blocks', 'खंड'), bi('tiers', 'स्तर')],
          answer: 0,
          why: bi('Each small unit of a city is a ward.', 'नगर की हर छोटी इकाई वार्ड है।'),
        },
        {
          sentence: bi('A city with 1 to 10 lakh people has a ___.', '1 से 10 लाख जनसंख्या वाले नगर में ___ होती है।'),
          options: [bi('Nagarpalika', 'नगरपालिका'), bi('Gram Panchayat', 'ग्राम पंचायत'), bi('Zila Parishad', 'जिला परिषद')],
          answer: 0,
          why: bi('It is also called a Municipal Council.', 'इसे म्यूनिसिपल काउंसिल भी कहते हैं।'),
        },
        {
          sentence: bi('The Madras Corporation was set up in ___.', 'मद्रास कॉरपोरेशन ___ में स्थापित हुआ।'),
          options: [bi('1688', '1688'), bi('1865', '1865'), bi('1949', '1949')],
          answer: 0,
          why: bi('It is the oldest municipal corporation.', 'यह सबसे प्राचीन नगर निगम है।'),
        },
        {
          sentence: bi('Indore was named the ___ city in India.', 'इंदौर को भारत का सबसे ___ नगर घोषित किया गया।'),
          options: [bi('cleanest', 'स्वच्छ'), bi('biggest', 'बड़ा'), bi('oldest', 'प्राचीन')],
          answer: 0,
          why: bi('It won the Swachh Survekshan award.', 'इसे स्वच्छ सर्वेक्षण का पुरस्कार मिला।'),
        },
        {
          sentence: bi('Citizens help by ___ their waste as told.', 'नागरिक निर्देश के अनुसार कूड़ा ___ करके सहायता करते हैं।'),
          options: [bi('separating', 'अलग'), bi('mixing', 'मिश्रित'), bi('wasting', 'नष्ट')],
          answer: 0,
          why: bi('Separated waste is easier to collect.', 'अलग किया कूड़ा एकत्र करना आसान होता है।'),
        },
      ],
    },
    {
      id: 'social-ch12-ward-quiz',
      kind: 'quiz',
      title: bi('Who does what?', 'कौन क्या करता है?'),
      rounds: [
        {
          question: bi('Who tells officials about a broken road in a ward?', 'वार्ड में टूटी सड़क की सूचना अधिकारियों को कौन देती है?'),
          options: [bi('Ward committee', 'वार्ड समिति'), bi('Parliament', 'संसद'), bi('Zila Parishad', 'जिला परिषद')],
          answer: 0,
          why: bi('Ward committees tell the officials about such problems.', 'वार्ड समितियाँ ऐसी समस्याओं की सूचना अधिकारियों को देती हैं।'),
        },
        {
          question: bi('Which body collects local taxes and fines in a city?', 'नगर में स्थानीय कर और अर्थदंड कौन लेता है?'),
          options: [bi('Urban local body', 'नगरीय स्थानीय निकाय'), bi('Gram Sabha', 'ग्राम सभा'), bi('Army', 'सेना')],
          answer: 0,
          why: bi('Collecting local taxes and fines is one of its duties.', 'स्थानीय कर और अर्थदंड लेना इसके कार्यों में है।'),
        },
        {
          question: bi('After a house fell in the rain, who helped clear the rubble?', 'वर्षा में मकान ढहने पर मलबा हटाने में किसने सहायता की?'),
          options: [bi('Neighbours together', 'पड़ोसी मिलकर'), bi('Nobody', 'कोई नहीं'), bi('Only the army', 'केवल सेना')],
          answer: 0,
          why: bi('Dozens of people came together. There is community spirit in cities too.', 'दर्जनों लोग एकजुट हुए। नगर में भी सामुदायिक भावना है।'),
          scene: picture(d => {
            front(d, { at: [70, 196], pose: 'armsUp', look: 'adult', height: 100 });
            front(d, { at: [160, 196], pose: 'armsUp', look: 'woman', height: 100, start: 0.3 });
            front(d, { at: [250, 196], pose: 'armsUp', look: 'boy', height: 90, start: 0.6 });
            label(d, [160, 50], bi('Together', 'मिलकर'), { size: 18, at: 1.2, role: 'primary' });
          }),
        },
        {
          question: bi('How is an urban body like a Gram Panchayat?', 'नगरीय निकाय ग्राम पंचायत जैसा कैसे है?'),
          options: [bi('Both have elected members', 'दोनों के सदस्य निर्वाचित होते हैं'), bi('Both are in villages', 'दोनों गाँव में हैं'), bi('Both are courts', 'दोनों न्यायालय हैं')],
          answer: 0,
          why: bi('The basic idea of elected representatives is the same.', 'निर्वाचित प्रतिनिधियों का मूल विचार वही है।'),
          scene: picture(d => {
            box(d, [80, 100], 110, 44, bi('Gram Panchayat', 'ग्राम पंचायत'), { at: 0, size: 14 });
            box(d, [240, 100], 110, 44, bi('Urban body', 'नगरीय निकाय'), { at: 0.6, size: 14 });
          }),
        },
        {
          question: bi('Whom should a school invite to learn about city government?', 'नगर शासन को जानने के लिए विद्यालय में किसे बुलाना चाहिए?'),
          options: [bi('A member of the urban local body', 'नगरीय निकाय के सदस्य को'), bi('A film star', 'एक फ़िल्मी सितारे को'), bi('A cricket coach', 'क्रिकेट प्रशिक्षक को')],
          answer: 0,
          why: bi('Discuss their role and duties with them.', 'उनकी भूमिका और उत्तरदायित्वों पर चर्चा करो।'),
        },
      ],
    },
  ],
};
