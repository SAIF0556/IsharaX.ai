/**
 * Class 6 Hindi, chapter 6: My Mother (मेरी माँ). Book: Class_6_Books/Hindi/fhml106.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `hindi-ch6-`. Test: __tests__/lineart/hindi/chapter6.test.ts.
 * The autobiography is retold in simple words; at most a line of the text is quoted. Every picture is drawn here.
 */
import { front, glyph, ground, person, thing } from '@/lineart/gen/figures';
import { BARS, SHEET, SWEET } from '@/lineart/gen/hindi/ch567-glyphs';
import { step, type Chapter, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

const c = (en: string, hi: string): Bi => ({ en, hi });

/** Facts the pictures use (from the author's note and the text). */
export const FACTS = { born: 1897, died: 1927, ageAtDeath: 30, motherMarriedAge: 11 } as const;

const who: Lesson = {
  id: 'hindi-ch6-bismil',
  section: 'author',
  title: c('Ramprasad Bismil', 'रामप्रसाद बिस्मिल'),
  steps: [
    step(
      'life',
      c(`Ramprasad Bismil lived from ${FACTS.born} to ${FACTS.died}. He was only ${FACTS.ageAtDeath} years old when he died.`, `रामप्रसाद बिस्मिल ${FACTS.born} से ${FACTS.died} तक जीवित रहे। मृत्यु के समय वे केवल ${FACTS.ageAtDeath} वर्ष के थे।`),
      d => {
        d.line([50, 120], [270, 120], { role: 'primary', stroke: 4 });
        d.at(0.5).circle([50, 120], 8, { role: 'accent', stroke: 3 });
        d.at(1.0).circle([270, 120], 8, { role: 'accent', stroke: 3 });
        d.at(1.4).text([50, 90], `${FACTS.born}`, { size: 18, role: 'accent' });
        d.at(1.8).text([270, 90], `${FACTS.died}`, { size: 18, role: 'accent' });
        d.at(2.2).text([160, 165], c(`${FACTS.ageAtDeath} years`, `${FACTS.ageAtDeath} वर्ष`), { size: 18 });
      },
      ['born'],
    ),
    step(
      'fight',
      c('At that time the British ruled India. Bismil fought for India to be free.', 'तब भारत पर अंग्रेज़ों का राज था। बिस्मिल भारत की आज़ादी के लिए लड़े।'),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'armsUp', height: 120 });
        d.at(0.8).text([225, 100], c('freedom', 'आज़ादी'), { size: 20, role: 'accent' });
        d.at(1.4).line([180, 118], [270, 118], { role: 'accent', stroke: 3 });
      },
      ['freedom'],
    ),
    step(
      'poet',
      c('Bismil was also a good poet and writer. He wrote many books. One is his life story.', 'बिस्मिल एक अच्छे कवि और लेखक भी थे। उन्होंने कई पुस्तकें लिखीं। एक उनकी आत्मकथा है।'),
      d => {
        person(d, { at: [100, 196], pose: 'hold', look: 'adult', height: 120, holding: 'book' });
        ground(d);
        glyph(d, SHEET, { at: [230, 110], size: 34, start: 0.8 });
      },
      ['subject'],
      {
        question: c('Bismil was a freedom fighter and also a...', 'बिस्मिल स्वतंत्रता सेनानी और एक ... भी थे।'),
        options: [c('poet and writer', 'कवि और लेखक'), c('doctor', 'डॉक्टर')],
        answer: 0,
        why: c('He wrote poems and books.', 'उन्होंने कविताएँ और पुस्तकें लिखीं।'),
      },
    ),
  ],
};

