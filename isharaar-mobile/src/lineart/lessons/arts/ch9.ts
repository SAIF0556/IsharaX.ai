/**
 * Class 6 Arts, chapter 9: Diversity in Indian Music (भारतीय संगीत में विविधता). Book: Class_6_Books/Arts/fhkr109.pdf.
 * Picture lessons for this chapter. Guide: docs/line-art-authoring.md (section 6, other subjects).
 * Lesson ids start with `arts-ch9-`. Test: __tests__/lineart/arts/chapter9.test.ts.
 */
import { NOTE, cap, chips, gl, same } from '@/lineart/gen/arts/ch6to10-music';
import { animal, front, ground, thing } from '@/lineart/gen/figures';
import { step, type Chapter, type Check, type Lesson } from '@/lineart/lessons/types';
import type { Bi } from '@/lineart/scene';

/** The songs of the chapter: region, language and what the song is about (as the book says). */
export const SONGS: Array<{ id: string; region: Bi; language: Bi }> = [
  { id: 'manipur', region: cap('Manipur', 'मणिपुर'), language: cap('Manipuri', 'मणिपुरी') },
  { id: 'kerala', region: cap('Kerala', 'केरल'), language: cap('Malayalam', 'मलयालम') },
  { id: 'assam', region: cap('Assam', 'असम'), language: cap('Assamese', 'असमिया') },
  { id: 'gujarat', region: cap('Gujarat', 'गुजरात'), language: cap('Gujarati', 'गुजराती') },
  { id: 'tamil', region: cap('Tamil Nadu', 'तमिलनाडु'), language: cap('Tamil', 'तमिल') },
  { id: 'karnataka', region: cap('Karnataka', 'कर्नाटक'), language: cap('Kannada', 'कन्नड़') },
  { id: 'punjab', region: cap('Punjab', 'पंजाब'), language: cap('Punjabi', 'पंजाबी') },
  { id: 'maharashtra', region: cap('Maharashtra', 'महाराष्ट्र'), language: cap('Marathi', 'मराठी') },
];
/** Bhupen Hazarika: born in Sadiya (Assam) in 1926, died 5 November 2011. */
export const HAZARIKA = { born: 1926, died: 2011 };
export const HAZARIKA_YEARS = HAZARIKA.died - HAZARIKA.born;
/** Styles of Indian music named at the end of the chapter. */
export const STYLES: Bi[] = [
  cap('Classical', 'शास्त्रीय'),
  cap('Folk', 'लोक'),
  cap('Semi-classical', 'अर्ध शास्त्रीय'),
  cap('Devotional', 'भक्ति'),
  cap('Patriotic', 'देशभक्ति'),
  cap('Film', 'फिल्म'),
];

const chk = (q: [string, string], opts: Array<[string, string]>, answer: number, why: [string, string]): Check => ({
  question: cap(...q),
  options: opts.map(o => cap(...o)),
  answer,
  why: cap(...why),
});