const autobio: Lesson = {
  id: 'hindi-ch6-autobiography',
  section: 'author',
  title: c('What is an autobiography', 'आत्मकथा क्या है'),
  steps: [
    step(
      'meaning',
      c('Atmakatha means our own story. A person writes about his or her own life.', 'आत्मकथा यानी अपनी कथा। व्यक्ति अपने जीवन के बारे में खुद लिखता है।'),
      d => {
        person(d, { at: [100, 196], pose: 'hold', look: 'adult', height: 120, holding: 'book' });
        ground(d);
        d.at(0.8).text([225, 90], c('"I"', '"मैं"'), { size: 30, role: 'accent' });
        d.at(1.4).text([225, 140], c('my story', 'मेरी कथा'), { size: 18 });
      },
    ),
    step(
      'jail',
      c('Bismil was put in jail. There he wrote his life story in secret.', 'बिस्मिल को जेल भेजा गया। वहाँ उन्होंने चोरी-छिपे अपनी आत्मकथा लिखी।'),
      d => {
        glyph(d, BARS, { at: [100, 110], size: 55 });
        d.at(0.6);
        glyph(d, SHEET, { at: [230, 110], size: 34, role: 'accent' });
        d.at(1.2).text([100, 195], c('jail', 'जेल'), { size: 16 });
      },
      ['jail'],
    ),
    step(
      'out',
      c('He sent the pages out of jail. His friends printed them as a book.', 'वे पन्ने जेल से बाहर भेजते रहे। साथियों ने उन्हें पुस्तक के रूप में छपवाया।'),
      d => {
        glyph(d, BARS, { at: [70, 110], size: 40 });
        glyph(d, SHEET, { at: [70, 110], size: 14, start: 0.6, move: { at: 0.6, dur: 1.2, translate: [95, 0] } });
        d.at(2.0);
        thing(d, 'book', { at: [250, 110], size: 32 });
        d.at(2.6).text([250, 170], c('printed', 'छपी पुस्तक'), { size: 15, role: 'accent' });
      },
      ['jail'],
      {
        question: c('What is an autobiography?', 'आत्मकथा क्या है?'),
        options: [c('Our own life story', 'अपनी जीवन-कथा'), c('A story of an animal', 'किसी जानवर की कहानी'), c('A poem', 'एक कविता')],
        answer: 0,
        why: c('Atmakatha means our own story.', 'आत्मकथा यानी अपनी कथा।'),
      },
    ),
  ],
};

const lucknow: Lesson = {
  id: 'hindi-ch6-lucknow',
  section: 'text',
  title: c('The wish to go to Lucknow', 'लखनऊ जाने की इच्छा'),
  steps: [
    step(
      'wish',
      c('Bismil badly wanted to go to the Lucknow Congress meeting.', 'बिस्मिल की लखनऊ कांग्रेस में जाने की बड़ी इच्छा थी।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'point', look: 'boy', height: 120 });
        d.at(0.8).text([235, 110], c('Lucknow', 'लखनऊ'), { size: 22, role: 'accent' });
        d.at(1.4).line([170, 120], [200, 120], { role: 'accent', stroke: 3 });
      },
    ),
    step(
      'no',
      c('His grandmother and father did not agree. They did not like such work.', 'दादी और पिताजी सहमत नहीं थे। उन्हें ऐसे काम अच्छे नहीं लगते थे।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'stand', look: 'boy', height: 100 });
        person(d, { at: [180, 196], pose: 'stand', look: 'woman', height: 100, start: 0.6, facing: 'left' });
        person(d, { at: [260, 196], pose: 'stand', look: 'adult', height: 110, start: 1.0, facing: 'left' });
        d.at(1.6).text([180, 42], c('no', 'नहीं'), { size: 20, role: 'accent' });
        d.at(1.8).text([260, 42], c('no', 'नहीं'), { size: 20, role: 'accent' });
        d.at(2.2).text([180, 224], c('grandmother', 'दादी'), { size: 14 });
        d.at(2.4).text([260, 224], c('father', 'पिताजी'), { size: 14 });
      },
    ),
    step(
      'mother',
      c('But his mother gave him the money. She did not let his joy break.', 'पर माताजी ने उसे खर्च दे दिया। उन्होंने उसका उत्साह टूटने नहीं दिया।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'hold', look: 'woman', height: 115, holding: 'bag' });
        d.at(0.8);
        thing(d, 'bag', { at: [140, 140], size: 14, move: { at: 0.8, dur: 1.0, translate: [60, 0] } });
        person(d, { at: [255, 196], pose: 'catch', look: 'boy', height: 100, start: 1.2, facing: 'left' });
        d.at(2.2).text([160, 222], c('mother helps', 'माँ का साथ'), { size: 18, role: 'accent' });
      },
      ['mother'],
      {
        question: c('Who gave Bismil the money to go?', 'जाने का खर्च बिस्मिल को किसने दिया?'),
        options: [c('His mother', 'माताजी'), c('His grandmother', 'दादीजी'), c('His father', 'पिताजी')],
        answer: 0,
        why: c('Only his mother supported him.', 'केवल माताजी ने उनका साथ दिया।'),
      },
    ),
    step(
      'scold',
      c('Because of this, his mother often heard his father scold her. She still stood by her son.', 'इस कारण माताजी को पिताजी की डाँट सहनी पड़ती थी। फिर भी वे बेटे के साथ रहीं।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'stand', look: 'adult', height: 110 });
        d.at(0.6).line([140, 110], [175, 100], { role: 'accent', stroke: 3 });
        d.at(0.8).line([140, 125], [180, 125], { role: 'accent', stroke: 3 });
        person(d, { at: [230, 196], pose: 'stand', look: 'woman', height: 105, start: 0.4, facing: 'left' });
        d.at(1.6).text([230, 222], c('she stays firm', 'वे अडिग रहीं'), { size: 16, role: 'primary' });
      },
    ),
  ],
};