const manipur: Lesson = {
  id: 'arts-ch9-manipuri-bird',
  section: 'songs',
  title: cap('A Manipuri song: Ha Ureet Napanghi', 'मणिपुरी गीत: हा उरीत नपन्घी'),
  steps: [
    step('map', cap('Indian music is full of variety. Each region has songs in its own language. We begin with Manipur in the north-east.', 'भारतीय संगीत में विविधता है। हर क्षेत्र के गीत अपनी भाषा में हैं। हम उत्तर-पूर्व के मणिपुर से शुरू करते हैं।'), d => {
      chips(d, SONGS.slice(0, 4).map(s => s.region), { y: 50, x0: 20, x1: 300, h: 34, every: 0.3, size: 13, gap: 4 });
      chips(d, SONGS.slice(4).map(s => s.region), { y: 100, x0: 20, x1: 300, h: 34, every: 0.3, size: 13, gap: 4, start: 1.5 });
      d.text([160, 180], cap('Many regions, many songs', 'कई क्षेत्र, कई गीत'), { size: 16, role: 'accent', at: 3 });
    }, ['language', 'region', 'music']),
    step('bird', cap('In the Manipuri song the Ureet bird did not hear its mother or father call. We clap our hands and call the bird.', 'मणिपुरी गीत में उरीत पक्षी ने माँ-पिता की पुकार नहीं सुनी। हम ताली बजाकर पक्षी को बुलाते हैं।'), d => {
      ground(d);
      front(d, { at: [85, 196], pose: 'clap', look: 'girl', height: 110 });
      animal(d, 'bird', { at: [230, 110], scale: 1.3, start: 0.8 });
      for (let i = 0; i < 3; i++) d.text([135 + i * 20, 70 + (i % 2) * 8], same('~'), { size: 18, role: 'accent', at: 1.4 + i * 0.3 });
      d.text([230, 160], cap('Ureet bird', 'उरीत पक्षी'), { size: 14, at: 1.6 });
    }, ['sing', 'music'], chk(['In Ha Ureet Napanghi, what do we call?', 'हा उरीत नपन्घी में हम किसे बुलाते हैं?'], [['A bird', 'पक्षी'], ['A boat', 'नाव'], ['A cow', 'गाय']], 0, ['We clap and call the Ureet bird.', 'हम ताली बजाकर उरीत पक्षी को बुलाते हैं।'])),
  ],
};

const kerala: Lesson = {
  id: 'arts-ch9-vanchippattu',
  section: 'songs',
  title: cap('Kerala boat song: Vanchippattu', 'केरल का नाव गीत: वंचिपट्टु'),
  steps: [
    step('boat', cap('Vanchippattu is a traditional boat song from Kerala. It goes with a boat race in the backwaters.', 'वंचिपट्टु केरल का पारंपरिक नाव गीत है। यह केरल के बैकवॉटर की नौका दौड़ से जुड़ा है।'), d => {
      d.path(Array.from({ length: 17 }, (_, i) => [20 + i * 18, 176 + Math.sin(i * 1.2) * 4] as [number, number]), { role: 'primary', stroke: 2.5, at: 0.2, dur: 1 });
      d.poly([[50, 140], [270, 140], [292, 118], [28, 118]], { role: 'ink', stroke: 3, at: 0.4, dur: 1 });
      for (let i = 0; i < 6; i++) {
        d.circle([62 + i * 36, 96], 7, { role: 'ink', stroke: 2.5, at: 1.2 + i * 0.15, dur: 0.2 });
        d.line([62 + i * 36, 103], [62 + i * 36, 118], { role: 'ink', stroke: 2.5, at: 1.2 + i * 0.15, dur: 0.2 });
        d.line([62 + i * 36, 108], [76 + i * 36, 148], { role: 'accent', stroke: 2.5, at: 1.6 + i * 0.15, dur: 0.2 });
      }
      d.text([160, 40], cap('Boat race song', 'नौका दौड़ का गीत'), { size: 16, at: 2.4 });
    }, ['boat', 'race', 'kerala']),
    step('rhythm', cap('The rowers sing in rhythm as they row. The song also praises the beauty of Kuttanad and the joy of nature.', 'नाविक लय में गाते हुए चप्पू चलाते हैं। गीत कुट्टनाड की सुंदरता और प्रकृति के आनंद का वर्णन करता है।'), d => {
      thing(d, 'sun', { at: [50, 50], size: 18 });
      thing(d, 'tree', { at: [250, 120], size: 36, start: 0.5 });
      gl(d, NOTE, [130, 80], 16, { start: 1 });
      gl(d, NOTE, [165, 66], 16, { start: 1.3 });
      gl(d, NOTE, [200, 84], 16, { start: 1.6 });
      d.path(Array.from({ length: 15 }, (_, i) => [20 + i * 20, 170 + Math.sin(i * 1.3) * 5] as [number, number]), { role: 'primary', stroke: 2.5, at: 0.2, dur: 1 });
      d.text([160, 205], cap('Kuttanad, Kerala', 'कुट्टनाड, केरल'), { size: 14, at: 2 });
    }, ['kerala', 'sing'], chk(['Vanchippattu goes with a...', 'वंचिपट्टु किससे जुड़ा है?'], [['Boat race', 'नौका दौड़'], ['Kite race', 'पतंग दौड़'], ['Wedding', 'विवाह']], 0, ['It is a boat race song of Kerala.', 'यह केरल का नौका दौड़ का गीत है।'])),
  ],
};