const truth: Lesson = {
  id: 'hindi-ch6-truth',
  section: 'text',
  title: c('Always the truth', 'सदा सत्य'),
  steps: [
    step(
      'ask',
      c("His father was away. The lawyer asked Bismil to sign his father's name on a paper.", 'पिताजी बाहर गए थे। वकील ने बिस्मिल से कागज़ पर पिताजी के हस्ताक्षर करने को कहा।'),
      d => {
        ground(d);
        person(d, { at: [80, 196], pose: 'hold', look: 'adult', height: 115 });
        glyph(d, SHEET, { at: [150, 120], size: 28, start: 0.6 });
        person(d, { at: [250, 196], pose: 'stand', look: 'boy', height: 100, start: 0.4, facing: 'left' });
        d.at(1.4).text([80, 222], c('lawyer', 'वकील'), { size: 16 });
      },
      ['lawyer'],
    ),
    step(
      'refuse',
      c('Bismil said no at once. He said it was wrong. He did not sign.', 'बिस्मिल ने तुरंत मना कर दिया। उन्होंने कहा यह गलत है। उन्होंने हस्ताक्षर नहीं किए।'),
      d => {
        glyph(d, SHEET, { at: [160, 110], size: 40 });
        d.at(0.6).line([120, 70], [200, 150], { role: 'accent', stroke: 5 });
        d.at(0.9).line([120, 150], [200, 70], { role: 'accent', stroke: 5 });
        d.at(1.6).text([160, 205], c('no signature', 'हस्ताक्षर नहीं'), { size: 18, role: 'accent' });
      },
    ),
    step(
      'truth',
      c('The lawyer said the case might be lost. It made no difference. He always told the truth.', 'वकील ने कहा मुकदमा खारिज हो जाएगा। उन पर कोई असर नहीं हुआ। वे सदा सत्य बोलते थे।'),
      d => {
        front(d, { at: [110, 196], pose: 'stand', height: 115 });
        d.at(0.8).text([235, 90], c('truth', 'सत्य'), { size: 26, role: 'primary' });
        d.at(1.4).path([[205, 130], [225, 152], [265, 108]], { role: 'primary', stroke: 6 });
      },
      ['lawyer'],
      {
        question: c('Why did Bismil not sign?', 'बिस्मिल ने हस्ताक्षर क्यों नहीं किए?'),
        options: [c('It was wrong; he told the truth', 'यह गलत था; वे सत्य बोलते थे'), c('He could not write', 'उन्हें लिखना नहीं आता था')],
        answer: 0,
        why: c('He always followed the truth.', 'वे सदा सत्य का पालन करते थे।'),
      },
    ),
  ],
};