const assam: Lesson = {
  id: 'arts-ch9-bhupen-hazarika',
  section: 'songs',
  title: cap('Assam and Bhupen Hazarika', 'असम और भूपेन हजारिका'),
  steps: [
    step('who', cap('Bhupen Hazarika was born in Sadiya, Assam, in 1926. He wrote songs, composed music, sang and acted. He got the Bharat Ratna.', 'भूपेन हजारिका का जन्म 1926 में असम के सदिया में हुआ। वे गीतकार, संगीतकार, गायक और अभिनेता थे। उन्हें भारत रत्न मिला।'), d => {
      d.line([40, 110], [280, 110], { role: 'ink', stroke: 3, at: 0.2, dur: 1 });
      d.circle([60, 110], 6, { role: 'accent', fill: 'accent', at: 0.8 });
      d.text([60, 90], same('1926'), { size: 18, role: 'accent', at: 1 });
      d.text([60, 140], cap('Born, Sadiya', 'जन्म, सदिया'), { size: 13, at: 1.2 });
      d.circle([260, 110], 6, { role: 'accent', fill: 'accent', at: 1.6 });
      d.text([260, 90], same('2011'), { size: 18, role: 'accent', at: 1.8 });
      d.text([260, 140], cap('Passed away', 'निधन'), { size: 13, at: 2 });
      d.text([160, 185], cap('Bharat Ratna', 'भारत रत्न'), { size: 18, role: 'accent', at: 2.6 });
    }, ['assam', 'bharat', 'musician']),
    step('song', cap('His Assamese song speaks of love for the earth. The singer finds joy on the earth, not in sky colours or sea pearls.', 'उनका असमिया गीत धरती के प्रति प्रेम बताता है। गायक को आकाश के रंग या समुद्र के मोती नहीं, धरती पर खुशी मिलती है।'), d => {
      thing(d, 'globe', { at: [160, 105], size: 40 });
      d.text([160, 175], cap('Love for the earth', 'धरती से प्रेम'), { size: 16, role: 'accent', at: 1.8 });
      gl(d, NOTE, [70, 95], 16, { start: 2.2 });
      gl(d, NOTE, [250, 95], 16, { start: 2.5 });
    }, ['assam', 'earth', 'love'], chk(['Bhupen Hazarika was born in...', 'भूपेन हजारिका का जन्म कहाँ हुआ?'], [['Assam', 'असम'], ['Kerala', 'केरल'], ['Punjab', 'पंजाब']], 0, ['He was born in Sadiya, Assam.', 'उनका जन्म असम के सदिया में हुआ।'])),
  ],
};

const gujarat: Lesson = {
  id: 'arts-ch9-gujarat',
  section: 'songs',
  title: cap('Gujarat: sea song and garba', 'गुजरात: सागर गीत और गरबा'),
  steps: [
    step('sea', cap('The Gujarati sea song compares life to a sea journey. The sailor steers the boat. The pearls are the precious moments.', 'गुजराती गीत जीवन की तुलना सागर यात्रा से करता है। नाविक नाव की दिशा तय करता है। मोती अनमोल क्षण हैं।'), d => {
      d.path(Array.from({ length: 17 }, (_, i) => [20 + i * 18, 160 + Math.sin(i * 1.1) * 6] as [number, number]), { role: 'primary', stroke: 2.5, at: 0.2, dur: 1 });
      d.poly([[100, 130], [220, 130], [200, 150], [120, 150]], { role: 'ink', stroke: 3, at: 0.5, dur: 0.8 });
      d.line([160, 130], [160, 55], { role: 'ink', stroke: 2.5, at: 1.2, dur: 0.4 });
      d.poly([[160, 58], [160, 122], [205, 122]], { role: 'ink', stroke: 2.5, at: 1.5, dur: 0.6 });
      d.circle([260, 185], 8, { role: 'accent', stroke: 3, at: 2.2, dur: 0.3 });
      d.text([260, 208], cap('Pearl', 'मोती'), { size: 13, at: 2.5 });
    }, ['gujarat', 'ocean', 'boat']),
    step('garba', cap('Garba is a folk dance and song of Gujarat. It is danced at Navratri. Dandiya sticks and claps keep the laya.', 'गरबा गुजरात का लोकगीत और नृत्य है। यह नवरात्रि पर होता है। डांडिया की छड़ियाँ और ताली लय बनाती हैं।'), d => {
      ground(d);
      front(d, { at: [95, 196], pose: 'armsOut', look: 'girl', height: 110 });
      front(d, { at: [225, 196], pose: 'armsOut', look: 'boy', height: 110, start: 0.4 });
      d.line([130, 120], [155, 95], { role: 'accent', stroke: 4, at: 1.2, dur: 0.3 });
      d.line([190, 120], [165, 95], { role: 'accent', stroke: 4, at: 1.4, dur: 0.3 });
      d.text([160, 50], cap('Garba, Navratri', 'गरबा, नवरात्रि'), { size: 16, at: 1.8 });
    }, ['gujarat', 'dance'], chk(['Garba is danced at...', 'गरबा किस अवसर पर होता है?'], [['Navratri', 'नवरात्रि'], ['Republic Day', 'गणतंत्र दिवस'], ['New Year', 'नववर्ष']], 0, ['Garba is mainly danced at Navratri.', 'गरबा मुख्य रूप से नवरात्रि पर होता है।'])),
  ],
};

const others: Lesson = {
  id: 'arts-ch9-more-songs',
  section: 'songs',
  title: cap('Songs from Tamil Nadu, Karnataka, Punjab and Maharashtra', 'तमिलनाडु, कर्नाटक, पंजाब, महाराष्ट्र के गीत'),
  steps: [
    step('south', cap('The Tamil song shows the joy of singing. The Kannada folk song invites people to dance and see the Chitradurga fort.', 'तमिल गीत गायन का आनंद दर्शाता है। कन्नड़ लोकगीत नाचने और चित्रदुर्ग का किला देखने बुलाता है।'), d => {
      d.text([85, 50], cap('Tamil Nadu', 'तमिलनाडु'), { size: 15, role: 'accent', at: 0.2 });
      gl(d, NOTE, [85, 110], 26, { start: 0.6 });
      d.text([85, 165], cap('Joy of singing', 'गाने का आनंद'), { size: 14, at: 1 });
      d.text([235, 50], cap('Karnataka', 'कर्नाटक'), { size: 15, role: 'accent', at: 1.6 });
      d.rect([200, 90], [270, 140], { role: 'ink', stroke: 2.5, at: 2, dur: 0.5 });
      [210, 235, 260].forEach(x => d.rect([x - 4, 80], [x + 4, 90], { role: 'ink', stroke: 2.5, at: 2.4, dur: 0.2 }));
      d.text([235, 165], cap('Chitradurga fort', 'चित्रदुर्ग किला'), { size: 13, at: 2.8 });
    }, ['karnataka', 'sing']),
    step('north', cap('The Punjabi song is about love and the return of loved ones. The Marathi song praises Chhatrapati Shivaji Maharaj.', 'पंजाबी गीत प्रेम और प्रियजनों के लौटने का है। मराठी गीत छत्रपति शिवाजी महाराज की प्रशंसा करता है।'), d => {
      d.text([85, 50], cap('Punjab', 'पंजाब'), { size: 15, role: 'accent', at: 0.2 });
      d.path([[60, 120], [60, 85], [85, 70], [110, 85], [110, 120], [85, 150], [60, 120]], { role: 'accent', stroke: 3, at: 0.6, dur: 0.8 });
      d.text([85, 175], cap('Love, return', 'प्रेम, वापसी'), { size: 14, at: 1.2 });
      d.text([235, 50], cap('Maharashtra', 'महाराष्ट्र'), { size: 15, role: 'accent', at: 1.8 });
      thing(d, 'star', { at: [235, 100], size: 22, start: 2.2 });
      d.text([235, 175], cap('Shivaji Maharaj', 'शिवाजी महाराज'), { size: 14, at: 2.6 });
    }, ['marathi', 'king', 'praise'], chk(['The Marathi song praises...', 'मराठी गीत किसकी प्रशंसा करता है?'], [['Shivaji Maharaj', 'शिवाजी महाराज'], ['A boat', 'नाव'], ['The sea', 'सागर']], 0, ['It praises Chhatrapati Shivaji Maharaj.', 'यह छत्रपति शिवाजी महाराज की प्रशंसा करता है।'])),
  ],
};