const motherStory: Lesson = {
  id: 'hindi-ch6-mothers-life',
  section: 'text',
  title: c("His mother's life", 'माँ का जीवन'),
  steps: [
    step(
      'married',
      c(`His mother came to Shahjahanpur as a bride at the age of ${FACTS.motherMarriedAge}. She had no schooling.`, `माताजी ${FACTS.motherMarriedAge} वर्ष की आयु में ब्याहकर शाहजहाँपुर आईं। वे पढ़ी-लिखी नहीं थीं।`),
      d => {
        ground(d);
        thing(d, 'house', { at: [100, 196], size: 45 });
        person(d, { at: [225, 196], pose: 'stand', look: 'girl', height: 90, start: 0.8 });
        d.at(1.6).text([225, 62], c(`age ${FACTS.motherMarriedAge}`, `${FACTS.motherMarriedAge} वर्ष`), { size: 20, role: 'accent' });
      },
      ['mother'],
      {
        question: c('At what age did his mother marry?', 'माताजी का विवाह किस आयु में हुआ?'),
        options: [c(`${FACTS.motherMarriedAge}`, `${FACTS.motherMarriedAge}`), c('20', '20'), c('30', '30')],
        answer: 0,
        why: c('She came as a bride at 11.', 'वे 11 वर्ष की आयु में ब्याहकर आईं।'),
      },
    ),
    step(
      'house',
      c("The grandmother's younger sister taught her the work of the house. Soon she did all of it well.", 'दादी की छोटी बहन ने उन्हें घर का काम सिखाया। जल्द ही वे सब काम अच्छी तरह करने लगीं।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'point', look: 'woman', height: 110 });
        person(d, { at: [200, 196], pose: 'stand', look: 'girl', height: 90, start: 0.6, facing: 'left' });
        thing(d, 'pot', { at: [270, 180], size: 16, start: 1.2 });
      },
    ),
    step(
      'read',
      c('Her wish to read grew by itself. She learnt letters from educated friends and began to read Hindi.', 'पढ़ने का शौक उन्हें खुद हुआ। उन्होंने पढ़ी-लिखी सखियों से अक्षर सीखे और हिंदी पढ़ने लगीं।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'hold', look: 'woman', height: 110, holding: 'book' });
        d.at(0.8).text([235, 100], c('a  aa  ka', 'अ  आ  क'), { size: 26, role: 'primary' });
        d.at(1.4).text([235, 145], c('letters', 'अक्षर'), { size: 16 });
      },
      ['education'],
    ),
    step(
      'teach',
      c('Her hard work paid off. She read Devanagari books. She taught her daughters when they were small.', 'परिश्रम का फल मिला। वे देवनागरी पुस्तकें पढ़ने लगीं। उन्होंने छोटी बेटियों को पढ़ाया।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'say', look: 'woman', height: 110 });
        person(d, { at: [190, 196], pose: 'sit', look: 'girl', height: 70, start: 0.6, facing: 'left' });
        person(d, { at: [245, 196], pose: 'sit', look: 'girl', height: 70, start: 0.9, facing: 'left' });
        d.at(1.6).text([220, 62], c('teaches', 'पढ़ाती हैं'), { size: 18, role: 'accent' });
      },
      ['education'],
    ),
  ],
};

const order: Lesson = {
  id: 'hindi-ch6-mothers-order',
  section: 'text',
  title: c("His mother's biggest order", 'माँ का सबसे बड़ा आदेश'),
  steps: [
    step(
      'order',
      c("His mother's biggest order was: never take any life. Not even an enemy's.", 'माताजी का सबसे बड़ा आदेश था: किसी के प्राण मत लेना। शत्रु के भी नहीं।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'say', look: 'woman', height: 115 });
        d.at(0.8).text([225, 100], c('no harm', 'प्राणहानि नहीं'), { size: 20, role: 'accent' });
        d.at(1.4).line([190, 130], [260, 130], { role: 'accent', stroke: 3, dash: true });
      },
      ['mother'],
    ),
    step(
      'kept',
      c('Bismil tried to keep this order. Once or twice he had to break his promise.', 'बिस्मिल ने इस आदेश को निभाने की कोशिश की। एक-दो बार मजबूरी में उन्हें अपनी प्रतिज्ञा तोड़नी पड़ी।'),
      d => {
        front(d, { at: [160, 196], pose: 'stand', height: 115 });
        d.at(0.8).text([70, 110], c('promise', 'प्रतिज्ञा'), { size: 18, role: 'primary' });
        d.at(1.4).text([260, 110], c('kept', 'निभाई'), { size: 18, role: 'primary' });
      },
      ['oath pledge'],
      {
        question: c("What was his mother's biggest order?", 'माताजी का सबसे बड़ा आदेश क्या था?'),
        options: [
          c('Never take any life', 'कभी किसी के प्राण न लेना'),
          c('Serve the country', 'देश की सेवा करना'),
          c('Always speak the truth', 'सदा सच बोलना'),
        ],
        answer: 0,
        why: c('She said do not harm even an enemy.', 'उन्होंने कहा शत्रु को भी प्राणदंड न देना।'),
      },
    ),
  ],
};