const devotional: Lesson = {
  id: 'arts-ch9-devotional',
  section: 'devotion',
  title: cap('Devotional songs', 'भक्ति गीत'),
  steps: [
    step('four', cap('Devotional music is part of many faiths. We learn an abhang kirtan, a shabad, a hymn and a Sufi song.', 'भक्ति संगीत कई मतों में है। हम अभंग कीर्तन, शबद, चर्च भजन और सूफी गीत सीखते हैं।'), d => {
      chips(d, [cap('Kirtan', 'कीर्तन'), cap('Shabad', 'शबद')], { y: 55, x0: 30, x1: 290, h: 40, every: 0.4, size: 16 });
      chips(d, [cap('Hymn', 'चर्च भजन'), cap('Sufi', 'सूफी')], { y: 115, x0: 30, x1: 290, h: 40, every: 0.4, size: 16, start: 1.2 });
    }, ['hymn', 'faith']),
    step('kirtan', cap('Sant Tukaram wrote an abhang. It says a true person should think of God. A kirtan is sung in a group in praise of God.', 'संत तुकाराम का अभंग कीर्तन है। यह कहता है कि सच्चा मनुष्य ईश्वर का ध्यान करे। कीर्तन समूह में गाया जाता है।'), d => {
      ground(d);
      front(d, { at: [100, 196], pose: 'namaste', look: 'adult', height: 110 });
      front(d, { at: [220, 196], pose: 'namaste', look: 'woman', height: 110, start: 0.4 });
      d.text([160, 50], cap('Abhang, kirtan', 'अभंग, कीर्तन'), { size: 16, role: 'accent', at: 1 });
    }, ['music', 'prayer']),
    step('shabad', cap('A shabad is a song sung in the gurdwara. It says: do not worry too much. God cares for all living beings in water too.', 'शबद गुरुद्वारे में गाया जाता है। वह कहता है: बहुत चिंता मत करो। ईश्वर जल के जीवों की भी देखभाल करता है।'), d => {
      d.text([160, 50], cap('Shabad', 'शबद'), { size: 20, role: 'accent', at: 0.2 });
      animal(d, 'fish', { at: [160, 120], scale: 1.6, start: 0.8 });
      d.path(Array.from({ length: 15 }, (_, i) => [30 + i * 20, 170 + Math.sin(i * 1.3) * 5] as [number, number]), { role: 'primary', stroke: 2.5, at: 0.4, dur: 1 });
      d.text([160, 205], cap('Do not worry', 'चिंता मत करो'), { size: 15, at: 1.6 });
    }, ['guru nanak', 'hymn'], chk(['A shabad is sung in the...', 'शबद कहाँ गाया जाता है?'], [['Gurdwara', 'गुरुद्वारा'], ['Boat', 'नाव'], ['Fort', 'किला']], 0, ['Shabads are sung in the gurdwara.', 'शबद गुरुद्वारे में गाए जाते हैं।'])),
    step('hymn', cap('A Christian hymn sings "Hosanna" for the King of kings. It asks for oil for the lamp.', 'ईसाई भजन में "होसाना" गाया जाता है, राजाओं के राजा के लिए। इसमें दीपक के लिए तेल माँगा जाता है।'), d => {
      thing(d, 'diya', { at: [100, 110], size: 40 });
      d.text([100, 165], cap('Oil for the lamp', 'दीपक में तेल'), { size: 13, at: 0.6 });
      gl(d, NOTE, [230, 100], 24, { start: 1 });
      d.text([230, 165], cap('Hosanna', 'होसाना'), { size: 18, role: 'accent', at: 1.4 });
    }, ['hymn', 'lamp', 'king']),
    step('sufi', cap('A Sufi song says one light of God is in all of us. When we feel this, we know we are all one.', 'सूफी गीत कहता है कि सबके भीतर एक ही दिव्यता है। यह जानकर हम सब एक हैं, यह अनुभव होता है।'), d => {
      for (let i = 0; i < 3; i++) {
        const x = 75 + i * 85;
        d.circle([x, 95], 18, { role: 'ink', stroke: 2.5, at: i * 0.5, dur: 0.4 });
        d.line([x, 113], [x, 150], { role: 'ink', stroke: 2.5, at: i * 0.5, dur: 0.3 });
      }
      d.circle([160, 40], 14, { role: 'accent', stroke: 3, at: 1.8 });
      [75, 160, 245].forEach(x => d.line([160, 55], [x, 75], { role: 'accent', stroke: 1.5, at: 2.2, dur: 0.4, dash: true }));
      d.text([160, 185], cap('One light in all', 'सबमें एक ही ज्योति'), { size: 15, at: 2.6 });
    }, ['faith', 'music']),
  ],
};