const support: Lesson = {
  id: 'hindi-ch6-support',
  section: 'text',
  title: c('How his mother helped him', 'माँ ने कैसे साथ दिया'),
  steps: [
    step(
      'brave',
      c('His mother gave him courage. Her encouragement made him firm in every danger.', 'माताजी ने उन्हें साहस दिया। उनके प्रोत्साहन से वे हर संकट में दृढ़ रहे।'),
      d => {
        ground(d);
        person(d, { at: [90, 196], pose: 'say', look: 'woman', height: 110 });
        front(d, { at: [225, 196], pose: 'armsUp', height: 110, start: 0.8 });
        d.at(1.6).text([160, 62], c('courage', 'साहस'), { size: 22, role: 'accent' });
      },
      ['mother', 'service'],
    ),
    step(
      'marry',
      c('Others asked him to marry early. His mother said: first finish your studies.', 'दूसरे उनके विवाह के लिए कहते थे। माताजी ने कहा: पहले शिक्षा पूरी करो।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'say', look: 'woman', height: 110 });
        d.at(0.8);
        thing(d, 'book', { at: [225, 120], size: 30 });
        d.at(1.4).text([225, 170], c('study first', 'पहले पढ़ाई'), { size: 18, role: 'accent' });
      },
      ['education'],
    ),
    step(
      'calm',
      c('In great trouble she never let him lose hope. Her loving words comforted him.', 'बड़े संकट में भी उन्होंने उन्हें अधीर नहीं होने दिया। प्रेम भरे शब्दों से उन्हें शांत किया।'),
      d => {
        ground(d);
        person(d, { at: [95, 196], pose: 'say', look: 'woman', height: 110 });
        glyph(d, BARS, { at: [235, 120], size: 38, start: 0.6 });
        d.at(1.4).text([160, 62], c('comfort', 'सांत्वना'), { size: 20, role: 'primary' });
      },
      ['love'],
    ),
  ],
};

const letter: Lesson = {
  id: 'hindi-ch6-thanks',
  section: 'text',
  title: c('Thanks to the mother', 'माँ के प्रति आभार'),
  steps: [
    step(
      'debt',
      c('Bismil says: I cannot repay your debt, mother, even in many lives.', 'बिस्मिल कहते हैं: माँ, मैं तुम्हारा ऋण अनेक जन्मों में भी नहीं चुका सकता।'),
      d => {
        front(d, { at: [95, 196], pose: 'namaste', height: 115 });
        d.at(0.8);
        thing(d, 'flower', { at: [225, 120], size: 24 });
        d.at(1.4).text([225, 180], c('debt of love', 'प्रेम का ऋण'), { size: 18, role: 'accent' });
      },
      ['mother', 'heart'],
    ),
    step(
      'wish',
      c("His one wish was to serve his mother's feet once. It did not seem it would come true.", 'उनकी एक ही इच्छा थी: एक बार माँ के चरणों की सेवा। यह पूरी होती नहीं दिख रही थी।'),
      d => {
        glyph(d, BARS, { at: [90, 110], size: 45 });
        d.at(0.8);
        person(d, { at: [235, 196], pose: 'stand', look: 'woman', height: 105 });
        ground(d);
        d.at(1.6).line([145, 110], [190, 110], { role: 'accent', stroke: 3, dash: true });
      },
      ['jail'],
    ),
    step(
      'patience',
      c('He asks his mother to be patient. Her son gave his life to serve Bharat Mata.', 'वे माँ से धैर्य रखने को कहते हैं। उनके पुत्र ने भारत माता की सेवा में जीवन दे दिया।'),
      d => {
        ground(d);
        person(d, { at: [100, 196], pose: 'stand', look: 'woman', height: 110 });
        thing(d, 'globe', { at: [235, 120], size: 32, start: 0.8 });
        d.at(1.6).text([235, 175], c('Bharat Mata', 'भारत माता'), { size: 16, role: 'accent' });
      },
      ['heart'],
    ),
    step(
      'guru',
      c("Guru Gobind Singh's wife gave sweets when her sons gave their lives. Bismil hopes his mother will be brave too.", 'गुरु गोबिंद सिंह जी की पत्नी ने पुत्रों के बलिदान पर मिठाई बाँटी थी। बिस्मिल चाहते हैं माँ भी धैर्य रखें।'),
      d => {
        glyph(d, SWEET, { at: [110, 115], size: 28 });
        d.at(0.6);
        glyph(d, SWEET, { at: [170, 115], size: 28 });
        glyph(d, SWEET, { at: [230, 115], size: 28, start: 1.0 });
        d.at(1.6).text([170, 185], c('sweets', 'मिठाई'), { size: 18, role: 'accent' });
      },
      ['heart'],
      {
        question: c('What does Bismil ask of his mother?', 'बिस्मिल माँ से क्या चाहते हैं?'),
        options: [c('To be patient and brave', 'धैर्य रखें'), c('To feel angry', 'क्रोध करें'), c('To stay away', 'दूर रहें')],
        answer: 0,
        why: c('He hopes she will take his loss with courage.', 'वे चाहते हैं माँ साहस से यह दुख सहें।'),
      },
    ),
  ],
};

const names: Lesson = {
  id: 'hindi-ch6-names',
  section: 'words',
  title: c('Names in the lesson', 'पाठ के नाम और शब्द'),
  steps: [
    step(
      'devanagari',
      c('Devanagari is the script of Hindi, Sanskrit and Marathi. Arya Samaj was started by Maharshi Dayanand.', 'देवनागरी वह लिपि है जिसमें हिंदी, संस्कृत और मराठी लिखी जाती हैं। आर्यसमाज की स्थापना महर्षि दयानंद ने की।'),
      d => {
        d.text([95, 100], c('a  aa  ka', 'अ  आ  क'), { size: 28, role: 'primary' });
        d.at(0.8).text([95, 150], c('Devanagari', 'देवनागरी'), { size: 18 });
        d.at(1.4);
        glyph(d, SHEET, { at: [235, 100], size: 28 });
        d.at(2.0).text([235, 170], c('Arya Samaj', 'आर्यसमाज'), { size: 18, role: 'accent' });
      },
      ['religion'],
    ),
    step(
      'persons',
      c('Mazzini led a secret group in Italy and joined the people. Guru Gobind Singh was the tenth Sikh Guru.', 'मेजिनी इटली के गुप्त राष्ट्रवादी दल के सेनापति थे। गुरु गोबिंद सिंह सिखों के दसवें गुरु थे।'),
      d => {
        front(d, { at: [95, 196], pose: 'stand', height: 105 });
        front(d, { at: [225, 196], pose: 'stand', height: 105, start: 0.6 });
        d.at(1.2).text([95, 62], c('Mazzini', 'मेजिनी'), { size: 18 });
        d.at(1.6).text([225, 62], c('10th Guru', 'दसवें गुरु'), { size: 18 });
        d.at(1.4).text([95, 224], c('Italy', 'इटली'), { size: 15, role: 'accent' });
        d.at(1.8).text([225, 224], c('Gobind Singh', 'गोबिंद सिंह'), { size: 15, role: 'accent' });
      },
      ['religion'],
      {
        question: c('Which script is Devanagari used for?', 'देवनागरी में कौन-सी भाषा लिखी जाती है?'),
        options: [c('Hindi', 'हिंदी'), c('English', 'अंग्रेज़ी')],
        answer: 0,
        why: c('Hindi, Sanskrit and Marathi are written in it.', 'इसमें हिंदी, संस्कृत और मराठी लिखी जाती हैं।'),
      },
    ),
  ],
};