const styles: Lesson = {
  id: 'arts-ch9-styles',
  section: 'styles',
  title: cap('Styles of Indian music', 'भारतीय संगीत की शैलियाँ'),
  steps: [
    step('six', cap('Indian music has many styles: classical, folk, semi-classical, devotional, patriotic and film music.', 'भारतीय संगीत की कई शैलियाँ हैं: शास्त्रीय, लोक, अर्ध शास्त्रीय, भक्ति, देशभक्ति और फिल्म संगीत।'), d => {
      chips(d, STYLES.slice(0, 3), { y: 55, x0: 16, x1: 304, h: 40, every: 0.3, size: 12, gap: 4 });
      chips(d, STYLES.slice(3), { y: 115, x0: 16, x1: 304, h: 40, every: 0.3, size: 12, gap: 4, start: 1.2 });
    }, ['genre', 'music']),
    step('sing', cap('Pick some styles. Learn one song from each. Then sing them for your friends and family like a class.', 'कुछ शैलियाँ चुनो। हर एक से एक गीत सीखो। फिर मित्रों और परिवार के सामने गाओ।'), d => {
      ground(d);
      front(d, { at: [160, 196], pose: 'armsUp', look: 'girl', height: 115 });
      gl(d, NOTE, [70, 100], 20, { start: 0.8 });
      gl(d, NOTE, [250, 90], 20, { start: 1.2 });
      d.text([160, 40], cap('Sing together', 'साथ मिलकर गाओ'), { size: 16, role: 'accent', at: 1.6 });
    }, ['sing', 'singer'], chk(['Learning songs of many styles helps us...', 'कई शैलियों के गीत सीखने से हम क्या समझते हैं?'], [['Local culture', 'स्थानीय संस्कृति'], ['Only maths', 'केवल गणित'], ['Nothing', 'कुछ नहीं']], 0, ['It helps us understand local culture and tradition.', 'इससे स्थानीय संस्कृति और परंपरा समझ आती है।'])),
  ],
};

export const CHAPTER_9: Chapter = {
  subject: 'arts',
  number: 9,
  topicId: 'class6.arts.9',
  title: { en: 'Diversity in Indian Music', hi: 'भारतीय संगीत में विविधता' },
  sections: [
    { id: 'songs', title: cap('Songs of the regions', 'क्षेत्रों के गीत'), ref: '9' },
    { id: 'devotion', title: cap('Devotional songs', 'भक्ति गीत'), ref: '9' },
    { id: 'styles', title: cap('Styles of Indian music', 'भारतीय संगीत की शैलियाँ'), ref: '9' },
  ],
  lessons: [manipur, kerala, assam, gujarat, others, devotional, styles],
};