const adjectives: Lesson = {
  id: 'hindi-ch6-adjectives',
  section: 'language',
  title: c('Adjectives (visheshan)', 'विशेषण'),
  steps: [
    step(
      'what',
      c('A visheshan tells about a noun. In "tall girl", the word "tall" is the visheshan.', 'विशेषण संज्ञा के बारे में बताता है। "लंबी लड़की" में "लंबी" विशेषण है।'),
      d => {
        ground(d);
        person(d, { at: [110, 196], pose: 'stand', look: 'girl', height: 120 });
        d.at(0.8).text([235, 90], c('tall', 'लंबी'), { size: 24, role: 'accent' });
        d.at(1.4).text([235, 140], c('girl', 'लड़की'), { size: 24 });
        d.at(2.0).text([235, 175], c('visheshan + noun', 'विशेषण + संज्ञा'), { size: 14 });
      },
    ),
    step(
      'text',
      c('In the lesson: "sadharan manushya", "mahan sankat", "swadheen Bharat". The first word of each tells about the second.', 'पाठ में: "साधारण मनुष्य", "महान संकट", "स्वाधीन भारत"। पहला शब्द दूसरे के बारे में बताता है।'),
      d => {
        d.text([100, 80], c('ordinary', 'साधारण'), { size: 20, role: 'accent' });
        d.at(0.4).text([230, 80], c('person', 'मनुष्य'), { size: 20 });
        d.at(0.8).text([100, 130], c('great', 'महान'), { size: 20, role: 'accent' });
        d.at(1.2).text([230, 130], c('trouble', 'संकट'), { size: 20 });
        d.at(1.6).text([100, 180], c('free', 'स्वाधीन'), { size: 20, role: 'accent' });
        d.at(2.0).text([230, 180], c('India', 'भारत'), { size: 20 });
      },
      [],
      {
        question: c('In "mahan sankat", which word is the visheshan?', '"महान संकट" में विशेषण कौन-सा है?'),
        options: [c('mahan (great)', 'महान'), c('sankat (trouble)', 'संकट')],
        answer: 0,
        why: c('"Mahan" tells what kind of trouble.', '"महान" बताता है कि कैसा संकट।'),
      },
    ),
    step(
      'short',
      c('We join words to make them short. "Padhna-likhna" means reading and writing. "Akshar-bodh" means knowing letters.', 'हम शब्दों को मिलाकर छोटा करते हैं। "पढ़ना-लिखना" यानी पढ़ना और लिखना। "अक्षर-बोध" यानी अक्षर का ज्ञान।'),
      d => {
        d.text([160, 80], c('padhna-likhna', 'पढ़ना-लिखना'), { size: 22, role: 'accent' });
        d.at(0.8).text([160, 120], c('= read and write', '= पढ़ना और लिखना'), { size: 18 });
        d.at(1.6).text([160, 170], c('akshar-bodh', 'अक्षर-बोध'), { size: 22, role: 'accent' });
        d.at(2.4).text([160, 205], c('= knowing letters', '= अक्षर का ज्ञान'), { size: 18 });
      },
    ),
  ],
};

const poem: Lesson = {
  id: 'hindi-ch6-matribhumi',
  section: 'poem',
  title: c('Poem: O Motherland', 'कविता: ऐ मातृभूमि'),
  steps: [
    step(
      'victory',
      c('Bismil also wrote a poem for his motherland. It begins: "Ai matribhumi! Teri jai ho."', 'बिस्मिल ने मातृभूमि के लिए कविता भी लिखी। वह शुरू होती है: "ऐ मातृभूमि! तेरी जय हो।"'),
      d => {
        ground(d);
        front(d, { at: [110, 196], pose: 'armsUp', height: 115 });
        thing(d, 'sun', { at: [235, 70], size: 26, start: 0.8 });
        d.at(1.6).text([235, 130], c('victory', 'जय'), { size: 22, role: 'accent' });
      },
      ['heart'],
    ),
    step(
      'strength',
      c('He asks for devotion in happy days and strength in sad days. His heart must not be weak.', 'वे सुख में भक्ति और दुख में शक्ति माँगते हैं। उनका हृदय कायर न हो।'),
      d => {
        front(d, { at: [160, 196], pose: 'stand', height: 120 });
        d.at(0.8).text([70, 110], c('joy: devotion', 'सुख: भक्ति'), { size: 16, role: 'primary' });
        d.at(1.4).text([255, 110], c('sorrow: strength', 'दुख: शक्ति'), { size: 16, role: 'accent' });
      },
      ['heart'],
    ),
  ],
};

export const CHAPTER_6: Chapter = {
  subject: 'hindi',
  number: 6,
  topicId: 'class6.hindi.6',
  title: { en: 'My Mother', hi: 'मेरी माँ' },
  sections: [
    { id: 'author', title: c('The author and his book', 'लेखक और आत्मकथा'), ref: '6' },
    { id: 'text', title: c('The story of the lesson', 'पाठ की कथा'), ref: '6' },
    { id: 'words', title: c('Words and names', 'शब्द और नाम'), ref: '6' },
    { id: 'language', title: c('Language work', 'भाषा की बात'), ref: '6' },
    { id: 'poem', title: c('From the window: poem', 'झरोखे से'), ref: '6' },
  ],
  lessons: [who, autobio, lucknow, truth, motherStory, order, support, letter, names, adjectives, poem],
};
